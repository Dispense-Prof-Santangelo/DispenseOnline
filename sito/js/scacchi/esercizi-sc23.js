/* SCACCHI, CAPITOLO 23 — testi originali. File generato da SCACCHI/generatori/cap23.py: non modificare a mano. */
LIBRO.capitoli.sc23.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "d1",
     "tito": "La colonna aperta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r4rk1/pp3ppp/2p5/8/4P3/1P6/P4PPP/R4RK1 w - -&quot;,&quot;sol&quot;:[&quot;d1&quot;],&quot;si&quot;:&quot;La torre in f1 può arrivarci con una mossa.&quot;,&quot;aiuto&quot;:&quot;Cerca la colonna senza pedoni.&quot;,&quot;id&quot;:&quot;sc23-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulla colonna d non c’è nessun pedone, né bianco né nero.",
     "t": "Tocca la casa della prima traversa in cui una torre bianca si troverebbe su una colonna aperta."
    },
    {
     "l": 1,
     "s": "e8",
     "tito": "Semiaperta per il Nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r4rk1/pp3ppp/2p5/8/4P3/1P6/P4PPP/R4RK1 w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e8&quot;],&quot;si&quot;:&quot;La torre attaccherebbe il pedone in e4.&quot;,&quot;aiuto&quot;:&quot;Deve mancare un pedone nero, non quello bianco.&quot;,&quot;id&quot;:&quot;sc23-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulla colonna e il Nero non ha pedoni e il Bianco ne ha uno in e4. Da e8 una torre nera lo attacca.",
     "t": "Tocca la casa dell’ottava traversa in cui una torre nera si troverebbe su una colonna semiaperta."
    },
    {
     "l": 2,
     "s": "d1 ed e1",
     "tito": "I pezzi non contano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r2q2k1/pp3ppp/2pn4/8/8/2PN4/PP3PPP/3Q1RK1 w - -&quot;,&quot;sol&quot;:[&quot;d1&quot;,&quot;e1&quot;],&quot;si&quot;:&quot;La colonna d è aperta anche se è piena di pezzi, perché contano soltanto i pedoni.&quot;,&quot;aiuto&quot;:&quot;Cerca le colonne senza pedoni, né bianchi né neri. Gli altri pezzi non contano.&quot;,&quot;id&quot;:&quot;sc23-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulle colonne d ed e non c’è nessun pedone, quindi sono aperte tutte e due. I due cavalli e le due donne sulla colonna d possono spostarsi quando vogliono.",
     "t": "In questa posizione le colonne aperte sono due. Tocca la casa della prima traversa di ciascuna, anche se è occupata da un pezzo."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Spingendo il pedone a in a4 la colonna a diventa semiaperta per il Bianco.&quot;,0,&quot;Il pedone è ancora sulla colonna, solo più avanti.&quot;],[&quot;Un pedone può lasciare la sua colonna soltanto catturando.&quot;,1,&quot;Per questo le colonne si aprono quasi sempre con un cambio.&quot;],[&quot;Una colonna semiaperta per il Bianco contiene almeno un pedone nero.&quot;,1,&quot;Altrimenti sarebbe aperta.&quot;],[&quot;Una torre vale sempre 5, qualunque sia la sua posizione.&quot;,0,&quot;La scala è una media. Una torre senza colonne rende molto meno.&quot;]],&quot;id&quot;:&quot;sc23-4&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    },
    {
     "l": 1,
     "s": "34…&nbsp;Th2#",
     "tito": "Occupare con scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p6/pk6/5p1R/P2R2n1/1P2P1PK/5r2/8 w - -&quot;,&quot;prima&quot;:&quot;d4f4&quot;,&quot;linea&quot;:[&quot;f2h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-5&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre passa dalla seconda traversa alla colonna h, dove non ci sono pedoni. Dà scacco da vicino, protetta dal cavallo in g4, e le case intorno al re bianco sono occupate o controllate.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess C97tb"
    },
    {
     "l": 2,
     "s": "22…&nbsp;Txd1+ 23.&nbsp;Te1 Txe1#",
     "tito": "La prima traversa scoperta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3rr3/p5kp/1pp3p1/5bp1/P7/1B6/1PP2PPP/3RR1K1 w - -&quot;,&quot;prima&quot;:&quot;e1e8&quot;,&quot;linea&quot;:[&quot;d8d1&quot;,&quot;e8e1&quot;,&quot;d1e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-6&quot;}\"></div>",
     "nr": 1,
     "sv": "La colonna d è aperta e la torre bianca in d1 è difesa solo in apparenza. Dopo la cattura il Bianco può soltanto interporre l’altra torre in e1, e la torre nera cattura di nuovo dando matto sulla prima traversa.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess NdQUm"
    }
   ]
  }
 ],
 "p2": [
  {
   "es": [
    {
     "l": 1,
     "s": "8.&nbsp;axb3",
     "tito": "Con quale pedone?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2qk2r/ppp1bppp/2npbn2/4p3/4P3/1BNP1N2/PPP2PPP/R1BQ1RK1 b kq -&quot;,&quot;prima&quot;:&quot;e6b3&quot;,&quot;sol&quot;:[&quot;a2b3&quot;],&quot;si&quot;:&quot;La colonna a è semiaperta per il Bianco, e il pedone si avvicina anche al centro.&quot;,&quot;no&quot;:{&quot;c2b3&quot;:&quot;Così si libera la colonna c, dove non c’è ancora nessuna torre.&quot;},&quot;altro&quot;:&quot;Quale pedone sbarra la strada alla torre in a1?&quot;,&quot;id&quot;:&quot;sc23-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in a2 riprende in b3 e lascia libera la sua colonna. La torre in a1, senza essersi mossa, guarda già il pedone in a7.",
     "t": "Il Nero ha appena catturato in b3. Riprendi in modo da dare subito alla torre in a1 una colonna semiaperta."
    },
    {
     "l": 2,
     "s": "d8 ed e8",
     "tito": "Due colonne per il Nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -&quot;,&quot;prima&quot;:&quot;e7f6&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d8&quot;,&quot;e8&quot;],&quot;si&quot;:&quot;Riprendendo con il pedone g avrebbe avuto la d e la g.&quot;,&quot;aiuto&quot;:&quot;Due pedoni neri hanno lasciato la loro colonna, uno prima e uno adesso.&quot;,&quot;id&quot;:&quot;sc23-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone d nero è già sparito nel cambio in e4. Il pedone e, riprendendo in f6, ha lasciato anche la sua colonna, che adesso è del tutto aperta. La colonna d è semiaperta, perché contiene il pedone bianco in d4.",
     "t": "È la difesa Caro-Kann. Il Nero ha ripreso in f6 con il pedone e. Tocca le due case dell’ottava traversa da cui una torre nera non troverebbe pedoni propri davanti a sé."
    },
    {
     "l": 1,
     "s": "Dopo i cambi in d5 la colonna e è senza pedoni.",
     "tito": "Apri la colonna e",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;mosse&quot;:[&quot;e2e4&quot;,&quot;e7e6&quot;,&quot;d2d4&quot;,&quot;d7d5&quot;,&quot;e4d5&quot;,&quot;e6d5&quot;,&quot;g1f3&quot;,&quot;g8f6&quot;,&quot;f1d3&quot;,&quot;f8d6&quot;,&quot;e1g1&quot;,&quot;e8g8&quot;],&quot;note&quot;:{&quot;6&quot;:&quot;La colonna e è appena rimasta senza pedoni.&quot;},&quot;si&quot;:&quot;La colonna e è aperta. Dopo l’arrocco le torri sono a un passo.&quot;,&quot;id&quot;:&quot;sc23-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Tutti e due i pedoni e finiscono in d5, uno viene catturato e l’altro prende il suo posto.",
     "t": "Gioca le mosse scritte per i due colori e osserva la colonna e."
    },
    {
     "l": 2,
     "s": "15.&nbsp;Tg1 Dxg1 16.&nbsp;Cxg1",
     "tito": "La donna nell’angolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3kb1r/4nppp/p1pp4/8/4P1b1/2P2NR1/PP3P2/R1BQKN1q b Qkq -&quot;,&quot;prima&quot;:&quot;g4h3&quot;,&quot;linea&quot;:[&quot;g3g1&quot;,&quot;h1g1&quot;,&quot;f3g1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-10&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera è entrata in h1 a catturare una torre. L’altra scende da g3 in g1 lungo la colonna g, semiaperta per il Bianco, e la attacca. La casa h2 è controllata dal cavallo in f3 e g2 dalla torre, quindi la donna può soltanto cedersi per la torre.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess GVgJE"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Per aprire una colonna serve almeno una cattura.&quot;,1,&quot;Un pedone che avanza resta sulla sua colonna.&quot;],[&quot;Chi ha più colonne aperte ha sempre la posizione migliore.&quot;,0,&quot;Contano anche materiale, sviluppo e sicurezza del re.&quot;],[&quot;Un pedone che riprende verso il centro può liberare una colonna laterale.&quot;,1,&quot;Accade per esempio con axb3 o con fxe3.&quot;],[&quot;Nella Siciliana, dopo il cambio in d4, la colonna c è semiaperta per il Bianco.&quot;,0,&quot;Lo è per il Nero, che ha ceduto il pedone c.&quot;]],&quot;id&quot;:&quot;sc23-11&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 2,
     "s": "g5",
     "tito": "Dove attaccarsi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bq1rk1/ppp2pp1/1bnp1n1p/4p3/2B1P3/2NPBN2/PPPQ1PPP/2KR3R w - -&quot;,&quot;sol&quot;:[&quot;g5&quot;],&quot;si&quot;:&quot;Il pedone in h6 è il gancio.&quot;,&quot;aiuto&quot;:&quot;Quale pedone nero dell’arrocco si è già mosso? Da dove lo si attacca?&quot;,&quot;id&quot;:&quot;sc23-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone h è già avanzato in h6. Con la spinta in g5 il pedone bianco lo tocca e la colonna g, o la h, si apre.",
     "t": "Il Bianco vuole aprire una colonna contro il re nero con il pedone g. In quale casa deve arrivare perché sia una rottura?"
    },
    {
     "l": 1,
     "s": "14.&nbsp;hxg6",
     "tito": "Arrocchi opposti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1r3k1/pp2ppbp/3pbnp1/q6P/3BP3/2N2P2/PPPQ2P1/1K1R1B1R w - - 1 14&quot;,&quot;sol&quot;:[&quot;h5g6&quot;],&quot;si&quot;:&quot;La torre in h1 ha una strada verso il re nero senza essersi mai mossa.&quot;,&quot;no&quot;:{&quot;h5h6&quot;:&quot;Il pedone passa oltre e resta sulla colonna h, che rimane chiusa.&quot;},&quot;altro&quot;:&quot;Per aprire una colonna serve una cattura.&quot;,&quot;id&quot;:&quot;sc23-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco è sull’altro lato, quindi il pedone h ha potuto correre senza scoprirlo. Il cambio in g6 libera la colonna h alla torre.",
     "t": "Gli arrocchi sono opposti, e il pedone h non serve a proteggere il re bianco. Usalo per aprire la colonna alla torre in h1."
    },
    {
     "l": 2,
     "s": "c2",
     "tito": "Anche il Nero ha la sua strada",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r1r3k1/pp2ppb1/3pbnp1/q7/3BP3/2N2P2/PPPQ2P1/1K1R1B1R w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c2&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;c8&quot;,&quot;c2&quot;,1]],&quot;r&quot;:[&quot;b1&quot;]},&quot;si&quot;:&quot;Tutte e due le torri guardano verso un re. Con gli arrocchi opposti è una corsa, e conta arrivare primi.&quot;,&quot;per&quot;:{&quot;a2&quot;:&quot;Il pedone in a2 è attaccato dalla donna in a5, non dalla torre in c8.&quot;,&quot;b2&quot;:&quot;Il pedone in b2 sta davanti al re, ma sulla colonna b c’è ancora il pedone nero in b7.&quot;},&quot;aiuto&quot;:&quot;Scendi lungo la colonna c a partire da c8.&quot;,&quot;id&quot;:&quot;sc23-14&quot;}\"></div>",
     "nr": 1,
     "sv": "La colonna c è semiaperta per il Nero. In fondo c’è il pedone in c2, accanto al re in b1.",
     "t": "Il Bianco ha aperto la colonna h, ma il Nero non è rimasto fermo. Tocca il pedone bianco che si trova in fondo alla colonna occupata dalla torre in c8."
    },
    {
     "l": 2,
     "s": "17.&nbsp;Txh7+ Rxg6 18.&nbsp;Txe7",
     "tito": "La settima traversa è vicina",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb1r3/pp2q1kp/2p3P1/3Bpp2/2P5/4P3/PPQR1PP1/2K3NR b - -&quot;,&quot;prima&quot;:&quot;c6d5&quot;,&quot;linea&quot;:[&quot;h1h7&quot;,&quot;g7g6&quot;,&quot;h7e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-15&quot;}\"></div>",
     "nr": 1,
     "sv": "La colonna h è semiaperta per il Bianco. La torre cattura in h7 con scacco, protetta dal pedone in g6. Il re si trova fra la torre e la donna in e7. Dovunque vada scopre la donna, che la torre cattura lungo la settima traversa. È un’infilata.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess EpsC2"
    },
    {
     "l": 3,
     "s": "25…&nbsp;Txh2+ 26.&nbsp;Rxh2 Th8+ 27.&nbsp;Dh7 Txh7#",
     "tito": "Aprire a ogni costo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r6r/pQ6/1p1pk3/5p2/5P2/8/PRP1n1PP/5R1K w - -&quot;,&quot;prima&quot;:&quot;f1e1&quot;,&quot;linea&quot;:[&quot;h8h2&quot;,&quot;h1h2&quot;,&quot;a8h8&quot;,&quot;b7h7&quot;,&quot;h8h7&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-16&quot;}\"></div>",
     "nr": 1,
     "sv": "La colonna h è semiaperta per il Nero e il re bianco è in h1. La prima torre elimina il pedone h2 e attira il re, la seconda dà scacco sulla colonna ormai aperta. La donna si può interporre, ma ritarda il matto di una mossa.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess 25cID"
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "1…&nbsp;Txc1+ 2.&nbsp;Axc1 Txc1+",
     "tito": "Due contro uno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3k1/2r2ppp/4p3/3pP3/1p1P4/1P2B2P/P4PP1/2R3K1 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;c7c1&quot;,&quot;e3c1&quot;,&quot;c8c1&quot;],&quot;si&quot;:&quot;Due attaccanti contro un difensore.&quot;,&quot;id&quot;:&quot;sc23-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha due torri sulla colonna, il Bianco una torre difesa dall’alfiere. Dopo il doppio cambio resta un pezzo in più al Nero. In questa posizione il re bianco può ancora scappare in h2.",
     "t": "Il Nero ha raddoppiato. Fai fruttare la colonna c."
    },
    {
     "l": 2,
     "s": "d6, d7 e d8",
     "tito": "La casa d’ingresso",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/pp3ppp/2p1p3/8/8/2P2P2/PP3KPP/3R4 w - -&quot;,&quot;sol&quot;:[&quot;d6&quot;,&quot;d7&quot;,&quot;d8&quot;],&quot;si&quot;:&quot;Con il re in e7 non ce n’era nessuna.&quot;,&quot;aiuto&quot;:&quot;Escludi le case controllate dai pedoni in c6 ed e6.&quot;,&quot;id&quot;:&quot;sc23-18&quot;}\"></div>",
     "nr": 1,
     "sv": "In d5 la torre sarebbe catturata da un pedone. In d6, d7 e d8 nessun pezzo nero la può prendere, perché il re in g8 è lontano.",
     "t": "Il re nero ora è in g8. Tocca tutte le case della metà nera in cui la torre può entrare lungo la colonna d senza essere catturata."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Tfd1 (va bene anche l’altra torre)",
     "tito": "Il Nero è arrivato prima",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r1rk1/pp3ppp/2n1p3/8/8/2N1P3/PP3PPP/R4RK1 w - -&quot;,&quot;sol&quot;:[&quot;f1d1&quot;,&quot;a1d1&quot;],&quot;si&quot;:&quot;Una torre difesa si oppone all’altra.&quot;,&quot;no&quot;:{&quot;e3e4&quot;:&quot;Il pedone non ferma la torre, che entra in d2.&quot;,&quot;a1c1&quot;:&quot;La torre lascia al Nero la colonna d e la casa d2.&quot;,&quot;f1c1&quot;:&quot;La torre lascia al Nero la colonna d e la casa d2.&quot;},&quot;altro&quot;:&quot;La colonna si contende con lo stesso tipo di pezzo.&quot;,&quot;id&quot;:&quot;sc23-19&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in d1 è difesa dalla compagna. Toglie a quella nera la casa d2 e, se il Nero cambia, il Bianco riprende e conserva la colonna.",
     "t": "La torre nera occupa la colonna d e vorrebbe entrare in d2. Contendile la strada."
    },
    {
     "l": 2,
     "s": "16.&nbsp;Tg1 Ag4 17.&nbsp;Dxg4 Dxg4 18.&nbsp;Txg4",
     "tito": "La colonna contro la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/ppp2pp1/7B/4p2Q/4P3/b2P1N2/P4qPP/R2K3R b - -&quot;,&quot;prima&quot;:&quot;f2g2&quot;,&quot;linea&quot;:[&quot;h1g1&quot;,&quot;c8g4&quot;,&quot;h5g4&quot;,&quot;g2g4&quot;,&quot;g1g4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-20&quot;}\"></div>",
     "nr": 1,
     "sv": "La colonna g è semiaperta per il Bianco, perché la donna nera ha appena mangiato in g2. La torre vi arriva e attacca la donna, che non può allontanarsi restando al sicuro. L’alfiere si interpone, ma il Bianco cambia le donne e guadagna un pezzo.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess w3Gia"
    },
    {
     "l": 2,
     "s": "30…&nbsp;Txd1+ 31.&nbsp;Txd1 Txd1+ 32.&nbsp;Axd1 Df1#",
     "tito": "Chi ne ha di più",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/pp3p1p/2p3p1/2P5/5q2/5B2/PQ1bR1PP/2rR3K w - -&quot;,&quot;prima&quot;:&quot;e2d2&quot;,&quot;linea&quot;:[&quot;c1d1&quot;,&quot;d2d1&quot;,&quot;d8d1&quot;,&quot;f3d1&quot;,&quot;f4f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulla colonna d il Nero cambia una torre dopo l’altra. L’ultima ripresa porta l’alfiere bianco in d1 e libera la colonna f, così la donna scende in f1 e dà matto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess 2pvKl"
    },
    {
     "l": 1,
     "s": "29…&nbsp;Te1+ 30.&nbsp;Rf2 T8e2#",
     "tito": "Torri raddoppiate in attacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r3/pR6/6k1/3P1p1b/3R4/6PP/PP2r1B1/5K2 w - -&quot;,&quot;prima&quot;:&quot;d5d6&quot;,&quot;linea&quot;:[&quot;e2e1&quot;,&quot;f1f2&quot;,&quot;e8e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Le torri sono raddoppiate sulla colonna e. La prima dà scacco in e1 e il re deve andare in f2. La seconda scende in e2 e dà matto, difesa dalla compagna.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess bws7B"
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 2,
     "s": "2…&nbsp;Tfc8",
     "tito": "Una torre resta a casa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r4rk1/ppq1ppbp/3p1np1/3Pn3/8/1N2BP2/PPPQ2PP/1K1R1B1R b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f8c8&quot;],&quot;si&quot;:&quot;L’altra torre arriverà in b8 alla mossa 10.&quot;,&quot;no&quot;:{&quot;a8c8&quot;:&quot;Così la torre che serviva sulla colonna b se ne va, e quella in f8 resta lontana.&quot;},&quot;altro&quot;:&quot;Quale delle due torri si trova già vicina alla colonna b?&quot;,&quot;id&quot;:&quot;sc23-23&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in a8 è già vicina alla colonna b, che il Nero vuole aprire con i pedoni a e b. La torre in f8 invece non ha niente da fare dov’è.",
     "t": "Il Nero vuole una torre dietro la donna sulla colonna c, e più avanti l’altra sulla colonna b. Scegli la torre giusta e portala in c8."
    },
    {
     "l": 1,
     "s": "8…&nbsp;b4",
     "tito": "Un gancio in c3",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1r3k1/2q1ppbp/3p1np1/pp1P4/8/2PQBP2/PPN3PP/1K1RR3 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b5b4&quot;],&quot;si&quot;:&quot;Il contatto è avvenuto, e il cambio in c3 non si può più evitare.&quot;,&quot;altro&quot;:&quot;Quale pedone nero può arrivare a toccare c3 con una mossa?&quot;,&quot;id&quot;:&quot;sc23-24&quot;}\"></div>",
     "nr": 1,
     "sv": "In c2 il pedone sarebbe fuori dalla portata dei pedoni neri. In c3 il pedone b lo raggiunge, e il cambio aprirà una seconda colonna.",
     "t": "Il pedone in c3 chiude la colonna c, ma avanzando è diventato un gancio. Gioca la rottura che lo attacca."
    },
    {
     "l": 2,
     "s": "16…&nbsp;Tb1+",
     "tito": "La mossa mancata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1rr5/5pkp/3p2p1/4p3/P7/5P2/P1qQ2PP/K2RR3 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b8b1&quot;],&quot;si&quot;:&quot;Dopo la cattura della torre in b1 la donna in d2 resta indifesa. È una deviazione.&quot;,&quot;no&quot;:{&quot;b8b2&quot;:&quot;È la mossa della partita. Buona, ma si può fare di meglio.&quot;,&quot;c2d2&quot;:&quot;La torre in d1 riprende e la donna nera è persa in cambio di quella bianca.&quot;},&quot;altro&quot;:&quot;Che cosa difende la donna bianca in d2? Prova ad allontanarlo.&quot;,&quot;id&quot;:&quot;sc23-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re in a1 non può catturare in b1, perché la casa è protetta dalla donna in c2. Deve catturare la torre in d1, che così smette di difendere la donna in d2.",
     "t": "Filip giocò Tb2 e vinse lo stesso. Qui però il Nero può guadagnare la donna. Come?"
    },
    {
     "l": 3,
     "s": "12…&nbsp;Dxc3 13.&nbsp;bxc3 Axc3#",
     "tito": "Il cavallo intoccabile",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1rr3k1/2q1ppbp/3p2p1/p2n4/8/2BQ1P2/PPN3PP/K2RR3 w - -&quot;,&quot;prima&quot;:&quot;d3d5&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;c7c3&quot;,&quot;b2c3&quot;,&quot;g7c3&quot;],&quot;si&quot;:&quot;Le due colonne lavorano insieme, la c per la donna e la b per la torre.&quot;,&quot;id&quot;:&quot;sc23-26&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna elimina l’alfiere e, se il pedone riprende, l’alfiere in g7 dà matto in c3. La torre in b8 controlla tutta la colonna b, quindi il re non può andare in b1.",
     "t": "Il Bianco ha catturato il cavallo in d5 con la donna. Punisci l’errore."
    },
    {
     "l": 2,
     "s": "32…&nbsp;Th8+ 33.&nbsp;Dh2 Txh2#",
     "tito": "La strada è libera",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r7/pp2kp2/4p3/1P6/4R1P1/P5q1/2Q5/5R1K w - -&quot;,&quot;prima&quot;:&quot;c2f2&quot;,&quot;linea&quot;:[&quot;a8h8&quot;,&quot;f2h2&quot;,&quot;h8h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-27&quot;}\"></div>",
     "nr": 1,
     "sv": "La colonna h non ha pedoni e la torre in a8 ci arriva attraversando tutta l’ottava traversa. La donna bianca può interporsi in h2 ma non cambia il risultato.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess L5X3i"
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "1.&nbsp;Th8#",
     "tito": "Chi va in h8?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1rk2/ppqn1pp1/2p1p3/7R/7Q/2P5/PP3PP1/1K1R4 w - -&quot;,&quot;sol&quot;:[&quot;h5h8&quot;],&quot;si&quot;:&quot;Con i due pezzi in ordine inverso il re sarebbe uscito in e7.&quot;,&quot;altro&quot;:&quot;Lascia che la donna controlli la via di fuga.&quot;,&quot;id&quot;:&quot;sc23-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in h4 controlla e7 e la torre fa il resto.",
     "t": "La torre è davanti alla donna. Dai matto in una mossa."
    },
    {
     "l": 1,
     "s": "e7",
     "tito": "La casa dimenticata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1b1rk2/ppqn1pp1/2p1p3/7Q/8/2P5/PP3PP1/1K1R3R w - -&quot;,&quot;sol&quot;:[&quot;e7&quot;],&quot;si&quot;:&quot;Con la donna in h4 quella casa sarebbe stata controllata.&quot;,&quot;aiuto&quot;:&quot;Esamina le case accanto a f8.&quot;,&quot;id&quot;:&quot;sc23-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo lo scacco in h8 della donna il re esce in e7, l’unica casa vicina che non è occupata né controllata.",
     "t": "La donna è davanti. Se il Bianco dà scacco in h8 con la donna, dove scappa il re nero?"
    },
    {
     "l": 2,
     "s": "La donna in a4",
     "tito": "La donna al posto giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;pezzo&quot;:&quot;wQ&quot;,&quot;fen&quot;:&quot;2kr1b1r/1pp1nqpp/3p1p2/R7/8/5P2/1PP3PP/4R1K1 w - -&quot;,&quot;sol&quot;:[&quot;a4&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;a5&quot;,&quot;a8&quot;],[&quot;a4&quot;,&quot;d7&quot;,1]]},&quot;si&quot;:&quot;La torre dà scacco sulla traversa, la donna da dietro controlla la diagonale. Per questo l’ordine migliore è torre davanti e donna dietro.&quot;,&quot;no&quot;:{&quot;a1&quot;:&quot;Da qui sostiene la torre, ma non vede d7.&quot;,&quot;a2&quot;:&quot;Da qui sostiene la torre, ma non vede d7.&quot;,&quot;a3&quot;:&quot;Da qui sostiene la torre, ma non vede d7.&quot;,&quot;a6&quot;:&quot;Davanti alla torre le chiude la strada verso a8.&quot;,&quot;a7&quot;:&quot;Davanti alla torre le chiude la strada verso a8.&quot;,&quot;a8&quot;:&quot;La donna dà scacco, ma il re esce in d7.&quot;},&quot;altro&quot;:&quot;La casa deve essere sulla colonna a e sulla diagonale che arriva in d7.&quot;,&quot;id&quot;:&quot;sc23-30&quot;}\"></div>",
     "nr": 1,
     "sv": "Dietro la torre, in a4, la donna controlla anche la diagonale che arriva in d7, l’unica casa di fuga del re. Lo scacco della torre in a8 diventa matto.",
     "t": "La torre in a5 vuole dare matto in a8, ma il re scapperebbe in d7. Metti la donna bianca sulla colonna a, nella casa da cui gli toglie quella fuga."
    },
    {
     "l": 2,
     "s": "36.&nbsp;Te8+ Txe8 37.&nbsp;Txe8+ Rf7 38.&nbsp;Dg6#",
     "tito": "Due torri e una donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3k1/1p4p1/p3R2p/5P2/2q5/6QP/2r3P1/4R2K b - -&quot;,&quot;prima&quot;:&quot;c2c3&quot;,&quot;linea&quot;:[&quot;e6e8&quot;,&quot;c8e8&quot;,&quot;e1e8&quot;,&quot;g8f7&quot;,&quot;g3g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Le torri raddoppiate sulla colonna e entrano in e8 una dopo l’altra e costringono il re a salire in f7. A quel punto la donna, che era rimasta indietro, dà matto in g6 protetta dal pedone in f5.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess S7xct"
    },
    {
     "l": 2,
     "s": "30…&nbsp;Th8+ 31.&nbsp;Rg2 Dh2+ 32.&nbsp;Rf1 Dxf2#",
     "tito": "La torre apre, la donna chiude",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;k3r3/p1q2p2/Q1p5/2p3p1/3bP1P1/1RP4p/PP3PK1/3R4 w - -&quot;,&quot;prima&quot;:&quot;g2h3&quot;,&quot;linea&quot;:[&quot;e8h8&quot;,&quot;h3g2&quot;,&quot;c7h2&quot;,&quot;g2f1&quot;,&quot;h2f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-32&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre entra sulla colonna h con scacco. Il re va in g2, la donna lo insegue in h2 e in f2, dove è protetta dall’alfiere in d4.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess O2Kf9"
    },
    {
     "l": 2,
     "s": "28.&nbsp;Th7+ Txh7 29.&nbsp;Txh7#",
     "tito": "La stessa traversa due volte",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r6k/pp3R2/5Nr1/4p3/8/1B1Pq3/PPP3P1/5K1R b - -&quot;,&quot;prima&quot;:&quot;g6h6&quot;,&quot;linea&quot;:[&quot;f7h7&quot;,&quot;h6h7&quot;,&quot;h1h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulla colonna h il Bianco cattura con una torre, poi con l’altra. Il cavallo in f6 protegge h7 e controlla g8.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess kUBuX"
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 1,
     "s": "f2",
     "tito": "La colonna migliore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;3rqrk1/1b4pp/1p1pp3/5n2/1PP5/2Q5/4BPPP/R2RN1K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f2&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;f8&quot;,&quot;f2&quot;,1]],&quot;r&quot;:[&quot;g1&quot;]},&quot;si&quot;:&quot;Conta la destinazione, non il numero di colonne.&quot;,&quot;per&quot;:{&quot;g2&quot;:&quot;Anche questo pedone è vicino al re, ma sulla colonna g c’è ancora il pedone nero in g7.&quot;,&quot;h2&quot;:&quot;Anche questo pedone è vicino al re, ma sulla colonna h c’è ancora il pedone nero in h7.&quot;},&quot;aiuto&quot;:&quot;Quale colonna, senza pedoni neri, arriva vicino al re in g1?&quot;,&quot;id&quot;:&quot;sc23-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Le colonne a e d non hanno in fondo un bersaglio stabile. La colonna f arriva al pedone in f2, che sta accanto al re.",
     "t": "Alekhine raddoppierà le torri sulla colonna che porta al re bianco. Tocca il pedone che si trova in fondo a quella colonna."
    },
    {
     "l": 2,
     "s": "11…&nbsp;Txf1#",
     "tito": "Il matto in fondo alla colonna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5rk1/1b4p1/1p1p3p/4p3/1PPn4/4qR2/6PP/3RNB1K w - -&quot;,&quot;prima&quot;:&quot;f3e3&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f8f1&quot;],&quot;si&quot;:&quot;Il re in h1 non ha case.&quot;,&quot;altro&quot;:&quot;La colonna f è di nuovo libera.&quot;,&quot;id&quot;:&quot;sc23-35&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre bianca è stata attirata in e3 e ha lasciato la colonna f. La torre in f8 arriva fino in f1.",
     "t": "Il Bianco ha appena ripreso la donna in e3 con la torre. Concludi."
    },
    {
     "l": 3,
     "s": "9.&nbsp;Dxg5",
     "tito": "Senza la mossa tranquilla",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5rk1/1b4pp/1p1p4/4p1q1/1PPn1r2/4QP2/5RPP/3RNBK1 b - -&quot;,&quot;prima&quot;:&quot;f4f3&quot;,&quot;sol&quot;:[&quot;e3g5&quot;],&quot;si&quot;:&quot;La donna nera era indifesa. Con il pedone in h6 il Nero avrebbe potuto riprendere.&quot;,&quot;no&quot;:{&quot;e3f3&quot;:&quot;Dai la donna per la torre, mentre c’è un pezzo più grande senza protezione.&quot;,&quot;f2f3&quot;:&quot;La donna nera cattura quella bianca in e3.&quot;},&quot;altro&quot;:&quot;La torre ha lasciato la quarta traversa. Chi difende ora la donna in g5?&quot;,&quot;id&quot;:&quot;sc23-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il pedone ancora in h7 il Nero non può riprendere in g5. Perciò Alekhine giocò prima il pedone in h6, e solo dopo catturò in f3.",
     "t": "Alekhine preparò la cattura in f3 con il pedone in h6. Qui il Nero ha avuto fretta e ha preso subito. Dimostra che è un errore."
    },
    {
     "l": 2,
     "s": "26…&nbsp;Txf2 27.&nbsp;Dxf2 Txf2",
     "tito": "Fuoco sulla colonna f",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/p2p3p/1p4p1/1b4q1/4pr2/1NP1Q3/PP1R1PPP/4R1K1 w - -&quot;,&quot;prima&quot;:&quot;d2d4&quot;,&quot;linea&quot;:[&quot;f4f2&quot;,&quot;e3f2&quot;,&quot;f8f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Le due torri nere premono su f2. La prima cattura il pedone e il re non può riprenderla, perché la seconda la difende. Se riprende la donna, la seconda torre la cattura. Il Nero guadagna la donna per una torre, oltre al pedone.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess 5xCjC"
    },
    {
     "l": 3,
     "s": "20.&nbsp;Txf1 Dg5 21.&nbsp;Cf6+ Dxf6 22.&nbsp;Txf6",
     "tito": "Una strada fino in fondo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/ppp3p1/1b4Qp/4p2N/3P4/2P5/PP4PP/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;f8f1&quot;,&quot;linea&quot;:[&quot;a1f1&quot;,&quot;d8g5&quot;,&quot;h5f6&quot;,&quot;g5f6&quot;,&quot;f1f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-38&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura in f1 e occupa la colonna f. Il Nero propone il cambio delle donne, ma il cavallo entra in f6 con scacco e il pedone in g7 è inchiodato. La donna nera deve sacrificarsi.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess AAXqf"
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 2,
     "s": "e3 e h1",
     "tito": "Due bersagli su due linee",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r3r1k1/5p2/p1bp1bp1/np4P1/2P2Pp1/4Q3/PP6/2KR1B1R w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e3&quot;,&quot;h1&quot;],&quot;si&quot;:&quot;Il Bianco non può salvarli tutti e due con una mossa qualsiasi, e il Nero conserva l’iniziativa.&quot;,&quot;aiuto&quot;:&quot;Guarda la colonna della torre in e8 e la diagonale dell’alfiere in c6.&quot;,&quot;id&quot;:&quot;sc23-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Quando i due cavalli bianchi sono spariti si sono aperte la colonna e e la grande diagonale. La torre in e8 attacca la donna in e3, l’alfiere in c6 la torre in h1.",
     "t": "Il Nero ha dato la donna per due cavalli. Tocca i due pezzi bianchi (non i pedoni) che ora sono attaccati."
    },
    {
     "l": 2,
     "s": "37…&nbsp;Ac5#",
     "tito": "Il colpo finale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r2bk1/5p2/pK3Rp1/5PP1/6p1/r4bQ1/PR6/8 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f8c5&quot;],&quot;si&quot;:&quot;Torri sulle colonne, alfieri sulle diagonali.&quot;,&quot;altro&quot;:&quot;Quale pezzo può dare scacco senza lasciare libera una casa?&quot;,&quot;id&quot;:&quot;sc23-40&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in c5 è difeso dalla torre in c8. La torre in a3 tiene la colonna a e l’alfiere in f3 copre b7.",
     "t": "Il re bianco è arrivato in b6. Dai matto in una mossa."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nella partita la colonna h si apre a favore del Bianco.&quot;,1,&quot;Avviene con la spinta in g4 e la cattura del Nero.&quot;],[&quot;Il sacrificio di donna di Gufeld vinceva per forza.&quot;,0,&quot;Con la donna in b6 il Bianco sarebbe rimasto in vantaggio.&quot;],[&quot;Con gli arrocchi opposti conta molto la velocità.&quot;,1,&quot;Vince spesso chi apre per primo la colonna giusta.&quot;],[&quot;Il Nero avrebbe fatto bene a prendere subito la torre in f6 alla mossa 31.&quot;,0,&quot;Avrebbe aperto la strada alla donna bianca sulla colonna h.&quot;]],&quot;id&quot;:&quot;sc23-41&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    },
    {
     "l": 2,
     "s": "35…&nbsp;Tg1+ 36.&nbsp;Re2 De4#",
     "tito": "Scacco lungo la colonna g",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;kn1Q4/pp5p/5pq1/8/8/P6P/1B1R1Pr1/3R1K2 w - -&quot;,&quot;prima&quot;:&quot;d8f6&quot;,&quot;linea&quot;:[&quot;g2g1&quot;,&quot;f1e2&quot;,&quot;g6e4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-42&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre scende in g1 e costringe il re a salire in e2, dove si trova chiuso fra i suoi pezzi. La donna in e4 dà matto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess SQ0wf"
    },
    {
     "l": 3,
     "s": "49.&nbsp;Ta3+ Ta7 50.&nbsp;Dxb8#",
     "tito": "Una colonna vicina al re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;kr6/1P1rq1p1/1Q1n1p1p/4p3/8/2R5/5P2/1R2K3 b - -&quot;,&quot;prima&quot;:&quot;d7b7&quot;,&quot;linea&quot;:[&quot;c3a3&quot;,&quot;b7a7&quot;,&quot;b6b8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-43&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre passa sulla colonna a, che è aperta. La torre in b7 deve interporsi in a7 e scopre la colonna b. La donna, sostenuta dalla torre in b1, cattura in b8 e dà matto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess dQtoi"
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 2,
     "s": "1.&nbsp;Cb4",
     "tito": "Il terzo attaccante",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r2nk1/2r2pp1/p1p1p3/1p1pP3/3P4/P2NP3/2R2PPP/2R3K1 w - -&quot;,&quot;sol&quot;:[&quot;d3b4&quot;],&quot;si&quot;:&quot;Tre contro due. In più il cavallo guarda anche il pedone in a6.&quot;,&quot;no&quot;:{&quot;c2c6&quot;:&quot;Due attaccanti contro due difensori. Dopo tutti i cambi il Bianco avrebbe dato una torre per un pedone.&quot;,&quot;d3c5&quot;:&quot;Il cavallo è forte, ma chiude la colonna alle proprie torri e non attacca c6.&quot;},&quot;altro&quot;:&quot;Quale pezzo bianco può attaccare c6 con una sola mossa?&quot;,&quot;id&quot;:&quot;sc23-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Le due torri bianche attaccano c6 due volte e le due torri nere lo difendono due volte. Con il cavallo in b4 gli attaccanti diventano tre.",
     "t": "Conta gli attaccanti e i difensori del pedone in c6, poi porta il pezzo che fa pendere il conto dalla tua parte."
    },
    {
     "l": 2,
     "s": "Un cavallo in d5",
     "tito": "Chiudere la porta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;pezzo&quot;:&quot;bN&quot;,&quot;fen&quot;:&quot;6k1/pp3ppp/2p1p3/2P5/8/5P2/PP3KPP/3R4 w - -&quot;,&quot;sol&quot;:[&quot;d5&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;d1&quot;],&quot;fr&quot;:[[&quot;c6&quot;,&quot;d5&quot;],[&quot;e6&quot;,&quot;d5&quot;]]},&quot;si&quot;:&quot;Chi possiede una colonna vuole tenerla aperta. È l’altro che ha interesse a chiuderla.&quot;,&quot;no&quot;:{&quot;d6&quot;:&quot;Il pedone in c5 lo cattura.&quot;,&quot;d7&quot;:&quot;La torre lo cattura, perché nessuno lo difende.&quot;,&quot;d8&quot;:&quot;La torre lo cattura con scacco, perché nessuno lo difende.&quot;,&quot;d4&quot;:&quot;La torre lo cattura, perché nessuno lo difende.&quot;,&quot;d3&quot;:&quot;La torre lo cattura, perché nessuno lo difende.&quot;,&quot;d2&quot;:&quot;La torre lo cattura, perché nessuno lo difende.&quot;},&quot;altro&quot;:&quot;Il cavallo deve stare sulla colonna d. Quale casa controllano i pedoni in c6 ed e6?&quot;,&quot;id&quot;:&quot;sc23-45&quot;}\"></div>",
     "nr": 1,
     "sv": "In d5 il cavallo è difeso dai pedoni in c6 ed e6, e nessun pedone bianco può scacciarlo. La torre non riesce più a entrare in d7 e in d8.",
     "t": "La torre bianca possiede la colonna d. Questa volta ragiona da difensore. Metti il cavallo nero sulla colonna, in una casa in cui la chiude e i suoi pedoni lo difendono."
    },
    {
     "l": 1,
     "s": "41.&nbsp;Tg1+ Rf6 42.&nbsp;Dh8+ Re7 43.&nbsp;Dxd4",
     "tito": "Il re davanti alla donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1Q3k2/pp3p2/2p4p/8/PP1q4/3Br3/4p2K/4R3 b - -&quot;,&quot;prima&quot;:&quot;f8g7&quot;,&quot;linea&quot;:[&quot;e1g1&quot;,&quot;g7f6&quot;,&quot;b8h8&quot;,&quot;f6e7&quot;,&quot;h8d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-46&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre dà scacco lungo la colonna g, che è aperta. Il re si sposta in f6 e la donna dà un secondo scacco da h8, attraverso il re, verso la donna in d4. È un’infilata.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess SfL42"
    },
    {
     "l": 2,
     "s": "33.&nbsp;Tg8+ Ae8 34.&nbsp;Txe8+",
     "tito": "Entrare in ottava",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k5/pp1b2R1/8/3N4/2P1p2p/1PK2p1P/P3r3/8 b - -&quot;,&quot;prima&quot;:&quot;f3f2&quot;,&quot;linea&quot;:[&quot;g7g8&quot;,&quot;d7e8&quot;,&quot;g8e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-47&quot;}\"></div>",
     "nr": 1,
     "sv": "La colonna g è aperta e la torre arriva in fondo con scacco. L’alfiere si può soltanto interporre, e la torre lo cattura con un nuovo scacco.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess btuuA"
    },
    {
     "l": 3,
     "s": "31…&nbsp;Txc6+ 32.&nbsp;Rb2 Txd1 33.&nbsp;Txd1 exf3",
     "tito": "Cambiare e raccogliere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r4/6kp/1rp3p1/3Pp3/1P2p1P1/P4P1P/8/2KR1R2 w - -&quot;,&quot;prima&quot;:&quot;d5c6&quot;,&quot;linea&quot;:[&quot;b6c6&quot;,&quot;c1b2&quot;,&quot;d8d1&quot;,&quot;f1d1&quot;,&quot;e4f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-48&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura in c6 con scacco, perché il re bianco si trova proprio sulla colonna c. Dopo la ritirata del re il Nero cambia le torri in d1. La torre in f1 deve riprendere e lascia senza difesa il pedone in f3, che cade.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess qPYER"
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 2,
     "s": "c4, d5 ed e6",
     "tito": "La catena che imprigiona",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r4rk1/p2qnppp/bpn1p3/1NppP3/PP1P1P2/2P2N2/3Q2PP/R3KB1R b KQ -&quot;,&quot;prima&quot;:&quot;c5c4&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c4&quot;,&quot;d5&quot;,&quot;e6&quot;],&quot;si&quot;:&quot;Tre pedoni sullo stesso colore dell’alfiere sono troppi. Per questo Nimzowitsch preferì catturare in b4.&quot;,&quot;aiuto&quot;:&quot;La fila comincia dal pedone appena mosso e sale verso il re nero.&quot;,&quot;id&quot;:&quot;sc23-49&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in a6 si muove sulle case chiare. Con i pedoni in c4, d5 ed e6, tutti su case chiare, gli resterebbero pochissime diagonali.",
     "t": "Il Nero potrebbe tenere chiusa la colonna spingendo il pedone in c4, come qui. Tocca i tre pedoni neri in fila, uno accanto all’altro in diagonale, che imprigionano il loro alfiere in a6."
    },
    {
     "l": 2,
     "s": "16.&nbsp;Cxb7",
     "tito": "Un cambio sorprendente",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1n2rk1/pb1q2pp/1pnNp3/P2pPp2/1P1P1P2/5N2/3Q2PP/R3KB1R w KQ -&quot;,&quot;sol&quot;:[&quot;d6b7&quot;],&quot;si&quot;:&quot;Un cavallo forte per un alfiere debole. Tolto il difensore, c6 diventa il punto di rottura.&quot;,&quot;no&quot;:{&quot;d6c8&quot;:&quot;Anche questo cambio è buono, ma l’alfiere in b7 resta a difendere c6.&quot;},&quot;altro&quot;:&quot;Quale pezzo nero guarda c6 lungo la diagonale?&quot;,&quot;id&quot;:&quot;sc23-50&quot;}\"></div>",
     "nr": 1,
     "sv": "Il valore di un pezzo dipende anche dal compito che svolge. L’alfiere in b7 è modesto, ma difende c6, la casa che il Bianco attaccherà lungo la colonna c.",
     "t": "Tutto il piano del Bianco è diretto contro la casa c6. Elimina il pezzo leggero che la difende in diagonale."
    },
    {
     "l": 1,
     "s": "Torre, torre, donna.",
     "tito": "L’ordine dei tre pezzi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2r2k2/p1rqn1p1/Ppn1p2p/3pPp2/BP1P1P2/2R2N2/2R3PP/2Q3K1 b - -&quot;,&quot;sol&quot;:[&quot;c1&quot;],&quot;si&quot;:&quot;È la donna. Se si cambiano le torri, sarà l’ultima a entrare.&quot;,&quot;aiuto&quot;:&quot;Parti dal fondo della colonna.&quot;,&quot;id&quot;:&quot;sc23-51&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna sta in c1, dietro alle torri in c2 e c3.",
     "t": "Tocca la casa del pezzo che, sulla colonna c, sostiene gli altri due da dietro."
    },
    {
     "l": 3,
     "s": "31.&nbsp;Axc6 (va bene anche la torre in c6)",
     "tito": "Se il Nero deve muovere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2rk4/p1rqn1p1/P1n1p2p/3pPp2/BP1P1P1P/2R2N2/2R3P1/2Q3K1 b - -&quot;,&quot;prima&quot;:&quot;e7g8&quot;,&quot;sol&quot;:[&quot;a4c6&quot;,&quot;c3c6&quot;],&quot;si&quot;:&quot;Il cavallo in c6 cade. Ogni mossa di pezzo costa materiale al Nero.&quot;,&quot;altro&quot;:&quot;Conta di nuovo attaccanti e difensori di c6.&quot;,&quot;id&quot;:&quot;sc23-52&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c6 è attaccato dall’alfiere e, lungo la colonna, dalle torri. Lo difendevano una torre, la donna e il cavallo in e7. Tolto uno dei difensori i conti non tornano più.",
     "t": "Nella posizione finale tocca al Nero, che sposta il cavallo da e7 in g8. Approfitta del difensore che se n’è andato."
    },
    {
     "l": 2,
     "s": "30.&nbsp;Txa1 Txa1 31.&nbsp;Td8+ Rf7 32.&nbsp;Txc8",
     "tito": "Un’altra prigione",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1r3k1/2P3pp/8/1p6/3R4/8/p2K1PPP/2R5 b - -&quot;,&quot;prima&quot;:&quot;a2a1q&quot;,&quot;linea&quot;:[&quot;c1a1&quot;,&quot;a8a1&quot;,&quot;d4d8&quot;,&quot;g8f7&quot;,&quot;d8c8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-53&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco cattura la donna in a1 e la torre in a8 deve riprendere, lasciando l’ottava traversa. L’altra torre entra in d8 con scacco lungo la colonna aperta e guadagna la torre in c8.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess 1680B"
    },
    {
     "l": 3,
     "s": "28…&nbsp;Txf3 29.&nbsp;Th3 Df2+",
     "tito": "Due bersagli",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r2/1pkn3Q/p5p1/2p3B1/7P/5Nq1/P5P1/5BKR w - -&quot;,&quot;prima&quot;:&quot;h7h6&quot;,&quot;linea&quot;:[&quot;f8f3&quot;,&quot;h1h3&quot;,&quot;g3f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc23-54&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in f8 percorre la colonna f, che è aperta, e cattura il cavallo in f3. Il pedone in g2 non può riprendere, perché è inchiodato dalla donna. Se il Bianco attacca la donna con la torre in h3, la donna si salva con lo scacco in f2.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess LuSdW"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc23.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Nove posizioni prese da partite giocate su Lichess. In ognuna decide una torre che usa una colonna aperta o semiaperta. Prima di muovere, individua la colonna.",
    "es": [
     {
      "l": 1,
      "s": "1.&nbsp;Th1#",
      "tito": "Verso la colonna h",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r5q1/5r1k/pp1p4/2pPp1Q1/8/2N3P1/PPP5/1K3R2 w - -&quot;,&quot;gira&quot;:0,&quot;sol&quot;:[&quot;f1h1&quot;],&quot;id&quot;:&quot;sc23-55&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre passa da f1 a h1 e dà scacco lungo la colonna aperta. La donna in g5 controlla g6 e h6, anche g7 è controllata dalla donna e h8 dalla torre. In g8 c’è la donna nera, quindi il re non ha case, e nessun pezzo può interporsi sulla colonna h.",
      "t": "Tocca al Bianco. Matto in una mossa.",
      "tag": "Lichess 96drV"
     },
     {
      "l": 1,
      "s": "1.&nbsp;Txh5+ gxh5 2.&nbsp;Dh7#",
      "tito": "La torre si offre",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2r1k/p2Q4/5qp1/3p3p/8/3B4/PPP3P1/1K5R w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;h1h5&quot;,&quot;g6h5&quot;,&quot;d7h7&quot;],&quot;id&quot;:&quot;sc23-56&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre cattura in h5 e il Nero può solo riprendere con il pedone g6. Così si apre la diagonale dell’alfiere in d3, che ora protegge h7, e la donna vi entra dando matto.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess OLBet"
     },
     {
      "l": 1,
      "s": "1…&nbsp;Th8+ 2.&nbsp;Dh7 Txh7#",
      "tito": "Il re sulla colonna sbagliata",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;k1r5/3Q4/3Ppp2/6p1/pP4p1/8/3B1qP1/3R3K b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;c8h8&quot;,&quot;d7h7&quot;,&quot;h8h7&quot;],&quot;id&quot;:&quot;sc23-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Il re bianco in h1 si trova su una colonna senza pedoni. La torre vi arriva con scacco. La donna bianca può interporsi in h7 e viene catturata, sempre con la donna in f2 a controllare g1.",
      "t": "Tocca al Nero. Matto in due mosse.",
      "tag": "Lichess G9kSC"
     },
     {
      "l": 2,
      "s": "1.&nbsp;Txd6+ Dxd6 2.&nbsp;Axd6",
      "tito": "Lungo la colonna d",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1pq5/p2r3k/4Bp2/2P5/1P3P1P/P3P1K1/3R4 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;d1d6&quot;,&quot;c7d6&quot;,&quot;e5d6&quot;],&quot;id&quot;:&quot;sc23-58&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre bianca cattura in d6 lungo la colonna d e dà scacco, perché il re nero è sulla stessa traversa. La donna deve riprendere e l’alfiere in e5 la cattura. Il Bianco dà una torre e guadagna una torre e la donna.",
      "t": "Tocca al Bianco. Guadagna la donna.",
      "tag": "Lichess s0m9C"
     },
     {
      "l": 2,
      "s": "1.&nbsp;Txh6+ Rg8 2.&nbsp;Txh5",
      "tito": "Il pedone che non può prendere",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r4k/6p1/p1p1R2p/1p1p3n/5p2/1P4Pb/PBP1NP1P/6K1 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;e6h6&quot;,&quot;h8g8&quot;,&quot;h6h5&quot;],&quot;id&quot;:&quot;sc23-59&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone in g7 è inchiodato dall’alfiere in b2, quindi non può catturare in h6. Il re deve andare in g8 e la torre, rimasta sulla colonna h, cattura il cavallo in h5.",
      "t": "Tocca al Bianco. Guadagna un pezzo.",
      "tag": "Lichess eowa5"
     },
     {
      "l": 2,
      "s": "1…&nbsp;Tfb8 2.&nbsp;Dxb8+ Txb8",
      "tito": "La donna golosa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/1Qpqb1p1/p3pn1p/8/3pP3/P2P3P/1P3PP1/RNB2RK1 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;f8b8&quot;,&quot;b7b8&quot;,&quot;a8b8&quot;],&quot;id&quot;:&quot;sc23-60&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre in f8 occupa la colonna b, aperta dalla cattura del pedone, e attacca la donna. Tutte le case in cui potrebbe andare sono controllate. Con l’altra torre l’idea fallirebbe, perché il pedone in a6 resterebbe senza difesa e la donna uscirebbe da lì.",
      "t": "Tocca al Nero. La donna bianca ha preso un pedone in b7. Puniscila.",
      "tag": "Lichess gMU8B"
     },
     {
      "l": 3,
      "s": "1.&nbsp;Ce5+ Rf6 2.&nbsp;Tg6#",
      "tito": "Un matto in f6",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;Q5nr/4qkp1/2p1n2p/3p1p1P/1p1PbP2/3B1N2/1PP2K2/6R1 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;f3e5&quot;,&quot;f7f6&quot;,&quot;g1g6&quot;],&quot;id&quot;:&quot;sc23-61&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo dà scacco in e5 e il re può andare soltanto in f6. La torre risale la colonna g fino in g6, dove la protegge il pedone in h5, e dà matto.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess HwRZd"
     },
     {
      "l": 3,
      "s": "1.&nbsp;Txd4+ Rxd4 2.&nbsp;Rxd6",
      "tito": "Due compiti per il re",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2K3p1/3r1p1p/1P1k4/3pp3/8/5PPP/3R4 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;d1d4&quot;,&quot;d5d4&quot;,&quot;c7d6&quot;],&quot;id&quot;:&quot;sc23-62&quot;}\"></div>",
      "nr": 1,
      "sv": "Il re nero deve difendere la torre in d6 dal re bianco. La torre cattura in d4 con scacco sulla colonna d. Se il re riprende, abbandona la torre. Se si sposta, la torre bianca cattura in d6. È una deviazione.",
      "t": "Tocca al Bianco. Guadagna la torre.",
      "tag": "Lichess 4rTDv"
     },
     {
      "l": 3,
      "s": "1.&nbsp;Th5 Dxh5 2.&nbsp;Cxh5",
      "tito": "Una donna senza uscite",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b3k1/pp4p1/3p1r2/2p2pq1/4PNn1/1P1P2Q1/1PP3P1/R3K2R w KQ -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;h1h5&quot;,&quot;g5h5&quot;,&quot;f4h5&quot;],&quot;id&quot;:&quot;sc23-63&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre sale in h5 lungo la colonna aperta e attacca la donna. Le case sulla quinta traversa e sulla colonna g sono occupate o controllate, e il cavallo in f4 è difeso dalla donna in g3. Al Nero resta solo la cattura in h5, a cui segue quella del cavallo.",
      "t": "Tocca al Bianco. Guadagna la donna.",
      "tag": "Lichess Fj1Xv"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: torri sulle colonne",
  "gruppi": [
   {
    "istr": "La prima mossa è sempre di una torre che usa una colonna aperta o semiaperta. I problemi vanno dal più facile al più difficile.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/p2R4/8/1p4r1/5pB1/4rP2/5K1k b - -&quot;,&quot;prima&quot;:&quot;g4g5&quot;,&quot;linea&quot;:[&quot;d6h6&quot;,&quot;g5h5&quot;,&quot;h6h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha usato la colonna h, aperta. L’attacco ha dato matto.&quot;,&quot;id&quot;:&quot;li-vfvQ6&quot;,&quot;tit&quot;:&quot;Lichess vfvQ6 · difficoltà 615&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r3/5k2/8/1p6/p1pB4/P1P2p2/1P4P1/1B4K1 w - -&quot;,&quot;prima&quot;:&quot;g2f3&quot;,&quot;linea&quot;:[&quot;e8e1&quot;,&quot;g1f2&quot;,&quot;e1b1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre ha usato la colonna e, aperta. L’attacco ha guadagnato materiale.&quot;,&quot;id&quot;:&quot;li-oJCDI&quot;,&quot;tit&quot;:&quot;Lichess oJCDI · difficoltà 708&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k6/2p5/3r1n2/8/2p2Q2/qP3B2/P3R3/1K6 w - -&quot;,&quot;prima&quot;:&quot;f4c4&quot;,&quot;linea&quot;:[&quot;d6d1&quot;,&quot;c4c1&quot;,&quot;d1c1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre ha usato la colonna d, aperta. L’attacco ha dato matto.&quot;,&quot;id&quot;:&quot;li-lPFvk&quot;,&quot;tit&quot;:&quot;Lichess lPFvk · difficoltà 796&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/3R4/7R/1p4p1/8/2P1rb1P/PP4P1/6K1 w - -&quot;,&quot;prima&quot;:&quot;g2f3&quot;,&quot;linea&quot;:[&quot;e3e1&quot;,&quot;g1h2&quot;,&quot;e8e2&quot;,&quot;h2g3&quot;,&quot;e1g1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre ha usato la colonna e, aperta. L’attacco ha dato matto.&quot;,&quot;id&quot;:&quot;li-y4n5W&quot;,&quot;tit&quot;:&quot;Lichess y4n5W · difficoltà 925&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rqk/1p5R/2p1pn2/p2p2r1/8/1PP1PP2/P1Q1K3/1B5R b - -&quot;,&quot;prima&quot;:&quot;f6h7&quot;,&quot;linea&quot;:[&quot;h1h7&quot;,&quot;g8h7&quot;,&quot;c2h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha usato la colonna h, aperta. L’attacco ha dato matto.&quot;,&quot;id&quot;:&quot;li-uAYDh&quot;,&quot;tit&quot;:&quot;Lichess uAYDh · difficoltà 964&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/pp2rpp1/2pq1pp1/8/3P4/1PN1nP2/P1PQ2PP/2R1R1K1 b - -&quot;,&quot;prima&quot;:&quot;f6f5&quot;,&quot;linea&quot;:[&quot;e1e3&quot;,&quot;e7e3&quot;,&quot;d2e3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha usato la colonna e, aperta. L’attacco ha guadagnato materiale.&quot;,&quot;id&quot;:&quot;li-Sas3a&quot;,&quot;tit&quot;:&quot;Lichess Sas3a · difficoltà 968&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k5/6b1/2b2rNp/1p3p1P/4pB2/P1P5/1P4P1/3R3K w - -&quot;,&quot;prima&quot;:&quot;f4e5&quot;,&quot;linea&quot;:[&quot;f6g6&quot;,&quot;h5g6&quot;,&quot;g7e5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre ha usato la colonna g, semiaperta per il Nero. L’attacco ha guadagnato materiale.&quot;,&quot;id&quot;:&quot;li-kon8c&quot;,&quot;tit&quot;:&quot;Lichess kon8c · difficoltà 986&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k5/ppp1r1pp/8/4N3/8/1PP2b2/PbPB1P1P/R3KR2 w Q -&quot;,&quot;prima&quot;:&quot;a1b1&quot;,&quot;linea&quot;:[&quot;e7e5&quot;,&quot;d2e3&quot;,&quot;b2c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre ha usato la colonna e, aperta. L’attacco ha dato matto.&quot;,&quot;id&quot;:&quot;li-B9by3&quot;,&quot;tit&quot;:&quot;Lichess B9by3 · difficoltà 1151&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r1k/pp2n1rp/4bqpQ/2ppNpN1/3PnP2/2PBP3/PP4RP/5R1K w - -&quot;,&quot;prima&quot;:&quot;g5h7&quot;,&quot;linea&quot;:[&quot;g7h7&quot;,&quot;h6f8&quot;,&quot;f6f8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre ha usato la colonna h, semiaperta per il Nero. L’attacco ha guadagnato materiale.&quot;,&quot;id&quot;:&quot;li-K8ba9&quot;,&quot;tit&quot;:&quot;Lichess K8ba9 · difficoltà 1178&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2k2/q6p/1r4p1/4R3/8/p4Q2/5PPP/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;f8g8&quot;,&quot;linea&quot;:[&quot;e5e8&quot;,&quot;c8e8&quot;,&quot;e1e8&quot;,&quot;g8g7&quot;,&quot;f3f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha usato la colonna e, aperta. L’attacco ha dato matto.&quot;,&quot;id&quot;:&quot;li-O1g2R&quot;,&quot;tit&quot;:&quot;Lichess O1g2R · difficoltà 1225&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3rqr2/8/2p4k/ppp5/4P2Q/1P1P3P/P1P3P1/5R1K b - -&quot;,&quot;prima&quot;:&quot;e8h5&quot;,&quot;linea&quot;:[&quot;f1f6&quot;,&quot;h6g7&quot;,&quot;h4h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha usato la colonna f, aperta. L’attacco ha guadagnato materiale.&quot;,&quot;id&quot;:&quot;li-pIqAF&quot;,&quot;tit&quot;:&quot;Lichess pIqAF · difficoltà 1261&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/p2n4/1p1N2p1/2p1rp1Q/8/3P4/PPP5/1K3R1R b - -&quot;,&quot;prima&quot;:&quot;g6h5&quot;,&quot;linea&quot;:[&quot;f1g1&quot;,&quot;g8h8&quot;,&quot;h1h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha usato la colonna g, aperta. L’attacco ha dato matto.&quot;,&quot;id&quot;:&quot;li-yoHdm&quot;,&quot;tit&quot;:&quot;Lichess yoHdm · difficoltà 1315&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/1ppb1pp1/3p1n1p/p2Pr2P/2PR4/3B4/PPKN2P1/5R2 b - -&quot;,&quot;prima&quot;:&quot;d7g4&quot;,&quot;linea&quot;:[&quot;f1f6&quot;,&quot;g7f6&quot;,&quot;d4g4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha usato la colonna f, semiaperta per il Bianco. L’attacco ha guadagnato materiale.&quot;,&quot;id&quot;:&quot;li-DsevG&quot;,&quot;tit&quot;:&quot;Lichess DsevG · difficoltà 1364&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3kr3/pB3p1Q/4rq2/8/3p4/P3nPP1/1PP2R2/2R3K1 w - -&quot;,&quot;prima&quot;:&quot;b7e4&quot;,&quot;linea&quot;:[&quot;e8h8&quot;,&quot;h7h8&quot;,&quot;f6h8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre ha usato la colonna h, aperta. L’attacco ha guadagnato materiale.&quot;,&quot;id&quot;:&quot;li-qelNg&quot;,&quot;tit&quot;:&quot;Lichess qelNg · difficoltà 1492&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4q3/6kp/p1PP2p1/1p1Q1p2/1P1R4/P3r3/6PP/6K1 w - -&quot;,&quot;prima&quot;:&quot;d6d7&quot;,&quot;linea&quot;:[&quot;e3e1&quot;,&quot;g1f2&quot;,&quot;e8e3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre ha usato la colonna e, aperta. L’attacco ha dato matto.&quot;,&quot;id&quot;:&quot;li-BOHX0&quot;,&quot;tit&quot;:&quot;Lichess BOHX0 · difficoltà 1500&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr3r/1ppb1p2/2np4/pBb1p1q1/P3P3/1QPP4/1P2nPPN/R1B2R1K w - -&quot;,&quot;prima&quot;:&quot;c1g5&quot;,&quot;linea&quot;:[&quot;h8h2&quot;,&quot;h1h2&quot;,&quot;d8h8&quot;,&quot;g5h4&quot;,&quot;h8h4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre ha usato la colonna h, aperta. L’attacco ha dato matto.&quot;,&quot;id&quot;:&quot;li-2WuuH&quot;,&quot;tit&quot;:&quot;Lichess 2WuuH · difficoltà 1511&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/pp4pp/4r3/1q1p4/3P1P2/2Pp2P1/PP1Q3P/1R1R2K1 w - -&quot;,&quot;prima&quot;:&quot;d2d3&quot;,&quot;linea&quot;:[&quot;e6e1&quot;,&quot;g1g2&quot;,&quot;b5d3&quot;,&quot;d1d3&quot;,&quot;e1b1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre ha usato la colonna e, aperta. L’attacco ha guadagnato materiale.&quot;,&quot;id&quot;:&quot;li-C7g4V&quot;,&quot;tit&quot;:&quot;Lichess C7g4V · difficoltà 1600&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/1p3pp1/1q5p/pP1p4/P2Rn3/2r2NP1/4RPKP/3Q4 b - -&quot;,&quot;prima&quot;:&quot;b6f6&quot;,&quot;linea&quot;:[&quot;e2e4&quot;,&quot;d5e4&quot;,&quot;d4d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha usato la colonna e, aperta. L’attacco ha guadagnato materiale.&quot;,&quot;id&quot;:&quot;li-3wf1z&quot;,&quot;tit&quot;:&quot;Lichess 3wf1z · difficoltà 1621&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3rr1k1/p2b1p2/1p1p1Pp1/2p1p3/2P1P3/2PP1B2/P4K1R/R7 b - -&quot;,&quot;prima&quot;:&quot;e8e6&quot;,&quot;linea&quot;:[&quot;a1h1&quot;,&quot;e6f6&quot;,&quot;h2h8&quot;,&quot;g8g7&quot;,&quot;h1h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha usato la colonna h, aperta. L’attacco ha dato matto.&quot;,&quot;id&quot;:&quot;li-rSbzj&quot;,&quot;tit&quot;:&quot;Lichess rSbzj · difficoltà 1693&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4rr2/1pqb2kp/p4pp1/2pP4/P1B2RP1/1PN1nR2/2PQ3P/6K1 b - -&quot;,&quot;prima&quot;:&quot;d7g4&quot;,&quot;linea&quot;:[&quot;f3e3&quot;,&quot;c7f4&quot;,&quot;e3e7&quot;,&quot;e8e7&quot;,&quot;d2f4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha usato la colonna e, aperta. L’attacco ha guadagnato materiale.&quot;,&quot;id&quot;:&quot;li-QQap4&quot;,&quot;tit&quot;:&quot;Lichess QQap4 · difficoltà 1787&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Cerca le colonne senza pedoni tuoi e guarda dove portano.&quot;},&quot;id&quot;:&quot;sc23-64&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
