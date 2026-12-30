/* SCACCHI, CAPITOLO 13 — testi originali. File generato da SCACCHI/generatori/cap13.py: non modificare a mano. */
LIBRO.capitoli.sc13.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "d7, f7, g6 e d3",
     "tito": "Che cosa vede il cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4r1k1/2qn1p2/6p1/4N3/8/3n4/5PPP/3R2K1 w - - 0 1&quot;,&quot;sol&quot;:[&quot;d7&quot;,&quot;f7&quot;,&quot;g6&quot;,&quot;d3&quot;],&quot;si&quot;:&quot;Quattro bersagli, due pezzi e due pedoni.&quot;,&quot;aiuto&quot;:&quot;Conta sempre due case in una direzione e una di lato.&quot;,&quot;id&quot;:&quot;sc13-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Da e5 il cavallo raggiunge otto case. Su quattro di esse c’è un pezzo nero. La donna in c7 e la torre in e8 sono vicine, ma non si trovano a un salto di cavallo.",
     "t": "Tocca tutti i pezzi neri attaccati dal cavallo bianco."
    },
    {
     "l": 1,
     "s": "1… Rf8, 1… Rh8",
     "tito": "Niente scudi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;2r3k1/1p2Nppp/p1q5/8/8/1P2Q3/P4PPP/4R1K1 b - - 1 1&quot;,&quot;sol&quot;:[&quot;g8h8&quot;,&quot;g8f8&quot;],&quot;si&quot;:&quot;Sono tutte mosse di re. Contro un cavallo non si può mettere un pezzo in mezzo.&quot;,&quot;altro&quot;:&quot;Riprova.&quot;,&quot;id&quot;:&quot;sc13-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo salta direttamente sulla casa d’arrivo e fra lui e il re non c’è una strada da chiudere. Nessun pezzo nero può catturarlo, quindi resta soltanto la mossa di re.",
     "t": "Il cavallo in e7 dà scacco e nessuno può catturarlo. Gioca tutte le mosse che il Nero può fare."
    },
    {
     "l": 1,
     "s": "59.&nbsp;Cd4+ Rd3 60.&nbsp;Cxb5",
     "tito": "Un cavallo e una torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/4N3/pr6/8/7P/2k2KP1/8 b - -&quot;,&quot;prima&quot;:&quot;a5a4&quot;,&quot;linea&quot;:[&quot;e6d4&quot;,&quot;c2d3&quot;,&quot;d4b5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa d4 il cavallo dà scacco e attacca la torre in b5. Il re si sposta e la torre è persa.",
     "t": "Tocca al Bianco. Trova il doppio attacco e raccogli il guadagno.",
     "tag": "Lichess 7Pauh"
    },
    {
     "l": 1,
     "s": "43.&nbsp;Cg5+ Rg6 44.&nbsp;Cxe4",
     "tito": "La donna al centro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5ppk/3p4/3P3p/r3qp2/5N1P/6P1/5R1K b - -&quot;,&quot;prima&quot;:&quot;a4a2&quot;,&quot;linea&quot;:[&quot;f3g5&quot;,&quot;h7g6&quot;,&quot;g5e4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-4&quot;}\"></div>",
     "nr": 1,
     "sv": "Da g5 il cavallo attacca il re in h7 e la donna in e4. Nessun pezzo nero può catturarlo.",
     "t": "Tocca al Bianco. La donna nera in e4 sembra ben piazzata.",
     "tag": "Lichess X0xyV"
    },
    {
     "l": 2,
     "s": "23…&nbsp;Ce2+ 24.&nbsp;Rh1 Cxg3+",
     "tito": "Tutta la famiglia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1q1k/1ppr1ppp/1p2b3/1B2P3/3nPP2/P3B1Q1/1P4PP/2R2RK1 w - -&quot;,&quot;prima&quot;:&quot;b5d7&quot;,&quot;linea&quot;:[&quot;d4e2&quot;,&quot;g1h1&quot;,&quot;e2g3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-5&quot;}\"></div>",
     "nr": 1,
     "sv": "Da e2 il cavallo attacca il re in g1, la donna in g3 e la torre in c1. È uno scacco a tutta la famiglia.",
     "t": "Tocca al Nero. Trova una mossa che attacca tre pezzi.",
     "tag": "Lichess dQnjL"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Una torre attaccata da un cavallo non può catturarlo dalla casa in cui si trova.&quot;,1,&quot;La torre si muove su linee diritte, e il cavallo non attacca mai lungo una linea.&quot;],[&quot;Se un pezzo attaccato dal cavallo è protetto, il doppio attacco non serve.&quot;,0,&quot;Il cavallo vale 3 punti. Se il bersaglio è una torre o una donna, conviene catturarlo anche quando è protetto.&quot;],[&quot;Un cavallo può catturare un cavallo che lo attacca.&quot;,1,&quot;Fra due cavalli l’attacco è sempre reciproco.&quot;],[&quot;Un cavallo può attaccare al massimo due pezzi alla volta.&quot;,0,&quot;Può attaccarne fino a otto.&quot;]],&quot;id&quot;:&quot;sc13-6&quot;}\"></div>",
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
     "s": "f6",
     "tito": "La casa in comune",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4r1k1/8/8/8/8/8/8/6K1 w - -&quot;,&quot;sol&quot;:[&quot;f6&quot;],&quot;si&quot;:&quot;Da f6 il cavallo colpisce sia g8 sia e8.&quot;,&quot;aiuto&quot;:&quot;Cerca prima le case da cui si attacca il re in g8. Sono soltanto tre.&quot;,&quot;id&quot;:&quot;sc13-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Un cavallo attacca g8 da e7, f6 e h6. Attacca e8 da c7, d6, f6 e g7. La casa che compare in tutti e due gli elenchi è f6.",
     "t": "Tocca la casa da cui un cavallo bianco attaccherebbe insieme il re e la torre."
    },
    {
     "l": 2,
     "s": "c7, d4",
     "tito": "Due soluzioni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/4k3/1r6/8/8/8/7K w - -&quot;,&quot;sol&quot;:[&quot;c7&quot;,&quot;d4&quot;],&quot;si&quot;:&quot;Le case sono due, c7 e d4.&quot;,&quot;aiuto&quot;:&quot;I due bersagli sono su case chiare, quindi le case che cerchi sono scure.&quot;,&quot;id&quot;:&quot;sc13-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Un cavallo attacca b5 da a3, a7, c3, c7, d4 e d6. Di queste case attaccano anche e6 soltanto c7 e d4.",
     "t": "Tocca tutte le case da cui un cavallo bianco attaccherebbe insieme il re in e6 e la torre in b5."
    },
    {
     "l": 2,
     "s": "b8",
     "tito": "La prova del colore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;1r2r1k1/5ppp/8/3q4/N7/8/5PPP/6K1 w - - 0 1&quot;,&quot;sol&quot;:[&quot;b8&quot;],&quot;per&quot;:{&quot;d5&quot;:&quot;Da e7 o da f6 un cavallo attacca insieme g8 e d5.&quot;,&quot;e8&quot;:&quot;Da f6 un cavallo attacca insieme g8 ed e8.&quot;},&quot;aiuto&quot;:&quot;Confronta il colore della casa del re con quello delle case della donna e delle due torri.&quot;,&quot;dopo&quot;:{&quot;r&quot;:[&quot;b8&quot;],&quot;g&quot;:[&quot;g8&quot;,&quot;d5&quot;,&quot;e8&quot;]},&quot;si&quot;:&quot;Le case b8 e g8 hanno colori diversi, quindi il doppio non esiste.&quot;,&quot;id&quot;:&quot;sc13-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re in g8, la donna in d5 e la torre in e8 sono su case chiare. La torre in b8 è su una casa scura. Un cavallo attacca sempre case di un solo colore, quello opposto alla casa in cui si trova.",
     "t": "Il Bianco cerca un doppio attacco di cavallo sul re e su un altro pezzo. Con uno dei tre pezzi pesanti neri è impossibile, da qualunque casa. Toccalo."
    },
    {
     "l": 3,
     "s": "39.&nbsp;Cd6+ Re5 40.&nbsp;Cc4+ Re4 41.&nbsp;Cxa3",
     "tito": "Due salti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4N3/p5R1/1p2ppk1/3n3p/7P/r5P1/5P2/6K1 b - -&quot;,&quot;prima&quot;:&quot;g6f5&quot;,&quot;linea&quot;:[&quot;e8d6&quot;,&quot;f5e5&quot;,&quot;d6c4&quot;,&quot;e5e4&quot;,&quot;c4a3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Due salti riportano il cavallo sul colore di partenza. Il primo è servito a mettere il re sulla casa giusta.&quot;,&quot;id&quot;:&quot;sc13-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo parte da e8, una casa chiara. Per tornare su una casa chiara gli servono due salti. Il primo, in d6, è uno scacco e porta il re in e5, una casa scura come a3. Il secondo, in c4, attacca insieme il re e la torre.",
     "t": "Tocca al Bianco. Con un salto solo il cavallo non arriva a nessun doppio attacco, con due sì. Vinci la torre in a3.",
     "tag": "Lichess DAXPH"
    },
    {
     "l": 2,
     "s": "25…&nbsp;Cf3+ 26.&nbsp;Rg2 Cxd2",
     "tito": "Un cavallo al centro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5r1/1p3p1k/2pp2qp/p1b1nN2/P3P3/1PN4P/1P1Q1PPK/3R1R2 w - -&quot;,&quot;prima&quot;:&quot;g2g4&quot;,&quot;linea&quot;:[&quot;e5f3&quot;,&quot;h2g2&quot;,&quot;f3d2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re in h2 e la donna in d2 sono su case scure, come il cavallo in e5. La casa in comune è f3, da cui partono lo scacco e l’attacco alla donna.",
     "t": "Tocca al Nero. Fai la prova del colore e trova la casa.",
     "tag": "Lichess igZCX"
    },
    {
     "l": 2,
     "s": "34…&nbsp;Cd3 35.&nbsp;De3 Cxe1",
     "tito": "Senza scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rq2k1/5p2/4pQp1/1p6/p2P3P/P5P1/1n3PB1/4R1K1 w - -&quot;,&quot;prima&quot;:&quot;f6e5&quot;,&quot;linea&quot;:[&quot;b2d3&quot;,&quot;e5e3&quot;,&quot;d3e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Da d3 il cavallo attacca la donna in e5 e la torre in e1. Non c’è lo scacco, ma la donna deve muoversi e la torre cade.",
     "t": "Tocca al Nero. Questa volta il re non c’entra.",
     "tag": "Lichess BMBWC"
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 2,
     "s": "5…&nbsp;Cxf2",
     "tito": "Lo stesso colpo in f2",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rnbqk2r/pppp1ppp/8/2b1p3/4P1n1/P2P1N2/1PP2PPP/RNBQKB1R w KQkq - 1 5&quot;,&quot;prima&quot;:&quot;h2h3&quot;,&quot;sol&quot;:[&quot;g4f2&quot;],&quot;si&quot;:&quot;È la casa f7 vista dalla parte del Nero. Il cavallo attacca donna e torre.&quot;,&quot;no&quot;:{&quot;c5f2&quot;:&quot;È uno scacco, ma il re va in e2 e il pedone in h3 attacca ancora il tuo cavallo.&quot;,&quot;g4f6&quot;:&quot;Il cavallo si salva, ma poteva andare in una casa molto migliore.&quot;},&quot;altro&quot;:&quot;L’alfiere in c5 e il cavallo guardano la stessa casa.&quot;,&quot;id&quot;:&quot;sc13-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo è protetto dall’alfiere in c5 e attacca la donna in d1 e la torre in h1. Se il Bianco salva la donna, il Nero prende un pedone e una torre, 6 punti. Anche se poi perde il cavallo, 3 punti, ne guadagna 3.",
     "t": "Il Bianco vuole cacciare il cavallo in g4 con il pedone. Mostragli che era la mossa sbagliata."
    },
    {
     "l": 2,
     "s": "a8",
     "tito": "L’arrocco come difesa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r4rk1/ppN1bppp/5n2/4p3/4P3/8/PPP2PBP/3R1RK1 b - - 0 1&quot;,&quot;sol&quot;:[&quot;a8&quot;],&quot;per&quot;:{&quot;g8&quot;:&quot;Il re non è più in e8 e il cavallo non gli dà scacco.&quot;,&quot;f8&quot;:&quot;Dopo l’arrocco la torre è in f8, lontana dal cavallo.&quot;,&quot;e7&quot;:&quot;Il cavallo è accanto all’alfiere, ma non lo attacca. Salta, non cammina.&quot;},&quot;aiuto&quot;:&quot;Conta due case in una direzione e una di lato a partire da c7.&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;c7&quot;,&quot;a8&quot;,1]]},&quot;si&quot;:&quot;Un bersaglio solo e nessuno scacco. Il Nero sposta la torre e non perde materiale.&quot;,&quot;id&quot;:&quot;sc13-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il re in e8 il salto in c7 sarebbe stato uno scacco e la torre in a8 sarebbe caduta. Dopo l’arrocco il re è in g8. Il cavallo attacca ancora la torre, ma il Nero ha una mossa per spostarla.",
     "t": "Il Nero ha arroccato in tempo e solo dopo il cavallo bianco è entrato in c7. Tocca l’unico pezzo nero che il cavallo attacca."
    },
    {
     "l": 1,
     "s": "14…&nbsp;Cc2+ 15.&nbsp;Rd1 Cxa1",
     "tito": "Il re al centro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2bq1rk1/2p2ppp/1p2pn2/1PPp4/1n1P1P2/5N2/3N1PPP/Q3KB1R w K -&quot;,&quot;prima&quot;:&quot;c5c6&quot;,&quot;linea&quot;:[&quot;b4c2&quot;,&quot;e1d1&quot;,&quot;c2a1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c2 dà scacco e attacca la donna, che si trova in a1 al posto della torre. Il re deve muovere e la donna è perduta.",
     "t": "Tocca al Nero. Il re bianco non ha ancora arroccato.",
     "tag": "Lichess mhKnA"
    },
    {
     "l": 1,
     "s": "20…&nbsp;Cc2+ 21.&nbsp;Rf1 Cxa3",
     "tito": "Un bersaglio diverso",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qk2r/5pp1/2pPp1p1/p2p4/1n1P4/Q2BP2P/P4PP1/1R2K2R w Kkq -&quot;,&quot;prima&quot;:&quot;d3e2&quot;,&quot;linea&quot;:[&quot;b4c2&quot;,&quot;e1f1&quot;,&quot;c2a3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Da c2 il cavallo attacca il re in e1 e la donna in a3. La casa è la stessa, il secondo bersaglio no.",
     "t": "Tocca al Nero. Il cavallo ha una casa molto comoda.",
     "tag": "Lichess UCrjQ"
    },
    {
     "l": 2,
     "s": "14.&nbsp;Cxf7 Db6 15.&nbsp;Cxh8",
     "tito": "Un pedone molto difeso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qk2r/3bppbp/p1n2np1/1p2P1N1/3P4/1PP5/1P4PP/RNBQ1RK1 b kq -&quot;,&quot;prima&quot;:&quot;f6h5&quot;,&quot;linea&quot;:[&quot;g5f7&quot;,&quot;d8b6&quot;,&quot;f7h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-17&quot;}\"></div>",
     "nr": 1,
     "sv": "In f7 il cavallo attacca la donna in d8 e la torre in h8. Il re non può catturarlo, perché f7 è protetta dalla torre in f1. La donna si salva e la torre nera è persa.",
     "t": "Tocca al Bianco. Il Nero non ha ancora arroccato.",
     "tag": "Lichess djb3v"
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 2,
     "s": "b6, c7",
     "tito": "Alla fine della corsa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;N1bq2k1/pp1nbrpp/3p1n2/4p3/3PP3/2N5/PPP2PPP/R1BQK2R b KQ - 0 10&quot;,&quot;sol&quot;:[&quot;b6&quot;,&quot;c7&quot;],&quot;si&quot;:&quot;Le uscite sono due, e il Nero le controlla tutte e due. Per questo il Bianco non può dirsi in netto vantaggio.&quot;,&quot;aiuto&quot;:&quot;Dall’angolo un cavallo ha soltanto due salti.&quot;,&quot;id&quot;:&quot;sc13-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Da a8 il cavallo può uscire soltanto da b6 e da c7. La prima casa è controllata dal pedone in a7, la seconda dalla donna in d8. Il cavallo andrà probabilmente perduto, e il conto vero deve comprendere anche lui.",
     "t": "È la fine della galoppata nella difesa Philidor. Tocca tutte le case in cui il cavallo in a8 potrebbe saltare."
    },
    {
     "l": 1,
     "s": "37.&nbsp;Cf6+ Rg6 38.&nbsp;Cxg8 Rxg7 39.&nbsp;Ce7",
     "tito": "Prendere e continuare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r2/6B1/p2p4/1pp4k/4p1N1/P1P5/1P3PK1/8 b - -&quot;,&quot;prima&quot;:&quot;f8g8&quot;,&quot;linea&quot;:[&quot;g4f6&quot;,&quot;h5g6&quot;,&quot;f6g8&quot;,&quot;g6g7&quot;,&quot;g8e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Il primo salto attacca re e torre. Il re nero prende l’alfiere in g7 e attacca anche il cavallo in g8. Il Bianco allora lo ritira in e7 e resta con un cavallo in più.",
     "t": "Tocca al Bianco. Servono tre mosse, e l’ultima è una ritirata.",
     "tag": "Lichess r5mSh"
    },
    {
     "l": 2,
     "s": "16.&nbsp;Cxd5+ Dc6 17.&nbsp;Ce7+ Rb8 18.&nbsp;Cxc6+",
     "tito": "Tre scacchi di fila",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/pp3p2/1q2p2p/3pn3/8/2N5/PPQ2PPP/R4RK1 b kq -&quot;,&quot;prima&quot;:&quot;e8c8&quot;,&quot;linea&quot;:[&quot;c3d5&quot;,&quot;b6c6&quot;,&quot;d5e7&quot;,&quot;c8b8&quot;,&quot;e7c6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo apre la colonna c con uno scacco di scoperta. La donna nera deve interporsi in c6, e il salto in e7 dà scacco e la attacca.",
     "t": "Tocca al Bianco. Il cavallo in c3 copre la sua donna.",
     "tag": "Lichess XzNS4"
    },
    {
     "l": 3,
     "s": "37…&nbsp;Cd2 38.&nbsp;Dxd5 Dxd5 39.&nbsp;cxd5 Cf3+ 40.&nbsp;Rf1 Cxe1",
     "tito": "Il cavallo prende la rincorsa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p3k2/p3q2p/3p2p1/3PnpPP/2P2Q2/PP6/4R1K1 w - -&quot;,&quot;prima&quot;:&quot;c3c4&quot;,&quot;linea&quot;:[&quot;e4d2&quot;,&quot;f3d5&quot;,&quot;e6d5&quot;,&quot;c4d5&quot;,&quot;d2f3&quot;,&quot;g1f1&quot;,&quot;f3e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Da d2 il cavallo attacca la donna in f3. Dopo il cambio delle donne salta in f3 con scacco e cattura la torre in e1.",
     "t": "Tocca al Nero. Il doppio arriva dopo un cambio.",
     "tag": "Lichess 4bss5"
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 2,
     "s": "42.&nbsp;Txh6+ Rxh6 43.&nbsp;Cxf5+ Rg5 44.&nbsp;Cxd6",
     "tito": "La torre porta il re in h6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3q2kp/5p2/2P4R/4N1P1/5PK1/8 w - - 2 42&quot;,&quot;linea&quot;:[&quot;h4h6&quot;,&quot;g6h6&quot;,&quot;e3f5&quot;,&quot;h6g5&quot;,&quot;f5d6&quot;],&quot;si&quot;:&quot;Il sacrificio serviva ad attirare il re sulla casa del doppio attacco.&quot;,&quot;id&quot;:&quot;sc13-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Da f5 un cavallo attacca h6 e d6. La donna è già in d6, manca il re. La torre si sacrifica in h6 e lo obbliga ad arrivarci. Poi il cavallo cattura in f5 con scacco e prende la donna.",
     "t": "Tocca al Bianco. Guarda quali case attaccherebbe un cavallo in f5, poi porta il re nero su una di quelle.",
     "tag": "Lichess gjafK"
    },
    {
     "l": 1,
     "s": "23.&nbsp;Txf8+ Rxf8 24.&nbsp;Ch7+ Rg7 25.&nbsp;Cxf6",
     "tito": "La torre apre la strada",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4Rrk1/pbp2p2/1p1p1qp1/1B1P2Np/3n1P1P/8/PPP2QP1/2K5 b - -&quot;,&quot;prima&quot;:&quot;d4b5&quot;,&quot;linea&quot;:[&quot;e8f8&quot;,&quot;g8f8&quot;,&quot;g5h7&quot;,&quot;f8g7&quot;,&quot;h7f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-23&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura in f8 e obbliga il re a riprendere. Con il re in f8 il salto in h7 dà scacco e attacca la donna in f6.",
     "t": "Tocca al Bianco. Porta il re sulla casa giusta.",
     "tag": "Lichess bSGvq"
    },
    {
     "l": 2,
     "s": "30.&nbsp;Dxh8+ Rxh8 31.&nbsp;Cxf7+ Rg8 32.&nbsp;Cxd6",
     "tito": "Donna per torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r7/5pk1/3qpnp1/3pN3/pppP1PP1/2P2PK1/PP5Q/2R5 b - -&quot;,&quot;prima&quot;:&quot;a8h8&quot;,&quot;linea&quot;:[&quot;h2h8&quot;,&quot;g7h8&quot;,&quot;e5f7&quot;,&quot;h8g8&quot;,&quot;f7d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-24&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura la torre in h8 e il re deve riprendere. In f7 il cavallo attacca il re in h8 e la donna in d6. Alla fine il Bianco ha guadagnato una torre e un pedone.",
     "t": "Tocca al Bianco. Il cavallo in e5 guarda f7.",
     "tag": "Lichess cEerP"
    },
    {
     "l": 2,
     "s": "37.&nbsp;Txg6+ fxg6 38.&nbsp;Ce6+ Rg8 39.&nbsp;Cxc7",
     "tito": "Via il difensore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2rb3/2q2pk1/2p1R1pp/1pN5/3P3P/6P1/2Q2P2/3R2K1 b - -&quot;,&quot;prima&quot;:&quot;d8d5&quot;,&quot;linea&quot;:[&quot;e6g6&quot;,&quot;f7g6&quot;,&quot;c5e6&quot;,&quot;g7g8&quot;,&quot;e6c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-25&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre lascia libera la casa e6 e obbliga il pedone f7, che la controllava, a spostarsi in g6. Da lì il cavallo dà scacco e attacca la donna in c7.",
     "t": "Tocca al Bianco. Quale casa vorrebbe il cavallo?",
     "tag": "Lichess NFUht"
    },
    {
     "l": 3,
     "s": "30…&nbsp;Txf1 31.&nbsp;Txf1 Ce3+ 32.&nbsp;Rd3 Cxf1",
     "tito": "Cambio e forchetta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p2k1pp1/1p2p3/3nP3/5Pp1/2P5/P1K2B2/1R3N1r w - -&quot;,&quot;prima&quot;:&quot;f2g3&quot;,&quot;linea&quot;:[&quot;h1f1&quot;,&quot;b1f1&quot;,&quot;d5e3&quot;,&quot;c2d3&quot;,&quot;e3f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero cattura il cavallo in f1 e la torre bianca riprende. Da e3 il cavallo attacca il re in c2 e la torre in f1.",
     "t": "Tocca al Nero. Un cambio prepara il salto.",
     "tag": "Lichess KTLo9"
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "5…&nbsp;Dxc7",
     "tito": "Una casa sorvegliata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rn1qkbnr/ppp2pp1/3p3p/3Np3/4P1b1/5N2/PPPP1PPP/R1BQKB1R w KQkq - 0 5&quot;,&quot;prima&quot;:&quot;d5c7&quot;,&quot;sol&quot;:[&quot;d8c7&quot;],&quot;si&quot;:&quot;Prima di saltare si guarda sempre chi controlla la casa d’arrivo.&quot;,&quot;no&quot;:{&quot;e8d7&quot;:&quot;Il re si salva, ma il cavallo prende la torre in a8.&quot;},&quot;altro&quot;:&quot;Quale pezzo nero vede la casa c7?&quot;,&quot;id&quot;:&quot;sc13-27&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa c7 è controllata dalla donna in d8 e nessun pezzo bianco protegge il cavallo. Il Bianco perde un pezzo per un pedone.",
     "t": "Il cavallo bianco attacca il re in e8 e la torre in a8. È un vero doppio attacco? Rispondi con la mossa giusta."
    },
    {
     "l": 2,
     "s": "7…&nbsp;Cf3#",
     "tito": "La trappola si chiude",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1b1kbnr/pppp1Npp/8/8/2Bnq3/8/PPPP1P1P/RNBQKR2 w Qkq - 0 7&quot;,&quot;prima&quot;:&quot;c4e2&quot;,&quot;sol&quot;:[&quot;d4f3&quot;],&quot;si&quot;:&quot;Matto affogato con l’aiuto di un’inchiodatura.&quot;,&quot;no&quot;:{&quot;d4e2&quot;:&quot;Guadagna un pezzo, ma c’è di meglio. Il re bianco non ha case.&quot;,&quot;d4c2&quot;:&quot;È uno scacco, ma la donna in d1 cattura il cavallo.&quot;},&quot;altro&quot;:&quot;Il re in e1 ha tutte le case occupate o controllate.&quot;,&quot;id&quot;:&quot;sc13-28&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco è chiuso dai suoi pezzi. L’alfiere in e2 è inchiodato dalla donna in e4 e non può catturare in f3.",
     "t": "Il Bianco para lo scacco con l’alfiere. Dai matto in una mossa."
    },
    {
     "l": 3,
     "s": "1…&nbsp;Dc6",
     "tito": "Rispondere con una minaccia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r3qrk1/1bp2ppp/1p2p3/1N6/P7/1P6/2PQ1PPP/R4RK1 w - - 0 1&quot;,&quot;prima&quot;:&quot;b5c7&quot;,&quot;sol&quot;:[&quot;e8c6&quot;],&quot;si&quot;:&quot;Due minacce contro due. Quella del matto è più forte.&quot;,&quot;no&quot;:{&quot;e8d8&quot;:&quot;La donna attacca il cavallo, ma il Bianco cambia le donne e poi si ritira.&quot;,&quot;a8d8&quot;:&quot;L’idea è ingegnosa, ma il Bianco sposta la donna e conserva il pedone di vantaggio.&quot;},&quot;altro&quot;:&quot;L’alfiere in b7 guarda lontano, fino a g2.&quot;,&quot;id&quot;:&quot;sc13-29&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si salva attaccando il cavallo in c7 e minacciando matto in g2 insieme all’alfiere in b7. Il Bianco deve difendere g2 e il cavallo è perduto. Se prende la torre in a8, subisce il matto.",
     "t": "Il cavallo ha attaccato la donna in e8 e la torre in a8. Trova la mossa che rovescia la situazione."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un doppio attacco guadagna sempre materiale.&quot;,0,&quot;L’avversario può avere una mossa che risolve tutti e due i problemi.&quot;],[&quot;Un pezzo attaccato che si sposta dando scacco può salvare anche l’altro.&quot;,1,&quot;Dopo aver parato lo scacco tocca di nuovo a lui, e può mettere al sicuro il secondo pezzo.&quot;],[&quot;Un doppio di cavallo con scacco lascia all’avversario meno risposte di uno senza scacco.&quot;,1,&quot;Deve prima di tutto parare lo scacco.&quot;],[&quot;Se la casa d’arrivo è controllata, un cavallo non vi può mai saltare.&quot;,0,&quot;La mossa è regolare. Conviene però solo se il cavallo è protetto o se il guadagno vale il sacrificio.&quot;]],&quot;id&quot;:&quot;sc13-30&quot;}\"></div>",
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
     "s": "c5",
     "tito": "Dove colpisce il pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;pezzo&quot;:&quot;wP&quot;,&quot;fen&quot;:&quot;6k1/pp3pp1/1n1r3p/8/8/6P1/P4P1P/4R1K1 w - - 0 1&quot;,&quot;sol&quot;:[&quot;c5&quot;],&quot;no&quot;:{&quot;c4&quot;:&quot;Da c4 il pedone controlla b5 e d5. Gli manca un passo.&quot;,&quot;c6&quot;:&quot;Il pedone non cattura di lato. Da c6 controlla b7 e d7.&quot;,&quot;c7&quot;:&quot;Il pedone bianco cattura in avanti. Da c7 controlla b8 e d8.&quot;,&quot;a5&quot;:&quot;Da qui attacca soltanto il cavallo.&quot;,&quot;e5&quot;:&quot;Da qui attacca la torre, ma non il cavallo.&quot;},&quot;si&quot;:&quot;Né la torre né il cavallo possono catturarlo.&quot;,&quot;altro&quot;:&quot;Le due case attaccate da un pedone bianco sono una traversa più avanti, a destra e a sinistra.&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;c5&quot;,&quot;b6&quot;,1],[&quot;c5&quot;,&quot;d6&quot;,1]]},&quot;id&quot;:&quot;sc13-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in b6 e la torre in d6 sono sulla stessa traversa, con la sola colonna c in mezzo. Il pedone cattura in diagonale in avanti, quindi da c5 li attacca tutti e due.",
     "t": "Metti un pedone bianco nella casa da cui attacca insieme il cavallo in b6 e la torre in d6."
    },
    {
     "l": 1,
     "s": "51.&nbsp;f4+ Rf5 52.&nbsp;fxg5",
     "tito": "Un passo avanti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3p3p/3Pk1n1/8/2N1K3/5P2/8 b - -&quot;,&quot;prima&quot;:&quot;h6h5&quot;,&quot;linea&quot;:[&quot;f2f4&quot;,&quot;e5f5&quot;,&quot;f4g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in f4 dà scacco al re in e5 e attacca il cavallo in g5. Il re bianco in e3 lo protegge.",
     "t": "Tocca al Bianco. Basta una mossa di pedone.",
     "tag": "Lichess tYGe8"
    },
    {
     "l": 1,
     "s": "45…&nbsp;f5+ 46.&nbsp;Rg5 fxe4",
     "tito": "Tocca al Nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6p1/5p2/4k3/4NnpP/5PK1/8/8 w - -&quot;,&quot;prima&quot;:&quot;g3g4&quot;,&quot;linea&quot;:[&quot;f6f5&quot;,&quot;g4g5&quot;,&quot;f5e4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-33&quot;}\"></div>",
     "nr": 1,
     "sv": "In f5 il pedone attacca il re in g4 e il cavallo in e4. È protetto dal re in e5.",
     "t": "Tocca al Nero. Cerca la forchetta.",
     "tag": "Lichess jfgKW"
    },
    {
     "l": 2,
     "s": "30.&nbsp;f4 De7 31.&nbsp;fxe5",
     "tito": "Donna e torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1r1k1/p4p1p/6p1/2PpP1q1/8/P7/2Q2PPP/2R2RK1 b - -&quot;,&quot;prima&quot;:&quot;e8e5&quot;,&quot;linea&quot;:[&quot;f2f4&quot;,&quot;g5e7&quot;,&quot;f4e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in f4 attacca la donna in g5 e la torre in e5. La donna si allontana e la torre cade.",
     "t": "Tocca al Bianco. Due pezzi neri sono sulla quinta traversa.",
     "tag": "Lichess Tkp9I"
    },
    {
     "l": 2,
     "s": "1… Axd5",
     "tito": "Chi può rispondere?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r4rk1/pp3ppp/2n1b3/8/3P4/5N2/PP3PPP/R3R1K1 w - - 0 1&quot;,&quot;prima&quot;:&quot;d4d5&quot;,&quot;sol&quot;:[&quot;e6d5&quot;],&quot;si&quot;:&quot;Contro un alfiere, una donna o un re il pedone della forchetta deve essere protetto.&quot;,&quot;no&quot;:{&quot;c6b4&quot;:&quot;Salvi il cavallo, ma il pedone cattura l’alfiere.&quot;,&quot;e6d7&quot;:&quot;Salvi l’alfiere, ma il pedone cattura il cavallo.&quot;},&quot;altro&quot;:&quot;Uno dei due pezzi attaccati può eliminare il pedone.&quot;,&quot;id&quot;:&quot;sc13-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d5 attacca l’alfiere e il cavallo, ma nessuno lo protegge. L’alfiere si muove proprio in diagonale, quindi può catturarlo. Una torre o un cavallo non avrebbero potuto farlo.",
     "t": "Il pedone bianco ha fatto una forchetta all’alfiere e al cavallo. Dimostra che è sbagliata."
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 1,
     "s": "5.&nbsp;exd5",
     "tito": "Perché non subito?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 5 4&quot;,&quot;prima&quot;:&quot;d7d5&quot;,&quot;sol&quot;:[&quot;e4d5&quot;],&quot;no&quot;:{&quot;c4d5&quot;:&quot;Guadagni il pedone, ma il cavallo in f6 cattura l’alfiere e il Nero respira.&quot;,&quot;c3d5&quot;:&quot;Guadagni il pedone, ma il Nero prende in e4 con il cavallo e pareggia il conto.&quot;},&quot;si&quot;:&quot;Il sacrificio in e4 serve a eliminare proprio il pedone che controlla d5.&quot;,&quot;altro&quot;:&quot;Conta i pezzi bianchi che controllano d5. Quale, arrivandoci, attacca c6?&quot;,&quot;id&quot;:&quot;sc13-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e4 cattura in d5 e attacca il cavallo in c6. Il Bianco ha un pedone in più e la forchetta non c’è. Dopo 4… Cxe4 5. Cxe4, invece, quel pedone non esiste più e il cavallo ha lasciato c3.",
     "t": "Nell’esempio del «cavallo prestato» il Nero prende prima in e4 e solo dopo spinge in d5. Qui ha fretta e spinge subito. Cattura in d5 in modo da attaccare anche il cavallo in c6."
    },
    {
     "l": 2,
     "s": "4.&nbsp;Cxe5 Cxe5 5.&nbsp;d4",
     "tito": "La stessa idea con il Bianco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq - 3 3&quot;,&quot;prima&quot;:&quot;f8c5&quot;,&quot;linea&quot;:[&quot;f3e5&quot;,&quot;c6e5&quot;,&quot;d2d4&quot;],&quot;si&quot;:&quot;Il Bianco riprende un pezzo e ha un centro più forte.&quot;,&quot;id&quot;:&quot;sc13-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in e5 e l’alfiere in c5 finiscono sulla quinta traversa con la colonna d in mezzo. Il pedone in d4 è protetto dalla donna.",
     "t": "Il Nero sviluppa l’alfiere in c5. Presta un cavallo e recuperalo con una forchetta."
    },
    {
     "l": 2,
     "s": "44.&nbsp;e5 Rf7 45.&nbsp;e6+ Re7 46.&nbsp;exd7",
     "tito": "Una forchetta alla volta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/2r3pp/p7/1p1P4/4P3/7P/6PK/3R4 b - -&quot;,&quot;prima&quot;:&quot;c7d7&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;g8f7&quot;,&quot;e5e6&quot;,&quot;f7e7&quot;,&quot;e6d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-38&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone avanza in e5 minacciando di arrivare in e6. Quando ci arriva attacca il re e la torre, ed è protetto dal pedone in d5.",
     "t": "Tocca al Bianco. La prima mossa prepara la seconda.",
     "tag": "Lichess oTf8x"
    },
    {
     "l": 2,
     "s": "54…&nbsp;Te5+ 55.&nbsp;Rh4 g5+ 56.&nbsp;Rg3 gxf4+",
     "tito": "Lo scacco che prepara",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6k1/6p1/8/5RPK/8/8/4r3 w - -&quot;,&quot;prima&quot;:&quot;h4g5&quot;,&quot;linea&quot;:[&quot;e1e5&quot;,&quot;g5h4&quot;,&quot;g6g5&quot;,&quot;h4g3&quot;,&quot;g5f4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco di torre costringe il re in h4. Il pedone in g5 attacca allora il re e la torre in f4.",
     "t": "Tocca al Nero. Prima uno scacco, poi la forchetta.",
     "tag": "Lichess fQwlS"
    },
    {
     "l": 3,
     "s": "49.&nbsp;Db7+ Ra4 50.&nbsp;b3+ Ra3 51.&nbsp;bxc4",
     "tito": "Il re si avvicina",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4Q3/7p/pk4r1/2r4P/6P1/1P3K2/8 b - -&quot;,&quot;prima&quot;:&quot;g5c5&quot;,&quot;linea&quot;:[&quot;e7b7&quot;,&quot;b5a4&quot;,&quot;b2b3&quot;,&quot;a4a3&quot;,&quot;b3c4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-40&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco e spinge il re in a4. Il pedone in b3 attacca il re e la torre in c4, che cade.",
     "t": "Tocca al Bianco. Costringi il re ad andare accanto alla torre.",
     "tag": "Lichess j12Kq"
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "19.&nbsp;Ch6#",
     "tito": "La minaccia in h6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q1rk1/pb2bp1p/1p2p1p1/nP1n3Q/6N1/P2B2N1/1BP2PPP/R4RK1 b - - 1 18&quot;,&quot;prima&quot;:&quot;a8c8&quot;,&quot;sol&quot;:[&quot;g4h6&quot;],&quot;si&quot;:&quot;Per questo il Nero dovette chiudere la diagonale con 18… Af6.&quot;,&quot;altro&quot;:&quot;Il cavallo e l’alfiere in b2 lavorano insieme.&quot;,&quot;id&quot;:&quot;sc13-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco da h6. Le case g7 e h8 sono controllate dall’alfiere in b2 e il re non ha altre uscite.",
     "t": "Dopo 18. Cg4 supponiamo che il Nero non veda la minaccia e muova la torre. Dai matto."
    },
    {
     "l": 2,
     "s": "26.&nbsp;Dxf8#",
     "tito": "Se il re va in h8",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r1nrk1/p3Np1p/1p2p1pQ/nPqbR3/8/P2B4/1BP2PPP/3R2K1 b - - 11 25&quot;,&quot;prima&quot;:&quot;g8h8&quot;,&quot;sol&quot;:[&quot;h6f8&quot;],&quot;si&quot;:&quot;Il Nero doveva quindi catturare il cavallo con la donna.&quot;,&quot;altro&quot;:&quot;Conta quali case restano al re in h8.&quot;,&quot;id&quot;:&quot;sc13-42&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura la torre e il re non ha uscite. La casa g7 è controllata dalla stessa donna e il cavallo in e7 controlla g8.",
     "t": "Dopo 25. Ce7+ il Nero prova a spostare il re. Trova il matto in una mossa."
    },
    {
     "l": 2,
     "s": "d3",
     "tito": "Il pedone fermo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;2r1nr2/p3qp1k/1p2p1p1/nP1b3R/8/P2B4/1BP2PPP/3R2K1 b - - 1 27&quot;,&quot;sol&quot;:[&quot;d3&quot;],&quot;per&quot;:{&quot;b2&quot;:&quot;Questo alfiere controlla g7 e h8, ma non tocca il pedone in g6.&quot;,&quot;h5&quot;:&quot;La torre dà scacco, ma non è lei a tenere fermo il pedone.&quot;},&quot;aiuto&quot;:&quot;Che cosa si trova alle due estremità della diagonale che passa per g6?&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;d3&quot;,&quot;h7&quot;,1]]},&quot;si&quot;:&quot;È un’inchiodatura assoluta, come quelle del capitolo 10.&quot;,&quot;id&quot;:&quot;sc13-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re è in h7 e l’alfiere in d3 guarda la diagonale d3–h7. Se il pedone lasciasse g6, il re sarebbe sotto lo scacco dell’alfiere.",
     "t": "La torre in h5 dà scacco e sembra in presa, ma il pedone in g6 non può catturarla. Tocca il pezzo bianco che glielo impedisce."
    },
    {
     "l": 3,
     "s": "25.&nbsp;Ce7+ Dxe7 26.&nbsp;Dxh7+ Rxh7 27.&nbsp;Th5+ Rg8 28.&nbsp;Th8#",
     "tito": "Il compito del cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1nrk1/p4p1p/1p2p1pQ/nPqbRN2/8/P2B4/1BP2PPP/3R2K1 w - - 10 25&quot;,&quot;linea&quot;:[&quot;f5e7&quot;,&quot;c5e7&quot;,&quot;h6h7&quot;,&quot;g8h7&quot;,&quot;e5h5&quot;,&quot;h7g8&quot;,&quot;h5h8&quot;],&quot;si&quot;:&quot;Il doppio attacco è servito ad allontanare la donna nera e a preparare il sacrificio in h7.&quot;,&quot;id&quot;:&quot;sc13-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa e7 il cavallo attacca re, torre e alfiere, ma non serve a guadagnare materiale. Obbliga il Nero a catturarlo con la donna, perché se il re va in h8 la donna bianca dà matto in f8. Poi arriva il sacrificio in h7.",
     "t": "È la posizione prima della mossa 25 di Spielmann. Comincia con il doppio attacco di cavallo e dai matto in quattro mosse."
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 2,
     "s": "1…&nbsp;Te8",
     "tito": "Una torre si difende",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;3r2k1/5ppp/4P3/8/8/8/5PPP/4R1K1 w - - 0 1&quot;,&quot;prima&quot;:&quot;e6e7&quot;,&quot;sol&quot;:[&quot;d8e8&quot;],&quot;si&quot;:&quot;Il pezzo attaccato si è messo davanti al pedone.&quot;,&quot;altro&quot;:&quot;Bisogna salvare la torre e insieme fermare il pedone.&quot;,&quot;id&quot;:&quot;sc13-45&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre va sulla casa di promozione. Non può essere catturata dal pedone, che ora è bloccato, e il re nero arriverà ad attaccarlo da f8.",
     "t": "Il pedone attacca la torre in d8 e minaccia la promozione. Trova l’unica difesa."
    },
    {
     "l": 2,
     "s": "1.&nbsp;cxd8=D+",
     "tito": "Il conto della promozione",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r2k1/2P2pp1/7p/8/8/8/5PPP/6K1 w - - 0 1&quot;,&quot;sol&quot;:[&quot;c7d8q&quot;],&quot;si&quot;:&quot;Nove punti per la promozione e cinque per la torre.&quot;,&quot;no&quot;:{&quot;c7c8q&quot;:&quot;La torre in d8 cattura la nuova donna e il guadagno sparisce.&quot;,&quot;c7d8r&quot;:&quot;La torre nera è presa, ma una donna vale il doppio di una torre.&quot;},&quot;altro&quot;:&quot;Una delle due case è occupata da una torre indifesa.&quot;,&quot;id&quot;:&quot;sc13-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone che valeva 1 diventa una donna che vale 10, cioè 9 punti in più. La torre catturata ne vale altri 5. In tutto 14 punti, e nessuno può riprendere.",
     "t": "Il pedone in c7 può promuoversi in due case. Scegli quella che guadagna di più."
    },
    {
     "l": 2,
     "s": "25.&nbsp;f7+ Rg7 26.&nbsp;fxe8=C+",
     "tito": "Promuovere con scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qr1k1/7p/2p2Pp1/1p6/3P4/2P5/3Q2PP/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;a8a1&quot;,&quot;linea&quot;:[&quot;f6f7&quot;,&quot;g8g7&quot;,&quot;f7e8n&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in f7 dà scacco e attacca la torre in e8. Il Bianco la cattura promuovendo a cavallo, perché così dà di nuovo scacco e guadagna il tempo per prendere anche la torre in a1.",
     "t": "Tocca al Bianco. Attenzione alla scelta del pezzo nella promozione.",
     "tag": "Lichess ohpOu"
    },
    {
     "l": 3,
     "s": "35…&nbsp;Txd6 36.&nbsp;Txd6+ Rc5 37.&nbsp;Td1 e2",
     "tito": "Il pedone in seconda",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r3/7p/pk3r2/3R1P2/7P/4p3/PP6/1K1R4 w - -&quot;,&quot;prima&quot;:&quot;d5d6&quot;,&quot;linea&quot;:[&quot;f6d6&quot;,&quot;d1d6&quot;,&quot;b6c5&quot;,&quot;d6d1&quot;,&quot;e3e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc13-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo il cambio delle torri in d6 il re si toglie dallo scacco attaccando la torre. Quando questa torna in d1, il pedone in e2 la attacca e minaccia di promuoversi.",
     "t": "Tocca al Nero. Tre mosse, e l’ultima è un doppio attacco con promozione.",
     "tag": "Lichess bwDWe"
    }
   ]
  }
 ],
 "p11": [
  {
   "es": [
    {
     "l": 2,
     "s": "9…&nbsp;Dh4+",
     "tito": "La cattura sbagliata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r2qkb1r/ppp2ppp/8/3pP3/3pn1b1/1B3P2/PPPP2PP/RNBQK2R w KQkq - 1 9&quot;,&quot;prima&quot;:&quot;f3g4&quot;,&quot;sol&quot;:[&quot;d8h4&quot;],&quot;si&quot;:&quot;Per questo Anderssen arroccò prima di catturare.&quot;,&quot;altro&quot;:&quot;Il pedone f ha lasciato aperta una diagonale verso il re.&quot;,&quot;id&quot;:&quot;sc13-49&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco e il re bianco non ha difese comode. Se il Bianco interpone il pedone in g3, il cavallo lo cattura e attacca la torre.",
     "t": "Il Bianco non arrocca e prende subito l’alfiere. Punisci la cattura."
    },
    {
     "l": 2,
     "s": "14…&nbsp;hxg4+ 15.&nbsp;Th5 Txh5#",
     "tito": "La donna in regalo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r3k2r/ppp2pp1/8/2bpPRqp/6P1/1B1p2P1/PPPP2P1/RNBQ3K w kq - 0 14&quot;,&quot;prima&quot;:&quot;f5g5&quot;,&quot;linea&quot;:[&quot;h5g4&quot;,&quot;g5h5&quot;,&quot;h8h5&quot;],&quot;si&quot;:&quot;Il Nero ha dato la donna per aprire una colonna.&quot;,&quot;id&quot;:&quot;sc13-50&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone cattura e apre la colonna h alla torre in h8. Il re in h1 non ha case, perché l’alfiere in c5 controlla g1. La torre bianca si interpone in h5 e viene catturata con matto.",
     "t": "Il Bianco accetta la donna. Dai matto in due mosse."
    },
    {
     "l": 3,
     "s": "10.&nbsp;De1",
     "tito": "La mossa che mancò",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2qkb1r/ppp2ppp/8/3pP3/3pn1b1/1B3P2/PPPP2PP/RNBQ1RK1 b kq - 2 9&quot;,&quot;prima&quot;:&quot;d4d3&quot;,&quot;sol&quot;:[&quot;d1e1&quot;],&quot;si&quot;:&quot;La donna non è più sulla linea dell’alfiere, e la forchetta torna a funzionare.&quot;,&quot;no&quot;:{&quot;f3g4&quot;:&quot;È la mossa giocata, e il Nero ottiene un attacco decisivo.&quot;,&quot;f3e4&quot;:&quot;L’alfiere cattura la donna in d1.&quot;},&quot;altro&quot;:&quot;La donna in d1 è attaccata attraverso il pedone in f3. Dove starebbe meglio?&quot;,&quot;id&quot;:&quot;sc13-51&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna esce dalla diagonale dell’alfiere in g4, quindi la minaccia di catturare in e4 diventa reale. Inoltre difende la casa h4 e la diagonale verso g3.",
     "t": "Anderssen prese l’alfiere e perse. Trova la mossa di donna che conserva il vantaggio."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nella partita la forchetta guadagnò davvero un pezzo.&quot;,1,&quot;Il Bianco catturò l’alfiere in g4, ma pagò con l’attacco al re.&quot;],[&quot;Il Nero dimenticò due pezzi in presa per distrazione.&quot;,0,&quot;Li offrì di proposito, per guadagnare tempo e aprire linee.&quot;],[&quot;Chi è in ritardo di sviluppo deve essere più prudente nel guadagnare materiale.&quot;,1,&quot;Ogni cattura costa un tempo, e l’avversario lo usa per attaccare.&quot;],[&quot;Una forchetta può restare sulla scacchiera per più di una mossa.&quot;,1,&quot;Finché i due pezzi non possono salvarsi, la minaccia resta. Bisogna però che l’avversario non abbia di meglio.&quot;]],&quot;id&quot;:&quot;sc13-52&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc13.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Nove posizioni di partite giocate su Lichess. In ognuna si guadagna materiale con un doppio attacco di cavallo o di pedone. Il codice permette di ritrovare il problema sul sito.",
    "es": [
     {
      "l": 1,
      "s": "15.&nbsp;Cb5+ Rd8 16.&nbsp;Cxd4",
      "tito": "Meglio di un cambio",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2b1r/ppk1p1p1/2n4p/4p3/3qQ3/2N5/PP3PPP/R1B2RK1 w - - 1 15&quot;,&quot;linea&quot;:[&quot;c3b5&quot;,&quot;c7d8&quot;,&quot;b5d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il Bianco potrebbe cambiare le donne, ma il salto in b5 dà scacco al re in c7 e attacca la donna in d4. Il cavallo la cattura senza dare nulla in cambio.&quot;,&quot;id&quot;:&quot;sc13-53&quot;}\"></div>",
      "nr": 1,
      "sv": "Il Bianco potrebbe cambiare le donne, ma il salto in b5 dà scacco al re in c7 e attacca la donna in d4. Il cavallo la cattura senza dare nulla in cambio.",
      "t": "Tocca al Bianco. Le due donne si attaccano a vicenda. Trova qualcosa di meglio del cambio.",
      "tag": "Lichess QFhNr"
     },
     {
      "l": 1,
      "s": "16.&nbsp;Ce7+ Rb8 17.&nbsp;Cxd5",
      "tito": "Contro l’arrocco lungo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr3r/ppp2ppp/2N5/3q4/3P1P2/1P2P3/P5PP/RN1n1RK1 w - - 0 16&quot;,&quot;linea&quot;:[&quot;c6e7&quot;,&quot;c8b8&quot;,&quot;e7d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re in c8 e la donna in d5 sono su case chiare, come il cavallo in c6. Da e7 il cavallo li attacca tutti e due.&quot;,&quot;id&quot;:&quot;sc13-54&quot;}\"></div>",
      "nr": 1,
      "sv": "Il re in c8 e la donna in d5 sono su case chiare, come il cavallo in c6. Da e7 il cavallo li attacca tutti e due.",
      "t": "Tocca al Bianco. Il re nero ha arroccato sul lato di donna.",
      "tag": "Lichess 8vVY9"
     },
     {
      "l": 1,
      "s": "16…&nbsp;Ce2+ 17.&nbsp;Rg2 Cxc3",
      "tito": "La donna in c3",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q2k1/ppp2ppp/8/8/3n4/P1Q2P2/5P1P/R1B2RK1 b - - 0 16&quot;,&quot;linea&quot;:[&quot;d4e2&quot;,&quot;g1g2&quot;,&quot;e2c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Da e2 il cavallo dà scacco al re in g1 e attacca la donna in c3. Nessun pezzo bianco può catturarlo.&quot;,&quot;id&quot;:&quot;sc13-55&quot;}\"></div>",
      "nr": 1,
      "sv": "Da e2 il cavallo dà scacco al re in g1 e attacca la donna in c3. Nessun pezzo bianco può catturarlo.",
      "t": "Tocca al Nero. Il cavallo in d4 ha molte case, una sola è quella giusta.",
      "tag": "Lichess m1BaC"
     },
     {
      "l": 2,
      "s": "21…&nbsp;f5 22.&nbsp;De2 fxe4",
      "tito": "Sulla quarta traversa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1br2rk1/ppq2ppp/2p5/8/3PR1Q1/1P4P1/PB3P1P/2R3K1 b - - 0 21&quot;,&quot;linea&quot;:[&quot;f7f5&quot;,&quot;g4e2&quot;,&quot;f5e4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone in f5 attacca la donna in g4 e la torre in e4. Fra i due pezzi c’è soltanto la colonna f. La donna si salva e la torre è persa.&quot;,&quot;id&quot;:&quot;sc13-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone in f5 attacca la donna in g4 e la torre in e4. Fra i due pezzi c’è soltanto la colonna f. La donna si salva e la torre è persa.",
      "t": "Tocca al Nero. Due pezzi bianchi sono sulla quarta traversa.",
      "tag": "Lichess BhRab"
     },
     {
      "l": 2,
      "s": "19.&nbsp;f4 Dg4 20.&nbsp;fxe5",
      "tito": "Sulla quinta traversa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/pp3pb1/2p4p/3prbq1/8/1BN5/PPPQ1PP1/2KR3R w - - 0 19&quot;,&quot;linea&quot;:[&quot;f2f4&quot;,&quot;g5g4&quot;,&quot;f4e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna in g5 e la torre in e5 sono separate da una colonna. Il pedone in f4 le attacca insieme e nessuna delle due può catturarlo senza perdere materiale.&quot;,&quot;id&quot;:&quot;sc13-57&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna in g5 e la torre in e5 sono separate da una colonna. Il pedone in f4 le attacca insieme e nessuna delle due può catturarlo senza perdere materiale.",
      "t": "Tocca al Bianco. Trova la mossa di pedone.",
      "tag": "Lichess 49zjG"
     },
     {
      "l": 2,
      "s": "19…&nbsp;f5 20.&nbsp;Df3 fxe4",
      "tito": "La donna difende, ma non basta",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r1qr1k1/1pp1npbp/p5p1/8/3PN1Q1/2B1P3/PP3PPP/2R2RK1 b - - 5 19&quot;,&quot;linea&quot;:[&quot;f7f5&quot;,&quot;g4f3&quot;,&quot;f5e4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna si sposta in f3 per proteggere il cavallo. Il pedone lo cattura lo stesso, perché vale meno, e in e4 attacca di nuovo la donna.&quot;,&quot;id&quot;:&quot;sc13-58&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna si sposta in f3 per proteggere il cavallo. Il pedone lo cattura lo stesso, perché vale meno, e in e4 attacca di nuovo la donna.",
      "t": "Tocca al Nero. Uno dei due pezzi bianchi attaccati andrà perduto.",
      "tag": "Lichess enVwn"
     },
     {
      "l": 3,
      "s": "18.&nbsp;Cxd7 Dxa4 19.&nbsp;Cb6 Db5 20.&nbsp;Cxa8",
      "tito": "Un alfiere, poi una torre",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/3b1ppn/p1pp3p/2N5/B4q2/7P/PPP2PP1/R3Q1K1 w - - 0 18&quot;,&quot;linea&quot;:[&quot;c5d7&quot;,&quot;f4a4&quot;,&quot;d7b6&quot;,&quot;a4b5&quot;,&quot;b6a8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo cattura l’alfiere in d7 e la donna nera prende quello in a4. Ora la donna in a4 e la torre in a8 sono sulle case attaccate da b6. Alla fine il Bianco ha guadagnato una torre.&quot;,&quot;id&quot;:&quot;sc13-59&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo cattura l’alfiere in d7 e la donna nera prende quello in a4. Ora la donna in a4 e la torre in a8 sono sulle case attaccate da b6. Alla fine il Bianco ha guadagnato una torre.",
      "t": "Tocca al Bianco. Dopo la prima cattura immagina dove andrà la donna nera.",
      "tag": "Lichess N9EY9"
     },
     {
      "l": 3,
      "s": "21.&nbsp;Cf6+ Rg7 22.&nbsp;Ch5+ Rh8 23.&nbsp;Cxf4",
      "tito": "Due scacchi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1rk1/pp3p1p/2n1p3/5p2/3p1qN1/2PQ1P2/PP3KP1/7R w - - 0 21&quot;,&quot;linea&quot;:[&quot;g4f6&quot;,&quot;g8g7&quot;,&quot;f6h5&quot;,&quot;g7h8&quot;,&quot;h5f4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Dopo lo scacco in f6 il re ha due case. In h8 subirebbe il matto della torre, che cattura in h7. In g7 arriva il secondo scacco da h5, che attacca anche la donna in f4.&quot;,&quot;id&quot;:&quot;sc13-60&quot;}\"></div>",
      "nr": 1,
      "sv": "Dopo lo scacco in f6 il re ha due case. In h8 subirebbe il matto della torre, che cattura in h7. In g7 arriva il secondo scacco da h5, che attacca anche la donna in f4.",
      "t": "Tocca al Bianco. Il primo scacco porta il re dove serve.",
      "tag": "Lichess J3Mi0"
     },
     {
      "l": 3,
      "s": "17.&nbsp;Cxe5 Axd1 18.&nbsp;Cxf7+ Rg8 19.&nbsp;Cxd8",
      "tito": "L’inchiodatura si rompe",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qr2k/pp3pp1/3p1b2/2p1nB1b/4P3/2P2N2/P2N1P1P/R2Q1KR1 w - - 3 17&quot;,&quot;linea&quot;:[&quot;f3e5&quot;,&quot;h5d1&quot;,&quot;e5f7&quot;,&quot;h8g8&quot;,&quot;f7d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in f3 è inchiodato alla donna, ma l’inchiodatura è relativa e il Bianco può muoverlo. Se l’alfiere prende la donna, il cavallo cattura in f7 con scacco e poi la donna nera. Resta in presa anche l’alfiere in d1.&quot;,&quot;id&quot;:&quot;sc13-61&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in f3 è inchiodato alla donna, ma l’inchiodatura è relativa e il Bianco può muoverlo. Se l’alfiere prende la donna, il cavallo cattura in f7 con scacco e poi la donna nera. Resta in presa anche l’alfiere in d1.",
      "t": "Tocca al Bianco. Il cavallo in f3 è inchiodato. Può muoversi lo stesso?",
      "tag": "Lichess pO65u"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: doppi di cavallo e forchette",
  "gruppi": [
   {
    "istr": "Venti problemi di Lichess, dal più facile al più difficile. In ognuno il colpo decisivo è un doppio attacco di cavallo o di pedone, a volte preparato da uno scacco o da un cambio.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3k1/pp4pp/5b2/3N4/2p5/2Pn4/PP4PP/R1B3K1 b - -&quot;,&quot;prima&quot;:&quot;f6e5&quot;,&quot;linea&quot;:[&quot;d5e7&quot;,&quot;g8f7&quot;,&quot;e7c8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in e7 attacca insieme il re e una torre.&quot;,&quot;id&quot;:&quot;li-pkCto&quot;,&quot;tit&quot;:&quot;Lichess pkCto · difficoltà 624&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1p6/1P3p2/2P2pk1/7N/3K4/r6R b - -&quot;,&quot;prima&quot;:&quot;a1h1&quot;,&quot;linea&quot;:[&quot;h3f2&quot;,&quot;g4g3&quot;,&quot;f2h1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in f2 attacca insieme il re e una torre.&quot;,&quot;id&quot;:&quot;li-OKCkA&quot;,&quot;tit&quot;:&quot;Lichess OKCkA · difficoltà 702&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/1p6/1P6/1kBpp3/8/2K5 w - -&quot;,&quot;prima&quot;:&quot;c3e1&quot;,&quot;linea&quot;:[&quot;d3d2&quot;,&quot;e1d2&quot;,&quot;e3d2&quot;,&quot;c1d2&quot;,&quot;b3b4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone in d2 attacca insieme il re e un alfiere.&quot;,&quot;id&quot;:&quot;li-wGj8y&quot;,&quot;tit&quot;:&quot;Lichess wGj8y · difficoltà 705&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/ppQ2ppp/1p1P4/4PB1b/1P1n3P/6B1/P4PP1/2q3K1 w - -&quot;,&quot;prima&quot;:&quot;c7c1&quot;,&quot;linea&quot;:[&quot;d4e2&quot;,&quot;g1h2&quot;,&quot;e2c1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo in e2 attacca insieme il re e la donna.&quot;,&quot;id&quot;:&quot;li-wElh5&quot;,&quot;tit&quot;:&quot;Lichess wElh5 · difficoltà 792&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1b6/1p1k1ppp/p7/2P5/8/N2P2P1/2rn1P1P/1R1R1K2 w - -&quot;,&quot;prima&quot;:&quot;f1e2&quot;,&quot;linea&quot;:[&quot;d2b1&quot;,&quot;a3c2&quot;,&quot;b1c3&quot;,&quot;e2e1&quot;,&quot;c3d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo in c3 attacca insieme il re e una torre.&quot;,&quot;id&quot;:&quot;li-3mjNw&quot;,&quot;tit&quot;:&quot;Lichess 3mjNw · difficoltà 849&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p1n1p2/3k3p/6p1/p1K1P3/2PN2P1/1P6/8 b - -&quot;,&quot;prima&quot;:&quot;d7f6&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;d6e6&quot;,&quot;e5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone in e5 attacca insieme il re e un cavallo.&quot;,&quot;id&quot;:&quot;li-wYrno&quot;,&quot;tit&quot;:&quot;Lichess wYrno · difficoltà 854&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p3k2R/4p3/2p1q1N1/6K1/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;e7d6&quot;,&quot;linea&quot;:[&quot;g5f7&quot;,&quot;d6d7&quot;,&quot;f7e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in f7 attacca insieme il re e la donna.&quot;,&quot;id&quot;:&quot;li-HU7KV&quot;,&quot;tit&quot;:&quot;Lichess HU7KV · difficoltà 913&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k5/p6p/1pN5/3r4/P3rBp1/2P2nP1/1P6/2K2R2 b - -&quot;,&quot;prima&quot;:&quot;e4e1&quot;,&quot;linea&quot;:[&quot;f1e1&quot;,&quot;f3e1&quot;,&quot;c6e7&quot;,&quot;c8d7&quot;,&quot;e7d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in e7 attacca insieme il re e una torre.&quot;,&quot;id&quot;:&quot;li-6Ao2S&quot;,&quot;tit&quot;:&quot;Lichess 6Ao2S · difficoltà 959&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/7p/3p4/pPpN1r2/2P5/P3P3/1B3bPP/R6K b - -&quot;,&quot;prima&quot;:&quot;f2e1&quot;,&quot;linea&quot;:[&quot;d5e7&quot;,&quot;g8f7&quot;,&quot;e7f5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in e7 attacca insieme il re e una torre.&quot;,&quot;id&quot;:&quot;li-yNgbq&quot;,&quot;tit&quot;:&quot;Lichess yNgbq · difficoltà 990&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnbq1r2/pp3pp1/3bp1k1/6N1/3P2Q1/2P5/P4PPP/R1B1K2R b KQ -&quot;,&quot;prima&quot;:&quot;f7f6&quot;,&quot;linea&quot;:[&quot;g5e6&quot;,&quot;g6f7&quot;,&quot;e6d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in e6 attacca insieme la donna e una torre.&quot;,&quot;id&quot;:&quot;li-WOSYU&quot;,&quot;tit&quot;:&quot;Lichess WOSYU · difficoltà 1037&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/8/p2Nnqp1/8/1Q2P3/1P1P4/2P1Br2/4K3 b - -&quot;,&quot;prima&quot;:&quot;g8g7&quot;,&quot;linea&quot;:[&quot;d6e8&quot;,&quot;g7f7&quot;,&quot;e8f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in e8 attacca insieme il re e la donna.&quot;,&quot;id&quot;:&quot;li-9f9mb&quot;,&quot;tit&quot;:&quot;Lichess 9f9mb · difficoltà 1125&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qr1k1/pp1n1ppp/2pbpn2/3pN3/5P2/1P1PPR2/PB1P2PP/RN2Q1K1 b - -&quot;,&quot;prima&quot;:&quot;d7e5&quot;,&quot;linea&quot;:[&quot;f4e5&quot;,&quot;d6e5&quot;,&quot;b2e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone in e5 attacca insieme un alfiere e un cavallo.&quot;,&quot;id&quot;:&quot;li-dBbDe&quot;,&quot;tit&quot;:&quot;Lichess dBbDe · difficoltà 1134&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5R2/kp2rp2/6p1/6P1/3n1K2/PR6/8 w - -&quot;,&quot;prima&quot;:&quot;b2d2&quot;,&quot;linea&quot;:[&quot;d3e5&quot;,&quot;f3e4&quot;,&quot;e5f7&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo in e5 attacca insieme il re e una torre.&quot;,&quot;id&quot;:&quot;li-xgrd8&quot;,&quot;tit&quot;:&quot;Lichess xgrd8 · difficoltà 1195&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7r/Q7/3p1pk1/pPp1b1qp/P1P1P3/3P1RPK/8/7R w - -&quot;,&quot;prima&quot;:&quot;a7d7&quot;,&quot;linea&quot;:[&quot;g5g4&quot;,&quot;d7g4&quot;,&quot;h5g4&quot;,&quot;h3g4&quot;,&quot;h8h1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone in g4 attacca insieme il re e una torre.&quot;,&quot;id&quot;:&quot;li-lSMxU&quot;,&quot;tit&quot;:&quot;Lichess lSMxU · difficoltà 1326&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/R4p2/8/2P1nPk1/1P2P3/3K4/P7/2r5 w - -&quot;,&quot;prima&quot;:&quot;d3d4&quot;,&quot;linea&quot;:[&quot;e5c6&quot;,&quot;d4d5&quot;,&quot;c6a7&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo in c6 attacca insieme il re e una torre.&quot;,&quot;id&quot;:&quot;li-RlzA8&quot;,&quot;tit&quot;:&quot;Lichess RlzA8 · difficoltà 1375&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4k3/6p1/5p1p/5N1P/4nPP1/4R2K/5q2 b - -&quot;,&quot;prima&quot;:&quot;f1f3&quot;,&quot;linea&quot;:[&quot;e2e3&quot;,&quot;f3e3&quot;,&quot;f4d5&quot;,&quot;e7f8&quot;,&quot;d5e3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in d5 attacca insieme il re e la donna.&quot;,&quot;id&quot;:&quot;li-RNtCP&quot;,&quot;tit&quot;:&quot;Lichess RNtCP · difficoltà 1486&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3k2r1/2p2p1n/ppN5/5Pbp/6p1/1P2q3/PB4PP/4QR1K b - -&quot;,&quot;prima&quot;:&quot;d8c8&quot;,&quot;linea&quot;:[&quot;e1e3&quot;,&quot;g5e3&quot;,&quot;c6e7&quot;,&quot;c8b7&quot;,&quot;e7g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in e7 attacca insieme il re e una torre.&quot;,&quot;id&quot;:&quot;li-c6dgu&quot;,&quot;tit&quot;:&quot;Lichess c6dgu · difficoltà 1568&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2b2r2/p3k3/1p1q3p/2p3n1/2PpPNQ1/1P1P3P/P2B4/4R1K1 w - -&quot;,&quot;prima&quot;:&quot;g4h4&quot;,&quot;linea&quot;:[&quot;f8f4&quot;,&quot;d2f4&quot;,&quot;d6f4&quot;,&quot;h4f4&quot;,&quot;g5h3&quot;,&quot;g1h2&quot;,&quot;h3f4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo in h3 attacca insieme il re e la donna.&quot;,&quot;id&quot;:&quot;li-Ud1L5&quot;,&quot;tit&quot;:&quot;Lichess Ud1L5 · difficoltà 1724&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k5r/1p6/p2P4/3n1Q2/1P6/P5pP/3q2P1/2R2R1K w - -&quot;,&quot;prima&quot;:&quot;f5c2&quot;,&quot;linea&quot;:[&quot;h8h3&quot;,&quot;g2h3&quot;,&quot;g3g2&quot;,&quot;h1h2&quot;,&quot;g2f1n&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone in g2 attacca insieme il re e una torre.&quot;,&quot;id&quot;:&quot;li-6Zpmb&quot;,&quot;tit&quot;:&quot;Lichess 6Zpmb · difficoltà 1753&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qr1k1/p4ppp/2pb4/n3p2b/8/2PB1N1P/PPP2PP1/R1BQR1K1 w - -&quot;,&quot;prima&quot;:&quot;d1e2&quot;,&quot;linea&quot;:[&quot;e5e4&quot;,&quot;d3e4&quot;,&quot;f7f5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone in e4 attacca insieme un alfiere e un cavallo.&quot;,&quot;id&quot;:&quot;li-IV1iP&quot;,&quot;tit&quot;:&quot;Lichess IV1iP · difficoltà 1924&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Cerca due bersagli su case dello stesso colore, oppure due pezzi sulla stessa traversa con una colonna in mezzo.&quot;},&quot;id&quot;:&quot;sc13-62&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
