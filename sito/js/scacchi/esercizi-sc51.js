/* SCACCHI, CAPITOLO 51 — testi originali. File generato da SCACCHI/generatori/cap51.py: non modificare a mano. */
LIBRO.capitoli.sc51.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "c6, c7, f2, f3",
     "tito": "Trova le coppie",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4k3/p1p2ppp/2p5/4p3/4P3/3P1P2/PP3P1P/4K3 w - -&quot;,&quot;sol&quot;:[&quot;c6&quot;,&quot;c7&quot;,&quot;f2&quot;,&quot;f3&quot;],&quot;si&quot;:&quot;Una coppia per parte.&quot;,&quot;aiuto&quot;:&quot;Scorri le colonne una alla volta, dalla a alla h.&quot;,&quot;id&quot;:&quot;sc51-1&quot;}\"></div>",
     "nr": 1,
     "sv": "I pedoni neri in c6 e c7 sono sulla stessa colonna, e così i pedoni bianchi in f2 e f3.",
     "t": "Tocca tutti i pedoni doppiati, bianchi e neri."
    },
    {
     "l": 1,
     "s": "exf6 oppure gxf6",
     "tito": "Due modi di riprendere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e7f6&quot;,&quot;g7f6&quot;],&quot;si&quot;:&quot;Due catture, due strutture diverse.&quot;,&quot;altro&quot;:&quot;Quali pedoni controllano la casa f6?&quot;,&quot;id&quot;:&quot;sc51-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in f6 ha dato scacco e può essere catturato dai pedoni e7 e g7. In tutti e due i casi nascono pedoni doppiati in f6 e f7. Riprendere con la donna non è possibile, perché il pedone e7 le chiude la strada.",
     "t": "Trova tutte le mosse con cui il Nero può riprendere in f6."
    },
    {
     "l": 2,
     "s": "5…&nbsp;gxf6",
     "tito": "Una colonna per la torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g7f6&quot;],&quot;no&quot;:{&quot;e7f6&quot;:&quot;Così si apre la colonna e, lontana dalla torre in h8. Il pedone g resta al suo posto e la colonna g è chiusa.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;h8&quot;,&quot;g8&quot;]],&quot;v&quot;:[&quot;g7&quot;,&quot;g6&quot;,&quot;g5&quot;,&quot;g4&quot;,&quot;g3&quot;]},&quot;si&quot;:&quot;La colonna semiaperta è sempre quella abbandonata dal pedone che ha catturato.&quot;,&quot;altro&quot;:&quot;Il cavallo in f6 va ripreso con un pedone. Quale pedone, spostandosi, libera una colonna vicina a h8?&quot;,&quot;id&quot;:&quot;sc51-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone g cattura e lascia la sua colonna. La torre in h8 potrà spostarsi in g8 e guardare fino a g2, senza trovare un proprio pedone sulla strada.",
     "t": "Il Nero vuole una colonna semiaperta per la torre che sta in h8. Riprendi in f6 con il pedone giusto."
    },
    {
     "l": 2,
     "s": "6.&nbsp;hxg3",
     "tito": "Verso il centro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqk2r/ppp2ppp/3bpn2/3p4/3P4/4PNB1/PPP2PPP/RN1QKB1R b KQkq -&quot;,&quot;prima&quot;:&quot;d6g3&quot;,&quot;sol&quot;:[&quot;h2g3&quot;],&quot;no&quot;:{&quot;f2g3&quot;:&quot;Il pedone si allontana dal centro, il pedone e3 perde il suo sostegno e la torre in h1 rimane chiusa.&quot;},&quot;si&quot;:&quot;Pedoni doppiati in g2 e g3, ma la torre in h1 ha ora una colonna semiaperta.&quot;,&quot;altro&quot;:&quot;Riprendi con un pedone, e scegli quello che si sposta verso il centro.&quot;,&quot;id&quot;:&quot;sc51-4&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone h si avvicina al centro e apre la colonna h alla torre, che entra in gioco senza muoversi. Con il pedone f il Bianco lascerebbe invece indebolito il pedone e3.",
     "t": "Il Nero ha cambiato gli alfieri in g3. Riprendi con il pedone giusto."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Due pedoni doppiati si proteggono a vicenda.&quot;,0,&quot;I pedoni difendono in diagonale, non lungo la colonna.&quot;],[&quot;I pedoni doppiati nascono sempre da una cattura.&quot;,1,&quot;È l’unico modo in cui un pedone cambia colonna.&quot;],[&quot;Il pedone che sta dietro può scavalcare quello davanti.&quot;,0,&quot;Solo il cavallo salta gli altri pezzi.&quot;],[&quot;Chi ottiene pedoni doppiati ottiene anche una colonna semiaperta.&quot;,1,&quot;È quella lasciata dal pedone che ha catturato, a meno che vi si trovi un altro suo pedone.&quot;]],&quot;id&quot;:&quot;sc51-5&quot;}\"></div>",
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
     "s": "5.&nbsp;c4+",
     "tito": "Uno ne ferma due",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/2p3pp/2p5/3k4/5P2/2PK4/6PP/8 b - -&quot;,&quot;prima&quot;:&quot;c6c5&quot;,&quot;sol&quot;:[&quot;c3c4&quot;],&quot;no&quot;:{&quot;g2g4&quot;:&quot;La maggioranza avanzerà fra poco. Prima conviene impedire al Nero di spingere in c4 con scacco.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;c4&quot;],&quot;r&quot;:[&quot;c5&quot;,&quot;c7&quot;]},&quot;si&quot;:&quot;È come se il Bianco avesse un pedone in più.&quot;,&quot;altro&quot;:&quot;Un solo pedone bianco può occuparsi di tutti e due.&quot;,&quot;id&quot;:&quot;sc51-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in c4 blocca quello in c5, e dietro di lui resta fermo anche quello in c7. Il re nero deve arretrare e il Bianco avrà le mani libere sul lato di re, dove ha tre pedoni contro due.",
     "t": "I pedoni sono quattro per parte, ma quelli neri in c5 e c7 sono doppiati. Trova la mossa che li ferma tutti e due e scaccia il re."
    },
    {
     "l": 1,
     "s": "40.&nbsp;Rxb4 bxc4 41.&nbsp;Rxc4 Rd6 42.&nbsp;Rd4",
     "tito": "Attaccato alle spalle",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/2k5/1pp2p2/1PP2Pp1/2K3Pp/7P/8 b - -&quot;,&quot;prima&quot;:&quot;c5b4&quot;,&quot;linea&quot;:[&quot;c3b4&quot;,&quot;b5c4&quot;,&quot;b4c4&quot;,&quot;c6d6&quot;,&quot;c4d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-7&quot;}\"></div>",
     "nr": 1,
     "sv": "I pedoni neri in b4 e b5 sono doppiati e isolati. Il re cattura il primo, il secondo si cambia in c4 e il re riprende anche quello. Poi occupa d4 e chiude la strada al re nero.",
     "t": "Il pedone in b4 dà scacco, ma i pedoni neri in b4 e b5 sono doppiati e isolati. Trova la mossa migliore.",
     "tag": "Lichess 620JU"
    },
    {
     "l": 2,
     "s": "46.&nbsp;Re4 Re7 47.&nbsp;Rxe5",
     "tito": "Nessuno può aiutarli",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/4p3/2p1pkp1/2P3P1/4KP2/8/8 b - -&quot;,&quot;prima&quot;:&quot;f5f6&quot;,&quot;linea&quot;:[&quot;e3e4&quot;,&quot;f6e7&quot;,&quot;e4e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e5 è bloccato, quello in e6 è fermo dietro di lui. Il re bianco si mette davanti, e quando il re nero deve muovere il primo dei due cade.",
     "t": "I pedoni neri in e5 ed e6 sono doppiati. Tocca al Bianco.",
     "tag": "Lichess 2dRUT"
    },
    {
     "l": 2,
     "s": "42.&nbsp;Re5 Rd7 43.&nbsp;Rf6 a4 44.&nbsp;bxa4",
     "tito": "Il pedone che avanza da dietro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3kp3/p1p3p1/1pP1K1P1/1P6/1P6/8 b - -&quot;,&quot;prima&quot;:&quot;d6e7&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;e7d7&quot;,&quot;e5f6&quot;,&quot;a5a4&quot;,&quot;b3a4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco entra in f6 e attacca i pedoni neri. Il Nero cerca gioco in a4, ma il Bianco cattura, e il pedone rimasto in b2 basta a fermare quello in b4.",
     "t": "Il Bianco ha i pedoni doppiati in b2 e b3, ma il suo re è molto attivo. Trova la strada.",
     "tag": "Lichess OhZRL"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un solo pedone può fermarne due se questi sono doppiati.&quot;,1,&quot;Basta che blocchi il più avanzato.&quot;],[&quot;Chi ha i pedoni doppiati dovrebbe cambiare tutti i pezzi.&quot;,0,&quot;Conviene al suo avversario, perché nel finale il difetto pesa di più.&quot;],[&quot;Nel controllare le case i pedoni doppiati sono quasi efficaci come gli altri.&quot;,1,&quot;Per difendere non devono avanzare.&quot;],[&quot;Una maggioranza di pedoni crea sempre un pedone passato.&quot;,0,&quot;Con i pedoni doppiati spesso non ci riesce.&quot;]],&quot;id&quot;:&quot;sc51-10&quot;}\"></div>",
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
     "s": "e4, f2, g2, h2",
     "tito": "La maggioranza sana",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1b1kbnr/1pp2ppp/p1p5/8/3NP3/8/PPP2PPP/RNB1K2R b KQkq -&quot;,&quot;sol&quot;:[&quot;e4&quot;,&quot;f2&quot;,&quot;g2&quot;,&quot;h2&quot;],&quot;si&quot;:&quot;Sono quattro contro tre. È la maggioranza che può creare un pedone passato.&quot;,&quot;aiuto&quot;:&quot;Guarda i pedoni sulle colonne dalla e alla h.&quot;,&quot;id&quot;:&quot;sc51-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Sul lato di re il Bianco ha quattro pedoni contro f7, g7 e h7. Sul lato di donna sono i pedoni neri a essere quattro contro tre, ma due di loro sono doppiati.",
     "t": "Uno dei due giocatori ha una maggioranza senza pedoni doppiati. Tocca tutti i pedoni che la formano."
    },
    {
     "l": 2,
     "s": "5…&nbsp;Dd4",
     "tito": "Il pedone non si guadagna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqkbnr/1pp2ppp/p1p5/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -&quot;,&quot;prima&quot;:&quot;f3e5&quot;,&quot;sol&quot;:[&quot;d8d4&quot;,&quot;d8g5&quot;,&quot;d8e7&quot;],&quot;si&quot;:&quot;La donna recupera il pedone, perché la ripresa con il pedone d ha aperto la strada alla donna.&quot;,&quot;altro&quot;:&quot;La donna può uscire subito. Da quale casa attacca due bersagli?&quot;,&quot;id&quot;:&quot;sc51-12&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna attacca il cavallo in e5 e il pedone in e4. Il cavallo deve spostarsi e la donna cattura in e4 con scacco. Si recupera il pedone anche con la donna in e7 o in g5, da dove attacca insieme il cavallo e il pedone g2.",
     "t": "Il Bianco ha preso il pedone in e5. Trova una mossa che lo recupera."
    },
    {
     "l": 2,
     "s": "c8, f8",
     "tito": "Il compenso del Nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1b1kbnr/1pp2ppp/p1p5/8/3NP3/8/PPP2PPP/RNB1K2R b KQkq -&quot;,&quot;sol&quot;:[&quot;c8&quot;,&quot;f8&quot;],&quot;si&quot;:&quot;È la coppia degli alfieri. Per questo il Nero cerca di tenere i pezzi sulla scacchiera.&quot;,&quot;aiuto&quot;:&quot;Confronta i pezzi leggeri rimasti ai due giocatori.&quot;,&quot;id&quot;:&quot;sc51-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha ceduto l’alfiere campochiaro per un cavallo. In una posizione aperta i due alfieri neri compensano la struttura peggiore.",
     "t": "Il Nero ha i pedoni doppiati, ma ha una coppia di pezzi che il Bianco non ha più. Tocca questi due pezzi."
    },
    {
     "l": 1,
     "s": "1.&nbsp;e4 e5 2.&nbsp;Cf3 Cc6 3.&nbsp;Ab5 a6 4.&nbsp;Axc6 dxc6 5.&nbsp;d4 exd4 6.&nbsp;Dxd4 Dxd4 7.&nbsp;Cxd4",
     "tito": "Le mosse della Spagnola di cambio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;mosse&quot;:[&quot;e2e4&quot;,&quot;e7e5&quot;,&quot;g1f3&quot;,&quot;b8c6&quot;,&quot;f1b5&quot;,&quot;a7a6&quot;,&quot;b5c6&quot;,&quot;d7c6&quot;,&quot;d2d4&quot;,&quot;e5d4&quot;,&quot;d1d4&quot;,&quot;d8d4&quot;,&quot;f3d4&quot;],&quot;note&quot;:{&quot;8&quot;:&quot;I pedoni doppiati sono nati.&quot;,&quot;13&quot;:&quot;Il Bianco ha quattro pedoni contro tre sul lato di re.&quot;},&quot;si&quot;:&quot;Hai raggiunto la struttura tipica di questa variante.&quot;,&quot;id&quot;:&quot;sc51-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco cambia in c6, poi apre il centro e cambia le donne.",
     "t": "Gioca sulla scacchiera le mosse scritte, per il Bianco e per il Nero."
    },
    {
     "l": 3,
     "s": "44.&nbsp;axb5 axb5 45.&nbsp;b4 Rd7 46.&nbsp;Rxe5",
     "tito": "Il pedone lontano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6p1/pp1k2p1/3Pp1Pp/P3K2P/1P6/8/8 b - -&quot;,&quot;prima&quot;:&quot;b6b5&quot;,&quot;linea&quot;:[&quot;a4b5&quot;,&quot;a6b5&quot;,&quot;b3b4&quot;,&quot;d6d7&quot;,&quot;e4e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cambio in b5 e la spinta in b4 fissano i pedoni del lato di donna. Il Nero ha i pedoni doppiati in g6 e g7, che non possono dargli una mossa utile, e il re deve cedere il pedone e5.",
     "t": "I pedoni neri in g6 e g7 sono doppiati e fermi. Vinci il finale.",
     "tag": "Lichess bBS4p"
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "c3, c4",
     "tito": "I pedoni senza vicini",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bq1rk1/p4ppp/2pp4/8/2P1PBn1/2PB4/P5PP/R3QR1K b - -&quot;,&quot;sol&quot;:[&quot;c3&quot;,&quot;c4&quot;],&quot;si&quot;:&quot;Il pedone a2 e il pedone e4 sono isolati anch’essi, ma non doppiati.&quot;,&quot;aiuto&quot;:&quot;Cerca due pedoni sulla stessa colonna.&quot;,&quot;id&quot;:&quot;sc51-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulle colonne b e d il Bianco non ha pedoni, quindi i pedoni c3 e c4 possono essere difesi solo dai pezzi.",
     "t": "Tocca i due pedoni bianchi doppiati e isolati."
    },
    {
     "l": 2,
     "s": "4…&nbsp;c5",
     "tito": "Una spinta che frena",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1rk1/p4ppp/2pp4/4n3/2P1PB2/2PB4/P5PP/R3QR1K w - -&quot;,&quot;prima&quot;:&quot;e1g3&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c6c5&quot;],&quot;no&quot;:{&quot;e5d3&quot;:&quot;Il cavallo in e5 è il pezzo migliore del Nero. Cambiandolo si perde il controllo di c4.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;c4&quot;,&quot;c3&quot;],&quot;g&quot;:[&quot;c5&quot;]},&quot;si&quot;:&quot;Un pedone che non può muoversi si attacca con calma.&quot;,&quot;altro&quot;:&quot;Per fermare un pedone gli si mette qualcosa davanti. Quale casa ha davanti il pedone c4?&quot;,&quot;id&quot;:&quot;sc51-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il pedone nero in c5 i pedoni c3 e c4 restano dove sono. Il pedone d6 perde un difensore, ma il Bianco non riesce ad attaccarlo abbastanza.",
     "t": "Prima di attaccare i pedoni doppiati conviene impedire loro di muoversi. Trova la spinta che fissa il pedone c4."
    },
    {
     "l": 1,
     "s": "15…&nbsp;Txc4",
     "tito": "Il primo raccolto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r2k1/p4npp/3p1p2/2p5/2P1rB2/2P4P/P2R2P1/3R3K w - -&quot;,&quot;prima&quot;:&quot;f4d6&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e4c4&quot;],&quot;si&quot;:&quot;Il pedone doppiato è caduto.&quot;,&quot;altro&quot;:&quot;Quale pedone bianco è attaccato e senza difesa?&quot;,&quot;id&quot;:&quot;sc51-18&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in e4 prende il pedone doppiato in c4, che nessuno difende. Restano da attaccare c3 e a2.",
     "t": "Il Bianco ha preso il pedone in d6. Trova la risposta migliore."
    },
    {
     "l": 3,
     "s": "28…&nbsp;Cg3+ 29.&nbsp;Re1 Tc1+ 30.&nbsp;Td1 Te2#",
     "tito": "La fine della partita",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/R2R2p1/5p2/2B2n1p/7P/2P5/2r3r1/6K1 w - -&quot;,&quot;prima&quot;:&quot;g1f1&quot;,&quot;linea&quot;:[&quot;f5g3&quot;,&quot;f1e1&quot;,&quot;c2c1&quot;,&quot;d7d1&quot;,&quot;g2e2&quot;],&quot;si&quot;:&quot;Torri in seconda traversa e cavallo in g3, una rete senza uscita.&quot;,&quot;altro&quot;:&quot;Comincia con uno scacco di cavallo.&quot;,&quot;id&quot;:&quot;sc51-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo toglie al re le case f1 e h1 e protegge e2. Le due torri completano il matto sulla prima e sulla seconda traversa.",
     "t": "Concludi come Bolbochán. Matto in tre mosse."
    },
    {
     "l": 2,
     "s": "35…&nbsp;c4+ 36.&nbsp;Rxc4 Txh5",
     "tito": "Due pedoni sulla quinta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2p5/4k3/1rp4p/1P5R/3K1P2/5P1P/8 w - -&quot;,&quot;prima&quot;:&quot;h4h5&quot;,&quot;linea&quot;:[&quot;c5c4&quot;,&quot;d3c4&quot;,&quot;b5h5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco di pedone scopre la torre in b5, che attacca la torre in h5. Il Bianco riprende il pedone, ma perde la torre.",
     "t": "I pedoni neri in c5 e c7 sono doppiati, ma quello davanti può muoversi con effetto. Trova la mossa.",
     "tag": "Lichess UtGxc"
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 1,
     "s": "d4, f4",
     "tito": "Case tolte al Nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bqk2r/ppp2ppp/2np1n2/4p3/2B1P3/2NPPN2/PPP3PP/R2QK2R b KQkq -&quot;,&quot;sol&quot;:[&quot;d4&quot;,&quot;f4&quot;],&quot;si&quot;:&quot;Prima del cambio nessun pedone bianco controllava d4 e f4.&quot;,&quot;aiuto&quot;:&quot;Un pedone cattura in diagonale, una casa in avanti.&quot;,&quot;id&quot;:&quot;sc51-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone e3 controlla le due case davanti a sé in diagonale. Un cavallo nero non potrà più stabilirsi in d4 né in f4.",
     "t": "Tocca le due case controllate dal pedone in e3."
    },
    {
     "l": 2,
     "s": "0-0",
     "tito": "La torre di re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk2r/ppp2ppp/2np1n2/4p3/2B1P3/2NPPN2/PPP3PP/R2QK2R b KQkq -&quot;,&quot;prima&quot;:&quot;e8g8&quot;,&quot;sol&quot;:[&quot;e1g1&quot;],&quot;no&quot;:{&quot;h1f1&quot;:&quot;La torre arriva sulla colonna giusta, ma il re resta al centro e non può più arroccare corto.&quot;},&quot;dopo&quot;:{&quot;v&quot;:[&quot;f1&quot;,&quot;f2&quot;],&quot;fr&quot;:[[&quot;f1&quot;,&quot;f3&quot;]]},&quot;si&quot;:&quot;L’arrocco sviluppa la torre e insieme occupa la colonna semiaperta.&quot;,&quot;altro&quot;:&quot;Esiste una sola mossa che sposta due pezzi insieme.&quot;,&quot;id&quot;:&quot;sc51-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone f ha catturato in e3 e la sua colonna è semiaperta. Con l’arrocco la torre arriva in f1, proprio su quella colonna, e il re si mette al sicuro.",
     "t": "Il pedone f ha catturato in e3. Con una sola mossa metti al sicuro il re e porta una torre sulla colonna che si è aperta."
    },
    {
     "l": 2,
     "s": "20…&nbsp;Tg8+ 21.&nbsp;Ag6 Txg6+ 22.&nbsp;Rh1 Axf3#",
     "tito": "Il pedone che manca in g7",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4kb1r/1b1n1p1p/p3pp2/Bp6/8/4Pq2/PP1Q1PPP/1B3RK1 w k -&quot;,&quot;prima&quot;:&quot;g2f3&quot;,&quot;linea&quot;:[&quot;h8g8&quot;,&quot;b1g6&quot;,&quot;g8g6&quot;,&quot;g1h1&quot;,&quot;b7f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-23&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre dà scacco sulla colonna g, aperta dal raddoppio in f6. L’alfiere si interpone e viene catturato, poi l’alfiere nero dà matto in f3 dalla grande diagonale.",
     "t": "Tocca al Nero. I suoi pedoni in f6 e f7 sono doppiati, ma la colonna g è libera. Matto in tre mosse.",
     "tag": "Lichess 39en4"
    },
    {
     "l": 2,
     "s": "19.&nbsp;Tg1+ Rh8 20.&nbsp;Dxf6+ Dxf6 21.&nbsp;Axf6#",
     "tito": "Una torre sulla colonna aperta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r1k/ppp1qpRp/3p1n2/8/3QP3/1b3P2/PB3P1K/R7 b - -&quot;,&quot;prima&quot;:&quot;h8g7&quot;,&quot;linea&quot;:[&quot;a1g1&quot;,&quot;g7h8&quot;,&quot;d4f6&quot;,&quot;e7f6&quot;,&quot;b2f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-24&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre entra in g1 con scacco. Il re va nell’angolo, la donna si sacrifica in f6 e l’alfiere in b2 dà matto sulla grande diagonale.",
     "t": "Tocca al Bianco. I pedoni in f2 e f3 sono doppiati e la colonna g è aperta. Matto in tre mosse.",
     "tag": "Lichess mOrOn"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Due pedoni doppiati vicini al centro sono di solito meno dannosi di due vicini al bordo.&quot;,1,&quot;Controllano case più importanti.&quot;],[&quot;Il pedone e3 della partita Italiana è debole, perché è doppiato.&quot;,0,&quot;Nessun pezzo nero può attaccarlo facilmente.&quot;],[&quot;Chi raddoppia i pedoni avversari può dover cedere un alfiere per un cavallo.&quot;,1,&quot;È il prezzo pagato più spesso.&quot;],[&quot;La colonna aperta dal raddoppio è un vantaggio anche se nessun pezzo può usarla.&quot;,0,&quot;Una colonna serve soltanto se una torre o la donna vi si possono mettere.&quot;]],&quot;id&quot;:&quot;sc51-25&quot;}\"></div>",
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
     "s": "e6",
     "tito": "Il compagno da colpire",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r3k2r/pp2bp1p/2n1pp2/3p4/3P1P2/2N2N2/PPP3PP/2KR3R w kq -&quot;,&quot;sol&quot;:[&quot;e6&quot;],&quot;si&quot;:&quot;È il punto da colpire.&quot;,&quot;aiuto&quot;:&quot;È sulla colonna vicina e protegge anche d5.&quot;,&quot;id&quot;:&quot;sc51-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Finché il pedone resta in e6 la struttura è solida. Se si cambia o avanza, i pedoni f6 e f7 rimangono soli e il pedone d5 perde la difesa.",
     "t": "I pedoni neri in f6 e f7 sono doppiati. Tocca il pedone che li accompagna e che il Bianco deve attaccare."
    },
    {
     "l": 2,
     "s": "1.&nbsp;f5",
     "tito": "La rottura giusta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3k2r/pp2bp1p/2n1pp2/3p4/3P1P2/2N2N2/PPP3PP/2KR3R w kq -&quot;,&quot;sol&quot;:[&quot;f4f5&quot;],&quot;si&quot;:&quot;La rottura colpisce il compagno dei pedoni doppiati.&quot;,&quot;altro&quot;:&quot;Quale pedone bianco può attaccare e6?&quot;,&quot;id&quot;:&quot;sc51-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca e6. Se il Nero cambia o avanza, il cavallo cattura in d5.",
     "t": "Trova la spinta che mette in difficoltà la struttura nera."
    },
    {
     "l": 2,
     "s": "2.&nbsp;Cxd5",
     "tito": "Il prezzo della spinta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3k2r/pp2bp1p/2n1pp2/3p1P2/3P4/2N2N2/PPP3PP/2KR3R b kq -&quot;,&quot;prima&quot;:&quot;e6e5&quot;,&quot;sol&quot;:[&quot;c3d5&quot;,&quot;d4e5&quot;],&quot;si&quot;:&quot;Avanzando il compagno ha abbandonato il suo posto.&quot;,&quot;altro&quot;:&quot;Che cosa proteggeva il pedone quando era in e6?&quot;,&quot;id&quot;:&quot;sc51-28&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone, passando in e5, ha lasciato d5 senza difesa. Si può anche catturare prima in e5, perché il pedone d5 resta in pericolo.",
     "t": "Il Nero ha evitato il cambio con la spinta in e5. Approfittane."
    },
    {
     "l": 2,
     "s": "17.&nbsp;Dg4+ Rh8 18.&nbsp;Dg7#",
     "tito": "Senza il pedone g",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3r1k1/p1bq1ppp/1pp2B2/3p1N2/3P4/2N4P/PPP2PP1/R2Q2K1 b - -&quot;,&quot;prima&quot;:&quot;g7f6&quot;,&quot;linea&quot;:[&quot;d1g4&quot;,&quot;g8h8&quot;,&quot;g4g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-29&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco sulla colonna g, che il raddoppio in f6 ha lasciato senza pedoni. Il re va nell’angolo e il cavallo in f5 sostiene il matto in g7.",
     "t": "I pedoni f6 e f7 non proteggono il re sulla colonna g. Tocca al Bianco. Matto in due mosse.",
     "tag": "Lichess QNIle"
    },
    {
     "l": 2,
     "s": "20.&nbsp;Ag7+ Axg7 21.&nbsp;Dxg7#",
     "tito": "Il cambio degli alfieri",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3rb1k/pp3p1p/q1p2p1B/5N2/3P2Q1/8/PPP3PP/R5K1 b - -&quot;,&quot;prima&quot;:&quot;a6e2&quot;,&quot;linea&quot;:[&quot;h6g7&quot;,&quot;f8g7&quot;,&quot;g4g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-30&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si offre in g7 con scacco. Il Nero deve catturarlo con l’alfiere, e la donna riprende dando matto, sostenuta dal cavallo.",
     "t": "Anche qui il pedone g è finito in f6. Tocca al Bianco. Matto in due mosse.",
     "tag": "Lichess 5HDOw"
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 2,
     "s": "c5",
     "tito": "Una spinta che ferma un piano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2qk2r/2pbnpbp/p1pp2p1/8/B1P1P3/2N5/PP3PPP/R1BQ1RK1 w kq -&quot;,&quot;sol&quot;:[&quot;c4c5&quot;],&quot;si&quot;:&quot;La casa contesa viene occupata per prima.&quot;,&quot;altro&quot;:&quot;Quale mossa di pedone impedisce la spinta nera?&quot;,&quot;id&quot;:&quot;sc51-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone occupa la casa c5, attacca d6 e blocca i due pedoni doppiati. Il cavallo nero non arriverà più in d4.",
     "t": "Il Nero vuole spingere il pedone in c5. Trova la mossa di Boleslavskij."
    },
    {
     "l": 1,
     "s": "c5, c6, c7",
     "tito": "Tre in fila",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1n1brk1/2p1q1bp/p1p5/2p2p2/B4P2/2N1B3/PP1Q2PP/3RR1K1 w - -&quot;,&quot;sol&quot;:[&quot;c5&quot;,&quot;c6&quot;,&quot;c7&quot;],&quot;si&quot;:&quot;Tre pedoni che nessun altro pedone può difendere.&quot;,&quot;aiuto&quot;:&quot;Sono tutti sulla stessa colonna.&quot;,&quot;id&quot;:&quot;sc51-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Con la cattura in c5 il pedone d ha raggiunto gli altri due. Sulle colonne b e d non ci sono pedoni neri.",
     "t": "Tocca i pedoni neri triplicati."
    },
    {
     "l": 2,
     "s": "9.&nbsp;Ac5",
     "tito": "Il pedone non può scappare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1n1brk1/2p1q1bp/p1p5/2p2p2/B4P2/2N1B3/PP3QPP/3RR1K1 b - -&quot;,&quot;prima&quot;:&quot;c5c4&quot;,&quot;sol&quot;:[&quot;e3c5&quot;],&quot;si&quot;:&quot;Un’infilata sulla diagonale a3-f8.&quot;,&quot;altro&quot;:&quot;Quale casa si è liberata? Chi la può occupare con un attacco?&quot;,&quot;id&quot;:&quot;sc51-33&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere entra nella casa lasciata libera dal pedone. Attacca la donna e, dietro di lei, la torre in f8.",
     "t": "In questa variante il Nero spinge il pedone in c4. Trova la punizione."
    },
    {
     "l": 2,
     "s": "13.&nbsp;Dxf6+",
     "tito": "Verso il finale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3brk1/2p4p/p1pn1q2/5p2/3Q1P2/1BN5/PP4PP/3RR1K1 b - -&quot;,&quot;prima&quot;:&quot;g8h8&quot;,&quot;sol&quot;:[&quot;d4f6&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;a6&quot;,&quot;c6&quot;,&quot;c7&quot;]},&quot;si&quot;:&quot;Cambiare i pezzi è il piano classico contro i pedoni doppiati.&quot;,&quot;altro&quot;:&quot;Quale cambio toglie al Nero il suo pezzo più forte?&quot;,&quot;id&quot;:&quot;sc51-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha la struttura migliore e il Nero non ha un gioco attivo. Senza le donne nessuna minaccia può distrarre il Bianco dai pedoni a6, c6 e c7.",
     "t": "I pedoni neri in a6, c6 e c7 sono deboli, e il difetto pesa di più nel finale. Trova la mossa che lo avvicina."
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 3,
     "s": "7…&nbsp;Txh3+ 8.&nbsp;gxh3 Dxh3+ 9.&nbsp;Rg1 Tg8+",
     "tito": "Se l’alfiere va in f2",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r5/1b2kp1p/p2bpp2/7q/3P4/2p1BPrP/PP2Q1P1/R2RN2K w - -&quot;,&quot;prima&quot;:&quot;e3f2&quot;,&quot;linea&quot;:[&quot;g3h3&quot;,&quot;g2h3&quot;,&quot;h5h3&quot;,&quot;h1g1&quot;,&quot;c8g8&quot;],&quot;si&quot;:&quot;La colonna g ha deciso.&quot;,&quot;altro&quot;:&quot;Apri del tutto la colonna g con un sacrificio.&quot;,&quot;id&quot;:&quot;sc51-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Il sacrificio in h3 toglie il pedone g dalla sua colonna. La donna riprende con scacco, il re torna in g1 e l’altra torre dà matto sulla colonna aperta.",
     "t": "In questa variante il Bianco attacca la torre con l’alfiere in f2. Matto in tre mosse."
    },
    {
     "l": 2,
     "s": "9…&nbsp;Dxh3+ 10.&nbsp;Rg1 Axf3",
     "tito": "L’altra ripresa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6r1/1b2kp1p/p2bpp2/7q/3P4/2P1BP1P/P5r1/R2RNQ1K w - -&quot;,&quot;prima&quot;:&quot;e1g2&quot;,&quot;linea&quot;:[&quot;h5h3&quot;,&quot;h1g1&quot;,&quot;b7f3&quot;],&quot;si&quot;:&quot;Tutti i pezzi neri attaccano la casa g2.&quot;,&quot;altro&quot;:&quot;Il pedone h3 ha perso il suo difensore. Comincia con uno scacco.&quot;,&quot;id&quot;:&quot;sc51-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo lo scacco in h3 il re torna in g1. L’alfiere cattura in f3 e attacca il cavallo in g2, che è inchiodato davanti al re dalla torre in g8.",
     "t": "Il Bianco ha ripreso in g2 con il cavallo. Trova la continuazione vincente."
    },
    {
     "l": 1,
     "s": "g3, g4, g5, g6, g7",
     "tito": "La via dell’attacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2r1kbr1/1b1q1p1p/p3pp2/8/3P4/2p2N2/PP2QPPP/R1BR2K1 w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g3&quot;,&quot;g4&quot;,&quot;g5&quot;,&quot;g6&quot;,&quot;g7&quot;],&quot;si&quot;:&quot;Nessun pedone nero la ostacola. È il compenso per i pedoni doppiati in f6 e f7.&quot;,&quot;aiuto&quot;:&quot;Segui la colonna dalla torre verso il basso, senza contare le due case occupate.&quot;,&quot;id&quot;:&quot;sc51-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la prima mossa del Nero la torre in g8 controlla la colonna fino a g2, dove trova il pedone.",
     "t": "Tocca le case libere fra la torre in g8 e il pedone bianco in g2."
    },
    {
     "l": 2,
     "s": "19…&nbsp;Txg2+ 20.&nbsp;Txg2 Dxh3+ 21.&nbsp;Rg1 Dxg2#",
     "tito": "Torre, donna e colonna g",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6r1/rpp1kp2/3pqp1p/p3p3/3PPn2/P4N1P/1PP2PPK/R2Q2R1 w - -&quot;,&quot;prima&quot;:&quot;d4e5&quot;,&quot;linea&quot;:[&quot;g8g2&quot;,&quot;g1g2&quot;,&quot;e6h3&quot;,&quot;h2g1&quot;,&quot;h3g2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-38&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si sacrifica in g2 e apre la strada alla donna, che entra in h3 con scacco. Il cavallo in f4 difende g2 e la donna dà matto proprio lì.",
     "t": "Tocca al Nero. I pedoni in f6 e f7 sono doppiati, la torre è sulla colonna g. Matto in tre mosse.",
     "tag": "Lichess f845b"
    },
    {
     "l": 3,
     "s": "17.&nbsp;Txh7+ Rxh7 18.&nbsp;Dh5+ Rg7 19.&nbsp;Dh6#",
     "tito": "L’altra faccia della medaglia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q2rk/pp3pbp/4p3/3pNp2/3Pn3/2P4R/PP3PPP/R1BQ2K1 b - -&quot;,&quot;prima&quot;:&quot;g7e5&quot;,&quot;linea&quot;:[&quot;h3h7&quot;,&quot;h8h7&quot;,&quot;d1h5&quot;,&quot;h7g7&quot;,&quot;h5h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-39&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si sacrifica in h7 e porta il re allo scoperto. Dopo lo scacco in h5 il re torna in g7, dove la torre in g8, il pedone f7 e la donna bianca in h6 non gli lasciano case.",
     "t": "Con i pedoni in f5 e f7 il Nero ha la colonna g, ma il suo re ha perso un difensore. Tocca al Bianco. Matto in tre mosse.",
     "tag": "Lichess XZ9ys"
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 2,
     "s": "16.&nbsp;Axh7+ Rxh7 17.&nbsp;Txf8",
     "tito": "Il pedone avvelenato in e5",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1nrk1/ppq3pp/2n1pp2/3pP3/3P4/1QNBP3/PP1B2PP/2R2RK1 b - -&quot;,&quot;prima&quot;:&quot;f6e5&quot;,&quot;linea&quot;:[&quot;d3h7&quot;,&quot;g8h7&quot;,&quot;f1f8&quot;],&quot;si&quot;:&quot;Un sacrificio temporaneo che guadagna la qualità.&quot;,&quot;altro&quot;:&quot;Chi difende la torre in f8? Come si può allontanarlo?&quot;,&quot;id&quot;:&quot;sc51-40&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere attira il re in h7. La torre in f8 rimane senza difesa e la torre bianca la cattura sulla colonna f, che il Nero stesso ha aperto.",
     "t": "Steinitz evitò questa cattura. Dimostra perché."
    },
    {
     "l": 3,
     "s": "32.&nbsp;Txg7 Txg7 33.&nbsp;Txg7 Rxg7 34.&nbsp;Cxe6+",
     "tito": "Il colpo finale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7k/ppr1nrnp/2q1p3/1b1pPp2/3P1N2/2B1P2P/PP3QRK/1B4R1 b - -&quot;,&quot;prima&quot;:&quot;c6e8&quot;,&quot;linea&quot;:[&quot;g2g7&quot;,&quot;f7g7&quot;,&quot;g1g7&quot;,&quot;h8g7&quot;,&quot;f4e6&quot;],&quot;si&quot;:&quot;Re e torre sono attaccati insieme.&quot;,&quot;altro&quot;:&quot;Tutti i cambi avvengono in g7. Quale scacco di cavallo diventa possibile con il re in quella casa?&quot;,&quot;id&quot;:&quot;sc51-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo i cambi in g7 il re nero si trova alla portata del cavallo. Lo scacco in e6 attacca anche la torre in c7, e la forchetta decide.",
     "t": "Trova la combinazione di Zukertort e portala fino alla forchetta."
    },
    {
     "l": 2,
     "s": "13.&nbsp;fxe5",
     "tito": "Con quale pedone?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b2rk1/ppq2ppp/2nbpn2/1B1pN3/3P1P2/1QN1P3/PP1B2PP/2R1K2R b K -&quot;,&quot;prima&quot;:&quot;d6e5&quot;,&quot;sol&quot;:[&quot;f4e5&quot;],&quot;no&quot;:{&quot;d4e5&quot;:&quot;Anche così il cavallo è attaccato, ma la colonna f resta chiusa e d5 non ha più di fronte il pedone d4.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;e5&quot;],&quot;r&quot;:[&quot;f6&quot;],&quot;v&quot;:[&quot;f1&quot;,&quot;f2&quot;,&quot;f3&quot;,&quot;f4&quot;,&quot;f5&quot;]},&quot;si&quot;:&quot;I pedoni sono doppiati, ma il cavallo deve andare in una casa peggiore e la colonna f è del Bianco.&quot;,&quot;altro&quot;:&quot;Due pedoni possono riprendere. Quale dei due apre una colonna vicina al re nero?&quot;,&quot;id&quot;:&quot;sc51-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e5 scaccia il cavallo da f6, la casa migliore per difendere l’arrocco, e la colonna f si apre per la torre. In cambio restano i pedoni doppiati in e3 ed e5.",
     "t": "Il Nero ha cambiato in e5. Riprendi in modo da attaccare il cavallo e aprire una colonna alla torre di re."
    },
    {
     "l": 2,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La colonna f si è aperta perché il pedone f ha catturato in e5.&quot;,1,&quot;È la conseguenza di ogni raddoppio.&quot;],[&quot;La spinta in g4 serviva ad aprire linee contro il re.&quot;,1,&quot;La colonna f era chiusa dal pedone nero in f5.&quot;],[&quot;Il Nero vinse catturando il pedone e3.&quot;,0,&quot;Nessun pezzo nero ha mai attaccato quel pedone, e vinse il Bianco.&quot;],[&quot;Zukertort diventò campione del mondo.&quot;,0,&quot;Vinse questa partita, ma l’incontro andò a Steinitz.&quot;]],&quot;id&quot;:&quot;sc51-43&quot;}\"></div>",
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
     "tito": "La casa del cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4k3/5p1p/8/6p1/4P3/5P2/5P1P/4K3 w - -&quot;,&quot;sol&quot;:[&quot;e5&quot;],&quot;si&quot;:&quot;Nessun pedone bianco può più scacciarlo.&quot;,&quot;aiuto&quot;:&quot;È la casa immediatamente davanti al pedone più avanzato.&quot;,&quot;id&quot;:&quot;sc51-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone d non c’è più e il pedone e4 non controlla la casa che ha davanti. Resta la spinta in f4, che il pedone nero in g5 impedisce.",
     "t": "Tocca la casa davanti al pedone e4, dove un cavallo nero sarebbe al sicuro da ogni pedone bianco."
    },
    {
     "l": 3,
     "s": "19…&nbsp;gxf4 20.&nbsp;Cxf4 Ad2",
     "tito": "Se il pedone f si libera",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r7/1p2k2p/2p5/4n1pN/1b2P3/5P2/1P2BP2/2R3K1 w - -&quot;,&quot;prima&quot;:&quot;f3f4&quot;,&quot;linea&quot;:[&quot;g5f4&quot;,&quot;h5f4&quot;,&quot;b4d2&quot;],&quot;si&quot;:&quot;Un doppio attacco sulla diagonale c1-f4.&quot;,&quot;altro&quot;:&quot;Dopo il cambio dei pedoni, la torre in c1 e il cavallo in f4 sono sulla stessa diagonale.&quot;,&quot;id&quot;:&quot;sc51-45&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in d2 attacca insieme la torre in c1 e il cavallo in f4. Il Bianco perde un pezzo.",
     "t": "Il Bianco prova a sbarazzarsi dei pedoni doppiati con la spinta in f4. Perché non funziona?"
    },
    {
     "l": 2,
     "s": "33…&nbsp;Ce2+",
     "tito": "La torre intoccabile",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/2p2k2/6pp/4Pn2/4NPK1/5P2/2rR4 w - -&quot;,&quot;prima&quot;:&quot;d1c1&quot;,&quot;sol&quot;:[&quot;f4e2&quot;],&quot;si&quot;:&quot;Una forchetta a re e torre.&quot;,&quot;altro&quot;:&quot;Il cavallo ha uno scacco che attacca due pezzi.&quot;,&quot;id&quot;:&quot;sc51-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco in e2 e attacca anche la torre in c1. Il Bianco perde la torre.",
     "t": "Il Nero ha messo la torre in c1, dove il Bianco può prenderla. Mostra che cosa succede dopo la cattura."
    },
    {
     "l": 2,
     "s": "34…&nbsp;Th1",
     "tito": "Il re senza case",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/2pR4/4k1pp/4Pn2/4NPK1/5P2/2r5 w - -&quot;,&quot;prima&quot;:&quot;d6d8&quot;,&quot;sol&quot;:[&quot;c1h1&quot;],&quot;si&quot;:&quot;La minaccia è la torre in h3.&quot;,&quot;altro&quot;:&quot;In quale casa la torre darebbe matto? Da dove ci può arrivare?&quot;,&quot;id&quot;:&quot;sc51-47&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si prepara a dare matto in h3. Il re non può fuggire, perché f2 e f3 sono occupate dai suoi pedoni e il cavallo in f4 controlla g2.",
     "t": "Il Bianco ha giocato la torre in d8. Trova la mossa tranquilla che prepara il matto."
    },
    {
     "l": 2,
     "s": "2…&nbsp;g5",
     "tito": "Rendere permanente un difetto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r4rk1/1p3pbp/1pp3p1/4n3/4P3/2N2P2/PP1RBP1P/5RK1 w - -&quot;,&quot;prima&quot;:&quot;f1d1&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g6g5&quot;],&quot;no&quot;:{&quot;f7f5&quot;:&quot;Il pedone non impedisce la spinta in f4, che caccerebbe il cavallo.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;f2&quot;,&quot;f3&quot;],&quot;g&quot;:[&quot;g5&quot;,&quot;e5&quot;]},&quot;si&quot;:&quot;Il blocco rende permanente la debolezza.&quot;,&quot;altro&quot;:&quot;Quale pedone nero può controllare la casa f4?&quot;,&quot;id&quot;:&quot;sc51-48&quot;}\"></div>",
     "nr": 1,
     "sv": "I pedoni bianchi in f2 e f3 potrebbero liberarsi solo con la spinta in f4. Il pedone nero in g5 la impedisce. Quelli neri in b6 e b7, invece, potranno avanzare e cambiarsi.",
     "t": "Tutti e due hanno pedoni doppiati. Impedisci al Bianco di liberarsi dei suoi con la spinta in f4 e conserva il cavallo in e5. Muovi un pedone."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone doppiato che può cambiarsi è una debolezza passeggera.&quot;,1,&quot;Dopo il cambio la struttura torna normale.&quot;],[&quot;Il blocco serve ad aprire linee.&quot;,0,&quot;Serve a tenere fermi i pedoni avversari.&quot;],[&quot;Un cavallo davanti a pedoni bloccati è un ottimo bloccatore.&quot;,1,&quot;Resta fermo volentieri e attacca le case vicine.&quot;],[&quot;Mentre un lato è bloccato si può giocare sull’altro.&quot;,1,&quot;È quello che ha fatto il Nero nella partita.&quot;]],&quot;id&quot;:&quot;sc51-49&quot;}\"></div>",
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
     "tito": "Il bersaglio del Nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r2qnrk1/p2p1ppp/bpn1p3/2p5/2PPP3/P1PB4/4NPPP/R1BQ1RK1 w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c4&quot;],&quot;si&quot;:&quot;Alfiere in a6 e cavallo in a5 lo attaccano insieme.&quot;,&quot;aiuto&quot;:&quot;È il pedone doppiato più avanzato.&quot;,&quot;id&quot;:&quot;sc51-50&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone b è passato in c3 e non può più difendere c4 da b3. Nessun altro pedone bianco può farlo.",
     "t": "Tocca il pedone bianco contro cui si dirige il piano del Nero."
    },
    {
     "l": 2,
     "s": "10.&nbsp;Ag5",
     "tito": "Che cosa evita il cavallo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1rk1/p2p1ppp/1pn1pn2/2p5/2PPP3/P1PB4/4NPPP/R1BQK2R b KQ -&quot;,&quot;prima&quot;:&quot;c8a6&quot;,&quot;sol&quot;:[&quot;c1g5&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;g5&quot;,&quot;d8&quot;,1]],&quot;r&quot;:[&quot;f6&quot;]},&quot;si&quot;:&quot;Per non subire questa inchiodatura il cavallo di solito torna in e8.&quot;,&quot;altro&quot;:&quot;Il cavallo in f6 ha la donna alle spalle, in d8. Quale pezzo può mettersi su quella diagonale?&quot;,&quot;id&quot;:&quot;sc51-51&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere inchioda il cavallo alla donna. Nella variante principale il Nero lo evita ritirando il cavallo in e8, e così lascia libero anche il pedone f.",
     "t": "Qui il Nero ha portato subito l’alfiere in a6, senza ritirare il cavallo da f6. Inchioda quel cavallo."
    },
    {
     "l": 2,
     "s": "Aa6 e Ca5",
     "tito": "Attaccanti in arrivo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;r1bqnrk1/p2p1ppp/1pn1p3/2p5/2PPP3/P1PB4/4NPPP/R1BQ1RK1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c6a5&quot;,&quot;c8a6&quot;],&quot;si&quot;:&quot;Insieme formano il secondo tempo del piano nero.&quot;,&quot;altro&quot;:&quot;Cerca le case da cui il cavallo in c6 e l’alfiere in c8 vedono c4.&quot;,&quot;id&quot;:&quot;sc51-52&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere da a6 vede c4 lungo la diagonale, il cavallo lo attacca da a5. È la manovra tipica contro questa struttura.",
     "t": "Il cavallo in c6 e l’alfiere in c8 possono attaccare subito il pedone c4. Trova le due mosse, una per ciascun pezzo."
    },
    {
     "l": 2,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;In questa struttura il Bianco ha la coppia degli alfieri.&quot;,1,&quot;Il Nero ha cambiato un alfiere per il cavallo in c3.&quot;],[&quot;Con il pedone in c5 il Nero toglie mobilità al pedone c4.&quot;,1,&quot;Un bersaglio fermo si attacca meglio.&quot;],[&quot;Il Bianco dovrebbe chiudere il gioco e cambiare i pezzi.&quot;,0,&quot;Gli conviene aprirlo, perché ha gli alfieri e il centro.&quot;],[&quot;Il pedone c4 può essere difeso dal pedone a.&quot;,0,&quot;Il pedone in a3 controlla soltanto la casa b4.&quot;]],&quot;id&quot;:&quot;sc51-53&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    },
    {
     "l": 2,
     "s": "30.&nbsp;Cxc5 Cxc5 31.&nbsp;Txd4",
     "tito": "Un pedone c di troppo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/2p2pp1/p6p/2p5/N2r4/PP1n3P/5PP1/1R1R2K1 b - -&quot;,&quot;prima&quot;:&quot;e8e2&quot;,&quot;linea&quot;:[&quot;a4c5&quot;,&quot;d3c5&quot;,&quot;d1d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-54&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo prende il pedone doppiato in c5 e attacca il cavallo che difende la torre in d4. Se il Nero riprende, la torre bianca cattura in d4.",
     "t": "I pedoni neri in c5 e c7 sono doppiati e isolati. Tocca al Bianco.",
     "tag": "Lichess WPtsI"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc51.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Dieci posizioni prese da partite giocate su Lichess, tutte con pedoni doppiati. Prima di muovere guarda quale colonna hanno aperto e quali case hanno lasciato senza difesa.",
    "es": [
     {
      "l": 1,
      "s": "26…&nbsp;Cf3+ 27.&nbsp;Rh1 Tg1#",
      "tito": "La torre dietro il cavallo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6rk/2pRR3/B4p1p/1p4n1/2p2p2/7P/PP3P1K/8 w - -&quot;,&quot;prima&quot;:&quot;d7c7&quot;,&quot;linea&quot;:[&quot;g5f3&quot;,&quot;h2h1&quot;,&quot;g8g1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-55&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo dà scacco in f3 e copre g1. La torre, padrona della colonna g, entra in g1 protetta dal cavallo.",
      "t": "Tocca al Nero. Matto in due mosse.",
      "tag": "Lichess M2RTX"
     },
     {
      "l": 1,
      "s": "27.&nbsp;gxf6+ Rh8 28.&nbsp;Dg7#",
      "tito": "Scacco dalla colonna g",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r1qr1k1/5ppp/2p2N2/6P1/3p2Q1/bp3P2/P1PB3P/1K1R4 b - -&quot;,&quot;prima&quot;:&quot;g7f6&quot;,&quot;linea&quot;:[&quot;g5f6&quot;,&quot;g8h8&quot;,&quot;g4g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone cattura in f6 e scopre la donna. Il re va nell’angolo e il pedone arrivato in f6 sostiene il matto in g7.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess 48W9Y"
     },
     {
      "l": 2,
      "s": "10.&nbsp;Cxc6+ Ae7 11.&nbsp;Cxd8",
      "tito": "Una cattura con scoperta",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkbnr/2pb1ppp/p1p5/3pN3/3P1P2/8/PPP1QPPP/RN2K2R b KQkq -&quot;,&quot;prima&quot;:&quot;g8f6&quot;,&quot;linea&quot;:[&quot;e5c6&quot;,&quot;f8e7&quot;,&quot;c6d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo prende il pedone doppiato in c6 e scopre lo scacco della donna sulla colonna e. Poi cattura la donna in d8.",
      "t": "Tocca al Bianco. Quale pezzo può spostarsi con il massimo effetto?",
      "tag": "Lichess J4Llo"
     },
     {
      "l": 2,
      "s": "41.&nbsp;bxc3 h5 42.&nbsp;d6",
      "tito": "Due pedoni in fila, uno solo passa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7p/5k2/3P1p2/ppp2K1P/P1P5/1P6/8 b - -&quot;,&quot;prima&quot;:&quot;b4c3&quot;,&quot;linea&quot;:[&quot;b2c3&quot;,&quot;h7h5&quot;,&quot;d5d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-58&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone b cattura in c3. Il pedone nero rimasto in c4 è bloccato e il re nero non può badare al pedone passato in d5.",
      "t": "Tocca al Bianco. Elimina il pedone pericoloso e resta con un pedone passato.",
      "tag": "Lichess yToZi"
     },
     {
      "l": 2,
      "s": "33.&nbsp;f4 exf4 34.&nbsp;Rxf4",
      "tito": "Il pedone di dietro si cambia",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p2/p3k3/1p2pP1p/1P2K2P/P4P2/8/8 b - -&quot;,&quot;prima&quot;:&quot;e6f6&quot;,&quot;linea&quot;:[&quot;f3f4&quot;,&quot;e5f4&quot;,&quot;e4f4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-59&quot;}\"></div>",
      "nr": 1,
      "sv": "Il Bianco ha i pedoni doppiati in f3 e f5. Spinge quello arretrato e lo cambia con il pedone e5. Il re entra in f4 e si prepara a passare in g5.",
      "t": "Tocca al Bianco. Come si può usare il pedone doppiato rimasto indietro?",
      "tag": "Lichess UU7h4"
     },
     {
      "l": 2,
      "s": "39.&nbsp;Txh7+ Rg8 40.&nbsp;Th8+ Rg7 41.&nbsp;T3h7#",
      "tito": "Un matto con due torri",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r2k/p4prQ/2p2p2/2p2P2/P2b3R/1P1P2PR/2P3KP/2q2B2 b - -&quot;,&quot;prima&quot;:&quot;g7h7&quot;,&quot;linea&quot;:[&quot;h4h7&quot;,&quot;h8g8&quot;,&quot;h7h8&quot;,&quot;g8g7&quot;,&quot;h3h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-60&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone doppiato in f6 chiude la diagonale all’alfiere in d4, che non può difendere h8. Le torri si alternano sulla colonna h fino al matto.",
      "t": "Tocca al Bianco. Matto in tre mosse.",
      "tag": "Lichess 42JbW"
     },
     {
      "l": 3,
      "s": "37.&nbsp;exd5+ Rxe5 38.&nbsp;d6 Rxd4 39.&nbsp;d7",
      "tito": "Due pedoni avanzano insieme",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6p1/4p3/p2pP1Pp/P2RPPkP/r7/6K1/8 b - -&quot;,&quot;prima&quot;:&quot;g4f4&quot;,&quot;linea&quot;:[&quot;e4d5&quot;,&quot;f4e5&quot;,&quot;d5d6&quot;,&quot;e5d4&quot;,&quot;d6d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-61&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone arretrato in e4 cattura in d5 con scacco di scoperta della torre. Il Nero riprende materiale, ma il pedone d corre verso la promozione e la torre nera non può fermarlo.",
      "t": "I pedoni bianchi in e4 ed e5 sono doppiati. Tocca al Bianco.",
      "tag": "Lichess Buwup"
     },
     {
      "l": 3,
      "s": "43…&nbsp;Rc5 44.&nbsp;Rf4 d4 45.&nbsp;Re4 dxc3",
      "tito": "Bloccati senza rimedio",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/2k5/p2p4/P1pK4/2P5/2P5/8 w - -&quot;,&quot;prima&quot;:&quot;d4e5&quot;,&quot;linea&quot;:[&quot;c6c5&quot;,&quot;e5f4&quot;,&quot;d5d4&quot;,&quot;f4e4&quot;,&quot;d4c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-62&quot;}\"></div>",
      "nr": 1,
      "sv": "I pedoni c2 e c3 sono fermi davanti a quello nero in c4. Il re nero si avvicina e la spinta in d4 crea un pedone passato.",
      "t": "Tocca al Nero. I pedoni bianchi in c2 e c3 sono doppiati e isolati.",
      "tag": "Lichess c31mI"
     },
     {
      "l": 3,
      "s": "34…&nbsp;dxc3 35.&nbsp;Axc8 Dxc7+ 36.&nbsp;Rg1 Dxc8",
      "tito": "Scoperta e doppio attacco",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3k1/2Pn1pp1/7p/q2p1B2/3p4/2R1P2P/5PPK/2Q5 w - -&quot;,&quot;prima&quot;:&quot;f5d7&quot;,&quot;linea&quot;:[&quot;d4c3&quot;,&quot;d7c8&quot;,&quot;a5c7&quot;,&quot;h2g1&quot;,&quot;c7c8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-63&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone cattura la torre in c3. Il Bianco prende la torre in c8, ma la donna nera dà scacco catturando in c7 e poi riprende l’alfiere.",
      "t": "Tocca al Nero. Calcola tutte le catture fino in fondo.",
      "tag": "Lichess NkitU"
     },
     {
      "l": 3,
      "s": "21…&nbsp;Af3+ 22.&nbsp;Ag6 Txg6+ 23.&nbsp;Rf1 Tg1#",
      "tito": "Interporsi non basta",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6rk/p1p2prp/2p5/3p4/5bb1/3BR1P1/PPPN1P1P/R5K1 w - -&quot;,&quot;prima&quot;:&quot;g3f4&quot;,&quot;linea&quot;:[&quot;g4f3&quot;,&quot;d3g6&quot;,&quot;g7g6&quot;,&quot;g1f1&quot;,&quot;g6g1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc51-64&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere dà scacco in f3. Il Bianco si interpone in g6, la torre cattura con un nuovo scacco e, quando il re va in f1, dà matto in g1.",
      "t": "Tocca al Nero. Matto in tre mosse.",
      "tag": "Lichess QXNFh"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: giocare con i pedoni doppiati",
  "gruppi": [
   {
    "istr": "Venti problemi in cui uno dei due giocatori ha pedoni doppiati, dal più facile al più difficile. A volte il raddoppio ha aperto una colonna, altre volte ha lasciato un bersaglio o un re scoperto.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r1k/pp3p1p/4bq2/2p2p1Q/3b4/3B3R/PPP2P1P/1K4R1 b - -&quot;,&quot;prima&quot;:&quot;h7h6&quot;,&quot;linea&quot;:[&quot;h5h6&quot;,&quot;f6h6&quot;,&quot;h3h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna si sacrifica in h6 e la torre dà matto sulla colonna h. I pedoni f5 e f7 non potevano aiutare.&quot;,&quot;id&quot;:&quot;li-ZOxHx&quot;,&quot;tit&quot;:&quot;Lichess ZOxHx · difficoltà 627&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p1P/8/2p3k1/5p2/5P1K/7R/6r1 w - -&quot;,&quot;prima&quot;:&quot;h7h8q&quot;,&quot;linea&quot;:[&quot;g1g3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Matto con la torre in g3, protetta dal pedone in f4.&quot;,&quot;id&quot;:&quot;li-26UNJ&quot;,&quot;tit&quot;:&quot;Lichess 26UNJ · difficoltà 667&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/6Kp/p2k2p1/1p4P1/1P6/1P6/8 b - -&quot;,&quot;prima&quot;:&quot;d5e5&quot;,&quot;linea&quot;:[&quot;g6h6&quot;,&quot;e5f4&quot;,&quot;h6h5&quot;,&quot;f4e4&quot;,&quot;h5g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;I pedoni doppiati in b2 e b3 tengono fermo il lato di donna, e il re cattura gli altri pedoni.&quot;,&quot;id&quot;:&quot;li-DXQDj&quot;,&quot;tit&quot;:&quot;Lichess DXQDj · difficoltà 737&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5pp1/p1k1p2p/1p1bP3/1P6/3KP1P1/5B1P/8 b - -&quot;,&quot;prima&quot;:&quot;c6b6&quot;,&quot;linea&quot;:[&quot;e3e4&quot;,&quot;b6c6&quot;,&quot;e4d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone di dietro avanza, scopre lo scacco dell’alfiere e attacca quello nero in d5.&quot;,&quot;id&quot;:&quot;li-KOnZM&quot;,&quot;tit&quot;:&quot;Lichess KOnZM · difficoltà 747&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1R6/8/4kp2/1p3p2/p4P1p/Pr2P2P/6P1/5K2 b - -&quot;,&quot;prima&quot;:&quot;b3e3&quot;,&quot;linea&quot;:[&quot;b8e8&quot;,&quot;e6d5&quot;,&quot;e8e3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un’infilata. Il re si sposta e la torre in e3 è perduta.&quot;,&quot;id&quot;:&quot;li-cCA2Z&quot;,&quot;tit&quot;:&quot;Lichess cCA2Z · difficoltà 763&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5K1p/8/p5P1/1k4P1/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;g5g6&quot;,&quot;linea&quot;:[&quot;h7g6&quot;,&quot;f7g6&quot;,&quot;a5a4&quot;,&quot;g4g5&quot;,&quot;a4a3&quot;,&quot;g6f7&quot;,&quot;a3a2&quot;,&quot;g5g6&quot;,&quot;a2a1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone preso in g6 costringe il re a tornare indietro, e il pedone a arriva per primo.&quot;,&quot;id&quot;:&quot;li-sVRnl&quot;,&quot;tit&quot;:&quot;Lichess sVRnl · difficoltà 794&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/ppp1rppp/5B2/8/2Bq2b1/1Q6/PP3PPP/R3R1K1 b - -&quot;,&quot;prima&quot;:&quot;g7f6&quot;,&quot;linea&quot;:[&quot;c4f7&quot;,&quot;e7f7&quot;,&quot;e1e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere cattura in f7 e allontana la torre dalla difesa della compagna in e8.&quot;,&quot;id&quot;:&quot;li-EYDmL&quot;,&quot;tit&quot;:&quot;Lichess EYDmL · difficoltà 974&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2k5/7p/1Pp1p2p/2P1P1pP/1K4P1/8/8 b - -&quot;,&quot;prima&quot;:&quot;c7b6&quot;,&quot;linea&quot;:[&quot;b3a4&quot;,&quot;b6b7&quot;,&quot;a4a5&quot;,&quot;b7a7&quot;,&quot;b5b6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re bianco avanza passo dopo passo. Il Nero è in Zugzwang e deve cedere la strada.&quot;,&quot;id&quot;:&quot;li-GyAb8&quot;,&quot;tit&quot;:&quot;Lichess GyAb8 · difficoltà 997&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3k1pp1/5P1p/4K2P/6P1/8/8 b - -&quot;,&quot;prima&quot;:&quot;g6f5&quot;,&quot;linea&quot;:[&quot;e4f5&quot;,&quot;d6e7&quot;,&quot;f5g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone f5 cade e il re entra in g6, dove attacca anche gli altri.&quot;,&quot;id&quot;:&quot;li-CDs2e&quot;,&quot;tit&quot;:&quot;Lichess CDs2e · difficoltà 1134&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6r1/5pk1/7p/pp6/4NP2/P5R1/1PK2P2/q7 b - -&quot;,&quot;prima&quot;:&quot;g7h7&quot;,&quot;linea&quot;:[&quot;e4f6&quot;,&quot;h7h8&quot;,&quot;g3g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo dà scacco e protegge g8, la torre cattura e dà matto.&quot;,&quot;id&quot;:&quot;li-0xXXu&quot;,&quot;tit&quot;:&quot;Lichess 0xXXu · difficoltà 1151&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/ppp5/3p4/2PP4/1P6/7p/4Kp2/5Nk1 b - -&quot;,&quot;prima&quot;:&quot;d6c5&quot;,&quot;linea&quot;:[&quot;b4c5&quot;,&quot;h3h2&quot;,&quot;f1h2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone doppiato in c5 cade, e il cavallo ferma il pedone h.&quot;,&quot;id&quot;:&quot;li-wz2dF&quot;,&quot;tit&quot;:&quot;Lichess wz2dF · difficoltà 1221&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r2rb1k/1np2ppp/p3qN1B/1p2PNQ1/8/PP5P/2P2PP1/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;g7f6&quot;,&quot;linea&quot;:[&quot;h6g7&quot;,&quot;f8g7&quot;,&quot;g5g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere si offre in g7 e la donna dà matto, sostenuta dal cavallo in f5.&quot;,&quot;id&quot;:&quot;li-cvOZs&quot;,&quot;tit&quot;:&quot;Lichess cvOZs · difficoltà 1315&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3k1p2/3p2p1/2pK1PP1/2P5/2P5/8 w - -&quot;,&quot;prima&quot;:&quot;f4f5&quot;,&quot;linea&quot;:[&quot;d6c6&quot;,&quot;d4e3&quot;,&quot;c6c5&quot;,&quot;e3f2&quot;,&quot;d5d4&quot;,&quot;c3d4&quot;,&quot;c5d4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re nero aggira i pedoni bianchi in c2 e c3, poi la spinta in d4 apre la strada.&quot;,&quot;id&quot;:&quot;li-A9OLJ&quot;,&quot;tit&quot;:&quot;Lichess A9OLJ · difficoltà 1376&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/2p2pp1/p6p/2p5/N2r4/PP1n3P/5PP1/1R1R2K1 b - -&quot;,&quot;prima&quot;:&quot;e8e2&quot;,&quot;linea&quot;:[&quot;a4c5&quot;,&quot;d3c5&quot;,&quot;d1d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo elimina il pedone e il difensore della torre.&quot;,&quot;id&quot;:&quot;li-WPtsI&quot;,&quot;tit&quot;:&quot;Lichess WPtsI · difficoltà 1479&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7k/2rp1prp/p3pN2/1p2P2Q/2n2P2/P7/1q3P1P/6RK b - -&quot;,&quot;prima&quot;:&quot;c4e5&quot;,&quot;linea&quot;:[&quot;h5h7&quot;,&quot;g7h7&quot;,&quot;g1g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna si sacrifica in h7. La torre nera lascia la colonna g e quella bianca dà matto in g8.&quot;,&quot;id&quot;:&quot;li-pjZFS&quot;,&quot;tit&quot;:&quot;Lichess pjZFS · difficoltà 1517&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/5p2/5p1p/3N1q2/3Q3P/1p4P1/1P3P1K/8 b - -&quot;,&quot;prima&quot;:&quot;f5e5&quot;,&quot;linea&quot;:[&quot;d5f6&quot;,&quot;e5f6&quot;,&quot;d4f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo prende il pedone doppiato in f6 e la donna in e5 si trova attaccata.&quot;,&quot;id&quot;:&quot;li-96NM7&quot;,&quot;tit&quot;:&quot;Lichess 96NM7 · difficoltà 1603&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r1k/3q1p1p/p2b1P1N/1pp3R1/8/1PB1Pb2/P1BP1P1P/2K5 b - -&quot;,&quot;prima&quot;:&quot;d7h3&quot;,&quot;linea&quot;:[&quot;g5g8&quot;,&quot;f8g8&quot;,&quot;h6f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre attira quella nera in g8 e toglie al re l’ultima casa. Il cavallo dà matto in f7.&quot;,&quot;id&quot;:&quot;li-TjlKl&quot;,&quot;tit&quot;:&quot;Lichess TjlKl · difficoltà 1670&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/pp2r3/2p3R1/4p2p/7P/2qP1PQ1/5P2/7K b - -&quot;,&quot;prima&quot;:&quot;g8f8&quot;,&quot;linea&quot;:[&quot;g6g8&quot;,&quot;f8f7&quot;,&quot;g3g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Scacco in g8, poi la donna entra in g6. I pedoni bianchi in f2 e f3 hanno lasciato libera la colonna g.&quot;,&quot;id&quot;:&quot;li-xYaSp&quot;,&quot;tit&quot;:&quot;Lichess xYaSp · difficoltà 1697&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rq1r2/1p3pk1/p4np1/2n1B2Q/8/2pB1P1R/P3KP1P/2R5 b - -&quot;,&quot;prima&quot;:&quot;g6h5&quot;,&quot;linea&quot;:[&quot;c1g1&quot;,&quot;g7h6&quot;,&quot;e5f4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Scacco sulla colonna g, aperta dal raddoppio, e matto con l’alfiere.&quot;,&quot;id&quot;:&quot;li-JvD32&quot;,&quot;tit&quot;:&quot;Lichess JvD32 · difficoltà 1757&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qb2k/p3b1rp/1pppQp1N/4p1p1/4P2B/3P1P2/PPP2P1P/2KR2R1 b - -&quot;,&quot;prima&quot;:&quot;g5h4&quot;,&quot;linea&quot;:[&quot;e6g8&quot;,&quot;g7g8&quot;,&quot;g1g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna si sacrifica in g8 e la torre dà matto nella stessa casa.&quot;,&quot;id&quot;:&quot;li-jJppa&quot;,&quot;tit&quot;:&quot;Lichess jJppa · difficoltà 1940&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Guarda prima gli scacchi e le catture. Poi chiediti quale colonna è aperta e quale pedone non può essere difeso.&quot;},&quot;id&quot;:&quot;sc51-65&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
