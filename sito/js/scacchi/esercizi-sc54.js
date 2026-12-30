/* SCACCHI, CAPITOLO 54 — testi originali. File generato da SCACCHI/generatori/cap54.py: non modificare a mano. */
LIBRO.capitoli.sc54.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "e6, f7, g7, h7",
     "tito": "Conta sui due lati",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bqk2r/pp3ppp/4pn2/2b5/8/3B1N2/PPP2PPP/R1BQK2R w KQkq -&quot;,&quot;sol&quot;:[&quot;e6&quot;,&quot;f7&quot;,&quot;g7&quot;,&quot;h7&quot;],&quot;si&quot;:&quot;Quattro pedoni contro tre. Sul lato di donna è il contrario.&quot;,&quot;aiuto&quot;:&quot;Conta i pedoni bianchi e quelli neri sulle colonne e, f, g, h. Poi tocca i più numerosi.&quot;,&quot;id&quot;:&quot;sc54-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla colonna e alla colonna h il Nero ha quattro pedoni e il Bianco tre, cioè f2, g2 e h2. Sul lato di donna è il Bianco ad averne tre contro due.",
     "t": "Uno dei due giocatori ha la maggioranza sul lato di re, cioè sulle colonne dalla e alla h. Tocca tutti i pedoni che la formano."
    },
    {
     "l": 2,
     "s": "c4, e6",
     "tito": "I due candidati",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/pp3ppp/4p3/8/2P5/1P6/P4PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;c4&quot;,&quot;e6&quot;],&quot;si&quot;:&quot;Ciascuno ha davanti una colonna senza pedoni avversari.&quot;,&quot;aiuto&quot;:&quot;Cerca le colonne su cui c’è un solo pedone.&quot;,&quot;id&quot;:&quot;sc54-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulla colonna c non ci sono pedoni neri, sulla colonna e non ci sono pedoni bianchi. Il pedone in c4 e quello in e6 sono i due candidati.",
     "t": "Tocca il candidato del Bianco e quello del Nero."
    },
    {
     "l": 2,
     "s": "c6, c7",
     "tito": "Una maggioranza malata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/1pp2ppp/p1p5/8/4P3/8/PPP2PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;c6&quot;,&quot;c7&quot;],&quot;dopo&quot;:{&quot;g&quot;:[&quot;e4&quot;,&quot;f2&quot;,&quot;g2&quot;,&quot;h2&quot;],&quot;r&quot;:[&quot;c6&quot;,&quot;c7&quot;]},&quot;si&quot;:&quot;Due pedoni doppiati si possono fermare con uno solo.&quot;,&quot;aiuto&quot;:&quot;Cerca due pedoni dello stesso colore sulla stessa colonna.&quot;,&quot;id&quot;:&quot;sc54-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha quattro pedoni contro tre sul lato di donna, ma c6 e c7 sono doppiati e faticano a creare un pedone passato. La maggioranza bianca sul lato di re è sana.",
     "t": "Le maggioranze sono contrapposte, ma una delle due vale meno. Tocca i due pedoni che la rovinano."
    },
    {
     "l": 1,
     "s": "1.&nbsp;c4",
     "tito": "Metti in moto la maggioranza",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/pp3ppp/4p3/8/8/8/PPP2PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;c2c4&quot;,&quot;c2c3&quot;],&quot;no&quot;:{&quot;b2b4&quot;:&quot;Davanti al pedone b c’è quello nero in b7. Non è lui il candidato.&quot;,&quot;a2a4&quot;:&quot;Davanti al pedone a c’è quello nero in a7. Non è lui il candidato.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;c4&quot;],&quot;v&quot;:[&quot;c5&quot;,&quot;c6&quot;,&quot;c7&quot;,&quot;c8&quot;]},&quot;si&quot;:&quot;È l’unico senza un avversario sulla propria colonna.&quot;,&quot;altro&quot;:&quot;Guarda sul lato di donna quali colonne sono occupate anche da un pedone nero.&quot;,&quot;id&quot;:&quot;sc54-4&quot;}\"></div>",
     "nr": 1,
     "sv": "Il candidato è il pedone c, che davanti a sé non ha pedoni neri. Gli altri due lo appoggeranno. Va bene anche il passo in c3, più lento.",
     "t": "Il Bianco ha tre pedoni contro due sul lato di donna. Fai avanzare il candidato, cioè quello che dovrà diventare passato."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Con lo stesso numero di pedoni, se io ne ho uno in più su un lato l’avversario ne ha uno in più altrove.&quot;,1,&quot;Il totale è uguale, quindi le differenze si compensano.&quot;],[&quot;Chi ha una maggioranza è in vantaggio di materiale.&quot;,0,&quot;Il materiale può essere pari. Cambia solo la distribuzione.&quot;],[&quot;Il candidato è il pedone più avanzato.&quot;,0,&quot;È quello che non ha pedoni avversari sulla propria colonna.&quot;],[&quot;Un pedone solo può fermare due pedoni doppiati.&quot;,1,&quot;Per questo una maggioranza con pedoni doppiati vale poco.&quot;]],&quot;id&quot;:&quot;sc54-5&quot;}\"></div>",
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
     "s": "b5 oppure a5",
     "tito": "Il primo passo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/1p3ppp/4p3/8/PP6/8/5PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;b4b5&quot;,&quot;a4a5&quot;],&quot;no&quot;:{&quot;g1f1&quot;:&quot;Il re nero guadagna il tempo che gli serve per tornare.&quot;},&quot;si&quot;:&quot;I pedoni avanzano insieme e il re nero arriva tardi.&quot;,&quot;altro&quot;:&quot;Il re nero è lontano. Non dargli tempo.&quot;,&quot;id&quot;:&quot;sc54-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Tutte e due le spinte portano a un pedone passato che il re nero, partendo da g8, non riesce a raggiungere. Avvicinare il re è molto più lento e dà al Nero il tempo di tornare.",
     "t": "Tocca al Bianco. Trova una mossa che vince la corsa."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Rf8",
     "tito": "E se tocca al Nero?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/1p3ppp/4p3/8/PP6/8/5PPP/6K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g8f8&quot;],&quot;si&quot;:&quot;Il re è il solo pezzo che può fermare i pedoni.&quot;,&quot;altro&quot;:&quot;Chi può fermare i pedoni in a4 e b4? Deve avvicinarsi subito.&quot;,&quot;id&quot;:&quot;sc54-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re deve mettersi subito in cammino verso i pedoni. Se il Nero perde una mossa con un pedone, il Bianco spinge e crea un pedone passato che non si ferma più.",
     "t": "La stessa posizione, ma tocca al Nero. Qual è l’unica mossa che non perde subito?"
    },
    {
     "l": 2,
     "s": "44.&nbsp;b6 axb6 45.&nbsp;a6",
     "tito": "Un cambio decisivo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p3kpp1/8/PP1pP1Pp/1P3P1P/8/K4b2/8 b - -&quot;,&quot;prima&quot;:&quot;f2h4&quot;,&quot;linea&quot;:[&quot;b5b6&quot;,&quot;a7b6&quot;,&quot;a5a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc54-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone b viene offerto per far passare il pedone a. L’alfiere nero non può fermarlo, perché la diagonale verso a7 è chiusa dal suo stesso pedone in b6.",
     "t": "Il Bianco ha la maggioranza sul lato di donna. Trova il modo di far passare un pedone.",
     "tag": "Lichess 3lDoL"
    },
    {
     "l": 2,
     "s": "65…&nbsp;a5 66.&nbsp;bxa5 bxa5 67.&nbsp;Rf3 a4 68.&nbsp;Re4 a3",
     "tito": "Lontano dal re bianco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p6k/1p6/8/1P6/6PK/7P/8 w - -&quot;,&quot;prima&quot;:&quot;h3g4&quot;,&quot;linea&quot;:[&quot;a7a5&quot;,&quot;b4a5&quot;,&quot;b6a5&quot;,&quot;g4f3&quot;,&quot;a5a4&quot;,&quot;f3e4&quot;,&quot;a4a3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc54-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone a7 avanza e si cambia. Resta un pedone passato sulla colonna a, e il re bianco è lontano dal suo quadrato.",
     "t": "Tocca al Nero, che ha due pedoni contro uno sul lato di donna.",
     "tag": "Lichess j2VqO"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La maggioranza sul lato di donna è sempre un vantaggio.&quot;,0,&quot;Dipende da dove si trovano i re.&quot;],[&quot;Un pedone passato lontano attira il re avversario.&quot;,1,&quot;Il re deve andare a fermarlo e trascura l’altro lato.&quot;],[&quot;Se entrambi hanno arroccato lungo, la maggioranza lontana è quella sul lato di re.&quot;,1,&quot;Lontana significa dalla parte opposta ai re.&quot;],[&quot;La maggioranza lontana basta da sola a vincere.&quot;,0,&quot;È un vantaggio piccolo, che bisogna saper trasformare.&quot;]],&quot;id&quot;:&quot;sc54-10&quot;}\"></div>",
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
     "l": 2,
     "s": "25…&nbsp;Dxe4",
     "tito": "Meno pezzi, più maggioranza",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r2k1/p4p1p/2Q1b1p1/1p2q3/2p5/P1R1PBP1/1P3P1P/6K1 w - -&quot;,&quot;prima&quot;:&quot;c6e4&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e5e4&quot;],&quot;no&quot;:{&quot;e5f6&quot;:&quot;La posizione resta buona, ma la donna bianca al centro ostacola ancora i pedoni.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;a7&quot;,&quot;b5&quot;,&quot;c4&quot;]},&quot;si&quot;:&quot;Restano una torre e un alfiere per parte, e i pedoni neri avanzano più facilmente.&quot;,&quot;altro&quot;:&quot;Quale pezzo bianco è il difensore più forte? Si può cambiare?&quot;,&quot;id&quot;:&quot;sc54-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Senza la donna il Bianco ha un difensore in meno contro i pedoni a, b e c. Il suo re, in g1, è lontano da loro.",
     "t": "I pedoni neri del lato di donna avanzeranno meglio con pochi pezzi sulla scacchiera. Semplifica la posizione."
    },
    {
     "l": 2,
     "s": "34…&nbsp;b2 35.&nbsp;Txb2 Txd1",
     "tito": "Il colpo di Capablanca",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/5p1p/4b1p1/8/8/1pp1P1P1/1P1R1PKP/2rB4 w - -&quot;,&quot;prima&quot;:&quot;b2c3&quot;,&quot;linea&quot;:[&quot;b3b2&quot;,&quot;d2b2&quot;,&quot;c1d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre non poteva fare due lavori insieme.&quot;,&quot;altro&quot;:&quot;La torre in d2 difende l’alfiere. Dalle qualcos’altro da fare.&quot;,&quot;id&quot;:&quot;sc54-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone minaccia di diventare donna e attacca c1. La torre bianca è costretta a catturarlo e lascia senza difesa l’alfiere in d1.",
     "t": "Il Bianco ha preso in c3. Guadagna un pezzo."
    },
    {
     "l": 2,
     "s": "b2",
     "tito": "Il pedone che trattiene tutti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/5p1p/4b1p1/8/1pp5/4PBP1/1PR2PKP/3r4 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b2&quot;],&quot;si&quot;:&quot;La torre nera sta per attaccarlo da b1.&quot;,&quot;aiuto&quot;:&quot;Guarda le colonne a, b e c.&quot;,&quot;id&quot;:&quot;sc54-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Senza il pedone b2 i pedoni neri in b4 e c4 non avrebbero avversari. Per questo la torre va in b1 ad attaccarlo.",
     "t": "Tocca il pedone bianco che da solo frena i due pedoni neri del lato di donna."
    },
    {
     "l": 2,
     "s": "43…&nbsp;a4 44.&nbsp;bxa4 b3 45.&nbsp;Cc5 b2 46.&nbsp;Ce4 b1=D",
     "tito": "Un pedone si sacrifica",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/6p1/p1N4k/1p5P/1P2P1K1/8/8 w - -&quot;,&quot;prima&quot;:&quot;c5b7&quot;,&quot;linea&quot;:[&quot;a5a4&quot;,&quot;b3a4&quot;,&quot;b4b3&quot;,&quot;b7c5&quot;,&quot;b3b2&quot;,&quot;c5e4&quot;,&quot;b2b1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc54-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone a si offre in a4 e il pedone b passa. Il cavallo bianco non arriva in tempo a controllare b1.",
     "t": "Tocca al Nero. Come può sfruttare i due pedoni contro uno?",
     "tag": "Lichess g4sZ6"
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 3,
     "s": "27.&nbsp;a6",
     "tito": "Come si rispondeva a b6+?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/p1kb4/1P5p/P1pB1rp1/2P5/4R2P/6K1/8 b - -&quot;,&quot;prima&quot;:&quot;a7b6&quot;,&quot;sol&quot;:[&quot;a5a6&quot;],&quot;no&quot;:{&quot;a5b6&quot;:&quot;Il re cattura in b6 e il pericolo è finito.&quot;},&quot;si&quot;:&quot;L’alfiere in d5 protegge la strada del pedone.&quot;,&quot;altro&quot;:&quot;Non riprendere subito. Quale pedone può correre?&quot;,&quot;id&quot;:&quot;sc54-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Riprendendo in b6 il Bianco resterebbe senza pedone passato e la posizione sarebbe pari. Il pedone in a6 invece minaccia di arrivare in a8, controllata dall’alfiere.",
     "t": "Il Nero ha preso in b6. Trova la mossa di Botvinnik."
    },
    {
     "l": 2,
     "s": "7.&nbsp;b5",
     "tito": "Respingere il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/pr1k1pp1/4p1bp/2p5/1PP5/P3KP1P/1R2B1P1/8 b - -&quot;,&quot;prima&quot;:&quot;d7c7&quot;,&quot;sol&quot;:[&quot;b4b5&quot;],&quot;no&quot;:{&quot;b4c5&quot;:&quot;Il cambio lascia al Bianco due pedoni doppiati sulla colonna c e scioglie la maggioranza.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;a3&quot;,&quot;b5&quot;,&quot;c4&quot;],&quot;v&quot;:[&quot;c6&quot;,&quot;a6&quot;]},&quot;si&quot;:&quot;Il re nero resta legato alla difesa, e quello bianco è libero di muoversi.&quot;,&quot;altro&quot;:&quot;Quale pedone può controllare c6?&quot;,&quot;id&quot;:&quot;sc54-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero è venuto da g8 fino a c7 per fermare i pedoni. In b5 il pedone gli toglie la casa c6 e la maggioranza avanza ancora, sempre unita.",
     "t": "Il re nero è arrivato in c7 per fermare i pedoni. Fai avanzare la maggioranza in modo da togliergli la casa c6."
    },
    {
     "l": 3,
     "s": "Re4, Rg4, a6 oppure g4",
     "tito": "Il finale di pedoni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3k4/p7/5p1p/PPp3p1/2P5/5K1P/6P1/8 w - -&quot;,&quot;sol&quot;:[&quot;f3e4&quot;,&quot;f3g4&quot;,&quot;a5a6&quot;,&quot;g2g4&quot;],&quot;no&quot;:{&quot;f3e3&quot;:&quot;Il pedone nero avanza in f5 e chiude la strada al re bianco.&quot;,&quot;b5b6&quot;:&quot;È troppo presto. Dopo il cambio il re nero arriva davanti ai pedoni rimasti.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;a5&quot;,&quot;b5&quot;,&quot;c4&quot;],&quot;v&quot;:[&quot;f5&quot;]},&quot;si&quot;:&quot;Il re nero non può sorvegliare i due lati insieme.&quot;,&quot;altro&quot;:&quot;Il re bianco vuole entrare in f5. Quale mossa lo avvicina?&quot;,&quot;id&quot;:&quot;sc54-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero deve restare vicino ai pedoni a5, b5 e c4. Quello bianco invece può entrare in f5 e catturare i pedoni del lato di re. Le quattro mosse vincono tutte, perché preparano la stessa entrata o tolgono spazio al re nero.",
     "t": "Se il Nero avesse cambiato gli alfieri e le torri si sarebbe arrivati qui. Trova una mossa che vince. Ce n’è più di una."
    },
    {
     "l": 3,
     "s": "58.&nbsp;b5 cxb5 59.&nbsp;c6 bxc4 60.&nbsp;c7",
     "tito": "Preparare la strada",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/p1p1p2p/P1P1Pp1k/bPP2P1P/6K1/8/8 b - -&quot;,&quot;prima&quot;:&quot;a4d1&quot;,&quot;linea&quot;:[&quot;b4b5&quot;,&quot;c6b5&quot;,&quot;c5c6&quot;,&quot;b5c4&quot;,&quot;c6c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc54-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone b si sacrifica, quello in c5 avanza e il Nero non ha pezzi per fermarlo.",
     "t": "Tocca al Bianco, che ha quattro pedoni contro due sul lato di donna.",
     "tag": "Lichess oaItk"
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 2,
     "s": "f6, h6",
     "tito": "Le case scoperte",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r2r1qk1/pbn2p1p/1p2p1p1/4N2B/1PP5/P3Q3/5PPP/3R1RK1 w - -&quot;,&quot;sol&quot;:[&quot;f6&quot;,&quot;h6&quot;],&quot;si&quot;:&quot;Un pedone non torna indietro, quindi la debolezza è permanente.&quot;,&quot;aiuto&quot;:&quot;Un pedone nero controlla le due case in diagonale davanti a sé, verso il basso.&quot;,&quot;id&quot;:&quot;sc54-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone g7 controllava f6 e h6. Avanzando in g6 le ha abbandonate.",
     "t": "Il Nero ha appena spinto il pedone da g7 a g6. Tocca le due case che non controlla più."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Td7",
     "tito": "Che cosa minaccia l’alfiere?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r4qk1/pbn2ppp/1p2p3/4N2B/1PP5/P3Q3/5PPP/3R2K1 b - -&quot;,&quot;prima&quot;:&quot;g7g6&quot;,&quot;sol&quot;:[&quot;d1d7&quot;],&quot;si&quot;:&quot;Il punto f7 crolla. Per questo Kotov ha giocato subito g6.&quot;,&quot;altro&quot;:&quot;La colonna d è del Bianco. Dove può arrivare la torre?&quot;,&quot;id&quot;:&quot;sc54-20&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre entra in settima traversa e attacca f7, già sotto tiro del cavallo. Se il Nero cattura l’alfiere in h5, il Bianco prende in f7 con la torre.",
     "t": "In una variante il Nero cambia le torri prima di attaccare l’alfiere. Punisci l’errore."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Tc8+ Txc8 2.&nbsp;bxc8=D+",
     "tito": "Che cosa si cambia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r4k1/1P3ppp/p2b4/8/8/5B2/5PPP/2R3K1 w - -&quot;,&quot;linea&quot;:[&quot;c1c8&quot;,&quot;b8c8&quot;,&quot;b7c8q&quot;],&quot;si&quot;:&quot;Si cambiano i pezzi che fermano i pedoni e si tengono quelli che li accompagnano.&quot;,&quot;altro&quot;:&quot;Proponi il cambio delle torri con uno scacco.&quot;,&quot;id&quot;:&quot;sc54-21&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in b8 è il solo pezzo che ferma il pedone, quindi va cambiata. L’alfiere in f3 invece protegge b7 e controlla a8, quindi va conservato. Se il Nero si difende con l’alfiere in f8, il Bianco prende la torre in b8.",
     "t": "Il pedone b7 è a un passo dalla promozione, ma la torre nera lo ferma. Trova il cambio che gli apre la strada."
    },
    {
     "l": 3,
     "s": "19.&nbsp;Dxa6+ Rb8 20.&nbsp;d5 c5 21.&nbsp;dxc6",
     "tito": "Un’avanzata al centro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr1b1r/1ppq2pp/R3pp2/4P3/3P4/P3BP2/1P2QP1P/5RK1 b - -&quot;,&quot;prima&quot;:&quot;b7a6&quot;,&quot;linea&quot;:[&quot;e2a6&quot;,&quot;c8b8&quot;,&quot;d4d5&quot;,&quot;c7c5&quot;,&quot;d5c6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc54-22&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna prende il pedone con scacco. Poi il pedone d avanza e apre la diagonale all’alfiere in e3, che punta su a7.",
     "t": "Il Nero ha arroccato lungo e il Bianco ha tre pedoni contro due proprio da quella parte. Tocca al Bianco.",
     "tag": "Lichess QjGW1"
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 2,
     "s": "e7",
     "tito": "Il pericolo da eliminare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;3r2k1/1pp1qppp/p1p5/8/4P3/8/PPP1QPPP/3R2K1 w - -&quot;,&quot;sol&quot;:[&quot;e7&quot;],&quot;per&quot;:{&quot;d8&quot;:&quot;Anche la torre conta, ma da sola minaccia poco. C’è un pezzo che dà scacco in più direzioni.&quot;,&quot;g8&quot;:&quot;Il re non si può cambiare. Cerca un pezzo che può dare scacco.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;f2&quot;,&quot;g2&quot;,&quot;h2&quot;],&quot;b&quot;:[&quot;e7&quot;]},&quot;si&quot;:&quot;Con le donne in gioco un re senza pedoni davanti è in pericolo.&quot;,&quot;aiuto&quot;:&quot;Il Nero ha soltanto due pezzi oltre al re e ai pedoni.&quot;,&quot;id&quot;:&quot;sc54-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo le spinte in f4 e in g4 il re bianco resterebbe scoperto, e la donna nera potrebbe dargli scacco dalle diagonali e dalle colonne. La torre si può cambiare subito in d1 o in d8. Prima di avanzare conviene cambiare le donne.",
     "t": "Il Bianco vorrebbe spingere in f4 e in g4, davanti al proprio re. Tocca il pezzo nero che conviene cambiare per primo, perché è il più pericoloso per un re scoperto."
    },
    {
     "l": 1,
     "s": "Rf2 oppure Rf1",
     "tito": "Il re esce dal riparo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/pp3ppp/8/8/4P3/5P2/P5PP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;g1f2&quot;,&quot;g1f1&quot;],&quot;no&quot;:{&quot;g1h1&quot;:&quot;Il re si allontana dal pedone. Senza pezzi avversari non c’è nessuno da cui nascondersi.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;f2&quot;,&quot;e3&quot;]],&quot;g&quot;:[&quot;e4&quot;]},&quot;si&quot;:&quot;Il re guida la maggioranza.&quot;,&quot;altro&quot;:&quot;Muovi il re verso il centro.&quot;,&quot;id&quot;:&quot;sc54-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Senza donne il re è un pezzo da combattimento. Da f2 può andare in e3 e accompagnare il pedone e4. Anche da f1 arriva al centro in tempo.",
     "t": "Restano solo re e pedoni. Il pedone e4 è il candidato e avrà bisogno di aiuto. Muovi il re nella direzione giusta."
    },
    {
     "l": 1,
     "s": "52.&nbsp;h6 f5+ 53.&nbsp;Rxf5",
     "tito": "Un pedone corre da solo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p2/8/1k2p2P/4K3/5P2/1b4P1/8 b - -&quot;,&quot;prima&quot;:&quot;b5c5&quot;,&quot;linea&quot;:[&quot;h5h6&quot;,&quot;f7f5&quot;,&quot;e4f5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc54-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone h avanza e il Nero deve occuparsene. Il re bianco cattura il pedone f5, che dà scacco ma non è protetto.",
     "t": "Il Bianco ha tre pedoni contro due sul lato di re. Tocca al Bianco.",
     "tag": "Lichess 4bS6C"
    },
    {
     "l": 2,
     "s": "52.&nbsp;gxf4 Rf5 53.&nbsp;Rg3 Re4 54.&nbsp;Rg4",
     "tito": "Il re guida il pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/6kp/8/5R2/6PK/5r1P/8 b - -&quot;,&quot;prima&quot;:&quot;f2f4&quot;,&quot;linea&quot;:[&quot;g3f4&quot;,&quot;g6f5&quot;,&quot;h3g3&quot;,&quot;f5e4&quot;,&quot;g3g4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc54-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco cattura la torre e resta con due pedoni contro uno. Il re gira intorno al pedone f4 e prende la casa g4.",
     "t": "Tocca al Bianco. Prendi e poi trova la strada per il re.",
     "tag": "Lichess 5h6qd"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Senza le donne il re può aiutare i suoi pedoni ad avanzare.&quot;,1,&quot;I pericoli diminuiscono e il re diventa un pezzo attivo.&quot;],[&quot;I pedoni dell’arrocco si possono spingere sempre, se sono in maggioranza.&quot;,0,&quot;Con molti pezzi in gioco il re resterebbe scoperto.&quot;],[&quot;Se l’avversario ha una maggioranza con pedoni doppiati, c’è più tempo per avanzare.&quot;,1,&quot;Il suo pedone passato è difficile da creare.&quot;],[&quot;Un pedone passato creato vicino al re avversario è più veloce.&quot;,0,&quot;Il re avversario può fermarlo subito.&quot;]],&quot;id&quot;:&quot;sc54-27&quot;}\"></div>",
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
     "l": 2,
     "s": "h1, h3",
     "tito": "Il guardiano della colonna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2b4r/2p2pkr/1pp3p1/p3P3/5PP1/6K1/PPP2N2/3RR3 b - -&quot;,&quot;sol&quot;:[&quot;h1&quot;,&quot;h3&quot;],&quot;si&quot;:&quot;Due torri raddoppiate, e nessuna casa utile dove entrare.&quot;,&quot;aiuto&quot;:&quot;Il cavallo si muove a L. Guarda solo la colonna h.&quot;,&quot;id&quot;:&quot;sc54-28&quot;}\"></div>",
     "nr": 1,
     "sv": "Dal cavallo in f2 dipendono h1 e h3. Le torri nere possono arrivare in h2 o h4, ma lì non minacciano nulla.",
     "t": "Il cavallo è appena tornato in f2. Tocca le due case della colonna h che controlla."
    },
    {
     "l": 2,
     "s": "28.&nbsp;g5#",
     "tito": "Il matto evitato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;b6r/2p2K1k/1p3Np1/2p1P3/5PP1/1P6/8/8 b - -&quot;,&quot;prima&quot;:&quot;h7h6&quot;,&quot;sol&quot;:[&quot;g4g5&quot;],&quot;si&quot;:&quot;Matto con un pedone, sostenuto da re e cavallo.&quot;,&quot;altro&quot;:&quot;Quali case restano al re nero? Basta uno scacco.&quot;,&quot;id&quot;:&quot;sc54-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in f6 controlla g8 e h7, il re in f7 controlla g7 e g6. Il pedone in g5 è protetto dal pedone f4.",
     "t": "Il Nero ha preso la torre in a8 e poi ha mosso il re in h6. Matto in una mossa."
    },
    {
     "l": 2,
     "s": "6.&nbsp;e5",
     "tito": "Avanti il candidato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2br3r/1ppn1pk1/p1p3p1/7p/4PPP1/2N1N1KP/PPP5/3RR3 b - -&quot;,&quot;prima&quot;:&quot;d7c5&quot;,&quot;sol&quot;:[&quot;e4e5&quot;],&quot;no&quot;:{&quot;f4f5&quot;:&quot;Sulla colonna f c’è un pedone nero, quindi il pedone f non è il candidato. E il pedone e4 resta attaccato.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;e5&quot;],&quot;v&quot;:[&quot;e6&quot;,&quot;e7&quot;,&quot;e8&quot;]},&quot;si&quot;:&quot;Sarà questo pedone, molte mosse dopo, a decidere la partita.&quot;,&quot;altro&quot;:&quot;Quale pedone bianco non ha avversari sulla propria colonna?&quot;,&quot;id&quot;:&quot;sc54-30&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c5 attaccava e4. Il Nero non ha pedoni sulla colonna e, quindi il pedone e è il candidato. In e5 non è più attaccato e prepara la casa f6 per un cavallo.",
     "t": "Il cavallo nero attacca il pedone e4. Rispondi facendo avanzare il candidato della maggioranza bianca."
    },
    {
     "l": 3,
     "s": "26.&nbsp;Rxf7",
     "tito": "Una torre lasciata in presa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;R3N2r/2p2p1k/1pp2Kp1/4P3/5PP1/1P6/6b1/8 b - -&quot;,&quot;prima&quot;:&quot;c6c5&quot;,&quot;sol&quot;:[&quot;f6f7&quot;],&quot;no&quot;:{&quot;a8d8&quot;:&quot;Anche così il Bianco sta molto meglio, ma c’è una mossa più forte.&quot;},&quot;si&quot;:&quot;La torre può essere presa, ma il re nero non ha scampo.&quot;,&quot;altro&quot;:&quot;Non muovere la torre. Il re nero ha pochissime case.&quot;,&quot;id&quot;:&quot;sc54-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re cattura in f7 e minaccia di dare matto con il cavallo in f6 e il pedone in g5. Se l’alfiere prende la torre in a8, il matto arriva davvero.",
     "t": "Con c5 il Nero attacca la torre in a8. Trova la risposta di Cruz."
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 1,
     "s": "e5",
     "tito": "La spinta da impedire",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bqkb1r/pp3ppp/2n1pn2/2Pp2B1/3P4/2N5/PP3PPP/R2QKBNR b KQkq -&quot;,&quot;sol&quot;:[&quot;e5&quot;],&quot;si&quot;:&quot;È la spinta che può distruggere la catena bianca.&quot;,&quot;aiuto&quot;:&quot;Quale pedone nero può attaccare d4?&quot;,&quot;id&quot;:&quot;sc54-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e5 attaccherebbe d4, che sostiene c5. Per questo il Bianco cambia i pezzi che appoggiano la spinta.",
     "t": "Il Bianco ha appena giocato c5. Tocca la casa in cui il Nero vuole spingere per reagire al centro."
    },
    {
     "l": 2,
     "s": "10.&nbsp;Axc6",
     "tito": "Togliere un sostegno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pp2bppp/2n1pn2/1BPp2B1/3P4/2N2N2/PP3PPP/R2QK2R b KQ -&quot;,&quot;prima&quot;:&quot;c8d7&quot;,&quot;sol&quot;:[&quot;b5c6&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;e5&quot;],&quot;g&quot;:[&quot;c5&quot;,&quot;d4&quot;]},&quot;si&quot;:&quot;Prima si ferma la reazione, poi si avanza.&quot;,&quot;altro&quot;:&quot;Quale cavallo nero controlla e5? Chi lo può catturare?&quot;,&quot;id&quot;:&quot;sc54-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c6 controlla e5 e attacca d4. Senza di lui la reazione del Nero al centro è più difficile, e la maggioranza bianca può avanzare con calma.",
     "t": "Il Nero sogna la spinta in e5. Elimina il cavallo che la sostiene."
    },
    {
     "l": 2,
     "s": "Il pedone c5, che diventa passato e protetto.",
     "tito": "Se il Nero blocca",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2r1r1k1/4qppp/p1b1p3/1pPp4/PP1P4/2N5/2Q2PPP/R3R1K1 w - b6&quot;,&quot;sol&quot;:[&quot;c5&quot;],&quot;si&quot;:&quot;È passato ed è protetto dal pedone b4.&quot;,&quot;aiuto&quot;:&quot;Quale pedone bianco non ha più pedoni neri davanti né sulle colonne vicine?&quot;,&quot;id&quot;:&quot;sc54-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo b5 sulla colonna b e sulla colonna d nessun pedone nero può più catturare in c6. Il pedone b4 protegge c5.",
     "t": "Dopo a4 il Nero avrebbe potuto rispondere b5. Quale pedone bianco sarebbe diventato passato?"
    },
    {
     "l": 2,
     "s": "12.&nbsp;c5 Dxb5 13.&nbsp;Axb5",
     "tito": "Avanti con guadagno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr1b1r/ppp1pppp/1qn2nb1/1N6/2PP2P1/5N1P/PP1BBP2/R2QK2R b KQ -&quot;,&quot;prima&quot;:&quot;a7a6&quot;,&quot;linea&quot;:[&quot;c4c5&quot;,&quot;b6b5&quot;,&quot;e2b5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc54-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone c attacca la donna, che non ha case sicure. L’alfiere in e2 protegge il cavallo in b5 e l’alfiere in d2 controlla a5.",
     "t": "Il Bianco ha quattro pedoni contro tre sul lato di donna. Tocca al Bianco.",
     "tag": "Lichess yEFQI"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Una maggioranza può essere creata già in apertura.&quot;,1,&quot;Nell’attacco Panov basta la spinta in c5.&quot;],[&quot;Appena si ha una maggioranza bisogna spingerla.&quot;,0,&quot;Prima si completa lo sviluppo e si ferma la reazione avversaria.&quot;],[&quot;Chiudere il centro toglie all’avversario una parte del suo gioco.&quot;,1,&quot;Purché non riesca a riaprirlo con una spinta.&quot;],[&quot;Contro il re i pedoni servono soprattutto ad aprire linee.&quot;,1,&quot;Il pedone passato, in quel caso, è secondario.&quot;]],&quot;id&quot;:&quot;sc54-36&quot;}\"></div>",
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
     "s": "c5",
     "tito": "La casa del blocco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/p2n1ppp/1p2p3/1P6/2P5/P4N2/5PPP/6K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c5&quot;],&quot;si&quot;:&quot;Da d7 il cavallo ci arriva con una mossa.&quot;,&quot;aiuto&quot;:&quot;Il candidato è il pedone c4. Quale casa ha davanti?&quot;,&quot;id&quot;:&quot;sc54-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone c4 è il candidato. Il pezzo che si mette in c5 lo ferma, e dopo la spinta in b5 nessun pedone bianco controlla quella casa.",
     "t": "Il Bianco ha spinto in b5. Tocca la casa in cui il cavallo nero ferma il candidato."
    },
    {
     "l": 2,
     "s": "c4",
     "tito": "Chi guida l’avanzata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;6k1/p2n1ppp/1p2p3/8/1PP5/P4N2/5PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;c4&quot;],&quot;per&quot;:{&quot;b4&quot;:&quot;Se avanza questo, il cavallo nero salta in c5 e blocca tutti.&quot;,&quot;a3&quot;:&quot;Questo ha davanti il pedone nero in a7 e può solo aiutare i compagni.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;c4&quot;],&quot;r&quot;:[&quot;c5&quot;]},&quot;si&quot;:&quot;E prima conviene controllare la casa c5.&quot;,&quot;aiuto&quot;:&quot;Cerca il candidato fra i tre pedoni del lato di donna.&quot;,&quot;id&quot;:&quot;sc54-38&quot;}\"></div>",
     "nr": 1,
     "sv": "Il candidato è il pedone c, perché davanti a lui non ci sono pedoni neri. Se parte il pedone b, la casa c5 diventa un appoggio per il cavallo nero.",
     "t": "Il Bianco vuole far valere la maggioranza sul lato di donna. Tocca il pedone che dovrà guidare l’avanzata, quando sarà preparata."
    },
    {
     "l": 2,
     "s": "68…&nbsp;Rd5 69.&nbsp;h4 gxh4 70.&nbsp;g5 hxg5",
     "tito": "Il centro come rifugio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3k3p/6p1/3Pp1P1/7P/5K2/8 w - -&quot;,&quot;prima&quot;:&quot;f2e3&quot;,&quot;linea&quot;:[&quot;d6d5&quot;,&quot;h3h4&quot;,&quot;g5h4&quot;,&quot;g4g5&quot;,&quot;h6g5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc54-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re in d5 ferma il pedone d4 e protegge e4. Le spinte bianche sul lato di re finiscono in una serie di cambi da cui il Nero esce con più pedoni.",
     "t": "Tocca al Nero. Dove deve andare il re?",
     "tag": "Lichess szPDE"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Quattro difese",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Il cavallo è un buon pezzo per bloccare un candidato.&quot;,1,&quot;Da lì continua a controllare altre case.&quot;],[&quot;Contro una maggioranza lontana il re deve restare nell’arrocco fino alla fine.&quot;,0,&quot;Nel finale deve avvicinarsi ai pedoni.&quot;],[&quot;Una spinta al centro può essere la difesa migliore.&quot;,1,&quot;Toglie sostegno ai pedoni che avanzano sul lato.&quot;],[&quot;Chi difende dovrebbe cercare di usare la propria maggioranza.&quot;,1,&quot;Costringe l’avversario a dividere i pezzi.&quot;]],&quot;id&quot;:&quot;sc54-40&quot;}\"></div>",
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
     "l": 2,
     "s": "13.&nbsp;hxg6",
     "tito": "Il lavoro del pedone h",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1rk1/ppp1npbp/3pn1p1/4p2P/4P3/2PPNN2/PPB2PP1/R1BQK2R b KQ -&quot;,&quot;prima&quot;:&quot;d6d5&quot;,&quot;sol&quot;:[&quot;h5g6&quot;],&quot;no&quot;:{&quot;h5h6&quot;:&quot;Il pedone attacca l’alfiere, ma così la colonna h rimane chiusa.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;h1&quot;,&quot;h7&quot;,1]]},&quot;si&quot;:&quot;La torre è già al posto giusto.&quot;,&quot;altro&quot;:&quot;Una colonna si apre quando il pedone cattura e se ne va.&quot;,&quot;id&quot;:&quot;sc54-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone h è partito da h2 per questo. Con il cambio in g6 la colonna si apre e la torre in h1 attacca h7 senza essersi mossa.",
     "t": "Steinitz ha spinto il pedone h prima di arroccare. Ora apri la colonna alla torre in h1."
    },
    {
     "l": 3,
     "s": "23.&nbsp;Txh7+",
     "tito": "Se il cavallo riprende",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4rr1k/1ppb2bp/2q1n1p1/p7/3N4/1BP1B3/PP3PP1/2KR1Q1R b - -&quot;,&quot;prima&quot;:&quot;e6d4&quot;,&quot;sol&quot;:[&quot;h1h7&quot;],&quot;si&quot;:&quot;Stessa idea della partita, con una torre in meno da sacrificare.&quot;,&quot;altro&quot;:&quot;La donna in f1 aspetta di passare in h1. Libera la strada.&quot;,&quot;id&quot;:&quot;sc54-42&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si sacrifica in h7. Il re deve catturarla e la donna entra in h1 con scacco. Seguono Ah6 e il matto.",
     "t": "Nella partita il Nero ha preso in d4 con l’alfiere. Che cosa sarebbe successo con il cavallo?"
    },
    {
     "l": 2,
     "s": "27.&nbsp;Dh4+ Re5 28.&nbsp;Dxd4+ Rf5 29.&nbsp;Df4#",
     "tito": "La caccia finale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4rr2/1ppb2k1/2q3pB/p7/3n4/1BP5/PP3PP1/2K4Q b - -&quot;,&quot;prima&quot;:&quot;g7f6&quot;,&quot;linea&quot;:[&quot;h1h4&quot;,&quot;f6e5&quot;,&quot;h4d4&quot;,&quot;e5f5&quot;,&quot;d4f4&quot;],&quot;si&quot;:&quot;Il re nero è stato portato da h8 a f5.&quot;,&quot;altro&quot;:&quot;Comincia con uno scacco che attacca anche il cavallo in d4.&quot;,&quot;id&quot;:&quot;sc54-43&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna insegue il re e cattura il cavallo con scacco. In f4 dà matto, protetta dall’alfiere in h6.",
     "t": "Concludi come Steinitz. Matto in tre mosse."
    },
    {
     "l": 1,
     "s": "21.&nbsp;d4 exd4 22.&nbsp;Cxd4 Axd4 23.&nbsp;Txd4 Cxd4 24.&nbsp;Txh7+ Rxh7",
     "tito": "Le mosse dell’attacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;4rr1k/1ppb2bp/2q1n1p1/p3p3/8/1BPPBN2/PP3PP1/2KR1Q1R w - -&quot;,&quot;mosse&quot;:[&quot;d3d4&quot;,&quot;e5d4&quot;,&quot;f3d4&quot;,&quot;g7d4&quot;,&quot;d1d4&quot;,&quot;e6d4&quot;,&quot;h1h7&quot;,&quot;h8h7&quot;],&quot;note&quot;:{&quot;5&quot;:&quot;La torre prende l’alfiere che proteggeva il re.&quot;,&quot;7&quot;:&quot;Il secondo sacrificio.&quot;},&quot;si&quot;:&quot;Il re nero è uscito dal suo riparo.&quot;,&quot;id&quot;:&quot;sc54-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco apre il centro, cede una torre per l’alfiere e poi si prepara al sacrificio in h7.",
     "t": "Gioca le mosse scritte, per il Bianco e per il Nero."
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc54.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Dieci finali presi da partite giocate su Lichess. In ognuno una maggioranza di pedoni decide la partita. Prima di muovere cerca il candidato.",
    "es": [
     {
      "l": 1,
      "s": "44.&nbsp;c6 bxc6 45.&nbsp;bxc6 Cb2 46.&nbsp;c7",
      "tito": "Due contro uno",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/1p6/3K3p/1PP3p1/1n6/8/6P1/8 b - -&quot;,&quot;prima&quot;:&quot;b4d3&quot;,&quot;linea&quot;:[&quot;c5c6&quot;,&quot;b7c6&quot;,&quot;b5c6&quot;,&quot;d3b2&quot;,&quot;c6c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc54-45&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone c si offre in c6. Il cavallo nero non riesce a raggiungere in tempo la casa c8.",
      "t": "Tocca al Bianco. Fai passare un pedone.",
      "tag": "Lichess WrmvB"
     },
     {
      "l": 2,
      "s": "80.&nbsp;Ae6 Axe6 81.&nbsp;fxe6",
      "tito": "L’alfiere si offre",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3B2P1/3b1p2/4kP2/p7/Pb6/1P1K4/8 b - -&quot;,&quot;prima&quot;:&quot;b3f7&quot;,&quot;linea&quot;:[&quot;d7e6&quot;,&quot;f7e6&quot;,&quot;f5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc54-46&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere si fa catturare in e6 e il pedone f riprende. I pedoni in e6 e g7 sono troppi per un alfiere solo.",
      "t": "Tocca al Bianco, che ha già un pedone in g7.",
      "tag": "Lichess xYKPZ"
     },
     {
      "l": 2,
      "s": "45.&nbsp;Txd1 Rxd1 46.&nbsp;g5 fxg5 47.&nbsp;fxg5 Th8 48.&nbsp;g6",
      "tito": "Senza torri è più semplice",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r3/7P/5p2/8/p4PP1/P4K2/2kp4/7R b - -&quot;,&quot;prima&quot;:&quot;d2d1q&quot;,&quot;linea&quot;:[&quot;h1d1&quot;,&quot;c2d1&quot;,&quot;g4g5&quot;,&quot;f6g5&quot;,&quot;f4g5&quot;,&quot;e8h8&quot;,&quot;g5g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc54-47&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cambio delle torri allontana il re nero. Poi la maggioranza del lato di re avanza e un pedone va a sostenere quello in h7.",
      "t": "Tocca al Bianco. Semplifica e poi avanza.",
      "tag": "Lichess k4N65"
     },
     {
      "l": 2,
      "s": "53…&nbsp;b3 54.&nbsp;axb3 a3",
      "tito": "Un pedone per una corsa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/8/8/7B/pp3K1P/8/P7/8 w - -&quot;,&quot;prima&quot;:&quot;f4e4&quot;,&quot;linea&quot;:[&quot;b4b3&quot;,&quot;a2b3&quot;,&quot;a4a3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc54-48&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone b si sacrifica in b3 e quello a corre. Il re e l’alfiere bianchi arrivano tardi.",
      "t": "Tocca al Nero, che ha due pedoni contro uno sul lato di donna.",
      "tag": "Lichess mST1c"
     },
     {
      "l": 2,
      "s": "42.&nbsp;b5 axb5 43.&nbsp;a6",
      "tito": "Il pedone sotto gli occhi del cavallo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2p5/p2p3k/P2Pp2P/1PPnP3/8/1K6/8 b - -&quot;,&quot;prima&quot;:&quot;c7c5&quot;,&quot;linea&quot;:[&quot;b4b5&quot;,&quot;a6b5&quot;,&quot;a5a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc54-49&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone b si sacrifica e il pedone a passa. Il cavallo potrebbe fermarlo da c6, ma lì il pedone d5 lo cattura.",
      "t": "Tocca al Bianco. Il cavallo nero in d4 sembra controllare tutto.",
      "tag": "Lichess GuXUg"
     },
     {
      "l": 3,
      "s": "35…&nbsp;Txf3 36.&nbsp;gxf3 c5 37.&nbsp;bxc5 b4 38.&nbsp;cxb4 c3",
      "tito": "Tre passi della maggioranza",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/k1p5/p7/Pp3R1p/1Pp5/2P1r3/6PP/6K1 w - -&quot;,&quot;prima&quot;:&quot;f5f3&quot;,&quot;linea&quot;:[&quot;e3f3&quot;,&quot;g2f3&quot;,&quot;c7c5&quot;,&quot;b4c5&quot;,&quot;b5b4&quot;,&quot;c3b4&quot;,&quot;c4c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc54-50&quot;}\"></div>",
      "nr": 1,
      "sv": "Il Nero cede la torre per il cavallo e poi sacrifica due pedoni uno dopo l’altro. Il pedone c arriva in fondo.",
      "t": "Tocca al Nero. Comincia con una cattura e poi rompi con i pedoni.",
      "tag": "Lichess QTpAf"
     },
     {
      "l": 3,
      "s": "47…&nbsp;a5 48.&nbsp;Rf5 b4 49.&nbsp;axb4 a4",
      "tito": "Le case del re",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4k3/p7/1pp3K1/6P1/P1P5/8/8 w - -&quot;,&quot;prima&quot;:&quot;g5g6&quot;,&quot;linea&quot;:[&quot;a6a5&quot;,&quot;g6f5&quot;,&quot;b5b4&quot;,&quot;a3b4&quot;,&quot;a5a4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc54-51&quot;}\"></div>",
      "nr": 1,
      "sv": "I pedoni a e b avanzano insieme e il pedone in a4 passa. Il re bianco si trova dall’altra parte della scacchiera.",
      "t": "Tocca al Nero, che ha tre pedoni contro due sul lato di donna.",
      "tag": "Lichess pMdR5"
     },
     {
      "l": 3,
      "s": "43…&nbsp;b3 44.&nbsp;axb3 a3",
      "tito": "Due esche",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/8/3N4/3n4/pp1P2PP/2p5/P7/2K5 w - -&quot;,&quot;prima&quot;:&quot;d6b7&quot;,&quot;linea&quot;:[&quot;b4b3&quot;,&quot;a2b3&quot;,&quot;a4a3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc54-52&quot;}\"></div>",
      "nr": 1,
      "sv": "Dopo b3 e axb3 il Nero spinge in a3. I pedoni a3 e c3 si aiutano a distanza e il re bianco non può fermarli entrambi.",
      "t": "Tocca al Nero. Il re bianco è vicino, ma non basta.",
      "tag": "Lichess HB9GN"
     },
     {
      "l": 3,
      "s": "51…&nbsp;g4 52.&nbsp;hxg4 h3 53.&nbsp;Te7 h2",
      "tito": "Vicino alla promozione",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p2R3/p7/P5p1/3K1k1p/7P/6b1/8 w - -&quot;,&quot;prima&quot;:&quot;e7e3&quot;,&quot;linea&quot;:[&quot;g5g4&quot;,&quot;h3g4&quot;,&quot;h4h3&quot;,&quot;e3e7&quot;,&quot;h3h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc54-53&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone g si offre e il pedone h passa. L’alfiere in g2 protegge la casa h1, e la torre dovrà sacrificarsi per il pedone.",
      "t": "Tocca al Nero. Quale pedone può passare sul lato di re?",
      "tag": "Lichess r6jRl"
     },
     {
      "l": 3,
      "s": "44…&nbsp;c4+ 45.&nbsp;bxc4+ bxc4+ 46.&nbsp;Re3 c3",
      "tito": "Lo scacco dei pedoni",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/6p1/pppk1p2/5P2/1P1K4/P5PP/8 w - -&quot;,&quot;prima&quot;:&quot;h2h3&quot;,&quot;linea&quot;:[&quot;c5c4&quot;,&quot;b3c4&quot;,&quot;b5c4&quot;,&quot;d3e3&quot;,&quot;c4c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc54-54&quot;}\"></div>",
      "nr": 1,
      "sv": "Le catture dei pedoni avvengono con scacco e il Bianco non ha tempo di organizzarsi. Il pedone c è passato, il re bianco deve inseguirlo e quello nero va a prendere i pedoni dell’altro lato.",
      "t": "Tocca al Nero, che ha tre pedoni contro due sul lato di donna.",
      "tag": "Lichess SlE4p"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: far valere la maggioranza",
  "gruppi": [
   {
    "istr": "Venti finali in cui una maggioranza di pedoni diventa un pedone passato, dal più facile al più difficile.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6K1/4pB2/3kP3/pp6/7P/P7/8 w - -&quot;,&quot;prima&quot;:&quot;g7f7&quot;,&quot;linea&quot;:[&quot;b4b3&quot;,&quot;a2b3&quot;,&quot;a4b3&quot;,&quot;h3h4&quot;,&quot;b3b2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone b passa. L’alfiere in f6 non può intervenire, perché il suo stesso pedone in e5 gli chiude la diagonale.&quot;,&quot;id&quot;:&quot;li-T5iQQ&quot;,&quot;tit&quot;:&quot;Lichess T5iQQ · difficoltà 731&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5pb1/6pp/3kp3/6P1/PKr2P1P/4N3/8 w - -&quot;,&quot;prima&quot;:&quot;b3c3&quot;,&quot;linea&quot;:[&quot;e5e4&quot;,&quot;c3d2&quot;,&quot;e4f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone dà scacco, cattura in f3 e attacca il cavallo.&quot;,&quot;id&quot;:&quot;li-msipI&quot;,&quot;tit&quot;:&quot;Lichess msipI · difficoltà 849&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/pp6/5ppk/7p/5P1B/8/P4K2/8 w - -&quot;,&quot;prima&quot;:&quot;f2g3&quot;,&quot;linea&quot;:[&quot;g6g5&quot;,&quot;g3h3&quot;,&quot;g5h4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;I pedoni della maggioranza chiudono l’alfiere in h4, che non ha più case.&quot;,&quot;id&quot;:&quot;li-8qWgs&quot;,&quot;tit&quot;:&quot;Lichess 8qWgs · difficoltà 863&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/7p/1ppk3P/6K1/1P3N2/8 w - -&quot;,&quot;prima&quot;:&quot;g3f4&quot;,&quot;linea&quot;:[&quot;c4c3&quot;,&quot;b2c3&quot;,&quot;b4c3&quot;,&quot;f2e4&quot;,&quot;c3c2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone c si apre la strada e il cavallo non riesce a fermarlo.&quot;,&quot;id&quot;:&quot;li-f1982&quot;,&quot;tit&quot;:&quot;Lichess f1982 · difficoltà 962&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/4k3/1P1p2p1/3P1p2/P5p1/4NP2/K7 w - -&quot;,&quot;prima&quot;:&quot;f2g3&quot;,&quot;linea&quot;:[&quot;f4f3&quot;,&quot;e2c3&quot;,&quot;f3f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone attacca il cavallo e poi arriva in seconda traversa. Nessuno può più fermarlo.&quot;,&quot;id&quot;:&quot;li-Cjh4A&quot;,&quot;tit&quot;:&quot;Lichess Cjh4A · difficoltà 1054&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3b4/3p4/3Pp3/1pPp1pPp/1P1P3k/5K2/3B4 b - -&quot;,&quot;prima&quot;:&quot;d7g4&quot;,&quot;linea&quot;:[&quot;d1g4&quot;,&quot;h3g4&quot;,&quot;c4c5&quot;,&quot;d6c5&quot;,&quot;d5d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cambio degli alfieri allontana il re nero. La rottura in c5 fa passare il pedone d.&quot;,&quot;id&quot;:&quot;li-2KlC6&quot;,&quot;tit&quot;:&quot;Lichess 2KlC6 · difficoltà 1166&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/2r1b2p/1p4p1/4pp2/P1P5/1B3P1P/4KP2/3R4 b - -&quot;,&quot;prima&quot;:&quot;f8f7&quot;,&quot;linea&quot;:[&quot;c4c5&quot;,&quot;f7g7&quot;,&quot;c5b6&quot;,&quot;c7b7&quot;,&quot;a4a5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La spinta scopre lo scacco dell’alfiere. Il Bianco cattura in b6 e il pedone a lo sostiene.&quot;,&quot;id&quot;:&quot;li-1xb2a&quot;,&quot;tit&quot;:&quot;Lichess 1xb2a · difficoltà 1199&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/p3pp2/1p4k1/1P1P2Pp/P4K1P/8/8 b - -&quot;,&quot;prima&quot;:&quot;f6f5&quot;,&quot;linea&quot;:[&quot;g4f5&quot;,&quot;g5f5&quot;,&quot;f3e3&quot;,&quot;e6e5&quot;,&quot;d4d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Dopo il cambio in f5 il pedone d avanza ed è passato.&quot;,&quot;id&quot;:&quot;li-GgA8E&quot;,&quot;tit&quot;:&quot;Lichess GgA8E · difficoltà 1435&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/pp6/3k3p/5Kp1/3P1p2/2P5/PP4PP/8 w - -&quot;,&quot;prima&quot;:&quot;f5g6&quot;,&quot;linea&quot;:[&quot;g5g4&quot;,&quot;g6f5&quot;,&quot;f4f3&quot;,&quot;g2f3&quot;,&quot;g4f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;I pedoni g e f avanzano insieme e quello in f3 è passato.&quot;,&quot;id&quot;:&quot;li-PgYR2&quot;,&quot;tit&quot;:&quot;Lichess PgYR2 · difficoltà 1520&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2p5/p7/3P1pk1/2P5/1P3K2/8/8 b - -&quot;,&quot;prima&quot;:&quot;g5f6&quot;,&quot;linea&quot;:[&quot;f3f4&quot;,&quot;c7c5&quot;,&quot;d5c6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re ferma il pedone f5. Se il Nero passa accanto a d5, la presa en passant crea un pedone passato.&quot;,&quot;id&quot;:&quot;li-T7KGO&quot;,&quot;tit&quot;:&quot;Lichess T7KGO · difficoltà 1575&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5kb1/8/p4N2/3p4/2p2K2/P1P5/8 w - -&quot;,&quot;prima&quot;:&quot;f5g7&quot;,&quot;linea&quot;:[&quot;d4d3&quot;,&quot;c2d3&quot;,&quot;c3c2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Un pedone si sacrifica in d3 e l’altro arriva in c2.&quot;,&quot;id&quot;:&quot;li-8OZlo&quot;,&quot;tit&quot;:&quot;Lichess 8OZlo · difficoltà 1605&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4k3/5p1p/4p1p1/p3P3/PppN4/4P2P/1P3PP1/5K2 w - -&quot;,&quot;prima&quot;:&quot;d4c6&quot;,&quot;linea&quot;:[&quot;c4c3&quot;,&quot;b2c3&quot;,&quot;b4b3&quot;,&quot;c6a5&quot;,&quot;b3b2&quot;,&quot;a5c4&quot;,&quot;b2b1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone c si offre, quello b corre alla promozione mentre il cavallo prende un pedone.&quot;,&quot;id&quot;:&quot;li-ZJBZ6&quot;,&quot;tit&quot;:&quot;Lichess ZJBZ6 · difficoltà 1649&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7B/5k2/2p5/1p3P1K/p1pP4/2P5/1P6/8 w - -&quot;,&quot;prima&quot;:&quot;f5f6&quot;,&quot;linea&quot;:[&quot;b5b4&quot;,&quot;c3b4&quot;,&quot;c4c3&quot;,&quot;b2c3&quot;,&quot;a4a3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Due sacrifici di seguito aprono la strada al pedone a.&quot;,&quot;id&quot;:&quot;li-3Lnjy&quot;,&quot;tit&quot;:&quot;Lichess 3Lnjy · difficoltà 1683&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5pp1/1k6/1n2P2P/2K2P2/7P/8/8 b - -&quot;,&quot;prima&quot;:&quot;b5c7&quot;,&quot;linea&quot;:[&quot;f4f5&quot;,&quot;b6c6&quot;,&quot;f5f6&quot;,&quot;g7f6&quot;,&quot;h5h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La spinta in f6 obbliga il Nero a catturare e il pedone h passa.&quot;,&quot;id&quot;:&quot;li-D3cV2&quot;,&quot;tit&quot;:&quot;Lichess D3cV2 · difficoltà 1750&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/7p/2k2pp1/2P5/pK4P1/P6P/8 w - -&quot;,&quot;prima&quot;:&quot;b3a3&quot;,&quot;linea&quot;:[&quot;f5f4&quot;,&quot;g3f4&quot;,&quot;g5f4&quot;,&quot;a3b3&quot;,&quot;f4f3&quot;,&quot;b3c2&quot;,&quot;f3f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La maggioranza del lato di re produce un pedone passato che il re bianco non raggiunge.&quot;,&quot;id&quot;:&quot;li-Ae743&quot;,&quot;tit&quot;:&quot;Lichess Ae743 · difficoltà 1872&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3K1kp1/4p2p/3pP3/4nPP1/7P/8/8 b - -&quot;,&quot;prima&quot;:&quot;e4f2&quot;,&quot;linea&quot;:[&quot;f4f5&quot;,&quot;e6f5&quot;,&quot;e5e6&quot;,&quot;f7f6&quot;,&quot;e6e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone f si sacrifica e il pedone e avanza con scacco.&quot;,&quot;id&quot;:&quot;li-p8r5c&quot;,&quot;tit&quot;:&quot;Lichess p8r5c · difficoltà 1877&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/p3P3/1kpp1P2/5K2/P1P5/8 w - -&quot;,&quot;prima&quot;:&quot;f3e4&quot;,&quot;linea&quot;:[&quot;d4d3&quot;,&quot;c2d3&quot;,&quot;c4c3&quot;,&quot;e4e3&quot;,&quot;b4a3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone d si offre, quello c passa e il re nero lo va a sostenere.&quot;,&quot;id&quot;:&quot;li-akTFj&quot;,&quot;tit&quot;:&quot;Lichess akTFj · difficoltà 2052&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p6p/1p6/5p1P/P7/6PK/6P1/3k4 w - -&quot;,&quot;prima&quot;:&quot;h3h4&quot;,&quot;linea&quot;:[&quot;a7a6&quot;,&quot;h4g5&quot;,&quot;b6b5&quot;,&quot;a4b5&quot;,&quot;a6b5&quot;,&quot;g5h6&quot;,&quot;b5b4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re bianco è lontano e i due pedoni del lato di donna avanzano senza ostacoli.&quot;,&quot;id&quot;:&quot;li-6mh1b&quot;,&quot;tit&quot;:&quot;Lichess 6mh1b · difficoltà 2255&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7p/8/1p1p2PP/3k3B/1P3K2/3b4/8 b - -&quot;,&quot;prima&quot;:&quot;d4c3&quot;,&quot;linea&quot;:[&quot;h4e1&quot;,&quot;d2e1&quot;,&quot;g5g6&quot;,&quot;h7g6&quot;,&quot;h5g6&quot;,&quot;c3b3&quot;,&quot;g6g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere si offre per deviare quello nero dalla diagonale. Poi il pedone g passa.&quot;,&quot;id&quot;:&quot;li-sK5EH&quot;,&quot;tit&quot;:&quot;Lichess sK5EH · difficoltà 2258&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p7/3k2pp/PP2p3/2K3p1/5P1P/8/8 w - -&quot;,&quot;prima&quot;:&quot;h3g4&quot;,&quot;linea&quot;:[&quot;h6h5&quot;,&quot;g4h5&quot;,&quot;g6h5&quot;,&quot;c4d3&quot;,&quot;h5h4&quot;,&quot;b5b6&quot;,&quot;a7b6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone h crea un pedone passato dall’altra parte, dove il re bianco non arriva.&quot;,&quot;id&quot;:&quot;li-s3PWG&quot;,&quot;tit&quot;:&quot;Lichess s3PWG · difficoltà 2270&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Conta i pedoni sui due lati e cerca il candidato. A volte bisogna sacrificarne uno per far passare l’altro.&quot;},&quot;id&quot;:&quot;sc54-55&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
