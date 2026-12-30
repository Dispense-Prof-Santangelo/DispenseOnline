/* SCACCHI, CAPITOLO 26 — testi originali. File generato da SCACCHI/generatori/cap26.py: non modificare a mano. */
LIBRO.capitoli.sc26.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "g8, g7 e g6",
     "tito": "Le case del re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/7k/8/8/8/8/8/1K5R b - -&quot;,&quot;sol&quot;:[&quot;g8&quot;,&quot;g7&quot;,&quot;g6&quot;],&quot;si&quot;:&quot;Tutta la colonna g è libera. Per dare matto bisogna chiuderla.&quot;,&quot;aiuto&quot;:&quot;Il re deve lasciare la colonna h.&quot;,&quot;id&quot;:&quot;sc26-1&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre controlla l’intera colonna h, comprese le case h8 e h6 alle spalle e davanti al re.",
     "t": "La torre in h1 dà scacco. Tocca tutte le case in cui il re nero può andare."
    },
    {
     "l": 2,
     "s": "e7",
     "tito": "Il posto del cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/6pk/8/8/8/7R/8/1K6 w - -&quot;,&quot;sol&quot;:[&quot;e7&quot;],&quot;si&quot;:&quot;Con il cavallo in e7 questa posizione sarebbe già matto.&quot;,&quot;aiuto&quot;:&quot;Trova le case da cui un cavallo raggiunge g8, poi controlla quale di loro vede anche g6.&quot;,&quot;id&quot;:&quot;sc26-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Da f6 il cavallo controlla g8 ma non g6. Da e5, f4, f8, h4 e h8 controlla g6 ma non g8. Solo da e7 le controlla insieme.",
     "t": "In quale casa deve trovarsi un cavallo bianco per togliere al re nero sia g8 sia g6? Toccala."
    },
    {
     "l": 1,
     "s": "a2, b3, c4, d5, e6 oppure f7",
     "tito": "Un compagno che lavora da lontano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;7k/6p1/8/8/8/7R/8/1K6 b - -&quot;,&quot;pezzo&quot;:&quot;wB&quot;,&quot;sol&quot;:[&quot;a2&quot;,&quot;b3&quot;,&quot;c4&quot;,&quot;d5&quot;,&quot;e6&quot;,&quot;f7&quot;],&quot;si&quot;:&quot;È matto. L’alfiere copre le diagonali, che la torre non controlla, e può farlo restando lontano dal re.&quot;,&quot;no&quot;:{&quot;g8&quot;:&quot;Qui il re lo cattura.&quot;,&quot;h7&quot;:&quot;Qui il re lo cattura, e l’alfiere chiude la strada alla torre.&quot;},&quot;altro&quot;:&quot;Il re può ancora andare in g8, oppure l’alfiere ha chiuso la colonna h. Da quali case si vede g8?&quot;,&quot;dopo&quot;:{&quot;r&quot;:[&quot;g8&quot;]},&quot;id&quot;:&quot;sc26-3&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre controlla h7 e la colonna h, il pedone nero occupa g7. Resta g8, che l’alfiere vede da qualunque casa della diagonale a2–g8.",
     "t": "La torre dà scacco, ma al re resta una casa. Metti un alfiere bianco in modo che sia matto. Le case giuste sono più di una, ne basta una."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Una torre che dà scacco lungo la colonna h toglie al re sia h8 sia h6.&quot;,1,&quot;Anche la casa dietro al re resta sulla linea della torre.&quot;],[&quot;Un alfiere campochiaro può togliere al re sia g8 sia g7.&quot;,0,&quot;Le due case hanno colori diversi, e l’alfiere ne vede uno solo.&quot;],[&quot;Un pedone nero in g7 può danneggiare il proprio re.&quot;,1,&quot;Occupa una casa che poteva servire per fuggire.&quot;],[&quot;Il cavallo aiuta bene la torre anche dall’altra parte della scacchiera.&quot;,0,&quot;È un pezzo a corto raggio e deve avvicinarsi al re.&quot;]],&quot;id&quot;:&quot;sc26-4&quot;}\"></div>",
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
     "s": "33.&nbsp;Th4#",
     "tito": "La quarta traversa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3q1/1b3p1k/pp2pBpQ/2r1P3/2PR2R1/5P1P/P5PK/8 b - -&quot;,&quot;prima&quot;:&quot;h7h6&quot;,&quot;linea&quot;:[&quot;g4h4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-5&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre arriva in h4 e dà scacco lungo la colonna. L’alfiere in f6 controlla g7 e g5, il pedone nero occupa g6.",
     "t": "L’alfiere è già al suo posto. Dai matto in una mossa.",
     "tag": "Lichess 3kkne"
    },
    {
     "l": 1,
     "s": "25.&nbsp;Txh5#",
     "tito": "Un alfiere che inchioda",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5rk/1bq2pb1/p3pBp1/4p2Q/P2p4/1P1B3R/2P2PPP/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;g6h5&quot;,&quot;linea&quot;:[&quot;h3h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-6&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura in h5 con scacco. L’alfiere nero in g7 non può mettersi in h6, perché quello bianco in f6 lo inchioda al re. La casa h7 è controllata dalla torre.",
     "t": "Dai matto in una mossa. L’alfiere bianco in f6 fa due lavori.",
     "tag": "Lichess bRey6"
    },
    {
     "l": 1,
     "s": "55…&nbsp;Th6#",
     "tito": "Attenti al colore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1R6/6kp/4r3/8/1Ppb1p2/7K/4b1P1/3R4 w - -&quot;,&quot;prima&quot;:&quot;d1d4&quot;,&quot;linea&quot;:[&quot;e6h6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-7&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in e2 controlla g4, il pedone in f4 controlla g3, il pedone bianco occupa g2. Alla torre resta la colonna h.",
     "t": "Tocca al Nero. Il re bianco ha già pochissime case. Dai matto in una mossa.",
     "tag": "Lichess XaBZi"
    },
    {
     "l": 2,
     "s": "g8 e g6",
     "tito": "Chi chiude che cosa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/5Bpk/8/8/8/7R/8/2K5 b - -&quot;,&quot;sol&quot;:[&quot;g8&quot;,&quot;g6&quot;],&quot;si&quot;:&quot;Sono le uniche due case che né la torre né il pedone possono chiudere.&quot;,&quot;aiuto&quot;:&quot;Segui le diagonali che partono da f7.&quot;,&quot;id&quot;:&quot;sc26-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Le case h8 e h6 sono sulla colonna della torre. In g7 c’è il pedone.",
     "t": "È matto. Tocca le case tolte al re dall’alfiere."
    },
    {
     "l": 1,
     "s": "1…&nbsp;Rg7",
     "tito": "E senza pedone?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/5B1k/8/8/8/7R/8/2K5 b - -&quot;,&quot;sol&quot;:[&quot;h7g7&quot;],&quot;si&quot;:&quot;È l’unica mossa. Il pedone nero era indispensabile per il matto bianco.&quot;,&quot;altro&quot;:&quot;Controlla una per una le case della colonna g.&quot;,&quot;id&quot;:&quot;sc26-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Senza il pedone la casa g7 è libera, e né la torre né l’alfiere campochiaro la controllano.",
     "t": "È lo schema del matto sulla colonna h, ma il pedone nero in g7 non c’è più. Il re è sotto scacco. Salvalo."
    },
    {
     "l": 2,
     "s": "30.&nbsp;Th1+ Ah3 31.&nbsp;Txh3#",
     "tito": "Con un alfiere in mezzo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1r1/p4p1p/Bpp1bBpk/4P3/P7/2P5/1K3nP1/5R2 b - -&quot;,&quot;prima&quot;:&quot;f2e4&quot;,&quot;linea&quot;:[&quot;f1h1&quot;,&quot;e6h3&quot;,&quot;h1h3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-10&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre dà scacco in h1. L’alfiere si interpone in h3 e viene catturato. L’alfiere bianco in f6 controlla g7 e g5.",
     "t": "Matto in due mosse. L’avversario può mettere un solo pezzo sulla strada della torre.",
     "tag": "Lichess TzADM"
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 1,
     "s": "23.&nbsp;Dxh7+ Rxh7 24.&nbsp;Th5#",
     "tito": "La donna apre la strada",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r1k/pp2bBpp/1q6/4PR2/8/P6Q/1P4PP/R6K b - -&quot;,&quot;prima&quot;:&quot;b6b2&quot;,&quot;linea&quot;:[&quot;h3h7&quot;,&quot;h8h7&quot;,&quot;f5h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re riprende in h7 e la torre arriva in h5. L’alfiere in f7 toglie g8 e g6, il pedone nero occupa g7.",
     "t": "L’alfiere in f7 è nella casa ideale. Matto in due mosse.",
     "tag": "Lichess ou2Vz"
    },
    {
     "l": 2,
     "s": "28.&nbsp;Dxh6+ Rxh6 29.&nbsp;Th3#",
     "tito": "Il pedone in h6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r3r2/p1q2p1k/4pBpp/3pP3/2pP1Q2/5R2/PP4PP/6K1 b - -&quot;,&quot;prima&quot;:&quot;c7a5&quot;,&quot;linea&quot;:[&quot;f4h6&quot;,&quot;h7h6&quot;,&quot;f3h3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la cattura il re si trova in h6. L’alfiere in f6 controlla g7 e g5, il pedone nero occupa g6 e la torre in h3 dà matto.",
     "t": "Matto in due mosse. Il pedone da eliminare questa volta è in h6.",
     "tag": "Lichess EzT9h"
    },
    {
     "l": 2,
     "s": "30.&nbsp;Dxa7+ Rxa7 31.&nbsp;Ta3#",
     "tito": "Dall’altra parte",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;k2rr3/pp3p2/2pB1qn1/2P3b1/4P1pp/Q2R2P1/P4P2/4RBK1 b - -&quot;,&quot;prima&quot;:&quot;h4g3&quot;,&quot;linea&quot;:[&quot;a3a7&quot;,&quot;a8a7&quot;,&quot;d3a3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulla colonna a lo schema è lo stesso. L’alfiere in d6 controlla b8, il pedone in c5 controlla b6, il pedone nero occupa b7.",
     "t": "Un arrocco lungo, la colonna a. Matto in due mosse.",
     "tag": "Lichess VK6JC"
    },
    {
     "l": 2,
     "s": "2…&nbsp;Cg3+",
     "tito": "Il tempo giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q4/2p1k1p1/p5p1/1p2Nb2/1P2n3/P7/2PNQbPB/R2R3K b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e4g3&quot;],&quot;no&quot;:{&quot;d8h8&quot;:&quot;Non è uno scacco. Il Bianco ha il tempo di riparare tutto, per esempio con il cavallo in g4.&quot;},&quot;si&quot;:&quot;L’alfiere deve catturare e la colonna si riapre. La donna arriverà in h8 con scacco.&quot;,&quot;altro&quot;:&quot;Serve uno scacco che attiri l’alfiere lontano da h2.&quot;,&quot;id&quot;:&quot;sc26-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco obbliga l’alfiere a lasciare h2. Con la donna subito in h8 il Bianco avrebbe una mossa libera, per esempio Cg4, e la combinazione svanirebbe.",
     "t": "L’alfiere bianco ha chiuso di nuovo la colonna h. Trova la mossa di Stoner, che non lascia respirare l’avversario."
    },
    {
     "l": 2,
     "s": "21.&nbsp;Dxh7+ Rxh7 22.&nbsp;Th5#",
     "tito": "Una torre, un alfiere, un pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r1k/pp1b2pp/3P1qn1/6RQ/2B5/8/PP3PPP/5RK1 b - -&quot;,&quot;prima&quot;:&quot;f6d6&quot;,&quot;linea&quot;:[&quot;h5h7&quot;,&quot;h8h7&quot;,&quot;g5h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re riprende in h7 e la torre in g5 si sposta in h5. L’alfiere in c4 controlla g8 da lontano. La casa g6 è occupata dal cavallo nero.",
     "t": "Matto in due mosse.",
     "tag": "Lichess TRuGR"
    },
    {
     "l": 3,
     "s": "16.&nbsp;Dxh7+ Rxh7 17.&nbsp;Th3+ Dh4 18.&nbsp;Txh4#",
     "tito": "La donna si mette in mezzo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bq1r1k/1pp3pp/1p1p2n1/5P1Q/2BBp3/5R2/PPP3PP/R5K1 b - -&quot;,&quot;prima&quot;:&quot;g6e5&quot;,&quot;linea&quot;:[&quot;h5h7&quot;,&quot;h8h7&quot;,&quot;f3h3&quot;,&quot;d8h4&quot;,&quot;h3h4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-16&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in c4 chiude g8, il pedone in f5 chiude g6 e quello nero occupa g7. La donna nera può soltanto interporsi in h4 e farsi catturare.",
     "t": "Matto in tre mosse.",
     "tag": "Lichess NdMah"
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "3.&nbsp;gxh3",
     "tito": "L’unica mossa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2k3r1/1b3p2/ppB2n2/5q1p/P1Pp4/3Pb1P1/N5P1/R3QR1K b - -&quot;,&quot;prima&quot;:&quot;f5h3&quot;,&quot;sol&quot;:[&quot;g2h3&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;g2&quot;]},&quot;si&quot;:&quot;Il Nero aveva bisogno proprio di questo. Il pedone ha lasciato g2 e la diagonale verso h1 è aperta.&quot;,&quot;altro&quot;:&quot;Controlla una per una le case g1 e h2, poi le catture.&quot;,&quot;id&quot;:&quot;sc26-17&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa g1 è controllata dall’alfiere in e3, h2 dalla donna. Resta la cattura con il pedone.",
     "t": "La donna nera si offre in h3. Il Bianco ha una sola mossa legale. Giocala."
    },
    {
     "l": 2,
     "s": "h1 e g2",
     "tito": "La diagonale che si apre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2k3r1/5p2/ppb2n2/7p/P1Pp4/3Pb1PP/N6K/R3QR2 b - -&quot;,&quot;sol&quot;:[&quot;h1&quot;,&quot;g2&quot;],&quot;si&quot;:&quot;Con g1 controllata dall’altro alfiere, il re è quasi chiuso.&quot;,&quot;aiuto&quot;:&quot;Percorri la diagonale che parte da c6 verso il lato di re.&quot;,&quot;id&quot;:&quot;sc26-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone è passato da g2 a h3. L’alfiere in c6 raggiunge ora g2 e h1, passando per d5, e4 e f3.",
     "t": "Il re bianco è appena andato in h2. Tocca le due case intorno a lui che l’alfiere in c6 controlla."
    },
    {
     "l": 2,
     "s": "4…&nbsp;Cg4+",
     "tito": "L’ultimo colpo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2k3r1/5p2/ppb2n2/7p/P1Pp4/3Pb1PP/N6K/R3QR2 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f6g4&quot;],&quot;si&quot;:&quot;Dopo la presa e la ripresa, la torre minaccia il matto in h8.&quot;,&quot;no&quot;:{&quot;h5h4&quot;:&quot;Il Bianco ha una mossa libera e la usa per salvarsi. Serve uno scacco.&quot;,&quot;g8g6&quot;:&quot;Troppo lenta. Il Bianco ha già un grande vantaggio di materiale.&quot;},&quot;altro&quot;:&quot;Cerca uno scacco che costringa un pedone bianco a lasciare la colonna h.&quot;,&quot;id&quot;:&quot;sc26-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo costringe il pedone h a catturare. Dopo la ripresa la colonna h è aperta e la torre in g8 arriva in h8.",
     "t": "Il Nero ha due alfieri attivi, ma la colonna h è chiusa. Trova la mossa che la apre."
    },
    {
     "l": 3,
     "s": "31…&nbsp;Axf3+ 32.&nbsp;Txf3 Tg1#",
     "tito": "Due alfieri e una torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7k/pbNp2p1/1p4Bp/4P3/3b2r1/5R2/PPP4P/5R1K w - -&quot;,&quot;prima&quot;:&quot;g6d3&quot;,&quot;linea&quot;:[&quot;b7f3&quot;,&quot;f1f3&quot;,&quot;g4g1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-20&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere cattura in f3 con scacco e attira la torre. La casa g1 rimane senza difesa e la torre nera vi arriva, protetta dall’alfiere in d4.",
     "t": "Matto in due mosse. Uno degli alfieri apre la strada, l’altro protegge la torre.",
     "tag": "Lichess RVXm3"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Se manca il pedone che blocca il re, un secondo alfiere può fare il suo lavoro.&quot;,1,&quot;Nell’esempio i due alfieri controllano g1 e g2.&quot;],[&quot;Uno scacco che perde la donna si può scartare senza calcolarlo.&quot;,0,&quot;È proprio quello che ha fatto il Bianco.&quot;],[&quot;Una mossa tranquilla dentro una combinazione va bene, se la minaccia non si può parare.&quot;,1,&quot;È il caso della ripresa in g4.&quot;],[&quot;Attirare un pezzo avversario è sempre un vantaggio per chi lo attira.&quot;,0,&quot;In f5 la donna nera era più vicina al re bianco di prima.&quot;]],&quot;id&quot;:&quot;sc26-21&quot;}\"></div>",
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
     "s": "8…&nbsp;Td1#",
     "tito": "Una trappola in apertura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3rkb1r/ppp2ppp/2n2n2/1B2p3/4P1b1/5N2/PPP2PPP/RNB1K2R w KQk -&quot;,&quot;prima&quot;:&quot;f3e5&quot;,&quot;linea&quot;:[&quot;d8d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-22&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in d1 è protetta dall’alfiere in g4, che controlla anche e2. Il pedone bianco occupa f2.",
     "t": "Il Bianco ha dimenticato il re al centro. Tocca al Nero, matto in una mossa.",
     "tag": "Lichess 72HMf"
    },
    {
     "l": 2,
     "s": "32.&nbsp;Te7#",
     "tito": "Sulla settima traversa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rr4/pq1k1Q2/1p1p1B2/3PnP2/P7/7P/1PP5/4R1RK b - -&quot;,&quot;prima&quot;:&quot;e5f7&quot;,&quot;linea&quot;:[&quot;e1e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-23&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in f6 protegge la torre in e7. La torre controlla c7 ed e8, i pedoni bianchi controllano c6 ed e6, i pezzi neri occupano le altre case.",
     "t": "Il re nero non è sul bordo, ma è circondato. Matto in una mossa.",
     "tag": "Lichess udKpH"
    },
    {
     "l": 2,
     "s": "19.&nbsp;Dd8+ Txd8 20.&nbsp;Txd8#",
     "tito": "Due pezzi sulla colonna d",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3kbr1/ppB1pp1p/n1p5/8/4q1P1/8/PPPQ1PP1/3R1RK1 b q -&quot;,&quot;prima&quot;:&quot;e4g4&quot;,&quot;linea&quot;:[&quot;d2d8&quot;,&quot;a8d8&quot;,&quot;d1d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-24&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si sacrifica in d8 e la torre la sostituisce, protetta dall’alfiere in c7.",
     "t": "Matto in due mosse.",
     "tag": "Lichess aldOp"
    },
    {
     "l": 1,
     "s": "b2",
     "tito": "Chi protegge la torre?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;3rr1kR/2q1bp2/p3p1p1/1p1n4/5P2/PP1B1R2/1BP3PP/7K b - -&quot;,&quot;sol&quot;:[&quot;b2&quot;],&quot;si&quot;:&quot;È lontanissimo, eppure decisivo.&quot;,&quot;aiuto&quot;:&quot;Cerca chi controlla la casa h8.&quot;,&quot;id&quot;:&quot;sc26-25&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere vede tutta la grande diagonale fino a h8.",
     "t": "È matto. Tocca il pezzo bianco che impedisce al re di catturare la torre."
    },
    {
     "l": 2,
     "s": "2.&nbsp;Tf8#",
     "tito": "Se la donna prende l’altra donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/pp5p/2p3qB/7P/2npr1Q1/8/PP3R1K/8 b - -&quot;,&quot;prima&quot;:&quot;g6g4&quot;,&quot;sol&quot;:[&quot;f2f8&quot;],&quot;si&quot;:&quot;L’alfiere in h6 protegge la torre e toglie g7 al re.&quot;,&quot;altro&quot;:&quot;Chi difende l’ottava traversa del Nero?&quot;,&quot;id&quot;:&quot;sc26-26&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera era inchiodata sulla colonna g, quindi non poteva prendere l’alfiere in h6. Se cattura in g4, il re resta solo sull’ottava traversa. L’alfiere protegge f8 e controlla g7.",
     "t": "La donna nera è inchiodata e non può catturare in h6. Prende allora la donna bianca. Dai matto."
    },
    {
     "l": 2,
     "s": "20.&nbsp;Dxh7+ Rxh7 21.&nbsp;Th3+ Rg8 22.&nbsp;Th8#",
     "tito": "La combinazione completa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1rk1/p1qN1p1p/4p1p1/1ppn4/5P2/P1B2R1Q/1PP3PP/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;c7d7&quot;,&quot;linea&quot;:[&quot;h3h7&quot;,&quot;g8h7&quot;,&quot;f3h3&quot;,&quot;h7g8&quot;,&quot;h3h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re viene attirato in h7, la torre dà scacco in h3 e poi scende in h8. L’alfiere in c3 protegge l’ultima casa e controlla g7.",
     "t": "Matto in tre mosse, come nell’esempio con i due alfieri.",
     "tag": "Lichess Tp9Tm"
    },
    {
     "l": 3,
     "s": "32…&nbsp;Dxg3+ 33.&nbsp;hxg3 Th1#",
     "tito": "Una sola ripresa possibile",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1kr/1p3pp1/1P6/1P6/3PbP2/P3p1Bq/B6P/2R1QRK1 w - -&quot;,&quot;prima&quot;:&quot;e1e2&quot;,&quot;linea&quot;:[&quot;h3g3&quot;,&quot;h2g3&quot;,&quot;h8h1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura in g3 e il pedone h deve riprendere. La colonna h si apre e la torre arriva in h1, protetta dall’alfiere in e4. Il pedone in e3 controlla f2.",
     "t": "Tocca al Nero. Matto in due mosse.",
     "tag": "Lichess fM3Sq"
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "2…&nbsp;Txf6",
     "tito": "Il pezzo dimenticato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5r1k/1p4R1/5B1p/8/8/8/8/6K1 w - -&quot;,&quot;prima&quot;:&quot;g7b7&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f8f6&quot;],&quot;no&quot;:{&quot;h8g8&quot;:&quot;Così la torre bianca torna in g7 con scacco e il giro continua.&quot;},&quot;si&quot;:&quot;Quando la torre se ne va, l’alfiere resta solo.&quot;,&quot;altro&quot;:&quot;Lo scacco si può parare anche catturando il pezzo che lo dà.&quot;,&quot;id&quot;:&quot;sc26-29&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in f8 cattura l’alfiere e para lo scacco. Prima di cominciare il giro il Bianco doveva guardare chi si trova sulla stessa colonna dell’alfiere.",
     "t": "Il Bianco ha preso un pedone con uno scacco di scoperta, senza controllare la sicurezza dei suoi pezzi. Approfittane."
    },
    {
     "l": 1,
     "s": "54.&nbsp;Tc6+ Rg5 55.&nbsp;Txc5",
     "tito": "Scacco e donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2KB4/4R3/p2Ppk2/Pq2rp1p/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;b4c5&quot;,&quot;linea&quot;:[&quot;e6c6&quot;,&quot;f5g5&quot;,&quot;c6c5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-30&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in c6 attacca la donna e scopre lo scacco dell’alfiere in d7. Il Nero deve muovere il re e la donna cade.",
     "t": "Un solo giro, ma con un bersaglio importante.",
     "tag": "Lichess WbOsu"
    },
    {
     "l": 2,
     "s": "20…&nbsp;Txd3+ 21.&nbsp;Rb1 Txd5",
     "tito": "L’alfiere resta fermo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q4/p1p3pk/1p1p2pp/Q3p1b1/4P3/P1NPr3/BPP5/2KR3R w - -&quot;,&quot;prima&quot;:&quot;a5d5&quot;,&quot;linea&quot;:[&quot;e3d3&quot;,&quot;c1b1&quot;,&quot;d3d5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-31&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura in d3 con scacco di scoperta dell’alfiere in g5. Alla mossa seguente prende la donna in d5.",
     "t": "Tocca al Nero. La torre in e3 copre un alfiere e può colpire due volte.",
     "tag": "Lichess jw5Co"
    },
    {
     "l": 2,
     "s": "33.&nbsp;Td7+ Rf8 34.&nbsp;Txd8+",
     "tito": "Due torri faccia a faccia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/5R1p/p5p1/1p2b3/8/1BP4R/PP1r2PP/7K b - -&quot;,&quot;prima&quot;:&quot;d2b2&quot;,&quot;linea&quot;:[&quot;f7d7&quot;,&quot;g8f8&quot;,&quot;d7d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-32&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in d7 scopre l’alfiere in b3 e attacca la torre in d8. Il re non riesce a proteggerla in tempo.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess dtsix"
    },
    {
     "l": 2,
     "s": "a1, b2, c3, d4 oppure e5",
     "tito": "Il posto più sicuro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;5r1k/1p4R1/7p/8/8/8/8/6K1 w - -&quot;,&quot;pezzo&quot;:&quot;wB&quot;,&quot;sol&quot;:[&quot;a1&quot;,&quot;b2&quot;,&quot;c3&quot;,&quot;d4&quot;,&quot;e5&quot;],&quot;no&quot;:{&quot;f6&quot;:&quot;Protegge la torre, ma appena questa si sposta la torre nera lo cattura.&quot;},&quot;si&quot;:&quot;Da qui l’alfiere guarda h8 ed è fuori dalla portata della torre nera.&quot;,&quot;altro&quot;:&quot;L’alfiere deve stare sulla diagonale di g7 e h8, oltre la torre.&quot;,&quot;id&quot;:&quot;sc26-33&quot;}\"></div>",
     "nr": 1,
     "sv": "La diagonale è sempre a1–h8, ma in f6 l’alfiere sarebbe a contatto con la torre in f8. Dalle altre case, se la torre nera si interpone in f6, l’alfiere la cattura.",
     "t": "Il Bianco prepara il mulinello, ma gli manca l’alfiere e nessun pedone può proteggerlo. Mettilo dove protegge la torre in g7 senza poter essere catturato dalla torre in f8. Basta una delle case giuste."
    },
    {
     "l": 3,
     "s": "17.&nbsp;Tg7+ Rh8 18.&nbsp;Tg8#",
     "tito": "Due alfieri per un matto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1r1k/ppp2R1p/1bn5/4B3/2BP4/3n4/PPP3PP/RN4K1 b - -&quot;,&quot;prima&quot;:&quot;h8g8&quot;,&quot;linea&quot;:[&quot;f7g7&quot;,&quot;g8h8&quot;,&quot;g7g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-34&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in g7 dà un doppio scacco, perché scopre l’alfiere in c4. Dopo Rh8 va in g8 e scopre quello in e5. È un altro doppio scacco, e la torre è protetta.",
     "t": "Matto in due mosse, con due scoperte di seguito.",
     "tag": "Lichess h2Y25"
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 2,
     "s": "13.&nbsp;Dxa8 Dxa8 14.&nbsp;Cc7+ Re7 15.&nbsp;Cxa8",
     "tito": "La minaccia in a8",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rqb1kb1r/3n1ppp/3ppn2/1N2P1B1/5P2/2N2Q2/PPP3PP/2KR3R b kq -&quot;,&quot;prima&quot;:&quot;d6e5&quot;,&quot;linea&quot;:[&quot;f3a8&quot;,&quot;b8a8&quot;,&quot;b5c7&quot;,&quot;e8e7&quot;,&quot;c7a8&quot;],&quot;si&quot;:&quot;Per questo Polugaevskij spostò subito la torre in a5.&quot;,&quot;id&quot;:&quot;sc26-35&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si lascia catturare in a8, perché il cavallo in c7 dà scacco e riprende la donna. Il conto finale è una torre guadagnata.",
     "t": "Nella partita il Nero tolse la torre da a8. Supponiamo invece che catturi in e5. Guadagna una torre in tre mosse."
    },
    {
     "l": 2,
     "s": "19…&nbsp;Txb2+",
     "tito": "La torre in d8",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1qbR4/4kp1p/1n2pp1b/1r6/4QP2/2N5/PPP3PP/1K5R b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b5b2&quot;],&quot;si&quot;:&quot;Prima lo scacco, poi si faranno i conti.&quot;,&quot;no&quot;:{&quot;e7d8&quot;:&quot;Si può giocare, ma il Bianco cattura in b5 e la partita è in equilibrio.&quot;},&quot;altro&quot;:&quot;Cerca uno scacco che apra la posizione del re bianco.&quot;,&quot;id&quot;:&quot;sc26-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re deve catturare in b2 e resta senza pedoni davanti. Il cavallo in b6 e la donna in b8 lo raggiungono con scacco, e il Nero recupera il materiale con gli interessi.",
     "t": "Supponiamo che il Bianco abbia catturato in d8 invece che in b5. Trova la risposta più forte del Nero."
    },
    {
     "l": 2,
     "s": "26…&nbsp;Da5+",
     "tito": "Il pedone avvelenato in a2",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1r6/4kp2/4pp1Q/1q6/5P2/8/KP1R2PP/4R3 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b5a5&quot;],&quot;si&quot;:&quot;Un doppio attacco sulle due linee che partono da a5.&quot;,&quot;no&quot;:{&quot;b8a8&quot;:&quot;Lo scacco non attacca altro e il re torna in b1.&quot;},&quot;altro&quot;:&quot;Da quale casa la donna vede insieme il re e la torre in d2?&quot;,&quot;id&quot;:&quot;sc26-37&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco lungo la colonna a e attacca la torre in d2 lungo la diagonale. Il re si sposta e la torre cade.",
     "t": "Il re bianco ha catturato l’alfiere in a2. Punisci l’errore."
    },
    {
     "l": 1,
     "s": "b3",
     "tito": "La casa del matto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/4kp2/4pp1Q/8/2b2P2/8/1q4PP/3KR3 w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b3&quot;],&quot;si&quot;:&quot;Per questo il Bianco spostò la torre da e1.&quot;,&quot;aiuto&quot;:&quot;L’alfiere deve dare scacco al re in d1.&quot;,&quot;id&quot;:&quot;sc26-38&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere andrebbe in b3 con scacco. Il re non avrebbe case, perché la donna controlla la seconda traversa e la torre bianca occupa e1.",
     "t": "Il Nero ha appena catturato in b2 e minaccia matto in una mossa. Tocca la casa in cui andrebbe l’alfiere."
    },
    {
     "l": 3,
     "s": "27…&nbsp;Ab3+ 28.&nbsp;Tc2 Dd3+ 29.&nbsp;Rc1 Dxc2#",
     "tito": "Una fuga che non riesce",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r5/4kp2/4pp1Q/1q6/5P2/8/bP1R2PP/3KR3 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;a2b3&quot;,&quot;d2c2&quot;,&quot;b5d3&quot;,&quot;d1c1&quot;,&quot;d3c2&quot;],&quot;si&quot;:&quot;Donna, torre e alfiere insieme. Per questo Balašov mise la torre in c2.&quot;,&quot;id&quot;:&quot;sc26-39&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere dà scacco da b3, la torre si interpone in c2 ed è inchiodata. La donna arriva in d3 con scacco e poi cattura in c2, protetta dall’alfiere e dalla torre.",
     "t": "Il Bianco ha provato a fuggire in d1 alla ventisettesima mossa. Dai matto in tre mosse."
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 1,
     "s": "38.&nbsp;Txh7#",
     "tito": "Il cavallo è pronto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7k/2p3rn/1p1p1N1R/p2Pp1N1/2P2n2/5P2/PPK5/8 b - -&quot;,&quot;prima&quot;:&quot;g7g5&quot;,&quot;linea&quot;:[&quot;h6h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-40&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura il cavallo in h7. È protetta dal cavallo in f6, che controlla anche g8.",
     "t": "Dai matto in una mossa.",
     "tag": "Lichess t57r0"
    },
    {
     "l": 1,
     "s": "c3",
     "tito": "La casa del cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/8/8/8/1r6/8/8/K7 w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c3&quot;],&quot;si&quot;:&quot;Con il cavallo in c3 la torre può dare matto in b1.&quot;,&quot;aiuto&quot;:&quot;Due passi in diagonale dall’angolo.&quot;,&quot;id&quot;:&quot;sc26-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Dal punto c3 il cavallo controlla a2 e b1, le due case accanto all’angolo.",
     "t": "Il re bianco è in a1. In quale casa deve trovarsi un cavallo nero per poter dare il matto arabo? Toccala."
    },
    {
     "l": 2,
     "s": "40…&nbsp;Th4+ 41.&nbsp;Th2 Txh2#",
     "tito": "Una pausa in mezzo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6p1/5k2/P7/4r3/5n2/6R1/R6K w - -&quot;,&quot;prima&quot;:&quot;a5a6&quot;,&quot;linea&quot;:[&quot;e4h4&quot;,&quot;g2h2&quot;,&quot;h4h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-42&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre dà scacco in h4. Quella bianca si interpone in h2 e viene catturata, perché il cavallo in f3 protegge h2 e controlla g1.",
     "t": "Tocca al Nero. Matto in due mosse.",
     "tag": "Lichess BzQGB"
    },
    {
     "l": 2,
     "s": "35.&nbsp;Dxh7+ Dxh7 36.&nbsp;Txh7#",
     "tito": "Tutti in h7",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r1k/ppp2pqp/4pN2/3rP2Q/1P6/P5N1/1b3PK1/7R b - -&quot;,&quot;prima&quot;:&quot;d5e5&quot;,&quot;linea&quot;:[&quot;h5h7&quot;,&quot;g7h7&quot;,&quot;h1h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-43&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura in h7 e la donna nera deve riprendere. La torre la sostituisce, protetta dal cavallo in f6.",
     "t": "Matto in due mosse.",
     "tag": "Lichess FxxtP"
    },
    {
     "l": 2,
     "s": "Tc8#, Th7#, Tg8# e Th1#",
     "tito": "Quante strade?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;7k/2R5/5N2/8/8/8/8/1K4R1 w - -&quot;,&quot;sol&quot;:[&quot;c7c8&quot;,&quot;c7h7&quot;,&quot;g1g8&quot;,&quot;g1h1&quot;],&quot;si&quot;:&quot;Due di questi, in h7 e in g8, sono matti arabi.&quot;,&quot;altro&quot;:&quot;Prova ogni torre su ogni casa da cui dà scacco.&quot;,&quot;id&quot;:&quot;sc26-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in f6 controlla g8 e h7. La torre in c7 e quella in g1 controllano la settima traversa e la colonna g. Quando una dà scacco, l’altra controlla g7. Solo in h7 la torre fa tutto da sé, con l’aiuto del cavallo.",
     "t": "Il Bianco ha quattro modi di dare matto in una mossa. Trovali tutti."
    },
    {
     "l": 2,
     "s": "18.&nbsp;Cf6+ Rh8 19.&nbsp;Dxh7+ Txh7 20.&nbsp;Txh7#",
     "tito": "Il cavallo entra con scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bq1bk1/4nr1p/ppn3p1/2p1p1P1/3pP1NQ/1NPPB3/PP3P2/R3KB1R b KQ -&quot;,&quot;prima&quot;:&quot;d4e3&quot;,&quot;linea&quot;:[&quot;g4f6&quot;,&quot;g8h8&quot;,&quot;h4h7&quot;,&quot;f7h7&quot;,&quot;h1h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo va in f6 con scacco e il re finisce nell’angolo. La donna e poi la torre catturano in h7.",
     "t": "Matto in tre mosse. Prima di tutto bisogna portare il cavallo nella casa giusta.",
     "tag": "Lichess kNiCE"
    },
    {
     "l": 3,
     "s": "33.&nbsp;Cf6 Th3 34.&nbsp;Tg8+ Txg8 35.&nbsp;Txg8#",
     "tito": "Una mossa tranquilla",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r4k/6Rp/p7/1p3p1N/8/r1p5/7P/6RK b - -&quot;,&quot;prima&quot;:&quot;c3c2&quot;,&quot;linea&quot;:[&quot;h5f6&quot;,&quot;a3h3&quot;,&quot;g7g8&quot;,&quot;c8g8&quot;,&quot;g1g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo va in f6 e minaccia due matti. La torre nera difende h7 da h3, ma la torre bianca dà scacco in g8 e l’altra riprende.",
     "t": "Il Nero sta per promuovere, ma il re è nell’angolo. Matto in tre mosse.",
     "tag": "Lichess DryjM"
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "3.&nbsp;Ch7+",
     "tito": "Continua la serie",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5k2/3R4/5N2/8/7K/5P2/5p2/4q3 w - -&quot;,&quot;sol&quot;:[&quot;f6h7&quot;],&quot;si&quot;:&quot;Il re dovrà tornare in g8 o andare in e8, e il cavallo rientrerà in f6.&quot;,&quot;altro&quot;:&quot;Non puoi concedere nemmeno una mossa libera.&quot;,&quot;id&quot;:&quot;sc26-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Ogni altra mossa dà al Nero il tempo di usare la donna.",
     "t": "Il Nero ha già una donna. Trova l’unica mossa che salva il Bianco."
    },
    {
     "l": 1,
     "s": "3.&nbsp;Th7#",
     "tito": "L’angolo sbagliato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;7k/3R4/5N2/8/7K/5P2/5p2/4q3 w - -&quot;,&quot;sol&quot;:[&quot;d7h7&quot;],&quot;si&quot;:&quot;Il re nero deve quindi rassegnarsi a f8.&quot;,&quot;altro&quot;:&quot;Il cavallo in f6 è nella casa del matto arabo.&quot;,&quot;id&quot;:&quot;sc26-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo protegge la torre e controlla g8. È il matto arabo.",
     "t": "Il Nero ha scelto l’angolo per sfuggire agli scacchi. Puniscilo."
    },
    {
     "l": 2,
     "s": "2.&nbsp;Td7",
     "tito": "Prima il muro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5k2/R7/5N2/8/7K/5P2/4pp2/8 w - -&quot;,&quot;sol&quot;:[&quot;a7d7&quot;],&quot;no&quot;:{&quot;f6h7&quot;:&quot;Il re va in e8, poi in d8, e gli scacchi finiscono.&quot;,&quot;a7a8&quot;:&quot;Il re esce in f7 e la torre non lo ferma più.&quot;},&quot;si&quot;:&quot;Dentro questa barriera il re ha solo e8, f8, g8 e h8.&quot;,&quot;altro&quot;:&quot;Quale mossa impedisce al re di scappare verso il lato di donna?&quot;,&quot;id&quot;:&quot;sc26-49&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre chiude al re la colonna d e la settima traversa. Poi il cavallo potrà dare scacco da f6 e da h7 senza fine.",
     "t": "Il Nero sta per promuovere. Trova l’unica mossa che salva il Bianco, anche se non è uno scacco."
    },
    {
     "l": 2,
     "s": "d8, e7 e f7",
     "tito": "Un’altra casa vietata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4k3/3R4/5N2/8/7K/5P2/5p2/4q3 b - -&quot;,&quot;sol&quot;:[&quot;d8&quot;,&quot;e7&quot;,&quot;f7&quot;],&quot;si&quot;:&quot;Gli resta soltanto f8, e il giro ricomincia.&quot;,&quot;aiuto&quot;:&quot;Segui la torre in verticale e in orizzontale.&quot;,&quot;id&quot;:&quot;sc26-50&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in d7, protetta dal cavallo, controlla la colonna d e la settima traversa. Le altre case accanto al re sono f8, libera, e d7.",
     "t": "Il re nero è sotto scacco in e8. Tocca le tre case vuote accanto a lui che la torre gli toglie."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nello scacco perpetuo la torre e il cavallo devono dare scacco a turno.&quot;,0,&quot;Nell’esempio dà scacco solo il cavallo.&quot;],[&quot;Il perpetuo si rompe se il re riesce a uscire dalla zona controllata.&quot;,1,&quot;È quello che succede quando il re attraversa la colonna d.&quot;],[&quot;Conviene chiudere le uscite prima di cominciare gli scacchi.&quot;,1,&quot;Dopo può essere troppo tardi.&quot;],[&quot;Chi ha una donna in più non può mai essere costretto alla patta.&quot;,0,&quot;Se è sotto scacco a ogni mossa, non può usarla.&quot;]],&quot;id&quot;:&quot;sc26-51&quot;}\"></div>",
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
     "s": "20.&nbsp;Th3#",
     "tito": "Il cavallo è già in e7",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1r1k/1b1nN1pQ/p2p4/1p1P2p1/8/4R3/PPP2PPP/R5K1 b - -&quot;,&quot;prima&quot;:&quot;h8h7&quot;,&quot;linea&quot;:[&quot;e3h3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-52&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre va in h3. Il cavallo controlla g8 e g6. La torre controlla h8 e h6, il pedone nero occupa g7.",
     "t": "Dai matto in una mossa.",
     "tag": "Lichess QGyXA"
    },
    {
     "l": 1,
     "s": "20.&nbsp;Ce7+ Rh7 21.&nbsp;Th4#",
     "tito": "Scacco e matto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/ppp2pp1/8/3N4/3B1R2/8/PqP3PP/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;b2a2&quot;,&quot;linea&quot;:[&quot;d5e7&quot;,&quot;g8h7&quot;,&quot;f4h4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-53&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco in e7 e spinge il re in h7. La torre passa dalla colonna f alla colonna h.",
     "t": "Matto in due mosse.",
     "tag": "Lichess PnxU3"
    },
    {
     "l": 2,
     "s": "35.&nbsp;Txh7+ Rxh7 36.&nbsp;Th4#",
     "tito": "Il pedone in h7",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r1k/2p1Nppp/8/8/1p1PR2R/1b5P/P4PP1/6K1 b - -&quot;,&quot;prima&quot;:&quot;b3c2&quot;,&quot;linea&quot;:[&quot;h4h7&quot;,&quot;h8h7&quot;,&quot;e4h4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-54&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si sacrifica in h7, il re riprende e l’altra torre dà matto in h4.",
     "t": "Due torri, un cavallo in e7. Matto in due mosse.",
     "tag": "Lichess m633e"
    },
    {
     "l": 2,
     "s": "24.&nbsp;Ce7+ Rh8 25.&nbsp;Txh7+ Rxh7 26.&nbsp;Th1#",
     "tito": "Tutta la combinazione",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/1p3ppp/3pnb2/3N4/4P3/3KB3/PPP5/R6R b - -&quot;,&quot;prima&quot;:&quot;f6b2&quot;,&quot;linea&quot;:[&quot;d5e7&quot;,&quot;g8h8&quot;,&quot;h1h7&quot;,&quot;h8h7&quot;,&quot;a1h1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-55&quot;}\"></div>",
     "nr": 1,
     "sv": "Sono i tre passi descritti nella teoria, cioè lo scacco in e7, il sacrificio in h7 e la torre in h1.",
     "t": "Matto in tre mosse.",
     "tag": "Lichess F1XyN"
    },
    {
     "l": 2,
     "s": "2…&nbsp;Axf5",
     "tito": "Una casa dimenticata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1n1r1rk1/Rp3ppp/1q2b3/4pN2/6P1/2P2P2/1PQ1B1K1/5R2 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e6f5&quot;],&quot;si&quot;:&quot;Prima si elimina il pezzo pericoloso, poi si pensa alla torre.&quot;,&quot;no&quot;:{&quot;b6a7&quot;:&quot;È l’errore della partita. Il cavallo entra in e7 e il Bianco dà matto.&quot;},&quot;altro&quot;:&quot;Quale pezzo bianco vuole andare in e7? Si può catturare?&quot;,&quot;id&quot;:&quot;sc26-56&quot;}\"></div>",
     "nr": 1,
     "sv": "Senza il cavallo non c’è più nessuno scacco in e7. La torre in a7 resta attaccata e il Nero vince.",
     "t": "È la posizione della trappola. Elimina il pezzo che rende possibile il matto."
    },
    {
     "l": 3,
     "s": "20…&nbsp;Ce2+ 21.&nbsp;Rh1 Txh2+ 22.&nbsp;Rxh2 Th8#",
     "tito": "Anche per il Nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr3r/pp3pp1/1qp1p1p1/2B5/3P4/1BP3n1/PP3PPP/R4RK1 w - -&quot;,&quot;prima&quot;:&quot;c5b6&quot;,&quot;linea&quot;:[&quot;g3e2&quot;,&quot;g1h1&quot;,&quot;h8h2&quot;,&quot;h1h2&quot;,&quot;d8h8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-57&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in e2 fa per il Nero quello che in e7 fa per il Bianco. Toglie al re g1 e g3. La torre si sacrifica in h2 e l’altra dà matto da h8.",
     "t": "Tocca al Nero. Matto in tre mosse.",
     "tag": "Lichess 9El88"
    },
    {
     "l": 3,
     "s": "18.&nbsp;Txh7+ Rxh7 19.&nbsp;Th1+ Ah3 20.&nbsp;Txh3#",
     "tito": "Un pezzo in mezzo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb2r1k/p1p1Nppp/8/4p1B1/2pqP1Q1/3P4/PPPK2P1/R6R b - -&quot;,&quot;prima&quot;:&quot;c8g4&quot;,&quot;linea&quot;:[&quot;h1h7&quot;,&quot;h8h7&quot;,&quot;a1h1&quot;,&quot;g4h3&quot;,&quot;h1h3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-58&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si sacrifica in h7 e l’altra arriva in h1. L’alfiere si interpone in h3, ma ritarda la fine di una sola mossa.",
     "t": "Matto in tre mosse.",
     "tag": "Lichess DKqKU"
    }
   ]
  }
 ],
 "p11": [
  {
   "es": [
    {
     "l": 2,
     "s": "2.&nbsp;Cc4+",
     "tito": "La prova del colore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2R4q/5p1p/2p1p3/2P1k1P1/8/2K1N1PP/8/8 b - -&quot;,&quot;prima&quot;:&quot;h8c8&quot;,&quot;sol&quot;:[&quot;e3c4&quot;],&quot;no&quot;:{&quot;e3g4&quot;:&quot;Da qui il cavallo raggiunge f6 e h6, che non attaccano c8. Era la strada giusta con la donna in g8.&quot;},&quot;si&quot;:&quot;Alla prossima mossa il cavallo andrà in b6 o in d6 e prenderà la donna.&quot;,&quot;altro&quot;:&quot;Da quali case un cavallo attacca c8? Avvicinati a quelle, con scacco.&quot;,&quot;id&quot;:&quot;sc26-59&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re può andare solo su case chiare, e c8 è chiara. Da d5 lo raggiunge lo scacco in b6, da e4 e da f5 quello in d6. Tutte e due le case attaccano anche c8.",
     "t": "La donna ha catturato la torre in c8, una casa chiara come quelle in cui può andare il re. Da che parte deve dare scacco il cavallo per attaccarli poi insieme?"
    },
    {
     "l": 1,
     "s": "38.&nbsp;Txh7+ Rxh7 39.&nbsp;Cg5+ Rh6 40.&nbsp;Cxe6",
     "tito": "Torre per donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p1R3kp/3pq1p1/1p2p3/4P3/P3PNP1/1P6/4K3 b - -&quot;,&quot;prima&quot;:&quot;g7h6&quot;,&quot;linea&quot;:[&quot;c7h7&quot;,&quot;h6h7&quot;,&quot;f3g5&quot;,&quot;h7h6&quot;,&quot;g5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-60&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si sacrifica in h7 e il re la cattura. Il cavallo dà scacco in g5 e attacca la donna in e6.",
     "t": "Attira il re nella casa giusta.",
     "tag": "Lichess yoQSd"
    },
    {
     "l": 2,
     "s": "40.&nbsp;Tc8 Dxc8 41.&nbsp;Ce7+ Rf7 42.&nbsp;Cxc8",
     "tito": "Inchiodare e colpire",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/p2q2p1/5pNp/6n1/4p1P1/3pP3/P4P2/K1RR4 b - -&quot;,&quot;prima&quot;:&quot;d7e8&quot;,&quot;linea&quot;:[&quot;c1c8&quot;,&quot;e8c8&quot;,&quot;g6e7&quot;,&quot;g8f7&quot;,&quot;e7c8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-61&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in c8 inchioda la donna al re. Se la donna cattura, il cavallo in e7 dà scacco e la attacca.",
     "t": "La donna nera non può sfuggire. Come la guadagni?",
     "tag": "Lichess 5KrkM"
    },
    {
     "l": 2,
     "s": "40.&nbsp;Txf8+ Rxf8 41.&nbsp;Cxe6+ Re7 42.&nbsp;Cxg7",
     "tito": "L’ottava traversa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5nk1/7p/4p1p1/3p2N1/2pq2P1/7Q/1rP4P/5R1K b - -&quot;,&quot;prima&quot;:&quot;d4g7&quot;,&quot;linea&quot;:[&quot;f1f8&quot;,&quot;g8f8&quot;,&quot;g5e6&quot;,&quot;f8e7&quot;,&quot;e6g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-62&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura il cavallo in f8 e attira il re. Il cavallo dà scacco in e6 e attacca la donna in g7.",
     "t": "Un sacrificio di torre prepara il doppio di cavallo.",
     "tag": "Lichess yBItx"
    },
    {
     "l": 2,
     "s": "38.&nbsp;Td1 Dxd1 39.&nbsp;Txd1",
     "tito": "Una donna senza case",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r2r1k1/6p1/5p2/2N4p/1P3P2/P2RPNP1/3R1K1P/q7 b - -&quot;,&quot;prima&quot;:&quot;a1h1&quot;,&quot;linea&quot;:[&quot;d2d1&quot;,&quot;h1d1&quot;,&quot;d3d1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-63&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in d1 è protetta dall’altra torre. Il cavallo in f3 controlla g1 e difende il pedone h2, e la donna non ha altre case.",
     "t": "La donna nera è entrata in h1. Falle pagare la visita.",
     "tag": "Lichess aHPPC"
    },
    {
     "l": 2,
     "s": "g7",
     "tito": "Dove può andare la donna?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2R4q/5p1p/2p1p3/2P1k1P1/8/2K1N1PP/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g7&quot;],&quot;si&quot;:&quot;E da g7 la torre la caccia di nuovo.&quot;,&quot;aiuto&quot;:&quot;Escludi l’ottava traversa e la casa f6, controllata da un pedone.&quot;,&quot;id&quot;:&quot;sc26-64&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulla colonna h c’è il pedone in h7, sull’ottava traversa la torre cattura. In f6 la donna sarebbe presa dal pedone in g5.",
     "t": "La torre attacca la donna in h8. Tocca l’unica casa in cui la donna può andare senza essere catturata subito."
    },
    {
     "l": 3,
     "s": "23…&nbsp;Tg5 24.&nbsp;Dxg5 Cxg5",
     "tito": "Il Nero chiude la rete",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1r1/pp3k1p/1bp2n2/4BQ2/3Pn1p1/2P5/PP2N2P/4R1K1 w - -&quot;,&quot;prima&quot;:&quot;e2f4&quot;,&quot;linea&quot;:[&quot;g8g5&quot;,&quot;f5g5&quot;,&quot;e4g5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc26-65&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in g5 attacca la donna ed è protetta dal cavallo in e4. La donna non ha case sicure e può soltanto catturarla.",
     "t": "Tocca al Nero. La donna bianca in f5 è circondata da pezzi avversari.",
     "tag": "Lichess YIAV5"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc26.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Posizioni giocate su Lichess, ordinate per difficoltà. In ognuna decidono la torre e un pezzo minore.",
    "es": [
     {
      "l": 1,
      "s": "26…&nbsp;Txh2#",
      "tito": "1. L’angolo h1",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3rk2r/1Q4p1/p7/5p2/4pP2/5nP1/PP1B3R/R6K b k -&quot;,&quot;linea&quot;:[&quot;h8h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo in f3 faceva tutto il lavoro nascosto.&quot;,&quot;id&quot;:&quot;sc26-66&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in f3 protegge h2 e controlla g1. La torre cattura in h2, protetta anche dalla torre in h8, ed è il matto arabo.",
      "t": "Tocca al Nero. Matto in una mossa.",
      "tag": "Lichess tKkhV"
     },
     {
      "l": 1,
      "s": "48.&nbsp;Txe8#",
      "tito": "2. Un cavallo ben protetto",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3Rbk2/5rNp/2p4P/1pP2ppr/pqp5/4P3/5PP1/3R2K1 w - -&quot;,&quot;linea&quot;:[&quot;d8e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Torre, cavallo e pedone si proteggono a catena.&quot;,&quot;id&quot;:&quot;sc26-67&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre cattura in e8 con scacco. Il cavallo in g7 la protegge, e il pedone in h6 protegge il cavallo.",
      "t": "Tocca al Bianco. Matto in una mossa.",
      "tag": "Lichess jPLB8"
     },
     {
      "l": 1,
      "s": "34…&nbsp;Dxg1+ 35.&nbsp;Axg1 Txg1#",
      "tito": "3. La donna in g1",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6rk/2p3qp/3p4/3Ppp2/2B1p3/2P1Pn1P/1PQ2R1B/6RK b - -&quot;,&quot;linea&quot;:[&quot;g7g1&quot;,&quot;h2g1&quot;,&quot;g8g1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;È la combinazione di Pons con i colori invertiti.&quot;,&quot;id&quot;:&quot;sc26-68&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna cattura la torre in g1 e l’alfiere deve riprendere. La torre in g8 entra nella colonna aperta, protetta dal cavallo in f3.",
      "t": "Tocca al Nero. Matto in due mosse.",
      "tag": "Lichess IFV9m"
     },
     {
      "l": 2,
      "s": "28.&nbsp;Cxf6+ Rh8 29.&nbsp;Tg8#",
      "tito": "4. Il cavallo in f6",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rr1b2/7k/p4p1p/1p2nP2/2ppN2R/3P2R1/PPP3PP/7K w - -&quot;,&quot;linea&quot;:[&quot;e4f6&quot;,&quot;h7h8&quot;,&quot;g3g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Prima il cavallo nella sua casa, poi la torre.&quot;,&quot;id&quot;:&quot;sc26-69&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo cattura in f6 con scacco. Se il re va in h8, la torre in g3 sale in g8, protetta dal cavallo.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess U7Lxi"
     },
     {
      "l": 2,
      "s": "23.&nbsp;Cg6+ hxg6 24.&nbsp;Th4#",
      "tito": "5. Aprire la colonna h",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r3r1k/p1q3pp/b3Qp2/2b5/2pR3N/8/PPP2PPP/2K4R w - -&quot;,&quot;linea&quot;:[&quot;h4g6&quot;,&quot;h7g6&quot;,&quot;d4h4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone h era l’unico ostacolo.&quot;,&quot;id&quot;:&quot;sc26-70&quot;}\"></div>",
      "nr": 1,
      "sv": "Lo scacco di cavallo costringe il pedone a catturare in g6. La colonna h si apre e la torre in d4 arriva in h4. La donna in e6 controlla g8.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess 4kdVo"
     },
     {
      "l": 2,
      "s": "22…&nbsp;Ah2+ 23.&nbsp;Rh1 Tg1#",
      "tito": "6. Doppio scacco",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6r1/ppqk2r1/5R2/3p4/3P4/2PB2b1/P2B1P2/R2Q1NK1 b - -&quot;,&quot;linea&quot;:[&quot;g3h2&quot;,&quot;g1h1&quot;,&quot;g7g1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre accanto al re, protetta dall’alfiere.&quot;,&quot;id&quot;:&quot;sc26-71&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere va in h2 e scopre la torre in g7. È un doppio scacco e il re può andare solo in h1. La torre lo raggiunge in g1, protetta dall’alfiere.",
      "t": "Tocca al Nero. Matto in due mosse.",
      "tag": "Lichess C6cKj"
     },
     {
      "l": 3,
      "s": "22.&nbsp;Dxf8+ Axf8 23.&nbsp;Tg8#",
      "tito": "7. Allontanare la torre",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2r1k/pp2Qp2/4qN1b/4pp2/4P3/6R1/PPP3PP/R5K1 w - -&quot;,&quot;linea&quot;:[&quot;e7f8&quot;,&quot;h6f8&quot;,&quot;g3g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un matto arabo preparato con una deviazione.&quot;,&quot;id&quot;:&quot;sc26-72&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna cattura in f8 e l’alfiere in h6 deve riprendere. La casa g8 non è più difesa e la torre in g3 vi arriva, protetta dal cavallo in f6.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess xZSRV"
     },
     {
      "l": 3,
      "s": "15…&nbsp;Axf3+ 16.&nbsp;Ag5 Txg5#",
      "tito": "8. L’alfiere si sposta",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2B2k1/ppp2ppp/2pb2r1/8/4P1b1/3P1N2/PPPN1P2/R2Q1RK1 b - -&quot;,&quot;linea&quot;:[&quot;g4f3&quot;,&quot;d8g5&quot;,&quot;g6g5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre ha due alfieri che lavorano per lei.&quot;,&quot;id&quot;:&quot;sc26-73&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere cattura in f3 e scopre la torre in g6. Il Bianco può solo interporre l’alfiere in g5. Quello nero in f3 controlla h1 e g2.",
      "t": "Tocca al Nero. Matto in due mosse.",
      "tag": "Lichess HWoJH"
     },
     {
      "l": 3,
      "s": "24.&nbsp;Th1 Dxh1 25.&nbsp;Txh1",
      "tito": "9. Nessuna uscita",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/p1p2ppp/2p5/4n1B1/4N3/3pNP2/PP2nKPq/3RR3 w - -&quot;,&quot;linea&quot;:[&quot;e1h1&quot;,&quot;h2h1&quot;,&quot;d1h1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna era entrata troppo in fondo.&quot;,&quot;id&quot;:&quot;sc26-74&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre in h1 attacca la donna. Le case intorno sono controllate dai cavalli, dall’alfiere e dal re, mentre il cavallo nero in e2 chiude la seconda traversa. La donna può soltanto catturare la torre.",
      "t": "Tocca al Bianco. Guadagna materiale.",
      "tag": "Lichess mVSnI"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: torre e pezzo minore",
  "gruppi": [
   {
    "istr": "I problemi vanno dal più facile al più difficile. Finiscono tutti con un matto di torre, aiutata da un alfiere o da un cavallo.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r1k/1p2NppQ/8/2q5/rp3R2/8/2P3PP/4R2K b - -&quot;,&quot;prima&quot;:&quot;h8h7&quot;,&quot;linea&quot;:[&quot;f4h4&quot;,&quot;c5h5&quot;,&quot;h4h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;È lo schema di Anastasia, con il cavallo che chiude la colonna vicina.&quot;,&quot;id&quot;:&quot;li-5WLP2&quot;,&quot;tit&quot;:&quot;Lichess 5WLP2 · difficoltà 657&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3k1/ppr2ppp/8/8/3p3P/P2Pn1P1/1RP2Q2/1NK1q3 w - -&quot;,&quot;prima&quot;:&quot;f2e1&quot;,&quot;linea&quot;:[&quot;c7c2&quot;,&quot;b2c2&quot;,&quot;c8c2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;È il matto arabo, con il cavallo che protegge la torre.&quot;,&quot;id&quot;:&quot;li-tx49G&quot;,&quot;tit&quot;:&quot;Lichess tx49G · difficoltà 665&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/1p3pBQ/p1p1nPp1/4P3/2bq1P2/4R3/PP3K2/R7 b - -&quot;,&quot;prima&quot;:&quot;g8h7&quot;,&quot;linea&quot;:[&quot;a1h1&quot;,&quot;h7g8&quot;,&quot;h1h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Torre accanto al re, protetta dall’alfiere.&quot;,&quot;id&quot;:&quot;li-4VsDK&quot;,&quot;tit&quot;:&quot;Lichess 4VsDK · difficoltà 674&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r2/5P2/p7/1kbQ4/8/4N3/P5P1/7K w - -&quot;,&quot;prima&quot;:&quot;e3f5&quot;,&quot;linea&quot;:[&quot;f8h8&quot;,&quot;f5h6&quot;,&quot;h8h6&quot;,&quot;d5h5&quot;,&quot;h6h5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Torre sulla colonna del bordo, alfiere sulle case vicine.&quot;,&quot;id&quot;:&quot;li-0noxu&quot;,&quot;tit&quot;:&quot;Lichess 0noxu · difficoltà 780&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4k3/7R/p7/1p2pr2/1P1n2p1/P5P1/6P1/3R2K1 w - -&quot;,&quot;prima&quot;:&quot;h7g7&quot;,&quot;linea&quot;:[&quot;d4e2&quot;,&quot;g1h2&quot;,&quot;f5h5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;È lo schema di Anastasia, con il cavallo che chiude la colonna vicina.&quot;,&quot;id&quot;:&quot;li-mvlvq&quot;,&quot;tit&quot;:&quot;Lichess mvlvq · difficoltà 948&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r4k/pp3prp/5N1R/3p4/3P4/5PRP/1P4P1/3b2K1 b - -&quot;,&quot;prima&quot;:&quot;c8c1&quot;,&quot;linea&quot;:[&quot;h6h7&quot;,&quot;g7h7&quot;,&quot;g3g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;È il matto arabo, con il cavallo che protegge la torre.&quot;,&quot;id&quot;:&quot;li-jkV4i&quot;,&quot;tit&quot;:&quot;Lichess jkV4i · difficoltà 1194&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/8/p4p1r/8/2pP2B1/2P1R2P/P3R1K1/2q5 b - -&quot;,&quot;prima&quot;:&quot;h6g6&quot;,&quot;linea&quot;:[&quot;e3e8&quot;,&quot;f8g7&quot;,&quot;e2e7&quot;,&quot;g7h6&quot;,&quot;e8h8&quot;,&quot;h6g5&quot;,&quot;h8h5&quot;,&quot;g5f4&quot;,&quot;h5f5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Torre accanto al re, protetta dall’alfiere.&quot;,&quot;id&quot;:&quot;li-Pyclb&quot;,&quot;tit&quot;:&quot;Lichess Pyclb · difficoltà 1241&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rr6/8/2p1ppb1/1pPp1kpp/1P1P4/PR1N1PP1/3K2P1/4R3 b - -&quot;,&quot;prima&quot;:&quot;b8b7&quot;,&quot;linea&quot;:[&quot;g3g4&quot;,&quot;h5g4&quot;,&quot;f3g4&quot;,&quot;f5g4&quot;,&quot;d3f2&quot;,&quot;g4h5&quot;,&quot;b3h3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;È lo schema di Anastasia, con il cavallo che chiude la colonna vicina.&quot;,&quot;id&quot;:&quot;li-W4aoY&quot;,&quot;tit&quot;:&quot;Lichess W4aoY · difficoltà 1295&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1r3k/pp4pQ/2p5/8/2B2p2/1PP1q3/PK4R1/R7 b - -&quot;,&quot;prima&quot;:&quot;h8h7&quot;,&quot;linea&quot;:[&quot;a1h1&quot;,&quot;e3h3&quot;,&quot;h1h3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Torre sulla colonna del bordo, alfiere sulle case vicine.&quot;,&quot;id&quot;:&quot;li-0FQkP&quot;,&quot;tit&quot;:&quot;Lichess 0FQkP · difficoltà 1315&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/5ppp/pp6/2pNb3/4P3/3R3R/PPn2PPP/6K1 b - -&quot;,&quot;prima&quot;:&quot;a8d8&quot;,&quot;linea&quot;:[&quot;d5e7&quot;,&quot;g8h8&quot;,&quot;h3h7&quot;,&quot;h8h7&quot;,&quot;d3h3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;È lo schema di Anastasia, con il cavallo che chiude la colonna vicina.&quot;,&quot;id&quot;:&quot;li-Fqc2J&quot;,&quot;tit&quot;:&quot;Lichess Fqc2J · difficoltà 1481&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1q3rk/3n1p1p/p4PpQ/1p1b2B1/3PNR2/8/2P3PP/R5K1 b - -&quot;,&quot;prima&quot;:&quot;c8c2&quot;,&quot;linea&quot;:[&quot;h6h7&quot;,&quot;h8h7&quot;,&quot;f4h4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Torre sulla colonna del bordo, alfiere sulle case vicine.&quot;,&quot;id&quot;:&quot;li-zMQ0b&quot;,&quot;tit&quot;:&quot;Lichess zMQ0b · difficoltà 1505&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p6p/7R/1p3N2/6P1/1PPn1k1P/r7/7K w - -&quot;,&quot;prima&quot;:&quot;h6h7&quot;,&quot;linea&quot;:[&quot;d3f2&quot;,&quot;h1g1&quot;,&quot;a2a1&quot;,&quot;g1h2&quot;,&quot;a1h1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;È il matto arabo, con il cavallo che protegge la torre.&quot;,&quot;id&quot;:&quot;li-8lJrr&quot;,&quot;tit&quot;:&quot;Lichess 8lJrr · difficoltà 1508&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3r1k1/qp5p/3p2pB/1ppPR1Q1/P1P5/8/1P4PP/5RK1 b - -&quot;,&quot;prima&quot;:&quot;e8e5&quot;,&quot;linea&quot;:[&quot;g5f6&quot;,&quot;b7b6&quot;,&quot;f6f8&quot;,&quot;a8f8&quot;,&quot;f1f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Torre accanto al re, protetta dall’alfiere.&quot;,&quot;id&quot;:&quot;li-uiQ4G&quot;,&quot;tit&quot;:&quot;Lichess uiQ4G · difficoltà 1597&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r1k/2pb2pp/2pp1p2/p1n1qP1Q/2B1P3/2N1R3/PPP3PP/R5K1 b - -&quot;,&quot;prima&quot;:&quot;a8e8&quot;,&quot;linea&quot;:[&quot;h5h7&quot;,&quot;h8h7&quot;,&quot;e3h3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Torre sulla colonna del bordo, alfiere sulle case vicine.&quot;,&quot;id&quot;:&quot;li-qWTBL&quot;,&quot;tit&quot;:&quot;Lichess qWTBL · difficoltà 1742&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r4/4R1p1/p3p1k1/5b2/1p3P2/1Pbr1NP1/P2B3R/3K4 b - -&quot;,&quot;prima&quot;:&quot;c3d2&quot;,&quot;linea&quot;:[&quot;f3e5&quot;,&quot;g6f6&quot;,&quot;e7f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;È il matto arabo, con il cavallo che protegge la torre.&quot;,&quot;id&quot;:&quot;li-WDvJO&quot;,&quot;tit&quot;:&quot;Lichess WDvJO · difficoltà 1744&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3k1/1p2pr2/p2pNbpQ/4B3/4P1p1/1qP2P2/1P6/1K1R3R b - -&quot;,&quot;prima&quot;:&quot;b3e6&quot;,&quot;linea&quot;:[&quot;h6h8&quot;,&quot;f6h8&quot;,&quot;h1h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Torre accanto al re, protetta dall’alfiere.&quot;,&quot;id&quot;:&quot;li-PlBIY&quot;,&quot;tit&quot;:&quot;Lichess PlBIY · difficoltà 1886&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1B1k1/pp4pp/4p3/3pq3/8/3Q4/PbP3P1/1K3R2 b - -&quot;,&quot;prima&quot;:&quot;b2a1&quot;,&quot;linea&quot;:[&quot;e8f7&quot;,&quot;g8h8&quot;,&quot;d3h7&quot;,&quot;h8h7&quot;,&quot;f1h1&quot;,&quot;e5h2&quot;,&quot;h1h2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Torre sulla colonna del bordo, alfiere sulle case vicine.&quot;,&quot;id&quot;:&quot;li-Y30PX&quot;,&quot;tit&quot;:&quot;Lichess Y30PX · difficoltà 2022&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7r/2B1Qn1k/2b1N1p1/4P1Pp/5P2/7P/1r5K/R7 w - -&quot;,&quot;prima&quot;:&quot;h2g3&quot;,&quot;linea&quot;:[&quot;h5h4&quot;,&quot;g3h4&quot;,&quot;h7g8&quot;,&quot;h4g3&quot;,&quot;b2g2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Torre accanto al re, protetta dall’alfiere.&quot;,&quot;id&quot;:&quot;li-hmAxD&quot;,&quot;tit&quot;:&quot;Lichess hmAxD · difficoltà 2141&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/5p2/Q7/1p6/P1p5/8/1P4P1/1Kn1r3 w - -&quot;,&quot;prima&quot;:&quot;a6b5&quot;,&quot;linea&quot;:[&quot;c1b3&quot;,&quot;b1c2&quot;,&quot;e1c1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;È il matto arabo, con il cavallo che protegge la torre.&quot;,&quot;id&quot;:&quot;li-Cpk1e&quot;,&quot;tit&quot;:&quot;Lichess Cpk1e · difficoltà 2147&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4bk1r/1R6/4pPp1/p1Rp2N1/6p1/8/q6P/5K2 b - -&quot;,&quot;prima&quot;:&quot;h8h2&quot;,&quot;linea&quot;:[&quot;g5e6&quot;,&quot;f8g8&quot;,&quot;f6f7&quot;,&quot;e8f7&quot;,&quot;c5c8&quot;,&quot;g8h7&quot;,&quot;b7f7&quot;,&quot;h7h6&quot;,&quot;c8h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;È lo schema di Anastasia, con il cavallo che chiude la colonna vicina.&quot;,&quot;id&quot;:&quot;li-ARrdK&quot;,&quot;tit&quot;:&quot;Lichess ARrdK · difficoltà 2150&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Cerca il pezzo minore, guarda quali case toglie al re e poi trova la strada della torre.&quot;},&quot;id&quot;:&quot;sc26-75&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
