/* SCACCHI, CAPITOLO 19 — testi originali. File generato da SCACCHI/generatori/cap19.py: non modificare a mano. */
LIBRO.capitoli.sc19.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "a7, c6, e4, f7, g7, h6",
     "tito": "Il conto dopo l’apertura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bqk2r/p4pp1/2pb1n1p/n3N3/4p3/8/PPPPBPPP/RNBQK2R w KQkq - 2 11&quot;,&quot;sol&quot;:[&quot;a7&quot;,&quot;c6&quot;,&quot;e4&quot;,&quot;f7&quot;,&quot;g7&quot;,&quot;h6&quot;],&quot;si&quot;:&quot;Sei pedoni contro sette. Il Bianco ha un pedone in più.&quot;,&quot;aiuto&quot;:&quot;Uno dei pedoni neri è già molto avanzato.&quot;,&quot;id&quot;:&quot;sc19-1&quot;}\"></div>",
     "nr": 1,
     "sv": "I pezzi sono gli stessi da tutte e due le parti. Il Bianco ha sette pedoni, il Nero sei, quindi il Bianco è in vantaggio di un pedone.",
     "t": "Il Bianco ha sette pedoni e i pezzi sono pari. Per sapere chi è in vantaggio, tocca tutti i pedoni neri."
    },
    {
     "l": 1,
     "s": "a5, d6, f6",
     "tito": "I pezzi già al lavoro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bqk2r/p4pp1/2pb1n1p/n3N3/4p3/8/PPPPBPPP/RNBQK2R w KQkq - 2 11&quot;,&quot;sol&quot;:[&quot;a5&quot;,&quot;d6&quot;,&quot;f6&quot;],&quot;si&quot;:&quot;Tre pezzi in gioco. È questo il compenso per il pedone.&quot;,&quot;aiuto&quot;:&quot;I pezzi leggeri sono alfieri e cavalli. Guarda quali non sono più sull’ottava traversa.&quot;,&quot;id&quot;:&quot;sc19-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in a5, l’alfiere in d6 e il cavallo in f6 hanno lasciato le case di partenza. L’alfiere in c8, la donna, il re e le torri sono ancora al loro posto.",
     "t": "Tocca le case dei tre pezzi leggeri neri già sviluppati."
    },
    {
     "l": 2,
     "s": "5.&nbsp;Cxf7",
     "tito": "La minaccia era vera",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqkb1r/pppp1pp1/2n2n1p/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq - 0 5&quot;,&quot;sol&quot;:[&quot;g5f7&quot;],&quot;si&quot;:&quot;Donna e torre sono attaccate insieme, e il cavallo è protetto dall’alfiere.&quot;,&quot;no&quot;:{&quot;c4f7&quot;:&quot;Lo scacco non basta. Il re va in e7 e il cavallo in g5 resta attaccato.&quot;,&quot;g5f3&quot;:&quot;Così il Bianco rinuncia al vantaggio.&quot;},&quot;altro&quot;:&quot;Quale casa attaccano insieme il cavallo e l’alfiere?&quot;,&quot;id&quot;:&quot;sc19-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo entra in f7, protetto dall’alfiere in c4, e attacca insieme la donna in d8 e la torre in h8. Il re non può prenderlo.",
     "t": "Nella difesa dei due cavalli il Nero ha giocato 4… h6 invece di 4… d5. Puniscilo."
    },
    {
     "l": 2,
     "s": "17…&nbsp;Ce2+ 18.&nbsp;Rf2 Cxf4",
     "tito": "Lo sviluppo che rende",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b3k1/ppp2ppp/8/3pr1B1/PP6/2nPN3/3N2PP/R4RK1 w - -&quot;,&quot;prima&quot;:&quot;g5f4&quot;,&quot;linea&quot;:[&quot;c3e2&quot;,&quot;g1f2&quot;,&quot;e2f4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo scacco non lascia al Bianco il tempo di salvare l’alfiere.&quot;,&quot;id&quot;:&quot;sc19-4&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco in e2 e attacca l’alfiere in f4, che minacciava la torre in e5 e difendeva il cavallo in e3. Il re deve muoversi e il cavallo prende l’alfiere.",
     "t": "Una partita nata dalla difesa dei due cavalli. Trova la combinazione che guadagna un pezzo.",
     "tag": "Lichess 9TV4P"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Chi ha un pedone in meno sta sempre peggio.&quot;,0,&quot;Può avere un compenso, come più pezzi in gioco o l’iniziativa.&quot;],[&quot;Un vantaggio di sviluppo può svanire se non viene sfruttato.&quot;,1,&quot;Bastano poche mosse tranquille perché l’avversario completi lo sviluppo.&quot;],[&quot;Lo scopo del gioco è dare scaccomatto, non catturare più pezzi.&quot;,1,&quot;Il materiale è un mezzo per arrivarci.&quot;],[&quot;Conviene regalare un pedone anche senza sapere che cosa si riceve.&quot;,0,&quot;Senza un compenso preciso il pedone in meno di solito si fa sentire.&quot;]],&quot;id&quot;:&quot;sc19-5&quot;}\"></div>",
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
     "s": "1.&nbsp;e4 e5 2.&nbsp;Cf3 Cc6 3.&nbsp;Ac4 Ac5 4.&nbsp;b4 Axb4 5.&nbsp;c3 Ac5 6.&nbsp;0-0 d6 7.&nbsp;d4 exd4 8.&nbsp;cxd4 Ab6",
     "tito": "Verso la posizione classica",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;mosse&quot;:[&quot;e2e4&quot;,&quot;e7e5&quot;,&quot;g1f3&quot;,&quot;b8c6&quot;,&quot;f1c4&quot;,&quot;f8c5&quot;,&quot;b2b4&quot;,&quot;c5b4&quot;,&quot;c2c3&quot;,&quot;b4c5&quot;,&quot;e1g1&quot;,&quot;d7d6&quot;,&quot;d2d4&quot;,&quot;e5d4&quot;,&quot;c3d4&quot;,&quot;c5b6&quot;],&quot;note&quot;:{&quot;6&quot;:&quot;Il pedone b è offerto all’alfiere.&quot;,&quot;8&quot;:&quot;Ecco il tempo guadagnato, perché l’alfiere è attaccato.&quot;},&quot;si&quot;:&quot;Sei arrivato alla posizione classica del gambetto Evans.&quot;,&quot;id&quot;:&quot;sc19-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco dà il pedone b, poi guadagna un tempo con c3 e occupa il centro con d4.",
     "t": "Gioca per tutti e due le prime otto mosse del gambetto Evans. <b>1.&nbsp;e4 e5 2.&nbsp;Cf3 Cc6 3.&nbsp;Ac4 Ac5 4.&nbsp;b4 Axb4 5.&nbsp;c3 Ac5 6.&nbsp;0-0 d6 7.&nbsp;d4 exd4 8.&nbsp;cxd4 Ab6</b>."
    },
    {
     "l": 1,
     "s": "b4, c5, d6, e7, f8",
     "tito": "La diagonale dell’alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bqk2r/ppp2ppp/1bn2n2/4p3/2BP4/B1N2N2/P4PPP/R2Q1RK1 b kq - 1 11&quot;,&quot;sol&quot;:[&quot;b4&quot;,&quot;c5&quot;,&quot;d6&quot;,&quot;e7&quot;,&quot;f8&quot;],&quot;si&quot;:&quot;L’ultima casa, f8, è quella che il re dovrebbe attraversare per arroccare.&quot;,&quot;aiuto&quot;:&quot;Parti da a3 e sali in diagonale verso destra.&quot;,&quot;id&quot;:&quot;sc19-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Da a3 l’alfiere guarda verso f8 senza ostacoli. Sull’altra diagonale raggiunge anche b2 e c1.",
     "t": "Tocca le case che l’alfiere in a3 controlla in direzione del re nero."
    },
    {
     "l": 1,
     "s": "Aa3",
     "tito": "Niente arrocco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk2r/ppp2ppp/1bnp1n2/4P3/2BP4/2N2N2/P4PPP/R1BQ1RK1 b kq - 0 10&quot;,&quot;prima&quot;:&quot;d6e5&quot;,&quot;sol&quot;:[&quot;c1a3&quot;],&quot;si&quot;:&quot;L’alfiere controlla f8 e il re nero resta al centro.&quot;,&quot;no&quot;:{&quot;c4f7&quot;:&quot;Dopo la cattura il re non può più arroccare, ma questo sacrificio costa un pezzo e qui non basta.&quot;},&quot;altro&quot;:&quot;Quale casa deve attraversare il re per arroccare corto? Da quale diagonale la puoi controllare?&quot;,&quot;id&quot;:&quot;sc19-8&quot;}\"></div>",
     "nr": 1,
     "sv": "L’arrocco corto porta il re da e8 a g8 passando per f8. L’alfiere in a3 controlla quella casa, e il re non può attraversare una casa attaccata.",
     "t": "Il Nero vuole arroccare corto. Impediscilo con una mossa di alfiere, senza sacrificare nulla."
    },
    {
     "l": 1,
     "s": "21.&nbsp;Dxd7#",
     "tito": "L’ultima cattura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3k2r/p1pq2pp/1bQ1P1b1/4p3/8/B1N5/P4PPP/3R1RK1 w kq - 1 21&quot;,&quot;sol&quot;:[&quot;c6d7&quot;],&quot;si&quot;:&quot;La donna è protetta dal pedone in e6 e l’alfiere in a3 chiude f8.&quot;,&quot;no&quot;:{&quot;c6a8&quot;:&quot;Guadagna una torre, ma c’è di molto meglio.&quot;,&quot;e6d7&quot;:&quot;Dopo questa cattura il re può andare in f7.&quot;,&quot;d1d7&quot;:&quot;Cattura la donna, ma non è matto.&quot;},&quot;altro&quot;:&quot;Guarda la donna nera in d7.&quot;,&quot;id&quot;:&quot;sc19-9&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura in d7, protetta dal pedone in e6 e dalla torre in d1. Il re non ha case, perché f8 è controllata dall’alfiere.",
     "t": "La fine della partita Morphy–Hampton. Dai matto in una mossa."
    },
    {
     "l": 2,
     "s": "20.&nbsp;Axd7+ Rd8 21.&nbsp;e7#",
     "tito": "Se il Nero non riprende",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/pppq2pp/1bB1P1b1/1Q2p3/8/B1N5/P4PPP/3R1RK1 w kq - 1 20&quot;,&quot;linea&quot;:[&quot;c6d7&quot;,&quot;e8d8&quot;,&quot;e6e7&quot;],&quot;si&quot;:&quot;Il pedone sacrificato all’inizio torna, in un certo senso, con il matto in e7.&quot;,&quot;no&quot;:{&quot;e6d7&quot;:&quot;Il re scappa in f7.&quot;,&quot;d1d7&quot;:&quot;Vince, ma il matto arriva più tardi.&quot;},&quot;id&quot;:&quot;sc19-10&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere cattura la donna con scacco. In d8 il re è chiuso, e il pedone dà matto in e7, protetto dall’alfiere in a3.",
     "t": "Alla mossa 19 Hampton poteva coprirsi con la donna in d7. Dai matto in due mosse."
    },
    {
     "l": 3,
     "s": "12.&nbsp;Axf7+ Rxf7 13.&nbsp;Cxe5+ Re8 14.&nbsp;Cxd7",
     "tito": "Un Evans moderno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k1nr/ppp1qppp/1b6/n3p3/Q1B1P3/B1P2N2/P4PPP/RN3RK1 b kq -&quot;,&quot;prima&quot;:&quot;e7d7&quot;,&quot;linea&quot;:[&quot;c4f7&quot;,&quot;e8f7&quot;,&quot;f3e5&quot;,&quot;f7e8&quot;,&quot;e5d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Alfiere dato, donna presa. Il cavallo attacca insieme il re e la donna.&quot;,&quot;id&quot;:&quot;sc19-11&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si sacrifica in f7 e attira il re. Il cavallo prende in e5 con scacco e attacca anche la donna in d7. Al Nero non serve catturare la donna bianca in a4, perché è lui a essere sotto scacco.",
     "t": "Dal gambetto Evans. Le due donne si guardano lungo la diagonale. Trova la combinazione.",
     "tag": "Lichess LxjAz"
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 2,
     "s": "Rf8",
     "tito": "La mossa di Steinitz",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r2qk1nr/ppp2ppp/1bnp4/8/2BPP1b1/2N2N2/P4PPP/R1BQ1RK1 w kq - 3 10&quot;,&quot;prima&quot;:&quot;c4b5&quot;,&quot;sol&quot;:[&quot;e8f8&quot;],&quot;si&quot;:&quot;Il cavallo in c6 può di nuovo muoversi e la spinta in d5 non fa più paura.&quot;,&quot;no&quot;:{&quot;e8e7&quot;:&quot;Il re esce dalla diagonale, ma resta al centro e il cavallo in c3 può entrare in d5 con scacco.&quot;},&quot;altro&quot;:&quot;Steinitz rinunciò all’arrocco. Dove può andare il re per uscire dalla diagonale b5–e8?&quot;,&quot;id&quot;:&quot;sc19-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il re in e8 il cavallo in c6 è inchiodato, e la spinta in d5 lo attaccherebbe senza che possa muoversi. Con il re in f8 il cavallo è libero e il re è uscito dalla colonna e. Il prezzo è l’arrocco.",
     "t": "Il Bianco ha inchiodato il cavallo in c6 e vuole spingere in d5. Trova la mossa di re con cui Steinitz sciolse l’inchiodatura."
    },
    {
     "l": 1,
     "s": "41…&nbsp;Txd5",
     "tito": "Il cambio delle donne",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/p1p4k/1bP3p1/3Q1p1p/3r1P1R/8/PB2r2P/6RK b - - 0 41&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d4d5&quot;],&quot;si&quot;:&quot;Senza donne l’attacco bianco non esiste più, e il pedone in più conta.&quot;,&quot;no&quot;:{&quot;e2b2&quot;:&quot;Prima si riprende la donna, che vale dieci punti.&quot;,&quot;e2h2&quot;:&quot;La torre dà scacco ma si perde, e la donna bianca resta in gioco.&quot;},&quot;altro&quot;:&quot;Un pezzo bianco è arrivato in d5. Chi lo può riprendere?&quot;,&quot;id&quot;:&quot;sc19-13&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre riprende la donna. Il Nero ha un pedone in più, le torri attive, e l’alfiere in b2 è attaccato.",
     "t": "Blackburne avrebbe potuto cambiare le donne in d5. Che cosa gioca il Nero?"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Chi ha più materiale, di solito, ha interesse a cambiare i pezzi.&quot;,1,&quot;Meno pezzi restano, più il vantaggio pesa.&quot;],[&quot;Chi si difende non deve mai restituire materiale.&quot;,0,&quot;Rendere un pedone o un pezzo può spegnere l’attacco e lasciare comunque in vantaggio.&quot;],[&quot;Chi attacca con meno materiale preferisce evitare il cambio delle donne.&quot;,1,&quot;Senza donna è molto più difficile dare matto.&quot;],[&quot;Rinunciare all’arrocco può essere giusto, se il re trova un altro riparo.&quot;,1,&quot;Steinitz lo ha fatto e il suo re è finito al sicuro in h7.&quot;]],&quot;id&quot;:&quot;sc19-14&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    },
    {
     "l": 2,
     "s": "14.&nbsp;Txh2 Dxg3+ 15.&nbsp;Tf2",
     "tito": "Prendere e coprirsi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/pp3pp1/2nqpnp1/3p4/3P4/2PB1PP1/PP1N3P/R2QK2R b KQkq -&quot;,&quot;prima&quot;:&quot;h8h2&quot;,&quot;linea&quot;:[&quot;h1h2&quot;,&quot;d6g3&quot;,&quot;h2f2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Uno scacco solo non è un attacco. Il Bianco ha una torre in più.&quot;,&quot;id&quot;:&quot;sc19-15&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura quella nera. La donna nera prende un pedone in g3 con scacco, ma la torre si mette in mezzo in f2 e l’attacco finisce. Il Bianco ha guadagnato una torre.",
     "t": "La torre nera ha catturato in h2 e minaccia. Prendila, poi difenditi con precisione.",
     "tag": "Lichess BOiQD"
    },
    {
     "l": 3,
     "s": "24.&nbsp;Txf7 Axe3+ 25.&nbsp;Rh1",
     "tito": "Sangue freddo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r1k/ppp2rpp/5bp1/6N1/3P2Q1/1P1qP3/P5PP/4RRK1 b - -&quot;,&quot;prima&quot;:&quot;f6g5&quot;,&quot;linea&quot;:[&quot;f1f7&quot;,&quot;g5e3&quot;,&quot;g1h1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re va in h1 e il Bianco resta con una torre in più.&quot;,&quot;id&quot;:&quot;sc19-16&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre prende in f7. Se l’altra torre riprende, la donna cattura l’alfiere in g5. Dopo lo scacco in e3 basta spostare il re nell’angolo. La torre in f8 e l’alfiere in e3 sono tutti e due attaccati.",
     "t": "Conta gli attaccanti e i difensori, poi non farti spaventare dallo scacco.",
     "tag": "Lichess zlepL"
    },
    {
     "l": 3,
     "s": "27.&nbsp;Txg7+ Rxg7 28.&nbsp;Tg1+ Dg5 29.&nbsp;Txg5+",
     "tito": "L’occasione di Blackburne",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6r1/p1prPppk/1bp4p/3p3q/3PP3/3Q1P2/PB5P/R5RK w - - 1 27&quot;,&quot;linea&quot;:[&quot;g1g7&quot;,&quot;h7g7&quot;,&quot;a1g1&quot;,&quot;h5g5&quot;,&quot;g1g5&quot;],&quot;si&quot;:&quot;Anche i grandi giocatori sbagliano. Con questa sequenza la partita sarebbe potuta finire in altro modo.&quot;,&quot;altro&quot;:&quot;Le due torri bianche possono arrivare tutte e due sulla colonna g.&quot;,&quot;id&quot;:&quot;sc19-17&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si sacrifica in g7 e l’altra dà scacco sulla colonna g. Il Nero deve cedere la donna, e il Bianco ha guadagnato una donna per due torri con il re nero ancora esposto. Blackburne non lo vide e giocò 27. exd5.",
     "t": "La partita Blackburne–Steinitz dopo 26… Td7. Il Bianco aveva un colpo molto forte. Trovalo."
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "Ad4#",
     "tito": "L’angolo giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/7P/6K1/2B5/8/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;g8h8&quot;,&quot;sol&quot;:[&quot;c5d4&quot;],&quot;si&quot;:&quot;L’alfiere controlla h8 e il re non ha più un rifugio.&quot;,&quot;altro&quot;:&quot;Di che colore è h8? Porta l’alfiere sulla diagonale che arriva in quella casa.&quot;,&quot;id&quot;:&quot;sc19-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone h promuove in h8, che è una casa scura. L’alfiere si muove sulle case scure e può attaccare il re proprio nell’angolo. Con un alfiere campochiaro la partita sarebbe patta.",
     "t": "Il re nero si è rifugiato nell’angolo, ma questa volta l’alfiere è del colore giusto. Dai matto in una mossa."
    },
    {
     "l": 1,
     "s": "h8",
     "tito": "Il colore sbagliato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/3B4/P6P/8 w - -&quot;,&quot;sol&quot;:[&quot;h8&quot;],&quot;si&quot;:&quot;In h8 il re nero sarebbe al sicuro, in a8 no.&quot;,&quot;aiuto&quot;:&quot;Confronta il colore di a8 e di h8 con quello di d3.&quot;,&quot;id&quot;:&quot;sc19-19&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa a8 è chiara come le case dell’alfiere, h8 è scura. Con il pedone h l’alfiere campochiaro è del colore sbagliato.",
     "t": "Il Bianco ha un alfiere campochiaro. Tocca la casa di promozione che questo alfiere non potrà mai controllare."
    },
    {
     "l": 2,
     "s": "1… Rd7",
     "tito": "La corsa verso l’angolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4k3/8/8/P7/5B2/4K3/8/8 b - -&quot;,&quot;sol&quot;:[&quot;e8d7&quot;],&quot;si&quot;:&quot;Il re passa da c6, una casa chiara che l’alfiere non può controllare, e raggiunge il pedone.&quot;,&quot;no&quot;:{&quot;e8d8&quot;:&quot;In c8 il re resterebbe chiuso. L’alfiere controlla b8 e c7, il pedone in a6 controlla b7.&quot;},&quot;altro&quot;:&quot;L’alfiere controlla le case scure c7 e b8. Il re deve avvicinarsi al pedone lungo le case chiare.&quot;,&quot;id&quot;:&quot;sc19-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo Rd7 il re passa da c6 e attacca il pedone dalla colonna b. Se il pedone corre in a7, il re arriva in b7 e lo prende in a7 o in a8. Con 1… Rd8, invece, il re finisce in c8 e resta chiuso, perché l’alfiere controlla b8 e c7 e il pedone in a6 controlla b7.",
     "t": "Muove il Nero e può pareggiare con una sola mossa. Quale?"
    },
    {
     "l": 3,
     "s": "1.&nbsp;Af4",
     "tito": "Sbarrare la strada",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/3k4/8/3K4/P7/4B3/8/8 w - -&quot;,&quot;sol&quot;:[&quot;e3f4&quot;],&quot;si&quot;:&quot;Il re nero non può più raggiungere a8.&quot;,&quot;no&quot;:{&quot;a4a5&quot;:&quot;Il re va in c8 e poi in b7 o b8, e la partita è patta.&quot;},&quot;altro&quot;:&quot;Non correre con il pedone. Pensa alle case di cui ha bisogno il re nero.&quot;,&quot;id&quot;:&quot;sc19-21&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in f4 controlla c7 e b8. Se il re nero va in c8, il re bianco entra in c6 e gli toglie anche b7. Il pedone arriva in a8.",
     "t": "L’alfiere è del colore sbagliato, ma il re nero non è ancora nell’angolo. Una sola mossa vince. Quale?"
    },
    {
     "l": 3,
     "s": "1… Cxc6 oppure 1… Cb7+",
     "tito": "Un pezzo per la patta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2kn4/8/2PK4/P7/8/4B3/8/8 b - - 0 1&quot;,&quot;sol&quot;:[&quot;d8c6&quot;,&quot;d8b7&quot;],&quot;si&quot;:&quot;Resta un finale con l’alfiere del colore sbagliato. È patta.&quot;,&quot;no&quot;:{&quot;c8b8&quot;:&quot;Il pedone avanza in c7 con scacco e vince.&quot;,&quot;d8e6&quot;:&quot;Il re bianco cattura il cavallo e conserva i due pedoni.&quot;},&quot;altro&quot;:&quot;Quale dei due pedoni bianchi è davvero pericoloso?&quot;,&quot;id&quot;:&quot;sc19-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo si sacrifica per eliminare il pedone c. Dopo 1… Cxc6 2. Rxc6 Rb8, oppure 1… Cb7+ 2. cxb7+ Rxb7, restano solo l’alfiere scuro e il pedone a, e il re nero è già vicino ad a8.",
     "t": "Il Bianco ha un alfiere e due pedoni contro un cavallo e sembra vincere. Trova il modo di salvare il Nero."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Re, alfiere e pedone vincono sempre contro il re solo.&quot;,0,&quot;Con il pedone di torre e l’alfiere del colore sbagliato può essere patta.&quot;],[&quot;Con un pedone sulla colonna c il colore dell’alfiere non rende patta il finale.&quot;,1,&quot;Il problema riguarda solo i pedoni di torre.&quot;],[&quot;Se il re che difende è lontano, anche con l’alfiere del colore sbagliato il pedone può promuovere.&quot;,1,&quot;Il re deve raggiungere l’angolo in tempo.&quot;],[&quot;Nel finale basta contare i punti per sapere chi vince.&quot;,0,&quot;Quattro punti in più, in questo paragrafo, non bastavano.&quot;]],&quot;id&quot;:&quot;sc19-23&quot;}\"></div>",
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
     "s": "11…&nbsp;De1#",
     "tito": "Il cavallo che scappa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnb1k2r/pp3pQp/4p3/qP6/3pN3/P7/1BP1PbPP/R2K1BNR b kq - 0 11&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;a5e1&quot;],&quot;si&quot;:&quot;Il cavallo in c3 era davvero l’unica difesa.&quot;,&quot;altro&quot;:&quot;Quale linea si è aperta?&quot;,&quot;id&quot;:&quot;sc19-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo ha aperto la diagonale. La donna arriva in e1, protetta dall’alfiere in f2, e il re non ha case.",
     "t": "Nella partita Fleissig–Schlechter il Bianco gioca 11. Cxe4 e salva il cavallo. Dai matto."
    },
    {
     "l": 2,
     "s": "a1, f1, g1, h1",
     "tito": "Il prezzo del matto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;Q7/pp1nkp1p/4p3/8/8/P1p5/K1q1PBPP/R4BNR w - - 0 21&quot;,&quot;sol&quot;:[&quot;a1&quot;,&quot;f1&quot;,&quot;g1&quot;,&quot;h1&quot;],&quot;si&quot;:&quot;Sedici punti rimasti sulla casa di partenza. Nella tabella contano, nella partita no.&quot;,&quot;aiuto&quot;:&quot;Guarda la prima traversa.&quot;,&quot;id&quot;:&quot;sc19-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha 33 punti, il Nero 19. Le due torri, l’alfiere e il cavallo valgono insieme 16 punti, ma non hanno mai mosso e non hanno potuto difendere il re.",
     "t": "È la posizione finale della partita. Il Bianco ha 14 punti in più ed è matto. Tocca i quattro pezzi bianchi, senza contare i pedoni, che non si sono mai mossi."
    },
    {
     "l": 1,
     "s": "31.&nbsp;Df8+ Txf8 32.&nbsp;Txf8#",
     "tito": "Due torri in fila",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;b1Rr3k/6pp/8/p4Q2/4pP2/1P5P/P1Pq2PK/8 b - -&quot;,&quot;prima&quot;:&quot;e4e3&quot;,&quot;linea&quot;:[&quot;f5f8&quot;,&quot;d8f8&quot;,&quot;c8f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna vale 10 punti, il matto vale la partita.&quot;,&quot;id&quot;:&quot;sc19-26&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si sacrifica in f8. La torre nera deve catturarla, e la torre bianca in c8 riprende in f8 e dà matto.",
     "t": "Il Nero minaccia guai seri. Dai matto in due mosse.",
     "tag": "Lichess mbPEI"
    },
    {
     "l": 2,
     "s": "18…&nbsp;Db5+ 19.&nbsp;Rc1 Db2#",
     "tito": "Se il re scappa in b1",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;Q7/pp1nkp1p/4p3/3q4/8/P1p1B3/2P1PnPP/RK3BNR b - - 2 18&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;d5b5&quot;,&quot;b1c1&quot;,&quot;b5b2&quot;],&quot;si&quot;:&quot;Il pedone in c3 protegge la donna in b2.&quot;,&quot;no&quot;:{&quot;d5d1&quot;:&quot;Il re va in a2 e il matto non è immediato.&quot;},&quot;id&quot;:&quot;sc19-27&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco in b5 e poi entra in b2, protetta dal pedone in c3. L’alfiere in f1 non può catturare in b5 perché il pedone in e2 gli chiude la diagonale.",
     "t": "Invece di catturare in f2 il Bianco gioca 18. Rb1. Dai matto in due mosse."
    },
    {
     "l": 2,
     "s": "20…&nbsp;Dxh2+ 21.&nbsp;Rxh2 Th4#",
     "tito": "Fuori dalla sua casa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;Q4bk1/p1p3pp/8/8/2P3rq/4B3/PP2nPPP/R4R1K w - -&quot;,&quot;prima&quot;:&quot;e3c5&quot;,&quot;linea&quot;:[&quot;h4h2&quot;,&quot;h1h2&quot;,&quot;g4h4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Cavallo e torre bastano, se il re non ha case.&quot;,&quot;id&quot;:&quot;sc19-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura in h2 e attira il re sulla colonna h. La torre arriva in h4 e dà matto, perché il cavallo in e2 controlla g1 e g3.",
     "t": "La donna bianca è lontana, in a8. Dai matto in due mosse.",
     "tag": "Lichess fyDBR"
    },
    {
     "l": 3,
     "s": "26…&nbsp;Dxf2+ 27.&nbsp;Txf2 Td1+ 28.&nbsp;Tf1 Ad4+ 29.&nbsp;Rh1 Txf1#",
     "tito": "Una traversa indifesa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r4Q/1p2kpp1/1q2pb1p/1p6/1P2B3/P7/2Pr1PPP/5RK1 w - -&quot;,&quot;prima&quot;:&quot;h8c8&quot;,&quot;linea&quot;:[&quot;b6f2&quot;,&quot;f1f2&quot;,&quot;d2d1&quot;,&quot;f2f1&quot;,&quot;f6d4&quot;,&quot;g1h1&quot;,&quot;d1f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il Nero ha dato la donna per la torre, e la prima traversa è rimasta senza difesa.&quot;,&quot;id&quot;:&quot;sc19-29&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si sacrifica in f2 per portare via la torre dalla prima traversa. Il Nero entra in d1, poi l’alfiere dà un altro scacco in d4 e la torre completa il matto in f1.",
     "t": "Il re bianco è chiuso dai suoi pedoni. Trova il matto più veloce.",
     "tag": "Lichess HdoOa"
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "26.&nbsp;Dg8#",
     "tito": "Se il re va in e8",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4k3/1b1q3Q/r5p1/p2p2B1/2pP4/2p1P3/PP4PP/6K1 w - - 4 26&quot;,&quot;sol&quot;:[&quot;h7g8&quot;],&quot;si&quot;:&quot;L’alfiere in g5 toglie al re le case e7 e d8.&quot;,&quot;no&quot;:{&quot;h7d7&quot;:&quot;Vince la donna, ma c’è il matto.&quot;},&quot;altro&quot;:&quot;La donna può arrivare sull’ottava traversa.&quot;,&quot;id&quot;:&quot;sc19-30&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco lungo l’ottava traversa. L’alfiere in g5 controlla d8 ed e7, la donna nera occupa d7 e il re non ha case.",
     "t": "Pillsbury–Marco, dopo 25… Re8. Dai matto."
    },
    {
     "l": 1,
     "s": "26.&nbsp;Dxg6#",
     "tito": "Se il re va in e6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/1b1q3Q/r3k1p1/p2p2B1/2pP4/2p1P3/PP4PP/6K1 w - - 4 26&quot;,&quot;sol&quot;:[&quot;h7g6&quot;],&quot;si&quot;:&quot;Il re è circondato dai suoi stessi pezzi e dalle case controllate.&quot;,&quot;no&quot;:{&quot;h7d7&quot;:&quot;Il re può riprendere la donna.&quot;},&quot;altro&quot;:&quot;C’è un ultimo pedone vicino al re.&quot;,&quot;id&quot;:&quot;sc19-31&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura il pedone in g6. Controlla la sesta traversa e le case f5, f7 ed e8, mentre l’alfiere in g5 guarda e7 e f6.",
     "t": "Pillsbury–Marco, dopo 25… Re6. Dai matto."
    },
    {
     "l": 2,
     "s": "24.&nbsp;Dh6#",
     "tito": "L’altra fuga",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5R2/1b1q2k1/r5p1/p2p2B1/2pP3Q/2p1P3/PP4PP/6K1 w - - 1 24&quot;,&quot;sol&quot;:[&quot;h4h6&quot;,&quot;h4h8&quot;],&quot;si&quot;:&quot;Donna, torre e alfiere collaborano. Anche in h8 la donna dà matto, perché la torre in f8 la protegge.&quot;,&quot;altro&quot;:&quot;La donna deve avvicinarsi al re restando protetta.&quot;,&quot;id&quot;:&quot;sc19-32&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna va in h6, protetta dall’alfiere in g5. La torre in f8 controlla f7 e g8. È matto anche 24. Dh8, con la donna protetta dalla torre.",
     "t": "Se il Nero, invece di prendere la seconda torre, gioca 23… Rg7, come dà matto il Bianco?"
    },
    {
     "l": 2,
     "s": "21. Dh8#",
     "tito": "Che cosa minaccia il Bianco?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r4rk1/1b1q1p2/p4Bp1/3p4/2pP3Q/2p1P3/PPB3PP/R5K1 w - -&quot;,&quot;sol&quot;:[&quot;h4h8&quot;],&quot;si&quot;:&quot;In h8 la donna è protetta dall’alfiere in f6.&quot;,&quot;no&quot;:{&quot;h4h7&quot;:&quot;Il re cattura la donna, che in h7 non è protetta.&quot;},&quot;altro&quot;:&quot;Quale casa vicina al re è protetta dall’alfiere?&quot;,&quot;id&quot;:&quot;sc19-33&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in f6 controlla g7 e protegge la casa h8. La donna entra in h8 e il re non può né catturarla né fuggire in f8, dove c’è la sua torre.",
     "t": "La variante 19… Axf6 20. Axf6. Se toccasse di nuovo al Bianco, con quale mossa darebbe matto?"
    },
    {
     "l": 1,
     "s": "36.&nbsp;Ta8+ Td8 37.&nbsp;Txd8#",
     "tito": "Lo schema di Pillsbury",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/R4pr1/7p/3Q4/8/6P1/5PKP/1B6 b - -&quot;,&quot;prima&quot;:&quot;d8d5&quot;,&quot;linea&quot;:[&quot;a7a8&quot;,&quot;d5d8&quot;,&quot;a8d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere controlla h7, la torre l’ottava traversa.&quot;,&quot;id&quot;:&quot;sc19-34&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre dà scacco in a8. La torre nera si mette in mezzo in d8 e viene catturata con matto. L’alfiere in b1 controlla h7, l’unica casa libera vicino al re.",
     "t": "Torre e alfiere. Dai matto in due mosse.",
     "tag": "Lichess qngYr"
    },
    {
     "l": 2,
     "s": "31…&nbsp;Cg3+ 32.&nbsp;hxg3 Th6#",
     "tito": "Aprire la colonna h",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/bq3p1p/p4pr1/5n2/5P2/P4Q2/1PP3PP/3R1R1K w - -&quot;,&quot;prima&quot;:&quot;f3b7&quot;,&quot;linea&quot;:[&quot;f5g3&quot;,&quot;h2g3&quot;,&quot;g6h6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone h ha dovuto lasciare la sua colonna.&quot;,&quot;id&quot;:&quot;sc19-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco in g3 e si fa catturare dal pedone h. La colonna h si apre e la torre dà matto in h6, mentre l’alfiere in a7 controlla g1.",
     "t": "Il Nero ha un alfiere sulla lunga diagonale. Dai matto in due mosse.",
     "tag": "Lichess ADJ42"
    },
    {
     "l": 2,
     "s": "Il pedone in e4",
     "tito": "Prova alla cieca",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;sol&quot;:[&quot;e4&quot;],&quot;si&quot;:&quot;Il cavallo in f6 attacca il pedone in e4. Hai giocato alla cieca per tre mosse.&quot;,&quot;per&quot;:{&quot;e2&quot;:&quot;Il pedone è partito da qui, ma con la prima mossa si è spostato.&quot;,&quot;c4&quot;:&quot;Qui c’è l’alfiere, non un pedone.&quot;,&quot;f2&quot;:&quot;Il cavallo in f6 non arriva in f2.&quot;,&quot;e5&quot;:&quot;In e5 c’è un pedone nero.&quot;},&quot;aiuto&quot;:&quot;Immagina il cavallo nero appena arrivato in f6 e segui la sua L.&quot;,&quot;id&quot;:&quot;sc19-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo nero arrivato in f6 controlla e4, g4, d5, h5 e altre case. In e4 c’è un pedone bianco che nessun pezzo ancora protegge.",
     "t": "Leggi 1. e4 e5 2. Cf3 Cc6 3. Ac4 Cf6 e gioca le mosse solo con la mente, come Pillsbury. La scacchiera resta ferma. Tocca la casa in cui si trova, alla fine, il pedone bianco attaccato."
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 1,
     "s": "e5",
     "tito": "Chi deve aprire il gioco?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqk2r/ppp2ppp/3p1n2/8/2B1P3/2B2N2/P4PPP/R2Q1RK1 b kq - 0 9&quot;,&quot;prima&quot;:&quot;e8g8&quot;,&quot;sol&quot;:[&quot;e4e5&quot;],&quot;si&quot;:&quot;Il cavallo in f6 deve muoversi e le linee si aprono per chi ha più pezzi in gioco.&quot;,&quot;altro&quot;:&quot;Quale pedone bianco può attaccare il cavallo in f6?&quot;,&quot;id&quot;:&quot;sc19-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Le linee aperte servono a chi ha i pezzi pronti a usarle. Il Bianco ha due alfieri e un cavallo già in gioco, mentre la torre, l’alfiere e il cavallo del lato di donna nero sono ancora fermi. La spinta attacca anche il cavallo in f6.",
     "t": "Nella partita di Hartlaub il Bianco è avanti nello sviluppo. Gioca la spinta di pedone che apre il centro e attacca un pezzo."
    },
    {
     "l": 1,
     "s": "21.&nbsp;Dh4#",
     "tito": "Il re in h6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rn3r2/pppq1p1p/3p3k/4n3/2BQ4/8/PB3P1P/6RK w - - 2 21&quot;,&quot;sol&quot;:[&quot;d4h4&quot;],&quot;si&quot;:&quot;La torre in g1 tiene chiusa la colonna g.&quot;,&quot;altro&quot;:&quot;La donna in d4 può spostarsi lungo la quarta traversa.&quot;,&quot;id&quot;:&quot;sc19-38&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco sulla colonna h. La torre in g1 controlla la colonna g e il pedone in h7 blocca la fuga.",
     "t": "Nella partita di Hartlaub, dopo lo scacco in g1, il Nero prova 20… Rh6. Dai matto."
    },
    {
     "l": 1,
     "s": "15.&nbsp;De6#",
     "tito": "Il re a spasso",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1b1r/ppp1knpp/5n2/8/8/1Q6/P4PPP/RN2R1K1 b - -&quot;,&quot;prima&quot;:&quot;e7d7&quot;,&quot;linea&quot;:[&quot;b3e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Sette punti in meno, e la partita è finita.&quot;,&quot;id&quot;:&quot;sc19-39&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna va in e6, protetta dalla torre in e1. Il re in d7 è chiuso dalla donna, dai pedoni e dai pezzi che non hanno ancora lavorato.",
     "t": "Dal gambetto danese. Il Bianco ha sette punti in meno, ma tocca a lui.",
     "tag": "Lichess DPRDG"
    },
    {
     "l": 3,
     "s": "17.&nbsp;Txg7+ Rh8 18.&nbsp;Tg8+ Rxg8 19.&nbsp;Tg1+ Dg5 20.&nbsp;Txg5#",
     "tito": "La donna in regalo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1q1rk1/ppp2ppp/3p4/8/2B5/3n4/PB3P1P/R5RK w - - 0 17&quot;,&quot;linea&quot;:[&quot;g1g7&quot;,&quot;g8h8&quot;,&quot;g7g8&quot;,&quot;h8g8&quot;,&quot;a1g1&quot;,&quot;d8g5&quot;,&quot;g1g5&quot;],&quot;si&quot;:&quot;Una donna e una torre per il matto. La seconda torre chiude il lavoro.&quot;,&quot;no&quot;:{&quot;c4d3&quot;:&quot;Riprendere il cavallo lascia al Nero il tempo di difendersi con il pedone in g6.&quot;},&quot;altro&quot;:&quot;Ogni mossa deve essere uno scacco.&quot;,&quot;id&quot;:&quot;sc19-40&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre prende in g7 con scacco. Dopo Rh8 si offre di nuovo in g8, scoprendo lo scacco dell’alfiere in b2. Il re la cattura e l’altra torre arriva sulla colonna g.",
     "t": "Hartlaub ha lasciato la donna in presa e supponiamo che il Nero la catturi con 16… Cxd3. Dai matto in quattro mosse."
    },
    {
     "l": 3,
     "s": "18…&nbsp;Dxc3+ 19.&nbsp;bxc3 Aa3#",
     "tito": "Contro il gambetto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/2p1b1pp/8/5p2/4B3/2P1qP1Q/rP1N3P/2KR3R w - -&quot;,&quot;prima&quot;:&quot;e4b1&quot;,&quot;linea&quot;:[&quot;e3c3&quot;,&quot;b2c3&quot;,&quot;e7a3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Anche chi si difende può sacrificare, se il re avversario è esposto.&quot;,&quot;id&quot;:&quot;sc19-41&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura in c3 e il pedone b deve riprenderla. Si apre la strada all’alfiere, che dà matto in a3, mentre la torre in a2 controlla la seconda traversa.",
     "t": "Questa volta chi ha accettato la sfida del gambetto danese colpisce per primo. Dai matto in due mosse.",
     "tag": "Lichess Wqv3Z"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Una torre chiusa in a8 può contare poco in un attacco dall’altra parte.&quot;,1,&quot;I punti misurano un valore medio, non quello del momento.&quot;],[&quot;Un gambetto vince sempre, se si attacca con coraggio.&quot;,0,&quot;Con una difesa precisa il materiale in più di solito si fa sentire.&quot;],[&quot;Chi ha accettato un gambetto può rendere un pedone per sviluppare i pezzi.&quot;,1,&quot;È spesso la difesa più semplice.&quot;],[&quot;Nella partita di Hartlaub tutte le mosse del Bianco erano corrette.&quot;,0,&quot;Alla mossa 16 il Nero stava meglio, e ha perso per due errori.&quot;]],&quot;id&quot;:&quot;sc19-42&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 2,
     "s": "10.&nbsp;Cxe5 Axd1 11.&nbsp;Axd7+ Dxd7 12.&nbsp;Cxd7",
     "tito": "Fai la somma",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkb1r/pp2pp1p/5np1/1Bp1n3/6b1/2PP1N2/PP4PP/RNBQK2R b KQkq -&quot;,&quot;prima&quot;:&quot;f6d7&quot;,&quot;linea&quot;:[&quot;f3e5&quot;,&quot;g4d1&quot;,&quot;b5d7&quot;,&quot;d8d7&quot;,&quot;e5d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;3 − 10 + 3 − 3 + 10 = 3. La donna è stata solo prestata.&quot;,&quot;id&quot;:&quot;sc19-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco prende un cavallo (+3), perde la donna (−10), prende un altro cavallo (+3), perde un alfiere (−3) e prende la donna (+10). La somma è 3 − 10 + 3 − 3 + 10 = 3, cioè un pezzo leggero guadagnato.",
     "t": "L’alfiere nero in g4 inchioda il cavallo alla donna, ma si può muoverlo lo stesso. Trova la sequenza e fai la somma dopo ogni cattura.",
     "tag": "Lichess KsxFO"
    },
    {
     "l": 1,
     "s": "35…&nbsp;Dxd1+ 36.&nbsp;Dxd1 Cf2+ 37.&nbsp;Rg1 Cxd1",
     "tito": "La donna per la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4N3/1k5p/pp4p1/5p2/4nP2/5Q2/3q2PP/4R2K w - -&quot;,&quot;prima&quot;:&quot;e1d1&quot;,&quot;linea&quot;:[&quot;d2d1&quot;,&quot;f3d1&quot;,&quot;e4f2&quot;,&quot;h1g1&quot;,&quot;f2d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il Nero ha dato una donna per una torre e una donna.&quot;,&quot;id&quot;:&quot;sc19-44&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura la torre e si fa riprendere. Ora il re e la donna bianchi sono alla distanza giusta, e il cavallo li attacca insieme da f2.",
     "t": "Due sacrifici in uno. Dai la donna e riprendila.",
     "tag": "Lichess l5YGl"
    },
    {
     "l": 2,
     "s": "29.&nbsp;Dxd8+ Dxd8 30.&nbsp;e7+",
     "tito": "Il pedone diventa minaccia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3k1/4q2p/p3Pnp1/1p3p2/1P2p3/P6P/B2Q1PP1/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;c8d8&quot;,&quot;linea&quot;:[&quot;d2d8&quot;,&quot;e7d8&quot;,&quot;e6e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Scacco di scoperta e donna attaccata, con un pedone solo.&quot;,&quot;id&quot;:&quot;sc19-45&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna prende la torre e si fa catturare. Poi il pedone avanza in e7, scopre lo scacco dell’alfiere in a2 e attacca la donna in d8.",
     "t": "Il pedone in e6 e l’alfiere in a2 sono sulla stessa diagonale del re. Usali.",
     "tag": "Lichess Ib9ZG"
    },
    {
     "l": 2,
     "s": "26.&nbsp;Txc5 Txc5 27.&nbsp;Cd7+ Re7 28.&nbsp;Cxc5",
     "tito": "Una torre in prestito",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rN3k2/p4ppp/4p3/2nr4/8/P5P1/2R2P1P/1R4K1 b - -&quot;,&quot;prima&quot;:&quot;g7g6&quot;,&quot;linea&quot;:[&quot;c2c5&quot;,&quot;d5c5&quot;,&quot;b8d7&quot;,&quot;f8e7&quot;,&quot;d7c5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il Bianco ha dato una torre per due pezzi, uno dei quali è una torre.&quot;,&quot;id&quot;:&quot;sc19-46&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura il cavallo e l’altra torre la riprende in c5. Il cavallo allora salta in d7 con scacco e attacca proprio la torre.",
     "t": "Dopo la prima cattura cerca un doppio attacco di cavallo.",
     "tag": "Lichess ngiWh"
    },
    {
     "l": 2,
     "s": "12.&nbsp;Ag5+ Rxg5 13.&nbsp;Cf7+ Rf6 14.&nbsp;Cxd8",
     "tito": "Il re al posto giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1q3r/pp2bkpp/2p5/4Nb2/3p4/8/PPP1QPPP/R1B1K2R b KQ -&quot;,&quot;prima&quot;:&quot;f7f6&quot;,&quot;linea&quot;:[&quot;c1g5&quot;,&quot;f6g5&quot;,&quot;e5f7&quot;,&quot;g5f6&quot;,&quot;f7d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Anche se il Nero riprenderà il cavallo, due pezzi leggeri per la donna sono un ottimo affare.&quot;,&quot;id&quot;:&quot;sc19-47&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si offre in g5 e il re deve prenderlo. Da f7 il cavallo attacca insieme il re e la donna.",
     "t": "Il re nero è già uscito. Attiralo su una casa ancora peggiore.",
     "tag": "Lichess 0ziau"
    },
    {
     "l": 2,
     "s": "18…&nbsp;Ag4 19.&nbsp;Dxg4 Cxg4",
     "tito": "La trappola nell’Evans",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2k2/1pp1q1p1/p2p1b1p/4n2Q/4P3/1B6/PB3PPP/1R3RK1 w - -&quot;,&quot;prima&quot;:&quot;b1d1&quot;,&quot;linea&quot;:[&quot;c8g4&quot;,&quot;h5g4&quot;,&quot;e5g4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Un alfiere per una donna.&quot;,&quot;id&quot;:&quot;sc19-48&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere attacca la donna in h5, che non ha case sicure. La donna può solo prenderlo, e il cavallo in e5 la cattura.",
     "t": "La donna bianca è avanzata da sola fino a h5. Trova la mossa che la vince.",
     "tag": "Lichess 8Dvqh"
    },
    {
     "l": 3,
     "s": "27.&nbsp;Txg6+ hxg6 28.&nbsp;Txg6+ Rf7 29.&nbsp;Dxf2+",
     "tito": "Togliere la torre dalla difesa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/ppp4p/3p2p1/3Ppq2/2Pn2R1/4Q1R1/PP3P1P/7K b - -&quot;,&quot;prima&quot;:&quot;f5f2&quot;,&quot;linea&quot;:[&quot;g4g6&quot;,&quot;h7g6&quot;,&quot;g3g6&quot;,&quot;g8f7&quot;,&quot;e3f2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re stesso ha chiuso la colonna f alla sua torre.&quot;,&quot;no&quot;:{&quot;e3f2&quot;:&quot;La torre in f8 riprende la donna.&quot;},&quot;id&quot;:&quot;sc19-49&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna bianca non può prendere subito in f2, perché la torre in f8 riprenderebbe. I due scacchi in g6 portano il re in f7, davanti alla sua torre. A quel punto la donna cattura in f2 con scacco e nessuno può riprenderla.",
     "t": "Le due donne si attaccano, ma quella nera è protetta dalla torre in f8. Togli quella protezione.",
     "tag": "Lichess HU2JN"
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "28.&nbsp;Df8+ Txf8 29.&nbsp;Txf8#",
     "tito": "La domanda decisiva",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r4k/5Qpp/3p4/p2Bp1q1/4Pn2/2N3Pb/PPP2R1P/6K1 b - -&quot;,&quot;prima&quot;:&quot;f4d5&quot;,&quot;linea&quot;:[&quot;f7f8&quot;,&quot;c8f8&quot;,&quot;f2f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo poteva aspettare. La domanda giusta ha trovato il matto.&quot;,&quot;no&quot;:{&quot;f7d5&quot;:&quot;Guadagni un cavallo, ma il Nero ha il tempo di dare scacco. Qui c’è un matto in due mosse.&quot;,&quot;c3d5&quot;:&quot;Guadagni un cavallo, ma qui c’è un matto in due mosse.&quot;,&quot;e4d5&quot;:&quot;Guadagni un cavallo, ma qui c’è un matto in due mosse.&quot;},&quot;id&quot;:&quot;sc19-50&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si sacrifica in f8 e la torre nera deve catturarla. La torre bianca riprende lungo la colonna f e dà matto, perché i pedoni in g7 e h7 chiudono il re.",
     "t": "Il cavallo in d5 si può prendere. Prima, però, chiediti quale minaccia concreta puoi creare subito. Trova la mossa migliore.",
     "tag": "Lichess 5PAy2"
    },
    {
     "l": 2,
     "s": "8.&nbsp;Dxb7 Db4+",
     "tito": "Il pedone di Morphy",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rn2kb1r/pQp1qppp/5n2/4p3/2B1P3/8/PPP2PPP/RNB1K2R b KQkq - 0 8&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e7b4&quot;],&quot;si&quot;:&quot;Scacco e offerta di cambio. Il Nero perde un pedone, ma non la torre.&quot;,&quot;altro&quot;:&quot;Cerca uno scacco che attacchi anche la donna bianca.&quot;,&quot;id&quot;:&quot;sc19-51&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera va in b4 con scacco e offre il cambio. Dopo Dxb4 Axb4+ il Bianco ha un pedone in più, ma l’attacco è finito.",
     "t": "Il Bianco ha preso il pedone in b7 e attacca la torre in a8. Trova la difesa migliore del Nero."
    },
    {
     "l": 1,
     "s": "24.&nbsp;h7#",
     "tito": "Un cavallo o la partita",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1nrk1/1pqb1p2/3pp1pP/6p1/1n1QP3/pPN2P2/P1P1N3/1K1R1B1R b - -&quot;,&quot;prima&quot;:&quot;d6d5&quot;,&quot;linea&quot;:[&quot;h6h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in b4 non serve più.&quot;,&quot;no&quot;:{&quot;d4b4&quot;:&quot;Un pezzo in più è un buon guadagno, ma qui c’è un matto in una mossa.&quot;},&quot;id&quot;:&quot;sc19-52&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone avanza in h7 ed è matto. La donna in d4 controlla la diagonale fino a h8 e la torre in h1 protegge il pedone.",
     "t": "Il cavallo nero in b4 si può prendere. C’è di meglio?",
     "tag": "Lichess 42kmQ"
    },
    {
     "l": 2,
     "s": "31…&nbsp;Cg3+ 32.&nbsp;Rg1 Tg2#",
     "tito": "Il pedone in a2",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;Q7/2p3pk/pp5p/8/4nPP1/5N1P/Pq2r3/3R1R1K w - -&quot;,&quot;prima&quot;:&quot;a8c8&quot;,&quot;linea&quot;:[&quot;e4g3&quot;,&quot;h1g1&quot;,&quot;e2g2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Donna, torre e cavallo erano già tutti al posto giusto.&quot;,&quot;no&quot;:{&quot;b2a2&quot;:&quot;Un pedone in più, e il re bianco ha il tempo di salvarsi.&quot;},&quot;id&quot;:&quot;sc19-53&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco in g3 e il re deve andare in g1. La torre entra in g2 protetta dalla donna in b2 e dà matto.",
     "t": "La donna nera può prendere un pedone in a2 o partecipare a qualcosa di più importante.",
     "tag": "Lichess 8Zp2o"
    },
    {
     "l": 3,
     "s": "22…&nbsp;Cf3+ 23.&nbsp;gxf3 Txe1+ 24.&nbsp;Rg2 fxg5",
     "tito": "La donna può aspettare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/p6p/1p1p1pp1/3Pnbq1/2P5/3BQ3/PBP2PPP/4R1K1 w - -&quot;,&quot;prima&quot;:&quot;e3g5&quot;,&quot;linea&quot;:[&quot;e5f3&quot;,&quot;g2f3&quot;,&quot;e8e1&quot;,&quot;g1g2&quot;,&quot;f6g5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Due scacchi prima della cattura valgono una torre.&quot;,&quot;no&quot;:{&quot;f6g5&quot;:&quot;Dopo questa cattura il Bianco prende il cavallo in e5, e il Nero ha ottenuto meno del possibile.&quot;},&quot;id&quot;:&quot;sc19-54&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna bianca in g5 è in presa, ma prima il cavallo dà scacco in f3. Il pedone lo cattura e la torre nera prende in e1, di nuovo con scacco. Solo allora il pedone cattura la donna, e il Nero ha guadagnato anche una torre.",
     "t": "Il pedone in f6 può prendere la donna. Ma il cavallo in e5 è attaccato, e il conto va fatto fino in fondo.",
     "tag": "Lichess utk4C"
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Se si può prendere un pedone gratis, conviene sempre farlo.&quot;,0,&quot;Può costare un tempo prezioso, o addirittura permettere all’avversario di difendersi.&quot;],[&quot;Prima di una cattura conviene cercare gli scacchi.&quot;,1,&quot;Uno scacco può portare al matto o preparare una cattura migliore.&quot;],[&quot;Se non si vede nessuna minaccia concreta, prendere il materiale è una scelta ragionevole.&quot;,1,&quot;Il materiale resta, l’iniziativa può svanire.&quot;],[&quot;Nella posizione dell’Opera la presa in b7 era un errore grave.&quot;,0,&quot;Dava un buon vantaggio. Morphy scelse un’altra strada, altrettanto valida.&quot;]],&quot;id&quot;:&quot;sc19-55&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc19.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Nove posizioni da partite giocate online. In ognuna bisogna dare qualcosa, un pezzo o la donna, per ottenere di più. Prima di muovere conta il materiale, poi cerca gli scacchi.",
    "es": [
     {
      "l": 1,
      "s": "18.&nbsp;Th8+ Cxh8 19.&nbsp;Dh7#",
      "tito": "Una torre per il matto",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/ppp2pp1/6n1/2bp4/4Q3/3P1N2/Pq1NK1PR/7R w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;h2h8&quot;,&quot;g6h8&quot;,&quot;e4h7&quot;],&quot;si&quot;:&quot;Il cavallo in g6 copriva la diagonale della donna verso h7.&quot;,&quot;id&quot;:&quot;sc19-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Il re in g8 ha intorno i suoi stessi pezzi. La torre dà scacco in h8, protetta dall’altra torre, e il cavallo deve catturarla. Così lascia la difesa di h7, dove la donna dà matto.",
      "t": "Il Nero ha più materiale, ma il suo re è quasi chiuso. Dai matto in due mosse.",
      "tag": "Lichess vMJnF"
     },
     {
      "l": 1,
      "s": "20.&nbsp;Txh7+ Rxh7 21.&nbsp;Dh5#",
      "tito": "La colonna si apre",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2r1k/pp4pp/1q3p2/7R/3n3B/1B6/P3QPPP/2R3K1 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;h5h7&quot;,&quot;h8h7&quot;,&quot;e2h5&quot;],&quot;si&quot;:&quot;L’alfiere in b3 non ha mosso, ma senza di lui il re scapperebbe in g8.&quot;,&quot;id&quot;:&quot;sc19-57&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre prende il pedone in h7 e il re deve riprendere, perché non ha altre case. Sulla colonna aperta arriva la donna. L’alfiere in b3 controlla g8 e il pedone in g7 blocca il re.",
      "t": "Dai matto in due mosse.",
      "tag": "Lichess ALxT4"
     },
     {
      "l": 1,
      "s": "24.&nbsp;Txg6+ hxg6 25.&nbsp;Dxg6#",
      "tito": "L’alfiere tiene il re",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4rrk1/p6p/1p3Bp1/2pp1Q2/8/5P2/q3PK1P/5BR1 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;g1g6&quot;,&quot;h7g6&quot;,&quot;f5g6&quot;],&quot;si&quot;:&quot;Le case intorno al re sono tutte controllate dalla donna e dall’alfiere.&quot;,&quot;id&quot;:&quot;sc19-58&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre cattura in g6 con scacco. Il pedone h deve riprendere e la donna entra in g6. L’alfiere in f6 controlla g7 e h8, la donna controlla f7 e h7.",
      "t": "Il Bianco ha meno materiale. Dai matto in due mosse.",
      "tag": "Lichess ZJhXr"
     },
     {
      "l": 2,
      "s": "10.&nbsp;Axf7+ Rxf7 11.&nbsp;Cg5+ Rg8 12.&nbsp;Cxe4",
      "tito": "Un alfiere per la donna",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb1r1k1/ppp2ppp/5n2/2b5/4q3/1B3N2/PPP1QPPP/RNB1K2R w KQ -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;b3f7&quot;,&quot;g8f7&quot;,&quot;f3g5&quot;,&quot;f7g8&quot;,&quot;g5e4&quot;],&quot;si&quot;:&quot;Senza il re in f7 il salto in g5 non avrebbe dato scacco.&quot;,&quot;no&quot;:{&quot;e2e4&quot;:&quot;La donna in e4 è protetta. Dopo la ripresa il materiale resta pari.&quot;},&quot;id&quot;:&quot;sc19-59&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere si sacrifica in f7 e il re lo cattura. Il cavallo dà scacco in g5 e attacca anche la donna in e4, che il Nero perde.",
      "t": "La donna nera in e4 sembra protetta. Trova come vincerla.",
      "tag": "Lichess cEpOQ"
     },
     {
      "l": 2,
      "s": "10…&nbsp;Ta4 11.&nbsp;Dxa4+ Cxa4",
      "tito": "Tre pedoni di troppo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3qkb1r/Q4ppp/4pn2/2np1b2/2r5/5NP1/PP1PPPBP/RNB2RK1 b k -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;c4a4&quot;,&quot;a7a4&quot;,&quot;c5a4&quot;],&quot;si&quot;:&quot;Una torre per una donna. I pedoni presi in precedenza non bastano a ripagarla.&quot;,&quot;id&quot;:&quot;sc19-60&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre va in a4 e attacca la donna. Le case della colonna a, della settima traversa e delle diagonali sono controllate, e la donna può solo catturare la torre. Il cavallo in c5 la riprende.",
      "t": "La donna bianca ha mangiato tutto fino ad a7. Trova la mossa che la vince.",
      "tag": "Lichess 0pWlP"
     },
     {
      "l": 2,
      "s": "9…&nbsp;Ag7 10.&nbsp;Dxg7 Dxg7",
      "tito": "In fondo all’angolo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb2b1Q/pppkq2p/3p1np1/8/4PP2/3B4/PPPP2PP/RNB2RK1 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;f8g7&quot;,&quot;h8g7&quot;,&quot;e7g7&quot;],&quot;si&quot;:&quot;La donna in h8 non aveva una strada per tornare.&quot;,&quot;id&quot;:&quot;sc19-61&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere si sposta in g7 e attacca la donna. Le case f8, g8 e h7 sono controllate dalla donna e dal cavallo neri. La donna bianca può solo prendere l’alfiere e viene catturata.",
      "t": "La donna bianca ha preso una torre in h8. Il Nero vuole qualcosa in cambio.",
      "tag": "Lichess D43K4"
     },
     {
      "l": 3,
      "s": "22.&nbsp;Txh7+ Rxh7 23.&nbsp;Th1+ Ah6 24.&nbsp;Txh6#",
      "tito": "Il matto di Pillsbury",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r1k/1p2p1bp/1q1p2p1/6P1/8/5P2/BBPn4/2KR3R w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;h1h7&quot;,&quot;h8h7&quot;,&quot;d1h1&quot;,&quot;g7h6&quot;,&quot;h1h6&quot;],&quot;si&quot;:&quot;I due alfieri, da lontano, hanno chiuso tutte le case di fuga.&quot;,&quot;id&quot;:&quot;sc19-62&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre si sacrifica in h7 e attira il re sulla colonna h. L’altra torre dà scacco e l’alfiere nero può solo coprire in h6. La torre lo cattura, protetta dal pedone in g5. I due alfieri bianchi controllano g7, h8 e g8.",
      "t": "Il Nero ha appena catturato la donna. Dai matto in tre mosse.",
      "tag": "Lichess 2LKKr"
     },
     {
      "l": 3,
      "s": "19.&nbsp;Dh7+ Rf8 20.&nbsp;Dh8+ Cxh8 21.&nbsp;Txh8#",
      "tito": "La donna nell’angolo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1r1k1/1p2qpp1/p5n1/2pp2PQ/5P2/P2P2P1/1P2B3/R1B1K2R w KQ -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;h5h7&quot;,&quot;g8f8&quot;,&quot;h7h8&quot;,&quot;g6h8&quot;,&quot;h1h8&quot;],&quot;si&quot;:&quot;Il cavallo in g6 è stato costretto a lasciare la strada alla torre.&quot;,&quot;id&quot;:&quot;sc19-63&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna dà scacco in h7, poi si offre in h8. Il cavallo deve catturarla e la torre riprende sull’ottava traversa. Il re in f8 è circondato dai suoi pezzi.",
      "t": "La colonna h è aperta. Dai matto in tre mosse.",
      "tag": "Lichess SVnUq"
     },
     {
      "l": 3,
      "s": "25.&nbsp;Dxh7+ Rxh7 26.&nbsp;Th4+ Rg8 27.&nbsp;Th8#",
      "tito": "Prima della promozione",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/pp3pBp/4nPp1/3qp3/4R2Q/3p4/PP3R1P/6K1 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;h4h7&quot;,&quot;g8h7&quot;,&quot;e4h4&quot;,&quot;h7g8&quot;,&quot;h4h8&quot;],&quot;si&quot;:&quot;Il matto arriva prima della promozione.&quot;,&quot;id&quot;:&quot;sc19-64&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna attira il re in h7. La torre arriva in h4 con scacco e scende in h8, dove l’alfiere in g7 la protegge. Il pedone in f6 protegge l’alfiere, quindi il re non può prendere nulla.",
      "t": "Il pedone nero in d3 sta per avanzare. Il Bianco deve fare in fretta. Dai matto in tre mosse.",
      "tag": "Lichess KBsn5"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: dare per avere",
  "gruppi": [
   {
    "istr": "Venti posizioni in cui si deve dare materiale. In alcune si arriva al matto, in altre a un guadagno più grande. Calcola fino all’ultima cattura prima di muovere.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/pp1qR2p/2p2QpB/8/2P5/5P1N/P4nPP/7K w - -&quot;,&quot;prima&quot;:&quot;h3f2&quot;,&quot;linea&quot;:[&quot;d7d1&quot;,&quot;f2d1&quot;,&quot;d8d1&quot;,&quot;e7e1&quot;,&quot;d1e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Matto. A un certo punto avevi 16 punti in meno, e non è servito a niente contarli.&quot;,&quot;id&quot;:&quot;li-EyxVq&quot;,&quot;tit&quot;:&quot;Lichess EyxVq · difficoltà 504&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2k2/p4p2/1p3p2/8/6Q1/1P2P3/P2p1PPP/2qR2K1 w - -&quot;,&quot;prima&quot;:&quot;g4e2&quot;,&quot;linea&quot;:[&quot;c1d1&quot;,&quot;e2d1&quot;,&quot;c8c1&quot;,&quot;g1f1&quot;,&quot;c1d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il conto finale è di 5 punti guadagnati.&quot;,&quot;id&quot;:&quot;li-pSgxo&quot;,&quot;tit&quot;:&quot;Lichess pSgxo · difficoltà 668&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/pbppbpp1/1pn1p2p/8/2PPN3/3QPN2/PPB2PPP/R3K2R b KQ -&quot;,&quot;prima&quot;:&quot;c6b4&quot;,&quot;linea&quot;:[&quot;e4f6&quot;,&quot;g7f6&quot;,&quot;d3h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Matto. A un certo punto avevi 3 punti in meno, e non è servito a niente contarli.&quot;,&quot;id&quot;:&quot;li-NFQfl&quot;,&quot;tit&quot;:&quot;Lichess NFQfl · difficoltà 872&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2krr3/ppp2pp1/2n2q1p/2b5/Q7/2PbPNP1/PP1N1PBP/2KR3R w - -&quot;,&quot;prima&quot;:&quot;a4f4&quot;,&quot;linea&quot;:[&quot;f6c3&quot;,&quot;b2c3&quot;,&quot;c5a3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Matto. A un certo punto avevi 10 punti in meno, e non è servito a niente contarli.&quot;,&quot;id&quot;:&quot;li-6JVtY&quot;,&quot;tit&quot;:&quot;Lichess 6JVtY · difficoltà 1136&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p1k1r1bR/qpp1p1P1/3pPp2/3P1P2/2P1K3/PP2N3/7R b - -&quot;,&quot;prima&quot;:&quot;a6a2&quot;,&quot;linea&quot;:[&quot;h7g7&quot;,&quot;e7g7&quot;,&quot;h1h7&quot;,&quot;g7h7&quot;,&quot;g6h7&quot;,&quot;a2a6&quot;,&quot;h7h8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il conto finale è di 7 punti guadagnati.&quot;,&quot;id&quot;:&quot;li-H4OmC&quot;,&quot;tit&quot;:&quot;Lichess H4OmC · difficoltà 1267&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/1b3p1p/1R3Qp1/2p5/2B4P/1PP5/1P1K1P2/q3n3 b - -&quot;,&quot;prima&quot;:&quot;b7e4&quot;,&quot;linea&quot;:[&quot;c4f7&quot;,&quot;f8f7&quot;,&quot;b6b8&quot;,&quot;f7f8&quot;,&quot;b8f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Matto. A un certo punto avevi 4 punti in meno, e non è servito a niente contarli.&quot;,&quot;id&quot;:&quot;li-q8z84&quot;,&quot;tit&quot;:&quot;Lichess q8z84 · difficoltà 1289&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4kp1p/5p1Q/1q2bP2/4N3/5P1P/6P1/1rR4K w - -&quot;,&quot;prima&quot;:&quot;h6d2&quot;,&quot;linea&quot;:[&quot;b5f1&quot;,&quot;c1f1&quot;,&quot;b1f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Matto. A un certo punto avevi 11 punti in meno, e non è servito a niente contarli.&quot;,&quot;id&quot;:&quot;li-t39Rq&quot;,&quot;tit&quot;:&quot;Lichess t39Rq · difficoltà 1405&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/1pp4p/3p2p1/p2Pp1qn/2P1Q3/PP4PP/1B3P1K/R4R2 w - -&quot;,&quot;prima&quot;:&quot;b2c1&quot;,&quot;linea&quot;:[&quot;f8f2&quot;,&quot;f1f2&quot;,&quot;g5g3&quot;,&quot;h2h1&quot;,&quot;g3f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il conto finale è di 2 punti guadagnati.&quot;,&quot;id&quot;:&quot;li-oi1oI&quot;,&quot;tit&quot;:&quot;Lichess oi1oI · difficoltà 1440&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r1k/pp5p/5qp1/3QN2P/3P4/8/PPP2r2/2K3RR w - -&quot;,&quot;prima&quot;:&quot;h5g6&quot;,&quot;linea&quot;:[&quot;f6f4&quot;,&quot;c1b1&quot;,&quot;f2f1&quot;,&quot;g1f1&quot;,&quot;f4f1&quot;,&quot;h1f1&quot;,&quot;f8f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Matto. A un certo punto avevi 15 punti in meno, e non è servito a niente contarli.&quot;,&quot;id&quot;:&quot;li-obZOo&quot;,&quot;tit&quot;:&quot;Lichess obZOo · difficoltà 1512&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3rr1k1/pp3ppp/8/3p2n1/3Q4/1P3PPq/PN1RP1KP/2R5 w - -&quot;,&quot;prima&quot;:&quot;g2g1&quot;,&quot;linea&quot;:[&quot;e8e2&quot;,&quot;d2e2&quot;,&quot;g5f3&quot;,&quot;g1h1&quot;,&quot;f3d4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il conto finale è di 7 punti guadagnati.&quot;,&quot;id&quot;:&quot;li-cEE4F&quot;,&quot;tit&quot;:&quot;Lichess cEE4F · difficoltà 1548&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r7/pp1b1k1r/2p1pPp1/2PpQ3/3P2qb/2NB2PR/PP3PK1/R7 w - -&quot;,&quot;prima&quot;:&quot;d3e2&quot;,&quot;linea&quot;:[&quot;g4h3&quot;,&quot;g2h3&quot;,&quot;h4f6&quot;,&quot;h3g2&quot;,&quot;f6e5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il conto finale è di 6 punti guadagnati.&quot;,&quot;id&quot;:&quot;li-mjUPO&quot;,&quot;tit&quot;:&quot;Lichess mjUPO · difficoltà 1600&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k3r2/rbQ1b1p1/p2pP2p/1p1Bp3/6q1/2R5/PPP3PP/1K1R4 b - -&quot;,&quot;prima&quot;:&quot;b8a8&quot;,&quot;linea&quot;:[&quot;c7c8&quot;,&quot;f8c8&quot;,&quot;c3c8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Matto. A un certo punto avevi 13 punti in meno, e non è servito a niente contarli.&quot;,&quot;id&quot;:&quot;li-XcNtv&quot;,&quot;tit&quot;:&quot;Lichess XcNtv · difficoltà 1612&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5qk1/4p3/p5N1/1p1b1r1p/3P4/3Q3R/PP3bP1/7K b - -&quot;,&quot;prima&quot;:&quot;f8f7&quot;,&quot;linea&quot;:[&quot;d3f5&quot;,&quot;f7f5&quot;,&quot;g6e7&quot;,&quot;g8f7&quot;,&quot;e7f5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il conto finale è di 6 punti guadagnati.&quot;,&quot;id&quot;:&quot;li-DDQ60&quot;,&quot;tit&quot;:&quot;Lichess DDQ60 · difficoltà 1634&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k1nr/ppp2ppp/3pn3/6q1/4P1B1/2N3Q1/PPP3PP/R4RK1 b kq -&quot;,&quot;prima&quot;:&quot;h7h5&quot;,&quot;linea&quot;:[&quot;g4e6&quot;,&quot;g5g3&quot;,&quot;e6f7&quot;,&quot;e8d7&quot;,&quot;h2g3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il conto finale è di 4 punti guadagnati.&quot;,&quot;id&quot;:&quot;li-CSLNA&quot;,&quot;tit&quot;:&quot;Lichess CSLNA · difficoltà 1680&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/pp2rp1p/2p3pB/2b5/3q4/1P3Q2/P5PP/4RR1K b - -&quot;,&quot;prima&quot;:&quot;a8e8&quot;,&quot;linea&quot;:[&quot;f3f7&quot;,&quot;e7f7&quot;,&quot;e1e8&quot;,&quot;c5f8&quot;,&quot;e8f8&quot;,&quot;f7f8&quot;,&quot;f1f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Matto. A un certo punto avevi 11 punti in meno, e non è servito a niente contarli.&quot;,&quot;id&quot;:&quot;li-RSBJh&quot;,&quot;tit&quot;:&quot;Lichess RSBJh · difficoltà 1715&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/1p4pp/p4q2/3p4/PPp1pP2/8/2P1Q1PP/3RR1K1 b kq -&quot;,&quot;prima&quot;:&quot;a8d8&quot;,&quot;linea&quot;:[&quot;d1d5&quot;,&quot;d8d5&quot;,&quot;e2e4&quot;,&quot;e8d7&quot;,&quot;e4d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il conto finale è di 2 punti guadagnati.&quot;,&quot;id&quot;:&quot;li-KKi0B&quot;,&quot;tit&quot;:&quot;Lichess KKi0B · difficoltà 1721&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1R6/p4p1p/r2p2pk/5p2/3P4/2P1Pq2/P1QK4/6R1 w - -&quot;,&quot;prima&quot;:&quot;b8b1&quot;,&quot;linea&quot;:[&quot;a6a2&quot;,&quot;c2a2&quot;,&quot;f3f2&quot;,&quot;d2d3&quot;,&quot;f2a2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il conto finale è di 6 punti guadagnati.&quot;,&quot;id&quot;:&quot;li-RG6TD&quot;,&quot;tit&quot;:&quot;Lichess RG6TD · difficoltà 1772&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1rr3k1/6nR/3pp1p1/6P1/qp2P3/P4P2/1PPQ4/1K5R w - -&quot;,&quot;prima&quot;:&quot;d2d6&quot;,&quot;linea&quot;:[&quot;a4c2&quot;,&quot;b1a1&quot;,&quot;c2c1&quot;,&quot;h1c1&quot;,&quot;c8c1&quot;,&quot;a1a2&quot;,&quot;b4b3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Matto. A un certo punto avevi 9 punti in meno, e non è servito a niente contarli.&quot;,&quot;id&quot;:&quot;li-abuaP&quot;,&quot;tit&quot;:&quot;Lichess abuaP · difficoltà 1799&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/1pp3p1/p4n1p/2bpn3/P7/2PP2NP/1P3PP1/R1BQR1K1 w - -&quot;,&quot;prima&quot;:&quot;e1e5&quot;,&quot;linea&quot;:[&quot;c5f2&quot;,&quot;g1f2&quot;,&quot;f6g4&quot;,&quot;f2g1&quot;,&quot;g4e5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il conto finale è di 3 punti guadagnati.&quot;,&quot;id&quot;:&quot;li-4rjrg&quot;,&quot;tit&quot;:&quot;Lichess 4rjrg · difficoltà 1828&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/pbp3pp/1pn2b2/3q3r/3P4/2BQ1NP1/P4PBP/3RR1K1 w - -&quot;,&quot;prima&quot;:&quot;f3e5&quot;,&quot;linea&quot;:[&quot;d5g2&quot;,&quot;g1g2&quot;,&quot;c6e5&quot;,&quot;d3e4&quot;,&quot;b7e4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il conto finale è di 6 punti guadagnati.&quot;,&quot;id&quot;:&quot;li-CoiQA&quot;,&quot;tit&quot;:&quot;Lichess CoiQA · difficoltà 1900&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Cerca prima gli scacchi e le catture, anche quelle che sembrano perdere un pezzo.&quot;},&quot;id&quot;:&quot;sc19-65&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
