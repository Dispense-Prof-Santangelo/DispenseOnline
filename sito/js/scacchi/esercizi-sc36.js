/* SCACCHI, CAPITOLO 36 — testi originali. File generato da SCACCHI/generatori/cap36.py: non modificare a mano. */
LIBRO.capitoli.sc36.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "a1 e a3",
     "tito": "Le case che contano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/p7/8/8/8/8 b - -&quot;,&quot;sol&quot;:[&quot;a1&quot;,&quot;a3&quot;],&quot;si&quot;:&quot;Le case a2 e a4 sono chiare e sfuggono all’alfiere.&quot;,&quot;aiuto&quot;:&quot;Elenca le case da a4 in giù e guarda il loro colore. La casa a1 è scura.&quot;,&quot;id&quot;:&quot;sc36-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone deve passare da a4, a3, a2 e a1. Di queste, a3 e a1 sono scure.",
     "t": "Un pedone nero è in a5. Tocca le case del suo percorso in cui un alfiere <b>camposcuro</b> può fermarlo."
    },
    {
     "l": 1,
     "s": "1.&nbsp;Ad4",
     "tito": "Un passo dalla donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/K7/8/5k2/6p1/B7 w - -&quot;,&quot;sol&quot;:[&quot;a1d4&quot;],&quot;si&quot;:&quot;Se il pedone avanza in g1, l’alfiere lo cattura.&quot;,&quot;no&quot;:{&quot;a1b2&quot;:&quot;Da b2 l’alfiere non vede g1.&quot;},&quot;altro&quot;:&quot;Quale diagonale arriva in g1? Trova dove incrocia quella dell’alfiere.&quot;,&quot;id&quot;:&quot;sc36-2&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa g1 è scura, come l’alfiere. L’unica diagonale che la raggiunge passa da d4. Da c3 o da b2 l’alfiere guarderebbe altrove, e il pedone si promuoverebbe.",
     "t": "Il pedone nero sta per promuoversi. Salva la partita."
    },
    {
     "l": 1,
     "s": "4.&nbsp;Axc1",
     "tito": "Quanto vale l’alfiere?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/B7/2p2K2/3k4 b - - 3 3&quot;,&quot;prima&quot;:&quot;c2c1q&quot;,&quot;sol&quot;:[&quot;a3c1&quot;],&quot;si&quot;:&quot;L’alfiere verrà ripreso, ma re contro re è patta. Per il Bianco era il massimo.&quot;,&quot;altro&quot;:&quot;Contro una donna si perde. Che cosa può fare subito l’alfiere?&quot;,&quot;id&quot;:&quot;sc36-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in c1 è appena diventato donna. Se il Bianco non la cattura perde, se la cattura il re nero riprende e restano i due re. Con il solo alfiere il Bianco non potrebbe comunque vincere, quindi la patta è il suo risultato migliore.",
     "t": "Il pedone si è promosso in c1, dove il re nero lo protegge. Gioca la mossa che salva il Bianco."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Con il solo alfiere il Bianco non può forzare la vittoria contro il re avversario.&quot;,1,&quot;Per questo l’alfiere può essere sacrificato senza rimpianti.&quot;],[&quot;Per pareggiare bisogna catturare il pedone il prima possibile.&quot;,0,&quot;Basta controllare una casa del percorso.&quot;],[&quot;Un alfiere campochiaro può controllare la casa a1.&quot;,0,&quot;La casa a1 è scura.&quot;],[&quot;Più il pedone è avanzato, meno case ha a disposizione chi vuole fermarlo.&quot;,1,&quot;Il percorso si accorcia a ogni passo.&quot;]],&quot;id&quot;:&quot;sc36-4&quot;}\"></div>",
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
     "s": "b6 e c7",
     "tito": "Le porte dell’angolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/P7/8/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;b6&quot;,&quot;c7&quot;],&quot;si&quot;:&quot;Sono solo due, e per questo il pedone di torre è il peggior nemico del cavallo.&quot;,&quot;aiuto&quot;:&quot;Immagina il cavallo in a8. Dove potrebbe saltare?&quot;,&quot;id&quot;:&quot;sc36-5&quot;}\"></div>",
     "nr": 1,
     "sv": "Un cavallo controlla a8 soltanto da b6 e da c7. Lo stesso accade in h8, mentre per le altre case dell’ottava traversa le porte sono almeno tre.",
     "t": "Il pedone bianco vuole promuoversi in a8. Tocca le case da cui un cavallo nero controllerebbe a8."
    },
    {
     "l": 1,
     "s": "1.&nbsp;Cg6",
     "tito": "Il salto che salva",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;7N/8/8/p7/1k6/8/8/6K1 w - -&quot;,&quot;sol&quot;:[&quot;h8g6&quot;],&quot;si&quot;:&quot;Il cavallo entra in gioco al centro, dove ha più strade.&quot;,&quot;no&quot;:{&quot;h8f7&quot;:&quot;Da f7 il cavallo arriva un tempo dopo il necessario.&quot;},&quot;altro&quot;:&quot;Il re è troppo lontano. Deve muoversi il cavallo.&quot;,&quot;id&quot;:&quot;sc36-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Da g6 il cavallo passa in f4 e arriva in tempo sul percorso del pedone. Da f7 perderebbe un tempo, e nessuna mossa di re serve a qualcosa.",
     "t": "Il cavallo è nell’angolo opposto e il pedone sta per partire. Una sola mossa pareggia."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Cg6 2.&nbsp;Rc5 Ce7 3.&nbsp;a6 Cc8",
     "tito": "Quattro salti precisi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7n/8/8/P7/2K5/8/7k/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;h8g6&quot;,&quot;c4c5&quot;,&quot;g6e7&quot;,&quot;a5a6&quot;,&quot;e7c8&quot;],&quot;si&quot;:&quot;Da c8 il cavallo controlla a7. Il pedone non può più passare.&quot;,&quot;altro&quot;:&quot;Cerca il percorso che porta in c8.&quot;,&quot;id&quot;:&quot;sc36-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo non corre verso il pedone, ma verso c8, da dove controlla a7. Dopo a7 lo cattura con Cxa7.",
     "t": "Tocca al Nero. Porta il cavallo a controllare una casa del percorso, senza sbagliare un salto."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Cb5 2.&nbsp;Rc6 Ca7+ 3.&nbsp;Rb7 Cb5",
     "tito": "Un re che disturba",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1K6/P7/8/6k1/2n5/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;c3b5&quot;,&quot;b7c6&quot;,&quot;b5a7&quot;,&quot;c6b7&quot;,&quot;a7b5&quot;],&quot;si&quot;:&quot;La posizione si ripete e il Bianco non fa progressi.&quot;,&quot;id&quot;:&quot;sc36-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Da b5 e da a7 il cavallo tiene fermo il pedone. Ogni volta che il re lo attacca c’è una casa pronta, una volta con scacco e una volta senza.",
     "t": "Tocca al Nero. Ferma il pedone in a6 e resisti al re bianco."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Re6 2.&nbsp;Rxh8 Rf7",
     "tito": "Una casa di differenza",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;7n/7P/5K2/3k4/8/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;f6g7&quot;,&quot;linea&quot;:[&quot;d5e6&quot;,&quot;g7h8&quot;,&quot;e6f7&quot;],&quot;si&quot;:&quot;È stallo. Il re bianco è murato e il pedone non può muoversi.&quot;,&quot;no&quot;:{&quot;h8g6&quot;:&quot;Il re cattura il cavallo e il pedone si promuove.&quot;,&quot;h8f7&quot;:&quot;Il re cattura il cavallo e il pedone si promuove.&quot;},&quot;altro&quot;:&quot;Da quale casa il re nero controlla g7 e g8?&quot;,&quot;id&quot;:&quot;sc36-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero lascia cadere il cavallo e arriva in f7 in due mosse. Il re bianco, in h8, ha il proprio pedone davanti e non può uscire. Con il re nero in c5 invece che in d5 servirebbero tre mosse, e il Bianco vincerebbe.",
     "t": "L’esempio dell’angolo, a colori scambiati. Il re bianco attacca il cavallo, che non si può salvare. Porta il re dove serve e ottieni la patta."
    },
    {
     "l": 1,
     "s": "68…&nbsp;h3 69.&nbsp;Cd5 h2",
     "tito": "Dalla parte del pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/8/3K3p/5k2/4N3/8 w - -&quot;,&quot;prima&quot;:&quot;e2c3&quot;,&quot;linea&quot;:[&quot;h4h3&quot;,&quot;c3d5&quot;,&quot;h3h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo non trova nessuna casa per fermare il pedone h.&quot;,&quot;id&quot;:&quot;sc36-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone avanza subito. Il cavallo ha bisogno di raggiungere f2 o g3 per controllare h1, e il re nero in f3 gli toglie proprio quelle case.",
     "t": "Questa volta giochi con il pedone. Tocca al Nero.",
     "tag": "Lichess V9HVK"
    },
    {
     "l": 3,
     "s": "70.&nbsp;Rb7 Cd5 71.&nbsp;a7 Rd8 72.&nbsp;a8=D+",
     "tito": "Togliere le case al cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/4n3/PK6/8/8/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;f8e8&quot;,&quot;linea&quot;:[&quot;b6b7&quot;,&quot;e7d5&quot;,&quot;a6a7&quot;,&quot;e8d8&quot;,&quot;a7a8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re ha chiuso le porte dell’angolo prima di spingere.&quot;,&quot;id&quot;:&quot;sc36-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re va in b7 e controlla b6 e c7, le due sole case da cui il cavallo vedrebbe a8, e anche c8, da cui vedrebbe a7. Poi il pedone avanza senza ostacoli.",
     "t": "Il Bianco ha un pedone di torre in sesta. Quale mossa toglie al cavallo ogni speranza?",
     "tag": "Lichess rznnF"
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 2,
     "s": "1.&nbsp;Rd4",
     "tito": "La casa di passaggio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/P7/2K5/8/1k6/8/2b5 w - -&quot;,&quot;sol&quot;:[&quot;c5d4&quot;],&quot;no&quot;:{&quot;a6a7&quot;:&quot;Il Nero risponde Ae3+ e cattura il pedone in a7.&quot;},&quot;si&quot;:&quot;Il re sbarra la diagonale che porta ad a7.&quot;,&quot;altro&quot;:&quot;Da quale casa l’alfiere entrerebbe sulla diagonale g1–a7?&quot;,&quot;id&quot;:&quot;sc36-12&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere può controllare a7 passando da e3 o da c5, oppure da f4 e b8. Con il re in d4 le prime due case sono sorvegliate, e per passare da f4 e poi andare in b8 il Nero ha bisogno di una mossa in più. Dopo a7? subito, invece, Ae3+ pareggia.",
     "t": "Tocca al Bianco. La spinta immediata porta solo alla patta. Trova la mossa che vince."
    },
    {
     "l": 1,
     "s": "b6, c5, d4, e3, f2, g1",
     "tito": "Le entrate della diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/P7/8/8/8/8/8 b - -&quot;,&quot;sol&quot;:[&quot;b6&quot;,&quot;c5&quot;,&quot;d4&quot;,&quot;e3&quot;,&quot;f2&quot;,&quot;g1&quot;],&quot;si&quot;:&quot;Se il re bianco si mette in mezzo, molte di queste case non servono più.&quot;,&quot;aiuto&quot;:&quot;Parti da b6 e scendi verso destra.&quot;,&quot;id&quot;:&quot;sc36-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Un alfiere controlla a7 da una qualunque casa della diagonale g1–a7, purché la strada sia libera. Oltre a queste c’è solo b8.",
     "t": "Il pedone bianco è in a6. Tocca tutte le case della diagonale lunga da cui un alfiere nero controllerebbe a7."
    },
    {
     "l": 1,
     "s": "56.&nbsp;c7 Af4 57.&nbsp;c8=D",
     "tito": "Il re non serve",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1K2k3/2P5/8/8/8/7b/8 b - -&quot;,&quot;prima&quot;:&quot;e7d6&quot;,&quot;linea&quot;:[&quot;c6c7&quot;,&quot;h2f4&quot;,&quot;c7c8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re nero si trova proprio sulla diagonale del suo alfiere.&quot;,&quot;id&quot;:&quot;sc36-14&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere è sulla diagonale h2–b8, che passa da c7, ma il suo re in d6 gli copre la vista. Il pedone attraversa c7 e si promuove in c8, una casa chiara che un alfiere camposcuro non può controllare.",
     "t": "L’alfiere nero sembra pronto a fermare il pedone. Dimostra che non lo è.",
     "tag": "Lichess NShQx"
    },
    {
     "l": 2,
     "s": "52.&nbsp;Ra7 Rc5 53.&nbsp;b7 Af1 54.&nbsp;b8=D",
     "tito": "Prima la strada, poi il pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7b/KPk5/8/8/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;h7d3&quot;,&quot;linea&quot;:[&quot;a6a7&quot;,&quot;c6c5&quot;,&quot;b6b7&quot;,&quot;d3f1&quot;,&quot;b7b8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re accompagna il pedone fino alla casa di promozione.&quot;,&quot;id&quot;:&quot;sc36-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re deve uscire dallo scacco. In a7 protegge b7 e b8 e toglie all’alfiere la casa a6. L’altra strada verso b7, la diagonale h1–a8, è chiusa dal re nero in c6. Quando questo si sposta è già troppo tardi.",
     "t": "Il re bianco è sotto scacco. In quale casa deve andare perché il pedone passi?",
     "tag": "Lichess KorMY"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un re può rendere inutile un alfiere anche senza attaccarlo.&quot;,1,&quot;Basta che controlli la casa in cui l’alfiere deve passare.&quot;],[&quot;Un re di chi difende è sempre d’aiuto al suo alfiere.&quot;,0,&quot;Può sbarrargli la diagonale.&quot;],[&quot;Se il pedone deve ancora attraversare una sola casa del colore dell’alfiere, conviene guardare come l’alfiere può raggiungerla.&quot;,1,&quot;È quello che abbiamo fatto con la casa a7.&quot;],[&quot;Con il pedone in quinta traversa l’alfiere non perde mai.&quot;,0,&quot;Nel nostro esempio il pedone era in a5 e il Bianco ha vinto.&quot;]],&quot;id&quot;:&quot;sc36-16&quot;}\"></div>",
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
     "s": "2…&nbsp;Cd6+",
     "tito": "La donna dura poco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2Q5/1K6/8/5n1k/8/8/8/8 b - - 0 2&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f5d6&quot;],&quot;no&quot;:{&quot;f5e7&quot;:&quot;Attacca la donna senza dare scacco, e la donna se ne va.&quot;},&quot;si&quot;:&quot;Scacco al re e attacco alla donna, con lo stesso salto.&quot;,&quot;altro&quot;:&quot;Cerca una casa da cui il cavallo dà scacco e insieme vede c8.&quot;,&quot;id&quot;:&quot;sc36-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Da d6 il cavallo attacca il re in b7 e la donna in c8. Il re deve muoversi e il cavallo cattura la donna. Restano i due re.",
     "t": "Il Bianco ha promosso troppo presto. Come risponde il Nero?"
    },
    {
     "l": 2,
     "s": "1…&nbsp;Cc4+ 2.&nbsp;Rd5 Cb6+ 3.&nbsp;Rc6 Cc8",
     "tito": "Due scacchi e un blocco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2P5/8/4K3/8/8/3n4/k7 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;d2c4&quot;,&quot;e5d5&quot;,&quot;c4b6&quot;,&quot;d5c6&quot;,&quot;b6c8&quot;],&quot;si&quot;:&quot;Il cavallo è davanti al pedone, e il pedone non è di torre.&quot;,&quot;altro&quot;:&quot;Ogni mossa del cavallo deve dare scacco, finché non arriva davanti al pedone.&quot;,&quot;id&quot;:&quot;sc36-18&quot;}\"></div>",
     "nr": 1,
     "sv": "I due scacchi portano il cavallo da d2 a b6 senza perdere tempo. Poi salta in c8, davanti al pedone, e il re bianco non riesce più a scacciarlo.",
     "t": "Tocca al Nero. Il pedone è a un passo dalla promozione."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Ce5",
     "tito": "Una mossa sola",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4K3/4P3/8/8/2n5/8/8/5k2 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c4e5&quot;],&quot;no&quot;:{&quot;c4d6&quot;:&quot;Lo scacco in d6 è facile da trovare, ma il re va in d7 e il cavallo non riesce più a fermare il pedone.&quot;},&quot;si&quot;:&quot;Dal centro il cavallo risponde a Rd8 e a Rf8 con uno scacco.&quot;,&quot;altro&quot;:&quot;Pensa agli scacchi che serviranno dopo Rd8 e dopo Rf8.&quot;,&quot;id&quot;:&quot;sc36-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Da e5 il cavallo non dà scacco e non controlla e8, ma il pedone può promuoversi solo se il re si sposta. Se il re va in d8 segue Cc6+, se va in f8 segue Cg6+, e in tutti e due i casi il cavallo attacca il pedone.",
     "t": "Il re bianco sta per spostarsi da e8 e lasciar passare il pedone. Quale casa permette al cavallo di rispondere da tutte e due le parti?"
    },
    {
     "l": 2,
     "s": "a6, c6 e d7",
     "tito": "Perché proprio la colonna b",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/1P6/8/8/8/8/8/8 b - -&quot;,&quot;sol&quot;:[&quot;a6&quot;,&quot;c6&quot;,&quot;d7&quot;],&quot;si&quot;:&quot;Sono soltanto tre. La casa che manca è fuori dalla scacchiera, ed è quella decisiva.&quot;,&quot;aiuto&quot;:&quot;Immagina il cavallo in b8 e guarda dove potrebbe saltare.&quot;,&quot;id&quot;:&quot;sc36-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Contro un pedone in c7 il cavallo controlla la casa di promozione da quattro case, a7, b6, d6 ed e7. Contro un pedone in b7 ne restano tre, perché la quarta cadrebbe a sinistra della colonna a. È proprio quella che salvava il Nero con il pedone c.",
     "t": "Con il pedone in c7 un cavallo controlla c8 da quattro case. Ora il pedone è in b7. Tocca tutte le case da cui un cavallo nero controllerebbe b8."
    },
    {
     "l": 3,
     "s": "1…&nbsp;Cg5 2.&nbsp;Rd8 Cf7+ 3.&nbsp;Re8 Cd6+ 4.&nbsp;Rf8 Cb7",
     "tito": "Sul filo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2KP4/8/8/8/5n2/k7/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;f3g5&quot;,&quot;c7d8&quot;,&quot;g5f7&quot;,&quot;d8e8&quot;,&quot;f7d6&quot;,&quot;e8f8&quot;,&quot;d6b7&quot;],&quot;si&quot;:&quot;Il cavallo controlla d8 e il pedone è fermato.&quot;,&quot;altro&quot;:&quot;Prima una minaccia nascosta, poi gli scacchi.&quot;,&quot;id&quot;:&quot;sc36-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo Cg5 la promozione immediata è impossibile, perché da e6 il cavallo attaccherebbe re e donna. Poi due scacchi portano il cavallo in d6 e da lì in b7, dove controlla d8.",
     "t": "Tocca al Nero. Ripeti sulla colonna d la difesa dell’esempio. Ogni mossa è l’unica."
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 1,
     "s": "4.&nbsp;Cc3",
     "tito": "Dove si mette il cavallo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;7k/5K2/8/8/2p5/8/1p2N3/8 w - - 0 4&quot;,&quot;sol&quot;:[&quot;e2c3&quot;],&quot;si&quot;:&quot;Un pedone è bloccato, la promozione dell’altro è controllata.&quot;,&quot;altro&quot;:&quot;Il pezzo deve stare davanti a un pedone e controllare la strada dell’altro.&quot;,&quot;id&quot;:&quot;sc36-22&quot;}\"></div>",
     "nr": 1,
     "sv": "In c3 il cavallo sta davanti al pedone c e controlla b1. In c1 verrebbe catturato dal pedone b, che si promuoverebbe.",
     "t": "Il pedone nero è arrivato in b2. Completa il blocco."
    },
    {
     "l": 1,
     "s": "In f6",
     "tito": "Dove si forma il blocco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;8/8/6P1/5P2/8/8/8/8 b - -&quot;,&quot;pezzo&quot;:&quot;bN&quot;,&quot;sol&quot;:[&quot;f6&quot;],&quot;si&quot;:&quot;Davanti al pedone f, con g8 sotto controllo. È la stessa figura del cavallo in c3 contro i pedoni b2 e c4.&quot;,&quot;no&quot;:{&quot;g7&quot;:&quot;Il cavallo ferma il pedone g, ma non controlla f6. Il pedone f avanza proprio lì e lo attacca.&quot;,&quot;f7&quot;:&quot;Il pedone g lo cattura.&quot;,&quot;g8&quot;:&quot;Da qui il cavallo non controlla f8, la casa di promozione del pedone f.&quot;,&quot;h8&quot;:&quot;Attacca il pedone g, ma non sta davanti a nessuno dei due.&quot;},&quot;altro&quot;:&quot;La casa deve essere davanti a uno dei due pedoni. Poi guarda se da lì il cavallo vede la casa di promozione dell’altro.&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;f6&quot;,&quot;g8&quot;]]},&quot;id&quot;:&quot;sc36-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Finché i pedoni erano affiancati in f5 e g5 nessuna casa li fermava tutti e due. Ora il pedone g è avanzato da solo. Da f6 il cavallo sbarra la strada al pedone f e controlla g8, dove l’altro vorrebbe promuoversi.",
     "t": "Due pedoni bianchi uniti non sono più affiancati, perché il pedone g è avanzato da solo. Metti un cavallo nero nella casa del blocco, <b>davanti a un pedone</b> e in grado di controllare la <b>promozione</b> dell’altro."
    },
    {
     "l": 2,
     "s": "56.&nbsp;a6 Cf6 57.&nbsp;a7",
     "tito": "Il cavallo ha una casa sola",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/P7/4P1k1/6n1/2P4K/8 b - -&quot;,&quot;prima&quot;:&quot;g3e4&quot;,&quot;linea&quot;:[&quot;a5a6&quot;,&quot;e4f6&quot;,&quot;a6a7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Al cavallo manca un tempo per controllare a8.&quot;,&quot;id&quot;:&quot;sc36-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone a è lontano dal re nero e dal cavallo. Da f6 il cavallo dovrebbe passare per d5 o d7 e poi per b6 o c7 per controllare a8. Sono due salti, e al pedone in a7 basta una mossa.",
     "t": "Il Bianco ha due pedoni lontani fra loro. Quale spinge, e perché?",
     "tag": "Lichess JKZ0w"
    },
    {
     "l": 2,
     "s": "63.&nbsp;h6 Cf5 64.&nbsp;g7+",
     "tito": "Vincere con pazienza",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/7K/6P1/5n1P/8/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;f5g7&quot;,&quot;linea&quot;:[&quot;h5h6&quot;,&quot;g7f5&quot;,&quot;g6g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone ha scacciato il cavallo, e l’altro è passato.&quot;,&quot;id&quot;:&quot;sc36-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco è chiuso davanti ai suoi pedoni. Con h6 il Bianco attacca il cavallo e il cavallo deve andarsene. Dopo g7+ il pedone è protetto e si promuoverà.",
     "t": "Il re bianco è sul bordo e il cavallo blocca il pedone g. Come si rompe il blocco?",
     "tag": "Lichess VSBsV"
    },
    {
     "l": 3,
     "s": "141.&nbsp;d7+ Rd8 142.&nbsp;e7+ Rxe7 143.&nbsp;Rc7",
     "tito": "Due pedoni in sesta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4k3/2KPP3/8/4n3/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;e7e8&quot;,&quot;linea&quot;:[&quot;d6d7&quot;,&quot;e8d8&quot;,&quot;e6e7&quot;,&quot;d8e7&quot;,&quot;c6c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re bianco controlla d8 e il pedone si promuove.&quot;,&quot;id&quot;:&quot;sc36-26&quot;}\"></div>",
     "nr": 1,
     "sv": "I pedoni affiancati in sesta sono fortissimi. Il Bianco ne sacrifica uno per portare il re nero in e7, poi il suo re va in c7 e nessuno può più impedire d8.",
     "t": "Il cavallo in e4 attacca il pedone d6. Sfrutta la forza dei due pedoni.",
     "tag": "Lichess J96FG"
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Contro due pedoni il cavallo può sacrificarsi per uno di essi e la patta è sicura.&quot;,0,&quot;Resterebbe l’altro pedone.&quot;],[&quot;Chi ha i pedoni uniti cerca di tenerli affiancati.&quot;,1,&quot;Affiancati non si lasciano bloccare.&quot;],[&quot;A volte la migliore mossa difensiva è una mossa di re che aspetta.&quot;,1,&quot;Lascia all’avversario l’obbligo di rompere la linea dei suoi pedoni.&quot;],[&quot;Due pedoni molto lontani fra loro sono più facili da fermare per il cavallo.&quot;,0,&quot;Il cavallo non può essere in due luoghi. Il sacrificio di un pedone libera l’altro.&quot;]],&quot;id&quot;:&quot;sc36-27&quot;}\"></div>",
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
     "s": "30.&nbsp;g3",
     "tito": "La porta si chiude",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5k2/pp4pp/4pp2/1P6/8/P2KP3/5PPb/2B5 w - - 0 30&quot;,&quot;sol&quot;:[&quot;g2g3&quot;],&quot;si&quot;:&quot;L’alfiere non può più tornare indietro.&quot;,&quot;altro&quot;:&quot;Quale pedone può sbarrare la diagonale dell’alfiere?&quot;,&quot;id&quot;:&quot;sc36-28&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il pedone in g3 la diagonale h2–b8 è interrotta e in g1 l’alfiere sarebbe attaccato presto dal re. Il Bianco non deve prendere subito, gli basta impedire l’uscita.",
     "t": "Fischer ha appena catturato in h2. Con quale mossa Spassky chiude l’alfiere?"
    },
    {
     "l": 2,
     "s": "1…&nbsp;g5",
     "tito": "Che cosa vuole il Nero?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/6p1/8/5k2/5P2/4K3/8/2B5 b - -&quot;,&quot;sol&quot;:[&quot;g7g5&quot;],&quot;si&quot;:&quot;L’ultimo pedone bianco sparisce e l’alfiere da solo non può dare matto.&quot;,&quot;no&quot;:{&quot;g7g6&quot;:&quot;Il pedone fa un passo troppo corto. Il Bianco difende f4 con calma e vince.&quot;,&quot;f5g4&quot;:&quot;Il re si avvicina, ma il pedone f4 è protetto e il Bianco vince.&quot;},&quot;altro&quot;:&quot;Quale mossa obbliga l’ultimo pedone bianco a cambiarsi o a cadere?&quot;,&quot;id&quot;:&quot;sc36-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Se il Bianco cattura, il re nero riprende e al Bianco resta il solo alfiere, che non basta per vincere. Se non cattura, il Nero prende in f4. È il piano di difesa di Fischer, cioè cambiare più pedoni possibile.",
     "t": "In una posizione semplificata il Bianco ha un alfiere e un solo pedone. Sappiamo che senza pedoni non può vincere. Gioca la mossa che lo porta alla patta."
    },
    {
     "l": 1,
     "s": "b7",
     "tito": "Il bersaglio finale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/1p6/1P1K4/p7/1k6/8/5B2/8 b - - 3 56&quot;,&quot;sol&quot;:[&quot;b7&quot;],&quot;si&quot;:&quot;Dopo Rc7 e Rxb7 il pedone in b6 corre a promuoversi.&quot;,&quot;aiuto&quot;:&quot;Quale pedone nero ferma il pedone bianco in b6?&quot;,&quot;id&quot;:&quot;sc36-30&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in b7 è bloccato da quello bianco in b6. Quando il re bianco lo cattura, il pedone b6 ha la strada libera.",
     "t": "È la posizione finale. Tocca il pedone nero la cui caduta decide la partita."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Dopo 35. Rxg3 il Bianco vince senza difficoltà.&quot;,0,&quot;La posizione si poteva ancora difendere. L’errore decisivo arrivò dopo.&quot;],[&quot;I pedoni neri erano molti ma poco avanzati.&quot;,1,&quot;Nessuno di loro era vicino alla promozione.&quot;],[&quot;Il pedone bianco in b6 era utile anche restando fermo.&quot;,1,&quot;Bloccava il pedone in b7 e lo rendeva un bersaglio.&quot;],[&quot;L’alfiere ha catturato la maggior parte dei pedoni neri.&quot;,0,&quot;L’alfiere li ha fermati, a catturarli è stato quasi sempre il re.&quot;]],&quot;id&quot;:&quot;sc36-31&quot;}\"></div>",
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
     "s": "3.&nbsp;Cc2#",
     "tito": "Il pedone che imprigiona",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/8/1N6/8/p7/k1K5 w - - 0 3&quot;,&quot;sol&quot;:[&quot;b4c2&quot;],&quot;si&quot;:&quot;Il pedone nero ha tolto al suo re la casa a2.&quot;,&quot;altro&quot;:&quot;Il re nero non può muoversi. Serve uno scacco.&quot;,&quot;id&quot;:&quot;sc36-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero in a1 ha il proprio pedone in a2, e il re bianco controlla b1 e b2. Il cavallo dà scacco e nessuno può catturarlo.",
     "t": "Il Bianco ha solo un cavallo, ma può vincere subito. Trova il matto."
    },
    {
     "l": 3,
     "s": "1.&nbsp;Cb4+ Ra1 2.&nbsp;Rc1 a2 3.&nbsp;Cc2#",
     "tito": "Un matto raro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/3N4/8/p7/k1K5/8 w - -&quot;,&quot;linea&quot;:[&quot;d5b4&quot;,&quot;a2a1&quot;,&quot;c2c1&quot;,&quot;a3a2&quot;,&quot;b4c2&quot;],&quot;si&quot;:&quot;Il Nero ha dovuto murare il proprio re.&quot;,&quot;altro&quot;:&quot;Manda il re nell’angolo e chiudilo, senza dargli subito matto.&quot;,&quot;id&quot;:&quot;sc36-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco manda il re nell’angolo. Con Rc1 il Bianco toglie b1 e b2, e il Nero, che non può muovere il re, è costretto a spingere il pedone in a2. Senza quel pedone sarebbe stallo.",
     "t": "Tocca al Bianco. Matto in tre mosse con un solo cavallo."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Rc5",
     "tito": "Lasciare il passo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/4N3/8/1p6/pkp5/8/1K6/8 b - -&quot;,&quot;sol&quot;:[&quot;b4c5&quot;],&quot;si&quot;:&quot;Il re si fa da parte e il pedone b può raggiungere gli altri due.&quot;,&quot;no&quot;:{&quot;c4c3&quot;:&quot;Lo scacco separa i pedoni e il re bianco li ferma.&quot;,&quot;a4a3&quot;:&quot;Lo scacco manda avanti un pedone da solo, e il cavallo ha il tempo di rientrare.&quot;,&quot;b4a5&quot;:&quot;Libera b4, ma il re si allontana dal pedone c e quello bianco esce in c3.&quot;},&quot;altro&quot;:&quot;Quale pedone nero è bloccato, e da chi?&quot;,&quot;id&quot;:&quot;sc36-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re in b4 blocca il proprio pedone in b5. Spostandosi in c5 lo lascia avanzare e continua ad appoggiare gli altri. I tre pedoni saranno affiancati in quarta traversa.",
     "t": "I tre pedoni neri sono sul lato di donna, ma uno di loro non può muoversi. Trova l’unica mossa che vince."
    },
    {
     "l": 2,
     "s": "56.&nbsp;Re7 Rg8 57.&nbsp;f6",
     "tito": "Tre contro uno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3n2kp/4K3/5PPP/8/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;d7c5&quot;,&quot;linea&quot;:[&quot;e6e7&quot;,&quot;g7g8&quot;,&quot;f5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re avanza insieme ai pedoni.&quot;,&quot;id&quot;:&quot;sc36-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco va in e7, da dove controlla f8 e appoggia il pedone f. Il cavallo in c5 non trova una casa utile e i pedoni avanzano.",
     "t": "Il Bianco ha tre pedoni uniti. Il cavallo dà scacco al re in e6. Dove va il re?",
     "tag": "Lichess GOaFm"
    },
    {
     "l": 3,
     "s": "45.&nbsp;g3 Ce2 46.&nbsp;g6 Cxg3 47.&nbsp;g7 Cxe4 48.&nbsp;g8=D",
     "tito": "Un pedone alla volta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/4p2K/4k1P1/4P3/3n4/6P1/8 b - -&quot;,&quot;prima&quot;:&quot;d3f4&quot;,&quot;linea&quot;:[&quot;g2g3&quot;,&quot;f4e2&quot;,&quot;g5g6&quot;,&quot;e2g3&quot;,&quot;g6g7&quot;,&quot;g3e4&quot;,&quot;g7g8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo ha preso due pedoni e ha perso la partita.&quot;,&quot;id&quot;:&quot;sc36-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco offre i pedoni g ed e per guadagnare tempo. A ogni cattura il cavallo si allontana e il pedone g corre in g8.",
     "t": "Il pedone in g5 è a tre passi dalla promozione, e il cavallo in f4 controlla g6. Come lo si allontana?",
     "tag": "Lichess yMVGQ"
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 2,
     "s": "3.&nbsp;Ae4",
     "tito": "La casa del blocco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;7k/8/8/3B3K/2p5/8/1p6/8 w - - 0 3&quot;,&quot;sol&quot;:[&quot;d5e4&quot;],&quot;no&quot;:{&quot;d5c4&quot;:&quot;Il pedone b si promuove subito.&quot;},&quot;si&quot;:&quot;Una sola diagonale, due case di blocco.&quot;,&quot;altro&quot;:&quot;Cerca una casa da cui si vedano sia b1 sia c2.&quot;,&quot;id&quot;:&quot;sc36-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla diagonale b1–h7 l’alfiere vede insieme b1, dove si promuoverebbe un pedone, e c2, dove deve passare l’altro. Prendere in c4 lascerebbe via libera al pedone b.",
     "t": "Il pedone nero è arrivato in b2. Ferma tutti e due i pedoni."
    },
    {
     "l": 2,
     "s": "2.&nbsp;Ad1",
     "tito": "Con l’alfiere in f3",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;7k/8/8/7K/1p6/2p2B2/8/8 w - - 0 2&quot;,&quot;sol&quot;:[&quot;f3d1&quot;],&quot;no&quot;:{&quot;f3e4&quot;:&quot;Il Nero risponde b3 e i pedoni sono di nuovo affiancati.&quot;},&quot;si&quot;:&quot;I pedoni non hanno più una spinta sicura.&quot;,&quot;altro&quot;:&quot;Quali sono le case davanti ai due pedoni?&quot;,&quot;id&quot;:&quot;sc36-38&quot;}\"></div>",
     "nr": 1,
     "sv": "Da d1 l’alfiere controlla b3 e c2, le due case davanti ai pedoni. In e4 lascerebbe passare b3 e si tornerebbe alla posizione perduta.",
     "t": "Il Nero ha spinto in c3, ma questa volta l’alfiere partiva da f3. Trova il blocco."
    },
    {
     "l": 2,
     "s": "e8 o h5 (vanno bene anche f7 e g6)",
     "tito": "Chiaro o scuro?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;8/8/5P2/6P1/8/8/8/8 b - -&quot;,&quot;pezzo&quot;:&quot;bB&quot;,&quot;sol&quot;:[&quot;e8&quot;,&quot;h5&quot;,&quot;f7&quot;,&quot;g6&quot;],&quot;si&quot;:&quot;Le due case di blocco, f7 e g6, sono vicine sulla stessa diagonale chiara.&quot;,&quot;no&quot;:{&quot;d3&quot;:&quot;Da qui l’alfiere vede g6 ma non f7.&quot;,&quot;c2&quot;:&quot;Da qui l’alfiere vede g6 ma non f7.&quot;,&quot;e4&quot;:&quot;Da qui l’alfiere vede g6 ma non f7.&quot;,&quot;f5&quot;:&quot;Da qui l’alfiere vede g6 ma non f7.&quot;,&quot;c4&quot;:&quot;Da qui l’alfiere vede f7 ma non g6.&quot;,&quot;d5&quot;:&quot;Da qui l’alfiere vede f7 ma non g6.&quot;,&quot;e6&quot;:&quot;Da qui l’alfiere vede f7 ma non g6.&quot;,&quot;b3&quot;:&quot;Da qui l’alfiere vede f7 ma non g6.&quot;,&quot;g8&quot;:&quot;Da qui l’alfiere vede f7 ma non g6.&quot;,&quot;h7&quot;:&quot;Da qui l’alfiere vede g6 ma non f7.&quot;},&quot;altro&quot;:&quot;Guarda il colore delle case davanti ai pedoni, f7 e g6. L’alfiere deve vederle tutte e due.&quot;,&quot;dopo&quot;:{&quot;g&quot;:[&quot;f7&quot;,&quot;g6&quot;]},&quot;id&quot;:&quot;sc36-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Le case davanti ai pedoni sono f7 e g6, tutte e due chiare. Un alfiere campochiaro sulla diagonale e8–h5 le vede insieme. Un alfiere camposcuro non può controllarne nessuna.",
     "t": "I pedoni bianchi in f6 e g5 vogliono avanzare. Metti un alfiere nero dove li ferma <b>tutti e due</b>."
    },
    {
     "l": 2,
     "s": "53.&nbsp;g6 Ad4 54.&nbsp;g7",
     "tito": "Un alfiere solo non basta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/b7/2k2P2/6P1/8/8/6K1/8 b - -&quot;,&quot;prima&quot;:&quot;a7c5&quot;,&quot;linea&quot;:[&quot;g5g6&quot;,&quot;c5d4&quot;,&quot;g6g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone f6 fa da scudo al suo vicino.&quot;,&quot;id&quot;:&quot;sc36-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo g6 l’alfiere va sulla diagonale lunga per controllare g7, ma il pedone in f6 gli chiude la vista. Il pedone arriva in g7 e si promuove.",
     "t": "I pedoni in f6 e g5 hanno la strada quasi libera. Quale va spinto?",
     "tag": "Lichess xDQKp"
    },
    {
     "l": 3,
     "s": "64.&nbsp;g6 Ae3 65.&nbsp;g7 Axh6 66.&nbsp;g8=D",
     "tito": "Il sacrificio che apre la strada",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/7P/6P1/3b4/8/8/4k2K b - -&quot;,&quot;prima&quot;:&quot;e1f2&quot;,&quot;linea&quot;:[&quot;g5g6&quot;,&quot;d4e3&quot;,&quot;g6g7&quot;,&quot;e3h6&quot;,&quot;g7g8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere ha preso un pedone e l’altro si è promosso.&quot;,&quot;id&quot;:&quot;sc36-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone h è perduto in ogni caso. Avanzando con il pedone g il Bianco costringe l’alfiere a scegliere, e mentre l’alfiere cattura in h6 il pedone g arriva in g8.",
     "t": "L’alfiere può fermare un pedone. Fai in modo che debba fermarne due.",
     "tag": "Lichess qpT47"
    },
    {
     "l": 3,
     "s": "57…&nbsp;Rb2 58.&nbsp;Ac2 a4 59.&nbsp;Ad1 a3",
     "tito": "Con il re davanti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/pp6/8/k2K4/B7/8 w - -&quot;,&quot;prima&quot;:&quot;a2b1&quot;,&quot;linea&quot;:[&quot;a3b2&quot;,&quot;b1c2&quot;,&quot;a5a4&quot;,&quot;c2d1&quot;,&quot;a4a3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re ha tolto all’alfiere le case migliori.&quot;,&quot;id&quot;:&quot;sc36-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re entra in b2 e attacca l’alfiere. L’alfiere si salva su una casa da cui controlla ancora qualcosa, ma i pedoni avanzano con il re alle spalle.",
     "t": "Tocca al Nero. Prima di spingere i pedoni conviene un’altra mossa. Quale?",
     "tag": "Lichess sAXPl"
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "1…&nbsp;Axf5+",
     "tito": "Perché proprio quella diagonale?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/8/6kP/6P1/5PK1/3b4/8/8 w - -&quot;,&quot;prima&quot;:&quot;f4f5&quot;,&quot;sol&quot;:[&quot;d3f5&quot;],&quot;no&quot;:{&quot;g6f7&quot;:&quot;Il re lascia il blocco, e i tre pedoni avanzano insieme.&quot;,&quot;g6h7&quot;:&quot;Il re cede g6 e il pedone f resta sulla scacchiera. Il Bianco torna a vincere.&quot;},&quot;si&quot;:&quot;Finché l’alfiere vede f5, la spinta costa un pedone.&quot;,&quot;altro&quot;:&quot;Quale pezzo nero controlla f5?&quot;,&quot;id&quot;:&quot;sc36-43&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere sulla diagonale b1–h7 controlla f5, l’unica casa in cui la catena può rompere il blocco. Il pedone cade e il re nero resta davanti agli altri due.",
     "t": "Il Bianco prova a rompere il blocco con uno scacco. Mostra perché il Nero teneva l’alfiere su quella diagonale."
    },
    {
     "l": 2,
     "s": "2…&nbsp;Axh5",
     "tito": "Una spinta che costa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/6k1/8/5PPP/5K2/8/8/3b4 b - - 0 2&quot;,&quot;sol&quot;:[&quot;d1h5&quot;],&quot;si&quot;:&quot;Un pedone in meno e la patta è vicina.&quot;,&quot;altro&quot;:&quot;Quale pedone è rimasto senza difesa?&quot;,&quot;id&quot;:&quot;sc36-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Spingendo il pedone g il Bianco ha tolto la difesa al pedone h e ha aperto la diagonale d1–h5.",
     "t": "Il Bianco ha spinto troppo presto. Approfittane."
    },
    {
     "l": 2,
     "s": "6…&nbsp;Ac4",
     "tito": "Non quel pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/7k/7P/5PK1/6P1/8/4b3/8 w - - 1 6&quot;,&quot;prima&quot;:&quot;f5f6&quot;,&quot;sol&quot;:[&quot;e2c4&quot;],&quot;no&quot;:{&quot;e2g4&quot;:&quot;Il pedone f avanza in f7 e poi si promuove in f8, una casa scura.&quot;,&quot;e2b5&quot;:&quot;Da qui l’alfiere non controlla f7. Il pedone passa e il Bianco dà matto.&quot;,&quot;h7g8&quot;:&quot;Il re può andare in g8, ma qui si cerca la mossa di alfiere.&quot;},&quot;si&quot;:&quot;Prima si ferma il pedone più pericoloso.&quot;,&quot;altro&quot;:&quot;Che cosa minaccia il pedone in f6?&quot;,&quot;id&quot;:&quot;sc36-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo Axg4 il pedone f avanza in f7 e nessuno può fermarlo, perché f8 è una casa scura. L’alfiere deve controllare f7 subito. Anche il re in g8 si può giocare, ma la difesa diventa più difficile.",
     "t": "Il Bianco ha spinto in f6 e il pedone g4 è in presa. Gioca la mossa di alfiere che salva la partita."
    },
    {
     "l": 2,
     "s": "68.&nbsp;Rc5 Ae4 69.&nbsp;Rd6 h5 70.&nbsp;Rc7",
     "tito": "Una spinta per volta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/P6p/1Pb5/6k1/1K6/8/4P3/8 b - -&quot;,&quot;prima&quot;:&quot;c6d5&quot;,&quot;linea&quot;:[&quot;b4c5&quot;,&quot;d5e4&quot;,&quot;c5d6&quot;,&quot;h7h5&quot;,&quot;d6c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re controlla b8 e l’alfiere non può fermare tutti e due i pedoni.&quot;,&quot;id&quot;:&quot;sc36-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco lascia che sia il pedone in a7 a tenere impegnato l’alfiere, che deve sorvegliare a8. Intanto va in c7 per sostenere la promozione in b8 dell’altro pedone.",
     "t": "L’alfiere nero controlla a8. Porta il re dove serve.",
     "tag": "Lichess PbpLd"
    },
    {
     "l": 3,
     "s": "52…&nbsp;g4 53.&nbsp;Ad8 h3 54.&nbsp;Ac7 Re4",
     "tito": "Avanti con ordine",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2B5/p7/3K1kp1/P6p/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;d5c6&quot;,&quot;linea&quot;:[&quot;g5g4&quot;,&quot;c7d8&quot;,&quot;h4h3&quot;,&quot;d8c7&quot;,&quot;f5e4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re si avvicina ai pedoni e l’alfiere non basta.&quot;,&quot;id&quot;:&quot;sc36-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in h3 e quello in g4 si aiutano a vicenda, e l’alfiere deve sorvegliare h2. Il re nero va poi in e4 e in f3, da dove sostiene la promozione.",
     "t": "Il Nero ha due pedoni passati uniti. Trova le spinte che li mettono al sicuro.",
     "tag": "Lichess uiA4C"
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Tre pedoni separati sono più facili da fermare di tre pedoni uniti.&quot;,0,&quot;L’alfiere non può sorvegliare zone lontane fra loro.&quot;],[&quot;Un alfiere può bloccare una catena di pedoni anche se non può attaccarla.&quot;,1,&quot;Controlla le case davanti ai pedoni.&quot;],[&quot;Se i pedoni sono sulle case dell’alfiere, chi difende cerca di attaccarli.&quot;,1,&quot;Così ogni spinta lascia un pedone indifeso.&quot;],[&quot;Il re di chi difende può restare lontano, se c’è l’alfiere.&quot;,0,&quot;Il suo posto è davanti ai pedoni.&quot;]],&quot;id&quot;:&quot;sc36-48&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc36.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Nove finali giocati davvero, con un solo pezzo leggero contro i pedoni. In ognuno i pedoni vincono, ma c’è una sola strada.",
    "es": [
     {
      "l": 1,
      "s": "1…&nbsp;h4 2.&nbsp;Cxh4 g1=D",
      "tito": "Un cavallo troppo occupato",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/7p/4K3/5N2/5kp1/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;h5h4&quot;,&quot;f3h4&quot;,&quot;g2g1q&quot;],&quot;si&quot;:&quot;Il cavallo ha catturato un pedone e l’altro si è promosso.&quot;,&quot;id&quot;:&quot;sc36-49&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in f3 ha un compito solo, controllare g1. La spinta h4 gliene dà un altro. Se cattura in h4 lascia g1, se non cattura il pedone h avanza fino in fondo. È una deviazione.",
      "t": "Il cavallo bianco sorveglia la casa di promozione del pedone g. Tocca al Nero.",
      "tag": "Lichess SGwjH"
     },
     {
      "l": 1,
      "s": "1.&nbsp;Rf7 Ad6 2.&nbsp;g6",
      "tito": "Il re attacca e protegge",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5b2/8/5PK1/4k1P1/8/8/8/8 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;g6f7&quot;,&quot;f8d6&quot;,&quot;g5g6&quot;],&quot;si&quot;:&quot;L’alfiere non trova più una casa da cui fermare il pedone g.&quot;,&quot;id&quot;:&quot;sc36-50&quot;}\"></div>",
      "nr": 1,
      "sv": "In f7 il re attacca l’alfiere e controlla f8, e7 e g8. L’alfiere deve allontanarsi lungo la diagonale a3–f8, da cui non può più controllare g7, perché la diagonale lunga è chiusa dal pedone in f6. Il pedone g arriva a promozione.",
      "t": "Il Bianco ha due pedoni contro l’alfiere. Quale mossa di re vince?",
      "tag": "Lichess kunUE"
     },
     {
      "l": 1,
      "s": "1.&nbsp;e6+ Rxe6 2.&nbsp;h7",
      "tito": "Un pedone per una casa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5k2/7P/3pPp2/8/8/K3n3/8 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;e5e6&quot;,&quot;f7e6&quot;,&quot;h6h7&quot;],&quot;si&quot;:&quot;Il re è stato attirato lontano e il cavallo è troppo lento.&quot;,&quot;id&quot;:&quot;sc36-51&quot;}\"></div>",
      "nr": 1,
      "sv": "Lo scacco in e6 obbliga il re nero ad allontanarsi dal pedone h. Dopo h7 il cavallo in e2 dovrebbe arrivare in f7 o in g6, e non ha il tempo di fare i salti necessari.",
      "t": "Il re nero ferma il pedone h, il cavallo è lontano. Tocca al Bianco.",
      "tag": "Lichess iYkjc"
     },
     {
      "l": 2,
      "s": "1.&nbsp;Rb7 Rd4 2.&nbsp;a7",
      "tito": "Le porte chiuse",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4n3/P1K5/4k3/8/8/8/8 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;c6b7&quot;,&quot;e5d4&quot;,&quot;a6a7&quot;],&quot;si&quot;:&quot;Il re ha chiuso le porte e il pedone passa.&quot;,&quot;id&quot;:&quot;sc36-52&quot;}\"></div>",
      "nr": 1,
      "sv": "Per fermare il pedone il cavallo dovrebbe arrivare in b6, in c7 o in c8. Con il re in b7 il Bianco le controlla tutte e tre, e il pedone ha la strada libera.",
      "t": "Il Bianco ha un pedone di torre contro il cavallo. Come si toglie al cavallo ogni casa utile?",
      "tag": "Lichess nJuAW"
     },
     {
      "l": 2,
      "s": "1…&nbsp;a5 2.&nbsp;Ad3 a4",
      "tito": "Due pedoni, un colore solo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p7/8/2K2B2/8/1kp5/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;a7a5&quot;,&quot;f5d3&quot;,&quot;a5a4&quot;],&quot;si&quot;:&quot;L’alfiere non può sorvegliare a2 e c2 contro il re nero.&quot;,&quot;id&quot;:&quot;sc36-53&quot;}\"></div>",
      "nr": 1,
      "sv": "I pedoni si promuovono in a1 e in c1, case scure, e l’alfiere è campochiaro. Può fermarli solo in a2 e in c2, che il re nero in b3 protegge. Il pedone a parte con il passo doppio, così il re bianco non lo raggiunge. Con a6 il re bianco lo catturerebbe passando per b6.",
      "t": "Il Nero ha due pedoni lontani contro l’alfiere. Quale spinta vince?",
      "tag": "Lichess zay52"
     },
     {
      "l": 2,
      "s": "1.&nbsp;h5 Ad3 2.&nbsp;h6 Rf4 3.&nbsp;a6",
      "tito": "Un alfiere per due colonne",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/b7/P7/7P/5k1P/7K/8 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;h4h5&quot;,&quot;a6d3&quot;,&quot;h5h6&quot;,&quot;f3f4&quot;,&quot;a5a6&quot;],&quot;si&quot;:&quot;L’alfiere non può stare su due diagonali.&quot;,&quot;id&quot;:&quot;sc36-54&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone h si allontana dal re nero e obbliga l’alfiere a sorvegliare h7. Da d3 l’alfiere vede insieme h7 e a6, ma quando il pedone a avanza deve scegliere. Se cattura in a6 passa il pedone h, se non cattura passa il pedone a.",
      "t": "I pedoni bianchi sono sulle colonne a e h. Quale parte per primo?",
      "tag": "Lichess 6N2rG"
     },
     {
      "l": 3,
      "s": "1…&nbsp;Rb2 2.&nbsp;Ad7 c2",
      "tito": "La scorta del re",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/4B3/p7/P7/1kpK4/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;b3b2&quot;,&quot;e6d7&quot;,&quot;c3c2&quot;],&quot;si&quot;:&quot;I pezzi bianchi hanno sbarrato la strada al loro stesso alfiere.&quot;,&quot;id&quot;:&quot;sc36-55&quot;}\"></div>",
      "nr": 1,
      "sv": "Il re in b2 controlla c2 e c1. L’alfiere campochiaro può fermare il pedone solo in c2, ma la diagonale b1–h7 è chiusa dal re bianco in d3 e la diagonale a4–d1 dal pedone bianco in a4. Se il Nero prendesse subito in a4 perderebbe il pedone c.",
      "t": "Il pedone in c3 è a due passi da c1. Tocca al Nero, che ha una sola mossa vincente.",
      "tag": "Lichess Vwdm9"
     },
     {
      "l": 3,
      "s": "1.&nbsp;Rg6 Ac2+ 2.&nbsp;Rg7",
      "tito": "Una casa per due compiti",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/5P2/4k2K/7P/1b6/8/8 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;h5g6&quot;,&quot;b3c2&quot;,&quot;g6g7&quot;],&quot;si&quot;:&quot;Il re ha tolto all’alfiere le sue due case migliori.&quot;,&quot;id&quot;:&quot;sc36-56&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere deve controllare f7 e h7. Può farlo solo da g6 e da g8. Il re bianco va in g6 e, dopo lo scacco, in g7, da dove sorveglia entrambe le case. I pedoni avanzano senza ostacoli.",
      "t": "L’alfiere ha bisogno di una casa precisa per fermare i due pedoni. Trovala prima tu.",
      "tag": "Lichess ypwei"
     },
     {
      "l": 3,
      "s": "1…&nbsp;h5 2.&nbsp;Rg5 h4 3.&nbsp;Rxg6 h3 4.&nbsp;Rxf5 h2",
      "tito": "Lasciar prendere",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/5Kpp/5p2/5P2/3N2k1/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;h6h5&quot;,&quot;f6g5&quot;,&quot;h5h4&quot;,&quot;g5g6&quot;,&quot;h4h3&quot;,&quot;g6f5&quot;,&quot;h3h2&quot;],&quot;si&quot;:&quot;Il pedone h ha fatto tre passi mentre il re bianco ne catturava due.&quot;,&quot;id&quot;:&quot;sc36-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Il re nero in g3 controlla f2, g2, f3 e g4 e tiene lontano il cavallo. Il Nero può quindi cedere i pedoni g e f. Mentre il re bianco li cattura, il pedone h arriva in h2 e poi si promuove.",
      "t": "Il re bianco sta per catturare i pedoni neri. Tocca al Nero. Quali si possono lasciare?",
      "tag": "Lichess nGVz3"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: pezzi contro pedoni",
  "gruppi": [
   {
    "istr": "Venti problemi con un alfiere o un cavallo contro i pedoni, dal più facile al più difficile.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4k3/6p1/P1n1p1P1/4P2K/3P4/8/8 b - -&quot;,&quot;prima&quot;:&quot;c5d3&quot;,&quot;linea&quot;:[&quot;a5a6&quot;,&quot;e7d6&quot;,&quot;a6a7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone a è lontano dai pezzi neri. Al cavallo in d3 servirebbero troppi salti.&quot;,&quot;id&quot;:&quot;li-DmgUQ&quot;,&quot;tit&quot;:&quot;Lichess DmgUQ · difficoltà 400&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5k1p/3pp3/KP6/8/P7/8/7n b - -&quot;,&quot;prima&quot;:&quot;f7e7&quot;,&quot;linea&quot;:[&quot;b5b6&quot;,&quot;h1f2&quot;,&quot;b6b7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in h1 è nell’angolo opposto e il pedone b non trova ostacoli.&quot;,&quot;id&quot;:&quot;li-HQl1B&quot;,&quot;tit&quot;:&quot;Lichess HQl1B · difficoltà 455&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/7K/p5P1/3k4/2p3P1/B7/8 w - -&quot;,&quot;prima&quot;:&quot;g5g6&quot;,&quot;linea&quot;:[&quot;c3c2&quot;,&quot;g6g7&quot;,&quot;c2c1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere campochiaro non può fermare un pedone che si promuove in c1, una casa scura.&quot;,&quot;id&quot;:&quot;li-E7ISj&quot;,&quot;tit&quot;:&quot;Lichess E7ISj · difficoltà 485&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/5k2/5P2/p1N3K1/2P5/1b6/8 w - -&quot;,&quot;prima&quot;:&quot;c4b2&quot;,&quot;linea&quot;:[&quot;a4a3&quot;,&quot;b2d1&quot;,&quot;a3a2&quot;,&quot;d1e3&quot;,&quot;a2a1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo controlla a4 e poco altro. Il pedone di torre passa prima che riesca a voltarsi.&quot;,&quot;id&quot;:&quot;li-U0GzZ&quot;,&quot;tit&quot;:&quot;Lichess U0GzZ · difficoltà 492&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7b/5K2/4Pp2/5Pk1/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;g4f4&quot;,&quot;linea&quot;:[&quot;e5e6&quot;,&quot;f4g3&quot;,&quot;e6e7&quot;,&quot;f5f4&quot;,&quot;e7e8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone nero in f5 chiude la diagonale del suo stesso alfiere. Il pedone e corre senza essere visto.&quot;,&quot;id&quot;:&quot;li-bTt7I&quot;,&quot;tit&quot;:&quot;Lichess bTt7I · difficoltà 510&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/2K3P1/2p2N2/8/3k2r1/8 w - -&quot;,&quot;prima&quot;:&quot;f4g2&quot;,&quot;linea&quot;:[&quot;c4c3&quot;,&quot;g2f4&quot;,&quot;c3c2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re nero protegge c2 e c1, e il cavallo non arriva a controllarle.&quot;,&quot;id&quot;:&quot;li-WHYDP&quot;,&quot;tit&quot;:&quot;Lichess WHYDP · difficoltà 516&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5N2/K7/Pp6/1p5p/1P4k1/8/8 w - -&quot;,&quot;prima&quot;:&quot;a6b5&quot;,&quot;linea&quot;:[&quot;h4h3&quot;,&quot;f7e5&quot;,&quot;h3h2&quot;,&quot;a5a6&quot;,&quot;h2h1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone nero è più veloce e il cavallo, tornando indietro, non trova la casa giusta.&quot;,&quot;id&quot;:&quot;li-Sj88U&quot;,&quot;tit&quot;:&quot;Lichess Sj88U · difficoltà 566&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4n1K1/4kp2/7P/8/8/5P2/8 b - -&quot;,&quot;prima&quot;:&quot;f6f5&quot;,&quot;linea&quot;:[&quot;h5h6&quot;,&quot;f5f4&quot;,&quot;h6h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re in g7 toglie al cavallo le case da cui controllerebbe h8.&quot;,&quot;id&quot;:&quot;li-XlZAi&quot;,&quot;tit&quot;:&quot;Lichess XlZAi · difficoltà 573&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3K4/4p2p/5p2/5Pk1/8/3B4 w - -&quot;,&quot;prima&quot;:&quot;d6e5&quot;,&quot;linea&quot;:[&quot;h5h4&quot;,&quot;d1c2&quot;,&quot;h4h3&quot;,&quot;c2f5&quot;,&quot;h3h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone h corre verso h1. L’alfiere arriva sulla diagonale, ma il re nero protegge g2 e h2.&quot;,&quot;id&quot;:&quot;li-HfCo6&quot;,&quot;tit&quot;:&quot;Lichess HfCo6 · difficoltà 584&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1k5p/4K3/6PP/8/6b1/8/8 b - -&quot;,&quot;prima&quot;:&quot;g3h4&quot;,&quot;linea&quot;:[&quot;g5g6&quot;,&quot;h7g6&quot;,&quot;h5g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Offrendo il pedone g il Bianco fa sparire il pedone h7 e il suo nuovo pedone passato non si ferma più.&quot;,&quot;id&quot;:&quot;li-otPxO&quot;,&quot;tit&quot;:&quot;Lichess otPxO · difficoltà 637&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/K5p1/PPk5/2n2p2/8/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;f5f4&quot;,&quot;linea&quot;:[&quot;b6b7&quot;,&quot;c5d7&quot;,&quot;b7b8q&quot;,&quot;d7b8&quot;,&quot;a7b8&quot;,&quot;c6c5&quot;,&quot;a6a7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo si sacrifica per il primo pedone, ma ne resta un altro, e il re bianco è davanti a tutti.&quot;,&quot;id&quot;:&quot;li-DCCJn&quot;,&quot;tit&quot;:&quot;Lichess DCCJn · difficoltà 732&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/p7/5PP1/4K2p/6k1/2N5 w - -&quot;,&quot;prima&quot;:&quot;g4g5&quot;,&quot;linea&quot;:[&quot;h3h2&quot;,&quot;c1d3&quot;,&quot;h2h1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Con il re in g2 il pedone in h3 è già protetto lungo tutta la strada.&quot;,&quot;id&quot;:&quot;li-C3o7R&quot;,&quot;tit&quot;:&quot;Lichess C3o7R · difficoltà 758&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6N1/8/8/8/2p5/2k5/1p6/2K5 w - -&quot;,&quot;prima&quot;:&quot;c1b1&quot;,&quot;linea&quot;:[&quot;c3b3&quot;,&quot;g8f6&quot;,&quot;c4c3&quot;,&quot;f6e4&quot;,&quot;c3c2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone in b2 imprigiona il re bianco. Il cavallo non arriva in tempo a controllare c2.&quot;,&quot;id&quot;:&quot;li-S8SFh&quot;,&quot;tit&quot;:&quot;Lichess S8SFh · difficoltà 899&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6pk/6p1/8/1P6/P6P/6P1/3n2K1 b - -&quot;,&quot;prima&quot;:&quot;h7g8&quot;,&quot;linea&quot;:[&quot;b4b5&quot;,&quot;d1c3&quot;,&quot;b5b6&quot;,&quot;c3d5&quot;,&quot;b6b7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone b avanza anche se il cavallo lo insegue. Ogni salto arriva un tempo dopo.&quot;,&quot;id&quot;:&quot;li-7tCL4&quot;,&quot;tit&quot;:&quot;Lichess 7tCL4 · difficoltà 915&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/1Pk5/5ppp/2N5/6K1/8 w - -&quot;,&quot;prima&quot;:&quot;c3e2&quot;,&quot;linea&quot;:[&quot;f4f3&quot;,&quot;g2f2&quot;,&quot;f3e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo scacco del pedone è anche una forchetta. Il cavallo è attaccato e cade.&quot;,&quot;id&quot;:&quot;li-0iInn&quot;,&quot;tit&quot;:&quot;Lichess 0iInn · difficoltà 976&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1P6/2n5/2PK3p/5pk1/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;c6b8&quot;,&quot;linea&quot;:[&quot;c5c6&quot;,&quot;b8c6&quot;,&quot;d5c6&quot;,&quot;f4f3&quot;,&quot;b7b8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone c si sacrifica per portare via il cavallo da b8, la casa che teneva bloccata.&quot;,&quot;id&quot;:&quot;li-GnFsP&quot;,&quot;tit&quot;:&quot;Lichess GnFsP · difficoltà 1033&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/3N3p/1p4p1/1P4k1/3K4/8 w - -&quot;,&quot;prima&quot;:&quot;d5b4&quot;,&quot;linea&quot;:[&quot;h5h4&quot;,&quot;b4d3&quot;,&quot;h4h3&quot;,&quot;d2e3&quot;,&quot;h3h2&quot;,&quot;d3f2&quot;,&quot;g3g2&quot;,&quot;f2g4&quot;,&quot;h2h1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;I due pedoni si aiutano. Quando il cavallo ne cattura uno, l’altro si promuove.&quot;,&quot;id&quot;:&quot;li-BA0Ap&quot;,&quot;tit&quot;:&quot;Lichess BA0Ap · difficoltà 1098&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5Bk1/6P1/6K1/pp6/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;f7a2&quot;,&quot;linea&quot;:[&quot;b4b3&quot;,&quot;a2b1&quot;,&quot;a4a3&quot;,&quot;b1d3&quot;,&quot;a3a2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere corre da un pedone all’altro, ma i due pedoni affiancati passano su case che non riesce a controllare insieme.&quot;,&quot;id&quot;:&quot;li-R2DXN&quot;,&quot;tit&quot;:&quot;Lichess R2DXN · difficoltà 1272&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/n1p5/P3k3/1PP5/1K6/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;e6d7&quot;,&quot;linea&quot;:[&quot;b5b6&quot;,&quot;a7c6&quot;,&quot;b4b5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re si sposta con precisione per non finire in un doppio attacco del cavallo e tiene uniti i pedoni.&quot;,&quot;id&quot;:&quot;li-YjmGo&quot;,&quot;tit&quot;:&quot;Lichess YjmGo · difficoltà 1436&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1bK5/p3k3/5pB1/5P2/8/8 w - -&quot;,&quot;prima&quot;:&quot;c6b6&quot;,&quot;linea&quot;:[&quot;a5a4&quot;,&quot;g4h5&quot;,&quot;e5f6&quot;,&quot;h5e8&quot;,&quot;a4a3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone a parte da solo. L’alfiere cambia diagonale due volte e arriva tardi.&quot;,&quot;id&quot;:&quot;li-2hfEQ&quot;,&quot;tit&quot;:&quot;Lichess 2hfEQ · difficoltà 1818&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Guarda da quali case il pezzo potrebbe fermare il pedone e chi le controlla.&quot;},&quot;id&quot;:&quot;sc36-58&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
