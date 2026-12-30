/* SCACCHI, CAPITOLO 9 — testi originali. File generato da SCACCHI/generatori/cap09.py: non modificare a mano. */
LIBRO.capitoli.sc9.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "e3 e d8. Il Nero è avanti di 2 punti.",
     "tito": "Quello che resta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;3r2k1/pp3ppp/2n5/8/8/2N1B3/PP3PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;e3&quot;,&quot;d8&quot;],&quot;si&quot;:&quot;Alfiere contro torre, 3 contro 5. Il Nero è avanti di 2 punti.&quot;,&quot;aiuto&quot;:&quot;I cavalli si pareggiano e i pedoni sono cinque per parte. Restano un pezzo bianco e uno nero.&quot;,&quot;id&quot;:&quot;sc9-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Si cancellano i cavalli e i cinque pedoni per parte. Al Bianco resta un alfiere (3), al Nero una torre (5).",
     "t": "Conta per differenza. Cancella a mente i pezzi e i pedoni che i due giocatori hanno in ugual numero, poi tocca i due pezzi che restano, oltre ai re."
    },
    {
     "l": 2,
     "s": "g1. Il Bianco è avanti di 1 punto.",
     "tito": "Il conto lungo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;2r3k1/1b3ppp/p2qp3/8/3P4/1P3N2/P4PPP/3QR1K1 w - -&quot;,&quot;sol&quot;:[&quot;g1&quot;],&quot;si&quot;:&quot;Cavallo e alfiere valgono uguale. La differenza la fanno i pedoni, sei contro cinque.&quot;,&quot;per&quot;:{&quot;g8&quot;:&quot;Il Nero ha un pedone in meno. Conta i pedoni a uno a uno.&quot;},&quot;aiuto&quot;:&quot;Rispondi toccando uno dei due re.&quot;,&quot;id&quot;:&quot;sc9-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Donne e torri si pareggiano, il cavallo bianco pareggia l’alfiere nero. Restano i pedoni. Quelli bianchi sono sei, a2, b3, d4, f2, g2 e h2. Quelli neri sono cinque, a6, e6, f7, g7 e h7.",
     "t": "Fai il bilancio del materiale e tocca il re di chi è in vantaggio."
    },
    {
     "l": 2,
     "s": "18…&nbsp;Dxd1+ 19.&nbsp;Txd1 Txd1+ 20.&nbsp;Axd1 Axd1",
     "tito": "Entrate e uscite",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1rk1/1p3ppp/p2q4/2p1P3/2P3b1/4RnP1/PP3PBP/R2Q2K1 w - -&quot;,&quot;prima&quot;:&quot;g2f3&quot;,&quot;linea&quot;:[&quot;d6d1&quot;,&quot;a1d1&quot;,&quot;d8d1&quot;,&quot;f3d1&quot;,&quot;g4d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc9-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero prende la donna (+10), una torre (+5) e l’alfiere (+3), in tutto 18 punti. Il Bianco prende la donna e una torre, 15 punti. Il bilancio della serie è +3 per il Nero.",
     "t": "Tutte le catture avvengono sulla stessa casa. Gioca la serie fino in fondo, sommando separatamente i punti che entrano e quelli che escono.",
     "tag": "Lichess JSVrR"
    },
    {
     "l": 2,
     "s": "4.&nbsp;dxe5 Axf3 5.&nbsp;Dxf3 dxe5",
     "tito": "Il prestito",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rn1qkbnr/ppp2ppp/3p4/4p3/3PP1b1/5N2/PPP2PPP/RNBQKB1R w KQkq - 1 4&quot;,&quot;mosse&quot;:[&quot;d4e5&quot;,&quot;g4f3&quot;,&quot;d1f3&quot;,&quot;d6e5&quot;],&quot;note&quot;:{&quot;1&quot;:&quot;Conto +1.&quot;,&quot;2&quot;:&quot;Conto −2.&quot;,&quot;3&quot;:&quot;Conto +1.&quot;},&quot;si&quot;:&quot;Conto 0. Pedone per pedone, cavallo per alfiere.&quot;,&quot;id&quot;:&quot;sc9-4&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco prende il pedone in e5 (+1), il Nero il cavallo in f3 (−2), il Bianco l’alfiere (+1), il Nero il pedone in e5 (0). Il conto finale è pari.",
     "t": "Gioca per tutti e due <b>4.&nbsp;dxe5 Axf3 5.&nbsp;Dxf3 dxe5</b>. A ogni cattura aggiorna a mente il conto del Bianco, partendo da zero."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Per sapere chi è avanti basta contare i pezzi che i due giocatori non hanno in comune.&quot;,1,&quot;I pezzi uguali si cancellano e la differenza non cambia.&quot;],[&quot;Il bilancio va fatto subito dopo la propria cattura.&quot;,0,&quot;Va fatto alla fine, quando nessuno ha più catture utili.&quot;],[&quot;Chi ha preso più pezzi è sempre in vantaggio.&quot;,0,&quot;Conta il valore. Due cavalli valgono meno di una donna.&quot;],[&quot;Scambiare un cavallo con un alfiere lascia il conto in pari.&quot;,1,&quot;Valgono 3 punti tutti e due.&quot;]],&quot;id&quot;:&quot;sc9-5&quot;}\"></div>",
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
     "s": "c3, f3, e1",
     "tito": "I difensori di e4",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4r1k1/pb3ppp/5n2/8/4P3/2N2P2/PP4PP/4R1K1 b - -&quot;,&quot;sol&quot;:[&quot;c3&quot;,&quot;f3&quot;,&quot;e1&quot;],&quot;si&quot;:&quot;Tre difensori.&quot;,&quot;aiuto&quot;:&quot;Chiediti chi potrebbe riprendere se un pezzo nero catturasse in e4.&quot;,&quot;id&quot;:&quot;sc9-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c3, il pedone in f3 e la torre in e1 possono riprendere in e4.",
     "t": "Tocca tutti i pezzi e i pedoni bianchi che difendono il pedone in e4."
    },
    {
     "l": 2,
     "s": "2.&nbsp;Cxe4",
     "tito": "Una cattura sbagliata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4r1k1/pb3ppp/5n2/8/4P3/2N2P2/PP4PP/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;f6e4&quot;,&quot;sol&quot;:[&quot;c3e4&quot;],&quot;si&quot;:&quot;Un cavallo per un pedone. Con tre difensori contro tre attaccanti la cattura non riusciva.&quot;,&quot;no&quot;:{&quot;f3e4&quot;:&quot;Guadagni il pezzo anche così, ma il pedone in e4 diventa il bersaglio della torre e dell’alfiere. C’è una ripresa più solida.&quot;,&quot;e1e4&quot;:&quot;La torre riprende, ma l’alfiere in b7 la cattura. Conviene riprendere con chi vale meno.&quot;},&quot;altro&quot;:&quot;In e4 c’è un cavallo nero che si può catturare.&quot;,&quot;id&quot;:&quot;sc9-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Gli attaccanti erano tre, alfiere in b7, cavallo in f6 e torre in e8. Anche i difensori erano tre, e uno era un pedone. Dopo la ripresa il Nero ha dato 3 punti per 1. Il Bianco riprende con il cavallo perché il pedone in f3 resta a proteggerlo. Con fxe4 guadagnerebbe lo stesso, ma il pedone in e4 diventerebbe il bersaglio di torre e alfiere.",
     "t": "Il Nero cattura il pedone in e4 con il cavallo, ma i difensori sono quanti gli attaccanti. Riprendi con il pezzo che resterà ben protetto da un pedone."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Cxd5",
     "tito": "Con che cosa si comincia?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r1rk1/pp3ppp/5n2/3p4/8/2N4P/PP1R1PP1/3R2K1 w - -&quot;,&quot;sol&quot;:[&quot;c3d5&quot;],&quot;si&quot;:&quot;Si comincia dal pezzo che vale meno.&quot;,&quot;no&quot;:{&quot;d2d5&quot;:&quot;Dopo Cxd5 Txd5 Txd5 Cxd5 avresti dato due torri per una torre, un cavallo e un pedone.&quot;},&quot;altro&quot;:&quot;Cerca una cattura in d5.&quot;,&quot;id&quot;:&quot;sc9-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Attaccanti tre, difensori due. Dopo <b>1.&nbsp;Cxd5 Cxd5 2.&nbsp;Txd5 Txd5 3.&nbsp;Txd5</b> il Bianco ha preso 9 punti e ne ha dati 8. Cominciando con la torre ne prenderebbe 9 dandone 10.",
     "t": "Il pedone in d5 si può guadagnare. Gioca la prima cattura."
    },
    {
     "l": 2,
     "s": "1… f6",
     "tito": "Rinforzare la difesa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r3r1k1/ppp2ppp/2n5/4p3/8/2P2N1P/PP2RPP1/4R1K1 b - -&quot;,&quot;sol&quot;:[&quot;f7f6&quot;],&quot;si&quot;:&quot;Tre difensori contro tre attaccanti, e il primo a riprendere è un pedone.&quot;,&quot;no&quot;:{&quot;a8d8&quot;:&quot;In d8 la torre non difende e5.&quot;,&quot;g8f8&quot;:&quot;Il re in f8 non difende e5.&quot;},&quot;altro&quot;:&quot;Il nuovo difensore deve poter catturare in e5, ed è meglio se vale poco.&quot;,&quot;id&quot;:&quot;sc9-9&quot;}\"></div>",
     "nr": 1,
     "sv": "In e5 gli attaccanti sono tre e i difensori due. Il pedone in f6 diventa il terzo difensore, e il più economico. Una torre in d8 non controllerebbe e5.",
     "t": "Tocca al Nero. Il pedone in e5 è attaccato tre volte e difeso due. Aggiungi il difensore che vale meno."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Con due attaccanti contro un difensore la cattura riesce sempre.&quot;,0,&quot;Se il difensore è un pedone e gli attaccanti sono pezzi pesanti, si perde materiale.&quot;],[&quot;Una serie di catture si può interrompere in qualsiasi momento.&quot;,1,&quot;Riprendere è una scelta, a meno che ci sia uno scacco da parare.&quot;],[&quot;Un pedone è un ottimo difensore perché vale poco.&quot;,1,&quot;Chi cattura per primo rischia di dare un pezzo per un pedone.&quot;],[&quot;Conviene cominciare le catture con il pezzo più forte.&quot;,0,&quot;Si comincia con quello che vale meno.&quot;]],&quot;id&quot;:&quot;sc9-10&quot;}\"></div>",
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
     "s": "c6",
     "tito": "Il punto debole",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2rq1rk1/5p1p/p1nn2p1/1p1pb3/8/1P1P1PNN/P4QPP/2R1RB1K w - -&quot;,&quot;sol&quot;:[&quot;c6&quot;],&quot;si&quot;:&quot;Tolto il cavallo, l’alfiere resta solo.&quot;,&quot;aiuto&quot;:&quot;Chi potrebbe riprendere in e5?&quot;,&quot;id&quot;:&quot;sc9-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c6 è l’unico pezzo che protegge l’alfiere in e5. Se viene eliminato, la torre in e1 può catturare.",
     "t": "Tocca il pezzo nero che difende l’alfiere in e5."
    },
    {
     "l": 1,
     "s": "18.&nbsp;Dxd7 Axd7 19.&nbsp;Txe7",
     "tito": "Prima le donne",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/4b1pp/p4p2/1b6/5BQ1/8/PPP2PPP/R3R1K1 b - -&quot;,&quot;prima&quot;:&quot;d8d7&quot;,&quot;linea&quot;:[&quot;g4d7&quot;,&quot;b5d7&quot;,&quot;e1e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc9-12&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in d7 era l’unico difensore dell’alfiere in e7. Dopo il cambio delle donne l’altro alfiere riprende in d7, ma la torre in e1 cattura l’alfiere rimasto indifeso.",
     "t": "Il Nero ha appena giocato Dd7. La sua donna ha un compito di troppo. Trova la sequenza che guadagna un pezzo.",
     "tag": "Lichess obqVG"
    },
    {
     "l": 2,
     "s": "17.&nbsp;Axf6 Dxf6 18.&nbsp;Dxg4",
     "tito": "Il cavallo che protegge",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/p1p2pp1/3p1n1p/1p6/4P1b1/1P4Q1/1B1N1PPP/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;f8e8&quot;,&quot;linea&quot;:[&quot;b2f6&quot;,&quot;d8f6&quot;,&quot;g3g4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc9-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in f6 difendeva l’alfiere in g4. L’alfiere bianco lo elimina, la donna nera riprende, e la donna bianca cattura in g4. Un alfiere per un cavallo e un alfiere.",
     "t": "Che cosa difende l’alfiere nero in g4? Elimina il difensore.",
     "tag": "Lichess kUgC9"
    },
    {
     "l": 2,
     "s": "28…&nbsp;exd2 29.&nbsp;Txd2 Txb7",
     "tito": "Prima la donna, poi la torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1rB1r3/1q2bk1p/p2p1np1/3Pp3/2P5/1PN1p1P1/P2Q1P1P/3RR1K1 w - -&quot;,&quot;prima&quot;:&quot;c8b7&quot;,&quot;linea&quot;:[&quot;e3d2&quot;,&quot;d1d2&quot;,&quot;b8b7&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc9-14&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere bianco in b7 ha appena preso un pezzo, e la torre in b8 può riprendere. C’è però qualcosa di più grosso. Il pedone cattura la donna in d2, la torre bianca riprende e solo allora il Nero cattura in b7. L’alfiere nel frattempo non ha avuto il tempo di fuggire.",
     "t": "Il Bianco ha appena catturato in b7. Riprendere subito è la scelta migliore?",
     "tag": "Lichess Se1Sg"
    },
    {
     "l": 3,
     "s": "28.&nbsp;dxe7 Txe7 29.&nbsp;Txc3",
     "tito": "Due catture possibili",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k5/1pprr1pp/p2P1p2/8/PP3B2/2R4P/4nPPK/2R5 b - -&quot;,&quot;prima&quot;:&quot;e2c3&quot;,&quot;linea&quot;:[&quot;d6e7&quot;,&quot;d7e7&quot;,&quot;c1c3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc9-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha appena catturato in c3. Prima di riprendere, il pedone in d6 prende la torre in e7. Quando la torre nera riprende, la torre bianca cattura il cavallo in c3. Entrano 8 punti ed esce un pedone.",
     "t": "Il cavallo nero ha appena catturato in c3. Hai un modo di guadagnare due volte.",
     "tag": "Lichess 6oRP4"
    },
    {
     "l": 2,
     "s": "2.&nbsp;Txc8",
     "tito": "La ripresa può aspettare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2rq1rk1/5p1p/p1Rn2p1/1p1pb3/8/1P1P1PNN/P4QPP/4RB1K b - - 0 1&quot;,&quot;prima&quot;:&quot;e5g3&quot;,&quot;sol&quot;:[&quot;c6c8&quot;],&quot;si&quot;:&quot;Una cattura intermedia. La torre, che era attaccata, si vende al prezzo più alto e attacca la donna nera.&quot;,&quot;no&quot;:{&quot;f2g3&quot;:&quot;Il Nero cattura la torre in c6 e ti restano 2 punti in meno.&quot;,&quot;h2g3&quot;:&quot;Il Nero cattura la torre in c6 e la serie ti lascia in svantaggio.&quot;},&quot;altro&quot;:&quot;La torre in c6 è attaccata. Che cosa può catturare prima di cadere?&quot;,&quot;id&quot;:&quot;sc9-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Riprendere è un diritto, non un obbligo. La torre in c6 era attaccata, e invece di perderla per riprendere in g3 il Bianco le fa catturare la torre in c8. Alla fine della serie il conto è +3 per il Bianco.",
     "t": "Il Nero ha appena inserito una cattura in g3 e attacca la tua donna. La ripresa in g3 è permessa, ma non obbligatoria. Trova di meglio."
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "12.&nbsp;Axc6+ bxc6 13.&nbsp;Dxd4",
     "tito": "La donna presa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3kbnr/pp3ppp/2n1p3/3qP3/3B4/5B1P/PP3PP1/RN1QK2R b KQkq -&quot;,&quot;prima&quot;:&quot;d5d4&quot;,&quot;linea&quot;:[&quot;f3c6&quot;,&quot;b7c6&quot;,&quot;d1d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc9-17&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera ha appena catturato in d4. L’alfiere prende il cavallo in c6 con scacco, e il Nero deve occuparsi del re. Subito dopo la donna bianca cattura quella nera.",
     "t": "La donna nera ha catturato in d4 e attacca la tua. Puoi fare meglio di un cambio alla pari.",
     "tag": "Lichess t1U7J"
    },
    {
     "l": 1,
     "s": "28.&nbsp;Dxh5+ Rg8 29.&nbsp;Txg1+",
     "tito": "Un pedone di passaggio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r7/1p2q1rk/2np4/p3pp1p/2P5/PN6/1P2QP2/2KR2R1 b - -&quot;,&quot;prima&quot;:&quot;g7g1&quot;,&quot;linea&quot;:[&quot;e2h5&quot;,&quot;h7g8&quot;,&quot;d1g1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc9-18&quot;}\"></div>",
     "nr": 1,
     "sv": "È lo schema visto nel paragrafo. La donna cattura il pedone in h5 con scacco, il re si sposta e la torre in g1 aspetta il suo destino. Anche la ripresa finale arriva con scacco.",
     "t": "La torre nera ha appena catturato in g1. Prima di riprenderla c’è qualcosa da incassare.",
     "tag": "Lichess lRXzw"
    },
    {
     "l": 2,
     "s": "39…&nbsp;Txf1+ 40.&nbsp;Rxf1 Txd2",
     "tito": "Torre contro torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r3k/8/p6p/1p4p1/5pB1/P1P4P/1P1p1R2/4rRK1 w - -&quot;,&quot;prima&quot;:&quot;f2d2&quot;,&quot;linea&quot;:[&quot;e1f1&quot;,&quot;g1f1&quot;,&quot;d8d2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc9-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero cattura la torre in f1 con scacco. Il re riprende, e solo allora cade la torre in d2, che non è difesa. Riprendendo subito in d2 il Nero avrebbe lasciato al Bianco il tempo di catturare in e1.",
     "t": "La torre bianca ha appena catturato in d2. In quale ordine conviene giocare?",
     "tag": "Lichess PTvAR"
    },
    {
     "l": 1,
     "s": "2. Dxh5+, 2. Dd3+ e 2. Dc2+",
     "tito": "L’ordine di ricerca",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;8/4q1pk/1n3p2/4p2p/8/4B1P1/P3QPKP/2r5 w - - 0 2&quot;,&quot;sol&quot;:[&quot;e2h5&quot;,&quot;e2d3&quot;,&quot;e2c2&quot;],&quot;si&quot;:&quot;Tre scacchi, e uno di loro cattura anche un pedone. Dopo gli scacchi si guardano le catture, poi le minacce.&quot;,&quot;altro&quot;:&quot;Questa mossa non dà scacco. Il re nero è in h7. Segui le diagonali e la colonna h.&quot;,&quot;id&quot;:&quot;sc9-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Nelle posizioni piene di catture si cercano prima gli scacchi, poi le catture, poi le minacce. Gli scacchi sono le mosse che lasciano meno risposte all’avversario. Fra questi tre il migliore è Dxh5+, perché cattura anche un pedone.",
     "t": "È la posizione del paragrafo, dopo la cattura della torre in c1. Il primo passo della ricerca sono gli scacchi. Trova tutti quelli del Bianco."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Dopo uno scacco intermedio l’avversario deve prima occuparsi del re.&quot;,1,&quot;Ogni altra mossa sarebbe irregolare.&quot;],[&quot;Una mossa intermedia è sempre migliore della ripresa.&quot;,0,&quot;Dipende dal conto finale.&quot;],[&quot;Si può parare uno scacco intermedio catturando il pezzo che lo dà.&quot;,1,&quot;Perciò bisogna controllare se il pezzo che dà scacco è al sicuro.&quot;],[&quot;Lo scacco intermedio serve solo a chi sta attaccando il re.&quot;,0,&quot;Spesso serve solo a guadagnare un tempo in una serie di catture.&quot;]],&quot;id&quot;:&quot;sc9-21&quot;}\"></div>",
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
     "s": "1. Txd8 Rxd8",
     "tito": "Stessa differenza, peso diverso",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r4/pp2kppp/8/8/8/2N5/PP3PPP/3R2K1 w - -&quot;,&quot;sol&quot;:[&quot;d1d8&quot;],&quot;si&quot;:&quot;Dopo la ripresa del re il conto è 8 a 5. Meno pezzi restano, più pesa quello in più.&quot;,&quot;no&quot;:{&quot;c3d5&quot;:&quot;È uno scacco, ma il vantaggio non cresce. Cerca un cambio.&quot;},&quot;altro&quot;:&quot;Cerca un cambio fra pezzi di uguale valore.&quot;,&quot;id&quot;:&quot;sc9-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Prima del cambio il conto è 13 a 10, dopo è 8 a 5. La differenza è sempre 3, ma ora il Nero ha poco più di metà del materiale del Bianco e nessun pezzo da opporre al cavallo.",
     "t": "Il Bianco ha un cavallo in più, 13 punti contro 10. Gioca il cambio alla pari che fa pesare di più il vantaggio."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Axc1",
     "tito": "L’ultimo cambio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/8/8/8/3p4/3kb3/8/2BK4 b - -&quot;,&quot;sol&quot;:[&quot;e3c1&quot;],&quot;si&quot;:&quot;Re e pedone contro re, con il re davanti al pedone.&quot;,&quot;altro&quot;:&quot;Con gli alfieri in gioco il Bianco può sacrificare il suo per l’ultimo pedone.&quot;,&quot;id&quot;:&quot;sc9-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo <b>1…&nbsp;Axc1 2.&nbsp;Rxc1 Re2</b> il re nero controlla d1 e d2 e il pedone arriva a promozione. Se invece il Nero sposta l’alfiere o il re, il Bianco può resistere e dare il proprio alfiere per il pedone.",
     "t": "Tocca al Nero, che ha un pedone in più. Trova la mossa che porta a un finale vinto."
    },
    {
     "l": 1,
     "s": "1.&nbsp;Dxd7",
     "tito": "Semplificare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/pp1q1ppp/4pn2/8/3Q4/2N1B3/PP3PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;d4d7&quot;],&quot;si&quot;:&quot;Senza le donne il Nero ha poche speranze di attacco.&quot;,&quot;altro&quot;:&quot;Cerca un cambio fra pezzi di uguale valore.&quot;,&quot;id&quot;:&quot;sc9-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha un alfiere in più e un pedone in meno. Dopo <b>1.&nbsp;Dxd7 Cxd7</b> il pezzo più pericoloso del Nero è sparito e il vantaggio pesa di più, 11 contro 9.",
     "t": "Il Bianco ha un alfiere in più per un pedone. Gioca il cambio che gli semplifica il compito."
    },
    {
     "l": 2,
     "s": "1. Dd4 oppure 1. Db3",
     "tito": "Chi vuole cambiare?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/pp3pp1/1q5p/8/8/5N2/PP3PPP/3Q2K1 w - -&quot;,&quot;sol&quot;:[&quot;d1d4&quot;,&quot;d1b3&quot;],&quot;si&quot;:&quot;Se il Nero cambia, il cavallo in più peserà ancora di più. Se si ritira, ha perso un tempo.&quot;,&quot;no&quot;:{&quot;d1d8&quot;:&quot;La donna nera cattura la tua, che in d8 non è protetta.&quot;,&quot;d1d6&quot;:&quot;La donna nera cattura la tua, che in d6 non è protetta.&quot;},&quot;altro&quot;:&quot;La donna bianca deve attaccare quella nera in b6 ed essere protetta.&quot;,&quot;id&quot;:&quot;sc9-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Con meno pezzi in gioco il cavallo in più pesa di più. In d4 la donna è protetta dal cavallo, in b3 dal pedone in a2. Il Nero farà bene a evitare il cambio, perché ha bisogno di complicazioni e la donna è il pezzo che ne crea di più.",
     "t": "Il Bianco ha un cavallo in più. Proponi il cambio delle donne, mettendo la tua in una casa in cui è protetta e attacca quella nera."
    },
    {
     "l": 2,
     "s": "1… gxf3",
     "tito": "L’ultimo pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/8/8/5k2/6p1/5P2/4BK2/8 b - -&quot;,&quot;sol&quot;:[&quot;g4f3&quot;],&quot;si&quot;:&quot;Sparisce l’ultimo pedone bianco, e con il solo alfiere non si dà matto.&quot;,&quot;no&quot;:{&quot;g4g3&quot;:&quot;Il re cattura il pedone, e il Bianco conserva il suo in f3.&quot;},&quot;altro&quot;:&quot;Con un pedone il Bianco può ancora promuovere. Quale cambio glielo toglie?&quot;,&quot;id&quot;:&quot;sc9-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la ripresa in f3 al Bianco resta soltanto l’alfiere. Re e alfiere non possono dare matto al re solo, quindi la partita è patta nonostante i 3 punti di differenza. Per questo chi è in vantaggio conserva i pedoni.",
     "t": "Il Nero ha un alfiere in meno. Trova la mossa che gli assicura la patta."
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 2,
     "s": "1. Dxe8+ Txe8 2. Txe8+",
     "tito": "Convertire in punti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3r1k1/pp3pp1/7p/2q5/8/1P4P1/P3QP1P/3RR1K1 w - -&quot;,&quot;linea&quot;:[&quot;e2e8&quot;,&quot;a8e8&quot;,&quot;e1e8&quot;],&quot;si&quot;:&quot;Dieci punti per dieci punti. Il conto è rimasto pari, e le due torri bianche collaborano sulle colonne aperte.&quot;,&quot;no&quot;:{&quot;e2e3&quot;:&quot;Così proponi il cambio delle donne. Qui si chiede invece di dare la donna per pezzi diversi che valgono, insieme, 10 punti.&quot;},&quot;altro&quot;:&quot;Quali pezzi neri valgono, insieme, quanto la donna?&quot;,&quot;id&quot;:&quot;sc9-27&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna vale 10, due torri valgono 5 + 5 = 10. Il Bianco prende due torri e dà la donna, quindi il conto della serie è pari.",
     "t": "Il Bianco può cedere la donna in cambio di pezzi per lo stesso valore. Gioca la serie di catture."
    },
    {
     "l": 2,
     "s": "f7. Sta meglio il Nero.",
     "tito": "Il cambio sospetto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r1bq4/ppp2kpp/2np1n2/2b1p3/4P3/3P4/PPP2PPP/RNBQ1RK1 w - - 0 9&quot;,&quot;sol&quot;:[&quot;f7&quot;],&quot;si&quot;:&quot;Il Nero ha tre pezzi in gioco. Il Bianco non ne ha nessuno per approfittare del re in f7.&quot;,&quot;per&quot;:{&quot;g1&quot;:&quot;Il re bianco è più al sicuro, ma quanti pezzi bianchi sono usciti dalla prima traversa?&quot;},&quot;aiuto&quot;:&quot;Rispondi toccando uno dei due re.&quot;,&quot;id&quot;:&quot;sc9-28&quot;}\"></div>",
     "nr": 1,
     "sv": "I punti sono pari, 6 contro 6. In apertura però due pezzi leggeri sviluppati lavorano più di una torre senza colonne aperte.",
     "t": "Il Bianco ha dato alfiere e cavallo per torre e pedone. I punti sono pari. Tocca il re di chi sta meglio."
    },
    {
     "l": 1,
     "s": "26.&nbsp;Axd8 Axd8 27.&nbsp;Txd7",
     "tito": "Il difensore eliminato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/1R1nbppp/8/B1p5/8/4PP2/5P1P/6K1 b - -&quot;,&quot;prima&quot;:&quot;g8f8&quot;,&quot;linea&quot;:[&quot;a5d8&quot;,&quot;e7d8&quot;,&quot;b7d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc9-29&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere cattura la torre, l’altro alfiere riprende, e la torre bianca prende il cavallo in d7. Il Bianco ha dato 3 punti e ne ha presi 8.",
     "t": "Il cavallo in d7 è attaccato e difeso. Chi lo difende si può eliminare.",
     "tag": "Lichess s7mGY"
    },
    {
     "l": 2,
     "s": "38.&nbsp;Txd6 Txd6 39.&nbsp;Axe4",
     "tito": "Una torre per due pezzi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p1r2kp/1R1n1pp1/3B4/1P1p1P2/3b4/3B1KPP/8 b - -&quot;,&quot;prima&quot;:&quot;d3e4&quot;,&quot;linea&quot;:[&quot;b6d6&quot;,&quot;d7d6&quot;,&quot;d5e4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc9-30&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura il cavallo che difendeva l’alfiere in e4. Quando la torre nera riprende, l’alfiere bianco cattura in e4. Una torre (5) per un cavallo e un alfiere (6).",
     "t": "Il Bianco ha una torre attiva, il Nero due pezzi che si proteggono. Trova il cambio conveniente.",
     "tag": "Lichess pQ5pG"
    },
    {
     "l": 2,
     "s": "19.&nbsp;Cxd7+ Axd7 20.&nbsp;Cxe1",
     "tito": "Due torri per i cavalli",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k2r3/pppr1pp1/5p1p/2N2b2/1P1P1b2/2PR1N1P/PK3PP1/4R3 b - -&quot;,&quot;prima&quot;:&quot;e8e1&quot;,&quot;linea&quot;:[&quot;c5d7&quot;,&quot;f5d7&quot;,&quot;f3e1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc9-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c5 cattura la torre in d7 con scacco. L’alfiere riprende, e l’altro cavallo prende la torre in e1. Il Bianco ha dato un cavallo per due torri.",
     "t": "La torre nera ha appena catturato in e1. Guarda che cosa attaccano i tuoi due cavalli.",
     "tag": "Lichess ms77i"
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 1,
     "s": "f7, f8, g7, h7",
     "tito": "Senza vie d’uscita",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r5kr/1ppb3p/p2p1npB/2P2pN1/3P4/1Pn4P/P5P1/4RRK1 w - - 2 7&quot;,&quot;sol&quot;:[&quot;f7&quot;,&quot;f8&quot;,&quot;g7&quot;,&quot;h7&quot;],&quot;si&quot;:&quot;Quattro case controllate, e in h8 c’è la torre nera. Un re immobile è già un compenso importante.&quot;,&quot;aiuto&quot;:&quot;Segui le mosse del cavallo in g5 e la diagonale dell’alfiere in h6. Una delle case è occupata da un pedone nero.&quot;,&quot;id&quot;:&quot;sc9-32&quot;}\"></div>",
     "nr": 1,
     "sv": "In f7 e in h7 arriva il cavallo in g5, e h7 è anche occupata da un pedone nero. In f8 e g7 arriva l’alfiere in h6. In h8 c’è la torre nera. Il re non ha nessuna mossa.",
     "t": "È la posizione della seconda risposta del paragrafo. Tocca tutte le case vicine al re nero che un pezzo bianco controlla."
    },
    {
     "l": 2,
     "s": "h8",
     "tito": "Il pezzo che non gioca",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r5kr/1ppb3p/p2p1npB/2P2pN1/3P4/1Pn4P/P5P1/4RRK1 w - - 2 7&quot;,&quot;sol&quot;:[&quot;h8&quot;],&quot;si&quot;:&quot;La torre è prigioniera del suo stesso re.&quot;,&quot;aiuto&quot;:&quot;Guarda nell’angolo.&quot;,&quot;id&quot;:&quot;sc9-33&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in h8 è chiusa fra il re in g8 e il pedone in h7. Il Nero ha 26 punti, ma 5 non partecipano.",
     "t": "Oltre al re, c’è un pezzo nero (non un pedone) che non può fare nessuna mossa. Toccalo."
    },
    {
     "l": 1,
     "s": "31.&nbsp;Ae5+ Df6 32.&nbsp;Axf6#",
     "tito": "Punti contro matto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3Q3k/pp5p/4B1p1/q7/5B1P/8/P1P3PK/8 b - -&quot;,&quot;prima&quot;:&quot;a5d8&quot;,&quot;linea&quot;:[&quot;f4e5&quot;,&quot;d8f6&quot;,&quot;e5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc9-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha 4 punti in meno, ma i suoi alfieri controllano tutte le case intorno al re. La donna nera può solo mettersi in mezzo e viene catturata con matto.",
     "t": "Il Bianco ha due alfieri contro una donna. Il conto è sfavorevole. Quanto conta?",
     "tag": "Lichess 0j27F"
    },
    {
     "l": 2,
     "s": "26…&nbsp;Ae3+ 27.&nbsp;Rb1 Td1#",
     "tito": "Una donna di troppo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;Qn1r4/p5p1/2B4p/7R/6p1/6P1/PPP2b1P/2K3k1 w - -&quot;,&quot;prima&quot;:&quot;c6h1&quot;,&quot;linea&quot;:[&quot;f2e3&quot;,&quot;c1b1&quot;,&quot;d8d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc9-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha una donna in più, ma è in a8, lontana dal suo re. L’alfiere dà scacco, il re ha una sola casa e la torre dà matto in d1.",
     "t": "Il Nero è in svantaggio di 8 punti. Guarda dov’è la donna bianca e dov’è il suo re.",
     "tag": "Lichess uNlrz"
    },
    {
     "l": 2,
     "s": "5… 0-0",
     "tito": "Che cosa fare con troppi pezzi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r3k2r/1ppb3p/p2p2p1/2Pq1pB1/3Pn3/1PQ2N1P/P5P1/4RRK1 b kq - 0 4&quot;,&quot;sol&quot;:[&quot;e8g8&quot;],&quot;si&quot;:&quot;Il re è al riparo e la torre entra in gioco. Ora il pedone in più è un vantaggio vero.&quot;,&quot;altro&quot;:&quot;Il re è ancora al centro. Con quale mossa si allontana in fretta dalla colonna e?&quot;,&quot;id&quot;:&quot;sc9-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha restituito un pezzo e gli resta un pedone in più. Il vantaggio di materiale serve solo se si arriva a usarlo, e per questo il re va messo al sicuro.",
     "t": "È la terza risposta del paragrafo. Il Nero ha restituito un pezzo e conserva un pedone in più. Completa la difesa mettendo al sicuro il re."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Chi ha più punti sta sempre meglio.&quot;,0,&quot;I punti non tengono conto della posizione del re e dei pezzi.&quot;],[&quot;Un forte vantaggio di sviluppo può essere un compenso per un pedone.&quot;,1,&quot;I pezzi già in gioco possono attaccare prima che l’avversario si organizzi.&quot;],[&quot;Il compenso può svanire se non lo si usa in tempo.&quot;,1,&quot;Se l’avversario completa lo sviluppo e mette al sicuro il re, resta solo il materiale in meno.&quot;],[&quot;Con molto materiale in più non serve arroccare.&quot;,0,&quot;È proprio il re esposto a dare speranze a chi è in svantaggio.&quot;]],&quot;id&quot;:&quot;sc9-37&quot;}\"></div>",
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
     "l": 1,
     "s": "1.&nbsp;e4 c5 2.&nbsp;Cf3 Cc6 3.&nbsp;Cc3 e6 4.&nbsp;d4 cxd4 5.&nbsp;Cxd4 a6 6.&nbsp;Ae2 Dc7 7.&nbsp;0-0 Cge7 8.&nbsp;Cdb5",
     "tito": "Rigioca l’apertura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;mosse&quot;:[&quot;e2e4&quot;,&quot;c7c5&quot;,&quot;g1f3&quot;,&quot;b8c6&quot;,&quot;b1c3&quot;,&quot;e7e6&quot;,&quot;d2d4&quot;,&quot;c5d4&quot;,&quot;f3d4&quot;,&quot;a7a6&quot;,&quot;f1e2&quot;,&quot;d8c7&quot;,&quot;e1g1&quot;,&quot;g8e7&quot;,&quot;d4b5&quot;],&quot;note&quot;:{&quot;13&quot;:&quot;Il cavallo in e7 chiude l’alfiere in f8.&quot;},&quot;si&quot;:&quot;Il cavallo si offre in b5 per aprire all’altro la strada verso d6.&quot;,&quot;id&quot;:&quot;sc9-38&quot;}\"></div>",
     "nr": 1,
     "t": "Leggi la notazione e gioca le prime mosse della partita, fino al sacrificio del cavallo."
    },
    {
     "l": 1,
     "s": "10.&nbsp;Cd6#",
     "tito": "Il ritorno a casa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1kb1r/1pqpnppp/2n1p3/1N6/4P3/8/PPP1BPPP/R1BQ1RK1 b kq - 0 9&quot;,&quot;prima&quot;:&quot;c7d8&quot;,&quot;sol&quot;:[&quot;b5d6&quot;],&quot;si&quot;:&quot;Scaccomatto.&quot;,&quot;altro&quot;:&quot;Cerca uno scacco a cui il re non può sfuggire.&quot;,&quot;id&quot;:&quot;sc9-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco e il re è circondato dai propri pezzi. L’alfiere in f8 non può catturare perché in e7 c’è un cavallo.",
     "t": "La donna nera torna in d8. Dai scaccomatto in una mossa."
    },
    {
     "l": 2,
     "s": "d6",
     "tito": "La casa abbandonata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r1b1kb1r/1pqpnppp/p1n1p3/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 w kq - 4 8&quot;,&quot;sol&quot;:[&quot;d6&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;f8&quot;,&quot;d6&quot;]],&quot;r&quot;:[&quot;e7&quot;,&quot;d6&quot;]},&quot;si&quot;:&quot;Il Bianco porterà un cavallo proprio in d6.&quot;,&quot;per&quot;:{&quot;c5&quot;:&quot;Anche c5 non è più controllata dall’alfiere, ma da lì un cavallo non darebbe scacco.&quot;,&quot;b4&quot;:&quot;Anche b4 non è più controllata dall’alfiere, ma da lì un cavallo non darebbe scacco.&quot;,&quot;e7&quot;:&quot;In e7 c’è il cavallo nero che chiude la diagonale. Prosegui oltre.&quot;},&quot;aiuto&quot;:&quot;Segui la diagonale che parte da f8. Da quale casa un cavallo attacca e8?&quot;,&quot;id&quot;:&quot;sc9-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il cavallo in e7 la diagonale dell’alfiere in f8 è chiusa. In d6 un cavallo bianco darebbe scacco e l’alfiere non potrebbe catturarlo.",
     "t": "Il Nero ha appena giocato il cavallo da g8 in e7, e così l’alfiere in f8 non controlla più la sua diagonale. Tocca la casa di quella diagonale da cui un cavallo bianco darebbe scacco al re."
    },
    {
     "l": 3,
     "s": "14. Cd6+",
     "tito": "Quanto valeva la torre?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1kb1r/1p1pnNpp/2n1p3/q7/4P3/4B3/PPP1BPPP/R2Q1RK1 w - - 1 14&quot;,&quot;sol&quot;:[&quot;f7d6&quot;],&quot;si&quot;:&quot;Uno scacco, e il re resta al centro. Il cavallo attivo vale più della torre nell’angolo.&quot;,&quot;no&quot;:{&quot;f7h8&quot;:&quot;Guadagni una torre e resti in vantaggio, ma il cavallo finisce nell’angolo e l’attacco si spegne. C’è molto di meglio.&quot;,&quot;e3b6&quot;:&quot;La donna nera cattura l’alfiere.&quot;},&quot;altro&quot;:&quot;Cerca prima gli scacchi.&quot;,&quot;id&quot;:&quot;sc9-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Con Cxh8 il Bianco avrebbe preso una torre e sarebbe stato avanti di 4 punti, cioè −3 per il cavallo ceduto, +1 e +1 per i pedoni in b5 e f7, +5 per la torre. Tornando in d6 con scacco conserva invece l’attacco. Dopo 14… Rd8 il cavallo va in c4 e attacca la donna.",
     "t": "La torre in h8 è in presa e varrebbe un vantaggio di 4 punti. Zukertort vide di meglio. Trova la mossa che non lascia respirare il re."
    },
    {
     "l": 3,
     "s": "16.&nbsp;Ab6+ Re8 17.&nbsp;Cd6#",
     "tito": "La donna in a4",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bk1b1r/1p1pn1pp/2n1p3/q7/2N1P3/4B3/PPP1BPPP/R2Q1RK1 b - - 4 15&quot;,&quot;prima&quot;:&quot;a5a4&quot;,&quot;linea&quot;:[&quot;e3b6&quot;,&quot;d8e8&quot;,&quot;c4d6&quot;],&quot;si&quot;:&quot;Il cavallo in d6 colpisce di nuovo.&quot;,&quot;id&quot;:&quot;sc9-42&quot;}\"></div>",
     "nr": 1,
     "sv": "In a4 la donna non controlla più d6. L’alfiere dà scacco in b6, il re deve tornare in e8 e il cavallo dà matto.",
     "t": "In questa variante il Nero gioca la donna in a4. Trova il matto in due mosse."
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "5…&nbsp;d5",
     "tito": "Un cavallo in prestito",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5&quot;,&quot;prima&quot;:&quot;c3e4&quot;,&quot;sol&quot;:[&quot;d7d5&quot;],&quot;si&quot;:&quot;Un pedone che attacca due pezzi.&quot;,&quot;altro&quot;:&quot;Quale mossa attacca due pezzi bianchi nello stesso momento?&quot;,&quot;id&quot;:&quot;sc9-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca insieme l’alfiere in c4 e il cavallo in e4. Uno dei due cadrà e il materiale tornerà pari.",
     "t": "Il Nero ha dato un cavallo per un pedone. Riprenditi il pezzo."
    },
    {
     "l": 2,
     "s": "11.&nbsp;Axf7+ Rxf7 12.&nbsp;Ce5+ Rg8 13.&nbsp;Cxg4",
     "tito": "Attirare il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1qkb1r/4pppp/2p2n2/pp6/3P1Bb1/PBN2N2/1PP3PP/R2QKR2 b Qkq -&quot;,&quot;prima&quot;:&quot;a5a4&quot;,&quot;linea&quot;:[&quot;b3f7&quot;,&quot;e8f7&quot;,&quot;f3e5&quot;,&quot;f7g8&quot;,&quot;e5g4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc9-44&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si sacrifica in f7. Il re riprende e il cavallo entra in e5 con scacco, attaccando anche l’alfiere in g4. Il Bianco ha dato un alfiere e ha preso un pedone e un alfiere.",
     "t": "Il Bianco può cedere un alfiere e riprendersi tutto con un pedone in più.",
     "tag": "Lichess asmpV"
    },
    {
     "l": 1,
     "s": "34.&nbsp;Txh7+ Rxh7 35.&nbsp;Dh5#",
     "tito": "La colonna h",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r2k/1p1q2pp/5bn1/p1p1p2R/4P3/1BP2QBP/PP6/7K b - -&quot;,&quot;prima&quot;:&quot;e8d8&quot;,&quot;linea&quot;:[&quot;h5h7&quot;,&quot;h8h7&quot;,&quot;f3h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc9-45&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura in h7 e costringe il re a riprendere. La donna dà matto in h5, perché il re non trova case libere.",
     "t": "Una torre per un pedone. Trova il matto in due mosse.",
     "tag": "Lichess BvA1Q"
    },
    {
     "l": 3,
     "s": "37…&nbsp;Txg2+ 38.&nbsp;Rxg2 Ce3+ 39.&nbsp;Rf3 Cxc2",
     "tito": "Una torre per un cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3k1p2/4p1pp/pp1nP3/5P1P/P5P1/1PR2K1r/4N3 w - -&quot;,&quot;prima&quot;:&quot;e1g2&quot;,&quot;linea&quot;:[&quot;h2g2&quot;,&quot;f2g2&quot;,&quot;d5e3&quot;,&quot;g2f3&quot;,&quot;e3c2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc9-46&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre nera cattura il cavallo in g2 e il re deve riprendere. Il cavallo in e3 dà scacco e attacca la torre in c2. Il conto finale è una torre per un cavallo e una torre.",
     "t": "Il Nero dà una torre per un cavallo. Come si riprende il materiale?",
     "tag": "Lichess uGDKX"
    },
    {
     "l": 2,
     "s": "1… Te1#",
     "tito": "Un regalo sospetto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r7/5ppk/7p/4r3/Q7/8/5PPP/6K1 w - -&quot;,&quot;prima&quot;:&quot;a4a8&quot;,&quot;sol&quot;:[&quot;e5e1&quot;],&quot;si&quot;:&quot;Scaccomatto. Un’offerta va controllata, né accettata né rifiutata per principio.&quot;,&quot;altro&quot;:&quot;Che cosa difendeva la donna bianca quando era in a4?&quot;,&quot;id&quot;:&quot;sc9-47&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna bianca difendeva la casa e1. Andando a prendere la torre in a8 l’ha abbandonata, e il re è chiuso dai suoi pedoni. Prima di accettare un pezzo si cercano gli scacchi e le catture che l’avversario avrà dopo la presa.",
     "t": "Il Nero aveva lasciato una torre indifesa e il Bianco l’ha presa subito. Mostra perché era un regalo sospetto."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un sacrificio temporaneo restituisce il materiale dopo poche mosse.&quot;,1,&quot;È un prestito, spesso con un guadagno finale.&quot;],[&quot;Chi riceve un sacrificio deve accettarlo.&quot;,0,&quot;A volte rifiutare è la difesa migliore.&quot;],[&quot;Se una serie di mosse porta al matto, il materiale ceduto non conta.&quot;,1,&quot;La partita finisce con lo scaccomatto.&quot;],[&quot;Perdere un pezzo per distrazione è un sacrificio.&quot;,0,&quot;Il sacrificio è una scelta calcolata.&quot;]],&quot;id&quot;:&quot;sc9-48&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc9.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Nove posizioni di partite giocate su Lichess. Prima di muovere fai il bilancio del materiale, poi rifallo alla fine della sequenza.",
    "es": [
     {
      "l": 1,
      "s": "1.&nbsp;Dxe8#",
      "tito": "1. Indifesa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2k1r3/1pp2pp1/3b3p/4P2q/Q4Pn1/2N5/PP3P1P/n1B1R1K1 w - -&quot;,&quot;gira&quot;:0,&quot;sol&quot;:[&quot;a4e8&quot;],&quot;si&quot;:&quot;Pezzo indifeso e re senza case.&quot;,&quot;id&quot;:&quot;sc9-49&quot;}\"></div>",
      "nr": 1,
      "sv": "Nessun pezzo nero protegge la torre in e8. La donna la cattura e dà scacco lungo l’ottava traversa. Il re non può andare in b8 e d8, che sono sulla stessa linea, né in d7, controllata dalla donna, e b7 e c7 sono occupate dai suoi pedoni. Il Nero era avanti di 2 punti, ma il matto chiude ogni conto.",
      "t": "Il Nero ha 2 punti in più, ma un suo pezzo non è difeso. Trova la cattura che dà scaccomatto.",
      "tag": "Lichess X2KNH"
     },
     {
      "l": 1,
      "s": "1.&nbsp;Cxe7+ Rf7 2.&nbsp;Axe3",
      "tito": "2. Venduto a caro prezzo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/3bb1pp/p1Nppn2/1p4B1/4P3/2N1q3/PPP3PP/1K1R1B1R w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;c6e7&quot;,&quot;g8f7&quot;,&quot;g5e3&quot;],&quot;si&quot;:&quot;Prima lo scacco, poi la donna.&quot;,&quot;id&quot;:&quot;sc9-50&quot;}\"></div>",
      "nr": 1,
      "sv": "Riprendendo subito la donna in e3 il Bianco lascerebbe al Nero il tempo di catturare in c6, e il conto tornerebbe pari. Il cavallo in c6, che è attaccato, prende invece l’alfiere in e7 con scacco. Il re si sposta e la donna è ancora lì. Alla fine il re potrà riprendere il cavallo, ma il Bianco avrà preso 13 punti dandone 3.",
      "t": "La donna nera ha appena catturato in e3 e il tuo cavallo in c6 è attaccato. Trova la cattura intermedia.",
      "tag": "Lichess qEZzF"
     },
     {
      "l": 2,
      "s": "1…&nbsp;Axd2 2.&nbsp;Axd2 axb6",
      "tito": "3. Donna o cavallo?",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k2r/pp3pp1/1Np1pn1p/8/1b3B2/7B/1PPQ1P2/1K1R2R1 b kq -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;b4d2&quot;,&quot;f4d2&quot;,&quot;a7b6&quot;],&quot;si&quot;:&quot;Il cavallo in b6 poteva aspettare, la donna in d2 no.&quot;,&quot;id&quot;:&quot;sc9-51&quot;}\"></div>",
      "nr": 1,
      "sv": "Se il pedone riprende subito in b6, la donna bianca si salva catturando l’alfiere in b4. Il Nero comincia quindi dalla donna. L’alfiere bianco riprende in d2, e il cavallo in b6 non ha avuto il tempo di muoversi. Il Nero prende 13 punti e ne dà 3.",
      "t": "Il cavallo bianco ha appena preso la tua donna in b6. In quale ordine riprendi il materiale?",
      "tag": "Lichess CE3pV"
     },
     {
      "l": 2,
      "s": "1.&nbsp;Txe7 Txe7 2.&nbsp;Rxg2",
      "tito": "4. Torre contro donna",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4rr2/pb2qpk1/6p1/2pp4/8/P1PQ1P1P/2B2Nn1/4R1K1 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;e1e7&quot;,&quot;e8e7&quot;,&quot;g1g2&quot;],&quot;si&quot;:&quot;Un cambio fra pezzi diversi, molto conveniente.&quot;,&quot;id&quot;:&quot;sc9-52&quot;}\"></div>",
      "nr": 1,
      "sv": "Catturando subito il cavallo in g2, il Bianco lascerebbe alla donna nera la torre in e1. La torre cattura invece la donna. Il Nero riprende, e solo allora il re prende il cavallo, che nessuno difende. Sono 13 punti presi e 5 dati.",
      "t": "Il cavallo nero ha appena catturato in g2 e la donna nera attacca la torre in e1. Trova la sequenza migliore.",
      "tag": "Lichess ifIGB"
     },
     {
      "l": 2,
      "s": "1.&nbsp;Txc8+ Txc8 2.&nbsp;Db7#",
      "tito": "5. Il difensore di b7",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;k1b3rr/p7/P2qpp2/P2n4/3PB2p/5N2/1Q4PP/2R3K1 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;c1c8&quot;,&quot;g8c8&quot;,&quot;b2b7&quot;],&quot;si&quot;:&quot;Tolto l’alfiere, il matto è immediato.&quot;,&quot;id&quot;:&quot;sc9-53&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna darebbe matto in b7, protetta dal pedone in a6, ma l’alfiere in c8 controlla la casa. La torre lo elimina con scacco. Quando la torre nera riprende, b7 è senza difesa. Il Bianco ha dato 5 punti per 3, e non importa più.",
      "t": "Il Nero ha 4 punti in più. Togli il difensore e dai matto in due mosse.",
      "tag": "Lichess 3rJDd"
     },
     {
      "l": 2,
      "s": "1…&nbsp;Dxa1+ 2.&nbsp;Re2 Txe7+",
      "tito": "6. Due bersagli",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/3bR2p/p1pp1qp1/2p2p2/P1N5/1P1P1Q1P/2P2PP1/R4K2 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;f6a1&quot;,&quot;f1e2&quot;,&quot;e8e7&quot;],&quot;si&quot;:&quot;Dieci punti in due mosse.&quot;,&quot;id&quot;:&quot;sc9-54&quot;}\"></div>",
      "nr": 1,
      "sv": "La ripresa in e7 può aspettare. La donna cattura prima la torre in a1, indifesa, e dà scacco. Il re si sposta e la torre nera prende in e7, di nuovo con scacco. Sono due torri, 10 punti, senza dare nulla.",
      "t": "La torre bianca ha appena catturato in e7. Riprendere subito è giusto, ma c’è di meglio.",
      "tag": "Lichess QU0z2"
     },
     {
      "l": 3,
      "s": "1…&nbsp;Cxc3 2.&nbsp;Axf5 Ce2+ 3.&nbsp;Rh1 exf5",
      "tito": "7. Il cavallo che torna con scacco",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b4r/pp1p1kp1/4p2p/3nPq2/8/2QB4/PP1B1PPP/R4RK1 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;d5c3&quot;,&quot;d3f5&quot;,&quot;c3e2&quot;,&quot;g1h1&quot;,&quot;e6f5&quot;],&quot;si&quot;:&quot;Lo scacco intermedio ha salvato il cavallo.&quot;,&quot;id&quot;:&quot;sc9-55&quot;}\"></div>",
      "nr": 1,
      "sv": "Dopo il cambio delle donne il cavallo in c3 è attaccato, e anche l’alfiere bianco in f5. Se il Nero riprende subito, il Bianco cattura il cavallo e il conto è pari. Il cavallo si salva in e2 con scacco, il re si sposta e il pedone cattura l’alfiere. Il Nero resta con un pezzo in più.",
      "t": "Le donne si attaccano a vicenda. Trova la sequenza che, dopo il cambio, guadagna un pezzo.",
      "tag": "Lichess 7vC56"
     },
     {
      "l": 3,
      "s": "1…&nbsp;Cxg3+ 2.&nbsp;hxg3 Dxh5+ 3.&nbsp;Ah3+ Dxh3#",
      "tito": "8. Aprire la colonna",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k5/ppp3p1/2n5/2b1Pn1R/2P5/1P4P1/PB2q1BP/R1Q4K b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;f5g3&quot;,&quot;h2g3&quot;,&quot;e2h5&quot;,&quot;g2h3&quot;,&quot;h5h3&quot;],&quot;si&quot;:&quot;Un cavallo per aprire la colonna h.&quot;,&quot;id&quot;:&quot;sc9-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo si sacrifica in g3. Il re non può andare in g1, controllata dall’alfiere in c5, quindi il pedone h deve riprendere e la colonna si apre. La donna cattura la torre con scacco, l’alfiere può solo mettersi in mezzo, e la donna lo cattura dando matto.",
      "t": "Il Bianco ha 9 punti in più. Trova il sacrificio che porta al matto in tre mosse.",
      "tag": "Lichess mA7t8"
     },
     {
      "l": 3,
      "s": "1.&nbsp;Dxh6+ gxh6 2.&nbsp;Txh6+ Rg7 3.&nbsp;Th7#",
      "tito": "9. La donna in h6",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r1k/pp1b1pp1/1q2pN1p/4P2Q/1P1p1n2/P2B3R/5PPP/2R3K1 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;h5h6&quot;,&quot;g7h6&quot;,&quot;h3h6&quot;,&quot;h8g7&quot;,&quot;h6h7&quot;],&quot;si&quot;:&quot;Dieci punti per due pedoni e il re.&quot;,&quot;id&quot;:&quot;sc9-57&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna si sacrifica in h6 e il pedone g deve riprendere, perché il cavallo in f6 controlla g8. La torre cattura in h6 con scacco e il re può andare soltanto in g7. In h7 la torre dà matto, protetta dal cavallo. L’alfiere in d3 toglie g6 e il pedone in e5 protegge il cavallo.",
      "t": "Trova il sacrificio che porta al matto in tre mosse.",
      "tag": "Lichess zZ3aY"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: le mosse intermedie",
  "gruppi": [
   {
    "istr": "Venti posizioni in cui la ripresa più naturale non è la mossa migliore. Prima di muovere cerca gli scacchi, poi le catture, e tieni il conto dei punti.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p1p1kp2/5q2/2b5/P3b3/1P5P/3P2QP/5R1K w - -&quot;,&quot;prima&quot;:&quot;f1f6&quot;,&quot;linea&quot;:[&quot;e4g2&quot;,&quot;h1g2&quot;,&quot;e7f6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La mossa intermedia cattura la donna in g2 con scacco, e l’avversario non ha il tempo di salvarsi. Nella sequenza il conto migliora di 12 punti.&quot;,&quot;id&quot;:&quot;li-IXyqT&quot;,&quot;tit&quot;:&quot;Lichess IXyqT · difficoltà 778&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1rk1/ppp1q3/5n1p/4pb2/2P1NpP1/PN1P1Q2/1P3PP1/R3R1K1 b - -&quot;,&quot;prima&quot;:&quot;f5g4&quot;,&quot;linea&quot;:[&quot;e4f6&quot;,&quot;f8f6&quot;,&quot;f3g4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La mossa intermedia cattura un cavallo in f6 con scacco, e l’avversario non ha il tempo di salvarsi. Nella sequenza il conto migliora di 3 punti.&quot;,&quot;id&quot;:&quot;li-Rjh8Q&quot;,&quot;tit&quot;:&quot;Lichess Rjh8Q · difficoltà 896&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1q1rk1/p4ppp/5b2/2pp4/8/2NQPN2/PP3PPP/2R1K2R w K -&quot;,&quot;prima&quot;:&quot;d3d5&quot;,&quot;linea&quot;:[&quot;f6c3&quot;,&quot;c1c3&quot;,&quot;d8d5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La mossa intermedia cattura un cavallo in c3 con scacco, e l’avversario non ha il tempo di salvarsi. Nella sequenza il conto migliora di 10 punti.&quot;,&quot;id&quot;:&quot;li-pVkff&quot;,&quot;tit&quot;:&quot;Lichess pVkff · difficoltà 949&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/pr3ppp/3nk3/2Q5/3Pp3/5P2/P5PP/6K1 w - -&quot;,&quot;prima&quot;:&quot;f3e4&quot;,&quot;linea&quot;:[&quot;b7b1&quot;,&quot;g1f2&quot;,&quot;d6e4&quot;,&quot;f2f3&quot;,&quot;e4c5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La mossa intermedia arriva in b1 con scacco, e l’avversario non ha il tempo di salvarsi. Nella sequenza il conto migliora di 11 punti.&quot;,&quot;id&quot;:&quot;li-o7TM4&quot;,&quot;tit&quot;:&quot;Lichess o7TM4 · difficoltà 1065&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/1RR2pp1/7p/pP1b3q/P2Qp1r1/2B3P1/5P2/6K1 b - -&quot;,&quot;prima&quot;:&quot;d5b7&quot;,&quot;linea&quot;:[&quot;d4d8&quot;,&quot;g8h7&quot;,&quot;c7b7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La mossa intermedia cattura una torre in d8 con scacco, e l’avversario non ha il tempo di salvarsi. Nella sequenza il conto migliora di 8 punti.&quot;,&quot;id&quot;:&quot;li-8eC0W&quot;,&quot;tit&quot;:&quot;Lichess 8eC0W · difficoltà 1128&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb2rk1/p4ppp/1p1qp3/2p1N3/3PPQ2/2PB4/P5PP/R4RK1 w - -&quot;,&quot;prima&quot;:&quot;e5f7&quot;,&quot;linea&quot;:[&quot;d6f4&quot;,&quot;f1f4&quot;,&quot;f8f7&quot;,&quot;f4f7&quot;,&quot;g8f7&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La mossa intermedia cattura la donna in f4, e la ripresa può aspettare. Nella sequenza il conto migliora di 3 punti.&quot;,&quot;id&quot;:&quot;li-L8PzK&quot;,&quot;tit&quot;:&quot;Lichess L8PzK · difficoltà 1190&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1r3k1/5p1p/6p1/p2Q4/4p3/q3P2P/2R2PP1/2R3K1 b - -&quot;,&quot;prima&quot;:&quot;c8c2&quot;,&quot;linea&quot;:[&quot;d5a8&quot;,&quot;g8g7&quot;,&quot;c1c2&quot;,&quot;a3a1&quot;,&quot;g1h2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La mossa intermedia cattura una torre in a8 con scacco, e l’avversario non ha il tempo di salvarsi. Nella sequenza il conto migliora di 10 punti.&quot;,&quot;id&quot;:&quot;li-o2PzB&quot;,&quot;tit&quot;:&quot;Lichess o2PzB · difficoltà 1251&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr4/1pp2ppp/1b6/pP6/P1N1n3/2P5/1B1r1PPP/1R3RK1 b - -&quot;,&quot;prima&quot;:&quot;d2f2&quot;,&quot;linea&quot;:[&quot;c4b6&quot;,&quot;c7b6&quot;,&quot;f1f2&quot;,&quot;e4f2&quot;,&quot;g1f2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La mossa intermedia cattura un alfiere in b6 con scacco, e l’avversario non ha il tempo di salvarsi. Nella sequenza il conto migliora di 3 punti.&quot;,&quot;id&quot;:&quot;li-frlQr&quot;,&quot;tit&quot;:&quot;Lichess frlQr · difficoltà 1284&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1k6/1pr5/3P3p/1R3r2/1R1K1p1P/5P2/8 b - -&quot;,&quot;prima&quot;:&quot;f4b4&quot;,&quot;linea&quot;:[&quot;d5c6&quot;,&quot;b7c6&quot;,&quot;b3b4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La mossa intermedia cattura una torre in c6 con scacco, e l’avversario non ha il tempo di salvarsi. Nella sequenza il conto migliora di 9 punti.&quot;,&quot;id&quot;:&quot;li-dtl1V&quot;,&quot;tit&quot;:&quot;Lichess dtl1V · difficoltà 1343&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/ppp2pp1/2nbqn1p/3pN3/3P4/2NB1Q2/PPP2P2/R1B1R1K1 w - -&quot;,&quot;prima&quot;:&quot;e5c6&quot;,&quot;linea&quot;:[&quot;e6e1&quot;,&quot;g1g2&quot;,&quot;b7c6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La mossa intermedia cattura una torre in e1 con scacco, e l’avversario non ha il tempo di salvarsi. Nella sequenza il conto migliora di 8 punti.&quot;,&quot;id&quot;:&quot;li-a946E&quot;,&quot;tit&quot;:&quot;Lichess a946E · difficoltà 1401&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/2p2ppp/1p2b3/6R1/3N2n1/P3P3/5rPP/4KB1R w K -&quot;,&quot;prima&quot;:&quot;g5g4&quot;,&quot;linea&quot;:[&quot;f2f1&quot;,&quot;e1f1&quot;,&quot;e6g4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La mossa intermedia cattura un alfiere in f1 con scacco, e l’avversario non ha il tempo di salvarsi. Nella sequenza il conto migliora di 3 punti.&quot;,&quot;id&quot;:&quot;li-BOVC3&quot;,&quot;tit&quot;:&quot;Lichess BOVC3 · difficoltà 1458&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rq1rk1/pp3ppp/2bQ1b2/4p3/4P3/2N2N2/PPP2PPP/2KR3R w - -&quot;,&quot;prima&quot;:&quot;f3e5&quot;,&quot;linea&quot;:[&quot;d8d6&quot;,&quot;d1d6&quot;,&quot;f6e5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La mossa intermedia cattura la donna in d6, e la ripresa può aspettare. Nella sequenza il conto migliora di 3 punti.&quot;,&quot;id&quot;:&quot;li-NC578&quot;,&quot;tit&quot;:&quot;Lichess NC578 · difficoltà 1529&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p3pk1p/1q4p1/5r2/3r4/5P1P/PP3QP1/3R2K1 w - -&quot;,&quot;prima&quot;:&quot;f2d4&quot;,&quot;linea&quot;:[&quot;f5d5&quot;,&quot;d4b6&quot;,&quot;d5d1&quot;,&quot;g1f2&quot;,&quot;a7b6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La mossa intermedia arriva in d5, e la ripresa può aspettare. Nella sequenza il conto migliora di 5 punti.&quot;,&quot;id&quot;:&quot;li-S1iSY&quot;,&quot;tit&quot;:&quot;Lichess S1iSY · difficoltà 1576&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qr1k1/1pp2ppp/1nnp1b2/p7/P1PP4/NP3B1P/1B3PP1/R2QR1K1 b - -&quot;,&quot;prima&quot;:&quot;c6d4&quot;,&quot;linea&quot;:[&quot;e1e8&quot;,&quot;d8e8&quot;,&quot;b2d4&quot;,&quot;f6d4&quot;,&quot;d1d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La mossa intermedia cattura una torre in e8 con scacco, e l’avversario non ha il tempo di salvarsi. Nella sequenza il conto migliora di 3 punti.&quot;,&quot;id&quot;:&quot;li-mearl&quot;,&quot;tit&quot;:&quot;Lichess mearl · difficoltà 1645&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn3rk1/p3ppbp/3p2p1/q1pP4/b1P1n3/1QNBPN2/PB3PPP/2R1K2R w K -&quot;,&quot;prima&quot;:&quot;b3a4&quot;,&quot;linea&quot;:[&quot;g7c3&quot;,&quot;b2c3&quot;,&quot;a5a4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La mossa intermedia cattura un cavallo in c3 con scacco, e l’avversario non ha il tempo di salvarsi. Nella sequenza il conto migliora di 10 punti.&quot;,&quot;id&quot;:&quot;li-YeU0t&quot;,&quot;tit&quot;:&quot;Lichess YeU0t · difficoltà 1707&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2rk1/pp2ppbp/2qp1np1/8/3BPP2/2N4P/PPQ3P1/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;f6e4&quot;,&quot;linea&quot;:[&quot;d4g7&quot;,&quot;g8g7&quot;,&quot;c2e4&quot;,&quot;c6e4&quot;,&quot;c3e4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La mossa intermedia cattura un alfiere in g7, e la ripresa può aspettare. Nella sequenza il conto migliora di 3 punti.&quot;,&quot;id&quot;:&quot;li-ei3TX&quot;,&quot;tit&quot;:&quot;Lichess ei3TX · difficoltà 1741&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1krq3/ppp2R1Q/3bR2p/3P4/8/8/PPP3P1/1K6 b - -&quot;,&quot;prima&quot;:&quot;e8h8&quot;,&quot;linea&quot;:[&quot;e6d6&quot;,&quot;h8h7&quot;,&quot;d6d8&quot;,&quot;c8d8&quot;,&quot;f7h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La mossa intermedia cattura un alfiere in d6, e la ripresa può aspettare. Nella sequenza il conto migliora di 3 punti.&quot;,&quot;id&quot;:&quot;li-vhWvR&quot;,&quot;tit&quot;:&quot;Lichess vhWvR · difficoltà 1782&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3k4/pppb1P1p/3p4/2P5/1P1b2qP/2nP4/P2Q1pP1/R4K2 b - -&quot;,&quot;prima&quot;:&quot;g4f5&quot;,&quot;linea&quot;:[&quot;d2g5&quot;,&quot;f5g5&quot;,&quot;f7f8q&quot;,&quot;d7e8&quot;,&quot;h4g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La mossa intermedia arriva in g5 con scacco, e l’avversario non ha il tempo di salvarsi. Nella sequenza il conto migliora di 9 punti.&quot;,&quot;id&quot;:&quot;li-Fb5EY&quot;,&quot;tit&quot;:&quot;Lichess Fb5EY · difficoltà 1827&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/pp3rpp/8/3p4/2n4P/B1PQr3/PPK1Nq2/R3R3 w - -&quot;,&quot;prima&quot;:&quot;a3c5&quot;,&quot;linea&quot;:[&quot;e3d3&quot;,&quot;c5f2&quot;,&quot;d3d2&quot;,&quot;c2c1&quot;,&quot;f7f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La mossa intermedia cattura la donna in d3, e la ripresa può aspettare. Nella sequenza il conto migliora di 3 punti.&quot;,&quot;id&quot;:&quot;li-kJTwK&quot;,&quot;tit&quot;:&quot;Lichess kJTwK · difficoltà 1867&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r1k/5rp1/2P4p/qP6/8/p3p1P1/R3Q1KP/R7 w - -&quot;,&quot;prima&quot;:&quot;a2a3&quot;,&quot;linea&quot;:[&quot;f7f2&quot;,&quot;g2g1&quot;,&quot;a5a3&quot;,&quot;a1a3&quot;,&quot;f2e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La mossa intermedia arriva in f2 con scacco, e l’avversario non ha il tempo di salvarsi. Nella sequenza il conto migliora di 5 punti.&quot;,&quot;id&quot;:&quot;li-DCLGM&quot;,&quot;tit&quot;:&quot;Lichess DCLGM · difficoltà 1900&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;C’è di meglio. Guarda prima gli scacchi, poi le altre catture.&quot;},&quot;id&quot;:&quot;sc9-58&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
