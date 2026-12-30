/* SCACCHI, CAPITOLO 22 — testi originali. File generato da SCACCHI/generatori/cap22.py: non modificare a mano. */
LIBRO.capitoli.sc22.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "La donna in g7",
     "tito": "Linee dritte e diagonali insieme",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;pezzo&quot;:&quot;wQ&quot;,&quot;fen&quot;:&quot;7k/8/5K2/8/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;g7&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;g7&quot;,&quot;g8&quot;,1],[&quot;g7&quot;,&quot;h7&quot;,1],[&quot;g7&quot;,&quot;h8&quot;,1]]},&quot;si&quot;:&quot;Tre direzioni diverse, una sola mossa. Due pezzi avrebbero bisogno di due mosse.&quot;,&quot;no&quot;:{&quot;h7&quot;:&quot;Qui nessuno la protegge, e il re nero la cattura.&quot;,&quot;g8&quot;:&quot;Qui nessuno la protegge, e il re nero la cattura.&quot;,&quot;g6&quot;:&quot;Il re non ha mosse, ma non è sotto scacco. Sarebbe stallo.&quot;,&quot;f7&quot;:&quot;Il re non ha mosse, ma non è sotto scacco. Sarebbe stallo.&quot;,&quot;e8&quot;:&quot;È scacco, ma il re esce in h7.&quot;},&quot;altro&quot;:&quot;Il re deve essere sotto scacco e non avere case. La donna vicina al re va protetta.&quot;,&quot;id&quot;:&quot;sc22-1&quot;}\"></div>",
     "nr": 1,
     "sv": "In g7 la donna è protetta dal re. Controlla h8 in diagonale, g8 lungo la colonna e h7 lungo la traversa. Una torre o un alfiere nella stessa casa lascerebbero una via di fuga.",
     "t": "Metti la donna bianca nella casa in cui dà matto. È una sola."
    },
    {
     "l": 1,
     "s": "3…&nbsp;Cc6",
     "tito": "Il cavallo guadagna un tempo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b8c6&quot;],&quot;si&quot;:&quot;Uno sviluppo e un attacco con la stessa mossa.&quot;,&quot;no&quot;:{&quot;c7c5&quot;:&quot;Attacca la donna, ma non sviluppa nessun pezzo e indebolisce la casa d5.&quot;},&quot;altro&quot;:&quot;Quale pezzo può uscire e attaccare d4?&quot;,&quot;id&quot;:&quot;sc22-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo va nella sua casa naturale e insieme attacca la donna. Anche la spinta in c5 la attaccherebbe, ma non svilupperebbe nessun pezzo.",
     "t": "La donna bianca è appena arrivata in d4. Attaccala sviluppando un pezzo."
    },
    {
     "l": 1,
     "s": "35…&nbsp;Db1+ 36.&nbsp;Ac1 Dxc1+ 37.&nbsp;Td1 Dxd1+ 38.&nbsp;De1 Dxe1#",
     "tito": "Sulla prima traversa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1q5k/3R1Qpp/4p3/2P5/B7/6PP/7K w - -&quot;,&quot;prima&quot;:&quot;f6e5&quot;,&quot;linea&quot;:[&quot;b7b1&quot;,&quot;a3c1&quot;,&quot;b1c1&quot;,&quot;d6d1&quot;,&quot;c1d1&quot;,&quot;e5e1&quot;,&quot;d1e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-3&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna scende in b1 e poi percorre la prima traversa. Ogni pezzo che si mette in mezzo viene catturato con scacco, e l’ultima cattura è matto.",
     "t": "Tocca al Nero. La donna, da sola, dà matto in quattro mosse.",
     "tag": "Lichess KKmWV"
    },
    {
     "l": 2,
     "s": "50.&nbsp;Dh7+ Rf8 51.&nbsp;Dxg7+ Re8 52.&nbsp;Df7#",
     "tito": "Accanto al re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/6p1/1p1r1pK1/p1p2P2/P1P5/2P4Q/8/8 b - -&quot;,&quot;prima&quot;:&quot;d6d1&quot;,&quot;linea&quot;:[&quot;h3h7&quot;,&quot;g8f8&quot;,&quot;h7g7&quot;,&quot;f8e8&quot;,&quot;g7f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-4&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco in g6 protegge le case g7, h7 e f7. La donna può quindi avvicinarsi senza paura, un passo alla volta.",
     "t": "Matto in tre mosse, tutte di donna.",
     "tag": "Lichess FOgt6"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Dal centro la donna raggiunge più case che da un angolo.&quot;,1,&quot;Sono 27 contro 21, su una scacchiera vuota.&quot;],[&quot;Se la donna è protetta, si può lasciare sotto l’attacco di un cavallo.&quot;,0,&quot;Il cavallo la cattura. Riprendendo si guadagnano 3 punti e se ne perdono 10.&quot;],[&quot;Attaccare la donna sviluppando un pezzo fa guadagnare un tempo.&quot;,1,&quot;L’avversario deve muovere un pezzo già mosso.&quot;],[&quot;Nella partita del Centro il Bianco perde subito la donna.&quot;,0,&quot;Perde soltanto un po’ di tempo.&quot;]],&quot;id&quot;:&quot;sc22-5&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ],
 "p2": [
  {
   "es": [
    {
     "l": 1,
     "s": "La torre di a8.",
     "tito": "Chi può riprendere?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r7/5pkp/6p1/8/8/1Q4P1/r4P1P/6K1 w - -&quot;,&quot;sol&quot;:[&quot;a8&quot;],&quot;si&quot;:&quot;La torre in a8 guarda tutta la colonna a.&quot;,&quot;aiuto&quot;:&quot;Cerca chi si trova sulla stessa linea della torre in a2.&quot;,&quot;id&quot;:&quot;sc22-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Le torri sono sulla stessa colonna. La seconda protegge la prima, e la donna può essere scambiata solo in perdita.",
     "t": "Il Nero ha appena catturato in a2. Se la donna riprendesse, quale pezzo nero la catturerebbe? Tocca la sua casa."
    },
    {
     "l": 1,
     "s": "45.&nbsp;De3+ b6 46.&nbsp;Dxf2",
     "tito": "Una torre fuori posto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/kp6/8/5p2/r3p3/1Q4P1/1P3r2/1K6 b - -&quot;,&quot;prima&quot;:&quot;a4a6&quot;,&quot;linea&quot;:[&quot;b3e3&quot;,&quot;b7b6&quot;,&quot;e3f2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-7&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa e3 è sulla diagonale del re nero e accanto alla torre in f2. Le due torri nere sono lontane e non si proteggono.",
     "t": "Il Nero ha due torri per la donna, ma sono separate. Guadagnane una.",
     "tag": "Lichess gulsm"
    },
    {
     "l": 2,
     "s": "46…&nbsp;Dh5+ 47.&nbsp;Th3 Dxe2",
     "tito": "Il re non aiuta le sue torri",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p6k/7p/5q2/8/6R1/2R3PK/8 w - -&quot;,&quot;prima&quot;:&quot;c2e2&quot;,&quot;linea&quot;:[&quot;f5h5&quot;,&quot;g3h3&quot;,&quot;h5e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in h5 attacca anche la torre in e2, lungo la diagonale h5–e2. Se il re va in g1, la donna cattura lo stesso.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess C11ot"
    },
    {
     "l": 2,
     "s": "40.&nbsp;Db6+ Rh7 41.&nbsp;Dxd8",
     "tito": "Attraverso la sesta traversa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6r1/Qp3p2/7k/8/8/4KR1P/6q1/8 b - -&quot;,&quot;prima&quot;:&quot;g8d8&quot;,&quot;linea&quot;:[&quot;a7b6&quot;,&quot;h6h7&quot;,&quot;b6d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa b6 la donna dà scacco lungo la sesta traversa e attacca la torre in d8 lungo la diagonale. La torre è indifesa.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess zz0Iu"
    },
    {
     "l": 2,
     "s": "1…&nbsp;Tba8",
     "tito": "Due torri contro un pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1r6/r4pkp/6p1/8/8/8/P1Q2PPP/6K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b8a8&quot;],&quot;si&quot;:&quot;Torri unite contro un pedone debole. È il caso in cui valgono più della donna.&quot;,&quot;no&quot;:{&quot;a7a2&quot;:&quot;Il pedone è ancora difeso dalla donna, che cattura la torre senza perdere nulla.&quot;,&quot;b8b2&quot;:&quot;La donna in c2 cattura la torre.&quot;,&quot;b8b1&quot;:&quot;La donna in c2 cattura la torre.&quot;},&quot;altro&quot;:&quot;Quale torre non guarda ancora la colonna a?&quot;,&quot;id&quot;:&quot;sc22-10&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna può difendere una casa una volta sola. Con le torri una dietro l’altra gli attaccanti diventano due, e il pedone in a2 cade.",
     "t": "Il Nero ha due torri per la donna. Aggiungi un secondo attaccante contro il pedone in a2."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Donna e due torri valgono uguale, quindi lo scambio è sempre indifferente.&quot;,0,&quot;Il conto è pari, ma decide la posizione.&quot;],[&quot;In difesa di un pedone la donna conta come un solo difensore.&quot;,1,&quot;Se gli attaccanti sono due, il pedone cade.&quot;],[&quot;Pezzi sparsi e indifesi favoriscono la donna.&quot;,1,&quot;Può attaccarne due con una mossa.&quot;],[&quot;Tre pezzi leggeri non possono mai resistere alla donna.&quot;,0,&quot;Se si proteggono a vicenda possono farlo benissimo.&quot;]],&quot;id&quot;:&quot;sc22-11&quot;}\"></div>",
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
     "l": 1,
     "s": "g4",
     "tito": "L’incrocio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2r3k1/4qp1p/p4p2/3p4/P4Q2/6P1/2pRPP1P/1rR3K1 w - -&quot;,&quot;sol&quot;:[&quot;g4&quot;],&quot;si&quot;:&quot;La colonna g e la diagonale g4–c8 si incontrano lì.&quot;,&quot;aiuto&quot;:&quot;Il re è sulla colonna g. Da quale sua casa si vede anche c8?&quot;,&quot;id&quot;:&quot;sc22-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Da g4 la donna guarda g8 lungo la colonna e c8 lungo la diagonale.",
     "t": "La donna bianca vuole dare scacco e attaccare nello stesso momento la torre in c8. Tocca la casa in cui deve andare."
    },
    {
     "l": 1,
     "s": "10.&nbsp;Dxc6+ Cd7 11.&nbsp;Dxa8",
     "tito": "Un pedone apre la strada",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1kbnr/5ppp/p1p1p3/1pp1q3/8/2NPBQ2/PPP2PPP/R3K1NR b KQkq -&quot;,&quot;prima&quot;:&quot;g8f6&quot;,&quot;linea&quot;:[&quot;f3c6&quot;,&quot;f6d7&quot;,&quot;c6a8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-13&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura in c6 con scacco. Dalla stessa casa attacca la torre in a8, che un pezzo interposto in d7 non può salvare.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess txozg"
    },
    {
     "l": 2,
     "s": "36…&nbsp;Df1+ 37.&nbsp;Rh2 Dxa6",
     "tito": "Una diagonale intera",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/5qp1/R3p3/8/1p1P2Q1/1P2n2P/P4PP1/6K1 w - -&quot;,&quot;prima&quot;:&quot;f2e3&quot;,&quot;linea&quot;:[&quot;f7f1&quot;,&quot;g1h2&quot;,&quot;f1a6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-14&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa f1 è vicina al re bianco e si trova sulla diagonale che arriva in a6, dove la torre è indifesa.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess k1iYR"
    },
    {
     "l": 2,
     "s": "13…&nbsp;Dc4+ 14.&nbsp;De2 Dxf4",
     "tito": "Lungo la quarta traversa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/ppqnnppp/4p3/3pP3/1P6/2P2N2/P4QPP/RNB2K1R w kq -&quot;,&quot;prima&quot;:&quot;c1f4&quot;,&quot;linea&quot;:[&quot;c7c4&quot;,&quot;f2e2&quot;,&quot;c4f4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa c4 la donna dà scacco lungo la diagonale e guarda l’alfiere in f4 lungo la traversa. Interporre un pezzo non basta a difenderlo.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess nN1lM"
    },
    {
     "l": 3,
     "s": "26…&nbsp;Dg4+ 27.&nbsp;Rf1 Dh3+ 28.&nbsp;Re1 Dxh6",
     "tito": "Due passi verso l’alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/5p1p/p3pb1B/1p6/3Q4/1P2Pq2/P4P1P/6K1 w - -&quot;,&quot;prima&quot;:&quot;d4d7&quot;,&quot;linea&quot;:[&quot;f3g4&quot;,&quot;g1f1&quot;,&quot;g4h3&quot;,&quot;f1e1&quot;,&quot;h3h6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in g4 spinge il re in f1. Da h3 la donna dà un altro scacco e guarda anche l’alfiere in h6, lungo la colonna.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess sErWu"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;I due bersagli di un doppio attacco possono essere molto lontani fra loro.&quot;,1,&quot;Basta che le linee si incrocino nella casa della donna.&quot;],[&quot;La donna deve essere vicina al pezzo che vuole attaccare.&quot;,0,&quot;La distanza non conta, contano gli ostacoli.&quot;],[&quot;Uno scacco intermedio può servire solo a raggiungere una casa migliore.&quot;,1,&quot;È il percorso a zigzag.&quot;],[&quot;Il Nero, nel gambetto di donna, può sempre difendere c4 con b5 senza rischi.&quot;,0,&quot;La diagonale verso a8 si indebolisce.&quot;]],&quot;id&quot;:&quot;sc22-17&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "L’alfiere in g5.",
     "tito": "Che cosa cade?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1b1kb1r/pp1n1ppp/2p1p3/q5B1/2PPp3/2N1P3/PP1N1PPP/R2QK2R b KQkq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g5&quot;],&quot;si&quot;:&quot;La donna lo raggiunge senza ostacoli.&quot;,&quot;aiuto&quot;:&quot;Segui la donna in a5 in tutte le direzioni.&quot;,&quot;id&quot;:&quot;sc22-18&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera in a5 controlla la quinta traversa. Con il pedone passato in e4 la traversa è libera.",
     "t": "Il Bianco ha appena giocato il cavallo in d2. Tocca il pezzo bianco che il Nero può catturare gratis."
    },
    {
     "l": 2,
     "s": "9.&nbsp;Ce5",
     "tito": "Un cavallo in mezzo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1kb1r/pp1n1ppp/2p1p3/q5B1/2PPp3/2N1PN2/PP3PPP/R2QK2R w KQkq -&quot;,&quot;sol&quot;:[&quot;f3e5&quot;],&quot;si&quot;:&quot;Un’ostruzione difensiva.&quot;,&quot;no&quot;:{&quot;f3d2&quot;:&quot;La quinta traversa resta aperta e la donna prende in g5.&quot;},&quot;altro&quot;:&quot;Il cavallo può mettersi sulla linea fra a5 e g5.&quot;,&quot;id&quot;:&quot;sc22-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in f3 e l’alfiere in g5 sono attaccati insieme. In e5 il cavallo si salva e chiude la quinta traversa.",
     "t": "Il pedone in e4 attacca il cavallo, la donna attacca l’alfiere. Trova la mossa che li salva entrambi."
    },
    {
     "l": 1,
     "s": "16.&nbsp;Dc4+ Rh8 17.&nbsp;Dxg4",
     "tito": "Scacco e poi di lato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/pp1np1bp/4b1p1/2p5/7P/2N2N2/PPP1Q1P1/R1B1R1K1 b - -&quot;,&quot;prima&quot;:&quot;e6g4&quot;,&quot;linea&quot;:[&quot;e2c4&quot;,&quot;g8h8&quot;,&quot;c4g4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-20&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna va in c4 con scacco e si trova sulla stessa traversa dell’alfiere in g4, che il cavallo in d7 non difende.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess ZEtLe"
    },
    {
     "l": 2,
     "s": "7…&nbsp;Da5+ 8.&nbsp;Ad2 Dxf5",
     "tito": "La quinta traversa del Nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1qkbnr/pp2p1pp/2p5/5p2/3PB3/8/PPP2PPP/R1BQK1NR w KQkq -&quot;,&quot;prima&quot;:&quot;e4f5&quot;,&quot;linea&quot;:[&quot;d8a5&quot;,&quot;c1d2&quot;,&quot;a5f5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in a5 sfrutta la diagonale del re e, insieme, la quinta traversa. L’alfiere in f5 non è protetto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess 1lWoW"
    },
    {
     "l": 2,
     "s": "10…&nbsp;Dxc3+ 11.&nbsp;Ad2 Dxd4",
     "tito": "Il pedone in c3",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k1nr/pp3ppp/2n1p3/q2pP3/3p1P2/P1P5/2P1N1PP/R1BQKB1R w KQkq -&quot;,&quot;prima&quot;:&quot;e2d4&quot;,&quot;linea&quot;:[&quot;a5c3&quot;,&quot;c1d2&quot;,&quot;c3d4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-22&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura il pedone con scacco. L’alfiere si interpone in d2 e chiude la colonna d, che collegava la donna bianca al cavallo in d4.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess nwSUs"
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 2,
     "s": "5.&nbsp;Cd5",
     "tito": "La punizione",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1k1nr/pppp1ppp/2n2q2/2b1p3/2B1P1Q1/2N5/PPPP1PPP/R1B1K1NR w KQkq -&quot;,&quot;sol&quot;:[&quot;c3d5&quot;],&quot;si&quot;:&quot;Il cavallo colpisce f6 e guarda c7.&quot;,&quot;no&quot;:{&quot;g4f3&quot;:&quot;Offre il cambio delle donne e perde il vantaggio.&quot;},&quot;altro&quot;:&quot;Quale pezzo bianco può attaccare f6 in una mossa?&quot;,&quot;id&quot;:&quot;sc22-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo attacca la donna e prepara lo scacco in c7, che colpirebbe re e torre. La cattura in f2 non salva il Nero.",
     "t": "La donna nera ha appena difeso g7. Trova la mossa che la attacca e crea una seconda minaccia."
    },
    {
     "l": 2,
     "s": "c7 e g7",
     "tito": "Due minacce insieme",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1b1k1nr/pppp1ppp/2n5/2bNp3/2B1P1Q1/8/PPPP1qPP/R1BK2NR b kq -&quot;,&quot;sol&quot;:[&quot;c7&quot;,&quot;g7&quot;],&quot;si&quot;:&quot;Il Nero deve parare due minacce con una mossa.&quot;,&quot;aiuto&quot;:&quot;Una è la minaccia della donna, l’altra quella del cavallo.&quot;,&quot;id&quot;:&quot;sc22-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in d5 controlla c7, la donna in g4 attacca g7. Il re in f8 risponde a entrambe.",
     "t": "Il Bianco ha appena mosso il re. Tocca le due case nere in cui minaccia di entrare al prossimo turno guadagnando materiale."
    },
    {
     "l": 2,
     "s": "14.&nbsp;Ce7+ Cxe7 15.&nbsp;Axf7#",
     "tito": "Un matto più semplice",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b3kr/ppp2p1p/1bnp1R1B/2qNp3/2B1P3/2PP3N/PP4PP/R2K4 w - -&quot;,&quot;linea&quot;:[&quot;d5e7&quot;,&quot;c6e7&quot;,&quot;c4f7&quot;],&quot;si&quot;:&quot;Due strade portano al matto. Philidor scelse la più spettacolare.&quot;,&quot;no&quot;:{&quot;f6g6&quot;:&quot;È la mossa della partita e dà matto anche questa. Qui cerchiamo quella di cavallo.&quot;},&quot;id&quot;:&quot;sc22-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo nero è costretto a catturare. L’alfiere dà matto in f7, protetto dalla torre in f6, e l’altro alfiere controlla f8 e g7.",
     "t": "Nella partita il Bianco sacrificò la torre in g6. Trova l’altro matto in due mosse, che comincia con il cavallo."
    },
    {
     "l": 1,
     "s": "12.&nbsp;De5+ Ae6 13.&nbsp;Dxe6#",
     "tito": "Il re rimasto al centro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bq1b1r/ppp1k1p1/2N4p/7Q/2B1p3/8/PPPP1PPP/R1B3K1 b - -&quot;,&quot;prima&quot;:&quot;b7c6&quot;,&quot;linea&quot;:[&quot;h5e5&quot;,&quot;c8e6&quot;,&quot;e5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-26&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco in e5. L’alfiere si interpone in e6, ma l’alfiere bianco in c4 sostiene la cattura e la donna dà matto.",
     "t": "Il Nero ha perso tempo in apertura. Matto in due mosse.",
     "tag": "Lichess 5DuBD"
    },
    {
     "l": 2,
     "s": "4.&nbsp;Dg4",
     "tito": "Un’uscita con uno scopo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq -&quot;,&quot;sol&quot;:[&quot;d1g4&quot;],&quot;si&quot;:&quot;È la quarta mossa di Philidor.&quot;,&quot;no&quot;:{&quot;d1h5&quot;:&quot;Anche qui c’è una minaccia, contro f7. Quel pedone però è difeso dal re, e quello in h7 dalla torre.&quot;,&quot;d1f3&quot;:&quot;La donna guarda f7, che è difeso dal re.&quot;},&quot;altro&quot;:&quot;Quale pedone vicino al re nero non ha nessun difensore?&quot;,&quot;id&quot;:&quot;sc22-27&quot;}\"></div>",
     "nr": 1,
     "sv": "In g4 la donna attacca il pedone g7, che nessuno difende, e se il Nero la scaccia con il cavallo in f6 il pedone cade lo stesso. La minaccia è vera, quindi l’uscita è giustificata.",
     "t": "Di solito la donna non esce così presto. Qui però può attaccare un pedone nero che nessuno difende. Trova la mossa."
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 2,
     "s": "10.&nbsp;axb3",
     "tito": "Nessuna casa sicura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnb1k1nr/pppp1ppp/8/8/3PP3/2N2Q2/PPq3R1/R1B1KB2 b Qkq -&quot;,&quot;prima&quot;:&quot;c2b3&quot;,&quot;sol&quot;:[&quot;a2b3&quot;],&quot;si&quot;:&quot;Lo stesso sarebbe successo in tutte le altre case.&quot;,&quot;altro&quot;:&quot;Chi controlla la casa b3?&quot;,&quot;id&quot;:&quot;sc22-28&quot;}\"></div>",
     "nr": 1,
     "sv": "In b3 la prende il pedone, in d3 l’alfiere o la donna, in a4 il cavallo. Ogni casa raggiungibile è controllata da almeno un pezzo bianco.",
     "t": "La torre in g2 ha attaccato la donna nera, che scappa da c2 in b3. Dimostra che non era una casa sicura."
    },
    {
     "l": 1,
     "s": "9…&nbsp;Ag4 10.&nbsp;Cxc5 Axf3",
     "tito": "Una donna troppo curiosa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqk2r/ppp2pp1/3p1n1p/2b1p3/N3P3/3P1nP1/PPP2PBP/R1BQ1RK1 w kq -&quot;,&quot;prima&quot;:&quot;d1f3&quot;,&quot;linea&quot;:[&quot;c8g4&quot;,&quot;a4c5&quot;,&quot;g4f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-29&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna bianca in f3 ha intorno soltanto pezzi propri. L’alfiere la attacca da g4, protetto dal cavallo in f6, e la cattura alla mossa seguente.",
     "t": "Tocca al Nero. Intrappola la donna bianca.",
     "tag": "Lichess fubXM"
    },
    {
     "l": 2,
     "s": "15.&nbsp;Af4 Dxf4 16.&nbsp;Dxf4",
     "tito": "In mezzo ai pezzi bianchi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn2kb1r/pp3ppp/4p1b1/3p4/3P2P1/4BNqP/PPPQ2B1/R4K1R b kq -&quot;,&quot;prima&quot;:&quot;b8c6&quot;,&quot;linea&quot;:[&quot;e3f4&quot;,&quot;g3f4&quot;,&quot;d2f4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-30&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in f4 attacca la donna in g3 ed è protetto dalla donna in d2. Non c’è nessuna casa libera.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess hYMbT"
    },
    {
     "l": 2,
     "s": "15.&nbsp;Af4 Dxf4 16.&nbsp;Txf4",
     "tito": "Al centro, ma senza uscite",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/ppq1bppp/4bn2/2p1P3/2Pp4/P2P2N1/1P2B1PP/R1BQ1RK1 b - -&quot;,&quot;prima&quot;:&quot;c7e5&quot;,&quot;linea&quot;:[&quot;c1f4&quot;,&quot;e5f4&quot;,&quot;f1f4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-31&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera in e5 si trova al centro, ma le case intorno sono controllate. L’alfiere la attacca ed è protetto dalla torre in f1.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess dgCai"
    },
    {
     "l": 3,
     "s": "31.&nbsp;Te1 Dxe1 32.&nbsp;Cxe1",
     "tito": "Una torre contro la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2b2pkp/1p4p1/p1qR4/5p2/2P2NP1/PP4KP/3R4 b - -&quot;,&quot;prima&quot;:&quot;c5e3&quot;,&quot;linea&quot;:[&quot;d1e1&quot;,&quot;e3e1&quot;,&quot;f3e1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-32&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in e1 attacca la donna ed è protetta dal cavallo in f3. Le case di fuga lungo la terza traversa e le diagonali sono tutte controllate.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess iWbxH"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Una donna si perde solo per un doppio attacco.&quot;,0,&quot;Può restare semplicemente senza case.&quot;],[&quot;Conviene che il pezzo che attacca la donna sia protetto.&quot;,1,&quot;Se fosse indifeso la donna lo catturerebbe.&quot;],[&quot;Prima di catturare un pedone lontano bisogna cercare la strada del ritorno.&quot;,1,&quot;È la domanda che il Nero non si è fatto in h2.&quot;],[&quot;Due pedoni in più compensano sempre un ritardo di sviluppo.&quot;,0,&quot;Nell’esempio il Bianco ha un vantaggio decisivo.&quot;]],&quot;id&quot;:&quot;sc22-33&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 1,
     "s": "5.&nbsp;Ab5",
     "tito": "Tenere la donna al centro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqkbnr/ppp2ppp/2np4/8/3QP3/5N2/PPP2PPP/RNB1KB1R w KQkq -&quot;,&quot;sol&quot;:[&quot;f1b5&quot;],&quot;si&quot;:&quot;Un pezzo inchiodato è un attaccante finto.&quot;,&quot;altro&quot;:&quot;La diagonale a4–e8 è aperta.&quot;,&quot;id&quot;:&quot;sc22-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c6 è inchiodato al re e non può catturare in d4.",
     "t": "Il cavallo attacca la donna. Trova la mossa che le permette di restare in d4."
    },
    {
     "l": 1,
     "s": "18.&nbsp;De5#",
     "tito": "Matto dal centro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b4r/pp2R1b1/1np2kqp/8/3P4/8/PPP1QPPP/R1B3K1 b - -&quot;,&quot;prima&quot;:&quot;b6d5&quot;,&quot;linea&quot;:[&quot;e2e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-35&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in e5 è protetta dal pedone in d4. Il re in f6 è circondato dai propri pezzi e dalla torre in e7.",
     "t": "Matto in una mossa.",
     "tag": "Lichess vzPVt"
    },
    {
     "l": 2,
     "s": "12.&nbsp;Dd5+ Rf8 13.&nbsp;Df7#",
     "tito": "Dalla colonna alla diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bq2kr/pp1pb1pp/5n2/n3Q1N1/3PP3/8/PP3PPP/RNB1K2R b KQ -&quot;,&quot;prima&quot;:&quot;f6g4&quot;,&quot;linea&quot;:[&quot;e5d5&quot;,&quot;g8f8&quot;,&quot;d5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in d5 spinge il re in f8. La donna entra poi in f7, protetta dal cavallo in g5.",
     "t": "Matto in due mosse.",
     "tag": "Lichess R1E1I"
    },
    {
     "l": 3,
     "s": "37.&nbsp;De4 g6 38.&nbsp;Dxa8",
     "tito": "Due torri da difendere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r7/p3Qppk/1p1p1r2/2p2P2/2P5/7K/P4P2/8 b - -&quot;,&quot;prima&quot;:&quot;f6f5&quot;,&quot;linea&quot;:[&quot;e7e4&quot;,&quot;g7g6&quot;,&quot;e4a8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-37&quot;}\"></div>",
     "nr": 1,
     "sv": "In e4 la donna attacca le due torri nere, su due diagonali diverse. Il Nero può salvarne una sola.",
     "t": "Tocca al Bianco. Una mossa tranquilla porta la donna al centro.",
     "tag": "Lichess ySgeJ"
    },
    {
     "l": 3,
     "s": "33.&nbsp;De5+ Rc6 34.&nbsp;Tc2+ Rb6 35.&nbsp;Dc5#",
     "tito": "Re al centro, donna al centro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7Q/1p1qkp2/p5pp/5p2/8/P5PP/1P2R2K/3r4 b - -&quot;,&quot;prima&quot;:&quot;e7d6&quot;,&quot;linea&quot;:[&quot;h8e5&quot;,&quot;d6c6&quot;,&quot;e2c2&quot;,&quot;c6b6&quot;,&quot;e5c5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-38&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in e5 spinge il re sulla colonna c. Dopo lo scacco di torre in c2 il re va in b6, e la donna dà matto in c5 protetta dalla torre.",
     "t": "Matto in tre mosse.",
     "tag": "Lichess jUwpZ"
    },
    {
     "l": 2,
     "s": "5…&nbsp;Ad7",
     "tito": "Di nuovo in pericolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqkbnr/ppp2ppp/2np4/1B6/3QP3/5N2/PPP2PPP/RNB1K2R b KQkq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c8d7&quot;],&quot;si&quot;:&quot;Un cavallo libero in c6 è il primo nemico di una donna al centro.&quot;,&quot;no&quot;:{&quot;a7a6&quot;:&quot;Attacca l’alfiere, ma il cavallo resta inchiodato e nessun pezzo si sviluppa.&quot;,&quot;g8f6&quot;:&quot;È una buona mossa di sviluppo, ma il cavallo in c6 resta inchiodato.&quot;},&quot;altro&quot;:&quot;Quale pezzo può mettersi fra c6 ed e8?&quot;,&quot;id&quot;:&quot;sc22-39&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si mette fra il cavallo e il re. Il cavallo non è più inchiodato e può catturare in d4. Per questo il Bianco cambia in c6.",
     "t": "La donna bianca resta in d4 perché il cavallo in c6 è inchiodato. Sviluppa un pezzo che toglie l’inchiodatura e rinnova la minaccia."
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 1,
     "s": "12…&nbsp;Dd3",
     "tito": "La casa del blocco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq2k1/p1p2ppp/2p1r3/1pb5/8/2P2B2/PP1P1PPP/R1BQ1RK1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d8d3&quot;],&quot;si&quot;:&quot;La donna blocca il pedone e paralizza mezza posizione.&quot;,&quot;altro&quot;:&quot;Metti la donna proprio davanti al pedone che vuole avanzare.&quot;,&quot;id&quot;:&quot;sc22-40&quot;}\"></div>",
     "nr": 1,
     "sv": "In d3 la donna ferma il pedone d2 e chiude l’alfiere in c1. Nessun pezzo bianco può attaccarla subito.",
     "t": "Il Bianco prepara la spinta in d4. Impediscila e chiudi il suo lato di donna."
    },
    {
     "l": 2,
     "s": "d2",
     "tito": "Il tappo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r1b3k1/p1p2ppp/2p1r3/1pb5/8/2Pq1B2/PP1P1PPP/R1BQ1RK1 w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d2&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;c1&quot;,&quot;a1&quot;],&quot;fr&quot;:[[&quot;d3&quot;,&quot;d2&quot;,1]]},&quot;si&quot;:&quot;La donna in d3 lo blocca, e mezza posizione bianca resta ferma.&quot;,&quot;per&quot;:{&quot;b2&quot;:&quot;Questo pedone può ancora avanzare, la donna non lo ferma.&quot;,&quot;c3&quot;:&quot;Il pedone in c3 non sta sulla strada dell’alfiere e può avanzare.&quot;},&quot;aiuto&quot;:&quot;Un pedone è bloccato quando la casa davanti è occupata.&quot;,&quot;id&quot;:&quot;sc22-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Finché il pedone d2 non si muove, l’alfiere in c1 non può uscire lungo la sua diagonale e separa la torre in a1 dall’altra.",
     "t": "L’alfiere in c1 e la torre in a1 non riescono a entrare in gioco. Tocca il pedone bianco, fermato dalla donna nera, che chiude la strada a tutti e due."
    },
    {
     "l": 2,
     "s": "g2",
     "tito": "La minaccia finale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4r1k1/p1p2ppp/Q1p3r1/8/1P6/2P4b/R2P1b1P/2BR3K w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g2&quot;],&quot;si&quot;:&quot;Per evitarlo il Bianco deve restituire la donna.&quot;,&quot;aiuto&quot;:&quot;La torre in g6 protegge un’intera colonna.&quot;,&quot;id&quot;:&quot;sc22-42&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in h3 può tornare in g2 con scacco. Il re non ha case, perché g1 è controllata dall’alfiere in f2.",
     "t": "È la posizione dopo la ventiquattresima mossa nera. Tocca la casa in cui il Nero minaccia di dare matto."
    },
    {
     "l": 2,
     "s": "20…&nbsp;Dxf1+ 21.&nbsp;Rxf1 Te1#",
     "tito": "Lo stesso schema",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3rk2/pb1p1p1Q/1p5p/3P2p1/1b6/6B1/PPB1qPPP/R4RK1 w - -&quot;,&quot;prima&quot;:&quot;c2d1&quot;,&quot;linea&quot;:[&quot;e2f1&quot;,&quot;g1f1&quot;,&quot;e8e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-43&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura in f1 con scacco e il re è costretto a riprendere. La torre dà matto in e1, protetta dall’alfiere in b4, come nella variante della partita.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess ANKrZ"
    },
    {
     "l": 3,
     "s": "28…&nbsp;Db1+ 29.&nbsp;Txb1 Txb1+ 30.&nbsp;De1 Txe1#",
     "tito": "Due torri dietro la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r4k1/5ppp/1nR5/Q3Nq2/3P4/4PbP1/5P1P/6K1 w - -&quot;,&quot;prima&quot;:&quot;c6b6&quot;,&quot;linea&quot;:[&quot;f5b1&quot;,&quot;b6b1&quot;,&quot;b8b1&quot;,&quot;a5e1&quot;,&quot;b1e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-44&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si offre in b1 con scacco e attira lì la torre bianca. La torre nera la cattura ed entra sulla prima traversa, e l’alfiere in f3 toglie al re la casa g2.",
     "t": "Matto in tre mosse.",
     "tag": "Lichess wkV6j"
    },
    {
     "l": 2,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Una donna può essere usata per bloccare un pedone.&quot;,1,&quot;È quello che fa in d3.&quot;],[&quot;Il sacrificio in f3 apre la colonna g alla torre.&quot;,1,&quot;Il pedone g2 deve catturare.&quot;],[&quot;Con il re in h1 il Bianco non aveva nessuna difesa migliore di quella giocata.&quot;,0,&quot;Portando la donna in d3 avrebbe resistito di più.&quot;],[&quot;La mossa c3 attaccava la donna nera.&quot;,0,&quot;Preparava la spinta in d4, ma lasciava indifesa la casa d3.&quot;]],&quot;id&quot;:&quot;sc22-45&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "e8 e h7",
     "tito": "Una scoperta con due bersagli",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r3q1k1/pp1bbpp1/2nNp2p/6N1/2B5/P3P3/1PQ2PPP/3R2K1 b - -&quot;,&quot;sol&quot;:[&quot;e8&quot;,&quot;h7&quot;],&quot;si&quot;:&quot;È un attacco di scoperta, con il cavallo che scopre la donna.&quot;,&quot;aiuto&quot;:&quot;Guarda che cosa attacca il cavallo e quale diagonale ha liberato.&quot;,&quot;id&quot;:&quot;sc22-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dalla casa d6 attacca la donna in e8. Lasciando e4 ha aperto la diagonale c2–h7, e la donna bianca può entrare in h7 con scacco.",
     "t": "Euwe ha appena portato il cavallo da e4 in d6. Tocca la casa della donna nera e quella, vicina al re, in cui ora può entrare la donna bianca con scacco."
    },
    {
     "l": 1,
     "s": "23.&nbsp;Dh8+ Re7 24.&nbsp;Dxa8",
     "tito": "Dall’angolo all’angolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4k2/pp1q1ppQ/2n1p3/6p1/2B5/P3P3/1P3PPP/6K1 w - -&quot;,&quot;linea&quot;:[&quot;h7h8&quot;,&quot;f8e7&quot;,&quot;h8a8&quot;],&quot;si&quot;:&quot;È un’infilata attraverso il re.&quot;,&quot;id&quot;:&quot;sc22-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco sull’ottava traversa costringe il re a spostarsi, e la torre in a8 resta senza difesa.",
     "t": "Tocca al Bianco, che ha appena perso una torre. Riprendi il materiale in due mosse."
    },
    {
     "l": 2,
     "s": "24…&nbsp;Dd1+",
     "tito": "L’altra donna si sveglia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;Q7/pp1qkpp1/2n1p3/6p1/2B5/P3P3/1P3PPP/6K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d7d1&quot;],&quot;si&quot;:&quot;Uno scacco che costringe il Bianco a difendersi. Così Taimanov ottenne il suo controgioco.&quot;,&quot;altro&quot;:&quot;La colonna d è libera. C’è uno scacco sulla prima traversa.&quot;,&quot;id&quot;:&quot;sc22-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Il conto è pari, 11 punti presi e 11 dati da ciascuno, ma la donna bianca è finita nell’angolo. Quella nera entra sulla colonna d, l’alfiere deve tornare in f1 e il pedone in b2 cadrà.",
     "t": "La donna bianca ha ripreso il materiale in a8, ma ora è lontana dal suo re. Entra con la donna nera guadagnando un tempo."
    },
    {
     "l": 2,
     "s": "34…&nbsp;Dh4#",
     "tito": "La ritirata sbagliata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6Q1/pp3ppP/2n1pk2/6q1/P7/4P3/5pPK/5B2 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g5h4&quot;],&quot;si&quot;:&quot;Matto. Il Bianco doveva catturare in f2.&quot;,&quot;altro&quot;:&quot;Cerca uno scacco di donna sulla colonna h.&quot;,&quot;id&quot;:&quot;sc22-49&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in f2 toglie g1 al re, e la donna controlla la colonna h e la casa g3.",
     "t": "Dopo lo scacco del pedone in f2 Euwe catturò con il re. Se avesse giocato il re in h2, che cosa sarebbe successo?"
    },
    {
     "l": 2,
     "s": "22…&nbsp;Dxe3+ 23.&nbsp;Rxg4 Df4+ 24.&nbsp;Rh5 Dh4#",
     "tito": "Il re nella tempesta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/1p3p1p/2p5/p5p1/P1Pq2b1/1Q1Br1K1/1PPB2PP/R6R w - -&quot;,&quot;prima&quot;:&quot;d2e3&quot;,&quot;linea&quot;:[&quot;d4e3&quot;,&quot;g3g4&quot;,&quot;e3f4&quot;,&quot;g4h5&quot;,&quot;f4h4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-50&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura in e3 con scacco e il re prende l’alfiere in g4. Segue lo scacco in f4, e il re trova il matto sul bordo.",
     "t": "Matto in tre mosse, tutte di donna.",
     "tag": "Lichess RReTg"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Con i re scoperti le donne possono arrivare a dare scacchi continui.&quot;,1,&quot;È una delle ragioni della patta.&quot;],[&quot;Dopo la presa in a8 la donna bianca era vicina al proprio re.&quot;,0,&quot;Era nell’angolo opposto, e quella nera ne approfittò.&quot;],[&quot;In c2 la donna bianca era uscita presto ma in una casa sicura.&quot;,1,&quot;Nessun pezzo nero poteva attaccarla facilmente.&quot;],[&quot;Euwe promosse un pedone e vinse.&quot;,0,&quot;La seconda donna compensò quella catturata dal cavallo, e la partita finì patta.&quot;]],&quot;id&quot;:&quot;sc22-51&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 2,
     "s": "34.&nbsp;Dxg5+ Cxg5 35.&nbsp;Cf5+ Rf6 36.&nbsp;Cxd6",
     "tito": "Un prestito con gli interessi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1bqp2k1/4n3/6r1/1p5N/4Q2P/1P3PP1/4R2K b - -&quot;,&quot;prima&quot;:&quot;c7d6&quot;,&quot;linea&quot;:[&quot;e3g5&quot;,&quot;e6g5&quot;,&quot;h4f5&quot;,&quot;g7f6&quot;,&quot;f5d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-52&quot;}\"></div>",
     "nr": 1,
     "sv": "È un sacrificio tattico. Il cavallo nero cattura la donna e lascia e6, lo scacco in f5 attacca insieme il re e la donna in d6. Le mosse sono forzate, e alla fine il Bianco ha guadagnato una torre.",
     "t": "Tocca al Bianco. Dai la donna, riprendila due mosse dopo e conta che cosa hai guadagnato.",
     "tag": "Lichess 4PMxS"
    },
    {
     "l": 1,
     "s": "24.&nbsp;Dxh7+ Rxh7 25.&nbsp;Th5#",
     "tito": "Il re sulla colonna h",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1r1k/4Nppp/1b6/pp2R2Q/8/P6P/1Pq3P1/R6K b - -&quot;,&quot;prima&quot;:&quot;c2b2&quot;,&quot;linea&quot;:[&quot;h5h7&quot;,&quot;h8h7&quot;,&quot;e5h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-53&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna attira il re in h7. La torre dà matto in h5, mentre il cavallo in e7 controlla g8 e g6.",
     "t": "Matto in due mosse.",
     "tag": "Lichess TnyS6"
    },
    {
     "l": 2,
     "s": "25.&nbsp;Dh8+ Axh8 26.&nbsp;Txh8#",
     "tito": "Un alfiere che apre la diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rr1k2/2q1ppbQ/p5p1/3PNb2/1p6/1P6/PBP4R/1KR2B2 b - -&quot;,&quot;prima&quot;:&quot;g7e5&quot;,&quot;linea&quot;:[&quot;h7h8&quot;,&quot;e5h8&quot;,&quot;h2h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-54&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in e5 deve catturare in h8 e lascia aperta la grande diagonale. La torre riprende con matto, e l’alfiere in b2 controlla g7.",
     "t": "Matto in due mosse.",
     "tag": "Lichess dBAYR"
    },
    {
     "l": 2,
     "s": "36.&nbsp;Dxf8+ Dxf8 37.&nbsp;Cxg6+ Rh7 38.&nbsp;Cxf8+",
     "tito": "Una torre, poi la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r6k/4q3/6p1/4N1Pp/2pP1Q2/2p1K3/2B4P/8 b - -&quot;,&quot;prima&quot;:&quot;a8f8&quot;,&quot;linea&quot;:[&quot;f4f8&quot;,&quot;e7f8&quot;,&quot;e5g6&quot;,&quot;h8h7&quot;,&quot;g6f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-55&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura la torre in f8 e attira lì la donna nera. Il cavallo dà scacco in g6 e poi la riprende.",
     "t": "Guadagna una torre con un sacrificio temporaneo.",
     "tag": "Lichess O7Vyy"
    },
    {
     "l": 2,
     "s": "42.&nbsp;Dxg8+ Rxg8 43.&nbsp;Ad5+ Rh8 44.&nbsp;Tg8#",
     "tito": "Doppio scacco nell’angolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r2k/4q2p/8/p2QP3/2pP1P2/b1Pb4/P5BP/6RK b - -&quot;,&quot;prima&quot;:&quot;e8g8&quot;,&quot;linea&quot;:[&quot;d5g8&quot;,&quot;h8g8&quot;,&quot;g2d5&quot;,&quot;g8h8&quot;,&quot;g1g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-56&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re è attirato in g8, sulla colonna della torre. L’alfiere si sposta in d5 e dà doppio scacco. La torre dà matto in g8, protetta dall’alfiere.",
     "t": "Matto in tre mosse.",
     "tag": "Lichess cBg80"
    },
    {
     "l": 3,
     "s": "9.&nbsp;Dxd7+ Rxd7 10.&nbsp;0-0-0+",
     "tito": "Una mossa insolita",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3kbnr/pppn1ppp/8/8/4q3/2N1B3/PPP2PPP/R2QKB1R b KQkq -&quot;,&quot;prima&quot;:&quot;f8b4&quot;,&quot;linea&quot;:[&quot;d1d7&quot;,&quot;e8d7&quot;,&quot;e1c1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc22-57&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero cattura in d7 e si trova sulla colonna d. L’arrocco lungo dà scacco con la torre, e subito dopo il cavallo in c3 cattura la donna in e4.",
     "t": "Tocca al Bianco. Due mosse, e la seconda è una mossa speciale.",
     "tag": "Lichess 3aeYT"
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un sacrificio di donna è sempre corretto se dà scacco.&quot;,0,&quot;Lo scacco forza la risposta, ma bisogna sapere che cosa viene dopo.&quot;],[&quot;La donna sacrificata può servire ad attirare il re.&quot;,1,&quot;È il caso di g7.&quot;],[&quot;Prima di sacrificare bisogna chiedersi che cosa accade se l’avversario non accetta.&quot;,1,&quot;La cattura non è sempre obbligata.&quot;],[&quot;Nel sacrificio strategico il materiale si recupera subito.&quot;,0,&quot;In cambio si ottengono vantaggi di posizione.&quot;]],&quot;id&quot;:&quot;sc22-58&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc22.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Nove posizioni giocate su Lichess. In tutte la protagonista è la donna, che dà matto, attacca due bersagli oppure si sacrifica.",
    "es": [
     {
      "l": 1,
      "s": "53.&nbsp;Dh8#",
      "tito": "Fino in fondo alla colonna",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3Q4/8/1p1p2pk/p1qP1p1p/5P2/7P/6PK/8 w - -&quot;,&quot;linea&quot;:[&quot;d8h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto. Nella soluzione trovi la spiegazione.&quot;,&quot;id&quot;:&quot;sc22-59&quot;}\"></div>",
      "nr": 1,
      "sv": "Da h8 la donna dà scacco lungo la colonna h e controlla anche g7 e h7. Il pedone in f4 toglie g5, mentre in g6 e h5 ci sono pedoni neri.",
      "t": "Tocca al Bianco. Matto in una mossa.",
      "tag": "Lichess Rcp0y"
     },
     {
      "l": 1,
      "s": "68.&nbsp;De3#",
      "tito": "Due re vicini",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4Q3/8/5p2/3K1kr1/7p/8/6r1 w - -&quot;,&quot;linea&quot;:[&quot;e7e3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto. Nella soluzione trovi la spiegazione.&quot;,&quot;id&quot;:&quot;sc22-60&quot;}\"></div>",
      "nr": 1,
      "sv": "In e3 la donna è protetta dal re, che controlla e4 ed e5. Le altre case sono guardate dalla donna oppure occupate da pezzi neri. Le due torri del Nero non fanno in tempo a intervenire.",
      "t": "Tocca al Bianco. Matto in una mossa.",
      "tag": "Lichess s8FHp"
     },
     {
      "l": 1,
      "s": "11…&nbsp;Df2#",
      "tito": "Il pedone che manca",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb1kb2/pppp1pp1/4p1B1/7p/2PP3q/5N1P/PP5K/RNBQ3R b q -&quot;,&quot;linea&quot;:[&quot;h4f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Esatto. Nella soluzione trovi la spiegazione.&quot;,&quot;id&quot;:&quot;sc22-61&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone in f2 non c’è più, e la donna entra proprio lì. Il re in h2 ha g1, g2 e g3 controllate e h1 occupata dalla sua torre.",
      "t": "Tocca al Nero. Matto in una mossa.",
      "tag": "Lichess g9Wy4"
     },
     {
      "l": 2,
      "s": "26.&nbsp;Db3+ Rh8 27.&nbsp;Dxc2",
      "tito": "Due torri da salvare",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1r1k1/pp1q2pp/3B2b1/2P2pN1/3Rp3/6Q1/P1n2PPP/R5K1 w - -&quot;,&quot;linea&quot;:[&quot;g3b3&quot;,&quot;g8h8&quot;,&quot;b3c2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto. Nella soluzione trovi la spiegazione.&quot;,&quot;id&quot;:&quot;sc22-62&quot;}\"></div>",
      "nr": 1,
      "sv": "In b3 la donna attacca il re lungo la diagonale e il cavallo lungo una seconda. Se il Nero interpone la donna, il cavallo in g5 la cattura. Le torri si salvano perché sparisce l’attaccante.",
      "t": "Tocca al Bianco. Il cavallo in c2 attacca le due torri. Guadagna un pezzo.",
      "tag": "Lichess 4pWUt"
     },
     {
      "l": 2,
      "s": "29.&nbsp;Dxc5+ Tb5 30.&nbsp;Dxa3+",
      "tito": "Prima di lato, poi in diagonale",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p2/p7/k1bQ4/1r6/qP5P/P2P1P2/5K2 w - -&quot;,&quot;linea&quot;:[&quot;d5c5&quot;,&quot;b4b5&quot;,&quot;c5a3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto. Nella soluzione trovi la spiegazione.&quot;,&quot;id&quot;:&quot;sc22-63&quot;}\"></div>",
      "nr": 1,
      "sv": "Lo scacco lungo la quinta traversa costringe la torre a interporsi in b5. La torre lascia b4 e apre la diagonale da c5 ad a3, dove si trova la donna nera.",
      "t": "Tocca al Bianco. Guadagna la donna nera.",
      "tag": "Lichess 9yYIm"
     },
     {
      "l": 2,
      "s": "29…&nbsp;Dh4+ 30.&nbsp;Th3 Dxe4+",
      "tito": "Un cavallo al centro",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4rrk1/pp3p1p/1n1p2p1/3Pb1q1/2P1N3/1P3R2/PB2B3/2R2Q1K b - -&quot;,&quot;linea&quot;:[&quot;g5h4&quot;,&quot;f3h3&quot;,&quot;h4e4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Esatto. Nella soluzione trovi la spiegazione.&quot;,&quot;id&quot;:&quot;sc22-64&quot;}\"></div>",
      "nr": 1,
      "sv": "Dalla casa h4 la donna attacca il re e guarda la quarta traversa. La torre che si interpone in h3 lascia la difesa della grande diagonale, e la cattura in e4 è di nuovo uno scacco.",
      "t": "Tocca al Nero. Guadagna un pezzo.",
      "tag": "Lichess 2OHU7"
     },
     {
      "l": 3,
      "s": "20.&nbsp;Dxh7+ Rxh7 21.&nbsp;Th4#",
      "tito": "Il re sulla colonna aperta",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r1k/pppb3p/2n1p3/8/3qQpR1/2N2P2/PPP2P1P/2K3R1 w - -&quot;,&quot;linea&quot;:[&quot;e4h7&quot;,&quot;h8h7&quot;,&quot;g4h4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto. Nella soluzione trovi la spiegazione.&quot;,&quot;id&quot;:&quot;sc22-65&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna attira il re in h7. La torre passa dalla colonna g alla colonna h e dà matto, mentre l’altra controlla g6, g7 e g8. Il pedone in f4 impedisce alla donna nera di raggiungere h4.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess BFdrb"
     },
     {
      "l": 3,
      "s": "26.&nbsp;Dxh7+ Rxh7 27.&nbsp;Th3#",
      "tito": "Un pedone in f6",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6rk/1p1r1p1p/5PpQ/p7/Pq2P3/5R2/6PP/4R1K1 w - -&quot;,&quot;linea&quot;:[&quot;h6h7&quot;,&quot;h8h7&quot;,&quot;f3h3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto. Nella soluzione trovi la spiegazione.&quot;,&quot;id&quot;:&quot;sc22-66&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone in f6 controlla g7, la torre e il pedone neri occupano g8 e g6. Dopo il sacrificio in h7 basta uno scacco sulla colonna h.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess bqDRR"
     },
     {
      "l": 3,
      "s": "32…&nbsp;Dxh3+ 33.&nbsp;Rxh3 Th5#",
      "tito": "Al centro, ma lontana",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6rk/2p1n3/pp2p2p/4Nr1q/2PPQp2/P6P/1P3P1K/4R1R1 b - -&quot;,&quot;linea&quot;:[&quot;h5h3&quot;,&quot;h2h3&quot;,&quot;f5h5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Esatto. Nella soluzione trovi la spiegazione.&quot;,&quot;id&quot;:&quot;sc22-67&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna bianca in e4 è centralizzata, ma il pedone nero in f4 le chiude la quarta traversa. Il re attirato in h3 riceve matto dalla torre in h5, e l’altra torre controlla la colonna g.",
      "t": "Tocca al Nero. Matto in due mosse.",
      "tag": "Lichess BCJ67"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: la donna decide",
  "gruppi": [
   {
    "istr": "Doppi attacchi, sacrifici e matti, dal più facile al più difficile. La prima mossa è sempre di donna.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1r3/5p1k/1N4pp/p1p1p1q1/PpQ1P3/8/1PP2PPP/5RK1 b - -&quot;,&quot;prima&quot;:&quot;c8c6&quot;,&quot;linea&quot;:[&quot;c4f7&quot;,&quot;h7h8&quot;,&quot;f7e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna ha attaccato due bersagli su due linee diverse.&quot;,&quot;id&quot;:&quot;li-EHcSY&quot;,&quot;tit&quot;:&quot;Lichess EHcSY · difficoltà 547&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4b2/3r1pk1/p3pNpp/2P1P3/3P1P2/q2bB3/P2R1QPP/1R4K1 w - -&quot;,&quot;prima&quot;:&quot;b1b3&quot;,&quot;linea&quot;:[&quot;a3c1&quot;,&quot;d2d1&quot;,&quot;c1d1&quot;,&quot;f2e1&quot;,&quot;d1e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna conduce l’attacco con una serie di scacchi.&quot;,&quot;id&quot;:&quot;li-Sx6MD&quot;,&quot;tit&quot;:&quot;Lichess Sx6MD · difficoltà 616&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r4k1/5ppp/p3p3/Pb6/3p1q2/P7/2Q1PPBP/2R3K1 b - -&quot;,&quot;prima&quot;:&quot;b5e2&quot;,&quot;linea&quot;:[&quot;c2c8&quot;,&quot;b8c8&quot;,&quot;c1c8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna si sacrifica, e la cattura toglie al re l’ultima difesa.&quot;,&quot;id&quot;:&quot;li-CiC1h&quot;,&quot;tit&quot;:&quot;Lichess CiC1h · difficoltà 705&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5r1/3k1p2/p3p3/1p1p4/5QP1/2P5/PP3K2/8 b - -&quot;,&quot;prima&quot;:&quot;g8g6&quot;,&quot;linea&quot;:[&quot;f4f7&quot;,&quot;d7d6&quot;,&quot;f7g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna ha attaccato due bersagli su due linee diverse.&quot;,&quot;id&quot;:&quot;li-REz2Y&quot;,&quot;tit&quot;:&quot;Lichess REz2Y · difficoltà 785&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6r1/1pk5/p2p4/2p2r2/P3Q2P/3P3K/1P6/8 b - -&quot;,&quot;prima&quot;:&quot;f5e5&quot;,&quot;linea&quot;:[&quot;e4h7&quot;,&quot;c7c6&quot;,&quot;h7g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna ha attaccato due bersagli su due linee diverse.&quot;,&quot;id&quot;:&quot;li-lIwjL&quot;,&quot;tit&quot;:&quot;Lichess lIwjL · difficoltà 917&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1r2/pp3pk1/n1p5/5R2/2p5/2Q1PPq1/PP4P1/2K5 b - -&quot;,&quot;prima&quot;:&quot;g7g6&quot;,&quot;linea&quot;:[&quot;c3f6&quot;,&quot;g6h7&quot;,&quot;f5h5&quot;,&quot;h7g8&quot;,&quot;f6h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna conduce l’attacco con una serie di scacchi.&quot;,&quot;id&quot;:&quot;li-vfGMh&quot;,&quot;tit&quot;:&quot;Lichess vfGMh · difficoltà 1011&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r6/p1p1k1p1/Q3p1p1/4P3/8/6P1/PPP2KP1/r7 b - -&quot;,&quot;prima&quot;:&quot;b8b2&quot;,&quot;linea&quot;:[&quot;a6a3&quot;,&quot;e7d7&quot;,&quot;a3b2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna ha attaccato due bersagli su due linee diverse.&quot;,&quot;id&quot;:&quot;li-ZiWM5&quot;,&quot;tit&quot;:&quot;Lichess ZiWM5 · difficoltà 1073&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/p1p1Rp1p/1p2n1p1/3q4/5B2/P1P2PPb/2P1Q2P/4R1K1 w - -&quot;,&quot;prima&quot;:&quot;f4h6&quot;,&quot;linea&quot;:[&quot;d5c5&quot;,&quot;e2e3&quot;,&quot;c5e7&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna ha attaccato due bersagli su due linee diverse.&quot;,&quot;id&quot;:&quot;li-PJQux&quot;,&quot;tit&quot;:&quot;Lichess PJQux · difficoltà 1179&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1b1r4/7k/pp1q4/3P1pQ1/1P2p1N1/PN4nP/5P1K/3R4 w - -&quot;,&quot;prima&quot;:&quot;g4f6&quot;,&quot;linea&quot;:[&quot;d6f6&quot;,&quot;g5f6&quot;,&quot;g3h5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna si sacrifica e il materiale torna con gli interessi.&quot;,&quot;id&quot;:&quot;li-W6tP7&quot;,&quot;tit&quot;:&quot;Lichess W6tP7 · difficoltà 1230&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/p1p2pp1/2pp1q1p/Pb6/4r3/B5QP/B4PP1/R3R1K1 w - -&quot;,&quot;prima&quot;:&quot;e1e4&quot;,&quot;linea&quot;:[&quot;f6a1&quot;,&quot;g1h2&quot;,&quot;e8e4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna ha attaccato due bersagli su due linee diverse.&quot;,&quot;id&quot;:&quot;li-d1yA9&quot;,&quot;tit&quot;:&quot;Lichess d1yA9 · difficoltà 1236&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr3r/pp1n1pp1/2p1p2p/6q1/2BPQn2/P1P2P1P/2P2P1B/R4R1K b - -&quot;,&quot;prima&quot;:&quot;f4h3&quot;,&quot;linea&quot;:[&quot;e4c6&quot;,&quot;b7c6&quot;,&quot;c4a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna si sacrifica, e la cattura toglie al re l’ultima difesa.&quot;,&quot;id&quot;:&quot;li-ZxSXo&quot;,&quot;tit&quot;:&quot;Lichess ZxSXo · difficoltà 1243&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4bnr/2Nk1pp1/p1n1p2p/1p6/2pP2PP/4PP2/qPP1Q3/2KRB1NR w - -&quot;,&quot;prima&quot;:&quot;c7a8&quot;,&quot;linea&quot;:[&quot;a2a1&quot;,&quot;c1d2&quot;,&quot;f8b4&quot;,&quot;c2c3&quot;,&quot;a1b2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna conduce l’attacco con una serie di scacchi.&quot;,&quot;id&quot;:&quot;li-uYbq7&quot;,&quot;tit&quot;:&quot;Lichess uYbq7 · difficoltà 1296&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3k2nr/1b1p1ppp/p7/2rP4/qp3P2/3B4/PPP1Q1PP/1K1RR3 b - -&quot;,&quot;prima&quot;:&quot;g8f6&quot;,&quot;linea&quot;:[&quot;e2e7&quot;,&quot;d8c7&quot;,&quot;e7c5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna ha attaccato due bersagli su due linee diverse.&quot;,&quot;id&quot;:&quot;li-35mBg&quot;,&quot;tit&quot;:&quot;Lichess 35mBg · difficoltà 1394&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r3knr/p1pQbppp/2B5/8/8/qPN5/P1PP1PPP/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;b8d8&quot;,&quot;linea&quot;:[&quot;d7d8&quot;,&quot;e7d8&quot;,&quot;e1e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna si sacrifica, e la cattura toglie al re l’ultima difesa.&quot;,&quot;id&quot;:&quot;li-A7u7x&quot;,&quot;tit&quot;:&quot;Lichess A7u7x · difficoltà 1440&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1Qbk1/pp4pp/4p3/3p4/4q3/3n2PK/PP5P/R1B2R2 b - -&quot;,&quot;prima&quot;:&quot;e4b4&quot;,&quot;linea&quot;:[&quot;e8f7&quot;,&quot;g8h8&quot;,&quot;f7f8&quot;,&quot;b4f8&quot;,&quot;f1f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna conduce l’attacco con una serie di scacchi.&quot;,&quot;id&quot;:&quot;li-ImTyU&quot;,&quot;tit&quot;:&quot;Lichess ImTyU · difficoltà 1495&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/4qp2/6p1/1p6/1PnQ1PPp/3RP2P/6K1/4R3 w - -&quot;,&quot;prima&quot;:&quot;d4c5&quot;,&quot;linea&quot;:[&quot;e7e4&quot;,&quot;g2f2&quot;,&quot;e4d3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna ha attaccato due bersagli su due linee diverse.&quot;,&quot;id&quot;:&quot;li-mFdKN&quot;,&quot;tit&quot;:&quot;Lichess mFdKN · difficoltà 1533&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/5p1p/p2R2p1/q1p4r/4P3/4B1Q1/5PP1/r2R2K1 w - -&quot;,&quot;prima&quot;:&quot;e3g5&quot;,&quot;linea&quot;:[&quot;a5e1&quot;,&quot;d1e1&quot;,&quot;a1e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna si sacrifica, e la cattura toglie al re l’ultima difesa.&quot;,&quot;id&quot;:&quot;li-yWMKR&quot;,&quot;tit&quot;:&quot;Lichess yWMKR · difficoltà 1591&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r1k/7p/1q3npN/p2PpPQ1/1p6/1Pr5/P4RPP/R5K1 w - -&quot;,&quot;prima&quot;:&quot;f5g6&quot;,&quot;linea&quot;:[&quot;b6f2&quot;,&quot;g1f2&quot;,&quot;f6e4&quot;,&quot;f2g1&quot;,&quot;e4g5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna si sacrifica e il materiale torna con gli interessi.&quot;,&quot;id&quot;:&quot;li-wJ6Z7&quot;,&quot;tit&quot;:&quot;Lichess wJ6Z7 · difficoltà 1620&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r1k/p5pp/b2NQ3/q7/P7/8/B4PPP/R3n1K1 b - -&quot;,&quot;prima&quot;:&quot;a5c5&quot;,&quot;linea&quot;:[&quot;e6g8&quot;,&quot;f8g8&quot;,&quot;d6f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna si sacrifica, e la cattura toglie al re l’ultima difesa.&quot;,&quot;id&quot;:&quot;li-JqIIE&quot;,&quot;tit&quot;:&quot;Lichess JqIIE · difficoltà 1795&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/pR2Qpp1/r2P3p/q7/b1p1P2P/P2n4/5PP1/1B3RK1 b - -&quot;,&quot;prima&quot;:&quot;a4c6&quot;,&quot;linea&quot;:[&quot;e7f8&quot;,&quot;g8f8&quot;,&quot;b7b8&quot;,&quot;c6e8&quot;,&quot;d6d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna si sacrifica e il materiale torna con gli interessi.&quot;,&quot;id&quot;:&quot;li-J5aDP&quot;,&quot;tit&quot;:&quot;Lichess J5aDP · difficoltà 1884&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;La prima mossa è di donna. Cerca prima gli scacchi e guarda tutte le linee che partono dalla nuova casa.&quot;},&quot;id&quot;:&quot;sc22-68&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
