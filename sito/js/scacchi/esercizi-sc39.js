/* SCACCHI, CAPITOLO 39 — testi originali. File generato da SCACCHI/generatori/cap39.py: non modificare a mano. */
LIBRO.capitoli.sc39.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "a5",
     "tito": "Il pedone passato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/5pk1/r5pp/P7/3R3P/6P1/5PK1/8 w - -&quot;,&quot;sol&quot;:[&quot;a5&quot;],&quot;si&quot;:&quot;È anche lontano dagli altri, e questo lo rende più prezioso.&quot;,&quot;aiuto&quot;:&quot;Cerca un pedone che non abbia pedoni avversari davanti a sé né sulle colonne vicine.&quot;,&quot;id&quot;:&quot;sc39-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulle colonne a e b non ci sono pedoni neri, quindi nessuno può fermare o catturare il pedone a5 durante la corsa. Gli altri tre pedoni bianchi hanno di fronte tre pedoni neri.",
     "t": "Tocca il pedone passato del Bianco."
    },
    {
     "l": 2,
     "s": "6.&nbsp;Re5 oppure 6. a7",
     "tito": "L’esca",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/5p2/P2k2pp/8/3K3P/6P1/5P2/8 b - -&quot;,&quot;prima&quot;:&quot;d6c6&quot;,&quot;sol&quot;:[&quot;d4e5&quot;,&quot;a6a7&quot;],&quot;no&quot;:{&quot;d4c4&quot;:&quot;Difendere il pedone a non serve. È un’esca, e il re ha di meglio da fare.&quot;},&quot;si&quot;:&quot;Il re nero è occupato sulla colonna a. Dall’altra parte i suoi pedoni restano soli.&quot;,&quot;altro&quot;:&quot;Quale lato ha abbandonato il re nero? Mandaci il tuo re, senza perdere tempo.&quot;,&quot;id&quot;:&quot;sc39-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone a da solo non promuove, perché il re nero arriva in tempo. Mentre il re nero lo cattura, però, quello bianco entra in e5 e poi in f6, e prende i pedoni del lato di re.",
     "t": "Il re nero va a prendere il pedone in a6. Gioca la mossa che sfrutta la sua assenza."
    },
    {
     "l": 1,
     "s": "47…&nbsp;Txe4+ 48.&nbsp;Rxe4 Rc5 49.&nbsp;Re5 Rxc4",
     "tito": "Il cambio che semplifica",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p6p/1pk3p1/4R1P1/2PK1rP1/8/P7/8 w - -&quot;,&quot;prima&quot;:&quot;e5e4&quot;,&quot;linea&quot;:[&quot;f4e4&quot;,&quot;d4e4&quot;,&quot;c6c5&quot;,&quot;e4e5&quot;,&quot;c5c4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc39-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo il cambio delle torri il re bianco viene portato in e4, lontano dal pedone c4. Il re nero entra in c5 e il pedone cade.",
     "t": "Tocca al Nero. Cambia le torri e vinci il finale di pedoni.",
     "tag": "Lichess Ojogx"
    },
    {
     "l": 2,
     "s": "34.&nbsp;Rf2 Th3 35.&nbsp;Rg2 Txf3 36.&nbsp;Rxf3",
     "tito": "La torre in trappola",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6p1/5pk1/4p2p/2R4P/2P1KPP1/6r1/8 b - -&quot;,&quot;prima&quot;:&quot;g2g3&quot;,&quot;linea&quot;:[&quot;e3f2&quot;,&quot;g3h3&quot;,&quot;f2g2&quot;,&quot;h3f3&quot;,&quot;g2f3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc39-4&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco attacca la torre, che ha una sola casa utile. Quando il re la raggiunge ancora, la torre può soltanto darsi per il pedone f3.",
     "t": "Tocca al Bianco. La torre nera si è avventurata fra i pedoni. Trova la mossa che la mette in trappola.",
     "tag": "Lichess LWuuz"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Prime impressioni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone in più vince con la stessa facilità nei finali di pedoni e in quelli di torre.&quot;,0,&quot;La torre dà a chi difende molte più risorse.&quot;],[&quot;Se il finale di pedoni è vinto, chi è in vantaggio cerca il cambio delle torri.&quot;,1,&quot;È il modo più semplice per togliere all’avversario il suo unico pezzo attivo.&quot;],[&quot;Un pedone passato è più utile se è lontano dagli altri.&quot;,1,&quot;Costringe la difesa a dividersi.&quot;],[&quot;Con tutti i pedoni sullo stesso lato chi difende sta peggio.&quot;,0,&quot;Il suo re è già vicino a tutti i pedoni.&quot;]],&quot;id&quot;:&quot;sc39-5&quot;}\"></div>",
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
     "s": "Ta4 e Td5",
     "tito": "Due modi di difendere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;8/5pk1/r5pp/P7/3R3P/6P1/5PK1/8 w - -&quot;,&quot;sol&quot;:[&quot;d4a4&quot;,&quot;d4d5&quot;],&quot;si&quot;:&quot;La prima è quella che segue la regola.&quot;,&quot;altro&quot;:&quot;La torre può proteggerlo lungo la colonna a oppure lungo la quinta traversa.&quot;,&quot;id&quot;:&quot;sc39-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Da a4 la torre protegge il pedone da dietro, da d5 lo protegge di fianco. Alekhine scelse la prima, che lascia alla torre tutta la colonna.",
     "t": "Il pedone a5 è attaccato. Trova le due mosse di torre che lo difendono."
    },
    {
     "l": 2,
     "s": "8.&nbsp;Txa5+ Rxa5 9.&nbsp;Re5",
     "tito": "Perché non si prende",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p2/r5p1/Pk5p/3K3P/6P1/R4P2/8 b - -&quot;,&quot;prima&quot;:&quot;a6a5&quot;,&quot;linea&quot;:[&quot;a2a5&quot;,&quot;b5a5&quot;,&quot;d4e5&quot;],&quot;si&quot;:&quot;Il finale di pedoni è vinto perché il re nero è troppo lontano.&quot;,&quot;altro&quot;:&quot;Dopo il cambio conta quale re arriva prima ai pedoni del lato di re.&quot;,&quot;id&quot;:&quot;sc39-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Le torri spariscono e il re nero finisce in a5. Il re bianco è in e5, vicino a tre pedoni neri che nessuno difende.",
     "t": "Il Nero ha preso il pedone con la torre. Cambia le torri e poi avvia il re verso la vittoria."
    },
    {
     "l": 2,
     "s": "21.&nbsp;Te5+",
     "tito": "Lo scacco che costringe",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/5pK1/8/Pk3r1p/4RP1P/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;b5a5&quot;,&quot;sol&quot;:[&quot;e4e5&quot;],&quot;si&quot;:&quot;Il Nero non può evitare il cambio.&quot;,&quot;altro&quot;:&quot;La torre nera e il re nero sono sulla stessa traversa. Che cosa succede se arriva uno scacco proprio lì?&quot;,&quot;id&quot;:&quot;sc39-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco sulla quinta traversa obbliga il Nero a cambiare le torri. Il pedone che riprende in e5 e quello in h4 bastano a vincere il finale di pedoni.",
     "t": "Il re nero ha catturato il pedone. Trova la mossa che forza un finale di pedoni vinto."
    },
    {
     "l": 2,
     "s": "36.&nbsp;Td1 b2 37.&nbsp;d7",
     "tito": "Un sostegno alle spalle",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/p4p2/3P3p/8/8/1pr2PP1/8/1R4K1 b - -&quot;,&quot;prima&quot;:&quot;c3f3&quot;,&quot;linea&quot;:[&quot;b1d1&quot;,&quot;b3b2&quot;,&quot;d6d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc39-9&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre va dietro il proprio pedone passato, e il pedone avanza in settima. Il pedone nero in b2 non promuove, perché la torre in d1 controlla b1.",
     "t": "Tocca al Bianco. Metti la torre al posto giusto.",
     "tag": "Lichess tS2wy"
    },
    {
     "l": 3,
     "s": "38.&nbsp;d6 Txg4 39.&nbsp;Td5 Tg1 40.&nbsp;d7",
     "tito": "Il pedone apre la strada alla torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p2/6k1/K2P1Rp1/6P1/8/7r/8 b - -&quot;,&quot;prima&quot;:&quot;h2h4&quot;,&quot;linea&quot;:[&quot;d5d6&quot;,&quot;h4g4&quot;,&quot;f5d5&quot;,&quot;g4g1&quot;,&quot;d6d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc39-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone lascia d5 e apre la quinta traversa. Quando il Nero prende in g4, la torre passa in d5, dietro il pedone, che arriva in settima.",
     "t": "Tocca al Bianco. Una mossa di pedone prepara la torre dietro il pedone passato.",
     "tag": "Lichess hZSXJ"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Che cosa ha insegnato la partita",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La torre dietro il pedone passato guadagna spazio a ogni passo del pedone.&quot;,1,&quot;La colonna alle sue spalle si allunga.&quot;],[&quot;Alekhine vinse portando il pedone a fino a promozione.&quot;,0,&quot;Il pedone fu catturato, e la partita si decise sul lato di re.&quot;],[&quot;Il re che blocca il pedone passato non può difendere l’altro lato.&quot;,1,&quot;È proprio la difficoltà di Capablanca.&quot;],[&quot;La mossa Ta3 attaccava un pedone nero.&quot;,0,&quot;Proteggeva in anticipo il pedone g3.&quot;]],&quot;id&quot;:&quot;sc39-11&quot;}\"></div>",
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
     "s": "g7 e h7",
     "tito": "Le case permesse",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;R7/P5k1/6p1/5p1p/5P1P/5KP1/8/r7 w - -&quot;,&quot;sol&quot;:[&quot;g7&quot;,&quot;h7&quot;],&quot;si&quot;:&quot;Il re nero si limita ad andare avanti e indietro.&quot;,&quot;aiuto&quot;:&quot;Pensa agli scacchi della torre bianca lungo l’ottava traversa e lungo la settima.&quot;,&quot;id&quot;:&quot;sc39-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulle altre case della settima il re subisce l’infilata, in sesta e più avanti riceve uno scacco che libera a8.",
     "t": "Il pedone bianco è in a7 e la torre in a8. Tocca le due case in cui il re nero è al sicuro."
    },
    {
     "l": 2,
     "s": "47.&nbsp;Th8 Txa7 48.&nbsp;Th7+ Rg6 49.&nbsp;Txa7",
     "tito": "La trappola di sempre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;R7/P5k1/8/8/5pp1/r7/5PK1/8 b - -&quot;,&quot;prima&quot;:&quot;g7f7&quot;,&quot;linea&quot;:[&quot;a8h8&quot;,&quot;a3a7&quot;,&quot;h8h7&quot;,&quot;f7g6&quot;,&quot;h7a7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc39-13&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre lascia a8 e minaccia di promuovere. Se il Nero prende il pedone, lo scacco in h7 infila il re e la torre.",
     "t": "Tocca al Bianco. Il re nero è nella casa sbagliata. Approfittane.",
     "tag": "Lichess eANQh"
    },
    {
     "l": 1,
     "s": "1.&nbsp;Tg8+ Rf7 2.&nbsp;a8=D",
     "tito": "Il re troppo avanti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;R7/P7/6k1/5p1p/7P/6P1/r4PK1/8 w - -&quot;,&quot;linea&quot;:[&quot;a8g8&quot;,&quot;g6f7&quot;,&quot;a7a8q&quot;],&quot;si&quot;:&quot;La torre si è tolta di mezzo guadagnando un tempo.&quot;,&quot;altro&quot;:&quot;Come può la torre liberare a8 senza dare al Nero il tempo di catturare in a7?&quot;,&quot;id&quot;:&quot;sc39-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco costringe il re a muoversi, e intanto la torre ha lasciato libera a8. Se il re va in f7 o in h7 non cambia nulla.",
     "t": "Il re nero è salito in g6. Promuovi il pedone in due mosse."
    },
    {
     "l": 1,
     "s": "a7",
     "tito": "Dove si nasconde il re?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;R7/6k1/PK4p1/5p1p/5P1P/6P1/8/1r6 w - -&quot;,&quot;sol&quot;:[&quot;a7&quot;],&quot;si&quot;:&quot;Il pedone in sesta ha conservato il rifugio.&quot;,&quot;aiuto&quot;:&quot;Usa il tuo pedone come riparo.&quot;,&quot;id&quot;:&quot;sc39-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa a7 il re è coperto dal proprio pedone sulla colonna a. Sulla colonna b la torre nera può solo avvicinarsi e farsi catturare. In c5, c6 e c7 arriva uno scacco dalla colonna c, in a5 uno dalla colonna a.",
     "t": "Il re bianco è sotto scacco. Tocca la casa in cui la torre nera non potrà dargliene un altro."
    },
    {
     "l": 2,
     "s": "3…&nbsp;Rf5",
     "tito": "Come difendersi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;R7/5p2/P4kp1/7p/7P/5KP1/r4P2/8 w - -&quot;,&quot;prima&quot;:&quot;f3e3&quot;,&quot;sol&quot;:[&quot;f6f5&quot;],&quot;no&quot;:{&quot;f6g7&quot;:&quot;Il re torna ad aspettare. È proprio la difesa passiva che il Bianco si augura.&quot;,&quot;f6e5&quot;:&quot;Il re è attivo, ma si allontana dalla casa g4, la porta d’ingresso fra i pedoni bianchi.&quot;,&quot;f6e6&quot;:&quot;Il re insegue quello bianco e rinuncia al contrattacco.&quot;},&quot;si&quot;:&quot;Da f5 il re entra in g4. Quando si scambiano i pedoni, il materiale torna pari.&quot;,&quot;altro&quot;:&quot;Se il re bianco lascia il lato di re, chi difende i pedoni g3 e h4? Da quale casa si attaccano?&quot;,&quot;id&quot;:&quot;sc39-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Aspettare lascia al Bianco il tempo di completare il viaggio del re. Il re nero va invece verso g4, attacca i pedoni del lato di re e crea un proprio pedone passato.",
     "t": "Il re bianco si è avviato verso a7. Comincia il contrattacco con il <b>re</b>, per la via più breve verso i pedoni bianchi."
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 2,
     "s": "3.&nbsp;Tc8",
     "tito": "Il momento di uscire",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;R7/6k1/P5p1/5p1p/3K1P1P/r5P1/8/8 b - -&quot;,&quot;prima&quot;:&quot;a3g3&quot;,&quot;sol&quot;:[&quot;a8c8&quot;,&quot;a8b8&quot;],&quot;si&quot;:&quot;La minaccia è la corsa del pedone.&quot;,&quot;no&quot;:{&quot;a6a7&quot;:&quot;La torre nera torna in a3 e la torre bianca resta prigioniera. È patta.&quot;},&quot;altro&quot;:&quot;Quale pezzo bianco aspettava di potersi muovere?&quot;,&quot;id&quot;:&quot;sc39-17&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre nera ha lasciato la colonna a. La torre bianca esce dall’angolo e il pedone minaccia di avanzare. È altrettanto buona l’uscita in b8.",
     "t": "Il Nero ha catturato in g3. Trova la mossa con cui il Bianco vince."
    },
    {
     "l": 2,
     "s": "3…&nbsp;Ta3",
     "tito": "L’errore di fretta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;R7/6k1/P5p1/5p1p/3K1P1P/6r1/8/8 w - -&quot;,&quot;prima&quot;:&quot;a6a7&quot;,&quot;sol&quot;:[&quot;g3a3&quot;],&quot;no&quot;:{&quot;g3g4&quot;:&quot;La torre raccoglie altri pedoni, ma quella bianca esce da a8 e il pedone promuove.&quot;,&quot;g3d3&quot;:&quot;Il re cattura la torre.&quot;,&quot;g7f7&quot;:&quot;Il re esce dalle case sicure e la torre bianca si libera.&quot;},&quot;si&quot;:&quot;La torre bianca è di nuovo prigioniera davanti al suo pedone.&quot;,&quot;altro&quot;:&quot;Dove deve stare la torre nera per tenere ferma quella bianca?&quot;,&quot;id&quot;:&quot;sc39-18&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre torna dietro il pedone. Quella bianca resta chiusa in a8, perché se si sposta cade a7. Il pedone inoltre occupa il rifugio del re, che non troverà riparo dagli scacchi. È la situazione del paragrafo precedente, ed è patta.",
     "t": "Il Bianco ha spinto troppo presto in a7. Trova l’unica mossa che pareggia."
    },
    {
     "l": 1,
     "s": "5.&nbsp;a7",
     "tito": "Il re va in ottava",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/2R3k1/P5p1/5p1p/3K1P1P/r7/8/8 b - -&quot;,&quot;prima&quot;:&quot;g7f8&quot;,&quot;sol&quot;:[&quot;a6a7&quot;],&quot;si&quot;:&quot;La torre in c7 sostiene il pedone di fianco, quindi ora la spinta è giusta.&quot;,&quot;altro&quot;:&quot;La torre bianca è già libera. Che cosa manca?&quot;,&quot;id&quot;:&quot;sc39-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone minaccia di promuovere. Se il Nero non reagisce, arriva anche lo scacco della torre in c8, che libera a8 e costringe il re a muoversi.",
     "t": "Il re nero si è ritirato in f8. Trova la continuazione."
    },
    {
     "l": 3,
     "s": "8.&nbsp;Tc5+ Re4 9.&nbsp;Ta5",
     "tito": "Il re nero ha fretta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/P1R5/1K2k1p1/5p1p/5P1P/8/8/r7 b - -&quot;,&quot;prima&quot;:&quot;e6d5&quot;,&quot;linea&quot;:[&quot;c7c5&quot;,&quot;d5e4&quot;,&quot;c5a5&quot;],&quot;si&quot;:&quot;Dalla quinta traversa la torre raggiunge a5 e chiude la colonna.&quot;,&quot;altro&quot;:&quot;La torre vuole arrivare in a5. Quale scacco la avvicina?&quot;,&quot;id&quot;:&quot;sc39-20&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre dà scacco e poi si mette in a5, dietro il pedone. La torre nera deve cambiarsi o lasciar promuovere.",
     "t": "Il re nero si è avvicinato in d5. Trova lo scacco che porta la torre dietro il pedone."
    },
    {
     "l": 2,
     "s": "51.&nbsp;Tb8+ Rc4 52.&nbsp;g8=D Txg8 53.&nbsp;Txg8",
     "tito": "Fuori con lo scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6R1/6P1/4p3/1k1pP3/p2P4/1p6/6r1/2K5 b - -&quot;,&quot;prima&quot;:&quot;a4a3&quot;,&quot;linea&quot;:[&quot;g8b8&quot;,&quot;b5c4&quot;,&quot;g7g8q&quot;,&quot;g2g8&quot;,&quot;b8g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc39-21&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre lascia g8 con uno scacco, e il pedone promuove. Il Nero dà la torre per la donna, ma il Bianco riprende e resta con la torre in più.",
     "t": "Tocca al Bianco. La torre è davanti al pedone in g7. Liberala con guadagno di tempo.",
     "tag": "Lichess dxxVI"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Con i pedoni bloccati",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Se i pedoni sono bloccati il re che difende fatica a contrattaccare.&quot;,1,&quot;Non trova una strada per entrare.&quot;],[&quot;Il Bianco doveva difendere a tutti i costi il pedone g3.&quot;,0,&quot;La torre nera, catturandolo, lascia la colonna a.&quot;],[&quot;Una torre può sostenere un pedone in settima anche di fianco.&quot;,1,&quot;Dalla stessa traversa lo protegge senza ostacolarlo.&quot;],[&quot;La casa di rifugio esiste finché il pedone resta in sesta.&quot;,1,&quot;In settima il pedone la occupa.&quot;]],&quot;id&quot;:&quot;sc39-22&quot;}\"></div>",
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
     "s": "14.&nbsp;Th8#",
     "tito": "In h6 non si può",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;R7/P6k/5K2/r4p1p/5Pp1/6P1/7P/8 b - -&quot;,&quot;prima&quot;:&quot;h7h6&quot;,&quot;sol&quot;:[&quot;a8h8&quot;],&quot;si&quot;:&quot;Per questo il Nero era in Zugzwang.&quot;,&quot;altro&quot;:&quot;Il re nero ha pochissime case. Quale scacco non può parare?&quot;,&quot;id&quot;:&quot;sc39-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco in f6 controlla g5, g6 e g7. La torre dà scacco dalla colonna h e il re non ha case.",
     "t": "Il Nero ha mosso il re in h6. Concludi."
    },
    {
     "l": 2,
     "s": "2…&nbsp;gxf3+",
     "tito": "La presa dimenticata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;R7/P5k1/8/5p1p/6p1/6P1/5PKP/r7 w - -&quot;,&quot;prima&quot;:&quot;f2f4&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g4f3&quot;],&quot;si&quot;:&quot;È una mossa che si può giocare soltanto adesso.&quot;,&quot;altro&quot;:&quot;Il pedone bianco si è mosso di due case. Ricordi quale cattura speciale lo permette?&quot;,&quot;id&quot;:&quot;sc39-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone f4 ha fatto un passo doppio e si trova accanto a quello in g4. La cattura en passant apre il gioco e toglie al Bianco il pedone che faceva da scudo.",
     "t": "Il Bianco ha appena spinto in f4. Trova la mossa che permette al Nero di difendersi."
    },
    {
     "l": 2,
     "s": "La torre in h8.",
     "tito": "Il re nella casa sbagliata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;R7/P5k1/8/5p1p/6p1/r5P1/5PKP/8 b - -&quot;,&quot;prima&quot;:&quot;g7f7&quot;,&quot;linea&quot;:[&quot;a8h8&quot;,&quot;a3a7&quot;,&quot;h8h7&quot;],&quot;si&quot;:&quot;Il re e la torre sono sulla settima traversa.&quot;,&quot;altro&quot;:&quot;È la trappola che il re evita restando in g7 e in h7.&quot;,&quot;id&quot;:&quot;sc39-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Se il re va in f7 la torre passa in h8. Il pedone minaccia di promuovere, e chi lo cattura subisce lo scacco in h7.",
     "t": "Il Nero ha portato il re in f7. Vinci la torre."
    },
    {
     "l": 2,
     "s": "f5, g4 e h5",
     "tito": "Che cosa cambia?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;R7/P5k1/8/5p1p/6p1/r5P1/5PKP/8 b - -&quot;,&quot;sol&quot;:[&quot;f5&quot;,&quot;g4&quot;,&quot;h5&quot;],&quot;si&quot;:&quot;Tutti e tre. Il re nero, legato a g7 e h7, è solo uno spettatore.&quot;,&quot;aiuto&quot;:&quot;Confronta i pedoni neri con quelli del paragrafo sulla torre davanti al pedone. Quanti sono, questa volta, lontani dal re?&quot;,&quot;id&quot;:&quot;sc39-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Nella posizione pari i pedoni neri si proteggevano fra loro accanto al re. Qui sono avanzati, mentre il re nero deve restare fra g7 e h7. Il re bianco può raggiungerli senza incontrare difensori.",
     "t": "Con il pedone in a7 di solito è patta. Qui però il Bianco ha buone possibilità, perché il re nero non può lasciare g7 e h7. Tocca i pedoni neri che diventano bersagli per il re bianco."
    },
    {
     "l": 3,
     "s": "41…&nbsp;Txe5 42.&nbsp;dxe5+ Re6 43.&nbsp;c5 a5",
     "tito": "Tutti senza mosse",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r3/8/p1p2k2/R4p1p/P1PP1K1P/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;a5e5&quot;,&quot;linea&quot;:[&quot;e8e5&quot;,&quot;d4e5&quot;,&quot;f6e6&quot;,&quot;c4c5&quot;,&quot;a6a5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc39-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cambio delle torri porta a un finale di pedoni in cui il re nero blocca e5. Dopo gli scambi di mosse sul lato di donna il Bianco resta in Zugzwang e deve cedere il passo.",
     "t": "Tocca al Nero. Cambia le torri e trova il modo di mettere il Bianco in Zugzwang.",
     "tag": "Lichess gqd9t"
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "Il pedone in h5.",
     "tito": "La spinta giusta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/5pkp/6p1/R7/8/2r1PKPP/5P2/8 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;h7h5&quot;],&quot;si&quot;:&quot;Yates non la giocò, e Capablanca rispose spingendo in g4.&quot;,&quot;altro&quot;:&quot;Quale casa non va lasciata al pedone h bianco?&quot;,&quot;id&quot;:&quot;sc39-28&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il pedone in h5 la spinta bianca in g4 viene cambiata, e il pedone h bianco non raggiunge mai h5.",
     "t": "Trova la spinta di pedone che rende più facile la difesa del Nero."
    },
    {
     "l": 2,
     "s": "Il pedone in e3.",
     "tito": "La ripresa sbagliata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;8/6k1/6pp/R7/5PP1/4PK2/8/4r3 w - -&quot;,&quot;sol&quot;:[&quot;e3&quot;],&quot;si&quot;:&quot;Nessun pedone nero può più fermarlo durante la corsa.&quot;,&quot;per&quot;:{&quot;f4&quot;:&quot;Sulla colonna g c’è ancora il pedone g6, che controlla f5.&quot;,&quot;g4&quot;:&quot;Ha davanti a sé il pedone in g6.&quot;},&quot;aiuto&quot;:&quot;Prima della cattura il pedone nero in f7 sorvegliava le colonne vicine. Quale pedone bianco ne approfitta?&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;e3&quot;,&quot;e8&quot;]]},&quot;id&quot;:&quot;sc39-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulle colonne d, e ed f non ci sono più pedoni neri, quindi il pedone e è diventato passato. Inoltre la torre può attaccare g6 dalla sesta traversa, e solo il re lo protegge.",
     "t": "Il Nero ha ripreso in g6 con il pedone f. Tocca il pedone bianco che, per questo, è diventato <b>passato</b>."
    },
    {
     "l": 2,
     "s": "22…&nbsp;f6",
     "tito": "Il guardiano di e5",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/5p2/6kp/R7/4PPP1/7K/8/5r2 w - -&quot;,&quot;prima&quot;:&quot;a5f5&quot;,&quot;sol&quot;:[&quot;f7f6&quot;],&quot;no&quot;:{&quot;h6h5&quot;:&quot;Il pedone h non controlla e5, e i pedoni bianchi avanzano.&quot;},&quot;si&quot;:&quot;È la mossa che mancò a Yates.&quot;,&quot;altro&quot;:&quot;Quale pedone può mettersi a controllare e5?&quot;,&quot;id&quot;:&quot;sc39-30&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il pedone in f6 la casa e5 è controllata, e il pedone e4 non può avanzare senza essere cambiato. Yates giocò invece la torre in e1, e Capablanca spinse subito in e5.",
     "t": "Il Bianco minaccia di spingere in e5. Trova la mossa di <b>pedone</b> che glielo impedisce."
    },
    {
     "l": 2,
     "s": "Perché in g3 riceverebbe scacchi dalla torre nera.",
     "tito": "Il re al posto giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/5pk1/6pp/4R3/5PP1/4P2P/6K1/4r3 w - -&quot;,&quot;sol&quot;:[&quot;g1&quot;,&quot;h1&quot;],&quot;si&quot;:&quot;Per questo Capablanca aspetta di avere il re in g2 prima di spingere il pedone h.&quot;,&quot;aiuto&quot;:&quot;Sono le due case della prima traversa sotto i pedoni g4 e h3, e il re le controlla.&quot;,&quot;id&quot;:&quot;sc39-31&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in e1 può passare in g1 e colpire il re in g3. In g2 il re controlla sia g1 sia h1.",
     "t": "Con il re in g2 due case della prima traversa sono vietate alla torre nera. Toccale, fra quelle da cui attaccherebbe i pedoni g e h."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Ricapitolare il piano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Il Bianco vuole lasciare al Nero pedoni separati.&quot;,1,&quot;I pedoni f e h isolati si difendono a fatica.&quot;],[&quot;Quattro contro tre sullo stesso lato è sempre vinto.&quot;,0,&quot;Con una difesa corretta spesso è patta.&quot;],[&quot;Il pedone nero in h5 facilita il cambio in g6.&quot;,0,&quot;Lo impedisce, perché occupa la casa che serve al pedone bianco.&quot;],[&quot;Capablanca mise prima al sicuro i pedoni e poi cercò il cambio.&quot;,1,&quot;La preparazione durò quattordici mosse.&quot;]],&quot;id&quot;:&quot;sc39-32&quot;}\"></div>",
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
     "s": "17.&nbsp;Cxc6+",
     "tito": "Il pedone c2 è avvelenato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r3r/ppp1kpp1/2p4n/4Pb1p/3N4/1PN4P/P1PR1PP1/R5K1 b - -&quot;,&quot;prima&quot;:&quot;f5c2&quot;,&quot;sol&quot;:[&quot;d4c6&quot;],&quot;si&quot;:&quot;Lo scacco scopre la colonna d, e l’alfiere in c2 è ancora sotto attacco.&quot;,&quot;altro&quot;:&quot;Cerca uno scacco del cavallo che lasci in presa anche l’alfiere.&quot;,&quot;id&quot;:&quot;sc39-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo cattura con scacco in c6. Il pedone b7 riprende, ma l’alfiere in c2 resta attaccato dalla torre e cade. Il materiale è pari, però i pedoni neri del lato di donna sono rovinati e il Bianco sta meglio.",
     "t": "Miles evitò di prendere in c2. Mostra perché."
    },
    {
     "l": 1,
     "s": "c7 e g7",
     "tito": "I bersagli della settima",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;7r/p1pR2p1/1pp2kb1/8/1P5p/1N5P/P1P2PP1/6K1 b - -&quot;,&quot;sol&quot;:[&quot;c7&quot;,&quot;g7&quot;],&quot;si&quot;:&quot;Il Nero ne può difendere bene uno solo.&quot;,&quot;aiuto&quot;:&quot;Segui la settima traversa a destra e a sinistra della torre.&quot;,&quot;id&quot;:&quot;sc39-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa d7 la torre guarda la traversa in tutte e due le direzioni. A sinistra incontra c7, a destra g7.",
     "t": "Tocca i due pedoni neri attaccati dalla torre in d7."
    },
    {
     "l": 2,
     "s": "25.&nbsp;Td4",
     "tito": "Un cambio di direzione",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2r5/p1pR2p1/1pp2kb1/8/1P5p/1N5P/P1P2PP1/6K1 w - -&quot;,&quot;sol&quot;:[&quot;d4&quot;],&quot;si&quot;:&quot;Karpov la giocò alla mossa 25, e il pedone cadde subito dopo.&quot;,&quot;aiuto&quot;:&quot;Serve una casa sulla colonna d e sulla traversa del pedone h4.&quot;,&quot;id&quot;:&quot;sc39-35&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre lascia la settima, ma attacca il pedone in h4, che nessuno può proteggere in tempo.",
     "t": "La torre in d7 può attaccare il pedone in h4 da una casa della sua colonna. Quale? Toccala."
    },
    {
     "l": 2,
     "s": "34.&nbsp;g4",
     "tito": "Non difendere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5r2/p7/1pR5/8/5P2/1k5P/6P1/6K1 w - -&quot;,&quot;sol&quot;:[&quot;g2g4&quot;],&quot;si&quot;:&quot;In una corsa contano i tempi, non i pedoni singoli.&quot;,&quot;no&quot;:{&quot;g2g3&quot;:&quot;Il pedone f4 è salvo, ma il Nero spinge i suoi pedoni e pareggia.&quot;,&quot;g1h2&quot;:&quot;Il re si avvicina, ma il Nero spinge subito in b5.&quot;},&quot;altro&quot;:&quot;Quale pedone può correre mentre la torre nera è occupata a catturare?&quot;,&quot;id&quot;:&quot;sc39-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone f4 cade, ma intanto il pedone g avanza di quattro case. Difendendo f4 il Bianco avrebbe perso il vantaggio.",
     "t": "La torre nera attacca f4. Trova la mossa di Karpov."
    },
    {
     "l": 2,
     "s": "42.&nbsp;Ta7",
     "tito": "Due compiti, una torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6r1/2R3P1/7P/1p6/8/pk6/8/6K1 b - -&quot;,&quot;prima&quot;:&quot;a3a2&quot;,&quot;sol&quot;:[&quot;c7a7&quot;],&quot;no&quot;:{&quot;c7c1&quot;:&quot;La torre controlla a1, ma lascia g7 senza protezione.&quot;,&quot;h6h7&quot;:&quot;Il Nero promuove con scacco prima di te.&quot;},&quot;si&quot;:&quot;Una sola casa per due lavori. Qui Miles abbandonò.&quot;,&quot;altro&quot;:&quot;Dalla settima traversa la torre protegge g7. Da quale casa della stessa traversa vede anche a2?&quot;,&quot;id&quot;:&quot;sc39-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa a7 la torre guarda in basso lungo la colonna a, dove ferma il pedone, e di fianco lungo la settima traversa, dove protegge g7. Il pedone h può quindi avanzare.",
     "t": "Il pedone nero è a un passo dalla promozione. Trova la mossa di torre che lo ferma e insieme continua a proteggere g7."
    },
    {
     "l": 2,
     "s": "47…&nbsp;d2 48.&nbsp;f4+ Rd5 49.&nbsp;Rf2 d1=D",
     "tito": "Tutti passati",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5pp1/b1R5/P3k3/8/3p1PP1/8/6K1 w - -&quot;,&quot;prima&quot;:&quot;c6a6&quot;,&quot;linea&quot;:[&quot;d3d2&quot;,&quot;f3f4&quot;,&quot;e5d5&quot;,&quot;g1f2&quot;,&quot;d2d1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc39-38&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone nero avanza in d2 e minaccia di promuovere. Lo scacco del pedone f non basta, perché il re bianco non arriva in e2 in tempo.",
     "t": "Tocca al Nero. Non fermarti a contare i pedoni.",
     "tag": "Lichess x0oN4"
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 2,
     "s": "48.&nbsp;e6",
     "tito": "Il pedone che conta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;7k/2r2pR1/3K1P1p/4P3/6P1/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;c7a7&quot;,&quot;sol&quot;:[&quot;e5e6&quot;],&quot;si&quot;:&quot;È il pedone e, quello centrale, a fare la differenza.&quot;,&quot;no&quot;:{&quot;g4g5&quot;:&quot;Il Bianco può ancora vincere, ma la spinta che decide è quella del pedone centrale.&quot;},&quot;altro&quot;:&quot;Quale pedone può attaccare f7?&quot;,&quot;id&quot;:&quot;sc39-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone centrale è quello che dà al Bianco possibilità reali. Senza di lui i pedoni f, g e h si cambierebbero facilmente e la difesa sarebbe semplice. Con il re in d6 la spinta non si può punire, e f7 sta per cadere.",
     "t": "Tre pedoni contro due. Il re bianco è arrivato in d6, il posto giusto. Quale spinta di pedone decide la partita?"
    },
    {
     "l": 2,
     "s": "35.&nbsp;f6+ Rh7 36.&nbsp;Tf8",
     "tito": "La torre e il pedone g4",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1R6/5pk1/7p/3KPP2/r5P1/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;a4g4&quot;,&quot;linea&quot;:[&quot;f5f6&quot;,&quot;g7h7&quot;,&quot;b8f8&quot;],&quot;si&quot;:&quot;La torre nera in g4 è fuori gioco.&quot;,&quot;altro&quot;:&quot;Comincia con uno scacco di pedone, poi attacca f7 da dietro.&quot;,&quot;id&quot;:&quot;sc39-40&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in f6 allontana il re e gli toglie la casa g7. La torre in f8 attacca f7 dalle spalle, e il re nero non può difenderlo.",
     "t": "Il Nero ha catturato in g4. Vinci con uno scacco di pedone, poi porta la torre alle spalle di f7."
    },
    {
     "l": 3,
     "s": "30.&nbsp;f5+ Rg5 31.&nbsp;Txf7",
     "tito": "Il re che esce",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1R3pk1/7p/4P3/5PP1/r7/5K2/8 b - -&quot;,&quot;prima&quot;:&quot;g7g6&quot;,&quot;linea&quot;:[&quot;f4f5&quot;,&quot;g6g5&quot;,&quot;b7f7&quot;],&quot;si&quot;:&quot;Anche se il Nero prende in g4, il pedone e corre.&quot;,&quot;altro&quot;:&quot;Quale pedone può dare scacco al re?&quot;,&quot;id&quot;:&quot;sc39-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero in g6 è esposto alla spinta del pedone f. Per restare vicino a g4 lascia f7, e i pedoni centrali bianchi diventano irresistibili.",
     "t": "Il Nero ha portato il re in g6. Approfittane."
    },
    {
     "l": 3,
     "s": "50.&nbsp;f7 Rxg7 51.&nbsp;f8=D+",
     "tito": "Presa con il pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7k/4KpR1/r3PP1p/8/6P1/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;f7e6&quot;,&quot;linea&quot;:[&quot;f6f7&quot;,&quot;h8g7&quot;,&quot;f7f8q&quot;],&quot;si&quot;:&quot;Il pedone in f7 è inarrestabile.&quot;,&quot;altro&quot;:&quot;Il pedone nero ha lasciato libera f7.&quot;,&quot;id&quot;:&quot;sc39-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone avanza in f7 e lascia la torre in presa. Se il re la cattura, la promozione arriva con scacco. Se il Nero dà scacco in a7, il re si ripara in f6.",
     "t": "Se Yates avesse preso in e6 con il pedone, come avrebbe continuato Capablanca?"
    },
    {
     "l": 2,
     "s": "g5",
     "tito": "Lo schermo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;7k/6R1/5PK1/4r1p1/8/8/8/8 b - -&quot;,&quot;sol&quot;:[&quot;g5&quot;],&quot;si&quot;:&quot;Capablanca lo ha messo lì con il sacrificio in g5.&quot;,&quot;aiuto&quot;:&quot;È sulla stessa colonna del re bianco.&quot;,&quot;id&quot;:&quot;sc39-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone nero occupa la colonna g fra la torre e il re. Se non ci fosse, la torre darebbe scacchi da g5 o da più lontano.",
     "t": "Tocca il pedone nero che protegge il re bianco dagli scacchi."
    },
    {
     "l": 1,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Per chi difende è di solito utile cambiare i pedoni.&quot;,1,&quot;Con meno pedoni la patta è più vicina.&quot;],[&quot;Un pedone avversario può proteggere il nostro re dagli scacchi.&quot;,1,&quot;Fa da schermo sulla sua linea.&quot;],[&quot;Capablanca difese sempre il pedone g4.&quot;,0,&quot;Lo abbandonò per portare avanti il re.&quot;],[&quot;La torre in settima garantisce la vittoria nel tre contro due.&quot;,0,&quot;Senza il pedone e non basta.&quot;]],&quot;id&quot;:&quot;sc39-44&quot;}\"></div>",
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
     "s": "f6",
     "tito": "La casa dei sogni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;5k2/p1p4R/1p4P1/3p1pK1/P2P1r2/8/8/8 b - -&quot;,&quot;sol&quot;:[&quot;f6&quot;],&quot;si&quot;:&quot;Con il re in f6 il Bianco minaccia il matto in h8.&quot;,&quot;aiuto&quot;:&quot;È vicina al re nero e riparata da un pedone nero.&quot;,&quot;id&quot;:&quot;sc39-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Da f6 il re sostiene g6 e controlla g7 e f7. È riparato dal pedone nero in f5.",
     "t": "Tocca la casa verso cui punta il re bianco."
    },
    {
     "l": 2,
     "s": "5.&nbsp;Rf6",
     "tito": "Un altro pedone in regalo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5k2/p1p4R/1p4P1/3p1pK1/P2P1r2/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;f4d4&quot;,&quot;sol&quot;:[&quot;g5f6&quot;],&quot;si&quot;:&quot;Contano la posizione del re e il pedone g6.&quot;,&quot;no&quot;:{&quot;g5f5&quot;:&quot;Il re perde lo schermo, e la torre nera può dare scacco dalla colonna f.&quot;},&quot;altro&quot;:&quot;Non serve catturare. Dove rende di più il re?&quot;,&quot;id&quot;:&quot;sc39-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re occupa f6. La minaccia di matto in h8 costringe il Nero sulla difensiva, e il pedone g non si può più fermare.",
     "t": "Il Nero ha preso anche in d4 e ha tre pedoni in più. Trova la mossa vincente."
    },
    {
     "l": 2,
     "s": "Il pedone nero in f5.",
     "tito": "Perché non catturare in f5?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;5k2/p1p4R/1p3KP1/3p1p2/P2Pr3/8/8/8 b - -&quot;,&quot;sol&quot;:[&quot;f5&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;f1&quot;,&quot;f5&quot;,1]]},&quot;si&quot;:&quot;È lo schermo definito nel paragrafo precedente. Un pedone avversario può proteggere il nostro re.&quot;,&quot;per&quot;:{&quot;d5&quot;:&quot;Questo pedone non è sulla linea fra il re e la torre nera.&quot;},&quot;aiuto&quot;:&quot;Da quale lato la torre nera vorrebbe dare scacco al re in f6?&quot;,&quot;id&quot;:&quot;sc39-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Se il re prende in f5 la colonna f si apre e la torre nera può dare scacco. Capablanca cattura solo quando la torre nera è già costretta in e8.",
     "t": "Il re bianco è passato in f6 senza catturare un pedone che era in presa, perché gli fa da schermo sulla colonna f. Toccalo."
    },
    {
     "l": 2,
     "s": "41.&nbsp;Rf6 Tb8 42.&nbsp;Th8+ Rd7 43.&nbsp;Txb8",
     "tito": "Il re dà una mano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r4/4k2R/3p2K1/p1pP3p/1pP5/7P/8/8 b - -&quot;,&quot;prima&quot;:&quot;e7e8&quot;,&quot;linea&quot;:[&quot;g6f6&quot;,&quot;d8b8&quot;,&quot;h7h8&quot;,&quot;e8d7&quot;,&quot;h8b8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc39-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re in f6 minaccia il matto in h8. La torre nera deve lasciare d8, e lo scacco sull’ottava traversa la infila dietro il re.",
     "t": "Tocca al Bianco. Una mossa di re crea una minaccia che il Nero non può parare.",
     "tag": "Lichess 3Y5TH"
    },
    {
     "l": 3,
     "s": "58.&nbsp;Txg3+ Rxg3 59.&nbsp;e5 Rh4 60.&nbsp;e6",
     "tito": "Tutti in quinta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/6Rp/4P3/6Pk/6r1/5K2 b - -&quot;,&quot;prima&quot;:&quot;g2g3&quot;,&quot;linea&quot;:[&quot;g5g3&quot;,&quot;h3g3&quot;,&quot;e4e5&quot;,&quot;g3h4&quot;,&quot;e5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc39-49&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo il cambio delle torri il re nero è lontano. Il pedone e corre, e il re nero in h4 è fuori dal suo quadrato.",
     "t": "Tocca al Bianco. Cambia le torri e conta le mosse fino alla promozione.",
     "tag": "Lichess q1lZE"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nei finali di torre il re deve restare al riparo dietro i pedoni.&quot;,0,&quot;Di solito deve partecipare al gioco.&quot;],[&quot;A volte conviene cedere un pedone per guadagnare tempo.&quot;,1,&quot;Capablanca ne cedette due.&quot;],[&quot;Un re centrale è utile anche se le torri si cambiano.&quot;,1,&quot;Nei finali di pedoni è quasi decisivo.&quot;],[&quot;Due pedoni in più bastano sempre a vincere un finale di torre.&quot;,0,&quot;Tartakower li aveva, e perse.&quot;]],&quot;id&quot;:&quot;sc39-50&quot;}\"></div>",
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
     "s": "5.&nbsp;Rb2",
     "tito": "L’ultimo ostacolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4k3/2P4R/8/8/8/r7/p1K5/8 b - -&quot;,&quot;prima&quot;:&quot;a3c3&quot;,&quot;sol&quot;:[&quot;c2b2&quot;],&quot;si&quot;:&quot;La torre nera è legata alla colonna c e il pedone a2 cadrà.&quot;,&quot;no&quot;:{&quot;c2c3&quot;:&quot;Il pedone promuove in a1 con scacco, e la nuova donna salva il Nero.&quot;,&quot;c2d2&quot;:&quot;Il pedone promuove e il Nero è in vantaggio.&quot;},&quot;altro&quot;:&quot;Dove deve stare il re per impedire la promozione in a1?&quot;,&quot;id&quot;:&quot;sc39-51&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re in b2 controlla a1 e attacca torre e pedone. Prendendo la torre si concede la promozione con scacco.",
     "t": "La torre nera si è offerta in c3. Trova l’unica mossa che vince."
    },
    {
     "l": 2,
     "s": "4.&nbsp;Rc2",
     "tito": "Una cattura vietata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4k3/2P4R/8/8/r7/1K6/p7/8 b - -&quot;,&quot;prima&quot;:&quot;a4a3&quot;,&quot;sol&quot;:[&quot;b3c2&quot;],&quot;no&quot;:{&quot;b3a3&quot;:&quot;Il pedone promuove in a1 con scacco, e il Bianco non fa in tempo a promuovere il suo.&quot;,&quot;b3b4&quot;:&quot;Il re si allontana dal pedone a2, e il Nero salva la partita.&quot;,&quot;b3c4&quot;:&quot;Il re si allontana dal pedone a2, e il Nero si salva dando ancora scacco in c3.&quot;},&quot;si&quot;:&quot;Un solo scacco di promozione avrebbe rovesciato la gara.&quot;,&quot;altro&quot;:&quot;Che cosa succede in a1 subito dopo la cattura della torre?&quot;,&quot;id&quot;:&quot;sc39-52&quot;}\"></div>",
     "nr": 1,
     "sv": "Se il re prende in a3, il pedone arriva in a1 e la nuova donna dà scacco lungo la colonna a. Il Bianco non ha il tempo di promuovere a sua volta. In c2 il re sfugge allo scacco e resta vicino al pedone a2.",
     "t": "La torre nera si offre dando scacco in a3. Trova l’unica mossa che vince."
    },
    {
     "l": 1,
     "s": "57.&nbsp;c7 a2 58.&nbsp;c8=D+",
     "tito": "Chi arriva prima?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1P6/2P4p/6p1/5Rk1/p7/1r6/5K2 b - -&quot;,&quot;prima&quot;:&quot;g5f4&quot;,&quot;linea&quot;:[&quot;c6c7&quot;,&quot;a3a2&quot;,&quot;c7c8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc39-53&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone c avanza, il Nero risponde con il suo, ma il Bianco promuove per primo e con scacco.",
     "t": "Tocca al Bianco. Hai due pedoni avanzati. Usa quello che la torre nera non controlla.",
     "tag": "Lichess hKoe0"
    },
    {
     "l": 2,
     "s": "58.&nbsp;b6 Td7 59.&nbsp;Ra6",
     "tito": "Un passo e un passo di re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/KP6/2r3pk/3p4/3R3P/8 b - -&quot;,&quot;prima&quot;:&quot;c4d4&quot;,&quot;linea&quot;:[&quot;b5b6&quot;,&quot;d4d7&quot;,&quot;a5a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc39-54&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone avanza in b6. Se la torre nera cerca di fermarlo da d7, il re in a6 lo sostiene e gli apre la strada.",
     "t": "Tocca al Bianco. Il pedone d3 è bloccato dalla tua torre. Chi è più veloce?",
     "tag": "Lichess ZeKgP"
    },
    {
     "l": 2,
     "s": "46…&nbsp;Tc4 47.&nbsp;Txc4 Rxc4 48.&nbsp;h7 c1=D+",
     "tito": "Chiudere la colonna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2R5/7P/8/r5K1/3k4/2p5/8 w - -&quot;,&quot;prima&quot;:&quot;g4g5&quot;,&quot;linea&quot;:[&quot;a4c4&quot;,&quot;c7c4&quot;,&quot;d3c4&quot;,&quot;h6h7&quot;,&quot;c2c1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc39-55&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre nera si offre in c4, sulla colonna del pedone. Dopo il cambio la torre bianca non controlla più c1, e il pedone promuove con scacco.",
     "t": "Tocca al Nero. La torre bianca ferma il pedone c2 da dietro. Trova il modo di eliminarla.",
     "tag": "Lichess LFMMw"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "La gara dei pedoni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Promuovere con scacco può valere un tempo decisivo.&quot;,1,&quot;L’avversario deve prima rispondere allo scacco.&quot;],[&quot;Torre e pedone contro torre e pedone è di solito vinto da chi muove per primo.&quot;,0,&quot;Il risultato normale è la patta.&quot;],[&quot;A volte il re trova riparo solo vicino al pedone avversario.&quot;,1,&quot;È ciò che è successo nel primo esempio.&quot;],[&quot;Con il pedone in settima non conviene mai cedere la torre.&quot;,0,&quot;Se il pedone promuove, la torre è un prezzo piccolo.&quot;]],&quot;id&quot;:&quot;sc39-56&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc39.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Posizioni di partite giocate su Lichess, tutte con una torre per parte. Prima di muovere conviene guardare i due re, le due torri e il pedone più avanzato.",
    "es": [
     {
      "l": 1,
      "s": "39…&nbsp;Th6+ 40.&nbsp;Re5 Txc6",
      "tito": "Re e torre in sesta",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3k4/8/pPR2K2/6p1/1Pp3P1/8/1P5r/8 b - -&quot;,&quot;linea&quot;:[&quot;h2h6&quot;,&quot;f6e5&quot;,&quot;h6c6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;È un’infilata lungo la traversa.&quot;,&quot;id&quot;:&quot;sc39-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Il re bianco e la sua torre sono sulla sesta traversa. Lo scacco in h6 obbliga il re a spostarsi, e la torre in c6 resta indifesa.",
      "t": "Tocca al Nero. Vinci la torre.",
      "tag": "Lichess ePeDZ"
     },
     {
      "l": 1,
      "s": "38.&nbsp;hxg6+ Rxf6 39.&nbsp;g7",
      "tito": "La torre aspetta sulla colonna",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1pp2k2/p3pPp1/7P/P5R1/2Pr4/1P3K2/8 w - -&quot;,&quot;linea&quot;:[&quot;h5g6&quot;,&quot;f7f6&quot;,&quot;g6g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre era già dietro il pedone, prima ancora che il pedone arrivasse sulla colonna.&quot;,&quot;id&quot;:&quot;sc39-58&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone h cattura in g6 con scacco. Mentre il re nero prende in f6, il pedone arriva in g7, sostenuto da dietro dalla torre in g4. Il Nero dovrà dare la torre per fermarlo.",
      "t": "Tocca al Bianco. Crea un pedone passato davanti alla tua torre.",
      "tag": "Lichess kyQto"
     },
     {
      "l": 1,
      "s": "36.&nbsp;Txd5 Rxd5 37.&nbsp;c7",
      "tito": "Il guardiano in d5",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p5pp/2P1kp2/3r4/3R4/5PPP/5K2/8 w - -&quot;,&quot;linea&quot;:[&quot;d4d5&quot;,&quot;e6d5&quot;,&quot;c6c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Dopo il cambio nessuno ferma il pedone.&quot;,&quot;id&quot;:&quot;sc39-59&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre nera è l’unica a poter fermare il pedone da lontano. Dopo il cambio il re nero in d5 non raggiunge più c8.",
      "t": "Tocca al Bianco. Elimina il pezzo che ferma il pedone c.",
      "tag": "Lichess ofCgP"
     },
     {
      "l": 2,
      "s": "42…&nbsp;Txd2+ 43.&nbsp;Rxd2 Re5",
      "tito": "Un cambio ben calcolato",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6p1/5k2/2p3p1/8/5P1P/2rRK1P1/8 b - -&quot;,&quot;linea&quot;:[&quot;c2d2&quot;,&quot;e2d2&quot;,&quot;f6e5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone passato lontano fa da esca, come nel primo paragrafo.&quot;,&quot;id&quot;:&quot;sc39-60&quot;}\"></div>",
      "nr": 1,
      "sv": "Con le torri il Bianco si difenderebbe. Nel finale di pedoni il re nero va al centro, il pedone c5 è lontano dagli altri e attira il re bianco, e i pedoni del lato di re restano senza difesa.",
      "t": "Tocca al Nero. Scegli il finale giusto.",
      "tag": "Lichess 2h3UG"
     },
     {
      "l": 2,
      "s": "59.&nbsp;a7 Te7 60.&nbsp;Tg8+ Rxg8 61.&nbsp;a8=D+",
      "tito": "L’angolo si libera",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;R7/5pk1/P6p/6pP/8/8/1KP5/4r3 w - -&quot;,&quot;linea&quot;:[&quot;a6a7&quot;,&quot;e1e7&quot;,&quot;a8g8&quot;,&quot;g7g8&quot;,&quot;a7a8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha lasciato a8 guadagnando il tempo necessario.&quot;,&quot;id&quot;:&quot;sc39-61&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone arriva in a7 e la torre nera deve controllarlo dalla settima. La torre bianca si sacrifica in g8 con scacco. Se il re la prende, il pedone promuove con scacco, e se non la prende promuove lo stesso.",
      "t": "Tocca al Bianco. La torre è davanti al pedone. Trova la combinazione.",
      "tag": "Lichess zC23M"
     },
     {
      "l": 2,
      "s": "42.&nbsp;d7+ Rxd7 43.&nbsp;Txf8",
      "tito": "Chi difende la torre?",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4kr2/1p6/3P2p1/7p/2P5/5R2/6K1/8 w - -&quot;,&quot;linea&quot;:[&quot;d6d7&quot;,&quot;e8d7&quot;,&quot;f3f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;È una deviazione ottenuta con un pedone passato.&quot;,&quot;id&quot;:&quot;sc39-62&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre in f8 è protetta soltanto dal re. Lo scacco del pedone lo costringe a muoversi. Se cattura in d7 abbandona la torre.",
      "t": "Tocca al Bianco. Allontana il difensore.",
      "tag": "Lichess OkMxb"
     },
     {
      "l": 3,
      "s": "36.&nbsp;Tc8+ Rf7 37.&nbsp;Tc7+",
      "tito": "Lo scacco in due tempi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/r7/3P1pp1/p1R1p2p/P7/6P1/6P1/6K1 w - -&quot;,&quot;linea&quot;:[&quot;c5c8&quot;,&quot;f8f7&quot;,&quot;c8c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone d6 trasforma il cambio in una promozione.&quot;,&quot;id&quot;:&quot;sc39-63&quot;}\"></div>",
      "nr": 1,
      "sv": "Lo scacco in c8 porta il re in f7. Ora la torre in c7 dà scacco e attacca quella nera sulla stessa traversa. Se il Nero cattura, il pedone d6 riprende in c7 e promuove, perché il re è troppo lontano. Andando subito in c7 il Bianco avrebbe permesso alla torre nera di ritirarsi in a8.",
      "t": "Tocca al Bianco. Costringi al cambio delle torri.",
      "tag": "Lichess OgEzu"
     },
     {
      "l": 3,
      "s": "35…&nbsp;Th1 36.&nbsp;Txa2 Th2+ 37.&nbsp;Re3 Txa2",
      "tito": "La stessa trappola dall’altro lato",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/6p1/R7/2P5/6pP/6P1/p4K2/r7 b - -&quot;,&quot;linea&quot;:[&quot;a1h1&quot;,&quot;a6a2&quot;,&quot;h1h2&quot;,&quot;f2e3&quot;,&quot;h2a2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;È la trappola che il re deve evitare restando nelle case giuste.&quot;,&quot;id&quot;:&quot;sc39-64&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre va in h1 e minaccia la promozione. Se la torre bianca cattura in a2, lo scacco in h2 infila il re e la torre lungo la seconda traversa.",
      "t": "Tocca al Nero. La torre è davanti al pedone a2. Liberala.",
      "tag": "Lichess 40ErP"
     },
     {
      "l": 3,
      "s": "40…&nbsp;Ta6+ 41.&nbsp;Te6 Txe6+ 42.&nbsp;Rxe6 e4",
      "tito": "Fuori dal quadrato",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/4R3/5K2/4p2p/6p1/6P1/r5PP/8 b - -&quot;,&quot;linea&quot;:[&quot;a2a6&quot;,&quot;e7e6&quot;,&quot;a6e6&quot;,&quot;f6e6&quot;,&quot;e5e4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cambio ha spostato il re bianco dalla parte sbagliata.&quot;,&quot;id&quot;:&quot;sc39-65&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre bianca è protetta soltanto dal re, quindi lo scacco in a6 obbliga a interporla. Dopo il cambio il re bianco finisce in e6, fuori dal quadrato del pedone, che avanza in e4 e promuove.",
      "t": "Tocca al Nero. Cambia le torri e corri.",
      "tag": "Lichess c1wXd"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: finali di torre con più pedoni",
  "gruppi": [
   {
    "istr": "I problemi vanno dal più facile al più difficile. Ricorrono le idee del capitolo, cioè cambiare le torri al momento giusto, spingere il pedone passato e colpire re e torre sulla stessa linea.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1p6/8/1r3k2/3p3R/2K4P/8 w - -&quot;,&quot;prima&quot;:&quot;c2d3&quot;,&quot;linea&quot;:[&quot;b4b3&quot;,&quot;d3c4&quot;,&quot;b3h3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo scacco in b3 infila il re e la torre sulla terza traversa.&quot;,&quot;id&quot;:&quot;li-bZsAQ&quot;,&quot;tit&quot;:&quot;Lichess bZsAQ · difficoltà 674&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p4k2/3R2pp/5K2/5P1P/1P6/6r1/8 w - -&quot;,&quot;prima&quot;:&quot;f5e5&quot;,&quot;linea&quot;:[&quot;g2e2&quot;,&quot;e5d4&quot;,&quot;e2d2&quot;,&quot;d4e3&quot;,&quot;d2d6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Due scacchi raggiungono la torre in d6, che perde la protezione del re.&quot;,&quot;id&quot;:&quot;li-yDH2D&quot;,&quot;tit&quot;:&quot;Lichess yDH2D · difficoltà 817&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3k4/3P3p/4K1p1/5pP1/8/R7/3r4/8 b - -&quot;,&quot;prima&quot;:&quot;d2d7&quot;,&quot;linea&quot;:[&quot;a3a8&quot;,&quot;d8c7&quot;,&quot;a8a7&quot;,&quot;c7c6&quot;,&quot;a7d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre dà scacco in ottava e poi in settima, e il re nero deve abbandonare la torre in d7.&quot;,&quot;id&quot;:&quot;li-HiSh7&quot;,&quot;tit&quot;:&quot;Lichess HiSh7 · difficoltà 845&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p2/1R6/2p2krp/P1P5/1KP5/8/8 b - -&quot;,&quot;prima&quot;:&quot;g5g6&quot;,&quot;linea&quot;:[&quot;b6g6&quot;,&quot;f7g6&quot;,&quot;a4a5&quot;,&quot;h5h4&quot;,&quot;a5a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cambio delle torri rovina i pedoni neri, e il pedone a corre fuori dalla portata del re.&quot;,&quot;id&quot;:&quot;li-j5Ruy&quot;,&quot;tit&quot;:&quot;Lichess j5Ruy · difficoltà 861&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r2/P5k1/R6p/5Kp1/6P1/7P/8/8 w - -&quot;,&quot;prima&quot;:&quot;f5e6&quot;,&quot;linea&quot;:[&quot;f8f6&quot;,&quot;e6d7&quot;,&quot;f6a6&quot;,&quot;a7a8q&quot;,&quot;a6a8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo scacco in f6 allontana il re bianco dalla torre, che viene catturata. Dalla colonna a la stessa torre riprende anche la nuova donna.&quot;,&quot;id&quot;:&quot;li-S0n39&quot;,&quot;tit&quot;:&quot;Lichess S0n39 · difficoltà 965&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p1r4/p1p2p2/4k3/1P2P1PR/4K3/1P6/8 b - -&quot;,&quot;prima&quot;:&quot;d7d4&quot;,&quot;linea&quot;:[&quot;h4h5&quot;,&quot;e5e6&quot;,&quot;e3d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco costringe il re a lasciare la torre in d4 senza difesa.&quot;,&quot;id&quot;:&quot;li-FpqCa&quot;,&quot;tit&quot;:&quot;Lichess FpqCa · difficoltà 991&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5k2/p4r2/1p1rRK2/8/1P6/P3R1P1/8 w - -&quot;,&quot;prima&quot;:&quot;f5e4&quot;,&quot;linea&quot;:[&quot;d5e5&quot;,&quot;e4e5&quot;,&quot;f6e6&quot;,&quot;e5d4&quot;,&quot;e6e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il primo cambio attira il re in e5, il secondo scacco infila il re e la torre rimasta in e2.&quot;,&quot;id&quot;:&quot;li-eLmUl&quot;,&quot;tit&quot;:&quot;Lichess eLmUl · difficoltà 1015&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6p1/5k1p/1p5P/p4KP1/P2r4/1P3R2/8 b - -&quot;,&quot;prima&quot;:&quot;d3d4&quot;,&quot;linea&quot;:[&quot;f4e3&quot;,&quot;f6g5&quot;,&quot;e3d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re si sposta e scopre lo scacco della torre, poi cattura in d4.&quot;,&quot;id&quot;:&quot;li-eMfLI&quot;,&quot;tit&quot;:&quot;Lichess eMfLI · difficoltà 1039&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p1p/5p2/r1pk4/P6R/6P1/5P1P/5K2 b - -&quot;,&quot;prima&quot;:&quot;c5c4&quot;,&quot;linea&quot;:[&quot;h4h5&quot;,&quot;f6f5&quot;,&quot;h5f5&quot;,&quot;d5d4&quot;,&quot;f5a5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco sulla quinta traversa colpisce il re e, dietro di lui, la torre in a5.&quot;,&quot;id&quot;:&quot;li-hEyZs&quot;,&quot;tit&quot;:&quot;Lichess hEyZs · difficoltà 1041&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1R6/r7/2k5/1P2p3/5p2/8/5PK1/8 b - -&quot;,&quot;prima&quot;:&quot;c6c7&quot;,&quot;linea&quot;:[&quot;b5b6&quot;,&quot;c7b8&quot;,&quot;b6a7&quot;,&quot;b8a8&quot;,&quot;g2f3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone dà scacco e poi riprende in a7. Il re nero è costretto nell’angolo e il finale di pedoni è vinto.&quot;,&quot;id&quot;:&quot;li-S3mFj&quot;,&quot;tit&quot;:&quot;Lichess S3mFj · difficoltà 1127&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/4R2p/6p1/4p1P1/7P/6K1/4rP2/8 w - -&quot;,&quot;prima&quot;:&quot;f2f4&quot;,&quot;linea&quot;:[&quot;e5f4&quot;,&quot;g3f4&quot;,&quot;e2e7&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La cattura in f4 dà scacco e scopre l’attacco alla torre in e7.&quot;,&quot;id&quot;:&quot;li-ksuzN&quot;,&quot;tit&quot;:&quot;Lichess ksuzN · difficoltà 1239&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3k1/P4ppp/8/8/3R1P2/2p2K2/4P2P/8 b - -&quot;,&quot;prima&quot;:&quot;c3c2&quot;,&quot;linea&quot;:[&quot;d4c4&quot;,&quot;c8a8&quot;,&quot;c4c2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre va dietro il pedone nero e lo cattura, senza temere la presa in a7.&quot;,&quot;id&quot;:&quot;li-f1x1O&quot;,&quot;tit&quot;:&quot;Lichess f1x1O · difficoltà 1254&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/7R/p2P2p1/1r6/3K3p/1P6/P7/8 b - -&quot;,&quot;prima&quot;:&quot;b5h5&quot;,&quot;linea&quot;:[&quot;d6d7&quot;,&quot;h5h7&quot;,&quot;d7d8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone avanza in d7. La torre nera può prendere in h7, ma il Bianco promuove con scacco.&quot;,&quot;id&quot;:&quot;li-SRNWE&quot;,&quot;tit&quot;:&quot;Lichess SRNWE · difficoltà 1311&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/RR5p/6p1/4p3/4P3/1P3r1P/1r6/6K1 b - -&quot;,&quot;prima&quot;:&quot;b2b3&quot;,&quot;linea&quot;:[&quot;a7a8&quot;,&quot;f3f8&quot;,&quot;a8f8&quot;,&quot;g8f8&quot;,&quot;b7b3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco costringe la torre a interporsi. Dopo il cambio la torre in b7 cattura quella rimasta in b3.&quot;,&quot;id&quot;:&quot;li-as7S1&quot;,&quot;tit&quot;:&quot;Lichess as7S1 · difficoltà 1433&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4r3/6p1/4k1Pp/4pR1P/5PK1/8/8 b - -&quot;,&quot;prima&quot;:&quot;e4e3&quot;,&quot;linea&quot;:[&quot;f4e4&quot;,&quot;e5d6&quot;,&quot;e4e7&quot;,&quot;d6e7&quot;,&quot;f3f4&quot;,&quot;e3e2&quot;,&quot;g3f2&quot;,&quot;e2e1r&quot;,&quot;f2e1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco porta al cambio delle torri, e il re bianco ferma da solo il pedone e.&quot;,&quot;id&quot;:&quot;li-NbOG5&quot;,&quot;tit&quot;:&quot;Lichess NbOG5 · difficoltà 1549&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6R1/p7/1p2Pk2/5P1K/8/8/8/2r5 w - -&quot;,&quot;prima&quot;:&quot;e6e7&quot;,&quot;linea&quot;:[&quot;c1h1&quot;,&quot;h5g4&quot;,&quot;h1g1&quot;,&quot;g4f4&quot;,&quot;g1g8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Due scacchi portano il re bianco lontano dal pedone, e la torre in g8 cade.&quot;,&quot;id&quot;:&quot;li-uWO1a&quot;,&quot;tit&quot;:&quot;Lichess uWO1a · difficoltà 1639&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;R7/P7/6k1/5ppp/4p3/6P1/r4PKP/8 b - -&quot;,&quot;prima&quot;:&quot;g6f7&quot;,&quot;linea&quot;:[&quot;a8h8&quot;,&quot;a2a7&quot;,&quot;h8h7&quot;,&quot;f7e6&quot;,&quot;h7a7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre lascia l’angolo e minaccia di promuovere. Chi cattura in a7 subisce l’infilata dalla casa h7.&quot;,&quot;id&quot;:&quot;li-CqgvN&quot;,&quot;tit&quot;:&quot;Lichess CqgvN · difficoltà 1687&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1R6/1P4kp/5p2/4pKp1/4P3/1r6/6PP/8 w - -&quot;,&quot;prima&quot;:&quot;g2g4&quot;,&quot;linea&quot;:[&quot;g7f7&quot;,&quot;b8f8&quot;,&quot;f7f8&quot;,&quot;b7b8q&quot;,&quot;b3b8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re in f7 toglie ogni casa al re bianco e minaccia il matto in h3. Il Bianco può solo dare materiale.&quot;,&quot;id&quot;:&quot;li-H2AaK&quot;,&quot;tit&quot;:&quot;Lichess H2AaK · difficoltà 1719&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/R6p/p3P1p1/1p6/8/3r4/P5PP/6K1 b - -&quot;,&quot;prima&quot;:&quot;d3d6&quot;,&quot;linea&quot;:[&quot;a7a8&quot;,&quot;g8g7&quot;,&quot;e6e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco allontana il re nero, e il pedone e arriva in settima.&quot;,&quot;id&quot;:&quot;li-kuWou&quot;,&quot;tit&quot;:&quot;Lichess kuWou · difficoltà 1896&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2R4P/6kr/5p2/4p3/4K1P1/5P2/8 b - -&quot;,&quot;prima&quot;:&quot;h6h7&quot;,&quot;linea&quot;:[&quot;c7h7&quot;,&quot;g6h7&quot;,&quot;e3f4&quot;,&quot;h7g6&quot;,&quot;g3g4&quot;,&quot;f5g4&quot;,&quot;f4g4&quot;,&quot;g6f6&quot;,&quot;g4f4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Dopo il cambio delle torri il re bianco occupa f4 e il finale di pedoni è vinto.&quot;,&quot;id&quot;:&quot;li-g0PYc&quot;,&quot;tit&quot;:&quot;Lichess g0PYc · difficoltà 1967&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Guarda se il re e la torre avversari stanno sulla stessa linea, poi chiediti come finirebbe la partita senza le torri.&quot;},&quot;id&quot;:&quot;sc39-66&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
