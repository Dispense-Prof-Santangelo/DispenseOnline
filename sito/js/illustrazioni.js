/* =====================================================================
   ILLUSTRAZIONI ORIGINALI (SVG) — si richiamano per nome:
   nelle curiosità con data-img="nome", negli esercizi con fig: "nome"
   ===================================================================== */
(function () {
  const B = "#1f4fa3", A = "#c8621f", V = "#2a7a52", P = "#6b47b8", G = "#d9a514", R = "#b8322f", K = "#2a2620", C = "#fbf8f1", L = "#e6dfcf";
  const s = (corpo, vb) => `<svg viewBox="${vb || "0 0 160 120"}" xmlns="http://www.w3.org/2000/svg" role="img">${corpo}</svg>`;
  const I = {};

  I.hotel = s(`<rect x="0" y="108" width="160" height="12" fill="${L}"/>
    <rect x="30" y="14" width="100" height="96" fill="${B}"/><rect x="24" y="8" width="112" height="10" fill="${K}"/>
    ${[0,1,2,3].map(r=>[0,1,2,3].map(c=>`<rect x="${40+c*22}" y="${26+r*18}" width="14" height="11" fill="${(r+c)%3?G:C}"/>`).join("")).join("")}
    <rect x="70" y="92" width="20" height="18" fill="${K}"/><text x="80" y="6" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">HOTEL ∞</text>`);

  I.calcolatrice = s(`<rect x="44" y="6" width="72" height="108" rx="4" fill="${K}"/><rect x="52" y="14" width="56" height="24" fill="#cfe0c3"/>
    <text x="104" y="32" font-size="14" text-anchor="end" font-family="monospace" fill="${R}" font-weight="700">Error</text>
    ${[0,1,2,3].map(r=>[0,1,2,3].map(c=>`<rect x="${52+c*15}" y="${46+r*16}" width="11" height="11" rx="1" fill="${c===3?A:"#8f8676"}"/>`).join("")).join("")}`);

  I.scacchiera = s(`${[...Array(8)].map((_,r)=>[...Array(8)].map((_,c)=>`<rect x="${32+c*12}" y="${10+r*12}" width="12" height="12" fill="${(r+c)%2?K:C}"/>`).join("")).join("")}
    <rect x="32" y="10" width="96" height="96" fill="none" stroke="${K}" stroke-width="2"/>
    <circle cx="38" cy="100" r="1.8" fill="${G}"/>
    ${[0,1].map(i=>`<circle cx="${47+i*5}" cy="100" r="1.8" fill="${G}"/>`).join("")}
    ${[0,1,2,3].map(i=>`<circle cx="${59+(i%2)*5}" cy="${97+Math.floor(i/2)*5}" r="1.8" fill="${G}"/>`).join("")}
    ${[...Array(8)].map((_,i)=>`<circle cx="${70.5+(i%4)*2.8}" cy="${96+Math.floor(i/4)*4.5}" r="1.4" fill="${G}"/>`).join("")}
    <path d="M40 112 q40 8 84 0" stroke="${A}" stroke-width="1.6" fill="none"/><text x="140" y="116" font-size="11" fill="${A}" font-family="serif" text-anchor="end">×2</text>`, "0 0 160 122");
  I.telefono = s(`<rect x="50" y="4" width="60" height="112" rx="8" fill="${K}"/><rect x="55" y="14" width="50" height="90" fill="${C}"/>
    <text x="80" y="52" font-size="11" text-anchor="middle" font-family="serif" fill="${K}">6 : 2(1+2)</text>
    <text x="80" y="72" font-size="16" text-anchor="middle" font-family="serif" fill="${R}" font-weight="700">= ?</text>
    <rect x="60" y="80" width="18" height="10" fill="${B}"/><text x="69" y="88" font-size="7" fill="#fff" text-anchor="middle">9</text>
    <rect x="82" y="80" width="18" height="10" fill="${A}"/><text x="91" y="88" font-size="7" fill="#fff" text-anchor="middle">1</text>`);

  I.cronometro = s(`<circle cx="80" cy="66" r="44" fill="${C}" stroke="${K}" stroke-width="5"/><rect x="72" y="8" width="16" height="10" fill="${K}"/>
    <path d="M80 66 L80 32" stroke="${R}" stroke-width="4"/><path d="M80 66 L104 78" stroke="${K}" stroke-width="3"/>
    <text x="80" y="100" font-size="12" text-anchor="middle" font-family="serif" fill="${B}" font-weight="700">99·7=693</text>`);

  I.chip = s(`<rect x="40" y="24" width="80" height="72" fill="${K}"/>${[0,1,2,3,4,5].map(i=>`<rect x="${46+i*12}" y="14" width="5" height="10" fill="${G}"/><rect x="${46+i*12}" y="96" width="5" height="10" fill="${G}"/>`).join("")}
    <text x="80" y="58" font-size="15" text-anchor="middle" font-family="monospace" fill="${G}">2¹⁰</text>
    <text x="80" y="80" font-size="13" text-anchor="middle" font-family="monospace" fill="#fff">1024</text>`);

  I.pergamena = s(`<path d="M30 18 h96 v84 h-96 z" fill="#f1e2bf" stroke="#a88b4f" stroke-width="2"/><circle cx="30" cy="18" r="8" fill="#d8c08a"/><circle cx="30" cy="102" r="8" fill="#d8c08a"/>
    <text x="78" y="44" font-size="13" text-anchor="middle" font-family="serif" fill="${K}">2 3 5 7 11</text>
    <text x="78" y="64" font-size="13" text-anchor="middle" font-family="serif" fill="${K}">13 17 19 23</text>
    <text x="78" y="90" font-size="22" text-anchor="middle" font-family="serif" fill="${R}">…∞</text>`);

  I.cicala = s(`<ellipse cx="80" cy="66" rx="18" ry="34" fill="${K}"/><circle cx="80" cy="28" r="12" fill="${K}"/><circle cx="71" cy="25" r="4.5" fill="${R}"/><circle cx="89" cy="25" r="4.5" fill="${R}"/>
    <path d="M78 40 Q30 50 40 104 Q60 86 78 60z" fill="#bfe0d2" opacity=".85" stroke="${V}"/><path d="M82 40 Q130 50 120 104 Q100 86 82 60z" fill="#bfe0d2" opacity=".85" stroke="${V}"/>
    <text x="148" y="20" font-size="13" text-anchor="end" font-family="serif" fill="${V}" font-weight="700">13 · 17</text>`);

  I.lucchetto = s(`<path d="M56 54 V38 a24 24 0 0 1 48 0 V54" fill="none" stroke="${K}" stroke-width="9"/><rect x="44" y="52" width="72" height="56" fill="${G}"/>
    <circle cx="80" cy="74" r="7" fill="${K}"/><rect x="77" y="76" width="6" height="16" fill="${K}"/>
    <text x="80" y="118" font-size="9" text-anchor="middle" font-family="monospace" fill="${B}">p · q = 3233</text>`);

  /* ---- icone per i problemi ---- */
  I.caramelle = s(`${[[42,34,A],[118,34,R],[80,62,V],[42,92,B],[118,92,P]].map(([x,y,c])=>`<path d="M${x-27} ${y-7} l11 7 l-11 7z M${x+27} ${y-7} l-11 7 l11 7z" fill="${c}"/><ellipse cx="${x}" cy="${y}" rx="16" ry="10" fill="${c}"/><path d="M${x-7} ${y-7} q5 7 0 14" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>`).join("")}`);
  I.pullman = s(`<rect x="8" y="30" width="144" height="58" rx="6" fill="${G}"/>${[0,1,2,3,4].map(i=>`<rect x="${18+i*24}" y="40" width="18" height="18" fill="#cfe2f3"/>`).join("")}<rect x="138" y="40" width="10" height="30" fill="#cfe2f3"/>
    <circle cx="40" cy="90" r="11" fill="${K}"/><circle cx="120" cy="90" r="11" fill="${K}"/><circle cx="40" cy="90" r="4" fill="#bbb"/><circle cx="120" cy="90" r="4" fill="#bbb"/><rect x="8" y="66" width="144" height="4" fill="${A}"/>`);
  I.faro = s(`<path d="M68 104 L74 34 H90 L96 104z" fill="${C}" stroke="${K}" stroke-width="2"/><path d="M70 82 h24 l1 10 h-26z M72 58 h20 l1 10 h-22z" fill="${R}"/>
    <rect x="72" y="22" width="20" height="12" fill="${G}"/><path d="M70 22 h24 l-12 -10z" fill="${K}"/><path d="M92 26 L156 6 L156 46z" fill="${G}" opacity=".45"/><path d="M72 26 L4 6 L4 46z" fill="${G}" opacity=".45"/><rect x="0" y="104" width="160" height="16" fill="${B}"/>`);
  I.nastro = s(`<path d="M10 40 C40 20 60 70 90 50 S140 40 150 60" stroke="${R}" stroke-width="12" fill="none"/>
    <circle cx="58" cy="94" r="10" fill="none" stroke="${K}" stroke-width="4"/><circle cx="82" cy="98" r="10" fill="none" stroke="${K}" stroke-width="4"/><path d="M64 86 L110 52 M76 90 L118 66" stroke="#8f8676" stroke-width="5"/>`);
  I.biscotti = s(`${[[50,50],[100,46],[76,84],[126,86],[30,92]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="20" fill="#d7a35d" stroke="#a8722f" stroke-width="2"/><circle cx="${x-6}" cy="${y-5}" r="3" fill="#5a3a1a"/><circle cx="${x+7}" cy="${y+2}" r="3" fill="#5a3a1a"/><circle cx="${x-2}" cy="${y+9}" r="2.5" fill="#5a3a1a"/>`).join("")}`);
  I.libri = s(`${[[20,B,90],[40,R,80],[58,V,96],[80,G,84],[100,P,92],[120,A,78]].map(([x,c,h])=>`<rect x="${x}" y="${110-h}" width="${c===G?22:18}" height="${h}" fill="${c}"/><rect x="${x+3}" y="${118-h}" width="${c===G?16:12}" height="3" fill="#fff" opacity=".7"/>`).join("")}<rect x="10" y="110" width="140" height="6" fill="${K}"/>`);
  I.monete = s(`${[[50,80],[62,68],[74,56],[110,84],[118,72]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="22" ry="9" fill="${G}" stroke="#9a7300" stroke-width="2"/>`).join("")}<text x="40" y="34" font-size="22" font-family="serif" fill="${V}" font-weight="700">€</text>`);
  I.mele = s(`${[[34,48,R],[80,40,V],[126,48,R],[57,90,R],[103,90,V]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="17" fill="${c}"/><path d="M${x} ${y-17} q2 -7 6 -9" stroke="#5a3a1a" stroke-width="3" fill="none"/><ellipse cx="${x+9}" cy="${y-21}" rx="6" ry="3" fill="${V}"/>`).join("")}`);
  I.scatole = s(`${[[20,64],[64,64],[108,64],[42,24],[86,24]].map(([x,y])=>`<rect x="${x}" y="${y}" width="40" height="40" fill="#d7a35d" stroke="#8a5a20" stroke-width="2"/><path d="M${x} ${y+12} h40" stroke="#8a5a20"/><rect x="${x+16}" y="${y}" width="8" height="12" fill="#c58b42"/>`).join("")}`);
  I.calendario = s(`<rect x="24" y="16" width="112" height="96" fill="${C}" stroke="${K}" stroke-width="2"/><rect x="24" y="16" width="112" height="22" fill="${R}"/>
    ${[...Array(20)].map((_,i)=>`<rect x="${32+(i%5)*20}" y="${46+Math.floor(i/5)*16}" width="14" height="11" fill="${i===6||i===13?G:L}"/>`).join("")}<rect x="44" y="8" width="6" height="16" fill="${K}"/><rect x="110" y="8" width="6" height="16" fill="${K}"/>`);
  function ruota(cx, cy, z, m, rot, col) {
    const r = m * z / 2, rt = r + m * 0.9, rr = r - m * 1.1, p = 2 * Math.PI / z, pts = [];
    for (let i = 0; i < z; i++) {
      const t = rot * Math.PI / 180 + i * p;
      [[rr, t - p * 0.5], [rr, t - p * 0.27], [rt, t - p * 0.15], [rt, t + p * 0.15], [rr, t + p * 0.27]].forEach(([R, a]) => pts.push(`${(cx + R * Math.cos(a)).toFixed(1)},${(cy + R * Math.sin(a)).toFixed(1)}`));
    }
    return `<polygon points="${pts.join(" ")}" fill="${col}" stroke="${K}" stroke-width="1"/><circle cx="${cx}" cy="${cy}" r="${(rr * 0.35).toFixed(1)}" fill="${C}" stroke="${K}"/><circle cx="${(cx + r * 0.6 * Math.cos(rot * Math.PI / 180)).toFixed(1)}" cy="${(cy + r * 0.6 * Math.sin(rot * Math.PI / 180)).toFixed(1)}" r="2.5" fill="${C}"/>`;
  }
  function coppia(z1, z2, m) {
    const r1 = m * z1 / 2, r2 = m * z2 / 2, tot = r1 + r2, x1 = 80 - tot / 2 + (r1 - r2) / 2, x2 = x1 + tot;
    // dente della prima ruota verso destra (0°), vano della seconda verso sinistra (180°)
    const rot2 = 180 + 180 / z2;
    return s(ruota(x1, 62, z1, m, 0, B) + ruota(x2, 62, z2, m, rot2, A));
  }
  I.ingranaggi = coppia(12, 8, 4.6);
  I.ingranaggi2 = coppia(12, 18, 3.6);
  I.pizza = s(`<circle cx="80" cy="62" r="50" fill="#e8b45a"/><circle cx="80" cy="62" r="42" fill="${R}"/>${[[64,44],[96,50],[70,78],[100,80],[84,60],[56,64]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#f5e6c8"/>`).join("")}
    ${[0,60,120].map(a=>`<path d="M80 62 L${80+50*Math.cos(a*Math.PI/180)} ${62+50*Math.sin(a*Math.PI/180)}" stroke="#e8b45a" stroke-width="2"/><path d="M80 62 L${80-50*Math.cos(a*Math.PI/180)} ${62-50*Math.sin(a*Math.PI/180)}" stroke="#e8b45a" stroke-width="2"/>`).join("")}`);
  I.bici = s(`<circle cx="40" cy="78" r="26" fill="none" stroke="${K}" stroke-width="4"/><circle cx="120" cy="78" r="26" fill="none" stroke="${K}" stroke-width="4"/>
    <path d="M40 78 L70 40 L104 40 L120 78 M70 40 L80 78 L104 40 M80 78 L40 78" stroke="${R}" stroke-width="5" fill="none"/><path d="M64 32 h14 M104 40 L100 28 h10" stroke="${K}" stroke-width="4"/>`);
  I.semaforo = s(`<rect x="62" y="6" width="36" height="96" rx="4" fill="${K}"/><circle cx="80" cy="26" r="11" fill="${R}"/><circle cx="80" cy="54" r="11" fill="#5b4a1a"/><circle cx="80" cy="82" r="11" fill="#1d3b2c"/><rect x="76" y="102" width="8" height="18" fill="${K}"/>`);
  I.piastrelle = s(`${[...Array(4)].map((_,r)=>[...Array(6)].map((_,c)=>`<rect x="${14+c*22}" y="${16+r*22}" width="22" height="22" fill="${(r+c)%2?"#c9e3d5":"#eaf4ee"}" stroke="${V}"/>`).join("")).join("")}<rect x="14" y="16" width="132" height="88" fill="none" stroke="${K}" stroke-width="3"/>`);
  I.dadi = s(`<rect x="22" y="40" width="50" height="50" rx="4" fill="${C}" stroke="${K}" stroke-width="3"/><rect x="88" y="30" width="50" height="50" rx="4" fill="${R}"/>
    ${[[34,52],[60,78],[47,65]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="${K}"/>`).join("")}${[[100,42],[126,42],[100,68],[126,68]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#fff"/>`).join("")}`);
  I.squadra = s(`<path d="M20 104 L20 20 L130 104z" fill="${G}" opacity=".35" stroke="${K}" stroke-width="2"/><path d="M40 92 L40 54 L88 92z" fill="${C}" stroke="${K}"/>
    ${[...Array(10)].map((_,i)=>`<path d="M${20+i*11} 104 v-6" stroke="${K}"/>`).join("")}`);

  I.giardino = s(`<rect x="20" y="10" width="120" height="100" fill="#8cc084" stroke="${V}" stroke-width="3"/>
    <rect x="62" y="42" width="36" height="36" fill="#7fb6e6" stroke="${B}" stroke-width="2"/><path d="M68 56 q6 -4 12 0 t12 0" stroke="#fff" fill="none" stroke-width="1.5"/>
    ${[[34,24],[48,92],[124,26],[118,96],[30,66],[132,60]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="${[R,G,P][(x+y)%3]}"/><circle cx="${x}" cy="${y}" r="1.3" fill="#fff"/>`).join("")}`);
  I.mucchio = s(`${[[22,70,-8],[48,62,12],[74,74,-4],[100,60,20],[124,72,-14],[36,92,6],[62,96,-18],[90,94,10],[116,96,-6],[60,44,25],[88,40,-10]].map(([x,y,a])=>`<rect x="${x-11}" y="${y-11}" width="22" height="22" fill="#c9e3d5" stroke="${V}" stroke-width="1.5" transform="rotate(${a} ${x} ${y})"/>`).join("")}
    <text x="146" y="22" font-size="14" text-anchor="end" font-family="serif" fill="${V}" font-weight="700">× 36</text>`);
  I.quadretti = s(`${[...Array(12)].map((_,r)=>[...Array(12)].map((_,c)=>`<rect x="${38+c*7}" y="${16+r*7}" width="7" height="7" fill="${(r+c)%2?"#dfe8f6":"#fff"}" stroke="#9fb3d6" stroke-width=".5"/>`).join("")).join("")}
    <rect x="38" y="16" width="84" height="84" fill="none" stroke="${B}" stroke-width="2"/><text x="80" y="114" font-size="11" text-anchor="middle" font-family="serif" fill="${B}">12 cm</text>`);


  /* ---- capitolo 2 ---- */
  I.specchio = s(`<line x1="8" y1="78" x2="152" y2="78" stroke="${K}" stroke-width="1.6"/><path d="M154 78 l-7 -4 v8z" fill="${K}"/>
    ${[-5,-4,-3,-2,-1,0,1,2,3,4,5].map(i=>`<line x1="${80+i*13}" y1="74" x2="${80+i*13}" y2="82" stroke="${K}" stroke-width="${i?1:1.8}"/><text x="${80+i*13}" y="94" font-size="7.5" text-anchor="middle" font-family="serif" fill="${i<0?R:i>0?B:K}">${i>0?"+"+i:i<0?"−"+(-i):0}</text>`).join("")}
    <rect x="77.5" y="14" width="5" height="58" fill="#cfe3f3" stroke="${B}" stroke-width="1"/><line x1="79" y1="18" x2="81" y2="66" stroke="#fff" stroke-width="1"/>
    <circle cx="106" cy="78" r="4" fill="${B}"/><circle cx="145" cy="78" r="4" fill="${B}"/><circle cx="54" cy="78" r="4" fill="${R}"/><circle cx="15" cy="78" r="4" fill="${R}"/>
    <path d="M106 70 Q80 40 54 70" stroke="${P}" stroke-width="1.3" fill="none" stroke-dasharray="3 2"/><path d="M145 70 Q80 18 15 70" stroke="${P}" stroke-width="1.3" fill="none" stroke-dasharray="3 2"/>
    <text x="80" y="112" font-size="9" text-anchor="middle" font-family="serif" fill="${P}">2 &lt; 5 &#160; diventa &#160; −2 &gt; −5</text>`);

  /* ---------------- CAPITOLO 3 ---------------- */
  const fz = (x, y, n, d, col, sz) => `<text x="${x}" y="${y}" font-size="${sz||11}" text-anchor="middle" fill="${col||K}" font-family="serif" font-weight="700">${n}</text><line x1="${x-7}" y1="${y+3}" x2="${x+7}" y2="${y+3}" stroke="${col||K}" stroke-width="1"/><text x="${x}" y="${y+14}" font-size="${sz||11}" text-anchor="middle" fill="${col||K}" font-family="serif" font-weight="700">${d}</text>`;
  /* 2/5 = 1/3 + 1/15 con le barre */
  I.egizi = s(`${[0,1,2,3,4].map(i=>`<rect x="${10+i*28}" y="14" width="28" height="22" fill="${i<2?G:C}" stroke="${K}"/>`).join("")}
    ${[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(i=>`<rect x="${10+i*140/15}" y="56" width="${140/15}" height="22" fill="${i<5?A:(i<6?P:C)}" stroke="${K}" stroke-width=".7"/>`).join("")}
    ${fz(24,96,"1","3",A)}${fz(68,96,"1","15",P)}<text x="44" y="104" font-size="12" text-anchor="middle" fill="${K}" font-family="serif">+</text>
    ${fz(150,22,"2","5",K)}`, "0 0 160 118");
  /* corda del monocordo: intera, 1/2, 2/3, 3/4 */
  I.monocordo = s(`${[[1,"1","1","nota base"],[1/2,"1","2","ottava"],[2/3,"2","3","quinta"],[3/4,"3","4","quarta"]].map((r,i)=>{const y=18+i*26, Lx=110*r[0];
    return `<line x1="10" y1="${y}" x2="120" y2="${y}" stroke="${L}" stroke-width="2"/><line x1="10" y1="${y}" x2="${10+Lx}" y2="${y}" stroke="${[B,A,V,P][i]}" stroke-width="3"/>
    <rect x="${8+Lx}" y="${y-5}" width="4" height="10" fill="${K}"/>${fz(136,y-4,r[1],r[2],[B,A,V,P][i],10)}`}).join("")}
    <rect x="6" y="6" width="4" height="90" fill="${K}"/><text x="80" y="114" font-size="10" text-anchor="middle" fill="${K}" font-family="serif">corda vibrante e sue frazioni</text>`);
  /* 1/2 + 1/3 + 1/9 = 17/18 */
  I.cammelli = s(`${Array.from({length:18},(_,i)=>`<rect x="${8+i*8}" y="30" width="8" height="26" fill="${i<9?G:(i<15?A:(i<17?V:C))}" stroke="${K}" stroke-width=".6"/>`).join("")}
    ${fz(44,74,"1","2",K)}${fz(104,74,"1","3",A)}${fz(140,74,"1","9",V)}<text x="152" y="24" font-size="10" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">?</text>
    <path d="M148 28 l4 0" stroke="${R}"/><text x="80" y="16" font-size="10" text-anchor="middle" fill="${K}" font-family="serif">18 parti uguali</text>`);
  /* dimezzamento: 1, 1/2, 1/4, 1/8 */
  I.dimezza = s(`${[1,2,4,8,16].map((d,i)=>`<rect x="${12+i*30}" y="${100-80/d}" width="20" height="${80/d}" fill="${[B,V,A,P,R][i]}"/><text x="${22+i*30}" y="114" font-size="9" text-anchor="middle" fill="${K}" font-family="serif">2<tspan dy="-4" font-size="7">${i?"−"+i:"0"}</tspan></text>`).join("")}
    <line x1="6" y1="100" x2="156" y2="100" stroke="${K}"/>`);
  /* le cifre di 1/7 su un cerchio */
  I.ciclico = s(`<circle cx="80" cy="60" r="42" fill="${C}" stroke="${B}" stroke-width="2"/>${"142857".split("").map((c,i)=>{const a=-Math.PI/2+i*Math.PI/3;
    return `<circle cx="${80+42*Math.cos(a)}" cy="${60+42*Math.sin(a)}" r="11" fill="${[B,A,V,P,R,G][i]}"/><text x="${80+42*Math.cos(a)}" y="${64+42*Math.sin(a)}" font-size="12" text-anchor="middle" fill="#fff" font-family="serif" font-weight="700">${c}</text>`}).join("")}
    ${fz(80,52,"1","7",K,13)}`);
  /* quadrato e diagonale √2 */
  I.diagonale = s(`<rect x="40" y="20" width="76" height="76" fill="${C}" stroke="${K}" stroke-width="2"/><line x1="40" y1="96" x2="116" y2="20" stroke="${R}" stroke-width="2.5"/>
    <text x="78" y="112" font-size="11" text-anchor="middle" fill="${K}" font-family="serif">1</text><text x="30" y="62" font-size="11" text-anchor="middle" fill="${K}" font-family="serif">1</text>
    <path d="M83 69 l3 -2 l4 9 l5.5 -17 h11" fill="none" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/><text x="96.5" y="76" font-size="16" fill="${K}" font-family="serif" font-weight="700">2</text>`);
  /* rettangolo aureo con il quadrato e il rettangolo che resta */
  I.aureo = s(`<rect x="10" y="20" width="140" height="86.5" fill="${C}" stroke="${K}" stroke-width="2"/><rect x="10" y="20" width="86.5" height="86.5" fill="#f3e6c4" stroke="${K}"/>
    <rect x="96.5" y="20" width="53.5" height="53.5" fill="#dfe8f7" stroke="${K}"/><rect x="117" y="73.5" width="33" height="33" fill="#e3f1e8" stroke="${K}"/>
    <path d="M10 106.5 A86.5 86.5 0 0 1 96.5 20 A53.5 53.5 0 0 1 150 73.5 A33 33 0 0 1 117 106.5" fill="none" stroke="${R}" stroke-width="2.2"/>
    <text x="80" y="118" font-size="10" text-anchor="middle" fill="${K}" font-family="serif">base : altezza ≈ 1,618</text>`, "0 0 160 122");
  /* +20% poi −20% */
  I.sconto = s(`<rect x="14" y="40" width="30" height="60" fill="${B}"/><rect x="64" y="28" width="30" height="72" fill="${A}"/><rect x="114" y="42.4" width="30" height="57.6" fill="${V}"/>
    <text x="29" y="34" font-size="10" text-anchor="middle" font-family="serif" fill="${K}">100</text><text x="79" y="22" font-size="10" text-anchor="middle" font-family="serif" fill="${K}">120</text><text x="129" y="36" font-size="10" text-anchor="middle" font-family="serif" fill="${K}">96</text>
    <text x="54" y="70" font-size="9" text-anchor="middle" font-family="serif" fill="${A}">+20%</text><text x="104" y="70" font-size="9" text-anchor="middle" font-family="serif" fill="${V}">−20%</text><line x1="6" y1="100" x2="154" y2="100" stroke="${K}"/>`);
  /* cerchio, diametro e π */
  I.pigreco = s(`<circle cx="64" cy="60" r="40" fill="${C}" stroke="${B}" stroke-width="2.5"/><line x1="24" y1="60" x2="104" y2="60" stroke="${R}" stroke-width="2"/>
    <text x="64" y="54" font-size="10" text-anchor="middle" fill="${R}" font-family="serif">diametro 1</text><text x="64" y="114" font-size="10" text-anchor="middle" fill="${B}" font-family="serif">circonferenza π</text>
    <text x="136" y="40" font-size="18" text-anchor="middle" fill="${K}" font-family="serif" font-style="italic">π</text><text x="136" y="62" font-size="8.5" text-anchor="middle" fill="${K}" font-family="serif">3,14159…</text>`);
  /* scala delle potenze di 10 */
  I.scala10 = s(`<line x1="8" y1="70" x2="152" y2="70" stroke="${K}" stroke-width="2"/>${[-10,-5,0,5,10,15].map((e,i)=>`<line x1="${12+i*27.5}" y1="64" x2="${12+i*27.5}" y2="76" stroke="${K}"/><text x="${12+i*27.5}" y="92" font-size="9" text-anchor="middle" font-family="serif" fill="${K}">10<tspan dy="-4" font-size="7">${e<0?"−"+(-e):e}</tspan></text>`).join("")}
    <circle cx="12" cy="52" r="4" fill="${P}"/><text x="12" y="40" font-size="8" text-anchor="middle" font-family="serif" fill="${P}">atomo</text>
    <rect x="64" y="44" width="4" height="16" fill="${V}"/><text x="67" y="36" font-size="8" text-anchor="middle" font-family="serif" fill="${V}">noi</text>
    <circle cx="${12+3.4*27.5}" cy="52" r="7" fill="${B}"/><text x="${12+3.4*27.5}" y="36" font-size="8" text-anchor="middle" font-family="serif" fill="${B}">Terra</text>
    <circle cx="${12+4.4*27.5}" cy="50" r="9" fill="${G}"/><text x="${12+4.4*27.5}" y="34" font-size="8" text-anchor="middle" font-family="serif" fill="${A}">Sole–Terra</text>
    <text x="80" y="112" font-size="9" text-anchor="middle" font-family="serif" fill="${K}">lunghezze in metri</text>`, "0 0 160 118");
  /* torta divisa in 8 fette, 3 colorate */
  I.torta = s(`${Array.from({length:8},(_,i)=>{const a1=-Math.PI/2+i*Math.PI/4,a2=a1+Math.PI/4;return `<path d="M80 60 L${80+46*Math.cos(a1)} ${60+46*Math.sin(a1)} A46 46 0 0 1 ${80+46*Math.cos(a2)} ${60+46*Math.sin(a2)} Z" fill="${i<3?A:C}" stroke="${K}" stroke-width="1.4"/>`}).join("")}
    ${fz(140,52,"3","8",A,13)}`);

  /* ---- capitolo 4: insiemi e logica ---- */
  /* barbiere: rasoio, pettine e un grande punto di domanda */
  I.barbiere = s(`<rect x="0" y="100" width="160" height="20" fill="${L}"/>
    <rect x="22" y="14" width="10" height="70" fill="#fff" stroke="${K}" stroke-width="1.5"/>${[0,1,2,3,4].map(i=>`<path d="M22 ${20+i*14} L32 ${27+i*14}" stroke="${R}" stroke-width="4"/><path d="M22 ${27+i*14} L32 ${34+i*14}" stroke="${B}" stroke-width="2"/>`).join("")}
    <circle cx="27" cy="10" r="6" fill="${G}"/><rect x="24" y="84" width="6" height="16" fill="${K}"/>
    <path d="M58 64 L104 40 L110 48 L66 74 Z" fill="#cfd6df" stroke="${K}" stroke-width="1.5"/><path d="M58 64 L44 74 Q40 80 46 82 L66 74 Z" fill="${A}" stroke="${K}" stroke-width="1.2"/>
    <rect x="60" y="86" width="58" height="9" fill="${K}"/>${[...Array(12)].map((_,i)=>`<rect x="${62+i*4.6}" y="93" width="2" height="8" fill="${K}"/>`).join("")}
    <text x="138" y="70" font-size="54" text-anchor="middle" font-family="serif" font-weight="700" fill="${R}">?</text>`);
  /* ricerca: casella di testo con due cerchi che si intersecano */
  I.motore = s(`<rect x="8" y="10" width="144" height="26" fill="#fff" stroke="${K}" stroke-width="1.6"/><text x="16" y="28" font-size="12" font-family="monospace" fill="${K}">Venn AND Eulero</text>
    <circle cx="136" cy="22" r="6" fill="none" stroke="${B}" stroke-width="2"/><path d="M140 26 l6 6" stroke="${B}" stroke-width="2.4"/>
    <circle cx="64" cy="78" r="30" fill="${B}" opacity=".25" stroke="${B}" stroke-width="2"/><circle cx="96" cy="78" r="30" fill="${A}" opacity=".25" stroke="${A}" stroke-width="2"/>
    <path d="M80 53 A30 30 0 0 1 80 103 A30 30 0 0 1 80 53Z" fill="${G}"/>
    <text x="48" y="82" font-size="11" text-anchor="middle" font-family="serif" fill="${B}" font-weight="700">Venn</text><text x="113" y="82" font-size="11" text-anchor="middle" font-family="serif" fill="${A}" font-weight="700">Eulero</text>`);
  /* albero di classificazione */
  I.linneo = s(`${[[80,14,"viventi",K]].map(([x,y,t,c])=>`<rect x="${x-30}" y="${y-10}" width="60" height="16" fill="${C}" stroke="${c}"/><text x="${x}" y="${y+2}" font-size="10" text-anchor="middle" font-family="serif" fill="${c}">${t}</text>`).join("")}
    ${[[36,"animali",A],[124,"piante",V]].map(([x,t,c])=>`<line x1="80" y1="20" x2="${x}" y2="44" stroke="${K}"/><rect x="${x-28}" y="44" width="56" height="16" fill="${C}" stroke="${c}"/><text x="${x}" y="56" font-size="10" text-anchor="middle" font-family="serif" fill="${c}">${t}</text>`).join("")}
    ${[[12,"uccelli"],[36,"pesci"],[60,"insetti"],[80,"…"]].map(([x,t])=>`<line x1="36" y1="60" x2="${x}" y2="84" stroke="${K}"/><text x="${x}" y="96" font-size="9" text-anchor="middle" font-family="serif" fill="${A}">${t}</text>`).join("")}
    ${[[100,"felci"],[128,"fiori"],[152,"…"]].map(([x,t])=>`<line x1="124" y1="60" x2="${x}" y2="84" stroke="${K}"/><text x="${x}" y="96" font-size="9" text-anchor="middle" font-family="serif" fill="${V}">${t}</text>`).join("")}
    <path d="M10 108 h140" stroke="${L}" stroke-width="3"/>`);
  /* vetrata con tre cerchi */
  I.vetrata = s(`<path d="M30 116 V44 A50 50 0 0 1 130 44 V116Z" fill="#26324a" stroke="${K}" stroke-width="3"/>
    <circle cx="68" cy="58" r="24" fill="${B}" opacity=".75"/><circle cx="92" cy="58" r="24" fill="${R}" opacity=".7"/><circle cx="80" cy="79" r="24" fill="${G}" opacity=".7"/>
    ${[68,92].map(x=>`<circle cx="${x}" cy="58" r="24" fill="none" stroke="${K}" stroke-width="1.6"/>`).join("")}<circle cx="80" cy="79" r="24" fill="none" stroke="${K}" stroke-width="1.6"/>
    <path d="M30 104 H130" stroke="${K}" stroke-width="2"/><path d="M80 104 V116" stroke="${K}" stroke-width="2"/>`);
  /* circuito: interruttori in serie e lampadina */
  I.circuito = s(`<path d="M18 30 H52 M76 22 L56 30 M80 30 H100 M124 22 L104 30 M128 30 H142 V96 H18 V30" fill="none" stroke="${K}" stroke-width="2.4"/>
    ${[52,76,100,124].map(x=>`<circle cx="${x}" cy="30" r="3.4" fill="${C}" stroke="${K}" stroke-width="1.6"/>`).join("")}
    <circle cx="80" cy="96" r="13" fill="${G}" stroke="${K}" stroke-width="2"/><path d="M73 89 l14 14 M87 89 l-14 14" stroke="${K}" stroke-width="1.6"/>
    <rect x="10" y="56" width="16" height="18" fill="${C}" stroke="${K}" stroke-width="1.8"/><text x="18" y="69" font-size="11" text-anchor="middle" font-family="serif" fill="${K}">+</text>
    <text x="64" y="16" font-size="11" text-anchor="middle" font-family="serif" fill="${B}" font-weight="700">p</text><text x="112" y="16" font-size="11" text-anchor="middle" font-family="serif" fill="${B}" font-weight="700">q</text>
    <text x="80" y="62" font-size="13" text-anchor="middle" font-family="serif" fill="${R}" font-weight="700">p ∧ q</text>`);
  /* cane accucciato e silenzioso, luna */
  I.cane = s(`<rect x="0" y="0" width="160" height="120" fill="#26324a"/><circle cx="130" cy="24" r="12" fill="${G}"/><circle cx="135" cy="20" r="11" fill="#26324a"/>
    <rect x="0" y="96" width="160" height="24" fill="#3a3527"/>
    <ellipse cx="74" cy="88" rx="38" ry="14" fill="#a3743f"/><circle cx="112" cy="78" r="13" fill="#a3743f"/><path d="M104 70 q-6 -12 2 -14 q4 6 4 12z" fill="#6e4a26"/>
    <ellipse cx="124" cy="82" rx="7" ry="5" fill="#a3743f"/><circle cx="130" cy="81" r="2.2" fill="${K}"/><path d="M110 78 q3 2 6 0" stroke="${K}" stroke-width="1.4" fill="none"/>
    <path d="M38 88 q-14 -6 -12 6" stroke="#a3743f" stroke-width="5" fill="none"/>
    <text x="40" y="40" font-size="13" font-family="serif" fill="#fff" font-style="italic">zzz…</text>`);
  /* n² + n + 41 */
  I.eulero41 = s(`<rect x="10" y="8" width="140" height="104" fill="#fff" stroke="${K}" stroke-width="1.4"/>
    <text x="80" y="28" font-size="13" text-anchor="middle" font-family="serif" fill="${B}" font-style="italic">n² + n + 41</text>
    ${[["0","41",V],["1","43",V],["2","47",V],["…","…",K],["39","1601",V],["40","1681 = 41²",R]].map(([n,v,c],i)=>`<text x="40" y="${46+i*12}" font-size="10" text-anchor="middle" font-family="serif" fill="${K}">${n}</text><text x="98" y="${46+i*12}" font-size="10" text-anchor="middle" font-family="serif" fill="${c}" font-weight="700">${v}</text>`).join("")}
    <line x1="62" y1="36" x2="62" y2="110" stroke="${L}" stroke-width="1.4"/>`);

  /* ---- CAPITOLO 5 ---- */
  /* rete di conoscenze: persone (punti) e collegamenti */
  I.rete = s(`<rect width="160" height="120" fill="${C}"/>
    ${[[20,30,52,18],[52,18,88,34],[88,34,124,20],[124,20,146,48],[20,30,30,70],[30,70,64,62],[64,62,88,34],[64,62,96,86],[96,86,130,80],[130,80,146,48],[30,70,40,104],[96,86,78,108],[130,80,140,108],[52,18,64,62]].map(([a,b,c,d])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#b9ab8c" stroke-width="1.6"/>`).join("")}
    <path d="M20 30 L30 70 L64 62 L96 86 L130 80" fill="none" stroke="${R}" stroke-width="3"/>
    ${[[20,30,B],[52,18,A],[88,34,V],[124,20,P],[146,48,A],[30,70,V],[64,62,B],[96,86,P],[130,80,G],[40,104,A],[78,108,B],[140,108,V]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="7" fill="${c}" stroke="#fff" stroke-width="1.5"/><circle cx="${x}" cy="${y-2}" r="2.2" fill="#fff"/>`).join("")}`);
  /* sasso, carta, forbice in cerchio con le frecce «batte» */
  I.morra = s(`<rect width="160" height="120" fill="${C}"/>
    <path d="M42 26 C30 20 20 30 24 44 C20 56 34 64 46 58 C60 62 66 48 60 38 C64 28 54 20 42 26Z" fill="#9b958a" stroke="${K}" stroke-width="1.5"/>
    <path d="M34 36 q6 -4 12 2 M38 50 q8 2 12 -4" stroke="#6f6a60" stroke-width="1.4" fill="none"/>
    <rect x="102" y="18" width="40" height="48" fill="#fff" stroke="${K}" stroke-width="1.5"/><path d="M108 28 H136 M108 36 H136 M108 44 H132 M108 52 H128" stroke="${L}" stroke-width="2"/>
    <circle cx="70" cy="100" r="7" fill="none" stroke="${R}" stroke-width="3"/><circle cx="90" cy="100" r="7" fill="none" stroke="${R}" stroke-width="3"/>
    <path d="M75 95 L104 74 M85 95 L58 74" stroke="#7a8794" stroke-width="4" stroke-linecap="round"/>
    <path d="M58 74 L70 86" stroke="${B}" stroke-width="2" fill="none"/>
    <path d="M44 66 Q46 92 60 98" fill="none" stroke="${V}" stroke-width="2.4"/><polygon points="60,98 50,97 54,90" fill="${V}"/>
    <path d="M104 98 Q122 90 122 72" fill="none" stroke="${V}" stroke-width="2.4"/><polygon points="122,72 126,82 118,81" fill="${V}"/>
    <path d="M98 36 Q80 24 66 30" fill="none" stroke="${V}" stroke-width="2.4"/><polygon points="66,30 74,24 75,32" fill="${V}"/>`);
  /* orologio: 9 + 5 = 2 */
  I.orologio = s(`<rect width="160" height="120" fill="${C}"/>
    <circle cx="80" cy="60" r="50" fill="#fff" stroke="${K}" stroke-width="3"/>
    ${Array.from({length:12},(_, i)=>{const a=(i+1)*Math.PI/6-Math.PI/2;return `<text x="${(80+38*Math.cos(a)).toFixed(1)}" y="${(64+38*Math.sin(a)).toFixed(1)}" font-size="11" text-anchor="middle" font-family="serif" fill="${i+1===2||i+1===9?R:K}" font-weight="${i+1===2||i+1===9?700:400}">${i+1}</text>`}).join("")}
    <path d="M50 60 A30 30 0 0 1 102.3 39.9" fill="none" stroke="${V}" stroke-width="3" stroke-dasharray="5 3"/><polygon points="104.3,42.4 102.6,32.4 95.3,37.7" fill="${V}"/>
    <line x1="80" y1="60" x2="58" y2="60" stroke="${K}" stroke-width="4" stroke-linecap="round"/><line x1="80" y1="60" x2="80" y2="24" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="80" cy="60" r="3.5" fill="${R}"/>
    <text x="80" y="118" font-size="10" text-anchor="middle" font-family="serif" fill="${V}" font-weight="700">+ 5 ore</text>`);
  /* dizionario aperto con le parole in ordine */
  I.dizionario = s(`<rect width="160" height="120" fill="${C}"/>
    <path d="M10 26 Q45 16 80 26 L80 110 Q45 100 10 110Z" fill="#fff" stroke="${K}" stroke-width="1.6"/>
    <path d="M150 26 Q115 16 80 26 L80 110 Q115 100 150 110Z" fill="#fff" stroke="${K}" stroke-width="1.6"/>
    <rect x="70" y="8" width="20" height="14" fill="${R}"/><text x="80" y="19" font-size="11" text-anchor="middle" font-family="serif" fill="#fff" font-weight="700">M</text>
    ${["mare","marea","marina","marmo","marte"].map((w,i)=>`<text x="18" y="${42+i*13}" font-size="10" font-family="serif" fill="${K}"><tspan fill="${B}" font-weight="700">mar</tspan>${w.slice(3)}</text><line x1="50" y1="${39+i*13}" x2="74" y2="${39+i*13}" stroke="${L}" stroke-width="2"/>`).join("")}
    ${["masso","matita","mattone","mazzo","meta"].map((w,i)=>`<text x="88" y="${42+i*13}" font-size="10" font-family="serif" fill="${K}"><tspan fill="${A}" font-weight="700">${w.slice(0,2)}</tspan>${w.slice(2)}</text><line x1="124" y1="${39+i*13}" x2="144" y2="${39+i*13}" stroke="${L}" stroke-width="2"/>`).join("")}`);
  /* tessera con codice: persona → codice (una freccia sola) */
  I.codice = s(`<rect width="160" height="120" fill="${C}"/>
    <rect x="14" y="20" width="132" height="82" fill="#e6efe2" stroke="${V}" stroke-width="2"/><rect x="14" y="20" width="132" height="16" fill="${V}"/>
    <text x="80" y="32" font-size="9" text-anchor="middle" font-family="serif" fill="#fff" font-weight="700">TESSERA DI ESEMPIO</text>
    <rect x="22" y="44" width="30" height="36" fill="#fff" stroke="${K}"/><circle cx="37" cy="56" r="7" fill="#c9b48f"/><path d="M25 80 q12 -18 24 0z" fill="#c9b48f"/>
    <text x="60" y="52" font-size="8" font-family="serif" fill="${K}">Codice</text>
    <text x="60" y="64" font-size="9.5" font-family="monospace" fill="${K}" font-weight="700">XXXYYY00A00</text>
    <text x="60" y="76" font-size="9.5" font-family="monospace" fill="${K}" font-weight="700">A000Z</text>
    ${Array.from({length:30},(_, i)=>`<rect x="${24+i*3.7}" y="86" width="${[1,2,1,3,1,2][i%6]}" height="12" fill="${K}"/>`).join("")}`);
  /* due dischi dell'alfabeto spostati di tre posti */
  I.cesare = s(`<rect width="160" height="120" fill="${C}"/>
    <circle cx="80" cy="60" r="54" fill="#f3ead6" stroke="${K}" stroke-width="1.6"/><circle cx="80" cy="60" r="36" fill="#fff" stroke="${K}" stroke-width="1.6"/><circle cx="80" cy="60" r="18" fill="${C}" stroke="${K}"/>
    ${"ABCDEFGHILMNOPQRSTUVZ".split("").map((c,i)=>{const a=i*2*Math.PI/21-Math.PI/2, b=c==="A"||c==="R";return `<text x="${(80+45*Math.cos(a)).toFixed(1)}" y="${(63.5+45*Math.sin(a)).toFixed(1)}" font-size="9" text-anchor="middle" font-family="serif" fill="${b?R:K}" font-weight="${b?700:400}">${c}</text>`}).join("")}
    ${"ABCDEFGHILMNOPQRSTUVZ".split("").map((c,i)=>{const a=(i-3)*2*Math.PI/21-Math.PI/2, b=c==="D"||c==="U";return `<text x="${(80+27*Math.cos(a)).toFixed(1)}" y="${(63+27*Math.sin(a)).toFixed(1)}" font-size="8" text-anchor="middle" font-family="serif" fill="${b?B:K}" font-weight="${b?700:400}">${c}</text>`}).join("")}
    <text x="80" y="64" font-size="9" text-anchor="middle" font-family="serif" fill="${K}" font-weight="700">+3</text>`);
  /* grafico a linee in stile antico, due serie e area fra le curve */
  I.playfair = s(`<rect width="160" height="120" fill="#efe5c8"/><rect x="14" y="10" width="136" height="92" fill="#f8f1dc" stroke="#7a6440" stroke-width="1.4"/>
    ${[0,1,2,3,4,5,6].map(i=>`<line x1="${14+i*22.7}" y1="10" x2="${14+i*22.7}" y2="102" stroke="#d6c69c"/>`).join("")}${[0,1,2,3].map(j=>`<line x1="14" y1="${33+j*23}" x2="150" y2="${33+j*23}" stroke="#d6c69c"/>`).join("")}
    <path d="M14 80 C40 76 56 70 76 58 S120 30 150 26 L150 46 C124 52 104 64 84 70 S38 86 14 88Z" fill="#e8b9a8" opacity=".75"/>
    <path d="M14 80 C40 76 56 70 76 58 S120 30 150 26" fill="none" stroke="${R}" stroke-width="2.4"/>
    <path d="M14 88 C38 86 64 76 84 70 S124 52 150 46" fill="none" stroke="#c9a227" stroke-width="2.4"/>
    <text x="82" y="114" font-size="9" text-anchor="middle" font-family="serif" font-style="italic" fill="#5b4a2e">anni →</text>`);
  /* Boyle: tubo a J con aria e mercurio, accanto l'iperbole */
  I.boyle = s(`<rect width="160" height="120" fill="${C}"/>
    <path d="M24 12 V92 Q24 108 40 108 Q56 108 56 92 V40" fill="none" stroke="${K}" stroke-width="7"/>
    <path d="M24 12 V92 Q24 108 40 108 Q56 108 56 92 V40" fill="none" stroke="#fff" stroke-width="4"/>
    <path d="M24 60 V92 Q24 108 40 108 Q56 108 56 92 V30" fill="none" stroke="#9aa4b8" stroke-width="4"/>
    <rect x="22" y="12" width="4" height="48" fill="#cfe3f5"/><text x="12" y="38" font-size="9" font-family="serif" fill="${B}" font-weight="700" transform="rotate(-90 12 38)">aria</text>
    <line x1="76" y1="104" x2="152" y2="104" stroke="${K}" stroke-width="1.4"/><line x1="80" y1="108" x2="80" y2="14" stroke="${K}" stroke-width="1.4"/>
    <path d="${Array.from({length:40},(_, i)=>{const p=1+i*0.18;return (i?"L":"M")+(80+p*9).toFixed(1)+" "+(104-80/p).toFixed(1)}).join(" ")}" fill="none" stroke="${R}" stroke-width="2.4"/>
    <text x="150" y="116" font-size="9" text-anchor="end" font-family="serif" font-style="italic" fill="${K}">pressione</text>
    <text x="84" y="20" font-size="9" font-family="serif" font-style="italic" fill="${K}">volume</text>`);
  /* piano inclinato con le posizioni della sfera a tempi uguali: 1, 4, 9, 16 */
  I.galileo = s(`<rect width="160" height="120" fill="${C}"/>
    <polygon points="8,104 152,104 8,24" fill="#e2d3b0" stroke="${K}" stroke-width="1.6"/>
    ${[0,1,4,9,16].map((d,i)=>{const t=d/16, x=8+t*144, y=24+t*80;return `<circle cx="${(x+5).toFixed(1)}" cy="${(y-8).toFixed(1)}" r="5" fill="${i===0?K:R}" opacity="${i===0?1:0.35+0.15*i}"/><line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x+4).toFixed(1)}" y2="${(y+7).toFixed(1)}" stroke="${K}"/>`}).join("")}
    ${[["1",22,40],["3",52,58],["5",92,80],["7",134,104]].map(([n,x,y])=>`<text x="${x}" y="${y+12}" font-size="10" text-anchor="middle" font-family="serif" fill="${B}" font-weight="700">${n}</text>`).join("")}
    <text x="104" y="40" font-size="10" font-family="serif" fill="${K}" font-style="italic">spazi come</text><text x="104" y="52" font-size="10" font-family="serif" fill="${K}" font-style="italic">1, 3, 5, 7…</text>`);


  /* ---- CAPITOLO 6 ---- */
  /* lettera cifrata con sigillo: simboli al posto delle parole */
  I.cifrario = s(`<rect width="160" height="120" fill="${C}"/>
    <path d="M22 14 h108 l8 8 v84 h-116z" fill="#f3e6c4" stroke="#8a6d3b" stroke-width="1.6"/><path d="M130 14 v8 h8" fill="none" stroke="#8a6d3b" stroke-width="1.4"/>
    ${["Δ ♄ 7 ⊕ ψ 3 ☿ ∞","♃ ϟ 2 Ω ☉ 9 ✠ Ξ","8 Φ ♂ λ Θ 4 Ψ ♀","Σ 1 ☽ ∂ 6 Ж ⊗ 5"].map((r,i)=>`<text x="30" y="${36+i*16}" font-size="11" font-family="serif" fill="#3a2a14" letter-spacing="1.5">${r}</text>`).join("")}
    <circle cx="116" cy="98" r="12" fill="${R}"/><circle cx="116" cy="98" r="7" fill="none" stroke="#f3c9c4" stroke-width="1.4"/>
    <text x="34" y="104" font-size="10" font-family="serif" font-style="italic" fill="${B}" font-weight="700">x = ?</text>`);
  /* un segmento, un quadrato e un cubo: grado 1, 2, 3 */
  I.omogeneita = s(`<rect width="160" height="120" fill="${C}"/>
    <line x1="12" y1="78" x2="44" y2="78" stroke="${B}" stroke-width="4"/>
    <rect x="58" y="46" width="32" height="32" fill="#cfdcf5" stroke="${B}" stroke-width="2"/>
    <path d="M104 52 h32 v32 h-32z" fill="#cfdcf5" stroke="${B}" stroke-width="2"/><path d="M104 52 l14 -12 h32 l-14 12z" fill="#e3ebf9" stroke="${B}" stroke-width="2"/><path d="M136 52 l14 -12 v32 l-14 12z" fill="#b5c8ee" stroke="${B}" stroke-width="2"/>
    ${[["a",28,"1"],["a²",74,"2"],["a³",128,"3"]].map(([t,x,g])=>`<text x="${x}" y="102" font-size="14" text-anchor="middle" font-family="serif" font-style="italic" fill="${K}">${t}</text><text x="${x}" y="116" font-size="9" text-anchor="middle" font-family="serif" fill="${A}">grado ${g}</text>`).join("")}
    <text x="80" y="22" font-size="11" text-anchor="middle" font-family="serif" fill="${R}" font-weight="700">m + m² + m³ ?</text>`);
  /* testa con fumetto: n → 2n → 2n + 10 → n + 5 → 5 */
  I.numeropensato = s(`<rect width="160" height="120" fill="${C}"/>
    <circle cx="34" cy="80" r="20" fill="#e9c9a0" stroke="${K}" stroke-width="1.4"/><path d="M14 76 q20 -26 40 0" fill="#5a3b22"/><circle cx="28" cy="82" r="2" fill="${K}"/><circle cx="41" cy="82" r="2" fill="${K}"/><path d="M29 91 q5 4 10 0" fill="none" stroke="${K}" stroke-width="1.4"/>
    <path d="M16 100 q18 -6 36 0 v20 h-36z" fill="${B}"/>
    <circle cx="58" cy="56" r="3" fill="#fff" stroke="${K}"/><circle cx="66" cy="46" r="4.5" fill="#fff" stroke="${K}"/>
    <rect x="70" y="8" width="84" height="64" rx="12" fill="#fff" stroke="${K}" stroke-width="1.4"/>
    ${["n","2n","2n + 10","n + 5","5"].map((t,i)=>`<text x="112" y="${22+i*11.5}" font-size="${i===4?12:10}" text-anchor="middle" font-family="serif" ${i<4?'font-style="italic"':""} fill="${i===4?R:K}" font-weight="${i===4?700:400}">${t}</text>`).join("")}`);
  /* altare cubico di spigolo l e altare di spigolo 2l: 8 cubi */
  I.delo = s(`<rect width="160" height="120" fill="${C}"/>
    <rect x="0" y="104" width="160" height="16" fill="${L}"/>
    <path d="M14 104 v-22 h22 v22z" fill="#e8dcc0" stroke="${K}" stroke-width="1.4"/><path d="M14 82 l9 -7 h22 l-9 7z" fill="#f4ecd8" stroke="${K}" stroke-width="1.4"/><path d="M36 82 l9 -7 v22 l-9 7z" fill="#d6c7a2" stroke="${K}" stroke-width="1.4"/>
    <text x="25" y="116" font-size="10" text-anchor="middle" font-family="serif" font-style="italic" fill="${K}">l</text>
    ${[[0,0],[1,0],[0,1],[1,1]].map(([i,j])=>`<rect x="${70+i*28}" y="${48+j*28}" width="28" height="28" fill="#e8dcc0" stroke="${K}" stroke-width="1.2"/>`).join("")}
    <path d="M70 48 l18 -14 h56 l-18 14z" fill="#f4ecd8" stroke="${K}" stroke-width="1.4"/><path d="M98 48 l18 -14" stroke="${K}"/><path d="M79 41 h56" stroke="${K}"/>
    <path d="M126 48 l18 -14 v56 l-18 14z" fill="#d6c7a2" stroke="${K}" stroke-width="1.4"/><path d="M126 76 l18 -14" stroke="${K}"/><path d="M135 41 v56" stroke="${K}"/>
    <text x="98" y="116" font-size="10" text-anchor="middle" font-family="serif" font-style="italic" fill="${K}">2l</text>
    <text x="104" y="22" font-size="12" text-anchor="middle" font-family="serif" fill="${R}" font-weight="700">× 8</text>`);
  /* piscina in sezione: volume : area del fondo = profondità */
  I.piscina = s(`<rect width="160" height="120" fill="${C}"/>
    <rect x="0" y="34" width="160" height="10" fill="#cfc6b0"/>
    <path d="M18 44 h124 v56 h-124z" fill="#9fd0ea" stroke="#3d7fa6" stroke-width="2"/>
    <path d="M18 54 q15 -6 31 0 t31 0 t31 0 t31 0" fill="none" stroke="#fff" stroke-width="1.6" opacity=".8"/>
    <line x1="150" y1="44" x2="150" y2="100" stroke="${R}" stroke-width="1.6"/><path d="M150 44 l-3 7 h6z M150 100 l-3 -7 h6z" fill="${R}"/>
    <text x="154" y="76" font-size="10" font-family="serif" fill="${R}" font-weight="700" transform="rotate(-90 156 76)">? m</text>
    <text x="80" y="80" font-size="11" text-anchor="middle" font-family="serif" fill="#1d4f6e" font-weight="700">300 m³</text>
    <text x="80" y="114" font-size="10" text-anchor="middle" font-family="serif" fill="${K}">fondo 150 m²</text>
    <text x="80" y="22" font-size="11" text-anchor="middle" font-family="serif" fill="${K}">m³ : m² = m</text>`);
  /* schermo di un computer con un calcolo letterale */
  I.cas = s(`<rect width="160" height="120" fill="${C}"/>
    <rect x="18" y="10" width="124" height="80" rx="4" fill="${K}"/><rect x="24" y="16" width="112" height="66" fill="#11281c"/>
    <text x="30" y="32" font-size="10" font-family="monospace" fill="#7ee0a0">&gt; (2*a^2*b)^3</text>
    <text x="30" y="46" font-size="10" font-family="monospace" fill="#d6f5df">  8 a^6 b^3</text>
    <text x="30" y="62" font-size="10" font-family="monospace" fill="#7ee0a0">&gt; 3a + 2a</text>
    <text x="30" y="76" font-size="10" font-family="monospace" fill="#d6f5df">  5 a</text>
    <rect x="68" y="90" width="24" height="12" fill="#6d665a"/><rect x="46" y="102" width="68" height="6" fill="#6d665a"/>`);
  I.ingranaggi = (() => {
    /* ruote con lo stesso passo dei denti (modulo 4): raggi primitivi 24 e 36, interasse 60; la seconda ruota è sfasata di mezzo dente */
    const ruota = (cx, cy, n, fase, col) => {
      const m = 4, r = m * n / 2, rp = r - 5, rt = r + 4, p = 2 * Math.PI / n; let d = "";
      for (let i = 0; i < n; i++) {
        const c = fase + i * p, pt = (rr, a) => (cx + rr * Math.cos(a)).toFixed(2) + " " + (cy + rr * Math.sin(a)).toFixed(2);
        d += (i ? "L" : "M") + pt(rp, c - 0.5 * p) + " L" + pt(rp, c - 0.3 * p) + " L" + pt(rt, c - 0.17 * p) + " L" + pt(rt, c + 0.17 * p) + " L" + pt(rp, c + 0.3 * p) + " ";
      }
      return `<path d="${d}Z" fill="${col}" stroke="${K}" stroke-width="0.8"/><circle cx="${cx}" cy="${cy}" r="${r * 0.42}" fill="${C}" stroke="${K}" stroke-width="0.8"/>
        <text x="${cx}" y="${cy + 4}" font-size="11" text-anchor="middle" font-family="serif" fill="${K}" font-weight="700">${n}</text>`;
    };
    return s(`<rect width="160" height="120" fill="${C}"/>${ruota(46, 56, 12, 0, B)}${ruota(107, 56, 18, Math.PI + Math.PI / 18, A)}
      <circle cx="66" cy="56" r="1.7" fill="${R}"/><circle cx="77.4" cy="50.8" r="1.7" fill="${R}"/>
      <text x="80" y="112" font-size="10" text-anchor="middle" font-family="serif" fill="${K}">mcm(12; 18) = 36</text>`);
  })();
  /* due ruote dentate da 12 e 18 denti che ingranano */
  /* corpo che cade e formula con le unità */
  I.fourier = s(`<rect width="160" height="120" fill="${C}"/>
    <line x1="30" y1="10" x2="30" y2="108" stroke="${K}" stroke-width="1.2" stroke-dasharray="3 3"/>
    ${[0,1,2,3].map(t=>`<circle cx="30" cy="${14+t*t*10}" r="5" fill="${R}" opacity="${0.35+0.2*t}"/><text x="40" y="${18+t*t*10}" font-size="9" font-family="serif" fill="${K}">t = ${t} s</text>`).join("")}
    <rect x="76" y="34" width="78" height="54" fill="#fff" stroke="${B}" stroke-width="1.4"/>
    <text x="115" y="54" font-size="11" text-anchor="middle" font-family="serif" fill="${B}"><tspan font-style="italic">s</tspan> = ½ <tspan font-style="italic">g t</tspan>²</text>
    <text x="115" y="76" font-size="10" text-anchor="middle" font-family="serif" fill="${K}">m/s² · s² = m</text>`);

  /* ---- CAPITOLO 7 ---- */
  /* schema di Horner: scatole una dentro l'altra ((3x − 2)x + 5)x − 1 */
  I.horner = s(`<rect width="160" height="120" fill="${C}"/>
    <rect x="8" y="34" width="144" height="56" fill="#fff" stroke="${B}" stroke-width="1.4"/>
    <rect x="16" y="42" width="98" height="40" fill="#e3ebf9" stroke="${B}" stroke-width="1.2"/>
    <rect x="24" y="50" width="54" height="24" fill="#cfdcf5" stroke="${B}" stroke-width="1.2"/>
    <text x="51" y="66" font-size="11" text-anchor="middle" font-family="serif" fill="${K}">3<tspan font-style="italic">x</tspan> − 2</text>
    <text x="96" y="66" font-size="11" text-anchor="middle" font-family="serif" fill="${K}">· <tspan font-style="italic">x</tspan> + 5</text>
    <text x="134" y="66" font-size="11" text-anchor="middle" font-family="serif" fill="${K}">· <tspan font-style="italic">x</tspan> − 1</text>
    <text x="80" y="22" font-size="10" text-anchor="middle" font-family="serif" fill="${R}" font-weight="700">3 moltiplicazioni invece di 6</text>
    <text x="80" y="108" font-size="10" text-anchor="middle" font-family="serif" fill="${K}">3<tspan font-style="italic">x</tspan>³ − 2<tspan font-style="italic">x</tspan>² + 5<tspan font-style="italic">x</tspan> − 1</text>`);
  /* addizione in colonna di numeri accanto a polinomi incolonnati */
  I.colonne = s(`<rect width="160" height="120" fill="${C}"/>
    ${[["","3","5","2"],["+","4","1","7"]].map((r,i)=>r.map((c,j)=>`<text x="${14+j*16}" y="${40+i*18}" font-size="14" text-anchor="middle" font-family="serif" fill="${K}">${c}</text>`).join("")).join("")}
    <line x1="8" y1="64" x2="70" y2="64" stroke="${K}" stroke-width="1.4"/>
    ${["7","6","9"].map((c,j)=>`<text x="${30+j*16}" y="82" font-size="14" text-anchor="middle" font-family="serif" fill="${B}" font-weight="700">${c}</text>`).join("")}
    <text x="38" y="22" font-size="8" text-anchor="middle" font-family="serif" fill="${A}">h  da  u</text>
    <line x1="80" y1="14" x2="80" y2="104" stroke="${L}" stroke-width="1.4"/>
    <text x="120" y="40" font-size="11" text-anchor="middle" font-family="serif" fill="${K}">3<tspan font-style="italic">x</tspan>² + 5<tspan font-style="italic">x</tspan> + 2</text>
    <text x="120" y="58" font-size="11" text-anchor="middle" font-family="serif" fill="${K}">+ 4<tspan font-style="italic">x</tspan>² + <tspan font-style="italic">x</tspan> + 7</text>
    <line x1="88" y1="64" x2="154" y2="64" stroke="${K}" stroke-width="1.4"/>
    <text x="120" y="82" font-size="11" text-anchor="middle" font-family="serif" fill="${B}" font-weight="700">7<tspan font-style="italic">x</tspan>² + 6<tspan font-style="italic">x</tspan> + 9</text>
    <text x="80" y="114" font-size="9" text-anchor="middle" font-family="serif" fill="${R}">con <tspan font-style="italic">x</tspan> = 10 è la stessa somma</text>`);
  /* moltiplicazione per gelosia: 47 · 36 = 1692 */
  I.gelosia = s(`<rect width="160" height="120" fill="${C}"/>
    ${[0,1].map(i=>[0,1].map(j=>`<rect x="${48+i*30}" y="${26+j*30}" width="30" height="30" fill="#fff" stroke="${K}" stroke-width="1.2"/><line x1="${48+i*30+30}" y1="${26+j*30}" x2="${48+i*30}" y2="${26+j*30+30}" stroke="${A}" stroke-width="1"/>`).join("")).join("")}
    ${[[4,3,[1,2]],[7,3,[2,1]],[4,6,[2,4]],[7,6,[4,2]]].map(([a,b,[d,u]],k)=>{const i=k%2,j=Math.floor(k/2);return `<text x="${48+i*30+9}" y="${26+j*30+13}" font-size="10" text-anchor="middle" font-family="serif" fill="${B}">${d}</text><text x="${48+i*30+21}" y="${26+j*30+26}" font-size="10" text-anchor="middle" font-family="serif" fill="${B}">${u}</text>`;}).join("")}
    <text x="63" y="20" font-size="13" text-anchor="middle" font-family="serif" fill="${K}" font-weight="700">4</text><text x="93" y="20" font-size="13" text-anchor="middle" font-family="serif" fill="${K}" font-weight="700">7</text>
    <text x="116" y="46" font-size="13" text-anchor="middle" font-family="serif" fill="${K}" font-weight="700">3</text><text x="116" y="76" font-size="13" text-anchor="middle" font-family="serif" fill="${K}" font-weight="700">6</text>
    <text x="80" y="108" font-size="11" text-anchor="middle" font-family="serif" fill="${R}" font-weight="700">47 · 36 = 1692</text>
    <path d="M4 14 h22 v80 h-22z M134 14 h22 v80 h-22z" fill="#a9875a" opacity=".45"/>
    ${[0,1,2,3,4,5].map(k=>`<line x1="4" y1="${22+k*13}" x2="26" y2="${22+k*13}" stroke="#7a5c34" stroke-width="1"/><line x1="134" y1="${22+k*13}" x2="156" y2="${22+k*13}" stroke="#7a5c34" stroke-width="1"/>`).join("")}`);
  /* il quadrato di Euclide diviso in quattro parti, con le lettere greche */
  I.euclide = s(`<rect width="160" height="120" fill="${C}"/>
    <rect x="44" y="10" width="62" height="62" fill="#e8dcc0" stroke="${K}" stroke-width="1.4"/>
    <rect x="106" y="10" width="34" height="62" fill="#f4ecd8" stroke="${K}" stroke-width="1.4"/>
    <rect x="44" y="72" width="62" height="34" fill="#f4ecd8" stroke="${K}" stroke-width="1.4"/>
    <rect x="106" y="72" width="34" height="34" fill="#d6c7a2" stroke="${K}" stroke-width="1.4"/>
    <line x1="44" y1="10" x2="140" y2="106" stroke="${K}" stroke-width="1" stroke-dasharray="3 3"/>
    ${[["Α",40,8],["Β",144,8],["Γ",40,114],["Δ",144,114]].map(([t,x,y])=>`<text x="${x}" y="${y}" font-size="10" text-anchor="middle" font-family="serif" fill="${K}">${t}</text>`).join("")}
    <text x="75" y="45" font-size="12" text-anchor="middle" font-family="serif" font-style="italic" fill="${K}">a²</text>
    <text x="123" y="45" font-size="11" text-anchor="middle" font-family="serif" font-style="italic" fill="${K}">ab</text>
    <text x="75" y="93" font-size="11" text-anchor="middle" font-family="serif" font-style="italic" fill="${K}">ab</text>
    <text x="123" y="93" font-size="11" text-anchor="middle" font-family="serif" font-style="italic" fill="${K}">b²</text>
    <path d="M10 30 q8 -8 16 0 v70 q-8 8 -16 0z" fill="#f3e6c4" stroke="#8a6d3b" stroke-width="1.2"/><path d="M14 44 h8 M14 54 h8 M14 64 h8 M14 74 h8" stroke="#8a6d3b" stroke-width=".8"/>`);
  /* il cubo del binomio di Montessori: cubo rosso, cubetto blu, prismi con le facce rosse e blu */
  I.cubomontessori = (() => {
    const cubo = (x, y, w, d, h, f, top) => `<path d="M${x} ${y} h${w} v${h} h-${w}z" fill="${f}" stroke="${K}" stroke-width="1"/><path d="M${x} ${y} l${d*.6} ${-d*.45} h${w} l${-d*.6} ${d*.45}z" fill="${top}" stroke="${K}" stroke-width="1"/><path d="M${x+w} ${y} l${d*.6} ${-d*.45} v${h} l${-d*.6} ${d*.45}z" fill="${f}" opacity=".8" stroke="${K}" stroke-width="1"/>`;
    return s(`<rect width="160" height="120" fill="${C}"/><rect x="6" y="100" width="148" height="14" fill="#c9a46a" stroke="#8a6d3b"/>
      ${cubo(12,60,36,36,36,R,"#e4706b")}${cubo(56,78,36,36,18,"#2b2b2b",R)}${cubo(100,78,36,18,18,"#2b2b2b",B)}${cubo(140,86,10,10,10,B,"#6a8ad6")}
      ${cubo(56,40,36,36,18,"#2b2b2b",R)}${cubo(100,52,36,18,18,"#2b2b2b",B)}
      <text x="80" y="16" font-size="11" text-anchor="middle" font-family="serif" fill="${K}">(<tspan font-style="italic">a</tspan> + <tspan font-style="italic">b</tspan>)³ = 8 pezzi</text>`);
  })();
  /* triangolo di Tartaglia con i dispari colorati: triangolo di Sierpiński */
  I.sierpinski = (() => {
    let t = "", row = [1];
    for (let r = 0; r < 16; r++) {
      row.forEach((c, k) => { const x = 80 + (k - r / 2) * 9, y = 8 + r * 6.6; if (c % 2) t += `<rect x="${x - 4}" y="${y}" width="8" height="6" fill="${P}"/>`; else t += `<rect x="${x - 4}" y="${y}" width="8" height="6" fill="#fff" stroke="${L}" stroke-width=".4"/>`; });
      const nr = [1]; for (let k = 1; k <= r; k++) nr.push((row[k - 1] + row[k]) % 2); nr.push(1); row = nr;
    }
    return s(`<rect width="160" height="120" fill="${C}"/>${t}`);
  })();
  /* 35² = 1225: 3 · 4 = 12 e poi 25 */
  I.mente = s(`<rect width="160" height="120" fill="${C}"/>
    <circle cx="36" cy="62" r="24" fill="#e9c9a0" stroke="${K}" stroke-width="1.4"/><path d="M12 56 q24 -30 48 0" fill="#5a3b22"/><circle cx="29" cy="64" r="2" fill="${K}"/><circle cx="44" cy="64" r="2" fill="${K}"/><path d="M30 74 q6 4 12 0" fill="none" stroke="${K}" stroke-width="1.4"/>
    <text x="110" y="34" font-size="18" text-anchor="middle" font-family="serif" fill="${K}">35² = ?</text>
    <text x="110" y="62" font-size="13" text-anchor="middle" font-family="serif" fill="${B}">3 · 4 = 12</text>
    <text x="110" y="92" font-size="20" text-anchor="middle" font-family="serif" fill="${R}" font-weight="700"><tspan fill="${B}">12</tspan>25</text>`);
  /* curva di Bézier cubica con i punti di controllo */
  I.bezier = s(`<rect width="160" height="120" fill="${C}"/>
    <path d="M14 96 L40 18 L118 22 L146 92" fill="none" stroke="${L}" stroke-width="1.4" stroke-dasharray="4 3"/>
    <path d="M14 96 C40 18 118 22 146 92" fill="none" stroke="${B}" stroke-width="3"/>
    ${[[14,96],[40,18],[118,22],[146,92]].map(([x,y],k)=>`<circle cx="${x}" cy="${y}" r="4.5" fill="${k%3?"#fff":B}" stroke="${B}" stroke-width="1.6"/>`).join("")}
    <text x="80" y="112" font-size="10" text-anchor="middle" font-family="serif" fill="${K}">coefficienti 1 · 3 · 3 · 1</text>`);

  /* ---- capitolo 8 ---- */
  const T8 = (x, y, t, sz, col, an, w) => `<text x="${x}" y="${y}" font-size="${sz||10}" text-anchor="${an||"middle"}" font-family="serif" fill="${col||K}"${w?` font-weight="${w}"`:""}>${t}</text>`;
  const it8 = v => `<tspan font-style="italic">${v}</tspan>`;
  /* divisione in colonna di 1394 per 11 accanto a quella fra polinomi */
  I.divcolonna = s(`<rect width="160" height="120" fill="${C}"/>
    ${T8(30,26,"1394",13)}<line x1="52" y1="14" x2="52" y2="44" stroke="${K}" stroke-width="1.3"/><line x1="52" y1="30" x2="76" y2="30" stroke="${K}" stroke-width="1.3"/>
    ${T8(64,26,"11",12)}${T8(64,42,"126",11,R,"middle","700")}
    ${T8(30,46,"29",11,B)}${T8(34,62,"74",11,B)}${T8(38,78,"8",12,V,"middle","700")}${T8(26,96,"resto 8",9,V)}
    <line x1="84" y1="10" x2="84" y2="104" stroke="${L}" stroke-width="1.4"/>
    ${T8(122,30,`${it8("x")}³ + 3${it8("x")}² + 9${it8("x")} + 4`,9)}${T8(122,46,`: (${it8("x")} + 1)`,9)}
    ${T8(122,66,`${it8("x")}² + 2${it8("x")} + 7`,10,R,"middle","700")}${T8(122,84,"resto −3",9,V)}
    ${T8(80,116,`con ${it8("x")} = 10 · 1394 = 11 · 127 − 3`,9,A)}`);
  /* la tabella di Ruffini con una penna d'oca */
  I.ruffini = s(`<rect width="160" height="120" fill="${C}"/>
    <rect x="8" y="16" width="100" height="72" fill="#fff" stroke="${L}" stroke-width="1.2"/>
    <line x1="26" y1="22" x2="26" y2="82" stroke="${K}" stroke-width="1.6"/><line x1="83" y1="22" x2="83" y2="82" stroke="${K}" stroke-width="1.6"/>
    <line x1="16" y1="62" x2="104" y2="62" stroke="${K}" stroke-width="1.6"/>
    ${[["2","−5","0","4"],["","4","−2","−4"],["2","−1","−2","0"]].map((r,i)=>r.map((c,j)=>T8(37+j*19+(j===3?6:0),38+i*21,c,11,i===1?B:(i===2&&j===3?V:K),"middle",i===2?"700":"")).join("")).join("")}
    ${T8(18,59,"2",11,R,"middle","700")}
    <path d="M154 8 C136 24 124 48 118 74 L116 88 L123 76 C132 54 144 30 156 12 Z" fill="#fff" stroke="${K}" stroke-width="1.2"/>
    <line x1="154" y1="10" x2="117" y2="88" stroke="${K}" stroke-width="1"/>
    ${T8(60,108,"Modena, 1804",10,K,"middle","700")}`);
  /* RSA: moltiplicare è facile, scomporre è difficile */
  I.rsa = s(`<rect width="160" height="120" fill="${C}"/>
    ${T8(40,30,"61 · 53",13,B,"middle","700")}<path d="M66 26 h40" stroke="${V}" stroke-width="2"/><path d="M106 26 l-7 -4 v8 z" fill="${V}"/>${T8(132,30,"3233",13,K,"middle","700")}
    ${T8(86,18,"facile",9,V)}
    ${T8(132,62,"3233",13,K,"middle","700")}<path d="M106 58 h-40" stroke="${R}" stroke-width="2" stroke-dasharray="4 3"/><path d="M66 58 l7 -4 v8 z" fill="${R}"/>${T8(40,62,"? · ?",13,R,"middle","700")}
    ${T8(86,50,"difficile",9,R)}
    <path d="M70 92 V84 a10 10 0 0 1 20 0 V92" fill="none" stroke="${K}" stroke-width="4"/><rect x="64" y="90" width="32" height="24" fill="${G}"/><circle cx="80" cy="100" r="3" fill="${K}"/><rect x="79" y="100" width="2" height="7" fill="${K}"/>`);
  /* Fermat: 899 = 30² − 1² come quadrato meno quadratino */
  I.fermat = s(`<rect width="160" height="120" fill="${C}"/>
    <rect x="16" y="14" width="80" height="80" fill="#cfdcf5" stroke="${B}" stroke-width="1.4"/><rect x="88" y="14" width="8" height="8" fill="#fff" stroke="${R}" stroke-dasharray="2 2"/>
    ${T8(56,58,"30²",14,B,"middle","700")}${T8(92,10,"1²",8,R)}
    ${T8(128,44,"899 =",11)}${T8(128,60,"31 · 29",12,R,"middle","700")}
    ${T8(80,112,"899 = 30² − 1² = (30 + 1)(30 − 1)",9)}`);
  /* al-Khwarizmi: il quadrato completato x² + 10x + 25 */
  I.alkhwarizmi = s(`<rect width="160" height="120" fill="${C}"/>
    <rect x="30" y="12" width="60" height="60" fill="#cfdcf5" stroke="${B}" stroke-width="1.4"/>${T8(60,46,`${it8("x")}²`,13,B)}
    <rect x="90" y="12" width="26" height="60" fill="${"#fbd9bf"}" stroke="${A}" stroke-width="1.2"/>${T8(103,46,`5${it8("x")}`,9,A)}
    <rect x="30" y="72" width="60" height="26" fill="${"#fbd9bf"}" stroke="${A}" stroke-width="1.2"/>${T8(60,89,`5${it8("x")}`,9,A)}
    <rect x="90" y="72" width="26" height="26" fill="#fff" stroke="${R}" stroke-width="1.4" stroke-dasharray="3 2"/>${T8(103,89,"25",9,R,"middle","700")}
    ${T8(80,114,`${it8("x")}² + 10${it8("x")} + 25 = (${it8("x")} + 5)²`,9)}`);
  /* la sfida fra Tartaglia e Fiore: due fogli con 30 problemi */
  I.disfida = s(`<rect width="160" height="120" fill="${C}"/>
    ${[0,1].map(k=>`<rect x="${14+k*76}" y="16" width="56" height="74" fill="#fff" stroke="${k?A:B}" stroke-width="1.4" transform="rotate(${k?4:-4} ${42+k*76} 53)"/>
    ${[0,1,2,3,4,5].map(r=>`<line x1="${22+k*76}" y1="${30+r*10}" x2="${62+k*76}" y2="${30+r*10}" stroke="${L}" stroke-width="1.2" transform="rotate(${k?4:-4} ${42+k*76} 53)"/>`).join("")}
    ${T8(42+k*76,30,"30",10,k?A:B,"middle","700")}`).join("")}
    ${T8(80,58,"contro",9,K,"middle","700")}${T8(80,108,`${it8("x")}³ + ${it8("px")} = ${it8("q")} &#160;·&#160; Venezia, 1535`,9)}`);
  /* Viète: somma e prodotto degli zeri */
  I.viete = s(`<rect width="160" height="120" fill="${C}"/>
    ${T8(80,24,`${it8("x")}² − 7${it8("x")} + 12 = (${it8("x")} − 3)(${it8("x")} − 4)`,10)}
    <rect x="22" y="40" width="50" height="30" fill="#cfdcf5" stroke="${B}"/>${T8(47,60,"3 + 4 = 7",9,B,"middle","700")}
    <rect x="88" y="40" width="50" height="30" fill="${"#fbd9bf"}" stroke="${A}"/>${T8(113,60,"3 · 4 = 12",9,A,"middle","700")}
    ${T8(47,86,"somma",9,B)}${T8(113,86,"prodotto",9,A)}${T8(80,110,"gli zeri sono 3 e 4",9,R)}`);
  /* un polinomio di terzo grado incontra l'asse x al massimo tre volte */
  I.gauss = s(`<rect width="160" height="120" fill="${C}"/>
    <line x1="8" y1="64" x2="152" y2="64" stroke="${K}" stroke-width="1.2"/><line x1="80" y1="8" x2="80" y2="112" stroke="${K}" stroke-width="1.2"/>
    <path d="M14 112 C30 30 52 20 66 50 S100 110 116 70 S136 20 146 10" fill="none" stroke="${B}" stroke-width="2.6"/>
    ${[[25.5,64],[69,64],[123,64]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#fff" stroke="${V}" stroke-width="2"/>`).join("")}
    ${T8(118,104,"3 zeri",10,V,"middle","700")}${T8(36,20,"grado 3",10,B)}`);
  /* Sophie Germain: quaderni di nascosto e la sua identità */
  I.germain = s(`<rect width="160" height="120" fill="${C}"/>
    <rect x="18" y="20" width="52" height="68" fill="#fff" stroke="${B}" stroke-width="1.4"/><rect x="18" y="20" width="8" height="68" fill="${B}"/>
    ${[0,1,2,3,4].map(r=>`<line x1="32" y1="${34+r*11}" x2="64" y2="${34+r*11}" stroke="${L}" stroke-width="1.2"/>`).join("")}
    ${T8(44,100,"M. Le Blanc",9,K,"middle","700")}
    ${T8(116,40,`${it8("a")}⁴ + 4${it8("b")}⁴ =`,10)}${T8(116,58,`(${it8("a")}² + 2${it8("ab")} + 2${it8("b")}²)`,8,B)}${T8(116,72,`· (${it8("a")}² − 2${it8("ab")} + 2${it8("b")}²)`,8,A)}
    ${T8(116,100,"1776 – 1831",9,R)}`);
  /* algoritmo di Euclide: 84 e 36 */
  I.stevin = s(`<rect width="160" height="120" fill="${C}"/>
    <rect x="12" y="20" width="84" height="36" fill="#cfdcf5" stroke="${B}" stroke-width="1.2"/>
    ${[0,1].map(k=>`<rect x="${12+k*36}" y="20" width="36" height="36" fill="none" stroke="${B}" stroke-width="1.2"/>`).join("")}
    <rect x="84" y="20" width="12" height="12" fill="${"#fbd9bf"}" stroke="${A}"/><rect x="84" y="32" width="12" height="12" fill="${"#fbd9bf"}" stroke="${A}"/><rect x="84" y="44" width="12" height="12" fill="${"#fbd9bf"}" stroke="${A}"/>
    ${T8(54,70,"84 × 36",10)}${T8(130,30,"84 = 36 · 2 + 12",8)}${T8(130,44,"36 = 12 · 3 + 0",8)}${T8(130,62,"MCD = 12",10,A,"middle","700")}
    ${T8(80,96,"lo stesso con i polinomi",10,B)}${T8(80,110,"Stevin, 1585",9,K)}`);
  /* il trucco del numero ripetuto */
  I.trucco1001 = s(`<rect width="160" height="120" fill="${C}"/>
    ${T8(80,30,"365 365",20,B,"middle","700")}
    ${T8(80,54,": 7 : 11 : 13",13,A)}${T8(80,80,"= 365",18,V,"middle","700")}
    ${T8(80,106,"1001 = 7 · 11 · 13",11,K)}`);

  /* ---- CAPITOLO 9: frazioni algebriche ---- */
  /* perché non si divide per 0 */
  I.diviso0 = s(`<rect width="160" height="120" fill="${C}"/>
    ${T8(80,30,"12 : 4 = 3",15,B)}${T8(80,48,"perché 3 · 4 = 12",10,K)}
    ${T8(80,78,"12 : 0 = ?",15,R,"middle","700")}${T8(80,96,"? · 0 = 12   impossibile",10,K)}
    <line x1="20" y1="60" x2="140" y2="60" stroke="${L}" stroke-width="1.5"/>`);
  /* la nave ferma per una divisione per 0 */
  I.yorktown = s(`<rect width="160" height="120" fill="#e7eef6"/><rect y="84" width="160" height="36" fill="#9fbad6"/>
    <path d="M18 84 L30 98 L132 98 L144 84 Z" fill="#5d6673"/><rect x="48" y="66" width="56" height="18" fill="#7b8491"/>
    <rect x="64" y="50" width="22" height="16" fill="#7b8491"/><line x1="75" y1="26" x2="75" y2="50" stroke="#5d6673" stroke-width="2"/>
    <rect x="96" y="24" width="50" height="28" rx="3" fill="#fff" stroke="${R}" stroke-width="1.6"/>
    ${T8(121,43,"x : 0",13,R,"middle","700")}
    ${T8(30,22,"1997",11,K,"middle","700")}`);
  /* semplificazioni fortunate */
  I.anomala = s(`<rect width="160" height="120" fill="${C}"/>
    <text x="54" y="44" font-size="24" text-anchor="middle" font-family="serif" fill="${K}">1<tspan fill="${R}">6</tspan></text>
    <line x1="34" y1="54" x2="74" y2="54" stroke="${K}" stroke-width="2"/>
    <text x="54" y="80" font-size="24" text-anchor="middle" font-family="serif" fill="${K}"><tspan fill="${R}">6</tspan>4</text>
    <line x1="58" y1="24" x2="70" y2="46" stroke="${R}" stroke-width="2"/><line x1="40" y1="60" x2="52" y2="82" stroke="${R}" stroke-width="2"/>
    ${T8(96,64,"=",22,K)}
    <text x="126" y="48" font-size="22" text-anchor="middle" font-family="serif" fill="${V}">1</text><line x1="114" y1="56" x2="138" y2="56" stroke="${V}" stroke-width="2"/>
    <text x="126" y="80" font-size="22" text-anchor="middle" font-family="serif" fill="${V}">4</text>
    ${T8(80,108,"giusto per fortuna",11,A)}`);
  /* frazioni egizie */
  I.egizia = s(`<rect width="160" height="120" fill="#f1e3bf"/><rect x="8" y="10" width="144" height="100" fill="#ead7a6" stroke="#b9975b"/>
    <ellipse cx="44" cy="40" rx="20" ry="10" fill="none" stroke="${K}" stroke-width="2"/><circle cx="44" cy="40" r="5" fill="${K}"/>
    <path d="M30 50 q4 10 -2 18 M52 50 l2 16" stroke="${K}" stroke-width="2" fill="none"/>
    ${T8(110,38,"3/4 =",12,K)}${T8(110,58,"1/2 + 1/4",13,B,"middle","700")}
    ${T8(80,90,"1/n = 1/(n+1) + 1/(n(n+1))",9,A)}`);
  /* prodotto telescopico */
  I.telescopio = s(`<rect width="160" height="120" fill="${C}"/>
    <path d="M14 70 L120 40 L124 54 L18 84 Z" fill="${B}"/><path d="M120 40 L146 33 L148 45 L124 54 Z" fill="${A}"/>
    <path d="M40 80 L30 112 M40 80 L52 112" stroke="${K}" stroke-width="2"/>
    ${T8(80,22,"2/1 · 3/2 · 4/3 · … = n + 1",10,K)}`);
  /* esponenti negativi nelle unità di misura */
  I.unita = s(`<rect width="160" height="120" fill="${C}"/>
    <path d="M30 86 A50 50 0 0 1 130 86" fill="none" stroke="${K}" stroke-width="3"/>
    ${[0,1,2,3,4,5,6].map(k=>{const a=Math.PI*(1-k/6);return `<line x1="${80+42*Math.cos(a)}" y1="${86-42*Math.sin(a)}" x2="${80+50*Math.cos(a)}" y2="${86-50*Math.sin(a)}" stroke="${K}" stroke-width="2"/>`;}).join("")}
    <line x1="80" y1="86" x2="112" y2="58" stroke="${R}" stroke-width="3"/><circle cx="80" cy="86" r="4" fill="${K}"/>
    ${T8(80,108,"m · s",14,B,"middle","700")}<text x="99" y="101" font-size="9" fill="${B}" font-family="serif">−1</text>`);
  /* frazione continua */
  I.frazcontinua = s(`<rect width="160" height="120" fill="${C}"/>
    ${T8(30,62,"1 +",14,K)}<line x1="44" y1="57" x2="150" y2="57" stroke="${K}" stroke-width="1.4"/>${T8(97,50,"1",13,K)}
    ${T8(60,80,"1 +",12,K)}<line x1="72" y1="76" x2="150" y2="76" stroke="${K}" stroke-width="1.2"/>${T8(111,70,"1",11,K)}
    ${T8(88,96,"1 +",11,K)}<line x1="99" y1="92" x2="150" y2="92" stroke="${K}" stroke-width="1"/>${T8(124,87,"1",10,K)}${T8(124,106,"1 + …",10,K)}
    ${T8(80,22,"2, 3/2, 5/3, 8/5 … → 1,618…",10,A,"middle","700")}`);
  /* la formula delle lenti */
  I.lente = s(`<rect width="160" height="120" fill="${C}"/><line x1="6" y1="64" x2="154" y2="64" stroke="${L}" stroke-width="1.5"/>
    <path d="M80 22 Q90 64 80 106 Q70 64 80 22 Z" fill="#cfe3f5" stroke="${B}" stroke-width="1.5"/>
    <line x1="30" y1="64" x2="30" y2="40" stroke="${V}" stroke-width="3"/><path d="M30 36 l-4 7 h8 z" fill="${V}"/>
    <path d="M30 40 L80 40 L140 92" stroke="${A}" stroke-width="1.3" fill="none"/><path d="M30 40 L140 92" stroke="${A}" stroke-width="1.3" fill="none" stroke-dasharray="3 2"/>
    <line x1="140" y1="64" x2="140" y2="92" stroke="${R}" stroke-width="3"/>
    <circle cx="108" cy="64" r="2.5" fill="${K}"/>${T8(108,76,"F",9,K)}
    ${T8(80,116,"1/p + 1/q = 1/f",11,B,"middle","700")}`);

  /* ---- FOTO REALI (immagini solo illustrative): file in img/, licenze libere da Wikimedia Commons ----
     Le figure matematiche/geometriche restano disegni SVG qui sopra. */
  const FOTO = {
    mele:         ["Mele rosse", "Maksym Kozlenko", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Australian_Red_delicious_apples_at_the_store.jpg"],
    caramelle:    ["Caramelle e dolciumi", "Elisa Azzali", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Candy_in_Damascus.jpg"],
    pizza:        ["Pizza napoletana", "Fabryx98", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Pizza-napoletana.jpg"],
    hotel:        ["Facciata di un albergo di notte", "HAuwo PPlEILML", "CC0", "https://commons.wikimedia.org/wiki/File:SZ_Shenzhen_Futian_Yuheng_Road_Hampton_Hotel_night_facade_April_2026_N13P.jpg"],
    calcolatrice: ["Calcolatrice tascabile", "LoMit", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Citizen_SLD-100NR_calculator.jpg"],
    cronometro:   ["Cronometro", "StefanPohl (Wikipedia tedesca)", "Pubblico dominio", "https://commons.wikimedia.org/wiki/File:Stoppuhr_hanhart.jpg"],
    chip:         ["Circuito integrato su una scheda", "Autore non indicato", "Pubblico dominio", "https://commons.wikimedia.org/wiki/File:Integrated_circuit_on_microchip.jpg"],
    cicala:       ["Cicala periodica", "Jbjensen1", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Periodical_cicada_laying_eggs.jpg"],
    lucchetto:    ["Lucchetto con chiavi", "Trougnouf", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Solex_99_30_padlock_with_keys_(DSCF2659).jpg"],
    monete:       ["Monete in euro (ritaglio)", "Kritzolina", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Paid_bill_for_coffee.jpg"],
    libri:        ["Pila di libri antichi", "Ch. Maderthoner", "CC0", "https://commons.wikimedia.org/wiki/File:Old_Books_01.JPG"],
    gallo12:      ["Un gallo", "Tomwsulcer", "CC0", "https://commons.wikimedia.org/wiki/File:Bermuda_photos_number_13_wild_rooster.jpg"],
    gallina12:    ["Una gallina", "3268zauber", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Dorking_Henne.JPG"],
    pulcino12:    ["Un pulcino", "Petr Kratochvil", "CC0", "https://commons.wikimedia.org/wiki/File:Yellow_Chick.jpg"],
    termometro:   ["Termometro da esterno ghiacciato", "August Geyler", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Eingefrorenes_Au%C3%9Fenthermometer.jpg"],
    marmorto:     ["Riva del Mar Morto (Giordania)", "Bernard Gagnon", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Dead_Sea,_Jordan_02.jpg"],
    registro:     ["Pagina di un registro contabile di un mercante (1832)", "Autore non indicato", "Pubblico dominio", "https://commons.wikimedia.org/wiki/File:Pittsboro_Merchant_Business_Ledger_-_DPLA_-_4cbfce8f8f08c14f851ab74af046c082_(page_42).jpg"],
    lampadina:    ["Lampadina a incandescenza", "Reinhard Manthey", "CC BY-SA 3.0 DE", "https://commons.wikimedia.org/wiki/File:Old-fashioned_light_bulb.jpg"],
    bilancia:     ["Bilancia a due piatti", "Nikodem Nijaki", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Balance_scale_IMGP9722.jpg"],
    fusione:      ["Ghisa fusa versata in una fonderia", "Sm faysal", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:In-stream_inoculation_addition_while_molten_cast_iron_is_poured_to_a_green_sand_mold_in_a_foundry_in_Bangladesh.jpg"],
    ghiaccio:     ["Cubetti di ghiaccio", "Darren Hester", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Ice_cubes_openphoto.jpg"],
    montagna:     ["Sentiero di montagna nel bosco", "Greg Grossmeier", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Trinity_Alps_Wilderness_-_Canyon_Creek_Trail.jpg"],
    bosco:        ["Luce del sole in un bosco", "Antoloji", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Sunlight_in_the_forest.jpg"],
    clessidra:    ["Clessidra di legno", "S Sepp", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Wooden_hourglass_3.jpg"]
  };
  /* ==== CAPITOLO 10 ==== */
  /* il segno = di Recorde: due segmenti paralleli lunghissimi, come nel libro del 1557 */
  I.uguale = s(`<rect width="160" height="120" fill="#f3ead6"/><rect x="14" y="12" width="132" height="96" fill="#efe2c4" stroke="#b9975b"/>
    ${T8(80,34,`14${it8("x")} + 15`,12,K)}
    <line x1="34" y1="54" x2="126" y2="54" stroke="${K}" stroke-width="2.2"/><line x1="34" y1="62" x2="126" y2="62" stroke="${K}" stroke-width="2.2"/>
    ${T8(80,86,"71",12,K)}${T8(80,102,"1557",9,A,"middle","700")}`);
  /* al-jabr e al-muqabala: la bilancia con i due piatti */
  I.aljabr = s(`<rect width="160" height="120" fill="${C}"/>
    <line x1="80" y1="30" x2="80" y2="100" stroke="${K}" stroke-width="3"/><path d="M62 104 h36 l-18 -12 z" fill="${K}"/>
    <line x1="24" y1="30" x2="136" y2="30" stroke="${K}" stroke-width="3"/>
    <path d="M24 30 L14 62 H46 Z" fill="none" stroke="${L}" stroke-width="1"/><path d="M136 30 L126 62 H158 Z" fill="none" stroke="${L}" stroke-width="1"/>
    <path d="M8 62 Q30 74 52 62 Z" fill="${B}"/><path d="M114 62 Q136 74 158 62 Z" fill="${A}"/>
    ${T8(30,56,`${it8("x")} − 4`,10,B)}${T8(136,56,"6",10,A)}
    ${T8(80,16,"ciò che si fa a un piatto",9,K)}${T8(80,116,"si fa anche all'altro",9,K)}`);
  /* l'età di Diofanto: la vita divisa in parti */
  I.diofanto = s(`<rect width="160" height="120" fill="${C}"/>
    <rect x="12" y="44" width="23.3" height="22" fill="${B}"/><rect x="35.3" y="44" width="11.7" height="22" fill="#6f8fd0"/>
    <rect x="47" y="44" width="20" height="22" fill="${V}"/><rect x="67" y="44" width="8.3" height="22" fill="${G}"/>
    <rect x="75.3" y="44" width="70" height="22" fill="${A}"/><rect x="145.3" y="44" width="2.7" height="22" fill="${R}"/>
    <rect x="12" y="44" width="136" height="22" fill="none" stroke="${K}" stroke-width="1"/>
    ${T8(23,38,"1/6",9,B)}${T8(41,38,"1/12",8,K)}${T8(57,38,"1/7",9,V)}${T8(71,80,"5",9,K)}${T8(110,38,"1/2",9,A)}${T8(146,80,"4",9,R)}
    ${T8(80,104,`${it8("x")} = 84`,14,K,"middle","700")}`);
  /* Galois: la lettera scritta alla luce di una candela */
  I.galois = s(`<rect width="160" height="120" fill="#2b2f3a"/>
    <rect x="34" y="40" width="84" height="66" fill="#f4ecd8" transform="rotate(-6 76 73)"/>
    ${[0,1,2,3,4,5].map(k=>`<line x1="${44}" y1="${54+k*8}" x2="${k%2?100:106}" y2="${50+k*8}" stroke="#7a705c" stroke-width="1"/>`).join("")}
    <rect x="124" y="64" width="10" height="38" fill="#efe6cf"/><path d="M129 50 q-6 8 0 14 q6 -6 0 -14 z" fill="${G}"/>
    <circle cx="129" cy="58" r="16" fill="${G}" opacity=".18"/>
    ${T8(48,26,"1832",12,"#f4ecd8","middle","700")}`);
  /* il cane e la lepre di Alcuino */
  I.alcuino = s(`<rect width="160" height="120" fill="#e8efe1"/><rect y="86" width="160" height="34" fill="#c9d9b6"/>
    <g fill="#7a5a3a" stroke="#7a5a3a" stroke-linecap="round"><ellipse cx="38" cy="70" rx="20" ry="7"/><circle cx="60" cy="63" r="6"/><path d="M64 62 l9 2 l-8 4 z"/><path d="M56 58 l-3 -7 l6 4 z"/>
    <line x1="24" y1="74" x2="14" y2="84" stroke-width="3"/><line x1="30" y1="75" x2="26" y2="86" stroke-width="3"/><line x1="48" y1="74" x2="58" y2="84" stroke-width="3"/><line x1="44" y1="75" x2="50" y2="86" stroke-width="3"/>
    <path d="M18 68 q-10 -6 -12 -14" fill="none" stroke-width="3"/></g>
    <g fill="#a39377" stroke="#a39377" stroke-linecap="round"><ellipse cx="124" cy="74" rx="12" ry="7"/><circle cx="136" cy="68" r="5"/><path d="M135 64 q-2 -14 2 -16 q2 6 1 16 z"/><path d="M138 64 q2 -13 6 -14 q0 7 -3 15 z"/>
    <line x1="116" y1="78" x2="108" y2="84" stroke-width="3"/><line x1="130" y1="79" x2="134" y2="86" stroke-width="3"/><circle cx="111" cy="72" r="3" fill="#fff" stroke="none"/></g>
    <path d="M70 62 q12 -20 26 0" stroke="${K}" stroke-dasharray="3 2" fill="none"/>
    ${T8(83,46,"9",11,K,"middle","700")}${T8(124,58,"7",11,K,"middle","700")}
    ${T8(80,108,"150 piedi di vantaggio",10,K)}`);
  /* la strada del colle: salita e discesa */
  I.salita = s(`<rect width="160" height="120" fill="#e7eef6"/>
    <path d="M0 104 L80 34 L160 104 Z" fill="#a9c58c"/><path d="M8 104 L80 40 L152 104" stroke="#6d6250" stroke-width="3" fill="none"/>
    <circle cx="44" cy="70" r="5" fill="${B}"/>${T8(30,60,"15 km/h",9,B)}
    ${T8(124,62,"? km/h",10,R,"middle","700")}
    ${T8(80,24,"media 30 km/h",11,K,"middle","700")}`);
  /* Celsius e Fahrenheit d'accordo a −40 */
  I.celsius = s(`<rect width="160" height="120" fill="${C}"/>
    <rect x="52" y="12" width="14" height="84" rx="7" fill="#fff" stroke="${K}"/><circle cx="59" cy="100" r="10" fill="${R}"/><rect x="56" y="76" width="6" height="22" fill="${R}"/>
    <rect x="94" y="12" width="14" height="84" rx="7" fill="#fff" stroke="${K}"/><circle cx="101" cy="100" r="10" fill="${R}"/><rect x="98" y="76" width="6" height="22" fill="${R}"/>
    ${T8(40,80,"−40 °C",10,K,"end")}${T8(120,80,"−40 °F",10,K,"start")}
    <line x1="44" y1="77" x2="116" y2="77" stroke="${B}" stroke-dasharray="3 2"/>
    ${T8(59,8,"°C",9,K)}${T8(101,8,"°F",9,K)}`);
  /* la regola dei due errori: due tentativi e la retta degli errori */
  I.doppiafalsa = s(`<rect width="160" height="120" fill="${C}"/>
    <line x1="14" y1="74" x2="150" y2="74" stroke="${K}" stroke-width="1.4"/><line x1="20" y1="10" x2="20" y2="112" stroke="${K}" stroke-width="1.4"/>
    <line x1="30" y1="104" x2="146" y2="22" stroke="${B}" stroke-width="2"/>
    <circle cx="48" cy="91" r="4" fill="${A}"/><circle cx="128" cy="35" r="4" fill="${A}"/><circle cx="72.4" cy="74" r="5" fill="#fff" stroke="${R}" stroke-width="2"/>
    ${T8(48,108,"1° tentativo",8,A)}${T8(128,26,"2° tentativo",8,A,"end")}${T8(80,66,"errore 0",9,R,"start")}
    ${T8(146,86,"tentativo",8,K,"end")}${T8(24,14,"errore",8,K,"start")}`);
  /* ==== FINE CAPITOLO 10 ==== */
  /* ==== CAPITOLO 11 ==== */
  /* i simboli di Harriot */
  I.harriot = s(`<rect width="160" height="120" fill="${C}"/><path d="M24 14 h96 l12 10 v86 h-108 z" fill="#f1e2bf" stroke="#a88b4f" stroke-width="1.5"/>
    ${T8(78,30,"ARTIS ANALYTICAE",8,K,"middle","700")}${T8(78,40,"PRAXIS",8,K,"middle","700")}
    ${T8(58,80,"&gt;",40,B,"middle","700")}${T8(98,80,"&lt;",40,A,"middle","700")}
    ${T8(78,102,"1631",10,K)}<path d="M128 18 q14 30 4 64" stroke="${K}" stroke-width="1.6" fill="none"/><path d="M128 18 q-6 14 0 26" stroke="${K}" stroke-width="1" fill="none"/>`);
  /* lo specchio sulla retta */
  I.riflesso = s(`<rect width="160" height="120" fill="${C}"/><line x1="8" y1="70" x2="152" y2="70" stroke="${K}" stroke-width="1.5"/><path d="M156 70 l-7 -3.5 v7 z" fill="${K}"/>
    <rect x="77" y="24" width="6" height="66" fill="#cfe3f5" stroke="${B}"/>${T8(80,104,"0",10,K)}
    ${[[100,"2",B],[130,"5",A]].map(([x,t,c])=>`<circle cx="${x}" cy="70" r="4" fill="${c}"/>${T8(x,86,t,10,c,"middle","700")}<circle cx="${160-x}" cy="70" r="4" fill="${c}"/>${T8(160-x,86,"−"+t,10,c,"middle","700")}<path d="M${x} 62 Q80 ${x===100?36:22} ${160-x} 62" stroke="${c}" stroke-dasharray="3 2" fill="none"/>`).join("")}
    ${T8(118,16,"2 &lt; 5",11,K)}${T8(42,16,"−2 &gt; −5",11,R,"middle","700")}`);
  /* Celsius e Fahrenheit */
  I.fahrenheit = s(`<rect width="160" height="120" fill="${C}"/><rect x="72" y="8" width="16" height="92" rx="8" fill="#fff" stroke="${K}" stroke-width="1.5"/>
    <circle cx="80" cy="104" r="11" fill="${R}" stroke="${K}" stroke-width="1.5"/><rect x="76" y="58" width="8" height="46" fill="${R}"/>
    ${[[20,"100","212"],[44,"50","122"],[69,"0","32"],[88,"−40","−40"]].map(([y,c,f])=>`<line x1="66" y1="${y}" x2="72" y2="${y}" stroke="${K}"/><line x1="88" y1="${y}" x2="94" y2="${y}" stroke="${K}"/>${T8(62,y+4,c,10,B,"end")}${T8(98,y+4,f,10,A,"start")}`).join("")}
    ${T8(40,14,"°C",11,B,"middle","700")}${T8(122,14,"°F",11,A,"middle","700")}<rect x="22" y="81" width="116" height="14" fill="none" stroke="${V}" stroke-width="1.4" stroke-dasharray="3 2"/>`);
  /* la dieta più economica */
  I.dieta = s(`<rect width="160" height="120" fill="${C}"/><ellipse cx="62" cy="70" rx="40" ry="30" fill="#fff" stroke="${K}" stroke-width="1.5"/><ellipse cx="62" cy="70" rx="28" ry="20" fill="none" stroke="${L}" stroke-width="2"/>
    <circle cx="52" cy="66" r="8" fill="${V}"/><rect x="62" y="62" width="16" height="10" rx="3" fill="${G}"/><circle cx="64" cy="80" r="5" fill="${A}"/>
    <path d="M14 46 v40 M10 46 v12 q4 6 8 0 v-12" stroke="${K}" stroke-width="1.6" fill="none"/><path d="M110 46 q8 10 0 22 v18" stroke="${K}" stroke-width="1.6" fill="none"/>
    ${T8(140,30,"calorie ≥",9,B,"end")}${T8(140,46,"proteine ≥",9,B,"end")}${T8(140,62,"vitamine ≥",9,B,"end")}${T8(122,104,"costo minimo?",10,R,"middle","700")}`);
  /* il segno cambia solo passando per lo zero */
  I.bolzano = s(`<rect width="160" height="120" fill="${C}"/><line x1="10" y1="62" x2="150" y2="62" stroke="${K}" stroke-width="1.4"/><path d="M154 62 l-7 -3.5 v7 z" fill="${K}"/>
    <path d="M18 100 C50 98 62 80 78 62 S110 22 146 18" fill="none" stroke="${B}" stroke-width="2.4"/>
    <circle cx="34" cy="98" r="4" fill="${R}"/>${T8(34,88,"−",14,R,"middle","700")}<circle cx="128" cy="22" r="4" fill="${V}"/>${T8(128,38,"+",14,V,"middle","700")}
    <circle cx="78" cy="62" r="5" fill="#fff" stroke="${A}" stroke-width="2"/>${T8(78,80,"0",11,A,"middle","700")}${T8(56,14,"1817",11,K,"middle","700")}`);
  /* la regola di Young */
  I.young = s(`<rect width="160" height="120" fill="${C}"/><rect x="22" y="40" width="40" height="62" rx="5" fill="#d9eaf7" stroke="${B}" stroke-width="1.5"/><rect x="30" y="26" width="24" height="14" fill="${B}"/>
    <rect x="28" y="58" width="28" height="22" fill="#fff"/>${T8(42,73,"mL",9,K)}<path d="M74 90 q30 -4 40 -18 q4 -6 10 -4 q4 4 -2 10 q-14 14 -46 16 z" fill="#fff" stroke="${K}" stroke-width="1.3"/>
    ${T8(110,30,"A · e",12,K)}<line x1="92" y1="35" x2="128" y2="35" stroke="${K}"/>${T8(110,48,"e + 12",11,K)}${T8(110,110,"dose del bambino",9,A)}`);
  /* la distanza del taxi */
  I.taxi = s(`<rect width="160" height="120" fill="${C}"/>${[0,1,2,3,4,5].map(k=>`<line x1="${20+k*24}" y1="10" x2="${20+k*24}" y2="106" stroke="${L}" stroke-width="5"/>`).join("")}${[0,1,2,3,4].map(k=>`<line x1="14" y1="${12+k*23}" x2="146" y2="${12+k*23}" stroke="${L}" stroke-width="5"/>`).join("")}
    <path d="M20 104 H68 V58 H116 V12" fill="none" stroke="${G}" stroke-width="3.5"/><line x1="20" y1="104" x2="116" y2="12" stroke="${R}" stroke-width="1.4" stroke-dasharray="4 3"/>
    <circle cx="20" cy="104" r="5" fill="${B}"/><circle cx="116" cy="12" r="5" fill="${A}"/>${T8(132,72,"4 + 4",10,K,"middle","700")}${T8(132,84,"isolati",9,K)}`);
  /* lo sa anche un asino */
  I.asino = s(`<rect width="160" height="120" fill="${C}"/><path d="M22 98 L80 22 L140 98 Z" fill="none" stroke="${L}" stroke-width="2" stroke-dasharray="5 3"/><line x1="30" y1="98" x2="132" y2="98" stroke="${V}" stroke-width="2.5"/>
    <ellipse cx="26" cy="84" rx="14" ry="8" fill="#9c8e7a"/><rect x="16" y="88" width="3" height="10" fill="#6e6252"/><rect x="32" y="88" width="3" height="10" fill="#6e6252"/>
    <path d="M38 80 l10 -8 l3 6 z" fill="#9c8e7a"/><path d="M44 72 l-2 -8 M48 72 l2 -8" stroke="#6e6252" stroke-width="2"/>
    <path d="M134 98 q6 -18 12 0 z" fill="${G}"/><path d="M138 98 l4 -14 M142 98 l2 -12" stroke="#b08a10"/>
    ${T8(80,16,"a + b &gt; c",11,B,"middle","700")}${T8(46,58,"a",11,K)}${T8(116,58,"b",11,K)}${T8(84,112,"c",11,V,"middle","700")}`);
  /* ==== FINE CAPITOLO 11 ==== */
  /* ==== CAPITOLO S1 ==== */
  const sS1 = (id, corpo) => `<svg data-d="ill-${id}" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img">${corpo}</svg>`;
  const TS1 = (x, y, t, sz, col, an, w) => `<text x="${x}" y="${y}" font-size="${sz||10}" text-anchor="${an||"middle"}" font-family="serif" fill="${col||K}"${w?` font-weight="${w}"`:""}>${t}</text>`;
  /* il censimento: un modulo e una casa con la famiglia */
  I.censimento = sS1("censimento", `<rect width="160" height="120" fill="${C}"/>
    <rect x="14" y="12" width="64" height="90" fill="#fff" stroke="${K}" stroke-width="1.2"/>${TS1(46,26,"CENSIMENTO",7.5,B,"middle","700")}
    ${[0,1,2,3,4].map(k=>`<line x1="20" y1="${38+k*12}" x2="58" y2="${38+k*12}" stroke="${L}" stroke-width="2"/><rect x="62" y="${33+k*12}" width="8" height="8" fill="none" stroke="${K}"/>`).join("")}
    <path d="M64 46 l2 3 l5 -6" stroke="${V}" stroke-width="1.6" fill="none"/><path d="M64 70 l2 3 l5 -6" stroke="${V}" stroke-width="1.6" fill="none"/>
    <path d="M92 60 L122 36 L152 60 Z" fill="${R}"/><rect x="98" y="60" width="48" height="40" fill="${G}"/><rect x="116" y="78" width="12" height="22" fill="${K}"/>
    ${TS1(122,114,"1861 → oggi",10,K,"middle","700")}`);
  /* al-Kindi: un messaggio cifrato e le frequenze dei simboli */
  I.alkindi = sS1("alkindi", `<rect width="160" height="120" fill="#f1e3bf"/><rect x="10" y="10" width="140" height="44" fill="#ead7a6" stroke="#b9975b"/>
    ${TS1(80,30,"✦ ◆ ▲ ✦ ● ◆ ✦",13,K)}${TS1(80,46,"▲ ✦ ■ ◆ ✦ ●",13,K)}
    ${[["✦",34],["◆",20],["▲",14],["●",10],["■",6]].map(([c,h],k)=>`<rect x="${26+k*24}" y="${104-h*1.3}" width="16" height="${h*1.3}" fill="${k?B:A}"/>${TS1(34+k*24,116,c,9,K)}`).join("")}
    ${TS1(46,70,"= E ?",9,A,"start","700")}`);
  /* Playfair: il primo diagramma a barre e una serie storica */
  I.playfairgrafici = sS1("playfairgrafici", `<rect width="160" height="120" fill="#f4ecd8"/><rect x="8" y="8" width="144" height="104" fill="none" stroke="#b9975b"/>
    <line x1="20" y1="96" x2="80" y2="96" stroke="${K}"/><line x1="20" y1="96" x2="20" y2="30" stroke="${K}"/>
    ${[40,58,30,48].map((h,k)=>`<rect x="${25+k*13}" y="${96-h}" width="9" height="${h}" fill="${k%2?A:B}"/>`).join("")}
    <line x1="92" y1="96" x2="146" y2="96" stroke="${K}"/><line x1="92" y1="96" x2="92" y2="30" stroke="${K}"/>
    <polyline points="94,84 104,76 114,80 124,60 134,52 144,40" fill="none" stroke="${R}" stroke-width="2"/>
    ${TS1(80,22,"1786",11,K,"middle","700")}`);
  /* Nightingale: il diagramma polare dei mesi */
  I.nightingale = sS1("nightingale", `<rect width="160" height="120" fill="${C}"/>
    ${[30,44,52,40,26,20,34,48,38,24,18,14].map((r,k)=>{const a1=k*30*Math.PI/180,a2=(k+1)*30*Math.PI/180,cx=80,cy=58,p=(a,q)=>`${(cx+q*Math.sin(a)).toFixed(1)} ${(cy-q*Math.cos(a)).toFixed(1)}`;
      const r2=r*0.45;return `<path d="M${cx} ${cy} L${p(a1,r)} A${r} ${r} 0 0 1 ${p(a2,r)} Z" fill="#9db8e6" stroke="#fff" stroke-width=".8"/><path d="M${cx} ${cy} L${p(a1,r2)} A${r2} ${r2} 0 0 1 ${p(a2,r2)} Z" fill="#ec9f9c" stroke="#fff" stroke-width=".6"/>`;}).join("")}
    ${TS1(80,114,"Crimea, 1854 – 1856",10,K,"middle","700")}`);
  /* Galton: il bue e i biglietti con le stime */
  I.galton = sS1("galton", `<rect width="160" height="120" fill="${C}"/><rect y="96" width="160" height="24" fill="#cfe0b8"/>
    <ellipse cx="62" cy="70" rx="38" ry="20" fill="#8a5a2b"/><rect x="34" y="80" width="7" height="20" fill="#8a5a2b"/><rect x="50" y="82" width="7" height="18" fill="#8a5a2b"/>
    <rect x="72" y="82" width="7" height="18" fill="#8a5a2b"/><rect x="88" y="80" width="7" height="20" fill="#8a5a2b"/>
    <ellipse cx="104" cy="58" rx="13" ry="10" fill="#8a5a2b"/><path d="M98 50 q-4 -8 -10 -8 M110 50 q4 -8 10 -8" stroke="${L}" stroke-width="2.5" fill="none"/>
    ${[[118,16,"1190"],[134,30,"1250"],[120,44,"1207"]].map(([x,y,t],k)=>`<rect x="${x-14}" y="${y-9}" width="28" height="13" fill="#fff" stroke="${k===2?V:K}"/>${TS1(x,y+1,t,8,k===2?V:K,"middle",k===2?"700":"")}`).join("")}
    ${TS1(40,22,"Me = 1207",10,V,"middle","700")}`);
  /* il pilota medio: un sedile e sagome di altezze diverse */
  I.pilota = sS1("pilota", `<rect width="160" height="120" fill="#e7eef6"/>
    <path d="M30 96 L44 40 L54 40 L48 84 L92 84 L92 96 Z" fill="#5d6673"/><rect x="86" y="96" width="8" height="14" fill="#5d6673"/>
    ${[[112,0.8,B],[128,1,A],[146,1.2,V]].map(([x,sc,c])=>`<circle cx="${x}" cy="${100-36*sc}" r="${5*sc}" fill="${c}"/><rect x="${x-5*sc}" y="${100-30*sc}" width="${10*sc}" height="${30*sc}" fill="${c}"/>`).join("")}
    ${TS1(80,18,"10 misure, nessuno nella media",10,R,"middle","700")}`);
  /* il sondaggio sbagliato: una montagna di schede e un piccolo campione */
  I.sondaggio = sS1("sondaggio", `<rect width="160" height="120" fill="${C}"/>
    ${[...Array(18)].map((_,k)=>{const x=14+(k%6)*12+(Math.floor(k/6)%2)*6,y=92-Math.floor(k/6)*12;return `<rect x="${x}" y="${y}" width="14" height="10" fill="#fff" stroke="${K}" stroke-width=".8"/>`;}).join("")}
    ${TS1(52,62,"2,4 milioni",10,R,"middle","700")}<path d="M28 104 h48" stroke="${R}" stroke-width="2"/>
    ${[0,1,2].map(k=>`<rect x="${112+k*10}" y="92" width="9" height="8" fill="#fff" stroke="${V}"/>`).join("")}
    ${TS1(126,72,"campione",9,V,"middle","700")}${TS1(126,84,"scelto bene",9,V,"middle","700")}${TS1(80,20,"1936",12,K,"middle","700")}`);
  /* ==== FINE CAPITOLO S1 ==== */
  /* ==== CAPITOLO G1 ==== */
  const sG1 = (id, corpo) => `<svg data-d="ill-${id}" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img">${corpo}</svg>`;
  const TG1 = (x, y, t, sz, col, an, w, it) => `<text x="${x}" y="${y}" font-size="${sz||10}" text-anchor="${an||"middle"}" font-family="serif" fill="${col||K}"${w?` font-weight="${w}"`:""}${it?` font-style="italic"`:""}>${t}</text>`;
  /* Hilbert: tavolo, sedia e boccale al posto di punto, retta e piano */
  I.g1_hilbert = sG1("g1_hilbert", `<rect width="160" height="120" fill="${C}"/><rect y="100" width="160" height="20" fill="${L}"/>
    <rect x="8" y="64" width="44" height="6" fill="#8a5a2b"/><rect x="12" y="70" width="4" height="30" fill="#8a5a2b"/><rect x="44" y="70" width="4" height="30" fill="#8a5a2b"/>
    <rect x="66" y="48" width="5" height="52" fill="#a8743e"/><rect x="66" y="74" width="26" height="5" fill="#a8743e"/><rect x="87" y="79" width="5" height="21" fill="#a8743e"/><rect x="66" y="79" width="5" height="21" fill="#a8743e"/>
    <rect x="112" y="62" width="26" height="36" rx="2" fill="${G}" stroke="#b08a10"/><rect x="112" y="56" width="26" height="9" rx="4" fill="#fff" stroke="${L}"/>
    <path d="M138 68 h8 a5 5 0 0 1 5 5 v10 a5 5 0 0 1 -5 5 h-8" fill="none" stroke="#b08a10" stroke-width="3"/>
    ${TG1(30,56,"punto",10,B,"middle","700")}${TG1(79,40,"retta",10,B,"middle","700")}${TG1(126,48,"piano",10,B,"middle","700")}${TG1(80,16,"Hilbert, 1891",11,K,"middle","700")}`);
  /* Euclide: il rotolo degli Elementi */
  I.g1_euclide = sG1("g1_euclide", `<rect width="160" height="120" fill="${C}"/>
    <rect x="22" y="14" width="96" height="92" fill="#f1e3bf" stroke="#b9975b"/><rect x="14" y="10" width="12" height="100" rx="6" fill="#d8c08a" stroke="#b9975b"/><rect x="114" y="10" width="12" height="100" rx="6" fill="#d8c08a" stroke="#b9975b"/>
    ${TG1(70,32,"ΣΤΟΙΧΕΙΑ",11,K,"middle","700")}<circle cx="40" cy="62" r="2.5" fill="${K}"/><line x1="52" y1="70" x2="78" y2="54" stroke="${K}" stroke-width="1.6"/>
    <circle cx="96" cy="64" r="11" fill="none" stroke="${B}" stroke-width="1.6"/><circle cx="96" cy="64" r="1.6" fill="${B}"/>
    <line x1="34" y1="84" x2="106" y2="84" stroke="${L}" stroke-width="2"/><line x1="34" y1="94" x2="96" y2="94" stroke="${L}" stroke-width="2"/>
    ${TG1(145,56,"Euclide",9,K,"middle","700")}${TG1(145,70,"300 a.C.",8,K)}`);
  /* l'elastico intorno ai chiodi: l'inviluppo convesso */
  I.g1_elastico = sG1("g1_elastico", `<rect width="160" height="120" fill="#c9a26b"/><rect x="6" y="6" width="148" height="108" fill="#d8b47c"/>
    <polygon points="22,70 44,24 104,16 140,46 132,96 66,104" fill="none" stroke="${R}" stroke-width="3" stroke-linejoin="round"/>
    ${[[22,70],[44,24],[104,16],[140,46],[132,96],[66,104],[60,58],[90,70],[100,44],[76,36]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.2" fill="#7d8088" stroke="#4f525a"/>`).join("")}`);
  /* riga e compasso */
  I.g1_compasso = sG1("g1_compasso", `<rect width="160" height="120" fill="${C}"/>
    <path d="M40 96 A44 44 0 0 1 104 66" fill="none" stroke="${B}" stroke-width="2"/>
    <line x1="60" y1="20" x2="40" y2="96" stroke="#5d6673" stroke-width="4"/><line x1="60" y1="20" x2="100" y2="88" stroke="#5d6673" stroke-width="4"/>
    <circle cx="60" cy="18" r="6" fill="${G}" stroke="#b08a10"/><path d="M100 88 l3 8" stroke="${K}" stroke-width="2"/>
    <rect x="18" y="104" width="124" height="10" fill="#e9d8a6" stroke="#b9975b"/><line x1="112" y1="40" x2="150" y2="40" stroke="${K}" stroke-width="1.6"/>
    <circle cx="112" cy="40" r="2" fill="${K}"/><circle cx="150" cy="40" r="2" fill="${K}"/>`);
  /* Talete: le rette incidenti e la piramide */
  I.g1_talete = sG1("g1_talete", `<rect width="160" height="120" fill="#e7eef6"/><rect y="92" width="160" height="28" fill="#e9d8a6"/>
    <path d="M86 92 L116 42 L146 92 Z" fill="${G}" stroke="#b08a10"/><path d="M146 92 L156 104 L100 104 L86 92 Z" fill="#b9a678" opacity=".6"/>
    <line x1="8" y1="40" x2="88" y2="96" stroke="${K}" stroke-width="2"/><line x1="8" y1="96" x2="88" y2="40" stroke="${K}" stroke-width="2"/>
    <path d="M60.4 75.5 A12 12 0 0 1 60.4 60.5" fill="none" stroke="${R}" stroke-width="2"/><path d="M35.6 60.5 A12 12 0 0 1 35.6 75.5" fill="none" stroke="${R}" stroke-width="2"/>
    ${TG1(80,18,"Talete, VI secolo a.C.",10,K,"middle","700")}`);
  /* i Babilonesi: tavoletta cuneiforme e cerchio di 360° */
  I.g1_babilonesi = sG1("g1_babilonesi", `<rect width="160" height="120" fill="${C}"/>
    <rect x="12" y="18" width="62" height="84" rx="8" fill="#c79a66" stroke="#8a5a2b"/>
    ${[0,1,2,3,4,5].map(r=>[0,1,2].map(c=>`<path d="M${22+c*16} ${30+r*12} l6 0 l-3 7 z" fill="#7a4e24"/>`).join("")).join("")}
    <circle cx="116" cy="58" r="32" fill="#fff" stroke="${B}" stroke-width="1.6"/>
    ${[...Array(12)].map((_,k)=>`<line x1="116" y1="58" x2="${(116+32*Math.cos(k*Math.PI/6)).toFixed(1)}" y2="${(58-32*Math.sin(k*Math.PI/6)).toFixed(1)}" stroke="${L}" stroke-width="1"/>`).join("")}
    ${TG1(116,108,"360°",13,B,"middle","700")}`);
  /* le strette di mano: otto amici ai vertici di un ottagono */
  I.g1_strette = (() => { const Q = [...Array(8)].map((_, k) => [80 + 40 * Math.cos(Math.PI / 2 + k * Math.PI / 4), 54 - 40 * Math.sin(Math.PI / 2 + k * Math.PI / 4)]);
    let li = ""; for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) li += `<line x1="${Q[i][0].toFixed(1)}" y1="${Q[i][1].toFixed(1)}" x2="${Q[j][0].toFixed(1)}" y2="${Q[j][1].toFixed(1)}" stroke="${(j - i === 1 || j - i === 7) ? K : B}" stroke-width="${(j - i === 1 || j - i === 7) ? 1.6 : 0.8}"/>`;
    const col = [R, A, G, V, B, P, R, A];
    return sG1("g1_strette", `<rect width="160" height="120" fill="${C}"/>${li}${Q.map((p, k) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5" fill="${col[k]}" stroke="#fff"/>`).join("")}${TG1(80,112,"8 + 20 = 28 strette di mano",10,K,"middle","700")}`); })();
  /* ==== FINE CAPITOLO G1 ==== */
  /* ==== CAPITOLO G2 ==== */
  const sG2 = (id, corpo) => `<svg data-d="ill-${id}" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img">${corpo}</svg>`;
  const TG2 = (x, y, t, sz, col, an, st) => `<text x="${x}" y="${y}" font-size="${sz||10}" text-anchor="${an||"middle"}" font-family="serif" fill="${col||K}"${st?` font-style="${st}"`:""}>${t}</text>`;
  /* isoscele e scaleno: gambe uguali e gambe zoppe */
  I.g2_gambe = sG2("g2_gambe", `<rect width="160" height="120" fill="${C}"/>
    <path d="M18 92 L44 22 L70 92 Z" fill="#dbe6f7" stroke="${B}" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="38" cy="44" r="2.2" fill="${K}"/><circle cx="50" cy="44" r="2.2" fill="${K}"/><path d="M38 54 q6 5 12 0" stroke="${K}" fill="none" stroke-width="1.4"/>
    <path d="M18 92 l-4 8 h9 M70 92 l4 8 h-9" stroke="${K}" stroke-width="2" fill="none"/>
    <path d="M90 92 L132 30 L150 80 Z" fill="#fbe3cf" stroke="${A}" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="128" cy="54" r="2.2" fill="${K}"/><circle cx="138" cy="56" r="2.2" fill="${K}"/><path d="M128 66 q6 -4 11 1" stroke="${K}" fill="none" stroke-width="1.4"/>
    <path d="M90 92 l-4 8 h9 M150 80 l3 20 h-8" stroke="${K}" stroke-width="2" fill="none"/>
    ${TG2(44,114,"ìsos + skèlos",10,B,"middle","italic")}${TG2(122,114,"skalenòs",10,A,"middle","italic")}`);
  /* Euclide e Hilbert: la sovrapposizione diventa un assioma */
  I.g2_hilbert = sG2("g2_hilbert", `<rect width="160" height="120" fill="${C}"/>
    <rect x="10" y="22" width="56" height="70" fill="#f1e3bf" stroke="#b9975b"/><ellipse cx="10" cy="57" rx="4" ry="35" fill="#e3cd97" stroke="#b9975b"/><ellipse cx="66" cy="57" rx="4" ry="35" fill="#e3cd97" stroke="#b9975b"/>
    <path d="M22 72 L38 40 L54 72 Z" fill="none" stroke="${K}" stroke-width="1.6"/>${TG2(38,86,"Euclide",9,K)}
    <path d="M72 56 h14 l-4 -4 M86 56 l-4 4" stroke="${R}" stroke-width="2" fill="none"/>
    <rect x="94" y="20" width="56" height="74" fill="${B}"/><rect x="98" y="24" width="48" height="66" fill="#fff"/>
    <path d="M106 70 L122 40 L138 70 Z" fill="#dbe6f7" stroke="${B}" stroke-width="1.6"/>${TG2(122,84,"1899",11,B,"middle")}
    ${TG2(80,112,"«applicare» → assioma",10,K)}`);
  /* Talete e la distanza della nave */
  I.g2_talete = sG2("g2_talete", `<rect width="160" height="120" fill="#cfe6f5"/><path d="M0 74 Q40 70 80 76 T160 72 V120 H0 Z" fill="#e9dcb4"/>
    <path d="M112 30 v18 M112 30 l12 16 h-12 Z" stroke="${K}" fill="#fff" stroke-width="1.2"/><path d="M100 48 h26 l-4 6 h-18 Z" fill="${A}"/>
    <circle cx="40" cy="86" r="3.5" fill="${R}"/><rect x="92" y="82" width="3" height="10" fill="${K}"/>
    <path d="M40 86 L112 50 M93 86 L112 50 M40 86 H93" stroke="${B}" stroke-width="1.6" fill="none"/>
    <path d="M40 86 L112 50" stroke="${B}" stroke-width="1.6" fill="none"/><path d="M40 90 L112 112 M93 90 L112 112" stroke="${V}" stroke-width="1.6" stroke-dasharray="4 3" fill="none"/>
    ${TG2(26,110,"riva",9,K)}${TG2(130,24,"nave",9,K)}`);
  /* il ponte degli asini: la figura di Euclide (Elementi I, 5), triangolo isoscele con i lati prolungati; i due triangoli
     esterni FBC e GCB, colorati, sotto la base BC formano la struttura del «ponte». Coordinate simmetriche: AB = AC, AF = AG */
  I.g2_ponte = sG2("g2_ponte", `<rect width="160" height="120" fill="${C}"/>
    <path d="M39.75 87.5 L57 56 L103 56 Z" fill="#1f4fa3" fill-opacity=".20"/>
    <path d="M120.25 87.5 L103 56 L57 56 Z" fill="#c8621f" fill-opacity=".20"/>
    <path d="M80 14 L57 56 L103 56 Z" fill="#e6dfcf" fill-opacity=".55"/>
    <path d="M57 56 L60.36 49.86 A7 7 0 0 1 64 56 Z" fill="#d6eedf"/><path d="M60.36 49.86 A7 7 0 0 1 64 56" fill="none" stroke="${V}" stroke-width="1.2"/><path d="M103 56 L96 56 A7 7 0 0 1 99.64 49.86 Z" fill="#d6eedf"/><path d="M96 56 A7 7 0 0 1 99.64 49.86" fill="none" stroke="${V}" stroke-width="1.2"/>
    <path d="M32.16 101.36 L80 14 L127.84 101.36" fill="none" stroke="${K}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M39.75 87.5 L103 56" stroke="${B}" stroke-width="1.7"/><path d="M120.25 87.5 L57 56" stroke="${A}" stroke-width="1.7"/>
    <path d="M57 56 L103 56" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M65.52 33.37 L71.48 36.63" stroke="${R}" stroke-width="1.3"/><path d="M88.52 36.63 L94.48 33.37" stroke="${R}" stroke-width="1.3"/><path d="M46.02 68.98 L51.98 72.24 M44.77 71.26 L50.73 74.52" stroke="${R}" stroke-width="1.3"/><path d="M108.02 72.24 L113.98 68.98 M109.27 74.52 L115.23 71.26" stroke="${R}" stroke-width="1.3"/>
    <circle cx="80" cy="14" r="1.5" fill="${K}"/><circle cx="57" cy="56" r="1.5" fill="${K}"/><circle cx="103" cy="56" r="1.5" fill="${K}"/><circle cx="39.75" cy="87.5" r="1.5" fill="${K}"/><circle cx="120.25" cy="87.5" r="1.5" fill="${K}"/><circle cx="32.16" cy="101.36" r="1.5" fill="${K}"/><circle cx="127.84" cy="101.36" r="1.5" fill="${K}"/>
    ${TG2(80,10,"A",9.5,K)}${TG2(49.5,55,"B",9.5,K)}${TG2(110.5,55,"C",9.5,K)}${TG2(32,87,"F",9.5,K)}${TG2(128,87,"G",9.5,K)}${TG2(25,103.5,"D",9.5,K)}${TG2(135,103.5,"E",9.5,K)}
    ${TG2(80,116,"Euclide, Elementi I, 5 · pons asinorum",8,K,"middle","italic")}`);
  /* triangoli rigidi: capriata e bicicletta */
  I.g2_capriata = sG2("g2_capriata", `<rect width="160" height="120" fill="${C}"/>
    <rect x="12" y="62" width="62" height="44" fill="#f3e2c4" stroke="#a58a5f"/><path d="M6 64 L43 28 L80 64 Z" fill="none" stroke="${V}" stroke-width="3"/>
    <path d="M43 28 V64 M43 64 L24 46 M43 64 L62 46" stroke="#8b5a2b" stroke-width="2"/><rect x="36" y="82" width="12" height="24" fill="#8b5a2b"/>
    <circle cx="100" cy="92" r="14" fill="none" stroke="${K}" stroke-width="2"/><circle cx="146" cy="92" r="14" fill="none" stroke="${K}" stroke-width="2"/>
    <path d="M100 92 L118 92 L112 68 Z M118 92 L140 68 L112 68 M140 68 L146 92" stroke="${V}" stroke-width="2.6" fill="none" stroke-linejoin="round"/>
    <path d="M108 64 h10 M140 68 l-2 -8 h8" stroke="${K}" stroke-width="2" fill="none"/>`);
  /* il sentiero che taglia l'angolo */
  I.g2_sentiero = sG2("g2_sentiero", `<rect width="160" height="120" fill="#a8d08d"/>
    <path d="M14 0 V106 H160" stroke="#b9b9b9" stroke-width="12" fill="none"/>
    <path d="M22 14 L150 98" stroke="#9b7a4f" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${[0,1,2,3,4,5,6].map(k=>`<ellipse cx="${36+k*17}" cy="${23+k*11.2}" rx="2" ry="1.2" fill="#6b4f2c"/>`).join("")}
    ${TG2(100,50,"più corto",10,"#3d2a12")}`);
  /* gli Elementi a stampa, 1482 */
  I.g2_elementi = sG2("g2_elementi", `<rect width="160" height="120" fill="${C}"/><rect x="26" y="8" width="108" height="106" fill="#fbf3dc" stroke="#b9975b"/>
    ${[0,1,2,3,4,5,6,7,8,9].map(k=>`<line x1="34" y1="${30+k*8}" x2="102" y2="${30+k*8}" stroke="#a89f8a" stroke-width="2"/>`).join("")}
    <path d="M108 40 L124 40 L116 26 Z" fill="none" stroke="${R}" stroke-width="1.4"/><circle cx="116" cy="62" r="8" fill="none" stroke="${R}" stroke-width="1.4"/>
    <path d="M108 96 L124 96 L110 80 Z" fill="none" stroke="${R}" stroke-width="1.4"/>${TG2(68,22,"1482",11,R,"middle")}`);
  /* ==== FINE CAPITOLO G2 ==== */
  /* ==== CAPITOLO G3 ==== */
  const sG3 = (id, corpo) => `<svg data-d="ill-${id}" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img">${corpo}</svg>`;
  const TG3 = (x, y, t, sz, col, an, w) => `<text x="${x}" y="${y}" font-size="${sz||10}" text-anchor="${an||"middle"}" font-family="serif" fill="${col||"#1c2333"}"${w?` font-weight="${w}"`:""}>${t}</text>`;
  /* la squadra 3-4-5 di Vitruvio e il filo a piombo */
  I.g3_vitruvio = sG3("g3_vitruvio", `<rect width="160" height="120" fill="#f4efe3"/>
    <path d="M14 100 L94 100 L14 40 Z" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linejoin="round"/>
    ${[1,2,3].map(k=>`<line x1="${14+k*20}" y1="96" x2="${14+k*20}" y2="104" stroke="#f4efe3" stroke-width="1.5"/>`).join("")}
    ${[1,2].map(k=>`<line x1="10" y1="${100-k*20}" x2="18" y2="${100-k*20}" stroke="#f4efe3" stroke-width="1.5"/>`).join("")}
    <path d="M14 88 h12 v12" fill="none" stroke="#c8373b" stroke-width="1.8"/>
    ${TG3(54,114,"4",11,"#1c2333","middle","700")}${TG3(6,74,"3",11,"#1c2333","middle","700")}${TG3(60,64,"5",11,"#1c2333","middle","700")}
    ${[0,1,2,3,4,5].map(r=>[0,1].map(c=>`<rect x="${118+c*16+(r%2)*8}" y="${14+r*14}" width="16" height="14" fill="#c97b5a" stroke="#f4efe3"/>`).join("")).join("")}
    <line x1="112" y1="8" x2="112" y2="80" stroke="#1c2333" stroke-width="1"/><path d="M106 80 h12 l-6 12 z" fill="#6b6b6b"/>`);
  /* il quinto postulato: pergamena degli Elementi e meridiani */
  I.g3_euclide = sG3("g3_euclide", `<rect width="160" height="120" fill="#eef2f7"/>
    <rect x="10" y="14" width="88" height="92" fill="#f1e2bf" stroke="#a88b4f" stroke-width="2"/>
    ${TG3(54,30,"ELEMENTI",10,"#6d5332","middle","700")}
    <line x1="18" y1="52" x2="92" y2="46" stroke="#1f4fa3" stroke-width="2"/><line x1="18" y1="86" x2="92" y2="74" stroke="#1f4fa3" stroke-width="2"/>
    <line x1="34" y1="98" x2="66" y2="36" stroke="#1c2333" stroke-width="1.6"/>
    <circle cx="128" cy="64" r="24" fill="#cfe3f5" stroke="#1f4fa3" stroke-width="1.5"/>
    <ellipse cx="128" cy="64" rx="9" ry="24" fill="none" stroke="#1f4fa3" stroke-width="1"/><ellipse cx="128" cy="64" rx="18" ry="24" fill="none" stroke="#1f4fa3" stroke-width="1"/>
    <line x1="104" y1="64" x2="152" y2="64" stroke="#c8373b" stroke-width="1.2"/><circle cx="128" cy="40" r="2.5" fill="#c8373b"/>`);
  /* il favo delle api */
  I.g3_api = sG3("g3_api", `<rect width="160" height="120" fill="#fff8e6"/>
    ${[...Array(4)].map((_,r)=>[...Array(5)].map((_,c)=>{const x=22+c*30+(r%2)*15,y=20+r*26,p=[0,1,2,3,4,5].map(k=>`${(x+15*Math.cos(Math.PI/6+k*Math.PI/3)).toFixed(1)},${(y+15*Math.sin(Math.PI/6+k*Math.PI/3)).toFixed(1)}`).join(" ");
      return `<polygon points="${p}" fill="${(r*5+c)%3===0?"#f2a33a":"#f7d56b"}" stroke="#b8860b" stroke-width="1.6"/>`;}).join("")).join("")}
    <ellipse cx="128" cy="98" rx="11" ry="7" fill="#f4c430" stroke="#1c2333"/><path d="M122 92 v12 M128 91 v14 M134 92 v12" stroke="#1c2333" stroke-width="2.2"/>
    <ellipse cx="124" cy="88" rx="6" ry="4" fill="#ffffff" opacity=".85"/><ellipse cx="134" cy="88" rx="6" ry="4" fill="#ffffff" opacity=".85"/><circle cx="140" cy="98" r="3.5" fill="#1c2333"/>`);
  /* il soldato che misura il fiume con la visiera */
  I.g3_cappello = sG3("g3_cappello", `<rect width="160" height="120" fill="#eaf4e4"/>
    <rect x="70" y="84" width="90" height="36" fill="#8fc3e8"/><rect x="0" y="84" width="70" height="36" fill="#b9d89a"/>
    <line x1="40" y1="84" x2="40" y2="40" stroke="#1f4fa3" stroke-width="6"/><circle cx="40" cy="34" r="7" fill="#f1c9a5"/>
    <path d="M31 30 h18 l6 3 h-24 z" fill="#1c2333"/><rect x="33" y="22" width="14" height="9" fill="#1c2333"/>
    <line x1="42" y1="34" x2="150" y2="84" stroke="#c8373b" stroke-width="1.4" stroke-dasharray="4 3"/>
    <line x1="38" y1="34" x2="2" y2="84" stroke="#c8373b" stroke-width="1.4" stroke-dasharray="4 3"/>
    <circle cx="150" cy="84" r="3" fill="#c8373b"/><circle cx="2" cy="84" r="3" fill="#c8373b"/>`);
  /* riga, compasso e l'angolo diviso in tre */
  I.g3_compasso = sG3("g3_compasso", `<rect width="160" height="120" fill="#f7f5f0"/>
    <rect x="10" y="96" width="120" height="10" fill="#e0c48a" stroke="#8a6a3a"/>
    <line x1="40" y1="12" x2="22" y2="86" stroke="#555" stroke-width="3.5"/><line x1="40" y1="12" x2="62" y2="84" stroke="#555" stroke-width="3.5"/>
    <circle cx="40" cy="12" r="5" fill="#1f4fa3"/><path d="M58 80 l6 10 l-1 -12 z" fill="#1c2333"/>
    <path d="M92 86 L150 86 M92 86 L130 30" stroke="#1c2333" stroke-width="2" fill="none"/>
    <path d="M92 86 L148 64 M92 86 L142 46" stroke="#6b47b8" stroke-width="1.4" stroke-dasharray="4 3" fill="none"/>
    ${TG3(132,24,"?",26,"#c8373b","middle","700")}`);
  /* ==== FINE CAPITOLO G3 ==== */
  /* ==== CAPITOLO G4 ==== */
  const sG4 = (id, corpo) => `<svg data-d="ill-${id}" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img">${corpo}</svg>`;
  const TG4 = (x, y, t, sz, col, an, w) => `<text x="${x}" y="${y}" font-size="${sz||10}" text-anchor="${an||"middle"}" font-family="serif" fill="${col||K}"${w?` font-weight="${w}"`:""}>${t}</text>`;
  const PG4 = pts => pts.map(p => p.map(v => +v.toFixed(1)).join(",")).join(" ");
  /* la lampada da scrivania: due parallelogrammi articolati */
  I.g4_lampada = sG4("g4_lampada", `<rect width="160" height="120" fill="${C}"/><rect y="104" width="160" height="16" fill="${L}"/>
    <rect x="22" y="98" width="40" height="7" rx="2" fill="${K}"/>
    <polygon points="${PG4([[38,98],[46,98],[80,52],[72,52]])}" fill="none" stroke="${B}" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="${PG4([[72,52],[80,52],[124,36],[116,36]])}" fill="none" stroke="${B}" stroke-width="3" stroke-linejoin="round"/>
    ${[[38,98],[46,98],[72,52],[80,52],[116,36],[124,36]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="${K}"/>`).join("")}
    <polygon points="108,40 136,40 144,62 100,62" fill="${A}"/><path d="M104 66 l-8 22 M122 66 v26 M140 66 l8 22" stroke="${G}" stroke-width="2" stroke-dasharray="3 3"/>`);
  /* il muratore controlla le diagonali */
  I.g4_muratore = sG4("g4_muratore", `<rect width="160" height="120" fill="#d8e7c6"/>
    <polygon points="28,30 132,30 132,94 28,94" fill="none" stroke="${K}" stroke-width="1.4"/>
    <line x1="28" y1="30" x2="132" y2="94" stroke="${R}" stroke-width="1.8" stroke-dasharray="5 3"/><line x1="132" y1="30" x2="28" y2="94" stroke="${R}" stroke-width="1.8" stroke-dasharray="5 3"/>
    ${[[28,30],[132,30],[132,94],[28,94]].map(([x,y])=>`<rect x="${x-3}" y="${y-8}" width="6" height="12" fill="#8a5a2b"/>`).join("")}
    ${TG4(80,18,"d<tspan font-size='7' dy='2'>1</tspan><tspan dy='-2'> = d</tspan><tspan font-size='7' dy='2'>2</tspan>",13,R,"middle","700")}${TG4(80,112,"stessa lunghezza → rettangolo",9,K)}`);
  /* il cric a rombo */
  I.g4_cric = sG4("g4_cric", `<rect width="160" height="120" fill="${C}"/><rect y="110" width="160" height="10" fill="${L}"/>
    <path d="M8 34 Q14 12 50 10 L118 10 Q150 12 154 34 Z" fill="#9aa4b8"/><circle cx="36" cy="34" r="11" fill="${K}"/><circle cx="126" cy="34" r="11" fill="${K}"/>
    <rect x="70" y="34" width="20" height="5" fill="${K}"/>
    <polygon points="80,40 112,74 80,106 48,74" fill="none" stroke="#5d6673" stroke-width="4" stroke-linejoin="round"/>
    <line x1="40" y1="74" x2="128" y2="74" stroke="${B}" stroke-width="2.4"/><path d="M128 74 h10 v-12 h8" fill="none" stroke="${B}" stroke-width="2.4"/>
    <rect x="62" y="106" width="36" height="5" fill="${K}"/>
    <line x1="80" y1="44" x2="80" y2="102" stroke="${R}" stroke-width="1.3" stroke-dasharray="3 3"/>`);
  /* le tre piastrellature regolari */
  I.g4_piastrelle = sG4("g4_piastrelle", (() => {
    let t = `<rect width="160" height="120" fill="${C}"/>`;
    const clip = (id, x) => `<clipPath id="g4cl${id}"><rect x="${x}" y="22" width="46" height="62"/></clipPath>`;
    t += `<defs>${clip(1, 4)}${clip(2, 57)}${clip(3, 110)}</defs>`;
    let a = "";
    for (let r = -1; r < 8; r++) for (let c = -1; c < 7; c++) { const x = 4 + c * 10 + (r % 2 ? 5 : 0), y = 22 + r * 8.66;
      a += `<polygon points="${PG4([[x,y],[x+10,y],[x+5,y+8.66]])}" fill="${(r+c)%2?"#dbe6f7":"#fff"}" stroke="${B}" stroke-width=".8"/><polygon points="${PG4([[x+10,y],[x+5,y+8.66],[x+15,y+8.66]])}" fill="#bcd0ef" stroke="${B}" stroke-width=".8"/>`; }
    let b = "";
    for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) b += `<rect x="${57 + c * 10}" y="${22 + r * 10}" width="10" height="10" fill="${(r+c)%2?"#fbe3cf":"#fff"}" stroke="${A}" stroke-width=".8"/>`;
    let h = "";
    const R6 = 6;
    for (let r = -1; r < 8; r++) for (let c = -1; c < 6; c++) { const cx = 110 + c * R6 * 1.5, cy = 22 + r * R6 * Math.sqrt(3) + (c % 2 ? R6 * Math.sqrt(3) / 2 : 0);
      h += `<polygon points="${PG4([0,1,2,3,4,5].map(k=>[cx+R6*Math.cos(k*Math.PI/3), cy+R6*Math.sin(k*Math.PI/3)]))}" fill="${(r+c)%3?"#d6ede0":"#fff"}" stroke="${V}" stroke-width=".8"/>`; }
    t += `<g clip-path="url(#g4cl1)">${a}</g><g clip-path="url(#g4cl2)">${b}</g><g clip-path="url(#g4cl3)">${h}</g>`;
    t += `<rect x="4" y="22" width="46" height="62" fill="none" stroke="${K}"/><rect x="57" y="22" width="46" height="62" fill="none" stroke="${K}"/><rect x="110" y="22" width="46" height="62" fill="none" stroke="${K}"/>`;
    return t + TG4(27,100,"6 × 60°",10,B,"middle","700") + TG4(80,100,"4 × 90°",10,A,"middle","700") + TG4(133,100,"3 × 120°",10,V,"middle","700") + TG4(80,14,"360°",11,K,"middle","700");
  })());
  /* il tavolino: trapézion */
  I.g4_tavolino = sG4("g4_tavolino", `<rect width="160" height="120" fill="${C}"/><rect y="106" width="160" height="14" fill="${L}"/>
    <polygon points="44,46 116,46 140,106 20,106" fill="#fbe3cf" stroke="none"/>
    <rect x="36" y="40" width="88" height="8" fill="#8a5a2b"/>
    <polygon points="44,48 52,48 30,106 22,106" fill="#a0703f"/><polygon points="108,48 116,48 138,106 130,106" fill="#a0703f"/>
    <line x1="38" y1="80" x2="122" y2="80" stroke="#a0703f" stroke-width="3"/>
    ${TG4(80,26,"τραπέζιον",14,K,"middle","700")}`);
  /* il foglio a righe divide il cartoncino in 7 parti */
  I.g4_righe = sG4("g4_righe", (() => {
    let t = `<rect width="160" height="120" fill="#fff"/>`;
    for (let k = 0; k <= 9; k++) t += `<line x1="0" y1="${15 + k * 10}" x2="160" y2="${15 + k * 10}" stroke="#9db8e6" stroke-width="1"/>`;
    const a = 55 * Math.PI / 180, S0 = [52, 95], E0 = [52 + 70 / Math.tan(a), 25], n = [Math.sin(a) * 40, Math.cos(a) * 40];
    t += `<polygon points="${PG4([S0, E0, [E0[0]+n[0], E0[1]+n[1]], [S0[0]+n[0], S0[1]+n[1]]])}" fill="#fbe3cf" fill-opacity=".9" stroke="${A}" stroke-width="1.6"/>`;
    for (let k = 1; k < 7; k++) { const y = 95 - k * 10, x = S0[0] + (95 - y) / Math.tan(a);
      t += `<line x1="${x.toFixed(1)}" y1="${y}" x2="${(x + n[0]).toFixed(1)}" y2="${(y + n[1]).toFixed(1)}" stroke="${R}" stroke-width="1" stroke-dasharray="2 2"/><circle cx="${x.toFixed(1)}" cy="${y}" r="2" fill="${R}"/>`; }
    return t + TG4(132,14,"7 parti",11,R,"middle","700");
  })());
  /* ==== FINE CAPITOLO G4 ==== */
  /* ==== CAPITOLO 12 ==== */
  const T12 = (x, y, t, sz, col, an, w) => `<text x="${x}" y="${y}" font-size="${sz||10}" text-anchor="${an||"middle"}" font-family="serif" fill="${col||K}"${w?` font-weight="${w}"`:""}>${t}</text>`;
  /* cento monete per cento polli */
  /* galli, galline e pulcini: tre foto affiancate (definite dopo FOTO, in fondo al file) */
  /* il GPS: la posizione dalle distanze dai satelliti */
  I.gps12 = s(`<rect width="160" height="120" fill="#eef3fa"/><path d="M0 104 q80 -18 160 0 v16 h-160 z" fill="#cfe3c8"/>
    ${[[24,20],[80,10],[136,22],[112,46]].map(([x,y])=>`<g><rect x="${x-5}" y="${y-4}" width="10" height="8" fill="${B}"/><rect x="${x-15}" y="${y-2}" width="9" height="4" fill="${G}"/><rect x="${x+6}" y="${y-2}" width="9" height="4" fill="${G}"/><line x1="${x}" y1="${y+4}" x2="78" y2="90" stroke="${B}" stroke-dasharray="3 3" stroke-width="1"/></g>`).join("")}
    <rect x="72" y="84" width="12" height="20" rx="2" fill="${K}"/><rect x="74" y="87" width="8" height="13" fill="#9fd0f0"/><circle cx="78" cy="78" r="4" fill="${R}"/>${T12(124,114,"4 incognite",9,K)}`);
  /* la corona di Gerone */
  I.corona12 = s(`<rect width="160" height="120" fill="${C}"/><path d="M14 96 h56 v-36 h-56 z" fill="#cfe3f5" stroke="${B}"/><path d="M14 66 h56" stroke="${B}"/>
    <path d="M26 74 l6 -12 l6 8 l4 -10 l4 10 l6 -8 l6 12 z" fill="${G}" stroke="#9c7a12"/>${T12(42,110,"corona",9,K)}
    <path d="M90 96 h56 v-36 h-56 z" fill="#cfe3f5" stroke="${B}"/><path d="M90 70 h56" stroke="${B}"/><rect x="104" y="80" width="12" height="10" fill="${G}" stroke="#9c7a12"/><rect x="122" y="76" width="14" height="14" fill="#c9ccd1" stroke="#7a7f88"/>
    ${T12(118,110,"oro + argento",9,K)}${T12(80,24,"x + y = massa",11,B,"middle","700")}${T12(80,40,"volumi → acqua spostata",9,A)}`);
  /* l'orario grafico dei treni */
  I.orario12 = s(`<rect width="160" height="120" fill="${C}"/><line x1="20" y1="100" x2="150" y2="100" stroke="${K}"/><line x1="20" y1="100" x2="20" y2="10" stroke="${K}"/>
    ${[30,55,80].map(y=>`<line x1="20" y1="${y}" x2="150" y2="${y}" stroke="${L}"/>`).join("")}
    <line x1="24" y1="96" x2="84" y2="20" stroke="${B}" stroke-width="2"/><line x1="64" y1="96" x2="124" y2="20" stroke="${B}" stroke-width="2"/>
    <line x1="30" y1="20" x2="120" y2="96" stroke="${A}" stroke-width="2"/><circle cx="60" cy="50" r="4" fill="${R}"/>
    ${T12(85,114,"tempo",9,K)}${T12(10,58,"spazio",9,K,"middle")}${T12(136,16,"parallele: mai",8,B)}`);
  /* Seki, Leibniz, Cramer: il determinante */
  I.seki12 = s(`<rect width="160" height="120" fill="${C}"/><rect x="12" y="14" width="64" height="90" fill="#f1e2bf" stroke="#a88b4f"/>
    ${[0,1,2,3].map(i=>`<line x1="${66-i*14}" y1="22" x2="${66-i*14}" y2="96" stroke="#a88b4f" stroke-width=".6"/>`).join("")}${T12(44,60,"関",22,K,"middle")}${T12(44,100,"1683",9,K)}
    <line x1="92" y1="30" x2="92" y2="70" stroke="${K}" stroke-width="1.6"/><line x1="146" y1="30" x2="146" y2="70" stroke="${K}" stroke-width="1.6"/>
    ${T12(106,46,"a",14,B,"middle")}${T12(132,46,"b",14,A,"middle")}${T12(106,66,"c",14,A,"middle")}${T12(132,66,"d",14,B,"middle")}
    <line x1="100" y1="38" x2="138" y2="64" stroke="${B}" stroke-dasharray="2 2"/><line x1="138" y1="38" x2="100" y2="64" stroke="${A}" stroke-dasharray="2 2"/>${T12(119,92,"ad − bc",12,K,"middle","700")}${T12(119,108,"1750",9,K)}`);
  /* Viète: vocali e consonanti */
  I.viete12 = s(`<rect width="160" height="120" fill="${C}"/><rect x="20" y="12" width="120" height="96" fill="#fff" stroke="${K}"/>
    ${T12(80,30,"IN ARTEM ANALYTICEM",8,K,"middle","700")}${T12(80,40,"ISAGOGE · 1591",8,K)}
    ${["A","E","I","O","U"].map((t,i)=>T12(40+i*20,66,t,16,B,"middle","700")).join("")}${["B","C","D","F","G"].map((t,i)=>T12(40+i*20,92,t,16,A,"middle","700")).join("")}
    ${T12(80,52,"incognite",8,B)}${T12(80,103,"dati",8,A)}`);
  /* Gauss e l'orbita dell'asteroide */
  I.pallade12 = s(`<rect width="160" height="120" fill="#1d2440"/>${[[12,14],[40,100],[150,20],[130,104],[70,8],[20,70],[146,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1" fill="#fff"/>`).join("")}
    <circle cx="80" cy="60" r="9" fill="${G}"/><ellipse cx="80" cy="60" rx="30" ry="22" fill="none" stroke="#c96a3c" stroke-width="1"/><circle cx="110" cy="60" r="3" fill="#c96a3c"/>
    <ellipse cx="80" cy="60" rx="62" ry="44" fill="none" stroke="#9fb6e6" stroke-dasharray="4 3" transform="rotate(-14 80 60)"/><circle cx="34" cy="36" r="3.2" fill="#fff"/>
    ${T12(34,28,"Pallade",8,"#fff")}${T12(80,112,"6 incognite",9,"#fff")}`);
  /* Leontief: l'economia come un sistema */
  I.leontief12 = s(`<rect width="160" height="120" fill="${C}"/>
    ${[[40,30,"agricoltura",V],[120,30,"acciaio",B],[80,92,"trasporti",A]].map(([x,y,t,c])=>`<circle cx="${x}" cy="${y}" r="18" fill="${c}" opacity=".85"/>${T12(x,y+3,t,7,"#fff","middle","700")}`).join("")}
    <path d="M58 28 h44" stroke="${K}" stroke-width="1.4"/><path d="M98 24 l6 4 l-6 4" fill="${K}"/><path d="M110 46 l-20 32" stroke="${K}" stroke-width="1.4"/><path d="M88 74 l0 7 l6 -4" fill="${K}"/><path d="M68 84 l-22 -36" stroke="${K}" stroke-width="1.4"/><path d="M44 52 l1 -7 l5 4" fill="${K}"/>
    ${T12(80,116,"42 equazioni, 42 incognite",9,R)}`);
  /* ==== FINE CAPITOLO 12 ==== */
  /* ==== CAPITOLO 13 ==== */
  /* segno di radice disegnato: piede in (x, y), altezza h, trattino lungo w */
  const RD13 = (x, y, h, w, col, sw) => `<path d="M${x} ${y - h * 0.42} l${h * 0.12} ${-h * 0.07} l${h * 0.2} ${h * 0.49} l${h * 0.28} ${-h} h${w}" fill="none" stroke="${col || K}" stroke-width="${sw || 1.6}" stroke-linejoin="round"/>`;
  /* il segno di radice: R latina, r di Rudolff, √ di Cartesio */
  I.radice13 = s(`<rect width="160" height="120" fill="${C}"/><path d="M14 16 h44 v74 h-44 z" fill="#f1e2bf" stroke="#a88b4f"/>
    ${T8(36,58,"R",34,R,"middle","700")}<line x1="22" y1="60" x2="52" y2="48" stroke="${R}" stroke-width="2"/>${T8(36,104,"Medioevo",9,K)}
    ${T8(82,62,"√",34,B,"middle","700")}${T8(82,104,"1525",10,K,"middle","700")}
    ${RD13(106,62,30,40,V,2.2)}${T8(140,58,"a+b",12,V,"middle")}${T8(132,104,"1637",10,K,"middle","700")}`);
  /* Bombelli e la radice di un numero negativo */
  I.bombelli13 = s(`<rect width="160" height="120" fill="${C}"/><path d="M20 12 h82 l14 12 v84 h-96 z" fill="#f1e2bf" stroke="#a88b4f" stroke-width="1.5"/>
    ${T8(62,32,"L'ALGEBRA",11,K,"middle","700")}${T8(62,46,"1572",9,K)}${RD13(34,86,28,52,R,2)}${T8(64,82,"−1",18,R,"middle","700")}
    ${T8(62,100,"più di meno",10,B,"middle","700")}<circle cx="132" cy="40" r="14" fill="none" stroke="${B}" stroke-width="1.5"/>${T8(132,45,"?",15,B,"middle","700")}`);
  /* il foglio A4 piegato a metà */
  I.foglio13 = s(`<rect width="160" height="120" fill="${C}"/><rect x="22" y="10" width="70" height="99" fill="#fff" stroke="${K}" stroke-width="1.5"/>
    <line x1="22" y1="59.5" x2="92" y2="59.5" stroke="${A}" stroke-width="1.5" stroke-dasharray="4 3"/>${T8(57,38,"A5",12,A,"middle","700")}${T8(57,88,"A5",12,A,"middle","700")}
    ${T8(57,120,"A4",10,K,"middle","700")}<rect x="104" y="40" width="35" height="49.5" fill="#fff" stroke="${B}" stroke-width="1.5"/>
    ${T8(122,32,"b : a",10,B)}${T8(122,104,"= √2",11,B,"middle","700")}<line x1="104" y1="40" x2="139" y2="89.5" stroke="${B}" stroke-dasharray="2 2"/><line x1="22" y1="10" x2="92" y2="109" stroke="${B}" stroke-dasharray="2 2"/>`);
  /* la spirale di Teodoro */
  I.teodoro13 = (() => { let c = `<rect width="160" height="120" fill="${C}"/>`, cx = 80, cy = 62, ang = 0, r = 1, sc = 12.5, pts = [];
    for (let k = 1; k <= 16; k++) { const a1 = ang, x1 = cx + sc * r * Math.cos(a1), y1 = cy - sc * r * Math.sin(a1); const d = Math.atan(1 / r); ang += d; r = Math.sqrt(r * r + 1);
      const x2 = cx + sc * r * Math.cos(ang), y2 = cy - sc * r * Math.sin(ang);
      c += `<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)} z" fill="${k % 2 ? "#d9e6f7" : "#eef3fb"}" stroke="${B}" stroke-width="0.8"/>`;
      if (k === 1 || k === 2 || k === 16) pts.push([x2, y2, k + 1]); }
    pts.forEach(([x, y, k]) => { c += T8((cx + (x - cx) * 0.62).toFixed(1), (cy + (y - cy) * 0.62 + 3).toFixed(1), "√" + k, 9, R, "middle", "700"); });
    return s(c); })();
  /* la diagonale della faccia e del cubo */
  I.cubo13 = s(`<rect width="160" height="120" fill="${C}"/><path d="M34 100 h56 v-56 h-56 z" fill="#dbe7f7" stroke="${B}" stroke-width="1.5"/>
    <path d="M34 44 l26 -24 h56 l-26 24 z" fill="#eef3fb" stroke="${B}" stroke-width="1.5"/><path d="M90 100 l26 -24 v-56 l-26 24 z" fill="#c4d6f1" stroke="${B}" stroke-width="1.5"/>
    <path d="M34 100 L116 76" stroke="${A}" stroke-width="2" stroke-dasharray="4 3"/><path d="M34 100 L116 20" stroke="${R}" stroke-width="2.2"/>
    ${T8(62,112,"l",11,K,"middle","700")}${T8(140,80,"l√2",11,A,"middle","700")}${T8(140,26,"l√3",11,R,"middle","700")}`);
  /* il tasto √ premuto molte volte */
  I.tasto13 = s(`<rect width="160" height="120" fill="${C}"/><rect x="40" y="6" width="80" height="108" rx="6" fill="${K}"/><rect x="48" y="14" width="64" height="24" fill="#cfe0c3"/>
    ${T8(108,32,"1,0068",13,K,"end","700")}${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${50+c*21}" y="${48+r*20}" width="16" height="14" rx="2" fill="#8f8676"/>`).join("")).join("")}
    <rect x="71" y="88" width="16" height="14" rx="2" fill="${A}"/>${T8(79,99,"√",11,"#fff","middle","700")}${T8(140,98,"× 10",11,A,"middle","700")}<path d="M90 95 q20 -10 36 0" stroke="${A}" fill="none" stroke-width="1.4"/>`);
  /* il rettangolo aureo */
  I.aureo13 = s(`<rect width="160" height="120" fill="${C}"/><rect x="16" y="22" width="128.4" height="79.4" fill="#fdf0c8" stroke="${G}" stroke-width="1.6"/>
    <rect x="16" y="22" width="79.4" height="79.4" fill="#dbe7f7" stroke="${B}" stroke-width="1.4"/><line x1="95.4" y1="71" x2="144.4" y2="71" stroke="${G}" stroke-width="1.2"/>
    <path d="M16 101.4 A79.4 79.4 0 0 1 95.4 22 A49 49 0 0 1 144.4 71 A30.3 30.3 0 0 1 114.1 101.4" fill="none" stroke="${R}" stroke-width="1.6"/>
    ${T8(80,14,"φ = (1 + √5) : 2",10,K,"middle","700")}${T8(80,116,"φ² = φ + 1",10,R,"middle","700")}`);
  /* dividere per 1,41421… oppure per 2 */
  I.divisione13 = s(`<rect width="160" height="120" fill="${C}"/><path d="M10 14 h66 v92 h-66 z" fill="#fff" stroke="${K}"/>
    ${T8(43,34,"1 : 1,41421",10,R,"middle","700")}${T8(43,52,"= 0,7071…",10,K)}<path d="M18 62 l50 30 M68 62 l-50 30" stroke="${R}" stroke-width="1.6"/>
    <path d="M84 14 h66 v92 h-66 z" fill="#fff" stroke="${K}"/>${T8(117,34,"1,41421 : 2",10,V,"middle","700")}${T8(117,52,"= 0,7071…",10,K)}
    <path d="M100 80 l10 10 l22 -24" stroke="${V}" stroke-width="2.4" fill="none"/>`);
  /* i poligoni di Viète */
  I.viete13 = s(`<rect width="160" height="120" fill="${C}"/><circle cx="62" cy="62" r="46" fill="none" stroke="${K}" stroke-width="1.4"/>
    <path d="${[0,1,2,3].map(k=>`${k?"L":"M"}${(62+46*Math.cos(k*Math.PI/2)).toFixed(1)} ${(62-46*Math.sin(k*Math.PI/2)).toFixed(1)}`).join(" ")} z" fill="none" stroke="${A}" stroke-width="1.4"/>
    <path d="${[...Array(8)].map((_,k)=>`${k?"L":"M"}${(62+46*Math.cos(k*Math.PI/4)).toFixed(1)} ${(62-46*Math.sin(k*Math.PI/4)).toFixed(1)}`).join(" ")} z" fill="none" stroke="${B}" stroke-width="1.2"/>
    <path d="${[...Array(16)].map((_,k)=>`${k?"L":"M"}${(62+46*Math.cos(k*Math.PI/8)).toFixed(1)} ${(62-46*Math.sin(k*Math.PI/8)).toFixed(1)}`).join(" ")} z" fill="none" stroke="${V}" stroke-width="1"/>
    ${T8(136,40,"4",11,A,"middle","700")}${T8(136,60,"8",11,B,"middle","700")}${T8(136,80,"16",11,V,"middle","700")}${T8(136,104,"1593",11,K,"middle","700")}`);
  /* il pendolo che batte il secondo */
  I.pendolo13 = s(`<rect width="160" height="120" fill="${C}"/><rect x="30" y="8" width="70" height="6" fill="${K}"/><line x1="65" y1="14" x2="65" y2="96" stroke="${L}" stroke-width="1.2" stroke-dasharray="3 3"/>
    <line x1="65" y1="14" x2="90" y2="92" stroke="${K}" stroke-width="1.6"/><circle cx="91" cy="96" r="8" fill="${A}" stroke="${K}"/><path d="M40 96 q25 12 50 0" stroke="${B}" fill="none" stroke-dasharray="3 2"/>
    ${T8(132,50,"l ≈ 0,994 m",10,K,"middle","700")}${T8(132,70,"T = 2 s",10,R,"middle","700")}`);
  /* la tastiera del pianoforte e la radice dodicesima di 2 */
  I.tasti13 = s(`<rect width="160" height="120" fill="${C}"/>${[...Array(8)].map((_,k)=>`<rect x="${12+k*17}" y="30" width="17" height="64" fill="#fff" stroke="${K}"/>`).join("")}
    ${[0,1,3,4,5].map(k=>`<rect x="${23+k*17}" y="30" width="11" height="38" fill="${K}"/>`).join("")}
    ${T8(20,106,"do",9,B,"middle","700")}${T8(139,106,"do",9,B,"middle","700")}<path d="M20 22 q60 -18 119 0" stroke="${B}" fill="none" stroke-width="1.4"/>
    ${T8(80,12,"× 2",10,B,"middle","700")}${T8(80,118,"ogni tasto × 1,0595",9,R,"middle","700")}`);
  /* ==== FINE CAPITOLO 13 ==== */
  /* ==== CAPITOLO 14 ==== */
  const s14 = (id, corpo) => `<svg data-d="ill-${id}" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img">${corpo}</svg>`;
  const T14 = (x, y, t, sz, col, an, w, it) => `<text x="${x}" y="${y}" font-size="${sz || 10}" text-anchor="${an || "middle"}" font-family="serif" fill="${col || K}"${w ? ` font-weight="${w}"` : ""}${it ? ` font-style="italic"` : ""}>${t}</text>`;
  /* un triangolo di cartoncino in equilibrio sulla punta di una matita, nel baricentro */
  I.baricentro14 = s14("baricentro14", `<rect width="160" height="120" fill="${C}"/><rect y="108" width="160" height="12" fill="${L}"/>
    <polygon points="30,52 132,40 92,74" fill="#f3d9a8" stroke="${A}" stroke-width="1.6"/>
    <line x1="30" y1="52" x2="112" y2="57" stroke="${A}" stroke-width=".8" stroke-dasharray="3 2"/><line x1="132" y1="40" x2="61" y2="63" stroke="${A}" stroke-width=".8" stroke-dasharray="3 2"/><line x1="92" y1="74" x2="81" y2="46" stroke="${A}" stroke-width=".8" stroke-dasharray="3 2"/>
    <circle cx="84.7" cy="55.3" r="2.6" fill="${R}"/>
    <polygon points="84.7,58 80.5,70 88.9,70" fill="#e8c28a"/><polygon points="84.7,58 83.3,62 86.1,62" fill="${K}"/>
    <rect x="80.5" y="70" width="8.4" height="38" fill="${G}"/><rect x="80.5" y="100" width="8.4" height="8" fill="#e59aa0"/>
    ${T14(84, 24, "G", 12, R, "middle", "700")}<line x1="84.5" y1="27" x2="84.7" y2="51" stroke="${R}" stroke-width=".8"/>`);
  /* il cartello della salita al 10% */
  I.cartello14 = s14("cartello14", `<rect width="160" height="120" fill="${C}"/><rect x="77" y="76" width="6" height="44" fill="#8f8676"/>
    <polygon points="80,8 136,92 24,92" fill="#fff" stroke="${R}" stroke-width="7" stroke-linejoin="round"/>
    <polygon points="50,84 110,84 110,70" fill="${K}"/>${T14(80, 62, "10%", 15, K, "middle", "700")}
    <line x1="8" y1="112" x2="56" y2="112" stroke="${B}" stroke-width="1.5"/><line x1="56" y1="112" x2="56" y2="104" stroke="${A}" stroke-width="1.5"/><line x1="8" y1="112" x2="56" y2="104" stroke="${V}" stroke-width="1.5"/>
    ${T14(32, 119, "100", 7, B)}${T14(62, 110, "10", 7, A, "start")}`);
  /* Fermat e l'Isagoge */
  I.fermat14 = s14("fermat14", `<rect width="160" height="120" fill="${C}"/><path d="M16 10 h86 l10 10 v90 h-96 z" fill="#f1e2bf" stroke="#a88b4f" stroke-width="1.5"/>
    ${T14(64, 26, "AD LOCOS PLANOS", 7.5, K, "middle", "700")}${T14(64, 36, "ET SOLIDOS ISAGOGE", 7.5, K, "middle", "700")}
    ${[0, 1, 2, 3].map(k => `<line x1="26" y1="${48 + k * 7}" x2="102" y2="${48 + k * 7}" stroke="#c9b48a" stroke-width="1.6"/>`).join("")}
    <line x1="30" y1="104" x2="98" y2="76" stroke="${B}" stroke-width="2.2"/><line x1="28" y1="104" x2="100" y2="104" stroke="${K}" stroke-width="1"/>
    ${T14(136, 40, "1636", 11, K, "middle", "700")}    ${T14(136, 66, "<tspan font-style=\"italic\">ax</tspan> + <tspan font-style=\"italic\">by</tspan>", 9, B)}${T14(136, 78, "+ <tspan font-style=\"italic\">c</tspan> = 0", 9, B)}`);
  /* ruotare di 90°: (x; y) → (−y; x) */
  I.rotazione14 = s14("rotazione14", `<rect width="160" height="120" fill="${C}"/><rect x="20" y="10" width="120" height="100" fill="#fff" stroke="${K}"/>
    ${[...Array(11)].map((_, k) => `<line x1="${20 + k * 12}" y1="10" x2="${20 + k * 12}" y2="110" stroke="#ece4d2"/>`).join("")}${[...Array(9)].map((_, k) => `<line x1="20" y1="${10 + k * 12.5}" x2="140" y2="${10 + k * 12.5}" stroke="#ece4d2"/>`).join("")}
    <line x1="20" y1="72" x2="140" y2="72" stroke="${K}"/><line x1="68" y1="10" x2="68" y2="110" stroke="${K}"/>
    <polygon points="68,72 104,72 104,59.5 92,59.5" fill="${B}" fill-opacity=".85"/><polygon points="68,72 68,34.5 56,34.5 56,47" fill="${A}" fill-opacity=".85"/>
    <path d="M110 64 Q112 30 84 28" fill="none" stroke="${V}" stroke-width="1.6"/><polygon points="84,28 90,24 90,32" fill="${V}"/>
    ${T14(122, 86, "(<tspan font-style=\"italic\">x</tspan>; <tspan font-style=\"italic\">y</tspan>)", 9, B, "middle", "700")}${T14(40, 30, "(−<tspan font-style=\"italic\">y</tspan>; <tspan font-style=\"italic\">x</tspan>)", 9, A, "middle", "700")}${T14(122, 24, "90°", 10, V, "middle", "700")}`);
  /* il faro (fascio proprio) e i raggi del Sole (fascio improprio) */
  I.faro14 = s14("faro14", `<rect width="160" height="120" fill="#22304f"/><rect y="98" width="160" height="22" fill="#2f5d8a"/>
    ${[-50, -32, -15, 0, 14].map(a => { const r = a * Math.PI / 180; return `<line x1="40" y1="32" x2="${(40 + 110 * Math.cos(r)).toFixed(1)}" y2="${(32 + 110 * Math.sin(r)).toFixed(1)}" stroke="${G}" stroke-width="1.2" stroke-opacity=".8"/>`; }).join("")}
    <polygon points="34,98 46,98 44,38 36,38" fill="#fff"/><rect x="36" y="56" width="8" height="8" fill="${R}"/><rect x="36" y="76" width="8" height="8" fill="${R}"/>
    <rect x="34" y="26" width="12" height="12" fill="${G}"/><polygon points="32,26 48,26 40,18" fill="${R}"/>
    <circle cx="138" cy="18" r="8" fill="#ffe27a"/>${[0, 1, 2, 3].map(k => `<line x1="${108 + k * 10}" y1="30" x2="${92 + k * 10}" y2="96" stroke="#ffe27a" stroke-width="1" stroke-dasharray="4 3"/>`).join("")}
    ${T14(40, 114, "proprio", 9, "#fff", "middle", "700")}${T14(118, 114, "improprio", 9, "#fff", "middle", "700")}`);
  /* la prospettiva: binari paralleli che si incontrano nel punto di fuga */
  I.prospettiva14 = s14("prospettiva14", `<rect width="160" height="120" fill="#d9ebf7"/><rect y="46" width="160" height="74" fill="#cfe3b4"/>
    <polygon points="44,120 116,120 81,46 79,46" fill="#b9a487"/>
    ${[0, 1, 2, 3, 4, 5, 6].map(k => { const t = 1 - Math.pow(0.72, k + 1), y = 120 - t * 74, w = 36 * (1 - t) + 1; return `<line x1="${80 - w * 1.2}" y1="${y.toFixed(1)}" x2="${80 + w * 1.2}" y2="${y.toFixed(1)}" stroke="#6e5a40" stroke-width="${(3 * (1 - t) + .6).toFixed(1)}"/>`; }).join("")}
    <line x1="58" y1="120" x2="80" y2="46" stroke="${K}" stroke-width="2"/><line x1="102" y1="120" x2="80" y2="46" stroke="${K}" stroke-width="2"/>
    <line x1="0" y1="46" x2="160" y2="46" stroke="${B}" stroke-width=".8"/><circle cx="80" cy="46" r="3" fill="${R}"/>${T14(80, 38, "punto di fuga", 9, R, "middle", "700")}`);
  /* la formula dei lacci */
  I.lacci14 = s14("lacci14", `<rect width="160" height="120" fill="${C}"/>
    ${[["−1", "−1"], ["5", "2"], ["1", "5"], ["−1", "−1"]].map(([x, y], k) => `${T14(52, 24 + k * 24, x, 13, B, "middle", "700")}${T14(92, 24 + k * 24, y, 13, A, "middle", "700")}`).join("")}
    ${[0, 1, 2].map(k => `<line x1="58" y1="${21 + k * 24}" x2="86" y2="${41 + k * 24}" stroke="${V}" stroke-width="1.6"/><line x1="86" y1="${21 + k * 24}" x2="58" y2="${41 + k * 24}" stroke="${R}" stroke-width="1.6"/>`).join("")}
    ${T14(52, 112, "<tspan font-style=\"italic\">x</tspan>", 11, B)}${T14(92, 112, "<tspan font-style=\"italic\">y</tspan>", 11, A)}${T14(132, 60, "area", 10, K, "middle", "700")}${T14(132, 74, "= 15", 11, K, "middle", "700")}`);
  /* Dantzig: la lavagna con i due problemi e la regione di un sistema */
  I.dantzig14 = s14("dantzig14", `<rect width="160" height="120" fill="${C}"/><rect x="8" y="8" width="144" height="74" fill="#2f4a3a" stroke="#8a6a3a" stroke-width="4"/>
    <polygon points="30,70 30,40 58,26 84,44 72,70" fill="#a9d8b8" fill-opacity=".55" stroke="#fff" stroke-width="1.2"/>
    <circle cx="58" cy="26" r="2.6" fill="${G}"/>${T14(118, 32, "1.  ?", 10, "#fff", "middle", "700")}${T14(118, 54, "2.  ?", 10, "#fff", "middle", "700")}
    <rect x="36" y="92" width="34" height="22" fill="#fff" stroke="${K}"/><line x1="40" y1="98" x2="66" y2="98" stroke="${L}"/><line x1="40" y1="104" x2="62" y2="104" stroke="${L}"/>
    <circle cx="114" cy="96" r="7" fill="#c98f6b"/><rect x="106" y="103" width="16" height="15" fill="${B}"/>${T14(140, 112, "1939", 9, K, "middle", "700")}`);
  /* la mappa del colera: le zone delle pompe e l'asse del segmento */
  I.snow14 = s14("snow14", `<rect width="160" height="120" fill="#f1e8d2"/>
    ${[0, 1, 2, 3, 4].map(k => `<line x1="0" y1="${14 + k * 24}" x2="160" y2="${10 + k * 25}" stroke="#d8c9a6" stroke-width="5"/>`).join("")}${[0, 1, 2, 3, 4, 5].map(k => `<line x1="${12 + k * 30}" y1="0" x2="${16 + k * 28}" y2="120" stroke="#d8c9a6" stroke-width="5"/>`).join("")}
    <circle cx="56" cy="64" r="5" fill="${B}"/><circle cx="118" cy="40" r="5" fill="${A}"/><line x1="56" y1="64" x2="118" y2="40" stroke="${K}" stroke-width="1" stroke-dasharray="3 2"/>
    <line x1="70" y1="6" x2="104" y2="94" stroke="${R}" stroke-width="2"/>
    ${[[44, 52], [50, 76], [64, 58], [40, 70], [62, 80], [70, 70], [48, 60], [58, 50]].map(([x, y]) => `<rect x="${x - 2}" y="${y - 2}" width="4" height="4" fill="${K}"/>`).join("")}
    ${[[124, 54], [112, 28]].map(([x, y]) => `<rect x="${x - 2}" y="${y - 2}" width="4" height="4" fill="${K}"/>`).join("")}
    ${T14(40, 100, "Broad Street", 9, B, "middle", "700")}${T14(130, 112, "1854", 10, K, "middle", "700")}`);
  /* due picchetti e uno spago teso: il filo dei muratori segna la retta per due punti */
  I.lenza14 = s14("lenza14", `<rect width="160" height="120" fill="${C}"/><rect y="92" width="160" height="28" fill="${L}"/>
    <rect x="16" y="34" width="6" height="66" fill="#9a7445"/><polygon points="16,100 22,100 19,108" fill="#9a7445"/>
    <rect x="138" y="22" width="6" height="78" fill="#9a7445"/><polygon points="138,100 144,100 141,108" fill="#9a7445"/>
    ${[0, 1, 2, 3, 4].map(k => `<rect x="${30 + k * 19}" y="${(76.5 - (30 + k * 19) * 0.1 + 0.1 * 0).toFixed(1)}" width="18" height="10" fill="#c8623c" stroke="#8c3d22" stroke-width=".8" transform="rotate(-5.7 ${30 + k * 19} ${(76.5 - (30 + k * 19) * 0.1).toFixed(1)})"/>`).join("")}
    <line x1="19" y1="44" x2="141" y2="32" stroke="${R}" stroke-width="1.4"/>
    <circle cx="19" cy="44" r="2.8" fill="${K}"/><circle cx="141" cy="32" r="2.8" fill="${K}"/>
    ${T14(19, 28, "A", 11, K, "middle", "700")}${T14(141, 16, "B", 11, K, "middle", "700")}${T14(80, 112, "il filo teso", 9, K, "middle", "700")}`);
  /* ==== FINE CAPITOLO 14 ==== */
  /* ==== CAPITOLO 15 ==== */
  const XI = '<tspan font-style="italic">x</tspan>', UI = '<tspan font-style="italic">u</tspan>', NI = '<tspan font-style="italic">n</tspan>';
  /* la tavoletta babilonese BM 13901 */
  I.tavoletta15 = s(`<rect width="160" height="120" fill="${C}"/><rect x="22" y="10" width="116" height="100" rx="14" fill="#d8b98a" stroke="#9c7a4a" stroke-width="2"/>
    ${[0,1,2,3,4,5].map(r=>[0,1,2,3,4,5,6,7].map(c=>((r*3+c)%4===1)?"":`<path d="M${34+c*12} ${24+r*13} l6 -3 l0 6 z" fill="#8a6a3c"/>`).join("")).join("")}
    <rect x="88" y="62" width="34" height="34" fill="none" stroke="${B}" stroke-width="2"/><line x1="88" y1="96" x2="122" y2="62" stroke="${B}" stroke-width="1.2"/>
    ${T8(105,58,"lato",8,B)}${T8(80,108,"BM 13901",9,K,"middle","700")}`);
  /* al-Khwārizmī: un quadrato e dieci radici */
  I.khwarizmi15 = s(`<rect width="160" height="120" fill="${C}"/><rect x="34" y="24" width="54" height="54" fill="#dbe6f7" stroke="${B}" stroke-width="1.8"/>
    <rect x="88" y="24" width="30" height="54" fill="#fbe3cf" stroke="${A}" stroke-width="1.8"/><rect x="34" y="78" width="54" height="30" fill="#fbe3cf" stroke="${A}" stroke-width="1.8"/>
    <rect x="88" y="78" width="30" height="30" fill="#d6ede0" stroke="${V}" stroke-width="1.8" stroke-dasharray="4 3"/>
    ${T8(61,55,XI+"²",13,B,"middle","700")}${T8(103,55,"5"+XI,10,A)}${T8(61,97,"5"+XI,10,A)}${T8(103,97,"25",10,V,"middle","700")}
    ${T8(80,16,XI+"² + 10"+XI+" = 39",11,K,"middle","700")}${T8(122,97,"+ 25",10,V,"start")}`);
  /* il rettangolo aureo */
  I.aureo15 = s(`<rect width="160" height="120" fill="${C}"/><rect x="18" y="22" width="124" height="77" fill="#fff" stroke="${K}" stroke-width="1.6"/>
    <rect x="18" y="22" width="77" height="77" fill="#dbe6f7" stroke="${B}" stroke-width="1.4"/><rect x="95" y="22" width="47" height="77" fill="#fbe3cf" stroke="${A}" stroke-width="1.4"/>
    <line x1="95" y1="69" x2="142" y2="69" stroke="${A}" stroke-width="1"/>
    <path d="M18 99 A77 77 0 0 1 95 22 A47 47 0 0 1 142 69 A29 29 0 0 1 113 98" fill="none" stroke="${R}" stroke-width="1.8"/>
    ${T8(56,114,"1",10,B,"middle","700")}${T8(80,16,"φ = (1 + √5) / 2 ≈ 1,618",10,K,"middle","700")}`);
  /* il metodo di Loh: due numeri simmetrici rispetto alla media */
  I.loh15 = s(`<rect width="160" height="120" fill="${C}"/><line x1="10" y1="72" x2="150" y2="72" stroke="${K}" stroke-width="1.5"/><path d="M155 72 l-7 -3.5 v7 z" fill="${K}"/>
    ${[0,1,2,3,4,5,6,7,8,9,10].map(v=>`<line x1="${20+v*12}" y1="68" x2="${20+v*12}" y2="76" stroke="${K}"/>`).join("")}
    ${T8(20,88,"0",9)}${T8(80,88,"5",10,P,"middle","700")}${T8(140,88,"10",9)}
    <circle cx="80" cy="72" r="4" fill="${P}"/><circle cx="56" cy="72" r="5" fill="${A}"/><circle cx="104" cy="72" r="5" fill="${A}"/>
    <path d="M80 56 L58 56 M80 56 L102 56" stroke="${A}" stroke-width="1.6"/><path d="M56 56 l6 -3 v6 z M104 56 l-6 -3 v6 z" fill="${A}"/>
    ${T8(68,51,UI,10,A)}${T8(92,51,UI,10,A)}${T8(56,104,"3",11,A,"middle","700")}${T8(104,104,"7",11,A,"middle","700")}
    ${T8(80,24,"(5 − "+UI+")(5 + "+UI+") = 21",11,K,"middle","700")}`);
  /* il trinomio di Euler */
  I.eulero15 = s(`<rect width="160" height="120" fill="${C}"/><rect x="12" y="10" width="136" height="22" fill="${B}"/>${T8(80,26,NI+"² + "+NI+" + 41",13,"#fff","middle","700")}
    ${[41,43,47,53,61,71,83,97,113,131,151,173,197,223,251].map((v,j)=>`<rect x="${14+(j%5)*27}" y="${40+Math.floor(j/5)*24}" width="24" height="19" fill="#d6ede0" stroke="${V}"/>${T8(26+(j%5)*27,54+Math.floor(j/5)*24,String(v),9,K)}`).join("")}
    ${T8(150,112,"…",12,K,"end")}`);
  /* Cardano e la radice di −15 */
  I.cardano15 = s(`<rect width="160" height="120" fill="${C}"/><path d="M14 24 q33 -10 66 0 v84 q-33 -10 -66 0 z" fill="#f1e2bf" stroke="#a88b4f" stroke-width="1.5"/><path d="M80 24 q33 -10 66 0 v84 q-33 -10 -66 0 z" fill="#f1e2bf" stroke="#a88b4f" stroke-width="1.5"/>
    ${T8(47,40,"ARS",9,K,"middle","700")}${T8(47,52,"MAGNA",9,K,"middle","700")}${T8(47,96,"1545",10,K)}
    ${T8(113,50,"5 + √−15",11,R,"middle","700")}${T8(113,66,"5 − √−15",11,R,"middle","700")}<line x1="88" y1="73" x2="138" y2="73" stroke="${K}"/>${T8(113,88,"= 40",11,K,"middle","700")}
    <path d="M60 72 h9 M64 68 v8" stroke="${B}" stroke-width="2"/>${T8(30,72,"10",12,B,"middle","700")}`);
  /* l'antenna parabolica */
  I.antenna15 = s(`<rect width="160" height="120" fill="${C}"/><path d="M40 14 Q-6 60 40 106" fill="none" stroke="${K}" stroke-width="3"/>
    ${[26,42,78,94].map(y=>{const xs=Math.pow((y-60)/46,2)*23+17; return `<line x1="150" y1="${y}" x2="${xs.toFixed(1)}" y2="${y}" stroke="${A}" stroke-width="1.2"/><line x1="${xs.toFixed(1)}" y1="${y}" x2="40" y2="60" stroke="${A}" stroke-width="1.2" stroke-dasharray="3 2"/>`;}).join("")}
    <line x1="17" y1="60" x2="40" y2="60" stroke="${K}" stroke-width="1.5"/><circle cx="40" cy="60" r="4" fill="${R}"/>${T8(52,72,"fuoco",8,R)}
    <line x1="8" y1="60" x2="17" y2="60" stroke="${K}" stroke-width="2"/><rect x="4" y="60" width="8" height="54" fill="${L}"/>${T8(118,16,"segnale",9,A)}`);
  /* lo spazio di frenata */
  I.frenata15 = s(`<rect width="160" height="120" fill="${C}"/>
    ${[[30,"50 km/h",28],[80,"100 km/h",112]].map(([y,t,w])=>`<rect x="10" y="${y-12}" width="22" height="10" rx="3" fill="${B}"/><circle cx="15" cy="${y-1}" r="3" fill="${K}"/><circle cx="27" cy="${y-1}" r="3" fill="${K}"/>
    <rect x="36" y="${y-8}" width="${w}" height="7" fill="${R}" opacity=".85"/>${T8(36,y+12,t,9,K,"start","700")}`).join("")}
    ${T8(36+14,22-2,"1",9,R)}${T8(36+56,72-2,"4 volte",9,R)}<line x1="36" y1="104" x2="150" y2="104" stroke="${K}" stroke-dasharray="3 2"/>${T8(150,116,"spazio di frenata",9,K,"end")}`);
  /* ==== FINE CAPITOLO 15 ==== */
  /* ==== CAPITOLO 16 ==== */
  /* Paolo Ruffini: la tabella della divisione e un libro */
  I.ruffini16 = s(`<rect width="160" height="120" fill="${C}"/><rect x="14" y="20" width="56" height="78" rx="3" fill="#e9dcc3" stroke="#9c7a4a" stroke-width="1.6"/>
    <line x1="22" y1="34" x2="62" y2="34" stroke="#9c7a4a"/>${T8(42,30,"TEORIA",7,K,"middle","700")}${T8(42,44,"GENERALE",7,K)}${T8(42,54,"DELLE",7,K)}${T8(42,64,"EQUAZIONI",7,K)}${T8(42,86,"1799",10,K,"middle","700")}
    <g transform="translate(80 34)"><line x1="0" y1="20" x2="74" y2="20" stroke="${K}" stroke-width="1.4"/><line x1="14" y1="0" x2="14" y2="46" stroke="${K}" stroke-width="1.4"/>
    <line x1="0" y1="34" x2="74" y2="34" stroke="${K}" stroke-width="1.4"/>
    ${T8(24,13,"1",10,K)}${T8(39,13,"−2",10,K)}${T8(55,13,"−5",10,K)}${T8(69,13,"6",10,K)}
    ${T8(7,30,"1",10,R,"middle","700")}${T8(39,30,"1",9,B)}${T8(55,30,"−1",9,B)}${T8(69,30,"−6",9,B)}
    ${T8(24,46,"1",10,K)}${T8(39,46,"−1",10,K)}${T8(55,46,"−6",10,K)}${T8(69,46,"0",10,V,"middle","700")}</g>
    ${T8(117,104,"resto 0",9,V)}`);
  /* il doppio del volume: due cubi con gli spigoli 1 e ∛2 */
  I.cubo16 = s(`<rect width="160" height="120" fill="${C}"/>
    <g stroke="${B}" stroke-width="1.6" fill="#dbe6f7"><path d="M18 86 h34 v-34 h-34 z"/><path d="M18 52 l12 -10 h34 l-12 10 z" fill="#c4d6f2"/><path d="M52 86 l12 -10 v-34 l-12 10 z" fill="#b2c9ee"/></g>
    <g stroke="${A}" stroke-width="1.6" fill="#fbe3cf"><path d="M82 100 h43 v-43 h-43 z"/><path d="M82 57 l15 -13 h43 l-15 13 z" fill="#f7d3b4"/><path d="M125 100 l15 -13 v-43 l-15 13 z" fill="#f2c39c"/></g>
    ${T8(35,100,"spigolo 1",9,B)}${T8(35,112,"volume 1",9,B)}${T8(110,112,"spigolo ∛2 ≈ 1,26",9,A)}${T8(110,28,"volume 2",10,A,"middle","700")}`);
  /* le soluzioni disegnate: due curve e i punti comuni */
  I.curve16 = s(`<rect width="160" height="120" fill="${C}"/><line x1="10" y1="96" x2="150" y2="96" stroke="${K}" stroke-width="1.2"/><line x1="40" y1="112" x2="40" y2="8" stroke="${K}" stroke-width="1.2"/>
    <path d="M14 14 Q62 170 116 14" fill="none" stroke="${B}" stroke-width="2.2"/><line x1="14" y1="84" x2="150" y2="24" stroke="${A}" stroke-width="2.2"/>
    <circle cx="38.5" cy="73" r="4" fill="${R}"/><circle cx="104.5" cy="44" r="4" fill="${R}"/>
    <line x1="38.5" y1="73" x2="38.5" y2="96" stroke="${R}" stroke-dasharray="3 2"/><line x1="104.5" y1="44" x2="104.5" y2="96" stroke="${R}" stroke-dasharray="3 2"/>
    ${T8(120,110,"soluzioni",9,R)}`);
  /* Diofanto: due numeri con somma 20 e prodotto 96 */
  I.diofanto16 = s(`<rect width="160" height="120" fill="${C}"/><line x1="12" y1="60" x2="148" y2="60" stroke="${K}" stroke-width="1.4"/>
    ${[0,5,10,15,20].map(n=>`<line x1="${12+n*6.8}" y1="56" x2="${12+n*6.8}" y2="64" stroke="${K}"/>${T8(12+n*6.8,76,String(n),9,K)}`).join("")}
    <circle cx="80" cy="60" r="4" fill="${V}"/>${T8(80,48,"10",10,V,"middle","700")}
    <circle cx="66.4" cy="60" r="4.5" fill="${A}"/><circle cx="93.6" cy="60" r="4.5" fill="${A}"/>
    <path d="M80 36 Q73 30 66.4 36" fill="none" stroke="${R}" stroke-width="1.4"/><path d="M80 36 Q87 30 93.6 36" fill="none" stroke="${R}" stroke-width="1.4"/>${T8(80,24,"− d     + d",9,R)}
    ${T8(80,96,"(10 − d)(10 + d) = 96",11,B,"middle","700")}${T8(80,110,"d = 2 → 8 e 12",10,K)}`);
  /* ==== FINE CAPITOLO 16 ==== */
  /* ==== CAPITOLO 17 ==== */
  const T17 = (x, y, t, sz, col, an, w, it) => `<text x="${x}" y="${y}" font-size="${sz || 10}" text-anchor="${an || "middle"}" font-family="serif" fill="${col || K}"${w ? ` font-weight="${w}"` : ""}${it ? ` font-style="italic"` : ""}>${t}</text>`;
  const P17 = (f, x0, x1, col, sw) => { let d = ""; for (let k = 0; k <= 60; k++) { const x = x0 + (x1 - x0) * k / 60; d += (k ? " L" : "M") + x.toFixed(1) + " " + f(x).toFixed(1); } return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw || 2}"/>`; };
  /* un punto di prova in ogni intervallo */
  I.prova17 = s(`<rect width="160" height="120" fill="${C}"/><line x1="8" y1="70" x2="152" y2="70" stroke="${K}" stroke-width="1.2"/>
    ${P17(x => 70 - 0.0118 * (x - 50) * (x - 110), 22, 138, A, 2)}
    ${[[50, "−2"], [110, "4"]].map(([x, t]) => `<line x1="${x}" y1="66" x2="${x}" y2="74" stroke="${K}"/>${T17(x, 86, t, 10)}`).join("")}
    ${[[30, "+", V], [80, "−", R], [130, "+", V]].map(([x, t, c]) => `<circle cx="${x}" cy="70" r="4" fill="${c}"/>${T17(x, 106, t, 16, c, "middle", "700")}`).join("")}
    ${T17(80, 14, "un punto per intervallo", 10, K, "middle", "700")}`);
  /* media aritmetica e media geometrica: rettangolo e quadrato con la stessa area (revisione: tolta la costruzione con il semicerchio) */
  I.medie17 = s(`<rect width="160" height="120" fill="${C}"/>
    <rect x="8" y="46" width="72" height="32" fill="#dbe6f7" stroke="${B}" stroke-width="2"/>
    <rect x="100" y="38" width="48" height="48" fill="#e3f1dc" stroke="${V}" stroke-width="2"/>
    ${T17(44, 42, "9", 10)}${T17(88, 66, "4", 10)}${T17(124, 34, "6", 10)}${T17(154, 66, "6", 10)}
    ${T17(44, 66, "area 36", 9, B)}${T17(124, 66, "area 36", 9, V)}
    ${T17(44, 94, "perimetro 26", 9, B)}${T17(124, 100, "perimetro 24", 9, V)}
    ${T17(80, 16, "stessa area, perimetro minore", 9, K, "middle", "700")}`);
  /* un polinomio di grado 3 ha al massimo 3 zeri */
  I.sturm17 = s(`<rect width="160" height="120" fill="${C}"/><line x1="8" y1="62" x2="152" y2="62" stroke="${K}" stroke-width="1.2"/>
    ${P17(x => { const u = (x - 80) / 23.6; return 62 - 3.5 * (u * u * u - 4 * u); }, 14, 146, B, 2)}
    ${[[32.8, "−2"], [80, "0"], [127.2, "2"]].map(([x, t]) => `<circle cx="${x}" cy="62" r="3" fill="${R}"/>${T17(x + (t === "0" ? 8 : 0), 76, t, 10)}`).join("")}
    ${T17(80, 14, "grado 3: al massimo 3 zeri", 9, K, "middle", "700")}`);
  /* la lente convergente */
  I.lente17 = s(`<rect width="160" height="120" fill="${C}"/><line x1="6" y1="64" x2="154" y2="64" stroke="${K}" stroke-dasharray="3 2"/>
    <path d="M80 20 Q92 64 80 108 Q68 64 80 20 z" fill="#cfe3f6" stroke="${B}" stroke-width="1.5"/>
    <line x1="28" y1="64" x2="28" y2="40" stroke="${V}" stroke-width="3"/><path d="M28 36 l-4 7 h8 z" fill="${V}"/>
    <line x1="124.6" y1="64" x2="124.6" y2="81" stroke="${R}" stroke-width="3"/><path d="M124.6 85 l-4 -7 h8 z" fill="${R}"/>
    <line x1="28" y1="40" x2="80" y2="40" stroke="${A}"/><line x1="80" y1="40" x2="124.6" y2="84.6" stroke="${A}"/><line x1="28" y1="40" x2="124.6" y2="84.6" stroke="${A}" opacity=".6"/>
    <circle cx="56" cy="64" r="2.5" fill="${K}"/><circle cx="104" cy="64" r="2.5" fill="${K}"/>${T17(56, 76, "F", 9)}${T17(104, 58, "F", 9)}
    ${T17(28, 30, "oggetto", 8, V)}${T17(124.6, 100, "immagine", 8, R)}`);
  /* la finestra terapeutica */
  I.farmaco17 = s(`<rect width="160" height="120" fill="${C}"/><rect x="18" y="38" width="134" height="30" fill="${V}" opacity=".15"/>
    <line x1="18" y1="38" x2="152" y2="38" stroke="${R}" stroke-dasharray="4 3"/><line x1="18" y1="68" x2="152" y2="68" stroke="${V}" stroke-dasharray="4 3"/>
    <line x1="18" y1="104" x2="152" y2="104" stroke="${K}"/><line x1="18" y1="104" x2="18" y2="10" stroke="${K}"/>
    ${P17(x => 104 - 0.0211 * (x - 18) * (138 - x), 18, 138, B, 2.2)}
    ${T17(150, 34, "tossico", 8, R, "end")}${T17(150, 80, "efficace", 8, V, "end")}${T17(150, 116, "tempo", 8, K, "end")}`);
  /* Cartesio e i cambi di segno */
  I.cartesio17 = s(`<rect width="160" height="120" fill="${C}"/><rect x="18" y="14" width="124" height="92" fill="#f1e2bf" stroke="#a88b4f" stroke-width="1.5"/>
    ${T17(80, 32, "LA GÉOMÉTRIE", 10, K, "middle", "700")}${T17(80, 44, "1637", 9)}
    ${T17(36, 76, "+", 20, V, "middle", "700")}${T17(64, 76, "−", 20, R, "middle", "700")}${T17(92, 76, "−", 20, R, "middle", "700")}${T17(120, 76, "−", 20, R, "middle", "700")}
    <path d="M38 84 q13 12 26 0" stroke="${A}" stroke-width="1.6" fill="none"/>${T17(80, 98, "un cambio di segno", 9, A)}`);
  /* il pallone sopra la traversa */
  I.pallone17 = s(`<rect width="160" height="120" fill="${C}"/><rect x="0" y="104" width="160" height="16" fill="#8fc47e"/>
    <line x1="128" y1="104" x2="128" y2="62" stroke="${K}" stroke-width="3"/><line x1="128" y1="62" x2="150" y2="56" stroke="${K}" stroke-width="3"/>
    ${P17(x => 104 - 0.014 * (x - 8) * (156 - x), 8, 156, A, 1.8)}
    <circle cx="96" cy="${(104 - 0.014 * 88 * 60).toFixed(1)}" r="5" fill="#fff" stroke="${K}"/>
    ${T17(138, 76, "2,44 m", 8, K, "start")}`);
  /* ==== FINE CAPITOLO 17 ==== */
  /* ==== CAPITOLO 18 ==== */
  const XI18 = '<tspan font-style="italic">x</tspan>', HI18 = '<tspan font-style="italic">h</tspan>';
  /* la fermata dell'autobus nella mediana di tre scuole */
  I.fermata18 = s(`<rect width="160" height="120" fill="${C}"/><line x1="10" y1="78" x2="150" y2="78" stroke="${K}" stroke-width="2"/>
    <line x1="50" y1="78" x2="50" y2="26" stroke="${V}" stroke-width="2"/><rect x="40" y="16" width="20" height="12" rx="2" fill="${V}"/>${T8(50,25,"BUS",7,"#fff","middle","700")}
    ${[[1,"1"],[2,"2"],[6,"6"]].map(([k,t])=>`<rect x="${10+k*20-6}" y="56" width="12" height="12" fill="${B}"/><path d="M${10+k*20-7.5} 56 l7.5 -8 l7.5 8 z" fill="${R}"/>${T8(10+k*20,96,t,10,K,"middle","700")}`).join("")}
    ${[0,3,4,5].map(k=>T8(10+k*20,96,String(k),9,"#8a8270")).join("")}
    ${T8(80,114,"chilometri lungo la strada",8,K)}<path d="M30 84 h20 M50 84 h80" stroke="${A}" stroke-width="1.2" stroke-dasharray="3 2"/>`);
  /* il calibro e la tolleranza */
  I.calibro18 = s(`<rect width="160" height="120" fill="${C}"/><rect x="14" y="36" width="132" height="16" fill="#c9ced6" stroke="${K}"/>
    ${[...Array(23)].map((_,k)=>`<line x1="${20+k*5.5}" y1="36" x2="${20+k*5.5}" y2="${k%5?41:45}" stroke="${K}" stroke-width=".8"/>`).join("")}
    <path d="M14 52 v34 h10 v-34 z" fill="#aeb5c1" stroke="${K}"/><path d="M96 30 h26 v22 h-16 v34 h-10 z" fill="#aeb5c1" stroke="${K}"/>
    <rect x="24" y="62" width="72" height="14" fill="${A}" stroke="${K}"/>${T8(60,72,"pezzo",8,"#fff","middle","700")}
    ${T8(80,22,"20 ± 0,05 mm",11,B,"middle","700")}${T8(80,104,"|"+XI18+" − 20| ≤ 0,05",11,R,"middle","700")}`);
  /* la distanza dell'orizzonte */
  I.orizzonte18 = s(`<rect width="160" height="120" fill="#e3eef9"/><path d="M-20 140 A110 110 0 0 1 180 140 Z" fill="#7fb0d8"/>
    <rect x="28" y="52" width="10" height="38" fill="${K}"/><rect x="26" y="48" width="14" height="5" fill="${K}"/>
    <line x1="33" y1="50" x2="128" y2="64" stroke="${R}" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="128" cy="64" r="3" fill="${R}"/>
    ${T8(20,70,HI18,11,K,"middle","700")}${T8(82,50,"d",11,R,"middle","700")}${T8(128,78,"orizzonte",8,K)}
    ${T8(80,110,"d ≈ 3,57 √h",11,K,"middle","700")}`);
  /* radici una dentro l'altra e il numero aureo */
  I.annidate18 = s(`<rect width="160" height="120" fill="${C}"/>
    ${T8(80,40,"√(1 + √(1 + √(1 + √(1 + …))))",11,B,"middle","700")}${T8(80,64,"= 1,618…",13,R,"middle","700")}
    <rect x="44" y="82" width="44" height="27" fill="#dbe6f7" stroke="${A}" stroke-width="1.4"/><rect x="88" y="82" width="27" height="27" fill="none" stroke="${A}" stroke-width="1.4"/>`);
  /* media aritmetica e media geometrica: rettangolo e quadrati */
  I.media18 = s(`<rect width="160" height="120" fill="${C}"/><rect x="10" y="40" width="54" height="24" fill="#dbe6f7" stroke="${B}" stroke-width="1.6"/>
    ${T8(37,36,"a = 9",9,B)}${T8(70,56,"b = 4",9,B,"start")}
    <rect x="92" y="28" width="36" height="36" fill="#fbe3cf" stroke="${A}" stroke-width="1.6"/>${T8(110,24,"√ab = 6",9,A)}
    <rect x="86" y="72" width="39" height="39" fill="none" stroke="${V}" stroke-width="1.6" stroke-dasharray="4 3"/>${T8(132,95,"6,5",9,V,"start")}
    ${T8(37,84,"area 36",9,K)}${T8(37,96,"perimetro 26",9,K)}${T8(40,112,"√ab ≤ (a + b) : 2",8,R,"middle","700")}`);
  /* il tuffo dalla piattaforma */
  I.tuffo18 = s(`<rect width="160" height="120" fill="#e3eef9"/><rect x="0" y="100" width="160" height="20" fill="#7fb0d8"/>
    <rect x="16" y="20" width="8" height="80" fill="#8a8270"/><rect x="16" y="18" width="40" height="5" fill="${K}"/>
    <path d="M58 26 q24 10 30 70" fill="none" stroke="${R}" stroke-width="1.4" stroke-dasharray="4 3"/>
    <circle cx="58" cy="14" r="3.5" fill="${K}"/><line x1="58" y1="17" x2="58" y2="26" stroke="${K}" stroke-width="2"/>
    <line x1="132" y1="20" x2="132" y2="100" stroke="${B}" stroke-width="1.2"/><path d="M128 24 l4 -5 l4 5 M128 96 l4 5 l4 -5" stroke="${B}" fill="none"/>${T8(140,62,"10 m",9,B,"start")}
    ${T8(100,14,"t = √(2h : g) ≈ 1,4 s",9,K,"middle","700")}`);
  /* ==== FINE CAPITOLO 18 ==== */
  /* ==== CAPITOLO S2 ==== */
  const sS2 = (id, corpo) => `<svg data-d="ill-${id}" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img">${corpo}</svg>`;
  const TS2 = (x, y, t, sz, col, an, w) => `<text x="${x}" y="${y}" font-size="${sz||10}" text-anchor="${an||"middle"}" font-family="serif" fill="${col||K}"${w?` font-weight="${w}"`:""}>${t}</text>`;
  const dadoS2 = (x, y, k, l) => { l = l || 30; const d = l * 0.27, c = l / 2, P = {1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[k];
    return `<rect x="${x}" y="${y}" width="${l}" height="${l}" rx="${l/6}" fill="#fff" stroke="${K}" stroke-width="1.3"/>` + P.map(([a,b])=>`<circle cx="${x+c+a*d}" cy="${y+c+b*d}" r="${l*0.08}" fill="${K}"/>`).join(""); };
  /* gli astragali, i dadi di osso */
  I.astragaliS2 = sS2("astragaliS2", `<rect width="160" height="120" fill="#c9a77a"/><rect y="88" width="160" height="32" fill="#a9855a"/>
    ${[[30,50,-15],[70,62,20],[108,46,-40],[128,76,10]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-14 -6 q-4 -10 6 -10 q6 6 8 0 q10 -2 10 8 q4 10 -4 12 q-6 -4 -8 2 q-12 2 -12 -6 z" fill="#f3ead6" stroke="#8a7350" stroke-width="1.2"/><path d="M-6 -2 q4 4 8 0" stroke="#b49c74" fill="none"/></g>`).join("")}
    ${TS2(80,110,"4 lati, non uguali",11,"#fff","middle","700")}`);
  /* il 9 e il 10 con tre dadi */
  I.galileoS2 = sS2("galileoS2", `<rect width="160" height="120" fill="${C}"/>${dadoS2(14,16,3)}${dadoS2(50,16,3)}${dadoS2(86,16,4)}${TS2(132,37,"= 10",15,K,"middle","700")}
    <rect x="12" y="66" width="64" height="40" rx="4" fill="#d6ede0" stroke="${V}"/>${TS2(44,82,"somma 10",11,V,"middle","700")}${TS2(44,98,"27 casi",12,V,"middle","700")}
    <rect x="84" y="66" width="64" height="40" rx="4" fill="#dbe6f7" stroke="${B}"/>${TS2(116,82,"somma 9",11,B,"middle","700")}${TS2(116,98,"25 casi",12,B,"middle","700")}`);
  /* l'ago di Buffon */
  I.buffonS2 = sS2("buffonS2", `<rect width="160" height="120" fill="#d8b37c"/>
    ${[0,1,2,3,4].map(k=>`<line x1="0" y1="${12+k*22}" x2="160" y2="${12+k*22}" stroke="#7a5a32" stroke-width="2"/>`).join("")}
    ${[[22,20,40],[60,28,-30],[100,18,70],[132,40,10],[30,60,-60],[78,66,5],[118,72,-25],[52,88,35]].map(([x,y,a])=>{const t=a*Math.PI/180,dx=11*Math.cos(t),dy=11*Math.sin(t),y1=y-dy,y2=y+dy,taglia=[12,34,56,78,100].some(l=>(y1-l)*(y2-l)<0);
      return `<line x1="${(x-dx).toFixed(1)}" y1="${y1.toFixed(1)}" x2="${(x+dx).toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${taglia?R:"#555"}" stroke-width="2.2" stroke-linecap="round"/>`;}).join("")}
    <rect x="44" y="102" width="72" height="16" rx="3" fill="#fff" opacity="0.9"/>${TS2(80,114,"P = 2/π",12,R,"middle","700")}`);
  /* «la probabilità non esiste» */
  I.definettiS2 = sS2("definettiS2", `<rect width="160" height="120" fill="${C}"/><path d="M14 22 L80 30 L146 22 L146 104 L80 112 L14 104 Z" fill="#fff" stroke="${K}" stroke-width="1.2"/><line x1="80" y1="30" x2="80" y2="112" stroke="${K}"/>
    ${TS2(47,52,"LA",11,K,"middle","700")}${TS2(47,66,"PROBABILITÀ",9,R,"middle","700")}${TS2(47,80,"NON",11,K,"middle","700")}${TS2(47,94,"ESISTE",11,K,"middle","700")}
    ${[0,1,2,3,4,5,6].map(k=>`<line x1="90" y1="${46+k*9}" x2="${136-(k%3)*6}" y2="${46+k*9}" stroke="${L}" stroke-width="3"/>`).join("")}${TS2(80,14,"1970",11,B,"middle","700")}`);
  /* probabilità di pioggia */
  I.meteoS2 = sS2("meteoS2", `<rect width="160" height="120" fill="#eaf2fb"/><circle cx="104" cy="34" r="16" fill="${G}"/>
    <path d="M40 58 q-18 0 -18 -14 q0 -14 16 -14 q6 -14 24 -12 q16 2 18 16 q14 0 14 12 q0 12 -14 12 z" fill="#9aa4b0" stroke="#6f7782"/>
    ${[[42,70],[58,76],[74,70],[90,76],[50,86],[82,86]].map(([x,y])=>`<path d="M${x} ${y} q-3 6 0 8 q3 -2 0 -8 z" fill="${B}"/>`).join("")}
    ${TS2(80,104,"pioggia 70%",13,B,"middle","700")}${TS2(80,116,"niente pioggia 30%",9,A,"middle","700")}`);
  /* Monte Carlo 1913 */
  I.montecarloS2 = sS2("montecarloS2", `<rect width="160" height="120" fill="#1f5c3a"/><circle cx="58" cy="60" r="46" fill="#5b3a1e"/>
    ${[...Array(18)].map((_,k)=>{const a1=k*20*Math.PI/180,a2=(k+1)*20*Math.PI/180;return `<path d="M58 60 L${(58+40*Math.sin(a1)).toFixed(1)} ${(60-40*Math.cos(a1)).toFixed(1)} A40 40 0 0 1 ${(58+40*Math.sin(a2)).toFixed(1)} ${(60-40*Math.cos(a2)).toFixed(1)} Z" fill="${k%2?"#b8322f":"#1c1c1c"}"/>`}).join("")}
    <circle cx="58" cy="60" r="14" fill="#c9a24a"/><circle cx="${(58+33*Math.sin(0.17)).toFixed(1)}" cy="${(60-33*Math.cos(0.17)).toFixed(1)}" r="3.5" fill="#fff"/>
    ${[...Array(26)].map((_,k)=>`<circle cx="${118+(k%2)*10}" cy="${12+Math.floor(k/2)*7.4}" r="3.2" fill="#111" stroke="#ddd" stroke-width="0.5"/>`).join("")}
    ${TS2(146,70,"?",22,"#f28b82","middle","700")}`);
  /* il paradosso dei compleanni */
  I.compleanniS2 = sS2("compleanniS2", `<rect width="160" height="120" fill="${C}"/>${TS2(80,16,"23 persone → più del 50%",11,R,"middle","700")}
    <rect x="12" y="70" width="56" height="30" rx="3" fill="#f3c6d3" stroke="#a24d6b"/><rect x="18" y="60" width="44" height="12" fill="#fff" stroke="#a24d6b"/>
    ${[22,32,42,52].map(x=>`<rect x="${x}" y="46" width="3" height="14" fill="${B}"/><path d="M${x+1.5} 40 q3 4 0 6 q-3 -2 0 -6 z" fill="${G}"/>`).join("")}
    <rect x="82" y="28" width="68" height="78" fill="#fff" stroke="${K}"/><rect x="82" y="28" width="68" height="14" fill="${B}"/>${TS2(116,38,"MAGGIO",8,"#fff","middle","700")}
    ${[...Array(28)].map((_,k)=>`<text x="${89+(k%7)*9.5}" y="${53+Math.floor(k/7)*13}" font-size="6.5" text-anchor="middle" font-family="serif" fill="${K}">${k+1}</text>`).join("")}
    <circle cx="${89+2*9.5}" cy="${51+2*13}" r="5.5" fill="none" stroke="${R}" stroke-width="1.6"/><circle cx="${89+2*9.5}" cy="${51+2*13}" r="7.5" fill="none" stroke="${R}" stroke-width="1"/>`);
  /* le tre porte */
  I.montyS2 = sS2("montyS2", `<rect width="160" height="120" fill="${C}"/>
    ${[0,1,2].map(k=>k===2?`<rect x="${14+k*48}" y="14" width="36" height="64" fill="#fff" stroke="${K}"/><path d="M${120} 60 q4 -12 14 -10 q8 0 10 8 l0 10 l-4 0 l0 -6 l-14 0 l0 6 l-4 0 z" fill="#b9a48a"/><path d="M${142} 48 l4 -6 M${138} 48 l-2 -6" stroke="#6f5a3a" stroke-width="1.4"/>`:
      `<rect x="${14+k*48}" y="14" width="36" height="64" fill="${k?"#b4501a":B}" stroke="${K}"/><circle cx="${44+k*48}" cy="48" r="2" fill="${G}"/>${TS2(32+k*48,40,k+1,16,"#fff","middle","700")}`).join("")}
    ${TS2(128,90,"3",11,K)}<path d="M32 96 l0 -12 M27 89 l5 -6 l5 6" stroke="${B}" stroke-width="2" fill="none"/>${TS2(32,106,"tua scelta",9,B,"middle","700")}
    ${TS2(80,104,"resti 1/3",10,K,"start")}${TS2(80,116,"cambi 2/3",10,V,"start","700")}`);
  /* ==== FINE CAPITOLO S2 ==== */
  /* ==== CAPITOLO G5 ==== */
  const B_ = B;   /* blu (B è usato come nome di punto dentro le figure) */
  const sG5 = (id, corpo) => `<svg data-d="ill-${id}" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img">${corpo}</svg>`;
  const TG5 = (x, y, t, sz, col, an, w, it) => `<text x="${x}" y="${y}" font-size="${sz||10}" text-anchor="${an||"middle"}" font-family="serif" fill="${col||K}"${w?` font-weight="${w}"`:""}${it?` font-style="italic"`:""}>${t}</text>`;
  const PG5 = pts => pts.map(p => p.map(v => +v.toFixed(1)).join(",")).join(" ");
  const cG5 = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
  /* tombino rotondo e coperchio quadrato che cade di taglio */
  I.g5_tombino = sG5("g5_tombino", `<rect width="160" height="120" fill="#cfcac0"/>
    <circle cx="48" cy="60" r="34" fill="#5d6673"/><circle cx="48" cy="60" r="30" fill="#7c8592" stroke="#4a525d" stroke-width="1.2"/>
    ${[-18,-9,0,9,18].map(d=>`<line x1="${48+d}" y1="${60-Math.sqrt(30*30-d*d)+3}" x2="${48+d}" y2="${60+Math.sqrt(30*30-d*d)-3}" stroke="#4a525d" stroke-width="1.4"/>`).join("")}
    <rect x="98" y="38" width="44" height="44" fill="#3a3f47"/>
    <polygon points="${PG5([[120,22],[124,26],[100,92],[96,88]])}" fill="#7c8592" stroke="#4a525d"/>
    <line x1="98" y1="82" x2="142" y2="38" stroke="${R}" stroke-width="1.4" stroke-dasharray="3 2"/>
    ${TG5(48,112,"non cade mai",9,K)}${TG5(120,112,"cade di taglio",9,R)}`);
  /* il piatto rotto: centro trovato con gli assi di due corde */
  I.g5_piatto = sG5("g5_piatto", (() => {
    const cx = 92, cy = 64, r = 46, Q1 = cG5(cx, cy, r, 150), Q2 = cG5(cx, cy, r, 195), Q3 = cG5(cx, cy, r, 235);
    const fr = [140, 150, 165, 180, 195, 210, 225, 235, 245].map(a => cG5(cx, cy, r, a));
    const asse = (P, Q, l) => { const M = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], u = [cx - M[0], cy - M[1]], n = Math.hypot(u[0], u[1]);
      return `<line x1="${(M[0] - u[0] / n * 6).toFixed(1)}" y1="${(M[1] - u[1] / n * 6).toFixed(1)}" x2="${(M[0] + u[0] / n * l).toFixed(1)}" y2="${(M[1] + u[1] / n * l).toFixed(1)}" stroke="${R}" stroke-width="1.4"/>`; };
    return `<rect width="160" height="120" fill="${C}"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${G}" stroke-width="1" stroke-dasharray="3 3"/>
      <polygon points="${PG5([...fr, [fr[8][0] + 14, fr[8][1] - 6], [fr[4][0] + 18, fr[4][1] + 2], [fr[0][0] + 12, fr[0][1] + 8]])}" fill="#e9d9b8" stroke="#8a5a2b" stroke-width="1.6"/>
      <line x1="${Q1[0]}" y1="${Q1[1]}" x2="${Q2[0]}" y2="${Q2[1]}" stroke="${B_}" stroke-width="1.5"/><line x1="${Q2[0]}" y1="${Q2[1]}" x2="${Q3[0]}" y2="${Q3[1]}" stroke="${B_}" stroke-width="1.5"/>
      ${asse(Q1, Q2, 66)}${asse(Q2, Q3, 62)}<circle cx="${cx}" cy="${cy}" r="3" fill="${R}"/>${TG5(cx + 6, cy - 6, "centro", 9, R, "start")}`;
  })());
  /* lo sguardo fino all'orizzonte è tangente alla Terra */
  I.g5_orizzonte = sG5("g5_orizzonte", (() => {
    const cx = 80, cy = 330, r = 260, aT = 78, T = cG5(cx, cy, r, aT);
    const u = [-Math.sin(aT * Math.PI / 180), -Math.cos(aT * Math.PI / 180)];      /* direzione della tangente verso sinistra (schermo) */
    const P = [T[0] + 90 * u[0], T[1] + 90 * u[1]], suolo = cy - Math.sqrt(r * r - (P[0] - cx) * (P[0] - cx));
    const Rr = cG5(cx, cy, r - 55, aT);
    const q = 7, v = [(cx - T[0]) / r * q, (cy - T[1]) / r * q], w = [-u[0] * q, -u[1] * q];
    return `<rect width="160" height="120" fill="#cfe3f3"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#3d7fb8"/>
      <line x1="${P[0].toFixed(1)}" y1="${(P[1] + 3).toFixed(1)}" x2="${P[0].toFixed(1)}" y2="${suolo.toFixed(1)}" stroke="${K}" stroke-width="2.2"/><circle cx="${P[0].toFixed(1)}" cy="${P[1].toFixed(1)}" r="3.2" fill="${K}"/>
      <line x1="${P[0].toFixed(1)}" y1="${P[1].toFixed(1)}" x2="${(T[0] + 18 * u[0] * -1).toFixed(1)}" y2="${(T[1] - 18 * u[1]).toFixed(1)}" stroke="${R}" stroke-width="1.4" stroke-dasharray="3 2"/>
      <line x1="${T[0].toFixed(1)}" y1="${T[1].toFixed(1)}" x2="${Rr[0].toFixed(1)}" y2="${Rr[1].toFixed(1)}" stroke="#fff" stroke-width="1.2" stroke-dasharray="3 2"/>
      <path d="M${(T[0] + v[0]).toFixed(1)} ${(T[1] + v[1]).toFixed(1)} l${w[0].toFixed(1)} ${w[1].toFixed(1)} l${(-v[0]).toFixed(1)} ${(-v[1]).toFixed(1)}" fill="none" stroke="#fff" stroke-width="1"/>
      <circle cx="${T[0].toFixed(1)}" cy="${T[1].toFixed(1)}" r="2.4" fill="${R}"/>${TG5(T[0] - 2, T[1] - 8, "orizzonte", 9, K, "middle")}${TG5(100, 112, "verso il centro della Terra", 8, "#fff")}`;
  })());
  /* due ingranaggi con le circonferenze primitive tangenti */
  I.g5_ingranaggi = sG5("g5_ingranaggi", (() => {
    const ruota = (cx, cy, r, n, rot, col) => { let d = ""; for (let k = 0; k < 2 * n; k++) { const a = rot + k * 180 / n, rr = k % 2 ? r - 4 : r + 4;
      const p1 = cG5(cx, cy, rr, a - 45 / n), p2 = cG5(cx, cy, rr, a + 45 / n); d += (k ? " L" : "M") + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " L" + p2[0].toFixed(1) + " " + p2[1].toFixed(1); }
      return `<path d="${d} Z" fill="${col}" stroke="${K}" stroke-width="1"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="2 2"/><circle cx="${cx}" cy="${cy}" r="3" fill="${K}"/>`; };
    return `<rect width="160" height="120" fill="${C}"/>${ruota(56, 62, 36, 14, 0, "#b9c6dc")}${ruota(56 + 36 + 20, 62, 20, 8, 22.5, "#e7b9a0")}
      <line x1="56" y1="62" x2="112" y2="62" stroke="${R}" stroke-width="1.3"/>${TG5(84, 112, "distanza = R + r", 10, R)}`;
  })());
  /* il triangolo di Talete e il bue */
  I.g5_talete = sG5("g5_talete", (() => {
    const cx = 60, cy = 82, r = 44, P = cG5(cx, cy, r, 62), A = [cx - r, cy], B = [cx + r, cy];
    return `<rect width="160" height="120" fill="${C}"/><path d="M${A[0]} ${cy} A ${r} ${r} 0 0 1 ${B[0]} ${cy} Z" fill="${L}" stroke="${K}" stroke-width="1.4"/>
      <polygon points="${PG5([A, P, B])}" fill="none" stroke="${B_}" stroke-width="1.8"/>
      <path d="M${(P[0] + (A[0] - P[0]) * 0.12).toFixed(1)} ${(P[1] + (A[1] - P[1]) * 0.12).toFixed(1)} l${((B[0] - P[0]) * 0.12).toFixed(1)} ${((B[1] - P[1]) * 0.12).toFixed(1)} l${(-(A[0] - P[0]) * 0.12).toFixed(1)} ${(-(A[1] - P[1]) * 0.12).toFixed(1)}" fill="none" stroke="${R}" stroke-width="1.3"/>
      <g transform="translate(112 66)" fill="#8a5a2b"><ellipse cx="18" cy="14" rx="20" ry="11"/><rect x="2" y="20" width="4" height="16"/><rect x="30" y="20" width="4" height="16"/><rect x="10" y="22" width="4" height="14"/><rect x="24" y="22" width="4" height="14"/>
      <ellipse cx="-2" cy="6" rx="8" ry="6"/><path d="M-6 1 l-4 -6 M2 1 l3 -6" stroke="#5b3a1c" stroke-width="1.6"/></g>
      ${TG5(80, 16, "Talete di Mileto", 11, K, "middle", "700")}`;
  })());
  /* la retta di Eulero: circocentro, baricentro e ortocentro calcolati */
  I.g5_eulero = sG5("g5_eulero", (() => {
    const A = [20, 100], B = [140, 100], Cc = [55, 22];
    const d = 2 * (A[0] * (B[1] - Cc[1]) + B[0] * (Cc[1] - A[1]) + Cc[0] * (A[1] - B[1]));
    const sq = P => P[0] * P[0] + P[1] * P[1];
    const O = [(sq(A) * (B[1] - Cc[1]) + sq(B) * (Cc[1] - A[1]) + sq(Cc) * (A[1] - B[1])) / d, (sq(A) * (Cc[0] - B[0]) + sq(B) * (A[0] - Cc[0]) + sq(Cc) * (B[0] - A[0])) / d];
    const Gb = [(A[0] + B[0] + Cc[0]) / 3, (A[1] + B[1] + Cc[1]) / 3];
    const Hh = [A[0] + B[0] + Cc[0] - 2 * O[0], A[1] + B[1] + Cc[1] - 2 * O[1]];   /* H = A + B + C − 2O */
    const u = [Hh[0] - O[0], Hh[1] - O[1]];
    const P1 = [O[0] - u[0] * 0.6, O[1] - u[1] * 0.6], P2 = [Hh[0] + u[0] * 0.5, Hh[1] + u[1] * 0.5];
    const pt = (P, col, t, dx, dy) => `<circle cx="${P[0].toFixed(1)}" cy="${P[1].toFixed(1)}" r="3.2" fill="${col}"/>${TG5((P[0] + dx).toFixed(1), (P[1] + dy).toFixed(1), t, 10, col, "middle", "700")}`;
    return `<rect width="160" height="120" fill="${C}"/><polygon points="${PG5([A, B, Cc])}" fill="${L}" stroke="${K}" stroke-width="1.5"/>
      <line x1="${P1[0].toFixed(1)}" y1="${P1[1].toFixed(1)}" x2="${P2[0].toFixed(1)}" y2="${P2[1].toFixed(1)}" stroke="${R}" stroke-width="1.4" stroke-dasharray="4 3"/>
      ${pt(O, B_, "O", 7, -5)}${pt(Gb, V, "G", 0, -7)}${pt(Hh, P, "H", -8, 13)}`;
  })());
  /* il tubo di Pitot sul muso di un aereo */
  I.g5_pitot = sG5("g5_pitot", (() => {
    const cx = 128, cy = 34, r = 14;
    return `<rect width="160" height="120" fill="#dcebf7"/>
      <path d="M14 78 Q20 64 44 62 L118 62 Q140 64 146 74 Q140 84 118 86 L44 86 Q20 86 14 78 Z" fill="#e8ecf1" stroke="${K}" stroke-width="1.3"/>
      <path d="M60 86 L84 108 L96 108 L82 86 Z M30 64 L22 44 L32 44 L46 62 Z" fill="#c4ccd8" stroke="${K}" stroke-width="1"/>
      <rect x="124" y="66" width="7" height="4" fill="#d9a514"/><line x1="131" y1="68" x2="150" y2="68" stroke="${K}" stroke-width="2"/>
      <path d="M142 72 L142 92 M142 72 L138 79 M142 72 L146 79" stroke="${R}" stroke-width="1.4" fill="none"/>${TG5(128, 104, "tubo di Pitot", 9, R)}
      <polygon points="${PG5([[30, 6], [52, 26], [30, 46], [8, 26]])}" fill="#fff" stroke="${B_}" stroke-width="1.2"/><circle cx="30" cy="26" r="${(440 / Math.hypot(22, 20)).toFixed(2)}" fill="none" stroke="${V}" stroke-width="1"/>`;
  })());
  /* Archimede: esagono inscritto e circoscritto */
  I.g5_archimede = sG5("g5_archimede", (() => {
    const cx = 80, cy = 52, r = 38, Rc = r / Math.cos(Math.PI / 6);
    const ins = [0, 1, 2, 3, 4, 5].map(k => cG5(cx, cy, r, 90 + 60 * k)), cir = [0, 1, 2, 3, 4, 5].map(k => cG5(cx, cy, Rc, 90 + 60 * k));
    return `<rect width="160" height="120" fill="${C}"/><polygon points="${PG5(cir)}" fill="#f6d5d5" stroke="${R}" stroke-width="1.6"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${K}" stroke-width="1.6"/><polygon points="${PG5(ins)}" fill="#dbe6f7" stroke="${B_}" stroke-width="1.6"/>
      ${TG5(80, 112, "3 + 10/71 &lt; π &lt; 3 + 1/7", 11, K, "middle", "700")}`;
  })());
  /* ==== FINE CAPITOLO G5 ==== */
  /* ==== CAPITOLO G6 ==== */
  const sG6 = (id, corpo) => `<svg data-d="ill-${id}" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img">${corpo}</svg>`;
  const TG6 = (x, y, t, sz, col, an, w, st) => `<text x="${x}" y="${y}" font-size="${sz||10}" text-anchor="${an||"middle"}" font-family="serif" fill="${col||K}"${w?` font-weight="${w}"`:""}${st?` font-style="${st}"`:""}>${t}</text>`;
  const PG6 = pts => pts.map(p => p.map(v => +v.toFixed(1)).join(",")).join(" ");
  const polyG6 = (pts, f, st, w) => `<polygon points="${PG6(pts)}" fill="${f}" stroke="${st||K}" stroke-width="${w||1.2}" stroke-linejoin="round"/>`;
  /* il tangram: il quadrato nei sette pezzi e gli stessi pezzi separati */
  I.g6_tangram = sG6("g6_tangram", (() => {
    const pezzi = [[[[0,0],[4,0],[2,2]], "#e8a0a0"], [[[0,0],[2,2],[0,4]], "#9db8e6"], [[[4,4],[2,4],[4,2]], "#f2c86b"], [[[4,0],[4,2],[3,1]], "#9fd3b5"],
      [[[2,2],[3,1],[4,2],[3,3]], "#c7b2ea"], [[[2,2],[3,3],[1,3]], "#f0b27a"], [[[1,3],[3,3],[2,4],[0,4]], "#8fcfd0"]];
    let t = `<rect width="160" height="120" fill="${C}"/>`;
    const k = 15, sq = (p, dx, dy) => p.map(([x, y]) => [dx + x * k, dy + (4 - y) * k]);
    pezzi.forEach(([p, f]) => { t += polyG6(sq(p, 8, 22), f); });
    const sposta = [[0, -0.5], [-0.5, 0], [0.5, 0.5], [0.7, -0.3], [0.5, 0], [0, 0.4], [-0.3, 0.6]];
    pezzi.forEach(([p, f], i) => { t += polyG6(sq(p.map(([x, y]) => [x + sposta[i][0], y + sposta[i][1]]), 92, 22), f); });
    return t + TG6(38, 104, "7 pezzi", 10, K) + TG6(124, 104, "stessi pezzi", 10, K) + TG6(80, 116, "figure equivalenti", 10, R, "middle", "700");
  })());
  /* il campo diviso dalla mediana */
  I.g6_campo = sG6("g6_campo", `<rect width="160" height="120" fill="#e9f1dc"/>
    ${polyG6([[30,98],[80,98],[52,18]], "#b9dc8f", "#5b7a2e", 1.5)}${polyG6([[80,98],[136,98],[52,18]], "#8cc46a", "#5b7a2e", 1.5)}
    <line x1="52" y1="18" x2="80" y2="98" stroke="#8a5a2b" stroke-width="2.4" stroke-dasharray="4 2"/>
    <circle cx="52" cy="16" r="6" fill="#9db8e6" stroke="${K}" stroke-width="1.2"/>${TG6(66, 14, "pozzo", 9, K, "start")}
    <line x1="52" y1="104" x2="58" y2="104" stroke="${R}" stroke-width="1.6"/><line x1="105" y1="104" x2="111" y2="104" stroke="${R}" stroke-width="1.6"/>
    ${TG6(80, 116, "mediana → due parti equivalenti", 9.5, R, "middle", "700")}`);
  /* dal triangolo al rettangolo con tre pezzi */
  I.g6_ritaglio = sG6("g6_ritaglio", (() => {
    const tr = (p, dx) => p.map(([x, y]) => [dx + x * 0.55, 20 + y * 0.7]);
    const A = [20,100], B = [140,100], Cc = [60,20], M = [40,60], N = [100,60], Kp = [60,60];
    let t = `<rect width="160" height="120" fill="${C}"/>`;
    t += polyG6(tr([A, B, N, M], -6), "#9db8e6") + polyG6(tr([Cc, M, Kp], -6), "#e8a0a0") + polyG6(tr([Cc, Kp, N], -6), "#f2c86b");
    t += polyG6(tr([A, B, N, M], 76), "#9db8e6") + polyG6(tr([A, M, [20,60]], 76), "#e8a0a0") + polyG6(tr([B, [140,60], N], 76), "#f2c86b");
    return t + `<path d="M72 60 l12 0 m-4 -4 l4 4 l-4 4" stroke="${R}" stroke-width="1.8" fill="none"/>` + TG6(80, 112, "stessi tre pezzi", 10, K);
  })());
  /* Archimede: il cerchio srotolato */
  I.g6_archimede = sG6("g6_archimede", (() => {
    let t = `<rect width="160" height="120" fill="${C}"/>`; const n = 12, r = 22, cx = 30, cy = 40, cols = ["#9db8e6", "#f2c86b"];
    for (let i = 0; i < n; i++) { const a1 = 2 * Math.PI * i / n, a2 = 2 * Math.PI * (i + 1) / n;
      t += polyG6([[cx, cy], [cx + r * Math.cos(a1), cy + r * Math.sin(a1)], [cx + r * Math.cos(a2), cy + r * Math.sin(a2)]], cols[i % 2], K, 0.8); }
    const w = 2 * Math.PI * r / n, x0 = 64, y0 = 52;
    for (let i = 0; i < n; i++) { const x = x0 + i * w / 2;
      t += i % 2 ? polyG6([[x, y0 - r], [x + w / 2, y0], [x - w / 2, y0]].map(([a, b]) => [a, b]), cols[1], K, 0.8) : polyG6([[x - w / 2, y0 - r], [x + w / 2, y0 - r], [x, y0]], cols[0], K, 0.8); }
    t += polyG6([[24, 106], [24 + Math.PI * r * 2 * 0.6, 106], [24, 106 - r]], "#c7b2ea", K, 1.2);
    return t + TG6(14, 98, "r", 10, K, "middle", "", "italic") + TG6(90, 116, "lunghezza della circonferenza", 8.5, K);
  })());
  /* il «mulino a vento» di Euclide */
  I.g6_mulino = sG6("g6_mulino", (() => {
    const B = [58, 56], Cc = [102, 56], H = [69, 56], A = [69, 56 - Math.sqrt(11 * 33)];
    const qs = (P, Q, s) => { const d = [Q[0] - P[0], Q[1] - P[1]], n = [s * d[1], -s * d[0]]; return [P, Q, [Q[0] + n[0], Q[1] + n[1]], [P[0] + n[0], P[1] + n[1]]]; };
    let t = `<rect width="160" height="120" fill="${C}"/>`;
    t += polyG6(qs(B, A, 1), "#9db8e6") + polyG6(qs(A, Cc, 1), "#9fd3b5");
    t += polyG6([B, H, [H[0], 100], [B[0], 100]], "#9db8e6") + polyG6([H, Cc, [Cc[0], 100], [H[0], 100]], "#9fd3b5");
    t += polyG6([A, B, Cc], "#f6e7a8", K, 1.4) + `<line x1="${A[0]}" y1="${A[1].toFixed(1)}" x2="${H[0]}" y2="100" stroke="${R}" stroke-width="1.2" stroke-dasharray="3 2"/>`;
    return t;
  })());
  /* la figura dell'ipotenusa */
  I.g6_xiantu = sG6("g6_xiantu", (() => {
    const k = 14, x0 = 31, y0 = 8, P = ([x, y]) => [x0 + x * k, y0 + (7 - y) * k];
    let t = `<rect width="160" height="120" fill="${C}"/>`;
    for (let i = 0; i <= 7; i++) t += `<line x1="${x0 + i * k}" y1="${y0}" x2="${x0 + i * k}" y2="${y0 + 7 * k}" stroke="#d8cfba" stroke-width="0.8"/><line x1="${x0}" y1="${y0 + i * k}" x2="${x0 + 7 * k}" y2="${y0 + i * k}" stroke="#d8cfba" stroke-width="0.8"/>`;
    t += polyG6([[0,0],[7,0],[7,7],[0,7]].map(P), "none", K, 1.4);
    [[[3,0],[7,3],[3,3]], [[7,3],[4,7],[4,3]], [[4,7],[0,4],[4,4]], [[0,4],[3,0],[3,4]]].forEach(p => { t += polyG6(p.map(P), "#e07a6a", K, 1); });
    t += polyG6([[3,3],[4,3],[4,4],[3,4]].map(P), "#f2c84b", K, 1);
    return t + polyG6([[3,0],[7,3],[4,7],[0,4]].map(P), "none", K, 1.8);
  })());
  /* il trapezio di Garfield */
  I.g6_garfield = sG6("g6_garfield", (() => {
    const a = 3, b = 4, k = 15, P = ([x, y]) => [24 + x * k, 100 - y * k];
    let t = `<rect width="160" height="120" fill="${C}"/>`;
    t += polyG6([[0,0],[b,0],[0,a]].map(P), "#9db8e6") + polyG6([[b,0],[a+b,0],[a+b,b]].map(P), "#9db8e6") + polyG6([[0,a],[b,0],[a+b,b]].map(P), "#e8a0a0");
    t += TG6(P([0,a/2])[0] - 6, P([0,a/2])[1] + 3, "a", 11, K, "end", "", "italic") + TG6(P([b/2,0])[0], 112, "b", 11, K, "middle", "", "italic");
    t += TG6(P([b + a/2,0])[0], 112, "a", 11, K, "middle", "", "italic") + TG6(P([a+b,b/2])[0] + 6, P([a+b,b/2])[1] + 3, "b", 11, K, "start", "", "italic");
    t += TG6(P([b/2 - 0.3, a/2 + 0.6])[0], P([b/2,a/2 + 0.6])[1], "c", 11, R, "middle", "700", "italic") + TG6(P([b + a/2 - 0.6, b/2 + 0.9])[0], P([0, b/2 + 0.9])[1], "c", 11, R, "middle", "700", "italic");
    return t;
  })());
  /* quadrare un campo */
  I.g6_quadratura = sG6("g6_quadratura", `<rect width="160" height="120" fill="#e9f1dc"/>
    ${polyG6([[12,86],[52,96],[70,60],[46,26],[16,40]], "#b9dc8f", "#5b7a2e", 1.5)}
    <path d="M78 62 h16 m-5 -5 l5 5 l-5 5" stroke="${R}" stroke-width="2" fill="none"/>
    ${polyG6([[102,38],[146,38],[146,82],[102,82]], "#9fd3b5", "#1a7a50", 1.6)}
    <line x1="112" y1="96" x2="124" y2="112" stroke="${K}" stroke-width="1.6"/><line x1="136" y1="96" x2="124" y2="112" stroke="${K}" stroke-width="1.6"/><circle cx="124" cy="94" r="3" fill="${K}"/>
    ${TG6(124, 30, "stessa estensione", 9, K)}`);
  /* il televisore da 55 pollici */
  I.g6_tv = sG6("g6_tv", `<rect width="160" height="120" fill="${C}"/>
    <rect x="12" y="10" width="136" height="80" rx="3" fill="${K}"/><rect x="16" y="14" width="128" height="72" fill="#3d5a80"/>
    <line x1="16" y1="86" x2="144" y2="14" stroke="${R}" stroke-width="2.2"/>${TG6(88, 46, "55″", 13, "#fff", "middle", "700")}
    <rect x="70" y="90" width="20" height="10" fill="#6b6457"/><rect x="52" y="100" width="56" height="4" fill="#6b6457"/>
    ${TG6(80, 114, "121,8 cm per 68,5 cm", 9.5, K, "middle", "700")}${TG6(130, 24, "16 : 9", 8, "#fff", "middle", "700")}`);
  /* ==== FINE CAPITOLO G6 ==== */
  /* ==== CAPITOLO G7 ==== */
  const sG7 = (id, corpo) => `<svg data-d="ill-${id}" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img">${corpo}</svg>`;
  const TG7 = (x, y, t, sz, col, an, w, st) => `<text x="${x}" y="${y}" font-size="${sz||10}" text-anchor="${an||"middle"}" font-family="serif" fill="${col||K}"${w?` font-weight="${w}"`:""}${st?` font-style="${st}"`:""}>${t}</text>`;
  const PG7 = pts => pts.map(p => p.map(v => +v.toFixed(1)).join(",")).join(" ");
  const polyG7 = (pts, f, st, w) => `<polygon points="${PG7(pts)}" fill="${f}" stroke="${st||K}" stroke-width="${w||1.2}" stroke-linejoin="round"/>`;
  const segG7 = (a, b, col, w, tr) => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${col||K}" stroke-width="${w||1.2}"${tr?` stroke-dasharray="${tr}"`:""} stroke-linecap="round"/>`;
  /* il lato e la diagonale del quadrato: il righello non «torna» sulla diagonale */
  I.g7_ippaso = sG7("g7_ippaso", (() => {
    let t = `<rect width="160" height="120" fill="${C}"/>`;
    t += `<path d="M0 106 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V120 H0 Z" fill="#9db8e6"/>`;
    t += polyG7([[20, 84], [70, 84], [70, 34], [20, 34]], "#fff", K, 1.6) + segG7([20, 84], [70, 34], R, 2);
    for (let i = 0; i <= 5; i++) t += segG7([20 + 10 * i, 84], [20 + 10 * i, 89], K, 1.2);
    const u = [1 / Math.SQRT2, -1 / Math.SQRT2], n = [u[1], -u[0]];
    for (let i = 0; i <= 7; i++) { const p = [20 + u[0] * 10 * i, 84 + u[1] * 10 * i]; t += segG7(p, [p[0] + n[0] * 5, p[1] + n[1] * 5], R, 1.2); }
    t += TG7(45, 98, "lato = 5 tacche", 8.5, K) + TG7(78, 30, "diagonale ?", 9, R, "start", "700");
    t += `<path d="M108 74 h32 l-5 8 h-22 z" fill="#8a5a2b"/><line x1="122" y1="74" x2="122" y2="48" stroke="${K}" stroke-width="1.2"/><path d="M123 50 l14 18 h-14 z" fill="#fff" stroke="${K}" stroke-width=".8"/>`;
    return t;
  })());
  /* la ruota della bicicletta e la circonferenza srotolata */
  I.g7_ruota = sG7("g7_ruota", (() => {
    const cx = 34, cy = 54, r = 18;
    let t = `<rect width="160" height="120" fill="${C}"/>` + segG7([4, cy + r], [70, cy + r], K, 1.4);
    t += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${K}" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="2.4" fill="${K}"/>`;
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; t += segG7([cx, cy], [cx + r * Math.cos(a), cy + r * Math.sin(a)], "#8a8577", 0.7); }
    t += `<rect x="${cx + 7}" y="${cy - 3}" width="5" height="4" fill="${R}"/>` + segG7([cx, cy], [cx + 26, cy - 22], K, 2) + `<rect x="${cx + 13}" y="${cy - 9}" width="5" height="4" fill="${B}"/>`;
    t += TG7(84, 30, "calamita e sensore", 8.5, K, "start") + segG7([82, 28], [cx + 14, cy - 6], K, 0.6, "2 2");
    const L = 2 * Math.PI * r;
    t += segG7([cx, 98], [cx + L, 98], B, 2.6) + segG7([cx, 93], [cx, 103], "#fff", 2.2) + segG7([cx + L, 93], [cx + L, 103], "#fff", 2.2);
    t += segG7([cx, 93], [cx, 103], K, 0.6) + segG7([cx + L, 93], [cx + L, 103], K, 0.6);
    t += TG7(cx + L / 2, 114, "un giro = una circonferenza", 9, B, "middle", "700");
    return t;
  })());
  /* il compasso di proporzione */
  I.g7_compasso = sG7("g7_compasso", (() => {
    const O = [18, 62], a = -0.24, b = 0.24, L = 136;
    const P = (ang, d) => [O[0] + d * Math.cos(ang), O[1] + d * Math.sin(ang)];
    let t = `<rect width="160" height="120" fill="${C}"/>`;
    [a, b].forEach(ang => { const n = [-Math.sin(ang) * 4, Math.cos(ang) * 4], e = P(ang, L);
      t += polyG7([[O[0] - n[0], O[1] - n[1]], [e[0] - n[0], e[1] - n[1]], [e[0] + n[0], e[1] + n[1]], [O[0] + n[0], O[1] + n[1]]], "#e6c27a", "#8a6a2b", 1);
      for (let d = 15; d <= 130; d += 10) { const p = P(ang, d); t += segG7([p[0] - n[0] * 0.6, p[1] - n[1] * 0.6], [p[0] + n[0] * 0.6, p[1] + n[1] * 0.6], "#5a4520", 0.7); } });
    t += `<circle cx="${O[0]}" cy="${O[1]}" r="5" fill="#8a6a2b"/>`;
    t += segG7(P(a, 55), P(b, 55), R, 1.8) + segG7(P(a, 125), P(b, 125), R, 1.8);
    t += TG7(80, 112, "segmenti paralleli e proporzionali", 8.5, R, "middle", "700") + TG7(80, 14, "Galileo, 1606", 9, K);
    return t;
  })());
  /* il pantografo: la punta ripassa la casetta piccola, la matita disegna quella grande */
  I.g7_pantografo = sG7("g7_pantografo", (() => {
    const O = [14, 108], k = 2.2, J1 = [52, 22];
    const S_ = (p, s) => [O[0] + s * (p[0] - O[0]), O[1] + s * (p[1] - O[1])];
    const casa = [[38, 92], [52, 92], [52, 80], [45, 72], [38, 80]];
    let t = `<rect width="160" height="120" fill="${C}"/>`;
    t += polyG7(casa, "#c9ecd9", V, 1.2) + polyG7(casa.map(p => S_(p, k)), "#cfdcf5", B, 1.6);
    const Pp = casa[3], Pk = S_(Pp, k);
    const M1 = S_(J1, 1 / k), Pc = [M1[0] + (Pk[0] - J1[0]) / k, M1[1] + (Pk[1] - J1[1]) / k], M2 = [J1[0] + Pc[0] - M1[0], J1[1] + Pc[1] - M1[1]];
    t += segG7(O, J1, "#8a6a2b", 2.6) + segG7(J1, Pk, "#8a6a2b", 2.6) + segG7(M1, Pc, "#8a6a2b", 2.2) + segG7(Pc, M2, "#8a6a2b", 2.2);
    t += segG7(O, Pk, R, 0.8, "3 2");
    [O, J1, M1, M2].forEach(p => { t += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.4" fill="${K}"/>`; });
    t += `<circle cx="${Pc[0].toFixed(1)}" cy="${Pc[1].toFixed(1)}" r="2.6" fill="${V}"/><circle cx="${Pk[0].toFixed(1)}" cy="${Pk[1].toFixed(1)}" r="2.6" fill="${B}"/>`;
    t += TG7(O[0] + 4, O[1] + 9, "punto fisso", 8, K, "start") + TG7(118, 16, "matita", 8.5, B, "middle", "700") + TG7(22, 62, "punta", 8.5, V, "middle", "700");
    return t;
  })());
  /* i fogli A3, A4 e A5 */
  I.g7_carta = sG7("g7_carta", (() => {
    const w = 120, h = w / Math.SQRT2, x0 = 20, y0 = 14;
    let t = `<rect width="160" height="120" fill="${C}"/>`;
    t += `<rect x="${x0}" y="${y0}" width="${w}" height="${h.toFixed(1)}" fill="#fff" stroke="${K}" stroke-width="1.6"/>`;
    t += segG7([x0 + w / 2, y0], [x0 + w / 2, y0 + h], K, 1.4) + segG7([x0 + w / 2, y0 + h / 2], [x0 + w, y0 + h / 2], K, 1.2);
    t += segG7([x0, y0 + h], [x0 + w, y0], R, 0.9, "3 2") + segG7([x0 + w / 2, y0 + h / 2], [x0 + w, y0], R, 0.9, "3 2");
    t += TG7(x0 + w / 4, y0 + h / 2 + 4, "A4", 13, B, "middle", "700") + TG7(x0 + 3 * w / 4, y0 + h / 4 + 4, "A5", 11, B, "middle", "700") + TG7(x0 + 3 * w / 4, y0 + 3 * h / 4 + 4, "A5", 11, B, "middle", "700");
    t += TG7(80, 114, "A3 = due A4 = quattro A5 · lati come √2 : 1", 8.5, K, "middle", "700");
    return t;
  })());
  /* tre triangoli rettangoli con lo stesso angolo α */
  I.g7_trigo = sG7("g7_trigo", (() => {
    const O = [18, 96], m = 0.62;
    let t = `<rect width="160" height="120" fill="${C}"/>`;
    [[124, "#cfdcf5", B], [84, "#c9ecd9", V], [46, "#f3d2d1", R]].forEach(([x, f, st]) => { t += polyG7([O, [O[0] + x, O[1]], [O[0] + x, O[1] - m * x]], f, st, 1.4); });
    t += `<path d="M${O[0] + 16} ${O[1]} A16 16 0 0 0 ${(O[0] + 16 * Math.cos(Math.atan(m))).toFixed(1)} ${(O[1] - 16 * Math.sin(Math.atan(m))).toFixed(1)}" fill="none" stroke="${A}" stroke-width="1.6"/>`;
    t += TG7(O[0] + 22, O[1] - 4, "α", 11, A, "start", "700", "italic");
    t += TG7(80, 112, "cateto opposto : ipotenusa = stesso numero", 8.5, K, "middle", "700");
    return t;
  })());
  /* la divina proporzione: un poliedro appeso e il rettangolo aureo */
  I.g7_pacioli = sG7("g7_pacioli", (() => {
    let t = `<rect width="160" height="120" fill="${C}"/>` + segG7([42, 0], [42, 20], K, 0.8);
    const c = [42, 56], R1 = 30, R2 = 15;
    const est = [...Array(6)].map((_, i) => [c[0] + R1 * Math.cos(Math.PI / 6 + i * Math.PI / 3), c[1] + R1 * Math.sin(Math.PI / 6 + i * Math.PI / 3)]);
    const int = [...Array(6)].map((_, i) => [c[0] + R2 * Math.cos(i * Math.PI / 3), c[1] + R2 * Math.sin(i * Math.PI / 3)]);
    t += polyG7(est, "#f1e6cf", "#5a4520", 1.2) + polyG7(int, "#e6d3a8", "#5a4520", 1);
    for (let i = 0; i < 6; i++) { t += segG7(int[i], est[i], "#5a4520", 0.9) + segG7(int[i], est[(i + 5) % 6], "#5a4520", 0.9); }
    const phi = (1 + Math.sqrt(5)) / 2, w = 70, hh = w / phi, x0 = 82, y0 = 30;
    t += `<rect x="${x0}" y="${y0}" width="${w}" height="${hh.toFixed(1)}" fill="#cfdcf5" stroke="${B}" stroke-width="1.4"/>`;
    t += segG7([x0 + hh, y0], [x0 + hh, y0 + hh], B, 1.1) + `<path d="M${x0} ${(y0 + hh).toFixed(1)} A${hh.toFixed(1)} ${hh.toFixed(1)} 0 0 1 ${(x0 + hh).toFixed(1)} ${y0}" fill="none" stroke="${R}" stroke-width="1.4"/>`;
    t += TG7(117, 92, "φ ≈ 1,618", 12, R, "middle", "700") + TG7(80, 114, "De divina proportione, 1509", 9, K, "middle", "", "italic");
    return t;
  })());
  /* la lunula di Ippocrate */
  I.g7_lunula = sG7("g7_lunula", (() => {
    const O = [80, 92], r = 52, A_ = [O[0] - r, O[1]], B_ = [O[0] + r, O[1]], C_ = [O[0], O[1] - r];
    const M = [(A_[0] + C_[0]) / 2, (A_[1] + C_[1]) / 2], rs = r / Math.SQRT2;
    let t = `<rect width="160" height="120" fill="${C}"/>`;
    t += `<path d="M${A_[0]} ${A_[1]} A${rs.toFixed(2)} ${rs.toFixed(2)} 0 0 1 ${C_[0]} ${C_[1]} A${r} ${r} 0 0 0 ${A_[0]} ${A_[1]} Z" fill="#f2c86b" stroke="${A}" stroke-width="1.4"/>`;
    t += `<path d="M${A_[0]} ${A_[1]} A${r} ${r} 0 0 1 ${B_[0]} ${B_[1]} Z" fill="none" stroke="${K}" stroke-width="1.4"/>`;
    t += polyG7([A_, O, C_], "#f2c86b", A, 1.2) + polyG7([A_, B_, C_], "none", K, 1.6);
    t += `<path d="M${A_[0]} ${A_[1]} A${rs.toFixed(2)} ${rs.toFixed(2)} 0 0 1 ${C_[0]} ${C_[1]}" fill="none" stroke="${K}" stroke-width="1.2" stroke-dasharray="3 2"/>`;
    t += TG7(22, 30, "lunula", 10, A, "middle", "700") + TG7(80, 112, "stessa area", 10, A, "middle", "700");
    return t;
  })());
  /* Eratostene: i raggi paralleli del Sole, l'ombra ad Alessandria e l'angolo al centro */
  I.g7_eratostene = sG7("g7_eratostene", (() => {
    const O = [104, 66], r = 40, a = 22 * Math.PI / 180;
    const S_ = [O[0] - r, O[1]], Al = [O[0] - r * Math.cos(a), O[1] - r * Math.sin(a)], G1 = [O[0] - (r + 14) * Math.cos(a), O[1] - (r + 14) * Math.sin(a)];
    let t = `<rect width="160" height="120" fill="${C}"/><circle cx="12" cy="20" r="8" fill="${G}"/>`;
    [18, 66, 92].forEach(y => { t += segG7([4, y], [O[0] - Math.sqrt(Math.max(0, r * r - (y - O[1]) ** 2)), y], G, 1, "4 3"); });
    t += segG7([4, G1[1]], G1, G, 1, "4 3");
    t += `<circle cx="${O[0]}" cy="${O[1]}" r="${r}" fill="#cfdcf5" stroke="${B}" stroke-width="1.6"/>`;
    t += segG7(O, S_, K, 1) + segG7(O, G1, K, 1) + segG7(Al, G1, K, 2.4);
    t += `<path d="M${O[0] - 14} ${O[1]} A14 14 0 0 1 ${(O[0] - 14 * Math.cos(a)).toFixed(1)} ${(O[1] - 14 * Math.sin(a)).toFixed(1)}" fill="none" stroke="${R}" stroke-width="1.6"/>`;
    t += `<path d="M${(G1[0] + 9).toFixed(1)} ${G1[1].toFixed(1)} A9 9 0 0 1 ${(G1[0] + 9 * Math.cos(a)).toFixed(1)} ${(G1[1] + 9 * Math.sin(a)).toFixed(1)}" fill="none" stroke="${R}" stroke-width="1.6"/>`;
    t += segG7(G1, [G1[0] + 20, G1[1]], G, 1, "4 3");
    t += TG7(S_[0] + 4, S_[1] + 12, "Siene", 8, K, "start") + TG7(Al[0] + 8, Al[1] - 4, "Alessandria", 8, K, "start");
    t += TG7(80, 116, "angolo dell'ombra = angolo al centro", 8.5, R, "middle", "700");
    return t;
  })());
  /* ==== FINE CAPITOLO G7 ==== */
/* ==== CAPITOLO G8 ==== */
  const sG8 = (id, corpo) => `<svg data-d="ill-${id}" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img">${corpo}</svg>`;
  const TG8 = (x, y, t, sz, col, an, w, st) => `<text x="${x}" y="${y}" font-size="${sz||10}" text-anchor="${an||"middle"}" font-family="serif" fill="${col||K}"${w?` font-weight="${w}"`:""}${st?` font-style="${st}"`:""}>${t}</text>`;
  const PG8 = pts => pts.map(p => p.map(v => +v.toFixed(1)).join(",")).join(" ");
  const polyG8 = (pts, f, st, w) => `<polygon points="${PG8(pts)}" fill="${f}" stroke="${st||K}" stroke-width="${w||1.2}" stroke-linejoin="round"/>`;
  const frecciaG8 = (x1, y1, x2, y2, col, w) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 6, Wd = 2.8;
    return `<line x1="${x1}" y1="${y1}" x2="${(x2 - 4 * Math.cos(a)).toFixed(1)}" y2="${(y2 - 4 * Math.sin(a)).toFixed(1)}" stroke="${col}" stroke-width="${w||1.6}"/>` +
      polyG8([[x2, y2], [x2 - L * Math.cos(a) + Wd * Math.sin(a), y2 - L * Math.sin(a) - Wd * Math.cos(a)], [x2 - L * Math.cos(a) - Wd * Math.sin(a), y2 - L * Math.sin(a) + Wd * Math.cos(a)]], col, col, 0.5); };
  /* videogioco: l'omino di quadratini e la sua immagine allo specchio */
  I.g8_videogioco = sG8("g8_videogioco", (() => {
    const om = ["..XXX..", "..XXXX.", "...X...", ".XXXXX.", "X.XXX.X", "..X.X..", ".X...X.", "X.....X"];
    let t = `<rect width="160" height="120" fill="#1c2333"/><rect x="6" y="6" width="148" height="96" fill="#29406b"/>`;
    om.forEach((r, i) => [...r].forEach((c, j) => { if (c === "X") { t += `<rect x="${26 + j * 5}" y="${30 + i * 5}" width="5" height="5" fill="#f2c86b"/>`; t += `<rect x="${134 - (j + 1) * 5}" y="${30 + i * 5}" width="5" height="5" fill="#9fd3b5"/>`; } }));
    t += `<line x1="80" y1="14" x2="80" y2="96" stroke="#fff" stroke-width="1.4" stroke-dasharray="4 3"/>`;
    t += frecciaG8(30, 82, 60, 82, "#f2c86b", 2) + frecciaG8(130, 82, 100, 82, "#9fd3b5", 2);
    return t + TG8(80, 114, "la stessa immagine, specchiata", 9.5, "#ffffff", "middle", "700");
  })());
  /* il cavallo degli scacchi e le otto mosse */
  I.g8_cavallo = sG8("g8_cavallo", (() => {
    let t = `<rect width="160" height="120" fill="${C}"/>`; const q = 14, x0 = 45, y0 = 4;
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) t += `<rect x="${x0 + j * q}" y="${y0 + i * q}" width="${q}" height="${q}" fill="${(i + j) % 2 ? "#b58a5a" : "#f0dcb4"}"/>`;
    const cx = x0 + 2.5 * q, cy = y0 + 2.5 * q;
    [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]].forEach(([a, b]) => { t += frecciaG8(cx, cy, cx + a * q, cy - b * q, R, 1.3); });
    t += `<path d="M${cx - 5} ${cy + 6} l10 0 l-1 -4 q2 -6 -2 -9 l-4 -2 l-3 4 l2 2 l-3 3 z" fill="${K}"/>`;
    return t + TG8(80, 92, "8 vettori di modulo √5", 9.5, K, "middle", "700") + TG8(80, 106, "(±1; ±2) e (±2; ±1)", 9.5, R, "middle", "700");
  })());
  /* la turbina eolica a tre pale */
  I.g8_eolica = sG8("g8_eolica", (() => {
    let t = `<rect width="160" height="120" fill="#dcecf7"/><rect x="0" y="104" width="160" height="16" fill="#b9dc8f"/>`;
    t += `<polygon points="78,48 82,48 85,108 75,108" fill="#f4f4f2" stroke="#8a8577" stroke-width="0.8"/>`;
    const cx = 80, cy = 46;
    [90, 210, 330].forEach(a => { const r = Math.PI * a / 180, p = [cx + 38 * Math.cos(r), cy - 38 * Math.sin(r)], q1 = [cx + 6 * Math.cos(r + 0.5), cy - 6 * Math.sin(r + 0.5)], q2 = [cx + 6 * Math.cos(r - 0.5), cy - 6 * Math.sin(r - 0.5)];
      t += polyG8([q1, p, q2], "#ffffff", "#6f6a5f", 0.9); });
    t += `<circle cx="${cx}" cy="${cy}" r="4" fill="#d0ccc2" stroke="#6f6a5f"/>`;
    t += `<path d="M${cx + 20} ${cy - 12} A24 24 0 0 1 ${cx + 12} ${cy + 20}" fill="none" stroke="${R}" stroke-width="1.4" stroke-dasharray="3 2"/>`;
    return t + TG8(cx + 30, cy + 8, "120°", 10, R, "start", "700");
  })());
  /* la carta da gioco con la figura doppia */
  I.g8_carte = sG8("g8_carte", (() => {
    let t = `<rect width="160" height="120" fill="${C}"/><rect x="52" y="6" width="56" height="108" rx="5" fill="#fff" stroke="${K}" stroke-width="1.4"/>`;
    const testa = (cx, cy, s) => `<g transform="translate(${cx} ${cy}) rotate(${s > 0 ? 0 : 180})"><circle cx="0" cy="-14" r="7" fill="#f2d7b6" stroke="${K}" stroke-width="0.8"/>` +
      `<path d="M-7 -21 l3 -6 l4 4 l4 -4 l3 6 z" fill="${G}" stroke="${K}" stroke-width="0.6"/><path d="M-14 4 q14 -14 28 0 l-2 6 l-24 0 z" fill="${R}" stroke="${K}" stroke-width="0.6"/></g>`;
    t += testa(80, 42, 1) + testa(80, 78, -1) + `<line x1="56" y1="60" x2="104" y2="60" stroke="${K}" stroke-width="0.6"/>`;
    t += TG8(60, 20, "K", 10, R, "middle", "700") + `<text x="100" y="100" font-size="10" text-anchor="middle" font-family="serif" fill="${R}" font-weight="700" transform="rotate(180 100 96.5)">K</text>`;
    return t + `<circle cx="80" cy="60" r="2.6" fill="${R}"/>`;
  })());
  /* l'ambulanza e lo specchietto */
  I.g8_ambulanza = sG8("g8_ambulanza", (() => {
    let t = `<rect width="160" height="120" fill="${C}"/>`;
    t += `<rect x="20" y="58" width="120" height="44" rx="6" fill="#fff" stroke="${K}" stroke-width="1.2"/><rect x="20" y="70" width="120" height="12" fill="#f2c86b"/>`;
    t += `<text x="80" y="80" font-size="11" text-anchor="middle" font-family="sans-serif" font-weight="700" fill="${R}" transform="translate(160 0) scale(-1 1)">AMBULANZA</text>`;
    t += `<circle cx="42" cy="102" r="8" fill="${K}"/><circle cx="118" cy="102" r="8" fill="${K}"/><rect x="70" y="52" width="20" height="6" fill="#6aa0e0"/>`;
    t += `<rect x="30" y="8" width="100" height="28" rx="10" fill="#cfd8e3" stroke="${K}" stroke-width="1.4"/>`;
    t += `<text x="80" y="27" font-size="11" text-anchor="middle" font-family="sans-serif" font-weight="700" fill="${R}">AMBULANZA</text>`;
    return t + TG8(80, 48, "nello specchietto", 9, K, "middle", "", "italic");
  })());
  /* il caleidoscopio: sei spicchi con il motivo ribaltato */
  I.g8_caleidoscopio = sG8("g8_caleidoscopio", (() => {
    let t = `<rect width="160" height="120" fill="#1c2333"/>`; const cx = 80, cy = 60, R0 = 52;
    t += `<circle cx="${cx}" cy="${cy}" r="${R0}" fill="#2d3b57"/>`;
    const mot = [[[10, 3], [30, 6], [22, 14]], [[16, 18], [36, 14], [30, 24]], [[38, 4], [46, 9], [40, 13]]], col = ["#f2c86b", "#e8a0a0", "#9fd3b5"];
    for (let k = 0; k < 6; k++) { const a = Math.PI / 3 * k, sp = k % 2 ? -1 : 1;
      mot.forEach((tr, i) => { const pts = tr.map(([x, y]) => { const yy = sp * y, xr = x * Math.cos(a) - yy * Math.sin(a), yr = x * Math.sin(a) + yy * Math.cos(a); return [cx + xr, cy - yr]; });
        t += polyG8(pts, col[i], "#1c2333", 0.6); }); }
    for (let k = 0; k < 3; k++) { const a = Math.PI / 3 * k; t += `<line x1="${cx - R0 * Math.cos(a)}" y1="${cy + R0 * Math.sin(a)}" x2="${cx + R0 * Math.cos(a)}" y2="${cy - R0 * Math.sin(a)}" stroke="#fff" stroke-width="0.8" stroke-dasharray="3 2"/>`; }
    return t;
  })());
  /* il pantografo: parallelogramma articolato AMDP; O, P e Q allineati, OQ = 2 · OP (omotetia di centro O e rapporto 2) */
  I.g8_pantografo = sG8("g8_pantografo", (() => {
    let t = `<rect width="160" height="120" fill="${C}"/>`;
    const O = [14, 100], M = [60, 30], A = [37, 65], Q = [134, 46], P = [74, 73], D = [97, 38];
    t += `<line x1="${O[0]}" y1="${O[1]}" x2="${Q[0]}" y2="${Q[1]}" stroke="#8a8577" stroke-width="0.8" stroke-dasharray="3 2"/>`;
    [[O, M], [M, Q], [A, P], [P, D]].forEach(([u, v]) => { t += `<line x1="${u[0]}" y1="${u[1]}" x2="${v[0]}" y2="${v[1]}" stroke="#8a5a2b" stroke-width="3" stroke-linecap="round"/>`; });
    [A, M, D].forEach(p => { t += `<circle cx="${p[0]}" cy="${p[1]}" r="2.6" fill="#fff" stroke="${K}" stroke-width="1"/>`; });
    const casa = (x, y, s, col) => polyG8([[x, y], [x + 9 * s, y], [x + 9 * s, y - 7 * s], [x + 4.5 * s, y - 12 * s], [x, y - 7 * s]], "none", col, 1.3);
    t += casa(P[0], P[1], 1, B) + casa(Q[0], Q[1], 2, R);
    t += `<circle cx="${P[0]}" cy="${P[1]}" r="2.4" fill="${B}"/><circle cx="${Q[0]}" cy="${Q[1]}" r="2.4" fill="${R}"/>`;
    t += `<circle cx="${O[0]}" cy="${O[1]}" r="3.6" fill="${K}"/>` + TG8(O[0] + 2, O[1] + 13, "punto fisso", 8.5, K, "start");
    return t + TG8(80, 88, "punta", 8.5, B, "start") + TG8(124, 60, "matita", 8.5, R, "start");
  })());
  /* il colpo di sponda */
  I.g8_biliardo = sG8("g8_biliardo", (() => {
    let t = `<rect width="160" height="120" fill="${C}"/><rect x="14" y="10" width="132" height="70" rx="4" fill="#2f7a4f" stroke="#6b4423" stroke-width="5"/>`;
    const Py = 77.5, A = [40, 56], B = [118, 50], B2 = [118, 2 * Py - 50];
    const Px = A[0] + (B2[0] - A[0]) * (Py - A[1]) / (B2[1] - A[1]);
    t += `<line x1="${A[0]}" y1="${A[1]}" x2="${Px.toFixed(1)}" y2="${Py}" stroke="#fff" stroke-width="1.6"/><line x1="${Px.toFixed(1)}" y1="${Py}" x2="${B[0]}" y2="${B[1]}" stroke="#fff" stroke-width="1.6"/>`;
    t += `<line x1="${Px.toFixed(1)}" y1="${Py}" x2="${B2[0]}" y2="${B2[1]}" stroke="${R}" stroke-width="1.4" stroke-dasharray="3 2"/>`;
    t += `<circle cx="${A[0]}" cy="${A[1]}" r="4.5" fill="#fff" stroke="${K}" stroke-width="0.8"/><circle cx="${B[0]}" cy="${B[1]}" r="4.5" fill="${G}" stroke="${K}" stroke-width="0.8"/>`;
    t += `<circle cx="${B2[0]}" cy="${B2[1]}" r="4.5" fill="none" stroke="${R}" stroke-width="1.2" stroke-dasharray="2 2"/>`;
    return t + TG8(110, 110, "immagine", 9, R, "end", "700");
  })());
  /* ==== FINE CAPITOLO G8 ==== */
  /* ==== CAPITOLO 19 ==== */
  const T19 = (x, y, t, sz, col, an, w) => `<text x="${x}" y="${y}" font-size="${sz||10}" text-anchor="${an||"middle"}" font-family="serif" fill="${col||K}"${w?` font-weight="${w}"`:""}>${t}</text>`;
  /* il tracciato di un sismografo: una funzione del tempo senza formula */
  I.sismografo19 = s(`<rect width="160" height="120" fill="${C}"/><rect x="8" y="14" width="144" height="80" fill="#fff" stroke="${L}"/>
    ${[0,1,2,3,4,5,6,7,8].map(k=>`<line x1="${8+k*18}" y1="14" x2="${8+k*18}" y2="94" stroke="#efe9dc"/>`).join("")}
    <polyline fill="none" stroke="${R}" stroke-width="1.4" points="${(()=>{let p=[],y=54;for(let k=0;k<=140;k++){const t=k/140;const amp=t>0.35&&t<0.7?22*Math.exp(-((t-0.47)**2)/0.012):3;y=54+amp*Math.sin(k*1.9)*((k*7919)%13/13*0.6+0.4);p.push(`${(10+k).toFixed(0)},${y.toFixed(1)}`);}return p.join(" ");})()}"/>
    <line x1="8" y1="104" x2="150" y2="104" stroke="${K}" stroke-width="1.2"/><path d="M152 104 l-6 -3 v6 z" fill="${K}"/>${T19(80,116,"tempo",9,K)}`);
  /* la calcolatrice che non sa calcolare fuori dal dominio */
  I.errore19 = s(`<rect width="160" height="120" fill="${C}"/><rect x="48" y="6" width="64" height="108" rx="6" fill="${K}"/><rect x="54" y="14" width="52" height="30" fill="#cfe0c3"/>
    ${T19(102,26,"√(−4)",10,K,"end")}${T19(102,40,"Errore",11,R,"end","700")}
    ${[0,1,2,3].map(r=>[0,1,2].map(c=>`<rect x="${56+c*16}" y="${52+r*15}" width="12" height="10" rx="1" fill="${c===2&&r===3?A:"#8f8676"}"/>`).join("")).join("")}
    ${T19(24,60,"5 : 0",11,B,"middle","700")}${T19(24,76,"?",16,R,"middle","700")}${T19(136,60,"1/0",11,B,"middle","700")}${T19(136,76,"?",16,R,"middle","700")}`);
  /* il codice a barre: a ogni prodotto un codice diverso */
  I.codice19 = s(`<rect width="160" height="120" fill="${C}"/><rect x="22" y="14" width="116" height="78" fill="#fff" stroke="${L}"/>
    ${(()=>{const w=[1,1,2,1,3,1,1,2,2,1,1,3,1,2,1,1,2,1,1,2,3,1,1,1,2,1,2,1,1,3,1,1,2,1,1];let x=30,o="";w.forEach((t,i)=>{if(i%2===0)o+=`<rect x="${x}" y="20" width="${t*1.4}" height="${i<3||i>w.length-4||i===17?58:52}" fill="${K}"/>`;x+=t*1.4;});return o;})()}
    ${T19(80,88,"8 012345 678907",9,K,"middle")}${T19(80,110,"prodotto → codice",10,B,"middle","700")}`);
  /* il termometro con due scale */
  I.termometro19 = s(`<rect width="160" height="120" fill="${C}"/><rect x="72" y="10" width="16" height="86" rx="8" fill="#fff" stroke="${K}" stroke-width="1.2"/>
    <circle cx="80" cy="102" r="11" fill="${R}" stroke="${K}" stroke-width="1.2"/><rect x="77" y="46" width="6" height="56" fill="${R}"/>
    ${[[18,"100"],[46,"37"],[74,"0"]].map(([y,t])=>`<line x1="62" y1="${y}" x2="72" y2="${y}" stroke="${B}" stroke-width="1.4"/>${T19(58,y+4,t+" °C",10,B,"end","700")}`).join("")}
    ${[[18,"212"],[46,"98,6"],[74,"32"]].map(([y,t])=>`<line x1="88" y1="${y}" x2="98" y2="${y}" stroke="${A}" stroke-width="1.4"/>${T19(102,y+4,t+" °F",10,A,"start","700")}`).join("")}`);
  /* il calendario: una funzione periodica */
  I.calendario19 = s(`<rect width="160" height="120" fill="${C}"/><rect x="22" y="12" width="116" height="96" fill="#fff" stroke="${K}"/><rect x="22" y="12" width="116" height="18" fill="${R}"/>
    ${T19(80,25,"MARZO",10,"#fff","middle","700")}${["L","M","M","G","V","S","D"].map((d,i)=>T19(32+i*16,40,d,8,K,"middle","700")).join("")}
    ${[...Array(31)].map((_,k)=>{const c=k%7,r=Math.floor(k/7);return `${c===0?`<rect x="${25+c*16}" y="${44+r*12}" width="14" height="11" fill="#dbe6f7"/>`:""}${T19(32+c*16,53+r*12,String(k+1),8,c===0?B:K,"middle",c===0?"700":null)}`;}).join("")}`);
  /* i filtri delle foto: due funzioni in fila */
  I.filtri19 = s(`<rect width="160" height="120" fill="${C}"/><rect x="10" y="12" width="44" height="44" fill="#8f8f8f"/><rect x="58" y="12" width="44" height="44" fill="#adadad"/><rect x="106" y="12" width="44" height="44" fill="#c2c2c2"/>
    ${T19(32,38,"100",11,"#fff","middle","700")}${T19(80,38,"130",11,"#fff","middle","700")}${T19(128,38,"132",11,K,"middle","700")}
    <path d="M54 34 h4 M102 34 h4" stroke="${K}" stroke-width="2"/>
    ${T19(80,74,"schiarire, poi contrastare",9,K)}${[0,1].map(i=>`<line x1="${30+i*60}" y1="90" x2="${70+i*60}" y2="90" stroke="${L}" stroke-width="4"/><circle cx="${45+i*65}" cy="90" r="5" fill="${i?A:B}"/>`).join("")}
    ${T19(50,108,"+ 30",9,B,"middle","700")}${T19(110,108,"contrasto",9,A,"middle","700")}`);
  /* una melodia trasportata e rovesciata */
  I.musica19 = s(`<rect width="160" height="120" fill="${C}"/>${[0,1,2,3,4].map(k=>`<line x1="8" y1="${30+k*8}" x2="152" y2="${30+k*8}" stroke="${K}" stroke-width=".8"/>`).join("")}
    ${[[22,62],[38,54],[54,50],[70,42]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="3.6" fill="${B}" transform="rotate(-20 ${x} ${y})"/><line x1="${x+4.6}" y1="${y}" x2="${x+4.6}" y2="${y-20}" stroke="${B}"/>`).join("")}
    ${[[90,42],[106,50],[122,54],[138,62]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="3.6" fill="${A}" transform="rotate(-20 ${x} ${y})"/><line x1="${x+4.6}" y1="${y}" x2="${x+4.6}" y2="${y-20}" stroke="${A}"/>`).join("")}
    <line x1="80" y1="18" x2="80" y2="74" stroke="${R}" stroke-width="1.4" stroke-dasharray="4 3"/>${T19(46,94,"melodia",10,B,"middle","700")}${T19(114,94,"allo specchio",10,A,"middle","700")}${T19(80,112,"canone cancrizzante",9,K)}`);
  /* l'imposta a scaglioni: il reddito netto cresce sempre */
  I.scaglioni19 = s(`<rect width="160" height="120" fill="${C}"/><line x1="18" y1="100" x2="152" y2="100" stroke="${K}" stroke-width="1.2"/><line x1="18" y1="100" x2="18" y2="10" stroke="${K}" stroke-width="1.2"/>
    <polyline points="18.0,100.0 64.7,71.6 101.3,52.8 151.3,30.3" fill="none" stroke="${V}" stroke-width="2.6"/>
    <polyline points="18.0,100.0 64.7,91.5 101.3,81.4 151.3,64.4" fill="none" stroke="${R}" stroke-width="1.8" stroke-dasharray="4 3"/>
    <line x1="64.7" y1="100" x2="64.7" y2="67.6" stroke="${L}" stroke-dasharray="3 3"/><line x1="101.3" y1="100" x2="101.3" y2="48.8" stroke="${L}" stroke-dasharray="3 3"/>
    ${T19(64.7,111,"28 000",8,K)}${T19(101.3,111,"50 000",8,K)}${T19(132,24,"netto",9,V,"middle","700")}${T19(130,88,"imposta",9,R,"middle","700")}${T19(84,118,"reddito",8,K)}`);
  /* ==== FINE CAPITOLO 19 ==== */
  /* ==== CAPITOLO 20 ==== */
  /* la scala di Fibonacci: passi da uno o da due gradini */
  I.scala20 = s(`<rect width="160" height="120" fill="${C}"/>
    ${[0,1,2,3,4,5].map(k=>`<rect x="${14+k*22}" y="${100-k*15}" width="${132-k*22}" height="15" fill="${k%2?"#e8dcc4":"#f1e7d3"}" stroke="#a88b4f" stroke-width="1"/>`).join("")}
    <path d="M25 98 q11 -16 22 -15" fill="none" stroke="${B}" stroke-width="1.8"/><path d="M47 83 l-6 -3 l1 6 z" fill="${B}"/>
    <path d="M47 83 q22 -36 44 -30" fill="none" stroke="${A}" stroke-width="1.8"/><path d="M91 53 l-6 -3.5 l0.5 6.5 z" fill="${A}"/>
    <path d="M91 53 q11 -16 22 -15" fill="none" stroke="${B}" stroke-width="1.8"/><path d="M113 38 l-6 -3 l1 6 z" fill="${B}"/>
    ${T8(30,22,"1, 2, 3, 5, 8, 13, …",11,K,"start","700")}${T8(40,74,"+1",9,B,"middle","700")}${T8(66,58,"+2",9,A,"middle","700")}${T8(100,34,"+1",9,B,"middle","700")}`);
  /* la torre di Hanoi */
  I.hanoi20 = s(`<rect width="160" height="120" fill="${C}"/><rect x="8" y="98" width="144" height="8" fill="#8a6a3c"/>
    ${[30,80,130].map(x=>`<rect x="${x-2}" y="34" width="4" height="64" fill="#6b4f2a"/>`).join("")}
    ${[[30,0,40,R],[30,1,32,A],[30,2,24,G],[80,0,16,V],[130,0,8,B]].map(([x,k,w,c])=>`<rect x="${x-w/2-4}" y="${88-k*10}" width="${w+8}" height="9" rx="2" fill="${c}" stroke="${K}" stroke-width=".6"/>`).join("")}
    <path d="M90 24 q20 -14 40 0" fill="none" stroke="${K}" stroke-width="1.2" stroke-dasharray="3 2"/><path d="M130 24 l-7 -1 l3 -5 z" fill="${K}"/>
    ${T8(80,116,"2ⁿ − 1 mosse",10,K,"middle","700")}`);
  /* i cento pani del papiro di Rhind */
  I.papiro20 = s(`<rect width="160" height="120" fill="${C}"/><path d="M10 14 h140 v92 h-140 z" fill="#efe0b9" stroke="#b39556" stroke-width="1.5"/>
    <path d="M10 14 q-6 46 0 92 M150 14 q6 46 0 92" fill="none" stroke="#b39556" stroke-width="1.5"/>
    ${[[1,22],[2,46],[3,70],[4,94],[5,118]].map(([k,x])=>{const h=8+k*9;return `<rect x="${x-9}" y="${88-h}" width="18" height="${h}" rx="5" fill="#d79a4e" stroke="#8a5a22" stroke-width="1"/>${T8(x,100,String(k),9,K)}`;}).join("")}
    ${T8(80,30,"100 pani",11,K,"middle","700")}<path d="M22 66 L118 28" stroke="${R}" stroke-width="1.2" stroke-dasharray="3 2"/>`);
  /* il quadrato colorato a metà, poi a metà del resto, … */
  I.quadrato20 = s(`<rect width="160" height="120" fill="${C}"/>
    <rect x="35" y="10" width="50" height="100" fill="#dbe6f7" stroke="${B}" stroke-width="1.2"/>
    <rect x="85" y="10" width="50" height="50" fill="#fbe3cf" stroke="${A}" stroke-width="1.2"/>
    <rect x="85" y="60" width="25" height="50" fill="#d6ede0" stroke="${V}" stroke-width="1.2"/>
    <rect x="110" y="60" width="25" height="25" fill="#e6ddf6" stroke="${P}" stroke-width="1.2"/>
    <rect x="110" y="85" width="12.5" height="25" fill="#f6d5d5" stroke="${R}" stroke-width="1"/>
    <rect x="122.5" y="85" width="12.5" height="12.5" fill="#fff4c9" stroke="${G}" stroke-width="1"/>
    <rect x="35" y="10" width="100" height="100" fill="none" stroke="${K}" stroke-width="1.8"/>
    ${T8(60,64,"1/2",12,B,"middle","700")}${T8(110,39,"1/4",11,A,"middle","700")}${T8(97.5,89,"1/8",9,V,"middle","700")}${T8(122.5,76,"1/16",7,P,"middle","700")}`);
  /* un chip: il numero dei componenti raddoppia */
  I.chip20 = s(`<rect width="160" height="120" fill="${C}"/><rect x="42" y="22" width="76" height="76" rx="3" fill="${K}"/>
    ${[0,1,2,3,4,5].map(i=>`<rect x="${48+i*12}" y="12" width="5" height="10" fill="${G}"/><rect x="${48+i*12}" y="98" width="5" height="10" fill="${G}"/><rect x="32" y="${28+i*12}" width="10" height="5" fill="${G}"/><rect x="118" y="${28+i*12}" width="10" height="5" fill="${G}"/>`).join("")}
    <rect x="52" y="32" width="56" height="56" fill="#3a3a44" stroke="#5c5c6a"/>
    ${[1,2,4,8].map((v,i)=>`<text x="80" y="${46+i*12}" font-size="10" text-anchor="middle" font-family="monospace" fill="${i===3?G:"#fff"}">×${v}</text>`).join("")}
    ${T8(80,118,"ogni 2 anni ×2",9,K,"middle","700")}`);
  /* ==== FINE CAPITOLO 20 ==== */
  /* ==== CAPITOLO 21 ==== */
  /* parabola y = k(x − x0)² + y0 come path (coordinate dello schermo, y verso il basso) */
  const P21 = (x0, y0, k, da, a, n) => { let d = ""; n = n || 40; for (let i = 0; i <= n; i++) { const x = da + (a - da) * i / n; d += (i ? " L" : "M") + x.toFixed(1) + " " + (y0 + k * (x - x0) * (x - x0)).toFixed(1); } return d; };
  const T21 = (x, y, t, sz, col, an, w) => `<text x="${x}" y="${y}" font-size="${sz || 9}" font-family="serif" fill="${col || K}" text-anchor="${an || "middle"}" font-weight="${w || 400}">${t}</text>`;
  /* lo specchio che accende il fuoco */
  I.fuoco21 = (() => {
    /* specchio = parabola vera x = xv + (y − 70)²/(4f), con il fuoco in (xv + f; 70): i raggi arrivano paralleli all'asse,
       toccano lo specchio e vanno tutti nel fuoco (revisione 17/12/2026: prima lo specchio era una curva di Bézier e i raggi
       lo oltrepassavano) */
    const xv = 14, f = 28.8, yc = 70, xm = y => xv + (y - yc) * (y - yc) / (4 * f), xf = xv + f;
    let d = ""; for (let i = 0; i <= 40; i++) { const y = 22 + 96 * i / 40; d += (i ? " L" : "M") + xm(y).toFixed(1) + " " + y.toFixed(1); }
    const raggi = [32, 46, 58, 82, 94, 108].map(y => `<line x1="150" y1="${y}" x2="${xm(y).toFixed(1)}" y2="${y}" stroke="${G}" stroke-width="1.2"/><line x1="${xm(y).toFixed(1)}" y1="${y}" x2="${xf.toFixed(1)}" y2="${yc}" stroke="${A}" stroke-width="1.2"/>`).join("");
    return s(`<rect width="160" height="120" fill="${C}"/><circle cx="140" cy="18" r="11" fill="${G}"/>
    ${raggi}<path d="${d}" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>
    <path d="M${(xf - 5).toFixed(1)} ${yc} q5 -16 5 -22 q4 8 6 4 q3 10 -2 18 z" fill="${R}"/><circle cx="${xf.toFixed(1)}" cy="${yc}" r="2.5" fill="${K}"/>
    ${T21(56, 100, "focus", 11, R, "start", 700)}`);
  })();
  /* la catena e il ponte sospeso */
  I.catena21 = s(`<rect width="160" height="120" fill="${C}"/><rect x="0" y="96" width="160" height="24" fill="#9ec5e8"/>
    <rect x="22" y="16" width="6" height="84" fill="${K}"/><rect x="132" y="16" width="6" height="84" fill="${K}"/>
    <path d="${P21(80, 74, -0.0172, 25, 135)}" fill="none" stroke="${B}" stroke-width="2.2"/>
    ${[36, 48, 60, 72, 88, 100, 112, 124].map(x => `<line x1="${x}" y1="${(74 - 0.0172 * (x - 80) * (x - 80)).toFixed(1)}" x2="${x}" y2="84" stroke="${B}" stroke-width="0.8"/>`).join("")}
    <rect x="10" y="84" width="140" height="5" fill="${A}"/>
    ${T21(80, 110, "cavo parabolico", 9, K)}${T21(80, 12, "ponte sospeso", 9, "#6e665a")}`);
  /* Apollonio: il quadrato messo a fianco del rettangolo */
  I.apollonio21 = s(`<rect width="160" height="120" fill="${C}"/>
    <path d="M14 60 ${[...Array(31)].map((_, i) => { const y = -45 + 3 * i, x = 14 + y * y / 22; return `L${x.toFixed(1)} ${(60 + y).toFixed(1)}`; }).join(" ")}" fill="none" stroke="${B}" stroke-width="2"/>
    <line x1="10" y1="60" x2="150" y2="60" stroke="${K}" stroke-width="0.8" stroke-dasharray="3 2"/>
    <line x1="${14 + 900 / 22}" y1="60" x2="${14 + 900 / 22}" y2="30" stroke="${R}" stroke-width="1.6"/>
    <rect x="${14 + 900 / 22 - 30}" y="30" width="30" height="30" fill="${R}" opacity=".25"/>
    <rect x="14" y="60" width="${900 / 22}" height="22" fill="${V}" opacity=".3"/>
    ${T21(80, 112, "ΠΑΡΑΒΟΛΗ", 13, K, "middle", 700)}${T21(33, 98, "lato fisso", 8, V)}`);
  /* Cartesio: due intersezioni che diventano una */
  I.cartesio21 = s(`<rect width="160" height="120" fill="${C}"/><rect x="108" y="10" width="44" height="58" fill="#f3ead6" stroke="${K}" stroke-width="1"/>
    ${T21(130, 26, "LA", 8, K)}${T21(130, 36, "GÉOMÉTRIE", 6, K)}${T21(130, 58, "1637", 8, K)}
    <path d="${P21(50, 40, 0.025, 6, 100)}" fill="none" stroke="${B}" stroke-width="2"/>
    <line x1="40" y1="${(42.5 - 1.25 * 20).toFixed(1)}" x2="104" y2="${(42.5 + 1.25 * 44).toFixed(1)}" stroke="#a39a8a" stroke-width="1.2" stroke-dasharray="3 2"/>
    <circle cx="60" cy="42.5" r="2.4" fill="#a39a8a"/><circle cx="90" cy="80" r="2.4" fill="#a39a8a"/>
    <line x1="30" y1="10" x2="104" y2="84" stroke="${A}" stroke-width="1.6"/>
    <circle cx="70" cy="50" r="3.2" fill="${R}"/>
    ${T21(64, 112, "due punti → uno solo", 9, R, "middle", 700)}`);
  /* tre fotogrammi di un tiro a canestro */
  I.canestro21 = s(`<rect width="160" height="120" fill="${C}"/><rect x="0" y="108" width="160" height="12" fill="#d9b98a"/>
    <path d="${P21(90, 30.6, 0.009, 10, 140)}" fill="none" stroke="${A}" stroke-width="1.4" stroke-dasharray="3 3"/>
    ${[30, 70, 110].map((x, j) => { const y = 30.6 + 0.009 * (x - 90) * (x - 90); return `<rect x="${x - 11}" y="${(y - 9).toFixed(1)}" width="22" height="18" fill="none" stroke="${K}" stroke-width="0.8"/><circle cx="${x}" cy="${y.toFixed(1)}" r="4" fill="${A}"/>${T21(x, (y + 18).toFixed(1), j + 1, 7, K)}`; }).join("")}
    <rect x="150" y="36" width="3" height="72" fill="${K}"/><rect x="136" y="53" width="15" height="2" fill="${R}"/>`);
  /* revisione: scala unica (20 px = 1 m in orizzontale dal tiratore in x = 10, 18 px = 1 m in verticale), fotogrammi in x = 1, 3, 5 m e canestro a 6,5 m e 3,05 m, come nel testo; prima il terzo fotogramma stava sul canestro */
  /* la parabola di sicurezza */
  I.sicurezza21 = s(`<rect width="160" height="120" fill="${C}"/><rect x="0" y="108" width="160" height="12" fill="#cfe3c4"/>
    ${[0.6, 1, 1.6, 2.6, 4].map(m => { let d = ""; for (let i = 0; i <= 40; i++) { const x = 150 * i / 40, y = m * x - 0.0028 * (1 + m * m) * x * x; if (y < -1) break; d += (i ? " L" : "M") + (10 + x).toFixed(1) + " " + (108 - y).toFixed(1); } return `<path d="${d}" fill="none" stroke="#5f8fd0" stroke-width="1.1"/>`; }).join("")}
    <path d="${(() => { let d = ""; for (let i = 0; i <= 40; i++) { const x = 160 * i / 40, y = 1 / (4 * 0.0028) - 0.0028 * x * x; d += (i ? " L" : "M") + (10 + x).toFixed(1) + " " + (108 - y).toFixed(1); } return d; })()}" fill="none" stroke="${R}" stroke-width="2"/>
    <rect x="4" y="100" width="12" height="8" fill="${K}"/>${T21(120, 22, "sicurezza", 9, R, "middle", 700)}`);
  /* la proprietà di riflessione */
  I.riflessione21 = s(`<rect width="160" height="120" fill="${C}"/>
    <path d="${(() => { let d = ""; for (let i = 0; i <= 40; i++) { const y = -52 + 104 * i / 40, x = 18 + y * y / 80; d += (i ? " L" : "M") + x.toFixed(1) + " " + (60 + y).toFixed(1); } return d; })()}" fill="none" stroke="${K}" stroke-width="3"/>
    ${[-44, -28, -14, 14, 28, 44].map(y => { const x = 18 + y * y / 80; return `<line x1="156" y1="${60 + y}" x2="${x.toFixed(1)}" y2="${60 + y}" stroke="${G}" stroke-width="1.2"/><line x1="${x.toFixed(1)}" y1="${60 + y}" x2="38" y2="60" stroke="${A}" stroke-width="1.2"/>`; }).join("")}
    <circle cx="38" cy="60" r="3.5" fill="${R}"/>${T21(44, 74, "F", 10, R, "start", 700)}
    <rect x="128" y="48" width="22" height="24" rx="3" fill="${B}"/><path d="M128 52 l-8 -4 v24 l8 -4 z" fill="${B}"/>`);
  /* il palinsesto */
  I.palinsesto21 = s(`<rect width="160" height="120" fill="${C}"/><rect x="30" y="8" width="100" height="104" fill="#efe2c4" stroke="#9c7a4a" stroke-width="1.5"/>
    ${[...Array(9)].map((_, j) => `<line x1="40" y1="${22 + j * 10}" x2="${118 - (j % 3) * 8}" y2="${22 + j * 10}" stroke="#6d5332" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="${4 + (j % 4)} 2"/>`).join("")}
    <g transform="rotate(90 80 60)" opacity=".45">${[...Array(8)].map((_, j) => `<line x1="34" y1="${26 + j * 10}" x2="${120 - (j % 2) * 10}" y2="${26 + j * 10}" stroke="${P}" stroke-width="1" stroke-dasharray="2 1.5"/>`).join("")}
    <path d="M70 92 Q80 52 90 92" fill="none" stroke="${P}" stroke-width="1.4"/><line x1="70" y1="92" x2="90" y2="92" stroke="${P}" stroke-width="1.2"/></g>`);
  /* ==== FINE CAPITOLO 21 ==== */
  /* ==== CAPITOLO 22 ==== */
  const T22 = (x, y, t, sz, col, an, w) => `<text x="${x}" y="${y}" font-size="${sz || 9}" text-anchor="${an || "middle"}" fill="${col || K}" font-family="serif" font-weight="${w || 400}">${t}</text>`;
  const I22 = t => `<tspan font-style="italic">${t}</tspan>`;
  /* il cerchio di Apollonio: A, B e i punti con PA = 2PB */
  I.apollonio22 = s(`<rect width="160" height="120" fill="${C}"/><line x1="10" y1="70" x2="150" y2="70" stroke="#8a8577" stroke-width="0.8"/>
    <circle cx="104" cy="70" r="39" fill="#dbe6f7" fill-opacity=".5" stroke="${B}" stroke-width="1.8"/>
    <circle cx="26" cy="70" r="3" fill="${R}"/><circle cx="84.5" cy="70" r="3" fill="${R}"/>
    ${T22(26, 84, "A", 10, R, "middle", 700)}${T22(84.5, 84, "B", 10, R, "middle", 700)}
    <line x1="26" y1="70" x2="97.2" y2="31.6" stroke="${A}" stroke-width="1.3"/><line x1="84.5" y1="70" x2="97.2" y2="31.6" stroke="${V}" stroke-width="1.3"/>
    <circle cx="97.2" cy="31.6" r="3" fill="${K}"/>${T22(101, 27, "P", 10, K, "start", 700)}
    ${T22(42, 18, "PA = 2 · PB", 11, K, "middle", 700)}`);
  /* i pixel di una circonferenza */
  I.pixel22 = s(`<rect width="160" height="120" fill="${C}"/>${(() => {
    let t = ""; const cx = 80, cy = 60, u = 8, r = 5.2;
    for (let i = -7; i <= 6; i++) for (let j = -7; j <= 6; j++) {
      const x = i + .5, y = j + .5, v = x * x + y * y - r * r, on = Math.abs(v) < r;
      t += `<rect x="${cx + i * u}" y="${cy + j * u}" width="${u}" height="${u}" fill="${on ? B : (v < 0 ? "#dbe6f7" : "#fff")}" stroke="#d8d2c4" stroke-width="0.5"/>`;
    }
    return t + `<circle cx="${cx}" cy="${cy}" r="${r * u}" fill="none" stroke="${R}" stroke-width="1.2"/>`;
  })()}${T22(80, 9, I22("x") + "² + " + I22("y") + "² − " + I22("r") + "² &lt; 0 dentro", 8.5, K)}${T22(80, 117, "&gt; 0 fuori", 8.5, K)}`);
  /* il lancio del martello: la sfera parte lungo la tangente */
  I.fionda22 = s(`<rect width="160" height="120" fill="${C}"/><circle cx="62" cy="64" r="38" fill="none" stroke="${B}" stroke-width="1.4" stroke-dasharray="4 3"/>
    <circle cx="62" cy="64" r="4" fill="${K}"/><line x1="62" y1="64" x2="88.9" y2="37.1" stroke="${K}" stroke-width="1.6"/>
    <circle cx="88.9" cy="37.1" r="6" fill="#8a8577" stroke="${K}" stroke-width="1"/>
    <line x1="88.9" y1="37.1" x2="140" y2="88.2" stroke="${R}" stroke-width="2"/><polygon points="146,94.2 136.5,90.4 142.2,84.7" fill="${R}"/>
    <path d="M84.2 42.5 l5.3 5.3 l5.3 -5.3" fill="none" stroke="${K}" stroke-width="0.9"/>
    ${T22(136, 104, "tangente", 9, R, "end", 700)}${T22(64, 80, "raggio", 8.5, K, "start")}`);
  /* corda e freccia di una curva stradale */
  I.curva22 = s(`<rect width="160" height="120" fill="${C}"/><path d="M8 92 A120 120 0 0 1 152 92" fill="none" stroke="#8a8577" stroke-width="14"/>
    <path d="M8 92 A120 120 0 0 1 152 92" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="6 5"/>
    <line x1="20" y1="78" x2="140" y2="78" stroke="${B}" stroke-width="1.6"/><circle cx="20" cy="78" r="2.6" fill="${B}"/><circle cx="140" cy="78" r="2.6" fill="${B}"/>
    <line x1="80" y1="78" x2="80" y2="58" stroke="${R}" stroke-width="1.8"/>
    ${T22(20, 92, "A", 9, B, "middle", 700)}${T22(140, 92, "B", 9, B, "middle", 700)}${T22(52, 74, I22("c"), 10, B, "middle", 700)}${T22(86, 71, I22("f"), 10, R, "start", 700)}
    ${T22(80, 112, I22("r") + " = (" + I22("c") + "² + 4" + I22("f") + "²) : (8" + I22("f") + ")", 9.5, K, "middle", 700)}`);
  /* le eclissi: due dischi */
  I.eclissi22 = s(`<rect width="160" height="120" fill="#1c2333"/>
    ${[[30, "parziale", 12], [80, "totale", 0], [130, "anulare", 0]].map(([x, t, dx], k) => `<circle cx="${x}" cy="54" r="17" fill="${G}"/>` +
      `<circle cx="${x + dx}" cy="${54 - (k === 0 ? 8 : 0)}" r="${k === 2 ? 13.5 : 18}" fill="#2f3646" stroke="${k === 1 ? "#f6e7a6" : "none"}" stroke-width="${k === 1 ? 2.5 : 0}"/>` +
      `<text x="${x}" y="96" font-size="10" text-anchor="middle" fill="#f6efe0" font-family="serif">${t}</text>`).join("")}`);
  /* i cerchi nell'acqua */
  I.stagno22 = s(`<rect width="160" height="120" fill="#cfe2ee"/>
    ${[8, 18, 28, 38].map(r => `<circle cx="58" cy="62" r="${r}" fill="none" stroke="${B}" stroke-width="${2.2 - r / 30}" stroke-opacity="${1 - r / 60}"/>`).join("")}
    ${[8, 18, 28, 38].map(r => `<circle cx="102" cy="62" r="${r}" fill="none" stroke="${V}" stroke-width="${2.2 - r / 30}" stroke-opacity="${1 - r / 60}"/>`).join("")}
    <line x1="80" y1="8" x2="80" y2="116" stroke="${R}" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="58" cy="62" r="2.5" fill="${K}"/><circle cx="102" cy="62" r="2.5" fill="${K}"/>`);
  /* l'arco a tutto sesto */
  I.arco22 = s(`<rect width="160" height="120" fill="${C}"/><rect x="14" y="28" width="132" height="84" fill="#e0cfae" stroke="#9c7a4a" stroke-width="1.2"/>
    ${[...Array(9)].map((_, k) => { const a = Math.PI * k / 8, a2 = Math.PI * (k + 1) / 8, R1 = 44, R2 = 58, cx = 80, cy = 104;
      const p = (rr, t) => `${(cx - rr * Math.cos(t)).toFixed(1)},${(cy - rr * Math.sin(t)).toFixed(1)}`;
      return k < 8 ? `<polygon points="${p(R1, a)} ${p(R2, a)} ${p(R2, a2)} ${p(R1, a2)}" fill="${k === 3 || k === 4 ? "#cdb68a" : "#d9c39a"}" stroke="#8a6a3c" stroke-width="1"/>` : ""; }).join("")}
    <path d="M36 104 A44 44 0 0 1 124 104 Z" fill="${C}" stroke="${B}" stroke-width="1.6"/>
    <rect x="65.3" y="63" width="29.4" height="41" fill="#fff" stroke="${R}" stroke-width="1.4"/>${T22(80, 86, "furgone", 7, R)}
    <line x1="36" y1="104" x2="124" y2="104" stroke="${K}" stroke-width="1"/>${T22(80, 116, "6 m", 9, K, "middle", 700)}`);
  /* le celle esagonali della rete dei telefoni */
  I.celle22 = s(`<rect width="160" height="120" fill="${C}"/>${(() => {
    let t = ""; const l = 15, h = l * Math.sqrt(3);
    const centri = [[80, 60], [80, 60 - h], [80, 60 + h], [80 + 1.5 * l, 60 - h / 2], [80 + 1.5 * l, 60 + h / 2], [80 - 1.5 * l, 60 - h / 2], [80 - 1.5 * l, 60 + h / 2]];
    centri.forEach(([x, y], k) => {
      t += `<circle cx="${x}" cy="${y}" r="${l}" fill="${k === 0 ? "#dbe6f7" : "none"}" fill-opacity=".7" stroke="${B}" stroke-width="0.8" stroke-dasharray="3 2"/>`;
      t += `<polygon points="${[0, 1, 2, 3, 4, 5].map(i => `${(x + l * Math.cos(Math.PI / 3 * i)).toFixed(1)},${(y + l * Math.sin(Math.PI / 3 * i)).toFixed(1)}`).join(" ")}" fill="none" stroke="${A}" stroke-width="1.3"/>`;
      t += `<circle cx="${x}" cy="${y}" r="2" fill="${K}"/>`;
    });
    return t;
  })()}`);
  /* ==== FINE CAPITOLO 22 ==== */
  /* ==== CAPITOLO 23 ==== */
  const T23 = (x, y, t, sz, col, an, w) => `<text x="${x}" y="${y}" font-size="${sz || 9}" text-anchor="${an || "middle"}" fill="${col || K}" font-family="serif" font-weight="${w || 400}">${t}</text>`;
  const I23 = t => `<tspan font-style="italic">${t}</tspan>`;
  const P23 = (pts) => pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const arco23 = (cx, cy, a, b, t0, t1, n) => { const out = []; for (let k = 0; k <= n; k++) { const t = (t0 + (t1 - t0) * k / n) * Math.PI / 180; out.push([cx + a * Math.cos(t), cy - b * Math.sin(t)]); } return out; };
  /* il metodo della striscia di carta: A sull'asse x, B sull'asse y, P descrive un quarto di ellisse */
  I.striscia23 = s(`<rect width="160" height="120" fill="${C}"/>
    <line x1="25" y1="112" x2="25" y2="8" stroke="${K}" stroke-width="1"/><line x1="16" y1="100" x2="150" y2="100" stroke="${K}" stroke-width="1"/>
    <polyline points="${P23(arco23(25, 100, 60, 30, 0, 90, 40))}" fill="none" stroke="${B}" stroke-width="1.6" stroke-dasharray="3 2.5"/>
    ${(() => { const f = 50 * Math.PI / 180, A_ = [25 + 90 * Math.cos(f), 100], B_ = [25, 100 - 90 * Math.sin(f)], P_ = [25 + 60 * Math.cos(f), 100 - 30 * Math.sin(f)];
      return `<line x1="${A_[0].toFixed(1)}" y1="${A_[1]}" x2="${B_[0]}" y2="${B_[1].toFixed(1)}" stroke="#d9c39a" stroke-width="7" stroke-linecap="round"/>
      <line x1="${A_[0].toFixed(1)}" y1="${A_[1]}" x2="${B_[0]}" y2="${B_[1].toFixed(1)}" stroke="${A}" stroke-width="1.2"/>
      <circle cx="${A_[0].toFixed(1)}" cy="${A_[1]}" r="3" fill="${K}"/><circle cx="${B_[0]}" cy="${B_[1].toFixed(1)}" r="3" fill="${K}"/><circle cx="${P_[0].toFixed(1)}" cy="${P_[1].toFixed(1)}" r="3.4" fill="${R}"/>
      ${T23(A_[0] + 3, 112, "A", 10, K, "middle", 700)}${T23(15, B_[1] + 3, "B", 10, K, "middle", 700)}${T23(P_[0] + 8, P_[1] - 3, "P", 10, R, "start", 700)}
      ${T23((A_[0] + P_[0]) / 2 + 9, (A_[1] + P_[1]) / 2 - 3, I23("b"), 10, A, "start", 700)}${T23((B_[0] + P_[0]) / 2 + 7, (B_[1] + P_[1]) / 2 - 2, I23("a"), 10, A, "start", 700)}`; })()}
    ${T23(150, 112, I23("x"), 10, K, "end")}${T23(31, 12, I23("y"), 10, K, "start")}`);
  /* orbite: quasi circolari (Terra, Marte) e molto allungata (cometa), con il Sole in un fuoco */
  I.orbite23 = s(`<rect width="160" height="120" fill="#1c2333"/>
    ${[...Array(18)].map((_, k) => `<circle cx="${(k * 37) % 157 + 2}" cy="${(k * 53) % 113 + 4}" r="0.7" fill="#f6efe0"/>`).join("")}
    <ellipse cx="96.3" cy="58" rx="58" ry="14.1" fill="none" stroke="#9fc3e8" stroke-width="1.2" stroke-dasharray="3 2"/>
    <circle cx="40.3" cy="58" r="18" fill="none" stroke="#7fb0e0" stroke-width="1.3"/><circle cx="42.4" cy="58" r="27" fill="none" stroke="#e0866a" stroke-width="1.3"/>
    <circle cx="40" cy="58" r="5" fill="${G}"/><circle cx="58.3" cy="58" r="2.4" fill="#7fb0e0"/><circle cx="69.4" cy="58" r="2" fill="#e0866a"/><circle cx="154" cy="58" r="1.8" fill="#f6efe0"/>
    ${T23(40, 102, "Terra " + I23("e") + " ≈ 0,017", 8, "#7fb0e0", "start")}${T23(40, 112, "Marte " + I23("e") + " ≈ 0,093", 8, "#e0866a", "start")}${T23(156, 18, "cometa " + I23("e") + " ≈ 0,97", 8, "#9fc3e8", "end")}
    ${T23(40, 47, "Sole", 7, G, "middle", 700)}`);
  /* l'orbita di trasferimento: mezza ellisse tangente all'orbita bassa e a quella alta */
  I.hohmann23 = s(`<rect width="160" height="120" fill="#1c2333"/>
    <circle cx="55" cy="60" r="20" fill="none" stroke="#7fb0e0" stroke-width="1.2" stroke-dasharray="3 2"/>
    <circle cx="55" cy="60" r="48" fill="none" stroke="#7fb0e0" stroke-width="1.2" stroke-dasharray="3 2"/>
    <polyline points="${P23(arco23(41, 60, 34, 30.98, 0, 180, 40))}" fill="none" stroke="${A}" stroke-width="2"/>
    <circle cx="55" cy="60" r="7" fill="${B}"/><circle cx="75" cy="60" r="2.6" fill="#f6efe0"/><circle cx="7" cy="60" r="2.6" fill="#f6efe0"/>
    <path d="M75 60 l4 -6 l2 2 z" fill="${G}"/><path d="M7 60 l-3 6 l-2 -2 z" fill="${G}"/>
    ${T23(55, 74, "Terra", 7, "#f6efe0")}${T23(108, 64, "orbita bassa", 7.5, "#9fc3e8", "start")}${T23(108, 100, "orbita alta", 7.5, "#9fc3e8", "start")}${T23(108, 22, "ellisse di", 7.5, A, "start", 700)}${T23(108, 31, "trasferimento", 7.5, A, "start", 700)}`);
  /* il perimetro dell'ellisse: un poligono inscritto lo approssima */
  I.perimetro23 = s(`<rect width="160" height="120" fill="${C}"/>
    <ellipse cx="80" cy="58" rx="60" ry="36" fill="#dbe6f7" fill-opacity=".5" stroke="${B}" stroke-width="1.8"/>
    <polygon points="${P23(arco23(80, 58, 60, 36, 0, 360, 12).slice(0, 12))}" fill="none" stroke="${A}" stroke-width="1.1"/>
    ${arco23(80, 58, 60, 36, 0, 360, 12).slice(0, 12).map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="1.8" fill="${A}"/>`).join("")}
    <line x1="80" y1="58" x2="140" y2="58" stroke="${K}" stroke-width="1" stroke-dasharray="3 2"/><line x1="80" y1="58" x2="80" y2="22" stroke="${K}" stroke-width="1" stroke-dasharray="3 2"/>
    ${T23(110, 68, I23("a") + " = 5", 9, K)}${T23(84, 42, I23("b") + " = 3", 9, K, "start")}${T23(80, 110, "perimetro ≈ 25,527", 10, K, "middle", 700)}`);
  /* l'ombra di un disco con i raggi del Sole paralleli */
  I.ombra23 = s(`<rect width="160" height="120" fill="#eef3f8"/>
    <rect x="0" y="92" width="160" height="28" fill="#d9cfbd"/>
    ${[0, 1, 2, 3, 4, 5].map(k => `<line x1="${10 + k * 16}" y1="0" x2="${58 + k * 16}" y2="104" stroke="${G}" stroke-width="0.9" stroke-dasharray="4 3"/>`).join("")}
    <ellipse cx="100" cy="104" rx="38" ry="7" fill="#8a8577" fill-opacity=".75"/>
    <g transform="translate(62 42) rotate(-25)"><ellipse cx="0" cy="0" rx="30" ry="8" fill="#f6efe0" stroke="${B}" stroke-width="1.6"/></g>
    <circle cx="16" cy="12" r="9" fill="${G}"/>
    ${T23(96, 30, "disco", 8, B, "start")}${T23(100, 117, "ombra", 8, K)}`);
  /* ovale a quattro centri (archi di circonferenza) ed ellisse a confronto */
  I.ovale23 = s(`<rect width="160" height="120" fill="${C}"/>${(() => {
    const cx = 80, cy = 56, u = 2.3, X_ = x => cx + x * u, Y_ = y => cy - y * u;
    const p = (x, y) => `${X_(x).toFixed(1)} ${Y_(y).toFixed(1)}`;
    const R0 = 33.571, r0 = 6, jx = 29.223, jy = 2.953;   /* archi grandi di centro (0; ±13,571), piccoli di centro (±24; 0) */
    const ov = `M${p(-jx, jy)} A${R0 * u} ${R0 * u} 0 0 1 ${p(jx, jy)} A${r0 * u} ${r0 * u} 0 0 1 ${p(jx, -jy)} A${R0 * u} ${R0 * u} 0 0 1 ${p(-jx, -jy)} A${r0 * u} ${r0 * u} 0 0 1 ${p(-jx, jy)} Z`;
    return `<path d="${ov}" fill="#e0cfae" fill-opacity=".45" stroke="#8a6a3c" stroke-width="2.4"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${30 * u}" ry="${20 * u}" fill="none" stroke="${B}" stroke-width="1.6"/>
      ${[[-24, 0], [24, 0], [0, 13.571], [0, -13.571]].map(c => `<circle cx="${X_(c[0])}" cy="${Y_(c[1])}" r="2" fill="${R}"/>`).join("")}
      <line x1="${X_(0)}" y1="${Y_(-13.571)}" x2="${X_(jx)}" y2="${Y_(jy)}" stroke="${R}" stroke-width="0.7" stroke-dasharray="2 2"/>
      <line x1="${X_(0)}" y1="${Y_(-13.571)}" x2="${X_(-jx)}" y2="${Y_(jy)}" stroke="${R}" stroke-width="0.7" stroke-dasharray="2 2"/>`;
  })()}${T23(80, 116, "ovale (bruno) ed ellisse (blu)", 8.5, K)}`);
  /* il litotritore: mezzo ellissoide che riflette le onde da un fuoco all'altro */
  I.litotritore23 = s(`<rect width="160" height="120" fill="${C}"/>${(() => {
    const cx = 80, cy = 60, a = 70, b = 40, c = Math.sqrt(a * a - b * b), F1 = [cx - c, cy], F2 = [cx + c, cy];
    let t = `<polyline points="${P23(arco23(cx, cy, a, b, 100, 260, 40))}" fill="none" stroke="#8a8577" stroke-width="5"/>`;
    for (let g = 110; g <= 250; g += 20) { const r = g * Math.PI / 180, P_ = [cx + a * Math.cos(r), cy - b * Math.sin(r)];
      t += `<line x1="${F1[0].toFixed(1)}" y1="${F1[1]}" x2="${P_[0].toFixed(1)}" y2="${P_[1].toFixed(1)}" stroke="${A}" stroke-width="0.8"/><line x1="${P_[0].toFixed(1)}" y1="${P_[1].toFixed(1)}" x2="${F2[0].toFixed(1)}" y2="${F2[1]}" stroke="${A}" stroke-width="0.8"/>`; }
    t += `<polyline points="${P23(arco23(cx, cy, a, b, 260, 460, 40))}" fill="none" stroke="${B}" stroke-width="0.8" stroke-dasharray="3 2"/>`;
    t += `<circle cx="${F1[0].toFixed(1)}" cy="${F1[1]}" r="3.5" fill="${G}" stroke="${R}" stroke-width="1"/><circle cx="${F2[0].toFixed(1)}" cy="${F2[1]}" r="3.5" fill="#6b5a45"/>`;
    return t + T23(F1[0] + 4, 112, "onda d'urto", 7.5, R, "start") + T23(F2[0] - 2, 76, "calcolo", 7.5, K, "end");
  })()}`);
  /* ==== FINE CAPITOLO 23 ==== */
  /* ==== CAPITOLO 24 ==== */
  /* un'abat-jour vicino al muro: i bordi delle due macchie di luce sono i rami di un'iperbole */
  I.lampada24 = s(`<rect width="160" height="120" fill="#ece6d6"/><path d="M4.0 -80.0 L4.0 -18.6 L6.5 -16.0 L9.1 -13.3 L11.6 -10.7 L14.1 -8.1 L16.7 -5.4 L19.2 -2.8 L21.7 -0.2 L24.3 2.4 L26.8 5.0 L29.3 7.6 L31.9 10.2 L34.4 12.8 L36.9 15.4 L39.5 17.9 L42.0 20.4 L44.5 22.9 L47.1 25.4 L49.6 27.8 L52.1 30.2 L54.7 32.6 L57.2 34.9 L59.7 37.1 L62.3 39.2 L64.8 41.2 L67.3 43.1 L69.9 44.7 L72.4 46.1 L74.9 47.1 L77.5 47.8 L80.0 48.0 L82.5 47.8 L85.1 47.1 L87.6 46.1 L90.1 44.7 L92.7 43.1 L95.2 41.2 L97.7 39.2 L100.3 37.1 L102.8 34.9 L105.3 32.6 L107.9 30.2 L110.4 27.8 L112.9 25.4 L115.5 22.9 L118.0 20.4 L120.5 17.9 L123.1 15.4 L125.6 12.8 L128.1 10.2 L130.7 7.6 L133.2 5.0 L135.7 2.4 L138.3 -0.2 L140.8 -2.8 L143.3 -5.4 L145.9 -8.1 L148.4 -10.7 L150.9 -13.3 L153.5 -16.0 L156.0 -18.6 L156.0 -80.0 Z" fill="#fbe9a6"/><path d="M4.0 200.0 L4.0 146.6 L6.5 144.0 L9.1 141.3 L11.6 138.7 L14.1 136.1 L16.7 133.4 L19.2 130.8 L21.7 128.2 L24.3 125.6 L26.8 123.0 L29.3 120.4 L31.9 117.8 L34.4 115.2 L36.9 112.6 L39.5 110.1 L42.0 107.6 L44.5 105.1 L47.1 102.6 L49.6 100.2 L52.1 97.8 L54.7 95.4 L57.2 93.1 L59.7 90.9 L62.3 88.8 L64.8 86.8 L67.3 84.9 L69.9 83.3 L72.4 81.9 L74.9 80.9 L77.5 80.2 L80.0 80.0 L82.5 80.2 L85.1 80.9 L87.6 81.9 L90.1 83.3 L92.7 84.9 L95.2 86.8 L97.7 88.8 L100.3 90.9 L102.8 93.1 L105.3 95.4 L107.9 97.8 L110.4 100.2 L112.9 102.6 L115.5 105.1 L118.0 107.6 L120.5 110.1 L123.1 112.6 L125.6 115.2 L128.1 117.8 L130.7 120.4 L133.2 123.0 L135.7 125.6 L138.3 128.2 L140.8 130.8 L143.3 133.4 L145.9 136.1 L148.4 138.7 L150.9 141.3 L153.5 144.0 L156.0 146.6 L156.0 200.0 Z" fill="#fbe9a6"/><path d="M4.0 -18.6 L6.5 -16.0 L9.1 -13.3 L11.6 -10.7 L14.1 -8.1 L16.7 -5.4 L19.2 -2.8 L21.7 -0.2 L24.3 2.4 L26.8 5.0 L29.3 7.6 L31.9 10.2 L34.4 12.8 L36.9 15.4 L39.5 17.9 L42.0 20.4 L44.5 22.9 L47.1 25.4 L49.6 27.8 L52.1 30.2 L54.7 32.6 L57.2 34.9 L59.7 37.1 L62.3 39.2 L64.8 41.2 L67.3 43.1 L69.9 44.7 L72.4 46.1 L74.9 47.1 L77.5 47.8 L80.0 48.0 L82.5 47.8 L85.1 47.1 L87.6 46.1 L90.1 44.7 L92.7 43.1 L95.2 41.2 L97.7 39.2 L100.3 37.1 L102.8 34.9 L105.3 32.6 L107.9 30.2 L110.4 27.8 L112.9 25.4 L115.5 22.9 L118.0 20.4 L120.5 17.9 L123.1 15.4 L125.6 12.8 L128.1 10.2 L130.7 7.6 L133.2 5.0 L135.7 2.4 L138.3 -0.2 L140.8 -2.8 L143.3 -5.4 L145.9 -8.1 L148.4 -10.7 L150.9 -13.3 L153.5 -16.0 L156.0 -18.6" fill="none" stroke="${B}" stroke-width="1.6"/><path d="M4.0 146.6 L6.5 144.0 L9.1 141.3 L11.6 138.7 L14.1 136.1 L16.7 133.4 L19.2 130.8 L21.7 128.2 L24.3 125.6 L26.8 123.0 L29.3 120.4 L31.9 117.8 L34.4 115.2 L36.9 112.6 L39.5 110.1 L42.0 107.6 L44.5 105.1 L47.1 102.6 L49.6 100.2 L52.1 97.8 L54.7 95.4 L57.2 93.1 L59.7 90.9 L62.3 88.8 L64.8 86.8 L67.3 84.9 L69.9 83.3 L72.4 81.9 L74.9 80.9 L77.5 80.2 L80.0 80.0 L82.5 80.2 L85.1 80.9 L87.6 81.9 L90.1 83.3 L92.7 84.9 L95.2 86.8 L97.7 88.8 L100.3 90.9 L102.8 93.1 L105.3 95.4 L107.9 97.8 L110.4 100.2 L112.9 102.6 L115.5 105.1 L118.0 107.6 L120.5 110.1 L123.1 112.6 L125.6 115.2 L128.1 117.8 L130.7 120.4 L133.2 123.0 L135.7 125.6 L138.3 128.2 L140.8 130.8 L143.3 133.4 L145.9 136.1 L148.4 138.7 L150.9 141.3 L153.5 144.0 L156.0 146.6" fill="none" stroke="${B}" stroke-width="1.6"/><rect x="66" y="50" width="28" height="28" fill="${A}" stroke="${K}" stroke-width="0.8"/><ellipse cx="80" cy="50" rx="14" ry="3" fill="#e9b07c" stroke="${K}" stroke-width="0.8"/><ellipse cx="80" cy="78" rx="14" ry="3" fill="${A}" stroke="${K}" stroke-width="0.8"/><rect x="78.5" y="81" width="3" height="27" fill="${K}"/><ellipse cx="80" cy="110" rx="16" ry="4" fill="${K}"/><text x="132" y="14" font-size="9" text-anchor="middle" fill="#8a6a10" font-family="serif" font-weight="400">luce</text><text x="132" y="112" font-size="9" text-anchor="middle" fill="#8a6a10" font-family="serif" font-weight="400">luce</text>`);
  /* l'orbita iperbolica di ʻOumuamua: il Sole in un fuoco, gli asintoti tratteggiati */
  I.oumuamua24 = s(`<rect width="160" height="120" fill="#141c33"/><circle cx="12" cy="14" r="0.7" fill="#fff"/><circle cx="30" cy="96" r="0.7" fill="#fff"/><circle cx="48" cy="30" r="0.7" fill="#fff"/><circle cx="140" cy="18" r="0.7" fill="#fff"/><circle cx="150" cy="100" r="0.7" fill="#fff"/><circle cx="20" cy="60" r="0.7" fill="#fff"/><circle cx="118" cy="108" r="0.7" fill="#fff"/><circle cx="100" cy="10" r="0.7" fill="#fff"/><circle cx="60" cy="112" r="0.7" fill="#fff"/><circle cx="8" cy="110" r="0.7" fill="#fff"/><line x1="-34.0" y1="20.2" x2="116.0" y2="119.7" stroke="${P}" stroke-width="0.9" stroke-dasharray="3 2"/><line x1="-34.0" y1="99.8" x2="116.0" y2="0.3" stroke="${P}" stroke-width="0.9" stroke-dasharray="3 2"/><path d="M126.7 2.0 L124.2 3.9 L121.7 5.9 L119.2 7.8 L116.8 9.7 L114.4 11.7 L112.0 13.6 L109.6 15.5 L107.3 17.5 L105.0 19.4 L102.8 21.3 L100.6 23.3 L98.5 25.2 L96.4 27.1 L94.4 29.1 L92.4 31.0 L90.5 32.9 L88.7 34.9 L87.0 36.8 L85.4 38.7 L83.9 40.7 L82.5 42.6 L81.2 44.5 L80.0 46.5 L79.0 48.4 L78.1 50.3 L77.3 52.3 L76.8 54.2 L76.3 56.1 L76.1 58.1 L76.0 60.0 L76.1 61.9 L76.3 63.9 L76.8 65.8 L77.3 67.7 L78.1 69.7 L79.0 71.6 L80.0 73.5 L81.2 75.5 L82.5 77.4 L83.9 79.3 L85.4 81.3 L87.0 83.2 L88.7 85.1 L90.5 87.1 L92.4 89.0 L94.4 90.9 L96.4 92.9 L98.5 94.8 L100.6 96.7 L102.8 98.7 L105.0 100.6 L107.3 102.5 L109.6 104.5 L112.0 106.4 L114.4 108.3 L116.8 110.3 L119.2 112.2 L121.7 114.1 L124.2 116.1 L126.7 118.0" fill="none" stroke="#9cc0ff" stroke-width="1.6"/><circle cx="86.0" cy="60.0" r="4.5" fill="${G}"/><circle cx="86.0" cy="60.0" r="7" fill="none" stroke="${G}" stroke-width="0.6" opacity="0.6"/><ellipse cx="107.3" cy="17.5" rx="5" ry="1.6" transform="rotate(35 107.3 17.5)" fill="#c9a27a"/><text x="90.0" y="78.0" font-size="9" text-anchor="start" fill="${G}" font-family="serif" font-weight="400">Sole</text><text x="30" y="114" font-size="10" text-anchor="middle" fill="#fff" font-family="serif" font-weight="700">e ≈ 1,2</text>`);
  /* il telescopio di Cassegrain: la luce va verso il fuoco F₁, lo specchio iperbolico la rimanda all'altro fuoco F₂ */
  I.cassegrain24 = s(`<rect width="160" height="120" fill="${C}"/><line x1="4" y1="60" x2="156" y2="60" stroke="#bdb4a2" stroke-width="0.6" stroke-dasharray="3 2"/><line x1="6" y1="30" x2="136.8" y2="30" stroke="${R}" stroke-width="1"/><line x1="136.8" y1="30" x2="81.5" y2="54.8" stroke="${R}" stroke-width="1"/><line x1="81.5" y1="54.8" x2="150" y2="60" stroke="${R}" stroke-width="1" stroke-dasharray="none"/><line x1="6" y1="90" x2="136.8" y2="90" stroke="${R}" stroke-width="1"/><line x1="136.8" y1="90" x2="81.5" y2="65.2" stroke="${R}" stroke-width="1"/><line x1="81.5" y1="65.2" x2="150" y2="60" stroke="${R}" stroke-width="1" stroke-dasharray="none"/><path d="M134.8 22.0 L135.2 23.3 L135.5 24.5 L135.8 25.8 L136.1 27.1 L136.4 28.3 L136.7 29.6 L137.0 30.9 L137.2 32.1 L137.5 33.4 L137.7 34.7 L137.9 35.9 L138.1 37.2 L138.3 38.5 L138.5 39.7 L138.7 41.0 L138.9 42.3 L139.0 43.5 L139.2 44.8 L139.3 46.1 L139.4 47.3 L139.5 48.6 L139.6 49.9 L139.7 51.1 L139.8 52.4 L139.9 53.7" fill="none" stroke="${B}" stroke-width="3"/><path d="M139.9 66.3 L139.8 67.6 L139.7 68.9 L139.6 70.1 L139.5 71.4 L139.4 72.7 L139.3 73.9 L139.2 75.2 L139.0 76.5 L138.9 77.7 L138.7 79.0 L138.5 80.3 L138.3 81.5 L138.1 82.8 L137.9 84.1 L137.7 85.3 L137.5 86.6 L137.2 87.9 L137.0 89.1 L136.7 90.4 L136.4 91.7 L136.1 92.9 L135.8 94.2 L135.5 95.5 L135.2 96.7 L134.8 98.0" fill="none" stroke="${B}" stroke-width="3"/><path d="M80.3 50.0 L80.6 51.0 L80.9 52.0 L81.2 53.0 L81.4 54.0 L81.6 55.0 L81.7 56.0 L81.8 57.0 L81.9 58.0 L82.0 59.0 L82.0 60.0 L82.0 61.0 L81.9 62.0 L81.8 63.0 L81.7 64.0 L81.6 65.0 L81.4 66.0 L81.2 67.0 L80.9 68.0 L80.6 69.0 L80.3 70.0" fill="none" stroke="${V}" stroke-width="3"/><circle cx="70" cy="60" r="2" fill="${K}"/><circle cx="150" cy="60" r="2" fill="${K}"/><text x="70" y="72" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">F₁</text><text x="150" y="72" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">F₂</text><text x="128" y="16" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="400">specchio</text><text x="128" y="25" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="400">principale</text><text x="84" y="44" font-size="8" text-anchor="end" fill="${V}" font-family="serif" font-weight="400">secondario</text>`);
  /* una torre di raffreddamento: il profilo è formato da due archi di iperbole */
  I.torre24 = s(`<rect width="160" height="120" fill="#e4edf4"/><rect y="108" width="160" height="12" fill="${L}"/><ellipse cx="74" cy="10" rx="18" ry="7" fill="#fff"/><ellipse cx="90" cy="7" rx="14" ry="6" fill="#fff"/><ellipse cx="62" cy="6" rx="10" ry="4" fill="#fff"/><clipPath id="ct24"><path d="M40.9 14.0 L41.9 15.6 L42.8 17.1 L43.7 18.7 L44.6 20.3 L45.5 21.8 L46.4 23.4 L47.3 25.0 L48.1 26.5 L48.9 28.1 L49.7 29.7 L50.5 31.2 L51.3 32.8 L52.0 34.4 L52.7 35.9 L53.4 37.5 L54.0 39.1 L54.6 40.6 L55.1 42.2 L55.6 43.8 L56.1 45.3 L56.5 46.9 L56.9 48.5 L57.2 50.0 L57.5 51.6 L57.7 53.2 L57.9 54.7 L58.0 56.3 L58.0 57.9 L58.0 59.4 L57.9 61.0 L57.7 62.6 L57.5 64.1 L57.3 65.7 L57.0 67.3 L56.6 68.8 L56.2 70.4 L55.7 72.0 L55.2 73.5 L54.7 75.1 L54.1 76.7 L53.5 78.2 L52.8 79.8 L52.1 81.4 L51.4 82.9 L50.6 84.5 L49.9 86.1 L49.1 87.6 L48.3 89.2 L47.4 90.8 L46.6 92.3 L45.7 93.9 L44.8 95.5 L43.9 97.0 L43.0 98.6 L42.1 100.2 L41.1 101.7 L40.2 103.3 L39.2 104.9 L38.2 106.4 L37.2 108.0 L122.8 108.0 L121.8 106.4 L120.8 104.9 L119.8 103.3 L118.9 101.7 L117.9 100.2 L117.0 98.6 L116.1 97.0 L115.2 95.5 L114.3 93.9 L113.4 92.3 L112.6 90.8 L111.7 89.2 L110.9 87.6 L110.1 86.1 L109.4 84.5 L108.6 82.9 L107.9 81.4 L107.2 79.8 L106.5 78.2 L105.9 76.7 L105.3 75.1 L104.8 73.5 L104.3 72.0 L103.8 70.4 L103.4 68.8 L103.0 67.3 L102.7 65.7 L102.5 64.1 L102.3 62.6 L102.1 61.0 L102.0 59.4 L102.0 57.9 L102.0 56.3 L102.1 54.7 L102.3 53.2 L102.5 51.6 L102.8 50.0 L103.1 48.5 L103.5 46.9 L103.9 45.3 L104.4 43.8 L104.9 42.2 L105.4 40.6 L106.0 39.1 L106.6 37.5 L107.3 35.9 L108.0 34.4 L108.7 32.8 L109.5 31.2 L110.3 29.7 L111.1 28.1 L111.9 26.5 L112.7 25.0 L113.6 23.4 L114.5 21.8 L115.4 20.3 L116.3 18.7 L117.2 17.1 L118.1 15.6 L119.1 14.0 Z"/></clipPath><path d="M40.9 14.0 L41.9 15.6 L42.8 17.1 L43.7 18.7 L44.6 20.3 L45.5 21.8 L46.4 23.4 L47.3 25.0 L48.1 26.5 L48.9 28.1 L49.7 29.7 L50.5 31.2 L51.3 32.8 L52.0 34.4 L52.7 35.9 L53.4 37.5 L54.0 39.1 L54.6 40.6 L55.1 42.2 L55.6 43.8 L56.1 45.3 L56.5 46.9 L56.9 48.5 L57.2 50.0 L57.5 51.6 L57.7 53.2 L57.9 54.7 L58.0 56.3 L58.0 57.9 L58.0 59.4 L57.9 61.0 L57.7 62.6 L57.5 64.1 L57.3 65.7 L57.0 67.3 L56.6 68.8 L56.2 70.4 L55.7 72.0 L55.2 73.5 L54.7 75.1 L54.1 76.7 L53.5 78.2 L52.8 79.8 L52.1 81.4 L51.4 82.9 L50.6 84.5 L49.9 86.1 L49.1 87.6 L48.3 89.2 L47.4 90.8 L46.6 92.3 L45.7 93.9 L44.8 95.5 L43.9 97.0 L43.0 98.6 L42.1 100.2 L41.1 101.7 L40.2 103.3 L39.2 104.9 L38.2 106.4 L37.2 108.0 L122.8 108.0 L121.8 106.4 L120.8 104.9 L119.8 103.3 L118.9 101.7 L117.9 100.2 L117.0 98.6 L116.1 97.0 L115.2 95.5 L114.3 93.9 L113.4 92.3 L112.6 90.8 L111.7 89.2 L110.9 87.6 L110.1 86.1 L109.4 84.5 L108.6 82.9 L107.9 81.4 L107.2 79.8 L106.5 78.2 L105.9 76.7 L105.3 75.1 L104.8 73.5 L104.3 72.0 L103.8 70.4 L103.4 68.8 L103.0 67.3 L102.7 65.7 L102.5 64.1 L102.3 62.6 L102.1 61.0 L102.0 59.4 L102.0 57.9 L102.0 56.3 L102.1 54.7 L102.3 53.2 L102.5 51.6 L102.8 50.0 L103.1 48.5 L103.5 46.9 L103.9 45.3 L104.4 43.8 L104.9 42.2 L105.4 40.6 L106.0 39.1 L106.6 37.5 L107.3 35.9 L108.0 34.4 L108.7 32.8 L109.5 31.2 L110.3 29.7 L111.1 28.1 L111.9 26.5 L112.7 25.0 L113.6 23.4 L114.5 21.8 L115.4 20.3 L116.3 18.7 L117.2 17.1 L118.1 15.6 L119.1 14.0 Z" fill="#d6d0c2"/><g clip-path="url(#ct24)"><line x1="47.0" y1="108" x2="73.0" y2="14" stroke="#8f8676" stroke-width="0.5"/><line x1="52.0" y1="108" x2="78.0" y2="14" stroke="#8f8676" stroke-width="0.5"/><line x1="57.0" y1="108" x2="83.0" y2="14" stroke="#8f8676" stroke-width="0.5"/><line x1="62.0" y1="108" x2="88.0" y2="14" stroke="#8f8676" stroke-width="0.5"/><line x1="67.0" y1="108" x2="93.0" y2="14" stroke="#8f8676" stroke-width="0.5"/><line x1="72.0" y1="108" x2="98.0" y2="14" stroke="#8f8676" stroke-width="0.5"/><line x1="77.0" y1="108" x2="103.0" y2="14" stroke="#8f8676" stroke-width="0.5"/><line x1="82.0" y1="108" x2="108.0" y2="14" stroke="#8f8676" stroke-width="0.5"/><line x1="87.0" y1="108" x2="113.0" y2="14" stroke="#8f8676" stroke-width="0.5"/></g><path d="M40.9 14.0 L41.9 15.6 L42.8 17.1 L43.7 18.7 L44.6 20.3 L45.5 21.8 L46.4 23.4 L47.3 25.0 L48.1 26.5 L48.9 28.1 L49.7 29.7 L50.5 31.2 L51.3 32.8 L52.0 34.4 L52.7 35.9 L53.4 37.5 L54.0 39.1 L54.6 40.6 L55.1 42.2 L55.6 43.8 L56.1 45.3 L56.5 46.9 L56.9 48.5 L57.2 50.0 L57.5 51.6 L57.7 53.2 L57.9 54.7 L58.0 56.3 L58.0 57.9 L58.0 59.4 L57.9 61.0 L57.7 62.6 L57.5 64.1 L57.3 65.7 L57.0 67.3 L56.6 68.8 L56.2 70.4 L55.7 72.0 L55.2 73.5 L54.7 75.1 L54.1 76.7 L53.5 78.2 L52.8 79.8 L52.1 81.4 L51.4 82.9 L50.6 84.5 L49.9 86.1 L49.1 87.6 L48.3 89.2 L47.4 90.8 L46.6 92.3 L45.7 93.9 L44.8 95.5 L43.9 97.0 L43.0 98.6 L42.1 100.2 L41.1 101.7 L40.2 103.3 L39.2 104.9 L38.2 106.4 L37.2 108.0" fill="none" stroke="${B}" stroke-width="1.8"/><path d="M119.1 14.0 L118.1 15.6 L117.2 17.1 L116.3 18.7 L115.4 20.3 L114.5 21.8 L113.6 23.4 L112.7 25.0 L111.9 26.5 L111.1 28.1 L110.3 29.7 L109.5 31.2 L108.7 32.8 L108.0 34.4 L107.3 35.9 L106.6 37.5 L106.0 39.1 L105.4 40.6 L104.9 42.2 L104.4 43.8 L103.9 45.3 L103.5 46.9 L103.1 48.5 L102.8 50.0 L102.5 51.6 L102.3 53.2 L102.1 54.7 L102.0 56.3 L102.0 57.9 L102.0 59.4 L102.1 61.0 L102.3 62.6 L102.5 64.1 L102.7 65.7 L103.0 67.3 L103.4 68.8 L103.8 70.4 L104.3 72.0 L104.8 73.5 L105.3 75.1 L105.9 76.7 L106.5 78.2 L107.2 79.8 L107.9 81.4 L108.6 82.9 L109.4 84.5 L110.1 86.1 L110.9 87.6 L111.7 89.2 L112.6 90.8 L113.4 92.3 L114.3 93.9 L115.2 95.5 L116.1 97.0 L117.0 98.6 L117.9 100.2 L118.9 101.7 L119.8 103.3 L120.8 104.9 L121.8 106.4 L122.8 108.0" fill="none" stroke="${B}" stroke-width="1.8"/><line x1="80.0" y1="12" x2="80.0" y2="110" stroke="#8a8577" stroke-width="0.6" stroke-dasharray="3 2"/>`);
  /* il bang supersonico visto dall'alto: l'onda d'urto tocca il terreno lungo un ramo di iperbole */
  I.boom24 = s(`<rect width="160" height="120" fill="#dfe8d2"/><path d="M95.8 4.0 L94.5 5.9 L93.2 7.7 L92.0 9.6 L90.8 11.5 L89.5 13.3 L88.3 15.2 L87.1 17.1 L85.9 18.9 L84.7 20.8 L83.5 22.7 L82.4 24.5 L81.2 26.4 L80.1 28.3 L79.0 30.1 L77.9 32.0 L76.8 33.9 L75.8 35.7 L74.8 37.6 L73.9 39.5 L73.0 41.3 L72.1 43.2 L71.3 45.1 L70.6 46.9 L70.0 48.8 L69.4 50.7 L68.9 52.5 L68.5 54.4 L68.2 56.3 L68.1 58.1 L68.0 60.0 L68.1 61.9 L68.2 63.7 L68.5 65.6 L68.9 67.5 L69.4 69.3 L70.0 71.2 L70.6 73.1 L71.3 74.9 L72.1 76.8 L73.0 78.7 L73.9 80.5 L74.8 82.4 L75.8 84.3 L76.8 86.1 L77.9 88.0 L79.0 89.9 L80.1 91.7 L81.2 93.6 L82.4 95.5 L83.5 97.3 L84.7 99.2 L85.9 101.1 L87.1 102.9 L88.3 104.8 L89.5 106.7 L90.8 108.5 L92.0 110.4 L93.2 112.3 L94.5 114.1 L95.8 116.0" fill="none" stroke="${B}" stroke-width="2"/><ellipse cx="57" cy="60" rx="26" ry="3.6" fill="${K}"/><path d="M46 60 L72 37 L77 37 L71 60 L77 83 L72 83 Z" fill="${K}"/><path d="M76 60 L83 51 L86 51 L84 60 L86 69 L83 69 Z" fill="${K}"/><line x1="30" y1="60" x2="12" y2="60" stroke="${K}" stroke-width="0.9" stroke-dasharray="2 2"/><path d="M7 60 l6 -3 v6 z" fill="${K}"/><text x="28" y="22" font-size="11" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700" font-style="italic">bang!</text><text x="28" y="104" font-size="11" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700" font-style="italic">bang!</text>`);
  /* la chitarra: tasti sempre più vicini; frequenza e lunghezza della corda sono inversamente proporzionali */
  I.chitarra24 = s(`<rect width="160" height="120" fill="${C}"/><rect x="6" y="10" width="150" height="32" fill="#7a5233"/><line x1="18.4" y1="12" x2="18.4" y2="40" stroke="#c9c2b0" stroke-width="1.4"/><line x1="26.4" y1="12" x2="26.4" y2="40" stroke="#c9c2b0" stroke-width="1.4"/><line x1="33.9" y1="12" x2="33.9" y2="40" stroke="#c9c2b0" stroke-width="1.4"/><line x1="40.9" y1="12" x2="40.9" y2="40" stroke="#c9c2b0" stroke-width="1.4"/><line x1="47.6" y1="12" x2="47.6" y2="40" stroke="#c9c2b0" stroke-width="1.4"/><line x1="53.9" y1="12" x2="53.9" y2="40" stroke="#c9c2b0" stroke-width="1.4"/><line x1="59.9" y1="12" x2="59.9" y2="40" stroke="#c9c2b0" stroke-width="1.4"/><line x1="65.5" y1="12" x2="65.5" y2="40" stroke="#c9c2b0" stroke-width="1.4"/><line x1="70.8" y1="12" x2="70.8" y2="40" stroke="#c9c2b0" stroke-width="1.4"/><line x1="75.8" y1="12" x2="75.8" y2="40" stroke="#c9c2b0" stroke-width="1.4"/><line x1="80.5" y1="12" x2="80.5" y2="40" stroke="#c9c2b0" stroke-width="1.4"/><line x1="85.0" y1="12" x2="85.0" y2="40" stroke="#c9c2b0" stroke-width="1.4"/><line x1="89.2" y1="12" x2="89.2" y2="40" stroke="#c9c2b0" stroke-width="1.4"/><line x1="93.2" y1="12" x2="93.2" y2="40" stroke="#c9c2b0" stroke-width="1.4"/><line x1="96.9" y1="12" x2="96.9" y2="40" stroke="#c9c2b0" stroke-width="1.4"/><line x1="6" y1="15" x2="156" y2="15" stroke="#e8e1cf" stroke-width="0.6"/><line x1="6" y1="20" x2="156" y2="20" stroke="#e8e1cf" stroke-width="0.7"/><line x1="6" y1="25" x2="156" y2="25" stroke="#e8e1cf" stroke-width="0.8"/><line x1="6" y1="30" x2="156" y2="30" stroke="#e8e1cf" stroke-width="0.9"/><line x1="6" y1="35" x2="156" y2="35" stroke="#e8e1cf" stroke-width="1.0"/><line x1="6" y1="39" x2="156" y2="39" stroke="#e8e1cf" stroke-width="1.1"/><line x1="40" y1="110" x2="150" y2="110" stroke="${K}" stroke-width="0.9"/><line x1="40" y1="110" x2="40" y2="48" stroke="${K}" stroke-width="0.9"/><path d="M50.0 50.0 L51.7 53.2 L53.3 56.0 L55.0 58.6 L56.7 60.9 L58.3 63.0 L60.0 65.0 L61.7 66.8 L63.3 68.5 L65.0 70.0 L66.7 71.4 L68.3 72.8 L70.0 74.0 L71.7 75.2 L73.3 76.2 L75.0 77.3 L76.7 78.2 L78.3 79.1 L80.0 80.0 L81.7 80.8 L83.3 81.6 L85.0 82.3 L86.7 83.0 L88.3 83.7 L90.0 84.3 L91.7 84.9 L93.3 85.5 L95.0 86.0 L96.7 86.5 L98.3 87.0 L100.0 87.5 L101.7 88.0 L103.3 88.4 L105.0 88.8 L106.7 89.2 L108.3 89.6 L110.0 90.0 L111.7 90.4 L113.3 90.7 L115.0 91.1 L116.7 91.4 L118.3 91.7 L120.0 92.0 L121.7 92.3 L123.3 92.6 L125.0 92.9 L126.7 93.1 L128.3 93.4 L130.0 93.6 L131.7 93.9 L133.3 94.1 L135.0 94.3 L136.7 94.6 L138.3 94.8 L140.0 95.0" fill="none" stroke="${B}" stroke-width="1.8"/><text x="146" y="118" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400" font-style="italic">L</text><text x="34" y="54" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400" font-style="italic">f</text><text x="110" y="70" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="400">f · L = costante</text>`);
  /* la lente convergente: 1/p + 1/q = 1/f; l'immagine si forma a distanza q = fp/(p − f) */
  I.lente24 = s(`<rect width="160" height="120" fill="${C}"/><line x1="4" y1="70" x2="156" y2="70" stroke="#8a8577" stroke-width="0.7"/><path d="M62.0 30 Q71.0 70 62.0 110 Q53.0 70 62.0 30 Z" fill="#cfe1f3" stroke="${B}" stroke-width="1.2"/><line x1="18.0" y1="70.0" x2="18.0" y2="52.0" stroke="${V}" stroke-width="2"/><path d="M18.0 48.0 l-3 5 h6 z" fill="${V}"/><line x1="114.8" y1="70.0" x2="114.8" y2="91.6" stroke="${R}" stroke-width="2"/><path d="M114.8 95.6 l-3 -5 h6 z" fill="${R}"/><line x1="18.0" y1="52.0" x2="62.0" y2="52.0" stroke="${A}" stroke-width="0.9"/><line x1="62.0" y1="52.0" x2="114.8" y2="91.6" stroke="${A}" stroke-width="0.9"/><line x1="18.0" y1="52.0" x2="114.8" y2="91.6" stroke="${A}" stroke-width="0.9"/><circle cx="86.0" cy="70.0" r="1.8" fill="${K}"/><circle cx="38.0" cy="70.0" r="1.8" fill="${K}"/><text x="86.0" y="66.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">F</text><text x="38.0" y="81.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">F</text><line x1="18.0" y1="22" x2="62.0" y2="22" stroke="${K}" stroke-width="0.6"/><text x="40.0" y="18" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400" font-style="italic">p</text><line x1="62.0" y1="22" x2="114.8" y2="22" stroke="${K}" stroke-width="0.6"/><text x="88.4" y="18" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400" font-style="italic">q</text>`);
  /* dove è caduto il fulmine: due rami di iperbole con i fuochi nei sensori si incontrano nel punto di caduta */
  I.fulmine24 = s(`<rect width="160" height="120" fill="#e9eef2"/><path d="M111.0 2.5 L109.6 8.3 L108.3 13.8 L107.0 19.1 L105.8 24.1 L104.7 29.0 L103.7 33.6 L102.8 38.0 L101.9 42.3 L101.1 46.4 L100.3 50.3 L99.6 54.2 L99.0 57.8 L98.4 61.4 L97.9 64.9 L97.4 68.3 L97.0 71.5 L96.6 74.8 L96.3 77.9 L96.1 81.0 L95.9 84.1 L95.7 87.1 L95.6 90.1 L95.5 93.0 L95.5 96.0 L95.5 99.0 L95.6 101.9 L95.7 104.9 L95.9 107.9 L96.1 111.0 L96.3 114.1 L96.6 117.2" fill="none" stroke="${B}" stroke-width="1.6"/><path d="M2.2 38.1 L4.7 39.2 L7.1 40.2 L9.5 41.1 L11.7 42.0 L14.0 42.8 L16.1 43.6 L18.2 44.4 L20.3 45.1 L22.4 45.7 L24.4 46.3 L26.4 46.9 L28.3 47.5 L30.3 48.0 L32.2 48.4 L34.2 48.9 L36.2 49.3 L38.1 49.7 L40.1 50.0 L42.1 50.3 L44.2 50.6 L46.3 50.9 L48.4 51.1 L50.6 51.4 L52.8 51.6 L55.1 51.7 L57.5 51.9 L59.9 52.0 L62.4 52.1 L65.1 52.2 L67.8 52.3 L70.6 52.4 L73.6 52.4 L76.6 52.4 L79.8 52.4 L83.2 52.4 L86.7 52.3 L90.4 52.3 L94.2 52.2 L98.2 52.1 L102.5 51.9 L106.9 51.8 L111.6 51.6 L116.5 51.4 L121.7 51.2 L127.1 50.9 L132.9 50.7 L138.9 50.4 L145.3 50.1 L152.0 49.7" fill="none" stroke="${V}" stroke-width="1.6"/><rect x="21.0" y="93.0" width="6" height="6" fill="${K}"/><rect x="133.0" y="93.0" width="6" height="6" fill="${K}"/><rect x="37.0" y="19.0" width="6" height="6" fill="${K}"/><text x="24.0" y="109.0" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">S₁</text><text x="136.0" y="109.0" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">S₂</text><text x="50.0" y="18.0" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">S₃</text><path d="M102.0 26.0 l-7 14 h6 l-5 12 l12 -16 h-6 l5 -10 z" fill="${G}" stroke="${A}" stroke-width="0.6"/><circle cx="100.0" cy="52.0" r="2.6" fill="${R}"/>`);
  /* ==== FINE CAPITOLO 24 ==== */
  /* ==== CAPITOLO 25 ==== */
  const T25 = (x, y, t, sz, col, an, w, it) => `<text x="${x}" y="${y}" font-size="${sz || 9}" text-anchor="${an || "middle"}" fill="${col || K}" font-family="serif" font-weight="${w || 400}"${it ? ' font-style="italic"' : ""}>${t}</text>`;
  const PL25 = (pts, col, w, extra) => `<polyline points="${pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ")}" fill="none" stroke="${col}" stroke-width="${w}"${extra || ""}/>`;
  /* le sfere di Dandelin, viste di lato: cono, piano, due sfere che toccano il piano nei fuochi */
  I.dandelin25 = s(`<rect width="160" height="150" fill="${C}"/>
    <line x1="80" y1="6" x2="143.2" y2="148" stroke="${K}" stroke-width="1.3"/><line x1="80" y1="6" x2="16.8" y2="148" stroke="${K}" stroke-width="1.3"/>
    <circle cx="80" cy="45.1" r="15.9" fill="#dbe6f7" fill-opacity=".8" stroke="${B}" stroke-width="1.2"/>
    <circle cx="80" cy="104.5" r="40.1" fill="#dbe6f7" fill-opacity=".8" stroke="${B}" stroke-width="1.2"/>
    <line x1="65.5" y1="38.6" x2="94.5" y2="38.6" stroke="${V}" stroke-width="1.2" stroke-dasharray="3 2"/>
    <line x1="43.4" y1="88.2" x2="116.6" y2="88.2" stroke="${V}" stroke-width="1.2" stroke-dasharray="3 2"/>
    <line x1="18" y1="40" x2="142" y2="84" stroke="${P}" stroke-width="1.4"/>
    <line x1="58.5" y1="54.4" x2="109.6" y2="72.5" stroke="${A}" stroke-width="3"/>
    <circle cx="74.7" cy="60.1" r="2.6" fill="${V}"/><circle cx="93.4" cy="66.8" r="2.6" fill="${V}"/>
    ${T25(70, 70, "F₁", 9, V, "middle", 700)}${T25(96, 77, "F₂", 9, V, "middle", 700)}${T25(146, 80, "piano", 8, P, "end", 700)}${T25(80, 145, "le due sfere", 8, B)}`, "0 0 160 150");
  /* l'ombra del paralume sul muro: due rami di iperbole */
  I.paralume25 = s(`<rect width="160" height="120" fill="#3a3a48"/><rect x="10" y="6" width="140" height="108" fill="#5a5a6c"/>
    <path d="${(() => { let d = ""; for (const sg of [1, -1]) { const pts = []; for (let x = -60; x <= 60; x += 3) pts.push([80 + x, 60 - sg * Math.sqrt(400 + 0.55 * x * x)]); d += "M" + pts.map(p => p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" L"); } return d; })()}" fill="none" stroke="${G}" stroke-width="2.4"/>
    <path d="M80 ${(60 - 20).toFixed(1)} ${(() => { let d = ""; for (let x = -60; x <= 60; x += 3) d += `L${(80 + x).toFixed(1)} ${(60 - Math.sqrt(400 + 0.55 * x * x)).toFixed(1)} `; return d; })()} L140 6 L20 6 Z" fill="#f7e9a8" fill-opacity=".35"/>
    <path d="M80 80 ${(() => { let d = ""; for (let x = -60; x <= 60; x += 3) d += `L${(80 + x).toFixed(1)} ${(60 + Math.sqrt(400 + 0.55 * x * x)).toFixed(1)} `; return d; })()} L140 114 L20 114 Z" fill="#f7e9a8" fill-opacity=".35"/>
    <polygon points="68,50 92,50 98,70 62,70" fill="#e8d9b0" stroke="${K}" stroke-width=".8"/><line x1="80" y1="70" x2="80" y2="114" stroke="${K}" stroke-width="2"/>
    ${T25(80, 118, "muro parallelo all'asse della lampada", 7, "#f6efe0")}`);
  /* ellissi con lo stesso semiasse maggiore ed eccentricità diverse */
  I.eccentrico25 = s(`<rect width="160" height="120" fill="${C}"/>${[[0, B], [0.6, V], [0.85, A], [0.97, R]].map(([e, col], k) => {
    const a = 54, b = a * Math.sqrt(1 - e * e), c = a * e;
    return `<ellipse cx="80" cy="54" rx="${a}" ry="${b.toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.4"/>` + (e ? `<circle cx="${(80 + c).toFixed(1)}" cy="54" r="1.8" fill="${col}"/>` : "") +
      T25(14 + k * 38, 116, `${["", "", "", ""][k]}<tspan font-style="italic">e</tspan> = ${String(e).replace(".", ",")}`, 8, col, "start", 700);
  }).join("")}<circle cx="80" cy="54" r="1.6" fill="${K}"/>`);
  /* un'ellisse ruotata: x² + xy + y² = 3 */
  I.ruotata25 = s(`<rect width="160" height="120" fill="${C}"/>
    <line x1="10" y1="60" x2="150" y2="60" stroke="#8a8577" stroke-width=".8"/><line x1="80" y1="4" x2="80" y2="116" stroke="#8a8577" stroke-width=".8"/>
    <line x1="30" y1="110" x2="130" y2="10" stroke="${P}" stroke-width=".9" stroke-dasharray="3 2"/><line x1="30" y1="10" x2="130" y2="110" stroke="${P}" stroke-width=".9" stroke-dasharray="3 2"/>
    <ellipse cx="80" cy="60" rx="${(Math.sqrt(6) * 19).toFixed(1)}" ry="${(Math.sqrt(2) * 19).toFixed(1)}" transform="rotate(45 80 60)" fill="#dbe6f7" fill-opacity=".6" stroke="${B}" stroke-width="1.8"/>
    <circle cx="99" cy="41" r="2.2" fill="${R}"/>${T25(103, 39, "(1; 1)", 8, R, "start", 700)}
    ${T25(150, 56, "x", 9, K, "end", 400, true)}${T25(84, 10, "y", 9, K, "start", 400, true)}${T25(80, 116, "x² + xy + y² = 3", 9, B, "middle", 700)}`);
  /* l'ellissografo: due scanalature, un'asta con due perni e la matita */
  I.ellissografo25 = s(`<rect width="160" height="120" fill="#e6d3ad"/>
    <rect x="14" y="54" width="132" height="12" fill="#b99766"/><rect x="74" y="4" width="12" height="112" fill="#b99766"/>
    <ellipse cx="80" cy="60" rx="64" ry="40" fill="none" stroke="${B}" stroke-width="1.4" stroke-dasharray="4 3"/>
    <line x1="80" y1="44.6" x2="129" y2="85.7" stroke="${K}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="98.4" cy="60" r="3.4" fill="${A}"/><circle cx="80" cy="44.6" r="3.4" fill="${A}"/>
    <circle cx="129" cy="85.7" r="3" fill="${R}"/>${T25(132, 100, "matita", 8, R, "middle", 700)}${T25(106, 54, "perni", 8, A, "start", 700)}`);
  /* curve di livello di una collina: ellissi una dentro l'altra */
  I.livello25 = s(`<rect width="160" height="120" fill="#eef3e2"/>${[100, 80, 60, 40, 20].map((r, k) => `<ellipse cx="80" cy="60" rx="${(r * 0.72).toFixed(1)}" ry="${(r * 0.36).toFixed(1)}" fill="${["#d7e4b9", "#c9d9a4", "#bccd90", "#aec27c", "#a2b56b"][k]}" stroke="#7a6a3a" stroke-width="1"/>`).join("")}
    ${[[100, "100"], [80, "200"], [60, "300"], [40, "400"]].map(([r, t]) => T25(80, (60 - r * 0.36 + 9).toFixed(1), t, 7, "#5a4a1a", "middle", 700)).join("")}
    <polygon points="80,55 76,62 84,62" fill="#5a4a1a"/>${T25(80, 116, "quote in metri", 8, "#5a4a1a")}`);
  /* Menecmo: la parabola y = x² e l'iperbole xy = 2 si incontrano in x³ = 2 */
  I.menecmo25 = s(`<rect width="160" height="120" fill="${C}"/>
    <line x1="10" y1="104" x2="152" y2="104" stroke="${K}" stroke-width=".9"/><line x1="30" y1="116" x2="30" y2="4" stroke="${K}" stroke-width=".9"/>
    ${PL25([...Array(41)].map((_, j) => { const x = j * 0.05; return [30 + x * 40, 104 - x * x * 22]; }).filter(p => p[1] > 4), B, 2)}
    ${PL25([...Array(60)].map((_, j) => { const x = 0.45 + j * 0.05; return [30 + x * 40, 104 - (2 / x) * 22]; }).filter(p => p[1] > 4 && p[0] < 154), A, 2)}
    <circle cx="${(30 + Math.cbrt(2) * 40).toFixed(1)}" cy="${(104 - Math.cbrt(4) * 22).toFixed(1)}" r="3" fill="${R}"/>
    <line x1="${(30 + Math.cbrt(2) * 40).toFixed(1)}" y1="${(104 - Math.cbrt(4) * 22).toFixed(1)}" x2="${(30 + Math.cbrt(2) * 40).toFixed(1)}" y2="104" stroke="${R}" stroke-width="1" stroke-dasharray="3 2"/>
    ${T25(112, 16, "y = x²", 9, B, "end", 700)}${T25(124, 84, "xy = 2", 9, A, "start", 700)}${T25((30 + Math.cbrt(2) * 40).toFixed(1), 114, "x³ = 2", 8, R, "middle", 700)}`);
  /* orbite con lo stesso perielio: ellisse, parabola, iperbole */
  I.orbite25 = s(`<rect width="160" height="120" fill="#1c2333"/>${[[0.6, "#8fb3f0", "ellisse"], [1, "#9fe0b8", "parabola"], [1.6, "#f2a97c", "iperbole"]].map(([e, col, nome], k) => {
    const q = 16, p = q * (1 + e), pts = [];
    for (let t = -3.1; t <= 3.1; t += 0.02) { const d = 1 + e * Math.cos(t); if (d <= 0.02) continue; const r = p / d; const x = 112 + r * Math.cos(t), y = 60 - r * Math.sin(t); if (x > -5 && x < 165 && y > -5 && y < 125) pts.push([x, y]); }
    return PL25(pts, col, 1.6) + T25(6, 14 + k * 11, nome, 8, col, "start", 700);
  }).join("")}<circle cx="112" cy="60" r="5" fill="#f6d55c"/>${T25(124, 64, "Sole", 8, "#f6efe0", "start", 700)}`);
  /* il telescopio con due specchi: parabola grande e iperbole piccola */
  I.specchi25 = s(`<rect width="160" height="120" fill="${C}"/>
    ${PL25([...Array(41)].map((_, j) => { const y = -44 + j * 2.2; return [10 + y * y / 120, 60 + y]; }), B, 2.6)}
    <rect x="6" y="56" width="10" height="8" fill="${C}"/>
    ${PL25([...Array(21)].map((_, j) => { const y = -9 + j * 0.9; return [104 - Math.sqrt(64 + y * y * 1.2) + 8, 60 + y]; }), A, 2.4)}
    ${[-30, 30].map(y0 => { const xm = 10 + y0 * y0 / 120, xs = 104 - Math.sqrt(64 + (y0 * 0.2) ** 2 * 1.2) + 8;
      return `<line x1="156" y1="${60 + y0}" x2="${xm.toFixed(1)}" y2="${60 + y0}" stroke="${G}" stroke-width="1.1"/>` +
        `<line x1="${xm.toFixed(1)}" y1="${60 + y0}" x2="${xs.toFixed(1)}" y2="${(60 + y0 * 0.2).toFixed(1)}" stroke="${G}" stroke-width="1.1"/>` +
        `<line x1="${xs.toFixed(1)}" y1="${(60 + y0 * 0.2).toFixed(1)}" x2="2" y2="60" stroke="${G}" stroke-width="1.1"/>`; }).join("")}
    <circle cx="2" cy="60" r="2.4" fill="${R}"/>${T25(44, 116, "specchio parabolico", 8, B, "middle", 700)}${T25(112, 46, "specchio iperbolico", 8, A, "middle", 700)}`);
  /* ==== FINE CAPITOLO 25 ==== */
  /* ==== CAPITOLO 26 ==== */
  const T26 = (x, y, t, sz, col, an, w, it) => `<text x="${x}" y="${y}" font-size="${sz || 9}" font-family="serif" fill="${col || K}" text-anchor="${an || "middle"}" font-weight="${w || 400}"${it ? ' font-style="italic"' : ""}>${t}</text>`;
  /* curva y = f(x) nel riquadro: x da a a b (unità dello schermo già calcolate da f) */
  const P26 = (f, a, b, n) => { let d = ""; n = n || 48; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; d += (i ? " L" : "M") + x.toFixed(1) + " " + f(x).toFixed(1); } return d; };
  /* irrazionale elevato a irrazionale: (√2^√2)^√2 = 2 */
  I.irrazionale26 = s(`<rect width="160" height="120" fill="${C}"/>
    <rect x="14" y="20" width="132" height="44" fill="#fff" stroke="${L}"/>
    ${T26(80, 50, `((√2)<tspan dy="-7" font-size="11">√2</tspan><tspan dy="7">)</tspan><tspan dy="-11" font-size="11">√2</tspan><tspan dy="11"> = 2</tspan>`, 20, B, "middle", 700)}
    <circle cx="40" cy="92" r="13" fill="none" stroke="${R}" stroke-width="2"/>${T26(40, 97, "?", 14, R, "middle", 700)}
    <path d="M58 92 h30" stroke="${K}" stroke-width="1.4"/><path d="M88 92 l-6 -4 v8 z" fill="${K}"/>
    <rect x="100" y="80" width="40" height="24" fill="${V}" opacity=".18" stroke="${V}"/>${T26(120, 97, "1934", 12, V, "middle", 700)}`);
  /* interesse composto: salvadanaio e barre che crescono fino a e */
  I.interesse26 = s(`<rect width="160" height="120" fill="${C}"/>
    ${[1, 2, 4, 12, 365].map((n, j) => { const v = Math.pow(1 + 1 / n, n), h = (v - 1.6) * 62; return `<rect x="${14 + j * 22}" y="${(104 - h).toFixed(1)}" width="15" height="${h.toFixed(1)}" fill="${B}" opacity="${0.45 + j * 0.12}"/>${T26(21.5 + j * 22, 114, n, 8, K)}`; }).join("")}
    <line x1="10" y1="${(104 - (Math.E - 1.6) * 62).toFixed(1)}" x2="124" y2="${(104 - (Math.E - 1.6) * 62).toFixed(1)}" stroke="${R}" stroke-width="1.4" stroke-dasharray="4 3"/>
    ${T26(130, (104 - (Math.E - 1.6) * 62 + 4).toFixed(1), "e", 14, R, "start", 700, true)}
    <ellipse cx="126" cy="38" rx="22" ry="16" fill="#f2a7b8" stroke="${K}" stroke-width="1"/><rect x="120" y="21" width="12" height="3" fill="${K}"/>
    <circle cx="138" cy="34" r="1.6" fill="${K}"/><rect x="112" y="51" width="5" height="7" fill="#f2a7b8" stroke="${K}" stroke-width=".8"/><rect x="134" y="51" width="5" height="7" fill="#f2a7b8" stroke="${K}" stroke-width=".8"/>
    <circle cx="126" cy="12" r="6" fill="${G}" stroke="#a7800c"/>${T26(126, 15, "€", 8, K, "middle", 700)}`);
  /* la catenaria: una catena appesa a due chiodi */
  I.catena26 = s(`<rect width="160" height="120" fill="${C}"/>
    <rect x="12" y="10" width="136" height="6" fill="#9c7a4a"/>
    <circle cx="22" cy="22" r="3" fill="${K}"/><circle cx="138" cy="22" r="3" fill="${K}"/>
    ${(() => { let o = ""; for (let i = 0; i <= 28; i++) { const x = 22 + 116 * i / 28, u = (x - 80) / 34, y = 22 + 34 * ((Math.exp(u) + Math.exp(-u)) / 2 - (Math.exp(58 / 34) + Math.exp(-58 / 34)) / 2) * -1; o += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3.2" ry="2" fill="none" stroke="#6e665a" stroke-width="1.3" transform="rotate(${(-Math.atan((Math.exp(u) - Math.exp(-u)) / 2) * 180 / Math.PI).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return o; })()}
    <path d="${P26(x => { const u = (x - 80) / 34; return 22 + 34 * ((Math.exp(58 / 34) + Math.exp(-58 / 34)) / 2 - (Math.exp(u) + Math.exp(-u)) / 2); }, 22, 138)}" fill="none" stroke="${B}" stroke-width="1" stroke-dasharray="2 2" transform="translate(0 0)"/>
    ${T26(80, 112, "catenaria", 10, B, "middle", 700)}`);
  /* il foglio piegato che arriva alla Luna */
  I.foglio26 = s(`<rect width="160" height="120" fill="#1f2a44"/>
    ${[[20, 18], [128, 30], [60, 12], [96, 52], [142, 70], [30, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1" fill="#fff"/>`).join("")}
    <circle cx="132" cy="22" r="13" fill="#e8e4d8"/><circle cx="128" cy="19" r="2.5" fill="#cfc9b8"/><circle cx="136" cy="27" r="2" fill="#cfc9b8"/>
    <rect x="0" y="104" width="160" height="16" fill="#3b6e3b"/>
    ${[0, 1, 2, 3, 4, 5].map(j => `<rect x="${24 - j * 0}" y="${(100 - (Math.pow(2, j) - 1) * 1.6).toFixed(1)}" width="${(30 / Math.pow(1.4, j)).toFixed(1)}" height="${(1.6 * Math.pow(2, j) * 0.5 + 0.8).toFixed(1)}" fill="#fff" stroke="#9aa4b8" stroke-width=".5"/>`).join("")}
    <path d="M44 86 C70 60 100 46 118 34" fill="none" stroke="${G}" stroke-width="1.4" stroke-dasharray="3 3"/>
    ${T26(70, 114, "2", 11, "#fff", "end", 700)}${T26(72, 108, "42", 8, "#fff", "start", 700)}`);
  /* il passaparola: un albero in cui ogni persona ne avvisa tre */
  I.passaparola26 = s(`<rect width="160" height="120" fill="${C}"/>
    ${(() => { let o = "", liv = [[80]]; for (let l = 1; l <= 3; l++) { const n = Math.pow(3, l), arr = []; for (let i = 0; i < n; i++) arr.push(8 + (144 * (i + 0.5)) / n); liv.push(arr); }
      for (let l = 1; l <= 3; l++) liv[l].forEach((x, i) => { const px = liv[l - 1][Math.floor(i / 3)]; o += `<line x1="${px.toFixed(1)}" y1="${14 + (l - 1) * 30}" x2="${x.toFixed(1)}" y2="${14 + l * 30}" stroke="#b9b1a0" stroke-width=".8"/>`; });
      liv.forEach((arr, l) => arr.forEach(x => { o += `<circle cx="${x.toFixed(1)}" cy="${14 + l * 30}" r="${[6, 4.5, 3, 1.8][l]}" fill="${[R, A, G, B][l]}"/>`; })); return o; })()}
    ${T26(152, 18, "1", 9, R, "end", 700)}${T26(152, 48, "3", 9, A, "end", 700)}${T26(152, 78, "9", 9, "#a7800c", "end", 700)}${T26(156, 112, "27", 9, B, "end", 700)}`);
  /* la regola del 70: una somma che raddoppia */
  I.regola70_26 = s(`<rect width="160" height="120" fill="${C}"/>
    <line x1="18" y1="100" x2="150" y2="100" stroke="${K}" stroke-width="1.2"/><line x1="18" y1="100" x2="18" y2="12" stroke="${K}" stroke-width="1.2"/>
    <path d="${P26(x => 100 - 20 * Math.pow(1.07, (x - 18) / 6.4), 18, 146)}" fill="none" stroke="${B}" stroke-width="2"/>
    ${[0, 10, 20].map(t => { const x = 18 + t * 6.4, y = 100 - 20 * Math.pow(1.07, t); return `<line x1="${x.toFixed(1)}" y1="100" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${R}" stroke-width="1" stroke-dasharray="2 2"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.8" fill="${R}"/>`; }).join("")}
    ${T26(82, 112, "10 anni", 8, K)}${T26(146, 112, "20 anni", 8, K, "end")}
    ${T26(30, 30, "×2", 12, R, "start", 700)}${T26(62, 24, "70 : 7 = 10", 10, B, "start", 700)}`);
  /* la tazza di tè che si raffredda, con il termometro */
  I.tazza26 = s(`<rect width="160" height="120" fill="${C}"/>
    <path d="M24 56 h52 v26 q0 18 -26 18 q-26 0 -26 -18 z" fill="#fff" stroke="${K}" stroke-width="1.6"/><path d="M76 64 q14 0 14 10 q0 10 -14 10" fill="none" stroke="${K}" stroke-width="1.6"/>
    <rect x="27" y="58" width="46" height="6" fill="#b7793c"/>
    ${[34, 48, 62].map(x => `<path d="M${x} 50 q-5 -8 0 -16 q5 -8 0 -16" fill="none" stroke="#9aa4b8" stroke-width="1.2"/>`).join("")}
    <line x1="100" y1="100" x2="152" y2="100" stroke="${K}" stroke-width="1"/><line x1="100" y1="100" x2="100" y2="20" stroke="${K}" stroke-width="1"/>
    <line x1="100" y1="86" x2="152" y2="86" stroke="${P}" stroke-width="1" stroke-dasharray="3 2"/>
    <path d="${P26(x => 86 - 60 * Math.pow(0.93, (x - 100) * 1.2), 100, 152)}" fill="none" stroke="${R}" stroke-width="1.8"/>
    ${T26(126, 114, "minuti", 8, K)}${T26(104, 16, "°C", 8, K, "start")}`);
  /* ==== FINE CAPITOLO 26 ==== */
  /* ==== CAPITOLO 27 ==== */
  /* la parola logaritmo: le potenze di 2 sopra e i loro esponenti sotto; un prodotto diventa una somma */
  I.nome27 = s(`<rect width="160" height="120" fill="${C}"/><text x="80" y="16" font-size="11" text-anchor="middle" fill="${P}" font-family="serif" font-weight="700" font-style="italic">λόγος + ἀριθμός</text><rect x="3.5" y="34" width="17" height="16" fill="#fff" stroke="${B}" stroke-width="0.8"/><text x="12.0" y="46" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">1</text><line x1="12.0" y1="51" x2="12.0" y2="55" stroke="#b9b09c" stroke-width="0.7"/><line x1="12.0" y1="66" x2="12.0" y2="73" stroke="#b9b09c" stroke-width="0.7"/><rect x="3.5" y="74" width="17" height="16" fill="#fff" stroke="${V}" stroke-width="0.8"/><text x="12.0" y="86" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">0</text><rect x="22.9" y="34" width="17" height="16" fill="#fff" stroke="${B}" stroke-width="0.8"/><text x="31.4" y="46" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">2</text><line x1="31.4" y1="51" x2="31.4" y2="55" stroke="#b9b09c" stroke-width="0.7"/><line x1="31.4" y1="66" x2="31.4" y2="73" stroke="#b9b09c" stroke-width="0.7"/><rect x="22.9" y="74" width="17" height="16" fill="#fff" stroke="${V}" stroke-width="0.8"/><text x="31.4" y="86" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">1</text><rect x="42.3" y="34" width="17" height="16" fill="#fff" stroke="${B}" stroke-width="0.8"/><text x="50.8" y="46" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">4</text><line x1="50.8" y1="51" x2="50.8" y2="55" stroke="#b9b09c" stroke-width="0.7"/><line x1="50.8" y1="66" x2="50.8" y2="73" stroke="#b9b09c" stroke-width="0.7"/><rect x="42.3" y="74" width="17" height="16" fill="#fff" stroke="${V}" stroke-width="0.8"/><text x="50.8" y="86" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">2</text><rect x="61.7" y="34" width="17" height="16" fill="#fff" stroke="${B}" stroke-width="0.8"/><text x="70.2" y="46" font-size="8" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">8</text><line x1="70.2" y1="51" x2="70.2" y2="55" stroke="#b9b09c" stroke-width="0.7"/><line x1="70.2" y1="66" x2="70.2" y2="73" stroke="#b9b09c" stroke-width="0.7"/><rect x="61.7" y="74" width="17" height="16" fill="#fff" stroke="${V}" stroke-width="0.8"/><text x="70.2" y="86" font-size="9" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">3</text><rect x="81.1" y="34" width="17" height="16" fill="#fff" stroke="${B}" stroke-width="0.8"/><text x="89.6" y="46" font-size="8" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">16</text><line x1="89.6" y1="51" x2="89.6" y2="55" stroke="#b9b09c" stroke-width="0.7"/><line x1="89.6" y1="66" x2="89.6" y2="73" stroke="#b9b09c" stroke-width="0.7"/><rect x="81.1" y="74" width="17" height="16" fill="#fff" stroke="${V}" stroke-width="0.8"/><text x="89.6" y="86" font-size="9" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">4</text><rect x="100.5" y="34" width="17" height="16" fill="#fff" stroke="${B}" stroke-width="0.8"/><text x="109.0" y="46" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">32</text><line x1="109.0" y1="51" x2="109.0" y2="55" stroke="#b9b09c" stroke-width="0.7"/><line x1="109.0" y1="66" x2="109.0" y2="73" stroke="#b9b09c" stroke-width="0.7"/><rect x="100.5" y="74" width="17" height="16" fill="#fff" stroke="${V}" stroke-width="0.8"/><text x="109.0" y="86" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">5</text><rect x="119.9" y="34" width="17" height="16" fill="#fff" stroke="${B}" stroke-width="0.8"/><text x="128.4" y="46" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">64</text><line x1="128.4" y1="51" x2="128.4" y2="55" stroke="#b9b09c" stroke-width="0.7"/><line x1="128.4" y1="66" x2="128.4" y2="73" stroke="#b9b09c" stroke-width="0.7"/><rect x="119.9" y="74" width="17" height="16" fill="#fff" stroke="${V}" stroke-width="0.8"/><text x="128.4" y="86" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">6</text><rect x="139.3" y="34" width="17" height="16" fill="#fff" stroke="${B}" stroke-width="0.8"/><text x="147.8" y="46" font-size="7" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">128</text><line x1="147.8" y1="51" x2="147.8" y2="55" stroke="#b9b09c" stroke-width="0.7"/><line x1="147.8" y1="66" x2="147.8" y2="73" stroke="#b9b09c" stroke-width="0.7"/><rect x="139.3" y="74" width="17" height="16" fill="#fff" stroke="${V}" stroke-width="0.8"/><text x="147.8" y="86" font-size="9" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">7</text><text x="80" y="62" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">× 2 a ogni passo sopra, + 1 sotto</text><text x="80" y="106" font-size="10" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">8 · 16 = 128 ⟷ 3 + 4 = 7</text>`);
  /* legge di Benford: le frequenze della prima cifra, log (1 + 1/d), calcolate */
  I.benford27 = s(`<rect width="160" height="120" fill="${C}"/><line x1="14" y1="100" x2="152" y2="100" stroke="${K}" stroke-width="0.8"/><rect x="18.0" y="24.7" width="10" height="75.3" fill="${A}"/><text x="23.0" y="110" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">1</text><rect x="32.8" y="56.0" width="10" height="44.0" fill="${B}"/><text x="37.8" y="110" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">2</text><rect x="47.6" y="68.8" width="10" height="31.2" fill="${B}"/><text x="52.6" y="110" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">3</text><rect x="62.4" y="75.8" width="10" height="24.2" fill="${B}"/><text x="67.4" y="110" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">4</text><rect x="77.2" y="80.2" width="10" height="19.8" fill="${B}"/><text x="82.2" y="110" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">5</text><rect x="92.0" y="83.3" width="10" height="16.7" fill="${B}"/><text x="97.0" y="110" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">6</text><rect x="106.8" y="85.5" width="10" height="14.5" fill="${B}"/><text x="111.8" y="110" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">7</text><rect x="121.6" y="87.2" width="10" height="12.8" fill="${B}"/><text x="126.6" y="110" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">8</text><rect x="136.4" y="88.6" width="10" height="11.4" fill="${B}"/><text x="141.4" y="110" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">9</text><text x="23" y="20.7" font-size="8" text-anchor="middle" fill="${A}" font-family="serif" font-weight="700">30%</text><text x="141" y="84.6" font-size="7" text-anchor="middle" fill="${B}" font-family="serif" font-weight="400">5%</text><text x="90" y="16" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400" font-style="italic">prima cifra dei dati</text>`);
  /* il grafico di y = log x cresce piano: per arrivare a 10 cm di altezza bisogna andare lontano quasi come la Luna */
  I.luna27 = s(`<rect width="160" height="120" fill="#1c2333"/><circle cx="2" cy="4" r="0.7" fill="#f6efe0"/><circle cx="43" cy="33" r="0.7" fill="#f6efe0"/><circle cx="84" cy="62" r="0.7" fill="#f6efe0"/><circle cx="125" cy="21" r="0.7" fill="#f6efe0"/><circle cx="9" cy="50" r="0.7" fill="#f6efe0"/><circle cx="50" cy="9" r="0.7" fill="#f6efe0"/><circle cx="91" cy="38" r="0.7" fill="#f6efe0"/><circle cx="132" cy="67" r="0.7" fill="#f6efe0"/><circle cx="16" cy="26" r="0.7" fill="#f6efe0"/><circle cx="57" cy="55" r="0.7" fill="#f6efe0"/><circle cx="98" cy="14" r="0.7" fill="#f6efe0"/><circle cx="139" cy="43" r="0.7" fill="#f6efe0"/><circle cx="23" cy="72" r="0.7" fill="#f6efe0"/><circle cx="64" cy="31" r="0.7" fill="#f6efe0"/><circle cx="105" cy="60" r="0.7" fill="#f6efe0"/><circle cx="146" cy="19" r="0.7" fill="#f6efe0"/><line x1="10" y1="104" x2="154" y2="104" stroke="#cfd6e3" stroke-width="0.8"/><line x1="10" y1="110" x2="10" y2="60" stroke="#cfd6e3" stroke-width="0.8"/><path d="M10.0 104.0 L12.3 93.4 L14.7 90.8 L17.0 89.3 L19.3 88.2 L21.7 87.3 L24.0 86.6 L26.3 86.0 L28.7 85.5 L31.0 85.1 L33.3 84.7 L35.7 84.3 L38.0 83.9 L40.3 83.6 L42.7 83.3 L45.0 83.1 L47.3 82.8 L49.7 82.6 L52.0 82.4 L54.3 82.2 L56.7 82.0 L59.0 81.8 L61.3 81.6 L63.7 81.4 L66.0 81.3 L68.3 81.1 L70.7 80.9 L73.0 80.8 L75.3 80.7 L77.7 80.5 L80.0 80.4 L82.3 80.3 L84.7 80.1 L87.0 80.0 L89.3 79.9 L91.7 79.8 L94.0 79.7 L96.3 79.6 L98.7 79.5 L101.0 79.4 L103.3 79.3 L105.7 79.2 L108.0 79.1 L110.3 79.0 L112.7 78.9 L115.0 78.8 L117.3 78.7 L119.7 78.6 L122.0 78.5 L124.3 78.5 L126.7 78.4 L129.0 78.3 L131.3 78.2 L133.7 78.2 L136.0 78.1 L138.3 78.0 L140.7 77.9 L143.0 77.9 L145.3 77.8 L147.7 77.7 L150.0 77.7" fill="none" stroke="#7fd1a0" stroke-width="1.8"/><circle cx="17" cy="30" r="9" fill="#3b7dd8"/><path d="M11 27 q4 -3 7 0 q3 3 6 1" fill="none" stroke="#7fb36a" stroke-width="1.8"/><circle cx="147" cy="28" r="5" fill="#e8e3d3"/><circle cx="145.5" cy="26.5" r="1.1" fill="#c9c2ae"/><text x="82" y="26" font-size="7" text-anchor="middle" fill="#f6efe0" font-family="serif" font-weight="400">…per salire di 10 cm</text><text x="82" y="36" font-size="7" text-anchor="middle" fill="#f6efe0" font-family="serif" font-weight="400">serve una base di 100 000 km</text><text x="132" y="98" font-size="8" text-anchor="middle" fill="#7fd1a0" font-family="serif" font-weight="400" font-style="italic">y = log x</text>`);
  /* il libro di Briggs aperto: a destra alcuni logaritmi decimali con cinque cifre */
  I.briggs27 = s(`<rect width="160" height="120" fill="#ece6d6"/><path d="M80 18 Q50 10 14 16 L14 106 Q50 100 80 108 Z" fill="#fbf8f1" stroke="${K}" stroke-width="0.8"/><path d="M80 18 Q110 10 146 16 L146 106 Q110 100 80 108 Z" fill="#fbf8f1" stroke="${K}" stroke-width="0.8"/><text x="47" y="30" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400" font-style="italic">Arithmetica</text><text x="47" y="40" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400" font-style="italic">logarithmica</text><text x="47" y="56" font-size="10" text-anchor="middle" fill="${A}" font-family="serif" font-weight="700">1624</text><text x="47" y="78" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">Henry Briggs</text><text x="98" y="30" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">N</text><text x="126" y="30" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">log N</text><text x="98" y="42" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">1</text><text x="126" y="42" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">0,00000</text><text x="98" y="53" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">2</text><text x="126" y="53" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">0,30103</text><text x="98" y="64" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">3</text><text x="126" y="64" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">0,47712</text><text x="98" y="75" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">4</text><text x="126" y="75" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">0,60206</text><text x="98" y="86" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">5</text><text x="126" y="86" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">0,69897</text><text x="98" y="97" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">10</text><text x="126" y="97" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">1,00000</text>`);
  /* legge di Fechner: raddoppiare lo stimolo, da 1 a 2 o da 8 a 16 lampadine, aggiunge la stessa sensazione */
  I.fechner27 = s(`<rect width="160" height="120" fill="${C}"/><text x="40" y="14" font-size="10" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">1 → 2</text><text x="120" y="14" font-size="10" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">8 → 16</text><circle cx="30" cy="34" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="28.4" y="37" width="3.2" height="2.4" fill="${K}"/><circle cx="30" cy="64" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="28.4" y="67" width="3.2" height="2.4" fill="${K}"/><circle cx="50" cy="64" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="48.4" y="67" width="3.2" height="2.4" fill="${K}"/><circle cx="96" cy="26" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="94.4" y="29" width="3.2" height="2.4" fill="${K}"/><circle cx="107" cy="26" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="105.4" y="29" width="3.2" height="2.4" fill="${K}"/><circle cx="118" cy="26" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="116.4" y="29" width="3.2" height="2.4" fill="${K}"/><circle cx="129" cy="26" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="127.4" y="29" width="3.2" height="2.4" fill="${K}"/><circle cx="96" cy="37" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="94.4" y="40" width="3.2" height="2.4" fill="${K}"/><circle cx="107" cy="37" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="105.4" y="40" width="3.2" height="2.4" fill="${K}"/><circle cx="118" cy="37" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="116.4" y="40" width="3.2" height="2.4" fill="${K}"/><circle cx="129" cy="37" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="127.4" y="40" width="3.2" height="2.4" fill="${K}"/><circle cx="96" cy="56" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="94.4" y="59" width="3.2" height="2.4" fill="${K}"/><circle cx="107" cy="56" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="105.4" y="59" width="3.2" height="2.4" fill="${K}"/><circle cx="118" cy="56" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="116.4" y="59" width="3.2" height="2.4" fill="${K}"/><circle cx="129" cy="56" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="127.4" y="59" width="3.2" height="2.4" fill="${K}"/><circle cx="96" cy="67" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="94.4" y="70" width="3.2" height="2.4" fill="${K}"/><circle cx="107" cy="67" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="105.4" y="70" width="3.2" height="2.4" fill="${K}"/><circle cx="118" cy="67" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="116.4" y="70" width="3.2" height="2.4" fill="${K}"/><circle cx="129" cy="67" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="127.4" y="70" width="3.2" height="2.4" fill="${K}"/><circle cx="96" cy="78" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="94.4" y="81" width="3.2" height="2.4" fill="${K}"/><circle cx="107" cy="78" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="105.4" y="81" width="3.2" height="2.4" fill="${K}"/><circle cx="118" cy="78" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="116.4" y="81" width="3.2" height="2.4" fill="${K}"/><circle cx="129" cy="78" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="127.4" y="81" width="3.2" height="2.4" fill="${K}"/><circle cx="96" cy="89" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="94.4" y="92" width="3.2" height="2.4" fill="${K}"/><circle cx="107" cy="89" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="105.4" y="92" width="3.2" height="2.4" fill="${K}"/><circle cx="118" cy="89" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="116.4" y="92" width="3.2" height="2.4" fill="${K}"/><circle cx="129" cy="89" r="3.2" fill="${G}" stroke="${K}" stroke-width="0.5"/><rect x="127.4" y="92" width="3.2" height="2.4" fill="${K}"/><path d="M40 44 v10" stroke="${A}" stroke-width="1.6" marker-end=""/><path d="M36 50 l4 5 l4 -5" fill="none" stroke="${A}" stroke-width="1.6"/><path d="M150 36 v14" stroke="${A}" stroke-width="1.6"/><path d="M146 46 l4 5 l4 -5" fill="none" stroke="${A}" stroke-width="1.6"/><text x="80" y="112" font-size="9" text-anchor="middle" fill="${A}" font-family="serif" font-weight="700">stesso aumento: k · log 2</text>`);
  /* il foglio piegato: gli spessori raddoppiano a ogni piega; in scala logaritmica le colonne crescono in modo regolare fino alla Luna */
  I.foglio27 = s(`<rect width="160" height="120" fill="#1c2333"/><circle cx="2" cy="4" r="0.7" fill="#f6efe0"/><circle cx="39" cy="27" r="0.7" fill="#f6efe0"/><circle cx="76" cy="50" r="0.7" fill="#f6efe0"/><circle cx="113" cy="13" r="0.7" fill="#f6efe0"/><circle cx="150" cy="36" r="0.7" fill="#f6efe0"/><circle cx="30" cy="59" r="0.7" fill="#f6efe0"/><circle cx="67" cy="22" r="0.7" fill="#f6efe0"/><circle cx="104" cy="45" r="0.7" fill="#f6efe0"/><circle cx="141" cy="8" r="0.7" fill="#f6efe0"/><circle cx="21" cy="31" r="0.7" fill="#f6efe0"/><circle cx="58" cy="54" r="0.7" fill="#f6efe0"/><circle cx="95" cy="17" r="0.7" fill="#f6efe0"/><rect x="10" y="106.0" width="8" height="2.0" fill="#f6efe0" stroke="#b9b09c" stroke-width="0.5"/><text x="14" y="117" font-size="6" text-anchor="middle" fill="#f6efe0" font-family="serif" font-weight="400">0</text><rect x="23" y="95.6" width="8" height="12.4" fill="#f6efe0" stroke="#b9b09c" stroke-width="0.5"/><text x="27" y="117" font-size="6" text-anchor="middle" fill="#f6efe0" font-family="serif" font-weight="400">5</text><rect x="36" y="85.2" width="8" height="22.8" fill="#f6efe0" stroke="#b9b09c" stroke-width="0.5"/><text x="40" y="117" font-size="6" text-anchor="middle" fill="#f6efe0" font-family="serif" font-weight="400">10</text><rect x="49" y="74.8" width="8" height="33.2" fill="#f6efe0" stroke="#b9b09c" stroke-width="0.5"/><text x="53" y="117" font-size="6" text-anchor="middle" fill="#f6efe0" font-family="serif" font-weight="400">15</text><rect x="62" y="64.3" width="8" height="43.7" fill="#f6efe0" stroke="#b9b09c" stroke-width="0.5"/><text x="66" y="117" font-size="6" text-anchor="middle" fill="#f6efe0" font-family="serif" font-weight="400">20</text><rect x="75" y="53.9" width="8" height="54.1" fill="#f6efe0" stroke="#b9b09c" stroke-width="0.5"/><text x="79" y="117" font-size="6" text-anchor="middle" fill="#f6efe0" font-family="serif" font-weight="400">25</text><rect x="88" y="43.5" width="8" height="64.5" fill="#f6efe0" stroke="#b9b09c" stroke-width="0.5"/><text x="92" y="117" font-size="6" text-anchor="middle" fill="#f6efe0" font-family="serif" font-weight="400">30</text><rect x="101" y="33.1" width="8" height="74.9" fill="#f6efe0" stroke="#b9b09c" stroke-width="0.5"/><text x="105" y="117" font-size="6" text-anchor="middle" fill="#f6efe0" font-family="serif" font-weight="400">35</text><rect x="114" y="22.7" width="8" height="85.3" fill="#f6efe0" stroke="#b9b09c" stroke-width="0.5"/><text x="118" y="117" font-size="6" text-anchor="middle" fill="#f6efe0" font-family="serif" font-weight="400">40</text><rect x="127" y="10.2" width="8" height="97.8" fill="#f6efe0" stroke="#b9b09c" stroke-width="0.5"/><text x="131" y="117" font-size="6" text-anchor="middle" fill="#f6efe0" font-family="serif" font-weight="400">46</text><circle cx="140" cy="14" r="7" fill="#e8e3d3"/><text x="100" y="14" font-size="8" text-anchor="middle" fill="#f6efe0" font-family="serif" font-weight="700">46 pieghe</text>`);
  /* la scala del pH da 0 a 14, con alcuni esempi indicativi: limone, caffè, acqua, sangue, acqua di mare, sapone */
  I.ph27 = s(`<rect width="160" height="120" fill="${C}"/><rect x="10.0" y="52" width="9.4" height="16" fill="#d7301f"/><rect x="19.3" y="52" width="9.4" height="16" fill="#ef6548"/><rect x="28.7" y="52" width="9.4" height="16" fill="#fc8d59"/><rect x="38.0" y="52" width="9.4" height="16" fill="#fdbb84"/><rect x="47.3" y="52" width="9.4" height="16" fill="#fdd49e"/><rect x="56.6" y="52" width="9.4" height="16" fill="#d9f0a3"/><rect x="66.0" y="52" width="9.4" height="16" fill="#addd8e"/><rect x="75.3" y="52" width="9.4" height="16" fill="#78c679"/><rect x="84.6" y="52" width="9.4" height="16" fill="#41ab5d"/><rect x="94.0" y="52" width="9.4" height="16" fill="#5ab4d6"/><rect x="103.3" y="52" width="9.4" height="16" fill="#4393c3"/><rect x="112.6" y="52" width="9.4" height="16" fill="#2166ac"/><rect x="122.0" y="52" width="9.4" height="16" fill="#5e4fa2"/><rect x="131.3" y="52" width="9.4" height="16" fill="#54278f"/><rect x="140.6" y="52" width="9.4" height="16" fill="#3f007d"/><text x="14.7" y="78" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">0</text><text x="80.0" y="78" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">7</text><text x="145.3" y="78" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">14</text><line x1="33.4" y1="41" x2="33.4" y2="51" stroke="${K}" stroke-width="0.6"/><text x="33.4" y="38" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">limone</text><line x1="61.4" y1="69" x2="61.4" y2="88" stroke="${K}" stroke-width="0.6"/><text x="61.4" y="96" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">caffè</text><line x1="80.0" y1="41" x2="80.0" y2="51" stroke="${K}" stroke-width="0.6"/><text x="80.0" y="38" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">acqua</text><line x1="95.7" y1="31" x2="83.7" y2="51" stroke="${K}" stroke-width="0.6"/><text x="97.7" y="28" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">sangue</text><line x1="90.3" y1="69" x2="90.3" y2="88" stroke="${K}" stroke-width="0.6"/><text x="90.3" y="96" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">mare</text><line x1="117.3" y1="69" x2="117.3" y2="88" stroke="${K}" stroke-width="0.6"/><text x="117.3" y="96" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">sapone</text><text x="30" y="16" font-size="9" text-anchor="middle" fill="#d7301f" font-family="serif" font-weight="700">acido</text><text x="130" y="16" font-size="9" text-anchor="middle" fill="#3f007d" font-family="serif" font-weight="700">basico</text><text x="80" y="112" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400" font-style="italic">pH = −log [H⁺]</text>`);
  /* il carbonio-14: la quantità rimasta si dimezza a ogni emivita di 5730 anni */
  I.carbonio27 = s(`<rect width="160" height="120" fill="${C}"/><line x1="18" y1="96" x2="156" y2="96" stroke="${K}" stroke-width="0.8"/><line x1="18" y1="96" x2="18" y2="12" stroke="${K}" stroke-width="0.8"/><path d="M18.0 18.0 L20.2 22.6 L22.5 26.9 L24.7 30.9 L26.9 34.8 L29.2 38.4 L31.4 41.7 L33.6 44.9 L35.9 47.9 L38.1 50.7 L40.3 53.4 L42.6 55.9 L44.8 58.3 L47.0 60.5 L49.3 62.6 L51.5 64.5 L53.7 66.4 L56.0 68.1 L58.2 69.7 L60.4 71.3 L62.7 72.7 L64.9 74.1 L67.1 75.4 L69.4 76.6 L71.6 77.7 L73.8 78.8 L76.1 79.8 L78.3 80.8 L80.5 81.7 L82.8 82.5 L85.0 83.3 L87.2 84.0 L89.5 84.7 L91.7 85.4 L93.9 86.0 L96.2 86.6 L98.4 87.2 L100.6 87.7 L102.9 88.2 L105.1 88.6 L107.3 89.1 L109.6 89.5 L111.8 89.9 L114.0 90.2 L116.3 90.6 L118.5 90.9 L120.7 91.2 L123.0 91.5 L125.2 91.7 L127.4 92.0 L129.7 92.2 L131.9 92.4 L134.1 92.6 L136.4 92.8 L138.6 93.0 L140.8 93.2 L143.1 93.4 L145.3 93.5 L147.5 93.7 L149.8 93.8 L152.0 93.9" fill="none" stroke="${B}" stroke-width="1.8"/><line x1="43.6" y1="96" x2="43.6" y2="57.0" stroke="${A}" stroke-width="0.6" stroke-dasharray="2 2"/><circle cx="43.6" cy="57.0" r="2" fill="${R}"/><text x="43.6" y="105" font-size="7" text-anchor="middle" fill="${A}" font-family="serif" font-weight="400">1</text><line x1="69.2" y1="96" x2="69.2" y2="76.5" stroke="${A}" stroke-width="0.6" stroke-dasharray="2 2"/><circle cx="69.2" cy="76.5" r="2" fill="${R}"/><text x="69.2" y="105" font-size="7" text-anchor="middle" fill="${A}" font-family="serif" font-weight="400">2</text><line x1="94.8" y1="96" x2="94.8" y2="86.2" stroke="${A}" stroke-width="0.6" stroke-dasharray="2 2"/><circle cx="94.8" cy="86.2" r="2" fill="${R}"/><text x="94.8" y="105" font-size="7" text-anchor="middle" fill="${A}" font-family="serif" font-weight="400">3</text><line x1="120.4" y1="96" x2="120.4" y2="91.1" stroke="${A}" stroke-width="0.6" stroke-dasharray="2 2"/><circle cx="120.4" cy="91.1" r="2" fill="${R}"/><text x="120.4" y="105" font-size="7" text-anchor="middle" fill="${A}" font-family="serif" font-weight="400">4</text><text x="15" y="21" font-size="7" text-anchor="end" fill="${K}" font-family="serif" font-weight="400">1</text><text x="15" y="60.0" font-size="8" text-anchor="end" fill="${K}" font-family="serif" font-weight="400">½</text><text x="86" y="116" font-size="7" text-anchor="middle" fill="${A}" font-family="serif" font-weight="400">emivite (5730 anni ciascuna)</text><text x="110" y="22" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="400" font-style="italic">(½)<tspan baseline-shift="super" font-size="6">t/5730</tspan></text>`);
  /* ==== FINE CAPITOLO 27 ==== */
  /* ==== CAPITOLO S3 ==== */
  const sS3 = (id, corpo) => `<svg data-d="ill-${id}" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img">${corpo}</svg>`;
  const TS3 = (x, y, t, sz, col, an, w) => `<text x="${x}" y="${y}" font-size="${sz||10}" text-anchor="${an||"middle"}" font-family="serif" fill="${col||K}"${w?` font-weight="${w}"`:""}>${t}</text>`;
  /* John Snow e la pompa di Broad Street */
  I.snowS3 = sS3("snowS3", `<rect width="160" height="120" fill="#f1ead8"/>
    ${[[0,34,160,10],[0,78,160,10],[44,0,10,120],[110,0,10,120]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="#c9bfa6" stroke-width="0.8"/>`).join("")}
    ${[[72,30],[78,30],[84,30],[90,30],[66,48],[72,50],[80,50],[88,48],[96,50],[60,30],[100,30],[74,58],[86,58],[58,52],[104,54],[80,66],[66,70],[94,70],[30,30],[130,52],[126,30],[24,52],[80,96],[136,96]].map(([x,y])=>`<rect x="${x-2}" y="${y-2}" width="4" height="3" fill="${K}"/>`).join("")}
    <circle cx="80" cy="39" r="5" fill="${B}" stroke="#fff" stroke-width="1.5"/>${TS3(80,116,"1854",11,K,"middle","700")}`);
  /* il paradosso di Simpson */
  I.simpsonS3 = sS3("simpsonS3", `<rect width="160" height="120" fill="${C}"/><line x1="8" y1="96" x2="154" y2="96" stroke="${K}" stroke-width="1.2"/>
    ${[[14,87.5,95,"lieve"],[62,30,40,"grave"],[110,76,51,"tutti"]].map(([x,a,b,t])=>`<rect x="${x}" y="${96-a*0.8}" width="16" height="${a*0.8}" fill="#9db8e6" stroke="${B}"/><rect x="${x+18}" y="${96-b*0.8}" width="16" height="${b*0.8}" fill="#f2b48a" stroke="${A}"/>${TS3(x+17,108,t,9,K)}${TS3(x+8,96-a*0.8-3,"A",8,B,"middle","700")}${TS3(x+26,96-b*0.8-3,"B",8,A,"middle","700")}`).join("")}`);
  /* il quartetto di Anscombe */
  I.anscombeS3 = sS3("anscombeS3", `<rect width="160" height="120" fill="${C}"/>${(() => {
    const X = [10,8,13,9,11,14,6,4,12,7,5], D = [[8.04,6.95,7.58,8.81,8.33,9.96,7.24,4.26,10.84,4.82,5.68],[9.14,8.14,8.74,8.77,9.26,8.1,6.13,3.1,9.13,7.26,4.74],[7.46,6.77,12.74,7.11,7.81,8.84,6.08,5.39,8.15,6.42,5.73],[6.58,5.76,7.71,8.84,8.47,7.04,5.25,12.5,5.56,7.91,6.89]];
    const X4 = [8,8,8,8,8,8,8,19,8,8,8];
    return D.map((ys, k) => { const ox = 6 + (k % 2) * 78, oy = 4 + Math.floor(k / 2) * 58, sx = v => ox + 4 + (v - 3) * 4.2, sy = v => oy + 52 - (v - 2) * 4;
      const xs = k === 3 ? X4 : X;
      return `<rect x="${ox}" y="${oy}" width="72" height="54" fill="#fff" stroke="#c9bfa6"/><line x1="${sx(3)}" y1="${sy(4.5)}" x2="${sx(19)}" y2="${sy(12.5)}" stroke="${A}" stroke-width="1.2"/>` +
        xs.map((x, j) => `<circle cx="${sx(x).toFixed(1)}" cy="${sy(ys[j]).toFixed(1)}" r="1.9" fill="${B}"/>`).join("") + TS3(ox + 8, oy + 10, ["I","II","III","IV"][k], 8, K, "start", "700"); }).join(""); })()}`);
  /* Gauss, Cerere e i minimi quadrati */
  I.gaussS3 = sS3("gaussS3", `<rect width="160" height="120" fill="#16213a"/>${[[12,14],[40,8],[70,20],[120,10],[148,30],[20,100],[60,108],[132,104],[100,90]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="0.9" fill="#fff"/>`).join("")}
    <circle cx="44" cy="60" r="11" fill="${G}"/><ellipse cx="80" cy="60" rx="62" ry="34" fill="none" stroke="#8fb3f0" stroke-width="1" stroke-dasharray="4 3"/>
    ${[[124,38,1],[129,44,-2],[133,50,1],[136,57,-1],[137,64,2]].map(([x,y,d])=>`<circle cx="${x+d}" cy="${y}" r="2" fill="#fff"/>`).join("")}
    <circle cx="120" cy="86" r="3" fill="#f28b82"/>${TS3(80,114,"1801",11,"#f6efe0","middle","700")}`);
  /* cioccolato e premi Nobel */
  I.cioccolatoS3 = sS3("cioccolatoS3", `<rect width="160" height="120" fill="${C}"/><rect x="10" y="24" width="50" height="62" fill="#6b3f22" stroke="#3e2412" stroke-width="2"/>
    ${[0,1,2,3].map(r=>[0,1].map(c=>`<rect x="${14+c*23}" y="${28+r*14.5}" width="19" height="11" fill="#7d4a28" stroke="#3e2412" stroke-width="0.8"/>`).join("")).join("")}
    <circle cx="124" cy="62" r="20" fill="${G}" stroke="#9a7300" stroke-width="2"/><circle cx="124" cy="62" r="13" fill="none" stroke="#9a7300"/><path d="M114 30 L124 44 L134 30" fill="none" stroke="${B}" stroke-width="5"/>
    <path d="M66 56 h30 l-6 -5 M96 56 l-6 5" stroke="${K}" stroke-width="1.6" fill="none"/>${TS3(81,46,"?",18,R,"middle","700")}${TS3(80,106,"correlazione ≠ causalità",11,R,"middle","700")}`);
  /* la legge di Moore */
  I.mooreS3 = sS3("mooreS3", `<rect width="160" height="120" fill="${C}"/><line x1="30" y1="100" x2="152" y2="100" stroke="${K}"/><line x1="30" y1="100" x2="30" y2="10" stroke="${K}"/>
    ${[["10",94],["1000",72],["10⁵",50],["10⁷",28]].map(([t,y])=>`<line x1="27" y1="${y}" x2="30" y2="${y}" stroke="${K}"/>${TS3(25,y+3,t,7,K,"end")}`).join("")}
    ${TS3(91,112,"anni",8,K)}<line x1="34" y1="94" x2="140" y2="26" stroke="${A}" stroke-width="1.6"/>
    ${[[38,93],[48,84],[58,81],[68,72],[78,68],[88,60],[98,52],[108,48],[118,40],[128,35],[136,28]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="${V}"/>`).join("")}
    <rect x="116" y="70" width="28" height="22" fill="#9aa4b0" stroke="${K}"/>${[0,1,2,3].map(k=>`<line x1="${119+k*7}" y1="66" x2="${119+k*7}" y2="70" stroke="${K}"/><line x1="${119+k*7}" y1="92" x2="${119+k*7}" y2="96" stroke="${K}"/>`).join("")}`);
  /* ==== FINE CAPITOLO S3 ==== */
                                                                /* ==== CAPITOLO 28 ==== */
  /* un goniometro circolare con le tacche dei gradi; 360 = 6 · 60 ha 24 divisori */
  I.gradi28 = s(`<rect width="160" height="120" fill="${C}"/><circle cx="62" cy="60" r="46" fill="#fff" stroke="${K}" stroke-width="1"/><line x1="108.0" y1="60.0" x2="101.0" y2="60.0" stroke="${K}" stroke-width="0.9"/><line x1="107.8" y1="56.0" x2="105.8" y2="56.2" stroke="${K}" stroke-width="0.5"/><line x1="107.3" y1="52.0" x2="103.4" y2="52.7" stroke="${K}" stroke-width="0.5"/><line x1="106.4" y1="48.1" x2="104.5" y2="48.6" stroke="${K}" stroke-width="0.5"/><line x1="105.2" y1="44.3" x2="101.5" y2="45.6" stroke="${K}" stroke-width="0.5"/><line x1="103.7" y1="40.6" x2="101.9" y2="41.4" stroke="${K}" stroke-width="0.5"/><line x1="101.8" y1="37.0" x2="95.8" y2="40.5" stroke="${K}" stroke-width="0.9"/><line x1="99.7" y1="33.6" x2="98.0" y2="34.8" stroke="${K}" stroke-width="0.5"/><line x1="97.2" y1="30.4" x2="94.2" y2="33.0" stroke="${K}" stroke-width="0.5"/><line x1="94.5" y1="27.5" x2="93.1" y2="28.9" stroke="${K}" stroke-width="0.5"/><line x1="91.6" y1="24.8" x2="89.0" y2="27.8" stroke="${K}" stroke-width="0.5"/><line x1="88.4" y1="22.3" x2="87.2" y2="24.0" stroke="${K}" stroke-width="0.5"/><line x1="85.0" y1="20.2" x2="81.5" y2="26.2" stroke="${K}" stroke-width="0.9"/><line x1="81.4" y1="18.3" x2="80.6" y2="20.1" stroke="${K}" stroke-width="0.5"/><line x1="77.7" y1="16.8" x2="76.4" y2="20.5" stroke="${K}" stroke-width="0.5"/><line x1="73.9" y1="15.6" x2="73.4" y2="17.5" stroke="${K}" stroke-width="0.5"/><line x1="70.0" y1="14.7" x2="69.3" y2="18.6" stroke="${K}" stroke-width="0.5"/><line x1="66.0" y1="14.2" x2="65.8" y2="16.2" stroke="${K}" stroke-width="0.5"/><line x1="62.0" y1="14.0" x2="62.0" y2="21.0" stroke="${K}" stroke-width="0.9"/><line x1="58.0" y1="14.2" x2="58.2" y2="16.2" stroke="${K}" stroke-width="0.5"/><line x1="54.0" y1="14.7" x2="54.7" y2="18.6" stroke="${K}" stroke-width="0.5"/><line x1="50.1" y1="15.6" x2="50.6" y2="17.5" stroke="${K}" stroke-width="0.5"/><line x1="46.3" y1="16.8" x2="47.6" y2="20.5" stroke="${K}" stroke-width="0.5"/><line x1="42.6" y1="18.3" x2="43.4" y2="20.1" stroke="${K}" stroke-width="0.5"/><line x1="39.0" y1="20.2" x2="42.5" y2="26.2" stroke="${K}" stroke-width="0.9"/><line x1="35.6" y1="22.3" x2="36.8" y2="24.0" stroke="${K}" stroke-width="0.5"/><line x1="32.4" y1="24.8" x2="35.0" y2="27.8" stroke="${K}" stroke-width="0.5"/><line x1="29.5" y1="27.5" x2="30.9" y2="28.9" stroke="${K}" stroke-width="0.5"/><line x1="26.8" y1="30.4" x2="29.8" y2="33.0" stroke="${K}" stroke-width="0.5"/><line x1="24.3" y1="33.6" x2="26.0" y2="34.8" stroke="${K}" stroke-width="0.5"/><line x1="22.2" y1="37.0" x2="28.2" y2="40.5" stroke="${K}" stroke-width="0.9"/><line x1="20.3" y1="40.6" x2="22.1" y2="41.4" stroke="${K}" stroke-width="0.5"/><line x1="18.8" y1="44.3" x2="22.5" y2="45.6" stroke="${K}" stroke-width="0.5"/><line x1="17.6" y1="48.1" x2="19.5" y2="48.6" stroke="${K}" stroke-width="0.5"/><line x1="16.7" y1="52.0" x2="20.6" y2="52.7" stroke="${K}" stroke-width="0.5"/><line x1="16.2" y1="56.0" x2="18.2" y2="56.2" stroke="${K}" stroke-width="0.5"/><line x1="16.0" y1="60.0" x2="23.0" y2="60.0" stroke="${K}" stroke-width="0.9"/><line x1="16.2" y1="64.0" x2="18.2" y2="63.8" stroke="${K}" stroke-width="0.5"/><line x1="16.7" y1="68.0" x2="20.6" y2="67.3" stroke="${K}" stroke-width="0.5"/><line x1="17.6" y1="71.9" x2="19.5" y2="71.4" stroke="${K}" stroke-width="0.5"/><line x1="18.8" y1="75.7" x2="22.5" y2="74.4" stroke="${K}" stroke-width="0.5"/><line x1="20.3" y1="79.4" x2="22.1" y2="78.6" stroke="${K}" stroke-width="0.5"/><line x1="22.2" y1="83.0" x2="28.2" y2="79.5" stroke="${K}" stroke-width="0.9"/><line x1="24.3" y1="86.4" x2="26.0" y2="85.2" stroke="${K}" stroke-width="0.5"/><line x1="26.8" y1="89.6" x2="29.8" y2="87.0" stroke="${K}" stroke-width="0.5"/><line x1="29.5" y1="92.5" x2="30.9" y2="91.1" stroke="${K}" stroke-width="0.5"/><line x1="32.4" y1="95.2" x2="35.0" y2="92.2" stroke="${K}" stroke-width="0.5"/><line x1="35.6" y1="97.7" x2="36.8" y2="96.0" stroke="${K}" stroke-width="0.5"/><line x1="39.0" y1="99.8" x2="42.5" y2="93.8" stroke="${K}" stroke-width="0.9"/><line x1="42.6" y1="101.7" x2="43.4" y2="99.9" stroke="${K}" stroke-width="0.5"/><line x1="46.3" y1="103.2" x2="47.6" y2="99.5" stroke="${K}" stroke-width="0.5"/><line x1="50.1" y1="104.4" x2="50.6" y2="102.5" stroke="${K}" stroke-width="0.5"/><line x1="54.0" y1="105.3" x2="54.7" y2="101.4" stroke="${K}" stroke-width="0.5"/><line x1="58.0" y1="105.8" x2="58.2" y2="103.8" stroke="${K}" stroke-width="0.5"/><line x1="62.0" y1="106.0" x2="62.0" y2="99.0" stroke="${K}" stroke-width="0.9"/><line x1="66.0" y1="105.8" x2="65.8" y2="103.8" stroke="${K}" stroke-width="0.5"/><line x1="70.0" y1="105.3" x2="69.3" y2="101.4" stroke="${K}" stroke-width="0.5"/><line x1="73.9" y1="104.4" x2="73.4" y2="102.5" stroke="${K}" stroke-width="0.5"/><line x1="77.7" y1="103.2" x2="76.4" y2="99.5" stroke="${K}" stroke-width="0.5"/><line x1="81.4" y1="101.7" x2="80.6" y2="99.9" stroke="${K}" stroke-width="0.5"/><line x1="85.0" y1="99.8" x2="81.5" y2="93.8" stroke="${K}" stroke-width="0.9"/><line x1="88.4" y1="97.7" x2="87.2" y2="96.0" stroke="${K}" stroke-width="0.5"/><line x1="91.6" y1="95.2" x2="89.0" y2="92.2" stroke="${K}" stroke-width="0.5"/><line x1="94.5" y1="92.5" x2="93.1" y2="91.1" stroke="${K}" stroke-width="0.5"/><line x1="97.2" y1="89.6" x2="94.2" y2="87.0" stroke="${K}" stroke-width="0.5"/><line x1="99.7" y1="86.4" x2="98.0" y2="85.2" stroke="${K}" stroke-width="0.5"/><line x1="101.8" y1="83.0" x2="95.8" y2="79.5" stroke="${K}" stroke-width="0.9"/><line x1="103.7" y1="79.4" x2="101.9" y2="78.6" stroke="${K}" stroke-width="0.5"/><line x1="105.2" y1="75.7" x2="101.5" y2="74.4" stroke="${K}" stroke-width="0.5"/><line x1="106.4" y1="71.9" x2="104.5" y2="71.4" stroke="${K}" stroke-width="0.5"/><line x1="107.3" y1="68.0" x2="103.4" y2="67.3" stroke="${K}" stroke-width="0.5"/><line x1="107.8" y1="64.0" x2="105.8" y2="63.8" stroke="${K}" stroke-width="0.5"/><text x="93.0" y="63.0" font-size="7" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">0°</text><text x="62.0" y="32.0" font-size="7" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">90°</text><text x="31.0" y="63.0" font-size="7" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">180°</text><text x="62.0" y="94.0" font-size="7" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">270°</text><path d="M62.0 60.0 L108.0 60.0" fill="none" stroke="${R}" stroke-width="1.2" stroke-linejoin="round"/><path d="M62.0 60.0 L108.0 59.2" fill="none" stroke="${R}" stroke-width="0.6" stroke-linejoin="round"/><text x="136.0" y="34.0" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">1° = 60′</text><text x="136.0" y="50.0" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">1′ = 60″</text><text x="136.0" y="74.0" font-size="9" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">360 =</text><text x="136.0" y="86.0" font-size="9" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">6 · 60</text><text x="136.0" y="104.0" font-size="8" text-anchor="middle" fill="${A}" font-family="serif" font-weight="700" font-style="italic">24 divisori</text>`);
  /* la corda di un arco 2α e la sua metà, il seno, in una circonferenza di raggio 60 parti come nella tavola di Tolomeo */
  I.tolomeo28 = s(`<rect width="160" height="120" fill="${C}"/><circle cx="70" cy="62" r="48" fill="#fff" stroke="${K}" stroke-width="1"/><path d="M107.8 32.4 L107.8 91.6" fill="none" stroke="${B}" stroke-width="2" stroke-linejoin="round"/><path d="M70.0 62.0 L107.8 32.4" fill="none" stroke="${K}" stroke-width="0.9" stroke-linejoin="round"/><path d="M70.0 62.0 L107.8 91.6" fill="none" stroke="${K}" stroke-width="0.9" stroke-linejoin="round"/><path d="M107.8 62.0 L107.8 32.4" fill="none" stroke="${R}" stroke-width="2.4" stroke-linejoin="round"/><path d="M79.5 69.4 L79.8 69.0 L80.1 68.5 L80.4 68.1 L80.6 67.6 L80.8 67.1 L81.1 66.7 L81.3 66.2 L81.4 65.7 L81.6 65.1 L81.7 64.6 L81.8 64.1 L81.9 63.6 L82.0 63.1 L82.0 62.5 L82.0 62.0 L82.0 61.5 L82.0 60.9 L81.9 60.4 L81.8 59.9 L81.7 59.4 L81.6 58.9 L81.4 58.3 L81.3 57.8 L81.1 57.3 L80.8 56.9 L80.6 56.4 L80.4 55.9 L80.1 55.5 L79.8 55.0 L79.5 54.6" fill="none" stroke="${A}" stroke-width="1" stroke-linejoin="round"/><text x="66.0" y="66.0" font-size="8" text-anchor="end" fill="${A}" font-family="serif" font-weight="700">2α</text><text x="111.8" y="49.2" font-size="8" text-anchor="start" fill="${R}" font-family="serif" font-weight="700">seno</text><text x="111.8" y="84.0" font-size="8" text-anchor="start" fill="${B}" font-family="serif" font-weight="700">corda</text><text x="50.0" y="40.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400" font-style="italic">r = 60</text><text x="80.0" y="116.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700" font-style="italic">Almagesto, II secolo d.C.</text>`);
  /* cartello della salita del 10% e il triangolo con 100 m in orizzontale e 10 m in verticale (dislivello disegnato più alto per leggibilità) */
  I.pendenza28 = s(`<rect width="160" height="120" fill="${C}"/><path d="M40 14 L70 66 L10 66 Z" fill="#fff" stroke="${R}" stroke-width="5" stroke-linejoin="round"/><path d="M22.0 58.0 L58.0 46.0" fill="none" stroke="${K}" stroke-width="2.6" stroke-linejoin="round"/><text x="40.0" y="40.0" font-size="11" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">10%</text><line x1="40.0" y1="66.0" x2="40.0" y2="100.0" stroke="#8a8478" stroke-width="3"/><path d="M80.0 92.0 L140.0 92.0 L140.0 74.0 L80.0 92.0" fill="none" stroke="${B}" stroke-width="1.4" stroke-linejoin="round"/><text x="110.0" y="103.0" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">100 m</text><text x="137.0" y="70.0" font-size="8" text-anchor="end" fill="${B}" font-family="serif" font-weight="700">10 m</text><text x="102.0" y="114.0" font-size="8" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">α ≈ 5,7°</text><text x="118.0" y="40.0" font-size="9" text-anchor="middle" fill="${V}" font-family="serif" font-weight="700">tan α = 0,1</text>`);
  /* un bastone verticale alto h e la sua ombra lunga h · cot α, con il raggio di Sole che forma con il terreno l'angolo α */
  I.ombra28 = s(`<rect width="160" height="120" fill="${C}"/><rect x="0" y="92" width="160" height="28" fill="#e6dfcf"/><circle cx="138.3" cy="28.0" r="9" fill="${G}"/><line x1="104.0" y1="92.0" x2="104.0" y2="52.0" stroke="${K}" stroke-width="3"/><path d="M46.9 92.0 L104.0 92.0" fill="none" stroke="#6b6458" stroke-width="6" stroke-linejoin="round"/><path d="M138.3 28.0 L46.9 92.0" fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="3 2" stroke-linejoin="round"/><path d="M62.9 92.0 L62.9 91.5 L62.8 91.0 L62.8 90.5 L62.8 90.1 L62.7 89.6 L62.6 89.1 L62.5 88.6 L62.4 88.1 L62.3 87.7 L62.1 87.2 L62.0 86.7 L61.8 86.3 L61.6 85.8 L61.4 85.4 L61.2 84.9 L61.0 84.5 L60.8 84.1 L60.5 83.6 L60.3 83.2 L60.0 82.8" fill="none" stroke="${R}" stroke-width="1" stroke-linejoin="round"/><text x="68.9" y="88.0" font-size="9" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">α</text><text x="109.0" y="72.0" font-size="10" text-anchor="start" fill="${K}" font-family="serif" font-weight="700" font-style="italic">h</text><text x="75.4" y="105.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">ombra = h · cot α</text>`);
  /* la retta tangente (tangens, che tocca) in A e la retta secante (secans, che taglia) dal centro fino a T */
  I.fincke28 = s(`<rect width="160" height="120" fill="${C}"/><circle cx="52" cy="66" r="34" fill="#fff" stroke="${K}" stroke-width="1"/><line x1="86.0" y1="112.0" x2="86.0" y2="8.0" stroke="${V}" stroke-width="1.8"/><path d="M52.0 66.0 L86.0 35.4" fill="none" stroke="${A}" stroke-width="1.8" stroke-linejoin="round"/><circle cx="86" cy="66" r="2.2" fill="${K}"/><circle cx="86.0" cy="35.4" r="2.2" fill="${K}"/><text x="90.0" y="69.0" font-size="8" text-anchor="start" fill="${K}" font-family="serif" font-weight="700">A</text><text x="90.0" y="33.4" font-size="8" text-anchor="start" fill="${K}" font-family="serif" font-weight="700">T</text><text x="92.0" y="104.0" font-size="9" text-anchor="start" fill="${V}" font-family="serif" font-weight="700" font-style="italic">tangens</text><text x="54.0" y="82.0" font-size="9" text-anchor="middle" fill="${A}" font-family="serif" font-weight="700" font-style="italic">secans</text><text x="128.0" y="30.0" font-size="9" text-anchor="middle" fill="${V}" font-family="serif" font-weight="700">tocca</text><text x="128.0" y="50.0" font-size="9" text-anchor="middle" fill="${A}" font-family="serif" font-weight="700">taglia</text><text x="128.0" y="96.0" font-size="10" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">1583</text>`);
  /* le due squadrette da disegno: il triangolo rettangolo isoscele con gli angoli di 45° e quello con gli angoli di 30° e 60°, con il cateto minore a metà dell'ipotenusa */
  I.squadre28 = s(`<rect width="160" height="120" fill="${C}"/><path d="M12 104 L68 104 L12 48 Z" fill="#cfe0f5" fill-opacity=".7" stroke="${B}" stroke-width="1.5"/><text x="18.0" y="99.0" font-size="7" text-anchor="start" fill="${B}" font-family="serif" font-weight="700">90°</text><text x="54.0" y="100.0" font-size="7" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">45°</text><text x="18.0" y="64.0" font-size="7" text-anchor="start" fill="${B}" font-family="serif" font-weight="700">45°</text><path d="M90 104 L134 104 L90 27.8 Z" fill="#f6d7c3" fill-opacity=".7" stroke="${A}" stroke-width="1.5"/><text x="96.0" y="99.0" font-size="7" text-anchor="start" fill="${A}" font-family="serif" font-weight="700">90°</text><text x="121.0" y="100.0" font-size="7" text-anchor="middle" fill="${A}" font-family="serif" font-weight="700">60°</text><text x="95.0" y="45.8" font-size="7" text-anchor="start" fill="${A}" font-family="serif" font-weight="700">30°</text><text x="112.0" y="115.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400" font-style="italic">a</text><text x="126.0" y="61.9" font-size="8" text-anchor="start" fill="${K}" font-family="serif" font-weight="400" font-style="italic">2a</text>`);
  /* una pagina di tavole: a sinistra gli angoli da 0° a 45° dall'alto in basso, a destra da 45° a 90° dal basso in alto; i seni di una colonna sono i coseni dell'altra */
  I.tavole28 = s(`<rect width="160" height="120" fill="#ece6d6"/><rect x="22" y="8" width="116" height="104" fill="#fbf8f1" stroke="${K}" stroke-width="0.8"/><text x="56.0" y="20.0" font-size="8" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">seno</text><text x="102.0" y="20.0" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">coseno</text><text x="56.0" y="106.0" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">coseno</text><text x="102.0" y="106.0" font-size="8" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">seno</text><text x="26.0" y="32.0" font-size="7" text-anchor="start" fill="${K}" font-family="serif" font-weight="700">0°</text><text x="56.0" y="32.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">0,0000</text><text x="102.0" y="32.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">1,0000</text><text x="134.0" y="32.0" font-size="7" text-anchor="end" fill="${K}" font-family="serif" font-weight="700">90°</text><text x="26.0" y="45.0" font-size="7" text-anchor="start" fill="${K}" font-family="serif" font-weight="700">10°</text><text x="56.0" y="45.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">0,1736</text><text x="102.0" y="45.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">0,9848</text><text x="134.0" y="45.0" font-size="7" text-anchor="end" fill="${K}" font-family="serif" font-weight="700">80°</text><text x="26.0" y="58.0" font-size="7" text-anchor="start" fill="${K}" font-family="serif" font-weight="700">20°</text><text x="56.0" y="58.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">0,3420</text><text x="102.0" y="58.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">0,9397</text><text x="134.0" y="58.0" font-size="7" text-anchor="end" fill="${K}" font-family="serif" font-weight="700">70°</text><text x="26.0" y="71.0" font-size="7" text-anchor="start" fill="${K}" font-family="serif" font-weight="700">30°</text><text x="56.0" y="71.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">0,5000</text><text x="102.0" y="71.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">0,8660</text><text x="134.0" y="71.0" font-size="7" text-anchor="end" fill="${K}" font-family="serif" font-weight="700">60°</text><text x="26.0" y="84.0" font-size="7" text-anchor="start" fill="${K}" font-family="serif" font-weight="700">40°</text><text x="56.0" y="84.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">0,6428</text><text x="102.0" y="84.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">0,7660</text><text x="134.0" y="84.0" font-size="7" text-anchor="end" fill="${K}" font-family="serif" font-weight="700">50°</text><text x="26.0" y="97.0" font-size="7" text-anchor="start" fill="${K}" font-family="serif" font-weight="700">45°</text><text x="56.0" y="97.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">0,7071</text><text x="102.0" y="97.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">0,7071</text><text x="134.0" y="97.0" font-size="7" text-anchor="end" fill="${K}" font-family="serif" font-weight="700">45°</text><line x1="40.0" y1="24.0" x2="40.0" y2="100.0" stroke="${K}" stroke-width="0.4"/><line x1="120.0" y1="24.0" x2="120.0" y2="100.0" stroke="${K}" stroke-width="0.4"/>`);
  /* tasti di una calcolatrice: sopra sin, cos e tan sono scritti sin⁻¹, cos⁻¹, tan⁻¹, cioè arcsin, arccos, arctan; sul display 0,5235987756, cioè π/6 */
  I.tasti28 = s(`<rect width="160" height="120" fill="${C}"/><rect x="18" y="8" width="124" height="104" rx="8" fill="${K}"/><rect x="28" y="16" width="104" height="26" fill="#cfe0c3"/><text x="128.0" y="34.0" font-size="10" text-anchor="end" fill="${K}" font-family="serif" font-weight="700">0,5235987756</text><rect x="30" y="66" width="28" height="18" rx="3" fill="#8f8676"/><text x="44.0" y="79.0" font-size="9" text-anchor="middle" fill="#fff" font-family="serif" font-weight="700">sin</text><text x="44.0" y="61.0" font-size="7" text-anchor="middle" fill="${G}" font-family="serif" font-weight="700">sin<tspan dy="-3" font-size="6">−1</tspan></text><rect x="66" y="66" width="28" height="18" rx="3" fill="#8f8676"/><text x="80.0" y="79.0" font-size="9" text-anchor="middle" fill="#fff" font-family="serif" font-weight="700">cos</text><text x="80.0" y="61.0" font-size="7" text-anchor="middle" fill="${G}" font-family="serif" font-weight="700">cos<tspan dy="-3" font-size="6">−1</tspan></text><rect x="102" y="66" width="28" height="18" rx="3" fill="#8f8676"/><text x="116.0" y="79.0" font-size="9" text-anchor="middle" fill="#fff" font-family="serif" font-weight="700">tan</text><text x="116.0" y="61.0" font-size="7" text-anchor="middle" fill="${G}" font-family="serif" font-weight="700">tan<tspan dy="-3" font-size="6">−1</tspan></text><rect x="30" y="92" width="28" height="12" rx="3" fill="${A}"/><text x="44.0" y="101.0" font-size="6" text-anchor="middle" fill="#fff" font-family="serif" font-weight="700">SHIFT</text><text x="110.0" y="101.0" font-size="8" text-anchor="middle" fill="${G}" font-family="serif" font-weight="700">= arcsin</text>`);
  /* un pendolo con una pallina arancione che, oscillando, traccia una sinusoide rossa su un foglio che scorre */
  I.pendolo28 = s(`<rect width="160" height="120" fill="${C}"/><line x1="20.0" y1="8.0" x2="70.0" y2="8.0" stroke="${K}" stroke-width="2"/><line x1="45.0" y1="8.0" x2="53.9" y2="73.8" stroke="${K}" stroke-width="1"/><circle cx="53.9" cy="73.8" r="5" fill="${A}"/><rect x="10" y="88" width="146" height="26" fill="#fff" stroke="${K}" stroke-width="0.6"/><path d="M53.9 92.0 L54.9 92.1 L55.9 92.2 L56.9 92.5 L57.9 92.9 L58.9 93.4 L59.9 93.9 L60.9 94.6 L61.9 95.3 L62.9 96.1 L63.9 97.0 L64.9 97.9 L65.9 98.9 L66.9 99.9 L67.9 100.9 L68.9 101.9 L69.9 102.8 L70.9 103.8 L71.9 104.7 L72.9 105.6 L73.9 106.5 L74.9 107.2 L75.9 107.9 L76.9 108.5 L77.9 109.0 L78.9 109.4 L79.9 109.7 L80.9 109.9 L81.9 110.0 L82.9 110.0 L83.9 109.8 L84.9 109.6 L85.9 109.2 L86.9 108.8 L87.9 108.2 L88.9 107.6 L89.9 106.9 L90.9 106.1 L91.9 105.2 L92.9 104.3 L93.9 103.4 L94.9 102.4 L95.9 101.4 L96.9 100.4 L97.9 99.4 L98.9 98.4 L99.9 97.5 L100.9 96.6 L101.9 95.8 L102.9 95.0 L103.9 94.3 L104.9 93.7 L105.9 93.1 L106.9 92.7 L107.9 92.4 L108.9 92.1 L109.9 92.0 L110.9 92.0 L111.9 92.1 L112.9 92.3 L113.9 92.7 L114.9 93.1 L115.9 93.6 L116.9 94.2 L117.9 94.9 L118.9 95.7 L119.9 96.5 L120.9 97.4 L121.9 98.4 L122.9 99.3 L123.9 100.3 L124.9 101.3 L125.9 102.3 L126.9 103.3 L127.9 104.2 L128.9 105.2 L129.9 106.0 L130.9 106.8 L131.9 107.5 L132.9 108.2 L133.9 108.7 L134.9 109.2 L135.9 109.6 L136.9 109.8 L137.9 110.0 L138.9 110.0 L139.9 109.9 L140.9 109.7 L141.9 109.4 L142.9 109.0 L143.9 108.6 L144.9 108.0 L145.9 107.3 L146.9 106.5 L147.9 105.7 L148.9 104.8 L149.9 103.9 L150.9 102.9 L151.9 102.0 L152.9 101.0" fill="none" stroke="${R}" stroke-width="1.4" stroke-linejoin="round"/><text x="150.0" y="84.0" font-size="10" text-anchor="end" fill="${K}" font-family="serif" font-weight="700">→</text><text x="118.0" y="36.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">T = 2π√(L/g)</text>`);
  /* un diapason grigio e, accanto, un'onda sinusoidale blu; scritta la = 440 Hz */
  I.diapason28 = s(`<rect width="160" height="120" fill="${C}"/><path d="M26 20 L26 62 Q26 76 38 76 Q50 76 50 62 L50 20" fill="none" stroke="#8a8478" stroke-width="5"/><line x1="38.0" y1="76.0" x2="38.0" y2="108.0" stroke="#8a8478" stroke-width="5"/><path d="M64.0 60.0 L65.0 57.0 L66.0 54.1 L67.0 51.4 L68.0 48.9 L69.0 46.7 L70.0 44.9 L71.0 43.4 L72.0 42.5 L73.0 42.0 L74.0 42.1 L75.0 42.6 L76.0 43.6 L77.0 45.1 L78.0 47.0 L79.0 49.2 L80.0 51.8 L81.0 54.5 L82.0 57.5 L83.0 60.5 L84.0 63.4 L85.0 66.3 L86.0 69.0 L87.0 71.5 L88.0 73.6 L89.0 75.4 L90.0 76.7 L91.0 77.6 L92.0 78.0 L93.0 77.9 L94.0 77.3 L95.0 76.2 L96.0 74.6 L97.0 72.7 L98.0 70.4 L99.0 67.8 L100.0 65.0 L101.0 62.1 L102.0 59.1 L103.0 56.1 L104.0 53.3 L105.0 50.6 L106.0 48.2 L107.0 46.1 L108.0 44.4 L109.0 43.1 L110.0 42.3 L111.0 42.0 L112.0 42.2 L113.0 42.9 L114.0 44.0 L115.0 45.6 L116.0 47.6 L117.0 50.0 L118.0 52.6 L119.0 55.4 L120.0 58.4 L121.0 61.4 L122.0 64.3 L123.0 67.2 L124.0 69.8 L125.0 72.2 L126.0 74.2 L127.0 75.8 L128.0 77.0 L129.0 77.8 L130.0 78.0 L131.0 77.7 L132.0 77.0 L133.0 75.8 L134.0 74.1 L135.0 72.0 L136.0 69.7 L137.0 67.0 L138.0 64.2 L139.0 61.2 L140.0 58.2 L141.0 55.3 L142.0 52.4 L143.0 49.8 L144.0 47.5 L145.0 45.5 L146.0 44.0 L147.0 42.8 L148.0 42.2 L149.0 42.0 L150.0 42.3 L151.0 43.2 L152.0 44.5 L153.0 46.2" fill="none" stroke="${B}" stroke-width="1.6" stroke-linejoin="round"/><line x1="62.0" y1="60.0" x2="156.0" y2="60.0" stroke="${K}" stroke-width="0.5"/><text x="108.0" y="98.0" font-size="10" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">la = 440 Hz</text><text x="108.0" y="22.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400" font-style="italic">440 oscillazioni al secondo</text>`);
  /* una presa elettrica e la tensione sinusoidale arancione: un ciclo dura 0,02 s, cioè 50 cicli al secondo, con il valore massimo di circa 325 V */
  I.corrente28 = s(`<rect width="160" height="120" fill="${C}"/><rect x="10" y="30" width="44" height="60" rx="6" fill="#fff" stroke="${K}" stroke-width="1"/><circle cx="32" cy="60" r="16" fill="#f1ede4" stroke="${K}" stroke-width="0.8"/><circle cx="26" cy="60" r="2.6" fill="${K}"/><circle cx="38" cy="60" r="2.6" fill="${K}"/><line x1="64.0" y1="62.0" x2="156.0" y2="62.0" stroke="${K}" stroke-width="0.5"/><path d="M64.0 62.0 L65.0 58.3 L66.0 54.7 L67.0 51.2 L68.0 47.9 L69.0 45.0 L70.0 42.4 L71.0 40.1 L72.0 38.3 L73.0 37.1 L74.0 36.3 L75.0 36.0 L76.0 36.3 L77.0 37.1 L78.0 38.3 L79.0 40.1 L80.0 42.4 L81.0 45.0 L82.0 47.9 L83.0 51.2 L84.0 54.7 L85.0 58.3 L86.0 62.0 L87.0 65.7 L88.0 69.3 L89.0 72.8 L90.0 76.1 L91.0 79.0 L92.0 81.6 L93.0 83.9 L94.0 85.7 L95.0 86.9 L96.0 87.7 L97.0 88.0 L98.0 87.7 L99.0 86.9 L100.0 85.7 L101.0 83.9 L102.0 81.6 L103.0 79.0 L104.0 76.1 L105.0 72.8 L106.0 69.3 L107.0 65.7 L108.0 62.0 L109.0 58.3 L110.0 54.7 L111.0 51.2 L112.0 47.9 L113.0 45.0 L114.0 42.4 L115.0 40.1 L116.0 38.3 L117.0 37.1 L118.0 36.3 L119.0 36.0 L120.0 36.3 L121.0 37.1 L122.0 38.3 L123.0 40.1 L124.0 42.4 L125.0 45.0 L126.0 47.9 L127.0 51.2 L128.0 54.7 L129.0 58.3 L130.0 62.0 L131.0 65.7 L132.0 69.3 L133.0 72.8 L134.0 76.1 L135.0 79.0 L136.0 81.6 L137.0 83.9 L138.0 85.7 L139.0 86.9 L140.0 87.7 L141.0 88.0 L142.0 87.7 L143.0 86.9 L144.0 85.7 L145.0 83.9 L146.0 81.6 L147.0 79.0 L148.0 76.1 L149.0 72.8 L150.0 69.3 L151.0 65.7 L152.0 62.0" fill="none" stroke="${A}" stroke-width="1.6" stroke-linejoin="round"/><text x="75.0" y="30.0" font-size="7" text-anchor="middle" fill="${A}" font-family="serif" font-weight="700">325 V</text><text x="86.0" y="108.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">0,02 s</text><line x1="64.0" y1="100.0" x2="108.0" y2="100.0" stroke="${K}" stroke-width="0.6"/><text x="110.0" y="18.0" font-size="11" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">50 Hz</text>`);
  /* ==== FINE CAPITOLO 28 ==== */
  /* ==== CAPITOLO 29 ==== */
  /* Tolomeo: un quadrilatero inscritto in una circonferenza con le diagonali (teorema di Tolomeo) e una riga della tavola delle corde */
  I.tolomeo29 = s(`<rect width="160" height="120" fill="${C}"/><circle cx="58" cy="62" r="42" fill="#fff" stroke="${K}" stroke-width="1"/><polygon points="18.5,76.4 43.6,22.5 90.2,35.0 79.0,98.4" fill="#fbe9a6" fill-opacity="0.6" stroke="${B}" stroke-width="1.4"/><line x1="18.5" y1="76.4" x2="90.2" y2="35.0" stroke="${A}" stroke-width="1.2"/><line x1="43.6" y1="22.5" x2="79.0" y2="98.4" stroke="${A}" stroke-width="1.2"/><text x="11.0" y="82.1" font-size="9" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">A</text><text x="40.9" y="18.0" font-size="9" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">B</text><text x="96.3" y="32.9" font-size="9" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">C</text><text x="83.0" y="108.3" font-size="9" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">D</text><rect x="108" y="22" width="46" height="62" fill="#fff" stroke="#b9b09c" stroke-width="0.7"/><text x="131.0" y="32.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">arco</text><text x="131.0" y="44.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">30°</text><text x="131.0" y="54.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">60°</text><text x="131.0" y="64.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">90°</text><text x="131.0" y="76.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">…</text><text x="80.0" y="114.0" font-size="9" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700" font-style="italic">corda di 2α = 2r sin α</text><text x="131.0" y="16.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400" font-style="italic">Almagesto</text>`);
  /* cuffie che spengono il rumore: il rumore (grigio) più l'onda rovesciata (blu) dà una linea piatta (rossa) */
  I.cuffie29 = s(`<rect width="160" height="120" fill="${C}"/><path d="M14 70 Q14 18 40 18 Q66 18 66 70" fill="none" stroke="${K}" stroke-width="4"/><rect x="6" y="62" width="16" height="30" rx="5" fill="${B}"/><rect x="58" y="62" width="16" height="30" rx="5" fill="${B}"/><path d="M70.0 28.0 L71.3 25.9 L72.7 23.9 L74.0 22.1 L75.3 20.6 L76.7 19.3 L78.0 18.5 L79.3 18.1 L80.7 18.1 L82.0 18.5 L83.3 19.3 L84.7 20.6 L86.0 22.1 L87.3 23.9 L88.7 25.9 L90.0 28.0 L91.3 30.1 L92.7 32.1 L94.0 33.9 L95.3 35.4 L96.7 36.7 L98.0 37.5 L99.3 37.9 L100.7 37.9 L102.0 37.5 L103.3 36.7 L104.7 35.4 L106.0 33.9 L107.3 32.1 L108.7 30.1 L110.0 28.0 L111.3 25.9 L112.7 23.9 L114.0 22.1 L115.3 20.6 L116.7 19.3 L118.0 18.5 L119.3 18.1 L120.7 18.1 L122.0 18.5 L123.3 19.3 L124.7 20.6 L126.0 22.1 L127.3 23.9 L128.7 25.9 L130.0 28.0 L131.3 30.1 L132.7 32.1 L134.0 33.9 L135.3 35.4 L136.7 36.7 L138.0 37.5 L139.3 37.9 L140.7 37.9 L142.0 37.5 L143.3 36.7 L144.7 35.4 L146.0 33.9 L147.3 32.1 L148.7 30.1 L150.0 28.0" fill="none" stroke="#9aa4b8" stroke-width="1.8"/><text x="150.0" y="18.0" font-size="7" text-anchor="end" fill="${K}" font-family="serif" font-weight="400">rumore</text><path d="M70.0 62.0 L71.3 64.1 L72.7 66.1 L74.0 67.9 L75.3 69.4 L76.7 70.7 L78.0 71.5 L79.3 71.9 L80.7 71.9 L82.0 71.5 L83.3 70.7 L84.7 69.4 L86.0 67.9 L87.3 66.1 L88.7 64.1 L90.0 62.0 L91.3 59.9 L92.7 57.9 L94.0 56.1 L95.3 54.6 L96.7 53.3 L98.0 52.5 L99.3 52.1 L100.7 52.1 L102.0 52.5 L103.3 53.3 L104.7 54.6 L106.0 56.1 L107.3 57.9 L108.7 59.9 L110.0 62.0 L111.3 64.1 L112.7 66.1 L114.0 67.9 L115.3 69.4 L116.7 70.7 L118.0 71.5 L119.3 71.9 L120.7 71.9 L122.0 71.5 L123.3 70.7 L124.7 69.4 L126.0 67.9 L127.3 66.1 L128.7 64.1 L130.0 62.0 L131.3 59.9 L132.7 57.9 L134.0 56.1 L135.3 54.6 L136.7 53.3 L138.0 52.5 L139.3 52.1 L140.7 52.1 L142.0 52.5 L143.3 53.3 L144.7 54.6 L146.0 56.1 L147.3 57.9 L148.7 59.9 L150.0 62.0" fill="none" stroke="${B}" stroke-width="1.8"/><text x="150.0" y="80.0" font-size="7" text-anchor="end" fill="${B}" font-family="serif" font-weight="400">onda rovesciata</text><line x1="70" y1="100" x2="150" y2="100" stroke="${R}" stroke-width="2"/><text x="150.0" y="112.0" font-size="8" text-anchor="end" fill="${R}" font-family="serif" font-weight="700">somma = 0</text><text x="110.0" y="89.0" font-size="11" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">+</text>`);
  /* la gittata: con la stessa velocità, 45° arriva più lontano; 30° e 60° arrivano nello stesso punto */
  I.gittata29 = s(`<rect width="160" height="120" fill="${C}"/><line x1="6" y1="104" x2="156" y2="104" stroke="${K}" stroke-width="1"/><path d="M12.0 104.0 L14.0 102.9 L15.9 101.8 L17.9 100.8 L19.9 99.8 L21.8 98.8 L23.8 97.9 L25.7 97.0 L27.7 96.1 L29.7 95.3 L31.6 94.6 L33.6 93.8 L35.6 93.1 L37.5 92.5 L39.5 91.8 L41.4 91.2 L43.4 90.7 L45.4 90.2 L47.3 89.7 L49.3 89.3 L51.3 88.9 L53.2 88.5 L55.2 88.2 L57.1 87.9 L59.1 87.7 L61.1 87.5 L63.0 87.3 L65.0 87.2 L67.0 87.1 L68.9 87.0 L70.9 87.0 L72.9 87.0 L74.8 87.1 L76.8 87.2 L78.7 87.3 L80.7 87.5 L82.7 87.7 L84.6 87.9 L86.6 88.2 L88.6 88.5 L90.5 88.9 L92.5 89.3 L94.4 89.7 L96.4 90.2 L98.4 90.7 L100.3 91.2 L102.3 91.8 L104.3 92.5 L106.2 93.1 L108.2 93.8 L110.1 94.6 L112.1 95.3 L114.1 96.1 L116.0 97.0 L118.0 97.9 L120.0 98.8 L121.9 99.8 L123.9 100.8 L125.9 101.8 L127.8 102.9 L129.8 104.0" fill="none" stroke="${V}" stroke-width="1.6"/><path d="M12.0 104.0 L14.0 100.7 L15.9 97.4 L17.9 94.3 L19.9 91.3 L21.8 88.4 L23.8 85.6 L25.7 83.0 L27.7 80.4 L29.7 78.0 L31.6 75.7 L33.6 73.5 L35.6 71.4 L37.5 69.4 L39.5 67.5 L41.4 65.8 L43.4 64.1 L45.4 62.6 L47.3 61.2 L49.3 59.9 L51.3 58.7 L53.2 57.6 L55.2 56.6 L57.1 55.8 L59.1 55.0 L61.1 54.4 L63.0 53.9 L65.0 53.5 L67.0 53.2 L68.9 53.1 L70.9 53.0 L72.9 53.1 L74.8 53.2 L76.8 53.5 L78.7 53.9 L80.7 54.4 L82.7 55.0 L84.6 55.8 L86.6 56.6 L88.6 57.6 L90.5 58.7 L92.5 59.9 L94.4 61.2 L96.4 62.6 L98.4 64.1 L100.3 65.8 L102.3 67.5 L104.3 69.4 L106.2 71.4 L108.2 73.5 L110.1 75.7 L112.1 78.0 L114.1 80.4 L116.0 83.0 L118.0 85.6 L120.0 88.4 L121.9 91.3 L123.9 94.3 L125.9 97.4 L127.8 100.7 L129.8 104.0" fill="none" stroke="${P}" stroke-width="1.6"/><path d="M12.0 104.0 L14.3 101.8 L16.5 99.6 L18.8 97.5 L21.1 95.5 L23.3 93.6 L25.6 91.8 L27.9 90.0 L30.1 88.3 L32.4 86.7 L34.7 85.1 L36.9 83.6 L39.2 82.2 L41.5 80.9 L43.7 79.7 L46.0 78.5 L48.3 77.4 L50.5 76.4 L52.8 75.4 L55.1 74.6 L57.3 73.8 L59.6 73.1 L61.9 72.4 L64.1 71.9 L66.4 71.4 L68.7 70.9 L70.9 70.6 L73.2 70.3 L75.5 70.2 L77.7 70.0 L80.0 70.0 L82.3 70.0 L84.5 70.2 L86.8 70.3 L89.1 70.6 L91.3 70.9 L93.6 71.4 L95.9 71.9 L98.1 72.4 L100.4 73.1 L102.7 73.8 L104.9 74.6 L107.2 75.4 L109.5 76.4 L111.7 77.4 L114.0 78.5 L116.3 79.7 L118.5 80.9 L120.8 82.2 L123.1 83.6 L125.3 85.1 L127.6 86.7 L129.9 88.3 L132.1 90.0 L134.4 91.8 L136.7 93.6 L138.9 95.5 L141.2 97.5 L143.5 99.6 L145.7 101.8 L148.0 104.0" fill="none" stroke="${R}" stroke-width="2.2"/><text x="158.0" y="115.0" font-size="8" text-anchor="end" fill="${R}" font-family="serif" font-weight="700">40 m</text><text x="127.8" y="115.0" font-size="8" text-anchor="end" fill="${K}" font-family="serif" font-weight="400">34,6 m</text><text x="52.0" y="20.0" font-size="8" text-anchor="middle" fill="${P}" font-family="serif" font-weight="700">60°</text><text x="70.0" y="46.0" font-size="8" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">45°</text><text x="66.0" y="96.0" font-size="8" text-anchor="middle" fill="${V}" font-family="serif" font-weight="700">30°</text><text x="118.0" y="16.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400" font-style="italic">gittata = v² sin 2α/10</text>`);
  /* terne pitagoriche: punti con le coordinate razionali sul quarto di circonferenza goniometrica */
  I.terne29 = s(`<rect width="160" height="120" fill="${C}"/><line x1="10" y1="96" x2="150" y2="96" stroke="${K}" stroke-width="0.8"/><line x1="44" y1="112" x2="44" y2="10" stroke="${K}" stroke-width="0.8"/><path d="M120.0 96.0 L119.9 92.0 L119.6 88.1 L119.1 84.1 L118.3 80.2 L117.4 76.3 L116.3 72.5 L115.0 68.8 L113.4 65.1 L111.7 61.5 L109.8 58.0 L107.7 54.6 L105.5 51.3 L103.1 48.2 L100.5 45.1 L97.7 42.3 L94.9 39.5 L91.8 36.9 L88.7 34.5 L85.4 32.3 L82.0 30.2 L78.5 28.3 L74.9 26.6 L71.2 25.0 L67.5 23.7 L63.7 22.6 L59.8 21.7 L55.9 20.9 L51.9 20.4 L48.0 20.1 L44.0 20.0" fill="none" stroke="${B}" stroke-width="1.6"/><circle cx="89.6" cy="35.2" r="2.6" fill="${R}"/><circle cx="73.2" cy="25.8" r="2.6" fill="${R}"/><circle cx="79.8" cy="28.9" r="2.6" fill="${R}"/><circle cx="96.4" cy="41.0" r="2.6" fill="${R}"/><text x="99.6" y="45.2" font-size="7" text-anchor="start" fill="${K}" font-family="serif" font-weight="400">(3/5; 4/5)</text><text x="79.2" y="21.8" font-size="7" text-anchor="start" fill="${K}" font-family="serif" font-weight="400">(5/13; 12/13)</text><text x="120.0" y="112.0" font-size="9" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">3² + 4² = 5²</text>`);
  /* tastiera del telefono: ogni tasto è la somma di due note, quella della riga e quella della colonna (il tasto 5: 770 Hz e 1336 Hz) */
  I.tastiera29 = s(`<rect width="160" height="120" fill="${C}"/><text x="20.0" y="30.0" font-size="7" text-anchor="end" fill="${B}" font-family="serif" font-weight="700">697</text><rect x="30" y="18" width="24" height="18" rx="3" fill="#fff" stroke="${K}" stroke-width="0.8"/><text x="42.0" y="31.0" font-size="10" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">1</text><rect x="60" y="18" width="24" height="18" rx="3" fill="#fff" stroke="${K}" stroke-width="0.8"/><text x="72.0" y="31.0" font-size="10" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">2</text><rect x="90" y="18" width="24" height="18" rx="3" fill="#fff" stroke="${K}" stroke-width="0.8"/><text x="102.0" y="31.0" font-size="10" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">3</text><text x="20.0" y="52.0" font-size="7" text-anchor="end" fill="${B}" font-family="serif" font-weight="700">770</text><rect x="30" y="40" width="24" height="18" rx="3" fill="#fff" stroke="${K}" stroke-width="0.8"/><text x="42.0" y="53.0" font-size="10" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">4</text><rect x="60" y="40" width="24" height="18" rx="3" fill="${G}" stroke="${K}" stroke-width="0.8"/><text x="72.0" y="53.0" font-size="10" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">5</text><rect x="90" y="40" width="24" height="18" rx="3" fill="#fff" stroke="${K}" stroke-width="0.8"/><text x="102.0" y="53.0" font-size="10" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">6</text><text x="20.0" y="74.0" font-size="7" text-anchor="end" fill="${B}" font-family="serif" font-weight="700">852</text><rect x="30" y="62" width="24" height="18" rx="3" fill="#fff" stroke="${K}" stroke-width="0.8"/><text x="42.0" y="75.0" font-size="10" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">7</text><rect x="60" y="62" width="24" height="18" rx="3" fill="#fff" stroke="${K}" stroke-width="0.8"/><text x="72.0" y="75.0" font-size="10" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">8</text><rect x="90" y="62" width="24" height="18" rx="3" fill="#fff" stroke="${K}" stroke-width="0.8"/><text x="102.0" y="75.0" font-size="10" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">9</text><text x="20.0" y="96.0" font-size="7" text-anchor="end" fill="${B}" font-family="serif" font-weight="700">941</text><rect x="30" y="84" width="24" height="18" rx="3" fill="#fff" stroke="${K}" stroke-width="0.8"/><text x="42.0" y="97.0" font-size="10" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">*</text><rect x="60" y="84" width="24" height="18" rx="3" fill="#fff" stroke="${K}" stroke-width="0.8"/><text x="72.0" y="97.0" font-size="10" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">0</text><rect x="90" y="84" width="24" height="18" rx="3" fill="#fff" stroke="${K}" stroke-width="0.8"/><text x="102.0" y="97.0" font-size="10" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">#</text><text x="42.0" y="12.0" font-size="7" text-anchor="middle" fill="${A}" font-family="serif" font-weight="700">1209</text><text x="72.0" y="12.0" font-size="7" text-anchor="middle" fill="${A}" font-family="serif" font-weight="700">1336</text><text x="102.0" y="12.0" font-size="7" text-anchor="middle" fill="${A}" font-family="serif" font-weight="700">1477</text><path d="M124.0 60.0 L124.2 58.5 L124.3 56.9 L124.5 55.5 L124.6 54.1 L124.8 52.7 L125.0 51.5 L125.1 50.4 L125.3 49.5 L125.4 48.7 L125.6 48.1 L125.8 47.6 L125.9 47.3 L126.1 47.1 L126.2 47.2 L126.4 47.4 L126.6 47.8 L126.7 48.3 L126.9 49.0 L127.0 49.8 L127.2 50.6 L127.4 51.6 L127.5 52.7 L127.7 53.8 L127.8 55.0 L128.0 56.1 L128.2 57.3 L128.3 58.4 L128.5 59.5 L128.6 60.5 L128.8 61.5 L129.0 62.3 L129.1 63.1 L129.3 63.7 L129.4 64.3 L129.6 64.7 L129.8 65.0 L129.9 65.2 L130.1 65.2 L130.2 65.2 L130.4 65.0 L130.6 64.8 L130.7 64.5 L130.9 64.1 L131.0 63.7 L131.2 63.2 L131.4 62.7 L131.5 62.2 L131.7 61.7 L131.8 61.3 L132.0 60.9 L132.2 60.5 L132.3 60.2 L132.5 60.0 L132.6 59.9 L132.8 59.8 L133.0 59.9 L133.1 60.0 L133.3 60.2 L133.4 60.5 L133.6 60.9 L133.8 61.4 L133.9 61.9 L134.1 62.5 L134.2 63.1 L134.4 63.8 L134.6 64.4 L134.7 65.0 L134.9 65.6 L135.0 66.2 L135.2 66.7 L135.4 67.1 L135.5 67.4 L135.7 67.7 L135.8 67.8 L136.0 67.8 L136.2 67.6 L136.3 67.3 L136.5 66.9 L136.6 66.4 L136.8 65.7 L137.0 64.9 L137.1 64.0 L137.3 62.9 L137.4 61.8 L137.6 60.6 L137.8 59.3 L137.9 58.0 L138.1 56.7 L138.2 55.3 L138.4 54.0 L138.6 52.8 L138.7 51.6 L138.9 50.4 L139.0 49.4 L139.2 48.5 L139.4 47.7 L139.5 47.1 L139.7 46.6 L139.8 46.3 L140.0 46.2 L140.2 46.3 L140.3 46.5 L140.5 47.0 L140.6 47.6 L140.8 48.3 L141.0 49.2 L141.1 50.3 L141.3 51.5 L141.4 52.7 L141.6 54.1 L141.8 55.6 L141.9 57.0 L142.1 58.6 L142.2 60.1 L142.4 61.5 L142.6 63.0 L142.7 64.4 L142.9 65.7 L143.0 66.8 L143.2 67.9 L143.4 68.9 L143.5 69.7 L143.7 70.3 L143.8 70.8 L144.0 71.1 L144.2 71.3 L144.3 71.3 L144.5 71.1 L144.6 70.8 L144.8 70.4 L145.0 69.8 L145.1 69.2 L145.3 68.4 L145.4 67.6 L145.6 66.7 L145.8 65.8 L145.9 64.8 L146.1 63.8 L146.2 62.9 L146.4 62.0 L146.6 61.1 L146.7 60.3 L146.9 59.6 L147.0 59.0 L147.2 58.4 L147.4 58.0 L147.5 57.7 L147.7 57.4 L147.8 57.3 L148.0 57.3 L148.2 57.3 L148.3 57.5 L148.5 57.7 L148.6 58.0 L148.8 58.4 L149.0 58.8 L149.1 59.2 L149.3 59.6 L149.4 60.0 L149.6 60.4 L149.8 60.7 L149.9 61.0 L150.1 61.3 L150.2 61.4 L150.4 61.5 L150.6 61.5 L150.7 61.4 L150.9 61.2 L151.0 60.9 L151.2 60.5 L151.4 60.0 L151.5 59.4 L151.7 58.7 L151.8 58.0 L152.0 57.2 L152.2 56.4 L152.3 55.6 L152.5 54.8 L152.6 53.9 L152.8 53.1 L153.0 52.4 L153.1 51.7 L153.3 51.1 L153.4 50.6 L153.6 50.3 L153.8 50.0 L153.9 49.9 L154.1 49.9 L154.2 50.1 L154.4 50.4 L154.6 50.9 L154.7 51.5 L154.9 52.3 L155.0 53.2 L155.2 54.2 L155.4 55.4 L155.5 56.7 L155.7 58.0 L155.8 59.4 L156.0 60.8" fill="none" stroke="${R}" stroke-width="1.2"/><text x="140.0" y="84.0" font-size="7" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">770 Hz</text><text x="140.0" y="93.0" font-size="7" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">+ 1336 Hz</text><text x="140.0" y="106.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">tasto 5</text>`);
  /* CORDIC: l'angolo si ottiene sommando e togliendo angoli con la tangente 1, 1/2, 1/4, …; a destra il display di una calcolatrice */
  I.cordic29 = s(`<rect width="160" height="120" fill="${C}"/><line x1="30" y1="100" x2="116" y2="100" stroke="${K}" stroke-width="0.8"/><line x1="30" y1="100" x2="30" y2="14" stroke="${K}" stroke-width="0.8"/><path d="M110.0 100.0 L109.9 95.8 L109.6 91.6 L109.0 87.5 L108.3 83.4 L107.3 79.3 L106.1 75.3 L104.7 71.3 L103.1 67.5 L101.3 63.7 L99.3 60.0 L97.1 56.4 L94.7 53.0 L92.2 49.7 L89.5 46.5 L86.6 43.4 L83.5 40.5 L80.3 37.8 L77.0 35.3 L73.6 32.9 L70.0 30.7 L66.3 28.7 L62.5 26.9 L58.7 25.3 L54.7 23.9 L50.7 22.7 L46.6 21.7 L42.5 21.0 L38.4 20.4 L34.2 20.1 L30.0 20.0" fill="none" stroke="#9aa4b8" stroke-width="1"/><line x1="30" y1="100" x2="86.6" y2="43.4" stroke="${B}" stroke-width="1" stroke-dasharray="3 2"/><line x1="30" y1="100" x2="55.3" y2="24.1" stroke="${V}" stroke-width="1" stroke-dasharray="3 2"/><line x1="30" y1="100" x2="73.0" y2="32.5" stroke="${R}" stroke-width="2"/><path d="M52.0 100.0 L52.0 99.1 L51.9 98.3 L51.8 97.4 L51.7 96.6 L51.6 95.7 L51.4 94.9 L51.2 94.0 L50.9 93.2 L50.6 92.4 L50.3 91.6 L50.0 90.8 L49.6 90.0 L49.2 89.3 L48.8 88.5 L48.3 87.8 L47.8 87.1 L47.3 86.4 L46.7 85.7 L46.2 85.1 L45.6 84.4" fill="none" stroke="${B}" stroke-width="1.6"/><path d="M52.6 77.4 L52.1 76.9 L51.6 76.3 L51.0 75.9 L50.4 75.4 L49.9 74.9 L49.3 74.5 L48.7 74.0 L48.1 73.6 L47.4 73.2 L46.8 72.8 L46.2 72.4 L45.5 72.0 L44.9 71.7 L44.2 71.3 L43.6 71.0 L42.9 70.7 L42.2 70.4 L41.5 70.1 L40.8 69.9 L40.1 69.6" fill="none" stroke="${V}" stroke-width="1.6"/><path d="M43.3 60.2 L43.8 60.3 L44.3 60.5 L44.7 60.7 L45.2 60.9 L45.7 61.0 L46.2 61.2 L46.6 61.4 L47.1 61.6 L47.6 61.9 L48.1 62.1 L48.5 62.3 L49.0 62.5 L49.4 62.8 L49.9 63.0 L50.3 63.3 L50.8 63.5 L51.2 63.8 L51.7 64.0 L52.1 64.3 L52.5 64.6" fill="none" stroke="${A}" stroke-width="1.6"/><text x="60.0" y="94.0" font-size="7" text-anchor="start" fill="${B}" font-family="serif" font-weight="700">+45°</text><text x="40.0" y="48.0" font-size="7" text-anchor="start" fill="${V}" font-family="serif" font-weight="700">+26,6°</text><text x="70.0" y="36.0" font-size="7" text-anchor="start" fill="${A}" font-family="serif" font-weight="700">−14°</text><rect x="108" y="18" width="46" height="70" rx="4" fill="#3b3f4a"/><rect x="113" y="24" width="36" height="14" fill="#cfe8c4"/><text x="147.0" y="34.0" font-size="8" text-anchor="end" fill="${K}" font-family="serif" font-weight="400">0,5369</text><rect x="113" y="44" width="10" height="8" rx="1.5" fill="#cfd6e3"/><rect x="126" y="44" width="10" height="8" rx="1.5" fill="#cfd6e3"/><rect x="139" y="44" width="10" height="8" rx="1.5" fill="#cfd6e3"/><rect x="113" y="55" width="10" height="8" rx="1.5" fill="#cfd6e3"/><rect x="126" y="55" width="10" height="8" rx="1.5" fill="#cfd6e3"/><rect x="139" y="55" width="10" height="8" rx="1.5" fill="#cfd6e3"/><rect x="113" y="66" width="10" height="8" rx="1.5" fill="#cfd6e3"/><rect x="126" y="66" width="10" height="8" rx="1.5" fill="#cfd6e3"/><rect x="139" y="66" width="10" height="8" rx="1.5" fill="#cfd6e3"/><rect x="113" y="77" width="10" height="8" rx="1.5" fill="#cfd6e3"/><rect x="126" y="77" width="10" height="8" rx="1.5" fill="#cfd6e3"/><rect x="139" y="77" width="10" height="8" rx="1.5" fill="#cfd6e3"/><text x="80.0" y="114.0" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400" font-style="italic">tan δ = 1, 1/2, 1/4, …</text>`);
  /* ==== FINE CAPITOLO 29 ==== */
  /* ==== CAPITOLO 30 ==== */
  /* fibra ottica: il raggio resta dentro il filo di vetro rimbalzando sulle pareti */
  I.fibra30 = s(`<rect width="160" height="120" fill="${C}"/><path d="M8.8 87.5 L11.1 83.9 L13.6 80.5 L16.3 77.2 L19.2 74.1 L22.2 71.1 L25.3 68.2 L28.6 65.5 L32.1 63.0 L35.6 60.7 L39.3 58.5 L43.0 56.6 L46.9 54.8 L50.9 53.2 L54.9 51.8 L59.0 50.7 L63.1 49.7 L67.3 49.0 L71.5 48.4 L75.8 48.1 L80.0 48.0 L84.2 48.1 L88.5 48.4 L92.7 49.0 L96.9 49.7 L101.0 50.7 L105.1 51.8 L109.1 53.2 L113.1 54.8 L117.0 56.6 L120.7 58.5 L124.4 60.7 L127.9 63.0 L131.4 65.5 L134.7 68.2 L137.8 71.1 L140.8 74.1 L143.7 77.2 L146.4 80.5 L148.9 83.9 L151.2 87.5 L136.0 97.0 L134.1 94.2 L132.2 91.5 L130.0 89.0 L127.8 86.5 L125.4 84.1 L123.0 81.9 L120.4 79.8 L117.7 77.8 L114.9 76.0 L112.0 74.3 L109.0 72.7 L106.0 71.3 L102.9 70.1 L99.7 69.0 L96.5 68.1 L93.3 67.3 L90.0 66.8 L86.7 66.3 L83.3 66.1 L80.0 66.0 L76.7 66.1 L73.3 66.3 L70.0 66.8 L66.7 67.3 L63.5 68.1 L60.3 69.0 L57.1 70.1 L54.0 71.3 L51.0 72.7 L48.0 74.3 L45.1 76.0 L42.3 77.8 L39.6 79.8 L37.0 81.9 L34.6 84.1 L32.2 86.5 L30.0 89.0 L27.8 91.5 L25.9 94.2 L24.0 97.0 Z" fill="#dfe9f5" stroke="${B}" stroke-width="1.2"/><path d="M22.8 96.2 L23.2 72.2 L47.3 73.0 L59.3 52.1 L80.0 64.5 L100.7 52.1 L112.7 73.0 L136.8 72.2 L137.2 96.2" fill="none" stroke="${G}" stroke-width="2.2"/><path d="M22.8 96.2 L23.2 72.2 L47.3 73.0 L59.3 52.1 L80.0 64.5 L100.7 52.1 L112.7 73.0 L136.8 72.2 L137.2 96.2" fill="none" stroke="${A}" stroke-width="0.8"/><text x="80" y="112" font-size="10" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">riflessione totale</text><text x="80" y="22" font-size="9" text-anchor="middle" fill="${R}" font-family="serif" font-weight="400">sin r = 1,33 · sin i &gt; 1</text>`);
  /* grafico di sin(π/x) fra 0 e 1: infiniti zeri 1, 1/2, 1/3, … che si addensano vicino a 0 */
  I.infinite30 = s(`<rect width="160" height="120" fill="${C}"/><line x1="10" y1="62" x2="154" y2="62" stroke="${K}" stroke-width="0.8"/><line x1="14" y1="100" x2="14" y2="18" stroke="${K}" stroke-width="0.8"/><path d="M150.0 62.0 L149.7 62.2 L149.5 62.4 L149.2 62.6 L148.9 62.9 L148.6 63.1 L148.4 63.3 L148.1 63.5 L147.8 63.7 L147.6 64.0 L147.3 64.2 L147.0 64.4 L146.7 64.6 L146.5 64.8 L146.2 65.1 L145.9 65.3 L145.6 65.5 L145.4 65.8 L145.1 66.0 L144.8 66.2 L144.6 66.4 L144.3 66.7 L144.0 66.9 L143.7 67.1 L143.5 67.4 L143.2 67.6 L142.9 67.8 L142.7 68.1 L142.4 68.3 L142.1 68.5 L141.8 68.8 L141.6 69.0 L141.3 69.2 L141.0 69.5 L140.8 69.7 L140.5 70.0 L140.2 70.2 L139.9 70.4 L139.7 70.7 L139.4 70.9 L139.1 71.2 L138.8 71.4 L138.6 71.7 L138.3 71.9 L138.0 72.1 L137.8 72.4 L137.5 72.6 L137.2 72.9 L136.9 73.1 L136.7 73.4 L136.4 73.6 L136.1 73.9 L135.9 74.1 L135.6 74.4 L135.3 74.6 L135.0 74.9 L134.8 75.1 L134.5 75.4 L134.2 75.6 L134.0 75.9 L133.7 76.1 L133.4 76.4 L133.1 76.6 L132.9 76.9 L132.6 77.1 L132.3 77.4 L132.0 77.6 L131.8 77.9 L131.5 78.1 L131.2 78.4 L131.0 78.6 L130.7 78.9 L130.4 79.1 L130.1 79.4 L129.9 79.6 L129.6 79.9 L129.3 80.1 L129.1 80.4 L128.8 80.7 L128.5 80.9 L128.2 81.2 L128.0 81.4 L127.7 81.7 L127.4 81.9 L127.2 82.2 L126.9 82.4 L126.6 82.6 L126.3 82.9 L126.1 83.1 L125.8 83.4 L125.5 83.6 L125.2 83.9 L125.0 84.1 L124.7 84.4 L124.4 84.6 L124.2 84.8 L123.9 85.1 L123.6 85.3 L123.3 85.6 L123.1 85.8 L122.8 86.0 L122.5 86.3 L122.3 86.5 L122.0 86.7 L121.7 87.0 L121.4 87.2 L121.2 87.4 L120.9 87.7 L120.6 87.9 L120.4 88.1 L120.1 88.3 L119.8 88.6 L119.5 88.8 L119.3 89.0 L119.0 89.2 L118.7 89.4 L118.4 89.6 L118.2 89.8 L117.9 90.1 L117.6 90.3 L117.4 90.5 L117.1 90.7 L116.8 90.9 L116.5 91.1 L116.3 91.3 L116.0 91.4 L115.7 91.6 L115.5 91.8 L115.2 92.0 L114.9 92.2 L114.6 92.4 L114.4 92.5 L114.1 92.7 L113.8 92.9 L113.6 93.0 L113.3 93.2 L113.0 93.4 L112.7 93.5 L112.5 93.7 L112.2 93.8 L111.9 93.9 L111.6 94.1 L111.4 94.2 L111.1 94.4 L110.8 94.5 L110.6 94.6 L110.3 94.7 L110.0 94.8 L109.7 94.9 L109.5 95.0 L109.2 95.1 L108.9 95.2 L108.7 95.3 L108.4 95.4 L108.1 95.5 L107.8 95.6 L107.6 95.6 L107.3 95.7 L107.0 95.8 L106.8 95.8 L106.5 95.9 L106.2 95.9 L105.9 95.9 L105.7 96.0 L105.4 96.0 L105.1 96.0 L104.8 96.0 L104.6 96.0 L104.3 96.0 L104.0 96.0 L103.8 96.0 L103.5 95.9 L103.2 95.9 L102.9 95.9 L102.7 95.8 L102.4 95.8 L102.1 95.7 L101.9 95.6 L101.6 95.5 L101.3 95.4 L101.0 95.3 L100.8 95.2 L100.5 95.1 L100.2 95.0 L100.0 94.9 L99.7 94.7 L99.4 94.6 L99.1 94.4 L98.9 94.3 L98.6 94.1 L98.3 93.9 L98.0 93.7 L97.8 93.5 L97.5 93.3 L97.2 93.0 L97.0 92.8 L96.7 92.5 L96.4 92.3 L96.1 92.0 L95.9 91.7 L95.6 91.4 L95.3 91.1 L95.1 90.8 L94.8 90.5 L94.5 90.2 L94.2 89.8 L94.0 89.5 L93.7 89.1 L93.4 88.7 L93.2 88.3 L92.9 87.9 L92.6 87.5 L92.3 87.1 L92.1 86.6 L91.8 86.2 L91.5 85.7 L91.2 85.2 L91.0 84.7 L90.7 84.2 L90.4 83.7 L90.2 83.2 L89.9 82.7 L89.6 82.1 L89.3 81.5 L89.1 81.0 L88.8 80.4 L88.5 79.8 L88.3 79.2 L88.0 78.5 L87.7 77.9 L87.4 77.3 L87.2 76.6 L86.9 75.9 L86.6 75.2 L86.4 74.5 L86.1 73.8 L85.8 73.1 L85.5 72.4 L85.3 71.7 L85.0 70.9 L84.7 70.1 L84.4 69.4 L84.2 68.6 L83.9 67.8 L83.6 67.0 L83.4 66.2 L83.1 65.4 L82.8 64.5 L82.5 63.7 L82.3 62.9 L82.0 62.0 L81.7 61.1 L81.5 60.3 L81.2 59.4 L80.9 58.5 L80.6 57.7 L80.4 56.8 L80.1 55.9 L79.8 55.0 L79.6 54.1 L79.3 53.2 L79.0 52.3 L78.7 51.4 L78.5 50.5 L78.2 49.6 L77.9 48.7 L77.6 47.8 L77.4 47.0 L77.1 46.1 L76.8 45.2 L76.6 44.3 L76.3 43.5 L76.0 42.6 L75.7 41.8 L75.5 41.0 L75.2 40.1 L74.9 39.3 L74.7 38.6 L74.4 37.8 L74.1 37.0 L73.8 36.3 L73.6 35.6 L73.3 34.9 L73.0 34.2 L72.8 33.6 L72.5 33.0 L72.2 32.4 L71.9 31.8 L71.7 31.3 L71.4 30.8 L71.1 30.4 L70.8 29.9 L70.6 29.5 L70.3 29.2 L70.0 28.9 L69.8 28.6 L69.5 28.4 L69.2 28.2 L68.9 28.1 L68.7 28.0 L68.4 28.0 L68.1 28.0 L67.9 28.1 L67.6 28.2 L67.3 28.4 L67.0 28.7 L66.8 29.0 L66.5 29.4 L66.2 29.8 L66.0 30.3 L65.7 30.9 L65.4 31.5 L65.1 32.2 L64.9 32.9 L64.6 33.8 L64.3 34.7 L64.0 35.6 L63.8 36.7 L63.5 37.8 L63.2 38.9 L63.0 40.1 L62.7 41.4 L62.4 42.8 L62.1 44.2 L61.9 45.7 L61.6 47.2 L61.3 48.8 L61.1 50.5 L60.8 52.2 L60.5 54.0 L60.2 55.8 L60.0 57.6 L59.7 59.5 L59.4 61.4 L59.2 63.3 L58.9 65.2 L58.6 67.2 L58.3 69.2 L58.1 71.1 L57.8 73.1 L57.5 75.0 L57.2 76.9 L57.0 78.8 L56.7 80.6 L56.4 82.4 L56.2 84.1 L55.9 85.8 L55.6 87.4 L55.3 88.8 L55.1 90.2 L54.8 91.4 L54.5 92.6 L54.3 93.5 L54.0 94.4 L53.7 95.1 L53.4 95.6 L53.2 95.9 L52.9 96.0 L52.6 95.9 L52.4 95.6 L52.1 95.1 L51.8 94.4 L51.5 93.5 L51.3 92.3 L51.0 90.9 L50.7 89.3 L50.4 87.4 L50.2 85.3 L49.9 83.0 L49.6 80.5 L49.4 77.8 L49.1 74.9 L48.8 71.9 L48.5 68.7 L48.3 65.4 L48.0 62.0 L47.7 58.6 L47.5 55.1 L47.2 51.7 L46.9 48.3 L46.6 45.0 L46.4 41.9 L46.1 38.9 L45.8 36.3 L45.6 33.9 L45.3 31.8 L45.0 30.2 L44.7 28.9 L44.5 28.2 L44.2 28.0 L43.9 28.3 L43.6 29.3 L43.4 30.8 L43.1 32.9 L42.8 35.6 L42.6 38.9 L42.3 42.7 L42.0 47.0 L41.7 51.7 L41.5 56.7 L41.2 62.0 L40.9 67.4 L40.7 72.7 L40.4 77.9 L40.1 82.7 L39.8 87.0 L39.6 90.7 L39.3 93.5 L39.0 95.3 L38.8 96.0 L38.5 95.5 L38.2 93.7 L37.9 90.6 L37.7 86.3 L37.4 80.8 L37.1 74.3 L36.8 67.1 L36.6 59.4 L36.3 51.7 L36.0 44.4 L35.8 38.0 L35.5 32.8 L35.2 29.3 L34.9 28.0 L34.7 29.0 L34.4 32.6 L34.1 38.5 L33.9 46.5 L33.6 56.1 L33.3 66.5 L33.0 76.8 L32.8 85.8 L32.5 92.4 L32.2 95.8 L32.0 95.0 L31.7 90.0 L31.4 80.9 L31.1 68.7 L30.9 55.2 L30.6 42.3 L30.3 32.6 L30.0 28.1 L29.8 30.4 L29.5 39.7 L29.2 54.4 L29.0 71.6 L28.7 86.7 L28.4 95.3 L28.1 93.8 L27.9 81.6 L27.6 62.0 L27.6 59.3 L27.5 56.7 L27.5 54.0 L27.5 51.4 L27.4 48.8 L27.4 46.3 L27.4 44.0 L27.3 41.7 L27.3 39.5 L27.3 37.5 L27.2 35.6 L27.2 33.9 L27.2 32.4 L27.1 31.1 L27.1 30.0 L27.1 29.2 L27.0 28.5 L27.0 28.1 L27.0 28.0 L26.9 28.1 L26.9 28.5 L26.9 29.1 L26.8 30.0 L26.8 31.2 L26.7 32.6 L26.7 34.2 L26.7 36.1 L26.6 38.2 L26.6 40.5 L26.6 43.0 L26.5 45.6 L26.5 48.5 L26.5 51.4 L26.4 54.5 L26.4 57.6 L26.4 60.8 L26.3 64.1 L26.3 67.3 L26.3 70.5 L26.2 73.6 L26.2 76.7 L26.2 79.6 L26.1 82.4 L26.1 85.0 L26.1 87.3 L26.0 89.5 L26.0 91.3 L26.0 92.9 L25.9 94.2 L25.9 95.1 L25.9 95.7 L25.8 96.0 L25.8 95.9 L25.8 95.4 L25.7 94.5 L25.7 93.3 L25.7 91.7 L25.6 89.8 L25.6 87.5 L25.6 84.9 L25.5 82.0 L25.5 78.9 L25.5 75.6 L25.4 72.0 L25.4 68.3 L25.4 64.6 L25.3 60.7 L25.3 56.9 L25.3 53.1 L25.2 49.4 L25.2 45.8 L25.2 42.4 L25.1 39.3 L25.1 36.5 L25.0 34.0 L25.0 31.9 L25.0 30.2 L24.9 29.0 L24.9 28.3 L24.9 28.0 L24.8 28.3 L24.8 29.0 L24.8 30.3 L24.7 32.1 L24.7 34.4 L24.7 37.1 L24.6 40.3 L24.6 43.8 L24.6 47.7 L24.5 51.8 L24.5 56.2 L24.5 60.6 L24.4 65.1 L24.4 69.6 L24.4 74.0 L24.3 78.2 L24.3 82.1 L24.3 85.7 L24.2 88.8 L24.2 91.4 L24.2 93.5 L24.1 95.0 L24.1 95.8 L24.1 96.0 L24.0 95.4 L24.0 94.2 L24.0 92.2 L23.9 89.6 L23.9 86.4 L23.9 82.6 L23.8 78.3 L23.8 73.6 L23.8 68.7 L23.7 63.5 L23.7 58.3 L23.7 53.1 L23.6 48.1 L23.6 43.4 L23.6 39.1 L23.5 35.4 L23.5 32.4 L23.5 30.1 L23.4 28.6 L23.4 28.0 L23.3 28.3 L23.3 29.6 L23.3 31.8 L23.2 34.9 L23.2 38.7 L23.2 43.3 L23.1 48.5 L23.1 54.1 L23.1 60.0 L23.0 66.0 L23.0 71.9 L23.0 77.6 L22.9 82.8 L22.9 87.3 L22.9 91.0 L22.8 93.8 L22.8 95.5 L22.8 96.0 L22.7 95.3 L22.7 93.4 L22.7 90.3 L22.6 86.2 L22.6 81.1 L22.6 75.2 L22.5 68.8 L22.5 62.0 L22.5 55.2 L22.4 48.6 L22.4 42.5 L22.4 37.2 L22.3 32.9 L22.3 29.9 L22.3 28.3 L22.2 28.1 L22.2 29.6 L22.2 32.6 L22.1 37.0 L22.1 42.6 L22.1 49.2 L22.0 56.6 L22.0 64.3 L22.0 71.9 L21.9 79.1 L21.9 85.4 L21.9 90.5 L21.8 94.0 L21.8 95.8 L21.8 95.7 L21.7 93.6 L21.7 89.6 L21.6 83.9 L21.6 76.8 L21.6 68.7 L21.5 60.1 L21.5 51.5 L21.5 43.6 L21.4 36.9 L21.4 31.8 L21.4 28.7 L21.3 28.1 L21.3 29.8 L21.3 34.0 L21.2 40.3 L21.2 48.3 L21.2 57.5 L21.1 67.1 L21.1 76.4 L21.1 84.5 L21.0 90.9 L21.0 94.9 L21.0 96.0 L20.9 94.1 L20.9 89.2 L20.9 81.8 L20.8 72.5 L20.8 62.0 L20.8 51.4 L20.7 41.8 L20.7 34.2 L20.7 29.4 L20.6 28.0 L20.6 30.3 L20.6 36.2 L20.5 45.0 L20.5 55.9 L20.5 67.6 L20.4 78.8 L20.4 88.0 L20.4 94.0 L20.3 96.0 L20.3 93.5 L20.3 86.8 L20.2 76.7 L20.2 64.3 L20.2 51.5 L20.1 40.1 L20.1 31.9 L20.1 28.1 L20.0 29.6 L20.0 36.3 L19.9 47.2 L19.9 60.8 L19.9 74.7 L19.8 86.5 L19.8 94.1 L19.8 95.9 L19.7 91.3 L19.7 81.2 L19.7 67.1 L19.6 51.9 L19.6 38.5 L19.6 30.0 L19.5 28.3 L19.5 34.0 L19.5 46.1 L19.4 62.0 L19.4 78.1 L19.4 90.5 L19.3 95.9 L19.3 92.7 L19.3 81.4 L19.2 64.8 L19.2 47.2 L19.2 33.5 L19.1 28.0 L19.1 32.6 L19.1 46.2 L19.0 64.9 L19.0 82.9 L19.0 94.2 L18.9 94.8 L18.9 83.9 L18.9 65.0 L18.8 44.8 L18.8 30.8 L18.8 28.9 L18.7 40.1 L18.7 60.5 L18.7 81.7 L18.6 94.7 L18.6 93.2 L18.6 77.4 L18.5 54.0 L18.5 34.3 L18.5 28.2 L18.4 39.5 L18.4 62.8 L18.4 86.0 L18.3 96.0 L18.3 86.3 L18.2 62.0 L18.2 37.4 L18.2 28.1 L18.1 40.9 L18.1 68.1 L18.1 91.4 L18.0 93.9 L18.0 72.7 L18.0 43.1 L17.9 28.0 L17.9 40.5 L17.9 71.3 L17.8 94.3 L17.8 88.6 L17.8 58.2 L17.7 31.1 L17.7 34.3 L17.7 65.9 L17.6 93.7 L17.6 87.1 L17.6 52.0 L17.5 28.2 L17.5 45.1 L17.5 83.3 L17.4 94.2 L17.4 62.0 L17.4 29.5 L17.3 43.5 L17.3 85.0 L17.3 91.4 L17.2 51.0 L17.2 28.5 L17.2 63.1 L17.1 95.9 L17.1 66.7 L17.1 28.5 L17.0 56.0 L17.0 95.7 L17.0 64.5 L16.9 28.0 L16.9 68.2 L16.9 93.6 L16.8 42.6 L16.8 40.4 L16.8 93.7 L16.7 62.0 L16.7 30.9 L16.7 88.3 L16.6 67.5 L16.6 30.9 L16.5 91.4 L16.5 56.3 L16.5 41.5 L16.4 95.5 L16.4 32.3 L16.4 76.8 L16.3 65.1 L16.3 44.1 L16.3 89.4 L16.2 29.9 L16.2 95.8 L16.2 28.0 L16.1 96.0 L16.1 28.0 L16.1 95.1 L16.0 32.6 L16.0 82.3 L16.0 58.3 L15.9 44.2 L15.9 95.1 L15.9 36.3 L15.8 54.2 L15.8 95.9 L15.8 53.9 L15.7 28.8 L15.7 62.0 L15.7 93.1" fill="none" stroke="${R}" stroke-width="1"/><circle cx="150.0" cy="62" r="1.6" fill="${K}"/><circle cx="82.0" cy="62" r="1.6" fill="${K}"/><circle cx="59.3" cy="62" r="1.6" fill="${K}"/><circle cx="48.0" cy="62" r="1.6" fill="${K}"/><circle cx="41.2" cy="62" r="1.6" fill="${K}"/><circle cx="36.7" cy="62" r="1.6" fill="${K}"/><circle cx="33.4" cy="62" r="1.6" fill="${K}"/><circle cx="31.0" cy="62" r="1.6" fill="${K}"/><text x="150" y="74" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">1</text><text x="82.0" y="74" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">1/2</text><text x="59.33333333333333" y="74" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">1/3</text><text x="96" y="112" font-size="10" text-anchor="middle" fill="${R}" font-family="serif" font-weight="400" font-style="italic">y = sin(π/x)</text>`);
  /* ore di luce durante l'anno: la sinusoide vale 12 ore agli equinozi */
  I.equinozio30 = s(`<rect width="160" height="120" fill="${C}"/><line x1="18" y1="100" x2="150" y2="100" stroke="${K}" stroke-width="0.8"/><line x1="18" y1="100" x2="18" y2="14" stroke="${K}" stroke-width="0.8"/><line x1="18" y1="56.0" x2="150" y2="56.0" stroke="${A}" stroke-width="0.9" stroke-dasharray="3 2"/><path d="M18.0 88.4 L19.1 88.0 L20.2 87.6 L21.3 87.0 L22.3 86.4 L23.4 85.7 L24.5 84.9 L25.6 84.0 L26.7 83.1 L27.8 82.1 L28.8 81.0 L29.9 79.9 L31.0 78.7 L32.1 77.4 L33.2 76.1 L34.3 74.7 L35.4 73.3 L36.4 71.8 L37.5 70.3 L38.6 68.7 L39.7 67.1 L40.8 65.5 L41.9 63.9 L43.0 62.2 L44.0 60.5 L45.1 58.8 L46.2 57.1 L47.3 55.4 L48.4 53.7 L49.5 52.0 L50.5 50.3 L51.6 48.7 L52.7 47.0 L53.8 45.4 L54.9 43.8 L56.0 42.2 L57.1 40.7 L58.1 39.2 L59.2 37.8 L60.3 36.4 L61.4 35.0 L62.5 33.7 L63.6 32.5 L64.7 31.3 L65.7 30.3 L66.8 29.2 L67.9 28.3 L69.0 27.4 L70.1 26.6 L71.2 25.8 L72.2 25.2 L73.3 24.6 L74.4 24.1 L75.5 23.7 L76.6 23.4 L77.7 23.2 L78.8 23.1 L79.8 23.0 L80.9 23.0 L82.0 23.2 L83.1 23.4 L84.2 23.7 L85.3 24.1 L86.4 24.5 L87.4 25.1 L88.5 25.7 L89.6 26.4 L90.7 27.2 L91.8 28.1 L92.9 29.1 L93.9 30.1 L95.0 31.2 L96.1 32.3 L97.2 33.5 L98.3 34.8 L99.4 36.1 L100.5 37.5 L101.5 39.0 L102.6 40.5 L103.7 42.0 L104.8 43.5 L105.9 45.1 L107.0 46.8 L108.0 48.4 L109.1 50.1 L110.2 51.8 L111.3 53.4 L112.4 55.1 L113.5 56.9 L114.6 58.6 L115.6 60.2 L116.7 61.9 L117.8 63.6 L118.9 65.2 L120.0 66.9 L121.1 68.5 L122.2 70.0 L123.2 71.5 L124.3 73.0 L125.4 74.5 L126.5 75.9 L127.6 77.2 L128.7 78.5 L129.7 79.7 L130.8 80.8 L131.9 81.9 L133.0 82.9 L134.1 83.9 L135.2 84.8 L136.3 85.6 L137.3 86.3 L138.4 86.9 L139.5 87.5 L140.6 87.9 L141.7 88.3 L142.8 88.6 L143.9 88.8 L144.9 89.0 L146.0 89.0 L147.1 88.9 L148.2 88.8 L149.3 88.6" fill="none" stroke="${R}" stroke-width="1.8"/><circle cx="46.9" cy="56.0" r="2.4" fill="${B}"/><text x="46.9" y="70" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">21/3</text><circle cx="112.9" cy="56.0" r="2.4" fill="${B}"/><text x="112.9" y="70" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">23/9</text><text x="26" y="52" font-size="7" text-anchor="start" fill="${A}" font-family="serif" font-weight="400">12 h</text><circle cx="138" cy="22" r="8" fill="${G}"/><text x="80" y="114" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">ore di luce nell'anno</text>`);
  /* arcobaleno: un raggio entra nella goccia, si riflette una volta ed esce a circa 42° dalla direzione del Sole */
  I.arcobaleno30 = s(`<rect width="160" height="120" fill="${C}"/><path d="M 48.0 110 A 52.0 52.0 0 0 1 152.0 110" fill="none" stroke="${R}" stroke-width="3.2" opacity="0.85"/><path d="M 51.2 110 A 48.8 48.8 0 0 1 148.8 110" fill="none" stroke="${A}" stroke-width="3.2" opacity="0.85"/><path d="M 54.4 110 A 45.6 45.6 0 0 1 145.6 110" fill="none" stroke="${G}" stroke-width="3.2" opacity="0.85"/><path d="M 57.6 110 A 42.4 42.4 0 0 1 142.4 110" fill="none" stroke="${V}" stroke-width="3.2" opacity="0.85"/><path d="M 60.8 110 A 39.2 39.2 0 0 1 139.2 110" fill="none" stroke="${B}" stroke-width="3.2" opacity="0.85"/><path d="M 64.0 110 A 36.0 36.0 0 0 1 136.0 110" fill="none" stroke="${P}" stroke-width="3.2" opacity="0.85"/><circle cx="38" cy="52" r="24" fill="#dfeef8" stroke="${B}" stroke-width="1.2"/><line x1="2" y1="31.4" x2="25.8" y2="31.4" stroke="${G}" stroke-width="1.8"/><path d="M25.8 31.4 L60.4 43.4 L42.7 75.5" fill="none" stroke="${A}" stroke-width="1.3"/><line x1="42.7" y1="75.5" x2="13.1" y2="102.3" stroke="${R}" stroke-width="1.5"/><text x="118" y="18" font-size="10" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">circa 42°</text>`);
  /* calcolatrice: premendo molte volte cos (in radianti) il display si ferma su 0,739085 */
  I.coseno30 = s(`<rect width="160" height="120" fill="${C}"/><rect x="44" y="6" width="72" height="108" rx="5" fill="${K}"/><rect x="51" y="13" width="58" height="22" fill="#cfe0c3"/><text x="105" y="29" font-size="11" text-anchor="end" fill="${K}" font-family="monospace" font-weight="700">0,739085</text><rect x="51" y="42" width="12" height="13" rx="1.5" fill="${A}"/><rect x="66" y="42" width="12" height="13" rx="1.5" fill="#8f8676"/><rect x="81" y="42" width="12" height="13" rx="1.5" fill="#8f8676"/><rect x="96" y="42" width="12" height="13" rx="1.5" fill="#8f8676"/><rect x="51" y="59" width="12" height="13" rx="1.5" fill="#8f8676"/><rect x="66" y="59" width="12" height="13" rx="1.5" fill="#8f8676"/><rect x="81" y="59" width="12" height="13" rx="1.5" fill="#8f8676"/><rect x="96" y="59" width="12" height="13" rx="1.5" fill="#8f8676"/><rect x="51" y="76" width="12" height="13" rx="1.5" fill="#8f8676"/><rect x="66" y="76" width="12" height="13" rx="1.5" fill="#8f8676"/><rect x="81" y="76" width="12" height="13" rx="1.5" fill="#8f8676"/><rect x="96" y="76" width="12" height="13" rx="1.5" fill="#8f8676"/><rect x="51" y="93" width="12" height="13" rx="1.5" fill="#8f8676"/><rect x="66" y="93" width="12" height="13" rx="1.5" fill="#8f8676"/><rect x="81" y="93" width="12" height="13" rx="1.5" fill="#8f8676"/><rect x="96" y="93" width="12" height="13" rx="1.5" fill="#8f8676"/><text x="57" y="51.5" font-size="6" text-anchor="middle" fill="#fff" font-family="serif" font-weight="700">cos</text><text x="140" y="60" font-size="11" text-anchor="middle" fill="${A}" font-family="serif" font-weight="700">× 50</text><text x="22" y="60" font-size="9" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">rad</text>`);
  /* ==== FINE CAPITOLO 30 ==== */
  /* ==== CAPITOLO 31 ==== */
  const T31 = (x, y, t, sz, col, an, w, it) => `<text x="${x}" y="${y}" font-size="${sz || 9}" font-family="serif" fill="${col || K}" text-anchor="${an || "middle"}" font-weight="${w || 400}"${it ? ' font-style="italic"' : ""}>${t}</text>`;
  /* il cartello della pendenza e il triangolo che lo spiega */
  I.pendenza31 = s(`<rect width="160" height="120" fill="${C}"/>
    <path d="M48 6 L86 70 L10 70 Z" fill="#fff" stroke="${R}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M24 63 L72 63 L72 53 Z" fill="${K}"/>${T31(48, 50, "10%", 11, K, "middle", 700)}
    <path d="M24 106 L144 106 L144 94 Z" fill="#d6ede0" stroke="${V}" stroke-width="1.4"/>
    <path d="M139 106 v-5 h5" fill="none" stroke="${K}" stroke-width="0.8"/>
    <path d="M44 106 A20 20 0 0 0 43.9 104" fill="none" stroke="${R}" stroke-width="1.6"/>
    ${T31(84, 117, "100 m", 8, K)}${T31(140, 90, "10 m", 8, K, "end")}${T31(52, 103, "α", 8, R, "middle", 700)}
    ${T31(124, 40, "tan α", 10, B, "middle", 700)}${T31(124, 54, "= 10 : 100", 10, B, "middle", 700)}${T31(124, 68, "= 0,1", 10, B, "middle", 700)}`);
  /* le due parole greche */
  I.parola31 = s(`<rect width="160" height="120" fill="${C}"/>
    <path d="M18 74 L58 74 L30 30 Z" fill="#dbe6f7" stroke="${B}" stroke-width="2"/>
    <rect x="96" y="58" width="56" height="12" fill="#f1e2bf" stroke="#a88b4f"/>${[0,1,2,3,4,5,6,7,8,9,10].map(k => `<line x1="${99 + k * 5}" y1="58" x2="${99 + k * 5}" y2="${k % 5 ? 62 : 65}" stroke="${K}" stroke-width="0.7"/>`).join("")}
    ${T31(40, 92, "trígonon", 11, B, "middle", 700, 1)}${T31(40, 104, "triangolo", 8, K)}
    ${T31(124, 92, "métron", 11, A, "middle", 700, 1)}${T31(124, 104, "misura", 8, K)}
    ${T31(80, 74, "+", 16, K, "middle", 700)}${T31(80, 20, "Pitiscus, 1595", 10, R, "middle", 700)}`);
  /* la corda nella circonferenza di raggio 60 */
  I.tolomeo31 = s(`<rect width="160" height="120" fill="${C}"/>
    <circle cx="56" cy="62" r="44" fill="none" stroke="${K}" stroke-width="1.8"/><circle cx="56" cy="62" r="2" fill="${K}"/>
    <line x1="56" y1="62" x2="${(56 + 44 * Math.cos(-0.35)).toFixed(1)}" y2="${(62 + 44 * Math.sin(-0.35)).toFixed(1)}" stroke="${V}" stroke-width="1.4"/>
    <line x1="56" y1="62" x2="${(56 + 44 * Math.cos(-1.75)).toFixed(1)}" y2="${(62 + 44 * Math.sin(-1.75)).toFixed(1)}" stroke="${V}" stroke-width="1.4"/>
    <line x1="${(56 + 44 * Math.cos(-0.35)).toFixed(1)}" y1="${(62 + 44 * Math.sin(-0.35)).toFixed(1)}" x2="${(56 + 44 * Math.cos(-1.75)).toFixed(1)}" y2="${(62 + 44 * Math.sin(-1.75)).toFixed(1)}" stroke="${R}" stroke-width="2.4"/>
    <path d="M${(56 + 12 * Math.cos(-0.35)).toFixed(1)} ${(62 + 12 * Math.sin(-0.35)).toFixed(1)} A12 12 0 0 0 ${(56 + 12 * Math.cos(-1.75)).toFixed(1)} ${(62 + 12 * Math.sin(-1.75)).toFixed(1)}" fill="none" stroke="${V}" stroke-width="1.2"/>
    ${T31(62, 46, "θ", 9, V, "middle", 700)}${T31(80, 22, "corda", 9, R, "middle", 700)}${T31(44, 80, "60", 9, K)}
    <line x1="56" y1="62" x2="${(56 + 44 * Math.cos(2.4)).toFixed(1)}" y2="${(62 + 44 * Math.sin(2.4)).toFixed(1)}" stroke="${K}" stroke-width="1" stroke-dasharray="3 2"/>
    <rect x="108" y="18" width="46" height="84" fill="#f1e2bf" stroke="#a88b4f"/>
    ${[["½°", "0;31,25"], ["1°", "1;2,50"], ["1½°", "1;34,15"], ["…", "…"], ["180°", "120"]].map(([a, b], k) => T31(112, 34 + k * 15, a, 7, K, "start") + T31(150, 34 + k * 15, b, 7, B, "end")).join("")}`);
  /* l'osservatorio e il triangolo */
  I.tusi31 = s(`<rect width="160" height="120" fill="${C}"/>
    <circle cx="80" cy="56" r="40" fill="#f1e2bf" stroke="#a88b4f" stroke-width="3"/><circle cx="80" cy="56" r="33" fill="none" stroke="#a88b4f" stroke-width="1"/>
    ${[...Array(24)].map((_, k) => { const t = k * Math.PI / 12; return `<line x1="${(80 + 33 * Math.cos(t)).toFixed(1)}" y1="${(56 + 33 * Math.sin(t)).toFixed(1)}" x2="${(80 + 40 * Math.cos(t)).toFixed(1)}" y2="${(56 + 40 * Math.sin(t)).toFixed(1)}" stroke="#a88b4f" stroke-width="0.8"/>`; }).join("")}
    <path d="M58 72 L104 72 L72 34 Z" fill="#dbe6f7" stroke="${B}" stroke-width="1.8"/>
    ${T31(80, 82, "c", 8, K, "middle", 400, 1)}${T31(92, 52, "a", 8, K, "middle", 400, 1)}${T31(61, 52, "b", 8, K, "middle", 400, 1)}
    ${T31(80, 110, "a : sin α = b : sin β", 10, R, "middle", 700)}`);
  /* Euclide: il quadrato sul lato opposto all'angolo ottuso */
  I.euclide31 = s(`<rect width="160" height="120" fill="${C}"/>
    <path d="M40 70 L90 70 L28 40 Z" fill="#dbe6f7" stroke="${B}" stroke-width="1.8"/>
    <path d="M40 70 L90 70 L90 82 L40 82 Z" fill="#d6ede0" stroke="${V}" stroke-width="1.2"/>${T31(65, 94, "rettangolo da aggiungere", 7, V)}
    <path d="M40 70 A8 8 0 0 0 34 64" fill="none" stroke="${R}" stroke-width="1.4"/>
    <line x1="28" y1="40" x2="28" y2="70" stroke="${K}" stroke-dasharray="2 2"/><line x1="28" y1="70" x2="40" y2="70" stroke="${R}" stroke-width="2"/>
    ${T31(128, 24, "Elementi", 10, K, "middle", 700, 1)}${T31(128, 38, "libro II", 9, K)}${T31(128, 50, "prop. 12 e 13", 9, K)}
    ${T31(128, 84, "al-Kashi", 10, A, "middle", 700)}${T31(128, 98, "Carnot", 10, B, "middle", 700)}`);
  /* la catena di triangoli di Snellius */
  I.snellius31 = s(`<rect width="160" height="120" fill="${C}"/>
    ${[[14, 92], [44, 58], [70, 96], [98, 54], [124, 88], [148, 46]].map(([x, y]) => `<path d="M${x - 3} ${y} h6 v-9 l-3 -5 l-3 5 z" fill="${K}"/>`).join("")}
    <path d="M14 92 L44 58 L70 96 L98 54 L124 88 L148 46 M14 92 L70 96 L124 88 M44 58 L98 54 L148 46" fill="none" stroke="${B}" stroke-width="1.3"/>
    <line x1="14" y1="96" x2="70" y2="100" stroke="${R}" stroke-width="2.6"/>${T31(42, 110, "base misurata", 8, R, "middle", 700)}
    ${T31(80, 18, "Eratosthenes Batavus", 10, K, "middle", 700, 1)}${T31(80, 30, "1617", 9, K)}`);
  /* la parallasse: la Terra in due posizioni opposte e la stella */
  I.parallasse31 = s(`<rect width="160" height="120" fill="#1c2333"/>
    ${[[12, 14], [30, 100], [140, 108], [70, 112], [150, 20], [110, 6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="0.9" fill="#fff"/>`).join("")}
    <ellipse cx="40" cy="62" rx="12" ry="34" fill="none" stroke="#9aa4b8" stroke-dasharray="3 2"/>
    <circle cx="40" cy="62" r="6" fill="${G}"/><circle cx="40" cy="28" r="3.2" fill="#5b9bd5"/><circle cx="40" cy="96" r="3.2" fill="#5b9bd5"/>
    <path d="M40 28 L146 62 L40 96" fill="none" stroke="#f2c14e" stroke-width="1"/><circle cx="146" cy="62" r="2.6" fill="#fff"/>
    <path d="M136 59 A10 10 0 0 1 136 65" fill="none" stroke="#f28c8c" stroke-width="1.4"/>
    ${T31(146, 54, "61 Cygni", 8, "#fff", "end")}${T31(40, 20, "Terra", 7, "#cfe0f5")}${T31(40, 112, "sei mesi dopo", 7, "#cfe0f5")}${T31(30, 66, "Sole", 7, G, "end")}
    ${T31(118, 76, "angolo minuscolo", 7, "#f28c8c")}`);
  /* ==== FINE CAPITOLO 31 ==== */
  /* ==== CAPITOLO 32 ==== */
  /* «Gli ingegneri scrivono j»: lo schermo di un computer con un calcolo in Python e un circuito con la corrente i */
  I.python32 = s(`<rect width="160" height="120" fill="${C}"/><rect x="10" y="12" width="96" height="66" rx="4" fill="#1c2333"/><rect x="52" y="78" width="12" height="10" fill="${K}"/><rect x="38" y="88" width="40" height="4" fill="${K}"/><text x="16.0" y="30.0" font-size="8" text-anchor="start" fill="#9fe0b5" font-family="monospace" font-weight="400">&gt;&gt;&gt; (2+3j)*(1-1j)</text><text x="16.0" y="44.0" font-size="8" text-anchor="start" fill="#f2f2f2" font-family="monospace" font-weight="400">(5+1j)</text><text x="16.0" y="58.0" font-size="8" text-anchor="start" fill="#9fe0b5" font-family="monospace" font-weight="400">&gt;&gt;&gt; abs(3+4j)</text><text x="16.0" y="70.0" font-size="8" text-anchor="start" fill="#f2f2f2" font-family="monospace" font-weight="400">5.0</text><path d="M116 30 h30 v50 h-30 z" fill="none" stroke="${K}" stroke-width="1.6"/><path d="M122 30 l4 -5 l4 10 l4 -10 l4 10 l4 -5" fill="none" stroke="${A}" stroke-width="1.4" transform="translate(-6 0)"/><polygon points="146,52 142,60 150,60" fill="${R}"/><text x="153.0" y="58.0" font-size="9" text-anchor="start" fill="${R}" font-family="serif" font-weight="700" font-style="italic">i</text><text x="131.0" y="98.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">la corrente</text><text x="131.0" y="108.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">si indica con i</text>`);
  /* Wessel e Argand: un vecchio foglio con un piano e un segmento orientato dall'origine, con le date 1799 e 1806 */
  I.wessel32 = s(`<rect width="160" height="120" fill="${C}"/><path d="M22 10 h104 l10 10 v92 h-114 z" fill="#f4ecd6" stroke="#b9a77c" stroke-width="1"/><path d="M126 10 v10 h10" fill="none" stroke="#b9a77c"/><line x1="30" y1="78" x2="126" y2="78" stroke="${K}" stroke-width="1"/><line x1="56" y1="104" x2="56" y2="24" stroke="${K}" stroke-width="1"/><line x1="56" y1="78" x2="102" y2="42" stroke="${R}" stroke-width="1.8"/><polygon points="102,42 92,44 97,50" fill="${R}"/><line x1="102" y1="42" x2="102" y2="78" stroke="${B}" stroke-dasharray="3 2"/><line x1="56" y1="42" x2="102" y2="42" stroke="${B}" stroke-dasharray="3 2"/><text x="104.0" y="38.0" font-size="9" text-anchor="start" fill="${R}" font-family="serif" font-weight="700" font-style="italic">a + b<tspan font-style="italic">i</tspan></text><text x="122.0" y="88.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">Re</text><text x="62.0" y="30.0" font-size="8" text-anchor="start" fill="${K}" font-family="serif" font-weight="400">Im</text><text x="40.0" y="100.0" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">1799</text><text x="108.0" y="100.0" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">1806</text>`);
  /* lo schermo del radar: due echi individuati da una distanza e un angolo (coordinate polari) */
  I.radar32 = s(`<rect width="160" height="120" fill="${C}"/><circle cx="80" cy="60" r="50" fill="#0f2a1c"/><circle cx="80" cy="60" r="16.7" fill="none" stroke="#2f6b47" stroke-width="0.8"/><circle cx="80" cy="60" r="33.3" fill="none" stroke="#2f6b47" stroke-width="0.8"/><circle cx="80" cy="60" r="50.0" fill="none" stroke="#2f6b47" stroke-width="0.8"/><line x1="30" y1="60" x2="130" y2="60" stroke="#2f6b47" stroke-width="0.8"/><line x1="80" y1="10" x2="80" y2="110" stroke="#2f6b47" stroke-width="0.8"/><path d="M80 60 L97.1 13.0 A50 50 0 0 0 118.3 27.9 Z" fill="#7dff9c" fill-opacity="0.25"/><circle cx="106.8" cy="37.5" r="3" fill="#7dff9c"/><circle cx="60.5" cy="48.8" r="3" fill="#7dff9c"/><line x1="80" y1="60" x2="106.8" y2="37.5" stroke="#f4c430" stroke-width="1.4"/><path d="M96.0 60.0 L96.0 58.9 L95.8 57.8 L95.7 56.7 L95.4 55.6 L95.0 54.5 L94.6 53.5 L94.1 52.5 L93.6 51.5 L92.9 50.6 L92.3 49.7" fill="none" stroke="#f4c430" stroke-width="1.2"/><text x="104.0" y="54.0" font-size="8" text-anchor="middle" fill="#f4c430" font-family="serif" font-weight="700">θ</text><text x="87.4" y="44.8" font-size="9" text-anchor="middle" fill="#f4c430" font-family="serif" font-weight="700" font-style="italic">r</text>`);
  /* il ponte di Dublino con la formula dei quaternioni incisa sulla pietra e un cubo che ruota */
  I.quaternioni32 = s(`<rect width="160" height="120" fill="${C}"/><rect y="86" width="160" height="34" fill="#9cc3d9"/><path d="M0 60 h160 v26 h-38 a42 26 0 0 0 -84 0 h-38 z" fill="#b7a98a" stroke="${K}" stroke-width="1"/><line x1="10" y1="60" x2="10" y2="86" stroke="#8f8265" stroke-width="0.6"/><line x1="26" y1="60" x2="26" y2="86" stroke="#8f8265" stroke-width="0.6"/><line x1="134" y1="60" x2="134" y2="86" stroke="#8f8265" stroke-width="0.6"/><line x1="150" y1="60" x2="150" y2="86" stroke="#8f8265" stroke-width="0.6"/><rect x="44" y="64" width="72" height="14" fill="#cfc3a6" stroke="#8f8265" stroke-width="0.6"/><text x="80.0" y="74.0" font-size="7.4" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700" font-style="italic">i² = j² = k² = ijk = −1</text><g transform="translate(118 14)"><polygon points="0,10 16,2 32,10 16,18" fill="#dbe6f7" stroke="${B}"/><polygon points="0,10 16,18 16,36 0,28" fill="#a9c1ea" stroke="${B}"/><polygon points="16,18 32,10 32,28 16,36" fill="#7f9fd6" stroke="${B}"/></g><path d="M108 30 a16 10 0 1 0 12 -16" fill="none" stroke="${A}" stroke-width="1.4"/><polygon points="120,14 112,13 117,19" fill="${A}"/><text x="40.0" y="30.0" font-size="10" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">1843</text>`);
  /* l'eptadecagono regolare inscritto in una circonferenza, con i vertici viola, costruibile con riga e compasso */
  I.eptadecagono32 = s(`<rect width="160" height="120" fill="${C}"/><circle cx="80" cy="60" r="46" fill="none" stroke="#9aa4b8" stroke-dasharray="3 2"/><polygon points="80.0,14.0 63.4,17.1 49.0,26.0 38.8,39.5 34.2,55.8 35.8,72.6 43.3,87.7 55.8,99.1 71.5,105.2 88.5,105.2 104.2,99.1 116.7,87.7 124.2,72.6 125.8,55.8 121.2,39.5 111.0,26.0 96.6,17.1" fill="#ddd2f3" fill-opacity="0.7" stroke="${P}" stroke-width="1.3"/><circle cx="80.0" cy="14.0" r="1.8" fill="${P}"/><circle cx="63.4" cy="17.1" r="1.8" fill="${P}"/><circle cx="49.0" cy="26.0" r="1.8" fill="${P}"/><circle cx="38.8" cy="39.5" r="1.8" fill="${P}"/><circle cx="34.2" cy="55.8" r="1.8" fill="${P}"/><circle cx="35.8" cy="72.6" r="1.8" fill="${P}"/><circle cx="43.3" cy="87.7" r="1.8" fill="${P}"/><circle cx="55.8" cy="99.1" r="1.8" fill="${P}"/><circle cx="71.5" cy="105.2" r="1.8" fill="${P}"/><circle cx="88.5" cy="105.2" r="1.8" fill="${P}"/><circle cx="104.2" cy="99.1" r="1.8" fill="${P}"/><circle cx="116.7" cy="87.7" r="1.8" fill="${P}"/><circle cx="124.2" cy="72.6" r="1.8" fill="${P}"/><circle cx="125.8" cy="55.8" r="1.8" fill="${P}"/><circle cx="121.2" cy="39.5" r="1.8" fill="${P}"/><circle cx="111.0" cy="26.0" r="1.8" fill="${P}"/><circle cx="96.6" cy="17.1" r="1.8" fill="${P}"/><line x1="8" y1="112" x2="40" y2="104" stroke="${K}" stroke-width="2"/><path d="M128 112 l8 -22 l8 22" fill="none" stroke="${K}" stroke-width="1.4"/><text x="80.0" y="64.0" font-size="12" text-anchor="middle" fill="${P}" font-family="serif" font-weight="700">17</text>`);
  /* la tesi di dottorato del 1799: un frontespizio e un piccolo piano con tre soluzioni di un'equazione di terzo grado */
  I.tesi32 = s(`<rect width="160" height="120" fill="${C}"/><rect x="14" y="10" width="62" height="96" fill="#f4ecd6" stroke="#b9a77c"/><text x="45.0" y="26.0" font-size="6.2" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">DEMONSTRATIO</text><text x="45.0" y="36.0" font-size="6.2" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">NOVA</text><line x1="22" y1="48" x2="68" y2="48" stroke="#c9bb95" stroke-width="0.8"/><line x1="22" y1="56" x2="68" y2="56" stroke="#c9bb95" stroke-width="0.8"/><line x1="22" y1="64" x2="68" y2="64" stroke="#c9bb95" stroke-width="0.8"/><line x1="22" y1="72" x2="68" y2="72" stroke="#c9bb95" stroke-width="0.8"/><line x1="22" y1="80" x2="68" y2="80" stroke="#c9bb95" stroke-width="0.8"/><text x="45.0" y="98.0" font-size="6" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">Helmstedt 1799</text><line x1="88" y1="62" x2="152" y2="62" stroke="${K}"/><line x1="120" y1="20" x2="120" y2="104" stroke="${K}"/><circle cx="138.0" cy="44.0" r="3.2" fill="${R}"/><circle cx="138.0" cy="80.0" r="3.2" fill="${R}"/><circle cx="93.0" cy="62.0" r="3.2" fill="${R}"/><text x="150.0" y="58.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">Re</text><text x="124.0" y="26.0" font-size="7" text-anchor="start" fill="${K}" font-family="serif" font-weight="400">Im</text><text x="120.0" y="114.0" font-size="7" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">tre soluzioni</text>`);
  /* una lavagna con la formula e^(iπ) + 1 = 0 e il punto −1 sulla circonferenza goniometrica raggiunto da e^(iθ) */
  I.eulero32ill = s(`<rect width="160" height="120" fill="${C}"/><rect x="6" y="10" width="148" height="96" fill="#26392f" stroke="#8b6b3d" stroke-width="4"/><text x="50" y="62" font-size="15" text-anchor="middle" fill="#f2f2f2" font-family="serif" font-weight="700"><tspan font-style="italic">e</tspan><tspan dy="-7" font-size="10" font-style="italic">i</tspan><tspan font-size="10">π</tspan><tspan dy="7"> + 1 = 0</tspan></text><circle cx="118" cy="66" r="26" fill="none" stroke="#cfd8d3" stroke-width="1"/><path d="M144.0 66.0 L143.6 61.5 L142.4 57.1 L140.5 53.0 L137.9 49.3 L134.7 46.1 L131.0 43.5 L126.9 41.6 L122.5 40.4 L118.0 40.0 L113.5 40.4 L109.1 41.6 L105.0 43.5 L101.3 46.1 L98.1 49.3 L95.5 53.0 L93.6 57.1 L92.4 61.5 L92.0 66.0" fill="none" stroke="#f4c430" stroke-width="1.8"/><line x1="84" y1="66" x2="152" y2="66" stroke="#cfd8d3" stroke-width="0.7"/><circle cx="92" cy="66" r="3" fill="#ff8a80"/><circle cx="144" cy="66" r="2.4" fill="#cfd8d3"/><text x="90.0" y="80.0" font-size="8" text-anchor="middle" fill="#ff8a80" font-family="serif" font-weight="700">−1</text><text x="146.0" y="80.0" font-size="8" text-anchor="middle" fill="#cfd8d3" font-family="serif" font-weight="400">1</text><text x="80.0" y="96.0" font-size="8" text-anchor="middle" fill="#f4c430" font-family="serif" font-weight="700">1748</text>`);
  /* l'insieme di Mandelbrot, calcolato su una griglia: in nero i numeri c per cui la successione z² + c resta limitata */
  I.mandelbrot32 = s(`<rect width="160" height="120" fill="#e8eef9"/><g fill="#1c2333"><rect x="110.80" y="16.25" width="1.49" height="1.19"/><rect x="114.82" y="19.38" width="1.49" height="1.19"/><rect x="112.14" y="22.50" width="2.83" height="1.19"/><rect x="112.14" y="23.54" width="4.17" height="1.19"/><rect x="106.79" y="24.58" width="9.53" height="1.19"/><rect x="106.79" y="25.62" width="10.86" height="1.19"/><rect x="108.12" y="26.67" width="10.86" height="1.19"/><rect x="105.45" y="27.71" width="1.49" height="1.19"/><rect x="108.12" y="27.71" width="10.86" height="1.19"/><rect x="108.12" y="28.75" width="12.20" height="1.19"/><rect x="108.12" y="29.79" width="10.86" height="1.19"/><rect x="108.12" y="30.83" width="9.53" height="1.19"/><rect x="105.45" y="31.88" width="1.49" height="1.19"/><rect x="110.80" y="31.88" width="5.51" height="1.19"/><rect x="120.18" y="31.88" width="1.49" height="1.19"/><rect x="126.87" y="31.88" width="1.49" height="1.19"/><rect x="100.09" y="32.92" width="1.49" height="1.19"/><rect x="102.77" y="32.92" width="18.90" height="1.19"/><rect x="122.86" y="32.92" width="1.49" height="1.19"/><rect x="125.54" y="32.92" width="2.83" height="1.19"/><rect x="90.71" y="33.96" width="1.49" height="1.19"/><rect x="97.41" y="33.96" width="30.95" height="1.19"/><rect x="133.57" y="33.96" width="1.49" height="1.19"/><rect x="90.71" y="35.00" width="4.17" height="1.19"/><rect x="97.41" y="35.00" width="30.95" height="1.19"/><rect x="129.55" y="35.00" width="1.49" height="1.19"/><rect x="133.57" y="35.00" width="1.49" height="1.19"/><rect x="90.71" y="36.04" width="38.99" height="1.19"/><rect x="132.23" y="36.04" width="6.85" height="1.19"/><rect x="90.71" y="37.08" width="47.02" height="1.19"/><rect x="92.05" y="38.12" width="45.69" height="1.19"/><rect x="90.71" y="39.17" width="45.69" height="1.19"/><rect x="84.02" y="40.21" width="1.49" height="1.19"/><rect x="89.38" y="40.21" width="47.02" height="1.19"/><rect x="84.02" y="41.25" width="55.06" height="1.19"/><rect x="85.36" y="42.29" width="53.72" height="1.19"/><rect x="85.36" y="43.33" width="52.38" height="1.19"/><rect x="85.36" y="44.38" width="56.40" height="1.19"/><rect x="82.68" y="45.42" width="61.76" height="1.19"/><rect x="66.61" y="46.46" width="1.49" height="1.19"/><rect x="70.62" y="46.46" width="1.49" height="1.19"/><rect x="82.68" y="46.46" width="60.42" height="1.19"/><rect x="66.61" y="47.50" width="1.49" height="1.19"/><rect x="81.34" y="47.50" width="59.08" height="1.19"/><rect x="58.57" y="48.54" width="1.49" height="1.19"/><rect x="62.59" y="48.54" width="1.49" height="1.19"/><rect x="65.27" y="48.54" width="2.83" height="1.19"/><rect x="70.62" y="48.54" width="1.49" height="1.19"/><rect x="82.68" y="48.54" width="59.08" height="1.19"/><rect x="57.23" y="49.58" width="14.88" height="1.19"/><rect x="73.30" y="49.58" width="1.49" height="1.19"/><rect x="81.34" y="49.58" width="59.08" height="1.19"/><rect x="58.57" y="50.62" width="17.56" height="1.19"/><rect x="80.00" y="50.62" width="63.10" height="1.19"/><rect x="55.89" y="51.67" width="21.58" height="1.19"/><rect x="80.00" y="51.67" width="60.42" height="1.19"/><rect x="53.21" y="52.71" width="24.26" height="1.19"/><rect x="80.00" y="52.71" width="60.42" height="1.19"/><rect x="54.55" y="53.75" width="24.26" height="1.19"/><rect x="80.00" y="53.75" width="61.76" height="1.19"/><rect x="53.21" y="54.79" width="25.60" height="1.19"/><rect x="80.00" y="54.79" width="59.08" height="1.19"/><rect x="53.21" y="55.83" width="85.86" height="1.19"/><rect x="47.86" y="56.88" width="4.17" height="1.19"/><rect x="53.21" y="56.88" width="85.86" height="1.19"/><rect x="46.52" y="57.92" width="91.22" height="1.19"/><rect x="45.18" y="58.96" width="91.22" height="1.19"/><rect x="45.18" y="60.00" width="91.22" height="1.19"/><rect x="46.52" y="61.04" width="91.22" height="1.19"/><rect x="47.86" y="62.08" width="4.17" height="1.19"/><rect x="53.21" y="62.08" width="85.86" height="1.19"/><rect x="53.21" y="63.13" width="85.86" height="1.19"/><rect x="53.21" y="64.17" width="25.60" height="1.19"/><rect x="80.00" y="64.17" width="59.08" height="1.19"/><rect x="54.55" y="65.21" width="24.26" height="1.19"/><rect x="80.00" y="65.21" width="61.76" height="1.19"/><rect x="53.21" y="66.25" width="24.26" height="1.19"/><rect x="80.00" y="66.25" width="60.42" height="1.19"/><rect x="55.89" y="67.29" width="21.58" height="1.19"/><rect x="80.00" y="67.29" width="60.42" height="1.19"/><rect x="58.57" y="68.33" width="17.56" height="1.19"/><rect x="80.00" y="68.33" width="63.10" height="1.19"/><rect x="57.23" y="69.38" width="14.88" height="1.19"/><rect x="73.30" y="69.38" width="1.49" height="1.19"/><rect x="81.34" y="69.38" width="59.08" height="1.19"/><rect x="58.57" y="70.42" width="1.49" height="1.19"/><rect x="62.59" y="70.42" width="1.49" height="1.19"/><rect x="65.27" y="70.42" width="2.83" height="1.19"/><rect x="70.62" y="70.42" width="1.49" height="1.19"/><rect x="82.68" y="70.42" width="59.08" height="1.19"/><rect x="66.61" y="71.46" width="1.49" height="1.19"/><rect x="81.34" y="71.46" width="59.08" height="1.19"/><rect x="66.61" y="72.50" width="1.49" height="1.19"/><rect x="70.62" y="72.50" width="1.49" height="1.19"/><rect x="82.68" y="72.50" width="60.42" height="1.19"/><rect x="82.68" y="73.54" width="61.76" height="1.19"/><rect x="85.36" y="74.58" width="56.40" height="1.19"/><rect x="85.36" y="75.62" width="52.38" height="1.19"/><rect x="85.36" y="76.67" width="53.72" height="1.19"/><rect x="84.02" y="77.71" width="55.06" height="1.19"/><rect x="84.02" y="78.75" width="1.49" height="1.19"/><rect x="89.38" y="78.75" width="47.02" height="1.19"/><rect x="90.71" y="79.79" width="45.69" height="1.19"/><rect x="92.05" y="80.83" width="45.69" height="1.19"/><rect x="90.71" y="81.88" width="47.02" height="1.19"/><rect x="90.71" y="82.92" width="38.99" height="1.19"/><rect x="132.23" y="82.92" width="6.85" height="1.19"/><rect x="90.71" y="83.96" width="4.17" height="1.19"/><rect x="97.41" y="83.96" width="30.95" height="1.19"/><rect x="129.55" y="83.96" width="1.49" height="1.19"/><rect x="133.57" y="83.96" width="1.49" height="1.19"/><rect x="90.71" y="85.00" width="1.49" height="1.19"/><rect x="97.41" y="85.00" width="30.95" height="1.19"/><rect x="133.57" y="85.00" width="1.49" height="1.19"/><rect x="100.09" y="86.04" width="1.49" height="1.19"/><rect x="102.77" y="86.04" width="18.90" height="1.19"/><rect x="122.86" y="86.04" width="1.49" height="1.19"/><rect x="125.54" y="86.04" width="2.83" height="1.19"/><rect x="105.45" y="87.08" width="1.49" height="1.19"/><rect x="110.80" y="87.08" width="5.51" height="1.19"/><rect x="120.18" y="87.08" width="1.49" height="1.19"/><rect x="126.87" y="87.08" width="1.49" height="1.19"/><rect x="108.12" y="88.12" width="9.53" height="1.19"/><rect x="108.12" y="89.17" width="10.86" height="1.19"/><rect x="108.12" y="90.21" width="12.20" height="1.19"/><rect x="105.45" y="91.25" width="1.49" height="1.19"/><rect x="108.12" y="91.25" width="10.86" height="1.19"/><rect x="108.12" y="92.29" width="10.86" height="1.19"/><rect x="106.79" y="93.33" width="10.86" height="1.19"/><rect x="106.79" y="94.38" width="9.53" height="1.19"/><rect x="112.14" y="95.42" width="4.17" height="1.19"/><rect x="112.14" y="96.46" width="2.83" height="1.19"/><rect x="114.82" y="99.58" width="1.49" height="1.19"/><rect x="110.80" y="102.71" width="1.49" height="1.19"/></g><line x1="5" y1="60.0" x2="155" y2="60" stroke="${B}" stroke-width="0.6" stroke-opacity="0.6"/><line x1="120.2" y1="10" x2="120.2" y2="110" stroke="${B}" stroke-width="0.6" stroke-opacity="0.6"/><text x="150.0" y="56.0" font-size="7" text-anchor="middle" fill="${B}" font-family="serif" font-weight="400">Re</text><text x="123.2" y="18.0" font-size="7" text-anchor="start" fill="${B}" font-family="serif" font-weight="400">Im</text>`);
  /* ==== FINE CAPITOLO 32 ==== */
  /* ==== CAPITOLO S4 ==== */
  const TS4 = (x, y, t, sz, col, an, w, it) => `<text x="${x}" y="${y}" font-size="${sz || 9}" font-family="serif" fill="${col || K}" text-anchor="${an || "middle"}" font-weight="${w || 400}"${it ? ' font-style="italic"' : ""}>${t}</text>`;
  /* tre celle Braille (le lettere a, b, c) e il conto delle celle possibili */
  I.brailleS4 = s(`<rect width="160" height="120" fill="${C}"/>
    ${[[1], [1, 2], [1, 4]].map((punti, c) => `<rect x="${14 + c * 46}" y="14" width="36" height="52" fill="#fff" stroke="${L}" stroke-width="1.2"/>` +
      [1, 2, 3, 4, 5, 6].map(p => { const col = p <= 3 ? 0 : 1, rig = (p - 1) % 3; const on = punti.includes(p);
        return `<circle cx="${26 + c * 46 + col * 12}" cy="${26 + rig * 14}" r="${on ? 4.2 : 2.6}" fill="${on ? K : "none"}" stroke="${on ? K : "#b9ae99"}" stroke-width="1"/>`; }).join("") +
      TS4(32 + c * 46, 78, "abc"[c], 11, B, "middle", 700, 1)).join("")}
    ${TS4(80, 98, "2 · 2 · 2 · 2 · 2 · 2 = 64", 10, K, "middle", 700)}${TS4(80, 112, "Louis Braille, 1829", 8, A, "middle", 400, 1)}`);
  /* un lucchetto e le password di 8 caratteri */
  I.passwordS4 = s(`<rect width="160" height="120" fill="${C}"/>
    <path d="M30 50 V36 a20 20 0 0 1 40 0 V50" fill="none" stroke="${K}" stroke-width="6"/>
    <rect x="20" y="48" width="60" height="46" rx="4" fill="${G}" stroke="${K}" stroke-width="1.6"/><circle cx="50" cy="66" r="5" fill="${K}"/><rect x="48" y="68" width="4" height="12" fill="${K}"/>
    <rect x="88" y="30" width="64" height="16" fill="#fff" stroke="${B}" stroke-width="1.2"/>${[0,1,2,3,4,5,6,7].map(k => `<circle cx="${95 + k * 7.2}" cy="38" r="2.2" fill="${K}"/>`).join("")}
    ${TS4(120, 62, "26⁸ ≈ 2 · 10¹¹", 9, R, "middle", 700)}${TS4(120, 78, "62⁸ ≈ 2 · 10¹⁴", 9, V, "middle", 700)}${TS4(120, 94, "62¹² ≈ 3 · 10²¹", 9, B, "middle", 700)}
    ${TS4(80, 112, "più lunga è, più è sicura", 8, K, "middle", 400, 1)}`);
  /* un mazzo di carte aperto a ventaglio */
  I.mazzoS4 = s(`<rect width="160" height="120" fill="${C}"/>
    ${[-30, -18, -6, 6, 18, 30].map((a, k) => `<g transform="rotate(${a} 70 104)"><rect x="52" y="30" width="36" height="52" rx="3" fill="#fff" stroke="${K}" stroke-width="1"/>
      ${TS4(58, 42, "A2357K"[k], 8, k % 2 ? R : K, "start", 700)}${TS4(70, 62, "♠♥♣♦♠♥"[k], 16, k % 2 ? R : K, "middle", 400)}</g>`).join("")}
    ${TS4(132, 50, "52!", 20, B, "middle", 700)}${TS4(132, 70, "≈ 8 · 10⁶⁷", 10, B, "middle", 700)}${TS4(80, 114, "ordini possibili del mazzo", 8, K, "middle", 400, 1)}`);
  /* la schedina dei numeri da 1 a 90 con sei numeri scelti */
  I.superS4 = s(`<rect width="160" height="120" fill="${C}"/>
    ${[...Array(90)].map((_, i) => { const r = Math.floor(i / 10), c = i % 10, sc = [6, 17, 33, 48, 71, 85].includes(i + 1);
      return `<rect x="${14 + c * 9.6}" y="${8 + r * 9.6}" width="8.4" height="8.4" fill="${sc ? R : "#fff"}" stroke="${sc ? R : "#b9ae99"}" stroke-width="0.6"/>`; }).join("")}
    ${TS4(130, 40, "6 su 90", 10, K, "middle", 700)}${TS4(130, 58, "622 614 630", 9, R, "middle", 700)}${TS4(130, 70, "sestine", 8, K, "middle", 400, 1)}
    ${TS4(66, 112, "una sola è quella vincente", 8, K, "middle", 400, 1)}`);
  /* il triangolo dei coefficienti e la potenza del binomio */
  I.newtonS4 = s(`<rect width="160" height="120" fill="${C}"/>
    ${[[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]].map((r, i) => r.map((v, k) => TS4(48 + (k - i / 2) * 14, 18 + i * 14, String(v), 9, B, "middle", 700)).join("")).join("")}
    ${TS4(120, 34, "(a + b)", 13, K, "middle", 700, 1)}${TS4(142, 26, "n", 9, K, "start", 700, 1)}
    <path d="M100 50 q20 -10 40 0" fill="none" stroke="${A}" stroke-width="1.4"/>${TS4(120, 66, "esponenti", 8, A, "middle", 400, 1)}${TS4(120, 78, "1/2, −1, …", 9, A, "middle", 700)}
    <circle cx="40" cy="96" r="9" fill="${R}"/><path d="M40 87 q2 -6 6 -7" stroke="${V}" stroke-width="2" fill="none"/>${TS4(100, 104, "Cambridge, verso il 1665", 8, K, "middle", 400, 1)}`);
  /* una griglia di sudoku */
  I.sudokuS4 = s(`<rect width="160" height="120" fill="${C}"/>
    <rect x="34" y="6" width="90" height="90" fill="#fff"/>
    ${[...Array(10)].map((_, k) => `<line x1="${34 + k * 10}" y1="6" x2="${34 + k * 10}" y2="96" stroke="${K}" stroke-width="${k % 3 ? 0.5 : 1.6}"/><line x1="34" y1="${6 + k * 10}" x2="124" y2="${6 + k * 10}" stroke="${K}" stroke-width="${k % 3 ? 0.5 : 1.6}"/>`).join("")}
    ${[...Array(81)].map((_, i) => { const r = Math.floor(i / 9), c = i % 9; if ((r * 4 + c * 7) % 5 > 1) return "";
      return TS4(39 + c * 10, 13.5 + r * 10, String((r * 3 + Math.floor(r / 3) + c) % 9 + 1), 7.5, B, "middle", 700); }).join("")}
    ${TS4(80, 110, "≈ 6,67 · 10²¹ griglie complete", 8.5, R, "middle", 700)}`);
  /* ==== FINE CAPITOLO S4 ==== */
  /* ==== CAPITOLO S5 ==== */
  const sS5 = (id, corpo) => `<svg data-d="ill-${id}" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img">${corpo}</svg>`;
  const TS5 = (x, y, t, sz, col, an, w) => `<text x="${x}" y="${y}" font-size="${sz||10}" text-anchor="${an||"middle"}" font-family="serif" fill="${col||K}"${w?` font-weight="${w}"`:""}>${t}</text>`;
  /* la schedina del SuperEnalotto */
  I.enalottoS5 = sS5("enalottoS5", `<rect width="160" height="120" fill="${C}"/><rect x="8" y="8" width="92" height="104" fill="#fff" stroke="${K}" stroke-width="1.2"/>
    ${[...Array(90)].map((_, k) => { const r = Math.floor(k / 9), c = k % 9; return TS5(14 + c * 10, 18 + r * 10, k + 1, 5.2, K); }).join("")}
    ${[7, 19, 33, 48, 61, 85].map(n => { const k = n - 1, r = Math.floor(k / 9), c = k % 9; return `<circle cx="${14 + c * 10}" cy="${16.3 + r * 10}" r="4.4" fill="none" stroke="${R}" stroke-width="1.2"/>`; }).join("")}
    ${TS5(130, 50, "1 su", 11, K, "middle", "700")}${TS5(130, 66, "622 614 630", 9.5, R, "middle", "700")}`);
  /* le tre scatole di Bertrand */
  I.bertrandS5 = sS5("bertrandS5", `<rect width="160" height="120" fill="${C}"/>
    ${[0, 1, 2].map(k => { const x = 8 + k * 51, m = [["#e3b23c", "#e3b23c"], ["#b8bcc4", "#b8bcc4"], ["#e3b23c", "#b8bcc4"]][k];
      return `<rect x="${x}" y="22" width="44" height="76" fill="#8a5a2b" stroke="${K}"/><rect x="${x + 4}" y="28" width="36" height="30" fill="#a06d3c" stroke="${K}" stroke-width="0.8"/>` +
        `<rect x="${x + 4}" y="62" width="36" height="30" fill="#a06d3c" stroke="${K}" stroke-width="0.8"/>` +
        `<circle cx="${x + 22}" cy="43" r="8" fill="${m[0]}" stroke="${K}" stroke-width="0.8"/><circle cx="${x + 22}" cy="77" r="8" fill="${m[1]}" stroke="${K}" stroke-width="0.8"/>` + TS5(x + 22, 112, ["oro oro", "arg. arg.", "oro arg."][k], 8, K); }).join("")}
    <rect x="10" y="24" width="40" height="34" fill="none" stroke="${R}" stroke-width="1.8"/>${TS5(80, 14, "trovo oro; l'altra è d'oro?", 9, R, "middle", "700")}`);
  /* due figli: MM, MF, FM, FF */
  const omS5 = (x, y, col) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${col}"/><path d="M${x - 6} ${y + 20} L${x - 4} ${y + 6} h8 L${x + 6} ${y + 20} z" fill="${col}"/>`;
  I.figliS5 = sS5("figliS5", `<rect width="160" height="120" fill="${C}"/>
    ${["MM", "MF", "FM", "FF"].map((c, k) => { const x = 22 + k * 38, col = ch => ch === "M" ? B : "#c2477a";
      return omS5(x - 7, 40, col(c[0])) + omS5(x + 7, 40, col(c[1])) + TS5(x, 86, c, 11, K, "middle", "700"); }).join("")}
    <circle cx="22" cy="50" r="18" fill="none" stroke="${R}" stroke-width="1.6"/><line x1="122" y1="30" x2="150" y2="86" stroke="${L}" stroke-width="3"/><line x1="150" y1="30" x2="122" y2="86" stroke="${L}" stroke-width="3"/>
    ${TS5(80, 106, "almeno un maschio → 1 su 3", 10, R, "middle", "700")}`);
  /* la risposta randomizzata di Warner */
  I.warnerS5 = sS5("warnerS5", `<rect width="160" height="120" fill="${C}"/><rect x="40" y="58" width="100" height="54" fill="#fff" stroke="${K}"/>
    ${TS5(90, 76, "Hai mai copiato?", 10, K, "middle", "700")}<rect x="56" y="86" width="10" height="10" fill="#fff" stroke="${K}"/>${TS5(74, 95, "sì", 9, K, "start")}
    <rect x="100" y="86" width="10" height="10" fill="#fff" stroke="${K}"/>${TS5(118, 95, "no", 9, K, "start")}
    <ellipse cx="40" cy="30" rx="16" ry="6" fill="${G}" stroke="#9a7300" stroke-width="1.2" transform="rotate(-25 40 30)"/><path d="M22 48 q8 -10 18 -12 M52 18 q6 2 10 8" fill="none" stroke="${K}" stroke-width="1" stroke-dasharray="2 2"/>
    ${TS5(128, 36, "?", 26, R, "middle", "700")}`);
  /* una macchina cifrante a Bletchley Park */
  I.turingS5 = sS5("turingS5", `<rect width="160" height="120" fill="${C}"/><rect x="8" y="30" width="92" height="74" rx="3" fill="#4a4740" stroke="${K}"/>
    ${[0, 1, 2].map(k => `<rect x="${26 + k * 22}" y="20" width="14" height="22" rx="2" fill="#bdb6a6" stroke="${K}"/>${TS5(33 + k * 22, 35, "ABC"[k], 8, K, "middle", "700")}`).join("")}
    ${[0, 1, 2].map(r => [...Array(8)].map((_, c) => `<circle cx="${18 + c * 10.5 + (r % 2) * 5}" cy="${58 + r * 14}" r="4" fill="#e9e4d8" stroke="${K}" stroke-width="0.6"/>`).join("")).join("")}
    <rect x="108" y="18" width="46" height="88" fill="#fff" stroke="${K}"/>${["QWXKZ", "PLMRT", "ENIGM", "BAYES", "VUJHC", "OXFRT"].map((t, k) => TS5(131, 32 + k * 13, t, 8.5, k === 3 ? R : K, "middle", k === 3 ? "700" : "")).join("")}`);
  /* Laplace e il sole che sorge */
  I.laplaceS5 = sS5("laplaceS5", `<rect width="160" height="120" fill="#fbe9d0"/><rect y="84" width="160" height="36" fill="#9cc08a"/>
    <circle cx="80" cy="84" r="24" fill="${G}"/>${[...Array(9)].map((_, k) => { const a = Math.PI * (k + 1) / 10; return `<line x1="${80 - 30 * Math.cos(a)}" y1="${84 - 30 * Math.sin(a)}" x2="${80 - 42 * Math.cos(a)}" y2="${84 - 42 * Math.sin(a)}" stroke="${A}" stroke-width="2"/>`; }).join("")}
    <rect y="84" width="160" height="36" fill="#9cc08a"/><text x="80" y="20" font-size="12" text-anchor="middle" font-family="serif" fill="${K}" font-weight="700"><tspan font-style="italic">n</tspan> + 1</text><line x1="62" y1="25" x2="98" y2="25" stroke="${K}" stroke-width="1.2"/><text x="80" y="37" font-size="12" text-anchor="middle" font-family="serif" fill="${K}" font-weight="700"><tspan font-style="italic">n</tspan> + 2</text>`);
  /* il processo e il numero sbagliato */
  I.processoS5 = sS5("processoS5", `<rect width="160" height="120" fill="${C}"/><ellipse cx="46" cy="96" rx="32" ry="8" fill="#8a5a2b" stroke="${K}"/>
    <rect x="22" y="40" width="40" height="18" rx="4" fill="#a06d3c" stroke="${K}" transform="rotate(-30 42 49)"/><line x1="48" y1="58" x2="70" y2="88" stroke="#8a5a2b" stroke-width="5"/>
    <rect x="92" y="22" width="60" height="76" fill="#fff" stroke="${K}"/>${TS5(122, 54, "1 su", 10, K, "middle", "700")}${TS5(122, 70, "73 000 000", 10, K, "middle", "700")}
    <line x1="96" y1="40" x2="148" y2="84" stroke="${R}" stroke-width="2.4"/><line x1="148" y1="40" x2="96" y2="84" stroke="${R}" stroke-width="2.4"/>`);
  /* ==== FINE CAPITOLO S5 ==== */
  /* ==== CAPITOLO G10 ==== */
  const sG10 = (id, corpo) => `<svg data-d="ill-${id}" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img">${corpo}</svg>`;
  const T10 = (x, y, t, sz, col, an, w, it) => `<text x="${x}" y="${y}" font-size="${sz || 9}" font-family="serif" fill="${col || K}" text-anchor="${an || "middle"}" font-weight="${w || 400}"${it ? ' font-style="italic"' : ""}>${t}</text>`;
  /* i binari in prospettiva con il punto di fuga */
  I.g10_prospettiva = sG10("g10_prospettiva", `<rect width="160" height="120" fill="#e9f1f7"/><rect y="48" width="160" height="72" fill="#d8cdb4"/>
    <line x1="0" y1="48" x2="160" y2="48" stroke="#8a8577" stroke-width="1"/>
    <path d="M30 120 L80 48 M130 120 L80 48" stroke="${K}" stroke-width="2.2"/>
    ${[0, 1, 2, 3, 4, 5, 6].map(k => { const t = 1 - Math.pow(0.72, k + 0.4); const y = 120 - 72 * t, xl = 30 + 50 * t, xr = 130 - 50 * t; return `<line x1="${xl.toFixed(1)}" y1="${y.toFixed(1)}" x2="${xr.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#7a5c3a" stroke-width="${(3 * (1 - t) + 0.5).toFixed(1)}"/>`; }).join("")}
    <circle cx="80" cy="48" r="2.6" fill="${R}"/>${T10(80, 40, "punto di fuga", 9, R, "middle", 700)}`);
  /* ---- curiosità con solidi: modelli 3D disegnati con il motore unico del capitolo (docente, 19/12/2026) ----
     Ogni scena è un modello 3D nello stesso formato delle animazioni e delle figure: corpi (poliedri convessi, cilindri e
     tronchi di cono con l'asse verticale, poligoni piani) e linee, costruiti da costruisci(M, v) con i comandi di G10mod e
     disegnati da G10disegnaModello (animazioni.js, blocco CAPITOLO G10) con le parti nascoste e l'ordine dei riempimenti
     calcolati nello spazio. Le strisce delle strade sono poligoni che appartengono al piano della strada (appoggi: il
     controllo automatico verifica che restino sul loro piano in ogni vista). Il disegno statico (pagina e PDF, vista
     iniziale) è prodotto dallo stesso motore quando la pagina lo chiede (window.G10ILLsvg); sullo schermo animazioni.js
     rende le figure con data-g10ill ruotabili, con lo zoom. Le scene: vista iniziale (az, el), limiti di el, sfondo, titolo
     o piede (testi fissi), extra (disegno piano fisso), reg (riquadro del disegno 3D), voci (in più, per la cornice),
     iso (punti per la vista quasi isometrica). */
  const G3 = (() => {
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
    const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const nor = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
    const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
    const tinta = (c, k) => "#" + hex(c).map(x => Math.max(0, Math.min(255, Math.round(x * k)))).map(x => x.toString(16).padStart(2, "0")).join("");
    const luce = nor([0.35, -0.45, 0.82]);
    /* colore di una faccia con la normale n (luce fissa nello spazio: ruotando la figura le facce non cambiano colore) */
    const ombra = (c, n) => tinta(c, 0.84 + 0.22 * Math.max(0, dot(nor(n), luce)));
    /* parallelepipedo: centro della base c, lati a (lungo u, orizzontale) e b, altezza h → vertici, facce, colori delle facce */
    function box(c, a, b, h, col, u) {
      u = u || [1, 0, 0]; const w = [-u[1], u[0], 0];
      const V0 = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => add(c, add(mul(u, i * a / 2), mul(w, j * b / 2))));
      const V = V0.concat(V0.map(q => add(q, [0, 0, h])));
      const F = [[3, 2, 1, 0], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
      const N = [[0, 0, -1], [0, 0, 1], mul(w, -1), u, w, mul(u, -1)];
      return { V, F, col: N.map(n => ombra(col, n)), top: [4, 5, 6, 7].map(i => V[i]) };
    }
    /* un poliedro come corpo del modello, con i suoi spigoli (le parti nascoste non si disegnano) */
    function corpoPoli(M, P, bordo, w) {
      const id = M.corpo({ t: "poli", V: P.V, F: P.F, col: P.col, op: 1 });
      const visti = new Set();
      P.F.forEach(f => f.forEach((a, j) => { const b = f[(j + 1) % f.length], k = Math.min(a, b) + "-" + Math.max(a, b); if (!visti.has(k)) { visti.add(k); M.seg(P.V[a], P.V[b], bordo, w); } }));
      return id;
    }
    /* testo con tutte le opzioni del comando "x" del modello (corsivo, grassetto, direzione e distanza dal punto) */
    const testo = (M, P, t, col, ang, dist, it, peso, size, fisso) => M.cmd.push(["x", 0, 0, P, t, col || K, it ? 1 : 0, 0, peso || 0, size || 0, 0, ang === undefined ? null : ang, dist || 0, fisso ? 1 : 0]);
    /* un poligono piano appoggiato su una faccia (finestrini, fari, coprimozzi): Q = i quattro vertici della faccia (un
       trapezio o un rettangolo), [s0, s1] × [t0, t1] = parte della faccia in coordinate bilineari (0–1 lungo Q0Q1 e Q0Q3);
       sta sempre dentro la faccia; trasparente per le linee */
    function sullaFaccia(M, Q, s0, s1, t0, t1, col, su) {
      const pq = (a, b) => { const x = add(Q[0], mul(sub(Q[1], Q[0]), a)), y = add(Q[3], mul(sub(Q[2], Q[3]), a)); return add(x, mul(sub(y, x), b)); };
      const id = M.corpo({ t: "piatto", P: [pq(s0, t0), pq(s1, t0), pq(s1, t1), pq(s0, t1)], col, op: 1, opaco: false });
      if (su && M.appoggi) M.appoggi.push([id, su]);     /* su = corpo della faccia: il controllo verifica che ci resti sopra */
      return id;
    }
    /* ruota: prisma con n lati (16: un cilindro a facce), asse orizzontale a, centro C, apotema r (una faccia appoggia sulla
       strada), larghezza l. Spigoli: le due basi e, nella vista v, solo le generatrici di contorno (le facce laterali formano
       una superficie liscia: b.liscio, usato dai controlli automatici) */
    function ruota(M, C, a, r, l, col, bordo, w, v, n) {
      n = n || 16;
      const q = [0, 0, 1], p = cr(q, a), rc = r / Math.cos(Math.PI / n);
      const ang = k => Math.PI / n + 2 * Math.PI * k / n + Math.PI / 2;     /* una faccia ha la normale verso il basso */
      const giro = s => [...Array(n)].map((_, k) => add(C, add(mul(a, s * l / 2), add(mul(p, rc * Math.cos(ang(k))), mul(q, rc * Math.sin(ang(k)))))));
      const V = giro(-1).concat(giro(1)), F = [[...Array(n)].map((_, k) => n - 1 - k), [...Array(n)].map((_, k) => n + k)];
      for (let k = 0; k < n; k++) F.push([k, (k + 1) % n, n + (k + 1) % n, n + k]);
      const nl = F.map((f, i) => i < 2 ? mul(a, i ? 1 : -1) : nor(sub(mul(add(V[f[0]], V[f[1]]), 0.5), add(C, mul(a, dot(sub(mul(add(V[f[0]], V[f[1]]), 0.5), C), a))))));
      const id = M.corpo({ t: "poli", V, F, col: nl.map(x => ombra(col, x)), op: 1, liscio: F.map((_, i) => i < 2 ? null : 1) });
      for (let k = 0; k < n; k++) { M.seg(V[k], V[(k + 1) % n], bordo, w); M.seg(V[n + k], V[n + (k + 1) % n], bordo, w); }
      for (let k = 0; k < n; k++) {      /* generatrici di contorno: fra una faccia laterale rivolta verso chi guarda e una no */
        const s1 = dot(nl[2 + (k + n - 1) % n], v.oc), s2 = dot(nl[2 + k], v.oc);
        if ((s1 > 0) !== (s2 > 0)) M.seg(V[k], V[n + k], bordo, w);
      }
      return { id, V, n, esterna: s => giro(s) };
    }
    /* automobile (docente, 19/12/2026, pomeriggio): carrozzeria (parallelepipedo), abitacolo (tronco di piramide con il
       parabrezza inclinato), finestrini, quattro ruote, fari davanti e luci dietro. P = punto della strada sotto il centro,
       u = verso di marcia (orizzontale), col = colore, S = scala (misure di base in unità della scena). */
    function auto(M, P, u, col, v, k, S) {
      u = nor(u); const w = [-u[1], u[0], 0], z = [0, 0, 1];
      const Lc = 0.62, Wc = 0.27, rr = 0.07, lr = 0.045, zb = 0.045, zt = 0.165, hc = 0.11;
      const bordo = tinta(col, 0.55), wl = 0.8 * k, pt = (x, y, h) => add(P, mul(add(mul(u, x), add(mul(w, y), mul(z, h))), S || 1));
      /* carrozzeria */
      const V0 = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => pt(i * Lc / 2, j * Wc / 2, zb)), V1 = V0.map(q => add(q, [0, 0, (zt - zb) * (S || 1)]));   /* altezza scalata come il resto (prima non lo era: abitacolo staccato) */
      const Vc = V0.concat(V1), Fc = [[3, 2, 1, 0], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
      const Nc = [mul(z, -1), z, mul(w, -1), u, w, mul(u, -1)];
      const idC = corpoPoli(M, { V: Vc, F: Fc, col: Nc.map(n => ombra(col, n)) }, bordo, wl);
      /* abitacolo: base da −0,23 a 0,11 lungo u, tetto da −0,17 a 0,02 (parabrezza davanti più inclinato) */
      const wb = Wc * 0.46, wt = Wc * 0.38;
      const A = [pt(-0.23, -wb, zt), pt(0.11, -wb, zt), pt(0.11, wb, zt), pt(-0.23, wb, zt)], T = [pt(-0.17, -wt, zt + hc), pt(0.02, -wt, zt + hc), pt(0.02, wt, zt + hc), pt(-0.17, wt, zt + hc)];
      const Va = A.concat(T), Fa = [[3, 2, 1, 0], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
      const fn = f => { const Q = f.map(i => Va[i]); return nor(cr(sub(Q[1], Q[0]), sub(Q[2], Q[0]))); };
      const colA = tinta(col, 0.92);
      const idA = corpoPoli(M, { V: Va, F: Fa, col: Fa.map(f => ombra(colA, fn(f))) }, bordo, wl);
      /* finestrini sulle facce dell'abitacolo */
      const vetro = "#cfe2f0", vetro2 = "#a9c8de";
      [[1, 2, 6, 5], [3, 0, 4, 7]].forEach((f, i) => sullaFaccia(M, f.map(j => Va[j]), 0.1, 0.9, 0.14, 0.86, i ? vetro2 : vetro, idA));   /* parabrezza, lunotto */
      [[0, 1, 5, 4], [2, 3, 7, 6]].forEach(f => {                                                                                 /* finestrini laterali */
        const Q = f.map(j => Va[j]);
        sullaFaccia(M, Q, 0.12, 0.47, 0.16, 0.84, vetro, idA); sullaFaccia(M, Q, 0.53, 0.88, 0.16, 0.84, vetro, idA);
      });
      /* fari e luci (sulla faccia davanti e dietro della carrozzeria) */
      const davanti = [1, 2, 6, 5].map(j => Vc[j]), dietro = [3, 0, 4, 7].map(j => Vc[j]);
      [[0.08, 0.3], [0.7, 0.92]].forEach(([a, b]) => { sullaFaccia(M, davanti, a, b, 0.5, 0.82, "#fff4c2", idC); sullaFaccia(M, dietro, a, b, 0.5, 0.78, "#a3121b", idC); });
      /* ruote, fuori dalla carrozzeria (toccano i fianchi), con il coprimozzo sulla faccia esterna */
      const ruote = [];
      [-0.19, 0.19].forEach(x => [-1, 1].forEach(sg => {
        const C = pt(x, sg * (Wc / 2 + lr / 2), rr), R = ruota(M, C, w, rr * (S || 1), lr * (S || 1), "#3a3631", "#1f1c18", wl, v);
        const E = R.esterna(sg).filter((_, j) => j % 2 === 0), Ce = mul(E.reduce((x, q) => add(x, q), [0, 0, 0]), 1 / E.length);
        const idm = M.corpo({ t: "piatto", P: E.map(q => add(Ce, mul(sub(q, Ce), 0.55))), col: "#b9b4aa", op: 1, opaco: false });   /* coprimozzo */
        if (M.appoggi) M.appoggi.push([idm, R.id]);
        ruote.push(R);
      }));
      /* per i controlli automatici: abitacolo appoggiato sulla carrozzeria, ruote sulla strada e contro i fianchi */
      (M.auto = M.auto || []).push({ C: idC, A: idA, R: ruote.map(r => r.id), z0: P[2] });
      return ruote;
    }
    return { dot, add, mul, sub, cr, nor, tinta, ombra, box, corpoPoli, testo, auto };
  })();
  /* le scene */
  const SC10 = {};
  /* il cavalcavia: due strade a livelli diversi, in direzioni diverse; le loro linee di mezzeria sono rette sghembe.
     Strade, piloni e impalcato sono parallelepipedi; le strisce bianche sono rettangoli del piano della strada. Le due
     automobili (docente, 19/12/2026, pomeriggio) sono modelli semplici (G3.auto: carrozzeria, abitacolo, finestrini, fari,
     quattro ruote), ciascuna nella corsia di destra della sua strada e rivolta nel verso di marcia. */
  SC10.cavalcavia = (() => {
    const u2 = [Math.cos(Math.PI / 3), Math.sin(Math.PI / 3), 0], w2 = [-u2[1], u2[0], 0], L = 3.2, zq = 1.1, ls = 0.62, hs = 0.04, hi = 0.16, SA = 1.5, cor = 0.31;
    const striscia = (o, u, w, t0, t1) => [G3.add(o, G3.add(G3.mul(u, t0), G3.mul(w, -0.03))), G3.add(o, G3.add(G3.mul(u, t1), G3.mul(w, -0.03))), G3.add(o, G3.add(G3.mul(u, t1), G3.mul(w, 0.03))), G3.add(o, G3.add(G3.mul(u, t0), G3.mul(w, 0.03)))];
    const tratti = []; for (let t = -L + 0.25; t + 0.36 <= L - 0.1; t += 0.62) tratti.push([t, t + 0.36]);
    return { az: 20, el: 24, elMin: 5, sfondo: "#e9f1f7", titolo: "le due strade sono sghembe", scala: 4,
      iso: [[-L, -ls, 0], [L, -ls, 0], [L, ls, 0], [-L, ls, 0]],
      costruisci(M, v) {
        const k = M.fs / 14, ap = M.appoggi = [];
        M.campMin = 3;          /* spigoli corti (ruote, abitacolo): bastano pochi campioni per le parti nascoste (scena leggera) */
        G3.corpoPoli(M, G3.box([0, 0, -0.08], 2 * L, 2 * L, 0.08, "#cfe3c2"), "#a7c49a", 0.9 * k);                    /* prato */
        const s1 = G3.box([0, 0, 0], 2 * L, 2 * ls, hs, "#8f8676"), id1 = G3.corpoPoli(M, s1, "#6e675b", 0.9 * k);      /* strada in basso */
        tratti.forEach(([a, b]) => ap.push([M.corpo({ t: "piatto", P: striscia([0, 0, hs], [1, 0, 0], [0, 1, 0], a, b), col: "#ffffff", op: 1, opaco: false }), id1]));
        G3.auto(M, [1.75, -cor, hs], [1, 0, 0], R, v, k, SA);                                                   /* automobile rossa */
        [-1.2, 1.2].forEach(t => G3.corpoPoli(M, G3.box(G3.mul(u2, t), 0.22, 0.22, zq, "#b9b2a3", u2), "#8a8577", 0.8 * k)); /* piloni */
        const s2 = G3.box([0, 0, zq], 2 * L, 2 * ls, hi, "#a39b8b", u2), id2 = G3.corpoPoli(M, s2, "#6e675b", 0.9 * k);       /* cavalcavia */
        tratti.forEach(([a, b]) => ap.push([M.corpo({ t: "piatto", P: striscia([0, 0, zq + hi], u2, w2, a, b), col: "#ffffff", op: 1, opaco: false }), id2]));
        G3.auto(M, G3.add(G3.mul(u2, 1.5), G3.add(G3.mul(w2, -cor), [0, 0, zq + hi])), u2, B, v, k, SA);       /* automobile blu */
      } };
  })();
  /* il palo e le due squadre: il palo è perpendicolare al pavimento perché è perpendicolare a due rette del pavimento */
  SC10.squadra = (() => {
    const p = 0.12, A1 = [p, 0, 0], A2 = [0, -p, 0];
    return { az: -40, el: 20, elMin: 5, sfondo: C, piede: "due controlli bastano", scala: 3,
      iso: [[-p, -p, 0], [p, -p, 0], [p, p, 0], [-p, p, 0], [-p, -p, 2.9], [p, -p, 2.9], [p, p, 2.9], [-p, p, 2.9]],
      costruisci(M) {
        const k = M.fs / 14;
        G3.corpoPoli(M, G3.box([0, 0, -0.06], 3.2, 3.8, 0.06, "#e3dccb"), "#a39b8b", 0.9 * k);              /* pavimento */
        G3.corpoPoli(M, G3.box([0, 0, 0], 2 * p, 2 * p, 2.9, "#a8743f"), "#6e4a26", 0.9 * k);              /* palo */
        [[A1, [p, 0, 1.4], [1.25, 0, 0], "c2", [1, 0, 0], [0.45, 0, 0.4]], [A2, [0, -p, 1.25], [0, -1.15, 0], "c3", [0, -1, 0], [0, -0.42, 0.38]]].forEach(([a, b, c, col, u, t]) => {
          M.corpo({ t: "piatto", P: [a, b, c], col, op: 0.25, opaco: false });
          M.seg(a, b, col, 2 * k); M.seg(b, c, col, 2 * k); M.seg(c, a, col, 2 * k);
          M.cmd.push(["r", 0, 0, a, b, c, 0.18, "k"]);               /* angolo retto fra il palo e il pavimento, nel piano della squadra */
          G3.testo(M, t, "90°", col, null, 0, 0, "700");
        });
      } };
  })();
  /* il pallone: icosaedro troncato (12 pentagoni neri, 20 esagoni bianchi), dagli spigoli dell'icosaedro divisi in tre parti */
  SC10.pallone = (() => {
    const f = (1 + Math.sqrt(5)) / 2, I0 = [];
    [-1, 1].forEach(a => [-f, f].forEach(b => I0.push([0, a, b], [a, b, 0], [b, 0, a])));
    const ed = []; for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) if (Math.abs(Math.hypot(...G3.sub(I0[i], I0[j])) - 2) < 1e-9) ed.push([i, j]);
    const tri = (a, b) => G3.add(I0[a], G3.mul(G3.sub(I0[b], I0[a]), 1 / 3));
    const facce = [];
    for (let i = 0; i < 12; i++) {   /* pentagono intorno al vertice i */
      const vic = ed.filter(e => e.includes(i)).map(e => e[0] === i ? e[1] : e[0]), c = I0[i], u = G3.nor(G3.cr(c, [0.3, 0.1, 1])), w = G3.cr(G3.nor(c), u);
      facce.push({ p: vic.map(j => tri(i, j)).sort((A, B2) => Math.atan2(G3.dot(G3.sub(A, c), w), G3.dot(G3.sub(A, c), u)) - Math.atan2(G3.dot(G3.sub(B2, c), w), G3.dot(G3.sub(B2, c), u))), nero: true });
    }
    for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++) {
      const e = (a, b) => ed.some(x => (x[0] === a && x[1] === b) || (x[0] === b && x[1] === a));
      if (e(i, j) && e(j, k) && e(i, k)) facce.push({ p: [tri(i, j), tri(j, i), tri(j, k), tri(k, j), tri(k, i), tri(i, k)], nero: false });
    }
    const V = [], F = [], col = [];
    const idx = q => { let i = V.findIndex(x => Math.hypot(...G3.sub(x, q)) < 1e-9); if (i < 0) { V.push(q); i = V.length - 1; } return i; };
    facce.forEach(fa => {
      F.push(fa.p.map(idx));
      const n = fa.p.reduce((a, q) => G3.add(a, q), [0, 0, 0]);
      col.push(fa.nero ? G3.tinta("#3a352c", 0.9 + 0.2 * Math.max(0, G3.dot(G3.nor(n), G3.nor([0.35, -0.45, 0.82])))) : G3.ombra("#ffffff", n));
    });
    const P = { V, F, col };
    return { az: 25, el: 20, sfondo: "#e9f1f7", piede: "V − S + F = 60 − 90 + 32 = 2", piedeCol: R, scala: 4, iso: V,
      costruisci(M) { G3.corpoPoli(M, P, K, 0.9 * M.fs / 14); } };
  })();
  /* il tornio: vaso (superficie di rotazione, fatta di tronchi di cono) sul piatto rotondo, asse tratteggiato e freccia */
  SC10.tornio = (() => {
    const prof = [[0.82, 0], [1.08, 0.3], [1.24, 0.7], [1.27, 1.05], [1.15, 1.45], [0.9, 1.8], [0.66, 2.1], [0.55, 2.35], [0.6, 2.65], [0.72, 2.95]];
    const z0 = -0.05, zf = 3.45, rf = 0.85, a0 = 40, a1 = 310;
    const arco = [...Array(31)].map((_, k) => { const t = (a0 + (a1 - a0) * k / 30) * Math.PI / 180; return [rf * Math.cos(t), rf * Math.sin(t), zf]; });
    return { az: 25, el: 15, elMin: -30, sfondo: C, scala: 3,
      voci: [{ P: [0, 0, zf], r: rf + 0.3, n: [0, 0, 1], e: 60 }],
      costruisci(M) {
        const k = M.fs / 14, bordo = "#7a4a2a";
        const piatto = M.corpo({ t: "rot", C0: [0, 0, -0.25], C1: [0, 0, z0], r0: 1.7, r1: 1.7, col: "#8f8676", cap1: { col: "#b9b2a3" }, N: 64 });
        M.cerchio([0, 0, -0.25], 1.7, "#6e675b", 0.9 * k, -1, piatto, 96); M.cerchio([0, 0, z0], 1.7, "#6e675b", 0.9 * k, -1, piatto, 96);
        M.cont([0, 0, -0.25], [0, 0, z0], 1.7, 1.7, "#6e675b", 0.9 * k, piatto);
        const pezzi = [];
        for (let j = 0; j + 1 < prof.length; j++) {
          const [r0, h0] = prof[j], [r1, h1] = prof[j + 1], lun = Math.hypot(r1 - r0, h1 - h0);
          const col = G3.tinta("#c98b5b", 0.9 + 0.16 * (r0 - r1) / lun + 0.04 * (1 - j / prof.length));
          const b = { t: "rot", C0: [0, 0, z0 + h0], C1: [0, 0, z0 + h1], r0, r1, col, N: 64, cap0: { col: j ? col : "#a86e44" }, cap1: { col: j + 2 === prof.length ? "#6e4326" : col } };
          M.corpo(b); pezzi.push(b);
        }
        /* bordi del vaso (M.bordiRot): contorni, base e, fra due tronchi, la giuntura dove è contorno apparente (docente,
           19/12/2026, pomeriggio: vista dall'alto il vaso restava senza contorno nella parte più larga) */
        const ul = pezzi[pezzi.length - 1];
        M.bordiRot(pezzi, bordo, 1.1 * k, { n: 96, salta: z => Math.abs(z - ul.C1[2]) < 1e-9 });
        M.cerchio(ul.C1, ul.r1, bordo, 1.3 * k, -1, ul.id, 96);       /* bocca */
        M.seg([0, 0, -0.6], [0, 0, 3.75], "c2", 1.2 * k, 0);         /* asse di rotazione (tratteggiato) */
        M.curva(arco, "c1", 1.8 * k, 1);
        const E = arco[arco.length - 1], T = G3.nor(G3.sub(E, arco[arco.length - 2])), Nn = G3.nor([E[0], E[1], 0]);
        M.corpo({ t: "piatto", P: [G3.add(E, G3.mul(T, 0.32)), G3.add(E, G3.mul(Nn, 0.15)), G3.add(E, G3.mul(Nn, -0.15))], col: "#c8373b", op: 1, opaco: false });
        G3.testo(M, arco[0], "rotazione", "c1", null, 0, 0, "700");
      } };
  })();
  /* la sfera nel cilindro e la proiezione orizzontale sul cilindro; a destra il planisfero (disegno piano, fisso) */
  SC10.carta = (() => {
    const zz = [-0.8, 0.45, 0.85], fi = 65 * Math.PI / 180;
    return { az: 15, el: 12, elMin: -70, sfondo: "#e9f1f7", nasc: true, scala: 2,
      reg: vb => [vb[0], vb[1], vb[2] * 0.56, vb[3]],
      costruisci(M) {
        const k = M.fs / 14;
        const cil = M.corpo({ t: "rot", C0: [0, 0, -1], C1: [0, 0, 1], r0: 1, r1: 1, col: null, opaco: false, N: 64 });
        M.cerchio([0, 0, -1], 1, "k", 1.2 * k, -1, cil, 96); M.cerchio([0, 0, 1], 1, "k", 1.2 * k, -1, cil, 96);
        M.cont([0, 0, -1], [0, 0, 1], 1, 1, "k", 1.4 * k, cil);
        M.sfera([0, 0, 0], 1, "c2", 1.8 * k, "#cfe0f5", 1);
        /* proiezione orizzontale di tre punti della sfera sul cilindro (in un semipiano verticale che, nella vista iniziale,
           sta davanti alla sfera) */
        const u = [Math.cos(fi), Math.sin(fi), 0];
        zz.forEach(z => M.seg(G3.mul(u, Math.sqrt(1 - z * z)).map((x, i) => i === 2 ? z : x), [u[0], u[1], z], "c1", 1.8 * k, -1));
      },
      extra(vb, fs) {
        /* planisfero equivalente: il disegno di 160 × 120 (riquadro 56 × 60) portato nella parte destra del riquadro */
        const rx = vb[0] + vb[2] * 0.6, rw = vb[2] * 0.36, ry = vb[1] + vb[3] * 0.2, rh = vb[3] * 0.56;
        const q = Math.min(rw / 56, rh / 60), tx = rx + (rw - 56 * q) / 2 - 96 * q, ty = ry + (rh - 60 * q) / 2 - 30 * q;
        const ne = ' vector-effect="non-scaling-stroke"';
        return `<g transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${q.toFixed(4)})"><rect x="96" y="30" width="56" height="60" fill="#fff" stroke="${K}"${ne}/>${[0, 1, 2, 3].map(j => `<line x1="96" y1="${30 + 15 * j}" x2="152" y2="${30 + 15 * j}" stroke="#9aa4b8" stroke-width="0.6"${ne}/>`).join("")}` +
          `<path d="M100 58 q10 -14 20 -4 q8 6 14 -2 q6 -8 14 2 l0 14 q-12 6 -20 0 q-14 -4 -28 2 z" fill="#cfe3c2" stroke="${V}" stroke-width="0.8"${ne}/></g>` +
          `<text x="${(tx + 124 * q).toFixed(1)}" y="${(ty + 90 * q + fs * 1.3).toFixed(1)}" font-size="${Math.min(fs * 0.9, rw / 12).toFixed(1)}" font-family="serif" font-weight="700" text-anchor="middle" fill="${K}">planisfero equivalente</text>`;
      } };
  })();
  /* le monete: due pile di nove monete uguali, una diritta e una spostata di lato */
  SC10.monete = (() => {
    const r = 0.55, h = 0.2, pile = [[0, -0.95], [1, 0.8]];
    const centro = (f, y0, k) => [0, y0 + f * 0.6 * Math.sin(Math.PI / 2 * k / 8), k * h];
    return { az: 25, el: 18, elMin: -60, sfondo: C, titolo: "stesse monete, stesso volume", scala: 3,
      costruisci(M) {
        const kk = M.fs / 14, bordo = "#8a6a10";
        pile.forEach(([f, y0]) => {
          for (let k = 0; k < 9; k++) { const C0 = centro(f, y0, k); M.corpo({ t: "rot", C0, C1: G3.add(C0, [0, 0, h]), r0: r, r1: r, col: G, cap0: { col: "#b08510" }, cap1: { col: "#e9c55a" }, N: 48 }); }
          /* bordi di ogni moneta (docente, 19/12/2026, pomeriggio): nella pila spostata ogni moneta ha anche la sua base sotto
             (prima mancava: dell'ellisse fra due monete si vedeva solo la parte della moneta di sotto, da un lato) */
          M.bordiRot(M.corpi.slice(-9), bordo, 0.9 * kk, { giunture: true, n: 72 });
        });
      } };
  })();
  /* la lattina: cilindro rosso con la fascia bianca dell'etichetta, misure h e 2r */
  SC10.lattina = (() => {
    const r = 0.62, h = 2.2, fasce = [[0, 0.41, "#c8373b"], [0.41, 0.69, "#f4f1ec"], [0.69, 1, "#c8373b"]];
    return { az: 25, el: 16, elMin: -60, sfondo: "#e9f1f7", scala: 3,
      voci: [{ P: [0, 0, 0], r: r + 0.4, n: [0, 0, 1], e: 30 }, { P: [0, 0, h], r: r + 0.4, n: [0, 0, 1], e: 30 }, { P: [0, 0, -(r + 0.2)], r: r + 0.1, n: [0, 0, 1], e: 30 }],
      costruisci(M, v) {
        const k = M.fs / 14, bordo = "#7d2224";
        const pz = fasce.map(([a, b, col], i) => M.corpo({ t: "rot", C0: [0, 0, a * h], C1: [0, 0, b * h], r0: r, r1: r, col, N: 64,
          cap0: { col: i === 0 ? "#a52c2f" : col }, cap1: { col: i === 2 ? "#d9d4ca" : col } }));
        const b = M.corpi.slice(-3);
        b.forEach((x, i) => { M.cont(x.C0, x.C1, r, r, bordo, 1 * k, x.id); });
        M.cerchio([0, 0, 0], r, bordo, 1 * k, -1, b[0].id, 96); M.cerchio([0, 0, h], r, bordo, 1.2 * k, -1, b[2].id, 96);
        /* «330 mL» sulla fascia bianca, dalla parte di chi guarda */
        const fr = G3.nor([v.oc[0], v.oc[1], 0]);
        if (Math.hypot(v.oc[0], v.oc[1]) > 0.2) G3.testo(M, [fr[0] * r, fr[1] * r, 0.55 * h], "330 mL", "c1", null, 0, 0, "700", M.fs < 12 ? 6.5 : 0, 1);
        /* misure: h su una retta verticale accanto alla lattina, 2r sotto la base */
        const dxh = G3.nor([v.dx[0], v.dx[1], 0]), xA = G3.mul(dxh, r + 0.32);
        M.seg(xA, G3.add(xA, [0, 0, h]), "k", 1 * k, 1);
        G3.testo(M, G3.add(xA, [0, 0, h / 2]), "h", "k", 0, 4, 1);
        const zb = -(r * Math.abs(v.oc[2]) + 0.16), a = G3.add(G3.mul(dxh, -r), [0, 0, zb]), b2 = G3.add(G3.mul(dxh, r), [0, 0, zb]);
        M.seg(a, b2, "k", 1 * k, 1);
        G3.testo(M, [0, 0, zb], "2r", "k", -90, 6, 1);
      } };
  })();
  window.G10ILL = { scene: SC10 };
  /* il disegno statico si fa quando la pagina lo chiede (dopo il caricamento di animazioni.js, che contiene il motore).
     Caricamento veloce (docente, 20/12/2026): sullo schermo una svg vuota con le stesse chiavi, disegnata da animazioni.js
     quando la curiosità si apre e si avvicina (o prima di stampare); nella pagina per la stampa (PDF) il disegno statico. */
  const G10illCache = {};
  Object.keys(SC10).forEach(n => Object.defineProperty(I, "g10_" + n, {
    enumerable: true, configurable: true,
    get: () => {
      if (!window.G10ILLsvg) return "";
      if (!(document.body && document.body.classList.contains("pagina-stampa"))) return window.G10ILLsvg(n, true);
      return G10illCache[n] || (G10illCache[n] = window.G10ILLsvg(n));
    }
  }));
  /* ==== FINE CAPITOLO G10 ==== */
  /* ==== CAPITOLO G11 ==== */
  const sG11 = (id, corpo) => `<svg data-d="ill-${id}" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img">${corpo}</svg>`;
  const T11 = (x, y, t, sz, col, an, w, it) => `<text x="${x}" y="${y}" font-size="${sz || 9}" font-family="serif" fill="${col || K}" text-anchor="${an || "middle"}" font-weight="${w || 400}"${it ? ' font-style="italic"' : ""}>${t}</text>`;
  const fr11 = (pts) => pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
  /* il braccio del robot: base, due segmenti, pinza e le rotazioni */
  I.g11_robot = sG11("g11_robot", (() => {
    const b = [40, 100], g = [40 + 46 * Math.cos(-1.05), 100 + 46 * Math.sin(-1.05)], p = [g[0] + 44 * Math.cos(-0.25), g[1] + 44 * Math.sin(-0.25)];
    const arco = (c, r, a0, a1, col) => { const P = a => [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)], A = P(a0), B = P(a1);
      return `<path d="M${A[0].toFixed(1)} ${A[1].toFixed(1)} A${r} ${r} 0 0 ${a1 > a0 ? 1 : 0} ${B[0].toFixed(1)} ${B[1].toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.4" stroke-dasharray="3 2"/>` +
        `<circle cx="${B[0].toFixed(1)}" cy="${B[1].toFixed(1)}" r="2" fill="${col}"/>`; };
    return `<rect width="160" height="120" fill="${C}"/><rect x="0" y="104" width="160" height="16" fill="${L}"/>
      <rect x="24" y="100" width="32" height="8" fill="#6b6457"/><path d="M30 100 L40 88 L50 100 Z" fill="#8a8577"/>
      <line x1="${b[0]}" y1="${b[1] - 6}" x2="${g[0].toFixed(1)}" y2="${g[1].toFixed(1)}" stroke="#9aa4b8" stroke-width="8" stroke-linecap="round"/>
      <line x1="${g[0].toFixed(1)}" y1="${g[1].toFixed(1)}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" stroke="#b8c0cf" stroke-width="6" stroke-linecap="round"/>
      <circle cx="${b[0]}" cy="${b[1] - 6}" r="5" fill="${K}"/><circle cx="${g[0].toFixed(1)}" cy="${g[1].toFixed(1)}" r="4.5" fill="${K}"/>
      <path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)} l9 -5 M${p[0].toFixed(1)} ${p[1].toFixed(1)} l9 5" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/>
      ${arco([b[0], b[1] - 6], 20, -2.2, -1.25, R)}${arco(g, 16, -1.2, -0.35, B)}
      ${T11(16, 70, "base", 8, R, "start", 700)}${T11(g[0] - 4, g[1] - 22, "gomito", 8, B, "middle", 700)}${T11(p[0] + 4, p[1] + 18, "pinza", 8, K, "middle", 700)}`;
  })());
  /* il catarifrangente: due specchi perpendicolari, il raggio torna indietro */
  I.g11_catarifrangente = sG11("g11_catarifrangente", (() => {
    const fr = (P, d) => { const L = Math.hypot(d[0], d[1]), u = [d[0] / L, d[1] / L], n = [-u[1], u[0]];
      return `<polygon points="${fr11([[P[0] + 5 * u[0], P[1] + 5 * u[1]], [P[0] - 4 * u[0] + 3.5 * n[0], P[1] - 4 * u[1] + 3.5 * n[1]], [P[0] - 4 * u[0] - 3.5 * n[0], P[1] - 4 * u[1] - 3.5 * n[1]]])}" fill="${G}"/>`; };
    return `<rect width="160" height="120" fill="${C}"/>
    <line x1="30" y1="14" x2="30" y2="100" stroke="#6b6457" stroke-width="5"/><line x1="30" y1="100" x2="130" y2="100" stroke="#6b6457" stroke-width="5"/>
    <path d="M150 30 L60 100 L30 76.7 L120 6.7" fill="none" stroke="${G}" stroke-width="2.6" stroke-linejoin="round"/>
    ${fr([105, 65], [-90, 70])}${fr([45, 88.3], [-90, -70])}${fr([75, 41.7], [90, -70])}
    <rect x="30" y="94" width="6" height="6" fill="none" stroke="${K}" stroke-width="1"/>
    ${T11(132, 76, "raggio", 8, "#9a7a10", "middle", 700)}${T11(132, 85, "che arriva", 8, "#9a7a10", "middle", 700)}${T11(102, 14, "raggio riflesso", 8, "#9a7a10", "middle", 700)}
    ${T11(80, 114, "specchi perpendicolari", 8, K, "middle", 700)}`;
  })());
  /* le orme sulla sabbia: glissosimmetria */
  I.g11_orme = sG11("g11_orme", (() => {
    const piede = (x, y, sx) => { const t = (px, py) => [x + sx * px, y + py];
      const pianta = [t(0, 10), t(-4, 4), t(-4.5, -4), t(-2, -10), t(2.5, -11), t(4.5, -5), t(3.5, 4), t(2, 10)];
      const dita = [[-3.2, -14], [-0.8, -15.5], [1.4, -15.6], [3.2, -14.6], [4.6, -12.8]].map(([a, b], i) => { const [cx, cy] = t(a, b); return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(1.6 - i * 0.18).toFixed(2)}" fill="#8a6a3a"/>`; }).join("");
      return `<polygon points="${fr11(pianta)}" fill="#8a6a3a"/>${dita}`; };
    let o = `<rect width="160" height="120" fill="#ecdcb8"/><line x1="0" y1="60" x2="160" y2="60" stroke="#a8946a" stroke-width="1" stroke-dasharray="4 3"/>`;
    for (let k = 0; k < 5; k++) { const sx = k % 2 ? -1 : 1; o += `<g transform="rotate(90 ${20 + k * 30} ${60 + (k % 2 ? 14 : -14)})">${piede(20 + k * 30, 60 + (k % 2 ? 14 : -14), sx)}</g>`; }
    return o + T11(150, 112, "→", 12, K, "end", 700);
  })());
  /* due dita sullo schermo: zoom e rotazione */
  I.g11_dita = sG11("g11_dita", `<rect width="160" height="120" fill="${C}"/><rect x="45" y="4" width="70" height="112" rx="9" fill="${K}"/><rect x="50" y="14" width="60" height="92" fill="#e9f1f7"/>
    <g transform="rotate(-18 80 62)"><rect x="62" y="56" width="36" height="26" fill="#f4d4a4" stroke="${A}" stroke-width="1.2"/><path d="M58 58 L80 40 L102 58 Z" fill="${R}"/><rect x="75" y="68" width="8" height="14" fill="#8a5a2b"/></g>
    <circle cx="62" cy="88" r="7" fill="none" stroke="${B}" stroke-width="2"/><circle cx="98" cy="34" r="7" fill="none" stroke="${B}" stroke-width="2"/>
    <path d="M58 92 L52 100" stroke="${B}" stroke-width="2"/><polygon points="49,104 51,96 56,100" fill="${B}"/>
    <path d="M102 30 L108 22" stroke="${B}" stroke-width="2"/><polygon points="111,18 104,21 109,25" fill="${B}"/>`);
  /* l'ombra del Sole di una grata: un'affinità (raggi paralleli alla direzione d) */
  I.g11_ombra = sG11("g11_ombra", (() => {
    const d = [-1, 0.8], f = (u, v) => [100 + 32 * u, 14 + 32 * v];
    const o = (u, v) => { const P = f(u, v), t = 84 + 4 * u - 14 * v; return [P[0] + t * d[0], P[1] + t * d[1]]; };
    let s = `<rect width="160" height="120" fill="#efe6d2"/><rect x="0" y="76" width="160" height="44" fill="#d8c9a6"/><rect x="94" y="8" width="44" height="44" fill="#cfe3f2" stroke="#8a8577" stroke-width="2"/>`;
    s += `<polygon points="${fr11([o(0, 0), o(1, 0), o(1, 1), o(0, 1)])}" fill="#bfae86"/>`;
    for (let k = 0; k <= 4; k++) { const t = k / 4, l = (A, B, col) => `<line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="${col}" stroke-width="1.4"/>`;
      s += l(f(t, 0), f(t, 1), K) + l(f(0, t), f(1, t), K) + l(o(t, 0), o(t, 1), "#6b5a36") + l(o(0, t), o(1, t), "#6b5a36"); }
    s += `<circle cx="150" cy="8" r="7" fill="${G}"/>`;
    [[1, 0], [0, 0], [0, 1], [1, 1]].forEach(([u, v]) => { const a = f(u, v), b = o(u, v); s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${G}" stroke-width="1" stroke-dasharray="3 2"/>`; });
    return s;
  })());
  /* la felce: quattro affinità scelte a caso (gioco del caos, numeri pseudocasuali fissi) */
  I.g11_felce = sG11("g11_felce", (() => {
    let seme = 12345; const rnd = () => (seme = (seme * 1103515245 + 12345) % 2147483648) / 2147483648;
    const M = [[0, 0, 0, 0.16, 0, 0, 0.01], [0.85, 0.04, -0.04, 0.85, 0, 1.6, 0.86], [0.2, -0.26, 0.23, 0.22, 0, 1.6, 0.93], [-0.15, 0.28, 0.26, 0.24, 0, 0.44, 1]];
    let x = 0, y = 0, d = "";
    for (let k = 0; k < 4200; k++) {
      const r = rnd(), m = M.find(q => r <= q[6]);
      [x, y] = [m[0] * x + m[1] * y + m[4], m[2] * x + m[3] * y + m[5]];
      if (k > 20) { const X = 80 + x * 10.5, Y = 114 - y * 10.5; d += `M${X.toFixed(1)} ${Y.toFixed(1)}h0.9`; }
    }
    return `<rect width="160" height="120" fill="${C}"/><path d="${d}" stroke="${V}" stroke-width="0.9" fill="none"/>`;
  })());
  /* tre inclinazioni danno una rotazione */
  I.g11_rotazione_immagine = sG11("g11_rotazione_immagine", (() => {
    const t = Math.tan(Math.PI / 12), sn = Math.sin(Math.PI / 6);   // rotazione di 30°
    const Mx = (p, k) => [p[0] + k * p[1], p[1]], My = (p, k) => [p[0], p[1] + k * p[0]];
    const passi = [p => p, p => Mx(p, -t), p => My(Mx(p, -t), sn), p => Mx(My(Mx(p, -t), sn), -t)];
    let s = `<rect width="160" height="120" fill="${C}"/>`;
    passi.forEach((f, k) => {
      const cx = 22 + k * 39, cy = 56, sc = 11;
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        const Q = [[i - 1, j - 1], [i, j - 1], [i, j], [i - 1, j]].map(f).map(p => [cx + p[0] * sc, cy - p[1] * sc]);
        s += `<polygon points="${fr11(Q)}" fill="${(i + j) % 2 ? "#f6d5d5" : "#dbe6f7"}" stroke="${K}" stroke-width="0.8"/>`;
      }
      if (k < 3) s += `<path d="M${cx + 15} 92 L${cx + 24} 92" stroke="${K}" stroke-width="1.2"/><polygon points="${cx + 27},92 ${cx + 23},90 ${cx + 23},94" fill="${K}"/>`;
    });
    return s + T11(80, 112, "tre inclinazioni = una rotazione", 9, K, "middle", 700);
  })());
  /* il videogioco: un omino di triangoli e una matrice */
  I.g11_videogioco = sG11("g11_videogioco", (() => {
    const om = [[0, 0], [-6, -14], [6, -14], [0, -14], [0, -30], [-10, -24], [10, -24], [0, -38]];
    const tri = [[1, 3, 0], [3, 2, 0], [3, 4, 5], [3, 4, 6], [4, 7, 5]];
    const disegna = (f, col) => tri.map(t => `<polygon points="${fr11(t.map(i => f(om[i])))}" fill="${col}" fill-opacity=".25" stroke="${col}" stroke-width="1"/>`).join("") + om.map(p => { const q = f(p); return `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="1.4" fill="${col}"/>`; }).join("");
    const a = -0.5, cs = Math.cos(a), sn = Math.sin(a);
    return `<rect width="160" height="120" fill="#1c2333"/><rect x="6" y="6" width="148" height="108" fill="none" stroke="#4a5570" stroke-width="2"/>
      ${disegna(p => [34 + p[0], 96 + p[1]], "#9fd3ff")}${disegna(p => [126 + 1.3 * (p[0] * cs - p[1] * sn), 92 + 1.3 * (p[0] * sn + p[1] * cs)], "#ffb37a")}
      <path d="M62 50 Q57 61 62 72 M98 50 Q103 61 98 72" fill="none" stroke="#fff" stroke-width="1.1"/>
      <text x="71" y="58" font-size="9" font-family="serif" fill="#fff" text-anchor="middle">1,1</text><text x="89" y="58" font-size="9" font-family="serif" fill="#fff" text-anchor="middle">−0,6</text>
      <text x="71" y="70" font-size="9" font-family="serif" fill="#fff" text-anchor="middle">0,6</text><text x="89" y="70" font-size="9" font-family="serif" fill="#fff" text-anchor="middle">1,1</text>
      <path d="M58 82 L100 82" stroke="#fff" stroke-width="1.2"/><polygon points="104,82 99,79.5 99,84.5" fill="#fff"/>`;
  })());
  /* ==== FINE CAPITOLO G11 ==== */
  /* ==== CAPITOLO 33 ==== */
  /* un foglio elettronico con =LN(−2), =1/0, =RADQ(−4) che danno #NUM! e #DIV/0! */
  I.foglio33 = s(`<rect width="160" height="120" fill="${C}"/><rect x="12.0" y="10.0" width="136.0" height="15.0" fill="#e6dfcf" stroke="${K}" stroke-width="0.7"/><text x="46.0" y="21.0" font-size="8" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">A</text><text x="114.0" y="21.0" font-size="8" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">B</text><rect x="12.0" y="25.0" width="68.0" height="15.0" fill="#fff" stroke="${K}" stroke-width="0.7"/><rect x="80.0" y="25.0" width="68.0" height="15.0" fill="#fff" stroke="${K}" stroke-width="0.7"/><text x="16.0" y="36.0" font-size="8" text-anchor="start" fill="${B}" font-family="monospace" font-weight="400">=LN(5)</text><text x="144.0" y="36.0" font-size="8" text-anchor="end" fill="${K}" font-family="monospace" font-weight="400">1,609438</text><rect x="12.0" y="40.0" width="68.0" height="15.0" fill="#fff" stroke="${K}" stroke-width="0.7"/><rect x="80.0" y="40.0" width="68.0" height="15.0" fill="#fbe3df" stroke="${K}" stroke-width="0.7"/><text x="16.0" y="51.0" font-size="8" text-anchor="start" fill="${B}" font-family="monospace" font-weight="400">=LN(−2)</text><text x="144.0" y="51.0" font-size="8" text-anchor="end" fill="${R}" font-family="monospace" font-weight="700">#NUM!</text><rect x="12.0" y="55.0" width="68.0" height="15.0" fill="#fff" stroke="${K}" stroke-width="0.7"/><rect x="80.0" y="55.0" width="68.0" height="15.0" fill="#fbe3df" stroke="${K}" stroke-width="0.7"/><text x="16.0" y="66.0" font-size="8" text-anchor="start" fill="${B}" font-family="monospace" font-weight="400">=1/0</text><text x="144.0" y="66.0" font-size="8" text-anchor="end" fill="${R}" font-family="monospace" font-weight="700">#DIV/0!</text><rect x="12.0" y="70.0" width="68.0" height="15.0" fill="#fff" stroke="${K}" stroke-width="0.7"/><rect x="80.0" y="70.0" width="68.0" height="15.0" fill="#fbe3df" stroke="${K}" stroke-width="0.7"/><text x="16.0" y="81.0" font-size="8" text-anchor="start" fill="${B}" font-family="monospace" font-weight="400">=RADQ(−4)</text><text x="144.0" y="81.0" font-size="8" text-anchor="end" fill="${R}" font-family="monospace" font-weight="700">#NUM!</text><rect x="12.0" y="85.0" width="68.0" height="15.0" fill="#fff" stroke="${K}" stroke-width="0.7"/><rect x="80.0" y="85.0" width="68.0" height="15.0" fill="#fff" stroke="${K}" stroke-width="0.7"/><text x="16.0" y="96.0" font-size="8" text-anchor="start" fill="${B}" font-family="monospace" font-weight="400">=RADQ(9)</text><text x="144.0" y="96.0" font-size="8" text-anchor="end" fill="${K}" font-family="monospace" font-weight="400">3</text><text x="80.0" y="114.0" font-size="8.5" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700" font-style="italic">errore = fuori dal dominio</text>`);
  /* la funzione costante y = 3 e frecce di traslazione sempre più corte: ogni T positivo va bene */
  I.periodi33 = s(`<rect width="160" height="120" fill="${C}"/><line x1="10.0" y1="92.0" x2="150.0" y2="92.0" stroke="${K}" stroke-width="1"/><line x1="16.0" y1="104.0" x2="16.0" y2="12.0" stroke="${K}" stroke-width="1"/><line x1="16.0" y1="42.0" x2="150.0" y2="42.0" stroke="${B}" stroke-width="2.2"/><text x="150.0" y="36.0" font-size="9" text-anchor="end" fill="${B}" font-family="serif" font-weight="700" font-style="italic">y = 3</text><line x1="30.0" y1="54.0" x2="94.0" y2="54.0" stroke="${A}" stroke-width="1.6"/><polygon points="94.0,54.0 91.0,52.0 91.0,56.0" fill="${A}"/><line x1="30.0" y1="61.0" x2="62.0" y2="61.0" stroke="${A}" stroke-width="1.6"/><polygon points="62.0,61.0 59.0,59.0 59.0,63.0" fill="${A}"/><line x1="30.0" y1="68.0" x2="46.0" y2="68.0" stroke="${A}" stroke-width="1.6"/><polygon points="46.0,68.0 43.0,66.0 43.0,70.0" fill="${A}"/><line x1="30.0" y1="75.0" x2="38.0" y2="75.0" stroke="${A}" stroke-width="1.6"/><polygon points="38.0,75.0 35.0,73.0 35.0,77.0" fill="${A}"/><line x1="30.0" y1="82.0" x2="34.0" y2="82.0" stroke="${A}" stroke-width="1.6"/><polygon points="34.0,82.0 31.0,80.0 31.0,84.0" fill="${A}"/><text x="112.0" y="62.0" font-size="8" text-anchor="start" fill="${A}" font-family="serif" font-weight="700" font-style="italic">T = 1</text><text x="112.0" y="76.0" font-size="8" text-anchor="start" fill="${A}" font-family="serif" font-weight="700" font-style="italic">T = 0,5 …</text><text x="80.0" y="112.0" font-size="8.5" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700" font-style="italic">nessun periodo più piccolo</text><text x="80.0" y="22.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400" font-style="italic">f(x + T) = f(x) per ogni T > 0</text>`);
  /* il disco del cifrario di Cesare, con l'alfabeto esterno e quello interno spostato di tre lettere */
  I.cesare33 = s(`<rect width="160" height="120" fill="${C}"/><circle cx="62" cy="62" r="50" fill="#fff" stroke="${K}" stroke-width="0.8"/><circle cx="62" cy="62" r="34" fill="#f3efe4" stroke="${K}" stroke-width="0.8"/><circle cx="62" cy="62" r="20" fill="${C}" stroke="${K}" stroke-width="0.6"/><text x="62.0" y="23.0" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">A</text><text x="62.0" y="38.0" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">D</text><text x="72.1" y="24.2" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">B</text><text x="68.5" y="38.8" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">E</text><text x="81.5" y="27.8" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">C</text><text x="74.5" y="41.1" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">F</text><text x="89.9" y="33.6" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">D</text><text x="79.9" y="44.8" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">G</text><text x="96.6" y="41.1" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">E</text><text x="84.2" y="49.7" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">H</text><text x="101.3" y="50.1" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">F</text><text x="87.2" y="55.4" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">I</text><text x="103.7" y="59.9" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">G</text><text x="88.8" y="61.7" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">J</text><text x="103.7" y="70.1" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">H</text><text x="88.8" y="68.3" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">K</text><text x="101.3" y="79.9" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">I</text><text x="87.2" y="74.6" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">L</text><text x="96.6" y="88.9" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">J</text><text x="84.2" y="80.3" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">M</text><text x="89.9" y="96.4" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">K</text><text x="79.9" y="85.2" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">N</text><text x="81.5" y="102.2" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">L</text><text x="74.5" y="88.9" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">O</text><text x="72.1" y="105.8" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">M</text><text x="68.5" y="91.2" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">P</text><text x="62.0" y="107.0" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">N</text><text x="62.0" y="92.0" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">Q</text><text x="51.9" y="105.8" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">O</text><text x="55.5" y="91.2" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">R</text><text x="42.5" y="102.2" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">P</text><text x="49.5" y="88.9" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">S</text><text x="34.1" y="96.4" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">Q</text><text x="44.1" y="85.2" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">T</text><text x="27.4" y="88.9" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">R</text><text x="39.8" y="80.3" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">U</text><text x="22.7" y="79.9" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">S</text><text x="36.8" y="74.6" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">V</text><text x="20.3" y="70.1" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">T</text><text x="35.2" y="68.3" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">W</text><text x="20.3" y="59.9" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">U</text><text x="35.2" y="61.7" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">X</text><text x="22.7" y="50.1" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">V</text><text x="36.8" y="55.4" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">Y</text><text x="27.4" y="41.1" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">W</text><text x="39.8" y="49.7" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">Z</text><text x="34.1" y="33.6" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">X</text><text x="44.1" y="44.8" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">A</text><text x="42.5" y="27.8" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">Y</text><text x="49.5" y="41.1" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">B</text><text x="51.9" y="24.2" font-size="7" text-anchor="middle" fill="${K}" font-family="sans-serif" font-weight="700">Z</text><text x="55.5" y="38.8" font-size="6.5" text-anchor="middle" fill="${R}" font-family="sans-serif" font-weight="700">C</text><text x="62.0" y="65.0" font-size="9" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">+3</text><text x="140.0" y="44.0" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700" font-style="italic">f(n) = n + 3</text><text x="140.0" y="58.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">cifra</text><text x="140.0" y="78.0" font-size="8" text-anchor="middle" fill="${V}" font-family="serif" font-weight="700" font-style="italic">n − 3</text><text x="140.0" y="92.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">decifra</text>`);
  /* due catene di filtri sulla luminosità 50: +40 e poi ×2 dà 180, ×2 e poi +40 dà 140 */
  I.filtri33 = s(`<rect width="160" height="120" fill="${C}"/><rect x="6.0" y="26.0" width="20.0" height="18.0" fill="#7f7f7f" stroke="${K}" stroke-width="0.7"/><text x="16.0" y="38.5" font-size="8" text-anchor="middle" fill="#fff" font-family="serif" font-weight="700">50</text><line x1="26.0" y1="35.0" x2="35.0" y2="35.0" stroke="${K}" stroke-width="1"/><polygon points="38.0,35.0 34.0,32.5 34.0,37.5" fill="${K}"/><rect x="38.0" y="26.0" width="34.0" height="18.0" fill="${B}" stroke="${K}" stroke-width="0.7"/><text x="55.0" y="38.5" font-size="8.5" text-anchor="middle" fill="#fff" font-family="serif" font-weight="700">+40</text><line x1="72.0" y1="35.0" x2="81.0" y2="35.0" stroke="${K}" stroke-width="1"/><polygon points="84.0,35.0 80.0,32.5 80.0,37.5" fill="${K}"/><rect x="84.0" y="26.0" width="34.0" height="18.0" fill="${A}" stroke="${K}" stroke-width="0.7"/><text x="101.0" y="38.5" font-size="8.5" text-anchor="middle" fill="#fff" font-family="serif" font-weight="700">× 2</text><line x1="118.0" y1="35.0" x2="127.0" y2="35.0" stroke="${K}" stroke-width="1"/><polygon points="130.0,35.0 126.0,32.5 126.0,37.5" fill="${K}"/><rect x="130" y="26" width="24" height="18" fill="rgb(180,180,180)" stroke="${K}" stroke-width="0.7"/><text x="142.0" y="38.5" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">180</text><rect x="6.0" y="70.0" width="20.0" height="18.0" fill="#7f7f7f" stroke="${K}" stroke-width="0.7"/><text x="16.0" y="82.5" font-size="8" text-anchor="middle" fill="#fff" font-family="serif" font-weight="700">50</text><line x1="26.0" y1="79.0" x2="35.0" y2="79.0" stroke="${K}" stroke-width="1"/><polygon points="38.0,79.0 34.0,76.5 34.0,81.5" fill="${K}"/><rect x="38.0" y="70.0" width="34.0" height="18.0" fill="${A}" stroke="${K}" stroke-width="0.7"/><text x="55.0" y="82.5" font-size="8.5" text-anchor="middle" fill="#fff" font-family="serif" font-weight="700">× 2</text><line x1="72.0" y1="79.0" x2="81.0" y2="79.0" stroke="${K}" stroke-width="1"/><polygon points="84.0,79.0 80.0,76.5 80.0,81.5" fill="${K}"/><rect x="84.0" y="70.0" width="34.0" height="18.0" fill="${B}" stroke="${K}" stroke-width="0.7"/><text x="101.0" y="82.5" font-size="8.5" text-anchor="middle" fill="#fff" font-family="serif" font-weight="700">+40</text><line x1="118.0" y1="79.0" x2="127.0" y2="79.0" stroke="${K}" stroke-width="1"/><polygon points="130.0,79.0 126.0,76.5 126.0,81.5" fill="${K}"/><rect x="130" y="70" width="24" height="18" fill="rgb(140,140,140)" stroke="${K}" stroke-width="0.7"/><text x="142.0" y="82.5" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">140</text><text x="80.0" y="16.0" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700" font-style="italic">g ∘ f</text><text x="80.0" y="60.0" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700" font-style="italic">f ∘ g</text><text x="80.0" y="112.0" font-size="8.5" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700" font-style="italic">l'ordine cambia il risultato</text>`);
  /* la tensione alternata v(t), sinusoide blu, e la tensione raddrizzata |v(t)| verde, con le gobbe negative ribaltate */
  I.raddrizzatore33 = s(`<rect width="160" height="120" fill="${C}"/><line x1="10.0" y1="34.0" x2="152.0" y2="34.0" stroke="${K}" stroke-width="0.8"/><path d="M10.0 34.0 L10.7 32.9 L11.4 31.7 L12.1 30.6 L12.8 29.5 L13.5 28.4 L14.2 27.4 L14.9 26.3 L15.6 25.3 L16.3 24.4 L17.0 23.4 L17.7 22.5 L18.4 21.7 L19.1 20.9 L19.8 20.1 L20.5 19.4 L21.2 18.8 L21.9 18.2 L22.6 17.7 L23.3 17.3 L24.0 16.9 L24.7 16.6 L25.4 16.3 L26.1 16.1 L26.8 16.0 L27.5 16.0 L28.2 16.0 L28.9 16.1 L29.6 16.3 L30.3 16.6 L31.0 16.9 L31.7 17.3 L32.4 17.7 L33.1 18.2 L33.8 18.8 L34.5 19.4 L35.2 20.1 L35.9 20.9 L36.6 21.7 L37.3 22.5 L38.0 23.4 L38.7 24.4 L39.4 25.3 L40.1 26.3 L40.8 27.4 L41.5 28.4 L42.2 29.5 L42.9 30.6 L43.6 31.7 L44.3 32.9 L45.0 34.0 L45.7 35.1 L46.4 36.3 L47.1 37.4 L47.8 38.5 L48.5 39.6 L49.2 40.6 L49.9 41.7 L50.6 42.7 L51.3 43.6 L52.0 44.6 L52.7 45.5 L53.4 46.3 L54.1 47.1 L54.8 47.9 L55.5 48.6 L56.2 49.2 L56.9 49.8 L57.6 50.3 L58.3 50.7 L59.0 51.1 L59.7 51.4 L60.4 51.7 L61.1 51.9 L61.8 52.0 L62.5 52.0 L63.2 52.0 L63.9 51.9 L64.6 51.7 L65.3 51.4 L66.0 51.1 L66.7 50.7 L67.4 50.3 L68.1 49.8 L68.8 49.2 L69.5 48.6 L70.2 47.9 L70.9 47.1 L71.6 46.3 L72.3 45.5 L73.0 44.6 L73.7 43.6 L74.4 42.7 L75.1 41.7 L75.8 40.6 L76.5 39.6 L77.2 38.5 L77.9 37.4 L78.6 36.3 L79.3 35.1 L80.0 34.0 L80.7 32.9 L81.4 31.7 L82.1 30.6 L82.8 29.5 L83.5 28.4 L84.2 27.4 L84.9 26.3 L85.6 25.3 L86.3 24.4 L87.0 23.4 L87.7 22.5 L88.4 21.7 L89.1 20.9 L89.8 20.1 L90.5 19.4 L91.2 18.8 L91.9 18.2 L92.6 17.7 L93.3 17.3 L94.0 16.9 L94.7 16.6 L95.4 16.3 L96.1 16.1 L96.8 16.0 L97.5 16.0 L98.2 16.0 L98.9 16.1 L99.6 16.3 L100.3 16.6 L101.0 16.9 L101.7 17.3 L102.4 17.7 L103.1 18.2 L103.8 18.8 L104.5 19.4 L105.2 20.1 L105.9 20.9 L106.6 21.7 L107.3 22.5 L108.0 23.4 L108.7 24.4 L109.4 25.3 L110.1 26.3 L110.8 27.4 L111.5 28.4 L112.2 29.5 L112.9 30.6 L113.6 31.7 L114.3 32.9 L115.0 34.0 L115.7 35.1 L116.4 36.3 L117.1 37.4 L117.8 38.5 L118.5 39.6 L119.2 40.6 L119.9 41.7 L120.6 42.7 L121.3 43.6 L122.0 44.6 L122.7 45.5 L123.4 46.3 L124.1 47.1 L124.8 47.9 L125.5 48.6 L126.2 49.2 L126.9 49.8 L127.6 50.3 L128.3 50.7 L129.0 51.1 L129.7 51.4 L130.4 51.7 L131.1 51.9 L131.8 52.0 L132.5 52.0 L133.2 52.0 L133.9 51.9 L134.6 51.7 L135.3 51.4 L136.0 51.1 L136.7 50.7 L137.4 50.3 L138.1 49.8 L138.8 49.2 L139.5 48.6 L140.2 47.9 L140.9 47.1 L141.6 46.3 L142.3 45.5 L143.0 44.6 L143.7 43.6 L144.4 42.7 L145.1 41.7 L145.8 40.6 L146.5 39.6 L147.2 38.5 L147.9 37.4 L148.6 36.3 L149.3 35.1 L150.0 34.0" fill="none" stroke="${B}" stroke-width="1.8" stroke-linejoin="round"/><line x1="10.0" y1="88.0" x2="152.0" y2="88.0" stroke="${K}" stroke-width="0.8"/><path d="M10.0 88.0 L10.7 86.9 L11.4 85.7 L12.1 84.6 L12.8 83.5 L13.5 82.4 L14.2 81.4 L14.9 80.3 L15.6 79.3 L16.3 78.4 L17.0 77.4 L17.7 76.5 L18.4 75.7 L19.1 74.9 L19.8 74.1 L20.5 73.4 L21.2 72.8 L21.9 72.2 L22.6 71.7 L23.3 71.3 L24.0 70.9 L24.7 70.6 L25.4 70.3 L26.1 70.1 L26.8 70.0 L27.5 70.0 L28.2 70.0 L28.9 70.1 L29.6 70.3 L30.3 70.6 L31.0 70.9 L31.7 71.3 L32.4 71.7 L33.1 72.2 L33.8 72.8 L34.5 73.4 L35.2 74.1 L35.9 74.9 L36.6 75.7 L37.3 76.5 L38.0 77.4 L38.7 78.4 L39.4 79.3 L40.1 80.3 L40.8 81.4 L41.5 82.4 L42.2 83.5 L42.9 84.6 L43.6 85.7 L44.3 86.9 L45.0 88.0 L45.7 86.9 L46.4 85.7 L47.1 84.6 L47.8 83.5 L48.5 82.4 L49.2 81.4 L49.9 80.3 L50.6 79.3 L51.3 78.4 L52.0 77.4 L52.7 76.5 L53.4 75.7 L54.1 74.9 L54.8 74.1 L55.5 73.4 L56.2 72.8 L56.9 72.2 L57.6 71.7 L58.3 71.3 L59.0 70.9 L59.7 70.6 L60.4 70.3 L61.1 70.1 L61.8 70.0 L62.5 70.0 L63.2 70.0 L63.9 70.1 L64.6 70.3 L65.3 70.6 L66.0 70.9 L66.7 71.3 L67.4 71.7 L68.1 72.2 L68.8 72.8 L69.5 73.4 L70.2 74.1 L70.9 74.9 L71.6 75.7 L72.3 76.5 L73.0 77.4 L73.7 78.4 L74.4 79.3 L75.1 80.3 L75.8 81.4 L76.5 82.4 L77.2 83.5 L77.9 84.6 L78.6 85.7 L79.3 86.9 L80.0 88.0 L80.7 86.9 L81.4 85.7 L82.1 84.6 L82.8 83.5 L83.5 82.4 L84.2 81.4 L84.9 80.3 L85.6 79.3 L86.3 78.4 L87.0 77.4 L87.7 76.5 L88.4 75.7 L89.1 74.9 L89.8 74.1 L90.5 73.4 L91.2 72.8 L91.9 72.2 L92.6 71.7 L93.3 71.3 L94.0 70.9 L94.7 70.6 L95.4 70.3 L96.1 70.1 L96.8 70.0 L97.5 70.0 L98.2 70.0 L98.9 70.1 L99.6 70.3 L100.3 70.6 L101.0 70.9 L101.7 71.3 L102.4 71.7 L103.1 72.2 L103.8 72.8 L104.5 73.4 L105.2 74.1 L105.9 74.9 L106.6 75.7 L107.3 76.5 L108.0 77.4 L108.7 78.4 L109.4 79.3 L110.1 80.3 L110.8 81.4 L111.5 82.4 L112.2 83.5 L112.9 84.6 L113.6 85.7 L114.3 86.9 L115.0 88.0 L115.7 86.9 L116.4 85.7 L117.1 84.6 L117.8 83.5 L118.5 82.4 L119.2 81.4 L119.9 80.3 L120.6 79.3 L121.3 78.4 L122.0 77.4 L122.7 76.5 L123.4 75.7 L124.1 74.9 L124.8 74.1 L125.5 73.4 L126.2 72.8 L126.9 72.2 L127.6 71.7 L128.3 71.3 L129.0 70.9 L129.7 70.6 L130.4 70.3 L131.1 70.1 L131.8 70.0 L132.5 70.0 L133.2 70.0 L133.9 70.1 L134.6 70.3 L135.3 70.6 L136.0 70.9 L136.7 71.3 L137.4 71.7 L138.1 72.2 L138.8 72.8 L139.5 73.4 L140.2 74.1 L140.9 74.9 L141.6 75.7 L142.3 76.5 L143.0 77.4 L143.7 78.4 L144.4 79.3 L145.1 80.3 L145.8 81.4 L146.5 82.4 L147.2 83.5 L147.9 84.6 L148.6 85.7 L149.3 86.9 L150.0 88.0" fill="none" stroke="${V}" stroke-width="1.8" stroke-linejoin="round"/><path d="M115.7 89.1 L116.4 90.3 L117.1 91.4 L117.8 92.5 L118.5 93.6 L119.2 94.6 L119.9 95.7 L120.6 96.7 L121.3 97.6 L122.0 98.6 L122.7 99.5 L123.4 100.3 L124.1 101.1 L124.8 101.9 L125.5 102.6 L126.2 103.2 L126.9 103.8 L127.6 104.3 L128.3 104.7 L129.0 105.1 L129.7 105.4 L130.4 105.7 L131.1 105.9 L131.8 106.0 L132.5 106.0 L133.2 106.0 L133.9 105.9 L134.6 105.7 L135.3 105.4 L136.0 105.1 L136.7 104.7 L137.4 104.3 L138.1 103.8 L138.8 103.2 L139.5 102.6 L140.2 101.9 L140.9 101.1 L141.6 100.3 L142.3 99.5 L143.0 98.6 L143.7 97.6 L144.4 96.7 L145.1 95.7 L145.8 94.6 L146.5 93.6 L147.2 92.5 L147.9 91.4 L148.6 90.3 L149.3 89.1 L150.0 88.0" fill="none" stroke="${G}" stroke-width="0.9" stroke-dasharray="2 2" stroke-linejoin="round"/><text x="150.0" y="14.0" font-size="8.5" text-anchor="end" fill="${B}" font-family="serif" font-weight="700" font-style="italic">v(t)</text><text x="150.0" y="64.0" font-size="8.5" text-anchor="end" fill="${V}" font-family="serif" font-weight="700" font-style="italic">|v(t)|</text><text x="80.0" y="114.0" font-size="8.5" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700" font-style="italic">raddrizzatore a ponte</text>`);
  /* quadrati con i lati 1, 1, 2, 3, 5, 8 della successione di Fibonacci e i rapporti fra termini consecutivi, alternativamente più grandi e più piccoli */
  I.fibonacci33 = s(`<rect width="160" height="120" fill="${C}"/><rect x="30.5" y="49.5" width="7.5" height="7.5" fill="#cfdcf5" stroke="${K}" stroke-width="0.7"/><text x="34.2" y="56.2" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">1</text><rect x="38.0" y="49.5" width="7.5" height="7.5" fill="#c9ecd9" stroke="${K}" stroke-width="0.7"/><text x="41.8" y="56.2" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">1</text><rect x="30.5" y="57.0" width="15.0" height="15.0" fill="#fbd9bf" stroke="${K}" stroke-width="0.7"/><text x="38.0" y="67.5" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">2</text><rect x="8.0" y="49.5" width="22.5" height="22.5" fill="#ddd2f3" stroke="${K}" stroke-width="0.7"/><text x="19.2" y="63.8" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">3</text><rect x="8.0" y="12.0" width="37.5" height="37.5" fill="#fbe9a6" stroke="${K}" stroke-width="0.7"/><text x="26.8" y="33.8" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">5</text><rect x="45.5" y="12.0" width="60.0" height="60.0" fill="#e6dfcf" stroke="${K}" stroke-width="0.7"/><text x="75.5" y="45.0" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">8</text><text x="124.0" y="26.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700" font-style="italic">rapporti</text><text x="124.0" y="38.0" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">1,000</text><text x="124.0" y="49.0" font-size="8" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">2,000</text><text x="124.0" y="60.0" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">1,500</text><text x="124.0" y="71.0" font-size="8" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">1,667</text><text x="124.0" y="82.0" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">1,600</text><text x="124.0" y="93.0" font-size="8" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">1,625</text>`);
  /* due cavalli di colori diversi: togliendo il primo o il secondo restano due gruppi di un cavallo, senza cavalli in comune */
  I.cavalli33 = s(`<rect width="160" height="120" fill="${C}"/><ellipse cx="48.0" cy="50.0" rx="11" ry="6" fill="#8b5a2b"/><path d="M56.0 47.0 L62.0 37.0 L67.0 38.0 L61.0 48.0" fill="#8b5a2b" stroke="#8b5a2b" stroke-width="1" stroke-linejoin="round"/><line x1="40.0" y1="54.0" x2="40.0" y2="64.0" stroke="#8b5a2b" stroke-width="2"/><line x1="44.0" y1="54.0" x2="44.0" y2="64.0" stroke="#8b5a2b" stroke-width="2"/><line x1="53.0" y1="54.0" x2="53.0" y2="64.0" stroke="#8b5a2b" stroke-width="2"/><line x1="57.0" y1="54.0" x2="57.0" y2="64.0" stroke="#8b5a2b" stroke-width="2"/><path d="M37.0 48.0 L31.0 56.0" fill="none" stroke="#8b5a2b" stroke-width="2" stroke-linejoin="round"/><ellipse cx="110.0" cy="50.0" rx="11" ry="6" fill="${K}"/><path d="M118.0 47.0 L124.0 37.0 L129.0 38.0 L123.0 48.0" fill="${K}" stroke="${K}" stroke-width="1" stroke-linejoin="round"/><line x1="102.0" y1="54.0" x2="102.0" y2="64.0" stroke="${K}" stroke-width="2"/><line x1="106.0" y1="54.0" x2="106.0" y2="64.0" stroke="${K}" stroke-width="2"/><line x1="115.0" y1="54.0" x2="115.0" y2="64.0" stroke="${K}" stroke-width="2"/><line x1="119.0" y1="54.0" x2="119.0" y2="64.0" stroke="${K}" stroke-width="2"/><path d="M99.0 48.0 L93.0 56.0" fill="none" stroke="${K}" stroke-width="2" stroke-linejoin="round"/><rect x="26" y="30" width="46" height="40" rx="6" fill="none" stroke="${B}" stroke-width="1.3" stroke-dasharray="4 3"/><rect x="88" y="30" width="46" height="40" rx="6" fill="none" stroke="${A}" stroke-width="1.3" stroke-dasharray="4 3"/><text x="49.0" y="84.0" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">senza il 2°</text><text x="111.0" y="84.0" font-size="8" text-anchor="middle" fill="${A}" font-family="serif" font-weight="700">senza il 1°</text><text x="80.0" y="18.0" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700" font-style="italic">n + 1 = 2</text><text x="80.0" y="106.0" font-size="8.5" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700" font-style="italic">nessun cavallo in comune</text>`);
  /* ==== FINE CAPITOLO 33 ==== */
  /* ==== CAPITOLO 34 ==== */
  /* il simbolo di infinito disegnato come una lemniscata blu, con le due ipotesi sulla sua origine (CIƆ e ω) e la scritta Wallis, 1655 */
  I.infinito34 = s(`<rect width="160" height="120" fill="${C}"/><path d="M126.0 50.0 L125.9 51.4 L125.7 52.9 L125.4 54.3 L124.9 55.6 L124.3 56.9 L123.7 58.2 L122.9 59.3 L122.0 60.4 L121.0 61.4 L119.9 62.3 L118.8 63.2 L117.7 63.9 L116.5 64.5 L115.2 65.0 L114.0 65.4 L112.7 65.8 L111.4 66.0 L110.2 66.2 L108.9 66.3 L107.7 66.3 L106.4 66.2 L105.2 66.1 L104.0 65.9 L102.8 65.6 L101.7 65.3 L100.6 65.0 L99.5 64.6 L98.4 64.2 L97.4 63.7 L96.3 63.2 L95.4 62.7 L94.4 62.1 L93.5 61.6 L92.5 61.0 L91.6 60.4 L90.8 59.7 L89.9 59.1 L89.1 58.4 L88.3 57.8 L87.5 57.1 L86.7 56.4 L85.9 55.7 L85.1 55.0 L84.4 54.3 L83.6 53.6 L82.9 52.9 L82.2 52.2 L81.4 51.4 L80.7 50.7 L80.0 50.0 L79.3 49.3 L78.6 48.6 L77.8 47.8 L77.1 47.1 L76.4 46.4 L75.6 45.7 L74.9 45.0 L74.1 44.3 L73.3 43.6 L72.5 42.9 L71.7 42.2 L70.9 41.6 L70.1 40.9 L69.2 40.3 L68.4 39.6 L67.5 39.0 L66.5 38.4 L65.6 37.9 L64.6 37.3 L63.7 36.8 L62.6 36.3 L61.6 35.8 L60.5 35.4 L59.4 35.0 L58.3 34.7 L57.2 34.4 L56.0 34.1 L54.8 33.9 L53.6 33.8 L52.3 33.7 L51.1 33.7 L49.8 33.8 L48.6 34.0 L47.3 34.2 L46.0 34.6 L44.8 35.0 L43.5 35.5 L42.3 36.1 L41.2 36.8 L40.1 37.7 L39.0 38.6 L38.0 39.6 L37.1 40.7 L36.3 41.8 L35.7 43.1 L35.1 44.4 L34.6 45.7 L34.3 47.1 L34.1 48.6 L34.0 50.0 L34.1 51.4 L34.3 52.9 L34.6 54.3 L35.1 55.6 L35.7 56.9 L36.3 58.2 L37.1 59.3 L38.0 60.4 L39.0 61.4 L40.1 62.3 L41.2 63.2 L42.3 63.9 L43.5 64.5 L44.8 65.0 L46.0 65.4 L47.3 65.8 L48.6 66.0 L49.8 66.2 L51.1 66.3 L52.3 66.3 L53.6 66.2 L54.8 66.1 L56.0 65.9 L57.2 65.6 L58.3 65.3 L59.4 65.0 L60.5 64.6 L61.6 64.2 L62.6 63.7 L63.7 63.2 L64.6 62.7 L65.6 62.1 L66.5 61.6 L67.5 61.0 L68.4 60.4 L69.2 59.7 L70.1 59.1 L70.9 58.4 L71.7 57.8 L72.5 57.1 L73.3 56.4 L74.1 55.7 L74.9 55.0 L75.6 54.3 L76.4 53.6 L77.1 52.9 L77.8 52.2 L78.6 51.4 L79.3 50.7 L80.0 50.0 L80.7 49.3 L81.4 48.6 L82.2 47.8 L82.9 47.1 L83.6 46.4 L84.4 45.7 L85.1 45.0 L85.9 44.3 L86.7 43.6 L87.5 42.9 L88.3 42.2 L89.1 41.6 L89.9 40.9 L90.8 40.3 L91.6 39.6 L92.5 39.0 L93.5 38.4 L94.4 37.9 L95.4 37.3 L96.3 36.8 L97.4 36.3 L98.4 35.8 L99.5 35.4 L100.6 35.0 L101.7 34.7 L102.8 34.4 L104.0 34.1 L105.2 33.9 L106.4 33.8 L107.7 33.7 L108.9 33.7 L110.2 33.8 L111.4 34.0 L112.7 34.2 L114.0 34.6 L115.2 35.0 L116.5 35.5 L117.7 36.1 L118.8 36.8 L119.9 37.7 L121.0 38.6 L122.0 39.6 L122.9 40.7 L123.7 41.8 L124.3 43.1 L124.9 44.4 L125.4 45.7 L125.7 47.1 L125.9 48.6 L126.0 50.0" fill="none" stroke="${B}" stroke-width="4" stroke-linejoin="round"/><text x="80.0" y="100.0" font-size="10" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700" font-style="italic">Wallis, 1655</text><text x="24.0" y="20.0" font-size="10" text-anchor="middle" fill="${A}" font-family="serif" font-weight="700">CIƆ</text><text x="136.0" y="20.0" font-size="13" text-anchor="middle" fill="${A}" font-family="serif" font-weight="700">ω</text><text x="24.0" y="31.0" font-size="8" text-anchor="middle" fill="${A}" font-family="serif" font-weight="400">?</text><text x="136.0" y="31.0" font-size="8" text-anchor="middle" fill="${A}" font-family="serif" font-weight="400">?</text>`);
  /* due persone stilizzate: quella di sinistra, rossa, sceglie ε; quella di destra, verde, risponde con δ; una freccia va dalla prima alla seconda */
  I.epsilon34 = s(`<rect width="160" height="120" fill="${C}"/><circle cx="40" cy="40" r="10" fill="#fff" stroke="${R}" stroke-width="1.6"/><path d="M40.0 50.0 L40.0 82.0" fill="none" stroke="${R}" stroke-width="1.8" stroke-linejoin="round"/><path d="M28.0 62.0 L40.0 56.0 L52.0 62.0" fill="none" stroke="${R}" stroke-width="1.6" stroke-linejoin="round"/><path d="M30.0 102.0 L40.0 82.0 L50.0 102.0" fill="none" stroke="${R}" stroke-width="1.6" stroke-linejoin="round"/><rect x="23" y="6" width="34" height="18" rx="3" fill="#fff" stroke="${R}" stroke-width="1"/><text x="40.0" y="19.0" font-size="13" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">ε</text><text x="40.0" y="114.0" font-size="8" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700" font-style="italic">scelgo</text><circle cx="120" cy="40" r="10" fill="#fff" stroke="${V}" stroke-width="1.6"/><path d="M120.0 50.0 L120.0 82.0" fill="none" stroke="${V}" stroke-width="1.8" stroke-linejoin="round"/><path d="M108.0 62.0 L120.0 56.0 L132.0 62.0" fill="none" stroke="${V}" stroke-width="1.6" stroke-linejoin="round"/><path d="M110.0 102.0 L120.0 82.0 L130.0 102.0" fill="none" stroke="${V}" stroke-width="1.6" stroke-linejoin="round"/><rect x="103" y="6" width="34" height="18" rx="3" fill="#fff" stroke="${V}" stroke-width="1"/><text x="120.0" y="19.0" font-size="13" text-anchor="middle" fill="${V}" font-family="serif" font-weight="700">δ</text><text x="120.0" y="114.0" font-size="8" text-anchor="middle" fill="${V}" font-family="serif" font-weight="700" font-style="italic">rispondo</text><path d="M62.0 40.0 L98.0 40.0" fill="none" stroke="${K}" stroke-width="1" stroke-linejoin="round"/><polygon points="98,40 92,37 92,43" fill="${K}"/><text x="80.0" y="34.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">ogni ε</text><text x="80.0" y="52.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">un δ</text>`);
  /* lo schermo di un computer con una tabella: per x uguale a 0,001 e a 10 alla meno 9 il valore calcolato è 1, per x uguale a 10 alla meno 17 il computer scrive 0, in rosso */
  I.computer34 = s(`<rect width="160" height="120" fill="${C}"/><rect x="14" y="10" width="132" height="84" rx="4" fill="${K}"/><rect x="20" y="16" width="120" height="70" fill="#fff"/><line x1="20.0" y1="34.0" x2="140.0" y2="34.0" stroke="#c9c2b3" stroke-width="1"/><line x1="20.0" y1="52.0" x2="140.0" y2="52.0" stroke="#c9c2b3" stroke-width="1"/><line x1="20.0" y1="70.0" x2="140.0" y2="70.0" stroke="#c9c2b3" stroke-width="1"/><line x1="70.0" y1="16.0" x2="70.0" y2="86.0" stroke="#c9c2b3" stroke-width="1"/><text x="45.0" y="28.0" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700" font-style="italic">x</text><text x="105.0" y="28.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">((1+x)−1)/x</text><text x="45.0" y="46.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">0,001</text><text x="105.0" y="46.0" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">1</text><text x="45.0" y="64.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">10<tspan baseline-shift="super" font-size="6">−9</tspan></text><text x="105.0" y="64.0" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">1</text><text x="45.0" y="82.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">10<tspan baseline-shift="super" font-size="6">−17</tspan></text><text x="105.0" y="82.0" font-size="9" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">0</text><rect x="66" y="96" width="28" height="6" fill="${K}"/><rect x="54" y="102" width="52" height="4" fill="${K}"/><text x="80.0" y="117.0" font-size="8" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700" font-style="italic">sedici cifre non bastano</text>`);
  /* un paracadute arancione stilizzato e il grafico blu della velocità di caduta, che cresce e si avvicina alla retta tratteggiata della velocità limite */
  I.paracadute34 = s(`<rect width="160" height="120" fill="${C}"/><line x1="18.0" y1="104.0" x2="152.0" y2="104.0" stroke="${K}" stroke-width="1"/><line x1="18.0" y1="104.0" x2="18.0" y2="14.0" stroke="${K}" stroke-width="1"/><line x1="18.0" y1="29.0" x2="152.0" y2="29.0" stroke="${K}" stroke-width="0.8" stroke-dasharray="4 3"/><path d="M18.0 104.0 L19.1 100.3 L20.2 96.9 L21.3 93.6 L22.4 90.4 L23.5 87.4 L24.6 84.6 L25.7 81.9 L26.8 79.3 L27.9 76.8 L29.0 74.5 L30.1 72.3 L31.2 70.2 L32.3 68.2 L33.4 66.2 L34.5 64.4 L35.6 62.7 L36.7 61.1 L37.8 59.5 L38.9 58.0 L40.0 56.6 L41.1 55.2 L42.2 54.0 L43.3 52.7 L44.4 51.6 L45.5 50.5 L46.6 49.4 L47.7 48.4 L48.8 47.5 L49.9 46.6 L51.0 45.7 L52.1 44.9 L53.2 44.1 L54.3 43.4 L55.4 42.7 L56.5 42.0 L57.6 41.4 L58.7 40.8 L59.8 40.2 L60.9 39.7 L62.0 39.2 L63.1 38.7 L64.2 38.2 L65.3 37.7 L66.4 37.3 L67.5 36.9 L68.6 36.5 L69.7 36.2 L70.8 35.8 L71.9 35.5 L73.0 35.2 L74.1 34.9 L75.2 34.6 L76.3 34.3 L77.4 34.0 L78.5 33.8 L79.6 33.6 L80.7 33.3 L81.8 33.1 L82.9 32.9 L84.0 32.7 L85.1 32.6 L86.2 32.4 L87.3 32.2 L88.4 32.1 L89.5 31.9 L90.6 31.8 L91.7 31.6 L92.8 31.5 L93.9 31.4 L95.0 31.3 L96.1 31.2 L97.2 31.0 L98.3 30.9 L99.4 30.9 L100.5 30.8 L101.6 30.7 L102.7 30.6 L103.8 30.5 L104.9 30.4 L106.0 30.4 L107.1 30.3 L108.2 30.2 L109.3 30.2 L110.4 30.1 L111.5 30.1 L112.6 30.0 L113.7 30.0 L114.8 29.9 L115.9 29.9 L117.0 29.8 L118.1 29.8 L119.2 29.8 L120.3 29.7 L121.4 29.7 L122.5 29.6 L123.6 29.6 L124.7 29.6 L125.8 29.6 L126.9 29.5 L128.0 29.5 L129.1 29.5 L130.2 29.5 L131.3 29.4 L132.4 29.4 L133.5 29.4 L134.6 29.4 L135.7 29.4 L136.8 29.3 L137.9 29.3 L139.0 29.3 L140.1 29.3 L141.2 29.3 L142.3 29.3 L143.4 29.3 L144.5 29.2 L145.6 29.2 L146.7 29.2 L147.8 29.2 L148.9 29.2 L150.0 29.2" fill="none" stroke="${B}" stroke-width="2" stroke-linejoin="round"/><text x="20.0" y="25.0" font-size="7" text-anchor="start" fill="${K}" font-family="serif" font-weight="700" font-style="italic">velocità limite</text><text x="150.0" y="115.0" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700" font-style="italic">t</text><text x="12.0" y="18.0" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700" font-style="italic">v</text><path d="M112 34 Q130 14 148 34 Z" fill="${A}"/><line x1="112.0" y1="34.0" x2="128.0" y2="52.0" stroke="${K}" stroke-width="0.6"/><line x1="148.0" y1="34.0" x2="132.0" y2="52.0" stroke="${K}" stroke-width="0.6"/><line x1="130.0" y1="34.0" x2="130.0" y2="52.0" stroke="${K}" stroke-width="0.6"/><circle cx="130" cy="55" r="3" fill="${K}"/><line x1="130.0" y1="58.0" x2="130.0" y2="66.0" stroke="${K}" stroke-width="1.4"/>`);
  /* il grafico verde del logaritmo naturale con le linee tratteggiate che mostrano dove la curva raggiunge 1, 2 e 3: in x uguale a e, e al quadrato ed e al cubo, sempre più lontano */
  I.lento34 = s(`<rect width="160" height="120" fill="${C}"/><line x1="12.0" y1="100.0" x2="154.0" y2="100.0" stroke="${K}" stroke-width="1"/><line x1="12.0" y1="106.0" x2="12.0" y2="8.0" stroke="${K}" stroke-width="1"/><path d="M15.7 115.5 L16.1 113.3 L16.4 111.2 L16.8 109.3 L17.1 107.5 L17.4 105.8 L17.8 104.2 L18.1 102.7 L18.5 101.3 L18.8 100.0 L19.1 98.7 L19.5 97.5 L19.8 96.4 L20.2 95.3 L20.5 94.2 L20.8 93.2 L21.2 92.2 L21.5 91.3 L21.9 90.3 L22.2 89.5 L22.5 88.6 L22.9 87.8 L23.2 87.0 L23.6 86.2 L23.9 85.4 L24.2 84.7 L24.6 84.0 L24.9 83.3 L25.3 82.6 L25.6 82.0 L25.9 81.3 L26.3 80.7 L26.6 80.1 L27.0 79.5 L27.3 78.9 L27.6 78.3 L28.0 77.8 L28.3 77.2 L28.7 76.7 L29.0 76.2 L29.3 75.7 L29.7 75.2 L30.0 74.7 L30.4 74.2 L30.7 73.7 L31.0 73.2 L31.4 72.8 L31.7 72.3 L32.1 71.9 L32.4 71.4 L32.7 71.0 L33.1 70.6 L33.4 70.2 L33.8 69.8 L34.1 69.4 L34.4 69.0 L34.8 68.6 L35.1 68.2 L35.5 67.8 L35.8 67.4 L36.1 67.1 L36.5 66.7 L36.8 66.3 L37.2 66.0 L37.5 65.6 L37.8 65.3 L38.2 65.0 L38.5 64.6 L38.9 64.3 L39.2 64.0 L39.5 63.6 L39.9 63.3 L40.2 63.0 L40.6 62.7 L40.9 62.4 L41.2 62.1 L41.6 61.8 L41.9 61.5 L42.3 61.2 L42.6 60.9 L42.9 60.6 L43.3 60.3 L43.6 60.0 L44.0 59.8 L44.3 59.5 L44.6 59.2 L45.0 58.9 L45.3 58.7 L45.7 58.4 L46.0 58.2 L46.3 57.9 L46.7 57.6 L47.0 57.4 L47.4 57.1 L47.7 56.9 L48.0 56.6 L48.4 56.4 L48.7 56.2 L49.1 55.9 L49.4 55.7 L49.7 55.4 L50.1 55.2 L50.4 55.0 L50.8 54.7 L51.1 54.5 L51.4 54.3 L51.8 54.1 L52.1 53.9 L52.5 53.6 L52.8 53.4 L53.1 53.2 L53.5 53.0 L53.8 52.8 L54.2 52.6 L54.5 52.4 L54.8 52.1 L55.2 51.9 L55.5 51.7 L55.9 51.5 L56.2 51.3 L56.5 51.1 L56.9 50.9 L57.2 50.7 L57.6 50.5 L57.9 50.4 L58.2 50.2 L58.6 50.0 L58.9 49.8 L59.3 49.6 L59.6 49.4 L59.9 49.2 L60.3 49.0 L60.6 48.9 L61.0 48.7 L61.3 48.5 L61.6 48.3 L62.0 48.1 L62.3 48.0 L62.7 47.8 L63.0 47.6 L63.3 47.4 L63.7 47.3 L64.0 47.1 L64.4 46.9 L64.7 46.8 L65.0 46.6 L65.4 46.4 L65.7 46.3 L66.1 46.1 L66.4 45.9 L66.7 45.8 L67.1 45.6 L67.4 45.5 L67.8 45.3 L68.1 45.1 L68.4 45.0 L68.8 44.8 L69.1 44.7 L69.5 44.5 L69.8 44.4 L70.1 44.2 L70.5 44.1 L70.8 43.9 L71.2 43.8 L71.5 43.6 L71.8 43.5 L72.2 43.3 L72.5 43.2 L72.9 43.0 L73.2 42.9 L73.5 42.7 L73.9 42.6 L74.2 42.4 L74.6 42.3 L74.9 42.2 L75.2 42.0 L75.6 41.9 L75.9 41.7 L76.3 41.6 L76.6 41.5 L76.9 41.3 L77.3 41.2 L77.6 41.1 L78.0 40.9 L78.3 40.8 L78.6 40.7 L79.0 40.5 L79.3 40.4 L79.7 40.3 L80.0 40.1 L80.3 40.0 L80.7 39.9 L81.0 39.7 L81.4 39.6 L81.7 39.5 L82.0 39.4 L82.4 39.2 L82.7 39.1 L83.1 39.0 L83.4 38.9 L83.7 38.7 L84.1 38.6 L84.4 38.5 L84.8 38.4 L85.1 38.3 L85.4 38.1 L85.8 38.0 L86.1 37.9 L86.5 37.8 L86.8 37.7 L87.1 37.5 L87.5 37.4 L87.8 37.3 L88.2 37.2 L88.5 37.1 L88.8 37.0 L89.2 36.8 L89.5 36.7 L89.9 36.6 L90.2 36.5 L90.5 36.4 L90.9 36.3 L91.2 36.2 L91.6 36.1 L91.9 35.9 L92.2 35.8 L92.6 35.7 L92.9 35.6 L93.3 35.5 L93.6 35.4 L93.9 35.3 L94.3 35.2 L94.6 35.1 L95.0 35.0 L95.3 34.9 L95.6 34.8 L96.0 34.6 L96.3 34.5 L96.7 34.4 L97.0 34.3 L97.3 34.2 L97.7 34.1 L98.0 34.0 L98.4 33.9 L98.7 33.8 L99.0 33.7 L99.4 33.6 L99.7 33.5 L100.1 33.4 L100.4 33.3 L100.7 33.2 L101.1 33.1 L101.4 33.0 L101.8 32.9 L102.1 32.8 L102.4 32.7 L102.8 32.6 L103.1 32.5 L103.5 32.4 L103.8 32.3 L104.1 32.2 L104.5 32.1 L104.8 32.0 L105.2 31.9 L105.5 31.9 L105.8 31.8 L106.2 31.7 L106.5 31.6 L106.9 31.5 L107.2 31.4 L107.5 31.3 L107.9 31.2 L108.2 31.1 L108.6 31.0 L108.9 30.9 L109.2 30.8 L109.6 30.7 L109.9 30.7 L110.3 30.6 L110.6 30.5 L110.9 30.4 L111.3 30.3 L111.6 30.2 L112.0 30.1 L112.3 30.0 L112.6 29.9 L113.0 29.9 L113.3 29.8 L113.7 29.7 L114.0 29.6 L114.3 29.5 L114.7 29.4 L115.0 29.3 L115.4 29.2 L115.7 29.2 L116.0 29.1 L116.4 29.0 L116.7 28.9 L117.1 28.8 L117.4 28.7 L117.7 28.7 L118.1 28.6 L118.4 28.5 L118.8 28.4 L119.1 28.3 L119.4 28.2 L119.8 28.2 L120.1 28.1 L120.5 28.0 L120.8 27.9 L121.1 27.8 L121.5 27.8 L121.8 27.7 L122.2 27.6 L122.5 27.5 L122.8 27.4 L123.2 27.4 L123.5 27.3 L123.9 27.2 L124.2 27.1 L124.5 27.0 L124.9 27.0 L125.2 26.9 L125.6 26.8 L125.9 26.7 L126.2 26.6 L126.6 26.6 L126.9 26.5 L127.3 26.4 L127.6 26.3 L127.9 26.3 L128.3 26.2 L128.6 26.1 L129.0 26.0 L129.3 26.0 L129.6 25.9 L130.0 25.8 L130.3 25.7 L130.7 25.7 L131.0 25.6 L131.3 25.5 L131.7 25.4 L132.0 25.4 L132.4 25.3 L132.7 25.2 L133.0 25.1 L133.4 25.1 L133.7 25.0 L134.1 24.9 L134.4 24.9 L134.7 24.8 L135.1 24.7 L135.4 24.6 L135.8 24.6 L136.1 24.5 L136.4 24.4 L136.8 24.3 L137.1 24.3 L137.5 24.2 L137.8 24.1 L138.1 24.1 L138.5 24.0 L138.8 23.9 L139.2 23.9 L139.5 23.8 L139.8 23.7 L140.2 23.7 L140.5 23.6 L140.9 23.5 L141.2 23.4 L141.5 23.4 L141.9 23.3 L142.2 23.2 L142.6 23.2 L142.9 23.1 L143.2 23.0 L143.6 23.0 L143.9 22.9 L144.3 22.8 L144.6 22.8 L144.9 22.7 L145.3 22.6 L145.6 22.6 L146.0 22.5 L146.3 22.4 L146.6 22.4 L147.0 22.3 L147.3 22.2 L147.7 22.2 L148.0 22.1 L148.3 22.0 L148.7 22.0 L149.0 21.9 L149.4 21.9 L149.7 21.8 L150.0 21.7 L150.4 21.7 L150.7 21.6 L151.1 21.5 L151.4 21.5 L151.7 21.4 L152.1 21.3" fill="none" stroke="${V}" stroke-width="2" stroke-linejoin="round"/><line x1="30.5" y1="100.0" x2="30.5" y2="74.0" stroke="${K}" stroke-width="0.6" stroke-dasharray="2 2"/><text x="30.5" y="110.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700" font-style="italic">e</text><line x1="12.0" y1="74.0" x2="30.5" y2="74.0" stroke="${K}" stroke-width="0.5" stroke-dasharray="2 2"/><text x="8.0" y="77.0" font-size="8" text-anchor="end" fill="${K}" font-family="serif" font-weight="700">1</text><line x1="62.2" y1="100.0" x2="62.2" y2="48.0" stroke="${K}" stroke-width="0.6" stroke-dasharray="2 2"/><text x="62.2" y="110.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700" font-style="italic">e<tspan baseline-shift="super" font-size="6" font-style="normal">2</tspan></text><line x1="12.0" y1="48.0" x2="62.2" y2="48.0" stroke="${K}" stroke-width="0.5" stroke-dasharray="2 2"/><text x="8.0" y="51.0" font-size="8" text-anchor="end" fill="${K}" font-family="serif" font-weight="700">2</text><line x1="148.6" y1="100.0" x2="148.6" y2="22.0" stroke="${K}" stroke-width="0.6" stroke-dasharray="2 2"/><text x="148.6" y="110.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700" font-style="italic">e<tspan baseline-shift="super" font-size="6" font-style="normal">3</tspan></text><line x1="12.0" y1="22.0" x2="148.6" y2="22.0" stroke="${K}" stroke-width="0.5" stroke-dasharray="2 2"/><text x="8.0" y="25.0" font-size="8" text-anchor="end" fill="${K}" font-family="serif" font-weight="700">3</text><text x="118.0" y="16.0" font-size="10" text-anchor="middle" fill="${V}" font-family="serif" font-weight="700" font-style="italic">ln x</text>`);
  /* una curva blu che oscilla stretta fra una curva verde tratteggiata in alto e una viola tratteggiata in basso; le tre curve arrivano nello stesso punto rosso, il limite elle; in alto la scritta g minore o uguale a f minore o uguale a h */
  I.carabinieri34 = s(`<rect width="160" height="120" fill="${C}"/><path d="M14.0 20.0 L15.0 20.6 L16.0 21.2 L17.0 21.8 L18.0 22.4 L19.0 23.0 L20.0 23.6 L21.0 24.2 L22.0 24.8 L23.0 25.3 L24.0 25.9 L25.0 26.5 L26.0 27.0 L27.0 27.6 L28.0 28.2 L29.0 28.7 L30.0 29.2 L31.0 29.8 L32.0 30.3 L33.0 30.8 L34.0 31.4 L35.0 31.9 L36.0 32.4 L37.0 32.9 L38.0 33.4 L39.0 33.9 L40.0 34.4 L41.0 34.9 L42.0 35.4 L43.0 35.9 L44.0 36.3 L45.0 36.8 L46.0 37.3 L47.0 37.7 L48.0 38.2 L49.0 38.6 L50.0 39.1 L51.0 39.5 L52.0 40.0 L53.0 40.4 L54.0 40.8 L55.0 41.3 L56.0 41.7 L57.0 42.1 L58.0 42.5 L59.0 42.9 L60.0 43.3 L61.0 43.7 L62.0 44.1 L63.0 44.5 L64.0 44.9 L65.0 45.2 L66.0 45.6 L67.0 46.0 L68.0 46.3 L69.0 46.7 L70.0 47.0 L71.0 47.4 L72.0 47.7 L73.0 48.1 L74.0 48.4 L75.0 48.7 L76.0 49.1 L77.0 49.4 L78.0 49.7 L79.0 50.0 L80.0 50.3 L81.0 50.6 L82.0 50.9 L83.0 51.2 L84.0 51.5 L85.0 51.8 L86.0 52.0 L87.0 52.3 L88.0 52.6 L89.0 52.8 L90.0 53.1 L91.0 53.4 L92.0 53.6 L93.0 53.8 L94.0 54.1 L95.0 54.3 L96.0 54.5 L97.0 54.8 L98.0 55.0 L99.0 55.2 L100.0 55.4 L101.0 55.6 L102.0 55.8 L103.0 56.0 L104.0 56.2 L105.0 56.4 L106.0 56.6 L107.0 56.8 L108.0 56.9 L109.0 57.1 L110.0 57.3 L111.0 57.4 L112.0 57.6 L113.0 57.7 L114.0 57.9 L115.0 58.0 L116.0 58.1 L117.0 58.3 L118.0 58.4 L119.0 58.5 L120.0 58.6 L121.0 58.7 L122.0 58.9 L123.0 59.0 L124.0 59.1 L125.0 59.1 L126.0 59.2 L127.0 59.3 L128.0 59.4 L129.0 59.5 L130.0 59.5 L131.0 59.6 L132.0 59.7 L133.0 59.7 L134.0 59.8 L135.0 59.8 L136.0 59.8 L137.0 59.9 L138.0 59.9 L139.0 59.9 L140.0 60.0 L141.0 60.0 L142.0 60.0 L143.0 60.0 L144.0 60.0" fill="none" stroke="${V}" stroke-width="2" stroke-dasharray="5 3" stroke-linejoin="round"/><path d="M14.0 100.0 L15.0 99.4 L16.0 98.8 L17.0 98.2 L18.0 97.6 L19.0 97.0 L20.0 96.4 L21.0 95.8 L22.0 95.2 L23.0 94.7 L24.0 94.1 L25.0 93.5 L26.0 93.0 L27.0 92.4 L28.0 91.8 L29.0 91.3 L30.0 90.8 L31.0 90.2 L32.0 89.7 L33.0 89.2 L34.0 88.6 L35.0 88.1 L36.0 87.6 L37.0 87.1 L38.0 86.6 L39.0 86.1 L40.0 85.6 L41.0 85.1 L42.0 84.6 L43.0 84.1 L44.0 83.7 L45.0 83.2 L46.0 82.7 L47.0 82.3 L48.0 81.8 L49.0 81.4 L50.0 80.9 L51.0 80.5 L52.0 80.0 L53.0 79.6 L54.0 79.2 L55.0 78.7 L56.0 78.3 L57.0 77.9 L58.0 77.5 L59.0 77.1 L60.0 76.7 L61.0 76.3 L62.0 75.9 L63.0 75.5 L64.0 75.1 L65.0 74.8 L66.0 74.4 L67.0 74.0 L68.0 73.7 L69.0 73.3 L70.0 73.0 L71.0 72.6 L72.0 72.3 L73.0 71.9 L74.0 71.6 L75.0 71.3 L76.0 70.9 L77.0 70.6 L78.0 70.3 L79.0 70.0 L80.0 69.7 L81.0 69.4 L82.0 69.1 L83.0 68.8 L84.0 68.5 L85.0 68.2 L86.0 68.0 L87.0 67.7 L88.0 67.4 L89.0 67.2 L90.0 66.9 L91.0 66.6 L92.0 66.4 L93.0 66.2 L94.0 65.9 L95.0 65.7 L96.0 65.5 L97.0 65.2 L98.0 65.0 L99.0 64.8 L100.0 64.6 L101.0 64.4 L102.0 64.2 L103.0 64.0 L104.0 63.8 L105.0 63.6 L106.0 63.4 L107.0 63.2 L108.0 63.1 L109.0 62.9 L110.0 62.7 L111.0 62.6 L112.0 62.4 L113.0 62.3 L114.0 62.1 L115.0 62.0 L116.0 61.9 L117.0 61.7 L118.0 61.6 L119.0 61.5 L120.0 61.4 L121.0 61.3 L122.0 61.1 L123.0 61.0 L124.0 60.9 L125.0 60.9 L126.0 60.8 L127.0 60.7 L128.0 60.6 L129.0 60.5 L130.0 60.5 L131.0 60.4 L132.0 60.3 L133.0 60.3 L134.0 60.2 L135.0 60.2 L136.0 60.2 L137.0 60.1 L138.0 60.1 L139.0 60.1 L140.0 60.0 L141.0 60.0 L142.0 60.0 L143.0 60.0 L144.0 60.0" fill="none" stroke="${P}" stroke-width="2" stroke-dasharray="5 3" stroke-linejoin="round"/><path d="M14.0 60.0 L15.0 64.9 L16.0 69.5 L17.0 73.7 L18.0 77.4 L19.0 80.5 L20.0 83.0 L21.0 84.7 L22.0 85.7 L23.0 85.9 L24.0 85.4 L25.0 84.3 L26.0 82.5 L27.0 80.1 L28.0 77.3 L29.0 74.0 L30.0 70.5 L31.0 66.9 L32.0 63.1 L33.0 59.5 L34.0 55.9 L35.0 52.6 L36.0 49.6 L37.0 47.0 L38.0 44.9 L39.0 43.3 L40.0 42.2 L41.0 41.6 L42.0 41.6 L43.0 42.0 L44.0 43.0 L45.0 44.4 L46.0 46.1 L47.0 48.2 L48.0 50.5 L49.0 53.0 L50.0 55.6 L51.0 58.2 L52.0 60.8 L53.0 63.2 L54.0 65.4 L55.0 67.4 L56.0 69.0 L57.0 70.4 L58.0 71.4 L59.0 72.0 L60.0 72.3 L61.0 72.2 L62.0 71.8 L63.0 71.1 L64.0 70.1 L65.0 68.8 L66.0 67.4 L67.0 65.9 L68.0 64.2 L69.0 62.5 L70.0 60.9 L71.0 59.3 L72.0 57.8 L73.0 56.4 L74.0 55.3 L75.0 54.3 L76.0 53.5 L77.0 53.0 L78.0 52.7 L79.0 52.6 L80.0 52.7 L81.0 53.1 L82.0 53.6 L83.0 54.2 L84.0 55.0 L85.0 55.9 L86.0 56.8 L87.0 57.8 L88.0 58.7 L89.0 59.6 L90.0 60.5 L91.0 61.3 L92.0 62.0 L93.0 62.6 L94.0 63.1 L95.0 63.4 L96.0 63.6 L97.0 63.7 L98.0 63.7 L99.0 63.6 L100.0 63.4 L101.0 63.1 L102.0 62.7 L103.0 62.3 L104.0 61.8 L105.0 61.4 L106.0 60.9 L107.0 60.5 L108.0 60.1 L109.0 59.7 L110.0 59.4 L111.0 59.1 L112.0 58.9 L113.0 58.8 L114.0 58.7 L115.0 58.7 L116.0 58.7 L117.0 58.7 L118.0 58.8 L119.0 58.9 L120.0 59.1 L121.0 59.2 L122.0 59.4 L123.0 59.5 L124.0 59.6 L125.0 59.8 L126.0 59.9 L127.0 60.0 L128.0 60.1 L129.0 60.1 L130.0 60.2 L131.0 60.2 L132.0 60.2 L133.0 60.2 L134.0 60.2 L135.0 60.1 L136.0 60.1 L137.0 60.1 L138.0 60.1 L139.0 60.0 L140.0 60.0 L141.0 60.0 L142.0 60.0 L143.0 60.0 L144.0 60.0" fill="none" stroke="${B}" stroke-width="1.6" stroke-linejoin="round"/><circle cx="144" cy="60" r="3.5" fill="${R}"/><text x="144.0" y="76.0" font-size="11" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">ℓ</text><text x="40.0" y="16.0" font-size="11" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700" font-style="italic">g ≤ f ≤ h</text>`);
  /* una pista con le tacche 0, 100 e 110 metri e altre tacche sempre più fitte; a sinistra Achille stilizzato in arancione, a 100 metri una tartaruga verde; un punto rosso segna 111,1 metri, dove Achille la raggiunge */
  I.achille34 = s(`<rect width="160" height="120" fill="${C}"/><line x1="10.0" y1="82.0" x2="154.0" y2="82.0" stroke="${K}" stroke-width="1.4"/><line x1="10.0" y1="78.0" x2="10.0" y2="86.0" stroke="${K}" stroke-width="1"/><text x="10.0" y="97.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">0</text><line x1="130.0" y1="78.0" x2="130.0" y2="86.0" stroke="${K}" stroke-width="1"/><text x="130.0" y="97.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">100</text><line x1="142.0" y1="78.0" x2="142.0" y2="86.0" stroke="${K}" stroke-width="1"/><text x="142.0" y="97.0" font-size="7" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">110</text><line x1="143.2" y1="78.0" x2="143.2" y2="86.0" stroke="${K}" stroke-width="1"/><circle cx="143.3" cy="82" r="2.6" fill="${R}"/><text x="145.3" y="110.0" font-size="7" text-anchor="end" fill="${R}" font-family="serif" font-weight="700">111,1…</text><circle cx="22" cy="44" r="5" fill="${A}"/><path d="M22.0 49.0 L22.0 64.0 L16.0 76.0" fill="none" stroke="${A}" stroke-width="1.8" stroke-linejoin="round"/><path d="M22.0 64.0 L29.0 76.0" fill="none" stroke="${A}" stroke-width="1.8" stroke-linejoin="round"/><path d="M15.0 55.0 L22.0 52.0 L30.0 50.0" fill="none" stroke="${A}" stroke-width="1.6" stroke-linejoin="round"/><path d="M121.0 78 Q130.0 62 139.0 78 Z" fill="${V}"/><circle cx="141.0" cy="75" r="2.4" fill="${V}"/><text x="80.0" y="16.0" font-size="9" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700" font-style="italic">Achille e la tartaruga</text>`);
  /* ==== FINE CAPITOLO 34 ==== */
  /* ==== CAPITOLO 36 ==== */
  /* Il Tutor: velocità media fra due portali */
  I.tutor36 = s(`<rect width="160" height="120" fill="${C}"/><path d="M0 92 L160 92 L160 112 L0 112 Z" fill="#8f8676"/><line x1="0.0" y1="102.0" x2="160.0" y2="102.0" stroke="#fff" stroke-width="1.2" stroke-dasharray="8 6"/><rect x="8" y="40" width="3" height="52" fill="${K}"/><rect x="33" y="40" width="3" height="52" fill="${K}"/><rect x="8" y="36" width="28" height="9" fill="${B}"/><text x="22.0" y="43.0" font-size="6" text-anchor="middle" fill="#fff" font-family="serif" font-weight="700">TUTOR</text><text x="22.0" y="30.0" font-size="9" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">ore 10.00</text><rect x="124" y="40" width="3" height="52" fill="${K}"/><rect x="149" y="40" width="3" height="52" fill="${K}"/><rect x="124" y="36" width="28" height="9" fill="${B}"/><text x="138.0" y="43.0" font-size="6" text-anchor="middle" fill="#fff" font-family="serif" font-weight="700">TUTOR</text><text x="138.0" y="30.0" font-size="9" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">ore 10.06</text><rect x="104" y="88" width="26" height="9" rx="3" fill="${R}"/><rect x="110" y="83" width="13" height="7" rx="2" fill="${R}"/><circle cx="110" cy="98" r="3" fill="${K}"/><circle cx="124" cy="98" r="3" fill="${K}"/><path d="M22.0 58.0 L138.0 58.0" fill="none" stroke="${A}" stroke-width="1.2" stroke-linejoin="round"/><path d="M22.0 55.0 L22.0 61.0" fill="none" stroke="${A}" stroke-width="1.2" stroke-linejoin="round"/><path d="M138.0 55.0 L138.0 61.0" fill="none" stroke="${A}" stroke-width="1.2" stroke-linejoin="round"/><text x="80.0" y="54.0" font-size="9" text-anchor="middle" fill="${A}" font-family="serif" font-weight="700">12 km</text><text x="70.0" y="72.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">12 km : 0,1 h</text><text x="70.0" y="83.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">= 120 km/h</text>`);
  /* La funzione di Weierstrass e un suo ingrandimento */
  I.weierstrass36 = s(`<rect width="160" height="120" fill="${C}"/><path d="M8.0 91.7 L8.1 90.7 L8.2 90.0 L8.4 89.5 L8.5 89.1 L8.6 89.3 L8.7 87.8 L8.8 86.8 L9.0 86.7 L9.1 86.7 L9.2 87.5 L9.3 86.7 L9.4 86.2 L9.6 86.5 L9.7 86.5 L9.8 86.8 L9.9 85.5 L10.0 84.1 L10.2 83.8 L10.3 83.1 L10.4 83.0 L10.5 81.7 L10.6 80.5 L10.8 81.1 L10.9 81.3 L11.0 82.0 L11.1 81.7 L11.2 81.3 L11.4 82.4 L11.5 82.8 L11.6 83.1 L11.7 82.5 L11.8 81.3 L12.0 81.7 L12.1 81.5 L12.2 81.3 L12.3 80.6 L12.4 79.6 L12.6 80.5 L12.7 81.0 L12.8 81.3 L12.9 81.4 L13.0 80.7 L13.2 81.8 L13.3 82.1 L13.4 81.6 L13.5 80.8 L13.6 79.2 L13.8 79.2 L13.9 78.8 L14.0 77.6 L14.1 76.6 L14.2 75.2 L14.4 75.6 L14.5 75.9 L14.6 75.3 L14.7 75.1 L14.8 74.2 L15.0 74.8 L15.1 75.1 L15.2 73.9 L15.3 73.1 L15.4 71.7 L15.6 71.6 L15.7 71.5 L15.8 70.2 L15.9 69.6 L16.0 68.9 L16.2 69.5 L16.3 70.6 L16.4 70.2 L16.5 70.6 L16.6 70.8 L16.8 71.7 L16.9 72.8 L17.0 72.1 L17.1 71.7 L17.2 71.5 L17.4 71.6 L17.5 72.3 L17.6 71.3 L17.7 71.0 L17.8 71.3 L18.0 72.0 L18.1 73.5 L18.2 73.2 L18.3 73.4 L18.4 74.1 L18.6 74.6 L18.7 75.6 L18.8 74.6 L18.9 73.7 L19.0 73.6 L19.2 73.1 L19.3 73.3 L19.4 72.0 L19.5 70.9 L19.6 71.3 L19.8 71.4 L19.9 72.1 L20.0 71.6 L20.1 71.0 L20.2 71.8 L20.4 71.9 L20.5 72.2 L20.6 71.2 L20.7 69.9 L20.8 70.0 L21.0 69.6 L21.1 69.4 L21.2 68.5 L21.3 67.5 L21.4 68.5 L21.6 69.0 L21.7 69.7 L21.8 69.9 L21.9 69.6 L22.0 71.0 L22.2 71.7 L22.3 72.0 L22.4 71.7 L22.5 70.7 L22.6 71.4 L22.8 71.5 L22.9 71.2 L23.0 70.9 L23.1 70.1 L23.2 71.2 L23.4 72.1 L23.5 72.3 L23.6 72.6 L23.7 72.1 L23.8 73.2 L24.0 73.8 L24.1 73.1 L24.2 72.5 L24.3 71.1 L24.4 71.0 L24.6 70.8 L24.7 69.4 L24.8 68.6 L24.9 67.4 L25.0 67.6 L25.2 68.1 L25.3 67.3 L25.4 67.0 L25.5 66.3 L25.6 66.6 L25.8 67.0 L25.9 65.5 L26.0 64.6 L26.1 63.3 L26.2 62.8 L26.4 62.8 L26.5 61.1 L26.6 60.3 L26.7 59.8 L26.8 60.0 L27.0 61.0 L27.1 60.3 L27.2 60.3 L27.3 60.6 L27.4 61.0 L27.6 61.9 L27.7 60.9 L27.8 60.1 L27.9 59.9 L28.0 59.6 L28.2 59.9 L28.3 58.7 L28.4 58.0 L28.5 58.3 L28.6 58.6 L28.8 59.6 L28.9 59.1 L29.0 58.8 L29.1 59.5 L29.2 59.6 L29.4 60.1 L29.5 58.9 L29.6 57.5 L29.7 57.3 L29.8 56.5 L30.0 56.2 L30.1 54.7 L30.2 53.3 L30.3 53.6 L30.4 53.5 L30.6 53.8 L30.7 53.2 L30.8 52.3 L30.9 53.0 L31.0 52.9 L31.2 52.7 L31.3 51.7 L31.4 50.1 L31.5 50.2 L31.6 49.7 L31.8 49.2 L31.9 48.4 L32.0 47.3 L32.1 48.2 L32.2 48.9 L32.4 49.2 L32.5 49.6 L32.6 49.3 L32.7 50.7 L32.8 51.6 L33.0 51.6 L33.1 51.5 L33.2 50.6 L33.3 51.4 L33.4 51.8 L33.6 51.4 L33.7 51.3 L33.8 50.9 L33.9 52.1 L34.0 53.4 L34.2 53.6 L34.3 54.2 L34.4 54.2 L34.5 55.4 L34.6 56.5 L34.8 55.9 L34.9 55.6 L35.0 54.7 L35.1 54.9 L35.2 55.2 L35.4 54.0 L35.5 53.6 L35.6 53.1 L35.7 53.7 L35.8 54.7 L36.0 54.2 L36.1 54.3 L36.2 54.4 L36.3 55.0 L36.4 55.9 L36.6 54.9 L36.7 54.3 L36.8 53.8 L36.9 53.7 L37.0 54.2 L37.2 53.1 L37.3 52.6 L37.4 53.0 L37.5 53.7 L37.6 55.2 L37.8 55.1 L37.9 55.4 L38.0 56.5 L38.1 57.3 L38.2 58.6 L38.4 58.1 L38.5 57.7 L38.6 58.2 L38.7 58.3 L38.8 59.0 L39.0 58.3 L39.1 57.9 L39.2 58.9 L39.3 59.6 L39.4 60.9 L39.6 60.9 L39.7 60.8 L39.8 62.1 L39.9 62.6 L40.0 63.1 L40.2 62.4 L40.3 61.1 L40.4 61.4 L40.5 60.9 L40.6 60.6 L40.8 59.6 L40.9 58.3 L41.0 58.9 L41.1 59.1 L41.2 59.3 L41.4 59.0 L41.5 58.1 L41.6 59.0 L41.7 59.2 L41.8 58.7 L42.0 57.9 L42.1 56.3 L42.2 56.5 L42.3 56.1 L42.4 55.3 L42.6 54.6 L42.7 53.5 L42.8 54.4 L42.9 55.1 L43.0 55.1 L43.2 55.4 L43.3 55.1 L43.4 56.3 L43.5 57.2 L43.6 56.7 L43.8 56.5 L43.9 55.6 L44.0 56.0 L44.1 56.4 L44.2 55.5 L44.4 55.3 L44.5 54.8 L44.6 55.7 L44.7 56.9 L44.8 56.6 L45.0 56.9 L45.1 56.9 L45.2 57.6 L45.3 58.5 L45.4 57.4 L45.6 56.7 L45.7 55.9 L45.8 55.5 L45.9 55.7 L46.0 54.1 L46.2 53.3 L46.3 52.8 L46.4 53.0 L46.5 53.9 L46.6 53.0 L46.8 52.7 L46.9 52.9 L47.0 53.1 L47.1 53.7 L47.2 52.4 L47.4 51.4 L47.5 51.1 L47.6 50.6 L47.7 50.9 L47.8 49.6 L48.0 48.9 L48.1 49.4 L48.2 49.9 L48.3 51.2 L48.4 51.1 L48.6 51.1 L48.7 52.4 L48.8 53.1 L48.9 54.1 L49.0 53.7 L49.2 53.0 L49.3 53.7 L49.4 53.8 L49.5 54.3 L49.6 53.9 L49.8 53.4 L49.9 54.7 L50.0 55.5 L50.1 56.6 L50.2 56.9 L50.4 56.8 L50.5 58.3 L50.6 59.0 L50.7 59.4 L50.8 58.9 L51.0 57.8 L51.1 58.3 L51.2 58.2 L51.3 57.7 L51.4 57.1 L51.6 56.1 L51.7 57.0 L51.8 57.6 L51.9 57.7 L52.0 57.8 L52.2 57.3 L52.3 58.3 L52.4 58.9 L52.5 58.4 L52.6 58.0 L52.8 56.8 L52.9 57.1 L53.0 57.3 L53.1 56.4 L53.2 56.1 L53.4 55.5 L53.5 56.6 L53.6 57.8 L53.7 57.8 L53.8 58.4 L54.0 58.6 L54.1 59.9 L54.2 61.1 L54.3 60.7 L54.4 60.6 L54.6 60.2 L54.7 60.6 L54.8 61.4 L54.9 60.5 L55.0 60.4 L55.2 60.4 L55.3 61.3 L55.4 62.7 L55.5 62.4 L55.6 62.8 L55.8 63.1 L55.9 63.8 L56.0 64.7 L56.1 63.6 L56.2 62.8 L56.4 62.3 L56.5 61.8 L56.6 61.9 L56.7 60.3 L56.8 59.3 L57.0 59.1 L57.1 59.0 L57.2 59.7 L57.3 58.8 L57.4 58.2 L57.6 58.5 L57.7 58.4 L57.8 58.7 L57.9 57.3 L58.0 55.8 L58.2 55.5 L58.3 54.7 L58.4 54.5 L58.5 53.1 L58.6 51.9 L58.8 52.4 L58.9 52.5 L59.0 53.2 L59.1 52.9 L59.2 52.4 L59.4 53.4 L59.5 53.7 L59.6 54.0 L59.7 53.3 L59.8 52.1 L60.0 52.4 L60.1 52.1 L60.2 51.9 L60.3 51.1 L60.4 50.1 L60.6 51.0 L60.7 51.4 L60.8 51.7 L60.9 51.7 L61.0 51.0 L61.2 52.0 L61.3 52.2 L61.4 51.7 L61.5 50.9 L61.6 49.2 L61.8 49.2 L61.9 48.7 L62.0 47.4 L62.1 46.5 L62.2 45.0 L62.4 45.4 L62.5 45.7 L62.6 45.0 L62.7 44.7 L62.8 43.9 L63.0 44.4 L63.1 44.6 L63.2 43.4 L63.3 42.6 L63.4 41.2 L63.6 41.0 L63.7 40.9 L63.8 39.5 L63.9 38.9 L64.0 38.2 L64.2 38.8 L64.3 39.9 L64.4 39.4 L64.5 39.7 L64.6 39.9 L64.8 40.8 L64.9 41.9 L65.0 41.1 L65.1 40.8 L65.2 40.5 L65.4 40.6 L65.5 41.3 L65.6 40.3 L65.7 40.0 L65.8 40.3 L66.0 41.0 L66.1 42.4 L66.2 42.1 L66.3 42.3 L66.4 43.0 L66.6 43.5 L66.7 44.5 L66.8 43.5 L66.9 42.6 L67.0 42.4 L67.2 42.0 L67.3 42.1 L67.4 40.8 L67.5 39.8 L67.6 40.1 L67.8 40.2 L67.9 41.0 L68.0 40.4 L68.1 39.9 L68.2 40.6 L68.4 40.7 L68.5 41.1 L68.6 40.0 L68.7 38.7 L68.8 38.9 L69.0 38.4 L69.1 38.3 L69.2 37.4 L69.3 36.4 L69.4 37.4 L69.6 37.9 L69.7 38.6 L69.8 38.8 L69.9 38.5 L70.0 40.0 L70.2 40.7 L70.3 41.0 L70.4 40.7 L70.5 39.7 L70.6 40.4 L70.8 40.5 L70.9 40.3 L71.0 39.9 L71.1 39.2 L71.2 40.3 L71.4 41.2 L71.5 41.4 L71.6 41.8 L71.7 41.4 L71.8 42.5 L72.0 43.1 L72.1 42.4 L72.2 41.8 L72.3 40.5 L72.4 40.4 L72.6 40.3 L72.7 38.9 L72.8 38.1 L72.9 36.9 L73.0 37.2 L73.2 37.8 L73.3 36.9 L73.4 36.7 L73.5 36.1 L73.6 36.4 L73.8 36.8 L73.9 35.4 L74.0 34.4 L74.1 33.2 L74.2 32.8 L74.4 32.8 L74.5 31.2 L74.6 30.4 L74.7 29.9 L74.8 30.2 L75.0 31.3 L75.1 30.6 L75.2 30.7 L75.3 31.0 L75.4 31.5 L75.6 32.4 L75.7 31.4 L75.8 30.7 L75.9 30.5 L76.0 30.3 L76.2 30.7 L76.3 29.5 L76.4 28.9 L76.5 29.2 L76.6 29.6 L76.8 30.7 L76.9 30.3 L77.0 30.0 L77.1 30.7 L77.2 30.9 L77.4 31.5 L77.5 30.3 L77.6 29.0 L77.7 28.9 L77.8 28.2 L78.0 27.9 L78.1 26.5 L78.2 25.2 L78.3 25.5 L78.4 25.5 L78.6 25.8 L78.7 25.3 L78.8 24.5 L78.9 25.3 L79.0 25.3 L79.2 25.2 L79.3 24.2 L79.4 22.7 L79.5 22.9 L79.6 22.5 L79.8 22.0 L79.9 21.3 L80.0 20.3 L80.1 21.3 L80.2 22.0 L80.4 22.5 L80.5 22.9 L80.6 22.7 L80.7 24.2 L80.8 25.2 L81.0 25.3 L81.1 25.3 L81.2 24.5 L81.3 25.3 L81.4 25.8 L81.6 25.5 L81.7 25.5 L81.8 25.2 L81.9 26.5 L82.0 27.9 L82.2 28.2 L82.3 28.9 L82.4 29.0 L82.5 30.3 L82.6 31.5 L82.8 30.9 L82.9 30.7 L83.0 30.0 L83.1 30.3 L83.2 30.7 L83.4 29.6 L83.5 29.2 L83.6 28.9 L83.7 29.5 L83.8 30.7 L84.0 30.3 L84.1 30.5 L84.2 30.7 L84.3 31.4 L84.4 32.4 L84.6 31.5 L84.7 31.0 L84.8 30.7 L84.9 30.6 L85.0 31.3 L85.2 30.2 L85.3 29.9 L85.4 30.4 L85.5 31.2 L85.6 32.8 L85.8 32.8 L85.9 33.2 L86.0 34.4 L86.1 35.4 L86.2 36.8 L86.4 36.4 L86.5 36.1 L86.6 36.7 L86.7 36.9 L86.8 37.8 L87.0 37.2 L87.1 36.9 L87.2 38.1 L87.3 38.9 L87.4 40.3 L87.6 40.4 L87.7 40.5 L87.8 41.8 L87.9 42.4 L88.0 43.1 L88.2 42.5 L88.3 41.4 L88.4 41.8 L88.5 41.4 L88.6 41.2 L88.8 40.3 L88.9 39.2 L89.0 39.9 L89.1 40.3 L89.2 40.5 L89.4 40.4 L89.5 39.7 L89.6 40.7 L89.7 41.0 L89.8 40.7 L90.0 40.0 L90.1 38.5 L90.2 38.8 L90.3 38.6 L90.4 37.9 L90.6 37.4 L90.7 36.4 L90.8 37.4 L90.9 38.3 L91.0 38.4 L91.2 38.9 L91.3 38.7 L91.4 40.0 L91.5 41.1 L91.6 40.7 L91.8 40.6 L91.9 39.9 L92.0 40.4 L92.1 41.0 L92.2 40.2 L92.4 40.1 L92.5 39.8 L92.6 40.8 L92.7 42.1 L92.8 42.0 L93.0 42.4 L93.1 42.6 L93.2 43.5 L93.3 44.5 L93.4 43.5 L93.6 43.0 L93.7 42.3 L93.8 42.1 L93.9 42.4 L94.0 41.0 L94.2 40.3 L94.3 40.0 L94.4 40.3 L94.5 41.3 L94.6 40.6 L94.8 40.5 L94.9 40.8 L95.0 41.1 L95.1 41.9 L95.2 40.8 L95.4 39.9 L95.5 39.7 L95.6 39.4 L95.7 39.9 L95.8 38.8 L96.0 38.2 L96.1 38.9 L96.2 39.5 L96.3 40.9 L96.4 41.0 L96.6 41.2 L96.7 42.6 L96.8 43.4 L96.9 44.6 L97.0 44.4 L97.2 43.9 L97.3 44.7 L97.4 45.0 L97.5 45.7 L97.6 45.4 L97.8 45.0 L97.9 46.5 L98.0 47.4 L98.1 48.7 L98.2 49.2 L98.4 49.2 L98.5 50.9 L98.6 51.7 L98.7 52.2 L98.8 52.0 L99.0 51.0 L99.1 51.7 L99.2 51.7 L99.3 51.4 L99.4 51.0 L99.6 50.1 L99.7 51.1 L99.8 51.9 L99.9 52.1 L100.0 52.4 L100.2 52.1 L100.3 53.3 L100.4 54.0 L100.5 53.7 L100.6 53.4 L100.8 52.4 L100.9 52.9 L101.0 53.2 L101.1 52.5 L101.2 52.4 L101.4 51.9 L101.5 53.1 L101.6 54.5 L101.7 54.7 L101.8 55.5 L102.0 55.8 L102.1 57.3 L102.2 58.7 L102.3 58.4 L102.4 58.5 L102.6 58.2 L102.7 58.8 L102.8 59.7 L102.9 59.0 L103.0 59.1 L103.2 59.3 L103.3 60.3 L103.4 61.9 L103.5 61.8 L103.6 62.3 L103.8 62.8 L103.9 63.6 L104.0 64.7 L104.1 63.8 L104.2 63.1 L104.4 62.8 L104.5 62.4 L104.6 62.7 L104.7 61.3 L104.8 60.4 L105.0 60.4 L105.1 60.5 L105.2 61.4 L105.3 60.6 L105.4 60.2 L105.6 60.6 L105.7 60.7 L105.8 61.1 L105.9 59.9 L106.0 58.6 L106.2 58.4 L106.3 57.8 L106.4 57.8 L106.5 56.6 L106.6 55.5 L106.8 56.1 L106.9 56.4 L107.0 57.3 L107.1 57.1 L107.2 56.8 L107.4 58.0 L107.5 58.4 L107.6 58.9 L107.7 58.3 L107.8 57.3 L108.0 57.8 L108.1 57.7 L108.2 57.6 L108.3 57.0 L108.4 56.1 L108.6 57.1 L108.7 57.7 L108.8 58.2 L108.9 58.3 L109.0 57.8 L109.2 58.9 L109.3 59.4 L109.4 59.0 L109.5 58.3 L109.6 56.8 L109.8 56.9 L109.9 56.6 L110.0 55.5 L110.1 54.7 L110.2 53.4 L110.4 53.9 L110.5 54.3 L110.6 53.8 L110.7 53.7 L110.8 53.0 L111.0 53.7 L111.1 54.1 L111.2 53.1 L111.3 52.4 L111.4 51.1 L111.6 51.1 L111.7 51.2 L111.8 49.9 L111.9 49.4 L112.0 48.9 L112.2 49.6 L112.3 50.9 L112.4 50.6 L112.5 51.1 L112.6 51.4 L112.8 52.4 L112.9 53.7 L113.0 53.1 L113.1 52.9 L113.2 52.7 L113.4 53.0 L113.5 53.9 L113.6 53.0 L113.7 52.8 L113.8 53.3 L114.0 54.1 L114.1 55.7 L114.2 55.5 L114.3 55.9 L114.4 56.7 L114.6 57.4 L114.7 58.5 L114.8 57.6 L114.9 56.9 L115.0 56.9 L115.2 56.6 L115.3 56.9 L115.4 55.7 L115.5 54.8 L115.6 55.3 L115.8 55.5 L115.9 56.4 L116.0 56.0 L116.1 55.6 L116.2 56.5 L116.4 56.7 L116.5 57.2 L116.6 56.3 L116.7 55.1 L116.8 55.4 L117.0 55.1 L117.1 55.1 L117.2 54.4 L117.3 53.5 L117.4 54.6 L117.6 55.3 L117.7 56.1 L117.8 56.5 L117.9 56.3 L118.0 57.9 L118.2 58.7 L118.3 59.2 L118.4 59.0 L118.5 58.1 L118.6 59.0 L118.8 59.3 L118.9 59.1 L119.0 58.9 L119.1 58.3 L119.2 59.6 L119.4 60.6 L119.5 60.9 L119.6 61.4 L119.7 61.1 L119.8 62.4 L120.0 63.1 L120.1 62.6 L120.2 62.1 L120.3 60.8 L120.4 60.9 L120.6 60.9 L120.7 59.6 L120.8 58.9 L120.9 57.9 L121.0 58.3 L121.2 59.0 L121.3 58.3 L121.4 58.2 L121.5 57.7 L121.6 58.1 L121.8 58.6 L121.9 57.3 L122.0 56.5 L122.1 55.4 L122.2 55.1 L122.4 55.2 L122.5 53.7 L122.6 53.0 L122.7 52.6 L122.8 53.1 L123.0 54.2 L123.1 53.7 L123.2 53.8 L123.3 54.3 L123.4 54.9 L123.6 55.9 L123.7 55.0 L123.8 54.4 L123.9 54.3 L124.0 54.2 L124.2 54.7 L124.3 53.7 L124.4 53.1 L124.5 53.6 L124.6 54.0 L124.8 55.2 L124.9 54.9 L125.0 54.7 L125.1 55.6 L125.2 55.9 L125.4 56.5 L125.5 55.4 L125.6 54.2 L125.7 54.2 L125.8 53.6 L126.0 53.4 L126.1 52.1 L126.2 50.9 L126.3 51.3 L126.4 51.4 L126.6 51.8 L126.7 51.4 L126.8 50.6 L126.9 51.5 L127.0 51.6 L127.2 51.6 L127.3 50.7 L127.4 49.3 L127.5 49.6 L127.6 49.2 L127.8 48.9 L127.9 48.2 L128.0 47.3 L128.1 48.4 L128.2 49.2 L128.4 49.7 L128.5 50.2 L128.6 50.1 L128.7 51.7 L128.8 52.7 L129.0 52.9 L129.1 53.0 L129.2 52.3 L129.3 53.2 L129.4 53.8 L129.6 53.5 L129.7 53.6 L129.8 53.3 L129.9 54.7 L130.0 56.2 L130.2 56.5 L130.3 57.3 L130.4 57.5 L130.5 58.9 L130.6 60.1 L130.8 59.6 L130.9 59.5 L131.0 58.8 L131.1 59.1 L131.2 59.6 L131.4 58.6 L131.5 58.3 L131.6 58.0 L131.7 58.7 L131.8 59.9 L132.0 59.6 L132.1 59.9 L132.2 60.1 L132.3 60.9 L132.4 61.9 L132.6 61.0 L132.7 60.6 L132.8 60.3 L132.9 60.3 L133.0 61.0 L133.2 60.0 L133.3 59.8 L133.4 60.3 L133.5 61.1 L133.6 62.8 L133.8 62.8 L133.9 63.3 L134.0 64.6 L134.1 65.5 L134.2 67.0 L134.4 66.6 L134.5 66.3 L134.6 67.0 L134.7 67.3 L134.8 68.1 L135.0 67.6 L135.1 67.4 L135.2 68.6 L135.3 69.4 L135.4 70.8 L135.6 71.0 L135.7 71.1 L135.8 72.5 L135.9 73.1 L136.0 73.8 L136.2 73.2 L136.3 72.1 L136.4 72.6 L136.5 72.3 L136.6 72.1 L136.8 71.2 L136.9 70.1 L137.0 70.9 L137.1 71.2 L137.2 71.5 L137.4 71.4 L137.5 70.7 L137.6 71.7 L137.7 72.0 L137.8 71.7 L138.0 71.0 L138.1 69.6 L138.2 69.9 L138.3 69.7 L138.4 69.0 L138.6 68.5 L138.7 67.5 L138.8 68.5 L138.9 69.4 L139.0 69.6 L139.2 70.0 L139.3 69.9 L139.4 71.2 L139.5 72.2 L139.6 71.9 L139.8 71.8 L139.9 71.0 L140.0 71.6 L140.1 72.1 L140.2 71.4 L140.4 71.3 L140.5 70.9 L140.6 72.0 L140.7 73.3 L140.8 73.1 L141.0 73.6 L141.1 73.7 L141.2 74.6 L141.3 75.6 L141.4 74.6 L141.6 74.1 L141.7 73.4 L141.8 73.2 L141.9 73.5 L142.0 72.0 L142.2 71.3 L142.3 71.0 L142.4 71.3 L142.5 72.3 L142.6 71.6 L142.8 71.5 L142.9 71.7 L143.0 72.1 L143.1 72.8 L143.2 71.7 L143.4 70.8 L143.5 70.6 L143.6 70.2 L143.7 70.6 L143.8 69.5 L144.0 68.9 L144.1 69.6 L144.2 70.2 L144.3 71.5 L144.4 71.6 L144.6 71.7 L144.7 73.1 L144.8 73.9 L144.9 75.1 L145.0 74.8 L145.2 74.2 L145.3 75.1 L145.4 75.3 L145.5 75.9 L145.6 75.6 L145.8 75.2 L145.9 76.6 L146.0 77.6 L146.1 78.8 L146.2 79.2 L146.4 79.2 L146.5 80.8 L146.6 81.6 L146.7 82.1 L146.8 81.8 L147.0 80.7 L147.1 81.4 L147.2 81.3 L147.3 81.0 L147.4 80.5 L147.6 79.6 L147.7 80.6 L147.8 81.3 L147.9 81.5 L148.0 81.7 L148.2 81.3 L148.3 82.5 L148.4 83.1 L148.5 82.8 L148.6 82.4 L148.8 81.3 L148.9 81.7 L149.0 82.0 L149.1 81.3 L149.2 81.1 L149.4 80.5 L149.5 81.7 L149.6 83.0 L149.7 83.1 L149.8 83.8 L150.0 84.1 L150.1 85.5 L150.2 86.8 L150.3 86.5 L150.4 86.5 L150.6 86.2 L150.7 86.7 L150.8 87.5 L150.9 86.7 L151.0 86.7 L151.2 86.8 L151.3 87.8 L151.4 89.3 L151.5 89.1 L151.6 89.5 L151.8 90.0 L151.9 90.7 L152.0 91.7" fill="none" stroke="${B}" stroke-width="0.6" stroke-linejoin="round"/><rect x="70" y="20" width="20" height="26" fill="none" stroke="${R}" stroke-width="0.8"/><rect x="28" y="80" width="104" height="36" fill="#fff" stroke="${R}" stroke-width="0.8"/><path d="M30.0 93.2 L30.1 93.1 L30.2 93.1 L30.3 93.0 L30.4 93.0 L30.6 93.0 L30.7 93.0 L30.8 92.9 L30.9 92.8 L31.0 92.6 L31.1 92.5 L31.2 92.4 L31.3 92.3 L31.4 92.2 L31.6 92.2 L31.7 92.3 L31.8 92.3 L31.9 92.4 L32.0 92.4 L32.1 92.3 L32.2 92.3 L32.3 92.2 L32.4 92.1 L32.6 92.0 L32.7 92.0 L32.8 92.0 L32.9 92.1 L33.0 92.1 L33.1 92.1 L33.2 92.1 L33.3 92.0 L33.4 91.9 L33.6 91.8 L33.7 91.6 L33.8 91.5 L33.9 91.3 L34.0 91.3 L34.1 91.2 L34.2 91.2 L34.3 91.2 L34.4 91.1 L34.6 91.0 L34.7 90.9 L34.8 90.7 L34.9 90.6 L35.0 90.5 L35.1 90.4 L35.2 90.4 L35.3 90.5 L35.4 90.5 L35.6 90.6 L35.7 90.7 L35.8 90.7 L35.9 90.7 L36.0 90.6 L36.1 90.6 L36.2 90.6 L36.3 90.6 L36.4 90.6 L36.6 90.7 L36.7 90.8 L36.8 90.9 L36.9 90.9 L37.0 90.9 L37.1 90.9 L37.2 90.8 L37.3 90.7 L37.4 90.6 L37.6 90.5 L37.7 90.4 L37.8 90.4 L37.9 90.4 L38.0 90.4 L38.1 90.4 L38.2 90.4 L38.3 90.3 L38.4 90.2 L38.6 90.1 L38.7 90.0 L38.8 90.0 L38.9 89.9 L39.0 90.0 L39.1 90.1 L39.2 90.1 L39.3 90.2 L39.4 90.3 L39.6 90.3 L39.7 90.3 L39.8 90.2 L39.9 90.2 L40.0 90.2 L40.1 90.2 L40.2 90.2 L40.3 90.3 L40.4 90.3 L40.6 90.4 L40.7 90.4 L40.8 90.4 L40.9 90.3 L41.0 90.1 L41.1 90.0 L41.2 89.8 L41.3 89.7 L41.4 89.6 L41.6 89.6 L41.7 89.6 L41.8 89.5 L41.9 89.5 L42.0 89.4 L42.1 89.2 L42.2 89.1 L42.3 88.9 L42.4 88.8 L42.6 88.7 L42.7 88.6 L42.8 88.6 L42.9 88.6 L43.0 88.7 L43.1 88.7 L43.2 88.7 L43.3 88.6 L43.4 88.5 L43.6 88.5 L43.7 88.4 L43.8 88.3 L43.9 88.3 L44.0 88.3 L44.1 88.3 L44.2 88.4 L44.3 88.4 L44.4 88.4 L44.6 88.3 L44.7 88.2 L44.8 88.0 L44.9 87.9 L45.0 87.7 L45.1 87.6 L45.2 87.5 L45.3 87.5 L45.4 87.5 L45.6 87.5 L45.7 87.4 L45.8 87.3 L45.9 87.2 L46.0 87.1 L46.1 87.0 L46.2 86.9 L46.3 86.8 L46.4 86.8 L46.6 86.9 L46.7 87.0 L46.8 87.1 L46.9 87.1 L47.0 87.2 L47.1 87.2 L47.2 87.2 L47.3 87.1 L47.4 87.1 L47.6 87.1 L47.7 87.2 L47.8 87.3 L47.9 87.4 L48.0 87.5 L48.1 87.6 L48.2 87.6 L48.3 87.6 L48.4 87.6 L48.6 87.5 L48.7 87.4 L48.8 87.3 L48.9 87.3 L49.0 87.3 L49.1 87.4 L49.2 87.4 L49.3 87.5 L49.4 87.5 L49.6 87.4 L49.7 87.4 L49.8 87.3 L49.9 87.2 L50.0 87.2 L50.1 87.2 L50.2 87.3 L50.3 87.4 L50.4 87.5 L50.6 87.6 L50.7 87.7 L50.8 87.7 L50.9 87.8 L51.0 87.8 L51.1 87.7 L51.2 87.7 L51.3 87.8 L51.4 87.9 L51.6 88.0 L51.7 88.1 L51.8 88.2 L51.9 88.2 L52.0 88.2 L52.1 88.2 L52.2 88.1 L52.3 87.9 L52.4 87.8 L52.6 87.8 L52.7 87.7 L52.8 87.7 L52.9 87.7 L53.0 87.7 L53.1 87.7 L53.2 87.6 L53.3 87.5 L53.4 87.4 L53.6 87.3 L53.7 87.2 L53.8 87.1 L53.9 87.1 L54.0 87.1 L54.1 87.2 L54.2 87.2 L54.3 87.3 L54.4 87.3 L54.6 87.3 L54.7 87.3 L54.8 87.2 L54.9 87.2 L55.0 87.1 L55.1 87.2 L55.2 87.2 L55.3 87.3 L55.4 87.3 L55.6 87.4 L55.7 87.4 L55.8 87.3 L55.9 87.3 L56.0 87.1 L56.1 87.0 L56.2 86.9 L56.3 86.8 L56.4 86.8 L56.6 86.8 L56.7 86.8 L56.8 86.8 L56.9 86.8 L57.0 86.7 L57.1 86.6 L57.2 86.5 L57.3 86.4 L57.4 86.3 L57.6 86.3 L57.7 86.3 L57.8 86.4 L57.9 86.5 L58.0 86.6 L58.1 86.7 L58.2 86.7 L58.3 86.8 L58.4 86.8 L58.6 86.8 L58.7 86.8 L58.8 86.8 L58.9 86.9 L59.0 87.0 L59.1 87.1 L59.2 87.2 L59.3 87.3 L59.4 87.4 L59.6 87.3 L59.7 87.3 L59.8 87.2 L59.9 87.1 L60.0 87.1 L60.1 87.1 L60.2 87.1 L60.3 87.1 L60.4 87.2 L60.6 87.2 L60.7 87.2 L60.8 87.2 L60.9 87.1 L61.0 87.0 L61.1 87.0 L61.2 86.9 L61.3 86.9 L61.4 87.0 L61.6 87.1 L61.7 87.2 L61.8 87.3 L61.9 87.4 L62.0 87.5 L62.1 87.5 L62.2 87.5 L62.3 87.4 L62.4 87.4 L62.6 87.5 L62.7 87.5 L62.8 87.6 L62.9 87.7 L63.0 87.8 L63.1 87.8 L63.2 87.8 L63.3 87.7 L63.4 87.6 L63.6 87.5 L63.7 87.4 L63.8 87.3 L63.9 87.2 L64.0 87.2 L64.1 87.2 L64.2 87.1 L64.3 87.1 L64.4 87.0 L64.6 86.9 L64.7 86.7 L64.8 86.6 L64.9 86.5 L65.0 86.4 L65.1 86.3 L65.2 86.3 L65.3 86.3 L65.4 86.4 L65.6 86.4 L65.7 86.4 L65.8 86.4 L65.9 86.3 L66.0 86.2 L66.1 86.2 L66.2 86.1 L66.3 86.1 L66.4 86.1 L66.6 86.1 L66.7 86.2 L66.8 86.2 L66.9 86.2 L67.0 86.1 L67.1 86.0 L67.2 85.8 L67.3 85.6 L67.4 85.5 L67.6 85.4 L67.7 85.3 L67.8 85.3 L67.9 85.3 L68.0 85.2 L68.1 85.2 L68.2 85.1 L68.3 85.0 L68.4 84.8 L68.6 84.7 L68.7 84.6 L68.8 84.5 L68.9 84.5 L69.0 84.5 L69.1 84.6 L69.2 84.7 L69.3 84.8 L69.4 84.8 L69.6 84.8 L69.7 84.7 L69.8 84.7 L69.9 84.7 L70.0 84.7 L70.1 84.7 L70.2 84.8 L70.3 84.9 L70.4 85.0 L70.6 85.0 L70.7 85.1 L70.8 85.0 L70.9 84.9 L71.0 84.8 L71.1 84.7 L71.2 84.7 L71.3 84.6 L71.4 84.6 L71.6 84.6 L71.7 84.7 L71.8 84.7 L71.9 84.6 L72.0 84.6 L72.1 84.5 L72.2 84.4 L72.3 84.3 L72.4 84.2 L72.6 84.2 L72.7 84.3 L72.8 84.3 L72.9 84.4 L73.0 84.5 L73.1 84.6 L73.2 84.6 L73.3 84.6 L73.4 84.6 L73.6 84.6 L73.7 84.5 L73.8 84.5 L73.9 84.6 L74.0 84.7 L74.1 84.8 L74.2 84.8 L74.3 84.9 L74.4 84.8 L74.6 84.7 L74.7 84.6 L74.8 84.5 L74.9 84.4 L75.0 84.3 L75.1 84.2 L75.2 84.2 L75.3 84.1 L75.4 84.1 L75.6 84.1 L75.7 84.0 L75.8 83.9 L75.9 83.7 L76.0 83.6 L76.1 83.4 L76.2 83.3 L76.3 83.3 L76.4 83.3 L76.6 83.4 L76.7 83.4 L76.8 83.5 L76.9 83.5 L77.0 83.4 L77.1 83.4 L77.2 83.3 L77.3 83.2 L77.4 83.2 L77.6 83.2 L77.7 83.2 L77.8 83.3 L77.9 83.3 L78.0 83.4 L78.1 83.4 L78.2 83.3 L78.3 83.2 L78.4 83.1 L78.6 82.9 L78.7 82.8 L78.8 82.7 L78.9 82.7 L79.0 82.7 L79.1 82.7 L79.2 82.7 L79.3 82.6 L79.4 82.6 L79.6 82.5 L79.7 82.4 L79.8 82.2 L79.9 82.2 L80.0 82.1 L80.1 82.2 L80.2 82.2 L80.3 82.4 L80.4 82.5 L80.6 82.6 L80.7 82.6 L80.8 82.7 L80.9 82.7 L81.0 82.7 L81.1 82.7 L81.2 82.7 L81.3 82.8 L81.4 82.9 L81.6 83.1 L81.7 83.2 L81.8 83.3 L81.9 83.4 L82.0 83.4 L82.1 83.3 L82.2 83.3 L82.3 83.2 L82.4 83.2 L82.6 83.2 L82.7 83.2 L82.8 83.3 L82.9 83.4 L83.0 83.4 L83.1 83.5 L83.2 83.5 L83.3 83.4 L83.4 83.4 L83.6 83.3 L83.7 83.3 L83.8 83.3 L83.9 83.4 L84.0 83.6 L84.1 83.7 L84.2 83.9 L84.3 84.0 L84.4 84.1 L84.6 84.1 L84.7 84.1 L84.8 84.2 L84.9 84.2 L85.0 84.3 L85.1 84.4 L85.2 84.5 L85.3 84.6 L85.4 84.7 L85.6 84.8 L85.7 84.9 L85.8 84.8 L85.9 84.8 L86.0 84.7 L86.1 84.6 L86.2 84.5 L86.3 84.5 L86.4 84.6 L86.6 84.6 L86.7 84.6 L86.8 84.6 L86.9 84.6 L87.0 84.5 L87.1 84.4 L87.2 84.3 L87.3 84.3 L87.4 84.2 L87.6 84.2 L87.7 84.3 L87.8 84.4 L87.9 84.5 L88.0 84.6 L88.1 84.6 L88.2 84.7 L88.3 84.7 L88.4 84.6 L88.6 84.6 L88.7 84.6 L88.8 84.7 L88.9 84.7 L89.0 84.8 L89.1 84.9 L89.2 85.0 L89.3 85.1 L89.4 85.0 L89.6 85.0 L89.7 84.9 L89.8 84.8 L89.9 84.7 L90.0 84.7 L90.1 84.7 L90.2 84.7 L90.3 84.7 L90.4 84.8 L90.6 84.8 L90.7 84.8 L90.8 84.7 L90.9 84.6 L91.0 84.5 L91.1 84.5 L91.2 84.5 L91.3 84.6 L91.4 84.7 L91.6 84.8 L91.7 85.0 L91.8 85.1 L91.9 85.2 L92.0 85.2 L92.1 85.3 L92.2 85.3 L92.3 85.3 L92.4 85.4 L92.6 85.5 L92.7 85.6 L92.8 85.8 L92.9 86.0 L93.0 86.1 L93.1 86.2 L93.2 86.2 L93.3 86.2 L93.4 86.1 L93.6 86.1 L93.7 86.1 L93.8 86.1 L93.9 86.2 L94.0 86.2 L94.1 86.3 L94.2 86.4 L94.3 86.4 L94.4 86.4 L94.6 86.4 L94.7 86.3 L94.8 86.3 L94.9 86.3 L95.0 86.4 L95.1 86.5 L95.2 86.6 L95.3 86.7 L95.4 86.9 L95.6 87.0 L95.7 87.1 L95.8 87.1 L95.9 87.2 L96.0 87.2 L96.1 87.2 L96.2 87.3 L96.3 87.4 L96.4 87.5 L96.6 87.6 L96.7 87.7 L96.8 87.8 L96.9 87.8 L97.0 87.8 L97.1 87.7 L97.2 87.6 L97.3 87.5 L97.4 87.5 L97.6 87.4 L97.7 87.4 L97.8 87.5 L97.9 87.5 L98.0 87.5 L98.1 87.4 L98.2 87.3 L98.3 87.2 L98.4 87.1 L98.6 87.0 L98.7 86.9 L98.8 86.9 L98.9 87.0 L99.0 87.0 L99.1 87.1 L99.2 87.2 L99.3 87.2 L99.4 87.2 L99.6 87.2 L99.7 87.1 L99.8 87.1 L99.9 87.1 L100.0 87.1 L100.1 87.1 L100.2 87.2 L100.3 87.3 L100.4 87.3 L100.6 87.4 L100.7 87.3 L100.8 87.2 L100.9 87.1 L101.0 87.0 L101.1 86.9 L101.2 86.8 L101.3 86.8 L101.4 86.8 L101.6 86.8 L101.7 86.8 L101.8 86.7 L101.9 86.7 L102.0 86.6 L102.1 86.5 L102.2 86.4 L102.3 86.3 L102.4 86.3 L102.6 86.3 L102.7 86.4 L102.8 86.5 L102.9 86.6 L103.0 86.7 L103.1 86.8 L103.2 86.8 L103.3 86.8 L103.4 86.8 L103.6 86.8 L103.7 86.8 L103.8 86.9 L103.9 87.0 L104.0 87.1 L104.1 87.3 L104.2 87.3 L104.3 87.4 L104.4 87.4 L104.6 87.3 L104.7 87.3 L104.8 87.2 L104.9 87.2 L105.0 87.1 L105.1 87.2 L105.2 87.2 L105.3 87.3 L105.4 87.3 L105.6 87.3 L105.7 87.3 L105.8 87.2 L105.9 87.2 L106.0 87.1 L106.1 87.1 L106.2 87.1 L106.3 87.2 L106.4 87.3 L106.6 87.4 L106.7 87.5 L106.8 87.6 L106.9 87.7 L107.0 87.7 L107.1 87.7 L107.2 87.7 L107.3 87.7 L107.4 87.8 L107.6 87.8 L107.7 87.9 L107.8 88.1 L107.9 88.2 L108.0 88.2 L108.1 88.2 L108.2 88.2 L108.3 88.1 L108.4 88.0 L108.6 87.9 L108.7 87.8 L108.8 87.7 L108.9 87.7 L109.0 87.8 L109.1 87.8 L109.2 87.7 L109.3 87.7 L109.4 87.6 L109.6 87.5 L109.7 87.4 L109.8 87.3 L109.9 87.2 L110.0 87.2 L110.1 87.2 L110.2 87.3 L110.3 87.4 L110.4 87.4 L110.6 87.5 L110.7 87.5 L110.8 87.4 L110.9 87.4 L111.0 87.3 L111.1 87.3 L111.2 87.3 L111.3 87.4 L111.4 87.5 L111.6 87.6 L111.7 87.6 L111.8 87.6 L111.9 87.6 L112.0 87.5 L112.1 87.4 L112.2 87.3 L112.3 87.2 L112.4 87.1 L112.6 87.1 L112.7 87.1 L112.8 87.2 L112.9 87.2 L113.0 87.2 L113.1 87.1 L113.2 87.1 L113.3 87.0 L113.4 86.9 L113.6 86.8 L113.7 86.8 L113.8 86.9 L113.9 87.0 L114.0 87.1 L114.1 87.2 L114.2 87.3 L114.3 87.4 L114.4 87.5 L114.6 87.5 L114.7 87.5 L114.8 87.5 L114.9 87.6 L115.0 87.7 L115.1 87.9 L115.2 88.0 L115.3 88.2 L115.4 88.3 L115.6 88.4 L115.7 88.4 L115.8 88.4 L115.9 88.3 L116.0 88.3 L116.1 88.3 L116.2 88.3 L116.3 88.4 L116.4 88.5 L116.6 88.5 L116.7 88.6 L116.8 88.7 L116.9 88.7 L117.0 88.7 L117.1 88.6 L117.2 88.6 L117.3 88.6 L117.4 88.7 L117.6 88.8 L117.7 88.9 L117.8 89.1 L117.9 89.2 L118.0 89.4 L118.1 89.5 L118.2 89.5 L118.3 89.6 L118.4 89.6 L118.6 89.6 L118.7 89.7 L118.8 89.8 L118.9 90.0 L119.0 90.1 L119.1 90.3 L119.2 90.4 L119.3 90.4 L119.4 90.4 L119.6 90.3 L119.7 90.3 L119.8 90.2 L119.9 90.2 L120.0 90.2 L120.1 90.2 L120.2 90.2 L120.3 90.3 L120.4 90.3 L120.6 90.3 L120.7 90.2 L120.8 90.1 L120.9 90.1 L121.0 90.0 L121.1 89.9 L121.2 90.0 L121.3 90.0 L121.4 90.1 L121.6 90.2 L121.7 90.3 L121.8 90.4 L121.9 90.4 L122.0 90.4 L122.1 90.4 L122.2 90.4 L122.3 90.4 L122.4 90.5 L122.6 90.6 L122.7 90.7 L122.8 90.8 L122.9 90.9 L123.0 90.9 L123.1 90.9 L123.2 90.9 L123.3 90.8 L123.4 90.7 L123.6 90.6 L123.7 90.6 L123.8 90.6 L123.9 90.6 L124.0 90.6 L124.1 90.7 L124.2 90.7 L124.3 90.7 L124.4 90.6 L124.6 90.5 L124.7 90.5 L124.8 90.4 L124.9 90.4 L125.0 90.5 L125.1 90.6 L125.2 90.7 L125.3 90.9 L125.4 91.0 L125.6 91.1 L125.7 91.2 L125.8 91.2 L125.9 91.2 L126.0 91.3 L126.1 91.3 L126.2 91.5 L126.3 91.6 L126.4 91.8 L126.6 91.9 L126.7 92.0 L126.8 92.1 L126.9 92.1 L127.0 92.1 L127.1 92.1 L127.2 92.0 L127.3 92.0 L127.4 92.0 L127.6 92.1 L127.7 92.2 L127.8 92.3 L127.9 92.3 L128.0 92.4 L128.1 92.4 L128.2 92.3 L128.3 92.3 L128.4 92.2 L128.6 92.2 L128.7 92.3 L128.8 92.4 L128.9 92.5 L129.0 92.6 L129.1 92.8 L129.2 92.9 L129.3 93.0 L129.4 93.0 L129.6 93.0 L129.7 93.0 L129.8 93.1 L129.9 93.1 L130.0 93.2" fill="none" stroke="${B}" stroke-width="0.5" stroke-linejoin="round"/><line x1="80.0" y1="46.0" x2="80.0" y2="80.0" stroke="${R}" stroke-width="0.6" stroke-dasharray="2 2"/><text x="150.0" y="112.0" font-size="9" text-anchor="middle" fill="${R}" font-family="serif" font-weight="700">×</text>`);
  /* Il puntino di Newton e l'apice di Lagrange */
  I.primo36 = s(`<rect width="160" height="120" fill="${C}"/><rect x="14" y="14" width="62" height="84" fill="#f1e2bf" stroke="#a88b4f"/><text x="45.0" y="28.0" font-size="8" text-anchor="middle" fill="#7a5e2a" font-family="serif" font-weight="700">Newton</text><text x="45.0" y="68.0" font-size="26" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400" font-style="italic">x</text><circle cx="45" cy="46" r="2.2" fill="${K}"/><rect x="84" y="14" width="62" height="84" fill="#fff" stroke="${B}"/><text x="115.0" y="28.0" font-size="8" text-anchor="middle" fill="${B}" font-family="serif" font-weight="700">Lagrange</text><text x="115.0" y="40.0" font-size="7" text-anchor="middle" fill="${B}" font-family="serif" font-weight="400">1797</text><text x="115.0" y="72.0" font-size="20" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400"><tspan font-style="italic">f</tspan> ′(<tspan font-style="italic">x</tspan>)</text><text x="80.0" y="112.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">due notazioni per la stessa idea</text>`);
  /* Il costo marginale come pendenza */
  I.marginale36 = s(`<rect width="160" height="120" fill="${C}"/><line x1="16.0" y1="104.0" x2="152.0" y2="104.0" stroke="${K}" stroke-width="1"/><line x1="16.0" y1="104.0" x2="16.0" y2="8.0" stroke="${K}" stroke-width="1"/><path d="M16.0 98.0 L18.0 97.4 L20.0 96.8 L22.0 96.1 L24.0 95.4 L26.0 94.8 L28.0 94.1 L30.0 93.3 L32.0 92.6 L34.0 91.8 L36.0 91.0 L38.0 90.2 L40.0 89.4 L42.0 88.6 L44.0 87.7 L46.0 86.8 L48.0 85.9 L50.0 85.0 L52.0 84.1 L54.0 83.1 L56.0 82.2 L58.0 81.2 L60.0 80.2 L62.0 79.1 L64.0 78.1 L66.0 77.0 L68.0 75.9 L70.0 74.8 L72.0 73.7 L74.0 72.5 L76.0 71.4 L78.0 70.2 L80.0 69.0 L82.0 67.7 L84.0 66.5 L86.0 65.2 L88.0 64.0 L90.0 62.7 L92.0 61.3 L94.0 60.0 L96.0 58.6 L98.0 57.3 L100.0 55.9 L102.0 54.4 L104.0 53.0 L106.0 51.6 L108.0 50.1 L110.0 48.6 L112.0 47.1 L114.0 45.6 L116.0 44.0 L118.0 42.4 L120.0 40.8 L122.0 39.2 L124.0 37.6 L126.0 36.0 L128.0 34.3 L130.0 32.6 L132.0 30.9 L134.0 29.2 L136.0 27.4 L138.0 25.7 L140.0 23.9 L142.0 22.1 L144.0 20.3 L146.0 18.4" fill="none" stroke="${B}" stroke-width="1.6" stroke-linejoin="round"/><path d="M66.0 79.2 L130.0 35.4" fill="none" stroke="${A}" stroke-width="1.1" stroke-linejoin="round"/><path d="M96.0 58.6 L112.0 58.6" fill="none" stroke="${K}" stroke-width="0.8" stroke-dasharray="2 2" stroke-linejoin="round"/><path d="M112.0 58.6 L112.0 47.1" fill="none" stroke="${R}" stroke-width="1.6" stroke-linejoin="round"/><circle cx="96.0" cy="58.6" r="2.4" fill="${R}"/><text x="104.0" y="67.6" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="700">+1</text><text x="116.0" y="55.9" font-size="8" text-anchor="start" fill="${R}" font-family="serif" font-weight="700">C′(q)</text><text x="90.0" y="116.0" font-size="8" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">quantità q</text><text x="22.0" y="14.0" font-size="9" text-anchor="start" fill="${K}" font-family="serif" font-weight="700" font-style="italic">C</text>`);
  /* I simboli di Leibniz */
  I.leibniz36 = s(`<rect width="160" height="120" fill="${C}"/><path d="M26 12 h108 v96 h-108 z" fill="#f1e2bf" stroke="#a88b4f" stroke-width="1.5"/><text x="80.0" y="50.0" font-size="22" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">d<tspan font-style="italic">y</tspan></text><line x1="60.0" y1="57.0" x2="100.0" y2="57.0" stroke="${K}" stroke-width="1.3"/><text x="80.0" y="82.0" font-size="22" text-anchor="middle" fill="${K}" font-family="serif" font-weight="400">d<tspan font-style="italic">x</tspan></text><text x="80.0" y="100.0" font-size="8" text-anchor="middle" fill="#7a5e2a" font-family="serif" font-weight="700">Leibniz, 1684</text>`);
  /* ==== FINE CAPITOLO 36 ==== */
  /* ==== CAPITOLO 35 ==== */
  /* il simbolo ∞ di Wallis: una lemniscata, accanto il numerale romano CIↃ e la lettera ω */
  I.wallis35 = s(`<rect width="160" height="120" fill="${C}"/>
    <path d="${(() => { let d = ""; for (let k = 0; k <= 120; k++) { const t = 2 * Math.PI * k / 120, den = 1 + Math.sin(t) ** 2, x = 80 + 46 * Math.cos(t) / den, y = 48 + 46 * Math.sin(t) * Math.cos(t) / den; d += (k ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1); } return d; })()}" fill="none" stroke="${B}" stroke-width="5" stroke-linejoin="round"/>
    <text x="40" y="104" font-size="16" text-anchor="middle" font-family="serif" fill="${K}">CIↃ</text>
    <text x="80" y="104" font-size="12" text-anchor="middle" font-family="serif" fill="${A}">1655</text>
    <text x="120" y="104" font-size="18" text-anchor="middle" font-family="serif" fill="${K}">ω</text>`);
  /* la cancellazione: due numeri quasi uguali sul display, la differenza zero */
  I.calcolatrice35 = s(`<rect width="160" height="120" fill="${C}"/><rect x="18" y="10" width="124" height="100" rx="6" fill="${K}"/>
    <rect x="26" y="18" width="108" height="56" fill="#cfe0c3"/>
    <text x="130" y="34" font-size="9" text-anchor="end" font-family="monospace" fill="${K}">1000000000,0000</text>
    <text x="130" y="48" font-size="9" text-anchor="end" font-family="monospace" fill="${K}">−1000000000,0000</text>
    <line x1="40" y1="53" x2="132" y2="53" stroke="${K}" stroke-width="0.8"/>
    <text x="130" y="68" font-size="12" text-anchor="end" font-family="monospace" fill="${R}" font-weight="700">0</text>
    ${[0, 1, 2, 3].map(c => `<rect x="${30 + c * 26}" y="82" width="20" height="10" rx="1" fill="${c === 3 ? A : "#8f8676"}"/>`).join("")}
    ${[0, 1, 2, 3].map(c => `<rect x="${30 + c * 26}" y="96" width="20" height="10" rx="1" fill="#8f8676"/>`).join("")}`);
  /* il pendolo: per angoli piccoli l'arco e la corda (sin x) quasi coincidono */
  I.radianti35 = s(`<rect width="160" height="120" fill="${C}"/><line x1="40" y1="10" x2="120" y2="10" stroke="${K}" stroke-width="3"/>
    <line x1="80" y1="10" x2="80" y2="104" stroke="${L}" stroke-width="1.2" stroke-dasharray="3 3"/>
    <line x1="80" y1="10" x2="${(80 + 94 * Math.sin(0.35)).toFixed(1)}" y2="${(10 + 94 * Math.cos(0.35)).toFixed(1)}" stroke="${K}" stroke-width="1.6"/>
    <circle cx="${(80 + 94 * Math.sin(0.35)).toFixed(1)}" cy="${(10 + 94 * Math.cos(0.35)).toFixed(1)}" r="7" fill="${B}"/>
    <path d="${(() => { let d = ""; for (let k = 0; k <= 20; k++) { const t = 0.35 * k / 20; d += (k ? " L" : "M") + (80 + 94 * Math.sin(t)).toFixed(1) + " " + (10 + 94 * Math.cos(t)).toFixed(1); } return d; })()}" fill="none" stroke="${V}" stroke-width="2.4"/>
    <line x1="80" y1="${(10 + 94 * Math.cos(0.35)).toFixed(1)}" x2="${(80 + 94 * Math.sin(0.35)).toFixed(1)}" y2="${(10 + 94 * Math.cos(0.35)).toFixed(1)}" stroke="${R}" stroke-width="2"/>
    <text x="136" y="64" font-size="10" font-family="serif" fill="${V}" font-style="italic">arco</text><text x="96" y="114" font-size="10" font-family="serif" fill="${R}" font-style="italic">sin x</text>`);
  /* quanto è lento il logaritmo: tre barre in scala con le altezze */
  I.logaritmo35 = s(`<rect width="160" height="120" fill="${C}"/><line x1="16" y1="104" x2="150" y2="104" stroke="${K}" stroke-width="1"/>
    <rect x="26" y="${(104 - 184.2 / 2.2).toFixed(1)}" width="26" height="${(184.2 / 2.2).toFixed(1)}" fill="${V}"/>
    <rect x="70" y="14" width="26" height="90" fill="${A}"/><rect x="114" y="14" width="26" height="90" fill="${B}"/>
    <text x="39" y="${(98 - 184.2 / 2.2).toFixed(1)}" font-size="8" text-anchor="middle" font-family="serif" fill="${K}">184</text>
    <text x="83" y="10" font-size="8" text-anchor="middle" font-family="serif" fill="${K}">10⁸⁰ atomi</text>
    <text x="39" y="115" font-size="8" text-anchor="middle" font-family="serif" fill="${K}">ln 10⁸⁰</text><text x="83" y="115" font-size="8" text-anchor="middle" font-family="serif" fill="${K}">x³</text><text x="127" y="115" font-size="8" text-anchor="middle" font-family="serif" fill="${K}">2²⁶⁶</text>`);
  /* un mazzo di carte a ventaglio con 40! */
  I.carte35 = s(`<rect width="160" height="120" fill="${C}"/>
    ${[-30, -18, -6, 6, 18, 30].map((a, k) => `<g transform="rotate(${a} 80 108)"><rect x="66" y="30" width="28" height="44" rx="3" fill="#fff" stroke="${K}" stroke-width="0.8"/><text x="72" y="40" font-size="8" font-family="serif" fill="${k % 2 ? R : K}">${["A", "2", "7", "F", "C", "R"][k]}</text></g>`).join("")}
    <text x="80" y="110" font-size="13" text-anchor="middle" font-family="serif" font-weight="700" fill="${B}">40! ≈ 8,16 · 10⁴⁷</text>`);
  /* la Terra con l'equatore e due punti agli antipodi alla stessa temperatura */
  I.antipodi35 = s(`<rect width="160" height="120" fill="${C}"/><circle cx="80" cy="60" r="46" fill="#dbe8f6" stroke="${B}" stroke-width="1.6"/>
    <ellipse cx="80" cy="60" rx="46" ry="12" fill="none" stroke="${A}" stroke-width="1.8"/>
    <line x1="36" y1="64" x2="124" y2="56" stroke="${K}" stroke-width="0.8" stroke-dasharray="3 3"/>
    <circle cx="36" cy="64" r="4" fill="${R}"/><circle cx="124" cy="56" r="4" fill="${R}"/>
    <text x="22" y="86" font-size="10" font-family="serif" fill="${R}" font-weight="700">18 °C</text><text x="112" y="42" font-size="10" font-family="serif" fill="${R}" font-weight="700">18 °C</text>`);
  /* la funzione di Dirichlet: due righe di punti fitti, a quota 0 e a quota 1 */
  I.dirichlet35 = s(`<rect width="160" height="120" fill="${C}"/><line x1="12" y1="90" x2="150" y2="90" stroke="${K}" stroke-width="1"/><line x1="20" y1="104" x2="20" y2="12" stroke="${K}" stroke-width="1"/>
    ${[...Array(34)].map((_, k) => `<circle cx="${(26 + k * 3.6).toFixed(1)}" cy="38" r="1.4" fill="${B}"/><circle cx="${(27.8 + k * 3.6).toFixed(1)}" cy="90" r="1.4" fill="${A}"/>`).join("")}
    <text x="14" y="41" font-size="9" text-anchor="end" font-family="serif" fill="${K}">1</text><text x="14" y="93" font-size="9" text-anchor="end" font-family="serif" fill="${K}">0</text>
    <text x="150" y="30" font-size="9" text-anchor="end" font-family="serif" fill="${B}">razionali</text><text x="150" y="108" font-size="9" text-anchor="end" font-family="serif" fill="${A}">irrazionali</text>`);
  /* una curva che attraversa il suo asintoto orizzontale e si avvicina */
  I.asintoto35 = s(`<rect width="160" height="120" fill="${C}"/><line x1="10" y1="70" x2="152" y2="70" stroke="${K}" stroke-width="0.8" stroke-dasharray="4 3"/>
    <path d="${(() => { let d = ""; for (let k = 0; k <= 200; k++) { const t = 0.6 + 13 * k / 200, y = Math.sin(2 * t) / t; d += (k ? " L" : "M") + (10 + t * 10.5).toFixed(1) + " " + (70 - y * 70).toFixed(1); } return d; })()}" fill="none" stroke="${B}" stroke-width="2"/>
    <text x="14" y="112" font-size="11" font-family="serif" fill="${K}" font-style="italic">asýmptōtos</text>`);
  /* ==== FINE CAPITOLO 35 ==== */
  /* ==== NUOVE ILLUSTRAZIONI: un blocco per capitolo, sopra questa riga ==== */
  Object.entries(FOTO).forEach(([k, f]) => { I[k] = `<img class="foto" src="img/${k}.jpg" alt="${f[0]}" title="Foto: ${f[1]}, ${f[2]}, Wikimedia Commons">`; });
  /* cap. 12: gallo, gallina e pulcino affiancati */
  I.polli12 = `<div class="c12-foto3">${I.gallo12}${I.gallina12}${I.pulcino12}</div>`;
  window.CREDITI_FOTO = FOTO;

  window.ILLUSTRAZIONI = I;
})();
