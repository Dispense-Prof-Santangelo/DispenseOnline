/* SCACCHI, CAPITOLO 25 — testi originali. File generato da SCACCHI/generatori/cap25.py: non modificare a mano. */
LIBRO.capitoli.sc25.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "17…&nbsp;Axf2+ 18.&nbsp;Dxf2 Cxf2",
     "tito": "Alfiere e cavallo in f2",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4k2r/ppp2ppp/2n1b3/2b5/6n1/1P6/PBP2PPP/RN2Q1K1 w k -&quot;,&quot;prima&quot;:&quot;b1d2&quot;,&quot;linea&quot;:[&quot;c5f2&quot;,&quot;e1f2&quot;,&quot;g4f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-1&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere attacca il re e la donna, ed è protetto dal cavallo in g4. Se la donna lo cattura, il cavallo riprende. Se il re si sposta, l’alfiere cattura la donna.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess tUVEY"
    },
    {
     "l": 1,
     "s": "56…&nbsp;Ce2+",
     "tito": "L’altra forchetta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/1kp5/1p1p4/p7/P2nPK2/8/8/2Q5 b - -&quot;,&quot;sol&quot;:[&quot;d4e2&quot;],&quot;si&quot;:&quot;Anche questa è una forchetta di re e donna.&quot;,&quot;no&quot;:{&quot;d4e6&quot;:&quot;È uno scacco, ma da e6 il cavallo non attacca la donna, che ora è in c1.&quot;},&quot;altro&quot;:&quot;Cerca la casa da cui il cavallo vede insieme f4 e c1.&quot;,&quot;id&quot;:&quot;sc25-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Da e2 il cavallo attacca il re in f4 e la donna in c1. Il re deve spostarsi e la donna cade.",
     "t": "Nella posizione del paragrafo il Bianco ha preso l’alfiere con il re. Guadagna la donna."
    },
    {
     "l": 1,
     "s": "56…&nbsp;Ce6+",
     "tito": "Se prende la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/1kp5/1p1p4/p5K1/P2nPb2/8/8/2Q5 w - -&quot;,&quot;prima&quot;:&quot;c1f4&quot;,&quot;sol&quot;:[&quot;d4e6&quot;],&quot;si&quot;:&quot;Il cavallo ha pronta una casa per ognuna delle due catture, e6 oppure e2.&quot;,&quot;no&quot;:{&quot;d4e2&quot;:&quot;Da e2 il cavallo attacca la donna, ma non il re. Il Bianco ha il tempo di spostarla.&quot;},&quot;altro&quot;:&quot;Cerca la casa da cui il cavallo vede insieme g5 e f4.&quot;,&quot;id&quot;:&quot;sc25-3&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si è offerto per attirare la donna in f4. È l’adescamento del capitolo 17. Da e6 il cavallo attacca il re in g5 e la donna in f4.",
     "t": "Questa volta il Bianco ha preso l’alfiere con la donna. Mostra perché l’alfiere in f4 si poteva offrire senza protezione."
    },
    {
     "l": 2,
     "s": "Una torre sulla colonna h, per esempio in h1",
     "tito": "Il compagno sulle linee aperte",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;pezzo&quot;:&quot;wR&quot;,&quot;fen&quot;:&quot;8/pp4Q1/8/7k/8/8/PP3PP1/6K1 w - -&quot;,&quot;sol&quot;:[&quot;h1&quot;,&quot;h2&quot;,&quot;h3&quot;,&quot;h6&quot;,&quot;h7&quot;,&quot;h8&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;h4&quot;,&quot;h5&quot;,&quot;h6&quot;],&quot;g&quot;:[&quot;g7&quot;]},&quot;si&quot;:&quot;Colonne e traverse aperte sono il terreno comune di donna e torre.&quot;,&quot;no&quot;:{&quot;h4&quot;:&quot;Qui la torre è a contatto con il re e nessuno la protegge. Il re la cattura.&quot;,&quot;a5&quot;:&quot;È scacco lungo la traversa, ma il re scende in h4.&quot;,&quot;e5&quot;:&quot;È scacco lungo la traversa, ma il re scende in h4.&quot;},&quot;altro&quot;:&quot;Quale linea controlla il re e insieme la casa h4?&quot;,&quot;id&quot;:&quot;sc25-4&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in g7 controlla la colonna g e la casa h6. La torre dà scacco lungo la colonna h, controlla anche h4 e toglie al re l’ultima fuga.",
     "t": "Il re nero è allo scoperto e la donna gli ha già tolto molte case. Aggiungi il compagno che sfrutta le linee aperte. Metti la torre bianca in una casa da cui dà matto."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Due pezzi sono coordinati solo se sono vicini.&quot;,0,&quot;Possono collaborare anche da lontano.&quot;],[&quot;Donna e alfiere possono dividersi soltanto le diagonali.&quot;,1,&quot;L’alfiere non si muove su altre linee.&quot;],[&quot;Un pezzo che toglie case di fuga al re aiuta la donna anche senza proteggerla.&quot;,1,&quot;Anche questa è coordinazione.&quot;],[&quot;La donna e il cavallo si muovono sulle stesse linee.&quot;,0,&quot;Il cavallo raggiunge proprio le case che la donna non vede.&quot;]],&quot;id&quot;:&quot;sc25-5&quot;}\"></div>",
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
     "s": "f8, g7, h7 e h8",
     "tito": "Le case proibite",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;3R2k1/5p2/6pQ/8/8/8/5PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;f8&quot;,&quot;g7&quot;,&quot;h7&quot;,&quot;h8&quot;],&quot;si&quot;:&quot;Tutte. Per questo è matto.&quot;,&quot;aiuto&quot;:&quot;Sono quattro, due sull’ottava traversa e due sulla settima.&quot;,&quot;id&quot;:&quot;sc25-6&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre controlla l’ottava traversa, quindi f8 e h8. La donna controlla g7 e h7, oltre a f8 e h8.",
     "t": "Tocca tutte le case vuote vicine al re nero in cui il re non può andare."
    },
    {
     "l": 1,
     "s": "Td8# e Dc8#",
     "tito": "Due firme sullo stesso matto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;6k1/5ppp/8/8/8/7Q/5PPP/3R2K1 w - -&quot;,&quot;sol&quot;:[&quot;d1d8&quot;,&quot;h3c8&quot;],&quot;si&quot;:&quot;Donna e torre arrivano sull’ottava traversa da linee diverse.&quot;,&quot;altro&quot;:&quot;Cerca uno scacco sull’ultima traversa.&quot;,&quot;id&quot;:&quot;sc25-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re è chiuso dai suoi pedoni. Basta uno scacco sull’ultima traversa, e possono darlo tutti e due i pezzi.",
     "t": "Trova le due mosse che danno matto."
    },
    {
     "l": 1,
     "s": "32.&nbsp;De6#",
     "tito": "Protetta dalla torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3rR1k1/p1p3pp/2Q5/3p4/1P1q1p2/P4P2/2P3PP/5K2 b - -&quot;,&quot;prima&quot;:&quot;g8f7&quot;,&quot;linea&quot;:[&quot;c6e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-8&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in e6 è a contatto con il re, ma la torre in e8 la protegge lungo la colonna. Da e6 controlla f6, g6 ed e7, la torre controlla f8 e g8.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess 2s0Tb"
    },
    {
     "l": 1,
     "s": "27.&nbsp;Dxf6+ Tg7 28.&nbsp;Dxg7#",
     "tito": "Il pezzo inchiodato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4R1rk/1p3p1p/2q2p1Q/p1Pr4/1P4R1/P4P2/2P3PP/6K1 b - -&quot;,&quot;prima&quot;:&quot;c6e8&quot;,&quot;linea&quot;:[&quot;h6f6&quot;,&quot;g8g7&quot;,&quot;f6g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo lo scacco in f6 il Nero può solo coprirsi con la torre in g7. La torre bianca in g4 aspettava proprio questo e protegge la donna quando cattura.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess nWzca"
    },
    {
     "l": 2,
     "s": "29.&nbsp;Cf6+ Dxf6 30.&nbsp;Dh7#",
     "tito": "Un cavallo di troppo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r2/3b1qkN/3p2pQ/4p3/8/1P1P2P1/1K3P2/3r3R b - -&quot;,&quot;prima&quot;:&quot;g7g8&quot;,&quot;linea&quot;:[&quot;h7f6&quot;,&quot;f7f6&quot;,&quot;h6h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in h7 chiude la colonna alla propria torre. Saltando in f6 con scacco attira la donna nera, che era l’unico pezzo a difendere h7. La donna bianca entra in h7 protetta dalla torre in h1.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess RBOFX"
    },
    {
     "l": 2,
     "s": "34…&nbsp;Te1+ 35.&nbsp;Rg2 Df1#",
     "tito": "Dall’alto e di lato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/1p3p2/p1p2q2/3p3p/PP1P3R/3P2P1/7P/3Q2K1 w - -&quot;,&quot;prima&quot;:&quot;d1h5&quot;,&quot;linea&quot;:[&quot;e8e1&quot;,&quot;g1g2&quot;,&quot;f6f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-11&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre spinge il re in g2 e resta in e1, dove protegge f1. La donna entra in f1 e da lì controlla la colonna f, la prima traversa e la diagonale verso h3.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess iIcVR"
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 1,
     "s": "Td7# e Dd7#",
     "tito": "Che cosa minaccia il Bianco?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;2rk2r1/R4Q2/4pp2/3p4/1q6/7P/5PP1/6KR w - -&quot;,&quot;sol&quot;:[&quot;a7d7&quot;,&quot;f7d7&quot;],&quot;si&quot;:&quot;Per questo il Nero non poteva permettersi una mossa tranquilla.&quot;,&quot;altro&quot;:&quot;Donna e torre guardano la stessa casa.&quot;,&quot;id&quot;:&quot;sc25-12&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa d7 è attaccata da tutti e due i pezzi, che si proteggono a vicenda.",
     "t": "Nella prima posizione del paragrafo immagina che tocchi al Bianco. Trova le due mosse che danno matto entrando in d7."
    },
    {
     "l": 1,
     "s": "4.&nbsp;Dxh3",
     "tito": "Il pedone paralizzato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2Q5/4kpp1/4p1p1/3RP1P1/2p2P2/PrP3Pq/1P6/2K5 b - -&quot;,&quot;prima&quot;:&quot;e6d5&quot;,&quot;sol&quot;:[&quot;c8h3&quot;],&quot;si&quot;:&quot;Era un’inchiodatura relativa. La mossa del pedone è legale, ma costa la donna.&quot;,&quot;altro&quot;:&quot;Segui la diagonale che parte da c8.&quot;,&quot;id&quot;:&quot;sc25-13&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in c8 vedeva h3 attraverso il pedone e6. Quando il pedone cattura in d5 la diagonale si apre.",
     "t": "La torre bianca si era offerta in d5, e il pedone e6 l’ha presa. Punisci la cattura."
    },
    {
     "l": 2,
     "s": "23.&nbsp;Dxf7+ Rh8 24.&nbsp;Dxf8+ Txf8 25.&nbsp;Txf8#",
     "tito": "Prima io",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1bk1/2pq1ppp/p1p5/8/1P6/PQP3P1/1B2r2P/3R1RK1 b - -&quot;,&quot;prima&quot;:&quot;d7h3&quot;,&quot;linea&quot;:[&quot;b3f7&quot;,&quot;g8h8&quot;,&quot;f7f8&quot;,&quot;d8f8&quot;,&quot;f1f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero minaccia matto con la donna in g2 e in h2. Il Bianco risponde con una serie di scacchi. La donna cattura in f7 e poi in f8, e alla fine la torre in f1 riprende sull’ultima traversa.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess aXJkE"
    },
    {
     "l": 2,
     "s": "44…&nbsp;Dg5+ 45.&nbsp;Rh3 Dh5+ 46.&nbsp;Rg2 Dh1+ 47.&nbsp;Rf2 Dg1#",
     "tito": "Scacchi in cerchio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6pk/7p/p2R1P2/5K2/3Q1PP1/P7/2q1r3 w - -&quot;,&quot;prima&quot;:&quot;f4g4&quot;,&quot;linea&quot;:[&quot;c1g5&quot;,&quot;g4h3&quot;,&quot;g5h5&quot;,&quot;h3g2&quot;,&quot;h5h1&quot;,&quot;g2f2&quot;,&quot;h1g1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-15&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna insegue il re girandogli intorno. Quando arriva in h1 e in g1 la protegge la torre in e1, che toglie al re anche e2.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess ppr3j"
    },
    {
     "l": 3,
     "s": "48.&nbsp;Tf7+ Rd8 49.&nbsp;Dd6+ Re8 50.&nbsp;Dd7#",
     "tito": "Il re sul bordo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/8/6Q1/p6p/3b3q/5R1P/5PK1/4r3 b - -&quot;,&quot;prima&quot;:&quot;f8e7&quot;,&quot;linea&quot;:[&quot;f3f7&quot;,&quot;e7d8&quot;,&quot;g6d6&quot;,&quot;d8e8&quot;,&quot;d6d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-16&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre dà scacco in f7, protetta dalla donna. Poi è la donna ad avvicinarsi da d6, e infine dà matto in d7 protetta dalla torre. I due pezzi si sono scambiati il ruolo.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess HOtsS"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Una serie di scacchi può rendere inutile una minaccia di matto avversaria.&quot;,1,&quot;L’avversario deve sempre rispondere allo scacco.&quot;],[&quot;Con i re scoperti decide soprattutto chi ha più pedoni.&quot;,0,&quot;Decide soprattutto chi ha l’iniziativa.&quot;],[&quot;Uno scacco può servire a cambiare linea alla donna e non a dare matto.&quot;,1,&quot;È il compito della mossa in c8 nel secondo esempio.&quot;],[&quot;Prima di minacciare matto basta controllare i propri scacchi.&quot;,0,&quot;Vanno controllati anche quelli dell’avversario.&quot;]],&quot;id&quot;:&quot;sc25-17&quot;}\"></div>",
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
     "l": 2,
     "s": "3.&nbsp;Th8+",
     "tito": "L’altra difesa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3Q1qk1/6r1/1K6/8/8/8/8/7R w - -&quot;,&quot;sol&quot;:[&quot;h1h8&quot;],&quot;si&quot;:&quot;Dopo la cattura in h8, la donna bianca prende in f8 con scacco.&quot;,&quot;no&quot;:{&quot;d8f8&quot;:&quot;Il re riprende la donna e resta un finale di torri senza vantaggio.&quot;},&quot;altro&quot;:&quot;Chi protegge la donna in f8? Portalo via.&quot;,&quot;id&quot;:&quot;sc25-18&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre attira il re in h8. La donna in f8 resta senza protezione e il Bianco la cattura con scacco. Rimane con la donna contro la torre.",
     "t": "Il Nero ha difeso la torre con la donna in f7 e ora si è coperto in f8. Trova la mossa che guadagna la donna."
    },
    {
     "l": 1,
     "s": "3.&nbsp;Df6",
     "tito": "Il terzo lato del triangolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;7k/6rq/1K6/8/3Q4/8/8/6R1 w - -&quot;,&quot;sol&quot;:[&quot;d4f6&quot;],&quot;si&quot;:&quot;Tutte le mosse del Nero peggiorano la sua posizione.&quot;,&quot;no&quot;:{&quot;d4d8&quot;:&quot;Dopo questo scacco il triangolo ricomincia da capo, e il turno non è ancora passato al Nero.&quot;},&quot;altro&quot;:&quot;Da quale casa era partita la donna?&quot;,&quot;id&quot;:&quot;sc25-19&quot;}\"></div>",
     "nr": 1,
     "sv": "I pezzi tornano tutti sulle case di partenza, ma il triangolo ha consumato tre mosse bianche e due nere. Tocca al Nero, che stava bene solo finché non doveva muovere. È in Zugzwang.",
     "t": "La donna è andata da f6 a d8 e poi a d4. Chiudi il triangolo e lascia al Nero l’obbligo di muovere."
    },
    {
     "l": 2,
     "s": "9.&nbsp;Dd4+ Re2 10.&nbsp;Tf2+ Re1 11.&nbsp;Dd2#",
     "tito": "Gli ultimi tre scalini",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6rq/1K1Q4/8/5R2/4k3/8/8 w - -&quot;,&quot;linea&quot;:[&quot;d6d4&quot;,&quot;e3e2&quot;,&quot;f4f2&quot;,&quot;e2e1&quot;,&quot;d4d2&quot;],&quot;si&quot;:&quot;Un passo per volta, il re è arrivato sul bordo.&quot;,&quot;altro&quot;:&quot;Muove prima la donna, che deve restare protetta dalla torre.&quot;,&quot;id&quot;:&quot;sc25-20&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco protetta dalla torre, poi la torre protetta dalla donna, infine la donna dà matto.",
     "t": "Completa la scala e dai matto in tre mosse."
    },
    {
     "l": 2,
     "s": "43.&nbsp;Dh5+ Dh6 44.&nbsp;Th8+ Rxh8 45.&nbsp;Dxh6+",
     "tito": "Attirare il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;R3Q3/1p1r2qk/4pp2/1PPp2P1/3Pn2P/6P1/1K6/8 b - -&quot;,&quot;prima&quot;:&quot;f6g5&quot;,&quot;linea&quot;:[&quot;e8h5&quot;,&quot;g7h6&quot;,&quot;a8h8&quot;,&quot;h7h8&quot;,&quot;h5h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-21&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera in h6 è protetta dal re. La torre si sacrifica in h8, il re deve catturarla e la donna resta indifesa. È lo stesso colpo della seconda difesa nel finale del paragrafo.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess xi4qi"
    },
    {
     "l": 3,
     "s": "36.&nbsp;Dh5+ Rf6 37.&nbsp;Tf8+ Re6 38.&nbsp;Txe1+",
     "tito": "Il re sulla strada della torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1R6/4rkpp/4q3/2r2p2/3n3Q/8/5PPP/5R1K b - -&quot;,&quot;prima&quot;:&quot;e6e1&quot;,&quot;linea&quot;:[&quot;h4h5&quot;,&quot;f7f6&quot;,&quot;b8f8&quot;,&quot;f6e6&quot;,&quot;f1e1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-22&quot;}\"></div>",
     "nr": 1,
     "sv": "La cattura immediata in e1 fallisce, perché la torre in e7 riprende e dà matto. Gli scacchi portano il re in e6, proprio sulla colonna e. Ora il re chiude la strada alla sua torre e la donna in e1 si può prendere gratis, con scacco.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess Wd54q"
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 2,
     "s": "36.&nbsp;De6+",
     "tito": "La difesa sbagliata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1nr3k1/1q5p/p2Q1pp1/4p3/4P3/5NP1/1PR2PKP/8 w - -&quot;,&quot;sol&quot;:[&quot;d6e6&quot;,&quot;d6d5&quot;],&quot;si&quot;:&quot;Il Nero perde la torre. Lo scacco più forte è quello in e6, che la attacca direttamente.&quot;,&quot;no&quot;:{&quot;c2c8&quot;:&quot;Dopo la ripresa della donna hai cambiato le torri. Si può guadagnarne una senza dare nulla.&quot;},&quot;altro&quot;:&quot;Cerca uno scacco che attacchi anche c8.&quot;,&quot;id&quot;:&quot;sc25-23&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna attacca il re e la torre in c8. Dopo lo scacco il Bianco cattura in c8. Funziona anche lo scacco in d5, perché dopo il cambio delle donne la torre bianca cattura prima in c8 con scacco, ma quello in e6 è più semplice.",
     "t": "Alla mossa 35 il Nero avrebbe potuto opporre la torre in c8. Come avrebbe risposto Reshevsky?"
    },
    {
     "l": 3,
     "s": "39.&nbsp;Tg7+ Rh8 40.&nbsp;Txh7+ Rg8 41.&nbsp;Dg7#",
     "tito": "La minaccia nascosta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1n2qrk1/1QR4p/5pp1/p3p3/4P3/5NP1/1P3PKP/8 w - -&quot;,&quot;linea&quot;:[&quot;c7g7&quot;,&quot;g8h8&quot;,&quot;g7h7&quot;,&quot;h8g8&quot;,&quot;b7g7&quot;],&quot;si&quot;:&quot;Ecco perché Pilnik preferì perdere il cavallo.&quot;,&quot;altro&quot;:&quot;Muove la torre, che è davanti alla donna sulla stessa traversa.&quot;,&quot;id&quot;:&quot;sc25-24&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre scopre la donna sulla settima traversa. Quando cattura in h7 protegge anche g7, dove la donna dà matto.",
     "t": "Alla mossa 38 il Nero non fa nulla e spinge il pedone in a5. Dai matto in tre mosse."
    },
    {
     "l": 2,
     "s": "32.&nbsp;Dd3",
     "tito": "Rifiutare il cambio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1nR2rk1/1r5p/p4pp1/4p3/1q6/Q3PNP1/1PR2PKP/8 w - -&quot;,&quot;sol&quot;:[&quot;a3d3&quot;],&quot;si&quot;:&quot;Chi ha i pezzi pesanti più attivi vuole tenerli sulla scacchiera.&quot;,&quot;no&quot;:{&quot;a3b4&quot;:&quot;Così il cambio avviene, e l’attacco del Bianco perde il suo pezzo più forte.&quot;},&quot;altro&quot;:&quot;La donna può muoversi lungo la terza traversa.&quot;,&quot;id&quot;:&quot;sc25-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Senza donne il re nero sarebbe al sicuro. Dalla colonna d la donna può invece collaborare con le torri e sfruttare la settima e l’ottava traversa.",
     "t": "Il Nero offre il cambio con la donna in b4. Evitalo come fece Reshevsky, portando la donna sulla colonna d, l’altra colonna aperta."
    },
    {
     "l": 1,
     "s": "37.&nbsp;Tc7 De8 38.&nbsp;Db7 Tf7 39.&nbsp;Txf7 Dxf7 40.&nbsp;Dxb8+",
     "tito": "Le ultime mosse",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;1n3rk1/5q1p/pQ3pp1/4p3/4P3/5NP1/1PR2PKP/8 w - -&quot;,&quot;mosse&quot;:[&quot;c2c7&quot;,&quot;f7e8&quot;,&quot;b6b7&quot;,&quot;f8f7&quot;,&quot;c7f7&quot;,&quot;e8f7&quot;,&quot;b7b8&quot;],&quot;si&quot;:&quot;Un cavallo in più, e il Nero abbandona.&quot;,&quot;id&quot;:&quot;sc25-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Ogni mossa bianca contiene una minaccia nuova. Alla fine il cavallo in b8 non ha più difensori.",
     "t": "Gioca la fine della partita per i due colori: 37. Tc7 De8 38. Db7 Tf7 39. Txf7 Dxf7 40. Dxb8+."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Dalla mossa 21 in poi la colonna c è del Bianco.&quot;,1,&quot;Il Nero ha tolto la torre da c8.&quot;],[&quot;Il Bianco vince con un sacrificio di donna.&quot;,0,&quot;Vince guadagnando il cavallo in b8.&quot;],[&quot;La torre in c7 lavora in settima traversa.&quot;,1,&quot;È il tema del capitolo 24.&quot;],[&quot;La posizione del Nero era già persa dopo l’apertura.&quot;,0,&quot;Era quasi pari. L’errore decisivo è alla mossa 36.&quot;]],&quot;id&quot;:&quot;sc25-27&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "19.&nbsp;Dxh7#",
     "tito": "Capolinea",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/pp3ppp/1n1qp3/7b/2pPQ3/P1P2N1P/1PB2PP1/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;a8b8&quot;,&quot;linea&quot;:[&quot;e4h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in h7 è protetta dall’alfiere in c2. Le case f8, f7 e g7 sono occupate da pezzi neri, h8 è controllata dalla donna.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess acS9w"
    },
    {
     "l": 1,
     "s": "La donna in d3 o in e4",
     "tito": "Formare il treno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;pezzo&quot;:&quot;wQ&quot;,&quot;fen&quot;:&quot;5rk1/5ppp/4p3/8/8/8/2B2PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;d3&quot;,&quot;e4&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;h7&quot;],&quot;fr&quot;:[[&quot;c2&quot;,&quot;h7&quot;,1]]},&quot;si&quot;:&quot;La locomotiva è davanti e l’alfiere la spinge. La minaccia è il matto in h7.&quot;,&quot;no&quot;:{&quot;b1&quot;:&quot;Qui la donna è dietro. Entrerebbe in h7 per primo l’alfiere, e il re andrebbe in h8.&quot;,&quot;f5&quot;:&quot;La casa è sulla diagonale, ma il pedone in e6 la controlla.&quot;,&quot;g6&quot;:&quot;La casa è sulla diagonale, ma i pedoni neri la controllano.&quot;},&quot;altro&quot;:&quot;La diagonale è quella da b1 a h7. La donna deve stare davanti all’alfiere, dove i pedoni neri non la catturano.&quot;,&quot;id&quot;:&quot;sc25-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Nel treno la donna sta davanti e l’alfiere dietro. Da d3 o da e4 la donna minaccia di entrare in h7, dove l’alfiere la protegge.",
     "t": "L’alfiere in c2 punta su h7. Metti la donna bianca sulla stessa diagonale, in una casa sicura da cui forma un treno."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Dc2",
     "tito": "Agganciare la locomotiva",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r1rk1/p2q1pp1/1pn1pb1p/3p4/3P4/P4N2/1P2QPPP/1BR2RK1 w - -&quot;,&quot;sol&quot;:[&quot;e2c2&quot;],&quot;si&quot;:&quot;Matto in h7 e cavallo in c6. Il Nero può difendersi da una minaccia sola.&quot;,&quot;no&quot;:{&quot;e2d3&quot;:&quot;Anche da qui si minaccia matto, ma dopo g6 non c’è una seconda minaccia.&quot;},&quot;altro&quot;:&quot;La donna deve stare sulla diagonale dell’alfiere e guardare anche la colonna c.&quot;,&quot;id&quot;:&quot;sc25-30&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si mette davanti all’alfiere e minaccia matto in h7. Nello stesso tempo attacca, insieme alla torre in c1, il cavallo in c6. Dopo la mossa g6 il cavallo cade.",
     "t": "L’alfiere in b1 aspetta la donna. Trova la casa da cui la donna crea due minacce."
    },
    {
     "l": 1,
     "s": "Il cavallo in f6 e il re in g8",
     "tito": "I difensori di h7",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;5rk1/pbq1bppp/1p2pn2/6B1/8/P1NQ4/1PB2PPP/3R2K1 w - -&quot;,&quot;sol&quot;:[&quot;f6&quot;,&quot;g8&quot;],&quot;si&quot;:&quot;Quello che conta davvero è il cavallo, e per questo il Bianco lo elimina.&quot;,&quot;aiuto&quot;:&quot;Uno è molto vicino, l’altro ci arriva con un salto.&quot;,&quot;id&quot;:&quot;sc25-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo protegge h7 con il suo salto. Anche il re la protegge, ma non può catturare un pezzo difeso dall’alfiere.",
     "t": "Tocca i due pezzi neri che controllano la casa h7."
    },
    {
     "l": 3,
     "s": "30.&nbsp;Ag8+ Axh4 31.&nbsp;Dh7#",
     "tito": "Ripartire indietro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r1k/p1p2ppB/4p3/4b3/2P4R/6P1/2Q2PKP/4q3 b - -&quot;,&quot;prima&quot;:&quot;e5f6&quot;,&quot;linea&quot;:[&quot;h7g8&quot;,&quot;f6h4&quot;,&quot;c2h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-32&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in h7 chiude la colonna alla torre e la diagonale alla donna. Andando in g8 apre tutte e due le linee e resta a proteggere h7. Il Nero para lo scacco della torre catturandola, ma non può impedire il matto della donna.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess TR5zr"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nel treno l’alfiere sta davanti alla donna.&quot;,0,&quot;La donna è davanti e l’alfiere la protegge.&quot;],[&quot;Un cavallo in f6 è un buon difensore contro il treno sulla diagonale b1–h7.&quot;,1,&quot;Protegge la casa h7.&quot;],[&quot;Il Nero può costruire un treno che punta su h2.&quot;,1,&quot;Per esempio con donna in d6 e alfiere in c7.&quot;],[&quot;La spinta in g6 non serve mai a fermare il treno.&quot;,0,&quot;Chiude la diagonale. Spesso è la difesa migliore.&quot;]],&quot;id&quot;:&quot;sc25-33&quot;}\"></div>",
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
     "l": 2,
     "s": "La torre in f3.",
     "tito": "Chi chiude la porta?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r4rk1/1p4bQ/p3p3/3p4/3P3p/2P2R1P/P1Bq2PK/8 w - -&quot;,&quot;sol&quot;:[&quot;f3&quot;],&quot;si&quot;:&quot;La donna in h7 non vede f7, perché l’alfiere nero in g7 le chiude la traversa.&quot;,&quot;aiuto&quot;:&quot;La donna non controlla f7. Cerca un pezzo sulla colonna f.&quot;,&quot;id&quot;:&quot;sc25-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la cattura in g6 il pedone f7 è sparito e il re potrebbe uscire da quella casa. La torre controlla tutta la colonna f.",
     "t": "Matto. Tocca il pezzo bianco che impedisce al re di scappare in f7."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Ah7+",
     "tito": "Con quale mossa si comincia?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r1r1k1/pb1nb3/1p2p2Q/3p4/3P4/3B4/PP3PPP/R5K1 w - -&quot;,&quot;sol&quot;:[&quot;d3h7&quot;],&quot;si&quot;:&quot;Tutte le mosse seguenti saranno scacchi fino al matto.&quot;,&quot;no&quot;:{&quot;h6h7&quot;:&quot;Il re va in f8, e l’alfiere deve poi andare in g6 senza scacco. Il Nero ha una mossa libera.&quot;,&quot;d3g6&quot;:&quot;Non è uno scacco. Il Nero ha il tempo di difendersi.&quot;,&quot;h6g6&quot;:&quot;È scacco, ma il re va in f8 e l’alfiere è rimasto dietro la donna.&quot;},&quot;altro&quot;:&quot;L’alfiere deve arrivare in g6 con un guadagno di tempo.&quot;,&quot;id&quot;:&quot;sc25-35&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere va in h7 con scacco per tornare poi in g6 con scacco di scoperta. Dopo lo scacco della donna in h7, invece, il re va in f8 e il Nero guadagna una mossa per difendersi.",
     "t": "Il Bianco vuole dare matto in f7. Gioca la prima mossa della manovra che non lascia al Nero nemmeno una mossa libera."
    },
    {
     "l": 2,
     "s": "31.&nbsp;Th7+ Rxh7 32.&nbsp;Dxg6+ Rh8 33.&nbsp;Dh7#",
     "tito": "Attirare il re sulla colonna h",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2r2/1b2R2k/pq1p2pp/N2P4/1P6/3Q4/1P3P2/1Bb3K1 b - -&quot;,&quot;prima&quot;:&quot;h7h8&quot;,&quot;linea&quot;:[&quot;e7h7&quot;,&quot;h8h7&quot;,&quot;d3g6&quot;,&quot;h7h8&quot;,&quot;g6h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-36&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si sacrifica in h7 e il re, catturandola, si porta su una casa collegata al treno. La donna cattura in g6 con scacco e torna in h7, sempre protetta dall’alfiere in b1.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess OPUQF"
    },
    {
     "l": 2,
     "s": "25.&nbsp;Dh7+ Rf7 26.&nbsp;Ag6+ Re7 27.&nbsp;Dxg7+ Tf7 28.&nbsp;Dxf7#",
     "tito": "Donna e alfiere a caccia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bq1rk1/6p1/2p1pb1p/3pP2P/8/3Q2B1/1pB2PP1/1K1RR3 b - -&quot;,&quot;prima&quot;:&quot;f6g5&quot;,&quot;linea&quot;:[&quot;d3h7&quot;,&quot;g8f7&quot;,&quot;c2g6&quot;,&quot;f7e7&quot;,&quot;h7g7&quot;,&quot;f8f7&quot;,&quot;g7f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-37&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco in h7, l’alfiere la segue in g6. Il re viene spinto in e7, dove la torre che si copre in f7 non basta. La donna la cattura protetta dall’alfiere.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess j4bOx"
    },
    {
     "l": 2,
     "s": "37.&nbsp;Dh5+ Rg8 38.&nbsp;Dh7+ Rf8 39.&nbsp;Dh8+ Re7 40.&nbsp;De8#",
     "tito": "Tutto il giro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b3kR/6p1/4pqB1/2PpQ3/1P6/p1P5/P5PK/8 b - -&quot;,&quot;prima&quot;:&quot;g8h8&quot;,&quot;linea&quot;:[&quot;e5h5&quot;,&quot;h8g8&quot;,&quot;h5h7&quot;,&quot;g8f8&quot;,&quot;h7h8&quot;,&quot;f8e7&quot;,&quot;h8e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-38&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in g6 controlla h7, f7 ed e8. La donna passa per h5, h7 e h8 sempre con scacco, e dà matto in e8, dove l’alfiere la protegge.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess aqKLh"
    },
    {
     "l": 3,
     "s": "25.&nbsp;Ah7+ Rxf7 26.&nbsp;Df5+ Re8 27.&nbsp;Ag6+ Tf7 28.&nbsp;Dxf7#",
     "tito": "L’alfiere va e torna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q2k1/pp3Rp1/2p3Bp/3pr3/6QP/2P3P1/P1P3P1/6K1 b - -&quot;,&quot;prima&quot;:&quot;e5e7&quot;,&quot;linea&quot;:[&quot;g6h7&quot;,&quot;g8f7&quot;,&quot;g4f5&quot;,&quot;f7e8&quot;,&quot;h7g6&quot;,&quot;e7f7&quot;,&quot;f5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-39&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si ritira in h7 con scacco e scopre la torre in f7. Se il re la cattura, la donna dà scacco in f5 e l’alfiere torna in g6 con un altro scacco. La torre nera si copre in f7 e la donna la cattura con matto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess M2EpC"
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 1,
     "s": "c4, c6, d3, d7, f3, f7, g4 e g6",
     "tito": "Ciò che manca alla donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/4Q3/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;c4&quot;,&quot;c6&quot;,&quot;d3&quot;,&quot;d7&quot;,&quot;f3&quot;,&quot;f7&quot;,&quot;g4&quot;,&quot;g6&quot;],&quot;si&quot;:&quot;Sono quelle che un cavallo in e5 controllerebbe.&quot;,&quot;aiuto&quot;:&quot;Pensa al salto di un cavallo che parte da e5.&quot;,&quot;id&quot;:&quot;sc25-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Sono le otto case a salto di cavallo da e5. Un cavallo le raggiunge, una donna no.",
     "t": "Tocca le otto case più vicine alla donna che la donna non controlla."
    },
    {
     "l": 2,
     "s": "e7, e8, f7 e g8",
     "tito": "Le case tolte al re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;5k2/2p3p1/4Q1N1/8/8/8/5PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;e7&quot;,&quot;e8&quot;,&quot;f7&quot;,&quot;g8&quot;],&quot;si&quot;:&quot;Il cavallo attacca, la donna chiude.&quot;,&quot;aiuto&quot;:&quot;Due sono sulla colonna e, due sulla diagonale verso g8.&quot;,&quot;id&quot;:&quot;sc25-41&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna controlla la colonna e, quindi e7 ed e8, e la diagonale che passa per f7 e arriva in g8. Il cavallo dà scacco e il pedone nero chiude g7.",
     "t": "Il cavallo in g6 dà matto. Tocca le quattro case che la donna toglie al re nero."
    },
    {
     "l": 2,
     "s": "30.&nbsp;Dxd4+ Dxd4 31.&nbsp;Cf5+ Rf6 32.&nbsp;Cxd4",
     "tito": "Una torre in premio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p4pk1/2p5/2P4p/3r1q2/6NP/PQ3PPK/8 b - -&quot;,&quot;prima&quot;:&quot;h5h4&quot;,&quot;linea&quot;:[&quot;b2d4&quot;,&quot;f4d4&quot;,&quot;g3f5&quot;,&quot;g7f6&quot;,&quot;f5d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-42&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura la torre e si fa riprendere dalla donna nera, che arriva in d4. Il cavallo in f5 attacca re e donna. Il Bianco resta con una torre in più.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess y2p24"
    },
    {
     "l": 2,
     "s": "43…&nbsp;Cb3+ 44.&nbsp;Ra2 Cc1+ 45.&nbsp;Ra1 Da2#",
     "tito": "Scacco dal cavallo, scacco dalla donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1kp3QP/pp1p4/4p3/2q1P3/P4P2/KP1n4/1R6 w - -&quot;,&quot;prima&quot;:&quot;a2a1&quot;,&quot;linea&quot;:[&quot;d2b3&quot;,&quot;a1a2&quot;,&quot;b3c1&quot;,&quot;a2a1&quot;,&quot;c4a2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco in b3 e poi in c1, dove scopre anche la donna. È un doppio scacco e il re deve tornare nell’angolo. La donna entra in a2, protetta dal cavallo.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess A8mGT"
    },
    {
     "l": 2,
     "s": "23…&nbsp;Dd1+ 24.&nbsp;Cf1 Dxf1+ 25.&nbsp;Cg1 Cf2#",
     "tito": "Affogato dai propri cavalli",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/pQp2ppp/8/RP6/3P2n1/2P2N2/3Nq1PP/2B4K w - -&quot;,&quot;prima&quot;:&quot;b7c7&quot;,&quot;linea&quot;:[&quot;e2d1&quot;,&quot;d2f1&quot;,&quot;d1f1&quot;,&quot;f3g1&quot;,&quot;g4f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-44&quot;}\"></div>",
     "nr": 1,
     "sv": "I due cavalli bianchi si mettono davanti al re per parare gli scacchi della donna. Il secondo occupa g1, l’ultima casa libera, e il cavallo nero dà matto in f2.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess POCIL"
    },
    {
     "l": 3,
     "s": "30…&nbsp;Cc2+ 31.&nbsp;Rb1 Ca3+ 32.&nbsp;Ra1 Db1+ 33.&nbsp;Txb1 Cc2#",
     "tito": "La manovra sull’altro lato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r1k/1p2Q1bp/p2p1Bp1/3N4/4PP2/3qn2P/PP4P1/1KR5 w - -&quot;,&quot;prima&quot;:&quot;b1a1&quot;,&quot;linea&quot;:[&quot;e3c2&quot;,&quot;a1b1&quot;,&quot;c2a3&quot;,&quot;b1a1&quot;,&quot;d3b1&quot;,&quot;c1b1&quot;,&quot;a3c2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-45&quot;}\"></div>",
     "nr": 1,
     "sv": "È il matto affogato contro un re in a1. Il cavallo dà scacco in c2, poi doppio scacco da a3. La donna si sacrifica in b1, la torre deve prenderla e il cavallo torna in c2.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess MM9Ck"
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "37…&nbsp;Ce2+ 38.&nbsp;Rh2 Cxc1",
     "tito": "Forchetta da lontano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/3q3k/6p1/8/3n4/4B1P1/5P2/2Q3K1 b - -&quot;,&quot;sol&quot;:[&quot;d4e2&quot;],&quot;si&quot;:&quot;Forchetta di re e donna.&quot;,&quot;no&quot;:{&quot;d4f3&quot;:&quot;È uno scacco, ma da f3 il cavallo non attacca la donna in c1.&quot;},&quot;altro&quot;:&quot;Cerca la casa da cui il cavallo vede g1 e c1.&quot;,&quot;id&quot;:&quot;sc25-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo attacca re e donna da e2. L’alfiere in e3 protegge la donna in c1, ma il cambio di una donna con un cavallo decide la partita.",
     "t": "Tocca al Nero. Il cavallo può guadagnare la donna.",
     "tag": "Lichess j7jdX"
    },
    {
     "l": 1,
     "s": "g5",
     "tito": "La casa del cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1b2rk1/pp3pp1/2p1p3/8/7Q/5N2/PPP2PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;g5&quot;],&quot;si&quot;:&quot;Dopo il salto in g5 si minaccia matto in h7.&quot;,&quot;aiuto&quot;:&quot;Il cavallo deve controllare h7.&quot;,&quot;id&quot;:&quot;sc25-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Da g5 il cavallo protegge h7, dove la donna in h4 vuole entrare. Controlla anche f7.",
     "t": "La donna in h4 punta su h7. Tocca la casa in cui il cavallo prepara il matto."
    },
    {
     "l": 2,
     "s": "17.&nbsp;De7+ Rg8 18.&nbsp;Ch6+ Rg7 19.&nbsp;Dxf7#",
     "tito": "Di casa in casa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1k1r/pp3p1p/2p2np1/q4N2/1b4P1/2N5/PPBnQPP1/2KR3R b - -&quot;,&quot;prima&quot;:&quot;b4c3&quot;,&quot;linea&quot;:[&quot;e2e7&quot;,&quot;f8g8&quot;,&quot;f5h6&quot;,&quot;g8g7&quot;,&quot;e7f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in f5 protegge la donna in e7. Poi salta in h6 con scacco e protegge f7, dove la donna dà matto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess XQSGR"
    },
    {
     "l": 3,
     "s": "27.&nbsp;Db7+ Rd8 28.&nbsp;De7+ Rc8 29.&nbsp;Cd6+ Rb8 30.&nbsp;Db7#",
     "tito": "Il re non trova riposo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7r/p2k1p2/1np1bp2/1B3Nq1/3PQ3/4P3/PPP5/1K3R2 b - -&quot;,&quot;prima&quot;:&quot;c6b5&quot;,&quot;linea&quot;:[&quot;e4b7&quot;,&quot;d7d8&quot;,&quot;b7e7&quot;,&quot;d8c8&quot;,&quot;f5d6&quot;,&quot;c8b8&quot;,&quot;e7b7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-49&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna entra in b7 e poi in e7, dove la protegge il cavallo in f5. Il cavallo dà scacco da d6 e controlla b7 e c8. La donna torna in b7 con il matto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess WJtr6"
    },
    {
     "l": 3,
     "s": "21.&nbsp;Th8+ Rxh8 22.&nbsp;Dh2+ Ch3 23.&nbsp;Dxh3+ Rg8 24.&nbsp;Dh7#",
     "tito": "La colonna h e il cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/pbp2pp1/1p1p4/2n1p1N1/2P1PP2/2N5/PPBQ2n1/2K4R b - -&quot;,&quot;prima&quot;:&quot;g2f4&quot;,&quot;linea&quot;:[&quot;h1h8&quot;,&quot;g8h8&quot;,&quot;d2h2&quot;,&quot;f4h3&quot;,&quot;h2h3&quot;,&quot;h8g8&quot;,&quot;h3h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc25-50&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si sacrifica in h8 per portare il re sulla colonna h. La donna dà scacco da h2, cattura il cavallo che si è messo in mezzo ed entra in h7, protetta dal cavallo in g5.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess baP3O"
    },
    {
     "l": 2,
     "s": "1…&nbsp;Axg5",
     "tito": "Rompere la coppia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b2rk1/pp2bpp1/2p1p3/6N1/7Q/8/PPP2PPP/3R2K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e7g5&quot;],&quot;si&quot;:&quot;Chi si difende rompe la coppia che lo attacca.&quot;,&quot;altro&quot;:&quot;Quale pezzo rende possibile l’ingresso della donna?&quot;,&quot;id&quot;:&quot;sc25-51&quot;}\"></div>",
     "nr": 1,
     "sv": "Il matto dipende dal cavallo. Senza di lui la donna in h4 non può più entrare in h7. Il Nero resta in svantaggio, ma evita il matto.",
     "t": "Donna e cavallo bianchi minacciano matto in h7. Trova il cambio che elimina la minaccia."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un cavallo in g5 controlla sia f7 sia h7.&quot;,1,&quot;Sono due delle case più delicate dell’arrocco corto.&quot;],[&quot;Un alfiere campochiaro può difendere le case d2 e f2.&quot;,0,&quot;Sono case scure.&quot;],[&quot;Chi si difende ha interesse a cambiare uno dei pezzi che formano la coppia.&quot;,1,&quot;Un pezzo da solo raramente dà matto.&quot;],[&quot;Donna e cavallo sono sempre migliori di donna e alfiere.&quot;,0,&quot;È una tendenza. Con una diagonale aperta sul re l’alfiere può valere di più.&quot;]],&quot;id&quot;:&quot;sc25-52&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc25.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Posizioni di partite giocate su Lichess. In ciascuna la donna dà matto, o lo prepara, insieme a un solo compagno. Prima di muovere prova a dire quale.",
    "es": [
     {
      "l": 1,
      "s": "7…&nbsp;Cxf3+ 8.&nbsp;gxf3 Dxh2#",
      "tito": "Il guardiano di h2",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1kb1r/ppqppppp/8/2pN4/2BnP1n1/5N2/PPPP1PPP/R1BQ1RK1 b kq -&quot;,&quot;linea&quot;:[&quot;d4f3&quot;,&quot;g2f3&quot;,&quot;c7h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Esatto.&quot;,&quot;altro&quot;:&quot;Chiediti chi protegge la donna quando entra, e quale pezzo toglie le ultime case al re.&quot;,&quot;id&quot;:&quot;sc25-53&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in f3 è l’unico a difendere h2. L’altro cavallo lo elimina con scacco e, comunque risponda il Bianco, la donna entra in h2 protetta dal cavallo in g4. La torre in f1 toglie al re la sua ultima casa.",
      "t": "Tocca al Nero. Matto in due mosse.",
      "tag": "Lichess yt8Ab"
     },
     {
      "l": 1,
      "s": "17.&nbsp;Dxf8+ Rxf8 18.&nbsp;Te8#",
      "tito": "La donna apre, la torre chiude",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1rb1Qbk1/ppN2ppp/2n5/8/8/8/PqP2PPP/4RRK1 w - -&quot;,&quot;linea&quot;:[&quot;e8f8&quot;,&quot;g8f8&quot;,&quot;e1e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto.&quot;,&quot;altro&quot;:&quot;Chiediti chi protegge la donna quando entra, e quale pezzo toglie le ultime case al re.&quot;,&quot;id&quot;:&quot;sc25-54&quot;}\"></div>",
      "nr": 1,
      "sv": "Donna e torre sono una dietro l’altra sulla colonna e. La donna cattura in f8 e attira il re. La torre scende in e8, protetta dal cavallo in c7, e dà matto.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess P35mR"
     },
     {
      "l": 2,
      "s": "19…&nbsp;Ac7+ 20.&nbsp;Rg1 Dh2#",
      "tito": "Parare attaccando",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr3r/Bp3ppp/4p3/8/4P2q/8/PP2QPPb/2R2R1K b - -&quot;,&quot;linea&quot;:[&quot;h2c7&quot;,&quot;h1g1&quot;,&quot;h4h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Esatto.&quot;,&quot;altro&quot;:&quot;Chiediti chi protegge la donna quando entra, e quale pezzo toglie le ultime case al re.&quot;,&quot;id&quot;:&quot;sc25-55&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere si mette in c7 e copre il re. Muovendosi da h2 ha però aperto la colonna h, e la donna in h4 dà scacco. Il re va in g1 e la donna entra in h2, protetta dallo stesso alfiere. È un treno costruito mentre ci si difendeva.",
      "t": "Il tuo re è sotto scacco. Tocca al Nero, matto in due mosse.",
      "tag": "Lichess ihN4m"
     },
     {
      "l": 1,
      "s": "17.&nbsp;Cf6+ gxf6 18.&nbsp;Dxh7#",
      "tito": "Il binario occupato",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/ppq2ppp/3bp3/8/3nN3/8/PPQ2PP1/RBB1RK2 w - -&quot;,&quot;linea&quot;:[&quot;e4f6&quot;,&quot;g7f6&quot;,&quot;c2h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto.&quot;,&quot;altro&quot;:&quot;Chiediti chi protegge la donna quando entra, e quale pezzo toglie le ultime case al re.&quot;,&quot;id&quot;:&quot;sc25-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Donna in c2 e alfiere in b1 formano un treno, ma il cavallo in e4 è in mezzo. Salta in f6 con scacco e la diagonale si libera. Qualunque sia la risposta, la donna cattura in h7 con matto.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess Be51D"
     },
     {
      "l": 2,
      "s": "21.&nbsp;Dg8+ Tf8 22.&nbsp;Af7#",
      "tito": "La donna passa dietro",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k3/1pp1p1Qp/p4rp1/8/1nB4P/1P3P2/q1P3P1/2KR3R w q -&quot;,&quot;linea&quot;:[&quot;g7g8&quot;,&quot;f6f8&quot;,&quot;c4f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto.&quot;,&quot;altro&quot;:&quot;Chiediti chi protegge la donna quando entra, e quale pezzo toglie le ultime case al re.&quot;,&quot;id&quot;:&quot;sc25-57&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna dà scacco in g8. La torre in d1 controlla la colonna d, quindi il Nero può solo coprirsi in f8. L’alfiere entra in f7, protetto dalla donna, e la torre inchiodata non può catturarlo.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess KDRpx"
     },
     {
      "l": 2,
      "s": "30.&nbsp;Dxe6+ Rf8 31.&nbsp;Cg6#",
      "tito": "Due pezzi, sei case",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r6r/ppq2kp1/2b1pb2/7p/P2P1N2/6P1/1PB1QP1P/R3nK2 w - -&quot;,&quot;linea&quot;:[&quot;e2e6&quot;,&quot;f7f8&quot;,&quot;f4g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto.&quot;,&quot;altro&quot;:&quot;Chiediti chi protegge la donna quando entra, e quale pezzo toglie le ultime case al re.&quot;,&quot;id&quot;:&quot;sc25-58&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna cattura in e6 protetta dal cavallo in f4 e spinge il re in f8. Il cavallo dà matto in g6, mentre la donna controlla e7, e8, f7 e g8.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess 79Tvj"
     },
     {
      "l": 3,
      "s": "29.&nbsp;Axf7+ Rxf7 30.&nbsp;Dxe6#",
      "tito": "Un alfiere per una casa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rr1bk1/5pp1/4p3/pq1n3B/2pP1B2/1pP5/1P2QPP1/R3R1K1 w - -&quot;,&quot;linea&quot;:[&quot;h5f7&quot;,&quot;g8f7&quot;,&quot;e2e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto.&quot;,&quot;altro&quot;:&quot;Chiediti chi protegge la donna quando entra, e quale pezzo toglie le ultime case al re.&quot;,&quot;id&quot;:&quot;sc25-59&quot;}\"></div>",
      "nr": 1,
      "sv": "La cattura immediata in e6 non darebbe scacco. L’alfiere si sacrifica in f7 e attira il re. Ora la donna prende in e6 con scacco, protetta dalla torre in e1. Se il re rifiuta l’alfiere e va sulla colonna h, la donna dà matto in h5.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess 74pGq"
     },
     {
      "l": 3,
      "s": "32.&nbsp;Dxf8+ Tg7 33.&nbsp;Cf7#",
      "tito": "La torre immobile",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5b2/p1r4p/1p1N1Qpk/P3Pp1q/5P2/6P1/5K1P/RNr2n2 w - -&quot;,&quot;linea&quot;:[&quot;f6f8&quot;,&quot;c7g7&quot;,&quot;d6f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto.&quot;,&quot;altro&quot;:&quot;Chiediti chi protegge la donna quando entra, e quale pezzo toglie le ultime case al re.&quot;,&quot;id&quot;:&quot;sc25-60&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna cattura in f8 con scacco e il Nero può coprirsi solo con la torre in g7. La torre è ora inchiodata. Il cavallo salta in f7 e dà matto, perché nessuno può prenderlo.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess Ag1Dl"
     },
     {
      "l": 3,
      "s": "15.&nbsp;Cg6+ hxg6 16.&nbsp;Dh4#",
      "tito": "Aprire la colonna h",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2r1k/ppqn2pp/2pbB3/4Np2/3P1Q2/2N5/PPP3PP/2K3RR w - -&quot;,&quot;linea&quot;:[&quot;e5g6&quot;,&quot;h7g6&quot;,&quot;f4h4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto.&quot;,&quot;altro&quot;:&quot;Chiediti chi protegge la donna quando entra, e quale pezzo toglie le ultime case al re.&quot;,&quot;id&quot;:&quot;sc25-61&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo dà scacco in g6 e obbliga il pedone h7 a catturare, perché l’alfiere in e6 controlla g8. La colonna h si apre e la donna dà matto in h4, protetta dalla torre in h1.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess ok3f0"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: la donna e i suoi compagni",
  "gruppi": [
   {
    "istr": "In tutti i problemi l’ultima mossa è della donna, protetta da un solo compagno, che può essere una torre, un alfiere o un cavallo. I problemi vanno dal più facile al più difficile.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r1k/2p1nr1p/1p6/p2n2NP/6R1/2q2P2/P5Q1/1K4R1 b - -&quot;,&quot;prima&quot;:&quot;d5e3&quot;,&quot;linea&quot;:[&quot;g5f7&quot;,&quot;f8f7&quot;,&quot;g4g8&quot;,&quot;e7g8&quot;,&quot;g2g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in g8, protetta dalla torre in g1.&quot;,&quot;id&quot;:&quot;li-ttpnQ&quot;,&quot;tit&quot;:&quot;Lichess ttpnQ · difficoltà 658&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/1bp1bpp1/ppn1pn1p/8/2PPN3/3Q1NB1/PPB2PPP/2R1R1K1 b - -&quot;,&quot;prima&quot;:&quot;c6b4&quot;,&quot;linea&quot;:[&quot;e4f6&quot;,&quot;g7f6&quot;,&quot;d3h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in h7, protetta dall’alfiere in c2.&quot;,&quot;id&quot;:&quot;li-iyX7L&quot;,&quot;tit&quot;:&quot;Lichess iyX7L · difficoltà 689&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnbq1rk1/pp2bpp1/4p2p/6N1/3pN2P/3Q4/PP3PP1/R1B1K2R b KQ -&quot;,&quot;prima&quot;:&quot;e6e5&quot;,&quot;linea&quot;:[&quot;e4f6&quot;,&quot;e7f6&quot;,&quot;d3h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in h7, protetta dal cavallo in g5.&quot;,&quot;id&quot;:&quot;li-EFKpc&quot;,&quot;tit&quot;:&quot;Lichess EFKpc · difficoltà 774&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rqb2rk1/pp1pbppp/4n3/2p4Q/2N1N3/2PB3P/PP3PP1/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;e6f4&quot;,&quot;linea&quot;:[&quot;e4f6&quot;,&quot;g7f6&quot;,&quot;h5h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in h7, protetta dall’alfiere in d3.&quot;,&quot;id&quot;:&quot;li-IktX3&quot;,&quot;tit&quot;:&quot;Lichess IktX3 · difficoltà 983&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/1pp2ppp/p7/3Pb2q/1PB1Q1n1/P5P1/1B3P1P/R3R1K1 w - -&quot;,&quot;prima&quot;:&quot;b2e5&quot;,&quot;linea&quot;:[&quot;h5h2&quot;,&quot;g1f1&quot;,&quot;h2f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna dà matto in f2, protetta dal cavallo in g4.&quot;,&quot;id&quot;:&quot;li-kduKL&quot;,&quot;tit&quot;:&quot;Lichess kduKL · difficoltà 1027&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1rr5/p2p1pPk/4p3/3pP3/q1b5/1P6/2PQ1PP1/1K5R b - -&quot;,&quot;prima&quot;:&quot;h7g8&quot;,&quot;linea&quot;:[&quot;h1h8&quot;,&quot;g8g7&quot;,&quot;d2h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in h6, protetta dalla torre in h8.&quot;,&quot;id&quot;:&quot;li-yS6Tg&quot;,&quot;tit&quot;:&quot;Lichess yS6Tg · difficoltà 1097&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r1r2k1/pp2Np2/4bQp1/2P5/4P3/P2n4/1P4PP/2q2B1K b - -&quot;,&quot;prima&quot;:&quot;g8f8&quot;,&quot;linea&quot;:[&quot;e7g6&quot;,&quot;f8g8&quot;,&quot;f6h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in h8, protetta dal cavallo in g6.&quot;,&quot;id&quot;:&quot;li-lnyzh&quot;,&quot;tit&quot;:&quot;Lichess lnyzh · difficoltà 1224&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p5p1/1pbQ1k1p/3p4/1P2p3/P1q3PB/4P2P/7K b - -&quot;,&quot;prima&quot;:&quot;f6g5&quot;,&quot;linea&quot;:[&quot;d6f4&quot;,&quot;g5g6&quot;,&quot;f4f5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in f5, protetta dall’alfiere in h3.&quot;,&quot;id&quot;:&quot;li-c2eCl&quot;,&quot;tit&quot;:&quot;Lichess c2eCl · difficoltà 1230&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2r1k/pp3P2/2npp1B1/q3P3/3P4/P1n5/1P3PP1/R1bQK2R b KQ -&quot;,&quot;prima&quot;:&quot;h8g7&quot;,&quot;linea&quot;:[&quot;h1h7&quot;,&quot;g7g6&quot;,&quot;d1h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in h5, protetta dalla torre in h7.&quot;,&quot;id&quot;:&quot;li-I2jEu&quot;,&quot;tit&quot;:&quot;Lichess I2jEu · difficoltà 1321&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2k3r/pp3R2/2pp1NPp/6p1/2P5/P2PB1bq/1P3K2/R2Q4 w - -&quot;,&quot;prima&quot;:&quot;f2e2&quot;,&quot;linea&quot;:[&quot;h3g2&quot;,&quot;e3f2&quot;,&quot;g2f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna dà matto in f2, protetta dall’alfiere in g3.&quot;,&quot;id&quot;:&quot;li-Mgic3&quot;,&quot;tit&quot;:&quot;Lichess Mgic3 · difficoltà 1363&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;R1k3rr/2p2p2/1n2p3/1p2N3/2pP1P2/2P3Pq/2Q4P/R5K1 b - -&quot;,&quot;prima&quot;:&quot;b6a8&quot;,&quot;linea&quot;:[&quot;a1a8&quot;,&quot;c8b7&quot;,&quot;c2e4&quot;,&quot;c7c6&quot;,&quot;e4c6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in c6, protetta dal cavallo in e5.&quot;,&quot;id&quot;:&quot;li-OZSrc&quot;,&quot;tit&quot;:&quot;Lichess OZSrc · difficoltà 1402&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r2k/8/p2q4/Pp1P2pQ/6P1/4r2P/P5B1/5RK1 b - -&quot;,&quot;prima&quot;:&quot;h8g7&quot;,&quot;linea&quot;:[&quot;f1f7&quot;,&quot;g7g8&quot;,&quot;h5h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in h7, protetta dalla torre in f7.&quot;,&quot;id&quot;:&quot;li-9xPhT&quot;,&quot;tit&quot;:&quot;Lichess 9xPhT · difficoltà 1521&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k1r1/ppp2p1R/2nqp3/8/5P2/1P1PKNb1/PBP5/RN1Q1B2 w q -&quot;,&quot;prima&quot;:&quot;b1c3&quot;,&quot;linea&quot;:[&quot;d6f4&quot;,&quot;e3e2&quot;,&quot;c6d4&quot;,&quot;f3d4&quot;,&quot;f4f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna dà matto in f2, protetta dall’alfiere in g3.&quot;,&quot;id&quot;:&quot;li-4Q6m1&quot;,&quot;tit&quot;:&quot;Lichess 4Q6m1 · difficoltà 1542&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rr5k/5pqp/5N2/6P1/p7/2R5/1p6/1Q5K b - -&quot;,&quot;prima&quot;:&quot;a4a3&quot;,&quot;linea&quot;:[&quot;c3h3&quot;,&quot;h7h6&quot;,&quot;h3h6&quot;,&quot;g7h6&quot;,&quot;g5h6&quot;,&quot;a3a2&quot;,&quot;b1h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in h7, protetta dal cavallo in f6.&quot;,&quot;id&quot;:&quot;li-lzwC1&quot;,&quot;tit&quot;:&quot;Lichess lzwC1 · difficoltà 1628&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r6k/pp3prp/2p1b2R/2p3PQ/4P3/1P1P1K2/1P2B2P/2q5 b - -&quot;,&quot;prima&quot;:&quot;g7g5&quot;,&quot;linea&quot;:[&quot;h6h7&quot;,&quot;h8g8&quot;,&quot;h7h8&quot;,&quot;g8g7&quot;,&quot;h5h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in h6, protetta dalla torre in h8.&quot;,&quot;id&quot;:&quot;li-9wrul&quot;,&quot;tit&quot;:&quot;Lichess 9wrul · difficoltà 1677&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3k3r/1p3Q2/p2p2p1/3Pb3/2Pq3r/1P1B3P/P5P1/4RR1K w - -&quot;,&quot;prima&quot;:&quot;f7g6&quot;,&quot;linea&quot;:[&quot;h4h3&quot;,&quot;g2h3&quot;,&quot;h8h3&quot;,&quot;h1g2&quot;,&quot;h3h2&quot;,&quot;g2f3&quot;,&quot;d4f4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna dà matto in f4, protetta dall’alfiere in e5.&quot;,&quot;id&quot;:&quot;li-Vb5xv&quot;,&quot;tit&quot;:&quot;Lichess Vb5xv · difficoltà 1757&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1kQnr/p6p/2q1p1p1/6P1/2b2R2/1P3P2/P7/2K4R b - -&quot;,&quot;prima&quot;:&quot;e8d7&quot;,&quot;linea&quot;:[&quot;f4f7&quot;,&quot;g8e7&quot;,&quot;f8e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in e7, protetta dalla torre in f7.&quot;,&quot;id&quot;:&quot;li-r5FVH&quot;,&quot;tit&quot;:&quot;Lichess r5FVH · difficoltà 1809&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn3rk1/2p3pp/p2pNq2/1p2p3/4n2P/2NPK3/PPP3P1/R1BQ3R w - -&quot;,&quot;prima&quot;:&quot;e6f8&quot;,&quot;linea&quot;:[&quot;f6f4&quot;,&quot;e3e2&quot;,&quot;f4f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna dà matto in f2, protetta dal cavallo in e4.&quot;,&quot;id&quot;:&quot;li-w05vC&quot;,&quot;tit&quot;:&quot;Lichess w05vC · difficoltà 1971&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p2p4/1p2p1pk/3q4/R7/1PQ5/K1P2r2/8 b - -&quot;,&quot;prima&quot;:&quot;d5f5&quot;,&quot;linea&quot;:[&quot;c3h8&quot;,&quot;h6g5&quot;,&quot;h8h4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in h4, protetta dalla torre in a4.&quot;,&quot;id&quot;:&quot;li-44UOa&quot;,&quot;tit&quot;:&quot;Lichess 44UOa · difficoltà 1989&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/5p1p/bp6/p1p1qP2/P7/2P2BP1/1PQ4P/3r2K1 w - -&quot;,&quot;prima&quot;:&quot;f3d1&quot;,&quot;linea&quot;:[&quot;e5e1&quot;,&quot;g1g2&quot;,&quot;e1f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna dà matto in f1, protetta dall’alfiere in a6.&quot;,&quot;id&quot;:&quot;li-7KkLH&quot;,&quot;tit&quot;:&quot;Lichess 7KkLH · difficoltà 1999&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Individua prima il compagno della donna e le case che controlla.&quot;},&quot;id&quot;:&quot;sc25-62&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
