/* SCACCHI, CAPITOLO 2 — testi originali. File generato da SCACCHI/generatori/cap02.py: non modificare a mano. */
LIBRO.capitoli.sc2.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "b5, l’alfiere",
     "tito": "Chi dà scacco?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r3k2r/ppp2ppp/8/1B2q3/8/8/PPP2PPP/R3R1K1 b kq -&quot;,&quot;gira&quot;:0,&quot;sol&quot;:[&quot;b5&quot;],&quot;si&quot;:&quot;La diagonale da b5 a e8 è libera. La torre in e1 è fermata dalla donna in e5.&quot;,&quot;aiuto&quot;:&quot;Segui le linee dei pezzi bianchi fino al re e controlla se sono libere.&quot;,&quot;id&quot;:&quot;sc2-1&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in b5 vede il re in e8 lungo la diagonale, perché c6 e d7 sono vuote. La torre in e1 si trova sulla stessa colonna del re, ma la donna nera in e5 le chiude la strada.",
     "t": "Il re nero è sotto scacco. Tocca il pezzo bianco che lo attacca."
    },
    {
     "l": 2,
     "s": "Ce7+, Cf6+, Dxh7+",
     "tito": "Trova gli scacchi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;6k1/5ppp/8/3N4/8/3Q4/5PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;d5e7&quot;,&quot;d5f6&quot;,&quot;d3h7&quot;],&quot;si&quot;:&quot;Due scacchi di cavallo e uno di donna.&quot;,&quot;altro&quot;:&quot;Questa mossa è legale, ma non attacca il re.&quot;,&quot;id&quot;:&quot;sc2-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo raggiunge due case da cui controlla g8, cioè e7 e f6. La donna arriva sulla diagonale del re catturando in h7. Trovare uno scacco non significa che sia una buona mossa, perché in h7 e in f6 il pezzo verrebbe catturato.",
     "t": "Gioca tutte le mosse del Bianco che danno scacco, buone o cattive."
    },
    {
     "l": 2,
     "s": "c3, c4, d3, e3",
     "tito": "Dove può andare il re?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/5k2/8/1r6/3K4/8/6b1/8 w - -&quot;,&quot;sol&quot;:[&quot;c3&quot;,&quot;c4&quot;,&quot;d3&quot;,&quot;e3&quot;],&quot;si&quot;:&quot;Le altre case sono controllate dalla torre o dall’alfiere.&quot;,&quot;aiuto&quot;:&quot;Escludi prima la quinta traversa, poi la diagonale dell’alfiere.&quot;,&quot;id&quot;:&quot;sc2-3&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre controlla tutta la quinta traversa. L’alfiere controlla la diagonale lunga e toglie anche e4.",
     "t": "Tocca tutte le case in cui il re bianco può andare."
    },
    {
     "l": 2,
     "s": "e8, la torre",
     "tito": "Un pedone in regalo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;4r1k1/5ppp/8/3p4/8/4N3/5PPP/4K3 w - -&quot;,&quot;sol&quot;:[&quot;e8&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;e8&quot;,&quot;e1&quot;,1]],&quot;r&quot;:[&quot;e1&quot;]},&quot;si&quot;:&quot;Senza il cavallo in e3 la torre darebbe scacco al re.&quot;,&quot;per&quot;:{&quot;g8&quot;:&quot;Il re nero è lontano e non controlla nulla qui intorno.&quot;,&quot;d5&quot;:&quot;Il pedone è il bersaglio. Cerca il pezzo che blocca il cavallo.&quot;},&quot;aiuto&quot;:&quot;Immagina la scacchiera senza il cavallo in e3. Chi attaccherebbe il re bianco?&quot;,&quot;id&quot;:&quot;sc2-4&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in e3 è l’unico riparo fra la torre in e8 e il re in e1. Se si spostasse, il re bianco resterebbe sotto scacco, quindi il pedone in d5 non si può catturare.",
     "t": "Il cavallo bianco attacca il pedone in d5, che nessuno protegge, eppure non può catturarlo. Tocca il pezzo nero che glielo impedisce."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Se un giocatore lascia il re sotto scacco, l’avversario lo cattura e vince.&quot;,0,&quot;La mossa è illegale, si annulla e se ne gioca un’altra.&quot;],[&quot;I due re non possono mai trovarsi su case vicine.&quot;,1,&quot;Ciascuno entrerebbe in una casa controllata dall’altro.&quot;],[&quot;Un pedone dà scacco al re che gli sta di fronte.&quot;,0,&quot;Il pedone cattura in diagonale, quindi attacca in diagonale.&quot;],[&quot;Lo scacco si indica con il segno +.&quot;,1,&quot;Per esempio Tb8+.&quot;]],&quot;id&quot;:&quot;sc2-5&quot;}\"></div>",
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
     "l": 2,
     "s": "Rf8, De7, Ae6, Ce7, Ce5",
     "tito": "Tutte le difese",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r2qk2r/pppb1ppp/2n5/8/8/8/PPP1QPPP/R3K2R b KQkq -&quot;,&quot;sol&quot;:[&quot;e8f8&quot;,&quot;d8e7&quot;,&quot;d7e6&quot;,&quot;c6e7&quot;,&quot;c6e5&quot;],&quot;si&quot;:&quot;Quattro interposizioni e una mossa di re.&quot;,&quot;altro&quot;:&quot;Riprova.&quot;,&quot;id&quot;:&quot;sc2-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Fra la donna in e2 e il re ci sono molte case vuote, quindi le interposizioni sono quattro. La quinta mossa sposta il re in f8. Catturare la donna non è possibile, perché nessun pezzo nero la raggiunge.",
     "t": "La donna bianca dà scacco lungo la colonna e. Gioca tutte le mosse legali del Nero."
    },
    {
     "l": 1,
     "s": "1. gxf3",
     "tito": "La difesa migliore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/5ppp/8/8/3Q4/5n2/5PPP/3R2K1 w - -&quot;,&quot;sol&quot;:[&quot;g2f3&quot;],&quot;si&quot;:&quot;Scacco parato e un cavallo guadagnato.&quot;,&quot;no&quot;:{&quot;g1h1&quot;:&quot;Il re è salvo, ma il cavallo cattura la donna in d4.&quot;,&quot;g1f1&quot;:&quot;Il re è salvo, ma il cavallo cattura la donna in d4.&quot;},&quot;id&quot;:&quot;sc2-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in f3 attacca insieme il re e la donna. Se il re si sposta, il cavallo cattura la donna in d4. Catturandolo con il pedone si para lo scacco, si salva la donna e si guadagnano 3 punti.",
     "t": "Il cavallo nero dà scacco. Il Bianco ha tre mosse legali. Gioca la migliore."
    },
    {
     "l": 2,
     "s": "1. Ae3",
     "tito": "Interporre che cosa?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4r1k1/5ppp/8/8/8/5N2/3B1PPP/4K2R w K -&quot;,&quot;sol&quot;:[&quot;d2e3&quot;],&quot;si&quot;:&quot;L’alfiere in e3 è protetto dal pedone f2.&quot;,&quot;no&quot;:{&quot;f3e5&quot;:&quot;In e5 il cavallo non è protetto. La torre lo cattura e dà di nuovo scacco.&quot;},&quot;altro&quot;:&quot;Lo scacco è parato, ma qui si chiede di interporre un pezzo.&quot;,&quot;id&quot;:&quot;sc2-8&quot;}\"></div>",
     "nr": 1,
     "sv": "In e3 l’alfiere è protetto dal pedone f2. Se la torre lo cattura, il Bianco riprende e il Nero perde 2 punti. In e5 invece il cavallo non è protetto e la torre lo cattura, dando di nuovo scacco.",
     "t": "La torre in e8 dà scacco. Il Bianco vuole interporre un pezzo e può scegliere fra il cavallo e l’alfiere. Gioca l’interposizione che non perde materiale."
    },
    {
     "l": 1,
     "s": "b4, l’alfiere",
     "tito": "Una difesa in meno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;gira&quot;:1,&quot;fen&quot;:&quot;5rk1/4Nppp/8/q7/1b6/8/5PPP/3Q2K1 b - -&quot;,&quot;sol&quot;:[&quot;b4&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;b4&quot;,&quot;e7&quot;]],&quot;g&quot;:[&quot;e7&quot;]},&quot;si&quot;:&quot;Cattura il cavallo. Contro uno scacco di cavallo non si può interporre nulla.&quot;,&quot;per&quot;:{&quot;f8&quot;:&quot;La torre non può prendere il cavallo, e mettersi in mezzo non serve, perché il cavallo salta.&quot;,&quot;a5&quot;:&quot;La donna non raggiunge e7, e mettersi in mezzo non serve, perché il cavallo salta.&quot;},&quot;aiuto&quot;:&quot;Contro un cavallo non si può interporre nulla. Chi può catturarlo?&quot;,&quot;id&quot;:&quot;sc2-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo raggiunge la casa di arrivo saltando, quindi non c’è una linea da chiudere e interporre un pezzo è impossibile. Restano la fuga del re in h8 e la cattura. L’alfiere in b4 vede e7 lungo la diagonale, perché c5 e d6 sono vuote.",
     "t": "Il cavallo bianco in e7 dà scacco. Oltre al re, un solo pezzo nero può parare lo scacco. Toccalo."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Sotto scacco si può arroccare per mettere il re al sicuro.&quot;,0,&quot;L’arrocco è vietato quando il re è sotto scacco.&quot;],[&quot;Se una donna dà scacco da una casa vicina al re, non si può interporre nulla.&quot;,1,&quot;Fra i due pezzi non ci sono case vuote.&quot;],[&quot;Il re può catturare il pezzo che gli dà scacco, se questo non è protetto.&quot;,1,&quot;Catturando arriva su una casa che nessuno controlla.&quot;],[&quot;Quando si è sotto scacco, spostare il re è sempre la scelta migliore.&quot;,0,&quot;Spesso conviene catturare o interporre. Vanno esaminati tutti e tre i modi.&quot;]],&quot;id&quot;:&quot;sc2-10&quot;}\"></div>",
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
     "s": "1… Af8",
     "tito": "Non è ancora matto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;4R1k1/5ppp/8/8/1b6/8/5PPP/6K1 b - -&quot;,&quot;sol&quot;:[&quot;b4f8&quot;],&quot;si&quot;:&quot;L’alfiere chiude la traversa ed è protetto dal re.&quot;,&quot;altro&quot;:&quot;Controlla i tre modi di parare uno per volta, e guarda anche i pezzi lontani.&quot;,&quot;id&quot;:&quot;sc2-11&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in b4 vede la casa f8 lungo la diagonale. Interponendosi para lo scacco, e in f8 è protetto dal re.",
     "t": "La torre è appena arrivata in e8 e il Bianco annuncia matto. Si sbaglia. Gioca la mossa del Nero che lo dimostra."
    },
    {
     "l": 2,
     "s": "a4, b5, c6 oppure d7",
     "tito": "L’alfiere che salva il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;4R1k1/5ppp/8/8/8/8/5PPP/6K1 b - -&quot;,&quot;pezzo&quot;:&quot;bB&quot;,&quot;sol&quot;:[&quot;a4&quot;,&quot;b5&quot;,&quot;c6&quot;,&quot;d7&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;a4&quot;,&quot;e8&quot;]]},&quot;si&quot;:&quot;Dalla diagonale a4–e8 l’alfiere cattura la torre, e il matto non c’è più.&quot;,&quot;no&quot;:{&quot;f8&quot;:&quot;Da qui l’alfiere chiude la traversa e il matto non c’è più, ma non cattura la torre.&quot;,&quot;b4&quot;:&quot;Da qui l’alfiere può interporsi in f8, ma non cattura la torre.&quot;,&quot;c5&quot;:&quot;Da qui l’alfiere può interporsi in f8, ma non cattura la torre.&quot;,&quot;d6&quot;:&quot;Da qui l’alfiere può interporsi in f8, ma non cattura la torre.&quot;,&quot;e7&quot;:&quot;Da qui l’alfiere può interporsi in f8, ma non cattura la torre.&quot;,&quot;a3&quot;:&quot;Da qui l’alfiere può interporsi in f8, ma non cattura la torre.&quot;},&quot;altro&quot;:&quot;Da questa casa l’alfiere non vede e8. Segui le diagonali che partono dalla torre.&quot;,&quot;id&quot;:&quot;sc2-12&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere deve controllare e8, dove si trova la torre. Le diagonali che arrivano in e8 sono due. Quella di sinistra passa per d7, c6, b5 e a4, l’altra è chiusa dal pedone in f7. Da una di quelle quattro case l’alfiere cattura la torre e il Nero guadagna 5 punti.",
     "t": "Così com’è, la posizione è scaccomatto. Aggiungi un alfiere nero in una casa da cui può <b>catturare la torre</b>."
    },
    {
     "l": 2,
     "s": "Una qualsiasi mossa dei pedoni f, g o h.",
     "tito": "Una casa per respirare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4r1k1/1R3ppp/8/8/8/8/5PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;h2h3&quot;,&quot;g2g3&quot;,&quot;f2f3&quot;,&quot;h2h4&quot;,&quot;g2g4&quot;,&quot;f2f4&quot;],&quot;si&quot;:&quot;Ora, dopo Te1+, il re ha una casa in cui andare.&quot;,&quot;altro&quot;:&quot;Cerca una mossa di pedone che apra una casa di fuga al re.&quot;,&quot;id&quot;:&quot;sc2-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero minaccia Te1 matto, un matto del corridoio. Ogni mossa di uno dei tre pedoni davanti al re libera una casa di fuga. La più usata è h3, che apre h2 e indebolisce poco il re.",
     "t": "Il Nero minaccia matto. Impediscilo con una mossa di pedone."
    },
    {
     "l": 1,
     "s": "26.&nbsp;Cf7#",
     "tito": "Un cavallo e tanti pezzi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1Qk/1b2b1pn/p1r2nPN/qp1p4/2pP1B2/P1N1P3/1PB2P2/3R1RK1 b - -&quot;,&quot;prima&quot;:&quot;f6g8&quot;,&quot;linea&quot;:[&quot;h6f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc2-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re in h8 è chiuso dai suoi stessi pezzi e il cavallo dà scacco saltando. È un matto affogato.",
     "t": "Dai scaccomatto in una mossa.",
     "tag": "Lichess kVCpx"
    },
    {
     "l": 2,
     "s": "13.&nbsp;Aa6#",
     "tito": "Un pezzo sostiene l’altro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr1b1r/pp1n1ppp/2N1pn2/3p3b/3P1B2/1PP1PN1P/1P3PP1/R3KB1R b KQ -&quot;,&quot;prima&quot;:&quot;b7c6&quot;,&quot;linea&quot;:[&quot;f1a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc2-15&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in a6 dà scacco al re in c8. Le case b8 e c7 sono controllate dall’alfiere in f4, le altre sono occupate da pezzi neri. Nessuno può catturare in a6 né interporsi in b7.",
     "t": "Dai scaccomatto in una mossa. Attenzione alle due diagonali.",
     "tag": "Lichess 5HQjn"
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "3… g6, 3… De7 oppure 3… Df6",
     "tito": "Ferma il barbiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bqkbnr/pppp1ppp/2n5/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq - 2 3&quot;,&quot;prima&quot;:&quot;f1c4&quot;,&quot;sol&quot;:[&quot;g7g6&quot;,&quot;d8e7&quot;,&quot;d8f6&quot;],&quot;si&quot;:&quot;La casa f7 è di nuovo al sicuro.&quot;,&quot;no&quot;:{&quot;g8f6&quot;:&quot;Attacca la donna, ma permette Dxf7 matto.&quot;,&quot;g8h6&quot;:&quot;Protegge f7 e si può giocare, ma ci sono difese più naturali. Prova con la donna o con un pedone.&quot;,&quot;d7d5&quot;:&quot;Chiude la diagonale, ma perde un pedone. Cerca una difesa che non costi nulla.&quot;,&quot;e8e7&quot;:&quot;Il re protegge f7, ma finisce esposto in mezzo ai pezzi.&quot;},&quot;altro&quot;:&quot;Dopo questa mossa f7 resta indifeso, o si perde materiale.&quot;,&quot;id&quot;:&quot;sc2-16&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in f7 o la chiusura della linea in g6 tolgono la minaccia. Sono le tre difese studiate nel paragrafo.",
     "t": "Il Bianco gioca Ac4 e minaccia matto. Trova una buona difesa."
    },
    {
     "l": 2,
     "s": "3. Dh5#",
     "tito": "Il pazzo cambia colore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkbnr/ppppp2p/5p2/6p1/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3&quot;,&quot;sol&quot;:[&quot;d1h5&quot;],&quot;si&quot;:&quot;È il matto del pazzo, dato questa volta dal Bianco.&quot;,&quot;altro&quot;:&quot;Quale diagonale hanno aperto i pedoni neri?&quot;,&quot;id&quot;:&quot;sc2-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha mosso i pedoni f e g e ha aperto la diagonale da e8 a h5. La casa g6 non si può più chiudere, perché il pedone g è già in g5.",
     "t": "Dopo <b>1.&nbsp;e4 g5 2.&nbsp;d4 f6</b> il Bianco può finire la partita. Come?"
    },
    {
     "l": 1,
     "s": "1.&nbsp;e4 e5 2.&nbsp;Dh5 Cc6 3.&nbsp;Ac4 g6 4.&nbsp;Df3 Cf6",
     "tito": "Gioca la difesa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;mosse&quot;:[&quot;e2e4&quot;,&quot;e7e5&quot;,&quot;d1h5&quot;,&quot;b8c6&quot;,&quot;f1c4&quot;,&quot;g7g6&quot;,&quot;h5f3&quot;,&quot;g8f6&quot;],&quot;note&quot;:{&quot;5&quot;:&quot;La donna è attaccata e la linea verso f7 è chiusa.&quot;},&quot;si&quot;:&quot;Il Nero ha parato due volte la stessa minaccia sviluppando i cavalli.&quot;,&quot;id&quot;:&quot;sc2-18&quot;}\"></div>",
     "nr": 1,
     "sv": "La terza mossa del Nero attacca la donna, la quarta chiude la colonna f.",
     "t": "Gioca queste mosse, sia del Bianco sia del Nero. <b>1.&nbsp;e4 e5 2.&nbsp;Dh5 Cc6 3.&nbsp;Ac4 g6 4.&nbsp;Df3 Cf6</b>"
    },
    {
     "l": 1,
     "s": "16.&nbsp;Dxf7#",
     "tito": "Un vero barbiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qk2r/1b3pp1/pp3n1p/4N3/P7/1Q4P1/1P2PPBP/R4RK1 b kq -&quot;,&quot;prima&quot;:&quot;b7g2&quot;,&quot;linea&quot;:[&quot;b3f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc2-19&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in b3 e il cavallo in e5 puntano insieme su f7. La donna cattura protetta dal cavallo, che controlla anche d7.",
     "t": "Dai scaccomatto in una mossa. Lo schema è quello del matto del barbiere, con altri pezzi.",
     "tag": "Lichess PSqDv"
    },
    {
     "l": 2,
     "s": "3. g3",
     "tito": "La casa che serviva",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppp1ppp/4p3/8/5P2/P7/1PPPP1PP/RNBQKBNR b KQkq - 0 2&quot;,&quot;prima&quot;:&quot;d8h4&quot;,&quot;sol&quot;:[&quot;g2g3&quot;],&quot;si&quot;:&quot;Il pedone chiude la diagonale e attacca la donna. Se fosse già in g4 sarebbe matto.&quot;,&quot;altro&quot;:&quot;C’è una sola casa in cui interporre un pezzo.&quot;,&quot;id&quot;:&quot;sc2-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo <b>1.&nbsp;f4 e6 2.&nbsp;a3 Dh4+</b> il pedone in g2 può ancora chiudere la diagonale in g3, e attacca anche la donna. Nel matto del pazzo il pedone è già in g4 e questa difesa non esiste più. L’errore decisivo è quindi 2. g4, non 1. f4.",
     "t": "Il Bianco ha giocato 1. f4, ma alla seconda mossa ha spinto il pedone a invece del pedone g. La donna nera dà scacco in h4. Para lo scacco."
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 1,
     "s": "e8, il re",
     "tito": "Un difensore solo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;sol&quot;:[&quot;e8&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;e8&quot;,&quot;f7&quot;]],&quot;r&quot;:[&quot;f7&quot;]},&quot;si&quot;:&quot;Lo protegge soltanto il re. Per questo f7 è il bersaglio preferito nelle prime mosse.&quot;,&quot;per&quot;:{&quot;d8&quot;:&quot;La donna protegge c7, d7 ed e7, non f7.&quot;,&quot;f8&quot;:&quot;L’alfiere protegge e7 e g7, non f7.&quot;,&quot;g8&quot;:&quot;Il cavallo protegge e7, ma con un salto non arriva in f7.&quot;,&quot;h8&quot;:&quot;La torre protegge soltanto h7 e il cavallo in g8.&quot;},&quot;aiuto&quot;:&quot;Per ogni pezzo nero vicino a f7 chiediti se potrebbe riprendere in quella casa.&quot;,&quot;id&quot;:&quot;sc2-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in f7 non è protetto né dalla donna né dai pezzi vicini. Gli altri pedoni della settima traversa hanno almeno un pezzo che li protegge.",
     "t": "Nella posizione iniziale un solo pezzo nero protegge il pedone in f7. Toccalo."
    },
    {
     "l": 1,
     "s": "f2",
     "tito": "Il punto debole del Bianco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;sol&quot;:[&quot;f2&quot;],&quot;si&quot;:&quot;Anche il pedone in f2 è protetto soltanto dal re.&quot;,&quot;aiuto&quot;:&quot;È la casa che sta di fronte a f7, sulla stessa colonna.&quot;,&quot;id&quot;:&quot;sc2-22&quot;}\"></div>",
     "nr": 1,
     "t": "Tocca la casa del Bianco che ha la stessa debolezza di f7."
    },
    {
     "l": 2,
     "s": "3. Cc3",
     "tito": "Sviluppare e attaccare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3&quot;,&quot;sol&quot;:[&quot;b1c3&quot;],&quot;si&quot;:&quot;La donna deve scappare e il Bianco conserva l’iniziativa.&quot;,&quot;no&quot;:{&quot;c2c4&quot;:&quot;Attacca la donna, ma non sviluppa un pezzo.&quot;,&quot;f1c4&quot;:&quot;La donna catturerebbe l’alfiere, che in c4 non è protetto.&quot;},&quot;altro&quot;:&quot;Cerca il pezzo che esce dalla prima traversa e controlla d5.&quot;,&quot;id&quot;:&quot;sc2-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo entra in gioco e attacca la donna, che deve muoversi di nuovo. Una mossa sola sviluppa un pezzo e crea una minaccia.",
     "t": "La donna nera è in d5. Sviluppa un pezzo e nello stesso momento attaccala."
    },
    {
     "l": 2,
     "s": "c3, c4, f3 e c6",
     "tito": "I pezzi già in gioco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bqkbnr/1ppp1pp1/p1n4p/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5&quot;,&quot;sol&quot;:[&quot;c3&quot;,&quot;c4&quot;,&quot;f3&quot;,&quot;c6&quot;],&quot;si&quot;:&quot;Tre pezzi bianchi contro uno nero. Il Bianco è più avanti.&quot;,&quot;aiuto&quot;:&quot;Cerca i pezzi, senza i pedoni, che hanno lasciato la casa iniziale.&quot;,&quot;id&quot;:&quot;sc2-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha sviluppato due cavalli e un alfiere, il Nero un solo cavallo. Il Nero ha usato due mosse per i pedoni in h6 e a6, che non aprono la strada a nessun pezzo.",
     "t": "Ciascuno ha fatto quattro mosse. Tocca tutti i pezzi, bianchi e neri, che sono già sviluppati. I pedoni non contano."
    },
    {
     "l": 2,
     "s": "6…&nbsp;Dxf2#",
     "tito": "Il bersaglio f2",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb1k1nr/pp3ppp/2pp1q2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -&quot;,&quot;prima&quot;:&quot;f3g5&quot;,&quot;linea&quot;:[&quot;f6f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc2-25&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in f6 e l’alfiere in c5 guardano tutti e due f2. La donna cattura protetta dall’alfiere e il re bianco non ha case.",
     "t": "Il Bianco ha pensato solo al suo attacco. Dai scaccomatto in una mossa.",
     "tag": "Lichess QdyRN"
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 2,
     "s": "1… Axe7",
     "tito": "Salvato dal materiale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/3KP1k1/8/8/7b/8/8/8 b - -&quot;,&quot;sol&quot;:[&quot;h4e7&quot;],&quot;si&quot;:&quot;Senza il pedone nessuno può più dare matto, anche se il re bianco riprende.&quot;,&quot;altro&quot;:&quot;Il Bianco promuove il pedone e vince. Come si elimina il pericolo?&quot;,&quot;id&quot;:&quot;sc2-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone può essere promosso, e con una donna in più il Bianco vincerebbe. Il Nero cede l’alfiere per l’ultimo pedone. Dopo <b>1…&nbsp;Axe7 2.&nbsp;Rxe7</b> restano soltanto i due re e la partita è patta per materiale insufficiente.",
     "t": "Il pedone bianco sta per diventare una donna. Gioca la mossa del Nero che porta alla patta per materiale insufficiente."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Cf3 Cf6 2.&nbsp;Cg1 Cg8 3.&nbsp;Cf3 Cf6 4.&nbsp;Cg1 Cg8",
     "tito": "La terza volta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;mosse&quot;:[&quot;g1f3&quot;,&quot;g8f6&quot;,&quot;f3g1&quot;,&quot;f6g8&quot;,&quot;g1f3&quot;,&quot;g8f6&quot;,&quot;f3g1&quot;,&quot;f6g8&quot;],&quot;note&quot;:{&quot;3&quot;:&quot;I pezzi bianchi sono tutti al loro posto, ma la posizione non è ancora quella iniziale.&quot;,&quot;4&quot;:&quot;Seconda volta. Tocca di nuovo al Bianco.&quot;,&quot;8&quot;:&quot;Terza volta.&quot;},&quot;si&quot;:&quot;Stessa posizione per la terza volta e sempre con il turno al Bianco. Si può chiedere la patta.&quot;,&quot;id&quot;:&quot;sc2-27&quot;}\"></div>",
     "nr": 1,
     "sv": "La posizione iniziale compare una volta prima di cominciare, una seconda dopo due mosse per parte e una terza dopo quattro. Ogni volta tocca al Bianco, e questo è necessario. Se i pezzi fossero sulle stesse case ma toccasse all’altro giocatore, la posizione non sarebbe considerata la stessa.",
     "t": "La posizione iniziale è già comparsa una volta. Gioca queste mosse, per il Bianco e per il Nero, e conta quante volte ritorna. <b>1.&nbsp;Cf3 Cf6 2.&nbsp;Cg1 Cg8 3.&nbsp;Cf3 Cf6 4.&nbsp;Cg1 Cg8</b>"
    },
    {
     "l": 2,
     "s": "Cxd5+ e g4",
     "tito": "Il conto delle cinquanta mosse",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;8/8/5k2/3p4/8/2N3P1/4K3/8 w - -&quot;,&quot;sol&quot;:[&quot;c3d5&quot;,&quot;g3g4&quot;],&quot;si&quot;:&quot;Una cattura e una mossa di pedone. Tutte e due azzerano il conto.&quot;,&quot;altro&quot;:&quot;Con questa mossa il conto continua da 41.&quot;,&quot;id&quot;:&quot;sc2-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La regola vuole 50 mosse di fila, per ciascun giocatore, senza catture e senza mosse di pedone. Basta che una delle due cose accada perché si ricominci a contare. Qui il Bianco ha una sola cattura e una sola mossa di pedone.",
     "t": "Da 40 mosse nessuno cattura e nessuno muove un pedone. Trova tutte le mosse del Bianco che fanno ripartire il conto da zero."
    },
    {
     "l": 2,
     "s": "1…&nbsp;De1+ 2.&nbsp;Rh2 Dh4+",
     "tito": "Non dare tregua",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;6k1/QR4pp/8/8/7q/5P2/6P1/6K1 b - -&quot;,&quot;linea&quot;:[&quot;h4e1&quot;,&quot;g1h2&quot;,&quot;e1h4&quot;],&quot;si&quot;:&quot;Il re torna in g1 e tutto ricomincia.&quot;,&quot;altro&quot;:&quot;Se il Nero non dà scacco, perde. Quale scacco lascia al re una sola casa?&quot;,&quot;id&quot;:&quot;sc2-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha una torre in più e minaccia matto in g7. Il Nero dà scacco da e1 e poi da h4, e il re torna sempre nelle stesse due case. È scacco perpetuo.",
     "t": "Il Bianco sta per dare matto. Trova gli scacchi che salvano il Nero e riportano la posizione al punto di partenza."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nei tornei una patta vale mezzo punto per ciascuno.&quot;,1,&quot;La vittoria vale un punto, la sconfitta zero.&quot;],[&quot;È patta quando i due giocatori hanno lo stesso materiale.&quot;,0,&quot;Il materiale pari non basta, il gioco continua.&quot;],[&quot;Se si ripete una posizione tre volte, la partita finisce da sola.&quot;,0,&quot;Uno dei giocatori deve chiedere la patta.&quot;],[&quot;Due giocatori possono accordarsi per la patta.&quot;,1,&quot;È uno dei cinque casi.&quot;]],&quot;id&quot;:&quot;sc2-30&quot;}\"></div>",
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
     "s": "g6, f7",
     "tito": "Costruisci uno stallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;7k/8/8/8/8/8/8/K7 b - -&quot;,&quot;pezzo&quot;:&quot;wQ&quot;,&quot;sol&quot;:[&quot;g6&quot;,&quot;f7&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;g7&quot;,&quot;g8&quot;,&quot;h7&quot;]},&quot;si&quot;:&quot;Le tre case intorno al re sono controllate e il re non è sotto scacco.&quot;,&quot;no&quot;:{&quot;g7&quot;:&quot;La donna dà scacco e nessuno la protegge. Il re la cattura.&quot;,&quot;g8&quot;:&quot;La donna dà scacco e nessuno la protegge. Il re la cattura.&quot;,&quot;h7&quot;:&quot;La donna dà scacco e nessuno la protegge. Il re la cattura.&quot;,&quot;f8&quot;:&quot;È scacco, e al re resta la casa h7.&quot;},&quot;altro&quot;:&quot;Il re è sotto scacco oppure ha ancora una casa. La donna deve controllare g7, g8 e h7, ma non h8.&quot;,&quot;id&quot;:&quot;sc2-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re in h8 ha soltanto tre case, g7, g8 e h7. La donna deve controllarle tutte senza attaccare h8. Se controlla anche h8 è scacco, se lascia libera una casa la partita continua.",
     "t": "Tocca al Nero, che ha soltanto il re. Metti la donna bianca in una casa in cui la posizione sia <b>stallo</b>."
    },
    {
     "l": 2,
     "s": "Cb4, Cc3, Cc1",
     "tito": "Guarda tutta la scacchiera",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;7k/5Q2/6K1/8/8/8/n7/8 b - -&quot;,&quot;sol&quot;:[&quot;a2b4&quot;,&quot;a2c3&quot;,&quot;a2c1&quot;],&quot;si&quot;:&quot;Il cavallo salva il Bianco dalla patta. Il Nero deve muoverlo e poi arriverà il matto.&quot;,&quot;altro&quot;:&quot;Riprova.&quot;,&quot;id&quot;:&quot;sc2-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero non ha case, ma il cavallo in a2 può muoversi. Lo stallo richiede che nessun pezzo abbia mosse legali, quindi la partita continua.",
     "t": "Sembra stallo, ma non lo è. Tocca al Nero. Trova tutte le sue mosse legali."
    },
    {
     "l": 2,
     "s": "Db2#, Da2#, Dh1#, Dg1#",
     "tito": "Tutti i matti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/1K6/7Q/k7 w - -&quot;,&quot;sol&quot;:[&quot;h2b2&quot;,&quot;h2a2&quot;,&quot;h2h1&quot;,&quot;h2g1&quot;],&quot;si&quot;:&quot;Sono tutti matti. Con Dc2 sarebbe stato stallo.&quot;,&quot;altro&quot;:&quot;Non è matto. Controlla se la mossa dà scacco e se il re ha ancora una casa.&quot;,&quot;id&quot;:&quot;sc2-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco toglie a2 e b2. Il matto si dà dalla prima traversa, oppure da vicino con il sostegno del re. La mossa Dc2 invece toglie le stesse case ma non dà scacco, ed è stallo.",
     "t": "Il Bianco può dare matto in più modi. Trovali tutti, senza cadere nello stallo."
    },
    {
     "l": 3,
     "s": "1. c8=T Ra6 2. Ta8#",
     "tito": "Non sempre una donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/k1P5/2K5/8/8/8/8/8 w - -&quot;,&quot;linea&quot;:[&quot;c7c8r&quot;,&quot;a7a6&quot;,&quot;c8a8&quot;],&quot;si&quot;:&quot;La torre controlla meno case della donna, ed è proprio ciò che serve.&quot;,&quot;no&quot;:{&quot;c7c8q&quot;:&quot;Il re nero non è sotto scacco e non ha mosse. È stallo.&quot;},&quot;id&quot;:&quot;sc2-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Con 1. c8=D il re nero non ha più case e non è sotto scacco, quindi è stallo. La torre lascia libera a6. Il re è costretto ad andarci e la torre dà matto lungo la colonna a, mentre il re bianco toglie b5, b6 e b7.",
     "t": "Il Bianco promuove e dà matto alla mossa seguente. In che cosa deve trasformare il pedone?"
    },
    {
     "l": 3,
     "s": "1…&nbsp;Rf3 2.&nbsp;Rh2 Rf2",
     "tito": "Il pedone deve passare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/8/8/8/5k2/8/6p1/6K1 b - -&quot;,&quot;linea&quot;:[&quot;f4f3&quot;,&quot;g1h2&quot;,&quot;f3f2&quot;],&quot;si&quot;:&quot;Il pedone arriverà in g1 e diventerà una donna.&quot;,&quot;no&quot;:{&quot;f4g3&quot;:&quot;Il re bianco non è sotto scacco e non ha case. È stallo.&quot;},&quot;altro&quot;:&quot;Il re nero può proteggere il pedone da g3 o da f3. Quale delle due case lascia una mossa al re bianco?&quot;,&quot;id&quot;:&quot;sc2-35&quot;}\"></div>",
     "nr": 1,
     "sv": "La mossa naturale Rg3 protegge il pedone ma toglie al re bianco anche h2, ed è stallo. Dopo Rf3 il re bianco ha una sola casa, h2. Poi Rf2 controlla g1 e il pedone sarà promosso.",
     "t": "Il Nero vuole promuovere il pedone. Trova le due mosse giuste ed evita lo stallo."
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 2,
     "s": "1. Tg7+",
     "tito": "Una torre da regalare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/R7/8/2q5/8/7p/7P/7K w - -&quot;,&quot;sol&quot;:[&quot;a7g7&quot;],&quot;si&quot;:&quot;Dopo Rxg7 il Bianco non ha mosse legali ed è patta.&quot;,&quot;no&quot;:{&quot;a7a8&quot;:&quot;Anche questo è uno scacco, ma il re si avvicina alla torre e gli scacchi finiscono presto.&quot;},&quot;altro&quot;:&quot;Il Nero ha il tempo di dare matto. Serve uno scacco.&quot;,&quot;id&quot;:&quot;sc2-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco non ha mosse e il pedone è bloccato. Se il re nero cattura la torre è stallo. Se si sposta, la torre continua a dare scacco sulla colonna g.",
     "t": "Il Nero minaccia matto. Salva la partita offrendo la torre nel modo giusto."
    },
    {
     "l": 3,
     "s": "2. Rc7",
     "tito": "Regalo da rifiutare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;kr6/8/2K5/4Q3/8/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;b8b6&quot;,&quot;sol&quot;:[&quot;c6c7&quot;],&quot;si&quot;:&quot;Il re attacca la torre e chiude quello nero nell’angolo. Il matto è vicino.&quot;,&quot;no&quot;:{&quot;c6c5&quot;:&quot;La donna è salva e il Bianco può ancora vincere, ma ci vorranno molte mosse. C’è una casa migliore per il re.&quot;,&quot;c6d7&quot;:&quot;La donna è salva e il Bianco può ancora vincere, ma ci vorranno molte mosse. C’è una casa migliore per il re.&quot;,&quot;c6b6&quot;:&quot;È stallo. Era proprio quello che il Nero sperava.&quot;,&quot;c6d5&quot;:&quot;Con Tb5+ la torre attacca il re e, dietro di lui, la donna.&quot;},&quot;id&quot;:&quot;sc2-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Se il re cattura in b6, toglie a7 e b7, mentre la donna toglie b8. Il re nero non è sotto scacco e non può muoversi, quindi è stallo. In c7 il re evita lo scacco, attacca la torre e minaccia matto, perché toglie b7 e b8 al re nero. Le altre mosse di re conservano la donna, ma la vittoria diventa lunga.",
     "t": "Il Nero dà scacco e offre la torre. Trova la risposta che vince subito."
    },
    {
     "l": 2,
     "s": "28…&nbsp;De1+ 29.&nbsp;Txe1 Txe1#",
     "tito": "A che cosa serve un sacrificio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3k1/1bp1r3/pp2q3/3p4/1P1P1p2/PQ2PB2/2R2PPP/2R3K1 w - -&quot;,&quot;prima&quot;:&quot;e3f4&quot;,&quot;linea&quot;:[&quot;e6e1&quot;,&quot;c1e1&quot;,&quot;e7e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc2-38&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero cede la donna per una torre, 10 punti contro 5. Costringe però la torre bianca a lasciare la colonna c e a riprendere in e1, dove arriva la torre nera. Il re è chiuso dai suoi pedoni ed è un matto del corridoio. Un sacrificio si giudica da quello che si ottiene, non dai punti ceduti.",
     "t": "Il Nero sacrifica la donna e poi dà matto. Trova le due mosse.",
     "tag": "Lichess 9gGlq"
    },
    {
     "l": 3,
     "s": "1…&nbsp;Re8 2.&nbsp;d7+ Rd8",
     "tito": "Il re che cerca lo stallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;3k4/8/3PK3/8/8/8/8/8 b - -&quot;,&quot;linea&quot;:[&quot;d8e8&quot;,&quot;d6d7&quot;,&quot;e8d8&quot;],&quot;si&quot;:&quot;Se il Bianco protegge il pedone con Rd6 è stallo, altrimenti il re nero lo cattura.&quot;,&quot;no&quot;:{&quot;d8c8&quot;:&quot;Il re bianco va in e7 e il pedone arriva in fondo.&quot;},&quot;altro&quot;:&quot;Il re deve poter tornare davanti al pedone.&quot;,&quot;id&quot;:&quot;sc2-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero deve restare davanti al pedone. Dopo d7+ torna in d8, e al Bianco rimane una scelta amara. Con Rd6 protegge il pedone, ma toglie al re nero le ultime case ed è stallo. Con ogni altra mossa perde il pedone. In tutti e due i casi è patta.",
     "t": "Il Nero ha solo il re, il Bianco vuole promuovere il pedone. Trova le due mosse di re che portano alla patta."
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "Il cavallo in e5",
     "tito": "Chi controlla d7?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rn1q1bnr/ppp1kB1p/3p2p1/3NN3/4P3/8/PPPP1PPP/R1BbK2R b KQ - 2 7&quot;,&quot;sol&quot;:[&quot;e5&quot;],&quot;si&quot;:&quot;Il cavallo in e5 controlla d7 e protegge anche l’alfiere in f7.&quot;,&quot;aiuto&quot;:&quot;Non è il pezzo che dà scacco.&quot;,&quot;id&quot;:&quot;sc2-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in e5 controlla d7 e, nello stesso tempo, protegge l’alfiere in f7, che il re non può quindi catturare.",
     "t": "Nella posizione finale il re nero non può andare in d7. Tocca il pezzo bianco che glielo impedisce."
    },
    {
     "l": 2,
     "s": "6.&nbsp;Dxg4",
     "tito": "Il conto della variante",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R b KQkq - 0 5&quot;,&quot;prima&quot;:&quot;d6e5&quot;,&quot;sol&quot;:[&quot;d1g4&quot;],&quot;si&quot;:&quot;Un pedone e un alfiere contro un cavallo. Il Bianco è avanti di un pedone.&quot;,&quot;no&quot;:{&quot;c4f7&quot;:&quot;Senza il cavallo in e5 l’alfiere non è protetto e il re lo cattura.&quot;},&quot;altro&quot;:&quot;Un pezzo nero è rimasto indifeso.&quot;,&quot;id&quot;:&quot;sc2-41&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna non è più attaccata e l’alfiere in g4 è indifeso. Nel conto il Bianco ha preso un pedone, 1 punto, e un alfiere, 3 punti, e ha perso un cavallo, 3 punti. Il bilancio è 1 + 3 − 3 = 1.",
     "t": "Il Nero ha preso il cavallo invece della donna. Gioca la mossa che lascia il Bianco con un pedone in più."
    },
    {
     "l": 3,
     "s": "5… Cxe5",
     "tito": "Quando la trappola non funziona",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r2qkbnr/ppp2ppp/2np4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 4 5&quot;,&quot;prima&quot;:&quot;f3e5&quot;,&quot;sol&quot;:[&quot;c6e5&quot;],&quot;si&quot;:&quot;Un cavallo per un pedone, e l’alfiere in g4 è protetto.&quot;,&quot;no&quot;:{&quot;g4d1&quot;:&quot;È quello che il Bianco spera. Seguono Axf7+ e Cd5 matto.&quot;,&quot;d6e5&quot;:&quot;Prendi il cavallo, ma la donna cattura l’alfiere in g4.&quot;},&quot;altro&quot;:&quot;Il cavallo in e5 si può catturare. Con quale pezzo?&quot;,&quot;id&quot;:&quot;sc2-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c6 cattura in e5 e da lì protegge l’alfiere in g4, quindi la donna bianca non può prenderlo senza essere ripresa. Il Nero ha guadagnato un cavallo per un pedone.",
     "t": "Qui il Nero ha sviluppato il cavallo in c6 e il Bianco gioca lo stesso Cxe5. Punisci l’errore."
    },
    {
     "l": 3,
     "s": "7.&nbsp;Axf7+ Re7 8.&nbsp;Cd5#",
     "tito": "Ancora Légal",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkbnr/ppp2ppp/2np4/4N2b/2B1P3/2N4P/PPPP1PP1/R1BQK2R b KQkq - 0 6&quot;,&quot;prima&quot;:&quot;h5d1&quot;,&quot;linea&quot;:[&quot;c4f7&quot;,&quot;e8e7&quot;,&quot;c3d5&quot;],&quot;si&quot;:&quot;Tre pezzi sviluppati valgono più di una donna catturata.&quot;,&quot;altro&quot;:&quot;Comincia con uno scacco sul punto debole.&quot;,&quot;id&quot;:&quot;sc2-43&quot;}\"></div>",
     "nr": 1,
     "sv": "È lo stesso schema della partita. Il cavallo in e5 protegge l’alfiere in f7, e i tre pezzi si dividono le case intorno al re. Il cavallo nero in c6 non può parare lo scacco del cavallo in d5.",
     "t": "In un’altra partita, con l’alfiere nero in h5 invece che in g4, il Nero cattura la donna. Dai matto in due mosse."
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 1,
     "s": "d4, e4, f4",
     "tito": "La barriera",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/4k3/R7/8/8/6K1 b - -&quot;,&quot;sol&quot;:[&quot;d4&quot;,&quot;e4&quot;,&quot;f4&quot;],&quot;si&quot;:&quot;Il re può muoversi solo sulla quinta e sulla sesta traversa.&quot;,&quot;aiuto&quot;:&quot;Solo le case accanto al re.&quot;,&quot;id&quot;:&quot;sc2-44&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre controlla tutta la quarta traversa. Il re in e5 potrebbe raggiungere tre case di quella traversa, e sono tutte proibite.",
     "t": "Tocca le case vicine al re nero che la torre gli toglie."
    },
    {
     "l": 1,
     "s": "1. Th6+",
     "tito": "Il gradino successivo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/3k4/R7/8/8/7R/6K1 w - -&quot;,&quot;sol&quot;:[&quot;h2h6&quot;],&quot;si&quot;:&quot;Il re deve salire sulla settima traversa.&quot;,&quot;no&quot;:{&quot;a5a6&quot;:&quot;Dà scacco, ma la quinta traversa resta aperta e il re può scendere.&quot;},&quot;altro&quot;:&quot;Una torre resta ferma a fare da barriera, l’altra dà scacco.&quot;,&quot;id&quot;:&quot;sc2-45&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in a5 chiude la quinta traversa. L’altra dà scacco sulla sesta e il re deve salire sulla settima.",
     "t": "Il re nero è sulla sesta traversa. Fai il prossimo passo della scala."
    },
    {
     "l": 2,
     "s": "Tc2, Tc3, Tc4 oppure Tc5",
     "tito": "Torre in pericolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2R5/1k6/8/8/8/8/8/3R2K1 w - -&quot;,&quot;sol&quot;:[&quot;c8c2&quot;,&quot;c8c3&quot;,&quot;c8c4&quot;,&quot;c8c5&quot;],&quot;si&quot;:&quot;La barriera è rimasta sulla colonna c e la torre è al sicuro.&quot;,&quot;no&quot;:{&quot;c8c1&quot;:&quot;La barriera resta, ma l’altra torre ora non può più andare in b1.&quot;},&quot;altro&quot;:&quot;La torre deve restare sulla colonna c, lontano dal re.&quot;,&quot;id&quot;:&quot;sc2-46&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in c8 chiude la colonna c e tiene il re sulle colonne a e b. Attaccata, si allontana lungo la stessa colonna. Evita soltanto c1, dove toglierebbe la strada all’altra torre.",
     "t": "Qui la scala spinge il re verso la colonna a. Il re attacca la torre in c8. Spostala senza rinunciare alla barriera e senza ostacolare l’altra torre."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Tg1+ Rh5 2.&nbsp;Th8#",
     "tito": "La scala in orizzontale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5R2/8/8/6k1/8/8/1K6/4R3 w - -&quot;,&quot;linea&quot;:[&quot;e1g1&quot;,&quot;g5h5&quot;,&quot;f8h8&quot;],&quot;si&quot;:&quot;Le due torri controllano le colonne g e h.&quot;,&quot;altro&quot;:&quot;Una torre deve prendere la colonna g con scacco.&quot;,&quot;id&quot;:&quot;sc2-47&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in f8 chiude la colonna f. L’altra dà scacco sulla colonna g e il re finisce sul bordo. Poi la prima torre dà scacco sulla colonna h.",
     "t": "La torre in f8 chiude già la colonna f. Dai matto in due mosse sulla colonna h."
    },
    {
     "l": 1,
     "s": "a8, b8, c8, g8, h8",
     "tito": "La seconda torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;4k3/R7/8/8/8/8/8/6K1 b - -&quot;,&quot;pezzo&quot;:&quot;wR&quot;,&quot;sol&quot;:[&quot;a8&quot;,&quot;b8&quot;,&quot;c8&quot;,&quot;g8&quot;,&quot;h8&quot;],&quot;si&quot;:&quot;Le due torri controllano la settima e l’ottava traversa. Il re bianco può restare dove si trova.&quot;,&quot;no&quot;:{&quot;d8&quot;:&quot;È scacco, ma il re cattura la torre, che nessuno protegge.&quot;,&quot;f8&quot;:&quot;È scacco, ma il re cattura la torre, che nessuno protegge.&quot;},&quot;altro&quot;:&quot;Una torre chiude già la settima traversa. L’altra deve dare scacco lungo l’ottava.&quot;,&quot;id&quot;:&quot;sc2-48&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in a7 toglie al re tutta la settima traversa. L’altra deve dare scacco lungo l’ottava, da una casa in cui il re non possa catturarla. Il re bianco è lontano e non serve, perché le due torri controllano da sole due traverse vicine.",
     "t": "Metti sulla scacchiera la seconda torre bianca in modo che il re nero sia <b>scaccomatto</b>."
    },
    {
     "l": 2,
     "s": "46.&nbsp;Tg8#",
     "tito": "Una torre e un re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4k3/8/4K2p/7P/8/6R1/r7/8 b - -&quot;,&quot;prima&quot;:&quot;a2a5&quot;,&quot;linea&quot;:[&quot;g3g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc2-49&quot;}\"></div>",
     "nr": 1,
     "sv": "Qui la barriera non è una torre ma il re bianco, che toglie d7, e7 e f7. La torre dà scacco sull’ottava traversa.",
     "t": "Con una torre sola serve l’aiuto del re. Dai scaccomatto in una mossa.",
     "tag": "Lichess ZE1cA"
    }
   ]
  }
 ],
 "p11": [
  {
   "es": [
    {
     "l": 1,
     "s": "Dc7, Df4",
     "tito": "A salto di cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;8/8/8/3k4/8/8/7Q/K7 w - -&quot;,&quot;sol&quot;:[&quot;h2c7&quot;,&quot;h2f4&quot;],&quot;si&quot;:&quot;Tutte e due restringono lo spazio senza dare scacco.&quot;,&quot;altro&quot;:&quot;Da quella casa un cavallo non attaccherebbe d5.&quot;,&quot;id&quot;:&quot;sc2-50&quot;}\"></div>",
     "nr": 1,
     "sv": "Un cavallo in f4 o in c7 attaccherebbe la casa d5. Da lì la donna non dà scacco, non può essere catturata e toglie molte case.",
     "t": "Metti la donna a salto di cavallo dal re nero. Le mosse possibili sono due, trovale entrambe."
    },
    {
     "l": 2,
     "s": "g6",
     "tito": "La casa da evitare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;7k/8/8/6Q1/8/8/8/K7 w - -&quot;,&quot;sol&quot;:[&quot;g6&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;g6&quot;],&quot;g&quot;:[&quot;g7&quot;,&quot;g8&quot;,&quot;h7&quot;]},&quot;si&quot;:&quot;Il re nero non avrebbe mosse e non sarebbe sotto scacco.&quot;,&quot;per&quot;:{&quot;f6&quot;:&quot;In f6 la donna dà scacco, quindi non può essere stallo.&quot;,&quot;h5&quot;:&quot;In h5 la donna dà scacco, quindi non può essere stallo.&quot;,&quot;h6&quot;:&quot;In h6 la donna dà scacco, quindi non può essere stallo.&quot;,&quot;h4&quot;:&quot;In h4 la donna dà scacco, quindi non può essere stallo.&quot;,&quot;d8&quot;:&quot;In d8 la donna dà scacco, quindi non può essere stallo.&quot;,&quot;g7&quot;:&quot;In g7 la donna dà scacco e il re la cattura.&quot;,&quot;g8&quot;:&quot;In g8 la donna dà scacco e il re la cattura.&quot;},&quot;aiuto&quot;:&quot;La donna, muovendosi da g5, deve togliere al re tutte e tre le case senza dargli scacco.&quot;,&quot;id&quot;:&quot;sc2-51&quot;}\"></div>",
     "nr": 1,
     "sv": "Con la donna in g6 le case g7, g8 e h7 sono controllate e il re non è sotto scacco. Con la donna in g5 il re può andare in h7, quindi basta lasciarla lì e avvicinare il re.",
     "t": "Tocca al Bianco, che sta vincendo. C’è una casa in cui la donna non deve andare, perché sarebbe stallo. Toccala."
    },
    {
     "l": 2,
     "s": "Dg6#, Dh3#, Dh2#, Dh1#",
     "tito": "Quattro modi per finire",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;8/8/5K1k/8/8/8/6Q1/8 w - - 18 10&quot;,&quot;sol&quot;:[&quot;g2g6&quot;,&quot;g2h3&quot;,&quot;g2h2&quot;,&quot;g2h1&quot;],&quot;si&quot;:&quot;Tre matti laterali e uno frontale.&quot;,&quot;altro&quot;:&quot;Questa mossa non dà matto.&quot;,&quot;id&quot;:&quot;sc2-52&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco in f6 toglie g5, g6 e g7. Ogni scacco sulla colonna h è matto laterale, mentre in g6 la donna è sostenuta dal re.",
     "t": "Il re nero è in h6. Trova tutte le mosse che danno matto."
    },
    {
     "l": 3,
     "s": "9.&nbsp;Rf6 Rh8 10.&nbsp;Dg7#",
     "tito": "Il re arriva in tempo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7k/8/5K2/8/8/6Q1/8 w - - 16 9&quot;,&quot;linea&quot;:[&quot;f5f6&quot;,&quot;h7h8&quot;,&quot;g2g7&quot;],&quot;si&quot;:&quot;Prima il re, poi la donna.&quot;,&quot;altro&quot;:&quot;La donna è già al posto giusto. Quale pezzo deve avvicinarsi?&quot;,&quot;id&quot;:&quot;sc2-53&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna controlla già la colonna g. Serve il re, che in f6 sostiene il matto in g7. Se il Nero gioca Rh6, il matto arriva con Dg6 oppure con uno scacco sulla colonna h.",
     "t": "Il re nero è chiuso sulla colonna h. Dai matto in due mosse."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Per portare il re sul bordo bisogna dare scacco a ogni mossa.&quot;,0,&quot;È meglio togliergli case senza dargli scacco.&quot;],[&quot;Quando il re avversario è sul bordo, la donna si ferma e si avvicina il re.&quot;,1,&quot;Così si evita lo stallo.&quot;],[&quot;La donna da sola può dare matto a un re solo al centro della scacchiera.&quot;,0,&quot;Serve l’aiuto del re, e il re avversario deve essere sul bordo.&quot;],[&quot;Nel matto frontale la donna è protetta dal proprio re.&quot;,1,&quot;Altrimenti il re avversario la catturerebbe.&quot;]],&quot;id&quot;:&quot;sc2-54&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    },
    {
     "l": 2,
     "s": "63.&nbsp;Dh3+ Rg6 64.&nbsp;Dh7#",
     "tito": "Due donne sulla scacchiera",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6K1/6p1/5q2/7k/8/8/6Q1/8 b - -&quot;,&quot;prima&quot;:&quot;g7g5&quot;,&quot;linea&quot;:[&quot;g2h3&quot;,&quot;h5g6&quot;,&quot;h3h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc2-55&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco in h3 e il re ha una sola casa. Poi il matto arriva in h7, dove la donna è protetta dal proprio re.",
     "t": "Il Nero ha ancora la donna, ma tocca al Bianco. Dai matto in due mosse.",
     "tag": "Lichess b6QPY"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc2.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Le posizioni vengono da partite giocate su Lichess. Accanto a ogni esercizio c’è il codice del problema. Per risolverli basta quello che abbiamo studiato nei primi due capitoli.",
    "es": [
     {
      "l": 1,
      "s": "1. Tb8#",
      "tito": "1. L’ottava traversa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/rR4p1/2p3Bp/p1b2N2/P4p2/2n4P/6PK/8 w - -&quot;,&quot;linea&quot;:[&quot;b7b8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Torre, alfiere e cavallo si dividono le case intorno al re.&quot;,&quot;no&quot;:{},&quot;id&quot;:&quot;sc2-56&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre dà scacco lungo l’ottava traversa. L’alfiere in g6 toglie e8 e f7, il cavallo in f5 toglie e7. In g7 c’è un pedone nero e g8 è sulla linea della torre.",
      "t": "Dai scaccomatto in una mossa.",
      "tag": "Lichess Xf9Le"
     },
     {
      "l": 1,
      "s": "1. Dh8#",
      "tito": "2. Chiuso dai suoi pedoni",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3K4/p4Qpk/7p/7P/P5q1/8/8 w - -&quot;,&quot;linea&quot;:[&quot;f6h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna attacca da lontano e nessuno può raggiungerla.&quot;,&quot;no&quot;:{},&quot;altro&quot;:&quot;Cerca uno scacco che il re non possa catturare.&quot;,&quot;id&quot;:&quot;sc2-57&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna dà scacco dal bordo e controlla anche g7 e h7. I pedoni neri in g6 e h5 occupano due case, e g5 è controllata dal pedone bianco in h4.",
      "t": "Dai scaccomatto in una mossa.",
      "tag": "Lichess 8MyGG"
     },
     {
      "l": 1,
      "s": "1. Cd7#",
      "tito": "3. Un salto decisivo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/1pN1n1pp/4Bp2/4N3/1n1Pb3/8/2r2PPP/5RK1 w - -&quot;,&quot;linea&quot;:[&quot;e5d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Uno scacco che non si può chiudere e un re senza case.&quot;,&quot;no&quot;:{},&quot;id&quot;:&quot;sc2-58&quot;}\"></div>",
      "nr": 1,
      "sv": "Contro lo scacco di un cavallo non si può interporre nulla. L’alfiere in e6 protegge il cavallo e toglie f7 e g8, l’altro cavallo in c7 toglie e8, mentre e7 e g7 sono occupate da pezzi neri.",
      "t": "Dai scaccomatto in una mossa. Il pezzo giusto è uno di quelli che saltano.",
      "tag": "Lichess ZtDMN"
     },
     {
      "l": 2,
      "s": "Rh4, Df7, Dg6",
      "tito": "4. Tutte le difese",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;4Q1R1/8/3r1q1p/1pp2p1k/3p2p1/3P4/1P3PP1/6K1 b - -&quot;,&quot;sol&quot;:[&quot;h5h4&quot;,&quot;f6f7&quot;,&quot;f6g6&quot;],&quot;si&quot;:&quot;Due interposizioni e una mossa di re. La cattura non è possibile.&quot;,&quot;altro&quot;:&quot;Riprova.&quot;,&quot;id&quot;:&quot;sc2-59&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna bianca in e8 dà scacco lungo la diagonale che arriva in h5. Nessun pezzo nero può catturarla. Restano due interposizioni, in f7 e in g6, e una mossa di re, in h4.",
      "t": "Il Nero è sotto scacco. Gioca tutte le sue mosse legali.",
      "tag": "Lichess Ik8Zq"
     },
     {
      "l": 3,
      "s": "1… Dg6",
      "tito": "5. Il male minore",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;4Q1R1/8/3r1q1p/1pp2p1k/3p2p1/3P4/1P3PP1/6K1 b - -&quot;,&quot;sol&quot;:[&quot;f6g6&quot;],&quot;si&quot;:&quot;Dopo Txg6 il Nero riprende con la torre. È il danno più piccolo.&quot;,&quot;no&quot;:{&quot;h5h4&quot;:&quot;Il Bianco dà matto in tre mosse, cominciando con g3+.&quot;,&quot;f6f7&quot;:&quot;La donna bianca cattura in f7 e nessuno può riprendere.&quot;},&quot;id&quot;:&quot;sc2-60&quot;}\"></div>",
      "nr": 1,
      "sv": "Con Rh4 il re resta scoperto e il Bianco dà matto in tre mosse, cominciando con g3+. Con Df7 la donna bianca cattura gratis e dà di nuovo scacco. Con Dg6 il Nero perde la donna per una torre, cioè 5 punti, ma evita il matto immediato.",
      "t": "È la stessa posizione. Il Nero sta comunque male, ma una delle tre difese resiste più delle altre. Quale?",
      "tag": "Lichess Ik8Zq"
     },
     {
      "l": 2,
      "s": "1. Dxh7#",
      "tito": "6. Due pezzi, una casa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/pb3ppp/1p2pb2/3pN2Q/3P3P/2PB1Pn1/PP1B2P1/R3K2R w KQ -&quot;,&quot;linea&quot;:[&quot;h5h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna è sostenuta dall’alfiere.&quot;,&quot;no&quot;:{},&quot;id&quot;:&quot;sc2-61&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna in h5 e l’alfiere in d3 puntano su h7. La donna cattura protetta dall’alfiere, controlla h8, e le altre case sono occupate da pezzi neri. È l’idea del matto del barbiere su un’altra casa.",
      "t": "Dai scaccomatto in una mossa.",
      "tag": "Lichess NxatJ"
     },
     {
      "l": 2,
      "s": "1… Ae4#",
      "tito": "7. Il re scoperto",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r3r1k/pbQ3pp/5b2/8/8/PnP2N2/1PK2PPP/3N3R b - -&quot;,&quot;linea&quot;:[&quot;b7e4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re bianco non ha più case e nessuno può interporsi.&quot;,&quot;no&quot;:{},&quot;id&quot;:&quot;sc2-62&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere dà scacco lungo la diagonale fino a c2. Il cavallo in b3 toglie c1 e d2, l’alfiere stesso d3 e b1, la torre in b8 protegge il cavallo. Le altre case sono occupate dai pezzi del Bianco.",
      "t": "Tocca al Nero. Dai scaccomatto in una mossa.",
      "tag": "Lichess XHwj7"
     },
     {
      "l": 2,
      "s": "1. Dh7+ Rf8 2. Dh8#",
      "tito": "8. Prima una casa, poi l’altra",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1qr2k1/4b1p1/p3ppp1/1pn1P1N1/5B2/2p4Q/PP3PPP/5RK1 w - -&quot;,&quot;linea&quot;:[&quot;h3h7&quot;,&quot;g8f8&quot;,&quot;h7h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna ha spinto il re dove il cavallo lo aspettava.&quot;,&quot;no&quot;:{},&quot;id&quot;:&quot;sc2-63&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in g5 protegge la donna in h7, quindi il re deve andare in f8. Dalla casa h8 la donna controlla tutta l’ottava traversa fino al re, e il cavallo toglie f7.",
      "t": "Dai matto in due mosse.",
      "tag": "Lichess hqst3"
     },
     {
      "l": 3,
      "s": "1. Txh7+ Rxh7 2. Dh5#",
      "tito": "9. Aprire la colonna",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rrk/ppR2Qpp/2n5/8/8/7R/P1P3PK/4q3 w - -&quot;,&quot;linea&quot;:[&quot;h3h7&quot;,&quot;h8h7&quot;,&quot;f7h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Cinque punti ceduti per vincere la partita.&quot;,&quot;no&quot;:{},&quot;id&quot;:&quot;sc2-64&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre si sacrifica in h7 e obbliga il re ad arrivare sulla colonna h. La donna dà scacco in h5, controlla g6 e h6, mentre g7 e g8 sono occupate da pezzi neri.",
      "t": "Dai matto in due mosse. La prima mossa cede una torre.",
      "tag": "Lichess mvMGZ"
     },
     {
      "l": 3,
      "s": "1. Dh6+ Rg8 2. Te8#",
      "tito": "10. Il corridoio",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7k/1p3p2/2p3p1/p1Pn1q1b/8/P6P/1P1Q2P1/4R2K w - -&quot;,&quot;linea&quot;:[&quot;d2h6&quot;,&quot;h8g8&quot;,&quot;e1e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;È un matto del corridoio, con la donna al posto dei pedoni.&quot;,&quot;no&quot;:{},&quot;id&quot;:&quot;sc2-65&quot;}\"></div>",
      "nr": 1,
      "sv": "Lo scacco in h6 lascia al re la sola casa g8. Poi la torre arriva sull’ottava traversa. La donna controlla f8, g7, h7 e h8, e in f7 c’è un pedone nero.",
      "t": "Dai matto in due mosse.",
      "tag": "Lichess Pr4iv"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: scaccomatto",
  "gruppi": [
   {
    "istr": "Venti problemi dal database aperto di Lichess. Nei primi quattordici si dà matto in una mossa, negli ultimi sei in due mosse. Prima di muovere controlla i tre modi di parare lo scacco.",
    "es": [
     {
      "l": 2,
      "s": "Si cercano prima di tutto le mosse che danno scacco. Per ognuna ci si chiede se l’avversario può catturare, interporre un pezzo o spostare il re.",
      "tito": "Venti matti da trovare",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1k2r/1b1p1ppp/2q1p3/p4P2/1p2P1P1/4bQ2/PPP3BP/1NKR1R2 w k -&quot;,&quot;prima&quot;:&quot;f3e3&quot;,&quot;linea&quot;:[&quot;c6c2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna dà matto da c2. Il re non può catturarla, perché è protetta. Le case b1, d1 e b2 sono occupate da pezzi del suo stesso colore, le altre sono controllate.&quot;,&quot;id&quot;:&quot;li-jnbJJ&quot;,&quot;tit&quot;:&quot;Lichess jnbJJ · difficoltà 450&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r4k/pp5p/2p2N2/6P1/8/7R/PPP1rPP1/2K5 b - -&quot;,&quot;prima&quot;:&quot;e2f2&quot;,&quot;linea&quot;:[&quot;h3h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre dà matto da h7. Il re non può catturarla, perché è protetta. Tutte le case intorno al re sono controllate.&quot;,&quot;id&quot;:&quot;li-o5t42&quot;,&quot;tit&quot;:&quot;Lichess o5t42 · difficoltà 515&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pp3pp1/2nppb1p/8/2PN4/2NQP3/PPB2PPP/R3K2R b KQ -&quot;,&quot;prima&quot;:&quot;c6d4&quot;,&quot;linea&quot;:[&quot;d3h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto da h7. Il re non può catturarla, perché è protetta. Le case f7, g7 e f8 sono occupate da pezzi del suo stesso colore, le altre sono controllate.&quot;,&quot;id&quot;:&quot;li-WhVIR&quot;,&quot;tit&quot;:&quot;Lichess WhVIR · difficoltà 571&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qk2r/5ppp/p2b4/1ppB3Q/5B2/3n4/PP3PPP/R4K1R b kq -&quot;,&quot;prima&quot;:&quot;d3f4&quot;,&quot;linea&quot;:[&quot;h5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto da f7. Il re non può catturarla, perché è protetta. La casa d8 è occupata da pezzi del suo stesso colore, le altre sono controllate.&quot;,&quot;id&quot;:&quot;li-v79Wi&quot;,&quot;tit&quot;:&quot;Lichess v79Wi · difficoltà 615&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/1p6/p1pb2q1/3p3p/1P1Pn3/PQ5P/5r2/2B1RR1K w - -&quot;,&quot;prima&quot;:&quot;f1f2&quot;,&quot;linea&quot;:[&quot;e4f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo dà matto da f2. Tutte le case intorno al re sono controllate.&quot;,&quot;id&quot;:&quot;li-Veo5Q&quot;,&quot;tit&quot;:&quot;Lichess Veo5Q · difficoltà 667&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7R/1pp3p1/p1n2pBk/5P2/5bp1/P1B3rP/1P3K2/8 b - -&quot;,&quot;prima&quot;:&quot;h6g5&quot;,&quot;linea&quot;:[&quot;h8h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre dà matto da h5. Il re non può catturarla, perché è protetta. Le case f4, g4 e f6 sono occupate da pezzi del suo stesso colore, le altre sono controllate.&quot;,&quot;id&quot;:&quot;li-lk4Mb&quot;,&quot;tit&quot;:&quot;Lichess lk4Mb · difficoltà 709&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/1b3p1R/pp4p1/2b3P1/P3p3/3n3Q/6BP/5RqK w - -&quot;,&quot;prima&quot;:&quot;f1g1&quot;,&quot;linea&quot;:[&quot;d3f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo dà matto da f2. Le case g1, g2 e h2 sono occupate da pezzi del suo stesso colore, le altre sono controllate.&quot;,&quot;id&quot;:&quot;li-WzDWv&quot;,&quot;tit&quot;:&quot;Lichess WzDWv · difficoltà 756&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7r/1pRk1pb1/pP1P4/P2Pp1p1/4P1q1/4Q3/6Br/R5K1 b - -&quot;,&quot;prima&quot;:&quot;d7d6&quot;,&quot;linea&quot;:[&quot;e3c5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto da c5. Il re non può catturarla, perché è protetta. La casa e5 è occupata da pezzi del suo stesso colore, le altre sono controllate.&quot;,&quot;id&quot;:&quot;li-Xkq44&quot;,&quot;tit&quot;:&quot;Lichess Xkq44 · difficoltà 794&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/pp3ppp/3b4/1B6/Q3P3/P4nqP/1Pr2P2/R1B2R1K w - -&quot;,&quot;prima&quot;:&quot;f2g3&quot;,&quot;linea&quot;:[&quot;c2h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre dà matto da h2. Il re non può catturarla, perché è protetta. Tutte le case intorno al re sono controllate.&quot;,&quot;id&quot;:&quot;li-OmTJV&quot;,&quot;tit&quot;:&quot;Lichess OmTJV · difficoltà 839&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b3k1/pp4pp/2p5/3p3q/3P4/B1PBn1P1/P1Q5/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;e3c2&quot;,&quot;linea&quot;:[&quot;f1f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre dà matto da f8. Il re non può catturarla, perché è protetta. Le case g7 e h7 sono occupate da pezzi del suo stesso colore, le altre sono controllate.&quot;,&quot;id&quot;:&quot;li-a0Vg0&quot;,&quot;tit&quot;:&quot;Lichess a0Vg0 · difficoltà 886&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3R4/p4k1p/4rppQ/4r3/Nq4P1/1P5P/P1P5/1K6 b - -&quot;,&quot;prima&quot;:&quot;f7e7&quot;,&quot;linea&quot;:[&quot;h6f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto da f8. Il re non può catturarla, perché è protetta. Le case e6 e f6 sono occupate da pezzi del suo stesso colore, le altre sono controllate.&quot;,&quot;id&quot;:&quot;li-4ELJG&quot;,&quot;tit&quot;:&quot;Lichess 4ELJG · difficoltà 929&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnbk3r/pppp1Qpp/1b6/4P3/4q3/5N2/PPP3PP/RNB2K1R b - -&quot;,&quot;prima&quot;:&quot;e4c2&quot;,&quot;linea&quot;:[&quot;c1g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere dà matto da g5. Nessuno può interporsi. Le case c7, d7 e c8 sono occupate da pezzi del suo stesso colore, le altre sono controllate.&quot;,&quot;id&quot;:&quot;li-qSFEk&quot;,&quot;tit&quot;:&quot;Lichess qSFEk · difficoltà 974&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/6p1/p2p4/3Pp2p/PR2P1nP/1R2BKP1/2r5/8 w - -&quot;,&quot;prima&quot;:&quot;e3c1&quot;,&quot;linea&quot;:[&quot;c2f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre dà matto da f2. Il re non può catturarla, perché è protetta. Le case g3 ed e4 sono occupate da pezzi del suo stesso colore, le altre sono controllate.&quot;,&quot;id&quot;:&quot;li-wpdo2&quot;,&quot;tit&quot;:&quot;Lichess wpdo2 · difficoltà 1031&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3kb1r/p2n1ppp/1p2p1b1/1B1p4/3P4/2P2NB1/P1PK1PPP/1R5R b kq -&quot;,&quot;prima&quot;:&quot;e8c8&quot;,&quot;linea&quot;:[&quot;b5a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere dà matto da a6. Nessuno può interporsi. Le case d7 e d8 sono occupate da pezzi del suo stesso colore, le altre sono controllate.&quot;,&quot;id&quot;:&quot;li-XQN6G&quot;,&quot;tit&quot;:&quot;Lichess XQN6G · difficoltà 1100&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6Qk/p1p2r1p/1p4pB/2n1p3/2P1q3/P1P4P/5P1K/3R2R1 b - -&quot;,&quot;prima&quot;:&quot;h8g8&quot;,&quot;linea&quot;:[&quot;d1d8&quot;,&quot;f7f8&quot;,&quot;d8f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre dà matto da f8. Il re non può catturarla, perché è protetta. La casa h7 è occupata da pezzi del suo stesso colore, le altre sono controllate.&quot;,&quot;id&quot;:&quot;li-09OHV&quot;,&quot;tit&quot;:&quot;Lichess 09OHV · difficoltà 700&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/pp3p1n/6BP/2pp4/8/2P1PP2/PP3P2/RQ2K2R b KQ -&quot;,&quot;prima&quot;:&quot;f7g6&quot;,&quot;linea&quot;:[&quot;b1g6&quot;,&quot;g8h8&quot;,&quot;g6g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto da g7. Il re non può catturarla, perché è protetta. La casa h7 è occupata da pezzi del suo stesso colore, le altre sono controllate.&quot;,&quot;id&quot;:&quot;li-c02uD&quot;,&quot;tit&quot;:&quot;Lichess c02uD · difficoltà 842&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bq1b1r/ppp1k1pp/8/3np1Q1/2B5/8/PPPP1PPP/R1B1K2R b KQ -&quot;,&quot;prima&quot;:&quot;d5f6&quot;,&quot;linea&quot;:[&quot;g5e5&quot;,&quot;c8e6&quot;,&quot;e5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto da e6. Il re non può catturarla, perché è protetta. Le case f6, d8 e f8 sono occupate da pezzi del suo stesso colore, le altre sono controllate.&quot;,&quot;id&quot;:&quot;li-8DeN1&quot;,&quot;tit&quot;:&quot;Lichess 8DeN1 · difficoltà 964&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/p2r1ppp/2p1p3/4P1Q1/3q4/PP1R4/2P3PP/4RK2 b - -&quot;,&quot;prima&quot;:&quot;d4b2&quot;,&quot;linea&quot;:[&quot;g5d8&quot;,&quot;d7d8&quot;,&quot;d3d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre dà matto da d8. Nessuno può interporsi. Le case f7, g7 e h7 sono occupate da pezzi del suo stesso colore, le altre sono controllate.&quot;,&quot;id&quot;:&quot;li-pjwGh&quot;,&quot;tit&quot;:&quot;Lichess pjwGh · difficoltà 1076&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1q1r2k/p4Qpp/8/8/5R1N/4n1P1/PP5P/5RK1 b - -&quot;,&quot;prima&quot;:&quot;e3f1&quot;,&quot;linea&quot;:[&quot;h4g6&quot;,&quot;h7g6&quot;,&quot;f4h4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre dà matto da h4. Nessuno può interporsi. La casa g7 è occupata da pezzi del suo stesso colore, le altre sono controllate.&quot;,&quot;id&quot;:&quot;li-RQoke&quot;,&quot;tit&quot;:&quot;Lichess RQoke · difficoltà 1189&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/5ppp/p2Qb2r/1p1pR3/8/1P5P/P3RPBK/2q5 b - -&quot;,&quot;prima&quot;:&quot;e6h3&quot;,&quot;linea&quot;:[&quot;d6f8&quot;,&quot;g8f8&quot;,&quot;e5e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre dà matto da e8. Il re non può catturarla, perché è protetta. Le case f7 e g7 sono occupate da pezzi del suo stesso colore, le altre sono controllate.&quot;,&quot;id&quot;:&quot;li-mZkKQ&quot;,&quot;tit&quot;:&quot;Lichess mZkKQ · difficoltà 1300&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Il re ha ancora una difesa, oppure c’è una mossa migliore. Controlla cattura, interposizione e fuga.&quot;},&quot;id&quot;:&quot;sc2-66&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
