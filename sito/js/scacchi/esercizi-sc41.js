/* SCACCHI, CAPITOLO 41 — testi originali. File generato da SCACCHI/generatori/cap41.py: non modificare a mano. */
LIBRO.capitoli.sc41.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "In f2",
     "tito": "Chi arriva prima?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;8/8/8/KP3p2/8/4k3/8/8 w - -&quot;,&quot;sol&quot;:[&quot;f2&quot;],&quot;si&quot;:&quot;Tre mosse per parte. La donna bianca è appena nata e il pedone nero è già in settima.&quot;,&quot;per&quot;:{&quot;f3&quot;:&quot;Qui il pedone è arrivato dopo due mosse. Il Nero ne gioca una terza in risposta alla promozione.&quot;,&quot;f1&quot;:&quot;Per arrivare in f1 gli servono quattro mosse, e ne ha giocate soltanto tre.&quot;,&quot;f4&quot;:&quot;Questa è solo la prima delle tre mosse del pedone nero.&quot;},&quot;aiuto&quot;:&quot;Conta tre mosse bianche e tre mosse nere.&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;b5&quot;,&quot;b8&quot;],[&quot;f5&quot;,&quot;f2&quot;,1]]},&quot;id&quot;:&quot;sc41-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone bianco in b5 promuove in tre mosse, b6, b7 e b8. In tre mosse il pedone nero va da f5 a f2. Il Bianco ha una donna, il Nero un pedone a un passo dalla promozione.",
     "t": "Tocca al Bianco e tutti e due i pedoni corrono. Tocca la casa in cui sarà il pedone nero quando il Bianco avrà promosso e il Nero avrà risposto."
    },
    {
     "l": 1,
     "s": "d1",
     "tito": "La casa da sorvegliare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6Q1/7K/8/8/8/2k5/3p4/8 w - -&quot;,&quot;sol&quot;:[&quot;d1&quot;],&quot;si&quot;:&quot;È la casa che la donna bianca deve controllare o far occupare dal re nero.&quot;,&quot;aiuto&quot;:&quot;Il pedone nero scende lungo la sua colonna.&quot;,&quot;id&quot;:&quot;sc41-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Un pedone nero si promuove sulla prima traversa. Il pedone in d2 avanza in d1.",
     "t": "Tocca la casa in cui il pedone nero vuole promuovere."
    },
    {
     "l": 2,
     "s": "Cinque mosse, per esempio g6, f5, e4, e3 e d2.",
     "tito": "Quanto manca al re?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;caccia&quot;,&quot;fen&quot;:&quot;8/7K/8/8/8/8/3p4/8 w - -&quot;,&quot;si&quot;:&quot;Quattro mosse per avvicinarsi e una per catturare. Al pedone, invece, basta una mossa.&quot;,&quot;id&quot;:&quot;sc41-3&quot;,&quot;min&quot;:5}\"></div>",
     "nr": 1,
     "sv": "In diagonale il re guadagna insieme una colonna e una traversa. Da h7 arriva accanto al pedone in quattro mosse e lo cattura alla quinta. Nella partita vera il Nero ha bisogno di una mossa sola per promuovere, quindi il Bianco deve procurarsi tutti gli altri tempi con la donna.",
     "t": "Togliamo per un momento gli altri pezzi. Il pedone resta fermo. Porta il re bianco a catturarlo con il minor numero di mosse."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Con pochi pezzi sulla scacchiera la donna controlla più case.&quot;,1,&quot;Non trova ostacoli lungo le sue linee.&quot;],[&quot;Una donna può catturare un pedone protetto dal re senza conseguenze.&quot;,0,&quot;Il re riprende, e la donna è perduta.&quot;],[&quot;In una corsa conta chi ha il tratto.&quot;,1,&quot;Spesso il vantaggio è di un tempo solo.&quot;],[&quot;Un pedone nero in settima si trova sulla settima traversa.&quot;,0,&quot;Per il Nero la «settima» è la traversa 2, l’ultima prima della promozione.&quot;]],&quot;id&quot;:&quot;sc41-4&quot;}\"></div>",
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
     "s": "2.&nbsp;Df2 (anche Dg2 e Dh2)",
     "tito": "Il pedone inchiodato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/7K/8/8/8/6Q1/2kp4/8 w - - 2 2&quot;,&quot;sol&quot;:[&quot;g3f2&quot;,&quot;g3g2&quot;,&quot;g3h2&quot;],&quot;si&quot;:&quot;Finché il re resta sulla seconda traversa, il pedone non può muoversi.&quot;,&quot;no&quot;:{&quot;g3g6&quot;:&quot;Questo è uno scacco. Anche gli scacchi sono utili, ma qui cerchiamo un’inchiodatura.&quot;,&quot;g3d3&quot;:&quot;La casa d3 è accanto al re nero, che cattura la donna.&quot;},&quot;altro&quot;:&quot;Il re nero e il pedone sono sulla seconda traversa. Da dove la donna li vede tutti e due in fila?&quot;,&quot;id&quot;:&quot;sc41-5&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si mette sulla seconda traversa, sulla stessa linea del re nero e con il pedone in mezzo. Se il pedone avanzasse, il re resterebbe sotto scacco. Dalle tre case f2, g2 e h2 l’effetto è lo stesso.",
     "t": "Il Nero minaccia di promuovere. Fermalo inchiodando il pedone al suo re."
    },
    {
     "l": 1,
     "s": "7.&nbsp;Dc3+",
     "tito": "L’ultimo gradino",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/7K/8/8/8/3Q4/1k1p4/8 b - - 11 6&quot;,&quot;prima&quot;:&quot;b2c1&quot;,&quot;sol&quot;:[&quot;d3c3&quot;],&quot;si&quot;:&quot;Dopo Rd1 il pedone è fermo, e il re bianco può avanzare.&quot;,&quot;no&quot;:{&quot;d3c4&quot;:&quot;Il re torna in b2 e la scala ricomincia da un gradino più in alto.&quot;,&quot;d3a3&quot;:&quot;La donna si allontana dal pedone e la manovra si allunga.&quot;,&quot;d3e3&quot;:&quot;Il pedone è inchiodato, ma il re nero può uscire in c2. C’è uno scacco più preciso.&quot;},&quot;altro&quot;:&quot;Serve uno scacco che lasci al re soltanto d1 o la rinuncia al pedone.&quot;,&quot;id&quot;:&quot;sc41-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in c3 lascia al re due case. In b1 perde il pedone, in d1 lo blocca. In tutti e due i casi il Bianco è soddisfatto. Poi si avvicina il re.",
     "t": "Costringi il re nero a bloccare il pedone o ad abbandonarlo."
    },
    {
     "l": 2,
     "s": "Con il re nero in d1",
     "tito": "Quando si può muovere il re?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;8/7K/8/2Q5/8/8/3p4/8 w - -&quot;,&quot;pezzo&quot;:&quot;bK&quot;,&quot;sol&quot;:[&quot;d1&quot;],&quot;si&quot;:&quot;Il pedone è bloccato dal suo stesso re e non minaccia nulla.&quot;,&quot;no&quot;:{&quot;e2&quot;:&quot;Da qui il re protegge il pedone e lascia libera d1. Se il re bianco perde un tempo, il Nero promuove.&quot;,&quot;e1&quot;:&quot;Il re è accanto al pedone, ma la casa d1 è libera e il Nero minaccia di promuovere.&quot;,&quot;c2&quot;:&quot;Il re è sotto scacco, ma appena si sposta il pedone torna libero di avanzare.&quot;,&quot;c1&quot;:&quot;Il re è sotto scacco e non è davanti al pedone.&quot;},&quot;altro&quot;:&quot;Quale casa deve attraversare il pedone per promuovere?&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;h7&quot;,&quot;g6&quot;]]},&quot;id&quot;:&quot;sc41-7&quot;}\"></div>",
     "nr": 1,
     "sv": "In d1 il re nero sta davanti al suo pedone e non dà il tempo di promuovere a nessuno. Il Bianco può usare la mossa per avvicinare il re.",
     "t": "La donna bianca è in c5 e il pedone nero in d2. Metti il re nero nella casa in cui blocca il suo stesso pedone, regalando al Bianco una mossa libera per il re."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Df3",
     "tito": "Un tuffo a sinistra",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5Q2/8/3K4/8/8/8/4p3/3k4 w - -&quot;,&quot;sol&quot;:[&quot;f8f3&quot;],&quot;si&quot;:&quot;Il pedone è inchiodato in diagonale.&quot;,&quot;altro&quot;:&quot;Il re nero è in d1. Da quale casa la donna inchioda il pedone?&quot;,&quot;id&quot;:&quot;sc41-8&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna inchioda il pedone lungo la diagonale h5–d1 e ne prepara la cattura. Tutte le altre mosse lasciano promuovere il Nero e non vincono.",
     "t": "Il pedone è in e2 e il re nero in d1. Una sola mossa vince."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Dg7",
     "tito": "Il pedone di cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/5K2/1p4Q1/k7 w - -&quot;,&quot;sol&quot;:[&quot;g2g7&quot;],&quot;si&quot;:&quot;La lunga diagonale inchioda il pedone al re.&quot;,&quot;altro&quot;:&quot;Il pedone e il re nero sono sulla stessa diagonale.&quot;,&quot;id&quot;:&quot;sc41-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in b2 è fra la donna e il re, sulla diagonale h8–a1. L’inchiodatura lo tiene fermo, e il re bianco è già in cammino.",
     "t": "Il re nero si è nascosto nell’angolo, dietro il pedone. C’è una sola mossa vincente."
    },
    {
     "l": 3,
     "s": "1.&nbsp;Rd1",
     "tito": "Il re in prima fila",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/4Q3/8/3k4/3p4/4K3 w - -&quot;,&quot;sol&quot;:[&quot;e1d1&quot;],&quot;si&quot;:&quot;Il re davanti al pedone è il blocco migliore. Ora la donna è libera.&quot;,&quot;altro&quot;:&quot;Il re deve uscire dallo scacco. In quale casa è più utile?&quot;,&quot;id&quot;:&quot;sc41-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re blocca il pedone di persona. In d1 non dà fastidio alla donna, e il Nero non può scacciarlo. Con qualunque altra mossa il pedone si salva o si promuove.",
     "t": "Questa volta il re bianco è vicino, ma il pedone gli dà scacco. Qual è l’unica risposta che vince?"
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 1,
     "s": "I pedoni sulle colonne b, d, e, g",
     "tito": "Patta o vittoria?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;b2&quot;,&quot;d2&quot;,&quot;e2&quot;,&quot;g2&quot;],&quot;si&quot;:&quot;Restano fuori le colonne a, c, f, h, quelle dello stallo.&quot;,&quot;aiuto&quot;:&quot;Sono quattro. Le due centrali e altre due.&quot;,&quot;id&quot;:&quot;sc41-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Contro i pedoni centrali e di cavallo il metodo della scala funziona. Contro quelli di torre e di alfiere c’è lo stallo.",
     "t": "Il re bianco è lontano e il pedone nero, sostenuto dal suo re, è in settima. Tocca le case della traversa 2 in cui il pedone di solito <b>perde</b>."
    },
    {
     "l": 1,
     "s": "5…&nbsp;Ra1",
     "tito": "Dove va il re?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/7K/8/8/8/1Q6/2p5/1k6 b - - 9 5&quot;,&quot;sol&quot;:[&quot;b1a1&quot;],&quot;si&quot;:&quot;Se la donna prende in c2 è stallo.&quot;,&quot;no&quot;:{&quot;b1c1&quot;:&quot;Così blocchi il tuo pedone, e il re bianco comincia ad avvicinarsi.&quot;},&quot;id&quot;:&quot;sc41-12&quot;}\"></div>",
     "nr": 1,
     "sv": "In c1 il re bloccherebbe il pedone e darebbe al Bianco il tempo di avvicinarsi. Nell’angolo offre il pedone in cambio dello stallo.",
     "t": "Giochi con il Nero e sei sotto scacco. Salva la partita."
    },
    {
     "l": 2,
     "s": "g1, g2 e h2. È stallo.",
     "tito": "Una cattura da evitare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/2K5/8/8/5Q2/7k b - -&quot;,&quot;sol&quot;:[&quot;g1&quot;,&quot;g2&quot;,&quot;h2&quot;],&quot;si&quot;:&quot;Sono tutte e tre le sue case, e il re non è sotto scacco. È stallo, e la cattura è costata la vittoria.&quot;,&quot;aiuto&quot;:&quot;Il re in h1 ha soltanto tre case intorno.&quot;,&quot;id&quot;:&quot;sc41-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero in h1 non è sotto scacco, ma la donna in f2 controlla le tre case vicine. Il Nero non ha altri pezzi da muovere, quindi la partita è patta.",
     "t": "La donna bianca ha appena catturato in f2 il pedone di alfiere. Tocca tutte le case vicine al re nero in cui il re non può andare perché la donna le controlla."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Df1",
     "tito": "Subito in prima traversa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/3K4/8/8/2Q5/5k2/5p2/8 w - -&quot;,&quot;sol&quot;:[&quot;c4f1&quot;],&quot;si&quot;:&quot;La casa di promozione è occupata, e non c’è nessuno stallo.&quot;,&quot;altro&quot;:&quot;Come si può impedire al pedone di avanzare una volta per tutte?&quot;,&quot;id&quot;:&quot;sc41-14&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si mette davanti al pedone e lo blocca. Poi il re bianco si avvicina con calma, perché il re nero non può scacciare la donna. È una delle vittorie contate nella tabella.",
     "t": "Il pedone è sulla colonna f, ma il re nero è in f3 e non controlla abbastanza. Una sola mossa vince."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Contro il pedone di alfiere il re nero cerca di mettersi davanti al pedone.&quot;,0,&quot;Fa il contrario. Va nell’angolo e offre il pedone.&quot;],[&quot;Contro il pedone di torre il re davanti al pedone non ha mosse, se la donna è vicina.&quot;,1,&quot;Per questo il re bianco non può avvicinarsi.&quot;],[&quot;Lo stallo richiede che il re non sia sotto scacco.&quot;,1,&quot;Altrimenti sarebbe matto.&quot;],[&quot;Un pedone di cavallo in settima dà di solito la patta.&quot;,0,&quot;Il metodo della scala vince quasi sempre.&quot;]],&quot;id&quot;:&quot;sc41-15&quot;}\"></div>",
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
     "s": "1.&nbsp;Dxf2",
     "tito": "Adesso si può",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/p1K5/8/6Q1/5p2/7k w - -&quot;,&quot;sol&quot;:[&quot;g3f2&quot;],&quot;si&quot;:&quot;Non è stallo, perché il Nero può muovere il pedone a. In poche mosse arriverà il matto.&quot;,&quot;no&quot;:{&quot;c5b5&quot;:&quot;Il pedone in a5 è un alleato del Bianco. Se cade, torna il pericolo dello stallo.&quot;},&quot;altro&quot;:&quot;Senza il pedone in a5 la cattura in f2 sarebbe stallo. Che cosa cambia adesso?&quot;,&quot;id&quot;:&quot;sc41-16&quot;}\"></div>",
     "nr": 1,
     "sv": "È la cattura che nel paragrafo precedente dava lo stallo. Questa volta il Nero ha ancora il pedone a, che può avanzare, quindi deve muoverlo. Il re bianco si avvicina e la donna dà matto.",
     "t": "Il pedone in f2 sta per promuovere, il re nero è nell’angolo. Guarda bene tutti i pezzi e gioca la mossa migliore."
    },
    {
     "l": 1,
     "s": "1.&nbsp;Df2 b4 2.&nbsp;Df1#",
     "tito": "Matto in due",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1K6/1p6/8/6Q1/7p/7k w - -&quot;,&quot;linea&quot;:[&quot;g3f2&quot;,&quot;b5b4&quot;,&quot;f2f1&quot;],&quot;si&quot;:&quot;Il pedone b ha tolto lo stallo al Nero.&quot;,&quot;altro&quot;:&quot;Il re nero deve restare chiuso e il pedone b deve poter muovere.&quot;,&quot;id&quot;:&quot;sc41-17&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in f2 tiene chiuso il re e lascia al Nero la sola mossa di pedone.",
     "t": "La stessa posizione. Dai matto in due mosse."
    },
    {
     "l": 2,
     "s": "Il pedone in d6, spingendo e6.",
     "tito": "Quale pedone conviene lasciare?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/2K5/3p4/4P2p/8/8/6k1/8 w - -&quot;,&quot;sol&quot;:[&quot;e5e6&quot;],&quot;si&quot;:&quot;Il pedone d6 resta in vita e toglierà lo stallo al suo re.&quot;,&quot;no&quot;:{&quot;e5d6&quot;:&quot;Dopo la corsa resterebbe un pedone di torre contro la donna, con il tuo re lontano. È patta.&quot;},&quot;altro&quot;:&quot;Immagina la posizione alla fine della corsa.&quot;,&quot;id&quot;:&quot;sc41-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Se il Bianco lo cattura, resta donna contro pedone di torre con il re lontano. Se lo lascia vivere, il Nero non potrà mai essere in stallo.",
     "t": "Il pedone h nero correrà fino in h2. Scegli la mossa che conserva le possibilità di vittoria."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone che può muovere impedisce lo stallo.&quot;,1,&quot;Chi ha una mossa legale non è in stallo.&quot;],[&quot;Se il secondo pedone è bloccato, la difesa dello stallo sparisce lo stesso.&quot;,0,&quot;Un pedone bloccato non ha mosse, quindi lo stallo torna possibile.&quot;],[&quot;Il secondo pedone può essere pericoloso se è vicino alla promozione.&quot;,1,&quot;In quel caso il Bianco non ha il tempo per il matto.&quot;],[&quot;Contro un pedone centrale conviene lasciare vivi gli altri pedoni neri.&quot;,0,&quot;Lì lo stallo non c’è, e un pedone in più può soltanto dare fastidio.&quot;]],&quot;id&quot;:&quot;sc41-19&quot;}\"></div>",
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
     "s": "a5, b5, c5 oppure d5",
     "tito": "Dentro o fuori?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/p7/1k6 w - -&quot;,&quot;pezzo&quot;:&quot;wK&quot;,&quot;sol&quot;:[&quot;a5&quot;,&quot;b5&quot;,&quot;c5&quot;,&quot;d5&quot;],&quot;si&quot;:&quot;Da qui il re arriva in tempo in b3 oppure in d3.&quot;,&quot;no&quot;:{&quot;e5&quot;:&quot;Per un passo soltanto. Sulla colonna e la zona arriva fino alla quarta traversa.&quot;,&quot;f5&quot;:&quot;Troppo lontano. Il re non arriva in tempo né in b3 né in d3.&quot;,&quot;g5&quot;:&quot;Troppo lontano. Il re non arriva in tempo né in b3 né in d3.&quot;,&quot;h5&quot;:&quot;Troppo lontano. Il re non arriva in tempo né in b3 né in d3.&quot;},&quot;altro&quot;:&quot;La casa deve essere sulla quinta traversa e non troppo lontana da b3 e da d3.&quot;,&quot;dopo&quot;:{&quot;b&quot;:[&quot;a5&quot;,&quot;b5&quot;,&quot;c5&quot;,&quot;d5&quot;]},&quot;id&quot;:&quot;sc41-20&quot;}\"></div>",
     "nr": 1,
     "sv": "La zona comprende le colonne da a a d fino alla quinta traversa, e la colonna e fino alla quarta. In quinta traversa le case buone sono dunque quattro.",
     "t": "Tocca al Bianco, che ha anche una donna in un punto qualunque. Metti il re bianco sulla <b>quinta traversa</b>, in una casa da cui la vittoria è sicura."
    },
    {
     "l": 1,
     "s": "2.&nbsp;Rb3",
     "tito": "La mossa che sembra un errore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/8/2K5/8/7Q/qk6 w - - 0 2&quot;,&quot;sol&quot;:[&quot;c4b3&quot;],&quot;si&quot;:&quot;Il re nero è chiuso nella rete.&quot;,&quot;altro&quot;:&quot;Il re può controllare in un colpo solo a2, b2 e c2.&quot;,&quot;id&quot;:&quot;sc41-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Nessuno scacco è altrettanto forte. Il re in b3 prepara il matto in a2, in b2 e in c2, e la donna nera non può coprirli tutti.",
     "t": "Il Nero ha appena promosso. C’è una sola mossa vincente."
    },
    {
     "l": 2,
     "s": "Dc2+, Da2+ oppure Dh1+. Per esempio 3.&nbsp;Dc2+ Ra1 4.&nbsp;Da2#",
     "tito": "Tre strade per il matto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/1K6/7Q/qk6 b - - 1 2&quot;,&quot;prima&quot;:&quot;a1g7&quot;,&quot;sol&quot;:[&quot;h2c2&quot;,&quot;h2a2&quot;,&quot;h2h1&quot;],&quot;si&quot;:&quot;Il re bianco in b3 sostiene tutte e tre le manovre.&quot;,&quot;altro&quot;:&quot;Comincia con uno scacco che lasci al re pochissime case.&quot;,&quot;id&quot;:&quot;sc41-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Da ognuna delle tre case la donna dà scacco e il re nero, chiuso da quello in b3, riceve matto alla mossa successiva. La donna nera in g7 non arriva in tempo.",
     "t": "La donna nera è scappata in g7. Trova uno scacco che porta al matto alla mossa dopo. Ce ne sono tre, ne basta uno."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Re5",
     "tito": "Il tempo dell’angolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/7Q/3K4/8/8/8/7p/7k w - -&quot;,&quot;sol&quot;:[&quot;d6e5&quot;],&quot;si&quot;:&quot;Da e5 il re arriva in tempo in g3 o in e3.&quot;,&quot;altro&quot;:&quot;Non serve uno scacco. Il Nero non minaccia ancora di promuovere.&quot;,&quot;id&quot;:&quot;sc41-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero è già in h1, quindi deve ancora perdere una mossa per liberare il pedone. Il re bianco ne approfitta per entrare nella zona, che contro il pedone h è quella speculare.",
     "t": "Il pedone è sulla colonna h. Una sola mossa vince."
    },
    {
     "l": 3,
     "s": "1.&nbsp;Ra1",
     "tito": "Dove si nasconde il re?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/4Q3/8/8/8/1k6/p7/1K6 w - -&quot;,&quot;sol&quot;:[&quot;b1a1&quot;],&quot;si&quot;:&quot;In a1 il re blocca il pedone per sempre.&quot;,&quot;no&quot;:{&quot;b1c1&quot;:&quot;Il pedone si promuove con scacco.&quot;},&quot;altro&quot;:&quot;Quale casa ferma il pedone e toglie il re dallo scacco?&quot;,&quot;id&quot;:&quot;sc41-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco si mette davanti al pedone e lo ferma. Ora la donna può dare scacco liberamente, senza temere la promozione.",
     "t": "Il pedone dà scacco al re bianco. Una sola risposta vince."
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "In g1",
     "tito": "Dove mettere il re nero?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;8/8/2K5/8/8/8/5p2/8 w - -&quot;,&quot;pezzo&quot;:&quot;bK&quot;,&quot;sol&quot;:[&quot;g1&quot;],&quot;si&quot;:&quot;Da g1 il re raggiunge l’angolo h1, dove c’è lo stallo.&quot;,&quot;no&quot;:{&quot;e1&quot;:&quot;È il lato del centro. Da qui l’angolo è lontano e lo stallo non arriva.&quot;,&quot;f1&quot;:&quot;Il re si mette davanti al proprio pedone e regala tempo al Bianco.&quot;,&quot;h1&quot;:&quot;È già nell’angolo, ma non è accanto al pedone e non lo protegge.&quot;},&quot;altro&quot;:&quot;Quale casa della prima traversa è fra il pedone e l’angolo più vicino?&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;g1&quot;,&quot;h1&quot;]]},&quot;id&quot;:&quot;sc41-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone è in f2. L’angolo più vicino è h1, quindi il re nero deve stare in g1, da dove può raggiungere h1 e lo stallo.",
     "t": "Il Nero deve difendersi contro la donna bianca, che entrerà in gioco fra poco. Metti il re nero sulla <b>prima traversa</b>, accanto al pedone, dalla parte che gli dà le migliori possibilità di patta."
    },
    {
     "l": 1,
     "s": "2.&nbsp;Da2#",
     "tito": "Il matto accanto al pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/1K6/2p4Q/1k6 b - - 1 1&quot;,&quot;prima&quot;:&quot;c2c1q&quot;,&quot;sol&quot;:[&quot;h2a2&quot;],&quot;si&quot;:&quot;La donna nera ha chiuso l’uscita al suo re.&quot;,&quot;altro&quot;:&quot;La donna deve finire accanto al re nero, protetta dal proprio re.&quot;,&quot;id&quot;:&quot;sc41-26&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa a2 è controllata dal re bianco, e in c1 c’è la donna nera.",
     "t": "Il Nero promuove. Rispondi con il matto."
    },
    {
     "l": 2,
     "s": "f4, g4, h4",
     "tito": "La zona speculare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/5p2/6k1 w - -&quot;,&quot;sol&quot;:[&quot;f4&quot;,&quot;g4&quot;,&quot;h4&quot;],&quot;si&quot;:&quot;La zona è la stessa, vista allo specchio.&quot;,&quot;aiuto&quot;:&quot;La colonna a diventa la h, la b diventa la g, la c diventa la f.&quot;,&quot;id&quot;:&quot;sc41-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Contro il pedone c2 le case della quarta traversa sono a4, b4 e c4. Con il pedone in f2 si specchia tutto, e diventano h4, g4 e f4.",
     "t": "Il pedone questa volta è in f2 e il re nero in g1. Tocca le case della <b>quarta traversa</b> che fanno parte della zona vincente."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Rd3",
     "tito": "Lasciarlo passare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/1Q6/8/2K5/8/5p2/6k1 w - -&quot;,&quot;sol&quot;:[&quot;c4d3&quot;],&quot;si&quot;:&quot;Il re entra nella zona mentre il pedone è fermo.&quot;,&quot;altro&quot;:&quot;Il pedone per ora non può muoversi. Usa il tempo che hai.&quot;,&quot;id&quot;:&quot;sc41-28&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone è inchiodato dalla donna lungo la diagonale a7–g1, e il re sfrutta il tempo per avvicinarsi. Le altre mosse permettono al Nero di pareggiare.",
     "t": "La donna inchioda già il pedone. Qual è l’unica mossa che vince?"
    },
    {
     "l": 3,
     "s": "1.&nbsp;Re3",
     "tito": "Due compiti in una mossa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/5Q2/4K3/8/2p5/1k6 w - -&quot;,&quot;sol&quot;:[&quot;e4e3&quot;],&quot;si&quot;:&quot;La casa e3 è nella zona, e la diagonale della donna resta libera.&quot;,&quot;no&quot;:{&quot;e4d3&quot;:&quot;Il re copre ancora la diagonale della donna, e il pedone può promuovere.&quot;},&quot;altro&quot;:&quot;Ricorda la figura della zona e apri la diagonale alla donna.&quot;,&quot;id&quot;:&quot;sc41-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re in e4 copre la sua donna. Spostandosi apre la diagonale h7–b1, e il pedone resta inchiodato al re. In più, e3 è una casa della zona vincente. In d3 il re coprirebbe ancora la donna, in d4 sarebbe fuori dalla zona.",
     "t": "Il re bianco copre la diagonale della sua donna. Può spostarsi in più modi, ma solo uno vince."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La zona contro il pedone di alfiere è più piccola di quella contro il pedone di torre.&quot;,1,&quot;Undici case contro diciotto.&quot;],[&quot;Se il pedone si promuove, il finale è sempre patta.&quot;,0,&quot;Il re nero può essere in una rete di matto.&quot;],[&quot;Con il re nero in d1 e il pedone in c2 lo stallo non aiuta.&quot;,1,&quot;L’angolo è dall’altra parte.&quot;],[&quot;La donna deve sempre dare scacco.&quot;,0,&quot;Spesso è più forte una mossa di re.&quot;]],&quot;id&quot;:&quot;sc41-30&quot;}\"></div>",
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
     "s": "1.&nbsp;Dd5",
     "tito": "L’inchiodatura giusta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;K7/8/8/8/8/5p2/6k1/3Q4 w - -&quot;,&quot;sol&quot;:[&quot;d1d5&quot;],&quot;si&quot;:&quot;Il pedone è fermo finché il re resta in g2.&quot;,&quot;altro&quot;:&quot;Il pedone e il re nero sono sulla stessa diagonale.&quot;,&quot;id&quot;:&quot;sc41-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulla diagonale a8–h1 la donna inchioda il pedone al re. Ogni altra mossa gli permette di arrivare in f2.",
     "t": "Il pedone in f3 vuole avanzare. Fermalo con l’unica mossa che vince."
    },
    {
     "l": 2,
     "s": "3.&nbsp;Dh1",
     "tito": "Da lontano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/KQ6/8/8/8/5pk1/8/8 b - - 3 2&quot;,&quot;prima&quot;:&quot;f3f2&quot;,&quot;sol&quot;:[&quot;b7h1&quot;],&quot;si&quot;:&quot;La casa di promozione è sorvegliata.&quot;,&quot;altro&quot;:&quot;Da quale casa la donna controlla f1 senza essere attaccata?&quot;,&quot;id&quot;:&quot;sc41-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Da h1 la donna controlla f1 e il re nero in g3 non può attaccarla. Dopo Rf4 o Rg4 il Bianco ha tempo per il suo re.",
     "t": "Il pedone è arrivato in settima. Una sola mossa vince."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Dh8",
     "tito": "La grande diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4K3/8/8/8/8/2p4Q/1k6/8 w - -&quot;,&quot;sol&quot;:[&quot;h3h8&quot;],&quot;si&quot;:&quot;Il pedone e il re sono sulla diagonale h8–a1.&quot;,&quot;altro&quot;:&quot;Cerca un’inchiodatura da lontano.&quot;,&quot;id&quot;:&quot;sc41-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla diagonale h8–a1 la donna inchioda il pedone c3 al re in b2. Gli altri tentativi permettono c2.",
     "t": "Il pedone in c3 è pronto ad avanzare. Trova l’unica mossa vincente."
    },
    {
     "l": 2,
     "s": "Una mossa tranquilla del re, per esempio Rc3.",
     "tito": "Una mossa qualunque?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/8/6Q1/7p/1K5k/8 w - -&quot;,&quot;sol&quot;:[&quot;b2a1&quot;,&quot;b2a2&quot;,&quot;b2a3&quot;,&quot;b2b1&quot;,&quot;b2b3&quot;,&quot;b2c1&quot;,&quot;b2c2&quot;,&quot;b2c3&quot;],&quot;si&quot;:&quot;Il Nero deve giocare Rh1 e perde il pedone.&quot;,&quot;no&quot;:{&quot;g4h3&quot;:&quot;Il re nero riprende, e resta re contro re.&quot;,&quot;g4f4&quot;:&quot;Lo scacco lascia al re la casa g2, e il Bianco deve ricominciare.&quot;},&quot;altro&quot;:&quot;La donna sta già bene dov’è. Quale altro pezzo può muoversi?&quot;,&quot;id&quot;:&quot;sc41-34&quot;}\"></div>",
     "nr": 1,
     "sv": "La posizione è già di Zugzwang. Basta passare il tratto senza cambiare niente. Una mossa di donna, invece, la toglierebbe dalla casa ideale e allungherebbe il lavoro.",
     "t": "La stessa posizione dello Zugzwang, ma tocca al Bianco. Restituisci il tratto al Nero senza togliere la donna dalla sua casa."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Contro un pedone di alfiere in sesta la donna vince quasi sempre.&quot;,1,&quot;Anche con il re lontano.&quot;],[&quot;Contro un pedone centrale bisogna fermarlo in sesta, altrimenti è patta.&quot;,0,&quot;Contro un pedone centrale si vince anche in settima.&quot;],[&quot;Una donna sulla casa di promozione blocca il pedone.&quot;,1,&quot;Un pedone non cattura in avanti.&quot;],[&quot;In uno Zugzwang la donna minaccia sempre matto.&quot;,0,&quot;Non serve una minaccia. È l’obbligo di muovere che danneggia il Nero.&quot;]],&quot;id&quot;:&quot;sc41-35&quot;}\"></div>",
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
     "s": "4.&nbsp;Cfd2 (anche Cbd2, Cc3, Dc2 e Dd3)",
     "tito": "Un cavallo da attaccare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pppp1ppp/4p3/8/2PPn3/5N2/PP2PPPP/RNBQKB1R w KQkq - 2 4&quot;,&quot;sol&quot;:[&quot;f3d2&quot;,&quot;b1d2&quot;,&quot;b1c3&quot;,&quot;d1c2&quot;,&quot;d1d3&quot;],&quot;si&quot;:&quot;Il cavallo in e4 è attaccato, e il Nero deve ancora occuparsi di lui invece di sviluppare gli altri pezzi.&quot;,&quot;altro&quot;:&quot;Quale cavallo o quale donna può puntare alla casa e4?&quot;,&quot;id&quot;:&quot;sc41-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha mosso due volte lo stesso pezzo e ha gli altri ancora fermi. Attaccandolo il Bianco lo costringe a cambiarsi o a chiedere nuove mosse in sua difesa. Alekhine scelse Cfd2, ma ogni mossa che attacca e4 con un pezzo segue la stessa idea.",
     "t": "Marshall ha giocato 3… Ce4, muovendo due volte lo stesso cavallo. Approfittane attaccandolo con un pezzo."
    },
    {
     "l": 2,
     "s": "19.&nbsp;Df4",
     "tito": "La mossa di Alekhine",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq2k1/pp1n2pp/8/2ppP3/2P1P3/P1N5/1P1QB1PP/5RK1 b - - 0 18&quot;,&quot;prima&quot;:&quot;d5d4&quot;,&quot;sol&quot;:[&quot;d2f4&quot;],&quot;si&quot;:&quot;La colonna f vale più del cavallo.&quot;,&quot;altro&quot;:&quot;Quale linea aperta porta verso il re nero?&quot;,&quot;id&quot;:&quot;sc41-37&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si mette davanti alla torre sulla colonna f e minaccia f7. Se il Nero cattura il cavallo, lo scacco in f7 è decisivo.",
     "t": "Il Nero attacca il cavallo in c3. Trova la mossa che lo ignora."
    },
    {
     "l": 2,
     "s": "22.&nbsp;De7",
     "tito": "Una donna troppo forte per cambiarla",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b3qk/pp1n1Qpp/8/2p1P3/2P1P3/P1P5/4B1PP/5RK1 w - - 1 22&quot;,&quot;sol&quot;:[&quot;f7e7&quot;],&quot;si&quot;:&quot;Si cambiano i pezzi passivi, non quelli attivi. Ora il cavallo in d7 è attaccato.&quot;,&quot;no&quot;:{&quot;f7g8&quot;:&quot;Con il cambio sparisce il pezzo più forte del Bianco, che resta con un cavallo in meno.&quot;},&quot;altro&quot;:&quot;La donna deve restare nel campo nero e attaccare il cavallo in d7.&quot;,&quot;id&quot;:&quot;sc41-38&quot;}\"></div>",
     "nr": 1,
     "sv": "In e7 la donna attacca il cavallo d7 e sorveglia l’ottava traversa. In g8 quella nera non ha quasi case. Un cambio toglierebbe al Bianco il pezzo migliore, e il Bianco ha un pezzo in meno.",
     "t": "La donna nera offre il cambio in g8. Trova la mossa con cui Alekhine lo rifiuta e tiene fermi i pezzi neri."
    },
    {
     "l": 2,
     "s": "24.&nbsp;Af7 Df8 25.&nbsp;Ag6+",
     "tito": "La casa f7",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b3qk/pp1nQ1p1/7p/2p1P2B/2P1P3/P1P5/6PP/5RK1 b - - 1 23&quot;,&quot;prima&quot;:&quot;h8h7&quot;,&quot;linea&quot;:[&quot;h5f7&quot;,&quot;g8f8&quot;,&quot;f7g6&quot;],&quot;si&quot;:&quot;Lo scacco scopre l’attacco alla donna in f8.&quot;,&quot;altro&quot;:&quot;Attacca la donna nera, poi cerca uno scacco.&quot;,&quot;id&quot;:&quot;sc41-39&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere attacca la donna, e quando questa si mette davanti a quella bianca arriva lo scacco in g6. Il re deve muoversi o catturare, e la donna in f8 resta indifesa contro quella in e7 e la torre.",
     "t": "Nella partita Marshall giocò 23… a5. Se il re fosse andato in h7, come avrebbe vinto la donna il Bianco?"
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "2.&nbsp;Dd5+",
     "tito": "Trova il controscacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/3P4/2K5/6k1/3Q4/6q1/8/8 b - - 1 1&quot;,&quot;prima&quot;:&quot;g3f3&quot;,&quot;sol&quot;:[&quot;d4d5&quot;],&quot;si&quot;:&quot;Il Nero deve cambiare le donne o perdere la sua.&quot;,&quot;altro&quot;:&quot;Quale casa è fra il tuo re e la donna nera?&quot;,&quot;id&quot;:&quot;sc41-40&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si mette fra il re e la donna nera, e nello stesso tempo dà scacco lungo la quinta traversa. Il cambio porta a un finale vinto.",
     "t": "Il Nero dà scacco. Rispondi con un controscacco."
    },
    {
     "l": 2,
     "s": "4.&nbsp;Rxc6 Rc3 5.&nbsp;e8=D",
     "tito": "Se il Nero cambia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4P3/1qQK4/8/8/8/1k6/8 b - - 4 3&quot;,&quot;prima&quot;:&quot;b6c6&quot;,&quot;linea&quot;:[&quot;d6c6&quot;,&quot;b2c3&quot;,&quot;e7e8q&quot;],&quot;si&quot;:&quot;Nessuno ferma il pedone. Lo scudo in c6 funziona perché il finale di pedoni è vinto.&quot;,&quot;altro&quot;:&quot;Prima riprendi la donna, poi pensa al pedone.&quot;,&quot;id&quot;:&quot;sc41-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re riprende la donna e il pedone resta a un passo da e8. Il re nero è lontanissimo e non può fare nulla. Per questo nella variante il Nero rifiuta il cambio.",
     "t": "Il Nero accetta il cambio delle donne. Dimostra che è un errore."
    },
    {
     "l": 2,
     "s": "64.&nbsp;f7 Dd4+ 65.&nbsp;Rg8 Dd8+ 66.&nbsp;f8=D",
     "tito": "Il re dietro il pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3q4/6KP/5P2/6P1/p7/2k5/8/8 b - -&quot;,&quot;prima&quot;:&quot;d8d7&quot;,&quot;linea&quot;:[&quot;f6f7&quot;,&quot;d7d4&quot;,&quot;g7g8&quot;,&quot;d4d8&quot;,&quot;f7f8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone si promuove e para lo scacco nello stesso momento.&quot;,&quot;id&quot;:&quot;sc41-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone avanza lasciando aperta la strada agli scacchi, ma il re ha un rifugio in g8. Dopo Dd8+ il pedone si promuove interponendosi.",
     "t": "Il Bianco ha un pedone a due passi dalla promozione. Non temere gli scacchi.",
     "tag": "Lichess HrKl4"
    },
    {
     "l": 3,
     "s": "60.&nbsp;Dd2+ Df4 61.&nbsp;Dxf4+",
     "tito": "Lo scacco che cambia tutto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1P6/3Q2kp/4p3/8/5qp1/8/6K1 b - -&quot;,&quot;prima&quot;:&quot;g6g5&quot;,&quot;linea&quot;:[&quot;d6d2&quot;,&quot;f3f4&quot;,&quot;d2f4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Cambiate le donne, il pedone b si promuove.&quot;,&quot;id&quot;:&quot;sc41-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in d2 obbliga la donna nera a interporsi in f4. Dopo il cambio, anch’esso con scacco, nessuno ferma il pedone b7.",
     "t": "Il pedone in b7 vorrebbe promuovere, ma il tuo re è in pericolo. Usa gli scacchi.",
     "tag": "Lichess kGNeh"
    },
    {
     "l": 2,
     "s": "60…&nbsp;Dc4+ 61.&nbsp;Re5 Dxg8",
     "tito": "Una donna sulla stessa linea",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6Q1/8/k4K2/8/5q2/8/P7/8 w - -&quot;,&quot;prima&quot;:&quot;f6e6&quot;,&quot;linea&quot;:[&quot;f4c4&quot;,&quot;e6e5&quot;,&quot;c4g8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re si è spostato e la donna è rimasta senza difesa.&quot;,&quot;id&quot;:&quot;sc41-44&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera dà scacco in c4. Il re in e6 e la donna in g8 sono sulla stessa diagonale, ed è un’infilata.",
     "t": "Tocca al Nero. Guarda le case del re e della donna avversari.",
     "tag": "Lichess UomF8"
    },
    {
     "l": 2,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Chi ha il pedone in settima di solito desidera il cambio delle donne.&quot;,1,&quot;Resta un pedone che si promuove.&quot;],[&quot;Lo scacco perpetuo è la difesa principale di chi non ha il pedone.&quot;,1,&quot;Con scacchi continui l’avversario non può spingere.&quot;],[&quot;Inchiodare il pedone è più forte che dare scacco.&quot;,0,&quot;L’inchiodatura lascia l’iniziativa all’avversario.&quot;],[&quot;Il re di chi attacca deve stare lontano dal pedone e dalla donna.&quot;,0,&quot;Sono proprio loro a ripararlo dagli scacchi.&quot;]],&quot;id&quot;:&quot;sc41-45&quot;}\"></div>",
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
     "s": "1…&nbsp;Df4+ (anche Dd1+ e Dd3+)",
     "tito": "Un re senza scudo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/5pk1/6p1/P1Q4p/7P/8/3q2K1/8 w - -&quot;,&quot;prima&quot;:&quot;g2f1&quot;,&quot;sol&quot;:[&quot;d2f4&quot;,&quot;d2d1&quot;,&quot;d2d3&quot;],&quot;si&quot;:&quot;Il re bianco non trova riparo e il pedone a non ha il tempo di avanzare.&quot;,&quot;no&quot;:{&quot;d2c1&quot;:&quot;La donna bianca in c5 sorveglia la colonna c e cattura in c1.&quot;,&quot;d2e1&quot;:&quot;Il re bianco cattura la donna.&quot;,&quot;d2f2&quot;:&quot;Il re bianco cattura la donna.&quot;,&quot;d2e2&quot;:&quot;Il re bianco cattura la donna.&quot;},&quot;altro&quot;:&quot;Serve uno scacco da una casa in cui la donna non può essere catturata.&quot;,&quot;id&quot;:&quot;sc41-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Senza i pedoni in f2 e g3 il re bianco può essere raggiunto da scacchi in serie, e il pedone passato resta fermo. Con quei due pedoni il Bianco vinceva.",
     "t": "Il Bianco non ha più i pedoni in f2 e g3, e il suo re è uscito in f1. Comincia la serie di scacchi che dà la patta, senza perdere la donna."
    },
    {
     "l": 1,
     "s": "1.&nbsp;a6",
     "tito": "Il pedone passato corre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/5pk1/6p1/P1Q4p/7P/6P1/3q1PK1/8 w - -&quot;,&quot;sol&quot;:[&quot;a5a6&quot;],&quot;si&quot;:&quot;Il pedone passato lontano dal re avversario è la forza del Bianco.&quot;,&quot;no&quot;:{&quot;g3g4&quot;:&quot;Questa spinta apre il riparo del re, che è la cosa più preziosa del Bianco.&quot;},&quot;altro&quot;:&quot;Quale pedone non ha pedoni neri davanti a sé né sulle colonne vicine?&quot;,&quot;id&quot;:&quot;sc41-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re è riparato, quindi il Bianco può spingere senza paura. Ogni passo costringe la donna nera a un ruolo passivo.",
     "t": "Il re bianco è al sicuro. Fai avanzare il pedone che può diventare donna."
    },
    {
     "l": 2,
     "s": "46…&nbsp;De1+ 47.&nbsp;Rh2 De5+ 48.&nbsp;Dxe5+ Rxe5",
     "tito": "Costringere al cambio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/Q7/2p1k3/1pP5/1q6/7P/6P1/7K w - -&quot;,&quot;prima&quot;:&quot;a7c7&quot;,&quot;linea&quot;:[&quot;b4e1&quot;,&quot;h1h2&quot;,&quot;e1e5&quot;,&quot;c7e5&quot;,&quot;e6e5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re nero in e5 domina il finale di pedoni.&quot;,&quot;id&quot;:&quot;sc41-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Il primo scacco porta la donna nera al centro del gioco. Il secondo attacca insieme il re e la donna in c7, e il Bianco deve cambiare. Nel finale di pedoni il re nero è già in mezzo alla scacchiera.",
     "t": "Tocca al Nero. Due scacchi portano a un finale di pedoni vinto.",
     "tag": "Lichess lq22Z"
    },
    {
     "l": 2,
     "s": "69.&nbsp;Dd4+ Dxd4+ 70.&nbsp;Rxd4 Rf6 71.&nbsp;a5",
     "tito": "Contare prima di cambiare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3Q2k1/8/7p/8/P7/2K5/8/6q1 b - -&quot;,&quot;prima&quot;:&quot;g8g7&quot;,&quot;linea&quot;:[&quot;d8d4&quot;,&quot;g1d4&quot;,&quot;c3d4&quot;,&quot;g7f6&quot;,&quot;a4a5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un pedone passato lontano vince il finale di pedoni.&quot;,&quot;id&quot;:&quot;sc41-49&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in d4 obbliga al cambio. Il re bianco riprende al centro e il pedone a corre dalla parte opposta rispetto al re nero.",
     "t": "Il pedone a è lontano dal re nero. Come si sfrutta?",
     "tag": "Lichess hmTrn"
    },
    {
     "l": 3,
     "s": "57…&nbsp;Dg4+ 58.&nbsp;Rh7 Df5+ 59.&nbsp;Dxf5+ Rxf5",
     "tito": "Dalla donna ai pedoni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5Q2/8/p6K/1p6/4k3/P6q/1P6/8 w - -&quot;,&quot;prima&quot;:&quot;h6g6&quot;,&quot;linea&quot;:[&quot;h3g4&quot;,&quot;g6h7&quot;,&quot;g4f5&quot;,&quot;f8f5&quot;,&quot;e4f5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re nero è più vicino ai pedoni rimasti.&quot;,&quot;id&quot;:&quot;sc41-50&quot;}\"></div>",
     "nr": 1,
     "sv": "Con due scacchi il Nero costringe il Bianco a cambiare le donne in f5. Poi il re nero arriva per primo ai pedoni del lato di donna.",
     "t": "Tocca al Nero. Prepara il cambio delle donne con uno scacco.",
     "tag": "Lichess cM39C"
    }
   ]
  }
 ],
 "p11": [
  {
   "es": [
    {
     "l": 1,
     "s": "c5 ed e5",
     "tito": "Una donna centrale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;1q3k2/6p1/7p/2pQp3/7P/3P1PP1/5K2/8 b - -&quot;,&quot;sol&quot;:[&quot;c5&quot;,&quot;e5&quot;],&quot;si&quot;:&quot;Il Nero deve scegliere fra difenderli e contrattaccare.&quot;,&quot;aiuto&quot;:&quot;Segui la traversa della donna nelle due direzioni.&quot;,&quot;id&quot;:&quot;sc41-51&quot;}\"></div>",
     "nr": 1,
     "sv": "In d5 la donna attacca c5 ed e5 e controlla le diagonali che portano al re nero. È il vantaggio più evidente del Bianco, perché il numero dei pedoni è pari.",
     "t": "La donna bianca è al centro della scacchiera. Tocca i pedoni neri che attacca."
    },
    {
     "l": 2,
     "s": "c8",
     "tito": "Il matto che minaccia il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;7k/6p1/6Kp/4p3/6QP/3P1P2/8/4q3 b - - 6 8&quot;,&quot;sol&quot;:[&quot;c8&quot;],&quot;si&quot;:&quot;Sull’ottava traversa il re nero non ha scampo.&quot;,&quot;aiuto&quot;:&quot;Segui le diagonali della donna in g4.&quot;,&quot;id&quot;:&quot;sc41-52&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il re in g6, le case g7, g8 e h7 sono sorvegliate. La donna in g4 può arrivare in c8 con scacco sull’ottava traversa.",
     "t": "Il re bianco è appena arrivato in g6. In quale casa la donna bianca minaccia di dare matto?"
    },
    {
     "l": 2,
     "s": "9.&nbsp;Dd7",
     "tito": "Come continua l’attacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;7k/6p1/6Kp/4p3/6QP/3P1P2/8/4q3 b - - 6 8&quot;,&quot;prima&quot;:&quot;e1c1&quot;,&quot;sol&quot;:[&quot;g4d7&quot;],&quot;si&quot;:&quot;La donna attacca g7, dove il re la protegge.&quot;,&quot;altro&quot;:&quot;Accanto al re nero c’è un pedone che il tuo re attacca già.&quot;,&quot;id&quot;:&quot;sc41-53&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna minaccia il matto in g7, sostenuta dal re. Le altre mosse lasciano al Nero scacchi sufficienti per la patta.",
     "t": "Il Nero ha coperto c8. Trova la mossa che crea una nuova minaccia di matto."
    },
    {
     "l": 2,
     "s": "8.&nbsp;fxg4",
     "tito": "Il finale di pedoni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;7k/6p1/7p/4pK2/6QP/3P1Pq1/8/8 b - - 4 7&quot;,&quot;prima&quot;:&quot;g3g4&quot;,&quot;sol&quot;:[&quot;f3g4&quot;],&quot;si&quot;:&quot;Il re attivo in f5 decide il finale. Per questo Ståhlberg rifiutò il cambio.&quot;,&quot;no&quot;:{&quot;f5g4&quot;:&quot;Il re si allontana da e5 e il Nero, con g6, tiene la patta.&quot;,&quot;f5e5&quot;:&quot;Il re non ha ripreso la donna, e il Nero ne ha una in più.&quot;},&quot;altro&quot;:&quot;Dove deve restare il re per attaccare il pedone in e5?&quot;,&quot;id&quot;:&quot;sc41-54&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone f riprende e il re resta in f5, a un passo da e5. Il Bianco conquista quel pedone e il finale di pedoni è vinto. Se riprendesse il re, si allontanerebbe da e5 e il Nero pareggerebbe.",
     "t": "Se il Nero avesse accettato il cambio in g4, come avrebbe dovuto riprendere il Bianco per vincere?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc41.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Nove finali di donna giocati davvero. Si vince con uno scacco, un’infilata, una promozione o un cambio di donne al momento giusto.",
    "es": [
     {
      "l": 1,
      "s": "1…&nbsp;Dc1+ 2.&nbsp;Rf2 Dxg5",
      "tito": "Sulla stessa diagonale",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/pp4pp/8/6Q1/8/P3K1P1/1P2P3/7q b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;h1c1&quot;,&quot;e3f2&quot;,&quot;c1g5&quot;],&quot;si&quot;:&quot;Il re si è spostato e la donna è caduta.&quot;,&quot;id&quot;:&quot;sc41-55&quot;}\"></div>",
      "nr": 1,
      "sv": "Il re in e3 e la donna in g5 sono sulla diagonale c1–h6. Lo scacco in c1 obbliga il re a spostarsi, e la donna bianca resta indifesa. È un’infilata.",
      "t": "Tocca al Nero. Guarda dove si trovano il re e la donna bianchi.",
      "tag": "Lichess kgCFA"
     },
     {
      "l": 1,
      "s": "1…&nbsp;Df5+ 2.&nbsp;Rh4 Dh5#",
      "tito": "Il re dà una mano",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;Q7/8/6k1/8/6K1/6P1/8/1q6 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;b1f5&quot;,&quot;g4h4&quot;,&quot;f5h5&quot;],&quot;si&quot;:&quot;Il re nero ha sostenuto la donna.&quot;,&quot;id&quot;:&quot;sc41-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Lo scacco in f5 lascia al re bianco soltanto h4. In h5 la donna dà matto, protetta dal re nero in g6. È la rete di matto dei paragrafi 5 e 6, su un altro bordo.",
      "t": "Il re bianco è vicino al bordo e il tuo gli sta di fronte. Matto in due.",
      "tag": "Lichess KxDuD"
     },
     {
      "l": 1,
      "s": "1…&nbsp;Dh1+ 2.&nbsp;Rc2 Dxa1",
      "tito": "La donna dietro il pedone",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/Pq4k1/5pp1/2P4p/1P6/6P1/8/Q2K4 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;b7h1&quot;,&quot;d1c2&quot;,&quot;h1a1&quot;],&quot;si&quot;:&quot;Un’infilata ha eliminato la donna, e il pedone è sotto controllo.&quot;,&quot;id&quot;:&quot;sc41-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Il re in d1 e la donna in a1 sono sulla prima traversa. Dopo lo scacco in h1 il re deve lasciarla, e la donna nera cattura in a1. Il pedone a7 resta senza sostegno, perché la donna nera ora controlla la colonna a.",
      "t": "Il pedone in a7 sta per promuovere. Tocca al Nero, che deve agire subito.",
      "tag": "Lichess 6qyQa"
     },
     {
      "l": 2,
      "s": "1.&nbsp;De2+ Rc1 2.&nbsp;Dd2#",
      "tito": "Prima che promuova di nuovo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/8/2Q5/4K3/8/1q1k4 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;c4e2&quot;,&quot;d1c1&quot;,&quot;e2d2&quot;],&quot;si&quot;:&quot;Con il re vicino il materiale pari non salva il Nero.&quot;,&quot;id&quot;:&quot;sc41-58&quot;}\"></div>",
      "nr": 1,
      "sv": "Il Nero ha appena avuto una donna, che in b1 non fa in tempo a giocare. Lo scacco in e2 spinge il re in c1, e in d2 la donna dà matto protetta dal re in e3.",
      "t": "Donna contro donna, ma il tratto è tuo e il re nero è sul bordo. Matto in due.",
      "tag": "Lichess WIVNb"
     },
     {
      "l": 2,
      "s": "1.&nbsp;Dc6+ Dxc6 2.&nbsp;dxc6 Rf5 3.&nbsp;c7",
      "tito": "Un cambio che non si rifiuta",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/pQ6/6kp/3P4/1Pq5/8/8/3K4 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;b7c6&quot;,&quot;c4c6&quot;,&quot;d5c6&quot;,&quot;g6f5&quot;,&quot;c6c7&quot;],&quot;si&quot;:&quot;Il pedone in c7 non si ferma più.&quot;,&quot;id&quot;:&quot;sc41-59&quot;}\"></div>",
      "nr": 1,
      "sv": "Lo scacco in c6 attacca anche la donna in c4. Il Nero deve cambiare, e il pedone d passa in c6. Il re nero in g6 è fuori dal suo quadrato.",
      "t": "Il pedone d5 è passato e il re nero è lontano. Trova lo scacco che forza il finale di pedoni.",
      "tag": "Lichess h2yQ2"
     },
     {
      "l": 2,
      "s": "1.&nbsp;Dg6+ Dxg6 2.&nbsp;hxg6+ Rxg6 3.&nbsp;e8=D+",
      "tito": "Sacrificare per promuovere prima",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4Q3/2p1P1pk/5q1p/2p2p1P/5P2/KP6/3p4/8 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;e8g6&quot;,&quot;f6g6&quot;,&quot;h5g6&quot;,&quot;h7g6&quot;,&quot;e7e8q&quot;],&quot;si&quot;:&quot;La promozione con scacco vale il tempo che mancava.&quot;,&quot;id&quot;:&quot;sc41-60&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna si sacrifica in g6. Il pedone h riprende con scacco e attira il re, così il pedone e promuove a sua volta con scacco. La nuova donna ha il tempo di fermare il pedone d2, che è centrale, quindi vince.",
      "t": "Il pedone nero in d2 è a un passo da d1 e il tuo in e7 è a un passo da e8. Come si guadagna un tempo?",
      "tag": "Lichess UCMd8"
     },
     {
      "l": 3,
      "s": "1.&nbsp;Dc3+ Dxc3 2.&nbsp;bxc3+",
      "tito": "Uno scacco protetto",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/4p2P/Q7/2pk4/8/KPq5/8 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;a5c3&quot;,&quot;c2c3&quot;,&quot;b2c3&quot;],&quot;si&quot;:&quot;Il pedone h arriva in fondo da solo.&quot;,&quot;id&quot;:&quot;sc41-61&quot;}\"></div>",
      "nr": 1,
      "sv": "In c3 la donna è difesa dal pedone b2 e attacca quella nera in c2. Dopo il cambio il pedone riprende con scacco, e il re nero non raggiunge più il pedone h6.",
      "t": "Il pedone h6 è lontano dal re nero, ma la donna in c2 dà fastidio. Trova la mossa che risolve tutto.",
      "tag": "Lichess 4v40v"
     },
     {
      "l": 3,
      "s": "1…&nbsp;De3+ 2.&nbsp;Rh2 d3 3.&nbsp;Db4 d2",
      "tito": "Una casa per volta",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7p/6pk/1Q6/3p1q2/P6P/1P4P1/6K1 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;f4e3&quot;,&quot;g1h2&quot;,&quot;d4d3&quot;,&quot;b5b4&quot;,&quot;d3d2&quot;],&quot;si&quot;:&quot;La donna ha fatto da scorta fino alla settima.&quot;,&quot;id&quot;:&quot;sc41-62&quot;}\"></div>",
      "nr": 1,
      "sv": "Lo scacco in e3 costringe il re a spostarsi e porta la donna accanto al cammino del pedone. Da e3 controlla d2, e il pedone può avanzare due volte.",
      "t": "Il pedone d4 è passato. Porta la donna dove può accompagnarlo.",
      "tag": "Lichess s1ER5"
     },
     {
      "l": 3,
      "s": "1…&nbsp;Dh5+ 2.&nbsp;Rxc4 Dxc5+ 3.&nbsp;Rxc5 h3",
      "tito": "La quinta traversa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4q2k/8/8/2QK4/P1p4p/5P2/1P6/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;e8h5&quot;,&quot;d5c4&quot;,&quot;h5c5&quot;,&quot;c4c5&quot;,&quot;h4h3&quot;],&quot;si&quot;:&quot;Il pedone h corre e il re bianco è dall’altra parte.&quot;,&quot;id&quot;:&quot;sc41-63&quot;}\"></div>",
      "nr": 1,
      "sv": "Re e donna bianchi sono sulla quinta traversa. Lo scacco in h5 li infila. Il re può prendere in c4 e difendere la donna, ma dopo il cambio in c5 si ritrova troppo lontano dal pedone h.",
      "t": "Il Nero ha un pedone h passato. Trova l’infilata e guarda il finale che ne nasce.",
      "tag": "Lichess Lum1k"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: finali di donna",
  "gruppi": [
   {
    "istr": "Venti problemi con le donne e pochi pedoni, dal più facile al più difficile.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3Q4/5pk1/4p1p1/4q1P1/2P5/1K1P4/8/8 w - -&quot;,&quot;prima&quot;:&quot;d8f6&quot;,&quot;linea&quot;:[&quot;e5f6&quot;,&quot;g5f6&quot;,&quot;g7f6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cambio in f6 porta a un finale di pedoni con un pedone in più per il Nero.&quot;,&quot;id&quot;:&quot;li-WyjEN&quot;,&quot;tit&quot;:&quot;Lichess WyjEN · difficoltà 406&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1QP5/1P3p1p/5kp1/8/6K1/2q5 b - -&quot;,&quot;prima&quot;:&quot;c1d2&quot;,&quot;linea&quot;:[&quot;b6f2&quot;,&quot;d2f2&quot;,&quot;g2f2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Con il cambio forzato i pedoni b e c restano liberi, e il re nero è lontano.&quot;,&quot;id&quot;:&quot;li-C2hR0&quot;,&quot;tit&quot;:&quot;Lichess C2hR0 · difficoltà 672&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3k4/3p2K1/4q2P/2Q5/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;e5e8&quot;,&quot;linea&quot;:[&quot;c4f7&quot;,&quot;e8f7&quot;,&quot;g6f7&quot;,&quot;d6d5&quot;,&quot;h5h6&quot;,&quot;d5d4&quot;,&quot;h6h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco in f7 costringe al cambio, e il pedone h promuove per primo.&quot;,&quot;id&quot;:&quot;li-n35s4&quot;,&quot;tit&quot;:&quot;Lichess n35s4 · difficoltà 675&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2q5/6KP/8/8/3Q4/pk6/8 w - -&quot;,&quot;prima&quot;:&quot;d3d2&quot;,&quot;linea&quot;:[&quot;c7c2&quot;,&quot;d2c2&quot;,&quot;b2c2&quot;,&quot;g6f7&quot;,&quot;a2a1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna in c2 è protetta dal re. Dopo il cambio il pedone in a2 si promuove.&quot;,&quot;id&quot;:&quot;li-UmStD&quot;,&quot;tit&quot;:&quot;Lichess UmStD · difficoltà 692&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4Q3/pp6/2p2pk1/8/7p/P7/1PP3q1/1K6 b - -&quot;,&quot;prima&quot;:&quot;g6g5&quot;,&quot;linea&quot;:[&quot;e8g8&quot;,&quot;g5f4&quot;,&quot;g8g2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco in g8 infila il re e la donna sulla colonna g.&quot;,&quot;id&quot;:&quot;li-2GrV2&quot;,&quot;tit&quot;:&quot;Lichess 2GrV2 · difficoltà 701&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3Q4/8/2p3p1/6k1/2P5/1p6/3K4/7q b - -&quot;,&quot;prima&quot;:&quot;g5h5&quot;,&quot;linea&quot;:[&quot;d8h8&quot;,&quot;h5g5&quot;,&quot;h8h1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco in h8 infila il re e la donna sulla colonna h.&quot;,&quot;id&quot;:&quot;li-YNAmn&quot;,&quot;tit&quot;:&quot;Lichess YNAmn · difficoltà 777&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3K4/4Q3/2P4p/6q1/7k/8/8 b - -&quot;,&quot;prima&quot;:&quot;h3g3&quot;,&quot;linea&quot;:[&quot;e6g4&quot;,&quot;h5g4&quot;,&quot;c5c6&quot;,&quot;g3f2&quot;,&quot;c6c7&quot;,&quot;g4g3&quot;,&quot;c7c8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Cambiate le donne, il pedone c è troppo veloce per il re nero.&quot;,&quot;id&quot;:&quot;li-PbUSi&quot;,&quot;tit&quot;:&quot;Lichess PbUSi · difficoltà 844&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/P7/8/8/8/8/1P3kpK/8 w - -&quot;,&quot;prima&quot;:&quot;a7a8q&quot;,&quot;linea&quot;:[&quot;g2g1q&quot;,&quot;h2h3&quot;,&quot;g1g3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone si promuove con scacco e la nuova donna dà matto, sostenuta dal re in f2.&quot;,&quot;id&quot;:&quot;li-gZDbR&quot;,&quot;tit&quot;:&quot;Lichess gZDbR · difficoltà 1004&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3Q4/8/8/p1K4p/P7/7k/8/5q2 w - -&quot;,&quot;prima&quot;:&quot;d8a5&quot;,&quot;linea&quot;:[&quot;f1f5&quot;,&quot;c5b4&quot;,&quot;f5a5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re in c5 copriva la sua donna. Lo scacco in f5 lo costringe a scoprirla.&quot;,&quot;id&quot;:&quot;li-zCwAX&quot;,&quot;tit&quot;:&quot;Lichess zCwAX · difficoltà 1021&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1q6/k1p1Q3/1p1p1K2/1P6/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;d5d4&quot;,&quot;linea&quot;:[&quot;e6a2&quot;,&quot;a6b6&quot;,&quot;a2a5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna gira intorno al re e dà matto in a5, protetta dal pedone b4.&quot;,&quot;id&quot;:&quot;li-emHPw&quot;,&quot;tit&quot;:&quot;Lichess emHPw · difficoltà 1029&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5k2/4q3/8/1P5P/P1p3PK/2Q5/8 w - -&quot;,&quot;prima&quot;:&quot;g3g4&quot;,&quot;linea&quot;:[&quot;e6e3&quot;,&quot;h3g2&quot;,&quot;e3d2&quot;,&quot;c2d2&quot;,&quot;c3d2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Due scacchi portano al cambio in d2, e il pedone che riprende è a un passo dalla promozione.&quot;,&quot;id&quot;:&quot;li-o8xAc&quot;,&quot;tit&quot;:&quot;Lichess o8xAc · difficoltà 1034&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1Q6/7p/8/K7/7k/8/P7/6q1 b - -&quot;,&quot;prima&quot;:&quot;g1e1&quot;,&quot;linea&quot;:[&quot;b8b4&quot;,&quot;e1b4&quot;,&quot;a5b4&quot;,&quot;h7h5&quot;,&quot;a2a4&quot;,&quot;h4h3&quot;,&quot;a4a5&quot;,&quot;h5h4&quot;,&quot;a5a6&quot;,&quot;h3g2&quot;,&quot;a6a7&quot;,&quot;h4h3&quot;,&quot;a7a8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Nel finale di pedoni il Bianco promuove per primo, e lo fa con scacco.&quot;,&quot;id&quot;:&quot;li-1HUW0&quot;,&quot;tit&quot;:&quot;Lichess 1HUW0 · difficoltà 1036&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6pk/1p5p/4Qp2/PK6/1P4P1/3q3P/8 w - -&quot;,&quot;prima&quot;:&quot;b4b5&quot;,&quot;linea&quot;:[&quot;d2a5&quot;,&quot;b5c6&quot;,&quot;a5e5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna in a5 è protetta dal pedone b6. Il re deve spostarsi e quella bianca cade.&quot;,&quot;id&quot;:&quot;li-r37Ib&quot;,&quot;tit&quot;:&quot;Lichess r37Ib · difficoltà 1139&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2Q5/6p1/8/1K6/1P3q2/8/5k2/8 b - -&quot;,&quot;prima&quot;:&quot;f4e5&quot;,&quot;linea&quot;:[&quot;c8c5&quot;,&quot;e5c5&quot;,&quot;b4c5&quot;,&quot;g7g5&quot;,&quot;c5c6&quot;,&quot;g5g4&quot;,&quot;c6c7&quot;,&quot;g4g3&quot;,&quot;c7c8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Dopo il cambio il pedone passa in c5 e promuove. Contro un pedone di cavallo la donna vince.&quot;,&quot;id&quot;:&quot;li-zEd0H&quot;,&quot;tit&quot;:&quot;Lichess zEd0H · difficoltà 1282&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/P7/2Q5/1K6/6p1/4qk2/8 b - -&quot;,&quot;prima&quot;:&quot;e2e3&quot;,&quot;linea&quot;:[&quot;c5e3&quot;,&quot;f2e3&quot;,&quot;a6a7&quot;,&quot;e3f2&quot;,&quot;a7a8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Eliminata la donna nera, il pedone a si promuove. Il pedone g da solo non salva il Nero.&quot;,&quot;id&quot;:&quot;li-sEsvT&quot;,&quot;tit&quot;:&quot;Lichess sEsvT · difficoltà 1340&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p2q4/5Qk1/6P1/8/8/3p2K1/8 b - -&quot;,&quot;prima&quot;:&quot;g6h5&quot;,&quot;linea&quot;:[&quot;f6h6&quot;,&quot;h5g4&quot;,&quot;h6h3&quot;,&quot;g4f4&quot;,&quot;h3d7&quot;,&quot;d2d1q&quot;,&quot;d7d1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Due scacchi mettono il re e la donna neri in fila, e resta il tempo di fermare il pedone d.&quot;,&quot;id&quot;:&quot;li-grvPj&quot;,&quot;tit&quot;:&quot;Lichess grvPj · difficoltà 1484&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/7p/7k/4q1p1/8/3Q4/6K1 b - -&quot;,&quot;prima&quot;:&quot;h5h4&quot;,&quot;linea&quot;:[&quot;d2h6&quot;,&quot;h4g3&quot;,&quot;h6h2&quot;,&quot;g3f3&quot;,&quot;h2f2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna insegue il re fino a f3 e dà matto in f2, protetta dal proprio re.&quot;,&quot;id&quot;:&quot;li-pNpxc&quot;,&quot;tit&quot;:&quot;Lichess pNpxc · difficoltà 1592&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/6k1/8/8/4Q1P1/6K1/3q4 w - -&quot;,&quot;prima&quot;:&quot;g2h3&quot;,&quot;linea&quot;:[&quot;d1h1&quot;,&quot;h3g4&quot;,&quot;h1h5&quot;,&quot;g4f4&quot;,&quot;h5f5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Tre scacchi di fila. Il re bianco esce dal riparo e trova il matto in f5.&quot;,&quot;id&quot;:&quot;li-f4NUr&quot;,&quot;tit&quot;:&quot;Lichess f4NUr · difficoltà 1660&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7p/3p2p1/4q3/4p3/1Pk5/2P2Q2/1K6 b - -&quot;,&quot;prima&quot;:&quot;e4e3&quot;,&quot;linea&quot;:[&quot;f2e1&quot;,&quot;c3d4&quot;,&quot;e1b4&quot;,&quot;d4d5&quot;,&quot;b4c4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Gli scacchi spingono il re nero al centro, dove i suoi pedoni gli chiudono le uscite.&quot;,&quot;id&quot;:&quot;li-eZIHi&quot;,&quot;tit&quot;:&quot;Lichess eZIHi · difficoltà 1830&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/4pkPK/2q5/8/5Q2/8 b - -&quot;,&quot;prima&quot;:&quot;c4f4&quot;,&quot;linea&quot;:[&quot;f2f4&quot;,&quot;e5f4&quot;,&quot;g5g6&quot;,&quot;f5e6&quot;,&quot;h5h6&quot;,&quot;e6e7&quot;,&quot;g6g7&quot;,&quot;e7f7&quot;,&quot;h6h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cambio in f4 porta a un finale in cui il re bianco scorta il pedone g fino in fondo.&quot;,&quot;id&quot;:&quot;li-28Cp8&quot;,&quot;tit&quot;:&quot;Lichess 28Cp8 · difficoltà 2207&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Cerca prima gli scacchi, poi chiediti se conviene cambiare le donne.&quot;},&quot;id&quot;:&quot;sc41-64&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
