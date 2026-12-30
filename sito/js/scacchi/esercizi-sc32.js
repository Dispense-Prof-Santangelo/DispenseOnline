/* SCACCHI, CAPITOLO 32 — testi originali. File generato da SCACCHI/generatori/cap32.py: non modificare a mano. */
LIBRO.capitoli.sc32.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "1.&nbsp;d5",
     "tito": "Chiudi il centro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1rk1/ppp2pbp/2np1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1 w - -&quot;,&quot;sol&quot;:[&quot;d4d5&quot;],&quot;no&quot;:{&quot;d4e5&quot;:&quot;Il cambio apre la colonna d. Il centro diventa più aperto, non più chiuso.&quot;},&quot;si&quot;:&quot;Il cavallo deve spostarsi e i pedoni centrali sono bloccati. Per aprire il gioco serviranno i pedoni di fianco.&quot;,&quot;altro&quot;:&quot;Quale pedone centrale può passare accanto a quello avversario?&quot;,&quot;id&quot;:&quot;sc32-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone avanza e scaccia il cavallo in c6. I pedoni in e4 e d5 restano fermi davanti a quelli in e5 e d6. Nessuno dei quattro può avanzare né catturare, e il centro è chiuso.",
     "t": "Fra d4 ed e5 c’è tensione. Trova la mossa di pedone che chiude il centro e guadagna un tempo."
    },
    {
     "l": 1,
     "s": "d5, e4, d6, e5",
     "tito": "Pedoni fermi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - -&quot;,&quot;sol&quot;:[&quot;d5&quot;,&quot;e4&quot;,&quot;d6&quot;,&quot;e5&quot;],&quot;si&quot;:&quot;Ogni pedone ha davanti un pedone avversario.&quot;,&quot;aiuto&quot;:&quot;Cerca le coppie di pedoni uno di fronte all’altro sulle colonne d ed e.&quot;,&quot;id&quot;:&quot;sc32-2&quot;}\"></div>",
     "nr": 1,
     "t": "Tocca le case dei quattro pedoni centrali che si bloccano a vicenda."
    },
    {
     "l": 2,
     "s": "1…&nbsp;f5",
     "tito": "Attaccare sul lato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bq1rk1/pppnnpbp/3p2p1/3Pp3/2P1P3/2NN4/PP2BPPP/R1BQ1RK1 b - -&quot;,&quot;sol&quot;:[&quot;f7f5&quot;],&quot;no&quot;:{&quot;g6g5&quot;:&quot;Guadagna spazio, ma non attacca nessun pedone bianco.&quot;,&quot;h7h5&quot;:&quot;Guadagna spazio, ma non attacca nessun pedone bianco.&quot;},&quot;si&quot;:&quot;Con il centro bloccato nessuno può disturbare l’attacco aprendo linee in mezzo.&quot;,&quot;altro&quot;:&quot;Da quale casa un pedone nero può attaccare e4?&quot;,&quot;id&quot;:&quot;sc32-3&quot;}\"></div>",
     "nr": 1,
     "sv": "I pedoni centrali sono bloccati, quindi il Bianco non può rispondere aprendo il gioco in mezzo. Il Nero spinge il pedone f, attacca e4 e guadagna spazio vicino al re avversario.",
     "t": "Il centro è chiuso e il Nero può attaccare sul lato di re. Gioca la spinta che colpisce subito il pedone in e4."
    },
    {
     "l": 1,
     "s": "9…&nbsp;d3+ 10.&nbsp;Rh1 dxe2",
     "tito": "Un passo e tutto si apre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k1nr/ppp3pp/3q1p2/2bPn1N1/2Bp4/8/PPP1QPPP/RNB2RK1 w kq -&quot;,&quot;prima&quot;:&quot;f2f4&quot;,&quot;linea&quot;:[&quot;d4d3&quot;,&quot;g1h1&quot;,&quot;d3e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc32-4&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d4 chiudeva la diagonale dell’alfiere in c5. Avanzando in d3 dà scacco di scoperta al re in g1 e attacca la donna in e2. Il re deve muoversi e il pedone cattura la donna.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess 4G6jO"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La strategia si occupa dei colpi di poche mosse.&quot;,0,&quot;Quella è la tattica. La strategia sceglie gli obiettivi a lungo termine.&quot;],[&quot;Con il centro aperto gli alfieri e le torri hanno di solito più case.&quot;,1,&quot;Le linee non sono sbarrate dai pedoni.&quot;],[&quot;Il tipo di centro resta lo stesso per tutta la partita.&quot;,0,&quot;Una cattura o una spinta possono cambiarlo.&quot;],[&quot;Con il centro aperto la sicurezza del re è più importante.&quot;,1,&quot;I pezzi avversari lo raggiungono in fretta.&quot;]],&quot;id&quot;:&quot;sc32-5&quot;}\"></div>",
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
     "s": "c4, d4, c5, d5",
     "tito": "Chi può catturare chi?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -&quot;,&quot;sol&quot;:[&quot;c4&quot;,&quot;d4&quot;,&quot;c5&quot;,&quot;d5&quot;],&quot;si&quot;:&quot;Due tensioni nello stesso momento. Una sola cattura cambia tutta la struttura.&quot;,&quot;aiuto&quot;:&quot;I pedoni catturano in diagonale. Ce ne sono due bianchi e due neri.&quot;,&quot;id&quot;:&quot;sc32-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone c4 può prendere d5 e viceversa, il pedone d4 può prendere c5 e viceversa.",
     "t": "Fra questi pedoni c’è una doppia tensione. Tocca le case dei quattro pedoni che possono catturare o essere catturati da un altro pedone."
    },
    {
     "l": 1,
     "s": "cxd5 e dxc5",
     "tito": "Le catture del Bianco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -&quot;,&quot;sol&quot;:[&quot;c4d5&quot;,&quot;d4c5&quot;],&quot;si&quot;:&quot;Una per ciascun pedone in tensione.&quot;,&quot;altro&quot;:&quot;Cerca soltanto le catture dei pedoni.&quot;,&quot;id&quot;:&quot;sc32-7&quot;}\"></div>",
     "nr": 1,
     "t": "Gioca tutte le mosse con cui un pedone bianco può sciogliere la tensione catturando."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Axc4",
     "tito": "Perché aspettare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pppnbppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/2RQKB1R b K -&quot;,&quot;prima&quot;:&quot;d5c4&quot;,&quot;sol&quot;:[&quot;f1c4&quot;],&quot;si&quot;:&quot;Una sola mossa per riprendere e sviluppare l’alfiere. Per questo si aspetta volentieri che sia l’altro a catturare.&quot;,&quot;altro&quot;:&quot;Quale pezzo non ancora mosso può riprendere in c4?&quot;,&quot;id&quot;:&quot;sc32-8&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere va da f1 a c4 in una mossa sola. Se il Bianco lo avesse già portato in d3, avrebbe dovuto muoverlo una seconda volta per riprendere. Mantenendo la tensione ha risparmiato un tempo.",
     "t": "Il Bianco ha aspettato con la torre in c1 e ora il Nero ha sciolto la tensione. Riprendi il pedone e incassa il tempo risparmiato."
    },
    {
     "l": 2,
     "s": "c5",
     "tito": "Colpire la base",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - -&quot;,&quot;sol&quot;:[&quot;c5&quot;],&quot;si&quot;:&quot;Il pedone in d6 regge quello in e5.&quot;,&quot;aiuto&quot;:&quot;Trova il pedone che sostiene e5, poi la casa da cui un pedone bianco lo attacca.&quot;,&quot;id&quot;:&quot;sc32-9&quot;}\"></div>",
     "nr": 1,
     "sv": "La catena nera è formata dai pedoni in e5 e d6, sostenuti da c7. Il pedone bianco in c4 può arrivare in c5 e attaccare d6.",
     "t": "In quale casa deve arrivare un pedone bianco per attaccare la base della catena nera?"
    },
    {
     "l": 1,
     "s": "27.&nbsp;dxe6 Rxg6 28.&nbsp;Txd6",
     "tito": "Una cattura e una colonna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r2r/pp3qk1/3bQpB1/3Pp1p1/8/4R1B1/PP3PP1/3R2K1 b - -&quot;,&quot;prima&quot;:&quot;f7e6&quot;,&quot;linea&quot;:[&quot;d5e6&quot;,&quot;g7g6&quot;,&quot;d1d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc32-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone d5 cattura la donna in e6 e, lasciando la colonna d, apre la strada alla torre in d1. Il Nero si consola con l’alfiere in g6, ma l’alfiere in d6 cade.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess 7Y1Pc"
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Mantenere la tensione significa non fare nulla.&quot;,0,&quot;Si fanno mosse utili e si lascia all’altro la decisione.&quot;],[&quot;Se uno dei due pedoni avanza, la tensione fra loro finisce.&quot;,1,&quot;Non si trovano più in diagonale e non possono catturarsi.&quot;],[&quot;Una catena si attacca di preferenza alla base.&quot;,1,&quot;I pedoni davanti dipendono da quello più arretrato.&quot;],[&quot;In tensione può trovarsi soltanto un pedone per parte.&quot;,0,&quot;Possono esserci due tensioni insieme, come fra c4, d4 e c5, d5.&quot;]],&quot;id&quot;:&quot;sc32-11&quot;}\"></div>",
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
     "s": "7.&nbsp;d5 (anche 7.&nbsp;e5)",
     "tito": "Far partire i pedoni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk2r/pppp1ppp/1bn2n2/8/2BPP3/5N2/PP3PPP/RNBQK2R w KQkq -&quot;,&quot;sol&quot;:[&quot;d4d5&quot;,&quot;e4e5&quot;],&quot;si&quot;:&quot;Il cavallo deve spostarsi e l’altro pedone è pronto a seguire.&quot;,&quot;altro&quot;:&quot;Cerca una spinta dei pedoni in d4 o in e4.&quot;,&quot;id&quot;:&quot;sc32-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Le due spinte sono buone. Entrambe attaccano un cavallo e il Nero deve ritirarlo.",
     "t": "Il Nero ha ritirato l’alfiere in b6. Spingi un pedone centrale in modo da attaccare un pezzo."
    },
    {
     "l": 2,
     "s": "6…&nbsp;Ab4+",
     "tito": "Prima che partano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bqk2r/pppp1ppp/2n2n2/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq -&quot;,&quot;sol&quot;:[&quot;c5b4&quot;],&quot;si&quot;:&quot;È scacco, quindi il Bianco deve rispondere subito.&quot;,&quot;no&quot;:{&quot;c5b6&quot;:&quot;L’alfiere è salvo, ma il Bianco può spingere in d5 o in e5.&quot;,&quot;c5e7&quot;:&quot;L’alfiere è salvo, ma il Bianco può spingere in e5 e poi in d5.&quot;},&quot;altro&quot;:&quot;Cerca una mossa dell’alfiere che obblighi il Bianco a rispondere.&quot;,&quot;id&quot;:&quot;sc32-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco salva l’alfiere senza perdere tempo. Dopo il cambio degli alfieri il Nero spinge in d5 e ferma il centro. Con altre ritirate il Bianco avrebbe la mossa e i pedoni partirebbero subito.",
     "t": "L’alfiere in c5 è attaccato dal pedone. Trova la mossa che lo salva senza lasciare al Bianco il tempo di avanzare."
    },
    {
     "l": 2,
     "s": "12.&nbsp;e5 dxe5 13.&nbsp;dxe5 De7 14.&nbsp;exf6",
     "tito": "Un pezzo dopo l’altro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qk1nr/pppb1pbp/3p4/8/3PPQ2/1BP5/PP4PP/RN3RK1 b kq -&quot;,&quot;prima&quot;:&quot;g7f6&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;d6e5&quot;,&quot;d4e5&quot;,&quot;d8e7&quot;,&quot;e5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc32-14&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in e5 attacca l’alfiere in f6. Se l’alfiere si ritira, la donna dà matto in f7 con l’appoggio dell’alfiere in b3. Il Nero cattura in e5, il Bianco riprende con l’altro pedone e l’alfiere è attaccato di nuovo.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess csqkl"
    },
    {
     "l": 2,
     "s": "13.&nbsp;dxe5 Cd7 14.&nbsp;exf6",
     "tito": "Il pedone attacca il cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb4r/pp3kb1/2p2n2/4p1qp/3PNR2/8/PPP3PP/R1BQ2K1 b - -&quot;,&quot;prima&quot;:&quot;g5g6&quot;,&quot;linea&quot;:[&quot;d4e5&quot;,&quot;b8d7&quot;,&quot;e5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc32-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone d cattura in e5 e attacca il cavallo in f6, che è già sotto il tiro della torre in f4 e del cavallo in e4. Il Nero può cercare di complicare, ma il pedone cattura il cavallo e il pezzo è perduto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess BPPs3"
    },
    {
     "l": 2,
     "s": "14.&nbsp;e5 f5 15.&nbsp;exf6",
     "tito": "Spingere per aprire una traversa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/1p1bbp2/p1nppn1Q/8/P2PP3/3B1N2/1P3PPP/RN3RK1 b - -&quot;,&quot;prima&quot;:&quot;f6h7&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;f7f5&quot;,&quot;e5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc32-16&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in h6 e l’alfiere in d3 guardano h7, ma il pedone e4 chiude la diagonale. La spinta in e5 la apre e minaccia il matto in h7. Il Nero deve spingere in f5 e il Bianco cattura en passant.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess BtSKp"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Il centro classico del Nero è formato dai pedoni in d5 ed e5.&quot;,1,&quot;Sono sulla quarta traversa contando dal lato del Nero.&quot;],[&quot;Due pedoni bloccati in d5 ed e4 hanno la stessa forza di due pedoni mobili.&quot;,0,&quot;La forza del centro classico sta nella possibilità di avanzare.&quot;],[&quot;Nella partita Italiana la mossa c3 prepara la spinta in d4.&quot;,1,&quot;Permette di riprendere in d4 con un pedone.&quot;],[&quot;Contro il centro classico conviene aspettare che avanzi.&quot;,0,&quot;Bisogna disturbarlo subito, prima che i pedoni si muovano.&quot;]],&quot;id&quot;:&quot;sc32-17&quot;}\"></div>",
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
     "s": "e3 e h2",
     "tito": "Il prezzo della rottura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1b1rnk1/pp2qppp/2pb4/8/2PP2n1/2N1PB2/PBQN2PP/R3R1K1 w - -&quot;,&quot;sol&quot;:[&quot;e3&quot;,&quot;h2&quot;],&quot;si&quot;:&quot;Il Bianco deve difenderli tutti e due con una mossa sola.&quot;,&quot;aiuto&quot;:&quot;Segui i salti del cavallo in g4.&quot;,&quot;id&quot;:&quot;sc32-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in g4 attacca entrambe le case. In e3 lo aiuta la donna, in h2 l’alfiere in d6.",
     "t": "Il Bianco ha spinto il pedone f e ha indebolito due case. Tocca le case dei due pedoni bianchi che il cavallo nero in g4 attacca."
    },
    {
     "l": 2,
     "s": "3.&nbsp;Cf1",
     "tito": "Una mossa per due difese",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1rnk1/pp2qppp/2pb4/8/2PP2n1/2N1PB2/PBQN2PP/R3R1K1 w - -&quot;,&quot;sol&quot;:[&quot;d2f1&quot;],&quot;si&quot;:&quot;Un passo indietro che permette al centro di fare un passo avanti.&quot;,&quot;altro&quot;:&quot;Quale pezzo può raggiungere una casa da cui protegge insieme e3 e h2?&quot;,&quot;id&quot;:&quot;sc32-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Da f1 il cavallo protegge e3 e h2. Subito dopo il Bianco può spingere in e4 senza temere nulla.",
     "t": "Difendi con una sola mossa i pedoni in e3 e in h2."
    },
    {
     "l": 1,
     "s": "2…&nbsp;Dxe3+",
     "tito": "Riprendere con il pezzo sbagliato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1b1rnk1/pp2qppp/2pb1n2/8/2PP4/2N1PN2/PBQ1B1PP/R3R1K1 b - -&quot;,&quot;sol&quot;:[&quot;e7e3&quot;],&quot;si&quot;:&quot;Il pedone cade con scacco. Con l’alfiere in f3 la torre lo avrebbe difeso.&quot;,&quot;altro&quot;:&quot;Quale pedone ha perso la sua protezione?&quot;,&quot;id&quot;:&quot;sc32-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo ha ripreso in f3, ma l’alfiere in e2 copre ancora la torre in e1. Il pedone in e3 non è difeso.",
     "t": "Il Bianco ha ripreso in f3 con il cavallo invece che con l’alfiere. Approfittane."
    },
    {
     "l": 2,
     "s": "19…&nbsp;e4 20.&nbsp;Cxe4 Dxb2+",
     "tito": "Il pedone libera la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/pp3pbp/2n2q2/2N1p3/4B3/P3BP2/1PP1Q1PP/2KR3R w - -&quot;,&quot;prima&quot;:&quot;e4d3&quot;,&quot;linea&quot;:[&quot;e5e4&quot;,&quot;c5e4&quot;,&quot;f6b2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc32-21&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in e4 apre la diagonale della donna da f6 a b2 e attacca insieme l’alfiere in d3 e il pedone in f3. Se il cavallo cattura il pedone, la donna entra in b2 con scacco.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess MMoOv"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Una rottura serve ad aprire linee o a eliminare un pedone che blocca.&quot;,1,&quot;È il caso di f3 contro il pedone in e4.&quot;],[&quot;Una rottura non ha mai svantaggi.&quot;,0,&quot;Il pedone che avanza può lasciare case deboli dietro di sé.&quot;],[&quot;Cambiare il pedone f con il pedone centrale avversario di solito rafforza il centro.&quot;,1,&quot;Restano più pedoni centrali propri contro quelli dell’altro.&quot;],[&quot;Una mossa all’indietro è sempre una perdita di tempo.&quot;,0,&quot;Il cavallo in f1 era la chiave di tutta la manovra.&quot;]],&quot;id&quot;:&quot;sc32-22&quot;}\"></div>",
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
     "s": "e5",
     "tito": "La casa davanti ai pedoni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1b1rnk1/pp3ppp/3b4/2pP2q1/2P1P1n1/2N2B2/PBQ3PP/R3RNK1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e5&quot;],&quot;si&quot;:&quot;Da lì il pezzo nero blocca il pedone in e4.&quot;,&quot;aiuto&quot;:&quot;Cerca la casa davanti al pedone in e4.&quot;,&quot;id&quot;:&quot;sc32-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone d è già in d5 e il pedone f non c’è più, quindi nessun pedone bianco può controllare e5.",
     "t": "Il Bianco ha risposto a c5 con d5. In quale casa centrale il Nero può mettere un cavallo che nessun pedone bianco potrà scacciare?"
    },
    {
     "l": 2,
     "s": "6.&nbsp;Ce4",
     "tito": "Se il Nero cattura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1rnk1/pp3ppp/3b4/4P1q1/2Pp2n1/2N2B2/PBQ3PP/R3RNK1 w - -&quot;,&quot;sol&quot;:[&quot;c3e4&quot;],&quot;si&quot;:&quot;Un doppio attacco dalla casa che il pedone ha appena lasciato.&quot;,&quot;no&quot;:{&quot;e5d6&quot;:&quot;Guadagna un pezzo, ma il Nero cattura in c3 e se ne riprende uno. C’è di meglio.&quot;},&quot;altro&quot;:&quot;La casa e4 è libera. Che cosa si attacca da lì?&quot;,&quot;id&quot;:&quot;sc32-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo attacca la donna in g5 e l’alfiere in d6, che è attaccato anche dal pedone in e5. Il Nero non può salvare tutti e due i pezzi.",
     "t": "Il Nero ha preso in d4 e attacca il cavallo in c3. Trova la mossa migliore."
    },
    {
     "l": 2,
     "s": "c5, c6, d8, g7",
     "tito": "Quanti contro d4?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pp2ppbp/2n3p1/2p5/2BPP3/2P1B3/P3NPPP/R2Q1RK1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c5&quot;,&quot;c6&quot;,&quot;d8&quot;,&quot;g7&quot;],&quot;si&quot;:&quot;Quattro attaccanti contro un solo pedone.&quot;,&quot;aiuto&quot;:&quot;Non dimenticare i pezzi che agiscono da lontano.&quot;,&quot;id&quot;:&quot;sc32-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone, il cavallo e l’alfiere attaccano d4 direttamente. La donna lo guarda lungo la colonna d, dove non ci sono più pedoni neri.",
     "t": "Difesa Grünfeld. Tocca le case di tutti i pezzi e pedoni neri che attaccano il pedone in d4."
    },
    {
     "l": 2,
     "s": "8…&nbsp;d5",
     "tito": "Rompere con un pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bqk2r/pppp1ppp/2n2n2/8/2BPP3/5N2/PP1N1PPP/R2QK2R b KQkq -&quot;,&quot;sol&quot;:[&quot;d7d5&quot;,&quot;f6e4&quot;],&quot;si&quot;:&quot;Dopo il cambio in d5 un cavallo nero bloccherà il pedone in d4.&quot;,&quot;no&quot;:{&quot;e8g8&quot;:&quot;L’arrocco è una mossa sana, ma lascia al Bianco il tempo di spingere in d5.&quot;},&quot;altro&quot;:&quot;Quale pedone può attaccare e4?&quot;,&quot;id&quot;:&quot;sc32-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca insieme e4 e l’alfiere in c4. Il Bianco deve cambiare e il centro classico non esiste più. È buona anche la cattura in e4 seguita da d5, che arriva allo stesso risultato.",
     "t": "Gli alfieri camposcuro sono stati cambiati. Smonta il centro classico del Bianco."
    },
    {
     "l": 3,
     "s": "19…&nbsp;d5 20.&nbsp;Cxd5 Ac5 21.&nbsp;Dxc5 Txc5",
     "tito": "La spinta che apre la diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rqrbk1/1p1b1pp1/p2p1n1p/1P6/P1BQPP2/2N4P/1BP3P1/R4RK1 w - -&quot;,&quot;prima&quot;:&quot;b5a6&quot;,&quot;linea&quot;:[&quot;d6d5&quot;,&quot;c3d5&quot;,&quot;f8c5&quot;,&quot;d4c5&quot;,&quot;c8c5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc32-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d6 chiudeva l’alfiere in f8. Spingendo in d5 il Nero offre un pedone e porta l’alfiere in c5, dove inchioda la donna in d4 al re in g1. Il Bianco può soltanto cedere la donna per l’alfiere.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess 8SKWG"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un centro classico si attacca di solito con i pedoni c e f.&quot;,1,&quot;Sono i pedoni vicini, che possono cambiarsi con quelli centrali.&quot;],[&quot;Se un pedone centrale avanza, l’altro diventa sempre più forte.&quot;,0,&quot;Può restare bloccato, come e4 dopo la spinta in d5.&quot;],[&quot;Un pezzo davanti a un pedone gli impedisce di avanzare.&quot;,1,&quot;È il modo più semplice per fermare il centro.&quot;],[&quot;Nella difesa Grünfeld il Nero impedisce al Bianco di formare il centro classico.&quot;,0,&quot;Glielo lascia formare e poi lo attacca.&quot;]],&quot;id&quot;:&quot;sc32-28&quot;}\"></div>",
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
     "l": 2,
     "s": "7…&nbsp;f6",
     "tito": "L’occasione perduta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r3rnk1/pp3ppp/2p5/4Pbq1/2PP1b2/2N5/PB3QPP/R3RNK1 b - -&quot;,&quot;sol&quot;:[&quot;f7f6&quot;],&quot;no&quot;:{&quot;f5d3&quot;:&quot;È la mossa della partita. Il cavallo bianco arriva in e4 e il centro resta intatto.&quot;,&quot;h7h5&quot;:&quot;È una spinta sul lato, ma il centro bianco non viene toccato.&quot;,&quot;b7b6&quot;:&quot;Prepara c5, ma è troppo lenta. L’alfiere in f4 è attaccato.&quot;},&quot;si&quot;:&quot;Un pedone di fianco contro un pedone centrale. Il Nero è quasi alla pari.&quot;,&quot;altro&quot;:&quot;Quale pedone nero può attaccare e5?&quot;,&quot;id&quot;:&quot;sc32-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Contro il pedone in e5 la rottura giusta è f6. Se il Bianco attacca l’alfiere con g3, il Nero cattura in e5 e ottiene linee aperte per i suoi pezzi.",
     "t": "In questa posizione il Nero giocò l’alfiere in d3 e finì male. Trova la mossa di pedone che segue la regola e attacca il centro da un lato."
    },
    {
     "l": 2,
     "s": "19.&nbsp;e6 fxe6 20.&nbsp;Dxg4",
     "tito": "Spezzare una linea",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k1r1/1ppqbp2/p6p/3pP3/3B2P1/5Q2/PPP2PP1/4RRK1 b q -&quot;,&quot;prima&quot;:&quot;g8g4&quot;,&quot;linea&quot;:[&quot;e5e6&quot;,&quot;f7e6&quot;,&quot;f3g4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc32-30&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in d7 protegge la torre in g4 lungo la diagonale. Il pedone avanza in e6 e si mette in mezzo, attaccando per di più la donna e l’alfiere. Il Nero cattura e il Bianco prende la torre.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess riwe5"
    },
    {
     "l": 3,
     "s": "22.&nbsp;e6 hxg5 23.&nbsp;exd7+",
     "tito": "Il pedone sacrificato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1k1nr/3b1ppq/p3p2p/2bNP1B1/1p1N3P/6Q1/PP3PP1/K2RR3 b k -&quot;,&quot;prima&quot;:&quot;e6d5&quot;,&quot;linea&quot;:[&quot;e5e6&quot;,&quot;h6g5&quot;,&quot;e6d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc32-31&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in e6 lascia l’alfiere in g5, ma apre la colonna e e attacca d7. Dopo la cattura in d7 il re riceve scacco dal pedone e dalla torre insieme, mentre il pedone attacca anche la torre in c8.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess SIR3q"
    },
    {
     "l": 3,
     "s": "22.&nbsp;e6 Te7 23.&nbsp;Tf7 Txf7 24.&nbsp;exf7+ Rxf7 25.&nbsp;Dxg7+",
     "tito": "Avanti con lo scacco in vista",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2q1r1k1/bpp3pp/3p3r/p3P3/2P4p/1PQ1P1P1/PB4K1/3R1R2 b - -&quot;,&quot;prima&quot;:&quot;h4g3&quot;,&quot;linea&quot;:[&quot;e5e6&quot;,&quot;e8e7&quot;,&quot;f1f7&quot;,&quot;e7f7&quot;,&quot;e6f7&quot;,&quot;g8f7&quot;,&quot;c3g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc32-32&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in e6 apre la diagonale dell’alfiere in b2 e della donna in c3 verso g7. La torre bianca entra in f7, il pedone attira il re e la donna cattura in g7 con scacco.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess 7kzCQ"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pezzo protetto da un pedone avanzato è difficile da scacciare.&quot;,1,&quot;È il caso del cavallo in d6, protetto dal pedone in e5.&quot;],[&quot;Conviene spingere i pedoni centrali prima di sviluppare i pezzi.&quot;,0,&quot;I pedoni avanzati hanno bisogno di pezzi che li sostengano.&quot;],[&quot;Un attacco sul lato è più difficile se l’avversario domina il centro.&quot;,1,&quot;I pezzi dell’attaccante mancano di appoggio e il centro può aprirsi contro di lui.&quot;],[&quot;Il centro serve soltanto a chi attacca il re.&quot;,0,&quot;Dà spazio e case ai pezzi, da usare dovunque.&quot;]],&quot;id&quot;:&quot;sc32-33&quot;}\"></div>",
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
     "s": "d5 e f5",
     "tito": "I punti d’appoggio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/ppp2ppp/3p4/8/4P3/8/PPP2PPP/8 w - -&quot;,&quot;sol&quot;:[&quot;d5&quot;,&quot;f5&quot;],&quot;si&quot;:&quot;In particolare d5 è una casa preziosa, nel cuore del campo nero.&quot;,&quot;aiuto&quot;:&quot;Un pedone protegge le case in diagonale davanti a sé.&quot;,&quot;id&quot;:&quot;sc32-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e4 protegge le due case in diagonale davanti a sé.",
     "t": "Il Bianco ha il piccolo centro. Tocca le due case in cui un suo cavallo sarebbe protetto dal pedone centrale."
    },
    {
     "l": 2,
     "s": "e6",
     "tito": "Costruire il piccolo centro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;6k1/ppp2ppp/8/8/3P4/8/PPP2PPP/6K1 w - -&quot;,&quot;pezzo&quot;:&quot;bP&quot;,&quot;sol&quot;:[&quot;e6&quot;],&quot;si&quot;:&quot;Un pedone in quarta contro uno in terza, su colonne centrali vicine.&quot;,&quot;no&quot;:{&quot;d5&quot;:&quot;Così i pedoni si bloccano a vicenda sulla stessa colonna. È la formazione simmetrica.&quot;,&quot;d6&quot;:&quot;La traversa è giusta, ma il pedone deve stare nella colonna accanto a quella di d4.&quot;,&quot;e5&quot;:&quot;Così i due pedoni sono in tensione, uno può catturare l’altro.&quot;,&quot;c6&quot;:&quot;La colonna c non è centrale.&quot;},&quot;altro&quot;:&quot;Il pedone nero deve essere sulla terza traversa contando dal lato del Nero.&quot;,&quot;dopo&quot;:{&quot;g&quot;:[&quot;c5&quot;,&quot;e5&quot;],&quot;fr&quot;:[[&quot;d4&quot;,&quot;e5&quot;],[&quot;d4&quot;,&quot;c5&quot;]]},&quot;id&quot;:&quot;sc32-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone bianco in d4 è sulla quarta traversa. Quello nero deve stare sulla sua terza, cioè sulla sesta traversa della scacchiera, e nella colonna centrale accanto. L’unica casa è e6. È lo schema di e4 contro d6, rovesciato.",
     "t": "Il Bianco ha un solo pedone centrale, in d4. Metti il pedone centrale del Nero in modo che il Bianco possieda il piccolo centro."
    },
    {
     "l": 2,
     "s": "7…&nbsp;Cxe4 8.&nbsp;Cxe4 d5",
     "tito": "Un sacrificio che dura una mossa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rnbq1rk1/ppp1bppp/3p1n2/8/2BNP3/2N5/PPP2PPP/R1BQ1RK1 b - -&quot;,&quot;linea&quot;:[&quot;f6e4&quot;,&quot;c3e4&quot;,&quot;d6d5&quot;],&quot;si&quot;:&quot;Una forchetta di pedone recupera il pezzo.&quot;,&quot;altro&quot;:&quot;Chi può catturare in e4? E quale spinta attaccherà poi due pezzi insieme?&quot;,&quot;id&quot;:&quot;sc32-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero dà un cavallo per il pedone che regge il piccolo centro. La spinta in d5 attacca insieme il cavallo in e4 e l’alfiere in c4, e uno dei due torna indietro. Il materiale è pari e il pedone in e4 non c’è più.",
     "t": "Elimina subito il pedone in e4. Serve un sacrificio temporaneo."
    },
    {
     "l": 2,
     "s": "7.&nbsp;c4",
     "tito": "Impedire la spinta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4rbk1/ppq2ppp/2pprn2/8/N3P3/1P1QR2P/PBP2PP1/4R1K1 w - -&quot;,&quot;sol&quot;:[&quot;c2c4&quot;],&quot;no&quot;:{&quot;c2c3&quot;:&quot;Da c3 il pedone controlla d4, non d5.&quot;},&quot;si&quot;:&quot;Due pedoni controllano la casa chiave.&quot;,&quot;altro&quot;:&quot;Da quali case un pedone bianco controlla d5?&quot;,&quot;id&quot;:&quot;sc32-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Con i pedoni in c4 ed e4 il Bianco può riprendere due volte in d5. La spinta liberatrice del Nero diventa molto più difficile.",
     "t": "Il Nero prepara la spinta in d5. Trova la mossa di pedone che controlla quella casa una seconda volta."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Chi ha il piccolo centro vuole cambiare il proprio pedone centrale.&quot;,0,&quot;È l’avversario che cerca di cambiarlo.&quot;],[&quot;Il punto d’appoggio d5 disturba il Nero più di quanto e5 disturbi il Bianco.&quot;,1,&quot;La casa d5 è nella metà nera, e5 è ancora nel campo del Nero.&quot;],[&quot;Nel piccolo centro con e4 contro d6 la colonna d è semiaperta per il Bianco.&quot;,1,&quot;Il Bianco non ha più il pedone d, il Nero ha il suo in d6.&quot;],[&quot;Il piccolo centro è un vantaggio decisivo.&quot;,0,&quot;È un vantaggio leggero, soprattutto di spazio.&quot;]],&quot;id&quot;:&quot;sc32-38&quot;}\"></div>",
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
     "s": "1.&nbsp;Dxd7 Cxd7 2.&nbsp;Txd7",
     "tito": "Perché non catturare?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3rbk1/1ppq1ppp/p2p1n2/4P3/3Q4/1PN5/PBP2PPP/3RR1K1 b - -&quot;,&quot;prima&quot;:&quot;d6e5&quot;,&quot;linea&quot;:[&quot;d4d7&quot;,&quot;f6d7&quot;,&quot;d1d7&quot;],&quot;si&quot;:&quot;Il pedone era inchiodato alla donna. La colonna semiaperta e il piccolo centro lavorano insieme.&quot;,&quot;altro&quot;:&quot;Quale linea si è aperta quando il pedone ha lasciato d6?&quot;,&quot;id&quot;:&quot;sc32-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d6 copriva la donna sulla colonna d. Dopo la cattura in e5 la donna bianca prende quella nera, il cavallo riprende e la torre in d1 cattura il cavallo. Il Nero ha perso un pezzo.",
     "t": "Il Bianco ha spinto in e5 e il Nero ha catturato con il pedone d6. Dimostra che era un errore e guadagna un pezzo."
    },
    {
     "l": 1,
     "s": "4…&nbsp;Db6",
     "tito": "Cambiare o no?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;4rbk1/ppp2ppp/2qprn2/8/3QP3/1PN1R2P/PBP2PP1/4R1K1 b - -&quot;,&quot;sol&quot;:[&quot;c6b6&quot;],&quot;no&quot;:{&quot;c6c5&quot;:&quot;Propone il cambio, ma il Bianco lo accetta e poi spinge in e5 con vantaggio. C’è una casa migliore.&quot;},&quot;si&quot;:&quot;Nella partita il Bianco evitò il cambio portando la donna in d3.&quot;,&quot;altro&quot;:&quot;La donna bianca è in d4. Mettile di fronte la tua, su una casa ben protetta dai pedoni.&quot;,&quot;id&quot;:&quot;sc32-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Con poco spazio i pezzi si intralciano. Se ne sparisce qualcuno, quelli rimasti trovano più facilmente una casa. Chi ha più spazio, al contrario, evita i cambi.",
     "t": "Il Nero ha meno spazio e ha interesse a cambiare i pezzi. Trova la mossa che propone il cambio delle donne senza concedere nulla."
    },
    {
     "l": 2,
     "s": "d6",
     "tito": "Il bersaglio permanente",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4rbk1/ppq2ppp/2pprn2/8/N1P1P3/1P1QR2P/PB3PP1/4R1K1 b - -&quot;,&quot;sol&quot;:[&quot;d6&quot;],&quot;si&quot;:&quot;Per di più non può avanzare facilmente, perché d5 è controllata due volte.&quot;,&quot;aiuto&quot;:&quot;Cerca nella struttura nera un pedone centrale rimasto senza vicini alle spalle.&quot;,&quot;id&quot;:&quot;sc32-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone della colonna c è avanzato in c6 e quello della colonna e non c’è più. Il pedone in d6 può essere difeso soltanto dai pezzi.",
     "t": "Tocca la casa del pedone nero che nessun altro pedone può più proteggere e che sarà un bersaglio per tutta la partita."
    },
    {
     "l": 3,
     "s": "17…&nbsp;e4 18.&nbsp;dxe4 Tfb8 19.&nbsp;Dxa8 Txa8",
     "tito": "La spinta che chiude la porta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rn1/1ppq2bk/p1np3p/4pp2/7B/1QPPNB1P/PP3PP1/1R3RK1 w - -&quot;,&quot;prima&quot;:&quot;b3b7&quot;,&quot;linea&quot;:[&quot;e5e4&quot;,&quot;d3e4&quot;,&quot;f8b8&quot;,&quot;b7a8&quot;,&quot;b8a8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc32-42&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna bianca si è spinta in b7. Il pedone va in e4 e interrompe la diagonale dell’alfiere in f3, che sorvegliava c6. Qualunque cosa faccia il Bianco, la torre in b8 attacca la donna, che può soltanto cedersi per le torri.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess cmLIs"
    },
    {
     "l": 2,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Quando il pedone c passa in c6, il pedone d6 perde il suo difensore naturale.&quot;,1,&quot;Da c7 lo proteggeva, da c6 non più.&quot;],[&quot;Prima di aprire una colonna conviene portarvi le torri.&quot;,1,&quot;Il Bianco ha giocato la torre in g1 prima della spinta in g5.&quot;],[&quot;Con un pedone in e4 la casa f5 non può essere un punto d’appoggio.&quot;,0,&quot;Il pedone in e4 la protegge.&quot;],[&quot;Un vantaggio di spazio si perde se non si dà subito scacco.&quot;,0,&quot;Può durare a lungo e crescere mossa dopo mossa.&quot;]],&quot;id&quot;:&quot;sc32-43&quot;}\"></div>",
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
     "l": 2,
     "s": "17…&nbsp;Ah6",
     "tito": "Preparare la spinta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;2rr2k1/1b1nqpbp/p4np1/2pp4/8/1P2PN2/PB2NPPP/1QRR1BK1 b - -&quot;,&quot;sol&quot;:[&quot;g7h6&quot;],&quot;si&quot;:&quot;Il pedone in e3 si trova ora fra l’alfiere e la torre in c1.&quot;,&quot;altro&quot;:&quot;Cerca una mossa dell’alfiere in g7.&quot;,&quot;id&quot;:&quot;sc32-44&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si mette sulla diagonale che porta a c1. Fra lui e la torre c’è soltanto il pedone in e3, quindi la spinta in d4 diventa molto forte.",
     "t": "Rimettiti nei panni di Botvinnik. Trova la mossa che dà all’alfiere in g7 una diagonale più utile e prepara d4."
    },
    {
     "l": 1,
     "s": "d4",
     "tito": "Il candidato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;2rr2k1/1b3p1p/p4qpb/4n3/3p4/BP6/P3QPPP/2RR1BKN w - -&quot;,&quot;sol&quot;:[&quot;d4&quot;],&quot;si&quot;:&quot;Solo i pezzi possono fermarlo.&quot;,&quot;aiuto&quot;:&quot;Un pedone passato non ha pedoni avversari davanti a sé, né sulla sua colonna né su quelle vicine.&quot;,&quot;id&quot;:&quot;sc32-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulle colonne c, d ed e non ci sono più pedoni bianchi.",
     "t": "Tocca la casa del pedone passato del Nero."
    },
    {
     "l": 2,
     "s": "26…&nbsp;d3",
     "tito": "Avanti, con guadagno di tempo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;2br2k1/5p1p/p4qpb/4n3/3p4/BP6/P3QPPP/4RBKN b - -&quot;,&quot;sol&quot;:[&quot;d4d3&quot;],&quot;si&quot;:&quot;La donna deve muoversi e il pedone è a due passi dalla promozione.&quot;,&quot;altro&quot;:&quot;Invece di difendere, cerca una spinta che attacca.&quot;,&quot;id&quot;:&quot;sc32-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca la donna. Il cavallo in e5 resta indifeso solo in apparenza, perché dopo i cambi il pedone arriverebbe a promozione.",
     "t": "La torre bianca attacca il cavallo in e5. Rispondi con una mossa ancora più forte."
    },
    {
     "l": 3,
     "s": "27.&nbsp;Dxe5 Dxe5 28.&nbsp;Txe5 d2",
     "tito": "E se prende il cavallo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;2br2k1/5p1p/p4qpb/4n3/8/BP1p4/P3QPPP/4RBKN w - -&quot;,&quot;prima&quot;:&quot;e2e5&quot;,&quot;linea&quot;:[&quot;f6e5&quot;,&quot;e1e5&quot;,&quot;d3d2&quot;],&quot;si&quot;:&quot;Il pedone non si ferma più.&quot;,&quot;altro&quot;:&quot;Cambia le donne, poi pensa al pedone.&quot;,&quot;id&quot;:&quot;sc32-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo il doppio cambio il pedone arriva in d2 e la torre bianca, in e5, non può tornare in tempo per fermarlo.",
     "t": "Nella partita il Bianco ritirò la donna. Dimostra perché non poteva prendere il cavallo."
    },
    {
     "l": 2,
     "s": "24…&nbsp;d3+ 25.&nbsp;Df2 Ac5 26.&nbsp;Dxc5 Dxc5+",
     "tito": "Un altro pedone in d3",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3rr1k1/1B3ppp/pq6/1p2P3/1b1p1B2/6P1/PPP1Q2P/R2R2K1 w - -&quot;,&quot;prima&quot;:&quot;b7g2&quot;,&quot;linea&quot;:[&quot;d4d3&quot;,&quot;e2f2&quot;,&quot;b4c5&quot;,&quot;f2c5&quot;,&quot;b6c5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc32-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Anche qui il pedone d avanza e apre la diagonale alla donna in b6, che dà scacco di scoperta. Se la donna bianca si interpone in f2, l’alfiere va in c5 e la inchioda al re.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess gjt9Z"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La spinta in d4 è riuscita perché i pezzi neri erano già attivi.&quot;,1,&quot;Alfiere, cavallo, donna e torri la sostenevano.&quot;],[&quot;Botvinnik giocava con il Bianco.&quot;,0,&quot;Aveva il Nero. Il Bianco era Sokolsky.&quot;],[&quot;Il pedone promosso è rimasto sulla scacchiera fino alla fine.&quot;,0,&quot;La nuova donna è stata catturata subito, ma il Bianco ha dato una torre per un cavallo.&quot;],[&quot;Alla fine l’alfiere in f1 era inchiodato al re.&quot;,1,&quot;Dalla torre in d1.&quot;]],&quot;id&quot;:&quot;sc32-49&quot;}\"></div>",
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
     "l": 1,
     "s": "e5",
     "tito": "Il posto del cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/ppp2ppp/8/3p4/3P4/8/PPP2PPP/8 w - -&quot;,&quot;sol&quot;:[&quot;e5&quot;],&quot;si&quot;:&quot;Il Nero cercherà la casa corrispondente, e4.&quot;,&quot;aiuto&quot;:&quot;La colonna aperta è la e.&quot;,&quot;id&quot;:&quot;sc32-50&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d4 protegge c5 ed e5. Solo e5 si trova sulla colonna aperta, dove una torre può sostenere il cavallo da e1.",
     "t": "Nella formazione simmetrica il Bianco vuole collocare un cavallo al centro, protetto dal pedone e sostenuto da una torre in e1. Tocca la casa."
    },
    {
     "l": 1,
     "s": "e1 e c8",
     "tito": "Una colonna per ciascuno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r4rk1/pp3ppp/2nqpn2/3p4/3P4/1QPB1N2/PP3PPP/R4RK1 w - -&quot;,&quot;sol&quot;:[&quot;e1&quot;,&quot;c8&quot;],&quot;si&quot;:&quot;Intorno a queste due colonne nascono i piani dei due giocatori.&quot;,&quot;aiuto&quot;:&quot;Quale pedone manca al Bianco? E quale manca al Nero?&quot;,&quot;id&quot;:&quot;sc32-51&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco non ha più il pedone e, quindi le sue torri vanno sulla colonna e. Il Nero non ha più il pedone c, e le sue torri vanno sulla colonna c.",
     "t": "Variante di cambio della Caro-Kann. Ognuno ha una colonna semiaperta. Tocca la casa della prima traversa da cui una torre bianca usa la propria, e la casa dell’ottava traversa da cui una torre nera usa la sua."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Ag4",
     "tito": "Prima l’alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2PB4/PP3PPP/RN1QK1NR b KQkq -&quot;,&quot;sol&quot;:[&quot;c8g4&quot;],&quot;no&quot;:{&quot;e7e6&quot;:&quot;Così l’alfiere resta chiuso in c8, dietro la catena di pedoni.&quot;,&quot;c8f5&quot;:&quot;In f5 l’alfiere bianco lo cattura e nessuno può riprendere.&quot;,&quot;c8d7&quot;:&quot;È uscito di una casa sola, e dopo e6 resterebbe passivo.&quot;,&quot;c8e6&quot;:&quot;In e6 occupa la casa che serve al pedone.&quot;},&quot;si&quot;:&quot;Un alfiere fuori dalla catena vale di più, come abbiamo visto nel capitolo 20.&quot;,&quot;altro&quot;:&quot;Immagina il pedone in e6. Quale pezzo non potrebbe più uscire?&quot;,&quot;id&quot;:&quot;sc32-52&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e6 toglierebbe all’alfiere la diagonale da c8 a h3. Se l’alfiere esce prima, il Nero può rinforzare d5 senza avere un pezzo passivo.",
     "t": "Il Nero vuole sostenere d5 con il pedone in e6. Prima, però, fai uscire il pezzo che quella spinta chiuderebbe, e mettilo in una casa sicura e attiva."
    },
    {
     "l": 2,
     "s": "c3",
     "tito": "Che cosa costa b3",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;gira&quot;:1,&quot;fen&quot;:&quot;2r3k1/pp3ppp/4p3/3p4/2nP4/1PP2N2/P4PPP/4R1K1 b - -&quot;,&quot;sol&quot;:[&quot;c3&quot;],&quot;per&quot;:{&quot;a2&quot;:&quot;Il pedone in a2 non era difeso da b2 nemmeno prima.&quot;,&quot;d4&quot;:&quot;Il pedone in d4 è ancora protetto da c3 e dal cavallo.&quot;,&quot;b3&quot;:&quot;Il pedone in b3 è protetto da a2.&quot;},&quot;si&quot;:&quot;Appena il cavallo si sposta, la torre in c8 attacca c3.&quot;,&quot;aiuto&quot;:&quot;Quali case proteggeva il pedone quando era in b2?&quot;,&quot;dopo&quot;:{&quot;r&quot;:[&quot;c3&quot;],&quot;fr&quot;:[[&quot;c8&quot;,&quot;c3&quot;,1]]},&quot;id&quot;:&quot;sc32-53&quot;}\"></div>",
     "nr": 1,
     "sv": "In b2 il pedone proteggeva c3. In b3 scaccia il cavallo, ma c3 resta senza difensori ed esposto alla torre sulla colonna c.",
     "t": "Il Bianco ha appena scacciato il cavallo spingendo il pedone da b2 a b3. Tocca il pedone bianco che per questa spinta ha perso il suo difensore."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nella formazione simmetrica conta soprattutto l’attività dei pezzi.&quot;,1,&quot;I pedoni non danno vantaggi a nessuno.&quot;],[&quot;Nella variante di cambio della Caro-Kann il Nero attacca di solito sulla colonna e.&quot;,0,&quot;La sua colonna semiaperta è la c.&quot;],[&quot;Il Nero spinge il pedone b in b4 per indebolire c3.&quot;,1,&quot;È la rottura più naturale sul lato di donna.&quot;],[&quot;Il pedone in e6 non ha alcun rapporto con quello in d5.&quot;,0,&quot;Lo protegge. Per questo il Bianco vuole attaccarlo con f5.&quot;]],&quot;id&quot;:&quot;sc32-54&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ],
 "p11": [
  {
   "es": [
    {
     "l": 1,
     "s": "c4",
     "tito": "Chi frena d5?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/ppp2ppp/3p4/8/2PP4/8/PP3PPP/8 w - -&quot;,&quot;sol&quot;:[&quot;c4&quot;],&quot;si&quot;:&quot;Il pedone nero ha bisogno dell’aiuto dei pezzi per avanzare.&quot;,&quot;aiuto&quot;:&quot;Quale pedone bianco controlla d5?&quot;,&quot;id&quot;:&quot;sc32-55&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in c4 controlla d5. Se il Nero spinge senza preparazione, il pedone viene catturato.",
     "t": "Tocca la casa del pedone bianco che rende difficile al Nero la spinta in d5."
    },
    {
     "l": 2,
     "s": "1.&nbsp;c5",
     "tito": "La spinta sul cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q1rk1/ppp2ppp/1nn2b2/3p4/2PP2b1/1PN1BN2/P3BPPP/R2Q1RK1 w - -&quot;,&quot;sol&quot;:[&quot;c4c5&quot;],&quot;si&quot;:&quot;Il cavallo in b6 deve arretrare.&quot;,&quot;no&quot;:{&quot;c4d5&quot;:&quot;Il cambio libera il gioco del Nero, che riprende con il cavallo e lo porta al centro.&quot;},&quot;altro&quot;:&quot;Il pedone in c4 può catturare oppure avanzare.&quot;,&quot;id&quot;:&quot;sc32-56&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone evita il cambio, guadagna spazio e scaccia il cavallo in b6, che deve tornare in c8.",
     "t": "Il Nero ha appena spinto in d5 e attacca c4. Rispondi guadagnando spazio e un tempo."
    },
    {
     "l": 2,
     "s": "17.&nbsp;d6 Df7 18.&nbsp;Axb7",
     "tito": "Avanzare per scoprire",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/pb1nqppp/1p2p3/2pPp3/P1P1B2n/B1P2P2/3QN1PP/R4RK1 b kq -&quot;,&quot;prima&quot;:&quot;f7f5&quot;,&quot;linea&quot;:[&quot;d5d6&quot;,&quot;e7f7&quot;,&quot;e4b7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc32-57&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d5 chiudeva la diagonale dell’alfiere in e4. Avanzando in d6 attacca la donna in e7 e scopre l’attacco all’alfiere in b7. La donna si salva, l’alfiere no.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess VbfS5"
    },
    {
     "l": 3,
     "s": "dxc6 en passant.",
     "tito": "Il pedone che passa accanto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/ppp2ppp/3p4/3P4/2PN4/8/PP3PPP/6K1 b - -&quot;,&quot;prima&quot;:&quot;c7c5&quot;,&quot;sol&quot;:[&quot;d5c6&quot;],&quot;si&quot;:&quot;La presa en passant è possibile soltanto adesso.&quot;,&quot;no&quot;:{&quot;d4b5&quot;:&quot;Il cavallo è attivo, ma la presa en passant si perde alla mossa successiva.&quot;},&quot;altro&quot;:&quot;Il pedone nero ha fatto un passo doppio e si trova accanto al nostro in d5.&quot;,&quot;id&quot;:&quot;sc32-58&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone nero ha superato la casa c6, controllata dal pedone in d5. Dopo la cattura e la ripresa con il pedone b, il pedone in d6 non ha più un vicino in grado di proteggerlo.",
     "t": "Il Nero scaccia il cavallo con c5. Trova la risposta che indebolisce il pedone in d6."
    },
    {
     "l": 1,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nella struttura con c4 e d4 contro d6 il Bianco ha più spazio.&quot;,1,&quot;I suoi pedoni sono sulla quarta traversa.&quot;],[&quot;Dopo la spinta bianca in d5 il pedone nero in d6 è bloccato.&quot;,1,&quot;Ha davanti il pedone bianco.&quot;],[&quot;Alla spinta nera in d5 il Bianco deve sempre rispondere con il cambio.&quot;,0,&quot;Può anche avanzare in c5.&quot;],[&quot;Una struttura asimmetrica dà sempre un vantaggio decisivo.&quot;,0,&quot;Di solito ognuno ha i propri punti forti.&quot;]],&quot;id&quot;:&quot;sc32-59&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc32.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Nove posizioni tratte da partite giocate su Lichess. In tutte la mossa decisiva è di un pedone centrale, o prepara la sua avanzata.",
    "es": [
     {
      "l": 1,
      "s": "1.&nbsp;dxe7 Dxe7 2.&nbsp;Axe7",
      "tito": "Il pedone in d6",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bq1rk1/ppp1npp1/3P3p/8/2n5/B1P2N2/P1Q2PPP/3R1RK1 w - -&quot;,&quot;linea&quot;:[&quot;d6e7&quot;,&quot;d8e7&quot;,&quot;a3e7&quot;],&quot;si&quot;:&quot;Una forchetta e una linea aperta con la stessa mossa.&quot;,&quot;altro&quot;:&quot;Che cosa può catturare il pedone in d6?&quot;,&quot;id&quot;:&quot;sc32-60&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone cattura il cavallo in e7 e attacca insieme la donna e la torre. Lasciando la colonna d ha aperto anche la diagonale dell’alfiere in a3, che ora protegge e7. Se la donna riprende, l’alfiere la cattura.",
      "t": "Muove il Bianco. Il pedone è già arrivato in d6. Usalo.",
      "tag": "Lichess Pzaor"
     },
     {
      "l": 1,
      "s": "1…&nbsp;e4 2.&nbsp;Axe4 dxe4",
      "tito": "La spinta che vince un pezzo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/1p1bnpp1/p1n2q2/3pp3/3P3p/B1PBPN1P/PP2QPP1/R4RK1 b kq -&quot;,&quot;linea&quot;:[&quot;e5e4&quot;,&quot;d3e4&quot;,&quot;d5e4&quot;],&quot;si&quot;:&quot;Quando il centro è mobile ogni passo è una minaccia.&quot;,&quot;altro&quot;:&quot;Quale spinta attacca due pezzi?&quot;,&quot;gira&quot;:1,&quot;id&quot;:&quot;sc32-61&quot;}\"></div>",
      "nr": 1,
      "sv": "I pedoni in d5 ed e5 sono il centro classico del Nero. La spinta in e4 attacca insieme l’alfiere in d3 e il cavallo in f3. Se l’alfiere cattura il pedone, il pedone d riprende e attacca di nuovo il cavallo. Il Nero guadagna un pezzo per un pedone.",
      "t": "Muove il Nero, che ha il centro classico. Fallo avanzare.",
      "tag": "Lichess vuXNi"
     },
     {
      "l": 1,
      "s": "1.&nbsp;dxe5 Axe5 2.&nbsp;Dxd7",
      "tito": "Sciogliere la tensione",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1r1k1/pp1q2pp/3bp1b1/2p1p3/3P4/1P4P1/PBPQ2BP/2R1R1K1 w - -&quot;,&quot;linea&quot;:[&quot;d4e5&quot;,&quot;d6e5&quot;,&quot;d2d7&quot;],&quot;si&quot;:&quot;La cattura ha costretto l’alfiere a scoprire la donna.&quot;,&quot;altro&quot;:&quot;Che cosa succede sulla colonna d se l’alfiere in d6 si muove?&quot;,&quot;id&quot;:&quot;sc32-62&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cambio in e5 attacca l’alfiere in d6, che è l’unico ostacolo fra le due donne. Se l’alfiere riprende, o si sposta senza dare scacco, la donna bianca cattura quella in d7, che nessuno protegge.",
      "t": "Muove il Bianco. Fra d4 ed e5 c’è tensione. È il momento di scioglierla.",
      "tag": "Lichess Ef4nH"
     },
     {
      "l": 2,
      "s": "1.&nbsp;d6+ Rxd6 2.&nbsp;Dxf6",
      "tito": "Il re deve lasciare la donna",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3r1/p3kp2/1pn1pq1Q/3P2p1/2p5/6P1/P4PP1/1R3RK1 w - -&quot;,&quot;linea&quot;:[&quot;d5d6&quot;,&quot;e7d6&quot;,&quot;h6f6&quot;],&quot;si&quot;:&quot;Un passo del pedone ha tolto al re il suo compito.&quot;,&quot;altro&quot;:&quot;Chi difende la donna nera?&quot;,&quot;id&quot;:&quot;sc32-63&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna in f6 è attaccata da quella in h6 ed è difesa soltanto dal re. Il pedone avanza in d6 con scacco e il re deve muoversi, abbandonando la donna. È una deviazione.",
      "t": "Muove il Bianco. Il pedone in d5 può decidere la partita.",
      "tag": "Lichess gmXdX"
     },
     {
      "l": 2,
      "s": "1.&nbsp;e5 Ab4+ 2.&nbsp;c3",
      "tito": "Due pezzi e un pedone",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b4r/ppp1kppp/2pb1n2/8/2B1PB2/5P2/PPP3PP/RN2K2R w KQ -&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;d6b4&quot;,&quot;c2c3&quot;],&quot;si&quot;:&quot;Il Nero non può salvare tutti e due i pezzi.&quot;,&quot;altro&quot;:&quot;Cerca una forchetta di pedone, poi para lo scacco attaccando.&quot;,&quot;id&quot;:&quot;sc32-64&quot;}\"></div>",
      "nr": 1,
      "sv": "La spinta in e5, protetta dall’alfiere in f4, attacca insieme l’alfiere in d6 e il cavallo in f6. Il Nero guadagna un tempo con lo scacco in b4, ma il pedone in c3 para e attacca di nuovo. Uno dei due pezzi è perduto.",
      "t": "Muove il Bianco. Il pedone in e4 ha un buon appoggio. Avanza.",
      "tag": "Lichess I1hNT"
     },
     {
      "l": 2,
      "s": "1.&nbsp;dxe5+ Dxe5 2.&nbsp;Af4 Dxf4 3.&nbsp;Dxf4+",
      "tito": "Il re in mezzo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4bnr/ppp3pp/2bk1q2/4pQ2/3PP3/8/PPP3PP/RNB1K2R w KQ -&quot;,&quot;linea&quot;:[&quot;d4e5&quot;,&quot;f6e5&quot;,&quot;c1f4&quot;,&quot;e5f4&quot;,&quot;f5f4&quot;],&quot;si&quot;:&quot;Prima si apre la linea, poi si inchioda.&quot;,&quot;altro&quot;:&quot;Dopo la prima cattura cerca un’inchiodatura.&quot;,&quot;id&quot;:&quot;sc32-65&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone cattura in e5 con scacco e attacca anche la donna, che deve riprendere. L’alfiere in f4 la inchioda al re in d6. Il Nero può soltanto cederla per l’alfiere.",
      "t": "Muove il Bianco. Il re nero è in d6, proprio davanti al centro bianco.",
      "tag": "Lichess lDgkJ"
     },
     {
      "l": 2,
      "s": "1.&nbsp;e5 Dg7 2.&nbsp;Axb7",
      "tito": "Il pedone sulla diagonale",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k1nr/pb1p1p2/1p1ppqp1/8/3QPP2/2P3P1/P1P3B1/R1B2RK1 w kq -&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;f6g7&quot;,&quot;g2b7&quot;],&quot;si&quot;:&quot;Una spinta centrale ha dato vita a un pezzo chiuso.&quot;,&quot;altro&quot;:&quot;Quale pedone chiude la diagonale da g2 ad a8?&quot;,&quot;id&quot;:&quot;sc32-66&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone in e4 chiudeva il proprio alfiere in g2. La spinta in e5 attacca la donna in f6 e scopre l’alfiere verso b7. La donna si salva, l’alfiere in b7 cade e la torre in a8 resta sotto attacco.",
      "t": "Muove il Bianco. L’alfiere in g2 non vede nulla. Apri la sua diagonale.",
      "tag": "Lichess zIGOK"
     },
     {
      "l": 2,
      "s": "1.&nbsp;d5 Ad7 2.&nbsp;dxc6",
      "tito": "Protetto e pronto",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/ppp2ppp/2npb3/8/2BP4/2PQ1N2/P4PPP/R4RK1 w - -&quot;,&quot;linea&quot;:[&quot;d4d5&quot;,&quot;e6d7&quot;,&quot;d5c6&quot;],&quot;si&quot;:&quot;La forchetta funziona perché il pedone è protetto.&quot;,&quot;altro&quot;:&quot;Dove si trovano i due pezzi che il pedone può attaccare insieme?&quot;,&quot;id&quot;:&quot;sc32-67&quot;}\"></div>",
      "nr": 1,
      "sv": "La spinta in d5 attacca il cavallo in c6 e l’alfiere in e6. Il pedone è protetto dall’alfiere in c4 e dalla donna, quindi catturarlo costa comunque un pezzo. Il Nero salva l’alfiere e perde il cavallo.",
      "t": "Muove il Bianco. Il pedone in d4 è ben sostenuto. Trova la spinta.",
      "tag": "Lichess kI26A"
     },
     {
      "l": 3,
      "s": "1.&nbsp;d7 Txc7 2.&nbsp;d8=D+ Af8 3.&nbsp;Dxc7",
      "tito": "Come il pedone di Botvinnik",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3k1/2Q3b1/3P2p1/1p3q1p/b7/5N1P/5PP1/4R1K1 w - -&quot;,&quot;linea&quot;:[&quot;d6d7&quot;,&quot;c8c7&quot;,&quot;d7d8q&quot;,&quot;g7f8&quot;,&quot;d8c7&quot;],&quot;si&quot;:&quot;La promozione con scacco ha pagato tutto.&quot;,&quot;altro&quot;:&quot;La donna in c7 è attaccata. Il pedone può fare di meglio che difenderla.&quot;,&quot;id&quot;:&quot;sc32-68&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone passato avanza in d7 e attacca la torre in c8. Il Nero cattura la donna, ma il pedone si promuove con scacco e la nuova donna si riprende la torre in c7. Alla fine il Bianco ha una torre in più.",
      "t": "Muove il Bianco. Il pedone in d6 è passato. Non fermarti nemmeno se la donna è attaccata.",
      "tag": "Lichess hBDYB"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: i pedoni centrali",
  "gruppi": [
   {
    "istr": "Venti problemi, dal più facile al più difficile. La prima mossa è sempre di un pedone che si muove o cattura al centro.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r6/R4pr1/1p1R1k1p/1Pp1bPqP/2PpP1B1/3P1QPK/8/8 b - -&quot;,&quot;prima&quot;:&quot;e5d6&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;d6e5&quot;,&quot;f3c6&quot;,&quot;e5d6&quot;,&quot;c6d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone in e5 dà scacco e attira l’alfiere. La donna entra in c6 e il matto segue in d6.&quot;,&quot;id&quot;:&quot;li-v5GBT&quot;,&quot;tit&quot;:&quot;Lichess v5GBT · difficoltà 1044&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/ppP2ppp/4b3/2R5/2B5/8/PP4PP/RNn2K2 w - -&quot;,&quot;prima&quot;:&quot;c4e6&quot;,&quot;linea&quot;:[&quot;f7e6&quot;,&quot;f1e1&quot;,&quot;c1d3&quot;,&quot;e1e2&quot;,&quot;d3c5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone cattura in e6 e scopre lo scacco della torre sulla colonna f. Poi il cavallo attacca insieme il re e la torre.&quot;,&quot;id&quot;:&quot;li-BCOQE&quot;,&quot;tit&quot;:&quot;Lichess BCOQE · difficoltà 1127&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k2r3/pp1qbQ2/2p5/4P3/5B2/5N1P/PPP3PK/3r4 b - -&quot;,&quot;prima&quot;:&quot;e7c5&quot;,&quot;linea&quot;:[&quot;e5e6&quot;,&quot;c5d6&quot;,&quot;e6d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La spinta in e6 apre la diagonale dell’alfiere in f4 e attacca la donna. È uno scacco di scoperta.&quot;,&quot;id&quot;:&quot;li-yM839&quot;,&quot;tit&quot;:&quot;Lichess yM839 · difficoltà 1232&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qr1k1/pb2bppp/1p6/2ppP3/4n3/2NB1Q1P/PPPB1PP1/R4RK1 w - -&quot;,&quot;prima&quot;:&quot;c3e4&quot;,&quot;linea&quot;:[&quot;d5e4&quot;,&quot;d3e4&quot;,&quot;b7e4&quot;,&quot;f3e4&quot;,&quot;d8d2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone d elimina il cavallo e apre la colonna alla donna. Alla fine dei cambi cade l’alfiere in d2.&quot;,&quot;id&quot;:&quot;li-dkHWB&quot;,&quot;tit&quot;:&quot;Lichess dkHWB · difficoltà 1351&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k3/p3qpp1/2p4r/2b5/3p2NP/PQPP1p2/4PP2/RN2K2R w KQq -&quot;,&quot;prima&quot;:&quot;e2e4&quot;,&quot;linea&quot;:[&quot;d4e3&quot;,&quot;g4e3&quot;,&quot;c5e3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La presa en passant apre la colonna e contro il re bianco. Se il cavallo riprende, l’alfiere in c5 lo cattura.&quot;,&quot;id&quot;:&quot;li-iHjPO&quot;,&quot;tit&quot;:&quot;Lichess iHjPO · difficoltà 1472&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q2nr/pp2b1k1/4n2p/4Pp1Q/2b2N2/PpB5/5PPP/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;e6f4&quot;,&quot;linea&quot;:[&quot;e5e6&quot;,&quot;g8f6&quot;,&quot;h5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La spinta in e6 scopre lo scacco dell’alfiere in c3. Il pedone protegge poi f7, dove la donna dà matto.&quot;,&quot;id&quot;:&quot;li-xTdVz&quot;,&quot;tit&quot;:&quot;Lichess xTdVz · difficoltà 1488&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k2r/pp1pq1pp/2p4n/2b1Pp2/2B5/P1BQ4/5PPP/RN2R1K1 b kq -&quot;,&quot;prima&quot;:&quot;d7d5&quot;,&quot;linea&quot;:[&quot;e5d6&quot;,&quot;e7e1&quot;,&quot;c3e1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La presa en passant scopre la torre in e1 contro la donna in e7, che è sulla stessa colonna del suo re.&quot;,&quot;id&quot;:&quot;li-WgzSa&quot;,&quot;tit&quot;:&quot;Lichess WgzSa · difficoltà 1494&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r4r/5p2/p1q1pkp1/8/1BpP3p/P3PPnP/1Q3RP1/6K1 b - -&quot;,&quot;prima&quot;:&quot;c8b8&quot;,&quot;linea&quot;:[&quot;d4d5&quot;,&quot;c4c3&quot;,&quot;b4c3&quot;,&quot;c6c3&quot;,&quot;b2c3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La spinta in d5 dà scacco di scoperta e attacca la donna. Se il pedone c3 si interpone, l’alfiere lo cattura con un altro scacco.&quot;,&quot;id&quot;:&quot;li-W6gUS&quot;,&quot;tit&quot;:&quot;Lichess W6gUS · difficoltà 1533&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4rrk1/1p1n2p1/p2p2p1/3P1q2/1PP1p3/5N1P/P2Q1PP1/R3R1K1 w - -&quot;,&quot;prima&quot;:&quot;f3g5&quot;,&quot;linea&quot;:[&quot;e4e3&quot;,&quot;e1e3&quot;,&quot;f5g5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone interrompe la diagonale che va dalla donna in d2 al cavallo in g5. Il cavallo resta senza difesa.&quot;,&quot;id&quot;:&quot;li-055lF&quot;,&quot;tit&quot;:&quot;Lichess 055lF · difficoltà 1573&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qr2k/pp3p1p/2pbpn1Q/4R3/3P4/3B3P/PPP2PP1/R5K1 b - -&quot;,&quot;prima&quot;:&quot;d6e5&quot;,&quot;linea&quot;:[&quot;d4e5&quot;,&quot;f6e4&quot;,&quot;d3e4&quot;,&quot;f7f5&quot;,&quot;e5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone cattura l’alfiere in e5. Il Nero cerca di complicare, ma la presa en passant conserva il pezzo in più.&quot;,&quot;id&quot;:&quot;li-ttgF9&quot;,&quot;tit&quot;:&quot;Lichess ttgF9 · difficoltà 1696&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1q1rk1/p2bbp2/2pp4/4p2p/3NP1p1/2P1P3/PPQ1N1PP/RB3RK1 b - -&quot;,&quot;prima&quot;:&quot;e5d4&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;f7f5&quot;,&quot;e5f6&quot;,&quot;d4d3&quot;,&quot;c2d3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La spinta in e5 apre la diagonale verso h7 e minaccia il matto. Il pedone f deve avanzare e viene catturato en passant.&quot;,&quot;id&quot;:&quot;li-2CZXM&quot;,&quot;tit&quot;:&quot;Lichess 2CZXM · difficoltà 1709&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2bq1rk1/2p2p2/3p3p/2bP2p1/4Pp2/3Q1P1P/2B1RP2/6K1 b - -&quot;,&quot;prima&quot;:&quot;c8h3&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;f7f5&quot;,&quot;e5f6&quot;,&quot;f8f7&quot;,&quot;d3g6&quot;,&quot;g8f8&quot;,&quot;g6h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La spinta in e5 apre la diagonale della donna verso h7. Il pedone cattura poi en passant e il re nero resta scoperto.&quot;,&quot;id&quot;:&quot;li-PcP43&quot;,&quot;tit&quot;:&quot;Lichess PcP43 · difficoltà 1720&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2bq2nr/1pNp1k1p/2nQppp1/8/r1P1P3/4B3/P4PPP/R3KB1R w KQ -&quot;,&quot;prima&quot;:&quot;c7e6&quot;,&quot;linea&quot;:[&quot;d7e6&quot;,&quot;d6d8&quot;,&quot;c6d8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone d cattura il cavallo. La donna in d8 sembra persa, ma il cavallo in c6 riprende e il pezzo resta guadagnato.&quot;,&quot;id&quot;:&quot;li-F3eOe&quot;,&quot;tit&quot;:&quot;Lichess F3eOe · difficoltà 1744&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/1pp3pn/p1pb3p/4pp2/4P2q/2NPB3/PPP1QP1N/3RR2K w - -&quot;,&quot;prima&quot;:&quot;e4f5&quot;,&quot;linea&quot;:[&quot;e5e4&quot;,&quot;f2f4&quot;,&quot;e4f3&quot;,&quot;e2f2&quot;,&quot;d6g3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La spinta in e4 apre la diagonale dell’alfiere in d6 verso h2. Per difendersi il Bianco indebolisce ancora il proprio re.&quot;,&quot;id&quot;:&quot;li-ewvsw&quot;,&quot;tit&quot;:&quot;Lichess ewvsw · difficoltà 1768&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/4b1pp/p3pp2/1p1pB2P/7q/1BN2Q2/PP3P1P/R2R2K1 w - -&quot;,&quot;prima&quot;:&quot;d1d4&quot;,&quot;linea&quot;:[&quot;f6e5&quot;,&quot;d4h4&quot;,&quot;f8f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone cattura l’alfiere e apre la colonna f. Il Bianco prende la donna, la torre nera prende quella bianca e resta un pezzo in più.&quot;,&quot;id&quot;:&quot;li-lo5JV&quot;,&quot;tit&quot;:&quot;Lichess lo5JV · difficoltà 1862&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3rk2/p4p1Q/2p2q1p/1p1nN3/3b1P2/P2B4/1P4PP/R4R1K b - -&quot;,&quot;prima&quot;:&quot;d4e5&quot;,&quot;linea&quot;:[&quot;f4e5&quot;,&quot;f6g7&quot;,&quot;f1f7&quot;,&quot;g7f7&quot;,&quot;a1f1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone cattura l’alfiere e apre la colonna f alla torre. La donna nera è attaccata e il re è sulla stessa linea.&quot;,&quot;id&quot;:&quot;li-qtnmh&quot;,&quot;tit&quot;:&quot;Lichess qtnmh · difficoltà 1884&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;b2r1r2/2R2p1k/pp3qpp/3p4/5PP1/P4B1P/1PPQ4/2KR4 w - -&quot;,&quot;prima&quot;:&quot;d2b4&quot;,&quot;linea&quot;:[&quot;d5d4&quot;,&quot;f3a8&quot;,&quot;f6f4&quot;,&quot;c1b1&quot;,&quot;f4c7&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La spinta in d4 scopre l’alfiere in a8 e chiude la diagonale della donna bianca verso f4, che resta indifeso.&quot;,&quot;id&quot;:&quot;li-aFZ8E&quot;,&quot;tit&quot;:&quot;Lichess aFZ8E · difficoltà 2078&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb2k1r/pp6/2p5/3pP3/3P1Qpb/3B2n1/PPP5/RN4K1 b - -&quot;,&quot;prima&quot;:&quot;f8g7&quot;,&quot;linea&quot;:[&quot;e5e6&quot;,&quot;c8e6&quot;,&quot;f4e5&quot;,&quot;h4f6&quot;,&quot;e5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone si sacrifica in e6 per liberare la casa e5. Da lì la donna dà scacco e guadagna un pezzo.&quot;,&quot;id&quot;:&quot;li-IkcYr&quot;,&quot;tit&quot;:&quot;Lichess IkcYr · difficoltà 2093&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qk2r/1p3pp1/p1n2b1p/4p3/8/2PB3P/P2QNPP1/1R2K2R w Kkq -&quot;,&quot;prima&quot;:&quot;b1b7&quot;,&quot;linea&quot;:[&quot;e5e4&quot;,&quot;d3e4&quot;,&quot;d8d2&quot;,&quot;e1d2&quot;,&quot;e8c8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone attira l’alfiere e lascia scoperta la donna in d2. Dopo il cambio l’arrocco lungo dà scacco e attacca la torre in b7.&quot;,&quot;id&quot;:&quot;li-fqHdU&quot;,&quot;tit&quot;:&quot;Lichess fqHdU · difficoltà 2177&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r2r/2kR1pQp/b7/p1p1P3/8/2q1B3/P4PPP/1K5R b - -&quot;,&quot;prima&quot;:&quot;c7d7&quot;,&quot;linea&quot;:[&quot;e5e6&quot;,&quot;d7e6&quot;,&quot;g7c3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco del pedone attira il re e scopre la donna in g7 verso c3. La donna nera è indifesa.&quot;,&quot;id&quot;:&quot;li-w79Rm&quot;,&quot;tit&quot;:&quot;Lichess w79Rm · difficoltà 2197&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Prova con un pedone centrale. Quale linea apre, o quale pezzo attacca?&quot;},&quot;id&quot;:&quot;sc32-69&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
