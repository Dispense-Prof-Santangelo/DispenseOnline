/* SCACCHI, CAPITOLO 48 — testi originali. File generato da SCACCHI/generatori/cap48.py: non modificare a mano. */
LIBRO.capitoli.sc48.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "c3, d4, e5",
     "tito": "I pedoni fermi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1b1kb1r/pp2nppp/1qn1p3/3pP3/2pP4/2P2N2/PP2BPPP/RNBQ1RK1 w kq -&quot;,&quot;sol&quot;:[&quot;c3&quot;,&quot;d4&quot;,&quot;e5&quot;],&quot;si&quot;:&quot;Tre coppie di pedoni si bloccano a vicenda. Il centro è chiuso.&quot;,&quot;aiuto&quot;:&quot;Cerca le coppie di pedoni uno di fronte all’altro.&quot;,&quot;id&quot;:&quot;sc48-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Davanti a c3 c’è il pedone nero c4, davanti a d4 il pedone d5, davanti a e5 il pedone e6. Gli altri pedoni bianchi hanno la casa davanti libera, tranne f2, che è fermato dal proprio cavallo e potrà avanzare appena questo si sposta.",
     "t": "Tocca i pedoni bianchi che hanno davanti a sé un pedone nero."
    },
    {
     "l": 2,
     "s": "e3 e g3",
     "tito": "L’ultima tappa del viaggio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bnnrk1/2q1bppp/p2p4/1ppPp3/4P3/2P2N1P/PPB2PP1/R1BQRNK1 w - -&quot;,&quot;sol&quot;:[&quot;e3&quot;,&quot;g3&quot;],&quot;si&quot;:&quot;Una manovra di quattro mosse, possibile solo perché il centro è chiuso.&quot;,&quot;aiuto&quot;:&quot;Parti da f5 e chiediti da quali case un cavallo la raggiunge. Poi controlla quali sono a un salto da f1.&quot;,&quot;id&quot;:&quot;sc48-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa f1 il cavallo può andare in d2, e3, g3 e h2. Solo da e3 e da g3 vede f5. In tutto il viaggio da b1 a f5 richiede quattro mosse, d2, f1, g3 (oppure e3) e f5.",
     "t": "Il cavallo bianco partito da b1 è arrivato in f1 e la sua meta è f5. Tocca le due case in cui può fermarsi per saltare in f5 alla mossa successiva."
    },
    {
     "l": 1,
     "s": "2.&nbsp;Cc6+",
     "tito": "Una passeggiata a centro aperto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq -&quot;,&quot;prima&quot;:&quot;e4f6&quot;,&quot;sol&quot;:[&quot;e5c6&quot;],&quot;no&quot;:{&quot;e5g6&quot;:&quot;È uno scacco di scoperta e vince la torre, ma il cavallo ha un bersaglio più prezioso.&quot;},&quot;si&quot;:&quot;Tre mosse con lo stesso cavallo, e la donna è perduta. Le manovre lente vogliono un centro chiuso.&quot;,&quot;altro&quot;:&quot;La donna in e2 e il re in e8 sono sulla stessa colonna. Quale pezzo sta in mezzo, e dove può saltare?&quot;,&quot;id&quot;:&quot;sc48-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in e5 si sposta e scopre lo scacco della donna lungo la colonna e. Da c6 attacca anche la donna in d8. Il Nero para lo scacco e perde la donna. Con il centro chiuso il viaggio del cavallo nero sarebbe costato solo tempo, con la colonna e aperta costa la partita.",
     "t": "Il cavallo nero è andato da g8 a f6, poi in e4, e ora torna in f6. Ma il centro è aperto. Punisci la perdita di tempo."
    },
    {
     "l": 2,
     "s": "d6",
     "tito": "Prima la meta, poi le mosse",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;r1b1kb1r/pp2nppp/1qn1p3/3pP3/2pP4/2P2N2/PP2BPPP/RNBQ1RK1 w kq -&quot;,&quot;pezzo&quot;:&quot;wN&quot;,&quot;sol&quot;:[&quot;d6&quot;],&quot;no&quot;:{&quot;f6&quot;:&quot;La casa è protetta da e5, ma il pedone g7 cattura il cavallo.&quot;,&quot;c5&quot;:&quot;La casa è protetta da d4, ma un giorno il pedone b può arrivare in b6 e scacciare il cavallo.&quot;},&quot;altro&quot;:&quot;Quali case del campo nero proteggono i pedoni d4 ed e5? Da quali pedoni neri possono essere attaccate?&quot;,&quot;si&quot;:&quot;Trovata la meta, resta da scegliere la strada. È il modo di pensare descritto da Réti.&quot;,&quot;dopo&quot;:{&quot;g&quot;:[&quot;d6&quot;],&quot;fr&quot;:[[&quot;e5&quot;,&quot;d6&quot;]]},&quot;id&quot;:&quot;sc48-4&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone e5 protegge d6. I pedoni neri che potrebbero attaccare questa casa sono quello della colonna c, già passato in c4, e quello della colonna e, fermo in e6. Nessuno dei due può tornare indietro. La casa f6 invece è controllata dal pedone g7, e c5 può essere attaccata da b6.",
     "t": "Nelle posizioni chiuse si sceglie prima la casa dove arrivare, poi si cerca la strada. Metti un cavallo bianco nel campo nero, su una casa protetta da un pedone bianco che <b>nessun pedone nero potrà mai attaccare</b>."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Una partita è chiusa quando mancano pochi pezzi.&quot;,0,&quot;Conta la posizione dei pedoni, soprattutto al centro.&quot;],[&quot;In una partita chiusa una mossa all’indietro può essere buona.&quot;,1,&quot;Se fa parte di una manovra verso una casa migliore.&quot;],[&quot;Una posizione chiusa può aprirsi più avanti.&quot;,1,&quot;Basta che una spinta provochi il cambio dei pedoni.&quot;],[&quot;Nelle posizioni chiuse non serve calcolare.&quot;,0,&quot;Si calcola di meno, ma le minacce vanno controllate sempre.&quot;]],&quot;id&quot;:&quot;sc48-5&quot;}\"></div>",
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
     "s": "3.&nbsp;Da4+",
     "tito": "Un pedone preso in prestito",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkbnr/ppp1pppp/8/3p4/2P5/5N2/PP1PPPPP/RNBQKB1R b KQkq -&quot;,&quot;prima&quot;:&quot;d5c4&quot;,&quot;sol&quot;:[&quot;d1a4&quot;],&quot;si&quot;:&quot;Doppio attacco al re e al pedone.&quot;,&quot;altro&quot;:&quot;Cerca una casa da cui la donna dà scacco e guarda anche la quarta traversa.&quot;,&quot;id&quot;:&quot;sc48-6&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna attacca insieme il re e il pedone in c4. Il Nero para lo scacco e il Bianco riprende il pedone.",
     "t": "Il Nero ha appena preso in c4. Recupera il pedone con uno scacco."
    },
    {
     "l": 1,
     "s": "Tae1",
     "tito": "Una meta che dura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r5k1/pp1bq1pp/2pnpr2/4Np2/3P4/2PB3Q/PP2RPPP/R5K1 w - -&quot;,&quot;sol&quot;:[&quot;a1e1&quot;],&quot;no&quot;:{&quot;e2e1&quot;:&quot;La torre torna indietro e il raddoppio non c’è ancora. Quale pezzo non partecipa?&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;e6&quot;],&quot;fr&quot;:[[&quot;e1&quot;,&quot;e6&quot;,1]]},&quot;si&quot;:&quot;La mossa fissa una meta. I colpi verranno dopo, quando la pressione sarà al massimo.&quot;,&quot;altro&quot;:&quot;Quale torre non è ancora in gioco?&quot;,&quot;id&quot;:&quot;sc48-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone e6 è debole e non può scappare. Raddoppiare le torri sulla sua colonna non minaccia niente di immediato, ma prepara molte mosse. È una decisione strategica. Uno scacco o una forchetta sarebbero invece tattica.",
     "t": "Il pedone e6 è debole e una torre bianca è già in e2, dietro al cavallo. Non ci sono colpi immediati. Gioca la mossa che completa il raddoppio delle torri contro e6."
    },
    {
     "l": 2,
     "s": "cxd4",
     "tito": "Linee da creare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3k2r/pp1b1ppp/2n1p3/2ppP3/3P4/2P2N2/PP2BPPP/R3K2R b KQkq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c5d4&quot;],&quot;no&quot;:{&quot;c5c4&quot;:&quot;Il pedone avanza e blocca anche l’ultimo contatto. Il lato di donna si chiude.&quot;,&quot;f7f6&quot;:&quot;È una rottura utile, ma agisce sul lato di re. Alla torre a8 serve una colonna vicina.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;a8&quot;,&quot;c8&quot;],[&quot;c8&quot;,&quot;c1&quot;]]},&quot;si&quot;:&quot;Nelle posizioni chiuse le linee vanno create, e a crearle sono i pedoni.&quot;,&quot;altro&quot;:&quot;Quale pedone nero è già a contatto con un pedone bianco?&quot;,&quot;id&quot;:&quot;sc48-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo 1…&nbsp;cxd4 2.&nbsp;cxd4 la colonna c non ha più pedoni, e la torre a8 può andare in c8. Senza un cambio di pedoni tutte le colonne del lato di donna restano chiuse.",
     "t": "Il centro è bloccato e la torre in a8 non ha colonne aperte. Gioca il cambio di pedoni che ne crea una."
    },
    {
     "l": 2,
     "s": "24.&nbsp;De6+ Re8 25.&nbsp;Dxg8+",
     "tito": "Un centro bloccato non protegge",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r5r/1b1kpQbp/pq1p1p2/1p1P1P2/2p1P2p/2P2R1P/PPB3P1/R6K b - -&quot;,&quot;prima&quot;:&quot;h8g8&quot;,&quot;linea&quot;:[&quot;f7e6&quot;,&quot;d7e8&quot;,&quot;e6g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc48-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo lo scacco in e6 il re torna in e8 e si mette fra le due torri. La torre in b8 non difende più quella in g8, che la donna cattura. È un’ostruzione, come nel capitolo 17.",
     "t": "Al centro cinque pedoni sono bloccati, ma i colpi tattici non mancano. Tocca al Bianco. Vinci materiale.",
     "tag": "Lichess IRAbZ"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Strategia e tattica sono due modi di giocare che si escludono.&quot;,0,&quot;Un piano prepara le combinazioni, e ogni piano va controllato con il calcolo.&quot;],[&quot;Morphy attaccava dopo aver sviluppato i pezzi.&quot;,1,&quot;Era la condizione delle sue combinazioni.&quot;],[&quot;Conviene aprire le linee quando i propri pezzi sono più pronti di quelli avversari.&quot;,1,&quot;Altrimenti se ne serve l’altro.&quot;],[&quot;Nelle posizioni chiuse il centro non ha importanza.&quot;,0,&quot;Resta importante. Anzi, una spinta al centro può decidere la partita.&quot;]],&quot;id&quot;:&quot;sc48-10&quot;}\"></div>",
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
     "s": "e4 e d6",
     "tito": "Il viaggio verso d6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2rq1rk1/3nbppp/b1p1p3/ppP1P3/3P4/2B3P1/P2N1PBP/R2QR1K1 b - -&quot;,&quot;sol&quot;:[&quot;e4&quot;,&quot;d6&quot;],&quot;si&quot;:&quot;Due mosse per una casa fortissima.&quot;,&quot;aiuto&quot;:&quot;La meta è una casa scura nella sesta traversa, protetta da due pedoni bianchi.&quot;,&quot;id&quot;:&quot;sc48-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa d2 il cavallo passa in e4 e salta in d6, dove nessun pedone nero può scacciarlo.",
     "t": "Il pedone è arrivato in c5. Tocca le due case per cui il cavallo in d2 passerà per entrare nel campo nero e attaccare la torre in c8."
    },
    {
     "l": 2,
     "s": "18…&nbsp;Cxc5",
     "tito": "Non toccare quel pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2rq1rk1/3n2pp/b1p1pb2/ppP5/3P4/2B3P1/P2N1PBP/R2QR1K1 w - -&quot;,&quot;prima&quot;:&quot;e1e6&quot;,&quot;sol&quot;:[&quot;d7c5&quot;],&quot;no&quot;:{&quot;b5b4&quot;:&quot;Scaccia l’alfiere, ma lascia al Bianco il tempo di riorganizzarsi. C’è una cattura migliore.&quot;},&quot;si&quot;:&quot;Il pedone d4 non può catturare senza lasciare indifeso l’alfiere in c3.&quot;,&quot;altro&quot;:&quot;Quale pedone bianco copre l’alfiere in c3 dalla tua donna e dal tuo alfiere?&quot;,&quot;id&quot;:&quot;sc48-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo attacca la torre in e6. Se il pedone d4 riprende, l’alfiere nero in f6 cattura quello in c3, rimasto senza difesa, e attacca la torre in a1.",
     "t": "Il Bianco ha preso il pedone e6. Trova la risposta del Nero."
    },
    {
     "l": 2,
     "s": "e4",
     "tito": "La risposta giusta all’azione laterale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q1rk1/3nbppp/bpp1pn2/p2p4/2PP4/1PN3P1/PB1NPPBP/R2Q1RK1 w - -&quot;,&quot;sol&quot;:[&quot;e2e4&quot;],&quot;no&quot;:{&quot;c4c5&quot;:&quot;Chiude il lato in cui gioca il Nero, ma al centro non succede niente.&quot;,&quot;c4d5&quot;:&quot;Il cambio toglie tensione e aiuta il Nero a liberarsi.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;d4&quot;,&quot;e4&quot;],&quot;fr&quot;:[[&quot;e4&quot;,&quot;e5&quot;],[&quot;e4&quot;,&quot;d5&quot;,1]]},&quot;si&quot;:&quot;A un’azione sul lato si risponde al centro, quando i propri pezzi sono pronti.&quot;,&quot;altro&quot;:&quot;Il cavallo è andato da f3 a d2 per sostenere una spinta. Quale?&quot;,&quot;id&quot;:&quot;sc48-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha speso mosse sul lato di donna, e il suo re ha pochi difensori. Il cavallo in d2 sostiene la spinta, e il pedone in e4 attacca d5 e minaccia di avanzare ancora contro il cavallo f6.",
     "t": "Il Nero ha giocato il pedone in a5 e l’alfiere in a6. Tutta la sua attenzione è sul lato di donna. Rispondi al centro."
    },
    {
     "l": 2,
     "s": "27.&nbsp;Txe7 Dxe7 28.&nbsp;Axd4+",
     "tito": "L’ultimo ordine",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3q1r1k/4N3/b1p2bQ1/p7/np1p4/6P1/PB3P1P/R3R1K1 b - -&quot;,&quot;prima&quot;:&quot;f6e7&quot;,&quot;linea&quot;:[&quot;e1e7&quot;,&quot;d8e7&quot;,&quot;b2d4&quot;],&quot;si&quot;:&quot;La donna non poteva difendere insieme e7 e d4.&quot;,&quot;altro&quot;:&quot;La donna in d8 difende e7 e d4. Obbligala a scegliere.&quot;,&quot;id&quot;:&quot;sc48-14&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura in e7 e chiama la donna lontano dal pedone d4. L’alfiere lo prende con scacco, e il Nero può coprirsi solo cedendo la donna o la torre.",
     "t": "Il Nero ha preso il cavallo. Sfrutta il sovraccarico della donna."
    },
    {
     "l": 3,
     "s": "26.&nbsp;Ce7+ oppure 26.&nbsp;Te7",
     "tito": "Se il Nero si copre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2Nq1rk1/8/b1p2bQ1/p7/np1p4/6P1/PB3P1P/R3R1K1 b - -&quot;,&quot;prima&quot;:&quot;f6g7&quot;,&quot;sol&quot;:[&quot;c8e7&quot;,&quot;e1e7&quot;],&quot;si&quot;:&quot;Un pezzo in e7 taglia la strada alla donna nera e il matto arriva in quattro mosse.&quot;,&quot;altro&quot;:&quot;Serve un altro pezzo vicino al re. Guarda la casa e7.&quot;,&quot;id&quot;:&quot;sc48-15&quot;}\"></div>",
     "nr": 1,
     "sv": "In g7 l’alfiere è l’ultimo difensore. Con il cavallo o con la torre in e7 il Bianco porta un altro pezzo nell’attacco, e il matto segue in poche mosse.",
     "t": "Allo scacco in g6 il Nero ha risposto con l’alfiere in g7. Trova la continuazione decisiva."
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "e6",
     "tito": "Il bersaglio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bqnrk1/pp2b1pp/2p1p3/4NpB1/3P4/2PB3Q/PP3PPP/R3K2R w KQ -&quot;,&quot;sol&quot;:[&quot;e6&quot;],&quot;si&quot;:&quot;È una debolezza permanente e un bersaglio per le torri.&quot;,&quot;aiuto&quot;:&quot;Cerca un pedone senza compagni sulle colonne vicine dietro di lui.&quot;,&quot;id&quot;:&quot;sc48-16&quot;}\"></div>",
     "nr": 1,
     "sv": "I pedoni vicini, d e f, non possono più difenderlo. Il primo è stato cambiato, il secondo è già in f5.",
     "t": "Tocca il pedone nero che nessun altro pedone può difendere e che si trova davanti al cavallo bianco."
    },
    {
     "l": 2,
     "s": "0-0 oppure 0-0-0",
     "tito": "Un difetto che dura una mossa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1nrk1/pp2q1pp/2p1p3/4Np2/3P4/2PB3Q/PP3PPP/R3K2R w KQ -&quot;,&quot;sol&quot;:[&quot;e1g1&quot;,&quot;e1c1&quot;],&quot;no&quot;:{&quot;e5c6&quot;:&quot;Il cavallo lascia la sua casa migliore, e viene catturato.&quot;},&quot;si&quot;:&quot;Corretto il proprio difetto, il Bianco può assediare e6 con calma. Quello non scappa.&quot;,&quot;altro&quot;:&quot;Quale pezzo bianco non è ancora al sicuro?&quot;,&quot;id&quot;:&quot;sc48-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone e6 del Nero è una debolezza permanente, perché nessun pedone potrà più difenderlo. Il re bianco al centro è un difetto temporaneo, e basta un arrocco per eliminarlo. Vanno bene tutti e due.",
     "t": "Il Nero ha un difetto permanente, il pedone e6. Anche il Bianco ne ha uno, ma è temporaneo. Eliminalo con una sola mossa."
    },
    {
     "l": 2,
     "s": "L’alfiere in c8",
     "tito": "Un pedone sulla casa sbagliata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r1bqk2r/pp3ppp/2pbpn2/4N3/3P4/5Q2/PPP2PPP/R1B1KB1R w KQkq -&quot;,&quot;sol&quot;:[&quot;c8&quot;],&quot;per&quot;:{&quot;d6&quot;:&quot;L’alfiere in d6 va sulle case scure. I pedoni in c6 ed e6 non lo chiudono.&quot;,&quot;a8&quot;:&quot;La torre a8 è ancora ferma, ma per liberarla basterà muovere i pezzi vicini.&quot;,&quot;d8&quot;:&quot;La donna conserva la diagonale verso a5 e la colonna d.&quot;,&quot;f6&quot;:&quot;Il cavallo salta gli altri pezzi, e il pedone in c6 non lo disturba.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;c6&quot;,&quot;e6&quot;,&quot;c8&quot;]},&quot;si&quot;:&quot;Il pezzo peggiore del Nero diventa ancora peggiore.&quot;,&quot;aiuto&quot;:&quot;Di che colore è la casa c6? E la casa e6? Quale pezzo si muove su quel colore?&quot;,&quot;id&quot;:&quot;sc48-18&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in c8 si muove sulle case chiare, come c6 ed e6. Con due pedoni su quelle case le sue diagonali restano chiuse.",
     "t": "Nella stessa partita il Nero aveva appena giocato il pedone in c6. Tocca il pezzo nero che da questa mossa è danneggiato di più."
    },
    {
     "l": 2,
     "s": "f4",
     "tito": "Dove c’è più spazio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3kb1r/pp1b1ppp/1qn1p1n1/3pP3/2pP4/2P5/PP1NBPPP/R1BQNRK1 w kq -&quot;,&quot;sol&quot;:[&quot;f2f4&quot;],&quot;no&quot;:{&quot;b2b3&quot;:&quot;È una mossa possibile, ma da quella parte ha più spazio il Nero.&quot;,&quot;a2a4&quot;:&quot;Da questa parte ha più spazio il Nero. La catena punta altrove.&quot;,&quot;g2g3&quot;:&quot;Il pedone fa un passo solo, e la spinta in f5 resta lontana.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;d4&quot;,&quot;e5&quot;],[&quot;f4&quot;,&quot;f5&quot;]]},&quot;si&quot;:&quot;Il Bianco si espande sul lato di re, dove la sua catena guarda.&quot;,&quot;altro&quot;:&quot;La catena va da c3 a e5. Verso quale lato è rivolta la punta?&quot;,&quot;id&quot;:&quot;sc48-19&quot;}\"></div>",
     "nr": 1,
     "sv": "La catena bianca c3, d4, e5 punta verso il lato di re, dove il Bianco ha più case dietro i suoi pedoni. Il pedone f avanza da quella parte e prepara f5. Il Nero, con il pedone in c4, ha più spazio sul lato di donna.",
     "t": "Il centro è chiuso e la catena bianca indica una direzione. Guadagna ancora spazio da quella parte, con il pedone che il cavallo ha appena liberato."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Il giudizio sulla posizione viene prima del piano.&quot;,1,&quot;Il piano si ricava dai punti forti e deboli trovati.&quot;],[&quot;Se il materiale è pari, le altre domande sono inutili.&quot;,0,&quot;Nella partita di Capablanca il materiale era pari e il Bianco stava molto meglio.&quot;],[&quot;La struttura dei pedoni si corregge più in fretta dello sviluppo.&quot;,0,&quot;I pedoni non tornano indietro.&quot;],[&quot;Lo sviluppo conta soprattutto in apertura e durante un attacco.&quot;,1,&quot;Quando tutti i pezzi sono in gioco la domanda perde importanza.&quot;]],&quot;id&quot;:&quot;sc48-20&quot;}\"></div>",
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
     "l": 2,
     "s": "20…&nbsp;Cg5",
     "tito": "La risposta che rovina tutto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4r1k1/pp1q1npp/2p1pr2/5p2/2PP4/3B3Q/PP2RPPP/4R1K1 w - -&quot;,&quot;prima&quot;:&quot;d3f5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f7g5&quot;],&quot;no&quot;:{&quot;f6f5&quot;:&quot;Il Bianco cattura con la donna. Se riprendi con il pedone è matto in e8.&quot;},&quot;si&quot;:&quot;Una mossa intermedia che attacca la donna e cambia tutto.&quot;,&quot;altro&quot;:&quot;Non riprendere subito. C’è un pezzo che può attaccare la donna bianca?&quot;,&quot;id&quot;:&quot;sc48-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo attacca la donna in h3 e ne approfitta per togliersi dalla settima traversa. Dopo la fuga della donna la torre può catturare in f5 senza ricevere matto.",
     "t": "Il Bianco ha appena catturato in f5. Trova l’unica mossa che salva il Nero."
    },
    {
     "l": 2,
     "s": "21.&nbsp;Dxf5 exf5 22.&nbsp;Txe8+ Dxe8 23.&nbsp;Txe8#",
     "tito": "Se il Nero avesse ripreso",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/pp1q1npp/2p1pr2/5B2/2PP4/7Q/PP2RPPP/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;f6f5&quot;,&quot;linea&quot;:[&quot;h3f5&quot;,&quot;e6f5&quot;,&quot;e2e8&quot;,&quot;d7e8&quot;,&quot;e1e8&quot;],&quot;si&quot;:&quot;Un matto del corridoio preparato dal raddoppio delle torri.&quot;,&quot;altro&quot;:&quot;Che cosa succede in e8 se il pedone lascia la colonna e?&quot;,&quot;id&quot;:&quot;sc48-22&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si sacrifica per togliere il pedone dalla colonna e. Le due torri entrano in ottava traversa una dopo l’altra.",
     "t": "Questa volta il Nero ha preso in f5 con la torre. Tocca al Bianco. Matto in tre mosse."
    },
    {
     "l": 2,
     "s": "20.&nbsp;Cxd7",
     "tito": "Il pedone intoccabile",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4r1k1/pp1bqnpp/2p1pr2/3PNp2/2P5/3B3Q/PP2RPPP/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;e6d5&quot;,&quot;sol&quot;:[&quot;e5d7&quot;],&quot;no&quot;:{&quot;e5c6&quot;:&quot;È forte, ma lascia al Nero più difese. C’è una cattura di pezzo.&quot;},&quot;si&quot;:&quot;Un attacco di scoperta sulla donna, con cattura.&quot;,&quot;altro&quot;:&quot;Il cavallo in e5 copre la torre in e2. Dove può andare catturando un pezzo?&quot;,&quot;id&quot;:&quot;sc48-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Catturando in d5 il Nero ha aperto la colonna e. Il cavallo si sposta con una cattura, scopre la torre in e2 contro la donna e attacca la torre in f6.",
     "t": "Il Nero ha preso il pedone della rottura. Vinci materiale."
    },
    {
     "l": 2,
     "s": "f3 e d5",
     "tito": "La casa migliore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2b1r3/p3q1kp/1p2Prp1/2p1Rp2/2P5/2Q5/PP2BPPP/4R1K1 b - -&quot;,&quot;sol&quot;:[&quot;f3&quot;,&quot;d5&quot;],&quot;si&quot;:&quot;In d5 l’alfiere è protetto da un pedone e nessun pedone nero può attaccarlo.&quot;,&quot;aiuto&quot;:&quot;La meta è una casa centrale protetta dal pedone c4.&quot;,&quot;id&quot;:&quot;sc48-24&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere da e2 passa in f3 e arriva in d5. Al centro è protetto dal pedone c4, attacca e6 e nessun pedone nero può scacciarlo.",
     "t": "L’alfiere è in e2. Tocca le due case del suo viaggio verso il centro, compresa la meta."
    },
    {
     "l": 2,
     "s": "34.&nbsp;Txe6 Txe6 35.&nbsp;Dxg6+",
     "tito": "Il raccolto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/4r3/pp1qRrpQ/2pB4/2P2p2/8/PP3PP1/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;e7e6&quot;,&quot;linea&quot;:[&quot;e1e6&quot;,&quot;f6e6&quot;,&quot;h6g6&quot;],&quot;si&quot;:&quot;Scacco e attacco alla torre. Il Bianco resta con un alfiere e molti attacchi in più.&quot;,&quot;altro&quot;:&quot;La torre in f6 difende il pedone g6. Portala via da lì.&quot;,&quot;id&quot;:&quot;sc48-25&quot;}\"></div>",
     "nr": 1,
     "sv": "La seconda cattura in e6 allontana la torre dalla difesa di g6. La donna entra con scacco e al turno successivo prende la torre in e6, inchiodata dall’alfiere in d5.",
     "t": "Il Nero non ha abbandonato e ha catturato in e6. Concludi."
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 2,
     "s": "26.&nbsp;Dxg7+ Rxg7 27.&nbsp;Tg5+ Rh6 28.&nbsp;Th3#",
     "tito": "Il dono ignorato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/pp2ppb1/3pn1Q1/3R4/2P3B1/4BR2/PP4PP/6K1 b - -&quot;,&quot;prima&quot;:&quot;e6c7&quot;,&quot;linea&quot;:[&quot;g6g7&quot;,&quot;g8g7&quot;,&quot;d5g5&quot;,&quot;g7h6&quot;,&quot;f3h3&quot;],&quot;si&quot;:&quot;Le due torri e gli alfieri bastano contro un re senza difensori.&quot;,&quot;altro&quot;:&quot;La donna può sacrificarsi ancora una volta.&quot;,&quot;id&quot;:&quot;sc48-26&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si sacrifica per portare il re allo scoperto. La torre in g5, protetta dall’alfiere in e3, dà scacco e l’altra torre conclude sulla colonna h.",
     "t": "Il Nero non ha preso la donna in g6. Tocca al Bianco. Matto in tre mosse."
    },
    {
     "l": 2,
     "s": "Dh4",
     "tito": "L’alfiere ha lasciato il posto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q1rk1/pp2ppb1/2bp2p1/2nNP3/2P3B1/4B3/PP3QPP/3R1RK1 b - -&quot;,&quot;prima&quot;:&quot;g7e5&quot;,&quot;sol&quot;:[&quot;f2h4&quot;],&quot;no&quot;:{&quot;e3c5&quot;:&quot;Il Bianco riprende il materiale, ma rinuncia all’attacco per cui ha dato il pedone.&quot;,&quot;e3h6&quot;:&quot;L’alfiere attacca la torre, ma al re nero serve una minaccia più forte.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;g7&quot;,&quot;h6&quot;],&quot;fr&quot;:[[&quot;h4&quot;,&quot;h7&quot;,1]]},&quot;si&quot;:&quot;Il pedone è servito ad allontanare l’alfiere dal suo re.&quot;,&quot;altro&quot;:&quot;Dalla casa f2 la donna ha una diagonale libera verso il lato di re.&quot;,&quot;id&quot;:&quot;sc48-27&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in g7 proteggeva le case scure vicine al re. Attirato in e5 non controlla più h6. La donna si avvicina, e potrà entrare proprio da lì.",
     "t": "Larsen ha sacrificato il pedone in e5, e l’alfiere nero lo ha preso lasciando g7. Approfittane. Porta la donna sulla colonna h, vicino al re."
    },
    {
     "l": 3,
     "s": "27.&nbsp;Th3+ Ah6 28.&nbsp;Axh6",
     "tito": "Accettare la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/pp2p1b1/3pB1p1/3R4/2P5/4BR2/PP4PP/6K1 b - -&quot;,&quot;prima&quot;:&quot;g8h8&quot;,&quot;linea&quot;:[&quot;f3h3&quot;,&quot;g7h6&quot;,&quot;e3h6&quot;],&quot;si&quot;:&quot;La torre in h3 e i due alfieri valgono più della donna nera, che è ancora in d8.&quot;,&quot;altro&quot;:&quot;La torre in f3 ha una colonna su cui dare scacco.&quot;,&quot;id&quot;:&quot;sc48-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre dà scacco sulla colonna h, l’alfiere nero si interpone e viene catturato. Il Bianco minaccia di prendere la torre in f8 dando matto con la torre in h3. Il Nero deve restituire molto materiale.",
     "t": "Il Nero ha accettato la donna ed è andato nell’angolo. Continua l’attacco."
    },
    {
     "l": 2,
     "s": "Dxg6",
     "tito": "Il conto della posizione",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q1rk1/pp2ppb1/3pn1pQ/3R4/2P3B1/4BR2/PP4PP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;h6g6&quot;],&quot;no&quot;:{&quot;h6h4&quot;:&quot;La donna si ritira e il Nero spinge il pedone in f5. L’alfiere in g4 è attaccato e il Nero sta meglio.&quot;,&quot;h6h3&quot;:&quot;Il Bianco conserva qualche possibilità, ma c’è un colpo molto più diretto.&quot;,&quot;h6g7&quot;:&quot;Il re cattura la donna, e il Bianco non ha abbastanza pezzi per il matto.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;g8&quot;],&quot;fr&quot;:[[&quot;g4&quot;,&quot;e6&quot;,1],[&quot;f3&quot;,&quot;h3&quot;]]},&quot;si&quot;:&quot;Quando due delle sei risposte sono in contrasto, decide il calcolo.&quot;,&quot;altro&quot;:&quot;Quale pedone vicino al re nero può essere catturato dalla donna?&quot;,&quot;id&quot;:&quot;sc48-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Il materiale favorisce il Nero, che ha un pedone in più. La sicurezza del re favorisce il Bianco, che ha donna, torri e alfieri pronti. Se il pedone f cattura la donna, l’alfiere g4 prende in e6 con scacco e la torre entra dalla colonna h.",
     "t": "Il Nero ha un pedone in più, ma il suo re è quasi solo. L’alfiere in g7 attacca la tua donna. Non tornare indietro, e gioca il colpo di Larsen."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Larsen vinse senza commettere errori.&quot;,0,&quot;La mossa 17 permise al Nero di riprendersi, e fu proprio da lì che nacque la combinazione.&quot;],[&quot;Alla fine la donna nera era ancora in d8.&quot;,1,&quot;Non aveva mai mosso.&quot;],[&quot;Con i pedoni in c4 ed e4 il Bianco controllava la casa d5.&quot;,1,&quot;Vi installò il cavallo alla mossa 14.&quot;],[&quot;Chi ha meno spazio evita sempre i cambi.&quot;,0,&quot;È il contrario, i cambi gli danno respiro.&quot;]],&quot;id&quot;:&quot;sc48-30&quot;}\"></div>",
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
     "s": "c5 e f6",
     "tito": "Le spinte che toccano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;rn1qkbnr/pp3ppp/2p1p3/3pP3/3P4/3Q1N2/PPP2PPP/RNB1K2R b KQkq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c6c5&quot;,&quot;f7f6&quot;],&quot;si&quot;:&quot;Una colpisce la base della catena, l’altra la punta.&quot;,&quot;altro&quot;:&quot;I pedoni da attaccare sono d4 ed e5.&quot;,&quot;id&quot;:&quot;sc48-31&quot;}\"></div>",
     "nr": 1,
     "sv": "In c5 il pedone attacca d4, la base della catena. In f6 attacca e5, la punta. Le altre spinte non mettono in contatto nessun pedone.",
     "t": "Trova le due spinte di pedone con cui il Nero attacca subito la catena bianca."
    },
    {
     "l": 2,
     "s": "Ce3",
     "tito": "Il danno di una spinta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rr6/3kbpp1/2n1p2p/p2pP3/1ppP1P2/P1P5/1PNNK1PP/RR6 b - -&quot;,&quot;prima&quot;:&quot;b4b3&quot;,&quot;sol&quot;:[&quot;c2e3&quot;],&quot;no&quot;:{&quot;c2b4&quot;:&quot;Il pedone a cattura il cavallo, e il Bianco ha perso un pezzo per poco.&quot;,&quot;c2e1&quot;:&quot;Il cavallo si salva, ma da e1 non sostiene la spinta in f5.&quot;,&quot;d2b3&quot;:&quot;Il cavallo prende il pedone, ma viene catturato a sua volta. Il Bianco dà un pezzo per un pedone.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;b3&quot;,&quot;a8&quot;,&quot;b8&quot;],&quot;fr&quot;:[[&quot;e3&quot;,&quot;f5&quot;],[&quot;f4&quot;,&quot;f5&quot;]]},&quot;si&quot;:&quot;Le torri nere non hanno più linee. Chi ha più spazio su un lato deve aprirlo, non sigillarlo.&quot;,&quot;altro&quot;:&quot;Quale casa vicina a f5 può raggiungere il cavallo in c2?&quot;,&quot;id&quot;:&quot;sc48-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in b3 attacca il cavallo, ma chiude la colonna b davanti alle due torri nere. Sul lato di donna non ci sono più rotture. In e3 il cavallo è al sicuro e aiuta la spinta in f5, mentre il Nero non ha un modo di farsi avanti.",
     "t": "Il Nero ha spinto in b3 invece di cambiare in c3. Il lato di donna è chiuso. Metti in salvo il cavallo nella casa da cui sosterrà la tua rottura in f5."
    },
    {
     "l": 2,
     "s": "29.&nbsp;f5 c5 30.&nbsp;Dh6 Dxh3+ 31.&nbsp;Dxh3",
     "tito": "Lo spazio per la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/pb3p1p/2p1pPp1/4P3/1p1PNP2/1K2Q2R/PPP5/7q b - -&quot;,&quot;prima&quot;:&quot;h1g2&quot;,&quot;linea&quot;:[&quot;f4f5&quot;,&quot;c6c5&quot;,&quot;e3h6&quot;,&quot;g2h3&quot;,&quot;h6h3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc48-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone lascia f4 e apre alla donna in e3 la strada verso h6, dove minaccerà matto in g7. Il Nero scopre un attacco sul cavallo, ma il matto conta di più, e per evitarlo deve cedere la donna.",
     "t": "Tocca al Bianco. Il pedone in f6 è già un cuneo nell’arrocco. Trova la spinta che fa entrare la donna.",
     "tag": "Lichess pTxK9"
    },
    {
     "l": 3,
     "s": "35.&nbsp;d6 Th6 36.&nbsp;Ad5 Tdxd6 37.&nbsp;Axb7+",
     "tito": "Il pedone fa posto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;Rbkr3r/1q4pp/1p6/1PpP4/2B1p1b1/Q4p2/PP3P2/3RK3 b - -&quot;,&quot;prima&quot;:&quot;h7h5&quot;,&quot;linea&quot;:[&quot;d5d6&quot;,&quot;h8h6&quot;,&quot;c4d5&quot;,&quot;d8d6&quot;,&quot;d5b7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc48-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone lascia libera d5. L’alfiere vi entra e inchioda la donna in b7 davanti al re, e la donna è perduta.",
     "t": "Tocca al Bianco. Una spinta al centro libera una casa per l’alfiere.",
     "tag": "Lichess lvoNg"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;In un semiblocco la rottura è spesso il cuore del piano.&quot;,1,&quot;Senza una rottura i pezzi non hanno linee.&quot;],[&quot;Se tutti e due possono rompere, conviene aspettare che lo faccia l’altro.&quot;,0,&quot;Di solito ha la meglio chi arriva per primo.&quot;],[&quot;Attaccare la base di una catena può indebolire tutta la catena.&quot;,1,&quot;Gli altri pedoni si reggono su di lei.&quot;],[&quot;Chi ha più spazio su un lato dovrebbe chiuderlo.&quot;,0,&quot;Chiudendolo rinuncia al proprio vantaggio.&quot;]],&quot;id&quot;:&quot;sc48-35&quot;}\"></div>",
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
     "s": "b3",
     "tito": "La casa lasciata scoperta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r3k2r/pp2bpp1/2n1p2p/2ppP3/3P4/P1P2N2/1P2KPPP/RN5R b kq -&quot;,&quot;sol&quot;:[&quot;b3&quot;],&quot;si&quot;:&quot;Una casa debole nasce quando il pedone che la difendeva la supera.&quot;,&quot;aiuto&quot;:&quot;Un pedone in a2 controlla una sola casa, in diagonale davanti a sé.&quot;,&quot;id&quot;:&quot;sc48-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il pedone in a2 la casa b3 era controllata. Dopo il passo in a3 nessun pedone bianco può più farlo, e il cavallo nero alla fine vi si installa.",
     "t": "Il Bianco ha appena giocato il pedone in a3. Tocca la casa che questo pedone controllava e ora non controlla più."
    },
    {
     "l": 2,
     "s": "26…&nbsp;Axb4",
     "tito": "Il colpo decisivo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r7/3kbpp1/4p2p/3pP3/pNpP1P2/PnP5/1R1NK1PP/8 w - -&quot;,&quot;prima&quot;:&quot;d2b1&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e7b4&quot;],&quot;si&quot;:&quot;Qualunque pedone riprenda, un pedone nero o il cavallo entrano nel campo bianco.&quot;,&quot;altro&quot;:&quot;Quale pezzo bianco tiene chiuso il lato di donna?&quot;,&quot;id&quot;:&quot;sc48-37&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere elimina il cavallo che bloccava il lato di donna. Se il Bianco riprende con il pedone c, cade d4 con scacco. Se riprende con il pedone a, il pedone nero corre verso a1.",
     "t": "Il Bianco ha appena ritirato il cavallo in b1. Apri la posizione."
    },
    {
     "l": 3,
     "s": "28…&nbsp;a2",
     "tito": "La corsa del pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r7/3k1pp1/4p2p/3pP3/1PpP1P2/pnP5/1R2K1PP/1N6 w - -&quot;,&quot;prima&quot;:&quot;b2c2&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;a3a2&quot;,&quot;b3d4&quot;],&quot;si&quot;:&quot;Il pedone a decide. In a2 attacca il cavallo in b1 e minaccia la promozione, e la torre deve sacrificarsi.&quot;,&quot;altro&quot;:&quot;Il pedone è a due passi dalla promozione.&quot;,&quot;id&quot;:&quot;sc48-38&quot;}\"></div>",
     "nr": 1,
     "sv": "In a2 il pedone attacca il cavallo in b1 e minaccia di promuovere. La torre deve catturarlo, e la torre nera la riprende. Anche la cattura del cavallo in d4 con scacco vince, perché la spinta in a2 segue subito dopo.",
     "t": "Il Bianco ha ripreso in b4 con il pedone a, e la torre si è spostata in c2. Continua."
    },
    {
     "l": 2,
     "s": "20…&nbsp;bxc3 21.&nbsp;bxc3 Tb2",
     "tito": "Aprire al momento giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rr6/3kbpp1/2n1p2p/p2pP3/1ppP1P2/P1P5/1PNNK1PP/R4R2 w - -&quot;,&quot;prima&quot;:&quot;g2g4&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;b4c3&quot;,&quot;b2c3&quot;,&quot;b8b2&quot;],&quot;no&quot;:{&quot;b4b3&quot;:&quot;La spinta chiude la colonna proprio davanti alla tua torre.&quot;,&quot;b4a3&quot;:&quot;Anche questo cambio apre la colonna b, ma qui vogliamo attaccare la base dei pedoni bianchi in c3.&quot;},&quot;si&quot;:&quot;La rottura ha dato al Nero una colonna, e la torre l’ha usata subito.&quot;,&quot;altro&quot;:&quot;Quale cambio apre la colonna in cui hai già una torre?&quot;,&quot;id&quot;:&quot;sc48-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Il doppio cambio apre la colonna b. La torre scende in b2, attacca il cavallo in c2 e resta nel campo bianco. Per evitarlo Arantes riportò subito una torre in b1.",
     "t": "Supponiamo che il Bianco lasci sguarnita la colonna b e spinga il pedone in g4. Cambia in c3 ed entra nel suo campo."
    },
    {
     "l": 2,
     "s": "33…&nbsp;Td3+",
     "tito": "L’ultima raccolta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r4/5pp1/4p2p/1k2P3/pPpK1P2/P7/1R4PP/8 w - -&quot;,&quot;prima&quot;:&quot;d4c3&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d8d3&quot;],&quot;si&quot;:&quot;Lo scacco costringe il re a spostarsi, poi cade a3.&quot;,&quot;altro&quot;:&quot;La torre può dare scacco da una casa protetta da un tuo pedone.&quot;,&quot;id&quot;:&quot;sc48-40&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre dà scacco, protetta dal pedone in c4, e poi cattura il pedone in a3. I pedoni neri a e c, lontani e passati, vincono.",
     "t": "Il re bianco è tornato in c3. Come guadagna un pedone il Nero?"
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "Da3 oppure Db4",
     "tito": "Tre pedoni di ritardo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnb2rk1/pp1p1ppp/2p2q2/8/8/1Q3N2/P1B2PPP/3RR1K1 w - -&quot;,&quot;sol&quot;:[&quot;b3a3&quot;,&quot;b3b4&quot;],&quot;no&quot;:{&quot;b3b7&quot;:&quot;L’alfiere in c8 cattura la donna.&quot;,&quot;b3f7&quot;:&quot;La torre cattura la donna. La casa f7 è difesa.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;a8&quot;,&quot;b8&quot;,&quot;c8&quot;]},&quot;si&quot;:&quot;Il Nero deve occuparsi della torre, e il lato di donna resta ancora fermo.&quot;,&quot;altro&quot;:&quot;Da quale diagonale la donna vede la casa f8?&quot;,&quot;id&quot;:&quot;sc48-41&quot;}\"></div>",
     "nr": 1,
     "sv": "I pezzi sono gli stessi, ma i pedoni sono quattro bianchi contro sette neri. Il Bianco ha soltanto il vantaggio di sviluppo, che è temporaneo, e deve creare una minaccia a ogni mossa. Dalla casa a3 o b4 la donna attacca la torre in f8.",
     "t": "Prima posizione. Il Nero ha tre pedoni in più, ma il suo lato di donna dorme. Non perdere tempo. Porta la donna su una casa da cui attacca la torre in f8."
    },
    {
     "l": 3,
     "s": "c5",
     "tito": "Rendere un pedone per respirare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnb2rk1/pp1p1ppp/2p2q2/8/8/1Q3N2/P1B2PPP/3RR1K1 w - -&quot;,&quot;prima&quot;:&quot;b3a3&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c6c5&quot;],&quot;no&quot;:{&quot;d7d6&quot;:&quot;Anche questo pedone chiude la diagonale, ma la torre bianca lo cattura entrando nel tuo campo.&quot;,&quot;f8e8&quot;:&quot;La torre bianca la cattura con scacco, e l’ottava traversa crolla.&quot;,&quot;f8d8&quot;:&quot;La torre si salva, ma il lato di donna resta fermo e la donna bianca domina le case scure.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;b8&quot;,&quot;a6&quot;],[&quot;a6&quot;,&quot;c5&quot;,1]]},&quot;si&quot;:&quot;Chi ha più materiale può restituirne un poco, se in cambio completa lo sviluppo.&quot;,&quot;altro&quot;:&quot;Quale pedone può mettersi fra a3 e f8 senza cadere davanti a una torre?&quot;,&quot;id&quot;:&quot;sc48-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone chiude la diagonale. Se la donna lo cattura, il Nero difende la torre giocando g6 e Rg7, e il cavallo esce in a6 attaccando la donna. Il Nero ha già abbastanza pedoni, gli serve tempo per svilupparsi.",
     "t": "Prima posizione, dalla parte del Nero. La donna bianca attacca la torre in f8. Hai tre pedoni in più. Offrine uno, quello che chiude la diagonale e lascia libera la casa c6."
    },
    {
     "l": 1,
     "s": "d6",
     "tito": "Il pedone da sorvegliare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pp2bppp/2nppn2/6B1/3NP3/2N5/PPPQ1PPP/2KR1B1R w - -&quot;,&quot;sol&quot;:[&quot;d6&quot;],&quot;si&quot;:&quot;Il Nero deve difenderlo mentre conduce il suo attacco.&quot;,&quot;aiuto&quot;:&quot;Segui la colonna della donna bianca.&quot;,&quot;id&quot;:&quot;sc48-43&quot;}\"></div>",
     "nr": 1,
     "sv": "La colonna d è semiaperta per il Bianco, che vi ha già donna e torre. Il pedone d6 è l’unico pedone nero su quella colonna.",
     "t": "Terza posizione. Tocca il pedone nero che sarà attaccato dalla donna e dalla torre appena il cavallo lascerà d4."
    },
    {
     "l": 2,
     "s": "e5, f2, g2, h2",
     "tito": "Qual è la maggioranza?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;3rrnk1/pbq1bppp/1p6/2ppP3/8/2P2N2/PPBBQPPP/3RR1K1 w - -&quot;,&quot;sol&quot;:[&quot;e5&quot;,&quot;f2&quot;,&quot;g2&quot;,&quot;h2&quot;],&quot;si&quot;:&quot;Si avanza dove si è più numerosi, qui con f4 e poi f5.&quot;,&quot;aiuto&quot;:&quot;Conta i pedoni dei due giocatori dalla colonna a alla d, poi dalla e alla h.&quot;,&quot;id&quot;:&quot;sc48-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla colonna e alla h il Bianco ha quattro pedoni contro tre. Avanzando con f4 e f5 mette in moto la sua maggioranza contro l’arrocco. Dalla a alla d, invece, è il Nero ad averne quattro contro tre.",
     "t": "Seconda posizione. Il Bianco ha più pedoni del Nero soltanto su un lato, ed è lì che gli conviene avanzare. Tocca i pedoni bianchi che formano questa maggioranza."
    },
    {
     "l": 3,
     "s": "22…&nbsp;hxg3+ 23.&nbsp;Rg1 Th1+ 24.&nbsp;Rxh1 Th8+ 25.&nbsp;Rg1 Th1+ 26.&nbsp;Rxh1 Dh8+ 27.&nbsp;Rg1 Dh2#",
     "tito": "Arrocchi opposti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kq2rr/pp2bp2/4p1p1/2p1P3/1PPpBP1p/P2P2n1/2QB2PP/R4R1K w - -&quot;,&quot;prima&quot;:&quot;h2g3&quot;,&quot;linea&quot;:[&quot;h4g3&quot;,&quot;h1g1&quot;,&quot;h8h1&quot;,&quot;g1h1&quot;,&quot;g8h8&quot;,&quot;h1g1&quot;,&quot;h8h1&quot;,&quot;g1h1&quot;,&quot;d8h8&quot;,&quot;h1g1&quot;,&quot;h8h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc48-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone apre la colonna h. Poi il Nero sacrifica una torre dopo l’altra in h1 per attirare il re, finché la donna arriva sulla colonna con scacco e conclude in h2, protetta dal pedone g3.",
     "t": "Il Bianco ha arroccato corto, il Nero lungo. Tocca al Nero, che è arrivato per primo. Trova il matto.",
     "tag": "Lichess tEwU1"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc48.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Posizioni di partite giocate su Lichess, tutte con almeno tre coppie di pedoni bloccati. La prima mossa è sempre una rottura.",
    "es": [
     {
      "l": 1,
      "s": "20.&nbsp;f6 Dxf6 21.&nbsp;Txf6",
      "tito": "Minaccia doppia",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2rk1/1b2qppp/8/p1nppP2/Pp1pP1Q1/1B1P4/1PP1N1PP/R4RK1 w - -&quot;,&quot;linea&quot;:[&quot;f5f6&quot;,&quot;e7f6&quot;,&quot;f1f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La spinta ha unito l’attacco alla donna, la minaccia di matto e l’apertura della colonna.&quot;,&quot;id&quot;:&quot;sc48-46&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone in f6 attacca la donna e sostiene il matto in g7. Se la donna lo cattura, la torre in f1 la prende, perché la colonna f si è aperta. Se si sposta altrove, il Bianco dà matto in g7.",
      "t": "Tocca al Bianco. Vinci la donna.",
      "tag": "Lichess MBBZt"
     },
     {
      "l": 1,
      "s": "19…&nbsp;f3 20.&nbsp;Dxf3 Txf3",
      "tito": "Lo scudo che cede",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn3r2/p3b1kp/1p1p4/1PpPp3/2P1Ppq1/P1NB4/4QPP1/R4RK1 b - -&quot;,&quot;linea&quot;:[&quot;f4f3&quot;,&quot;e2f3&quot;,&quot;f8f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La colonna f si è aperta davanti alla torre.&quot;,&quot;id&quot;:&quot;sc48-47&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone in f3 attacca la donna in e2 e il pedone g2, dove il Nero minaccia matto. Il Bianco deve catturarlo con la donna, e la torre in f8 la prende.",
      "t": "Tocca al Nero. Vinci materiale.",
      "tag": "Lichess JjSFJ"
     },
     {
      "l": 1,
      "s": "26.&nbsp;hxg6+ Rxg6 27.&nbsp;Dh5#",
      "tito": "La strada più corta",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q2n1/2p3bk/1p1p2p1/pP1PprPP/P1P1p3/2N1B3/4QP2/n4K1R w - -&quot;,&quot;linea&quot;:[&quot;h5g6&quot;,&quot;h7g6&quot;,&quot;e2h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re ha preso il pedone e si è trovato senza case.&quot;,&quot;id&quot;:&quot;sc48-48&quot;}\"></div>",
      "nr": 1,
      "sv": "La cattura in g6 dà scacco e apre insieme la colonna h e la diagonale della donna. Se il re riprende, la donna dà matto in h5.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess M5eHB"
     },
     {
      "l": 2,
      "s": "21.&nbsp;g4 Dg6 22.&nbsp;gxf5",
      "tito": "Una forchetta di pedone",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/pp1n2pp/4p3/3pPr1q/2pPn3/2P1BN1P/PPQ3PK/4RR2 w - -&quot;,&quot;linea&quot;:[&quot;g2g4&quot;,&quot;h5g6&quot;,&quot;g4f5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Due pezzi pesanti attaccati da un pedone.&quot;,&quot;id&quot;:&quot;sc48-49&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone in g4 attacca la torre in f5 e la donna in h5. La donna si salva, la torre no. Lo scacco in g3 dà al Nero qualche mossa, non un compenso.",
      "t": "Tocca al Bianco. Vinci materiale.",
      "tag": "Lichess 51Odl"
     },
     {
      "l": 2,
      "s": "24.&nbsp;f6 exf6 25.&nbsp;gxf6",
      "tito": "Il cuneo in f6",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r1q1rk1/4pp1p/3p2pQ/2p1nPP1/1pP1P3/pP5P/P1P2RB1/1R4K1 w - -&quot;,&quot;linea&quot;:[&quot;f5f6&quot;,&quot;e7f6&quot;,&quot;g5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Dopo due spinte sulla stessa casa non c’è più difesa.&quot;,&quot;id&quot;:&quot;sc48-50&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone in f6 minaccia matto in g7. Il Nero lo cattura, ma il pedone g riprende e la minaccia ritorna. Per evitarla deve dare la donna.",
      "t": "Tocca al Bianco. La tua donna è già in h6.",
      "tag": "Lichess AGOQ3"
     },
     {
      "l": 2,
      "s": "24…&nbsp;g3 25.&nbsp;Dh3 Cf2",
      "tito": "Senza più case",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr3r/1bp3q1/p3p3/1p2Np1p/1PpPn1pP/2P1PP2/1PB3PQ/R3K1R1 b Q -&quot;,&quot;linea&quot;:[&quot;g4g3&quot;,&quot;h2h3&quot;,&quot;e4f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La posizione chiusa ha tolto alla donna ogni via d’uscita.&quot;,&quot;id&quot;:&quot;sc48-51&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone in g3 attacca la donna in h2. In h3 essa trova una casa sola, e il cavallo in f2 la attacca di nuovo. La donna è perduta.",
      "t": "Tocca al Nero. Trova la spinta che mette in difficoltà la donna.",
      "tag": "Lichess WO1Nr"
     },
     {
      "l": 3,
      "s": "27.&nbsp;f6 Da3+ 28.&nbsp;Rd1 g5 29.&nbsp;hxg6",
      "tito": "Due pedoni nell’arrocco",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2rk1/3p1pp1/4p2p/p4P1P/Pp1p2Q1/1b1P4/2PR2P1/qBK1R3 w - -&quot;,&quot;linea&quot;:[&quot;f5f6&quot;,&quot;a1a3&quot;,&quot;c1d1&quot;,&quot;g7g5&quot;,&quot;h5g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La presa en passant ha tolto al Nero l’ultima difesa.&quot;,&quot;id&quot;:&quot;sc48-52&quot;}\"></div>",
      "nr": 1,
      "sv": "La spinta in f6 minaccia matto in g7. Il Nero dà uno scacco e chiude la colonna g con il pedone in g5, ma la cattura en passant la riapre. I pedoni in f6 e g6 smontano l’arrocco.",
      "t": "Tocca al Bianco. Apri la posizione del re nero.",
      "tag": "Lichess 5n3Md"
     },
     {
      "l": 3,
      "s": "26.&nbsp;d5 e5 27.&nbsp;d6",
      "tito": "La grande diagonale",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r4/ppq1rb1k/2p1p2p/2P2p2/1P1PpPp1/P1Q1P1P1/1B3R1P/R5K1 w - -&quot;,&quot;linea&quot;:[&quot;d4d5&quot;,&quot;e6e5&quot;,&quot;d5d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Prima una linea aperta, poi una forchetta.&quot;,&quot;id&quot;:&quot;sc48-53&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone lascia d4 e apre la diagonale alla donna in c3, che minaccia matto in g7. Il Nero la chiude con il pedone in e5, e allora il pedone d avanza ancora e attacca insieme la donna e la torre.",
      "t": "Tocca al Bianco. Vinci materiale.",
      "tag": "Lichess NZPDm"
     },
     {
      "l": 3,
      "s": "27…&nbsp;d4 28.&nbsp;Axd4 Dxd4",
      "tito": "Il re al centro",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/5pp1/1q2p1P1/3pP1p1/p1p5/P1B5/1PQ1K1P1/R3R3 b - -&quot;,&quot;linea&quot;:[&quot;d5d4&quot;,&quot;c3d4&quot;,&quot;b6d4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Con il re al centro ogni linea aperta è pericolosa.&quot;,&quot;id&quot;:&quot;sc48-54&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone in d4 attacca l’alfiere in c3. Se l’alfiere si allontana, il pedone prosegue in d3 con scacco e forchetta su re e donna. Il Bianco cattura in d4 e perde l’alfiere per un pedone.",
      "t": "Tocca al Nero. Vinci un pezzo.",
      "tag": "Lichess YWAbR"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: colpi nelle posizioni chiuse",
  "gruppi": [
   {
    "istr": "In tutte queste posizioni ci sono almeno quattro coppie di pedoni bloccati. Il centro è chiuso, eppure il colpo esiste. I problemi vanno dal più facile al più difficile.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/2n1bppp/q1p1pN2/2P1P1P1/1p6/pP2B2P/P1Q2P2/2K3RR b - -&quot;,&quot;prima&quot;:&quot;g8h8&quot;,&quot;linea&quot;:[&quot;c2h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in f6 protegge la donna e toglie al re la casa g8.&quot;,&quot;id&quot;:&quot;li-HIJIt&quot;,&quot;tit&quot;:&quot;Lichess HIJIt · difficoltà 514&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r4k1/2q4p/6pP/1b1p1pN1/pQ1PpPP1/P1r1P3/2P5/1RKR4 w - -&quot;,&quot;prima&quot;:&quot;g4f5&quot;,&quot;linea&quot;:[&quot;c3c2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre è protetta dalla donna, e le due torri bianche chiudono le case accanto al proprio re.&quot;,&quot;id&quot;:&quot;li-CloRZ&quot;,&quot;tit&quot;:&quot;Lichess CloRZ · difficoltà 527&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k4r/1b3pp1/2n5/p1p1pPq1/Pp1pP3/1P1PNR1r/2PN1QB1/2R3K1 w - -&quot;,&quot;prima&quot;:&quot;e3c4&quot;,&quot;linea&quot;:[&quot;h3h1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere in g2 è inchiodato dalla donna in g5 e non può catturare la torre in h1, protetta dall’altra torre.&quot;,&quot;id&quot;:&quot;li-0kzS0&quot;,&quot;tit&quot;:&quot;Lichess 0kzS0 · difficoltà 774&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqkb1r/pp2npp1/3p1n1p/1NpPp2P/2P1P3/3B1N2/PP3PP1/R1BQK2R b KQkq -&quot;,&quot;prima&quot;:&quot;c8d7&quot;,&quot;linea&quot;:[&quot;b5d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un matto affogato. Il re è circondato dai propri pezzi.&quot;,&quot;id&quot;:&quot;li-cWbwK&quot;,&quot;tit&quot;:&quot;Lichess cWbwK · difficoltà 848&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/6bp/bR1p4/3Pp2q/PP2Pp2/5Pp1/3NQ1P1/R2B2K1 w - -&quot;,&quot;prima&quot;:&quot;b4b5&quot;,&quot;linea&quot;:[&quot;h5h2&quot;,&quot;g1f1&quot;,&quot;h2h1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone in g3 sostiene la donna in h2 e toglie al re la casa f2.&quot;,&quot;id&quot;:&quot;li-DPauB&quot;,&quot;tit&quot;:&quot;Lichess DPauB · difficoltà 961&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k3q2/P1p1n3/1p1p3b/1P1Pp2p/N3P1p1/6P1/K1Q1R3/5r2 b - -&quot;,&quot;prima&quot;:&quot;b8a7&quot;,&quot;linea&quot;:[&quot;c2c7&quot;,&quot;a7a8&quot;,&quot;a4b6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna costringe il re in a8, e il cavallo dà matto in b6.&quot;,&quot;id&quot;:&quot;li-BFaJ3&quot;,&quot;tit&quot;:&quot;Lichess BFaJ3 · difficoltà 973&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1kb2nqr/1p3p2/r2p1n2/p1pPpP2/P1P1P1pp/1QPBB3/1R1KN1PP/1R6 b - -&quot;,&quot;prima&quot;:&quot;h4h3&quot;,&quot;linea&quot;:[&quot;b3b7&quot;,&quot;c8b7&quot;,&quot;b2b7&quot;,&quot;b8c8&quot;,&quot;b7b8&quot;,&quot;c8d7&quot;,&quot;b1b7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna si sacrifica in b7 e le torri raddoppiate sulla colonna b concludono.&quot;,&quot;id&quot;:&quot;li-BSTZ7&quot;,&quot;tit&quot;:&quot;Lichess BSTZ7 · difficoltà 1017&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k4r/3qbp2/1p1p1n2/p1pPp3/P1P1Ppr1/2NB3p/1P1B1Q1K/R3N1R1 w - -&quot;,&quot;prima&quot;:&quot;e1f3&quot;,&quot;linea&quot;:[&quot;g4g2&quot;,&quot;f2g2&quot;,&quot;h3g2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre si sacrifica in g2. Quando il pedone riprende, la torre in h8 dà scacco di scoperta.&quot;,&quot;id&quot;:&quot;li-kqxEw&quot;,&quot;tit&quot;:&quot;Lichess kqxEw · difficoltà 1098&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/pp3nb1/3p3p/q1pPp1pP/2PnP1b1/2NBB3/PP1QN1P1/K2R3R w - -&quot;,&quot;prima&quot;:&quot;d3b1&quot;,&quot;linea&quot;:[&quot;d4b3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone a2 è inchiodato dalla donna in a5 e non può catturare il cavallo.&quot;,&quot;id&quot;:&quot;li-nusph&quot;,&quot;tit&quot;:&quot;Lichess nusph · difficoltà 1117&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6r1/1pk2p2/3p1R2/p1pPp1rN/P1P1PP2/5n1q/1P3QP1/6RK w - -&quot;,&quot;prima&quot;:&quot;g2h3&quot;,&quot;linea&quot;:[&quot;g5g1&quot;,&quot;f2g1&quot;,&quot;g8g1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo in f3 controlla h2 e protegge la torre in g1.&quot;,&quot;id&quot;:&quot;li-d9YGG&quot;,&quot;tit&quot;:&quot;Lichess d9YGG · difficoltà 1117&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k5r/1p3p2/5Pp1/1Np1p1Pp/2PrP3/1b3BqP/1P1p4/R4Q1K b - -&quot;,&quot;prima&quot;:&quot;d4d7&quot;,&quot;linea&quot;:[&quot;a1a8&quot;,&quot;b8a8&quot;,&quot;f1a1&quot;,&quot;b3a2&quot;,&quot;a1a2&quot;,&quot;a8b8&quot;,&quot;a2a7&quot;,&quot;b8c8&quot;,&quot;a7a8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre attira il re sulla colonna a, e la donna vi entra con scacco.&quot;,&quot;id&quot;:&quot;li-RvPVR&quot;,&quot;tit&quot;:&quot;Lichess RvPVR · difficoltà 1161&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1r5/n3qpkn/1p2pNp1/pP1pP1P1/3P4/R1P4Q/1R1N1P2/6K1 b - -&quot;,&quot;prima&quot;:&quot;c8h8&quot;,&quot;linea&quot;:[&quot;h3h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna è protetta dal pedone g5, e il cavallo in f6 toglie al re la casa g8.&quot;,&quot;id&quot;:&quot;li-AwDYk&quot;,&quot;tit&quot;:&quot;Lichess AwDYk · difficoltà 1389&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r2r1k1/p2p3p/bpqPp2B/n1p1PpNp/P1P4P/R1PB2R1/5PP1/6K1 b - -&quot;,&quot;prima&quot;:&quot;f5f4&quot;,&quot;linea&quot;:[&quot;d3h7&quot;,&quot;g8h8&quot;,&quot;g5f7&quot;,&quot;h8h7&quot;,&quot;g3g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo sgombera la colonna g con scacco, e la torre dà matto in g7 protetta dall’alfiere.&quot;,&quot;id&quot;:&quot;li-yvoAI&quot;,&quot;tit&quot;:&quot;Lichess yvoAI · difficoltà 1439&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k1nr/3bbpp1/1q2p3/3pP3/1p1P1PP1/1p1QBN1p/1P1NB2P/K1R4R w kq -&quot;,&quot;prima&quot;:&quot;a1b1&quot;,&quot;linea&quot;:[&quot;a8a1&quot;,&quot;b1a1&quot;,&quot;b6a5&quot;,&quot;a1b1&quot;,&quot;a5a2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre attira il re in a1. La donna arriva con scacco e conclude in a2, protetta dal pedone b3.&quot;,&quot;id&quot;:&quot;li-Utel0&quot;,&quot;tit&quot;:&quot;Lichess Utel0 · difficoltà 1452&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r3n1R/1q2bkr1/b3p2Q/3pPpP1/3P1P2/ppP1B3/1P3KB1/7R b - -&quot;,&quot;prima&quot;:&quot;f8g6&quot;,&quot;linea&quot;:[&quot;h6g7&quot;,&quot;f7g7&quot;,&quot;h1h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna si sacrifica per attirare il re in g7, e le due torri danno matto.&quot;,&quot;id&quot;:&quot;li-j6N9g&quot;,&quot;tit&quot;:&quot;Lichess j6N9g · difficoltà 1569&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r4k1/3nbp1p/4p1pP/2pqP3/p2p1Q2/P2P1NP1/2P2P2/2B1R1K1 b - -&quot;,&quot;prima&quot;:&quot;e7f8&quot;,&quot;linea&quot;:[&quot;f3g5&quot;,&quot;f7f5&quot;,&quot;e5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo e la donna attaccano f7. Se il Nero chiude la colonna con il pedone in f5, la cattura en passant la riapre.&quot;,&quot;id&quot;:&quot;li-W2obp&quot;,&quot;tit&quot;:&quot;Lichess W2obp · difficoltà 1640&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4kb2/7p/p2pB2p/q1pPp2P/n1p1P3/1rP1BP2/PrRQ4/K1R5 w - -&quot;,&quot;prima&quot;:&quot;a2b3&quot;,&quot;linea&quot;:[&quot;a4c3&quot;,&quot;a1b2&quot;,&quot;a5a2&quot;,&quot;b2c3&quot;,&quot;a2b3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo scopre lo scacco della donna, che poi conclude in b3.&quot;,&quot;id&quot;:&quot;li-o7QyF&quot;,&quot;tit&quot;:&quot;Lichess o7QyF · difficoltà 1710&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/4p3/q2pNrp1/2pPn2p/p3P2P/Pp4R1/1P1Q2P1/1R4K1 b - -&quot;,&quot;prima&quot;:&quot;e5g4&quot;,&quot;linea&quot;:[&quot;g3g4&quot;,&quot;h5g4&quot;,&quot;d2h6&quot;,&quot;f6e6&quot;,&quot;d5e6&quot;,&quot;a6c4&quot;,&quot;h6g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre elimina il cavallo che controllava h6, e la donna entra proprio da quella casa.&quot;,&quot;id&quot;:&quot;li-9AMQ0&quot;,&quot;tit&quot;:&quot;Lichess 9AMQ0 · difficoltà 1791&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r1k/3b4/2p1p2q/1pPp1p2/1P1PnPpp/2rN4/2B2PPP/2QR1R1K w - -&quot;,&quot;prima&quot;:&quot;d3e5&quot;,&quot;linea&quot;:[&quot;e4g3&quot;,&quot;f2g3&quot;,&quot;h4g3&quot;,&quot;h2h3&quot;,&quot;g4h3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo si sacrifica per aprire la colonna h contro il re.&quot;,&quot;id&quot;:&quot;li-biqK9&quot;,&quot;tit&quot;:&quot;Lichess biqK9 · difficoltà 2017&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3b1r1/2q2pbk/3p1p1p/ppnPpP1Q/2p1P1NN/2P3RP/2B3P1/1R4K1 b - -&quot;,&quot;prima&quot;:&quot;a5a4&quot;,&quot;linea&quot;:[&quot;h5h6&quot;,&quot;g7h6&quot;,&quot;g4f6&quot;,&quot;h7h8&quot;,&quot;g3g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna attira l’alfiere in h6. Il cavallo dà scacco e apre la colonna g alla torre.&quot;,&quot;id&quot;:&quot;li-P9IOY&quot;,&quot;tit&quot;:&quot;Lichess P9IOY · difficoltà 2112&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Cerca le poche linee aperte e i pezzi che possono arrivarci con uno scacco.&quot;},&quot;id&quot;:&quot;sc48-55&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
