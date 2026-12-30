/* SCACCHI, CAPITOLO 50 — testi originali. File generato da SCACCHI/generatori/cap50.py: non modificare a mano. */
LIBRO.capitoli.sc50.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "d5",
     "tito": "Senza vicini",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/1p3ppp/p7/3p4/8/2P5/PP3PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;d5&quot;],&quot;si&quot;:&quot;Nessun pedone nero potrà mai proteggerlo.&quot;,&quot;aiuto&quot;:&quot;Cerca un pedone che non abbia compagni sulle due colonne vicine.&quot;,&quot;id&quot;:&quot;sc50-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulle colonne c ed e non ci sono pedoni neri. I pedoni a6 e b7 si sostengono, e così i tre del lato di re.",
     "t": "Tocca il pedone nero isolato."
    },
    {
     "l": 2,
     "s": "d6",
     "tito": "Il bersaglio giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/7p/p2p4/5p2/8/4B1P1/5P1P/6K1 w - -&quot;,&quot;sol&quot;:[&quot;d6&quot;],&quot;si&quot;:&quot;Gli altri tre stanno su case chiare.&quot;,&quot;aiuto&quot;:&quot;L’alfiere in e3 si muove sulle case scure.&quot;,&quot;id&quot;:&quot;sc50-2&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si muove sulle case scure. Dei quattro pedoni isolati, solo quello in d6 sta su una casa scura.",
     "t": "I quattro pedoni neri sono isolati. Tocca l’unico che l’alfiere bianco può attaccare restando loro dove sono."
    },
    {
     "l": 2,
     "s": "d5",
     "tito": "Un passo avanti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;6k1/5ppp/8/3p4/2p5/4P3/PP3PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;d5&quot;],&quot;per&quot;:{&quot;c4&quot;:&quot;Il pedone c4 è protetto da quello in d5.&quot;,&quot;f7&quot;:&quot;I tre pedoni del lato di re sono vicini e si sostengono fra loro.&quot;,&quot;g7&quot;:&quot;I tre pedoni del lato di re sono vicini e si sostengono fra loro.&quot;,&quot;h7&quot;:&quot;I tre pedoni del lato di re sono vicini e si sostengono fra loro.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;c4&quot;],&quot;r&quot;:[&quot;d5&quot;],&quot;fr&quot;:[[&quot;d5&quot;,&quot;c4&quot;]]},&quot;si&quot;:&quot;Protegge c4, ma lui resta indietro senza appoggio. La debolezza si è concentrata qui.&quot;,&quot;aiuto&quot;:&quot;Un pedone nero protegge le due case in diagonale verso il basso. Chi protegge chi?&quot;,&quot;id&quot;:&quot;sc50-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d5 sostiene il compagno in c4. Per farlo deve rimanere dov’è, e nessun pedone può proteggerlo. Non può nemmeno avanzare tranquillo, perché il pedone e3 controlla d4.",
     "t": "I pedoni neri erano affiancati in c5 e d5. Il Nero ha appena spinto il primo in c4. Tocca il pedone nero che dopo questa mossa nessun altro pedone può proteggere, e che sarà il bersaglio."
    },
    {
     "l": 2,
     "s": "Bastano 6 mosse.",
     "tito": "La torre fa il giro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;caccia&quot;,&quot;fen&quot;:&quot;8/1p6/4p3/8/1p2p1p1/8/8/1R6 w - -&quot;,&quot;id&quot;:&quot;sc50-4&quot;,&quot;min&quot;:6}\"></div>",
     "nr": 1,
     "sv": "La torre cattura lungo colonne e traverse. Conviene cercare un ordine in cui ogni pedone preso si trovi sulla stessa linea del successivo.",
     "t": "Nessuno di questi pedoni è protetto. Catturali tutti con il minor numero di mosse. I pedoni restano fermi."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone debole non può essere protetto da altri pedoni.&quot;,1,&quot;È la prima delle due condizioni.&quot;],[&quot;Un pedone isolato è sempre un grave svantaggio.&quot;,0,&quot;Se l’avversario non può attaccarlo, conta poco.&quot;],[&quot;Due pedoni affiancati sulla stessa traversa non si proteggono a vicenda.&quot;,1,&quot;I pedoni proteggono in diagonale.&quot;],[&quot;Per giudicare un pedone basta guardare gli altri pedoni.&quot;,0,&quot;Bisogna anche chiedersi quali pezzi possono attaccarlo.&quot;]],&quot;id&quot;:&quot;sc50-5&quot;}\"></div>",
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
     "s": "d3 e d6",
     "tito": "Uno per parte",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/p4p1p/1p1p2p1/2p1p3/2P1P3/1P1P4/P4PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;d3&quot;,&quot;d6&quot;],&quot;si&quot;:&quot;Hanno entrambi i vicini più avanti e la casa davanti controllata dai pedoni avversari.&quot;,&quot;aiuto&quot;:&quot;Per ogni pedone controlla dove si trovano i vicini delle due colonne accanto.&quot;,&quot;id&quot;:&quot;sc50-6&quot;}\"></div>",
     "nr": 1,
     "sv": "I vicini di d6 sono in c5 e in e5, quelli di d3 in c4 e in e4. I pedoni b6 e b3 hanno invece un compagno alle spalle, in a7 e in a2.",
     "t": "In questa posizione ci sono un pedone arretrato bianco e uno nero. Toccali."
    },
    {
     "l": 2,
     "s": "c4",
     "tito": "Una casa per il cavallo nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/pp3ppp/4p3/3p4/1P1P4/2P5/P4PPP/6K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c4&quot;],&quot;si&quot;:&quot;Un cavallo in c4 bloccherebbe il pedone c3 e non potrebbe essere scacciato da pedoni.&quot;,&quot;aiuto&quot;:&quot;Trova prima il pedone arretrato, poi guarda la casa che ha davanti.&quot;,&quot;id&quot;:&quot;sc50-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone arretrato è c3, con i vicini in b4 e d4. La casa davanti è c4, controllata dal pedone d5. Nessun pedone bianco può più attaccarla.",
     "t": "Il Bianco ha un pedone arretrato. Tocca la casa che il Nero vorrebbe occupare con un cavallo."
    },
    {
     "l": 2,
     "s": "e5",
     "tito": "È davvero arretrato?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/pp4pp/4p3/3p4/8/2P5/PP3PPP/6K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e6e5&quot;],&quot;no&quot;:{&quot;d5d4&quot;:&quot;Così avanza il vicino, e il pedone e6 resta indietro ancora di più.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;d5&quot;,&quot;e5&quot;]},&quot;si&quot;:&quot;I due pedoni sono di nuovo affiancati. Un pedone è arretrato solo se non può avanzare senza perdersi.&quot;,&quot;altro&quot;:&quot;Che cosa succede se il pedone e6 fa un passo avanti?&quot;,&quot;id&quot;:&quot;sc50-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Nessun pedone bianco controlla la casa e5. Il pedone può portarsi accanto a d5 quando vuole, quindi manca la seconda parte della definizione e non è arretrato.",
     "t": "Il pedone e6 è rimasto dietro al vicino in d5. Sembra arretrato, ma non lo è. Dimostralo con una mossa."
    },
    {
     "l": 1,
     "s": "9.&nbsp;Cxd6#",
     "tito": "Matto in d6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqkbnr/1p2nppp/p2p4/1N1Pp3/Q3P3/8/PP3PPP/R1B1KBNR b KQkq -&quot;,&quot;prima&quot;:&quot;c8d7&quot;,&quot;linea&quot;:[&quot;b5d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc50-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone e5 è già avanzato e quello della colonna c non c’è più, quindi in d6 nessun pedone può riprendere. Il cavallo in e7 chiude la strada all’alfiere in f8. Il re è soffocato dai propri pezzi.",
     "t": "Tocca al Bianco. Il pedone d6 è arretrato e nessuno lo difende. Matto in una mossa.",
     "tag": "Lichess dZrnB"
    },
    {
     "l": 2,
     "s": "70.&nbsp;Rxa6 Rc4 71.&nbsp;Ra5",
     "tito": "Anche nei finali di pedoni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/pK6/1p6/1P2k3/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;e4d4&quot;,&quot;linea&quot;:[&quot;b6a6&quot;,&quot;d4c4&quot;,&quot;a6a5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc50-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone a6 è arretrato, perché il compagno è già in b5 e il pedone b4 controlla a5. Il re lo cattura, poi attacca b5 da a5 senza lasciare b4.",
     "t": "Tocca al Bianco. Uno dei pedoni neri è arretrato. Prendilo e trova il seguito giusto.",
     "tag": "Lichess nszk8"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone arretrato non ha pedoni amici sulle colonne vicine.&quot;,0,&quot;Quello è il pedone isolato. L’arretrato ha dei vicini, ma sono più avanti.&quot;],[&quot;La casa davanti a un pedone arretrato è di solito una casa forte per l’avversario.&quot;,1,&quot;Nessun pedone può scacciare il pezzo che la occupa.&quot;],[&quot;Una colonna semiaperta aiuta ad attaccare il pedone arretrato.&quot;,1,&quot;Le torri lo attaccano da lontano.&quot;],[&quot;Un pedone che può avanzare senza danno è già arretrato.&quot;,0,&quot;Può raggiungere i compagni, quindi il difetto è solo momentaneo.&quot;]],&quot;id&quot;:&quot;sc50-11&quot;}\"></div>",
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
     "s": "d7 e c8",
     "tito": "Chi fa la guardia?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2r3k1/p2q3p/2p2pp1/3p4/P2P4/4P1P1/3Q1PP1/2R3K1 w - -&quot;,&quot;sol&quot;:[&quot;d7&quot;,&quot;c8&quot;],&quot;si&quot;:&quot;Donna e torre insieme fanno la guardia a un pedone.&quot;,&quot;aiuto&quot;:&quot;Il pedone arretrato è in c6.&quot;,&quot;id&quot;:&quot;sc50-12&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in d7 e la torre in c8 proteggono c6. Finché il pedone è attaccato non possono allontanarsi tutte e due.",
     "t": "Tocca i pezzi neri legati alla difesa del pedone arretrato."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Db4 (oppure 1.&nbsp;Db2 o 1.&nbsp;Tb1)",
     "tito": "Che cosa fare quando il conto è pari",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r3k1/p2q3p/2p2pp1/3p4/P2P4/4P1P1/3Q1PP1/2R3K1 w - -&quot;,&quot;sol&quot;:[&quot;d2b4&quot;,&quot;d2b2&quot;,&quot;c1b1&quot;],&quot;no&quot;:{&quot;c1c6&quot;:&quot;Il Nero riprende e hai perso una torre per un pedone.&quot;,&quot;d2c3&quot;:&quot;Il conto torna pari, ma i difensori bastano ancora. Serve un secondo punto d’ingresso.&quot;,&quot;d2c2&quot;:&quot;Il conto torna pari, ma i difensori bastano ancora. Serve un secondo punto d’ingresso.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;c6&quot;],&quot;g&quot;:[&quot;b7&quot;]},&quot;si&quot;:&quot;I pezzi legati alla difesa di c6 arrivano tardi sull’altro fronte.&quot;,&quot;altro&quot;:&quot;Quale colonna, vicina al pedone c6, non ha più pedoni?&quot;,&quot;id&quot;:&quot;sc50-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Donna e torre nere difendono c6, e una cattura costerebbe materiale. I difensori però sono legati. La colonna b è aperta, e da lì la donna o la torre possono entrare in b7 o in b6.",
     "t": "Il pedone c6 è attaccato una volta e difeso due volte. Non insistere sulla colonna c. Cerca una seconda strada, e porta la donna o la torre sulla colonna aperta."
    },
    {
     "l": 2,
     "s": "e4",
     "tito": "La spinta al centro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r5/p3qk1p/2p2pp1/P2p4/3P4/1Q2P1P1/5PP1/2R3K1 b - -&quot;,&quot;prima&quot;:&quot;e7c7&quot;,&quot;sol&quot;:[&quot;e3e4&quot;],&quot;si&quot;:&quot;Se la donna prende in a5, il pedone cattura in d5 e c6 resta senza sostegno.&quot;,&quot;altro&quot;:&quot;Quale pedone nero dà ancora un po’ di solidità a c6? Attaccalo.&quot;,&quot;id&quot;:&quot;sc50-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca d5, che è il sostegno di c6. La donna non può prendere in a5 senza che il Bianco catturi in d5 e poi in c6.",
     "t": "Il Nero attacca il pedone a5. Trova la spinta di pedone che attacca il centro nero."
    },
    {
     "l": 2,
     "s": "6.&nbsp;Txd6",
     "tito": "La torre in presa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1r6/p4k1p/P1Rq1pp1/3p4/3P4/1Q2P1P1/5PP1/6K1 b - -&quot;,&quot;prima&quot;:&quot;b8b3&quot;,&quot;sol&quot;:[&quot;c6d6&quot;],&quot;si&quot;:&quot;Donna per donna, e il pedone c6 è guadagnato.&quot;,&quot;altro&quot;:&quot;La torre bianca attacca un pezzo che vale quanto quello perduto.&quot;,&quot;id&quot;:&quot;sc50-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha preso la donna, il Bianco prende la sua. Ha guadagnato il pedone c6 e la torre in d6 attacca anche f6 e d5.",
     "t": "Dopo la cattura in c6 il Nero ha preso la donna bianca. Come si risponde?"
    },
    {
     "l": 1,
     "s": "28.&nbsp;Txc6 Dxc6 29.&nbsp;Txc6",
     "tito": "Una torre di troppo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/5ppp/q1p1p3/1pRpP3/2bP4/PP2P3/6PP/2R3K1 b - -&quot;,&quot;prima&quot;:&quot;c4b3&quot;,&quot;linea&quot;:[&quot;c5c6&quot;,&quot;a6c6&quot;,&quot;c1c6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc50-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone c6 è arretrato, e la donna è l’unico pezzo che lo protegge. Le due torri sulla colonna c lo attaccano due volte. La donna riprende, ma la seconda torre prende la donna.",
     "t": "Tocca al Bianco. Il pedone c6 è attaccato due volte e difeso una volta sola. Vinci materiale.",
     "tag": "Lichess JUgFv"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Contro un pedone arretrato il blocco viene prima dell’attacco.&quot;,1,&quot;Se il pedone può avanzare, il bersaglio scompare.&quot;],[&quot;Nel mediogioco un pedone arretrato si vince quasi sempre con un attacco diretto.&quot;,0,&quot;Di solito i difensori bastano. Il danno è la loro passività.&quot;],[&quot;Difendere un pedone con donna e torre costa molto.&quot;,1,&quot;Due pezzi forti sono occupati da un compito modesto.&quot;],[&quot;Chi preme su una debolezza ha fretta di cambiare i pezzi pesanti.&quot;,0,&quot;Con i pezzi pesanti in gioco i difensori restano legati.&quot;]],&quot;id&quot;:&quot;sc50-17&quot;}\"></div>",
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
     "s": "1…&nbsp;g5",
     "tito": "Un secondo fronte",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1krr4/pppqb1pp/4p3/3nPp2/2RP4/3NB3/PPQ2PPP/1R4K1 w - -&quot;,&quot;prima&quot;:&quot;b1c1&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g7g5&quot;],&quot;no&quot;:{&quot;h7h5&quot;:&quot;È la stessa idea, ma il pedone più utile è quello che prepara f4 e caccia l’alfiere da e3.&quot;,&quot;f5f4&quot;:&quot;L’alfiere bianco cattura il pedone. Prima bisogna sostenere questa spinta.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;d4&quot;],&quot;fr&quot;:[[&quot;g5&quot;,&quot;g4&quot;],[&quot;f5&quot;,&quot;f4&quot;]]},&quot;si&quot;:&quot;Una debolezza si difende, due molto più difficilmente.&quot;,&quot;altro&quot;:&quot;Quale pedone può sostenere la futura spinta in f4?&quot;,&quot;id&quot;:&quot;sc50-18&quot;}\"></div>",
     "nr": 1,
     "sv": "I pezzi bianchi sono occupati in d4, e il cavallo in d5 tiene chiuso il centro. Con il pedone g il Nero comincia un attacco sul lato di re. Il Bianco dovrà stare in due posti insieme.",
     "t": "Il pedone d4 è bloccato, ma ben difeso. Come Nimzowitsch, apri un secondo fronte sul lato di re. Gioca la spinta di due passi che lo mette in moto."
    },
    {
     "l": 2,
     "s": "Il cavallo in d5.",
     "tito": "Il bloccatore migliore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;1krr4/pppqb1pp/4p3/3nPp2/2RP4/3NB3/PPQ2PPP/1R4K1 w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d5&quot;],&quot;si&quot;:&quot;Un cavallo blocca volentieri, perché da lì continua ad attaccare.&quot;,&quot;aiuto&quot;:&quot;Il pedone arretrato è in d4.&quot;,&quot;id&quot;:&quot;sc50-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone non può avanzare in d5 finché il cavallo resta lì. Inoltre il cavallo blocca senza perdere forza, perché salta oltre il pedone.",
     "t": "Tocca il pezzo che blocca il pedone arretrato."
    },
    {
     "l": 2,
     "s": "20…&nbsp;Ch4+",
     "tito": "Scacco e donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1k3r2/1p6/p1p1p1q1/P3Pn2/1P1PQPr1/1R4B1/6K1/7R w - -&quot;,&quot;gira&quot;:1,&quot;prima&quot;:&quot;b3c3&quot;,&quot;no&quot;:{&quot;g4g3&quot;:&quot;È una mossa forte, ma la donna bianca si salva.&quot;},&quot;sol&quot;:[&quot;f5h4&quot;],&quot;si&quot;:&quot;Attacco di scoperta con scacco. La donna bianca è perduta.&quot;,&quot;altro&quot;:&quot;Quale pezzo si trova fra la donna in g6 e la donna in e4?&quot;,&quot;id&quot;:&quot;sc50-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco e libera la diagonale fra le due donne. Il Bianco deve parare lo scacco e perde la donna in e4.",
     "t": "Supponiamo che il Bianco sposti la torre da b3 in c3. Vinci la donna in e4."
    },
    {
     "l": 2,
     "s": "21…&nbsp;Tfxf4",
     "tito": "Il primo pedone arretrato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1k3r2/1p6/p1p1p1q1/P3P3/1P1P1Pr1/1R4n1/6K1/4Q2R w - -&quot;,&quot;gira&quot;:1,&quot;prima&quot;:&quot;b3g3&quot;,&quot;no&quot;:{&quot;g4f4&quot;:&quot;La torre in g4 serve a tenere inchiodata quella in g3.&quot;,&quot;g6c2&quot;:&quot;Vince anche questo scacco, ma qui si tratta di raccogliere il pedone arretrato f4.&quot;,&quot;g4g3&quot;:&quot;Vince anche questa cattura, ma qui si tratta di raccogliere il pedone arretrato f4.&quot;},&quot;sol&quot;:[&quot;f8f4&quot;],&quot;si&quot;:&quot;Subito dopo cadrà anche d4.&quot;,&quot;altro&quot;:&quot;Quale dei due pedoni arretrati è attaccato più volte?&quot;,&quot;id&quot;:&quot;sc50-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone f4 è attaccato dalle due torri e nessuno lo difende. La torre in g3 è inchiodata fra la torre in g4 e il re.",
     "t": "Cattura il pedone arretrato f4 con la torre giusta."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Due debolezze lontane fra loro sono più difficili da difendere di due vicine.&quot;,1,&quot;I difensori non possono stare da tutte e due le parti.&quot;],[&quot;Chi ha un pedone arretrato deve sempre aspettare.&quot;,0,&quot;Doveva cercare presto un gioco proprio sul lato di donna. L’attesa gli è costata la partita.&quot;],[&quot;Con il centro bloccato è meno rischioso avanzare i pedoni su un lato.&quot;,1,&quot;L’avversario non può rispondere aprendo il centro.&quot;],[&quot;Una spinta forzata può creare un nuovo pedone arretrato.&quot;,1,&quot;È successo in f4.&quot;]],&quot;id&quot;:&quot;sc50-22&quot;}\"></div>",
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
     "s": "e5 e g5",
     "tito": "Il lavoro nascosto di f6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/pp4k1/5p2/3pr1p1/3K2P1/1P1P3P/P7/5R2 w - -&quot;,&quot;sol&quot;:[&quot;e5&quot;,&quot;g5&quot;],&quot;si&quot;:&quot;Un pedone arretrato può sostenere molte cose.&quot;,&quot;aiuto&quot;:&quot;I pedoni neri catturano verso le traverse più basse.&quot;,&quot;id&quot;:&quot;sc50-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Un pedone nero controlla le due case in diagonale verso il basso. In e5 c’è la torre, in g5 il pedone, e tutti e due sono protetti da f6.",
     "t": "Tocca le due case che il pedone f6 protegge."
    },
    {
     "l": 1,
     "s": "Dh7#",
     "tito": "Senza il tappo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5rk1/5pb1/3q4/4p1p1/2P1P1P1/2P4Q/2K5/7R w - -&quot;,&quot;sol&quot;:[&quot;h3h7&quot;],&quot;si&quot;:&quot;Il pedone arretrato in h6 valeva il re.&quot;,&quot;altro&quot;:&quot;La colonna h ora è aperta.&quot;,&quot;id&quot;:&quot;sc50-24&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna è sostenuta dalla torre lungo la colonna h. Il re non può prenderla, e le case intorno sono occupate dai suoi pezzi o controllate dalla donna.",
     "t": "Abbiamo tolto il pedone h6. Che cosa succede? Dai matto in una mossa."
    },
    {
     "l": 2,
     "s": "Ae7",
     "tito": "Una difesa economica",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3qr1k1/pp3pp1/3p1b1p/8/4PP2/2P2B2/PP1Q3P/3R2K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f6e7&quot;],&quot;no&quot;:{&quot;e8e6&quot;:&quot;La torre difende il pedone, ma resta legata lì. C’è un pezzo che vale meno e può fare lo stesso lavoro.&quot;,&quot;f6e5&quot;:&quot;Il pedone f4 cattura l’alfiere.&quot;,&quot;f6c3&quot;:&quot;Il pedone b cattura l’alfiere, e hai perso un pezzo per un pedone.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;e7&quot;],&quot;r&quot;:[&quot;d6&quot;],&quot;fr&quot;:[[&quot;e7&quot;,&quot;d6&quot;]]},&quot;si&quot;:&quot;Un alfiere che fa la guardia lascia liberi i pezzi più forti.&quot;,&quot;altro&quot;:&quot;Difendere con economia significa occupare pochi pezzi, e di poco valore.&quot;,&quot;id&quot;:&quot;sc50-25&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna e la torre bianche attaccano d6, e la sola donna nera non basta. L’alfiere in e7 lo protegge insieme a lei, e lascia libera la torre. Se il Bianco catturasse in d6, perderebbe materiale.",
     "t": "Il pedone d6 è attaccato dalla donna e dalla torre. Difendilo con il pezzo che costa meno, lasciando libera la torre in e8."
    },
    {
     "l": 2,
     "s": "Txd5",
     "tito": "Riprendere bene",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r2k1/pp2bppp/3p4/3bp3/4P3/1P2BP2/P1P3PP/3R2K1 w - -&quot;,&quot;sol&quot;:[&quot;d1d5&quot;],&quot;no&quot;:{&quot;e4d5&quot;:&quot;Il pedone chiude la colonna d. Il pedone d6 non è più attaccato dalla torre, e può stare tranquillo.&quot;,&quot;e3a7&quot;:&quot;Guadagni un pedone, ma l’alfiere nero in d5 si salva e ti resta un pezzo in meno.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;d5&quot;,&quot;d6&quot;,1]],&quot;r&quot;:[&quot;d6&quot;]},&quot;si&quot;:&quot;Il pedone d6 resta un bersaglio, e davanti a lui c’è una torre.&quot;,&quot;altro&quot;:&quot;Quale ripresa lascia libera la colonna d?&quot;,&quot;id&quot;:&quot;sc50-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Se riprende la torre, la colonna d resta aperta. Il pedone d6 è ancora attaccato e la casa d5 è in mano al Bianco. Il pedone in d5 chiuderebbe la colonna e proteggerebbe proprio il pedone arretrato.",
     "t": "Il Nero ha cambiato un alfiere in d5. Riprendi in modo da continuare a premere sul pedone arretrato d6."
    },
    {
     "l": 2,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone arretrato può chiudere una linea pericolosa.&quot;,1,&quot;È il caso del pedone h6 davanti al re.&quot;],[&quot;Un pedone bianco in d5 ripara il pedone nero d6.&quot;,1,&quot;Chiude la colonna e occupa la casa davanti.&quot;],[&quot;Conviene sempre portare subito un cavallo in d5.&quot;,0,&quot;Se il Nero può cambiarlo e il Bianco deve riprendere con il pedone, il vantaggio si riduce.&quot;],[&quot;Più pezzi difendono un pedone arretrato, meglio è.&quot;,0,&quot;Ogni difensore in più è un pezzo che non fa altro.&quot;]],&quot;id&quot;:&quot;sc50-27&quot;}\"></div>",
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
     "s": "16.&nbsp;Af3",
     "tito": "Il prezzo del pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnr3k1/1q2bppp/pp1pb3/4p3/P3N3/1N2B3/1PPRBPPP/R3Q1K1 b - -&quot;,&quot;prima&quot;:&quot;b7e4&quot;,&quot;sol&quot;:[&quot;e2f3&quot;],&quot;si&quot;:&quot;Un’infilata sulla grande diagonale.&quot;,&quot;altro&quot;:&quot;Che cosa c’è dietro la donna, sulla diagonale che porta in a8?&quot;,&quot;id&quot;:&quot;sc50-28&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere attacca la donna in e4 e, dietro di lei, la torre in a8. La donna si salva e la torre cade.",
     "t": "Il Nero ha preso il pedone e4. Fagliene pagare il prezzo."
    },
    {
     "l": 2,
     "s": "b7, e6 e f6",
     "tito": "I guardiani di d5",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1r3k1/1q1nbppp/pp1pbn2/4p3/P3P3/1NN1BP2/1PPRB1PP/R3Q1K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b7&quot;,&quot;e6&quot;,&quot;f6&quot;],&quot;si&quot;:&quot;Tre guardiani, più il pedone che avanza.&quot;,&quot;aiuto&quot;:&quot;Sono tre, e uno di loro è la donna.&quot;,&quot;id&quot;:&quot;sc50-29&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in b7 e l’alfiere in e6 agiscono in diagonale, il cavallo salta in d5 da f6. Il cavallo in d7 non la raggiunge.",
     "t": "Il Nero vuole spingere in d5. Tocca i pezzi neri che controllano quella casa."
    },
    {
     "l": 1,
     "s": "d5",
     "tito": "È il momento?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1r3k1/1q1nbppp/pp1pbn2/4p3/P3P3/1NN1BP2/1PPRB1PP/R3Q1K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d6d5&quot;],&quot;si&quot;:&quot;Dopo i cambi il Nero ha i pezzi più attivi.&quot;,&quot;altro&quot;:&quot;Quale pedone vuole liberarsi?&quot;,&quot;id&quot;:&quot;sc50-30&quot;}\"></div>",
     "nr": 1,
     "sv": "I pezzi neri sono sviluppati e tre di loro controllano d5. Il pedone avanza e il bersaglio scompare.",
     "t": "Tutto è pronto. Gioca la spinta liberatrice."
    },
    {
     "l": 2,
     "s": "La donna in e3",
     "tito": "Un guardiano troppo prezioso",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r3r1k1/1q3ppp/p4n2/3b4/P1p1pP2/4Q3/1PPRB1PP/2NR2K1 w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e3&quot;],&quot;per&quot;:{&quot;c1&quot;:&quot;Il cavallo in c1 è lontano dal gioco, ma non è lui a bloccare il pedone.&quot;,&quot;e2&quot;:&quot;L’alfiere in e2 è dietro alla donna, e non tiene fermo il pedone.&quot;,&quot;d2&quot;:&quot;La torre preme sulla colonna d, e questo è un buon lavoro.&quot;,&quot;d1&quot;:&quot;La torre preme sulla colonna d, e questo è un buon lavoro.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;e3&quot;],&quot;g&quot;:[&quot;e4&quot;]},&quot;si&quot;:&quot;La donna fa la guardia a un pedone. La difesa non è economica.&quot;,&quot;aiuto&quot;:&quot;Quale pezzo si trova subito davanti al pedone e4?&quot;,&quot;id&quot;:&quot;sc50-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il blocco funziona, ma occupa il pezzo più forte. Un cavallo o un alfiere farebbero lo stesso lavoro a un prezzo minore.",
     "t": "Il pedone nero in e4 è bloccato, ma il Bianco non può essere soddisfatto. Tocca il pezzo bianco che è legato a un compito troppo modesto per lui."
    },
    {
     "l": 3,
     "s": "41…&nbsp;Dxg2+ 42.&nbsp;Dxg2 Te2",
     "tito": "Il colpo finale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r2k/5pR1/8/p5Qp/P4P2/1N5P/2q3PK/4q3 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;c2g2&quot;,&quot;g5g2&quot;,&quot;e8e2&quot;],&quot;si&quot;:&quot;La donna in g2 è inchiodata e non può nemmeno dare matto.&quot;,&quot;id&quot;:&quot;sc50-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero è in grave pericolo e bisogna agire con scacchi e minacce. Il Nero dà la donna con scacco, il Bianco deve riprendere con la sua e la torre la inchioda al re. L’altra donna nera è ancora in e1, quindi il vantaggio è decisivo.",
     "t": "La torre in g7 e la donna in g5 sono vicinissime al re. Tocca al Nero. Trova la combinazione che vince."
    },
    {
     "l": 1,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La spinta liberatrice elimina il pedone arretrato.&quot;,1,&quot;Dopo il cambio il bersaglio non esiste più.&quot;],[&quot;Prima di spingere conviene controllare la casa davanti con più pezzi.&quot;,1,&quot;Altrimenti il pedone si perde.&quot;],[&quot;Chi ha i pezzi più attivi di solito chiude la posizione.&quot;,0,&quot;Gli conviene aprire linee.&quot;],[&quot;Nella Siciliana la spinta in e5 è un errore grave.&quot;,0,&quot;Lascia un pedone arretrato, ma in cambio dà spazio e gioco ai pezzi.&quot;]],&quot;id&quot;:&quot;sc50-33&quot;}\"></div>",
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
     "s": "h6",
     "tito": "Proteggere il guardiano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqkb1r/pp3ppp/2np1n2/4p3/4P3/2N2N2/PPP1BPPP/R1BQK2R b KQkq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;h7h6&quot;],&quot;no&quot;:{&quot;f8e7&quot;:&quot;È una buona mossa di sviluppo, ma l’alfiere bianco può ancora andare in g5 e cambiare il cavallo.&quot;,&quot;d6d5&quot;:&quot;Il Bianco cattura in d5, e il pedone è perduto. La spinta va preparata.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;g5&quot;],&quot;g&quot;:[&quot;d5&quot;],&quot;fr&quot;:[[&quot;f6&quot;,&quot;d5&quot;]]},&quot;si&quot;:&quot;Chi ha il pedone arretrato protegge prima di tutto i guardiani della casa davanti.&quot;,&quot;altro&quot;:&quot;Quale pedone può togliere la casa g5 all’alfiere?&quot;,&quot;id&quot;:&quot;sc50-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa g5 l’alfiere bianco potrebbe cambiare il cavallo f6. Con un guardiano in meno, la casa d5 sarebbe del Bianco. Il pedone in h6 gli toglie quella casa.",
     "t": "Il cavallo in f6 sorveglia d5, la casa davanti al pedone arretrato. L’alfiere bianco vorrebbe andare in g5 per cambiarlo. Come Taimanov, impediscilo con una mossa di pedone."
    },
    {
     "l": 2,
     "s": "f5 e h5",
     "tito": "Cavalli senza case",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;q1r3k1/1br1bp2/p2pn1pp/1pn1p3/4P3/PP1B2NP/1BPN1PP1/2RQR1K1 w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f5&quot;,&quot;h5&quot;],&quot;si&quot;:&quot;Un pedone è spesso il modo più economico di fermare un cavallo.&quot;,&quot;aiuto&quot;:&quot;Sono le case controllate dal pedone in g6.&quot;,&quot;id&quot;:&quot;sc50-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in g6 controlla le due case in diagonale verso il basso, proprio quelle a cui puntava il cavallo in g3.",
     "t": "Il Nero ha appena giocato il pedone in g6. Tocca le due case che ha tolto al cavallo in g3."
    },
    {
     "l": 3,
     "s": "32…&nbsp;Ce2+",
     "tito": "Il pedone e5 è avvelenato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/5p2/p1q3pp/3b2b1/Pp1n4/1P1P1P1P/3N2P1/1NrQR1K1 w - -&quot;,&quot;prima&quot;:&quot;d1c1&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d4e2&quot;],&quot;no&quot;:{&quot;c6c1&quot;:&quot;Anche così si guadagna un pezzo, con lo scacco in e2 alla mossa dopo. Dando prima lo scacco si vince di più.&quot;},&quot;si&quot;:&quot;La forchetta in e2 guadagna materiale in ogni variante.&quot;,&quot;altro&quot;:&quot;Il cavallo in d4 può dare scacco?&quot;,&quot;id&quot;:&quot;sc50-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo attacca re e donna. Se la torre lo prende, la donna nera cattura quella bianca in c1 con scacco. Anche cambiare prima le donne in c1 e dare scacco dopo guadagna un pezzo, ma la forchetta immediata rende di più.",
     "t": "Alla trentesima mossa il Bianco poteva prendere il pedone e5, ma sarebbe finita male. Siamo arrivati qui, con uno scambio in c1. Trova la mossa che vince materiale."
    },
    {
     "l": 2,
     "s": "Cd5",
     "tito": "La mossa coerente",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3q1rk1/1br1bpp1/p1np1n1p/1p2p3/4P3/PPN2N1P/1BP2PP1/R2QRBK1 w - -&quot;,&quot;sol&quot;:[&quot;c3d5&quot;],&quot;si&quot;:&quot;Dopo il cambio il pedone in d5 toglie spazio ai pezzi neri.&quot;,&quot;no&quot;:{&quot;c3b1&quot;:&quot;È la mossa della partita, e lascia al Nero il controllo di d5.&quot;},&quot;altro&quot;:&quot;Qual è la casa davanti al pedone arretrato?&quot;,&quot;id&quot;:&quot;sc50-37&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa davanti al pedone arretrato è il punto chiave. Il cavallo la occupa finché può, e il gioco resta equilibrato.",
     "t": "Siamo alla quindicesima mossa. Unzicker ritirò il cavallo in b1. Trova la mossa che contende al Nero la casa chiave."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Taimanov ha spinto in d5 appena ha potuto.&quot;,0,&quot;Ha aspettato la ventiquattresima mossa, quando tutti i pezzi erano pronti.&quot;],[&quot;Un cavallo che si ritira può costare il controllo di una casa chiave.&quot;,1,&quot;È successo con il cavallo tornato in b1.&quot;],[&quot;Una posizione può essere perduta anche con il materiale quasi pari.&quot;,1,&quot;Se i pezzi non hanno case, il materiale cade dopo.&quot;],[&quot;La donna può essere attiva anche in un angolo.&quot;,1,&quot;In a8 premeva su e4 lungo la grande diagonale.&quot;]],&quot;id&quot;:&quot;sc50-38&quot;}\"></div>",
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
     "s": "e5",
     "tito": "La casa chiave",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/ppp3pp/3pp3/8/2PP4/8/PP3PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;e5&quot;],&quot;si&quot;:&quot;Tutti e due i piani passano da qui.&quot;,&quot;aiuto&quot;:&quot;Trova il pedone arretrato e guarda davanti.&quot;,&quot;id&quot;:&quot;sc50-39&quot;}\"></div>",
     "nr": 1,
     "sv": "È la casa davanti al pedone arretrato e6. Il Bianco vuole occuparla, il Nero vuole spingervi il pedone.",
     "t": "Tocca la casa chiave di questa struttura."
    },
    {
     "l": 2,
     "s": "a3 e f4",
     "tito": "L’alfiere giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/pp3p1p/2pp2p1/8/2P1P3/1P6/P4PPP/2B3K1 w - -&quot;,&quot;sol&quot;:[&quot;a3&quot;,&quot;f4&quot;],&quot;si&quot;:&quot;Sono le due diagonali che portano al pedone.&quot;,&quot;aiuto&quot;:&quot;Cerca le case raggiungibili da c1 e le diagonali che passano per d6.&quot;,&quot;id&quot;:&quot;sc50-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Da a3 l’alfiere guarda b4, c5 e d6. Da f4 guarda e5 e d6. In tutti e due i casi attacca il pedone.",
     "t": "L’alfiere bianco in c1 può arrivare in una mossa su due case da cui attacca d6. Toccale."
    },
    {
     "l": 2,
     "s": "Cxe4 oppure Txe4",
     "tito": "Un appoggio perduto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4r1k1/pp3ppp/3p1n2/8/2P1P3/5P2/PP4PP/4R1K1 w - -&quot;,&quot;prima&quot;:&quot;f3f4&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f6e4&quot;,&quot;e8e4&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;e4&quot;]},&quot;si&quot;:&quot;Le spinte dei vicini lasciano sempre qualcuno indietro.&quot;,&quot;altro&quot;:&quot;Quali case proteggeva il pedone quando era in f3?&quot;,&quot;id&quot;:&quot;sc50-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il pedone in f3 il centro era protetto. In f4 il pedone f non difende più e4, che è attaccato due volte e difeso solo dalla torre in e1. Si può catturare con il cavallo o con la torre.",
     "t": "Il Bianco ha spinto il pedone da f3 in f4. Un altro pedone bianco ha perso il suo sostegno. Catturalo."
    },
    {
     "l": 2,
     "s": "Te5, Te6 oppure Te7",
     "tito": "Il piano del Nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3rr1k1/pp3p1p/2pp1np1/8/2P1P3/1PN2P2/P5PP/3RR1K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e8e7&quot;,&quot;e8e6&quot;,&quot;e8e5&quot;],&quot;no&quot;:{&quot;f6e4&quot;:&quot;Il pedone è difeso dal cavallo, dalla torre e dal pedone f3. Il cavallo va perduto.&quot;,&quot;e8e4&quot;:&quot;Il pedone è difeso, e la torre va perduta.&quot;,&quot;d6d5&quot;:&quot;La spinta è l’altra risorsa del Nero, ma qui il Bianco ha ancora troppi pezzi che guardano d5.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;e4&quot;],&quot;fr&quot;:[[&quot;d8&quot;,&quot;e8&quot;]]},&quot;si&quot;:&quot;Mentre il Bianco difende e4, non può dedicarsi soltanto a d6.&quot;,&quot;altro&quot;:&quot;La torre che si muove deve restare sulla colonna del pedone e4.&quot;,&quot;id&quot;:&quot;sc50-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero non può restare a difendere d6 all’infinito. Una torre sale sulla colonna e, l’altra la raggiungerà in e8, e il pedone e4 sarà sotto pressione. L’attività compensa la debolezza. La spinta in d5 verrà quando sarà preparata.",
     "t": "Il pedone d6 è arretrato, ma aspettare non serve. Il tuo bersaglio è e4. Fai salire la torre sulla colonna e, in modo che l’altra possa mettersi dietro di lei in e8."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Riconoscere una struttura suggerisce il piano.&quot;,1,&quot;Gli stessi scheletri portano agli stessi compiti.&quot;],[&quot;Il pedone arretrato può trovarsi solo sulla colonna d.&quot;,0,&quot;Può nascere su qualunque colonna.&quot;],[&quot;Chi attacca un pedone arretrato vuole impedirgli di avanzare.&quot;,1,&quot;Se avanza, il bersaglio sparisce.&quot;],[&quot;Nella struttura con e6 la casa chiave è d5.&quot;,0,&quot;È e5, la casa davanti al pedone.&quot;]],&quot;id&quot;:&quot;sc50-43&quot;}\"></div>",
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
     "l": 2,
     "s": "4…&nbsp;Cf3",
     "tito": "La donna in ritardo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4r1k1/pp3pbp/2pprnp1/q3n3/2P1P3/2N1B1PP/PP3P2/R2QRB1K w - -&quot;,&quot;gira&quot;:1,&quot;prima&quot;:&quot;d1c2&quot;,&quot;sol&quot;:[&quot;e5f3&quot;],&quot;si&quot;:&quot;Il cavallo scopre anche la colonna e per le torri.&quot;,&quot;altro&quot;:&quot;Un salto di cavallo può attaccare la torre e insieme liberare la colonna e.&quot;,&quot;id&quot;:&quot;sc50-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo attacca la torre in e1. Quando questa si sposta in e2 per restare a difesa, l’altro cavallo cattura in e4.",
     "t": "Il Bianco ha difeso e4 con la donna. Trova la mossa che vince comunque il pedone."
    },
    {
     "l": 3,
     "s": "19…&nbsp;Cf3+",
     "tito": "Scacco di scoperta alla torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/4rpbp/1pp3p1/1p6/4P3/P2r2PP/1P1nRPBK/NR6 w - -&quot;,&quot;gira&quot;:1,&quot;prima&quot;:&quot;b1d1&quot;,&quot;sol&quot;:[&quot;d2f3&quot;],&quot;si&quot;:&quot;Lo scacco obbliga il Bianco a occuparsi del re, e la torre in d1 è perduta.&quot;,&quot;altro&quot;:&quot;Il cavallo può spostarsi con scacco?&quot;,&quot;id&quot;:&quot;sc50-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco e lascia la colonna d. La torre in d3 cattura quella in d1.",
     "t": "Il Bianco inchioda il cavallo in d2 contro la torre. Dimostra che non serve."
    },
    {
     "l": 1,
     "s": "c4 ed e4",
     "tito": "Due bersagli",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1b1r1k1/pp3pbp/2pp1np1/q3n3/2PNP3/2N1B1PP/PP3PB1/R2QR1K1 w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c4&quot;,&quot;e4&quot;],&quot;si&quot;:&quot;Mentre il Bianco li difende, nessuno attacca d6.&quot;,&quot;aiuto&quot;:&quot;Sono i due pedoni centrali più avanzati.&quot;,&quot;id&quot;:&quot;sc50-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in e5 attacca c4, la torre e il cavallo f6 guardano e4. Il Bianco deve difenderli entrambi.",
     "t": "Tocca i due pedoni bianchi su cui il Nero concentra il gioco."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Con un pedone arretrato si può solo difendersi.&quot;,0,&quot;Il Nero ha attaccato c4 ed e4 fin dall’inizio.&quot;],[&quot;Il Nero si è liberato del pedone d6 con un cambio.&quot;,1,&quot;Il pedone bianco in c5 è stato catturato proprio da d6.&quot;],[&quot;Attaccare due pedoni a turno mette in difficoltà i difensori.&quot;,1,&quot;L’alfiere non poteva stare insieme in f1 e in g2.&quot;],[&quot;Un cavallo sul bordo ha molte ritirate.&quot;,0,&quot;Vicino al bordo ha poche case, e i pezzi avversari le controllano facilmente.&quot;]],&quot;id&quot;:&quot;sc50-47&quot;}\"></div>",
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
     "s": "3.&nbsp;e5",
     "tito": "Il pedone inchiodato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1r4k1/2q2pp1/p2p3p/2pR3P/1pP1P3/1P3P2/P2Q2P1/6K1 b - -&quot;,&quot;prima&quot;:&quot;b8d8&quot;,&quot;sol&quot;:[&quot;e4e5&quot;],&quot;si&quot;:&quot;Il pedone d6 ha tre attaccanti e la torre in d8 è esposta.&quot;,&quot;altro&quot;:&quot;Quale pedone bianco può attaccare d6?&quot;,&quot;id&quot;:&quot;sc50-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Se il pedone prende in e5, la torre in d5 cattura quella in d8 oppure il pedone c5. Se non prende, il Bianco cattura in d6.",
     "t": "La torre nera difende d6 da dietro. Attacca il pedone con un altro pedone."
    },
    {
     "l": 2,
     "s": "5.&nbsp;Dxd8+",
     "tito": "La cattura che costa la torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3R2k1/2q2pp1/pr5p/2p1p2P/1pP5/1P3P2/P2Q2P1/6K1 b - -&quot;,&quot;prima&quot;:&quot;c7d8&quot;,&quot;sol&quot;:[&quot;d2d8&quot;],&quot;si&quot;:&quot;Dopo lo scacco cade anche la torre in b6.&quot;,&quot;altro&quot;:&quot;La colonna d è ancora tua.&quot;,&quot;id&quot;:&quot;sc50-49&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna riprende con scacco. Subito dopo prenderà anche la torre in b6, che nessuno difende.",
     "t": "Il Nero ha preso la torre in d8. Continua."
    },
    {
     "l": 2,
     "s": "8.&nbsp;Dxh5",
     "tito": "L’alfiere inchiodato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r1r1k/ppp3pp/2n1P3/2Q2b1q/4RB2/6P1/PP3PBP/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;f5e4&quot;,&quot;sol&quot;:[&quot;c5h5&quot;],&quot;si&quot;:&quot;Una donna per una torre.&quot;,&quot;altro&quot;:&quot;Che cosa c’era fra le due donne, sulla quinta traversa?&quot;,&quot;id&quot;:&quot;sc50-50&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in f5 riparava la donna in h5 lungo la quinta traversa. Prendendo la torre l’ha scoperta.",
     "t": "Il Nero ha preso la torre in e4 con l’alfiere. Rispondi."
    },
    {
     "l": 2,
     "s": "44.&nbsp;Cxe6+ Rb5 45.&nbsp;Cxf4",
     "tito": "Forchetta in e6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3N4/5R2/1n2p3/1pkpPp2/5r1p/7P/6PK/8 b - -&quot;,&quot;prima&quot;:&quot;b5b4&quot;,&quot;linea&quot;:[&quot;d8e6&quot;,&quot;c5b5&quot;,&quot;e6f4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc50-51&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone e6 è arretrato, con il vicino in f5 e il pedone bianco in e5 davanti. Il cavallo lo cattura, dà scacco al re in c5 e attacca la torre in f4.",
     "t": "Tocca al Bianco. Il pedone arretrato è su una casa da cui il cavallo attacca due pezzi. Vinci la torre.",
     "tag": "Lichess sCikB"
    },
    {
     "l": 1,
     "s": "Txd6",
     "tito": "Nel finale attacca anche il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/1r2k1p1/R2p1p1p/2pKp3/2P1P3/5P1P/6P1/8 w - -&quot;,&quot;sol&quot;:[&quot;a6d6&quot;],&quot;no&quot;:{&quot;a6a7&quot;:&quot;Il cambio delle torri lascerebbe al Nero il pedone. Si può prenderlo subito.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;d5&quot;,&quot;d6&quot;]]},&quot;si&quot;:&quot;Il re protegge la torre in d6, e il re nero non può riprendere.&quot;,&quot;altro&quot;:&quot;Quali pezzi bianchi vedono la casa d6?&quot;,&quot;id&quot;:&quot;sc50-52&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re e la torre bianchi attaccano d6, e solo il re nero lo difende. Con molti pezzi sulla scacchiera il re bianco non potrebbe stare in d5, e il Nero avrebbe minacce proprie. Con pochi pezzi mancano sia i difensori sia il controgioco.",
     "t": "Restano una torre per parte e i pedoni. Il pedone d6 è arretrato, e a difenderlo c’è soltanto il re. Conta gli attaccanti e raccogli il frutto."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone arretrato può servire da esca mentre si attacca il re.&quot;,1,&quot;Nel primo esempio la torre che lo difendeva ha lasciato l’ottava traversa.&quot;],[&quot;Una spinta liberatrice è sempre buona, in qualunque momento.&quot;,0,&quot;Nel secondo esempio è costata un pedone e ha dato al Bianco un passato.&quot;],[&quot;Una casa forte si può occupare anche con un sacrificio temporaneo.&quot;,1,&quot;Il cavallo in e5 si poteva prendere, ma il Bianco recuperava il pezzo.&quot;],[&quot;Chi ha un pedone arretrato deve cercare di cambiare i pezzi pesanti.&quot;,0,&quot;Di solito gli conviene conservare i pezzi attivi.&quot;]],&quot;id&quot;:&quot;sc50-53&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc50.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Posizioni di partite giocate su Lichess. In ciascuna la mossa giusta cattura un pedone arretrato oppure sfrutta la casa che ha davanti.",
    "es": [
     {
      "l": 1,
      "s": "22.&nbsp;exd5 Axd5 23.&nbsp;Txd5",
      "tito": "Il cavallo non può restare",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r4k1/p1q1bppp/2rpb3/2nnp3/2N1P3/P3BP2/1PB1Q1PP/1R1R2K1 w - -&quot;,&quot;linea&quot;:[&quot;e4d5&quot;,&quot;e6d5&quot;,&quot;d1d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Si cattura per primo con il pezzo che vale meno.&quot;,&quot;id&quot;:&quot;sc50-54&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone e4 e la torre in d1 attaccano d5, il Nero la difende solo con l’alfiere. Il pedone prende il cavallo, l’alfiere riprende e la torre prende l’alfiere. Se comincia la torre, il Bianco perde materiale.",
      "t": "Tocca al Bianco. Il Nero ha un cavallo in d5, davanti al suo pedone arretrato. Vinci materiale.",
      "tag": "Lichess 04jgc"
     },
     {
      "l": 1,
      "s": "17.&nbsp;Cxd6+ Rf8 18.&nbsp;Cxc4",
      "tito": "Scacco e donna",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/1p4pp/p2p1b2/3NpN2/2q1PP2/8/PPP3PP/3R1RK1 w kq -&quot;,&quot;linea&quot;:[&quot;f5d6&quot;,&quot;e8f8&quot;,&quot;d6c4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Una forchetta nella casa del pedone arretrato.&quot;,&quot;id&quot;:&quot;sc50-55&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo cattura in d6 con scacco e attacca anche la donna in c4. Il re deve muoversi e la donna cade.",
      "t": "Tocca al Bianco. Il pedone d6 è arretrato e indifeso. Vinci la donna.",
      "tag": "Lichess npSG6"
     },
     {
      "l": 1,
      "s": "21.&nbsp;Cd5+ Dxd5 22.&nbsp;exd5",
      "tito": "Un salto davanti al pedone",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2b2b1r/p1k5/2np2Qp/q3p3/4P3/2N5/P1rB1PPP/R3K2R w KQ -&quot;,&quot;linea&quot;:[&quot;c3d5&quot;,&quot;a5d5&quot;,&quot;e4d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Una casa che nessun pedone controlla è un ottimo trampolino.&quot;,&quot;id&quot;:&quot;sc50-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo dà scacco da d5 e scopre l’alfiere in d2, che attacca la donna in a5. Il Nero può solo dare la donna per il cavallo.",
      "t": "Tocca al Bianco. La casa d5 è libera. Usala per vincere la donna.",
      "tag": "Lichess SJtDO"
     },
     {
      "l": 2,
      "s": "21…&nbsp;Ad4 22.&nbsp;Dxd4 cxd4",
      "tito": "Una casa per l’alfiere",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r2/pp1q1pbk/3p2pp/2pP4/1n2PR2/P1NPQ1P1/1P4BP/1R4K1 b - -&quot;,&quot;linea&quot;:[&quot;g7d4&quot;,&quot;e3d4&quot;,&quot;c5d4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La casa d4 era sguarnita per sempre.&quot;,&quot;id&quot;:&quot;sc50-57&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere in d4 è protetto dal pedone c5 e nessun pedone bianco può scacciarlo. La donna in e3 è inchiodata al re, quindi il Bianco può solo cambiarla con l’alfiere.",
      "t": "Tocca al Nero. Il pedone d3 è arretrato. Occupa la casa davanti a lui e vinci la donna.",
      "tag": "Lichess RUuAd"
     },
     {
      "l": 2,
      "s": "32…&nbsp;Axd4+ 33.&nbsp;Rg2 Axa1",
      "tito": "Uno scacco e una torre",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r4k1/5p1p/1P2pbp1/N1Pb4/q2P4/3Q1PP1/7P/R4RK1 b - -&quot;,&quot;linea&quot;:[&quot;f6d4&quot;,&quot;g1g2&quot;,&quot;d4a1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere in d4 attacca re e torre.&quot;,&quot;id&quot;:&quot;sc50-58&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere prende con scacco e attacca anche la torre in a1. Se la donna lo cattura, la donna nera riprende. Prendere con la donna porterebbe solo al cambio delle donne.",
      "t": "Tocca al Nero. Il pedone d4 è attaccato due volte. Scegli bene con che cosa prenderlo.",
      "tag": "Lichess t75zD"
     },
     {
      "l": 2,
      "s": "21…&nbsp;Dxd4+ 22.&nbsp;Af2 Dxd3",
      "tito": "Un pedone poco difeso",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3k1/1b1n2pp/pp2p3/3pP2Q/Pq1P4/3B2B1/1P4PP/R5K1 b - -&quot;,&quot;linea&quot;:[&quot;b4d4&quot;,&quot;g3f2&quot;,&quot;d4d3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Scacco al re e attacco all’alfiere nella stessa mossa.&quot;,&quot;id&quot;:&quot;sc50-59&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna prende in d4 con scacco e attacca l’alfiere in d3. Il Bianco para lo scacco e l’alfiere cade.",
      "t": "Tocca al Nero. Cattura il pedone arretrato e guadagna un pezzo.",
      "tag": "Lichess mlO3G"
     },
     {
      "l": 3,
      "s": "19.&nbsp;Txd7 Dxd7 20.&nbsp;Axe6+",
      "tito": "Il pedone che regge tutto",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/pb1pq2p/2p1p1p1/2P1b1p1/2B5/2N4Q/PP3PPP/2KR3R w - -&quot;,&quot;linea&quot;:[&quot;d1d7&quot;,&quot;e7d7&quot;,&quot;c4e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Tolto il pedone arretrato, cade anche e6.&quot;,&quot;id&quot;:&quot;sc50-60&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre cattura in d7 e attacca la donna. Se la donna riprende, l’alfiere entra in e6 con scacco e la attacca. Se prende in e6, la prende la donna bianca. In ogni caso la donna nera va perduta per torre e alfiere.",
      "t": "Tocca al Bianco. Il pedone d7 difende e6 e ripara la donna. Vinci materiale.",
      "tag": "Lichess YiwUJ"
     },
     {
      "l": 3,
      "s": "21…&nbsp;Cxd4 22.&nbsp;Cxd4 Dxe5+",
      "tito": "La base della catena",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rq3rk1/5ppp/P1b1p3/2NpPn2/1p1P4/1QnB1N2/5PPP/R3K2R b KQ -&quot;,&quot;linea&quot;:[&quot;f5d4&quot;,&quot;f3d4&quot;,&quot;b8e5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Colpita la base, cade tutta la catena.&quot;,&quot;id&quot;:&quot;sc50-61&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo prende in d4 e attacca la donna in b3. Se il cavallo f3 riprende, e5 resta senza difesa e la donna lo cattura con scacco, attaccando il cavallo in d4.",
      "t": "Tocca al Nero. Il pedone arretrato d4 sostiene e5. Fai crollare il centro.",
      "tag": "Lichess eruRl"
     },
     {
      "l": 3,
      "s": "35.&nbsp;Dxf7+ Axf7 36.&nbsp;Txf7#",
      "tito": "L’ultimo riparo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3q3r/p3kp2/2nNp1b1/4P3/3P2Pr/2P1PQ2/P4RK1/8 w - -&quot;,&quot;linea&quot;:[&quot;f3f7&quot;,&quot;g6f7&quot;,&quot;f2f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone f7 era l’unico riparo sulla colonna f.&quot;,&quot;id&quot;:&quot;sc50-62&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna si sacrifica sul pedone arretrato f7. L’alfiere deve prenderla, la torre riprende e dà matto. Il cavallo in d6 controlla e8 e sostiene la torre.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess 62Wx0"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: il pedone arretrato",
  "gruppi": [
   {
    "istr": "I problemi vanno dal più facile al più difficile. La prima mossa cattura quasi sempre un pedone arretrato. In due casi occupa la casa davanti.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;Q7/7k/pp5p/2p1p1p1/P1P1P1PK/1P2q2P/8/8 w - -&quot;,&quot;prima&quot;:&quot;h4h5&quot;,&quot;linea&quot;:[&quot;e3h3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone h3 è arretrato, con il compagno già in g4. La donna lo cattura e dà matto.&quot;,&quot;id&quot;:&quot;li-x9b9b&quot;,&quot;tit&quot;:&quot;Lichess x9b9b · difficoltà 548&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5k2/2R3p1/4PpKp/7P/5rP1/8/8 w - -&quot;,&quot;prima&quot;:&quot;c6g6&quot;,&quot;linea&quot;:[&quot;f3g3&quot;,&quot;g5f4&quot;,&quot;g3g6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre prende il pedone arretrato g3 con scacco e subito dopo quella in g6, che il re non può più difendere.&quot;,&quot;id&quot;:&quot;li-0BtUA&quot;,&quot;tit&quot;:&quot;Lichess 0BtUA · difficoltà 603&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r1k/5p1p/5p2/p3pP2/2r1Q2B/8/P6P/5R1K b - -&quot;,&quot;prima&quot;:&quot;c4e4&quot;,&quot;linea&quot;:[&quot;h4f6&quot;,&quot;h8g8&quot;,&quot;f1g1&quot;,&quot;e4g4&quot;,&quot;g1g4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere cattura in f6 con scacco e apre la strada al matto lungo la colonna g.&quot;,&quot;id&quot;:&quot;li-5IAcF&quot;,&quot;tit&quot;:&quot;Lichess 5IAcF · difficoltà 678&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr1b1r/1pp3p1/p1p2p2/4p1Pb/4P3/2NP1P2/PPPN1Q2/R4RKq w - -&quot;,&quot;prima&quot;:&quot;g1h1&quot;,&quot;linea&quot;:[&quot;h5f3&quot;,&quot;h1g1&quot;,&quot;h8h1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La cattura in f3 apre la colonna alla torre, che dà matto in h1.&quot;,&quot;id&quot;:&quot;li-PAUJj&quot;,&quot;tit&quot;:&quot;Lichess PAUJj · difficoltà 792&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3q1n1k/7p/1p2p3/p2p4/3P1B2/1P1K1P2/P1r5/6RR b - -&quot;,&quot;prima&quot;:&quot;c2a2&quot;,&quot;linea&quot;:[&quot;f4e5&quot;,&quot;d8f6&quot;,&quot;e5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere si piazza in e5, la casa davanti al pedone arretrato e6, da cui nessun pedone può scacciarlo.&quot;,&quot;id&quot;:&quot;li-KLyou&quot;,&quot;tit&quot;:&quot;Lichess KLyou · difficoltà 831&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1n4r1/ppq1b3/4pkpr/2ppNp1B/3P1P2/1PP1P3/P1Q3RP/6RK b - -&quot;,&quot;prima&quot;:&quot;h6h5&quot;,&quot;linea&quot;:[&quot;g2g6&quot;,&quot;g8g6&quot;,&quot;g1g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre cattura il pedone arretrato g6 e la seconda completa il matto.&quot;,&quot;id&quot;:&quot;li-bfWB9&quot;,&quot;tit&quot;:&quot;Lichess bfWB9 · difficoltà 854&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p2/7k/3n1p2/1p2pP1P/1P2P1P1/2K1B3/8 w - -&quot;,&quot;prima&quot;:&quot;e2c4&quot;,&quot;linea&quot;:[&quot;d5e3&quot;,&quot;c2d2&quot;,&quot;e3c4&quot;,&quot;b3c4&quot;,&quot;b4b3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo prende in e3 con scacco, poi l’alfiere in c4. I pedoni neri fanno il resto.&quot;,&quot;id&quot;:&quot;li-wogiR&quot;,&quot;tit&quot;:&quot;Lichess wogiR · difficoltà 925&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/p4pp1/1p6/2r3p1/2P1R1P1/PPBn1P2/6KP/1R6 w - -&quot;,&quot;prima&quot;:&quot;b1d1&quot;,&quot;linea&quot;:[&quot;d3f4&quot;,&quot;e4f4&quot;,&quot;d8d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo dà scacco dalla casa davanti al pedone arretrato f3 e scopre la torre in d8.&quot;,&quot;id&quot;:&quot;li-NCYCc&quot;,&quot;tit&quot;:&quot;Lichess NCYCc · difficoltà 975&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3R1q1k/5p2/1pB2P1p/r4bpQ/p7/2P4P/2P3P1/7K b - -&quot;,&quot;prima&quot;:&quot;f8d8&quot;,&quot;linea&quot;:[&quot;h5h6&quot;,&quot;f5h7&quot;,&quot;h6g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna cattura in h6 con scacco e poi dà matto in g7, sostenuta dal pedone f6.&quot;,&quot;id&quot;:&quot;li-9jsQe&quot;,&quot;tit&quot;:&quot;Lichess 9jsQe · difficoltà 1051&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3k2p1/4N1P1/5P2/6Kp/4n3/8 w - -&quot;,&quot;prima&quot;:&quot;g3h3&quot;,&quot;linea&quot;:[&quot;e2f4&quot;,&quot;h3h4&quot;,&quot;d6e5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo prende il pedone arretrato f4 con scacco, poi il re prende il cavallo in e5.&quot;,&quot;id&quot;:&quot;li-be9jb&quot;,&quot;tit&quot;:&quot;Lichess be9jb · difficoltà 1124&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1r1k1/pp3pp1/2p4p/3p3q/3P1Pn1/P1NBP1K1/1PQ1N1P1/R4R2 w - -&quot;,&quot;prima&quot;:&quot;f1h1&quot;,&quot;linea&quot;:[&quot;e8e3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone e3, arretrato fra d4 e f4, cade e il re non ha più case.&quot;,&quot;id&quot;:&quot;li-L9Wr8&quot;,&quot;tit&quot;:&quot;Lichess L9Wr8 · difficoltà 1187&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1q4r1/3nk2p/p1Q1N3/2bP1p2/4p2P/2N3P1/PPP5/R1B2RK1 w - -&quot;,&quot;prima&quot;:&quot;e6c5&quot;,&quot;linea&quot;:[&quot;b8g3&quot;,&quot;g1h1&quot;,&quot;g3h4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone g3 era l’unico scudo del re. La donna lo prende con scacco e poi dà matto.&quot;,&quot;id&quot;:&quot;li-o423j&quot;,&quot;tit&quot;:&quot;Lichess o423j · difficoltà 1244&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4kn1Q/1p6/1q1bp1R1/p2pPpP1/P2P1P2/8/1r1R4/6K1 b - -&quot;,&quot;prima&quot;:&quot;b2d2&quot;,&quot;linea&quot;:[&quot;g6e6&quot;,&quot;e8d7&quot;,&quot;e6d6&quot;,&quot;b6d6&quot;,&quot;e5d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre cattura il pedone arretrato e6 con scacco e il Nero non può tenere insieme i suoi pezzi.&quot;,&quot;id&quot;:&quot;li-hhYPI&quot;,&quot;tit&quot;:&quot;Lichess hhYPI · difficoltà 1335&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qr1k1/ppp2pbp/3p1np1/3P4/3BP1b1/2N2P2/PPPQ3P/R3KB1R w KQ -&quot;,&quot;prima&quot;:&quot;f3g4&quot;,&quot;linea&quot;:[&quot;f6e4&quot;,&quot;c3e4&quot;,&quot;e8e4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone e4 è arretrato e difeso da un cavallo solo. Dopo la ripresa la torre cattura con scacco.&quot;,&quot;id&quot;:&quot;li-A7lgE&quot;,&quot;tit&quot;:&quot;Lichess A7lgE · difficoltà 1420&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr1r2/1p2b1p1/2R4p/1Q1pq2P/1P6/4P1P1/3N2K1/R7 b - -&quot;,&quot;prima&quot;:&quot;b7c6&quot;,&quot;linea&quot;:[&quot;b5c6&quot;,&quot;e5c7&quot;,&quot;a1a8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna prende il pedone arretrato c6 con scacco e la torre conclude in a8.&quot;,&quot;id&quot;:&quot;li-G738u&quot;,&quot;tit&quot;:&quot;Lichess G738u · difficoltà 1593&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k4r/1pN1r3/3p2np/2P1p1p1/4P3/5P2/P5PP/1R3R1K b - -&quot;,&quot;prima&quot;:&quot;c8c7&quot;,&quot;linea&quot;:[&quot;c5d6&quot;,&quot;c7d6&quot;,&quot;b1b6&quot;,&quot;d6c5&quot;,&quot;b6g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La cattura in d6 attira il re. Lo scacco di torre lo allontana e il cavallo in g6 è perduto.&quot;,&quot;id&quot;:&quot;li-LmweK&quot;,&quot;tit&quot;:&quot;Lichess LmweK · difficoltà 1761&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r2/1pp1qpk1/p2p1Rp1/3Pr2p/2P1PQ2/2N3P1/PP4KP/5R2 w - -&quot;,&quot;prima&quot;:&quot;c3e2&quot;,&quot;linea&quot;:[&quot;e5e4&quot;,&quot;f6e6&quot;,&quot;e4e2&quot;,&quot;e6e2&quot;,&quot;e7e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre cattura il pedone arretrato e4 e attacca la donna. Se la torre bianca entra in e6, il Nero prende in e2 con scacco.&quot;,&quot;id&quot;:&quot;li-gW68x&quot;,&quot;tit&quot;:&quot;Lichess gW68x · difficoltà 1877&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6rr/R2k4/3p1p2/1P2p3/4Pp2/3R1P1p/2P4K/2B2b2 b - -&quot;,&quot;prima&quot;:&quot;d7e6&quot;,&quot;linea&quot;:[&quot;d3d6&quot;,&quot;e6d6&quot;,&quot;c1a3&quot;,&quot;d6e6&quot;,&quot;a7e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre si sacrifica sul pedone arretrato d6 per portare il re allo scoperto.&quot;,&quot;id&quot;:&quot;li-XZvOK&quot;,&quot;tit&quot;:&quot;Lichess XZvOK · difficoltà 1913&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k4r/3rRp2/pPp3p1/3p4/3P1B1p/6Pq/P1Q2P2/6K1 b - -&quot;,&quot;prima&quot;:&quot;h4g3&quot;,&quot;linea&quot;:[&quot;c2c6&quot;,&quot;c8d8&quot;,&quot;e7d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna cattura in c6 con scacco, poi la torre prende in d7.&quot;,&quot;id&quot;:&quot;li-AsYjK&quot;,&quot;tit&quot;:&quot;Lichess AsYjK · difficoltà 1976&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kn4/p5p1/1p2pr1q/3r1pN1/2pP4/2P2Q2/PP6/1K2R1R1 b - -&quot;,&quot;prima&quot;:&quot;d8f7&quot;,&quot;linea&quot;:[&quot;g5e6&quot;,&quot;f6e6&quot;,&quot;f3d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo prende il pedone arretrato e6. Se la torre riprende, la torre in d5 resta senza difesa.&quot;,&quot;id&quot;:&quot;li-S25A1&quot;,&quot;tit&quot;:&quot;Lichess S25A1 · difficoltà 2070&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Cerca il pedone avversario rimasto dietro ai compagni e chiediti chi lo difende davvero.&quot;},&quot;id&quot;:&quot;sc50-63&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
