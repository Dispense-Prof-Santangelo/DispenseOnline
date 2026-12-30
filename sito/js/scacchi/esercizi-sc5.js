/* SCACCHI, CAPITOLO 5 — testi originali. File generato da SCACCHI/generatori/cap05.py: non modificare a mano. */
LIBRO.capitoli.sc5.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "d5 ed e4",
     "tito": "Il centro visto da c3",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/2N5/PPPPPPPP/R1BQKBNR w KQkq -&quot;,&quot;si&quot;:&quot;Con l’altro cavallo in f3 sarebbero controllate tutte e quattro.&quot;,&quot;aiuto&quot;:&quot;Prova il movimento a L dalla casa c3 e tieni solo le case del centro.&quot;,&quot;id&quot;:&quot;sc5-1&quot;,&quot;sol&quot;:[&quot;d5&quot;,&quot;e4&quot;]}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c3 raggiunge d5 ed e4 fra le case centrali. Le altre due, d4 ed e5, sono controllate da un cavallo in f3. Insieme i due cavalli coprono tutto il centro.",
     "t": "Tocca le case centrali controllate dal cavallo in c3. Il centro è formato da d4, e4, d5 ed e5."
    },
    {
     "l": 1,
     "s": "2…&nbsp;Cd5",
     "tito": "Il cavallo scacciato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rnbqkb1r/pppppppp/5n2/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 1 2&quot;,&quot;prima&quot;:&quot;e4e5&quot;,&quot;si&quot;:&quot;Una casa centrale, da cui il cavallo ha molte mosse.&quot;,&quot;no&quot;:{&quot;f6g8&quot;:&quot;Il cavallo si salva, ma hai speso due mosse per tornare al punto di partenza.&quot;,&quot;f6h5&quot;:&quot;La donna in d1 lo cattura.&quot;,&quot;f6g4&quot;:&quot;La donna in d1 lo cattura.&quot;,&quot;f6e4&quot;:&quot;Un pedone in d3 lo scaccerebbe di nuovo. C’è una casa centrale più sicura.&quot;},&quot;altro&quot;:&quot;Il cavallo è attaccato. Muovilo.&quot;,&quot;id&quot;:&quot;sc5-2&quot;,&quot;sol&quot;:[&quot;f6d5&quot;]}\"></div>",
     "nr": 1,
     "sv": "In d5 il cavallo è al centro e nessun pedone bianco lo attacca subito. In g4 e in h5 lo catturerebbe la donna, perché il pedone e avanzando le ha aperto la diagonale. Tornare in g8 significa buttare due mosse.",
     "t": "Il Bianco spinge il pedone e attacca il cavallo. Portalo sulla casa migliore."
    },
    {
     "l": 2,
     "s": "5.&nbsp;g4!",
     "tito": "Un altro cavallo sul bordo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqk2r/ppppppbp/6p1/4P2n/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq - 1 5&quot;,&quot;si&quot;:&quot;Attaccato da un pedone e senza case sicure.&quot;,&quot;no&quot;:{&quot;h2h3&quot;:&quot;La mossa prepara g4, ma dà al Nero il tempo di mettersi in salvo.&quot;},&quot;altro&quot;:&quot;Quale mossa attacca il cavallo?&quot;,&quot;id&quot;:&quot;sc5-3&quot;,&quot;sol&quot;:[&quot;g2g4&quot;]}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in h5 può andare solo in f4, g3 e f6. Le prime due sono controllate dall’alfiere in c1 e dai pedoni in f2 e h2, la terza dal pedone in e5. In g7 c’è un alfiere nero. Dopo g4 il cavallo è intrappolato.",
     "t": "Il cavallo nero è finito in h5. Intrappolalo con una sola mossa."
    },
    {
     "l": 2,
     "s": "f4, g3, f6",
     "tito": "Le uscite chiuse",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rnbqk2r/ppppppbp/6p1/4P2n/3P2P1/5N2/PPP2P1P/RNBQKB1R b KQkq - 0 5&quot;,&quot;si&quot;:&quot;Sono solo tre, e il Bianco le controlla tutte.&quot;,&quot;aiuto&quot;:&quot;Dal bordo il cavallo ha al massimo quattro case, e una è occupata.&quot;,&quot;id&quot;:&quot;sc5-4&quot;,&quot;sol&quot;:[&quot;f4&quot;,&quot;g3&quot;,&quot;f6&quot;]}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in c1 controlla f4, i pedoni in f2 e h2 controllano g3, il pedone in e5 controlla f6. La casa g7 è occupata da un alfiere nero.",
     "t": "Il pedone in g4 attacca il cavallo in h5. Tocca tutte le case in cui il cavallo potrebbe saltare, anche se lì verrebbe catturato."
    },
    {
     "l": 3,
     "s": "3…&nbsp;Cc4",
     "tito": "Perché non subito?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bqkbnr/pppppppp/8/n2P4/8/8/PPP1PPPP/RNBQKBNR w KQkq - 1 3&quot;,&quot;prima&quot;:&quot;b2b4&quot;,&quot;si&quot;:&quot;L’alfiere in f1 è ancora chiuso e non controlla c4. Il Bianco ha attaccato troppo presto.&quot;,&quot;no&quot;:{&quot;a5b3&quot;:&quot;In b3 il cavallo viene catturato da un pedone.&quot;,&quot;a5c6&quot;:&quot;In c6 il cavallo viene catturato dal pedone in d5.&quot;},&quot;altro&quot;:&quot;Il cavallo in a5 è attaccato da un pedone. Controlla una per una le case che può raggiungere.&quot;,&quot;id&quot;:&quot;sc5-5&quot;,&quot;sol&quot;:[&quot;a5c4&quot;]}\"></div>",
     "nr": 1,
     "sv": "Con il pedone ancora in e2 l’alfiere in f1 è chiuso e la casa c4 è libera, quindi il cavallo scappa. Nella partita il Bianco ha giocato prima 3. e4, che sviluppa e toglie al cavallo proprio quella casa. Solo dopo la spinta in b4 diventa una minaccia seria.",
     "t": "È la partita del paragrafo, ma il Bianco ha fretta e attacca subito il cavallo, senza giocare prima e4. Salva il cavallo."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pezzo con molte case a disposizione è più difficile da catturare.&quot;,1,&quot;Quasi sempre ne trova una sicura.&quot;],[&quot;Anche 1. d4 è contraria alle regole dell’apertura.&quot;,0,&quot;Occupa il centro e apre la strada all’alfiere in c1.&quot;],[&quot;Un cavallo in a5 raggiunge al massimo quattro case.&quot;,1,&quot;Metà delle sue mosse finirebbe fuori dalla scacchiera.&quot;],[&quot;Un pezzo è intrappolato ogni volta che viene attaccato.&quot;,0,&quot;Deve anche non avere nessuna casa sicura.&quot;]],&quot;id&quot;:&quot;sc5-6&quot;}\"></div>",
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
     "s": "a6, b5, c4, d3, e2",
     "tito": "L’alfiere da casa sua",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2&quot;,&quot;si&quot;:&quot;Cinque case, senza aver ancora fatto una mossa.&quot;,&quot;aiuto&quot;:&quot;La diagonale verso h3 è chiusa dal pedone in g2. Guarda dall’altra parte.&quot;,&quot;id&quot;:&quot;sc5-7&quot;,&quot;sol&quot;:[&quot;a6&quot;,&quot;b5&quot;,&quot;c4&quot;,&quot;d3&quot;,&quot;e2&quot;]}\"></div>",
     "nr": 1,
     "sv": "Il pedone e si è spostato e la diagonale f1–a6 è libera.",
     "t": "Dopo 1. e4 e5 tocca tutte le case raggiungibili dall’alfiere in f1."
    },
    {
     "l": 1,
     "s": "Cc3 e Cf3",
     "tito": "Le case naturali",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2&quot;,&quot;si&quot;:&quot;Da lì ogni cavallo controlla due case del centro.&quot;,&quot;altro&quot;:&quot;Questa mossa non porta un cavallo sulla sua casa migliore.&quot;,&quot;id&quot;:&quot;sc5-8&quot;,&quot;sol&quot;:[&quot;b1c3&quot;,&quot;g1f3&quot;]}\"></div>",
     "nr": 1,
     "sv": "In c3 e in f3 ogni cavallo controlla due case centrali. In a3 e in h3 nessuna, in e2 una sola.",
     "t": "Gioca le due mosse che portano i cavalli bianchi sulle loro case migliori."
    },
    {
     "l": 2,
     "s": "d1 e f1",
     "tito": "Un cavallo d’intralcio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPPNPPP/RNBQKB1R b KQkq - 1 2&quot;,&quot;si&quot;:&quot;L’alfiere e la donna uscivano proprio da e2. In più il cavallo controlla una sola casa centrale.&quot;,&quot;aiuto&quot;:&quot;Quali pezzi vedevano la casa e2 prima della mossa del cavallo?&quot;,&quot;id&quot;:&quot;sc5-9&quot;,&quot;sol&quot;:[&quot;f1&quot;,&quot;d1&quot;]}\"></div>",
     "nr": 1,
     "sv": "Da e2 il cavallo controlla d4 ma non e5. Inoltre occupa la casa da cui passano l’alfiere in f1 e la donna in d1. In f3 avrebbe controllato due case centrali e lasciato libera la diagonale dell’alfiere.",
     "t": "Il Bianco ha giocato 2. Ce2 invece di 2. Cf3. Tocca i due pezzi bianchi, uno leggero e uno pesante, a cui il cavallo ha chiuso la diagonale."
    },
    {
     "l": 2,
     "s": "d3",
     "tito": "L’alfiere d’intralcio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3&quot;,&quot;dopo&quot;:{&quot;r&quot;:[&quot;d2&quot;,&quot;c1&quot;]},&quot;si&quot;:&quot;Il pedone in d2 resterebbe bloccato, e con lui l’alfiere in c1.&quot;,&quot;per&quot;:{&quot;e2&quot;:&quot;In e2 l’alfiere è prudente, ma il pedone d può ancora avanzare.&quot;,&quot;c4&quot;:&quot;In c4 l’alfiere guarda f7 e non chiude nessun pedone centrale.&quot;,&quot;b5&quot;:&quot;In b5 l’alfiere attacca il cavallo e non chiude nessun pedone centrale.&quot;,&quot;a6&quot;:&quot;In a6 l’alfiere verrebbe catturato, ma non chiude nessun pedone centrale.&quot;},&quot;aiuto&quot;:&quot;Tocca una casa della diagonale f1–a6. A quale pedone può chiudere la strada l’alfiere?&quot;,&quot;id&quot;:&quot;sc5-10&quot;,&quot;sol&quot;:[&quot;d3&quot;]}\"></div>",
     "nr": 1,
     "sv": "In d3 l’alfiere si mette davanti al pedone d2, che non può più avanzare. Di conseguenza resta chiuso anche l’alfiere in c1.",
     "t": "L’alfiere in f1 può andare in cinque case. In una di queste chiuderebbe la strada a un pedone centrale. Toccala."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Dalla casa di partenza un cavallo controlla già il centro.&quot;,0,&quot;Da g1 raggiunge solo e2, f3 e h3.&quot;],[&quot;Le case migliori per i cavalli neri sono di solito c6 e f6.&quot;,1,&quot;Da lì controllano le quattro case centrali.&quot;],[&quot;Gli alfieri possono aspettare perché hanno più case fra cui scegliere.&quot;,1,&quot;La casa giusta dipende anche dalle mosse dell’avversario.&quot;],[&quot;È vietato muovere un alfiere prima di aver mosso i due cavalli.&quot;,0,&quot;È un consiglio, e spesso basta che sia uscito un cavallo.&quot;]],&quot;id&quot;:&quot;sc5-11&quot;}\"></div>",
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
     "s": "1.&nbsp;e4 e5 2.&nbsp;Cf3 Cc6 3.&nbsp;Cc3 Cf6 4.&nbsp;Ab5 Ab4 5.&nbsp;0-0 0-0 6.&nbsp;d3 d6 7.&nbsp;Ag5",
     "tito": "Un’apertura simmetrica",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;mosse&quot;:[&quot;e2e4&quot;,&quot;e7e5&quot;,&quot;g1f3&quot;,&quot;b8c6&quot;,&quot;b1c3&quot;,&quot;g8f6&quot;,&quot;f1b5&quot;,&quot;f8b4&quot;,&quot;e1g1&quot;,&quot;e8g8&quot;,&quot;d2d3&quot;,&quot;d7d6&quot;,&quot;c1g5&quot;],&quot;note&quot;:{&quot;3&quot;:&quot;Prima i cavalli.&quot;,&quot;7&quot;:&quot;Poi gli alfieri.&quot;,&quot;9&quot;:&quot;E poi il re al sicuro.&quot;},&quot;si&quot;:&quot;Al Bianco manca solo la donna, che si muoverà per ultima.&quot;,&quot;id&quot;:&quot;sc5-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Quattro cavalli, due alfieri e due arrocchi in sei mosse. Nessun pezzo è stato mosso due volte.",
     "t": "Gioca le mosse scritte, per il Bianco e per il Nero."
    },
    {
     "l": 1,
     "s": "f1 e c8",
     "tito": "Chi è rimasto a casa?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pppnbppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R w KQ - 3 7&quot;,&quot;si&quot;:&quot;Tutti e due gli alfieri si trovano ancora sulla casa di partenza.&quot;,&quot;aiuto&quot;:&quot;I pezzi leggeri sono cavalli e alfieri.&quot;,&quot;id&quot;:&quot;sc5-13&quot;,&quot;sol&quot;:[&quot;f1&quot;,&quot;c8&quot;]}\"></div>",
     "nr": 1,
     "sv": "Al Bianco manca l’alfiere di re, al Nero quello di donna. Gli altri sei pezzi leggeri sono già in gioco.",
     "t": "Tocca i due pezzi leggeri, uno bianco e uno nero, che non sono ancora sviluppati."
    },
    {
     "l": 2,
     "s": "7.&nbsp;Ad3 (va bene anche Ae2)",
     "tito": "Completare lo sviluppo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pppnbppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R w KQ - 3 7&quot;,&quot;si&quot;:&quot;Tutti i pezzi leggeri sono fuori e alla prossima mossa il re può arroccare.&quot;,&quot;altro&quot;:&quot;Quale pezzo leggero manca, e che cosa impedisce l’arrocco?&quot;,&quot;id&quot;:&quot;sc5-14&quot;,&quot;sol&quot;:[&quot;f1d3&quot;,&quot;f1e2&quot;]}\"></div>",
     "nr": 1,
     "sv": "L’alfiere è l’ultimo pezzo leggero, e muovendolo si libera anche la strada per l’arrocco. Le altre mosse spostano un pezzo già sviluppato, un pedone o la donna prima del tempo.",
     "t": "Stessa posizione, tocca al Bianco. Gioca la mossa che mette in gioco l’ultimo pezzo leggero e prepara l’arrocco."
    },
    {
     "l": 2,
     "s": "Dc2, oppure Db3, Da4, Dd2 o De2",
     "tito": "Collega le torri",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q1rk1/pp1nbppp/2p1bn2/3p2B1/3P4/2NBPN2/PP3PPP/R2Q1RK1 w - - 4 10&quot;,&quot;si&quot;:&quot;Fra le torri non c’è più nessun pezzo. Lo sviluppo del Bianco è finito.&quot;,&quot;no&quot;:{&quot;d1c1&quot;:&quot;La donna è ancora fra le due torri.&quot;,&quot;d1b1&quot;:&quot;La donna è ancora fra le due torri.&quot;,&quot;d1e1&quot;:&quot;La donna è ancora fra le due torri.&quot;},&quot;altro&quot;:&quot;Guarda la prima traversa del Bianco. Quale pezzo separa le torri?&quot;,&quot;id&quot;:&quot;sc5-15&quot;,&quot;sol&quot;:[&quot;d1c2&quot;,&quot;d1b3&quot;,&quot;d1a4&quot;,&quot;d1d2&quot;,&quot;d1e2&quot;]}\"></div>",
     "nr": 1,
     "sv": "Fra le due torri c’è rimasta soltanto la donna. Appena lascia la prima traversa le torri sono collegate, i pezzi leggeri sono già in gioco, il re ha arroccato e comincia il mediogioco. Nella partita il Bianco ha scelto c2, da dove la donna guarda anche h7.",
     "t": "È la seconda apertura del paragrafo, una mossa prima della fine. Con una mossa collega le due torri bianche."
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "g6, il cavallo di re",
     "tito": "Chi si è mosso due volte?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r1bqkb1r/pppp1ppp/2n3n1/1B2p3/3PP3/5N2/PPP2PPP/RNBQ1RK1 b kq - 0 5&quot;,&quot;si&quot;:&quot;Il cavallo è passato per e7. Una mossa del Nero su quattro non ha sviluppato niente di nuovo.&quot;,&quot;per&quot;:{&quot;c6&quot;:&quot;Questo cavallo è arrivato in c6 con una mossa sola.&quot;,&quot;g1&quot;:&quot;Il re si è mosso una volta sola, con l’arrocco.&quot;,&quot;b5&quot;:&quot;L’alfiere è arrivato in b5 con una mossa sola.&quot;},&quot;aiuto&quot;:&quot;Rileggi le mosse e cerca un pezzo che compare due volte.&quot;,&quot;id&quot;:&quot;sc5-16&quot;,&quot;sol&quot;:[&quot;g6&quot;]}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha giocato e5, Cc6, Cge7 e Cg6. Il cavallo di re è passato per e7 prima di arrivare in g6. Il Bianco ha giocato e4, Cf3, Ab5, 0-0 e d4, sempre pezzi diversi.",
     "t": "Si è arrivati qui con <b>1.&nbsp;e4 e5 2.&nbsp;Cf3 Cc6 3.&nbsp;Ab5 Cge7 4.&nbsp;0-0 Cg6 5.&nbsp;d4</b>. Tocca l’unico pezzo che ha già fatto due mosse."
    },
    {
     "l": 1,
     "s": "a8, c8, d8",
     "tito": "Chi dorme ancora?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bq1rk1/ppppnppp/1b4n1/1B6/3NPP2/2N1BQ2/PPP3PP/3R1RK1 b - - 4 11&quot;,&quot;si&quot;:&quot;Tre pezzi fermi dopo dieci mosse.&quot;,&quot;aiuto&quot;:&quot;Il re ha arroccato e la torre in f8 si è mossa con lui.&quot;,&quot;id&quot;:&quot;sc5-17&quot;,&quot;sol&quot;:[&quot;a8&quot;,&quot;c8&quot;,&quot;d8&quot;]}\"></div>",
     "nr": 1,
     "sv": "La torre in a8, l’alfiere in c8 e la donna in d8 non si sono mai mossi. Il pedone in d7 chiude l’alfiere, e l’alfiere chiude la torre.",
     "t": "È la fine della partita del paragrafo. Escludendo i pedoni, tocca i pezzi neri che sono ancora sulla casa di partenza."
    },
    {
     "l": 2,
     "s": "5.&nbsp;Ae3",
     "tito": "Difendere e sviluppare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4&quot;,&quot;prima&quot;:&quot;f8c5&quot;,&quot;si&quot;:&quot;Il cavallo è difeso e un altro pezzo è sviluppato.&quot;,&quot;no&quot;:{&quot;d4b3&quot;:&quot;Il cavallo si salva, ma così si muove per la terza volta.&quot;,&quot;d4f3&quot;:&quot;Il cavallo torna indietro. È la terza mossa dello stesso pezzo.&quot;,&quot;c2c3&quot;:&quot;Il cavallo è difeso, ma non hai sviluppato nessun pezzo.&quot;,&quot;d4c6&quot;:&quot;È un cambio, non una difesa con un pezzo nuovo.&quot;},&quot;altro&quot;:&quot;Il cavallo in d4 resterebbe difeso solo dalla donna, oppure non hai mosso un pezzo leggero nuovo.&quot;,&quot;id&quot;:&quot;sc5-18&quot;,&quot;sol&quot;:[&quot;c1e3&quot;]}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in d4 è attaccato due volte. L’alfiere in e3 aggiunge una difesa a quella della donna e intanto entra in gioco.",
     "t": "L’alfiere nero attacca il tuo cavallo in d4. Difendilo mettendo in gioco un pezzo leggero che non si è ancora mosso."
    },
    {
     "l": 1,
     "s": "3.&nbsp;c4",
     "tito": "Il pedone che guadagna tempo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pppppppp/5n2/4P3/8/8/PPPP1PPP/RNBQKBNR b KQkq - 0 2&quot;,&quot;prima&quot;:&quot;f6d5&quot;,&quot;si&quot;:&quot;Un attacco che costa poco, perché un pedone vale molto meno di un cavallo.&quot;,&quot;no&quot;:{&quot;b1c3&quot;:&quot;Anche il cavallo attacca d5, ma il Nero può cambiarlo. Qui serve un pedone.&quot;},&quot;altro&quot;:&quot;Quale pedone può attaccare la casa d5?&quot;,&quot;id&quot;:&quot;sc5-19&quot;,&quot;sol&quot;:[&quot;c2c4&quot;]}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca il cavallo, che deve muoversi per la terza volta. Intanto il Bianco ha guadagnato spazio.",
     "t": "Il cavallo nero è arrivato in d5. Scaccialo con un pedone."
    },
    {
     "l": 2,
     "s": "3.&nbsp;Cxe5",
     "tito": "L’eccezione alla regola",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2&quot;,&quot;prima&quot;:&quot;h7h6&quot;,&quot;si&quot;:&quot;Un pedone centrale gratis vale il tempo speso.&quot;,&quot;no&quot;:{&quot;f3g1&quot;:&quot;Così torni al punto di partenza.&quot;,&quot;f3d4&quot;:&quot;Il pedone in e5 catturerebbe il cavallo.&quot;,&quot;f3g5&quot;:&quot;Il pedone in h6 catturerebbe il cavallo.&quot;},&quot;altro&quot;:&quot;È una mossa possibile, ma bisogna muovere proprio il cavallo in f3.&quot;,&quot;id&quot;:&quot;sc5-20&quot;,&quot;sol&quot;:[&quot;f3e5&quot;]}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha giocato una mossa senza difendere e5. Il cavallo si muove due volte di seguito, ma guadagna un pedone centrale.",
     "t": "Il cavallo in f3 si è appena sviluppato. Qui però c’è un buon motivo per muoverlo di nuovo. Quale?"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Costringere un pezzo avversario a spostarsi può far guadagnare un tempo.&quot;,1,&quot;Purché la nostra mossa sia utile anche per lo sviluppo.&quot;],[&quot;Ritirare un pezzo protetto, per paura di un cambio alla pari, è prudente e non costa nulla.&quot;,0,&quot;Costa almeno un tempo.&quot;],[&quot;Se un pezzo è attaccato e rischia di essere perso, muoverlo di nuovo è giusto.&quot;,1,&quot;Il materiale conta più del tempo.&quot;],[&quot;Non si deve mai muovere due volte lo stesso pezzo nell’apertura.&quot;,0,&quot;Si può, quando in cambio si ottiene qualcosa.&quot;]],&quot;id&quot;:&quot;sc5-21&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 1,
     "s": "Re2 e Tg1",
     "tito": "Le mosse che costano l’arrocco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3&quot;,&quot;si&quot;:&quot;Chi muove il re o la torre prima dell’arrocco paga due volte, perché perde un tempo e un diritto.&quot;,&quot;altro&quot;:&quot;Dopo questa mossa il Bianco può ancora arroccare da tutte e due le parti.&quot;,&quot;id&quot;:&quot;sc5-22&quot;,&quot;sol&quot;:[&quot;e1e2&quot;,&quot;h1g1&quot;]}\"></div>",
     "nr": 1,
     "sv": "Dopo Re2 il Bianco non può più arroccare da nessuna parte, dopo Tg1 perde l’arrocco corto. In più nessuna delle due mosse sviluppa un pezzo o lotta per il centro.",
     "t": "In questa posizione due mosse del Bianco non hanno uno scopo e gli fanno perdere per sempre il diritto a un arrocco. Trovale tutte e due, per sapere che cosa evitare."
    },
    {
     "l": 2,
     "s": "b3, b4, d3, d4, e3, e4, g3, g4",
     "tito": "Aprire la strada",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;si&quot;:&quot;Otto mosse. Solo e4 e d4 occupano anche il centro.&quot;,&quot;altro&quot;:&quot;Questa mossa non apre la strada a nessun alfiere.&quot;,&quot;id&quot;:&quot;sc5-23&quot;,&quot;sol&quot;:[&quot;b2b3&quot;,&quot;b2b4&quot;,&quot;d2d3&quot;,&quot;d2d4&quot;,&quot;e2e3&quot;,&quot;e2e4&quot;,&quot;g2g3&quot;,&quot;g2g4&quot;]}\"></div>",
     "nr": 1,
     "sv": "I pedoni e2 e g2 liberano l’alfiere in f1, i pedoni b2 e d2 quello in c1. Ogni pedone può avanzare di una o di due case. Fra tutte, e4 e d4 sono le migliori perché occupano anche il centro.",
     "t": "Gioca tutte le mosse di pedone che aprono una diagonale a uno dei due alfieri bianchi."
    },
    {
     "l": 1,
     "s": "3.&nbsp;Dh5#",
     "tito": "Due mosse di troppo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkbnr/ppppp2p/5p2/6p1/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3&quot;,&quot;si&quot;:&quot;Scaccomatto in tre mosse.&quot;,&quot;altro&quot;:&quot;C’è una mossa che dà scaccomatto.&quot;,&quot;id&quot;:&quot;sc5-24&quot;,&quot;sol&quot;:[&quot;d1h5&quot;]}\"></div>",
     "nr": 1,
     "sv": "I pedoni f e g si sono mossi senza motivo e hanno aperto la diagonale h5–e8. Nessun pezzo nero può catturare la donna o mettersi in mezzo.",
     "t": "Il Nero ha giocato 1… g5 e 2… f6, due mosse che non sviluppano niente e aprono la strada verso il re. Puniscilo subito."
    },
    {
     "l": 2,
     "s": "Ah4, Af4 e Axf6",
     "tito": "Una spinta con un motivo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;rnbqk2r/ppp1bppp/4pn2/3p2B1/2PP4/2N1P3/PP3PPP/R2QKBNR b KQkq - 0 5&quot;,&quot;prima&quot;:&quot;h7h6&quot;,&quot;si&quot;:&quot;Il Bianco deve spendere una mossa per l’alfiere. La spinta in h6 aveva quindi un motivo.&quot;,&quot;altro&quot;:&quot;Così il Bianco perde materiale, oppure non hai mosso l’alfiere attaccato.&quot;,&quot;id&quot;:&quot;sc5-25&quot;,&quot;sol&quot;:[&quot;g5h4&quot;,&quot;g5f4&quot;,&quot;g5f6&quot;]}\"></div>",
     "nr": 1,
     "sv": "Il pedone in h6 attacca l’alfiere e lo obbliga a decidere. Può ritirarsi in h4 o in f4, oppure cambiarsi con il cavallo. È una mossa di bordo, ma con uno scopo. Catturare in h6 invece perde un pezzo per un pedone.",
     "t": "Il Nero spinge il pedone in h6. Trova tutte le mosse dell’alfiere attaccato che non perdono materiale."
    },
    {
     "l": 3,
     "s": "5…&nbsp;Ag4 6.&nbsp;Cxe5 Axd1 7.&nbsp;Axf7+ Re7 8.&nbsp;Cd5#",
     "tito": "Tre mosse utili in più",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnbqkbnr/1pp2pp1/p2p3p/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQ1RK1 b kq - 1 5&quot;,&quot;prima&quot;:&quot;c8g4&quot;,&quot;linea&quot;:[&quot;f3e5&quot;,&quot;g4d1&quot;,&quot;c4f7&quot;,&quot;e8e7&quot;,&quot;c3d5&quot;],&quot;si&quot;:&quot;Le mosse h6 e a6 non sono servite a niente, e i tre pezzi bianchi sviluppati hanno deciso la partita.&quot;,&quot;altro&quot;:&quot;Ricorda la partita di Légal. Il cavallo può muoversi anche se la donna resta attaccata.&quot;,&quot;id&quot;:&quot;sc5-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha fatto cinque mosse utili, e4, Cf3, Ac4, Cc3 e 0-0. Il Nero ne ha fatte due, e5 e d6, perché le spinte h6 e a6 non hanno sviluppato nulla. Con tre mosse utili in più il Bianco può permettersi di lasciare la donna. È lo schema del matto di Légal, studiato nel capitolo 2. Se il Nero prende il cavallo invece della donna, il Bianco cattura in g4 e ha un pedone in più.",
     "t": "Si è arrivati qui con <b>1.&nbsp;e4 e5 2.&nbsp;Cf3 d6 3.&nbsp;Ac4 h6 4.&nbsp;Cc3 a6 5.&nbsp;0-0</b>. Ora il Nero gioca Ag4 e pensa che il cavallo in f3 non possa muoversi. Trova le tre mosse che danno matto."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Una mossa che muove un pezzo per la prima volta è sempre utile.&quot;,0,&quot;Se non ha uno scopo è un tempo perso.&quot;],[&quot;La mossa a6 può essere utile se attacca un alfiere in b5.&quot;,1,&quot;L’alfiere deve ritirarsi o cambiarsi.&quot;],[&quot;Una mossa senza scopo fa sempre perdere materiale.&quot;,0,&quot;Di solito fa perdere solo tempo.&quot;],[&quot;L’arrocco è una mossa con uno scopo.&quot;,1,&quot;Mette al sicuro il re e avvicina una torre al centro.&quot;]],&quot;id&quot;:&quot;sc5-27&quot;}\"></div>",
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
     "s": "1.&nbsp;d4 d5 2.&nbsp;Cc3 Cf6 3.&nbsp;Ag5 Cbd7 4.&nbsp;Axf6 Cxf6",
     "tito": "Il conto di un cambio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;mosse&quot;:[&quot;d2d4&quot;,&quot;d7d5&quot;,&quot;b1c3&quot;,&quot;g8f6&quot;,&quot;c1g5&quot;,&quot;b8d7&quot;,&quot;g5f6&quot;,&quot;d7f6&quot;],&quot;note&quot;:{&quot;4&quot;:&quot;Prima mossa di questo cavallo.&quot;,&quot;5&quot;:&quot;Prima mossa dell’alfiere.&quot;,&quot;7&quot;:&quot;Seconda mossa dell’alfiere. Il cavallo catturato ne aveva fatta una sola.&quot;},&quot;si&quot;:&quot;Due mosse dell’alfiere contro una del cavallo. Nel conto dei tempi il Bianco ci rimette una mossa.&quot;,&quot;id&quot;:&quot;sc5-28&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere bianco è andato in g5 e poi ha catturato in f6, due mosse. Il cavallo nero catturato si era mosso una volta sola. Con questo cambio il Bianco ha perso un tempo.",
     "t": "Gioca queste mosse, per il Bianco e per il Nero, e conta quante ne fanno i due pezzi che si cambiano. <b>1.&nbsp;d4 d5 2.&nbsp;Cc3 Cf6 3.&nbsp;Ag5 Cbd7 4.&nbsp;Axf6 Cxf6</b>"
    },
    {
     "l": 1,
     "s": "8…&nbsp;Dxf6",
     "tito": "Con che cosa riprendere?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r2q1rk1/ppp2ppp/2np1n2/2bNp3/2B1P1b1/3P1N2/PPP2PPP/R1BQ1RK1 w - - 4 8&quot;,&quot;prima&quot;:&quot;d5f6&quot;,&quot;si&quot;:&quot;La donna entra in gioco e lo scudo di pedoni resta intatto.&quot;,&quot;no&quot;:{&quot;g7f6&quot;:&quot;Riprendi il cavallo, ma rompi lo scudo di pedoni davanti al re.&quot;,&quot;g8h8&quot;:&quot;Così lasci un cavallo in più al Bianco.&quot;},&quot;altro&quot;:&quot;Devi parare lo scacco e recuperare il cavallo.&quot;,&quot;id&quot;:&quot;sc5-29&quot;,&quot;sol&quot;:[&quot;d8f6&quot;]}\"></div>",
     "nr": 1,
     "sv": "La donna riprende e si sviluppa. Prendendo con il pedone g si aprirebbe un varco davanti al re appena arroccato.",
     "t": "Il Bianco cattura in f6 con scacco. Riprendi nel modo migliore."
    },
    {
     "l": 2,
     "s": "8.&nbsp;Axd5",
     "tito": "Se cambia il Nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1rk1/ppp2ppp/2np1n2/2bNp3/2B1P3/3P1N2/PPP2PPP/R1BQ1RK1 b - - 3 7&quot;,&quot;prima&quot;:&quot;f6d5&quot;,&quot;no&quot;:{&quot;e4d5&quot;:&quot;Il pedone riprende e attacca il cavallo in c6, che però va in a5 e poi si cambia con l’alfiere in c4. È meglio riprendere con un pezzo.&quot;},&quot;si&quot;:&quot;Due mosse per ciascun cavallo. Il cambio è pari anche nei tempi.&quot;,&quot;altro&quot;:&quot;Il Nero ha preso un cavallo in d5. Il Bianco deve riprenderlo.&quot;,&quot;id&quot;:&quot;sc5-30&quot;,&quot;sol&quot;:[&quot;c4d5&quot;]}\"></div>",
     "nr": 1,
     "sv": "Il cavallo nero ha giocato f6 e d5, quello bianco c3 e d5. Dopo la ripresa i due cavalli spariti hanno speso lo stesso numero di mosse, quindi nessuno ha perso tempo.",
     "t": "Nella partita del paragrafo il Nero avrebbe potuto giocare 7… Cxd5. Riprendi con un pezzo, e intanto conta le mosse fatte dai due cavalli che spariscono."
    },
    {
     "l": 2,
     "s": "5.&nbsp;Dxd4",
     "tito": "Un cambio che aiuta l’altro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4&quot;,&quot;prima&quot;:&quot;c6d4&quot;,&quot;si&quot;:&quot;La donna sta bene in d4, perché il cavallo che l’avrebbe scacciata da c6 è appena sparito.&quot;,&quot;altro&quot;:&quot;Il Nero ha preso un cavallo. Quale pezzo può riprendere in d4?&quot;,&quot;id&quot;:&quot;sc5-31&quot;,&quot;sol&quot;:[&quot;d1d4&quot;]}\"></div>",
     "nr": 1,
     "sv": "I due cavalli hanno fatto due mosse ciascuno, quindi il cambio in sé è pari. Riprendendo, però, il Bianco porta la donna in d4. Di solito al centro sarebbe esposta, ma il cavallo che poteva attaccarla da c6 non c’è più.",
     "t": "Il Nero cambia i cavalli in d4. Rispondi nel modo che lascia al Bianco un pezzo forte al centro."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;In un cambio alla pari si può comunque perdere tempo.&quot;,1,&quot;Contano le mosse fatte dai pezzi che spariscono.&quot;],[&quot;Chi cambia per primo guadagna sempre un tempo.&quot;,0,&quot;Dipende da quante mosse avevano fatto i due pezzi.&quot;],[&quot;Riprendere sviluppando un pezzo è un vantaggio.&quot;,1,&quot;La ripresa diventa anche una mossa di sviluppo.&quot;],[&quot;È meglio perdere un cavallo che perdere un tempo.&quot;,0,&quot;Il materiale viene prima.&quot;]],&quot;id&quot;:&quot;sc5-32&quot;}\"></div>",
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
     "s": "1.&nbsp;e4 e5 2.&nbsp;Cf3 Cc6 3.&nbsp;Ac4 Ac5 4.&nbsp;b4 Axb4 5.&nbsp;c3 Aa5 6.&nbsp;d4 exd4 7.&nbsp;0-0",
     "tito": "Il gambetto Evans",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;mosse&quot;:[&quot;e2e4&quot;,&quot;e7e5&quot;,&quot;g1f3&quot;,&quot;b8c6&quot;,&quot;f1c4&quot;,&quot;f8c5&quot;,&quot;b2b4&quot;,&quot;c5b4&quot;,&quot;c2c3&quot;,&quot;b4a5&quot;,&quot;d2d4&quot;,&quot;e5d4&quot;,&quot;e1g1&quot;],&quot;note&quot;:{&quot;7&quot;:&quot;Il pedone si offre all’alfiere.&quot;,&quot;9&quot;:&quot;E un altro lo scaccia.&quot;},&quot;si&quot;:&quot;Da questa posizione comincia la partita vera e propria.&quot;,&quot;id&quot;:&quot;sc5-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha dato due pedoni. In cambio l’alfiere nero si è mosso tre volte e il re bianco è già al sicuro.",
     "t": "Gioca le prime mosse della Sempreviva."
    },
    {
     "l": 2,
     "s": "23.&nbsp;Ad7#",
     "tito": "Se il re va in c6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1r4r1/pbpknp1p/1b3P2/5B2/8/B1P2q2/P4PPP/3R2K1 b - - 1 22&quot;,&quot;prima&quot;:&quot;d7c6&quot;,&quot;si&quot;:&quot;Scaccomatto, con l’alfiere protetto dalla torre.&quot;,&quot;altro&quot;:&quot;C’è uno scaccomatto in una mossa.&quot;,&quot;id&quot;:&quot;sc5-34&quot;,&quot;sol&quot;:[&quot;f5d7&quot;]}\"></div>",
     "nr": 1,
     "sv": "L’alfiere dà scacco da d7, protetto dalla torre in d1. Il re non può catturarlo e tutte le altre case sono controllate o occupate dai suoi pezzi.",
     "t": "Nella partita il re nero andò in e8. Se fosse andato in c6, come avrebbe vinto il Bianco?"
    },
    {
     "l": 2,
     "s": "24.&nbsp;Axe7#",
     "tito": "L’ultimo scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1r2k1r1/pbpBnp1p/1b3P2/8/8/B1P2q2/P4PPP/3R2K1 b - - 3 23&quot;,&quot;prima&quot;:&quot;e8d8&quot;,&quot;si&quot;:&quot;Il re non ha scampo nemmeno da questa parte.&quot;,&quot;altro&quot;:&quot;C’è uno scaccomatto in una mossa.&quot;,&quot;id&quot;:&quot;sc5-35&quot;,&quot;sol&quot;:[&quot;a3e7&quot;,&quot;f6e7&quot;]}\"></div>",
     "nr": 1,
     "sv": "L’alfiere cattura in e7 ed è protetto dal pedone in f6. Si dà matto anche con il pedone, fxe7#.",
     "t": "Il re nero prova in d8 invece che in f8. Trova il matto."
    },
    {
     "l": 2,
     "s": "a1, la torre",
     "tito": "Il pezzo che manca",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;1r2k1r1/pbppnp1p/1bn2P2/7q/Q7/B1PB1N2/P4PPP/R3R1K1 w - - 1 19&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;a1&quot;,&quot;d1&quot;],[&quot;d1&quot;,&quot;d7&quot;]]},&quot;si&quot;:&quot;La torre va in d1, di fronte a d7. Senza di lei il matto finale non ci sarebbe.&quot;,&quot;per&quot;:{&quot;e1&quot;:&quot;Questa torre attacca già il cavallo in e7 lungo la colonna e.&quot;,&quot;a3&quot;:&quot;L’alfiere attacca già il cavallo in e7 lungo la diagonale.&quot;,&quot;a4&quot;:&quot;La donna guarda già verso d7.&quot;,&quot;d3&quot;:&quot;L’alfiere è già in gioco e controlla la diagonale fino a h7.&quot;,&quot;f3&quot;:&quot;Il cavallo è già sviluppato. Cerca un pezzo ancora fermo sulla sua casa iniziale.&quot;},&quot;aiuto&quot;:&quot;Cerca un pezzo che è ancora sulla casa di partenza.&quot;,&quot;id&quot;:&quot;sc5-36&quot;,&quot;sol&quot;:[&quot;a1&quot;]}\"></div>",
     "nr": 1,
     "sv": "Tutti gli altri pezzi bianchi partecipano già all’attacco. Con 19. Tad1 Anderssen porta anche l’ultima torre di fronte a d7. Tre mosse dopo proprio quella torre dà scacco insieme all’alfiere, e poi lo protegge in d7.",
     "t": "È la Sempreviva prima della diciannovesima mossa. Tocca il pezzo bianco che non partecipa ancora all’attacco e che Anderssen sta per mettere in gioco."
    },
    {
     "l": 2,
     "s": "f6, il pedone",
     "tito": "Tredici punti in meno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;1r3kr1/pbpBBp1p/1b3P2/8/8/2P2q2/P4PPP/3R2K1 b - - 0 24&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;f6&quot;,&quot;e7&quot;]],&quot;r&quot;:[&quot;f8&quot;]},&quot;si&quot;:&quot;Un pedone da un punto tiene in piedi il matto. Senza di lui il re prenderebbe l’alfiere.&quot;,&quot;per&quot;:{&quot;d7&quot;:&quot;Questo alfiere controlla e8, una casa di fuga del re, ma sulle case chiare. L’alfiere in e7 è su una casa scura.&quot;,&quot;d1&quot;:&quot;La torre protegge l’alfiere in d7, non quello in e7.&quot;,&quot;e7&quot;:&quot;È l’alfiere che dà matto. Chi lo protegge?&quot;},&quot;aiuto&quot;:&quot;Quale pezzo o pedone bianco potrebbe riprendere in e7?&quot;,&quot;id&quot;:&quot;sc5-37&quot;,&quot;sol&quot;:[&quot;f6&quot;]}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha donna, due torri, due alfieri e quattro pedoni, cioè 10 + 10 + 6 + 4 = 30 punti. Il Bianco ha torre, due alfieri e sei pedoni, cioè 5 + 6 + 6 = 17 punti. Ha 13 punti in meno e ha vinto. Il re nero non può prendere l’alfiere in e7, perché lo protegge il pedone in f6.",
     "t": "È la posizione finale della Sempreviva. Il Nero ha 30 punti di materiale contro 17, eppure è matto. Tocca il pezzo o il pedone bianco che protegge l’alfiere in e7."
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 1,
     "s": "3…&nbsp;Cc6",
     "tito": "Sviluppare attaccando",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3&quot;,&quot;prima&quot;:&quot;d1d4&quot;,&quot;si&quot;:&quot;Una mossa che avresti giocato comunque, con un attacco in più.&quot;,&quot;no&quot;:{&quot;c7c5&quot;:&quot;La donna è attaccata, ma non hai sviluppato nessun pezzo.&quot;,&quot;g8f6&quot;:&quot;Buona mossa di sviluppo, ma non attacca la donna.&quot;},&quot;altro&quot;:&quot;Cerca un pezzo leggero che attacchi la casa d4.&quot;,&quot;id&quot;:&quot;sc5-38&quot;,&quot;sol&quot;:[&quot;b8c6&quot;]}\"></div>",
     "nr": 1,
     "sv": "Il cavallo va sulla sua casa naturale e obbliga la donna a muoversi ancora. Il Nero guadagna un tempo.",
     "t": "La donna bianca è già al centro. Attaccala sviluppando un pezzo."
    },
    {
     "l": 2,
     "s": "4.&nbsp;Ab5!",
     "tito": "La ritirata sbagliata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq - 1 3&quot;,&quot;prima&quot;:&quot;d5c6&quot;,&quot;si&quot;:&quot;La donna è fra l’alfiere e il re, e non può scappare.&quot;,&quot;altro&quot;:&quot;Cerca una mossa che attacchi la donna. Che cosa c’è dietro di lei sulla diagonale?&quot;,&quot;id&quot;:&quot;sc5-39&quot;,&quot;sol&quot;:[&quot;f1b5&quot;]}\"></div>",
     "nr": 1,
     "sv": "L’alfiere attacca la donna, e dietro di lei, sulla stessa diagonale, c’è il re. La donna non può lasciare la diagonale. Il meglio che può fare è catturare l’alfiere, ma il cavallo in c3 riprende e il Nero dà 10 punti per 3.",
     "t": "La donna nera, attaccata dal cavallo, si è ritirata in c6. È un errore grave. Puniscilo."
    },
    {
     "l": 2,
     "s": "4.&nbsp;Ae2",
     "tito": "Uno scacco inutile",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq - 1 3&quot;,&quot;prima&quot;:&quot;d5e5&quot;,&quot;si&quot;:&quot;Scacco parato e un pezzo in più in gioco. Lo scacco ha aiutato il Bianco.&quot;,&quot;no&quot;:{&quot;d1e2&quot;:&quot;Lo scacco è parato, ma la donna chiude l’alfiere in f1.&quot;,&quot;g1e2&quot;:&quot;Lo scacco è parato con un cavallo, ma in e2 chiude l’alfiere. Qui si chiede una mossa di alfiere.&quot;},&quot;altro&quot;:&quot;Lo scacco arriva lungo la colonna e. Quale alfiere può mettersi in mezzo?&quot;,&quot;id&quot;:&quot;sc5-40&quot;,&quot;sol&quot;:[&quot;f1e2&quot;]}\"></div>",
     "nr": 1,
     "sv": "Il Bianco avrebbe giocato comunque una mossa d’alfiere. Lo scacco non gli ha fatto perdere nulla, e la donna nera resta esposta. Alla mossa seguente il cavallo in f3 si svilupperà attaccandola.",
     "t": "La donna nera dà scacco. Paralo sviluppando un alfiere."
    },
    {
     "l": 3,
     "s": "3.&nbsp;Dxe5+ De7 4.&nbsp;Dxh8",
     "tito": "Una difesa frettolosa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2&quot;,&quot;prima&quot;:&quot;g7g6&quot;,&quot;linea&quot;:[&quot;h5e5&quot;,&quot;d8e7&quot;,&quot;e5h8&quot;],&quot;si&quot;:&quot;Un pedone e una torre guadagnati. Prima di attaccare una donna bisogna guardare dove può andare.&quot;,&quot;altro&quot;:&quot;Che cosa vede la donna da h5? Cerca uno scacco che attacchi anche un altro pezzo.&quot;,&quot;id&quot;:&quot;sc5-41&quot;}\"></div>",
     "nr": 1,
     "sv": "La mossa 2… g6 scaccia la donna, ma lascia indifeso il pedone in e5 e apre la diagonale e5–h8. Lo scacco in e5 attacca insieme il re e la torre. Il Nero deve pensare al re e il Bianco prende la torre. La difesa giusta era 2… Cc6, che protegge il pedone sviluppando un pezzo.",
     "t": "Il Nero attacca la donna con il pedone g, ma questa volta è un errore. Trova le due mosse che lo dimostrano."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Dare scacco nelle prime mosse è sempre un vantaggio.&quot;,0,&quot;Se l’avversario lo para sviluppando un pezzo, guadagna lui un tempo.&quot;],[&quot;Una donna attaccata da un cavallo deve quasi sempre spostarsi.&quot;,1,&quot;Anche se è protetta, un cambio costerebbe troppo.&quot;],[&quot;Quando i pezzi leggeri sono in gioco e il re è al sicuro, la donna può uscire.&quot;,1,&quot;A quel punto non ritarda più gli altri pezzi.&quot;],[&quot;Per scacciare la donna va bene qualsiasi mossa di pedone.&quot;,0,&quot;La mossa deve servire anche allo sviluppo, e non deve lasciare debolezze.&quot;]],&quot;id&quot;:&quot;sc5-42&quot;}\"></div>",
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
     "s": "7.&nbsp;Dxd4",
     "tito": "Raccogliere il premio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnb1kb1r/ppp2ppp/4pn2/1B6/3qN3/8/PPP2PPP/R1BQK1NR b KQkq - 1 6&quot;,&quot;prima&quot;:&quot;c7c6&quot;,&quot;si&quot;:&quot;La donna vale molto più dell’alfiere.&quot;,&quot;no&quot;:{&quot;b5c6&quot;:&quot;Il cavallo o il pedone riprenderebbero, con la tua donna ancora attaccata.&quot;,&quot;b5d3&quot;:&quot;L’alfiere si salva, ma chiude di nuovo la colonna d.&quot;,&quot;b5a4&quot;:&quot;Salvi l’alfiere e dimentichi la donna nera.&quot;},&quot;altro&quot;:&quot;Una donna nera è attaccata. Da chi?&quot;,&quot;id&quot;:&quot;sc5-43&quot;,&quot;sol&quot;:[&quot;d1d4&quot;]}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha parato lo scacco, ma la sua donna è ancora attaccata sulla colonna d. Se poi cattura l’alfiere in b5, il Bianco ha comunque dato 3 punti per 10.",
     "t": "È la partita del paragrafo, ma il Nero para lo scacco con il pedone c e attacca il tuo alfiere. Che cosa giochi?"
    },
    {
     "l": 2,
     "s": "10.&nbsp;Axc6+ bxc6 11.&nbsp;Dxd4",
     "tito": "Il difensore eliminato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3kb1r/ppp2ppp/2n2n2/3q4/3P4/P4B2/1P3PPP/RNBQK2R b KQkq -&quot;,&quot;prima&quot;:&quot;d5d4&quot;,&quot;linea&quot;:[&quot;f3c6&quot;,&quot;b7c6&quot;,&quot;d1d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Prima lo scacco che elimina il difensore, poi la donna.&quot;,&quot;id&quot;:&quot;sc5-44&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere cattura il cavallo in c6, che proteggeva la donna, e dà scacco. Il Nero deve occuparsi del re, e alla mossa successiva la donna bianca prende quella nera. Prendere subito in d4 sarebbe stato solo un cambio di donne.",
     "t": "La donna nera ha appena catturato in d4 ed è protetta dal cavallo in c6. Trova le due mosse che la vincono.",
     "tag": "Lichess XD87l"
    },
    {
     "l": 2,
     "s": "8.&nbsp;Ad2 Dxa1 9.&nbsp;Dxa1",
     "tito": "Un’ospite in c3",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb1kb1r/pp2pppp/2pp4/q7/3P4/2P1BN2/P1P2PPP/R1Q1KB1R b KQkq -&quot;,&quot;prima&quot;:&quot;a5c3&quot;,&quot;linea&quot;:[&quot;e3d2&quot;,&quot;c3a1&quot;,&quot;c1a1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna era intrappolata. Dieci punti per cinque.&quot;,&quot;id&quot;:&quot;sc5-45&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si mette in mezzo e attacca la donna. Tutte le case che lei può raggiungere sono controllate, quindi il Nero prende la torre e il Bianco riprende con la donna.",
     "t": "La donna nera dà scacco in c3 e attacca anche la torre. Para lo scacco nel modo giusto.",
     "tag": "Lichess dTjs2"
    },
    {
     "l": 2,
     "s": "12…&nbsp;Ac2 13.&nbsp;Dxc2 Dxc2",
     "tito": "Intrappolata a casa propria",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k1nr/ppp2p2/2n3qp/8/3Pb1p1/2P3P1/PP2P2P/RNBQKBR1 w Qkq -&quot;,&quot;prima&quot;:&quot;b1d2&quot;,&quot;linea&quot;:[&quot;e4c2&quot;,&quot;d1c2&quot;,&quot;g6c2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;In d1 la donna non aveva una sola casa libera.&quot;,&quot;id&quot;:&quot;sc5-46&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere attacca la donna, che è circondata dai suoi stessi pezzi. L’unica mossa che ha è catturare l’alfiere, ma la donna nera in g6 riprende.",
     "t": "Anche una donna che non si è mai mossa può essere intrappolata, se i suoi pezzi le chiudono la strada. Tocca al Nero.",
     "tag": "Lichess GiRsp"
    },
    {
     "l": 3,
     "s": "12.&nbsp;Ad3 Dxd3 13.&nbsp;Dxd3",
     "tito": "Nessuna via d’uscita",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb3nr/pp4k1/2pb2pp/4p3/4q3/1PN3Q1/P1PPBPPP/R1B1K2R b KQ -&quot;,&quot;prima&quot;:&quot;e4c2&quot;,&quot;linea&quot;:[&quot;e2d3&quot;,&quot;c2d3&quot;,&quot;g3d3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un alfiere per una donna.&quot;,&quot;id&quot;:&quot;sc5-47&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere va in d3 e attacca la donna. Le case b1, b2 e d1 sono controllate, e i pedoni e i pezzi che lei può prendere sono difesi. Al Nero conviene prendere l’alfiere, ma la donna in g3 riprende.",
     "t": "La donna nera è entrata da sola in c2. Trova la mossa che la intrappola.",
     "tag": "Lichess f149U"
    },
    {
     "l": 2,
     "s": "a4",
     "tito": "Prima di prendere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r1b2rk1/pp1n1pb1/1qp2npp/4p3/4P2B/P1NB1N1P/1PP2PP1/R2QK2R b KQ - 3 12&quot;,&quot;prima&quot;:&quot;b6b2&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;c3&quot;,&quot;a4&quot;],[&quot;a4&quot;,&quot;b2&quot;,1]],&quot;r&quot;:[&quot;b2&quot;]},&quot;si&quot;:&quot;Da a4 il cavallo attacca la donna, che non ha più una strada sicura per tornare.&quot;,&quot;per&quot;:{&quot;d5&quot;:&quot;Da d5 il cavallo non attacca la donna in b2.&quot;,&quot;b5&quot;:&quot;Da b5 il cavallo non attacca la donna in b2.&quot;,&quot;e4&quot;:&quot;Da e4 il cavallo non attacca la donna in b2.&quot;},&quot;aiuto&quot;:&quot;Il cavallo in c3 deve attaccare b2 dopo il salto. Prova il movimento a L.&quot;,&quot;id&quot;:&quot;sc5-48&quot;,&quot;sol&quot;:[&quot;a4&quot;]}\"></div>",
     "nr": 1,
     "sv": "Un pedone vale un punto, la donna dieci. Prima di catturarlo bisogna essere certi che la donna possa rientrare. Qui, dopo Dxb2, il cavallo in c3 salta in a4, attacca la donna e le chiude ogni strada sicura.",
     "t": "È la posizione del paragrafo e il Nero cattura in b2 senza pensarci. Tocca la casa in cui salterà il cavallo bianco per intrappolare la donna."
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc5.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Nove posizioni prese da partite giocate su Lichess. In ognuna qualcuno ha trascurato una regola dell’apertura. Trova la mossa che lo punisce.",
    "es": [
     {
      "l": 1,
      "s": "7.&nbsp;Dh5#",
      "tito": "1. Due pedoni di troppo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:0,&quot;fen&quot;:&quot;r1bqkbnr/pp1pp2p/2n5/2p1pp2/2B5/2N5/PPPP2PP/R1BQK1NR w KQkq -&quot;,&quot;si&quot;:&quot;La diagonale h5–e8 era rimasta senza difese.&quot;,&quot;altro&quot;:&quot;Cerca uno scacco lungo la diagonale aperta.&quot;,&quot;id&quot;:&quot;sc5-49&quot;,&quot;sol&quot;:[&quot;d1h5&quot;]}\"></div>",
      "nr": 1,
      "sv": "Il Nero ha mosso i pedoni f e g, e la diagonale h5–e8 è aperta. Le case vicine al re sono occupate dai suoi pezzi, tranne f7, che è controllata dalla donna e dall’alfiere in c4. In g6 e in f7 nessun pezzo nero può mettersi in mezzo.",
      "t": "Tocca al Bianco. Trova lo scaccomatto.",
      "tag": "Lichess FgonO"
     },
     {
      "l": 1,
      "s": "9.&nbsp;Cf6#",
      "tito": "2. Un cavallo ben piazzato",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:0,&quot;fen&quot;:&quot;r2qkb1r/ppp1np2/2np3p/3N2p1/2BPPpb1/5N2/PPP3PP/R1BQ1RK1 w kq -&quot;,&quot;si&quot;:&quot;Al centro il cavallo aveva otto case, e una era quella giusta.&quot;,&quot;altro&quot;:&quot;Quale salto del cavallo dà scacco?&quot;,&quot;id&quot;:&quot;sc5-50&quot;,&quot;sol&quot;:[&quot;d5f6&quot;]}\"></div>",
      "nr": 1,
      "sv": "Lo scacco di un cavallo non si può parare mettendo un pezzo in mezzo. La donna in d8 non vede f6, perché in e7 c’è il suo cavallo. Il re non ha case, dato che d7 è controllata dal cavallo bianco e le altre sono occupate da pezzi neri.",
      "t": "Tocca al Bianco, che ha un cavallo in mezzo alla scacchiera. Trova lo scaccomatto.",
      "tag": "Lichess haYeS"
     },
     {
      "l": 1,
      "s": "17…&nbsp;Dh2#",
      "tito": "3. La diagonale verso il re",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rbb1r1k1/1p3ppp/p1nq4/3p4/3NN3/2B1P2P/PP2BPP1/2RQ1RK1 b - -&quot;,&quot;si&quot;:&quot;Donna e alfiere lavorano sulla stessa diagonale.&quot;,&quot;altro&quot;:&quot;Guarda la diagonale b8–h2.&quot;,&quot;id&quot;:&quot;sc5-51&quot;,&quot;sol&quot;:[&quot;d6h2&quot;]}\"></div>",
      "nr": 1,
      "sv": "La donna cattura in h2 protetta dall’alfiere in b8. Il re non può prenderla. In h1 sarebbe ancora sotto l’attacco della donna, in f1 c’è la sua torre e in f2 e g2 ci sono i suoi pedoni.",
      "t": "Tocca al Nero. Il Bianco ha appena catturato un cavallo in e4. Riprendere non è la mossa migliore, perché c’è di meglio.",
      "tag": "Lichess pOXYP"
     },
     {
      "l": 2,
      "s": "6.&nbsp;Af3 Dxh1 7.&nbsp;Axh1",
      "tito": "4. La donna in g2",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:0,&quot;fen&quot;:&quot;rnb1kbnr/pp2pp1p/6p1/2p5/3P4/2P5/PP2BPqP/RNBQK1NR w KQkq -&quot;,&quot;linea&quot;:[&quot;e2f3&quot;,&quot;g2h1&quot;,&quot;f3h1&quot;],&quot;si&quot;:&quot;Due pedoni e una torre non pagano una donna.&quot;,&quot;altro&quot;:&quot;La torre è attaccata, ma si può fare di meglio che difenderla. Attacca la donna.&quot;,&quot;id&quot;:&quot;sc5-52&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere attacca la donna, e ogni casa che lei può raggiungere è controllata dal Bianco. Il male minore per il Nero è prendere la torre e lasciare la donna all’alfiere, 5 punti in cambio di 10.",
      "t": "Tocca al Bianco. Dopo cinque mosse la donna nera ha già preso due pedoni e attacca la torre in h1. Intrappolala.",
      "tag": "Lichess dkr4c"
     },
     {
      "l": 2,
      "s": "8.&nbsp;Ca4 Dxa1 9.&nbsp;Dxa1",
      "tito": "5. La donna in b2",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:0,&quot;fen&quot;:&quot;r1b1kbnr/1p3ppp/p1n1p3/2ppN3/3P1B2/P1N1P3/1qP2PPP/R2QKB1R w KQkq -&quot;,&quot;linea&quot;:[&quot;c3a4&quot;,&quot;b2a1&quot;,&quot;d1a1&quot;],&quot;si&quot;:&quot;Dal bordo, questa volta, il cavallo fa un ottimo lavoro.&quot;,&quot;altro&quot;:&quot;Muovi il pezzo attaccato in modo che attacchi a sua volta.&quot;,&quot;id&quot;:&quot;sc5-53&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo si toglie dall’attacco e colpisce la donna, che non ha una casa sicura. È lo stesso schema studiato nel paragrafo 9. Il Nero prende la torre in a1 e il Bianco riprende con la donna.",
      "t": "Tocca al Bianco. La donna nera ha preso il pedone in b2 e attacca il cavallo in c3. Trova la mossa che la vince.",
      "tag": "Lichess IDW2X"
     },
     {
      "l": 2,
      "s": "14.&nbsp;Af3 Dxf3 15.&nbsp;Cxf3",
      "tito": "6. Ancora in g2",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:0,&quot;fen&quot;:&quot;r1b1kb1r/pp1n1p2/3p3p/4p1p1/2P5/6B1/P1Q1BPqP/R3K1NR w KQkq -&quot;,&quot;linea&quot;:[&quot;e2f3&quot;,&quot;g2f3&quot;,&quot;g1f3&quot;],&quot;si&quot;:&quot;Lo schema è lo stesso dell’esercizio 4.&quot;,&quot;altro&quot;:&quot;Quale pezzo può attaccare la donna e insieme proteggere la torre?&quot;,&quot;id&quot;:&quot;sc5-54&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere attacca la donna, e il cavallo in g1 controlla h3, la sua uscita più naturale. Qualunque cosa catturi, la donna viene ripresa. Il Nero ottiene al massimo una torre.",
      "t": "Tocca al Bianco. La donna nera ha catturato in g2 e attacca la torre in h1. Trova la mossa che la vince.",
      "tag": "Lichess wg6Wa"
     },
     {
      "l": 3,
      "s": "14…&nbsp;Ca5 15.&nbsp;Dxa8 Dxa8",
      "tito": "7. Una donna bianca a caccia",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r2qr1k1/1Q4bp/p1nppnp1/2p1p3/P3P3/N1PP2PP/1P3PB1/R1B2RK1 b - -&quot;,&quot;linea&quot;:[&quot;c6a5&quot;,&quot;b7a8&quot;,&quot;d8a8&quot;],&quot;si&quot;:&quot;Vale per tutti e due i colori. Anche in b7 è facile restare chiusi.&quot;,&quot;altro&quot;:&quot;Quale pezzo leggero può attaccare la casa b7?&quot;,&quot;id&quot;:&quot;sc5-55&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo libera la colonna c e attacca la donna. Tutte le case che lei può raggiungere sono controllate dai pezzi neri. Il Bianco prende la torre in a8, ma la donna nera riprende e il Nero guadagna 5 punti.",
      "t": "Tocca al Nero. La donna bianca ha preso il pedone in b7 e ha due torri nere vicino. Trova la mossa che la intrappola.",
      "tag": "Lichess fy2vW"
     },
     {
      "l": 3,
      "s": "16.&nbsp;b4 Dxa4 17.&nbsp;Dxa4",
      "tito": "8. La donna sul bordo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:0,&quot;fen&quot;:&quot;3rk2r/1p2bppp/p1p1bn2/q7/N3PB2/2P5/PPQ1B1PP/R4R1K w k -&quot;,&quot;linea&quot;:[&quot;b2b4&quot;,&quot;a5a4&quot;,&quot;c2a4&quot;],&quot;si&quot;:&quot;Come il cavallo del paragrafo 1, la donna sul bordo è stata presa da un pedone.&quot;,&quot;altro&quot;:&quot;Il pezzo che vale meno è spesso il migliore per attaccare la donna.&quot;,&quot;id&quot;:&quot;sc5-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone attacca la donna in a5. Tutte le case libere intorno a lei sono controllate. Può prendere il cavallo in a4, ma la donna in c2 riprende.",
      "t": "Tocca al Bianco. La donna nera in a5 attacca il cavallo in a4. Trova la mossa che la vince.",
      "tag": "Lichess IADRJ"
     },
     {
      "l": 3,
      "s": "15.&nbsp;gxf7+ Re7 16.&nbsp;Dd6#",
      "tito": "9. Il re che non ha arroccato",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:0,&quot;fen&quot;:&quot;r1bqkb1r/1p1p1p1p/2n1p1P1/4P1N1/2p2P2/8/PPP4P/R1BQK2R w KQkq -&quot;,&quot;linea&quot;:[&quot;g6f7&quot;,&quot;e8e7&quot;,&quot;d1d6&quot;],&quot;si&quot;:&quot;I pezzi neri che non si sono sviluppati hanno chiuso il loro stesso re.&quot;,&quot;altro&quot;:&quot;Comincia con uno scacco che lasci al re una casa sola.&quot;,&quot;id&quot;:&quot;sc5-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone cattura in f7 con scacco e il re può andare soltanto in e7. La donna arriva in d6, protetta dal pedone in e5. Il re non può tornare in e8, controllata dal pedone in f7, né prendere quel pedone, protetto dal cavallo in g5, e in f6 lo controlla il pedone in e5.",
      "t": "Tocca al Bianco. Il re nero è ancora al centro. Dai scaccomatto in due mosse.",
      "tag": "Lichess RijBo"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: punire gli errori dell’apertura",
  "gruppi": [
   {
    "istr": "Venti problemi presi da partite vere, dal più facile al più difficile. L’avversario ha appena mosso. Cerca un re rimasto al centro, un pezzo senza case sicure o una donna uscita da sola.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k1nr/pppp1ppp/5q2/4p3/2BbP3/2NP4/PPP2PPP/R1BQK2R w KQkq -&quot;,&quot;prima&quot;:&quot;c3d5&quot;,&quot;linea&quot;:[&quot;f6f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna in f6 e l’alfiere in d4 puntavano tutti e due verso f2, accanto al re rimasto al centro.&quot;,&quot;id&quot;:&quot;li-zTagw&quot;,&quot;tit&quot;:&quot;Lichess zTagw · difficoltà 430&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr1bnr/ppp2pp1/2n4p/4P3/4NBb1/8/PPP2PBP/RN2K2R w KQ -&quot;,&quot;prima&quot;:&quot;c2c3&quot;,&quot;linea&quot;:[&quot;d8d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre dà matto in d1, protetta dall’alfiere in g4. Il re bianco non aveva arroccato.&quot;,&quot;id&quot;:&quot;li-lHpnq&quot;,&quot;tit&quot;:&quot;Lichess lHpnq · difficoltà 438&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k1nr/pppp1ppp/2B3q1/2b3B1/4P3/2P2N2/P1P2PPP/R2QK2R b KQkq -&quot;,&quot;prima&quot;:&quot;d7c6&quot;,&quot;linea&quot;:[&quot;d1d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna arriva in d8 protetta dall’alfiere in g5. Il re nero era ancora al centro.&quot;,&quot;id&quot;:&quot;li-uRIja&quot;,&quot;tit&quot;:&quot;Lichess uRIja · difficoltà 452&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkb1r/1p3ppp/p1n1pn2/8/3P4/2N2B2/PP3PPP/R1BQ1RK1 b kq -&quot;,&quot;prima&quot;:&quot;d8d4&quot;,&quot;linea&quot;:[&quot;f3c6&quot;,&quot;b7c6&quot;,&quot;d1d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere elimina con scacco il cavallo che proteggeva la donna, poi la donna bianca cattura quella nera.&quot;,&quot;id&quot;:&quot;li-rmduU&quot;,&quot;tit&quot;:&quot;Lichess rmduU · difficoltà 870&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkb1r/pp3ppp/2n1pn2/8/2PP4/5B2/P4PPP/RNBQ1RK1 b kq -&quot;,&quot;prima&quot;:&quot;d8d4&quot;,&quot;linea&quot;:[&quot;f3c6&quot;,&quot;b7c6&quot;,&quot;d1d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco in c6 toglie alla donna nera il suo difensore.&quot;,&quot;id&quot;:&quot;li-NJ9jP&quot;,&quot;tit&quot;:&quot;Lichess NJ9jP · difficoltà 897&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3qk1nr/1p3ppp/p1r1p3/2bpP3/6Q1/8/PP3PPP/RNB2RK1 b k -&quot;,&quot;prima&quot;:&quot;d8b6&quot;,&quot;linea&quot;:[&quot;g4g7&quot;,&quot;c5f8&quot;,&quot;g7h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre in h8 non aveva case, chiusa dal cavallo in g8. Anche una torre può restare intrappolata.&quot;,&quot;id&quot;:&quot;li-ec1wW&quot;,&quot;tit&quot;:&quot;Lichess ec1wW · difficoltà 963&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/pb1pppbp/1p2n1pn/1Pp3N1/2B1PP2/P1PP4/6PP/RNBQ1RK1 b - -&quot;,&quot;prima&quot;:&quot;e6g5&quot;,&quot;linea&quot;:[&quot;f4g5&quot;,&quot;h6f5&quot;,&quot;e4f5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone prende un cavallo e attacca l’altro. Il cavallo sul bordo non ha una casa sicura.&quot;,&quot;id&quot;:&quot;li-iAQ7w&quot;,&quot;tit&quot;:&quot;Lichess iAQ7w · difficoltà 1006&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn2kb1r/pQq2ppp/2p5/3np3/2B5/2P2P2/PP1P1P1P/RNB1K2R w KQkq -&quot;,&quot;prima&quot;:&quot;b7a8&quot;,&quot;linea&quot;:[&quot;d5b6&quot;,&quot;a8b8&quot;,&quot;c7b8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo attacca la donna nell’angolo, che non può più uscire.&quot;,&quot;id&quot;:&quot;li-U5Cv4&quot;,&quot;tit&quot;:&quot;Lichess U5Cv4 · difficoltà 1029&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr1bnr/p5pp/1pP1pp2/3pPb2/5P2/1QP1BN2/P5PP/qN3RK1 b - -&quot;,&quot;prima&quot;:&quot;f5b1&quot;,&quot;linea&quot;:[&quot;f1b1&quot;,&quot;a1b1&quot;,&quot;b3b1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre cattura l’alfiere, e la donna in a1 non ha case sicure.&quot;,&quot;id&quot;:&quot;li-uwq7e&quot;,&quot;tit&quot;:&quot;Lichess uwq7e · difficoltà 1076&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/1p2bpp1/pqb1p3/3pP3/P1pN1P1p/1PN4P/2PB2P1/R3QRK1 b kq -&quot;,&quot;prima&quot;:&quot;b6d4&quot;,&quot;linea&quot;:[&quot;d2e3&quot;,&quot;d4e3&quot;,&quot;e1e3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere attacca la donna in d4. Al centro, ma circondata da pezzi avversari, non ha scampo.&quot;,&quot;id&quot;:&quot;li-Jxxlg&quot;,&quot;tit&quot;:&quot;Lichess Jxxlg · difficoltà 1081&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn3rk1/ppp2p1p/1q2p1p1/8/7P/2P2B2/P1P1QPP1/2KR3R b - -&quot;,&quot;prima&quot;:&quot;b6c5&quot;,&quot;linea&quot;:[&quot;f3b7&quot;,&quot;b8c6&quot;,&quot;b7a8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere attacca la torre in a8, chiusa dal suo cavallo mai sviluppato.&quot;,&quot;id&quot;:&quot;li-VbQJj&quot;,&quot;tit&quot;:&quot;Lichess VbQJj · difficoltà 1099&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;Qn2kb1r/pbq1pppp/2p2n2/1BPp4/3P4/4P3/PP3PPP/RNB1K2R w KQk -&quot;,&quot;prima&quot;:&quot;b5c6&quot;,&quot;linea&quot;:[&quot;b7c6&quot;,&quot;a8b8&quot;,&quot;c7b8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere cattura in c6 e attacca la donna nell’angolo, che non può uscire.&quot;,&quot;id&quot;:&quot;li-kgOac&quot;,&quot;tit&quot;:&quot;Lichess kgOac · difficoltà 1129&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k4r/ppp1bppp/2r1p3/5q2/Q2P4/2P1B3/PP3PPP/R4RK1 w - -&quot;,&quot;prima&quot;:&quot;a4a7&quot;,&quot;linea&quot;:[&quot;c6a6&quot;,&quot;a7a6&quot;,&quot;b7a6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre attacca la donna in a7, e le case intorno sono tutte controllate.&quot;,&quot;id&quot;:&quot;li-FZgrv&quot;,&quot;tit&quot;:&quot;Lichess FZgrv · difficoltà 1230&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;Qn2kb1r/p3pppp/1qp5/3n4/8/4P3/PP1P1PPP/R1B1KB1R w KQk -&quot;,&quot;prima&quot;:&quot;f1c4&quot;,&quot;linea&quot;:[&quot;d5c7&quot;,&quot;a8b8&quot;,&quot;b6b8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo si ritira e intanto attacca la donna in a8. Nell’angolo non c’è via d’uscita.&quot;,&quot;id&quot;:&quot;li-zBS53&quot;,&quot;tit&quot;:&quot;Lichess zBS53 · difficoltà 1273&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr1b1r/pppnq1p1/4pp2/3p3p/3P1PQ1/2PNP1R1/PP6/RNB1K3 w Q -&quot;,&quot;prima&quot;:&quot;g4g6&quot;,&quot;linea&quot;:[&quot;h8h6&quot;,&quot;g6h6&quot;,&quot;g7h6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre attacca la donna in g6. I pezzi neri controllano tutte le sue case.&quot;,&quot;id&quot;:&quot;li-1qLw0&quot;,&quot;tit&quot;:&quot;Lichess 1qLw0 · difficoltà 1303&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3qkb1r/pQ3ppp/4pn2/2np1b2/2r5/5NP1/PP1PPPBP/RNB2RK1 w k -&quot;,&quot;prima&quot;:&quot;b7a7&quot;,&quot;linea&quot;:[&quot;c4a4&quot;,&quot;a7a4&quot;,&quot;c5a4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre attacca la donna in a7, che non trova una casa sicura.&quot;,&quot;id&quot;:&quot;li-0pWlP&quot;,&quot;tit&quot;:&quot;Lichess 0pWlP · difficoltà 1321&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/ppbn1ppp/2p1p3/3n1P2/4N2q/3P3P/PPP1B1P1/R1BQ1RK1 b - -&quot;,&quot;prima&quot;:&quot;e6f5&quot;,&quot;linea&quot;:[&quot;c1g5&quot;,&quot;h4g5&quot;,&quot;e4g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere chiude la strada alla donna sul bordo. Prenderlo costa la donna.&quot;,&quot;id&quot;:&quot;li-UvWbk&quot;,&quot;tit&quot;:&quot;Lichess UvWbk · difficoltà 1408&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k1r3r/ppp2ppp/5n2/2p1q3/2b1P3/QP3P2/P1P3PP/RNB1R1K1 b - -&quot;,&quot;prima&quot;:&quot;e5a1&quot;,&quot;linea&quot;:[&quot;c1b2&quot;,&quot;a1b2&quot;,&quot;a3b2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere attacca la donna in a1. Nell’angolo le era rimasto soltanto da catturare pezzi difesi.&quot;,&quot;id&quot;:&quot;li-gRm7V&quot;,&quot;tit&quot;:&quot;Lichess gRm7V · difficoltà 1454&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnbq1rk1/pp3pbp/3p2p1/2pP4/2P2B2/1QNB1N2/PP1R2PP/2K4n b - -&quot;,&quot;prima&quot;:&quot;d8f6&quot;,&quot;linea&quot;:[&quot;f4g5&quot;,&quot;f6g5&quot;,&quot;f3g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere attacca la donna in f6, e ogni sua casa è controllata.&quot;,&quot;id&quot;:&quot;li-EcIsc&quot;,&quot;tit&quot;:&quot;Lichess EcIsc · difficoltà 1475&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rq1rk1/pp3ppp/1bn1p3/8/4N3/2P5/PP2QPPP/R1B2RK1 b - -&quot;,&quot;prima&quot;:&quot;d8h4&quot;,&quot;linea&quot;:[&quot;c1g5&quot;,&quot;h4e4&quot;,&quot;e2e4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna in h4 è attaccata dall’alfiere e non ha case sicure. Il Nero può solo prendere un pezzo in cambio.&quot;,&quot;id&quot;:&quot;li-0EGUR&quot;,&quot;tit&quot;:&quot;Lichess 0EGUR · difficoltà 1514&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Chiediti quale pezzo avversario ha poche case, o se il re è ancora al centro.&quot;},&quot;id&quot;:&quot;sc5-58&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
