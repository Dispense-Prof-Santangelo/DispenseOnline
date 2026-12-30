/* SCACCHI, CAPITOLO 7 — testi originali. File generato da SCACCHI/generatori/cap07.py: non modificare a mano. */
LIBRO.capitoli.sc7.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "c4, c5, c6, c7, c8",
     "tito": "Quante mosse?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/7k/8/8/2P5/K7 w - -&quot;,&quot;sol&quot;:[&quot;c4&quot;,&quot;c5&quot;,&quot;c6&quot;,&quot;c7&quot;,&quot;c8&quot;],&quot;si&quot;:&quot;Cinque case, cinque mosse. Con il primo passo doppio se ne risparmia una.&quot;,&quot;aiuto&quot;:&quot;Attenzione al primo passo del pedone, che può essere doppio.&quot;,&quot;id&quot;:&quot;sc7-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone è sulla casa di partenza, quindi la prima volta può avanzare di due case. Il percorso più breve è c4, c5, c6, c7, c8, cinque mosse in tutto.",
     "t": "Il pedone in c2 corre verso la promozione con il minor numero di mosse. Tocca tutte le case in cui si ferma, compresa quella d’arrivo."
    },
    {
     "l": 1,
     "s": "g3 e g8",
     "tito": "La donna guarda lontano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;1Q6/8/8/8/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;g3&quot;,&quot;g8&quot;],&quot;si&quot;:&quot;Un pedone nero ancora in g4 non può più passare senza perdersi.&quot;,&quot;aiuto&quot;:&quot;Segui prima l’ottava traversa, poi la diagonale.&quot;,&quot;id&quot;:&quot;sc7-2&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in b8 controlla l’ottava traversa fino a g8 e la diagonale c7, d6, e5, f4, g3.",
     "t": "Un pedone bianco si è appena promosso in b8. Un pedone nero corre sulla colonna g. Tocca le due case della colonna g controllate dalla donna."
    },
    {
     "l": 1,
     "s": "48.&nbsp;f6 d4 49.&nbsp;f7 d3 50.&nbsp;f8=D",
     "tito": "Chi arriva primo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/1K1p1P2/3k4/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;d4e4&quot;,&quot;linea&quot;:[&quot;f5f6&quot;,&quot;d5d4&quot;,&quot;f6f7&quot;,&quot;d4d3&quot;,&quot;f7f8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc7-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone bianco ha bisogno di tre mosse e quello nero di quattro. Catturare o avvicinare il re farebbe solo perdere tempo.",
     "t": "Due pedoni in corsa. Conta i tempi e vinci.",
     "tag": "Lichess BQFpb"
    },
    {
     "l": 2,
     "s": "72.&nbsp;h6 g3 73.&nbsp;h7 g2 74.&nbsp;h8=D+",
     "tito": "Promozione con scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/6KP/6p1/6k1/8/8 b - -&quot;,&quot;prima&quot;:&quot;g3h3&quot;,&quot;linea&quot;:[&quot;h5h6&quot;,&quot;g4g3&quot;,&quot;h6h7&quot;,&quot;g3g2&quot;,&quot;h7h8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc7-4&quot;}\"></div>",
     "nr": 1,
     "sv": "I due pedoni hanno bisogno di tre mosse ciascuno, ma il Bianco muove per primo e la sua donna nasce dando scacco. Il pedone nero, a un passo dalla promozione, non fa in tempo ad arrivare.",
     "t": "I pedoni sono alla stessa distanza dalla meta. Perché il Bianco vince?",
     "tag": "Lichess qNR9M"
    },
    {
     "l": 2,
     "s": "43.&nbsp;a4 h5 44.&nbsp;a5",
     "tito": "Il primo passo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1K5p/8/8/7k/P7/8 b - -&quot;,&quot;prima&quot;:&quot;h3g4&quot;,&quot;linea&quot;:[&quot;a2a4&quot;,&quot;h6h5&quot;,&quot;a4a5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc7-5&quot;}\"></div>",
     "nr": 1,
     "sv": "Il passo doppio porta il pedone subito in a4. Al Bianco restano quattro mosse e al Nero cinque, quindi la donna bianca arriva prima. Ogni mossa di re, invece, darebbe al Nero il tempo di pareggiare la corsa.",
     "t": "Tutti e due i pedoni sono ancora sulla casa di partenza o quasi. Tocca al Bianco.",
     "tag": "Lichess SCd10"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Una promozione con scacco fa guadagnare un tempo.&quot;,1,&quot;L’avversario deve occuparsi del re e il suo pedone resta fermo.&quot;],[&quot;Se due pedoni hanno bisogno dello stesso numero di mosse, chi muove per primo arriva per secondo.&quot;,0,&quot;A parità di strada arriva prima chi muove per primo.&quot;],[&quot;Un re che deve fermare un pedone cerca di controllare le case davanti a lui.&quot;,1,&quot;Inseguendolo da dietro resterebbe sempre in ritardo.&quot;],[&quot;Con il solo re e un pedone si può dare matto al re avversario senza promuovere.&quot;,0,&quot;Il pedone deve prima trasformarsi, di solito in una donna.&quot;]],&quot;id&quot;:&quot;sc7-6&quot;}\"></div>",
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
     "s": "b5, b8, e8, e5",
     "tito": "Disegna il quadrato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/1P6/8/6k1/8/K7 w - -&quot;,&quot;sol&quot;:[&quot;b5&quot;,&quot;b8&quot;,&quot;e8&quot;,&quot;e5&quot;],&quot;si&quot;:&quot;Il lato è di quattro case. Il re nero in g3 è fuori.&quot;,&quot;aiuto&quot;:&quot;Conta le case da b5 a b8, estremi compresi, poi riportale verso destra.&quot;,&quot;id&quot;:&quot;sc7-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Da b5 a b8 ci sono quattro case. Il re nero è a destra, quindi il quadrato si allarga verso destra fino alla colonna e.",
     "t": "Tocca le quattro case d’angolo del quadrato del pedone in b5, dalla parte del re nero."
    },
    {
     "l": 1,
     "s": "f5, f8, c8, c5",
     "tito": "Dall’altra parte",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/5P2/1k6/8/8/7K w - -&quot;,&quot;sol&quot;:[&quot;f5&quot;,&quot;f8&quot;,&quot;c8&quot;,&quot;c5&quot;],&quot;si&quot;:&quot;Se tocca al Nero, il re entra con Rc5 e ferma il pedone. Se tocca al Bianco, il pedone passa.&quot;,&quot;aiuto&quot;:&quot;Questa volta il quadrato si allarga verso sinistra.&quot;,&quot;id&quot;:&quot;sc7-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero è a sinistra del pedone, quindi anche il quadrato va disegnato a sinistra. Il lato è di quattro case.",
     "t": "Tocca le quattro case d’angolo del quadrato del pedone in f5, dalla parte del re nero."
    },
    {
     "l": 2,
     "s": "Re in f5",
     "tito": "Un pedone ancora fermo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/P7/7K w - -&quot;,&quot;pezzo&quot;:&quot;bK&quot;,&quot;sol&quot;:[&quot;f5&quot;],&quot;si&quot;:&quot;La casa f5 è l’ultima buona. Il quadrato si disegna come se il pedone fosse già in a3, e arriva fino alla colonna f.&quot;,&quot;no&quot;:{&quot;g5&quot;:&quot;Dopo a4 il quadrato va da a4 a e8, e il re da g5 non riesce a entrarci.&quot;,&quot;h5&quot;:&quot;Dopo a4 il re è troppo lontano dal quadrato.&quot;,&quot;e5&quot;:&quot;Da qui il re ferma il pedone, ma può stare ancora più lontano.&quot;,&quot;d5&quot;:&quot;Da qui il re ferma il pedone, ma può stare ancora più lontano.&quot;},&quot;altro&quot;:&quot;La casa richiesta è sulla quinta traversa ed è la più lontana da cui il re si salva. Disegna il quadrato come se il pedone fosse in a3.&quot;,&quot;dopo&quot;:{&quot;g&quot;:[&quot;a3&quot;,&quot;a4&quot;,&quot;a5&quot;,&quot;a6&quot;,&quot;a7&quot;,&quot;a8&quot;,&quot;b3&quot;,&quot;b4&quot;,&quot;b5&quot;,&quot;b6&quot;,&quot;b7&quot;,&quot;b8&quot;,&quot;c3&quot;,&quot;c4&quot;,&quot;c5&quot;,&quot;c6&quot;,&quot;c7&quot;,&quot;c8&quot;,&quot;d3&quot;,&quot;d4&quot;,&quot;d5&quot;,&quot;d6&quot;,&quot;d7&quot;,&quot;d8&quot;,&quot;e3&quot;,&quot;e4&quot;,&quot;e5&quot;,&quot;e6&quot;,&quot;e7&quot;,&quot;e8&quot;,&quot;f3&quot;,&quot;f4&quot;,&quot;f5&quot;,&quot;f6&quot;,&quot;f7&quot;,&quot;f8&quot;]},&quot;id&quot;:&quot;sc7-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Il passo doppio porta il pedone subito in a4. Da a4 il quadrato arriva a e8. Dalla casa f5 il re entra nel quadrato con la sua mossa, andando in e5 o in e6, mentre da g5 arriva in f5 o in f6 e resta fuori. È come se il pedone in a2 fosse già in a3, con il quadrato che arriva alla colonna f.",
     "t": "Il pedone in a2 non si è ancora mosso e tocca al Bianco. Metti il re nero sulla quinta traversa, il più lontano possibile dal pedone, ma in una casa da cui riesce ancora a fermarlo."
    },
    {
     "l": 2,
     "s": "1.&nbsp;a4 Rf6 2.&nbsp;a5 Re7 3.&nbsp;a6",
     "tito": "Un passo o due?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/6k1/8/8/P6K/8 w - -&quot;,&quot;linea&quot;:[&quot;a2a4&quot;,&quot;g5f6&quot;,&quot;a4a5&quot;,&quot;f6e7&quot;,&quot;a5a6&quot;],&quot;no&quot;:{&quot;a2a3&quot;:&quot;Così il re nero entra nel quadrato.&quot;},&quot;si&quot;:&quot;Il re nero è rimasto sempre fuori dal quadrato.&quot;,&quot;id&quot;:&quot;sc7-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo a4 il quadrato va da a4 a e8 e il re nero in g5 ne è fuori anche dopo la sua mossa. Con a3 il re entrerebbe in f5 o in f6 e la partita sarebbe patta.",
     "t": "Tocca al Bianco. Porta il pedone in salvo."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Rd5 2.&nbsp;g6 Re6 3.&nbsp;g7 Rf7",
     "tito": "Entrare nel quadrato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/K5P1/2k5/8/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;c4d5&quot;,&quot;g5g6&quot;,&quot;d5e6&quot;,&quot;g6g7&quot;,&quot;e6f7&quot;],&quot;si&quot;:&quot;Il pedone cadrà alla prossima mossa e resteranno i due re.&quot;,&quot;no&quot;:{&quot;c4d4&quot;:&quot;Da d4 il re è ancora fuori, perché il quadrato comincia dalla quinta traversa.&quot;},&quot;id&quot;:&quot;sc7-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Il quadrato del pedone in g5 va da g5 a d8. L’unica casa del quadrato raggiungibile da c4 è d5. Poi il re segue la diagonale e arriva in f7 al momento giusto.",
     "t": "Tocca al Nero. Salva la partita fermando il pedone."
    },
    {
     "l": 3,
     "s": "61.&nbsp;b4 Rd3 62.&nbsp;b5",
     "tito": "Lontano dal re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/5p2/8/3k4/1P6/4K3 b - -&quot;,&quot;prima&quot;:&quot;d3c2&quot;,&quot;linea&quot;:[&quot;b2b4&quot;,&quot;c2d3&quot;,&quot;b4b5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc7-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in b2 è attaccato e deve muoversi. Con b4 il suo quadrato va da b4 a f8 e il re nero in c2 è fuori, perché si trova due traverse più indietro. Con b3 il re nero lo catturerebbe subito.",
     "t": "Il re nero attacca il pedone in b2. Trova la mossa che lo salva e poi quella che decide.",
     "tag": "Lichess deWl3"
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 1,
     "s": "a7, a8, c7, c8",
     "tito": "Le case del re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/1P6/8/8/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;a7&quot;,&quot;a8&quot;,&quot;c7&quot;,&quot;c8&quot;],&quot;si&quot;:&quot;Da una qualunque di queste case il re garantisce la promozione.&quot;,&quot;aiuto&quot;:&quot;Cerca le case vicine a b7 e a b8 nello stesso tempo. La casa b8 deve restare libera.&quot;,&quot;id&quot;:&quot;sc7-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Sono le case che confinano sia con b7 sia con b8.",
     "t": "Il pedone è in b7. Tocca tutte le case da cui il re bianco lo protegge e controlla anche la casa di promozione."
    },
    {
     "l": 1,
     "s": "Re in e5",
     "tito": "Basta guardare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;8/4k3/8/8/8/4P3/8/8 w - -&quot;,&quot;pezzo&quot;:&quot;wK&quot;,&quot;sol&quot;:[&quot;e5&quot;],&quot;si&quot;:&quot;Tra il re in e5 e il pedone in e3 c’è una casa libera. È la posizione vincente della regola.&quot;,&quot;no&quot;:{&quot;e4&quot;:&quot;Manca la casa libera. Se tocca al Nero, il re va in e6 e pareggia.&quot;,&quot;e2&quot;:&quot;Il re deve stare davanti al pedone, non dietro.&quot;,&quot;d5&quot;:&quot;Anche da qui il Bianco vince, ma la regola parla del re davanti al pedone, sulla stessa colonna.&quot;,&quot;f5&quot;:&quot;Anche da qui il Bianco vince, ma la regola parla del re davanti al pedone, sulla stessa colonna.&quot;},&quot;altro&quot;:&quot;Il re va messo sulla colonna e, più avanti del pedone, con una casa libera in mezzo.&quot;,&quot;dopo&quot;:{&quot;g&quot;:[&quot;e4&quot;]},&quot;id&quot;:&quot;sc7-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il re in e5 e il pedone in e3 c’è una casa libera in mezzo, e4. Il Bianco vince chiunque debba muovere. Se tocca a lui può anche spendere la mossa di pedone in e4.",
     "t": "Metti il re bianco davanti al suo pedone, sulla stessa colonna, nel punto in cui la regola del paragrafo garantisce la vittoria chiunque debba muovere."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Rb3 Rd5 2.&nbsp;Ra4 Rc6 3.&nbsp;Ra5 Rb7 4.&nbsp;Rb5",
     "tito": "In marcia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/8/1P1k4/8/2K5/8 w - -&quot;,&quot;linea&quot;:[&quot;c2b3&quot;,&quot;d4d5&quot;,&quot;b3a4&quot;,&quot;d5c6&quot;,&quot;a4a5&quot;,&quot;c6b7&quot;,&quot;a5b5&quot;],&quot;no&quot;:{&quot;b4b5&quot;:&quot;Il re nero è nel quadrato e cattura il pedone.&quot;},&quot;si&quot;:&quot;Il re è davanti al pedone e ha tolto al Nero la casa b6.&quot;,&quot;id&quot;:&quot;sc7-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in b4 va protetto e poi superato. Il re passa da b3 e da a4, cioè dalla parte lontana dal re nero, e arriva in b5 davanti al pedone. Le altre mosse portano alla patta.",
     "t": "Porta il re davanti al pedone. A ogni mossa c’è una sola casa giusta."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Rb6, oppure Rc6 o Rc8",
     "tito": "Senza fretta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;k7/2K5/8/1P6/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;c7b6&quot;,&quot;c7c6&quot;,&quot;c7c8&quot;],&quot;no&quot;:{&quot;b5b6&quot;:&quot;Il re nero non ha più mosse e non è sotto scacco. È stallo.&quot;},&quot;si&quot;:&quot;Il re nero può di nuovo muoversi e il pedone arriverà in fondo.&quot;,&quot;altro&quot;:&quot;Così il re si allontana troppo e il Nero pareggia.&quot;,&quot;id&quot;:&quot;sc7-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Con b6 il re nero resterebbe senza mosse e sarebbe stallo. Allontanando il re da c7 gli si restituisce una casa, e il Bianco può poi spingere il pedone al momento giusto.",
     "t": "Il Bianco deve vincere senza cadere nello stallo. Trova una mossa buona."
    },
    {
     "l": 3,
     "s": "1.&nbsp;Rd2 Rf6 2.&nbsp;Rc3 Re5 3.&nbsp;Rb4 Rd6 4.&nbsp;Rb5",
     "tito": "Un lungo cammino",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6k1/8/8/2P5/8/8/4K3 w - -&quot;,&quot;linea&quot;:[&quot;e1d2&quot;,&quot;g7f6&quot;,&quot;d2c3&quot;,&quot;f6e5&quot;,&quot;c3b4&quot;,&quot;e5d6&quot;,&quot;b4b5&quot;],&quot;si&quot;:&quot;Dal fianco opposto a quello del re nero la strada era libera.&quot;,&quot;id&quot;:&quot;sc7-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco non va incontro a quello nero, che arriverebbe per primo in d4 o in d5. Passa dall’altra parte del pedone, da c3 e b4, e si mette in b5, dove controlla c5 e c6 e scorta il pedone.",
     "t": "Il re bianco è lontano. Trova l’unico percorso che vince."
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "d4, d8, b6 oppure f6",
     "tito": "Prendi l’opposizione",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;8/8/3k4/8/8/8/8/8 b - -&quot;,&quot;pezzo&quot;:&quot;wK&quot;,&quot;sol&quot;:[&quot;d4&quot;,&quot;d8&quot;,&quot;b6&quot;,&quot;f6&quot;],&quot;si&quot;:&quot;I due re sono di fronte con una sola casa in mezzo, e deve muovere il Nero.&quot;,&quot;no&quot;:{&quot;d3&quot;:&quot;Tra i due re ci sono due case. Avvicinati di una.&quot;,&quot;b4&quot;:&quot;I re sono sulla stessa diagonale. La definizione del paragrafo richiede la stessa colonna o la stessa traversa.&quot;,&quot;f4&quot;:&quot;I re sono sulla stessa diagonale. La definizione del paragrafo richiede la stessa colonna o la stessa traversa.&quot;},&quot;altro&quot;:&quot;Serve la stessa colonna o la stessa traversa, con una sola casa in mezzo.&quot;,&quot;id&quot;:&quot;sc7-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa scelta il re bianco è sulla stessa colonna o sulla stessa traversa di quello nero, con una sola casa in mezzo. Tocca al Nero, quindi l’opposizione è del Bianco.",
     "t": "Tocca al Nero. Metti il re bianco in una casa da cui ha l’opposizione. Ce n’è più di una, basta trovarne una."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Rc7 2.&nbsp;Rd5 Rd7 3.&nbsp;Rc5 Rc7",
     "tito": "Faccia a faccia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3k4/8/8/2K5/2P5/8/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;d8c7&quot;,&quot;c5d5&quot;,&quot;c7d7&quot;,&quot;d5c5&quot;,&quot;d7c7&quot;],&quot;si&quot;:&quot;Il re bianco non riesce a passare.&quot;,&quot;id&quot;:&quot;sc7-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone è subito dietro al suo re, quindi il Nero deve prendere l’opposizione. A ogni passo di lato del re bianco risponde mettendosi di fronte.",
     "t": "Tocca al Nero. Tieni la patta."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Ra7 2.&nbsp;b5 Rb7 3.&nbsp;b6 Rb8",
     "tito": "Indietro dritto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k6/8/8/K7/1P6/8/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;b8a7&quot;,&quot;b4b5&quot;,&quot;a7b7&quot;,&quot;b5b6&quot;,&quot;b7b8&quot;],&quot;si&quot;:&quot;Da b8 il re può rispondere sia a Rc6 sia a Ra6 con l’opposizione.&quot;,&quot;id&quot;:&quot;sc7-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Con Ra7 il Nero prende l’opposizione. Dopo la spinta torna davanti al pedone, e quando questo arriva in b6 si ritira in b8, sulla sua colonna. Con Ra8 o Rc8 perderebbe.",
     "t": "Tocca al Nero. Trova le tre mosse che salvano la partita."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Rc5 Rd7 2.&nbsp;Rd5 Re7 3.&nbsp;Re5 Rf7 4.&nbsp;Rf5",
     "tito": "Il re che spinge",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2k5/8/1K6/5P2/8/8/8 w - -&quot;,&quot;linea&quot;:[&quot;b5c5&quot;,&quot;c7d7&quot;,&quot;c5d5&quot;,&quot;d7e7&quot;,&quot;d5e5&quot;,&quot;e7f7&quot;,&quot;e5f5&quot;],&quot;si&quot;:&quot;Il re è davanti al pedone e ha l’opposizione. Il Nero deve cedere il passo.&quot;,&quot;id&quot;:&quot;sc7-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco tiene l’opposizione passo dopo passo. Il re nero, che deve sempre muovere per primo, non può sbarrargli la strada e il Bianco arriva davanti al suo pedone.",
     "t": "Il pedone in f4 è lontano dal re. Raggiungilo senza perdere l’opposizione."
    },
    {
     "l": 3,
     "s": "1…&nbsp;Rb7 2.&nbsp;e5 Rc7 3.&nbsp;Rc5 Rd7 4.&nbsp;Rd5 Re7",
     "tito": "Il re che arriva da lontano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;k7/8/8/1K6/4P3/8/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;a8b7&quot;,&quot;e4e5&quot;,&quot;b7c7&quot;,&quot;b5c5&quot;,&quot;c7d7&quot;,&quot;c5d5&quot;,&quot;d7e7&quot;],&quot;si&quot;:&quot;Il re nero è arrivato davanti al pedone.&quot;,&quot;id&quot;:&quot;sc7-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero si avvicina restando sempre di fronte a quello bianco, prima sulla colonna b, poi sulla c, sulla d e infine davanti al pedone. Con una sola mossa diversa il Bianco prenderebbe l’opposizione e vincerebbe.",
     "t": "Il re nero sembra troppo lontano. Trova l’unica strada per la patta."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Ha l’opposizione chi deve muovere.&quot;,0,&quot;La ha chi non deve muovere, perché l’altro è costretto a cedere il passo.&quot;],[&quot;L’opposizione può essere anche su una traversa.&quot;,1,&quot;Conta che i re siano sulla stessa linea con una casa in mezzo.&quot;],[&quot;Tra due re in opposizione ci sono case in cui nessuno dei due può entrare.&quot;,1,&quot;Nella figura sono c6, d6 ed e6, controllate da entrambi.&quot;],[&quot;Se il pedone spinge in sesta, il re che si difende deve spostarsi di lato.&quot;,0,&quot;Deve arretrare dritto, sulla colonna del pedone.&quot;]],&quot;id&quot;:&quot;sc7-23&quot;}\"></div>",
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
     "s": "1. e7",
     "tito": "Senza dare scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4k3/8/3KP3/8/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;e6e7&quot;],&quot;si&quot;:&quot;Il pedone arriva in e7 senza scacco. Il re nero deve lasciare e8 e il pedone si promuove.&quot;,&quot;no&quot;:{&quot;d6c7&quot;:&quot;Il re abbandona il pedone e il Nero lo cattura.&quot;,&quot;d6d5&quot;:&quot;Il Nero va in e7 e ferma il pedone.&quot;},&quot;altro&quot;:&quot;Così il Nero ha il tempo di prendere l’opposizione. La spinta in e7 dà scacco oppure no?&quot;,&quot;id&quot;:&quot;sc7-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero è in e8, quindi la spinta in e7 non dà scacco. Il re deve andare in f7, quello bianco entra in d7 e il pedone si promuove. Se invece toccasse al Nero, il re andrebbe in d8 e prenderebbe l’opposizione. A quel punto la spinta in e7 darebbe scacco e la partita sarebbe patta.",
     "t": "Tocca al Bianco. Trova l’unica mossa che vince, ricordando la regola dello scacco in settima."
    },
    {
     "l": 2,
     "s": "Cade il pedone in d5",
     "tito": "Pedoni incastrati",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;8/8/8/2Kp4/3Pk3/8/8/8 b - -&quot;,&quot;sol&quot;:[&quot;d5&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;d5&quot;],&quot;fr&quot;:[[&quot;c5&quot;,&quot;d5&quot;]]},&quot;si&quot;:&quot;Il Nero è in Zugzwang. Dovunque vada, il suo re lascia la difesa di d5.&quot;,&quot;per&quot;:{&quot;d4&quot;:&quot;Il pedone in d4 cadrebbe se toccasse al Bianco. Il re bianco può restare dov’è, perché deve muovere il Nero.&quot;},&quot;aiuto&quot;:&quot;Tocca uno dei due pedoni. Quale perde il suo difensore quando il re nero si sposta?&quot;,&quot;id&quot;:&quot;sc7-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero deve abbandonare il pedone in d5. Il Bianco lo cattura e si trova con un pedone in più e il re davanti. Se toccasse al Bianco, cadrebbe invece il pedone in d4.",
     "t": "Tocca al Nero. Uno dei due pedoni è perduto. Toccalo."
    },
    {
     "l": 2,
     "s": "a3 oppure a4",
     "tito": "Il pedone che aspetta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/2Kp4/3Pk3/8/P7/8 w - -&quot;,&quot;sol&quot;:[&quot;a2a3&quot;,&quot;a2a4&quot;],&quot;si&quot;:&quot;Il re nero deve abbandonare il pedone in d5.&quot;,&quot;altro&quot;:&quot;Se il re bianco si sposta, il Nero cattura il pedone in d4.&quot;,&quot;id&quot;:&quot;sc7-26&quot;}\"></div>",
     "nr": 1,
     "sv": "I pedoni in d4 e d5 si bloccano e ogni re protegge il suo. Con una mossa del pedone a il Bianco non cambia nulla e obbliga il Nero a lasciare la difesa di d5.",
     "t": "Trova una mossa che mette il Nero in Zugzwang."
    },
    {
     "l": 2,
     "s": "59.&nbsp;Rxa6 Rc4 60.&nbsp;Ra5",
     "tito": "Aspettare a fianco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/pK6/1p6/1P2k3/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;e4d4&quot;,&quot;linea&quot;:[&quot;b6a6&quot;,&quot;d4c4&quot;,&quot;a6a5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc7-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la cattura in a6 il pedone nero in b5 resta senza difesa vicina. Con Ra5 il re bianco lo attacca e protegge il proprio pedone in b4. Il re nero deve muoversi e il pedone in b5 cade.",
     "t": "Trova le due mosse che fanno cadere un pedone dopo l’altro.",
     "tag": "Lichess pby2t"
    },
    {
     "l": 3,
     "s": "47…&nbsp;Re6 48.&nbsp;Rd4 Rf5",
     "tito": "Senza case buone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4k3/2p3p1/2P1K1P1/8/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;e5e4&quot;,&quot;linea&quot;:[&quot;e7e6&quot;,&quot;e4d4&quot;,&quot;e6f5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc7-28&quot;}\"></div>",
     "nr": 1,
     "sv": "Con Re6 il Nero prende l’opposizione. Il re bianco deve spostarsi, e da una parte cade il pedone in g5, dall’altra quello in c5.",
     "t": "Trova la mossa che mette il Bianco in Zugzwang, poi approfittane.",
     "tag": "Lichess 7S4jG"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Chi è in Zugzwang può rinunciare alla mossa.&quot;,0,&quot;Negli scacchi non si può mai passare.&quot;],[&quot;Nello Zugzwang ogni mossa peggiora la posizione.&quot;,1,&quot;È proprio la definizione.&quot;],[&quot;Una mossa di riserva serve a passare all’altro l’obbligo di muovere.&quot;,1,&quot;Per questo conviene conservare i pedoni ancora liberi di avanzare.&quot;],[&quot;Lo stallo e lo Zugzwang sono la stessa cosa.&quot;,0,&quot;Nello stallo non esiste nessuna mossa legale e la partita finisce. Nello Zugzwang le mosse ci sono, ma sono tutte cattive.&quot;]],&quot;id&quot;:&quot;sc7-29&quot;}\"></div>",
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
     "s": "1.&nbsp;g3",
     "tito": "Il passo giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/5k2/8/5K2/8/6P1/8 w - -&quot;,&quot;sol&quot;:[&quot;g2g3&quot;],&quot;no&quot;:{&quot;g2g4&quot;:&quot;Così non hai più mosse di riserva e dopo Rg6 il Nero pareggia.&quot;,&quot;f4g4&quot;:&quot;Anche questa mossa vince, perché conserva la riserva in g2, ma qui si chiede una mossa di pedone.&quot;},&quot;si&quot;:&quot;Ora è il Nero a dover muovere.&quot;,&quot;altro&quot;:&quot;Serve una mossa di pedone.&quot;,&quot;id&quot;:&quot;sc7-30&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo g3 i re restano in opposizione e tocca al Nero, che deve lasciare avanzare il re bianco. Dopo g4 il pedone sarebbe subito accanto al re, senza altri tempi di riserva, e il Nero pareggerebbe.",
     "t": "Il re nero ha l’opposizione. Toglila con una mossa di pedone."
    },
    {
     "l": 2,
     "s": "Rc6 oppure Re6",
     "tito": "In sesta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3k4/8/3K4/3P4/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;d6c6&quot;,&quot;d6e6&quot;],&quot;no&quot;:{&quot;d6c5&quot;:&quot;Tornando in quinta perdi il vantaggio della sesta traversa.&quot;,&quot;d6e5&quot;:&quot;Tornando in quinta perdi il vantaggio della sesta traversa.&quot;},&quot;si&quot;:&quot;La mossa di riserva del pedone, da d5 a d6, darà l’opposizione al Bianco.&quot;,&quot;id&quot;:&quot;sc7-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re è in sesta e il pedone in quinta, quindi il Bianco vince anche se tocca a lui. Il re si sposta di lato senza lasciare la sesta traversa, e poi il pedone avanza.",
     "t": "Tocca al Bianco. Trova una mossa che vince."
    },
    {
     "l": 3,
     "s": "1. h3",
     "tito": "Una riserva da amministrare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/7p/4pK2/3kP3/8/7P/8 w - -&quot;,&quot;sol&quot;:[&quot;h2h3&quot;],&quot;si&quot;:&quot;A h5 si risponderà h4, e il Nero non avrà più mosse di riserva.&quot;,&quot;no&quot;:{&quot;h2h4&quot;:&quot;Il Nero risponde h5 e i pedoni sono bloccati. Ora sei tu a dover muovere il re e a perdere il pedone in e4.&quot;,&quot;f5g6&quot;:&quot;Il re abbandona il pedone in e4 e il Nero lo cattura.&quot;},&quot;altro&quot;:&quot;Così il re lascia la difesa di e4. Serve una mossa del pedone h.&quot;,&quot;id&quot;:&quot;sc7-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Con h3 il Bianco conserva una mossa di riserva. Se il Nero gioca h5, il Bianco risponde h4 e i due pedoni si bloccano con la mossa al Nero, che deve lasciare la difesa di e5. Dopo h4, invece, è il Nero a rispondere h5, e l’obbligo di muovere torna al Bianco.",
     "t": "Questa volta anche il Nero ha un pedone di riserva, in h6. Scegli la mossa del pedone h che lascia al Nero l’obbligo di muovere anche dopo la sua risposta."
    },
    {
     "l": 3,
     "s": "1.&nbsp;Rf5 Re7 2.&nbsp;Re5 Rd8 3.&nbsp;Rd6 Rc8 4.&nbsp;Rc6",
     "tito": "Verso la sesta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5k2/8/8/1P3K2/8/8/8 w - -&quot;,&quot;linea&quot;:[&quot;f4f5&quot;,&quot;f7e7&quot;,&quot;f5e5&quot;,&quot;e7d8&quot;,&quot;e5d6&quot;,&quot;d8c8&quot;,&quot;d6c6&quot;],&quot;no&quot;:{&quot;b4b5&quot;:&quot;Il re nero è nel quadrato e il pedone resta solo.&quot;},&quot;si&quot;:&quot;Dalla sesta traversa il re scorterà il pedone fino a b8.&quot;,&quot;id&quot;:&quot;sc7-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco prende l’opposizione con Rf5 e poi con Re5. Quando il re nero arretra sull’ottava traversa, quello bianco sale in sesta e arriva in c6, accanto alla colonna del pedone.",
     "t": "Il pedone in b4 aspetta. Porta il re in sesta traversa."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;A volte il passo semplice di un pedone è più forte del passo doppio.&quot;,1,&quot;Serve a lasciare la mossa all’avversario o a conservare una casa libera.&quot;],[&quot;Con il re in sesta e il pedone in quinta, sulla colonna d, si vince solo se si ha l’opposizione.&quot;,0,&quot;In sesta traversa si vince chiunque debba muovere.&quot;],[&quot;Un pedone ancora sulla casa di partenza offre più mosse di riserva di uno già avanzato.&quot;,1,&quot;Ha davanti più case e può scegliere tra un passo e due.&quot;],[&quot;Per un pedone nero la traversa che corrisponde alla sesta è la terza.&quot;,1,&quot;Il Nero conta le traverse dal proprio lato.&quot;]],&quot;id&quot;:&quot;sc7-34&quot;}\"></div>",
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
     "s": "10. Ac5",
     "tito": "Il re senza arrocco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2qk2r/1ppb1pbp/p1n2np1/4p3/B1P1P3/2N1BN2/PP3PPP/R2QK2R w KQkq -&quot;,&quot;sol&quot;:[&quot;e3c5&quot;],&quot;si&quot;:&quot;L’alfiere controlla f8, e il re non può passare da una casa controllata.&quot;,&quot;altro&quot;:&quot;Il re nero dovrebbe attraversare f8. Quale pezzo bianco può controllare quella casa?&quot;,&quot;id&quot;:&quot;sc7-35&quot;}\"></div>",
     "nr": 1,
     "sv": "L’arrocco corto porta il re da e8 a g8 passando da f8. L’alfiere in c5 controlla f8, e una casa attraversata dal re non può essere controllata dall’avversario.",
     "t": "Il Nero vuole arroccare corto alla prossima mossa. Gioca la mossa di Keres, che glielo impedisce."
    },
    {
     "l": 2,
     "s": "16. Dh5#",
     "tito": "Se il Nero avesse spinto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2qk2r/1ppb1pbp/p1n1P3/2BQ4/B1P2pp1/5N2/PP3PPP/R3K2R b KQkq -&quot;,&quot;prima&quot;:&quot;f7e6&quot;,&quot;sol&quot;:[&quot;d5h5&quot;],&quot;si&quot;:&quot;La diagonale verso il re era rimasta aperta.&quot;,&quot;altro&quot;:&quot;Cerca uno scacco con la donna.&quot;,&quot;id&quot;:&quot;sc7-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone nero che ha catturato in e6 ha aperto la diagonale da h5 a e8. La donna passa da d5 a h5 e il re non ha case, perché d7 e d8 sono occupate dai suoi pezzi, e7 ed f8 sono controllate dall’alfiere in c5 e f7 dalla donna.",
     "t": "Al posto di 14… Af8 il Nero gioca g4 e il Bianco risponde con e6. Ora il Nero cattura con il pedone f. Dai matto."
    },
    {
     "l": 2,
     "s": "20. Dxd7#",
     "tito": "Il cavallo avvelenato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3kr2/1ppbqp1p/p7/4P1N1/2P2p2/3Q4/PP3PPP/2KR3R b q -&quot;,&quot;prima&quot;:&quot;e7g5&quot;,&quot;sol&quot;:[&quot;d3d7&quot;],&quot;si&quot;:&quot;La torre in d1 protegge la donna, e il re non può catturare.&quot;,&quot;altro&quot;:&quot;Guarda la colonna d.&quot;,&quot;id&quot;:&quot;sc7-37&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera era l’unica a difendere, insieme al re, l’alfiere in d7. Appena si allontana, la donna bianca cattura protetta dalla torre in d1.",
     "t": "Il Nero riprende in g5 con la donna. Dimostra che è un errore."
    },
    {
     "l": 2,
     "s": "23. Dxd7+ Txd7 24. Te8+",
     "tito": "Il colpo finale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr4/1ppb3p/p4r2/8/1qP2p2/3Q1N2/PP3PPP/2KRR3 w - -&quot;,&quot;linea&quot;:[&quot;d3d7&quot;,&quot;d8d7&quot;,&quot;e1e8&quot;],&quot;si&quot;:&quot;Dopo la torre in d8 il Bianco cattura e dà matto.&quot;,&quot;id&quot;:&quot;sc7-38&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera ha lasciato la difesa di e8. Dopo il sacrificio la torre nera è costretta ad andare in d7, la torre bianca entra in e8 e il matto segue alla mossa successiva.",
     "t": "È la posizione dopo 22… Db4. Rigioca le mosse di Keres."
    },
    {
     "l": 2,
     "s": "d3, d1, c8, d8",
     "tito": "Il conto in d7",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2kr4/1ppb3p/p4r2/8/1qP2p2/3Q1N2/PP3PPP/2KRR3 w - -&quot;,&quot;sol&quot;:[&quot;d3&quot;,&quot;d1&quot;,&quot;c8&quot;,&quot;d8&quot;],&quot;si&quot;:&quot;Due contro due. Il conto dice che il sacrificio perde materiale, il matto dice che vince la partita.&quot;,&quot;aiuto&quot;:&quot;Due pezzi sono bianchi, uno dietro l’altro sulla colonna d. Altri due sono neri e stanno sull’ottava traversa.&quot;,&quot;id&quot;:&quot;sc7-39&quot;}\"></div>",
     "nr": 1,
     "sv": "In d7 possono catturare la donna in d3 e, dietro di lei, la torre in d1. Possono riprendere il re in c8 e la torre in d8. Due contro due, quindi a contare il materiale la cattura non conviene. Keres dà 10 punti e ne prende 3, ma la torre nera che riprende in d7 lascia l’ottava traversa e arriva il matto.",
     "t": "È la posizione prima del colpo finale di Keres. Tocca tutti i pezzi, bianchi e neri, che possono catturare o riprendere in d7."
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 1,
     "s": "c3 oppure c1",
     "tito": "Conta le case",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;8/2k5/8/8/8/8/8/8 b - -&quot;,&quot;pezzo&quot;:&quot;wK&quot;,&quot;sol&quot;:[&quot;c3&quot;,&quot;c1&quot;],&quot;si&quot;:&quot;Il numero di case in mezzo è dispari e deve muovere il Nero.&quot;,&quot;no&quot;:{&quot;c2&quot;:&quot;In mezzo ci sono quattro case, un numero pari. Il Nero può prendere l’opposizione avanzando.&quot;,&quot;c4&quot;:&quot;In mezzo ci sono due case, un numero pari. Il Nero può prendere l’opposizione avanzando.&quot;,&quot;c5&quot;:&quot;Questa è l’opposizione vicina, con una sola casa in mezzo. Si chiede quella a distanza.&quot;},&quot;altro&quot;:&quot;Il re va messo sulla colonna c, con un numero dispari di case in mezzo, più di una.&quot;,&quot;id&quot;:&quot;sc7-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il re in c3 le case in mezzo sono tre, c4, c5 e c6. Con il re in c1 sono cinque. I numeri sono dispari e tocca al Nero, quindi l’opposizione è del Bianco.",
     "t": "Tocca al Nero. Metti il re bianco sulla colonna c, in una casa da cui ha l’opposizione a distanza."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Rd3",
     "tito": "Tre case in mezzo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/3k4/8/8/8/8/1P2K3/8 w - -&quot;,&quot;sol&quot;:[&quot;e2d3&quot;],&quot;no&quot;:{&quot;b2b4&quot;:&quot;Il pedone avanza da solo e il re nero lo raggiunge.&quot;},&quot;si&quot;:&quot;L’opposizione a distanza è del Bianco.&quot;,&quot;altro&quot;:&quot;Con questa mossa il Nero può prendere l’opposizione.&quot;,&quot;id&quot;:&quot;sc7-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Con Rd3 i re sono sulla stessa colonna con tre case in mezzo e tocca al Nero. Il Bianco ha l’opposizione a distanza e riuscirà a portare il re davanti al pedone.",
     "t": "Una sola mossa vince. Trovala contando le case."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Rd7",
     "tito": "Difendersi da lontano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;4k3/8/8/8/8/1P1K4/8/8 b - -&quot;,&quot;sol&quot;:[&quot;e8d7&quot;],&quot;si&quot;:&quot;Ora qualunque avanzata del re bianco troverà quello nero di fronte.&quot;,&quot;altro&quot;:&quot;Così il re bianco riesce a passare davanti al pedone.&quot;,&quot;id&quot;:&quot;sc7-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Con Rd7 il Nero si mette sulla stessa colonna del re bianco, con tre case in mezzo e la mossa all’avversario. Tutte le altre mosse perdono.",
     "t": "Tocca al Nero. Trova l’unica mossa che pareggia."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Rd3",
     "tito": "Pedoni bloccati",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/3k4/8/p5p1/P5P1/8/3K4/8 w - -&quot;,&quot;sol&quot;:[&quot;d2d3&quot;],&quot;no&quot;:{&quot;d2c3&quot;:&quot;Il Nero risponde Rc7 e prende l’opposizione.&quot;,&quot;d2e3&quot;:&quot;Il Nero risponde Re7 e prende l’opposizione.&quot;},&quot;si&quot;:&quot;Tre case in mezzo e la mossa al Nero.&quot;,&quot;altro&quot;:&quot;Allontanandoti lasci passare il re nero.&quot;,&quot;id&quot;:&quot;sc7-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Tra i re ci sono quattro case, un numero pari. Avanzando in d3 il Bianco le porta a tre e prende l’opposizione. Con Rc3 o Re3 il Nero risponde sulla stessa colonna e pareggia.",
     "t": "Tocca al Bianco. Trova l’unica mossa che vince."
    },
    {
     "l": 3,
     "s": "1.&nbsp;Rc2",
     "tito": "Cambiare colonna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2k5/8/8/p5p1/P5P1/8/8/3K4 w - -&quot;,&quot;sol&quot;:[&quot;d1c2&quot;],&quot;no&quot;:{&quot;d1d2&quot;:&quot;Il Nero risponde Rd8, con cinque case in mezzo e la mossa a te.&quot;,&quot;d1e2&quot;:&quot;Il Nero risponde Re8 e l’opposizione è sua.&quot;},&quot;si&quot;:&quot;Il Bianco ha l’opposizione a distanza sulla colonna c.&quot;,&quot;altro&quot;:&quot;Conta le case in mezzo dopo la migliore risposta del Nero.&quot;,&quot;id&quot;:&quot;sc7-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero è sulla colonna c, quindi il Bianco deve raggiungerlo lì. Con Rc2 le case in mezzo sono cinque e tocca al Nero. Con Rd2 il Nero giocherebbe Rd8 e l’opposizione sarebbe sua.",
     "t": "I re non sono sulla stessa colonna. Trova l’unica mossa che vince."
    },
    {
     "l": 3,
     "s": "1…&nbsp;Re7 2.&nbsp;Re4 Re6 3.&nbsp;f4 Rf6",
     "tito": "Dalla distanza al contatto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;3k4/8/8/8/8/4KP2/8/8 b - -&quot;,&quot;linea&quot;:[&quot;d8e7&quot;,&quot;e3e4&quot;,&quot;e7e6&quot;,&quot;f3f4&quot;,&quot;e6f6&quot;],&quot;si&quot;:&quot;Il re è davanti al pedone e la difesa è quella che conosciamo.&quot;,&quot;id&quot;:&quot;sc7-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Con Re7 il Nero prende l’opposizione a distanza, con tre case in mezzo. Quando il re bianco avanza la trasforma in opposizione vicina, e dopo la spinta si mette davanti al pedone.",
     "t": "Tocca al Nero. Tieni la patta con tre mosse precise."
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 2,
     "s": "a8, b8 oppure c8",
     "tito": "Vicino all’angolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;8/8/1K6/P7/8/8/8/8 w - -&quot;,&quot;pezzo&quot;:&quot;bK&quot;,&quot;sol&quot;:[&quot;a8&quot;,&quot;b8&quot;,&quot;c8&quot;],&quot;si&quot;:&quot;L’angolo di promozione è a portata di mano. La regola della sesta traversa non vale per i pedoni di torre.&quot;,&quot;no&quot;:{&quot;d8&quot;:&quot;Il Bianco spinge in a6 e il re nero non arriva più nell’angolo in tempo.&quot;,&quot;e8&quot;:&quot;Troppo lontano. Il pedone si promuove prima.&quot;},&quot;altro&quot;:&quot;Serve una casa dell’ottava traversa vicina all’angolo di promozione.&quot;,&quot;id&quot;:&quot;sc7-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Da a8, b8 e c8 il re nero arriva davanti al pedone o chiude quello bianco sul bordo. Da d8 è già tardi. Il pedone corre, e il re nero non raggiunge più l’angolo.",
     "t": "Tocca al Bianco, che ha il re in sesta e un pedone di torre. Metti il re nero in una casa dell’ottava traversa da cui il Nero pareggia."
    },
    {
     "l": 1,
     "s": "1.&nbsp;Rb8",
     "tito": "Fuori dall’angolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;K7/8/P1k5/8/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;a8b8&quot;],&quot;no&quot;:{&quot;a6a7&quot;:&quot;Il Nero gioca Rc7 e il tuo re è in stallo.&quot;,&quot;a8a7&quot;:&quot;Il Nero gioca Rc7 e ti chiude nell’angolo.&quot;},&quot;si&quot;:&quot;La porta dell’angolo resta aperta.&quot;,&quot;id&quot;:&quot;sc7-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Con Rb8 il re controlla a7 e a8 e il pedone può avanzare protetto. Dopo a7 il Nero giocherebbe Rc7 e il re bianco resterebbe in stallo.",
     "t": "Tocca al Bianco. Trova l’unica mossa che vince."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Re6 2.&nbsp;Rc5 Rd7 3.&nbsp;Rb6 Rc8",
     "tito": "Di corsa verso l’angolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/8/8/5k2/P2K4/8/8/8 b - -&quot;,&quot;linea&quot;:[&quot;f5e6&quot;,&quot;d4c5&quot;,&quot;e6d7&quot;,&quot;c5b6&quot;,&quot;d7c8&quot;],&quot;si&quot;:&quot;Da c8 il re entra in b8 e poi in a8, oppure chiude il re bianco sul bordo.&quot;,&quot;id&quot;:&quot;sc7-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero non insegue il pedone, ma corre verso a8 per la via più breve. Da c8 controlla b8 e b7 e il re bianco non può più tenerlo fuori.",
     "t": "Tocca al Nero. Raggiungi la zona dell’angolo in tempo."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Rc7 2.&nbsp;a6 Rc8 3.&nbsp;Rb6 Rb8",
     "tito": "Il carceriere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;2k5/K7/8/P7/8/8/8/8 b - -&quot;,&quot;linea&quot;:[&quot;c8c7&quot;,&quot;a5a6&quot;,&quot;c7c8&quot;,&quot;a7b6&quot;,&quot;c8b8&quot;],&quot;si&quot;:&quot;Il re nero è davanti al pedone e la patta è sicura.&quot;,&quot;id&quot;:&quot;sc7-49&quot;}\"></div>",
     "nr": 1,
     "sv": "Con Rc7 il Nero controlla b7 e b8 e tiene il re bianco sul bordo. Quando questo esce in b6, il re nero passa in b8 e si prende l’angolo.",
     "t": "Tocca al Nero. Impedisci al re bianco di aprire la strada al pedone."
    },
    {
     "l": 3,
     "s": "1.&nbsp;Rc6 Rd8 2.&nbsp;Rb7 Rd7 3.&nbsp;a5",
     "tito": "Chiudere la porta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4k3/8/3K4/P7/8/8/8 w - -&quot;,&quot;linea&quot;:[&quot;d5c6&quot;,&quot;e7d8&quot;,&quot;c6b7&quot;,&quot;d8d7&quot;,&quot;a4a5&quot;],&quot;no&quot;:{&quot;a4a5&quot;:&quot;Il re nero va in d7 e poi verso l’angolo. È patta.&quot;},&quot;si&quot;:&quot;Il re in b7 controlla a8, a7 e a6. Il pedone arriverà in fondo.&quot;,&quot;id&quot;:&quot;sc7-50&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone aspetta. Il re bianco deve arrivare in b7 prima che quello nero arrivi in c8 o in c7. Spingendo subito il pedone il Nero raggiungerebbe l’angolo.",
     "t": "Tocca al Bianco. Impedisci al re nero di entrare in a8."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nei finali di re e pedone contro re i pedoni di torre sono i più difficili da promuovere.&quot;,1,&quot;Il re può scortarli da una parte sola e l’angolo favorisce lo stallo.&quot;],[&quot;Con un pedone di torre non si può mai vincere.&quot;,0,&quot;Si vince se il re avversario non arriva all’angolo.&quot;],[&quot;Può andare in stallo anche il re di chi ha il pedone in più.&quot;,1,&quot;Succede quando resta chiuso nell’angolo davanti al proprio pedone.&quot;],[&quot;Con un pedone in h6 il re bianco protegge la promozione da f7.&quot;,0,&quot;Da f7 controlla g8 e g7, ma non h7 né h8. Deve stare in g7 o in g8.&quot;]],&quot;id&quot;:&quot;sc7-51&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc7.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Queste posizioni si sono presentate in partite giocate su Lichess. Prima di muovere conta i tempi, disegna mentalmente il quadrato e guarda chi ha l’opposizione.",
    "es": [
     {
      "l": 1,
      "s": "1.&nbsp;f6 g3 2.&nbsp;f7 g2 3.&nbsp;f8=D+",
      "tito": "1. La corsa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/5PKp/6p1/5k2/8/8 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;f5f6&quot;,&quot;g4g3&quot;,&quot;f6f7&quot;,&quot;g3g2&quot;,&quot;f7f8q&quot;],&quot;si&quot;:&quot;La donna è arrivata prima e con scacco.&quot;,&quot;no&quot;:{&quot;g5h5&quot;:&quot;La cattura costa un tempo e i due pedoni arrivano insieme.&quot;},&quot;id&quot;:&quot;sc7-52&quot;}\"></div>",
      "nr": 1,
      "sv": "A ciascun pedone servono tre mosse, ma tocca al Bianco. La nuova donna nasce in f8 con scacco al re in f3, quindi il Nero non fa in tempo a promuovere. Catturare il pedone in h5 costerebbe un tempo e porterebbe alla patta.",
      "t": "Il pedone f e il pedone g corrono verso la promozione. Vinci la corsa.",
      "tag": "Lichess o6l7c"
     },
     {
      "l": 1,
      "s": "1…&nbsp;Rd6 2.&nbsp;f7 Re7 3.&nbsp;f8=D+ Rxf8",
      "tito": "2. L’unica casa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/5P2/1pk4p/8/P1KP4/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;c5d6&quot;,&quot;f6f7&quot;,&quot;d6e7&quot;,&quot;f7f8q&quot;,&quot;e7f8&quot;],&quot;si&quot;:&quot;Il re era fuori dal quadrato, ma toccava a lui.&quot;,&quot;no&quot;:{&quot;c5d5&quot;:&quot;In d5 sei ancora fuori dal quadrato, che comincia dalla sesta traversa.&quot;},&quot;id&quot;:&quot;sc7-53&quot;}\"></div>",
      "nr": 1,
      "sv": "Il quadrato del pedone in f6 è piccolo e va da f6 a d8. Il re in c5 è fuori e può entrare soltanto in d6. Da lì raggiunge e7 e poi cattura la donna appena nata.",
      "t": "Il pedone bianco in f6 è a due passi dalla promozione. Fermalo.",
      "tag": "Lichess VNvYJ"
     },
     {
      "l": 1,
      "s": "1.&nbsp;Rb6 f4 2.&nbsp;c7#",
      "tito": "3. Due pedoni e un re",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k6/1P6/2P1p3/2K2p2/8/8/p7/8 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;c5b6&quot;,&quot;f5f4&quot;,&quot;c6c7&quot;],&quot;si&quot;:&quot;Il re e i due pedoni hanno coperto tutte le case di fuga.&quot;,&quot;id&quot;:&quot;sc7-54&quot;}\"></div>",
      "nr": 1,
      "sv": "Il re in b6 toglie al Nero la casa a7 e protegge c7. Da quel momento qualunque mossa del Nero, anche la promozione, permette c7 con matto. I due pedoni controllano a8, c8 e b8, il re fa il resto.",
      "t": "Il Nero sta per promuovere in a2. Dai matto in due mosse.",
      "tag": "Lichess Bt31o"
     },
     {
      "l": 2,
      "s": "1…&nbsp;Rxa2 2.&nbsp;Rc3 Ra3 3.&nbsp;Rc4 Ra4",
      "tito": "4. Il re di fianco",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1p6/8/8/k7/P2K4/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;a3a2&quot;,&quot;d2c3&quot;,&quot;a2a3&quot;,&quot;c3c4&quot;,&quot;a3a4&quot;],&quot;si&quot;:&quot;L’opposizione vale anche sulle traverse.&quot;,&quot;no&quot;:{&quot;a3b2&quot;:&quot;Così il re bianco fa in tempo ad attaccare il pedone in b6.&quot;},&quot;id&quot;:&quot;sc7-55&quot;}\"></div>",
      "nr": 1,
      "sv": "Dopo la cattura in a2 conta solo il pedone in b6. Con Ra3 e Ra4 il re nero segue quello bianco sulla stessa traversa, con una casa in mezzo e la mossa all’avversario. È l’opposizione in orizzontale. Il re bianco deve cedere e quello nero può accompagnare il pedone.",
      "t": "Cattura il pedone e poi tieni lontano il re bianco dal tuo pedone b.",
      "tag": "Lichess nHGan"
     },
     {
      "l": 2,
      "s": "1…&nbsp;Rd8 2.&nbsp;Rd5 a4",
      "tito": "5. Prima fermare, poi correre",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2k5/3PK3/p1p5/2P5/8/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;c7d8&quot;,&quot;e6d5&quot;,&quot;a5a4&quot;],&quot;si&quot;:&quot;Il re bianco non può più entrare nel quadrato.&quot;,&quot;id&quot;:&quot;sc7-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Solo in d8 il re nero blocca il pedone. Poi il Nero spinge il pedone a. Il suo quadrato va da a4 a d1 e il re bianco in d5 è fuori. Per rientrare dovrebbe passare da c4, occupata da un suo pedone, o da d4, controllata dal pedone in c5.",
      "t": "Il pedone in d6 sta per passare. Fermalo, poi trova la mossa che vince.",
      "tag": "Lichess MwMNk"
     },
     {
      "l": 2,
      "s": "1.&nbsp;Rxf6 Rh7 2.&nbsp;Rxf7 Rh6 3.&nbsp;Rf6",
      "tito": "6. Due catture e poi calma",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p2/5p1k/5K2/6P1/8/8/8 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;f5f6&quot;,&quot;h6h7&quot;,&quot;f6f7&quot;,&quot;h7h6&quot;,&quot;f7f6&quot;],&quot;si&quot;:&quot;L’opposizione costringe il re nero ad arretrare.&quot;,&quot;id&quot;:&quot;sc7-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Dopo le due catture il Nero attacca il pedone in g4 da h6 e minaccia Rg5. Con Rf6 il Bianco prende l’opposizione sulla traversa, il re nero deve tornare in h7 e il pedone avanza scortato. Spingere in g5 con scacco regalerebbe il pedone e la patta.",
      "t": "Prendi i pedoni neri e poi trova la mossa di re che decide.",
      "tag": "Lichess 8ovdP"
     },
     {
      "l": 3,
      "s": "1…&nbsp;Rc3 2.&nbsp;Rb5 Rb2 3.&nbsp;Rb4 Rxa2 4.&nbsp;Rc3 Rb1",
      "tito": "7. L’angolo giusto",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/2K5/8/p2k4/P7/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;d3c3&quot;,&quot;c5b5&quot;,&quot;c3b2&quot;,&quot;b5b4&quot;,&quot;b2a2&quot;,&quot;b4c3&quot;,&quot;a2b1&quot;],&quot;si&quot;:&quot;Il re è uscito in b1 e controlla la casa di promozione.&quot;,&quot;id&quot;:&quot;sc7-58&quot;}\"></div>",
      "nr": 1,
      "sv": "Da c3 il re nero si avvicina al pedone in a2 e sbarra la strada a quello bianco. Dopo la cattura il punto decisivo è uscire dall’angolo dalla parte giusta. In b1 il re controlla a1 e il pedone passa. In a1, invece, resterebbe chiuso e sarebbe patta.",
      "t": "Un pedone per parte sulla colonna a. Trova la strada per vincere.",
      "tag": "Lichess Leo4K"
     },
     {
      "l": 3,
      "s": "1…&nbsp;Rd4 2.&nbsp;Rf4 Rc3 3.&nbsp;Rg5 Rxb3",
      "tito": "8. Passare per primi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/6p1/p3k3/Pp4P1/1P3K2/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;e5d4&quot;,&quot;f3f4&quot;,&quot;d4c3&quot;,&quot;f4g5&quot;,&quot;c3b3&quot;],&quot;si&quot;:&quot;Il pedone in b3 è caduto e quello in b4 è libero di avanzare.&quot;,&quot;id&quot;:&quot;sc7-59&quot;}\"></div>",
      "nr": 1,
      "sv": "Da d4 il re nero toglie a quello bianco le case e3 e d3, da cui potrebbe difendere b3. Il Bianco contrattacca dall’altra parte, ma arriva tardi, perché il pedone b nero ha meno strada da fare. Con Rd5 il re bianco passerebbe da e3 e la partita sarebbe patta.",
      "t": "Il tuo re vuole i pedoni bianchi del lato di donna. Una sola casa è giusta.",
      "tag": "Lichess 75PMg"
     },
     {
      "l": 3,
      "s": "1…&nbsp;Rf3 2.&nbsp;e5 dxe5 3.&nbsp;d6 e4 4.&nbsp;d7 e3 5.&nbsp;d8=D e2#",
      "tito": "9. L’obbligo di muovere",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3p4/2pP4/1pP1P3/1P4k1/5p2/5K2 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;g3f3&quot;,&quot;e4e5&quot;,&quot;d6e5&quot;,&quot;d5d6&quot;,&quot;e5e4&quot;,&quot;d6d7&quot;,&quot;e4e3&quot;,&quot;d7d8q&quot;,&quot;e3e2&quot;],&quot;si&quot;:&quot;Il pedone dà matto anche contro una donna in più.&quot;,&quot;no&quot;:{&quot;g3f4&quot;:&quot;Il pedone in f2 resta indifeso e il re bianco lo cattura.&quot;},&quot;id&quot;:&quot;sc7-60&quot;}\"></div>",
      "nr": 1,
      "sv": "Dopo Rf3 il re bianco non ha case e l’unica mossa legale è e5. Il Nero cattura e il suo pedone corre fino a e2, mentre quello bianco si promuove un attimo troppo presto per impedirlo. In e2 il pedone è protetto dal re e dà matto.",
      "t": "Dai matto in cinque mosse. La prima mette il Bianco in Zugzwang.",
      "tag": "Lichess DGctw"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: i finali di pedoni",
  "gruppi": [
   {
    "istr": "Venti posizioni con pochi pedoni, dalla più facile alla più difficile. L’avversario fa la prima mossa e poi tocca a te.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1K6/7p/P7/7k/8/8 b - -&quot;,&quot;prima&quot;:&quot;h3g4&quot;,&quot;linea&quot;:[&quot;a4a5&quot;,&quot;h5h4&quot;,&quot;a5a6&quot;,&quot;h4h3&quot;,&quot;a6a7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone bianco ha una mossa di vantaggio e il re nero in g4 è fuori dal quadrato.&quot;,&quot;id&quot;:&quot;li-YJA4M&quot;,&quot;tit&quot;:&quot;Lichess YJA4M · difficoltà 400&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/6k1/1p6/5K2/6P1/8/8 w - -&quot;,&quot;prima&quot;:&quot;f4g4&quot;,&quot;linea&quot;:[&quot;b5b4&quot;,&quot;g4f4&quot;,&quot;b4b3&quot;,&quot;f4e3&quot;,&quot;b3b2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re bianco è fuori dal quadrato del pedone b, quindi basta spingere.&quot;,&quot;id&quot;:&quot;li-RJKSS&quot;,&quot;tit&quot;:&quot;Lichess RJKSS · difficoltà 441&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/3p2p1/k2Pp1P1/2K1P3/8/8 w - -&quot;,&quot;prima&quot;:&quot;c3b2&quot;,&quot;linea&quot;:[&quot;a4b4&quot;,&quot;b2c2&quot;,&quot;b4c4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Con Rb4 il Nero prende l’opposizione e il re bianco deve lasciare passare quello nero verso i pedoni.&quot;,&quot;id&quot;:&quot;li-uqobv&quot;,&quot;tit&quot;:&quot;Lichess uqobv · difficoltà 528&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3k4/3P4/3K2p1/8/2p1P3/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;c4c3&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;c3c2&quot;,&quot;e5e6&quot;,&quot;g6g5&quot;,&quot;e6e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone e avanza fino a e7 e dà matto con l’aiuto del re e dell’altro pedone, prima che la nuova donna nera possa intervenire.&quot;,&quot;id&quot;:&quot;li-iYtIh&quot;,&quot;tit&quot;:&quot;Lichess iYtIh · difficoltà 606&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3k4/8/4KPp1/8/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;e5f6&quot;,&quot;linea&quot;:[&quot;g5g4&quot;,&quot;f6e5&quot;,&quot;g4g3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re bianco è fuori dal quadrato del pedone g e il suo pedone f viene controllato dal re nero.&quot;,&quot;id&quot;:&quot;li-8uPWu&quot;,&quot;tit&quot;:&quot;Lichess 8uPWu · difficoltà 661&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/6p1/8/5kPK/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;g6g5&quot;,&quot;linea&quot;:[&quot;h4h5&quot;,&quot;f4f3&quot;,&quot;h5g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In h5 il re attacca il pedone in g5 e protegge il proprio. Il Nero è in Zugzwang.&quot;,&quot;id&quot;:&quot;li-Uic9e&quot;,&quot;tit&quot;:&quot;Lichess Uic9e · difficoltà 678&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/4k3/7p/4K1pP/6P1/8/8 b - -&quot;,&quot;prima&quot;:&quot;e6f6&quot;,&quot;linea&quot;:[&quot;e4f4&quot;,&quot;f6e6&quot;,&quot;f4g5&quot;,&quot;e6e5&quot;,&quot;g5h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Con l’opposizione il re bianco passa di lato e conquista il pedone in h5.&quot;,&quot;id&quot;:&quot;li-3bawf&quot;,&quot;tit&quot;:&quot;Lichess 3bawf · difficoltà 740&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p7/P1K5/8/3k4/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;d4c4&quot;,&quot;linea&quot;:[&quot;c6b7&quot;,&quot;c4d5&quot;,&quot;b7a7&quot;,&quot;d5c6&quot;,&quot;a7b8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Dopo la cattura il re esce subito dall’angolo in b8, prima che il Nero lo chiuda sul bordo.&quot;,&quot;id&quot;:&quot;li-cuZWr&quot;,&quot;tit&quot;:&quot;Lichess cuZWr · difficoltà 767&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/6Kp/3k2p1/6P1/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;d5e4&quot;,&quot;linea&quot;:[&quot;g6h6&quot;,&quot;e4f4&quot;,&quot;h6h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re bianco cattura il primo pedone e poi, di fianco al secondo, aspetta che il Nero debba abbandonarlo.&quot;,&quot;id&quot;:&quot;li-LADyu&quot;,&quot;tit&quot;:&quot;Lichess LADyu · difficoltà 781&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/1p6/8/kPK5/8/8 b - -&quot;,&quot;prima&quot;:&quot;b5b4&quot;,&quot;linea&quot;:[&quot;c3c4&quot;,&quot;a3b2&quot;,&quot;c4b4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re si mette in c4, protegge il suo pedone e attacca quello nero. Chi deve muovere perde il pedone.&quot;,&quot;id&quot;:&quot;li-8zJYL&quot;,&quot;tit&quot;:&quot;Lichess 8zJYL · difficoltà 961&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/2p5/2P5/3K4/1k6/8 w - -&quot;,&quot;prima&quot;:&quot;d3e4&quot;,&quot;linea&quot;:[&quot;b2c3&quot;,&quot;e4d5&quot;,&quot;c3b4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re nero si avvicina di lato al pedone in c4 e lo attacca nel momento in cui quello bianco non può più difenderlo.&quot;,&quot;id&quot;:&quot;li-W4iZS&quot;,&quot;tit&quot;:&quot;Lichess W4iZS · difficoltà 964&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k5/6p1/3K4/2P5/8/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;d6e7&quot;,&quot;linea&quot;:[&quot;g7g5&quot;,&quot;e7d6&quot;,&quot;g5g4&quot;,&quot;d6d5&quot;,&quot;g4g3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il passo doppio porta il pedone fuori dalla portata del re bianco, mentre il pedone bianco è sorvegliato dal re nero.&quot;,&quot;id&quot;:&quot;li-nN4Up&quot;,&quot;tit&quot;:&quot;Lichess nN4Up · difficoltà 1002&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/6Kp/8/5k1P/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;f4g4&quot;,&quot;linea&quot;:[&quot;h4h5&quot;,&quot;g4f4&quot;,&quot;g6h6&quot;,&quot;f4f5&quot;,&quot;h6g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Prima si blocca il pedone nero in h6, poi lo si cattura e il re esce da g7, padrone dell’angolo.&quot;,&quot;id&quot;:&quot;li-aRHOM&quot;,&quot;tit&quot;:&quot;Lichess aRHOM · difficoltà 1079&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/7p/4K2P/8/8/5k2 b - -&quot;,&quot;prima&quot;:&quot;f1g2&quot;,&quot;linea&quot;:[&quot;e4f4&quot;,&quot;g2f2&quot;,&quot;f4g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re bianco passa da f4 e impedisce a quello nero di avvicinarsi, poi cattura il pedone h ed esce in tempo dal bordo.&quot;,&quot;id&quot;:&quot;li-KbrpD&quot;,&quot;tit&quot;:&quot;Lichess KbrpD · difficoltà 1219&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7k/6P1/5K1p/6p1/6P1/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;h8g8&quot;,&quot;linea&quot;:[&quot;f6g6&quot;,&quot;h6h5&quot;,&quot;g4h5&quot;,&quot;g5g4&quot;,&quot;h5h6&quot;,&quot;g4g3&quot;,&quot;h6h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re lascia al Nero una sola mossa per volta, quelle dei pedoni, e intanto il pedone h arriva in h7 e dà matto.&quot;,&quot;id&quot;:&quot;li-FdK6b&quot;,&quot;tit&quot;:&quot;Lichess FdK6b · difficoltà 1413&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/p7/P2K4/8/8/3k4/8 b - -&quot;,&quot;prima&quot;:&quot;d2c3&quot;,&quot;linea&quot;:[&quot;d5c5&quot;,&quot;c3d3&quot;,&quot;c5b6&quot;,&quot;d3d4&quot;,&quot;b6a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Con Rc5 il re bianco sbarra la strada a quello nero e raggiunge per primo il pedone in a6.&quot;,&quot;id&quot;:&quot;li-hQAmD&quot;,&quot;tit&quot;:&quot;Lichess hQAmD · difficoltà 1420&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/p4k2/K7/8/P7/8 b - -&quot;,&quot;prima&quot;:&quot;f5e5&quot;,&quot;linea&quot;:[&quot;a4a5&quot;,&quot;e5d6&quot;,&quot;a5b6&quot;,&quot;d6d7&quot;,&quot;b6b7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Con un pedone di torre bisogna occupare b7 prima che il re nero arrivi all’angolo.&quot;,&quot;id&quot;:&quot;li-Z1hci&quot;,&quot;tit&quot;:&quot;Lichess Z1hci · difficoltà 1494&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/4p3/8/4k3/6P1/6K1 w - -&quot;,&quot;prima&quot;:&quot;g1f1&quot;,&quot;linea&quot;:[&quot;e3d2&quot;,&quot;f1f2&quot;,&quot;e5e4&quot;,&quot;g2g4&quot;,&quot;e4e3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re nero va davanti al suo pedone dal lato giusto, e il pedone avanza scortato.&quot;,&quot;id&quot;:&quot;li-rpskY&quot;,&quot;tit&quot;:&quot;Lichess rpskY · difficoltà 1501&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7p/6p1/4K1P1/2k5/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;c4c5&quot;,&quot;linea&quot;:[&quot;e5f6&quot;,&quot;c5d5&quot;,&quot;f6g7&quot;,&quot;h7h5&quot;,&quot;g5h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re bianco va a prendere il pedone in h7. Quando questo prova a sfuggire con il passo doppio, viene catturato en passant.&quot;,&quot;id&quot;:&quot;li-4Ji3U&quot;,&quot;tit&quot;:&quot;Lichess 4Ji3U · difficoltà 1541&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3k4/8/8/8/6Kp/5P2/8 b - -&quot;,&quot;prima&quot;:&quot;h3h2&quot;,&quot;linea&quot;:[&quot;g3h2&quot;,&quot;d7e6&quot;,&quot;h2g3&quot;,&quot;e6f5&quot;,&quot;g3f3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Dopo la cattura il re deve arrivare davanti al suo pedone prendendo l’opposizione. Rf3 è l’unica mossa che la conquista.&quot;,&quot;id&quot;:&quot;li-mx3y8&quot;,&quot;tit&quot;:&quot;Lichess mx3y8 · difficoltà 1699&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Riprova. Conta i tempi e guarda chi ha l’opposizione.&quot;},&quot;id&quot;:&quot;sc7-61&quot;,&quot;m&quot;:&quot;serie&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
