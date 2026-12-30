/* SCACCHI, CAPITOLO 40 — testi originali. File generato da SCACCHI/generatori/cap40.py: non modificare a mano. */
LIBRO.capitoli.sc40.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "1.&nbsp;g3!",
     "tito": "Contare fino a g6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/7p/7K/7P/8/8/6P1/8 w - -&quot;,&quot;sol&quot;:[&quot;g2g3&quot;],&quot;si&quot;:&quot;Dopo Rh8 g4 Rg8 g5 Rh8 g6 il conto torna.&quot;,&quot;no&quot;:{&quot;g2g4&quot;:&quot;Il pedone arriva in g6 una mossa troppo presto, quando il re nero è in g8. È patta.&quot;},&quot;altro&quot;:&quot;Il re bianco deve restare in h6. Quante mosse vuoi che impieghi il pedone g, tre o quattro?&quot;,&quot;id&quot;:&quot;sc40-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cambio in g6 funziona solo se in quel momento il re nero è in h8. Con il passo semplice il pedone arriva in g6 in quattro mosse, con il passo doppio in tre. Il re nero parte da g8, quindi serve il viaggio più lungo.",
     "t": "È la posizione del paragrafo vista allo specchio. Il pedone g deve arrivare in g6 quando il re nero è in h8. Conta le mosse e fai la prima."
    },
    {
     "l": 2,
     "s": "1.&nbsp;b4!",
     "tito": "Con il re nell’angolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;k7/p7/K7/P7/8/8/1P6/8 w - -&quot;,&quot;sol&quot;:[&quot;b2b4&quot;],&quot;no&quot;:{&quot;b2b3&quot;:&quot;Così il pedone arriva in b6 quando il re nero è in b8, e la partita è patta.&quot;},&quot;si&quot;:&quot;La mossa giusta dipende da dove si trova il re nero, non da una regola fissa.&quot;,&quot;altro&quot;:&quot;Prova a contare. Dove sarà il re nero quando il pedone arriva in b6?&quot;,&quot;id&quot;:&quot;sc40-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero parte da a8, quindi i conti si rovesciano. Dopo b4 Rb8 b5 Ra8 b6 il pedone arriva con il re nero di nuovo in a8. Con il passo semplice arriverebbe quando il re è in b8.",
     "t": "Il re nero questa volta è in a8. Trova l’unica mossa che vince."
    },
    {
     "l": 2,
     "s": "In b8",
     "tito": "Una riserva già spesa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;8/p7/K7/P7/8/1P6/8/8 w - -&quot;,&quot;g&quot;:[&quot;a8&quot;,&quot;b8&quot;],&quot;pezzo&quot;:&quot;bK&quot;,&quot;sol&quot;:[&quot;b8&quot;],&quot;si&quot;:&quot;Quando il pedone arriverà in b6, il re nero sarà di nuovo in b8.&quot;,&quot;no&quot;:{&quot;a8&quot;:&quot;Dopo b4 Rb8 b5 Ra8 b6 il re nero è nell’angolo nel momento sbagliato, e il Bianco vince.&quot;},&quot;altro&quot;:&quot;Scegli fra a8 e b8, poi conta le tre mosse del pedone fino a b6.&quot;,&quot;id&quot;:&quot;sc40-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Al pedone in b3 servono tre mosse, senza possibilità di scelta. Se il re nero parte da b8, dopo b4 Ra8 b5 Rb8 si trova in b8 quando il pedone avanza in b6, e la partita è patta. Se parte da a8 i conti si rovesciano e il Bianco vince.",
     "t": "Il pedone è già in b3 e non può più scegliere fra uno e due passi. Tocca al Bianco. In quale delle due case gialle deve trovarsi il re nero per <b>pareggiare</b>? Mettilo lì."
    },
    {
     "l": 2,
     "s": "52…&nbsp;h6 53.&nbsp;Re4 Rg5 54.&nbsp;Re5 Rxh5",
     "tito": "Una spinta che aspetta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6pp/5k2/5P1P/6K1/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;g4f4&quot;,&quot;linea&quot;:[&quot;h7h6&quot;,&quot;f4e4&quot;,&quot;f6g5&quot;,&quot;e4e5&quot;,&quot;g5h5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc40-4&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in h6 non attacca nulla, ma lascia al Bianco l’obbligo di muovere. Il re in f4 deve abbandonare la casa g5 oppure la difesa dei pedoni, e quello nero entra a catturare in h5.",
     "t": "Tocca al Nero. Quale spinta mette il Bianco in difficoltà?",
     "tag": "Lichess ATubV"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nei finali conviene sempre arrivare il più presto possibile.&quot;,0,&quot;Dipende da chi dovrà muovere nel momento decisivo.&quot;],[&quot;Un pedone in seconda traversa vale una scelta in più.&quot;,1,&quot;Può fare un passo o due.&quot;],[&quot;Perdere un tempo significa passare all’avversario l’obbligo di muovere.&quot;,1,&quot;La posizione resta quella, ma tocca all’altro.&quot;],[&quot;Un pedone che arriva in settima con scacco si promuove sempre.&quot;,0,&quot;Di solito il re avversario gli si mette davanti e la partita è patta.&quot;]],&quot;id&quot;:&quot;sc40-5&quot;}\"></div>",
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
     "s": "1.&nbsp;a4!",
     "tito": "Una riserva per ciascuno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/4k3/p1p3p1/2P1K1P1/8/P7/8 w - -&quot;,&quot;sol&quot;:[&quot;a2a4&quot;],&quot;no&quot;:{&quot;a2a3&quot;:&quot;Il Nero risponde a4 e tocca di nuovo a te.&quot;},&quot;si&quot;:&quot;Prima serviva un passo, ora ne servono due.&quot;,&quot;altro&quot;:&quot;Muovere il re significa cedere l’opposizione. Usa il pedone a.&quot;,&quot;id&quot;:&quot;sc40-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone nero è già in a5 e può fare ancora una mossa, in a4. Il Bianco lo ferma subito con il passo doppio. Dopo a3 il Nero giocherebbe a4 e il Bianco dovrebbe muovere il re.",
     "t": "Il pedone nero è in a5. Trova la mossa che mette il Nero in Zugzwang."
    },
    {
     "l": 2,
     "s": "1.&nbsp;a4!",
     "tito": "Chi preferisce aspettare?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/p7/4k3/2p3p1/2P1K1P1/8/P7/8 b - -&quot;,&quot;prima&quot;:&quot;a7a5&quot;,&quot;sol&quot;:[&quot;a2a4&quot;],&quot;no&quot;:{&quot;a2a3&quot;:&quot;Il Nero gioca a4 e tocca a te. Il tuo re deve cedere l’opposizione.&quot;},&quot;si&quot;:&quot;Il secondo pareggia sempre i conti.&quot;,&quot;altro&quot;:&quot;Rispondi con un passo della stessa lunghezza.&quot;,&quot;id&quot;:&quot;sc40-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Con i due pedoni sulla casa di partenza chi risponde può copiare la mossa dell’altro. A un passo doppio si risponde con un passo doppio. Le riserve finiscono insieme, tocca di nuovo al Nero e il suo re deve cedere. Nessuno dei due, quindi, vorrebbe muovere per primo.",
     "t": "Il Nero ha speso tutta la sua riserva con un passo doppio. Rispondi in modo che tocchi ancora a lui, senza più mosse di pedone."
    },
    {
     "l": 2,
     "s": "33.&nbsp;Rf4 Rf6 34.&nbsp;b3 Rg6 35.&nbsp;Re5",
     "tito": "Una sola riserva",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1p6/pP1p1k1p/3P2pP/4K1P1/1P6/8 b - -&quot;,&quot;prima&quot;:&quot;f5g6&quot;,&quot;linea&quot;:[&quot;e3f4&quot;,&quot;g6f6&quot;,&quot;b2b3&quot;,&quot;f6g6&quot;,&quot;f4e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc40-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo Rf6 i re sono in opposizione e tocca al Bianco. Il pedone b2 può fare un solo passo utile, perché in b4 verrebbe catturato. Quel passo basta per obbligare il re nero a lasciare e5.",
     "t": "Avvicina il re, poi usa al momento giusto la mossa di riserva.",
     "tag": "Lichess H8M2K"
    },
    {
     "l": 2,
     "s": "32.&nbsp;a4 Rf6 33.&nbsp;Rd5 e4 34.&nbsp;Rxe4",
     "tito": "Prima il pedone, poi il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p7/1p2k3/2p1p1p1/2P1K1P1/P1P4P/8/8 b - -&quot;,&quot;prima&quot;:&quot;a7a5&quot;,&quot;linea&quot;:[&quot;a3a4&quot;,&quot;e6f6&quot;,&quot;e4d5&quot;,&quot;e5e4&quot;,&quot;d5e4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc40-9&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in a4 toglie al Nero la sua mossa di riserva, che era proprio la spinta in a4. Il re nero non può più sorvegliare insieme d5 e f5, e quello bianco entra.",
     "t": "Tocca al Bianco. Quale mossa di pedone mette il Nero in Zugzwang?",
     "tag": "Lichess CTeBf"
    },
    {
     "l": 3,
     "s": "42…&nbsp;Rf5 43.&nbsp;a3 a6 44.&nbsp;Rd4 Rxf4",
     "tito": "Una riserva contro l’altra",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p7/5k2/1p5p/1Pp1pP1P/2P5/P4K2/8 w - -&quot;,&quot;prima&quot;:&quot;f2e3&quot;,&quot;linea&quot;:[&quot;f6f5&quot;,&quot;a2a3&quot;,&quot;a7a6&quot;,&quot;e3d4&quot;,&quot;f5f4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc40-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero attacca f4. Il Bianco spende la riserva in a3, il Nero risponde con la sua in a6, e il re bianco deve lasciare la difesa del pedone.",
     "t": "Tocca al Nero. Attacca il pedone f4 e conta le mosse di riserva.",
     "tag": "Lichess M2E7E"
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 1,
     "s": "f5",
     "tito": "La casa in diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/3k4/2p5/2P5/3PK3/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;f5&quot;],&quot;si&quot;:&quot;È l’unica casa raggiungibile con una sola casa in mezzo sulla diagonale.&quot;,&quot;aiuto&quot;:&quot;Cerca una casa sulla diagonale che parte da d7 e passa per e6.&quot;,&quot;id&quot;:&quot;sc40-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Da f5 a d7 c’è una sola casa in mezzo, e6, e tocca al Nero. In e5 il re sarebbe invece raggiunto subito dall’opposizione in e7.",
     "t": "Tocca al Bianco. In quale casa deve andare il re per prendere l’opposizione in diagonale?"
    },
    {
     "l": 1,
     "s": "53.&nbsp;Re7 Rf5 54.&nbsp;Rxf7",
     "tito": "Passare dietro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p2/3K1P2/7k/8/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;h5g6&quot;,&quot;linea&quot;:[&quot;d6e7&quot;,&quot;g6f5&quot;,&quot;e7f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc40-12&quot;}\"></div>",
     "nr": 1,
     "sv": "In e7 il re bianco protegge il suo pedone e attacca quello nero. Il Nero deve muovere, il suo re abbandona f7 e il pedone cade.",
     "t": "I due re girano intorno agli stessi pedoni. Trova la casa giusta.",
     "tag": "Lichess FN70m"
    },
    {
     "l": 2,
     "s": "72.&nbsp;Rf6 Rc4 73.&nbsp;Re5 Rd3 74.&nbsp;Rf4",
     "tito": "Il giro largo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6K1/8/8/k3p3/4P3/8/8 b - -&quot;,&quot;prima&quot;:&quot;a4b4&quot;,&quot;linea&quot;:[&quot;g7f6&quot;,&quot;b4c4&quot;,&quot;f6e5&quot;,&quot;c4d3&quot;,&quot;e5f4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc40-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re non va dritto verso e4. Passa da f6 ed e5, e arriva in f4 quando il re nero è in d3. Ogni re attacca un pedone e protegge il proprio, ma tocca al Nero, che deve abbandonare e4.",
     "t": "Il re bianco è lontano. Avvicinati dalla parte opposta a quella del re nero.",
     "tag": "Lichess CMTsa"
    },
    {
     "l": 2,
     "s": "5…&nbsp;Rh7",
     "tito": "La colonna che manca",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/6k1/5p2/5P2/6PK/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;h4h5&quot;,&quot;sol&quot;:[&quot;g7h7&quot;],&quot;no&quot;:{&quot;g7f7&quot;:&quot;Il re bianco entra in h6 e poi in g6, e il pedone f6 cade.&quot;,&quot;g7g8&quot;:&quot;Il re bianco entra in g6 e il pedone f6 cade.&quot;,&quot;g7f8&quot;:&quot;Il re bianco entra in g6 e il pedone f6 cade.&quot;,&quot;g7h8&quot;:&quot;Il re bianco entra in h6 o in g6 e il pedone f6 cade.&quot;},&quot;si&quot;:&quot;La scacchiera ha un bordo, e chi si difende ne approfitta.&quot;,&quot;altro&quot;:&quot;Mettiti di fronte al re bianco, con una sola casa in mezzo.&quot;,&quot;id&quot;:&quot;sc40-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco vorrebbe girare ancora a destra per prendere l’opposizione in diagonale, ma dopo la colonna h non c’è più nulla. In h7 il re nero gli sta di fronte e non lo lascia entrare in h6 e poi in g6.",
     "t": "Il re bianco è arrivato sul bordo e minaccia di entrare. Trova l’unica mossa che conserva la patta."
    },
    {
     "l": 2,
     "s": "45.&nbsp;Re4 Rb3 46.&nbsp;Rd5",
     "tito": "Entrare dal lato libero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3p2p1/3k2p1/3P2P1/4K2P/8/8 b - -&quot;,&quot;prima&quot;:&quot;d5c4&quot;,&quot;linea&quot;:[&quot;e3e4&quot;,&quot;c4b3&quot;,&quot;e4d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc40-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re occupa il centro e sbarra la strada a quello nero, che prova a girare dall’altra parte. Così d5 resta indifesa e il re entra ad attaccare d6.",
     "t": "Trova la casa da cui il re bianco domina, poi quella da cui entra.",
     "tag": "Lichess xe62U"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nell’opposizione in diagonale fra i re c’è una sola casa.&quot;,1,&quot;È la stessa distanza dell’opposizione normale.&quot;],[&quot;Con due pedoni contro uno conviene creare subito un pedone passato.&quot;,0,&quot;Il re avversario gli si mette davanti e di solito pareggia.&quot;],[&quot;Una spinta giusta può diventare sbagliata se si gioca troppo presto.&quot;,1,&quot;La spinta in c5 vince alla quarta mossa e non alla prima.&quot;],[&quot;Il giro del re riesce su qualunque lato della scacchiera.&quot;,0,&quot;Servono abbastanza colonne libere.&quot;]],&quot;id&quot;:&quot;sc40-16&quot;}\"></div>",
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
     "s": "1.&nbsp;Re5 Rd8 2.&nbsp;Rd4 Rc8 3.&nbsp;Re4 Rd8 4.&nbsp;Re5 Rd7 5.&nbsp;Rd5 Rd8 6.&nbsp;Rc6",
     "tito": "Il triangolo, su un’altra colonna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;8/3k4/1p1P4/1P1K4/8/8/8/8 w - -&quot;,&quot;mosse&quot;:[&quot;d5e5&quot;,&quot;d7d8&quot;,&quot;e5d4&quot;,&quot;d8c8&quot;,&quot;d4e4&quot;,&quot;c8d8&quot;,&quot;e4e5&quot;,&quot;d8d7&quot;,&quot;e5d5&quot;,&quot;d7d8&quot;,&quot;d5c6&quot;],&quot;note&quot;:{&quot;9&quot;:&quot;È la posizione di partenza, ma ora tocca al Nero.&quot;},&quot;si&quot;:&quot;Il re bianco è entrato in c6 e il pedone b6 cadrà.&quot;,&quot;id&quot;:&quot;sc40-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re va in e5, poi in d4, in e4 e di nuovo in e5. Quando torna in d5 tocca al Nero, che deve lasciare c6.",
     "t": "Gioca le mosse scritte, per i due colori. Osserva la posizione dopo la quinta mossa del Bianco."
    },
    {
     "l": 1,
     "s": "e5, f4 ed e4",
     "tito": "Tre case",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/5k2/5P1p/5K1P/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;e5&quot;,&quot;f4&quot;,&quot;e4&quot;],&quot;si&quot;:&quot;Tre mosse per tornare al punto di partenza.&quot;,&quot;aiuto&quot;:&quot;La prima casa è e5. Le altre due sono sulla quarta traversa.&quot;,&quot;id&quot;:&quot;sc40-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la prima mossa il re percorre il triangolo e5, f4, e4 e torna in e5.",
     "t": "Il re bianco è in f5. Tocca le tre case del triangolo che ha percorso nella partita commentata."
    },
    {
     "l": 1,
     "s": "1.&nbsp;Re4!",
     "tito": "Una traversa più in basso",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/5k2/5P1p/5K1P/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;f4e4&quot;],&quot;si&quot;:&quot;Il re si sposta, ma non lascia mai solo il suo pedone.&quot;,&quot;altro&quot;:&quot;Il re nero attacca il pedone f5. Chi lo protegge?&quot;,&quot;id&quot;:&quot;sc40-19&quot;}\"></div>",
     "nr": 1,
     "sv": "È l’unica mossa che conserva la protezione del pedone f5 e insieme si avvicina a e5. Dopo ogni altra mossa il re nero cattura in f5.",
     "t": "Tutto è spostato di una traversa. Quale mossa comincia la manovra?"
    },
    {
     "l": 2,
     "s": "3.&nbsp;Re4",
     "tito": "Perché proprio tre mosse?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5k2/8/5P1p/7P/5K2/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;f8g8&quot;,&quot;sol&quot;:[&quot;f4e4&quot;],&quot;no&quot;:{&quot;f4e5&quot;:&quot;Così torni in e5 in due mosse, un numero pari. Il re nero risponde in f8 e non è cambiato nulla.&quot;,&quot;f4f5&quot;:&quot;Il re nero risponde in f7, ed è la posizione di partenza con il tratto a te.&quot;,&quot;f4g4&quot;:&quot;Da g4 il re non può tornare in e5 con una mossa sola.&quot;,&quot;f6f7&quot;:&quot;Il re nero cattura il pedone e la vittoria sfuma.&quot;},&quot;si&quot;:&quot;Il re bianco tornerà in e5 dopo tre mosse, e il tratto passerà al Nero.&quot;,&quot;altro&quot;:&quot;Quale casa confina sia con f4 sia con e5, e non è ancora stata usata?&quot;,&quot;id&quot;:&quot;sc40-20&quot;}\"></div>",
     "nr": 1,
     "sv": "In e4 il re bianco può ancora andare sia in e5 sia in f5, e il triangolo si chiude alla mossa successiva. Il re nero va e viene fra due case, e torna al suo posto solo in un numero pari di mosse. Dopo tre mosse si trova sulla casa sbagliata.",
     "t": "Il re bianco è passato da e5 a f4. Gioca il <b>secondo lato del triangolo</b>, cioè la casa da cui potrà tornare in e5 con una mossa in più."
    },
    {
     "l": 2,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La triangolazione serve quando i pedoni non hanno mosse di riserva.&quot;,1,&quot;Se ci fosse una spinta libera basterebbe quella.&quot;],[&quot;Per triangolare, il re deve avere più case buone dell’avversario.&quot;,1,&quot;Altrimenti l’altro re risponde con un triangolo suo.&quot;],[&quot;Un cavallo può sostituire il re e perdere un tempo allo stesso modo.&quot;,0,&quot;Il cavallo cambia colore a ogni mossa, quindi torna a una casa solo in un numero pari di mosse.&quot;],[&quot;Dopo una triangolazione i pedoni si trovano su case diverse.&quot;,0,&quot;Cambia soltanto il giocatore che deve muovere.&quot;]],&quot;id&quot;:&quot;sc40-21&quot;}\"></div>",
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
     "s": "h4",
     "tito": "Una deviazione gratuita",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;8/8/8/8/8/8/8/4K3 w - -&quot;,&quot;sol&quot;:[&quot;h4&quot;],&quot;per&quot;:{&quot;h3&quot;:&quot;Da e1 a h3 servono tre mosse, da h3 a e7 altre quattro. Sono sette.&quot;,&quot;h5&quot;:&quot;Da e1 a h5 servono quattro mosse, da h5 a e7 altre tre. Sono sette.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;e1&quot;,&quot;h4&quot;],[&quot;h4&quot;,&quot;e7&quot;]]},&quot;si&quot;:&quot;In diagonale il re sale di una traversa a ogni passo, proprio come sulla colonna.&quot;,&quot;aiuto&quot;:&quot;Conta i passi da e1 alla casa scelta, poi quelli fino a e7. Il totale deve essere sei.&quot;,&quot;id&quot;:&quot;sc40-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Da e1 a h4 ci sono tre mosse in diagonale, e altre tre da h4 a e7. Anche per la strada diretta, lungo la colonna e, le mosse sono sei. Passando da h3 o da h5 ne servirebbero sette.",
     "t": "Il re deve andare da e1 a e7 in sei mosse, il numero minimo. Tocca l’unica casa della <b>colonna h</b> da cui può passare senza perdere tempo."
    },
    {
     "l": 2,
     "s": "3.&nbsp;Re7, oppure Re6",
     "tito": "Se il pedone corre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/k1P2K2/8/8/7p/8/8 w - -&quot;,&quot;sol&quot;:[&quot;f6e7&quot;,&quot;f6e6&quot;],&quot;si&quot;:&quot;Uno dei due obiettivi è sfumato, l’altro no.&quot;,&quot;altro&quot;:&quot;Il quadrato del pedone h ormai è troppo lontano. Qual è il secondo obiettivo?&quot;,&quot;id&quot;:&quot;sc40-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re non può più raggiungere il pedone h, ma può scortare il proprio. Dopo Rb6 Rd6 h2 c7 i due pedoni si promuovono uno dopo l’altro e la partita è patta.",
     "t": "Nello studio di Réti il Nero ha spinto subito in h3. Salva la partita."
    },
    {
     "l": 2,
     "s": "3.&nbsp;Rf5!!",
     "tito": "Il bersaglio è l’alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;7k/3P4/4K3/6b1/1p6/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;e6f5&quot;],&quot;si&quot;:&quot;Il re guadagna il tempo che gli serve per rientrare in e4 e d3.&quot;,&quot;altro&quot;:&quot;Non basta avvicinarsi al pedone b. Bisogna anche minacciare qualcosa.&quot;,&quot;id&quot;:&quot;sc40-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re attacca l’alfiere, che deve spendere un tempo. Le altre mosse lasciano correre il pedone b.",
     "t": "L’alfiere controlla d8. Trova l’unica mossa che pareggia."
    },
    {
     "l": 1,
     "s": "48.&nbsp;Rc5 d4 49.&nbsp;b6 d3 50.&nbsp;b7",
     "tito": "Proteggere e correre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3p4/1P2k3/2K5/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;d6d5&quot;,&quot;linea&quot;:[&quot;c4c5&quot;,&quot;d5d4&quot;,&quot;b5b6&quot;,&quot;d4d3&quot;,&quot;b6b7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc40-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re si mette in c5, esce dallo scacco e apre la strada al pedone b. I due pedoni corrono, ma quello bianco è più avanti.",
     "t": "Il pedone nero dà scacco. Scegli la casa del re che aiuta di più il tuo pedone.",
     "tag": "Lichess tbi4w"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nello studio di Réti il re bianco si avvicina a due pedoni con le stesse mosse.&quot;,1,&quot;La diagonale lo porta verso h e verso c.&quot;],[&quot;Il re più veloce è quello che cammina lungo le colonne.&quot;,0,&quot;In diagonale avanza di una traversa per volta, allo stesso modo.&quot;],[&quot;Attaccare un pezzo può far guadagnare il tempo che manca.&quot;,1,&quot;È il compito di Rf5 nel secondo esempio.&quot;],[&quot;Se il re è fuori dal quadrato la partita è sempre perduta.&quot;,0,&quot;Può rientrare se le sue mosse contengono una minaccia.&quot;]],&quot;id&quot;:&quot;sc40-26&quot;}\"></div>",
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
     "s": "f8",
     "tito": "La risposta a e5",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/5k2/5P1p/4K2P/8/8/8/8 b - -&quot;,&quot;sol&quot;:[&quot;f8&quot;],&quot;si&quot;:&quot;Con ogni altra mossa il Nero perde subito.&quot;,&quot;aiuto&quot;:&quot;Rileggi la tabella. La casa è sull’ottava traversa.&quot;,&quot;id&quot;:&quot;sc40-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Da f8 il re nero può opporsi in e8 se quello bianco sale in e6 e può tornare in f7 se quello bianco va in f5.",
     "t": "Il re bianco è appena andato in e5. Tocca la casa coniugata, dove deve andare il re nero."
    },
    {
     "l": 2,
     "s": "e8 e g8",
     "tito": "Vicine a tutte e due",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/5P1p/7P/8/8/8/8 b - -&quot;,&quot;sol&quot;:[&quot;e8&quot;,&quot;g8&quot;],&quot;si&quot;:&quot;Sono le case che rispondono a e4 e a f4.&quot;,&quot;aiuto&quot;:&quot;Trova le case vicine a f7 e a f8, poi togli quelle controllate dal pedone.&quot;,&quot;id&quot;:&quot;sc40-28&quot;}\"></div>",
     "nr": 1,
     "sv": "Confinano con f7 e f8 le case e7, e8, g7 e g8. Il pedone f6 controlla e7 e g7, quindi restano soltanto e8 e g8.",
     "t": "Tocca le case dell’ottava o della settima traversa da cui il re nero raggiunge in una mossa sia f7 sia f8. Escludi quelle controllate dal pedone f6."
    },
    {
     "l": 2,
     "s": "3.&nbsp;Rf4!",
     "tito": "Dove si rompe la difesa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5k2/8/5P1p/7P/4K3/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;f8e8&quot;,&quot;sol&quot;:[&quot;e4f4&quot;],&quot;no&quot;:{&quot;e4e5&quot;:&quot;A e5 corrisponde f8, che il re nero raggiunge subito.&quot;,&quot;e4f5&quot;:&quot;A f5 corrisponde f7, che il re nero raggiunge subito.&quot;,&quot;f6f7&quot;:&quot;Il re nero cattura il pedone e la vittoria sfuma.&quot;},&quot;si&quot;:&quot;Due domande diverse con una sola risposta possibile. Il difensore non può darla due volte di seguito.&quot;,&quot;altro&quot;:&quot;Cerca nella tabella due righe con le stesse case del re nero.&quot;,&quot;id&quot;:&quot;sc40-29&quot;}\"></div>",
     "nr": 1,
     "sv": "A e4 e a f4 la tabella fa corrispondere le stesse case, e8 e g8. Il re nero è già in e8 e non può restare fermo, né saltare in g8. Deve andare su una casa sbagliata.",
     "t": "Il re bianco è in e4 e il Nero ha risposto bene, in e8. Passa alla casa <b>vicina</b> a cui la tabella fa corrispondere la <b>stessa risposta</b>."
    },
    {
     "l": 1,
     "s": "76…&nbsp;Rc4 77.&nbsp;Rd2 Rd4",
     "tito": "Di fronte, sempre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/4p1p1/1k2PpP1/5P2/3K4/8 w - -&quot;,&quot;prima&quot;:&quot;d2c2&quot;,&quot;linea&quot;:[&quot;b4c4&quot;,&quot;c2d2&quot;,&quot;c4d4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc40-30&quot;}\"></div>",
     "nr": 1,
     "sv": "Alla casa c4 corrisponde c2, e il re bianco è già lì ma deve muoversi. In d2 non può restare di fronte a d4, perché tocca di nuovo a lui. Il re nero entra e il pedone f3 cade.",
     "t": "Tocca al Nero. Porta il re dove quello bianco non riesce più a rispondere.",
     "tag": "Lichess n4sMt"
    },
    {
     "l": 3,
     "s": "46.&nbsp;Rh4 Rg7 47.&nbsp;Rh5 Rh7 48.&nbsp;g5",
     "tito": "Una coppia sul bordo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/7p/1p1p2k1/pP1P2P1/P5K1/8/8 b - -&quot;,&quot;prima&quot;:&quot;g5g6&quot;,&quot;linea&quot;:[&quot;g3h4&quot;,&quot;g6g7&quot;,&quot;h4h5&quot;,&quot;g7h7&quot;,&quot;g4g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc40-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco sale in h4 e poi in h5. A quest’ultima casa il Nero risponde in h7, ma il Bianco ha ancora una spinta. Il pedone in g5 si cambia con quello in h6 e il re bianco entra verso d5.",
     "t": "Porta il re in quinta traversa e poi usa il pedone per rompere la corrispondenza.",
     "tag": "Lichess WsEkz"
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 2,
     "s": "1.&nbsp;Ra1 Rd1 2.&nbsp;Rb1 Re2 3.&nbsp;Ra2 Rd3 4.&nbsp;Rb3",
     "tito": "Tutta la difesa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/1p1p4/8/2P5/1K6/4k3 w - -&quot;,&quot;linea&quot;:[&quot;b2a1&quot;,&quot;e1d1&quot;,&quot;a1b1&quot;,&quot;d1e2&quot;,&quot;b1a2&quot;,&quot;e2d3&quot;,&quot;a2b3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re nero ha provato da tutte le parti senza trovare un passaggio.&quot;,&quot;altro&quot;:&quot;Sulla colonna d si risponde dalla colonna b, sulla colonna e dalla colonna a.&quot;,&quot;id&quot;:&quot;sc40-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Ogni mossa del re bianco è la casa coniugata a quella del re nero. Un solo errore farebbe perdere il pedone c3.",
     "t": "Tocca al Bianco. Tieni la patta rispondendo ogni volta con la casa della tabella."
    },
    {
     "l": 1,
     "s": "a2",
     "tito": "La casa coniugata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/1p1p4/8/2P5/4k3/K7 w - -&quot;,&quot;sol&quot;:[&quot;a2&quot;],&quot;si&quot;:&quot;Il re resta sulla colonna a e aspetta.&quot;,&quot;aiuto&quot;:&quot;Il re bianco è in a1. La sua casa deve permettere di raggiungere b1, b2 e b3.&quot;,&quot;id&quot;:&quot;sc40-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Contro il re in e2 il Bianco deve poter andare in b1, b2 o b3. Da a2 le raggiunge tutte.",
     "t": "Il re nero è andato in e2. Tocca la casa in cui deve andare il re bianco."
    },
    {
     "l": 3,
     "s": "1…&nbsp;b4 2.&nbsp;cxb4 d4 3.&nbsp;b5 d3+",
     "tito": "Punire il passo sbagliato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/1p1p4/8/2P5/2K1k3/8 b - -&quot;,&quot;linea&quot;:[&quot;b5b4&quot;,&quot;c3b4&quot;,&quot;d5d4&quot;,&quot;b4b5&quot;,&quot;d4d3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone nero è a due passi dalla promozione e il Bianco ha appena ricevuto uno scacco.&quot;,&quot;altro&quot;:&quot;Quale pedone impedisce al pedone d di avanzare?&quot;,&quot;id&quot;:&quot;sc40-34&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in b4 devia il pedone c3 e libera il pedone d. Lo scacco in d3 guadagna il tempo che decide la corsa.",
     "t": "Il Bianco ha messo il re sulla colonna c. Tocca al Nero, sfonda."
    },
    {
     "l": 2,
     "s": "75…&nbsp;Rxg6 76.&nbsp;Re5 Rg5 77.&nbsp;Re4 Rg4",
     "tito": "Quando ogni casa conta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6k1/6Pp/5K2/8/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;f5e6&quot;,&quot;linea&quot;:[&quot;g7g6&quot;,&quot;e6e5&quot;,&quot;g6g5&quot;,&quot;e5e4&quot;,&quot;g5g4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc40-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la cattura il Nero ha un pedone passato e il re davanti. A ogni tentativo del re bianco risponde mettendosi di fronte.",
     "t": "Tocca al Nero. Cattura e poi conserva l’opposizione.",
     "tag": "Lichess 83e97"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Una tabella senza buchi significa che la difesa regge.&quot;,1,&quot;Per ogni casa dell’attaccante c’è una risposta raggiungibile.&quot;],[&quot;In difesa la casa migliore è sempre la più vicina al proprio pedone.&quot;,0,&quot;In c1 e in c2 il re è vicino al pedone, ma il Nero sfonda.&quot;],[&quot;Le case e1 e a1 sono in opposizione a distanza.&quot;,1,&quot;Fra loro ci sono tre case, un numero dispari.&quot;],[&quot;Le case coniugate dipendono dalla posizione dei pedoni.&quot;,1,&quot;Spostando un pedone la tabella va rifatta.&quot;]],&quot;id&quot;:&quot;sc40-36&quot;}\"></div>",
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
     "s": "23…&nbsp;Tb4!",
     "tito": "Il compenso",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rr4k1/2p2pbp/2pp2p1/8/P1q1P3/2N2P2/1PPQ2PP/1R1R2K1 w - -&quot;,&quot;prima&quot;:&quot;d2e3&quot;,&quot;sol&quot;:[&quot;b8b4&quot;],&quot;no&quot;:{&quot;a8a4&quot;:&quot;Il cavallo in c3 cattura la torre.&quot;,&quot;b8b2&quot;:&quot;La torre nera cattura in b2 e la torre bianca la riprende.&quot;,&quot;g7d4&quot;:&quot;Lo scacco arriva troppo presto. La torre bianca in d1 cattura l’alfiere.&quot;},&quot;si&quot;:&quot;Sono vantaggi che durano, e Capablanca li usa senza affrettarsi.&quot;,&quot;altro&quot;:&quot;Da quale casa della colonna b la torre vede anche a4?&quot;,&quot;id&quot;:&quot;sc40-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa b4 la torre attacca a4 lungo la traversa e preme su b2 lungo la colonna. Intanto l’alfiere in g7 prepara lo scacco in d4. Le colonne a e b aperte e l’alfiere attivo sono il compenso per il pedone in meno.",
     "t": "Il Bianco ha un pedone in più, il Nero ha due colonne aperte e un alfiere attivo. Trova la mossa di torre con cui Capablanca attacca insieme a4 e b2."
    },
    {
     "l": 2,
     "s": "19…&nbsp;Ad4+",
     "tito": "Il pedone in b3",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;2r1r1k1/2p2pbp/2ppq1p1/8/2n1P3/1PN2P2/P1PBQ1PP/R4RK1 b - -&quot;,&quot;sol&quot;:[&quot;g7d4&quot;],&quot;no&quot;:{&quot;c4d2&quot;:&quot;Guadagna qualcosa, ma lo scacco preliminare è molto più forte.&quot;},&quot;si&quot;:&quot;La spinta in b3 ha tolto al cavallo in c3 il sostegno del pedone.&quot;,&quot;altro&quot;:&quot;La diagonale che porta al re bianco è aperta.&quot;,&quot;id&quot;:&quot;sc40-38&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco costringe il re in h1. Poi il cavallo cattura in d2 e, dopo la ripresa, la donna in e5 attacca il cavallo c3 insieme all’alfiere. Il cavallo non si può difendere senza lasciare la torre in a1.",
     "t": "Invece di Tab1 il Bianco scaccia il cavallo con il pedone in b3. Quale scacco prepara la punizione?"
    },
    {
     "l": 3,
     "s": "1.&nbsp;Dh6 f6 2.&nbsp;Cxf6+",
     "tito": "La trappola",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/r1p2p1p/1qpp2p1/8/R3N3/5P2/1rPQ2PK/8 w - -&quot;,&quot;linea&quot;:[&quot;d2h6&quot;,&quot;f7f6&quot;,&quot;e4f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re nero è sotto attacco e la donna entra in h7 alla mossa successiva.&quot;,&quot;altro&quot;:&quot;Il cavallo può arrivare in f6. Quale casa manca per dare matto?&quot;,&quot;id&quot;:&quot;sc40-39&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna minaccia lo scacco in f6 seguito dal matto in h7. Il pedone in f6 è l’unico tentativo, ma il cavallo cattura con scacco e l’attacco è decisivo.",
     "t": "La donna nera si è ritirata in b6. Sfrutta l’occasione."
    },
    {
     "l": 2,
     "s": "Controlla e4.",
     "tito": "Il compito del pedone d",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r5k1/P1p2p1p/2p3p1/2qp4/R7/2N2P2/1rPQ2PK/8 w - -&quot;,&quot;sol&quot;:[&quot;e4&quot;],&quot;si&quot;:&quot;Prima si toglie il controgioco, poi si raccoglie il pedone.&quot;,&quot;aiuto&quot;:&quot;Quali case controlla un pedone nero in d5? Quale delle due interessa al cavallo in c3?&quot;,&quot;id&quot;:&quot;sc40-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il pedone in d5 il cavallo in c3 non può più andare in e4, da dove attaccherebbe la donna e guarderebbe f6.",
     "t": "Il Nero ha giocato 40… d5. Tocca la casa che il pedone toglie al cavallo bianco."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Capablanca riprende il pedone appena può.&quot;,0,&quot;Lo recupera solo alla mossa 28, con molti vantaggi.&quot;],[&quot;Il cavallo nero si cambia con l’alfiere in d2, che poteva opporsi a quello in g7.&quot;,1,&quot;Senza l’alfiere camposcuro il Bianco non può più contendere la diagonale lunga.&quot;],[&quot;Le torri nere si sistemano sulle colonne a e b.&quot;,1,&quot;Da lì premono sui pedoni a4 e b2.&quot;],[&quot;Il Bianco perde per una combinazione improvvisa.&quot;,0,&quot;La posizione peggiora poco per volta.&quot;]],&quot;id&quot;:&quot;sc40-41&quot;}\"></div>",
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
     "s": "f2",
     "tito": "Il candidato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;k7/6pp/8/8/8/8/5PPP/K7 w - -&quot;,&quot;sol&quot;:[&quot;f2&quot;],&quot;si&quot;:&quot;È lui che deve partire per primo.&quot;,&quot;aiuto&quot;:&quot;Cerca la colonna su cui non ci sono pedoni neri.&quot;,&quot;id&quot;:&quot;sc40-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulla colonna f non ci sono pedoni neri. I pedoni g2 e h2 hanno invece un avversario davanti.",
     "t": "Tocca il pedone bianco semilibero."
    },
    {
     "l": 2,
     "s": "1…&nbsp;g5",
     "tito": "La risposta che blocca",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/1k4pp/8/8/6P1/8/5P1P/1K6 b - -&quot;,&quot;sol&quot;:[&quot;g7g5&quot;],&quot;no&quot;:{&quot;h7h5&quot;:&quot;Il Bianco cattura, e i suoi pedoni tornano liberi di avanzare.&quot;,&quot;g7g6&quot;:&quot;Il pedone controlla f5 e h5, ma lascia al Bianco la spinta in f4.&quot;,&quot;h7h6&quot;:&quot;Il pedone non ferma né f4 né h4.&quot;},&quot;si&quot;:&quot;Un pedone ne frena tre, finché non arriva il re.&quot;,&quot;altro&quot;:&quot;Cerca la casa da cui un pedone nero controlla f4 e h4.&quot;,&quot;id&quot;:&quot;sc40-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Da g5 il pedone controlla f4 e h4. I due vicini del pedone g4 non possono avanzare di due passi senza essere catturati, e il re nero ha il tempo di avvicinarsi.",
     "t": "Il Bianco ha cominciato dal pedone sbagliato, quello in g4. Quale <b>spinta di pedone</b> frena tutti e tre?"
    },
    {
     "l": 2,
     "s": "39.&nbsp;c4 bxc4 40.&nbsp;Rxc4 g5 41.&nbsp;b5 g4 42.&nbsp;b6 g3 43.&nbsp;b7",
     "tito": "Aprire e correre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/6p1/1p1K2k1/1P6/p1P5/P7/8 b - -&quot;,&quot;prima&quot;:&quot;g5h4&quot;,&quot;linea&quot;:[&quot;c3c4&quot;,&quot;b5c4&quot;,&quot;d5c4&quot;,&quot;g6g5&quot;,&quot;b4b5&quot;,&quot;g5g4&quot;,&quot;b5b6&quot;,&quot;g4g3&quot;,&quot;b6b7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc40-44&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in c4 cambia il pedone nero b5, che era davanti a quello bianco. Il re riprende e il pedone b corre più in fretta di quello nero.",
     "t": "Il pedone b4 è bloccato. Libera la strada con un cambio.",
     "tag": "Lichess 4Asvx"
    },
    {
     "l": 3,
     "s": "48.&nbsp;b4 axb4 49.&nbsp;axb4 Rb2 50.&nbsp;b5",
     "tito": "Il cambio giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/2p5/p1p5/K1P5/PP6/1k6/8 b - -&quot;,&quot;prima&quot;:&quot;b2a2&quot;,&quot;linea&quot;:[&quot;b3b4&quot;,&quot;a5b4&quot;,&quot;a3b4&quot;,&quot;a2b2&quot;,&quot;b4b5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc40-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Con b4 il Bianco costringe il Nero a cambiare. Il pedone a riprende, e la spinta successiva in b5 crea un pedone passato o ne libera un altro.",
     "t": "Muovi il pedone che offre il cambio, poi avanza ancora.",
     "tag": "Lichess dJvWQ"
    },
    {
     "l": 1,
     "s": "1.&nbsp;f4 h5 2.&nbsp;g3 g6 3.&nbsp;h3 Rb7 4.&nbsp;g4",
     "tito": "L’ordine giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;k7/6pp/8/8/8/8/5PPP/K7 w - -&quot;,&quot;mosse&quot;:[&quot;f2f4&quot;,&quot;h7h5&quot;,&quot;g2g3&quot;,&quot;g7g6&quot;,&quot;h2h3&quot;,&quot;a8b7&quot;,&quot;g3g4&quot;],&quot;note&quot;:{&quot;1&quot;:&quot;È partito il candidato, l’unico senza avversari davanti.&quot;,&quot;3&quot;:&quot;Con h3 il Nero avrebbe risposto h4, bloccando il pedone g.&quot;,&quot;5&quot;:&quot;Ora il pedone h sostiene la spinta in g4.&quot;},&quot;si&quot;:&quot;Prima il candidato, poi il vicino, infine il cambio.&quot;,&quot;id&quot;:&quot;sc40-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Il candidato va avanti per primo. Il pedone g arriva in g4 sostenuto da h3, e dopo il cambio la spinta in f5 crea un pedone passato.",
     "t": "Gioca le mosse scritte, per i due colori, e osserva quale pedone parte per primo. 1.&nbsp;f4 h5 2.&nbsp;g3 g6 3.&nbsp;h3 Rb7 4.&nbsp;g4"
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 1,
     "s": "49.&nbsp;bxc5 b4 50.&nbsp;c6 Ra3 51.&nbsp;c7 b3 52.&nbsp;c8=D",
     "tito": "Catturare e correre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p7/8/1pp5/1P6/2k5/8/5K2 b - -&quot;,&quot;prima&quot;:&quot;c3b3&quot;,&quot;linea&quot;:[&quot;b4c5&quot;,&quot;b5b4&quot;,&quot;c5c6&quot;,&quot;b3a3&quot;,&quot;c6c7&quot;,&quot;b4b3&quot;,&quot;c7c8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc40-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la cattura in c5 il pedone bianco è passato e ha tre passi da fare. I pedoni neri sono più lenti, perché il re in b3 si trova davanti al suo pedone e deve spostarsi.",
     "t": "I pedoni neri attaccano b4. Cattura e corri.",
     "tag": "Lichess 9grr4"
    },
    {
     "l": 2,
     "s": "51.&nbsp;g5 hxg5 52.&nbsp;h6 Re5 53.&nbsp;h7 Rxf6 54.&nbsp;h8=D+",
     "tito": "Aprire la colonna h",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p2/4pP1p/7P/6P1/2k5/p7/K7 b - -&quot;,&quot;prima&quot;:&quot;c3d4&quot;,&quot;linea&quot;:[&quot;g4g5&quot;,&quot;h6g5&quot;,&quot;h5h6&quot;,&quot;d4e5&quot;,&quot;h6h7&quot;,&quot;e5f6&quot;,&quot;h7h8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc40-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone g si offre in g5. Quando il pedone h6 cattura, il pedone h bianco ha la strada libera e si promuove con scacco.",
     "t": "Il pedone h5 è bloccato. Trova il sacrificio che lo libera.",
     "tag": "Lichess JpCP9"
    },
    {
     "l": 2,
     "s": "34…&nbsp;c4 35.&nbsp;bxc4 bxa4",
     "tito": "Due pedoni contro la catena",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6p1/3kpp2/1pp4p/4KP2/1PP5/P5PP/8 w - -&quot;,&quot;prima&quot;:&quot;a2a4&quot;,&quot;linea&quot;:[&quot;c5c4&quot;,&quot;b3c4&quot;,&quot;b5a4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc40-49&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in c4 devia il pedone b3, che proteggeva a4. Dopo la cattura in a4 il Nero ha un pedone passato lontano dai re.",
     "t": "Tocca al Nero. Quale pedone bianco difende a4? Spostalo.",
     "tag": "Lichess SYWLU"
    },
    {
     "l": 2,
     "s": "38.&nbsp;c5 bxc5 39.&nbsp;bxa5",
     "tito": "Un varco sul lato di donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p5p1/1p3p2/4k1p1/PPP5/4K2P/6P1/8 b - -&quot;,&quot;prima&quot;:&quot;a7a5&quot;,&quot;linea&quot;:[&quot;c4c5&quot;,&quot;b6c5&quot;,&quot;b4a5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc40-50&quot;}\"></div>",
     "nr": 1,
     "sv": "Con c5 il Bianco attira il pedone b6. Così il pedone b può catturare in a5 e il pedone a diventa passato.",
     "t": "Il re nero è al centro. Crea un pedone passato lontano da lui.",
     "tag": "Lichess VuHeh"
    },
    {
     "l": 3,
     "s": "38.&nbsp;a5 bxa5 39.&nbsp;c5 Rf5 40.&nbsp;c6 Re5 41.&nbsp;c7",
     "tito": "Un pedone per ciascuno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p2/pp2p2p/6k1/P1P3P1/1P6/6K1/8 b - -&quot;,&quot;prima&quot;:&quot;g5g4&quot;,&quot;linea&quot;:[&quot;a4a5&quot;,&quot;b6a5&quot;,&quot;c4c5&quot;,&quot;g4f5&quot;,&quot;c5c6&quot;,&quot;f5e5&quot;,&quot;c6c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc40-51&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone a si sacrifica per togliere quello in b6 dal controllo di c5. Poi il pedone c corre e il re nero arriva tardi.",
     "t": "Trova la spinta che libera la strada al pedone c.",
     "tag": "Lichess MNVTs"
    },
    {
     "l": 2,
     "s": "3…&nbsp;g3!",
     "tito": "Perché dare la torre?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/8/8/8/pPp1k1pr/3pBpP1/1P1K1P2/8 w - -&quot;,&quot;prima&quot;:&quot;g3h4&quot;,&quot;sol&quot;:[&quot;g4g3&quot;],&quot;no&quot;:{&quot;c4c3&quot;:&quot;Il colpo in c3 arriverà fra poco. Prima bisogna togliere all’alfiere il sostegno di f2.&quot;,&quot;a4a3&quot;:&quot;Il pedone a avrà il suo momento. Prima bisogna togliere all’alfiere il sostegno di f2.&quot;},&quot;si&quot;:&quot;Il valore della torre non conta, perché il muro perde un mattone alla volta.&quot;,&quot;altro&quot;:&quot;Quale casa si è liberata, e quale pedone nero può entrarci?&quot;,&quot;id&quot;:&quot;sc40-52&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre serviva a spostare il pedone da g3. Ora la casa è libera, e il pedone nero vi entra per attaccare f2, il sostegno dell’alfiere. Se il Bianco non cattura, il pedone avanza in g2 e si promuove.",
     "t": "Nello studio attribuito a Nimzowitsch il Nero ha dato la torre, e il pedone bianco ha lasciato g3. Continua la demolizione del muro con il colpo contro f2."
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc40.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Nove finali di soli re e pedoni, giocati su Lichess. Prima di muovere conviene chiedersi a chi si vorrebbe lasciare il tratto.",
    "es": [
     {
      "l": 1,
      "s": "63.&nbsp;Rc3 Rd5 64.&nbsp;Rb4",
      "tito": "Il re davanti",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/2k5/p1p5/P7/1P1K4/8 w - -&quot;,&quot;linea&quot;:[&quot;d2c3&quot;,&quot;c5d5&quot;,&quot;c3b4&quot;],&quot;gira&quot;:0,&quot;id&quot;:&quot;sc40-53&quot;}\"></div>",
      "nr": 1,
      "sv": "In c3 il re bianco è di fronte a quello nero con una casa in mezzo, e tocca al Nero. I pedoni a4 e c4 non hanno mosse utili, quindi il re deve scansarsi e quello bianco entra in b4, dove attacca due pedoni. Con Rc2 l’opposizione sarebbe del Nero.",
      "t": "I pedoni neri a4 e c4 sono fermi. Trova la casa del re che vince.",
      "tag": "Lichess txp6f"
     },
     {
      "l": 1,
      "s": "40.&nbsp;Re5 Rd7 41.&nbsp;Rf6",
      "tito": "Avanti il re",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p2k3/p3p1p1/P6p/1P1K1P1P/6P1/8/8 w - -&quot;,&quot;linea&quot;:[&quot;d4e5&quot;,&quot;e7d7&quot;,&quot;e5f6&quot;],&quot;gira&quot;:0,&quot;id&quot;:&quot;sc40-54&quot;}\"></div>",
      "nr": 1,
      "sv": "Il re prende l’opposizione in e5. Se quello nero si sposta a sinistra, il Bianco passa a destra, in f6, e cattura prima g6 e poi h5. Andare in c5 sarebbe un errore, perché da quella parte non c’è nulla da prendere in tempo.",
      "t": "Il Nero non ha mosse di pedone che servano. Trova la via per entrare.",
      "tag": "Lichess Ls0FB"
     },
     {
      "l": 1,
      "s": "34.&nbsp;bxa6 bxa6 35.&nbsp;c5 a5 36.&nbsp;c6 a4 37.&nbsp;c7",
      "tito": "Un cambio e via",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p4p1/p6p/1P6/2P2P2/1k6/6PK/8 w - -&quot;,&quot;linea&quot;:[&quot;b5a6&quot;,&quot;b7a6&quot;,&quot;c4c5&quot;,&quot;a6a5&quot;,&quot;c5c6&quot;,&quot;a5a4&quot;,&quot;c6c7&quot;],&quot;gira&quot;:0,&quot;id&quot;:&quot;sc40-55&quot;}\"></div>",
      "nr": 1,
      "sv": "Dopo il cambio in a6 la colonna c resta senza avversari. Il pedone c deve fare quattro passi e il re nero in b3 è già dietro di lui, quindi fuori dal quadrato. Il pedone a nero parte in ritardo.",
      "t": "Il re nero è vicino ai pedoni bianchi. Crea un pedone passato prima che li prenda.",
      "tag": "Lichess D3Nh7"
     },
     {
      "l": 2,
      "s": "52…&nbsp;Rf6 53.&nbsp;Rg4 Re5",
      "tito": "Il tratto all’altro",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4k1p1/7p/5P1P/5K2/8/8/8 b - -&quot;,&quot;linea&quot;:[&quot;e7f6&quot;,&quot;f4g4&quot;,&quot;f6e5&quot;],&quot;gira&quot;:1,&quot;id&quot;:&quot;sc40-56&quot;}\"></div>",
      "nr": 1,
      "sv": "In f6 il re nero ha l’opposizione. Il Bianco può muovere soltanto il re. Se va da una parte lascia entrare in e5, se va dall’altra in g5. Con Rf7 l’opposizione passerebbe al Bianco.",
      "t": "I pedoni bianchi f5 e h5 sono bloccati. Trova la mossa che mette il Bianco in Zugzwang.",
      "tag": "Lichess gXycb"
     },
     {
      "l": 2,
      "s": "45.&nbsp;a5 b4 46.&nbsp;cxb4",
      "tito": "Passare oltre",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/2p5/1pPpkp2/P3p3/2P1K1P1/8/8 w - -&quot;,&quot;linea&quot;:[&quot;a4a5&quot;,&quot;b5b4&quot;,&quot;c3b4&quot;],&quot;gira&quot;:0,&quot;id&quot;:&quot;sc40-57&quot;}\"></div>",
      "nr": 1,
      "sv": "In a5 il pedone supera quello in b5, che non può più fermarlo perché i pedoni non tornano indietro. La spinta in b4 è un tentativo di controgioco, ma dopo la cattura il Bianco ha due pedoni passati. Se invece cambia in b5, è il Nero ad avere il pedone passato.",
      "t": "Il pedone a4 è attaccato. Non cambiarlo.",
      "tag": "Lichess rhXTF"
     },
     {
      "l": 2,
      "s": "42.&nbsp;c5 c6 43.&nbsp;d6",
      "tito": "La rottura a tempo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/ppp5/8/3P4/2P5/1P3kp1/P7/6K1 w - -&quot;,&quot;linea&quot;:[&quot;c4c5&quot;,&quot;c7c6&quot;,&quot;d5d6&quot;],&quot;gira&quot;:0,&quot;id&quot;:&quot;sc40-58&quot;}\"></div>",
      "nr": 1,
      "sv": "La spinta in c5 minaccia c6. Il Nero risponde lui stesso in c6, ma la seconda spinta, in d6, crea un pedone passato che il re nero in f3 non può raggiungere.",
      "t": "Il tuo re ferma il pedone g3. I pedoni devono fare il resto.",
      "tag": "Lichess GT7tF"
     },
     {
      "l": 3,
      "s": "47…&nbsp;Rc5 48.&nbsp;Rc3 d5 49.&nbsp;a5 Rxb5",
      "tito": "La riserva del Nero",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2p5/3p4/1P1k4/P7/1K6/8/8 b - -&quot;,&quot;linea&quot;:[&quot;d5c5&quot;,&quot;b3c3&quot;,&quot;d6d5&quot;,&quot;a4a5&quot;,&quot;c5b5&quot;],&quot;gira&quot;:1,&quot;id&quot;:&quot;sc40-59&quot;}\"></div>",
      "nr": 1,
      "sv": "Il re attacca b5 e quello bianco si mette di fronte in c3. Ora serve la mossa di riserva, il pedone in d5. Il Bianco non ne ha una altrettanto buona. Con a5 perde il pedone b, con il re lascia entrare quello nero.",
      "t": "Il Nero ha un pedone in meno, ma il re più attivo e una mossa da parte.",
      "tag": "Lichess FBPxT"
     },
     {
      "l": 3,
      "s": "35.&nbsp;h3 Rd6 36.&nbsp;Rxc4 Rc6 37.&nbsp;c3 Rd6 38.&nbsp;Rb5",
      "tito": "Aspettare due volte",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/5p1p/p1pk1Pp1/P1p3P1/2K5/2P4P/8 w - -&quot;,&quot;linea&quot;:[&quot;h2h3&quot;,&quot;d5d6&quot;,&quot;c3c4&quot;,&quot;d6c6&quot;,&quot;c2c3&quot;,&quot;c6d6&quot;,&quot;c4b5&quot;],&quot;gira&quot;:0,&quot;id&quot;:&quot;sc40-60&quot;}\"></div>",
      "nr": 1,
      "sv": "La spinta in h3 non cambia nulla e obbliga il re nero ad abbandonare la difesa di c4. Il Bianco cattura, poi ripete l’idea con il pedone c che fa un passo solo, da c2 a c3. Il re nero deve cedere ancora e quello bianco entra in b5.",
      "t": "Il re nero in d5 difende tutto. Trova la mossa d’attesa, e poi la seconda.",
      "tag": "Lichess al8JF"
     },
     {
      "l": 3,
      "s": "44.&nbsp;b5 axb5 45.&nbsp;a6 bxc4 46.&nbsp;a7 c3 47.&nbsp;a8=D",
      "tito": "Il pedone lontano",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2p5/pp1p1p2/P2Pp3/1PP1k1Pp/7K/8/8 w - -&quot;,&quot;linea&quot;:[&quot;b4b5&quot;,&quot;a6b5&quot;,&quot;a5a6&quot;,&quot;b5c4&quot;,&quot;a6a7&quot;,&quot;c4c3&quot;,&quot;a7a8q&quot;],&quot;gira&quot;:0,&quot;id&quot;:&quot;sc40-61&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone b si sacrifica per deviare quello in a6. Il pedone a ha così la strada libera, perché quello nero in b6 controlla soltanto a5 e c5. Il Nero cattura e avanza, ma il Bianco si promuove con molto anticipo.",
      "t": "Il re nero è molto attivo. Trova la rottura che arriva per prima.",
      "tag": "Lichess oXAR3"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: il tratto e il re",
  "gruppi": [
   {
    "istr": "Finali di re e pedoni in cui decide lo Zugzwang. I problemi vanno dal più facile al più difficile.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/2k5/pp2p2p/P3P2P/1P1K4/8/8 b - -&quot;,&quot;prima&quot;:&quot;b5b4&quot;,&quot;linea&quot;:[&quot;d3c4&quot;,&quot;c6b6&quot;,&quot;c4d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re occupa la casa giusta, quello avversario deve scansarsi e lascia cadere un pedone.&quot;,&quot;id&quot;:&quot;li-bpo2w&quot;,&quot;tit&quot;:&quot;Lichess bpo2w · difficoltà 536&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/1p1k1p1p/pP3P1P/P2K4/8/8 b - -&quot;,&quot;prima&quot;:&quot;d5d6&quot;,&quot;linea&quot;:[&quot;d3d4&quot;,&quot;d6c6&quot;,&quot;d4e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re occupa la casa giusta, quello avversario deve scansarsi e lascia cadere un pedone.&quot;,&quot;id&quot;:&quot;li-BOJSX&quot;,&quot;tit&quot;:&quot;Lichess BOJSX · difficoltà 619&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2k5/1p3p2/pP3P2/P1K5/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;c4d4&quot;,&quot;linea&quot;:[&quot;c7d6&quot;,&quot;d4e4&quot;,&quot;d6c5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re occupa la casa giusta, quello avversario deve scansarsi e lascia cadere un pedone.&quot;,&quot;id&quot;:&quot;li-l45l1&quot;,&quot;tit&quot;:&quot;Lichess l45l1 · difficoltà 663&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/4k1p1/2K2pPp/5P1P/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;e6d7&quot;,&quot;linea&quot;:[&quot;c5d5&quot;,&quot;d7e7&quot;,&quot;d5e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re occupa la casa giusta, quello avversario deve scansarsi e lascia cadere un pedone.&quot;,&quot;id&quot;:&quot;li-yhoJZ&quot;,&quot;tit&quot;:&quot;Lichess yhoJZ · difficoltà 683&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p6/p1p1kp2/P1P2p2/1P3P2/4K1P1/8/8 w - -&quot;,&quot;prima&quot;:&quot;e3d3&quot;,&quot;linea&quot;:[&quot;e6d5&quot;,&quot;d3e3&quot;,&quot;d5c4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re occupa la casa giusta, quello avversario deve scansarsi e lascia cadere un pedone.&quot;,&quot;id&quot;:&quot;li-0R7Yt&quot;,&quot;tit&quot;:&quot;Lichess 0R7Yt · difficoltà 723&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1p1p1k2/2pP2p1/P1P1K1P1/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;e4e3&quot;,&quot;linea&quot;:[&quot;f6e5&quot;,&quot;e3d3&quot;,&quot;e5f4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re occupa la casa giusta, quello avversario deve scansarsi e lascia cadere un pedone.&quot;,&quot;id&quot;:&quot;li-S1HAG&quot;,&quot;tit&quot;:&quot;Lichess S1HAG · difficoltà 805&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/5k2/p1p1P3/P2p1K2/3P4/8/8 b - -&quot;,&quot;prima&quot;:&quot;f6e6&quot;,&quot;linea&quot;:[&quot;f4e4&quot;,&quot;e6f7&quot;,&quot;e4d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re occupa la casa giusta, quello avversario deve scansarsi e lascia cadere un pedone.&quot;,&quot;id&quot;:&quot;li-FoRGt&quot;,&quot;tit&quot;:&quot;Lichess FoRGt · difficoltà 880&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p6/p1p3kp/2Pp4/1P1P1PK1/4P3/8/8 b - -&quot;,&quot;prima&quot;:&quot;h6h5&quot;,&quot;linea&quot;:[&quot;g4h4&quot;,&quot;g6f6&quot;,&quot;h4h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La casa scelta dal re toglie all’avversario il controgioco e gli lascia il tratto.&quot;,&quot;id&quot;:&quot;li-m9bXl&quot;,&quot;tit&quot;:&quot;Lichess m9bXl · difficoltà 922&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p7/3p4/2pPk2p/P1P1Pp2/5K1P/8/8 b - -&quot;,&quot;prima&quot;:&quot;a7a5&quot;,&quot;linea&quot;:[&quot;h3h4&quot;,&quot;e5d4&quot;,&quot;f3f4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La mossa tranquilla lascia all’avversario l’obbligo di muovere, e ogni sua mossa peggiora la posizione.&quot;,&quot;id&quot;:&quot;li-e0IWe&quot;,&quot;tit&quot;:&quot;Lichess e0IWe · difficoltà 964&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/2kp1p2/5Pp1/2K1P2p/5P1P/8 b - -&quot;,&quot;prima&quot;:&quot;c5d6&quot;,&quot;linea&quot;:[&quot;c3d4&quot;,&quot;d6c6&quot;,&quot;d4e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re occupa la casa giusta, quello avversario deve scansarsi e lascia cadere un pedone.&quot;,&quot;id&quot;:&quot;li-a8SL0&quot;,&quot;tit&quot;:&quot;Lichess a8SL0 · difficoltà 1093&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2p1k3/1p4p1/1P1P3p/5P1P/3K4/8/8 b - -&quot;,&quot;prima&quot;:&quot;e7f6&quot;,&quot;linea&quot;:[&quot;d3e4&quot;,&quot;f6e7&quot;,&quot;e4e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La casa scelta dal re toglie all’avversario il controgioco e gli lascia il tratto.&quot;,&quot;id&quot;:&quot;li-LBOOZ&quot;,&quot;tit&quot;:&quot;Lichess LBOOZ · difficoltà 1142&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/pk6/2P1p3/1P1p2p1/3P2P1/2K5/8 b - -&quot;,&quot;prima&quot;:&quot;b6b5&quot;,&quot;linea&quot;:[&quot;c2b3&quot;,&quot;b5c6&quot;,&quot;b3c4&quot;,&quot;a6a5&quot;,&quot;b4a5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re occupa la casa giusta, quello avversario deve scansarsi e lascia cadere un pedone.&quot;,&quot;id&quot;:&quot;li-mm2zn&quot;,&quot;tit&quot;:&quot;Lichess mm2zn · difficoltà 1215&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6k1/1p2p3/3pP2p/2pP3P/2P3K1/2P5/8 w - -&quot;,&quot;prima&quot;:&quot;g3f4&quot;,&quot;linea&quot;:[&quot;g7g6&quot;,&quot;f4e3&quot;,&quot;g6f5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re occupa la casa giusta, quello avversario deve scansarsi e lascia cadere un pedone.&quot;,&quot;id&quot;:&quot;li-kQ4Pn&quot;,&quot;tit&quot;:&quot;Lichess kQ4Pn · difficoltà 1282&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3k4/ppp1p3/2P1Kp2/PP3P2/6P1/8 b - -&quot;,&quot;prima&quot;:&quot;b5c4&quot;,&quot;linea&quot;:[&quot;b3c4&quot;,&quot;d6e6&quot;,&quot;a3a4&quot;,&quot;e6f6&quot;,&quot;e4d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La mossa tranquilla lascia all’avversario l’obbligo di muovere, e ogni sua mossa peggiora la posizione.&quot;,&quot;id&quot;:&quot;li-LXl57&quot;,&quot;tit&quot;:&quot;Lichess LXl57 · difficoltà 1394&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3k2p1/p2p1p1p/P2K1P1P/4P1P1/8/8 w - -&quot;,&quot;prima&quot;:&quot;d4c3&quot;,&quot;linea&quot;:[&quot;d6c5&quot;,&quot;c3b3&quot;,&quot;d5d4&quot;,&quot;e3e4&quot;,&quot;f5e4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re occupa la casa giusta, quello avversario deve scansarsi e lascia cadere un pedone.&quot;,&quot;id&quot;:&quot;li-hK92h&quot;,&quot;tit&quot;:&quot;Lichess hK92h · difficoltà 1437&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/1p1p1kp1/1P5p/2P2P1P/5K2/8 w - -&quot;,&quot;prima&quot;:&quot;f2e3&quot;,&quot;linea&quot;:[&quot;f5e5&quot;,&quot;e3d3&quot;,&quot;e5f4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re occupa la casa giusta, quello avversario deve scansarsi e lascia cadere un pedone.&quot;,&quot;id&quot;:&quot;li-5fxUZ&quot;,&quot;tit&quot;:&quot;Lichess 5fxUZ · difficoltà 1495&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6p1/4kp1p/7P/3Pp3/4K1P1/5P2/8 b - -&quot;,&quot;prima&quot;:&quot;e6d5&quot;,&quot;linea&quot;:[&quot;g3g4&quot;,&quot;d5c4&quot;,&quot;e3e4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La mossa tranquilla lascia all’avversario l’obbligo di muovere, e ogni sua mossa peggiora la posizione.&quot;,&quot;id&quot;:&quot;li-twRwr&quot;,&quot;tit&quot;:&quot;Lichess twRwr · difficoltà 1534&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2p5/5p2/p1k2p1p/P1P2P2/2K3P1/7P/8 w - -&quot;,&quot;prima&quot;:&quot;h2h4&quot;,&quot;linea&quot;:[&quot;c7c6&quot;,&quot;c3d3&quot;,&quot;c5b4&quot;,&quot;d3d4&quot;,&quot;b4a4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La mossa tranquilla lascia all’avversario l’obbligo di muovere, e ogni sua mossa peggiora la posizione.&quot;,&quot;id&quot;:&quot;li-HBwMj&quot;,&quot;tit&quot;:&quot;Lichess HBwMj · difficoltà 1614&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/2k5/3p2p1/3K1PP1/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;c6d6&quot;,&quot;linea&quot;:[&quot;f4f5&quot;,&quot;d6c6&quot;,&quot;d4e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La mossa tranquilla lascia all’avversario l’obbligo di muovere, e ogni sua mossa peggiora la posizione.&quot;,&quot;id&quot;:&quot;li-YPu0V&quot;,&quot;tit&quot;:&quot;Lichess YPu0V · difficoltà 1922&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p6/p1p4p/2P2k2/1P1P4/5K1P/8/8 b - -&quot;,&quot;prima&quot;:&quot;h6h5&quot;,&quot;linea&quot;:[&quot;h3h4&quot;,&quot;f5e6&quot;,&quot;f3e4&quot;,&quot;b7b6&quot;,&quot;c5b6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La mossa tranquilla lascia all’avversario l’obbligo di muovere, e ogni sua mossa peggiora la posizione.&quot;,&quot;id&quot;:&quot;li-uDDlw&quot;,&quot;tit&quot;:&quot;Lichess uDDlw · difficoltà 2002&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Chiediti quale casa del re, o quale spinta, lascia l’altro senza mosse buone.&quot;},&quot;id&quot;:&quot;sc40-62&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
