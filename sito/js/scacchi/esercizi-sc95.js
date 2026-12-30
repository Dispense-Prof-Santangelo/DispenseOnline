/* SCACCHI, CAPITOLO 95 — testi originali. File generato da SCACCHI/generatori/cap95.py: non modificare a mano. */
LIBRO.capitoli.sc95.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "26.&nbsp;c3",
     "tito": "A che serve tornare indietro?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2r2k1/1q3p2/2p3p1/p3p2p/PnQ1P2b/4B2P/1PPR2PK/1N3R2 b - -&quot;,&quot;prima&quot;:&quot;g8g7&quot;,&quot;sol&quot;:[&quot;c2c3&quot;],&quot;no&quot;:{&quot;b1c3&quot;:&quot;Così il cavallo torna a occupare la casa che serve al pedone.&quot;,&quot;b1a3&quot;:&quot;Il cavallo va sul bordo, e quello nero resta in b4.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;c3&quot;,&quot;b4&quot;,1],[&quot;b1&quot;,&quot;d2&quot;]],&quot;b&quot;:[&quot;b4&quot;]},&quot;si&quot;:&quot;Una mossa all’indietro ha preparato una spinta che toglie una casa.&quot;,&quot;altro&quot;:&quot;Quale pedone può attaccare il cavallo in b4?&quot;,&quot;id&quot;:&quot;sc95-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c3 occupava la casa del pedone. Tornando in b1 l’ha liberata, e adesso il pedone attacca il cavallo in b4. Il cavallo bianco rientrerà poi da d2.",
     "t": "Karpov ha riportato il cavallo in b1 e poi ha messo il re al sicuro. Completa la manovra e scaccia il cavallo nero da b4."
    },
    {
     "l": 2,
     "s": "a6",
     "tito": "Dove va il cavallo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r2r4/1q3pk1/2p3p1/p3p2p/PnQ1P2b/2P1B2P/1P1R2PK/1N3R2 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;a6&quot;],&quot;si&quot;:&quot;Sul bordo il cavallo controlla poche case.&quot;,&quot;aiuto&quot;:&quot;Il cavallo in b4 può raggiungere a2, a6, c2, d3 e d5. Per ciascuna controlla la donna e la torre in d2.&quot;,&quot;id&quot;:&quot;sc95-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Le altre case raggiungibili sono a2, c2, d3 e d5. In a2, d3 e d5 lo prende la donna, in c2 lo prende la torre. In a6 invece lo difende la torre in a8.",
     "t": "Il Bianco ha ritirato il cavallo e poi ha spinto il pedone in c3. Tocca l’unica casa in cui il cavallo in b4 può andare senza essere perso."
    },
    {
     "l": 1,
     "s": "34.&nbsp;f3 Rg5 35.&nbsp;fxg4",
     "tito": "Un alfiere senza case",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p4p2/1p1p3p/5k2/1PPP2b1/4K3/P4P2/6N1 b - -&quot;,&quot;prima&quot;:&quot;h6h5&quot;,&quot;linea&quot;:[&quot;f2f3&quot;,&quot;f5g5&quot;,&quot;f3g4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc95-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca l’alfiere e tutte le diagonali di ritirata sono chiuse da pedoni o controllate. Il Nero può solo proteggerlo e il Bianco lo cattura.",
     "t": "Tocca al Bianco. Una spinta di un passo decide.",
     "tag": "Lichess exeJO"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Karpov ricevette il titolo mondiale senza affrontare Fischer.&quot;,1,&quot;Fischer non accettò le condizioni dell’incontro.&quot;],[&quot;Botvinnik lo considerò subito il suo migliore allievo.&quot;,0,&quot;Non aveva molta fiducia nelle sue possibilità.&quot;],[&quot;Furman volle rafforzare il suo talento per la strategia.&quot;,1,&quot;Era una qualità rara in un giocatore così giovane.&quot;],[&quot;Il primo torneo all’estero fu un torneo per ragazzi.&quot;,0,&quot;Lo credeva la federazione, ma gli avversari erano adulti.&quot;]],&quot;id&quot;:&quot;sc95-4&quot;}\"></div>",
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
     "s": "Le case a3 e b2 sono controllate.",
     "tito": "Conta le uscite",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r5k1/pp3p1p/4pp2/3p4/8/1P2P2P/P1R2PP1/1Nb3K1 b - -&quot;,&quot;sol&quot;:[&quot;a3&quot;,&quot;b2&quot;],&quot;si&quot;:&quot;La torre controlla b2 e il cavallo controlla a3.&quot;,&quot;aiuto&quot;:&quot;Segui la diagonale che parte da c1 e va verso il bordo.&quot;,&quot;id&quot;:&quot;sc95-5&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in c1 può muoversi verso b2 e a3, oppure verso d2 ed e3. La torre in c2 controlla b2 e d2, il cavallo in b1 controlla a3 e d2, il pedone in f2 difende e3.",
     "t": "Il Bianco ha appena messo la torre in c2. Tocca le due case, a sinistra dell’alfiere nero, che i pezzi bianchi gli hanno tolto."
    },
    {
     "l": 2,
     "s": "38.&nbsp;g5 Rf7 39.&nbsp;gxf6",
     "tito": "Il pedone cacciatore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5kp1/pp2pb2/2p5/P1P2PP1/2P5/3K1N2/8 b - -&quot;,&quot;prima&quot;:&quot;f7e7&quot;,&quot;linea&quot;:[&quot;g4g5&quot;,&quot;e7f7&quot;,&quot;g5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc95-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca l’alfiere in f6, che ha tutte le vie chiuse. Le sue diagonali finiscono contro pedoni o case controllate, e difenderlo con il re non basta.",
     "t": "Tocca al Bianco. L’alfiere in f6 ha poche case.",
     "tag": "Lichess c53I1"
    },
    {
     "l": 2,
     "s": "56…&nbsp;g6 57.&nbsp;Ae6 Rxe6",
     "tito": "Rinchiudere l’alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4n1p1/1p1k4/5B2/1P1K2P1/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;d4e4&quot;,&quot;linea&quot;:[&quot;g7g6&quot;,&quot;f5e6&quot;,&quot;d6e6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc95-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca l’alfiere e chiude la strada verso h7. Sull’altra diagonale il re nero controlla e6 e d7 e il cavallo controlla c8.",
     "t": "Tocca al Nero. Togli all’alfiere bianco la sua diagonale.",
     "tag": "Lichess ohrV2"
    },
    {
     "l": 3,
     "s": "33.&nbsp;Te6 Te7 34.&nbsp;Txd6",
     "tito": "Una donna senza spazio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r2/p1pr1pkp/3q2p1/2pB4/2Pb4/3Q3P/PP4P1/4RR1K b - -&quot;,&quot;prima&quot;:&quot;f7f5&quot;,&quot;linea&quot;:[&quot;e1e6&quot;,&quot;d7e7&quot;,&quot;e6d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc95-8&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre attacca la donna in e6, casa sorvegliata dall’alfiere in d5. La donna nera non ha case sicure, e il Nero deve cederla per una torre.",
     "t": "Partita fra grandi giocatori. Tocca al Bianco. Conta le case della donna nera.",
     "tag": "Lichess T7n6H"
    },
    {
     "l": 2,
     "s": "h7",
     "tito": "Il pezzo peggiore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r4rk1/2qnbppn/p2Np2p/1p1bP3/7P/1N4B1/PPP1Q1P1/1K1R1B1R w - -&quot;,&quot;sol&quot;:[&quot;h7&quot;],&quot;per&quot;:{&quot;d7&quot;:&quot;Questo cavallo è vicino al centro e attacca il pedone in e5.&quot;,&quot;d5&quot;:&quot;È il pezzo nero migliore. Conviene eliminarlo, non lasciarlo lì.&quot;,&quot;a8&quot;:&quot;È una torre ancora ferma. La domanda riguarda un cavallo.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;h7&quot;],&quot;g&quot;:[&quot;d5&quot;]},&quot;si&quot;:&quot;Sull’altro lato della scacchiera è come avere un pezzo in più.&quot;,&quot;aiuto&quot;:&quot;Cerca un cavallo sul bordo della scacchiera.&quot;,&quot;id&quot;:&quot;sc95-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in h7 non attacca nulla di importante, e per tornare al centro deve passare da f6 o da f8, che i suoi compagni rendono difficili. Attaccarlo lo aiuterebbe a spostarsi. Karpov lo lasciò lì e giocò al centro.",
     "t": "È una posizione di Karpov che studieremo nel paragrafo 4. Tocca il cavallo nero lontano dal gioco, quello che conviene lasciare dov’è."
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 2,
     "s": "24…&nbsp;0-0-0 25.&nbsp;Ag4",
     "tito": "La donna in trappola",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/1p3p2/p2p2nB/3Pbq2/1R5P/2P5/PP1QB3/R2K4 b kq -&quot;,&quot;prima&quot;:&quot;e8c8&quot;,&quot;linea&quot;:[&quot;e2g4&quot;],&quot;si&quot;:&quot;Un’inchiodatura che non si può sciogliere.&quot;,&quot;altro&quot;:&quot;Donna nera e re nero stanno sulla stessa diagonale chiara.&quot;,&quot;id&quot;:&quot;sc95-10&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere va in g4, protetto dalla torre in b4, e la donna non può lasciare la diagonale perché dietro c’è il re.",
     "t": "Karpov–Hort, variante. Il Nero ha appena arroccato lungo. Trova la mossa che vince la donna."
    },
    {
     "l": 3,
     "s": "26.&nbsp;Tf4",
     "tito": "Ancora la quarta traversa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/1p3p2/p2p1bnB/3P1q1P/1R6/2P5/PP1QB3/R2K4 b kq -&quot;,&quot;prima&quot;:&quot;g6e5&quot;,&quot;linea&quot;:[&quot;b4f4&quot;],&quot;si&quot;:&quot;Un’infilata dalla donna all’alfiere.&quot;,&quot;altro&quot;:&quot;Due pezzi neri stanno uno dietro l’altro sulla colonna f.&quot;,&quot;id&quot;:&quot;sc95-11&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre attacca la donna in f5 e, dietro di lei, l’alfiere in f6. La donna deve spostarsi e non può continuare a difendere l’alfiere.",
     "t": "Karpov–Hort, un’altra variante. Il Nero ha messo il cavallo in e5. Sfrutta la colonna f."
    },
    {
     "l": 2,
     "s": "24.&nbsp;Tb4",
     "tito": "Il viaggio della torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3k2r/1p3p2/p2p1qnB/3Pb3/6RP/2P5/PP1QB3/R2K4 b kq -&quot;,&quot;prima&quot;:&quot;f6f5&quot;,&quot;sol&quot;:[&quot;g4b4&quot;],&quot;no&quot;:{&quot;g4a4&quot;:&quot;Da qui la torre guarda il pedone in a6, che è difeso. Fermati una casa prima.&quot;,&quot;g4f4&quot;:&quot;La donna o l’alfiere nero la catturano.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;b4&quot;,&quot;b7&quot;,1],[&quot;b4&quot;,&quot;g4&quot;]]},&quot;si&quot;:&quot;Una torre rende di più quando può scegliere fra bersagli lontani.&quot;,&quot;altro&quot;:&quot;Quale pedone nero del lato di donna non è difeso da nessuno?&quot;,&quot;id&quot;:&quot;sc95-12&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre passa da un lato all’altro in una mossa. In b4 attacca il pedone in b7 e intanto continua a controllare g4, dove l’alfiere potrebbe inchiodare la donna.",
     "t": "Karpov–Hort. La torre in g4 è libera di muoversi lungo la quarta traversa. Portala sull’altro lato, dove attacca un pedone indifeso."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Al torneo di Mosca del 1971 partecipò anche Fischer.&quot;,0,&quot;Era il grande assente.&quot;],[&quot;Una torre può essere attiva anche senza una colonna aperta.&quot;,1,&quot;Basta una traversa libera, come in questa partita.&quot;],[&quot;Un pezzo può attaccare su un lato e difendere sull’altro.&quot;,1,&quot;La torre in b4 attacca b7 e protegge g4.&quot;],[&quot;Contro Hort Karpov ebbe bisogno di arroccare per essere al sicuro.&quot;,0,&quot;Il suo re si mosse in d1 e l’arrocco non ci fu.&quot;]],&quot;id&quot;:&quot;sc95-13&quot;}\"></div>",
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
     "l": 2,
     "s": "20.&nbsp;Txd5",
     "tito": "Il sacrificio di qualità",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r4rk1/2qnbppn/p2Np2p/1p1bP3/7P/1N4B1/PPP1Q1P1/1K1R1B1R w - -&quot;,&quot;sol&quot;:[&quot;d1d5&quot;],&quot;no&quot;:{&quot;d6f5&quot;:&quot;L’idea è giusta, ma il pedone in e6 può ancora catturare il cavallo.&quot;},&quot;si&quot;:&quot;Ora la casa f5 è libera per il cavallo.&quot;,&quot;altro&quot;:&quot;Il pezzo da togliere sta nel centro, protetto dal pedone in e6.&quot;,&quot;id&quot;:&quot;sc95-14&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre elimina il miglior pezzo nero. Dopo la ripresa il pedone lascia e6 e il cavallo entra in f5 con molte minacce. Entrare subito in f5 permetterebbe al Nero di difendersi.",
     "t": "Karpov–Quinteros. Quale pezzo nero tiene insieme la posizione? Eliminalo."
    },
    {
     "l": 1,
     "s": "e7, g7, h6",
     "tito": "Le case del cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r4rk1/2qnbppn/p6p/1p1pPN2/7P/1N4B1/PPP1Q1P1/1K3B1R b - -&quot;,&quot;sol&quot;:[&quot;e7&quot;,&quot;g7&quot;,&quot;h6&quot;],&quot;si&quot;:&quot;Uno di loro cadrà.&quot;,&quot;aiuto&quot;:&quot;Il cavallo si muove a L. Cerca un alfiere e due pedoni.&quot;,&quot;id&quot;:&quot;sc95-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in f5 raggiunge otto case. In tre di esse c’è un pezzo o un pedone nero.",
     "t": "Il cavallo è arrivato in f5. Tocca i tre pezzi o pedoni neri che attacca."
    },
    {
     "l": 2,
     "s": "29…&nbsp;Cxg4 30.&nbsp;fxe8=D+",
     "tito": "Il cavallo prende la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3q2k/4bPrn/p4npN/1p1p3P/6Q1/1N1B2B1/PPP3P1/1K5R b - -&quot;,&quot;prima&quot;:&quot;f6g4&quot;,&quot;linea&quot;:[&quot;f7e8q&quot;,&quot;a8e8&quot;,&quot;h6g4&quot;],&quot;si&quot;:&quot;Per questo il pedone in f7 è così forte.&quot;,&quot;altro&quot;:&quot;Guarda che cosa attacca il pedone in f7.&quot;,&quot;id&quot;:&quot;sc95-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone cattura la donna in e8 e si promuove con scacco. Anche riprendendo con la torre il Nero ha perso la donna, e il Bianco cattura poi in g4.",
     "t": "Quinteros spostò la donna. Supponiamo che avesse catturato la tua in g4. Rispondi."
    },
    {
     "l": 2,
     "s": "38.&nbsp;Te8+ oppure 38.&nbsp;Dxa8",
     "tito": "Dopo l’abbandono",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r4q1k/5Prn/p5pN/1p2R1P1/4Q3/1N6/PPP5/1K6 b - -&quot;,&quot;prima&quot;:&quot;f8d8&quot;,&quot;sol&quot;:[&quot;e5e8&quot;,&quot;e4a8&quot;],&quot;no&quot;:{&quot;f7f8q&quot;:&quot;La donna nera cattura la nuova donna. Il pedone serve ancora in f7.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;g7&quot;,&quot;h7&quot;,&quot;h8&quot;]},&quot;si&quot;:&quot;I pezzi intorno al re nero non hanno mosse, e il Bianco entra in ottava traversa.&quot;,&quot;altro&quot;:&quot;La casa e8 è sostenuta dal pedone in f7. La torre in a8 è sulla diagonale della tua donna.&quot;,&quot;id&quot;:&quot;sc95-17&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre entra in e8 con scacco e attacca la donna, mentre la donna bianca guarda a8. Il cavallo deve interporsi in f8, e poi cade la torre in a8. Si può anche prendere subito in a8. Il materiale era pari, ma torre, cavallo e re neri si ostacolavano a vicenda.",
     "t": "È la posizione in cui Quinteros abbandonò. Supponiamo che avesse provato a difendersi con la donna in d8. Trova una mossa che vince subito."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Karpov e Korčnoj vinsero alla pari l’Interzonale di Leningrado.&quot;,1,&quot;Fu l’inizio della loro lunga rivalità.&quot;],[&quot;Dopo il sacrificio in d5 il Bianco dà matto in poche mosse.&quot;,0,&quot;L’attacco si sviluppa con mosse tranquille.&quot;],[&quot;Il sacrificio serve a liberare la casa f5.&quot;,1,&quot;Il pedone nero lascia e6 per riprendere.&quot;],[&quot;Karpov cambiò le donne per entrare in un finale vinto.&quot;,0,&quot;Le donne rimasero fino all’abbandono.&quot;]],&quot;id&quot;:&quot;sc95-18&quot;}\"></div>",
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
     "s": "g7",
     "tito": "Evitare il cambio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r2r4/1q3pk1/n1p3p1/p3p2p/P1Q1P2b/2P1B2P/1P2R1PK/1N3R2 b - -&quot;,&quot;sol&quot;:[&quot;g7&quot;],&quot;per&quot;:{&quot;h2&quot;:&quot;Il Bianco ha più spazio. Meno pezzi ci sono, meno questo vantaggio si sente.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;a6&quot;,&quot;h4&quot;],&quot;g&quot;:[&quot;e2&quot;]},&quot;si&quot;:&quot;Il cavallo in a6 e l’alfiere in h4 sono già a corto di case. Un cambio di torri darebbe respiro al Nero.&quot;,&quot;aiuto&quot;:&quot;Chi dei due ha i pezzi più stretti?&quot;,&quot;id&quot;:&quot;sc95-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha poco spazio, e con meno pezzi si muoverebbe meglio. È la regola del capitolo 85. Chi ha più spazio di solito evita i cambi, e per questo Karpov spostò la torre in e2.",
     "t": "Karpov ha spostato la torre da d2 in e2 invece di cambiarla in d8. A quale dei due giocatori sarebbe piaciuto il cambio? Tocca il suo re."
    },
    {
     "l": 2,
     "s": "33.&nbsp;Cxe5 fxe5 34.&nbsp;Tf7+",
     "tito": "Perché non con la torre?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3R1r2/1q2b1k1/n1p1Qpp1/p3p2p/P3P3/2P1BN1P/1P4PK/5R2 b - -&quot;,&quot;prima&quot;:&quot;f8d8&quot;,&quot;linea&quot;:[&quot;f3e5&quot;,&quot;f6e5&quot;,&quot;f1f7&quot;],&quot;si&quot;:&quot;La torre nera in f8 serviva a coprire la colonna.&quot;,&quot;altro&quot;:&quot;La torre nera ha lasciato la colonna f. Quale pedone la tiene ancora chiusa?&quot;,&quot;id&quot;:&quot;sc95-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo cattura il pedone. Se il Nero riprende, la colonna f si apre e la torre dà scacco in f7 vincendo l’alfiere in e7.",
     "t": "Spassky riprese in d8 con l’alfiere. Mostra che cosa sarebbe successo riprendendo con la torre."
    },
    {
     "l": 2,
     "s": "35.&nbsp;Txd8",
     "tito": "L’ultimo colpo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1n1b1r2/1q4k1/2p1Qpp1/p1B1p2p/P3P3/2P2N1P/1P4PK/3R4 b - -&quot;,&quot;prima&quot;:&quot;f8h8&quot;,&quot;sol&quot;:[&quot;d1d8&quot;],&quot;no&quot;:{&quot;c5d6&quot;:&quot;È una buona mossa, e vince un pezzo. Ce n’è però una più forte.&quot;},&quot;si&quot;:&quot;La casa e7 è ora dell’alfiere bianco.&quot;,&quot;altro&quot;:&quot;Quale pezzo nero impedisce all’alfiere bianco di entrare in e7?&quot;,&quot;id&quot;:&quot;sc95-21&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre elimina l’alfiere, che era l’unico difensore della casa e7. Anche l’alfiere in d6 vincerebbe, ma più lentamente.",
     "t": "Spassky ha portato la torre in h8. Trova il sacrificio che chiude la partita."
    },
    {
     "l": 3,
     "s": "35…&nbsp;Txd8 36.&nbsp;Ae7 Tf8 37.&nbsp;Axf8+",
     "tito": "Dopo la cattura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1n1R3r/1q4k1/2p1Qpp1/p1B1p2p/P3P3/2P2N1P/1P4PK/8 b - -&quot;,&quot;prima&quot;:&quot;h8d8&quot;,&quot;linea&quot;:[&quot;c5e7&quot;,&quot;d8f8&quot;,&quot;e7f8&quot;],&quot;si&quot;:&quot;Il Bianco resta con donna e cavallo contro donna e cavallo, ma il re nero è senza difese e i pedoni cadono.&quot;,&quot;altro&quot;:&quot;Una sola mossa attacca la torre e il pedone in f6.&quot;,&quot;id&quot;:&quot;sc95-22&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere attacca la torre e la donna controlla f6. Se la torre va in f8, l’alfiere la cattura con scacco.",
     "t": "Il Nero riprende la torre. Continua."
    },
    {
     "l": 2,
     "s": "33.&nbsp;Td1",
     "tito": "L’ultimo pezzo che mancava",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3R1r2/1q2b1k1/n1p1Qpp1/p3p2p/P3P3/2P1BN1P/1P4PK/5R2 b - -&quot;,&quot;prima&quot;:&quot;e7d8&quot;,&quot;sol&quot;:[&quot;f1d1&quot;],&quot;no&quot;:{&quot;f3e5&quot;:&quot;Il cavallo dà materiale troppo presto. C’è un pezzo che non sta ancora partecipando.&quot;,&quot;e6e7&quot;:&quot;L’alfiere cattura la donna.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;d1&quot;,&quot;d7&quot;,1]]},&quot;si&quot;:&quot;Il materiale è pari. È cambiata la libertà dei pezzi.&quot;,&quot;altro&quot;:&quot;Quale colonna è aperta? Quale pezzo bianco può occuparla?&quot;,&quot;id&quot;:&quot;sc95-23&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre occupa la colonna d, che è aperta, e minaccia di entrare in d7. Dopo la risposta del Nero il Bianco avrà 57 mosse possibili o quasi, il Nero la metà.",
     "t": "Il grafico dice che i pezzi bianchi sono sempre più attivi e quelli neri sempre più passivi. Donna, cavallo e alfiere sono già al lavoro. Porta in gioco il pezzo che manca."
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 2,
     "s": "21.&nbsp;Td5",
     "tito": "Il legame da spezzare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r3k1/pp1bpp1p/3p1npQ/q1r3P1/4P3/2NR1P2/PPP1N3/2K4R b - -&quot;,&quot;prima&quot;:&quot;c5g5&quot;,&quot;sol&quot;:[&quot;d3d5&quot;],&quot;no&quot;:{&quot;c3d5&quot;:&quot;La torre nera cattura il cavallo e il Nero si salva.&quot;},&quot;si&quot;:&quot;Il cavallo in f6 è inchiodato al suo compito.&quot;,&quot;altro&quot;:&quot;Il cavallo in f6 deve sorvegliare h7. Quale casa controllata da lui si può occupare?&quot;,&quot;id&quot;:&quot;sc95-24&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in d5 chiude la linea fra la donna in a5 e la torre in g5. Se il cavallo la cattura, la donna bianca entra in h7 e dà matto.",
     "t": "Korčnoj ha appena catturato in g5. Trova la mossa di Karpov."
    },
    {
     "l": 1,
     "s": "22.&nbsp;Dxh7+ Rf8 23.&nbsp;Dh8#",
     "tito": "Se il cavallo prende",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3k1/pp1bpp1p/3p1npQ/q2R2r1/4P3/2N2P2/PPP1N3/2K4R b - -&quot;,&quot;prima&quot;:&quot;f6d5&quot;,&quot;linea&quot;:[&quot;h6h7&quot;,&quot;g8f8&quot;,&quot;h7h8&quot;],&quot;si&quot;:&quot;La torre h1 protegge la donna in h7.&quot;,&quot;altro&quot;:&quot;Chi difendeva h7?&quot;,&quot;id&quot;:&quot;sc95-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Senza il cavallo in f6 la casa h7 è indifesa. Il re scappa in f8 e la donna lo raggiunge in h8.",
     "t": "Il Nero prende la torre con il cavallo. Matto in due mosse."
    },
    {
     "l": 3,
     "s": "23.&nbsp;Cef4",
     "tito": "Il secondo cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r3k1/pp1bpp1p/3p1npQ/q2N4/4P3/5P2/PPP1N3/2K4R b - -&quot;,&quot;prima&quot;:&quot;c8e8&quot;,&quot;sol&quot;:[&quot;e2f4&quot;],&quot;si&quot;:&quot;È l’unica mossa che mantiene un grande vantaggio.&quot;,&quot;altro&quot;:&quot;La donna e la torre h1 sono già al loro posto. Guarda i cavalli.&quot;,&quot;id&quot;:&quot;sc95-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo rinforza d5 e apre alla torre la colonna e. Il Nero non ha il tempo di organizzarsi.",
     "t": "Il Nero ha difeso e7 con la torre. Quale pezzo bianco non partecipa ancora all’attacco?"
    },
    {
     "l": 3,
     "s": "24.&nbsp;e5",
     "tito": "La mossa silenziosa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4r1k1/pp1bpp1p/3p1npQ/q2N4/4PN2/5P2/PPP5/2K4R b - -&quot;,&quot;prima&quot;:&quot;d7c6&quot;,&quot;sol&quot;:[&quot;e4e5&quot;],&quot;no&quot;:{&quot;d5f6&quot;:&quot;Dopo la ripresa la donna nera arriva in g5 con scacco e l’attacco finisce.&quot;},&quot;si&quot;:&quot;Togliere una casa vale più di una cattura.&quot;,&quot;altro&quot;:&quot;Chiudi la strada fra a5 e g5.&quot;,&quot;id&quot;:&quot;sc95-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone chiude la quinta traversa. Catturare subito in f6 permetterebbe alla donna nera di dare scacco in g5 e cambiare le donne.",
     "t": "Il Nero ha portato l’alfiere in c6. Se catturi subito in f6, la donna nera si salva passando dalla quinta traversa. Che cosa fai prima?"
    },
    {
     "l": 2,
     "s": "25.&nbsp;exf6",
     "tito": "Il difensore cade",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4r1k1/pp2pp1p/2bp1npQ/q2NP3/5N2/5P2/PPP5/2K4R b - -&quot;,&quot;prima&quot;:&quot;c6d5&quot;,&quot;sol&quot;:[&quot;e5f6&quot;],&quot;no&quot;:{&quot;f4d5&quot;:&quot;Riprende un pezzo, ma il Nero cattura in e5 e la quinta traversa si riapre alla sua donna.&quot;,&quot;h6h7&quot;:&quot;Il cavallo in f6 cattura la donna. Prima va tolto lui.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;h7&quot;],&quot;fr&quot;:[[&quot;h6&quot;,&quot;h7&quot;,1]]},&quot;si&quot;:&quot;Senza quel cavallo il re nero è solo.&quot;,&quot;altro&quot;:&quot;Quale pezzo nero difende h7? Quale pedone lo attacca?&quot;,&quot;id&quot;:&quot;sc95-28&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone toglie il cavallo che difendeva h7. Il Nero può riprendere, ma la donna entra in h7 e poi in h8. Karpov vinse questa partita, e alla fine il match, per 12,5 a 11,5.",
     "t": "Il Nero ha preso in d5 con l’alfiere. La quinta traversa è chiusa e la donna nera non può accorrere. Elimina il difensore di h7."
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 1,
     "s": "1.&nbsp;Re5 oppure 1.&nbsp;Rd5",
     "tito": "Prima il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/3k4/8/8/3K4/4P3/8/8 w - -&quot;,&quot;sol&quot;:[&quot;d4d5&quot;,&quot;d4e5&quot;],&quot;no&quot;:{&quot;e3e4&quot;:&quot;Il Nero risponde con il re in d6 o in e7 e tiene la patta.&quot;,&quot;d4e4&quot;:&quot;Il Nero prende l’opposizione in e6.&quot;,&quot;d4c5&quot;:&quot;Il re si allontana dal pedone e il Nero va in e6.&quot;},&quot;si&quot;:&quot;Il pedone può aspettare.&quot;,&quot;altro&quot;:&quot;Quale pezzo conviene migliorare prima di spingere?&quot;,&quot;id&quot;:&quot;sc95-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re deve arrivare davanti al pedone. Da d5 o da e5 conquista le case che servono alla promozione. La spinta immediata porta alla patta.",
     "t": "Tocca al Bianco. Trova una mossa che vince."
    },
    {
     "l": 2,
     "s": "49.&nbsp;a3 h2 50.&nbsp;Rg2",
     "tito": "Una mossa da spendere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/p7/6k1/8/5K1p/P4P2/8 b - -&quot;,&quot;prima&quot;:&quot;g5h4&quot;,&quot;linea&quot;:[&quot;a2a3&quot;,&quot;h3h2&quot;,&quot;f3g2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc95-30&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone avanza di un passo solo e il Nero non ha più mosse di attesa. Se il suo re si sposta perde terreno, se avanza il pedone a il Bianco lo blocca con a4, se spinge il pedone h il re bianco lo ferma.",
     "t": "Partita fra maestri. Tocca al Bianco. Una mossa piccola toglie al Nero tutte le sue.",
     "tag": "Lichess ZihDb"
    },
    {
     "l": 2,
     "s": "50.&nbsp;c7 Td5+ 51.&nbsp;Rc4",
     "tito": "Un pedone e un re attivo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/2P1k3/r3P3/3K3P/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;a5e5&quot;,&quot;linea&quot;:[&quot;c6c7&quot;,&quot;e5d5&quot;,&quot;d4c4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc95-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone arriva in settima e il re attacca la torre che ha dato scacco. Il Nero non può insieme salvare la torre e fermare il pedone.",
     "t": "Partita fra maestri. Tocca al Bianco.",
     "tag": "Lichess 98gtI"
    },
    {
     "l": 3,
     "s": "46.&nbsp;Rc5 Rd7 47.&nbsp;Rb6",
     "tito": "Girare intorno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1kp2p2/5p1p/1PK2P2/6PP/8/8 b - -&quot;,&quot;prima&quot;:&quot;b6c7&quot;,&quot;linea&quot;:[&quot;c4c5&quot;,&quot;c7d7&quot;,&quot;c5b6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc95-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re entra in c5 e poi in b6, senza spingere nulla. Il Nero esaurisce le mosse utili e perde il pedone in c6.",
     "t": "Partita fra maestri. Tocca al Bianco. Il pedone in c6 è debole, ma prima va migliorato il re.",
     "tag": "Lichess yudQ8"
    },
    {
     "l": 2,
     "s": "10.&nbsp;De5+ De7 11.&nbsp;Dxh8",
     "tito": "Il momento di agire",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkbnr/1b1p1ppp/p7/npp4Q/3NP3/1B6/PPP2PPP/RNB2RK1 b kq -&quot;,&quot;prima&quot;:&quot;g7g6&quot;,&quot;linea&quot;:[&quot;h5e5&quot;,&quot;d8e7&quot;,&quot;e5h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc95-33&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco al centro e attacca anche la torre in h8. Il Nero può parare lo scacco, ma perde la torre.",
     "t": "Il re nero è al centro e il suo lato di re non è sviluppato. È un vantaggio che passa, e bisogna agire subito. Tocca al Bianco. Partita fra grandi giocatori.",
     "tag": "Lichess 6dLIR"
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 2,
     "s": "14.&nbsp;f5",
     "tito": "Aprire la colonna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2qk2r/2p2pbp/p3b1p1/1pnpn3/3N1P2/1BP5/PP1NQ1PP/R1B2RK1 b kq -&quot;,&quot;prima&quot;:&quot;e5c4&quot;,&quot;sol&quot;:[&quot;f4f5&quot;],&quot;no&quot;:{&quot;d2c4&quot;:&quot;Il cambio aiuta il Nero, che poi si sviluppa.&quot;,&quot;d4e6&quot;:&quot;Cambiare il cavallo attivo toglie forza all’attacco.&quot;},&quot;si&quot;:&quot;Quando il re avversario è al centro le linee si aprono in fretta.&quot;,&quot;altro&quot;:&quot;Quale pedone può avanzare e attaccare l’alfiere in e6?&quot;,&quot;id&quot;:&quot;sc95-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone apre le linee verso il re, ancora al centro. Catturare in c4 lascerebbe la partita in equilibrio.",
     "t": "Il Nero ha un pedone in più e il cavallo in c4. Il suo re è ancora in e8. Continua l’attacco."
    },
    {
     "l": 2,
     "s": "27.&nbsp;Dxf7+ Txf7 28.&nbsp;Txf7#",
     "tito": "La torre tabù",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4rk2/2pR1prp/pq2b2N/1p6/8/2P2Q2/PP4PP/5R1K b - -&quot;,&quot;prima&quot;:&quot;e6d7&quot;,&quot;linea&quot;:[&quot;f3f7&quot;,&quot;g7f7&quot;,&quot;f1f7&quot;],&quot;si&quot;:&quot;Una torre e una donna per un matto.&quot;,&quot;altro&quot;:&quot;La casa f7 ha perso il suo difensore, l’alfiere in e6.&quot;,&quot;id&quot;:&quot;sc95-35&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si sacrifica in f7, difesa dalla torre in f1 e dal cavallo. La torre riprende e dà matto, perché il cavallo in h6 controlla g8.",
     "t": "Il Nero cattura subito la torre in d7. Matto in due mosse."
    },
    {
     "l": 2,
     "s": "28.&nbsp;Cd8+ Re7 29.&nbsp;Df8#",
     "tito": "La scoperta finale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r3k2/2pR1Nrp/pq2b3/1p6/8/2P2Q2/PP4PP/5R1K b - -&quot;,&quot;prima&quot;:&quot;e6d7&quot;,&quot;linea&quot;:[&quot;f7d8&quot;,&quot;f8e7&quot;,&quot;f3f8&quot;],&quot;si&quot;:&quot;Al Nero restava solo l’alfiere in f5, che avrebbe allungato l’agonia.&quot;,&quot;altro&quot;:&quot;Dove può andare il cavallo per togliere altre case al re?&quot;,&quot;id&quot;:&quot;sc95-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo libera la colonna f e la donna dà scacco. In d8 controlla anche e6 e f7.",
     "t": "Il Nero ha preso la torre in d7. Il re scapperà in e7. Trova il colpo e il matto."
    },
    {
     "l": 1,
     "s": "Indebolisce f6 e h6.",
     "tito": "Il difetto di g6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r2qkb1r/2p2p1p/p1n1b1p1/1pnpP3/8/1BP2N2/PP1N1PPP/R1BQ1RK1 w kq -&quot;,&quot;sol&quot;:[&quot;f6&quot;,&quot;h6&quot;],&quot;si&quot;:&quot;Nel seguito della partita l’alfiere bianco andrà proprio in h6.&quot;,&quot;aiuto&quot;:&quot;Un pedone in g7 controlla due case della sesta traversa.&quot;,&quot;id&quot;:&quot;sc95-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in g7 controllava queste due case. Dopo la spinta solo l’alfiere camposcuro le può difendere.",
     "t": "Il Nero ha appena spinto il pedone in g6. Tocca le due case che il pedone non controlla più."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;A Baguio vinceva chi arrivava per primo a sei vittorie.&quot;,1,&quot;Le patte non contavano.&quot;],[&quot;L’incontro durò ventiquattro partite.&quot;,0,&quot;Furono più di trenta.&quot;],[&quot;Korčnoj rimontò da 2 a 5 vittorie.&quot;,1,&quot;Ne vinse tre in poche partite, poi Karpov chiuse l’incontro.&quot;],[&quot;Nell’ottava partita il Nero arroccò corto.&quot;,0,&quot;Il suo re rimase fra e8 e f8.&quot;]],&quot;id&quot;:&quot;sc95-38&quot;}\"></div>",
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
     "s": "d5",
     "tito": "La casa del blocco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;3q1rk1/pp2npp1/2r1p2p/8/3PQ3/1B6/PP3PPP/2R2RK1 w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d5&quot;],&quot;si&quot;:&quot;Prima ci andrà il cavallo, poi una torre.&quot;,&quot;aiuto&quot;:&quot;È la casa davanti al pedone in d4.&quot;,&quot;id&quot;:&quot;sc95-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Nessun pedone bianco può controllare la casa davanti al pedone isolato, perché sulle colonne vicine non ce ne sono.",
     "t": "Tocca la casa che il Nero deve controllare per bloccare il pedone isolato."
    },
    {
     "l": 2,
     "s": "29…&nbsp;Dd7",
     "tito": "L’ordine sulla colonna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r2k1/pp3pp1/2q1p2p/3r4/3P4/1R4P1/PP1Q1P1P/3R2K1 w - -&quot;,&quot;prima&quot;:&quot;d2c3&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c6d7&quot;],&quot;no&quot;:{&quot;c6c3&quot;:&quot;Così ci si priva della donna, che nella partita guiderà l’attacco al re bianco.&quot;,&quot;c6d6&quot;:&quot;Anche qui la donna sta dietro alla torre, ma occupa una casa più esposta. Scegli quella più arretrata.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;d5&quot;,&quot;d4&quot;,1],[&quot;d7&quot;,&quot;d5&quot;],[&quot;d8&quot;,&quot;d7&quot;]]},&quot;si&quot;:&quot;È lo stesso principio dell’attacco lungo una colonna del capitolo 23.&quot;,&quot;altro&quot;:&quot;Fra la torre in d5 e quella in d8 ci sono due case. Scegli la più arretrata.&quot;,&quot;id&quot;:&quot;sc95-40&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in d5 attacca il pedone, la donna in d7 la sostiene e la torre in d8 completa la fila. In prima linea sta il pezzo che vale meno. Se la donna fosse davanti, qualunque pezzo la scaccerebbe.",
     "t": "Il Bianco propone il cambio delle donne. Evitalo e metti la donna sulla colonna d, dietro alla torre che attacca il pedone isolato."
    },
    {
     "l": 3,
     "s": "37…&nbsp;De8",
     "tito": "Un passo indietro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r2k1/5pp1/7p/pq2r3/R2P4/Q5P1/1P1R3P/6K1 w - -&quot;,&quot;prima&quot;:&quot;a3a1&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b5e8&quot;],&quot;no&quot;:{&quot;e5e4&quot;:&quot;La torre si salva e il Nero sta ancora meglio, ma il Bianco può riorganizzarsi.&quot;},&quot;si&quot;:&quot;Se il pedone prende in e5, la colonna d si apre.&quot;,&quot;altro&quot;:&quot;Il pedone in d4 copre la torre in d2. Non serve spostare la torre attaccata.&quot;,&quot;id&quot;:&quot;sc95-41&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna sostiene la torre in e5, che ora minaccia lo scacco in e1. Il pedone in d4 può catturarla, ma lascia indifesa la torre in d2.",
     "t": "La torre in e5 è attaccata dal pedone. Trova la mossa di Karpov."
    },
    {
     "l": 2,
     "s": "38…&nbsp;Txd2",
     "tito": "La colonna si apre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3rq1k1/5pp1/7p/p3r3/R2P4/6P1/1P1R3P/Q5K1 w - -&quot;,&quot;prima&quot;:&quot;d4e5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d8d2&quot;],&quot;no&quot;:{&quot;e8e5&quot;:&quot;La torre bianca cattura in d8 con scacco.&quot;},&quot;si&quot;:&quot;E la torre arriva in seconda traversa, vicino al re.&quot;,&quot;altro&quot;:&quot;Quale linea ha aperto il pedone bianco?&quot;,&quot;id&quot;:&quot;sc95-42&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in d2 non ha più la protezione del pedone. Riprendere in e5 con la donna sarebbe un errore grave, perché la torre bianca catturerebbe in d8.",
     "t": "Il Bianco ha catturato in e5. Rispondi."
    },
    {
     "l": 2,
     "s": "La torre in a8",
     "tito": "Doppio attacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;R7/5p1k/6pp/3qP3/8/6P1/1P1r3P/5Q1K w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;a8&quot;],&quot;si&quot;:&quot;Il Bianco non può salvarli entrambi.&quot;,&quot;aiuto&quot;:&quot;Segui la diagonale di d5 dall’altra parte.&quot;,&quot;id&quot;:&quot;sc95-43&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in d5 guarda due punti lungo la grande diagonale chiara, il re in h1 e la torre in a8.",
     "t": "Karpov ha appena dato scacco in d5. Tocca il pezzo bianco che la donna attacca insieme al re."
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 2,
     "s": "25.&nbsp;Txd7",
     "tito": "Il difensore distratto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3r1k1/pp2Pp2/3R1n1p/2p1Q1bP/2P3q1/6N1/PP3PP1/1K2R3 b - -&quot;,&quot;prima&quot;:&quot;f6d7&quot;,&quot;sol&quot;:[&quot;d6d7&quot;],&quot;si&quot;:&quot;La donna nera deve lasciare g4, oppure il Nero perde un pezzo.&quot;,&quot;altro&quot;:&quot;La donna nera controlla f5. Costringila ad andare altrove.&quot;,&quot;id&quot;:&quot;sc95-44&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre elimina il cavallo e attira la donna in d7. Da lì la donna non controlla più la casa f5.",
     "t": "Hübner ha appena attaccato la donna in e5 con il cavallo. Trova la mossa di Karpov."
    },
    {
     "l": 2,
     "s": "26.&nbsp;Cf5",
     "tito": "La casa liberata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3r1k1/pp1RPp2/7p/2p1Q1bP/2P3q1/6N1/PP3PP1/1K2R3 b - -&quot;,&quot;prima&quot;:&quot;g4d7&quot;,&quot;sol&quot;:[&quot;g3f5&quot;],&quot;no&quot;:{&quot;e5d5&quot;:&quot;Il Nero cattura in e7 e resta con materiale in più.&quot;},&quot;si&quot;:&quot;Donna e cavallo guardano g7.&quot;,&quot;altro&quot;:&quot;Quale casa controllava la donna nera quando era in g4?&quot;,&quot;id&quot;:&quot;sc95-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo minaccia il matto in g7 con la donna. È l’unica mossa che vince.",
     "t": "La donna nera ha ripreso in d7. Continua."
    },
    {
     "l": 2,
     "s": "27.&nbsp;Dd5+ Dxd5 28.&nbsp;cxd5",
     "tito": "Cambiare per vincere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3r1k1/pp1qPp2/7p/2p1QNbP/2P5/8/PP3PP1/1K2R3 b - -&quot;,&quot;prima&quot;:&quot;f7f6&quot;,&quot;linea&quot;:[&quot;e5d5&quot;,&quot;d7d5&quot;,&quot;c4d5&quot;],&quot;si&quot;:&quot;I pedoni passati valgono una torre.&quot;,&quot;altro&quot;:&quot;Uno scacco che obbliga a cambiare le donne e porta un pedone nel centro.&quot;,&quot;id&quot;:&quot;sc95-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo il cambio i pedoni in d5 ed e7 sono uniti e il cavallo li sostiene. Le due torri nere non riescono a fermarli.",
     "t": "Il Nero attacca la donna con il pedone f. Hai una torre in meno. Che cosa giochi?"
    },
    {
     "l": 2,
     "s": "30.&nbsp;Rc2",
     "tito": "La mossa di re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3r1k1/pp2P3/5p1p/2pP1N1P/5b2/6P1/PP3P2/1K2R3 b - -&quot;,&quot;prima&quot;:&quot;f4c7&quot;,&quot;sol&quot;:[&quot;b1c2&quot;],&quot;no&quot;:{&quot;d5d6&quot;:&quot;È buona anche questa, e arriverà presto. Prima però Karpov migliorò un altro pezzo.&quot;,&quot;b1c1&quot;:&quot;Il re si muove, ma resta in prima traversa. Può fare di più.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;a8&quot;,&quot;e8&quot;],&quot;g&quot;:[&quot;d5&quot;,&quot;e7&quot;]},&quot;si&quot;:&quot;È la regola del paragrafo 7. Se il vantaggio dura, prima si migliorano i pezzi.&quot;,&quot;altro&quot;:&quot;Il re in b1 può salire in seconda traversa. In quale casa si avvicina ai suoi pedoni?&quot;,&quot;id&quot;:&quot;sc95-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Le torri nere in a8 ed e8 non possono liberarsi, perché il pedone in e7 le tiene ferme. Il vantaggio dura, e il Bianco ha il tempo di avvicinare il re. Anche la spinta in d6 vinceva.",
     "t": "Il Bianco ha una torre in meno e due pedoni fortissimi. Karpov non ebbe fretta e prima migliorò il suo pezzo meno attivo. Avvicina il re al centro, verso la colonna c."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Il sacrificio in g7 non vinceva con certezza.&quot;,1,&quot;Il Nero aveva una risposta forte in f2.&quot;],[&quot;L’errore decisivo del Nero fu l’arrocco corto.&quot;,0,&quot;Fu il ritorno del cavallo in d7, alla ventiquattresima mossa.&quot;],[&quot;Due pedoni uniti in settima possono valere più di una torre.&quot;,1,&quot;Uno dei due si promuove.&quot;],[&quot;Dopo il cambio delle donne il Bianco aveva una torre in più.&quot;,0,&quot;Aveva una torre in meno.&quot;]],&quot;id&quot;:&quot;sc95-48&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc95.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Dieci posizioni da partite di maestri giocate su Lichess, nello spirito di Karpov. Quasi sempre il vantaggio finale è piccolo, ma sicuro. L’avversario ha appena mosso. Trova la continuazione migliore.",
    "es": [
     {
      "l": 1,
      "s": "27.&nbsp;Ah3+ Re5 28.&nbsp;Axc8",
      "tito": "Dietro il re",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2b5/pp3kp1/7p/3p4/1P2p3/P5P1/4KPBP/8 b - -&quot;,&quot;prima&quot;:&quot;f7e6&quot;,&quot;linea&quot;:[&quot;g2h3&quot;,&quot;e6e5&quot;,&quot;h3c8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc95-49&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere dà scacco sulla diagonale e il re deve lasciarla. Dietro di lui c’era l’alfiere nero in c8.",
      "t": "Tocca al Bianco. Re e alfiere neri sono sulla stessa diagonale.",
      "tag": "Lichess VARzF"
     },
     {
      "l": 1,
      "s": "52.&nbsp;Td6+ Rxb5 53.&nbsp;Txh6",
      "tito": "Il pedone lontano",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7p/1k6/1P3Kp1/r5P1/3R4/8/8 b - -&quot;,&quot;prima&quot;:&quot;h7h6&quot;,&quot;linea&quot;:[&quot;d3d6&quot;,&quot;b6b5&quot;,&quot;d6h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc95-50&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre dà scacco e poi cattura in h6. Il pedone b si perde, ma al Nero cade prima h6 e poi anche g5, che il re attacca già. Resta un pedone passato vicino al re bianco.",
      "t": "Tocca al Bianco. Scegli quale pedone vale di più.",
      "tag": "Lichess NCOpm"
     },
     {
      "l": 1,
      "s": "63.&nbsp;Dxa6+ Rb3 64.&nbsp;Dxd3",
      "tito": "La donna dietro",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1Q6/p7/3k4/3p2P1/2pq1PK1/8/8 b - -&quot;,&quot;prima&quot;:&quot;d5c4&quot;,&quot;linea&quot;:[&quot;b7a6&quot;,&quot;c4b3&quot;,&quot;a6d3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc95-51&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna cattura in a6 con scacco. Il re si sposta e la donna nera, che era sulla stessa diagonale, è perduta.",
      "t": "Tocca al Bianco. Allinea il re e la donna avversari.",
      "tag": "Lichess eTohi"
     },
     {
      "l": 2,
      "s": "38…&nbsp;Axc5 39.&nbsp;bxc5 Txb7",
      "tito": "Togliere il guardiano",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/bNr1k1p1/4p1p1/1pN2p2/1P6/2P2K2/P5P1/3R4 w - -&quot;,&quot;prima&quot;:&quot;d1d6&quot;,&quot;linea&quot;:[&quot;a7c5&quot;,&quot;b4c5&quot;,&quot;c7b7&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc95-52&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere cattura il cavallo in c5, che proteggeva l’altro cavallo in b7. Dopo la ripresa la torre lo prende.",
      "t": "Tocca al Nero. Il cavallo in b7 ha un solo difensore.",
      "tag": "Lichess jx3YE"
     },
     {
      "l": 2,
      "s": "48.&nbsp;Dxg2 fxg2 49.&nbsp;Txc1",
      "tito": "Semplificare",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2p5/2Pp4/1p1P1p1k/rP5p/P4pr1/R4K1Q/2q4R b - -&quot;,&quot;prima&quot;:&quot;g3g2&quot;,&quot;linea&quot;:[&quot;h2g2&quot;,&quot;f3g2&quot;,&quot;h1c1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc95-53&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna cattura la torre in g2. Il pedone riprende e la torre in h1 cattura a sua volta la donna in c1.",
      "t": "Tocca al Bianco. Donne e torri si attaccano a vicenda. Trova l’ordine giusto.",
      "tag": "Lichess Qepuh"
     },
     {
      "l": 2,
      "s": "35…&nbsp;Dxd1 36.&nbsp;Dxd1 b1=D",
      "tito": "Due colpi al pedone",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r5k/5ppp/2p5/8/P2QP3/7P/1p3PP1/q2R2K1 w - -&quot;,&quot;prima&quot;:&quot;g1h2&quot;,&quot;linea&quot;:[&quot;a1d1&quot;,&quot;d4d1&quot;,&quot;b2b1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc95-54&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna cattura la torre in d1. La donna bianca riprende, e il pedone in b2 si promuove.",
      "t": "Tocca al Nero. Il pedone in b2 è a un passo dalla promozione.",
      "tag": "Lichess 78ajG"
     },
     {
      "l": 2,
      "s": "45…&nbsp;Axd3 46.&nbsp;Rxd3 Rd5",
      "tito": "Cambiare e camminare",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7p/p5p1/P3k3/2b1B3/4K3/6PP/8 w - -&quot;,&quot;prima&quot;:&quot;e4d3&quot;,&quot;linea&quot;:[&quot;c4d3&quot;,&quot;e3d3&quot;,&quot;e5d5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc95-55&quot;}\"></div>",
      "nr": 1,
      "sv": "Gli alfieri si cambiano e il re occupa d5, davanti al re bianco. Il pedone in a5 è lontano dai suoi difensori.",
      "t": "Tocca al Nero. Un cambio porta a un finale di pedoni. Poi conta la posizione dei re.",
      "tag": "Lichess GYUc3"
     },
     {
      "l": 3,
      "s": "47.&nbsp;bxa4 c4 48.&nbsp;Rf4",
      "tito": "Il re arriva prima",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6pk/8/p1p3KP/8/1P6/P7/8 b - -&quot;,&quot;prima&quot;:&quot;a5a4&quot;,&quot;linea&quot;:[&quot;b3a4&quot;,&quot;c5c4&quot;,&quot;g5f4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc95-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Il Bianco cattura in a4 e poi manda il re verso il pedone c. Il pedone nero corre, ma il re entra nel quadrato.",
      "t": "Tocca al Bianco. Ricorda la regola del quadrato.",
      "tag": "Lichess 6cQgN"
     },
     {
      "l": 3,
      "s": "34.&nbsp;Cf4 Td6 35.&nbsp;Ce6+ Rf6 36.&nbsp;Cxd8",
      "tito": "Un cavallo ben piazzato",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3q1rk1/7p/p3r1b1/1p1Nbp2/6p1/1Q1RP1P1/P4P1P/5BK1 b - -&quot;,&quot;prima&quot;:&quot;g8g7&quot;,&quot;linea&quot;:[&quot;d5f4&quot;,&quot;e6d6&quot;,&quot;f4e6&quot;,&quot;g7f6&quot;,&quot;e6d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc95-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo attacca la torre in e6 e l’alfiere in g6. Quando la torre si sposta, entra in e6 con scacco e cattura la donna.",
      "t": "Tocca al Bianco. Il cavallo ha una casa che apre due strade.",
      "tag": "Lichess ZoJPF"
     },
     {
      "l": 3,
      "s": "53.&nbsp;a5 g5 54.&nbsp;hxg5",
      "tito": "Un passo tranquillo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/K5p1/2k2p1p/P3p2P/4P1P1/8/8 b - -&quot;,&quot;prima&quot;:&quot;c5c6&quot;,&quot;linea&quot;:[&quot;a4a5&quot;,&quot;g6g5&quot;,&quot;h4g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc95-58&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone a avanza, sostenuto dal re. Il Nero prova a crearsi un pedone passato sull’altro lato, ma arriva tardi.",
      "t": "Tocca al Bianco. Nessuno scacco e nessuna cattura, soltanto un pedone che cammina.",
      "tag": "Lichess wRrAK"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: il pezzo senza case",
  "gruppi": [
   {
    "istr": "Venti problemi, dal più facile al più difficile, in cui un pezzo avversario ha poco spazio. Prima di muovere conta le case che gli restano.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqr2Q/pp3kp1/4p2p/2npP3/8/2P2P2/P1B3PP/R1B1R1K1 w - -&quot;,&quot;prima&quot;:&quot;c2g6&quot;,&quot;linea&quot;:[&quot;f7g6&quot;,&quot;h8e8&quot;,&quot;d8e8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Alla fine si cattura la donna in e8. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-W8kXa&quot;,&quot;tit&quot;:&quot;Lichess W8kXa · difficoltà 716&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p6p/4k1p1/2p1pp2/2P5/4pB1P/PP4P1/4K3 w - -&quot;,&quot;prima&quot;:&quot;e1e2&quot;,&quot;linea&quot;:[&quot;e5e4&quot;,&quot;e2e3&quot;,&quot;e4f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Alla fine si cattura l’alfiere in f3. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-eunQt&quot;,&quot;tit&quot;:&quot;Lichess eunQt · difficoltà 879&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1R5R/5pkp/5np1/8/4r3/4PK2/8/8 w - -&quot;,&quot;prima&quot;:&quot;b8g8&quot;,&quot;linea&quot;:[&quot;f6g8&quot;,&quot;h8g8&quot;,&quot;g7g8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Alla fine si cattura la torre in g8. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-s3K0L&quot;,&quot;tit&quot;:&quot;Lichess s3K0L · difficoltà 951&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2p2rkp/1p4p1/p2R2b1/2P3P1/1P2pB1P/P3K3/8 b - -&quot;,&quot;prima&quot;:&quot;g5h6&quot;,&quot;linea&quot;:[&quot;g4g5&quot;,&quot;h6g5&quot;,&quot;d5g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Alla fine si cattura l’alfiere in g5. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-X4E7e&quot;,&quot;tit&quot;:&quot;Lichess X4E7e · difficoltà 1034&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3k4/3P4/2K4p/2p1p1p1/pp2P1P1/3P3P/B7/8 w - -&quot;,&quot;prima&quot;:&quot;c6c5&quot;,&quot;linea&quot;:[&quot;b4b3&quot;,&quot;a2b1&quot;,&quot;a4a3&quot;,&quot;c5c4&quot;,&quot;a3a2&quot;,&quot;b1a2&quot;,&quot;b3a2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Alla fine si cattura l’alfiere in a2. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-qd1SP&quot;,&quot;tit&quot;:&quot;Lichess qd1SP · difficoltà 1138&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6b1/7p/4PP2/5P2/8/1pk1K2P/1N1r4/8 b - -&quot;,&quot;prima&quot;:&quot;d2b2&quot;,&quot;linea&quot;:[&quot;f6f7&quot;,&quot;g8f7&quot;,&quot;e6f7&quot;,&quot;b2h2&quot;,&quot;f7f8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Alla fine si cattura l’alfiere in f7. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-42nBk&quot;,&quot;tit&quot;:&quot;Lichess 42nBk · difficoltà 1180&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k4r/pbp5/1p1b1q2/4pnpp/8/1B1PB2Q/PPPN1PPP/R4RK1 w - -&quot;,&quot;prima&quot;:&quot;g2g3&quot;,&quot;linea&quot;:[&quot;g5g4&quot;,&quot;h3g2&quot;,&quot;b7g2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Alla fine si cattura la donna in g2. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-SaWR8&quot;,&quot;tit&quot;:&quot;Lichess SaWR8 · difficoltà 1262&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/pnQ3p1/4pr1p/1p1q1p2/3P1B2/2P3P1/PP2RP1P/4R1K1 w - -&quot;,&quot;prima&quot;:&quot;f4e5&quot;,&quot;linea&quot;:[&quot;f6f7&quot;,&quot;c7f7&quot;,&quot;g8f7&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Alla fine si cattura la donna in f7. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-GRk4I&quot;,&quot;tit&quot;:&quot;Lichess GRk4I · difficoltà 1331&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r4k1/1Q1nbpp1/1p2p2p/p7/qPP5/P5PP/1BR2PK1/2R5 w - -&quot;,&quot;prima&quot;:&quot;b7a7&quot;,&quot;linea&quot;:[&quot;a4c6&quot;,&quot;f2f3&quot;,&quot;b8a8&quot;,&quot;a7a8&quot;,&quot;c6a8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Alla fine si cattura la donna in a8. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-8N3Cq&quot;,&quot;tit&quot;:&quot;Lichess 8N3Cq · difficoltà 1461&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/p4ppp/Q4n2/2b2P2/2B1N3/3p3P/PP6/R1B1R1K1 w - -&quot;,&quot;prima&quot;:&quot;g1g2&quot;,&quot;linea&quot;:[&quot;f6e4&quot;,&quot;e1e4&quot;,&quot;d3d2&quot;,&quot;c1d2&quot;,&quot;d8d2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Alla fine si cattura l’alfiere in d2. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-QuhMj&quot;,&quot;tit&quot;:&quot;Lichess QuhMj · difficoltà 1565&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4q1k/8/p1ppbp1p/1p5Q/3nP2P/P1NP1P2/1PP3P1/2KR3R w - -&quot;,&quot;prima&quot;:&quot;g2g4&quot;,&quot;linea&quot;:[&quot;e6f7&quot;,&quot;h5f5&quot;,&quot;d4f5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Alla fine si cattura la donna in f5. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-2FTG2&quot;,&quot;tit&quot;:&quot;Lichess 2FTG2 · difficoltà 1599&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/pp5p/2pp3b/2n1pp2/2P5/4P1P1/q2NKPBP/1RQ1R3 b kq -&quot;,&quot;prima&quot;:&quot;e5e4&quot;,&quot;linea&quot;:[&quot;b1a1&quot;,&quot;c5b3&quot;,&quot;a1a2&quot;,&quot;b3c1&quot;,&quot;e1c1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Alla fine si cattura la donna in a2. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-3XYDY&quot;,&quot;tit&quot;:&quot;Lichess 3XYDY · difficoltà 1660&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/pp3p2/7p/2p2Ppq/P2p4/3P2PP/1PPQN1K1/R7 b kq -&quot;,&quot;prima&quot;:&quot;e8g8&quot;,&quot;linea&quot;:[&quot;g3g4&quot;,&quot;h5h4&quot;,&quot;e2g1&quot;,&quot;f8e8&quot;,&quot;g1f3&quot;,&quot;h4h3&quot;,&quot;g2h3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Alla fine si cattura la donna in h3. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-U3Cey&quot;,&quot;tit&quot;:&quot;Lichess U3Cey · difficoltà 1740&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/5pp1/4q2p/p7/1p1Q4/2p1PB2/P4PPP/B1KR4 w - -&quot;,&quot;prima&quot;:&quot;f3e2&quot;,&quot;linea&quot;:[&quot;e6a2&quot;,&quot;a1c3&quot;,&quot;b4c3&quot;,&quot;d4c3&quot;,&quot;a2e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Alla fine si cattura l’alfiere in e2. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-BfGdj&quot;,&quot;tit&quot;:&quot;Lichess BfGdj · difficoltà 1768&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3r1k1/ppb4p/2p1q1pB/3n1p2/3P2QP/2P1N1P1/PP3P2/R4RK1 w - -&quot;,&quot;prima&quot;:&quot;g4g5&quot;,&quot;linea&quot;:[&quot;c7d8&quot;,&quot;g5f4&quot;,&quot;d5f4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Alla fine si cattura la donna in f4. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-bAMmL&quot;,&quot;tit&quot;:&quot;Lichess bAMmL · difficoltà 1807&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/3bpp2/p2pq3/1p5R/3PP3/4QP2/P2B1KP1/8 b - -&quot;,&quot;prima&quot;:&quot;f7f6&quot;,&quot;linea&quot;:[&quot;e3h6&quot;,&quot;g8f7&quot;,&quot;d4d5&quot;,&quot;e6e4&quot;,&quot;f3e4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Alla fine si cattura la donna in e4. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-9PmEF&quot;,&quot;tit&quot;:&quot;Lichess 9PmEF · difficoltà 1855&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/7p/3p2p1/3P1p2/B2n1P2/7P/6P1/5K2 b - -&quot;,&quot;prima&quot;:&quot;h7h6&quot;,&quot;linea&quot;:[&quot;f1f2&quot;,&quot;g6g5&quot;,&quot;f2e3&quot;,&quot;d4e6&quot;,&quot;d5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Alla fine si cattura il cavallo in e6. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-AuMO9&quot;,&quot;tit&quot;:&quot;Lichess AuMO9 · difficoltà 1911&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r2/p3kp1Q/1pb3pN/2p4n/2P1P3/1P1q2PP/P4PB1/4R1K1 w - -&quot;,&quot;prima&quot;:&quot;h6g4&quot;,&quot;linea&quot;:[&quot;d3c3&quot;,&quot;e1d1&quot;,&quot;f8h8&quot;,&quot;h7h8&quot;,&quot;c3h8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Alla fine si cattura la donna in h8. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-LYdYe&quot;,&quot;tit&quot;:&quot;Lichess LYdYe · difficoltà 1994&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/p3ppbp/q1p3p1/8/2pB1P2/1P3Q2/P1P3PP/3R1R1K b - -&quot;,&quot;prima&quot;:&quot;a6a2&quot;,&quot;linea&quot;:[&quot;d4g7&quot;,&quot;g8g7&quot;,&quot;f3c3&quot;,&quot;g7g8&quot;,&quot;d1a1&quot;,&quot;c4b3&quot;,&quot;a1a2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Alla fine si cattura la donna in a2. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-V6vRi&quot;,&quot;tit&quot;:&quot;Lichess V6vRi · difficoltà 2039&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bq3r/pppnpkbp/3p1np1/8/4P3/2P2N2/PP1P1PPP/RNBQR1K1 b - -&quot;,&quot;prima&quot;:&quot;h8e8&quot;,&quot;linea&quot;:[&quot;f3g5&quot;,&quot;f7g8&quot;,&quot;g5e6&quot;,&quot;d7e5&quot;,&quot;e6d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Alla fine si cattura la donna in d8. Conta le case che aveva a disposizione e guarda chi le controllava.&quot;,&quot;id&quot;:&quot;li-GIrXw&quot;,&quot;tit&quot;:&quot;Lichess GIrXw · difficoltà 2098&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Cerca il pezzo avversario con meno case libere, poi il modo di attaccarlo.&quot;},&quot;id&quot;:&quot;sc95-59&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
