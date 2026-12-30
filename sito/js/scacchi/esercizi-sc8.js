/* SCACCHI, CAPITOLO 8 — testi originali. File generato da SCACCHI/generatori/cap08.py: non modificare a mano. */
LIBRO.capitoli.sc8.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "c1",
     "tito": "Chi è rimasto indietro?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r2q1rk1/pb1nbppp/1p2pn2/2pp4/3P4/2PBPN2/PP1N1PPP/R1BQ1RK1 w - -&quot;,&quot;sol&quot;:[&quot;c1&quot;],&quot;si&quot;:&quot;L’alfiere in c1. Liberarlo è un buon obiettivo per le prossime mosse.&quot;,&quot;aiuto&quot;:&quot;I pezzi leggeri sono cavalli e alfieri. Cerca quello ancora sulla casa di partenza.&quot;,&quot;id&quot;:&quot;sc8-1&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in f1, il cavallo in f3, l’altro cavallo in d2 e l’alfiere in d3 si sono già mossi. L’alfiere in c1 è chiuso dal cavallo in d2 e dal pedone in b2.",
     "t": "Il Bianco ha quasi finito lo sviluppo. Quale pezzo leggero non è ancora in gioco? Tocca la sua casa."
    },
    {
     "l": 1,
     "s": "1.&nbsp;Tac1 oppure Tfc1",
     "tito": "Una mossa con una ragione",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r4rk1/pp3ppp/2n1pn2/3p4/3P4/2N1PN2/PP3PPP/R4RK1 w - -&quot;,&quot;sol&quot;:[&quot;a1c1&quot;,&quot;f1c1&quot;],&quot;si&quot;:&quot;La torre arriva sull’unica colonna aperta.&quot;,&quot;no&quot;:{&quot;h2h4&quot;:&quot;Il pedone avanza senza uno scopo e indebolisce il tuo re.&quot;,&quot;g1h1&quot;:&quot;Il re si sposta senza motivo e l’avversario guadagna un tempo.&quot;,&quot;f3h4&quot;:&quot;Sul bordo il cavallo è meno attivo.&quot;},&quot;altro&quot;:&quot;Cerca la colonna in cui non ci sono più pedoni e portaci una torre.&quot;,&quot;id&quot;:&quot;sc8-2&quot;}\"></div>",
     "nr": 1,
     "sv": "La colonna c non ha più pedoni. In c1 una torre la controlla tutta, mentre in a1 e in f1 le torri sono chiuse dai propri pedoni. Mosse come h4 o Rh1 non hanno uno scopo riconoscibile.",
     "t": "Le torri bianche non lavorano. Gioca una mossa che faccia parte di un piano chiaro, occupare l’unica colonna senza pedoni."
    },
    {
     "l": 1,
     "s": "Il cavallo in d5",
     "tito": "Un obiettivo parziale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;8/p4ppp/1p1p4/4p3/2P1P3/8/PP3PPP/8 w - -&quot;,&quot;pezzo&quot;:&quot;wN&quot;,&quot;sol&quot;:[&quot;d5&quot;],&quot;si&quot;:&quot;Da d5 nessun pedone può cacciarlo, e due pedoni bianchi lo sostengono. Un obiettivo così è preciso, e si può controllare se è stato raggiunto.&quot;,&quot;no&quot;:{&quot;c5&quot;:&quot;Qui due pedoni neri possono catturarlo.&quot;,&quot;a5&quot;:&quot;Qui lo cattura il pedone in b6.&quot;,&quot;b5&quot;:&quot;Il pedone in a7 può attaccarlo da a6.&quot;,&quot;f5&quot;:&quot;Il pedone in g7 può attaccarlo da g6.&quot;,&quot;g5&quot;:&quot;Un pedone nero può attaccarlo da h6 o da f6.&quot;,&quot;h5&quot;:&quot;Il pedone in g7 può attaccarlo da g6.&quot;},&quot;altro&quot;:&quot;Deve essere una casa della quinta traversa.&quot;,&quot;id&quot;:&quot;sc8-3&quot;}\"></div>",
     "nr": 1,
     "sv": "In d5 nessun pedone nero può attaccare il cavallo. Il Nero non ha più il pedone c, e quello della colonna e ha già superato la sesta traversa. In c5 lo catturerebbe un pedone, in b5, f5 e g5 lo caccerebbe con una spinta.",
     "t": "Un buon obiettivo parziale è portare un cavallo dove non può essere cacciato. Metti il cavallo bianco nella casa della quinta traversa che nessun pedone nero potrà mai attaccare."
    },
    {
     "l": 2,
     "s": "32.&nbsp;Ae5 f6 33.&nbsp;Dxg6+",
     "tito": "Una mossa tranquilla",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2rk1/5p2/1q2p1bQ/3p4/3P1B2/2p1P2P/5PP1/R5K1 b - -&quot;,&quot;prima&quot;:&quot;b6d8&quot;,&quot;linea&quot;:[&quot;f4e5&quot;,&quot;f7f6&quot;,&quot;h6g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;La donna in h6 è già vicina al re. Quale pezzo può sostenerla in g7?&quot;,&quot;id&quot;:&quot;sc8-4&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere va sulla diagonale a1–h8 e minaccia Dg7 matto. Il Nero può parare solo spingendo il pedone f, ma così l’alfiere in g6 resta senza difesa e la donna lo cattura con scacco. La prima mossa non dà scacco e non cattura nulla, eppure decide la partita.",
     "t": "Il Nero ha appena mosso. Porta un altro pezzo contro il re nero e poi raccogli il frutto.",
     "tag": "Lichess ZjDHp"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un piano ha senso solo se porta allo scaccomatto.&quot;,0,&quot;Molto più spesso l’obiettivo è un piccolo vantaggio.&quot;],[&quot;Se non si vedono bersagli, conviene migliorare il pezzo meno attivo.&quot;,1,&quot;È la terza delle domande da farsi prima di muovere.&quot;],[&quot;Una minaccia è sempre una buona mossa.&quot;,0,&quot;Se l’avversario la para con una mossa utile, si è perso tempo.&quot;],[&quot;La prima cosa da chiedersi è che cosa vuole l’avversario.&quot;,1,&quot;Un piano bellissimo non serve se si trascura una minaccia.&quot;]],&quot;id&quot;:&quot;sc8-5&quot;}\"></div>",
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
     "s": "c3, d4, e5",
     "tito": "La catena bianca",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/pp3ppp/4p3/3pP3/3P4/1PP3P1/P6P/8 w - -&quot;,&quot;sol&quot;:[&quot;c3&quot;,&quot;d4&quot;,&quot;e5&quot;],&quot;si&quot;:&quot;Ognuno protegge quello che gli sta davanti in diagonale.&quot;,&quot;aiuto&quot;:&quot;Parti dal pedone bianco più avanzato e scendi in diagonale.&quot;,&quot;id&quot;:&quot;sc8-6&quot;}\"></div>",
     "nr": 1,
     "t": "Tocca i tre pedoni bianchi che formano la catena più avanzata verso il re nero."
    },
    {
     "l": 1,
     "s": "f7",
     "tito": "Alla base",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq - 0 4&quot;,&quot;sol&quot;:[&quot;f7&quot;],&quot;si&quot;:&quot;Da f7 dipende e6, da e6 dipende d5.&quot;,&quot;aiuto&quot;:&quot;Segui la catena all’indietro, dal pedone più avanzato a quello più arretrato.&quot;,&quot;id&quot;:&quot;sc8-7&quot;}\"></div>",
     "nr": 1,
     "sv": "La catena nera è formata da d5, e6 e f7. Il pedone in f7 è il più arretrato e sostiene tutti gli altri.",
     "t": "Tocca la base della catena nera."
    },
    {
     "l": 1,
     "s": "c5",
     "tito": "Colpire la catena",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3&quot;,&quot;sol&quot;:[&quot;c7c5&quot;],&quot;si&quot;:&quot;Il pedone in d4 sostiene quello in e5. Attaccandolo, il Nero mette in discussione tutto il centro bianco.&quot;,&quot;altro&quot;:&quot;La base è il pedone in d4. Quale pedone nero può attaccarlo?&quot;,&quot;id&quot;:&quot;sc8-8&quot;}\"></div>",
     "nr": 1,
     "t": "Il Bianco ha appena spinto in e5. Attacca con un pedone la base della catena bianca."
    },
    {
     "l": 2,
     "s": "c5",
     "tito": "Una catena rovesciata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1rk1/ppp1npbp/3p1np1/3Pp3/1PP1P3/2N2N2/P3BPPP/R1BQ1RK1 w - -&quot;,&quot;sol&quot;:[&quot;c4c5&quot;],&quot;si&quot;:&quot;La catena e4–d5 indica il lato di donna, e la spinta in c5 colpisce la base d6.&quot;,&quot;no&quot;:{&quot;b4b5&quot;:&quot;Guadagna spazio dal lato giusto, ma non attacca il pedone in d6.&quot;},&quot;altro&quot;:&quot;La catena nera è formata da d6 ed e5. Quale pedone bianco può attaccare d6?&quot;,&quot;id&quot;:&quot;sc8-9&quot;}\"></div>",
     "nr": 1,
     "sv": "La catena bianca va da e4 a d5 e punta verso c6 e b7, cioè verso il lato di donna. Lì il Bianco ha più spazio. La spinta in c5 attacca d6, il pedone che sostiene la catena nera. Quella nera, da d6 a e5, punta invece verso il lato di re.",
     "t": "Guarda le due catene al centro. Tocca al Bianco. Attacca con un pedone la base della catena nera, dal lato in cui il Bianco ha più spazio."
    },
    {
     "l": 2,
     "s": "f5",
     "tito": "E il Nero?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bq1rk1/pppnnpbp/3p2p1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 b - -&quot;,&quot;sol&quot;:[&quot;f7f5&quot;],&quot;si&quot;:&quot;È la spinta che indica la catena nera d6–e5.&quot;,&quot;no&quot;:{&quot;c7c6&quot;:&quot;Questa mossa attacca d5, che è protetto due volte dai pedoni. Conviene colpire più indietro.&quot;},&quot;altro&quot;:&quot;Serve una mossa di pedone che attacchi e4.&quot;,&quot;id&quot;:&quot;sc8-10&quot;}\"></div>",
     "nr": 1,
     "sv": "La catena bianca ha in e4 il pedone che sostiene d5. La spinta in f5 lo attacca e guadagna spazio dal lato in cui il Nero è più forte, quello di re.",
     "t": "Stessa posizione, ma tocca al Nero. Attacca con un pedone il pedone e4, che sostiene la catena bianca."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;In una catena ogni pedone protegge quello davanti.&quot;,1,&quot;È la definizione.&quot;],[&quot;Il punto migliore da attaccare è il pedone più avanzato.&quot;,0,&quot;È protetto da un altro pedone. Il punto fragile è la base.&quot;],[&quot;Di regola si attacca dal lato in cui si ha più spazio.&quot;,1,&quot;I pezzi vi si muovono più liberamente.&quot;],[&quot;Due pedoni affiancati sulla stessa traversa formano una catena.&quot;,0,&quot;Devono essere disposti in diagonale, in modo che uno protegga l’altro.&quot;]],&quot;id&quot;:&quot;sc8-11&quot;}\"></div>",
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
     "s": "d6, e7, g7, h6",
     "tito": "Le case del cavallo in f5",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r4rk1/1q1bbppp/2n5/p2pPN2/1ppP4/2P5/PPB3PP/R1BQ1RK1 b - - 0 4&quot;,&quot;sol&quot;:[&quot;d6&quot;,&quot;e7&quot;,&quot;g7&quot;,&quot;h6&quot;],&quot;si&quot;:&quot;Due di queste case, g7 e h6, sono accanto al re.&quot;,&quot;aiuto&quot;:&quot;Il cavallo si muove a L. Conta solo le case dalla quinta all’ottava traversa.&quot;,&quot;id&quot;:&quot;sc8-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in f5 raggiunge otto case, quattro delle quali sono nel campo nero.",
     "t": "È la posizione dell’attacco spiegato nel paragrafo, dopo Cxf5. Tocca le quattro case del campo nero, cioè dalla quinta traversa in su, controllate da questo cavallo."
    },
    {
     "l": 2,
     "s": "11.&nbsp;Dh5+ Rg8 12.&nbsp;Dh8#",
     "tito": "Se il Nero difende con l’alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3rb2/1q1b1Npk/2n5/p2pP3/1ppP2Q1/2P5/PP4PP/R1B2RK1 w - - 0 9&quot;,&quot;sol&quot;:[&quot;g4h5&quot;,&quot;g4h4&quot;],&quot;si&quot;:&quot;Se il re torna in g8, la donna dà matto in h8, dove la protegge il cavallo in f7.&quot;,&quot;no&quot;:{&quot;f7g5&quot;:&quot;È uno scacco, ma il re torna in g8 e il matto non arriva subito.&quot;},&quot;altro&quot;:&quot;Il cavallo in f7 controlla h8. Cerca uno scacco lungo la colonna h.&quot;,&quot;id&quot;:&quot;sc8-13&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco in h5 e il re deve tornare in g8, poi la donna entra in h8 protetta dal cavallo. Anche Dh4+ porta al matto alla mossa successiva, perché se il re sale in g6 è il cavallo a dare matto in h8.",
     "t": "Nella variante in cui il Nero risponde a Dg4 con Af8, l’attacco del Bianco arriva a questa posizione. Dai lo scacco che porta al matto alla mossa successiva."
    },
    {
     "l": 2,
     "s": "3.&nbsp;f5",
     "tito": "Dove punta la catena",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r4rk1/1q1bbppp/2n1p3/p2pP3/1ppP1P2/2P3N1/PPB3PP/R1BQ1RK1 w - - 0 3&quot;,&quot;sol&quot;:[&quot;f4f5&quot;],&quot;si&quot;:&quot;La spinta attacca la catena nera in e6 e apre la strada ai pezzi bianchi.&quot;,&quot;no&quot;:{&quot;c3b4&quot;:&quot;Apri il gioco sul lato di donna, proprio dove il Nero è più forte.&quot;},&quot;altro&quot;:&quot;La catena c3, d4, e5 punta verso il lato di re. Quale pedone può colpire e6?&quot;,&quot;id&quot;:&quot;sc8-14&quot;}\"></div>",
     "nr": 1,
     "sv": "La catena bianca da c3 a e5 punta verso il lato di re, e lì il Bianco ha più spazio e più pezzi. La spinta in f5 attacca e6 e apre le linee per l’alfiere, la donna e la torre.",
     "t": "È l’attacco del paragrafo. Il Nero avanza sul lato di donna, dove ha più spazio. Gioca la spinta che apre il gioco sul lato indicato dalla catena bianca."
    },
    {
     "l": 3,
     "s": "26.&nbsp;Dh7+ Rf8 27.&nbsp;Ag6 Df7 28.&nbsp;Axf7",
     "tito": "Tre mosse, un bersaglio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5qk1/pp1n2p1/2p1p2p/3pP3/3P4/1PPQ3P/P1B3P1/6K1 b - -&quot;,&quot;prima&quot;:&quot;f8e7&quot;,&quot;linea&quot;:[&quot;d3h7&quot;,&quot;g8f8&quot;,&quot;c2g6&quot;,&quot;e7f7&quot;,&quot;g6f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Prima costringi il re a spostarsi, poi togligli le case di fuga.&quot;,&quot;id&quot;:&quot;sc8-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Anche qui la catena d4–e5 indica il lato di re. La donna entra in h7, poi l’alfiere va in g6 e minaccia Dh8 matto, perché da g6 controlla f7 ed e8. Il Nero può evitarlo solo offrendo la donna in f7.",
     "t": "Una struttura della difesa Francese in una partita vera. Trova la mossa di donna e poi quella dell’alfiere.",
     "tag": "Lichess XO7Vx"
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "a6 e c6",
     "tito": "Pedoni soli",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/5ppp/p1p5/4p3/4P3/8/PP3PPP/8 w - -&quot;,&quot;sol&quot;:[&quot;a6&quot;,&quot;c6&quot;],&quot;si&quot;:&quot;Le colonne vicine sono vuote. Dovranno difenderli i pezzi.&quot;,&quot;aiuto&quot;:&quot;Guarda le colonne vicine a ogni pedone nero.&quot;,&quot;id&quot;:&quot;sc8-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Un pedone può essere protetto da un compagno solo se ce n’è uno su una colonna vicina. Il Nero non ha pedoni né sulla colonna b né sulla d.",
     "t": "Tocca i due pedoni neri del lato di donna che nessun altro pedone potrà mai proteggere."
    },
    {
     "l": 1,
     "s": "c3, f3, d1 per il Bianco, f6 e d8 per il Nero",
     "tito": "Quanti sono?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;3r1bk1/pp3ppp/1q3n2/3p4/8/2N2BP1/PP2QP1P/3R2K1 w - -&quot;,&quot;sol&quot;:[&quot;c3&quot;,&quot;f3&quot;,&quot;d1&quot;,&quot;f6&quot;,&quot;d8&quot;],&quot;si&quot;:&quot;Tre attaccanti e due difensori. Il pedone si può catturare.&quot;,&quot;aiuto&quot;:&quot;Segui le linee di ogni pezzo, senza dimenticare il cavallo nero.&quot;,&quot;id&quot;:&quot;sc8-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Attaccano d5 il cavallo in c3, l’alfiere in f3 e la torre in d1. Lo difendono il cavallo in f6 e la torre in d8. La donna in b6 e l’alfiere in f8 non lo raggiungono.",
     "t": "Tocca tutti i pezzi bianchi che attaccano il pedone in d5 e tutti i pezzi neri che lo difendono."
    },
    {
     "l": 2,
     "s": "Cxd5 oppure Axd5",
     "tito": "Con quale pezzo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r1bk1/pp3ppp/1q3n2/3p4/8/2N2BP1/PP2QP1P/3R2K1 w - -&quot;,&quot;sol&quot;:[&quot;c3d5&quot;,&quot;f3d5&quot;],&quot;si&quot;:&quot;Si cattura per primi con ciò che vale meno.&quot;,&quot;no&quot;:{&quot;d1d5&quot;:&quot;Il cavallo nero prende la torre. Riprendendo hai dato 5 punti per 4, e la torre in d8 non ha più avversari sulla sua colonna.&quot;},&quot;altro&quot;:&quot;Cattura in d5, e scegli con cura il pezzo.&quot;,&quot;id&quot;:&quot;sc8-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Si comincia da un pezzo leggero, che vale 3 punti. Se il Nero riprende con il cavallo, il Bianco riprende a sua volta e ha guadagnato un pedone. Cominciando con la torre, invece, si danno 5 punti per 1 e il cavallo nero la cattura.",
     "t": "La stessa posizione. Tre catture sono possibili in d5, ma una è un errore. Vinci il pedone nel modo giusto."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Ah3",
     "tito": "Tre contro due",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3r1k1/pp1q2pp/1nb1p3/3p4/3P1N2/2P3P1/PP1Q1PBP/R3R1K1 w - -&quot;,&quot;sol&quot;:[&quot;g2h3&quot;],&quot;si&quot;:&quot;Dalla casa h3 l’alfiere punta su e6 lungo la diagonale.&quot;,&quot;no&quot;:{&quot;d2e2&quot;:&quot;La donna attacca e6, ma vale troppo per entrare in una serie di catture. C’è un pezzo più adatto.&quot;,&quot;d2e3&quot;:&quot;La donna attacca e6, ma vale troppo per entrare in una serie di catture. C’è un pezzo più adatto.&quot;,&quot;f4e6&quot;:&quot;Gli attaccanti sono ancora due e i difensori due. Prima serve un rinforzo.&quot;,&quot;a1d1&quot;:&quot;In d1 la torre non attacca e6.&quot;,&quot;f4d3&quot;:&quot;Così il cavallo smette di attaccare e6.&quot;},&quot;altro&quot;:&quot;Quale pezzo leggero può puntare su e6 da un’altra direzione?&quot;,&quot;id&quot;:&quot;sc8-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa h3 l’alfiere diventa il terzo attaccante. La torre in d1 non riguarda e6, e il cavallo in d3 smetterebbe addirittura di attaccarlo. Anche la donna potrebbe puntare su e6, ma vale troppo per essere usata in una serie di catture.",
     "t": "Il pedone e6 è attaccato due volte e difeso due volte. Aggiungi un terzo attaccante che valga poco."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone protetto da un altro pedone è un buon bersaglio.&quot;,0,&quot;Chi lo cattura con un pezzo perde materiale.&quot;],[&quot;Un pedone debole è ancora più debole se è bloccato.&quot;,1,&quot;Non può spostarsi e l’avversario ha tempo di attaccarlo.&quot;],[&quot;Se attaccanti e difensori sono pari, di regola conviene chiamare un altro pezzo.&quot;,1,&quot;L’ultima cattura sarebbe del difensore.&quot;],[&quot;Di solito si cattura per prima con la donna.&quot;,0,&quot;Si comincia dal pezzo che vale meno.&quot;]],&quot;id&quot;:&quot;sc8-20&quot;}\"></div>",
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
     "s": "f6 e h6",
     "tito": "Le case abbandonate",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/pp3p1p/3p2p1/4p3/4P3/2P5/PP3PPP/8 w - -&quot;,&quot;sol&quot;:[&quot;f6&quot;,&quot;h6&quot;],&quot;si&quot;:&quot;Sono due case scure accanto al re arroccato.&quot;,&quot;aiuto&quot;:&quot;Un pedone nero in g7 controllerebbe due case della sesta traversa. Quali?&quot;,&quot;id&quot;:&quot;sc8-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Le case f6 e h6 erano controllate dal pedone quando si trovava in g7. Dopo l’avanzata in g6 non lo sono più, e il pedone della colonna e, già in e5, non può tornare a difendere f6.",
     "t": "Il Nero ha spinto il pedone in g6. Quali case della sesta traversa, fra le colonne f, g e h, nessun pedone nero può più controllare? Toccale entrambe."
    },
    {
     "l": 1,
     "s": "Ad5, Ced5, Ccd5, Td5",
     "tito": "Tutti in d5",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;r4rk1/pp3ppp/1q1p4/4p3/2B1P3/2N1N3/PPP2PPP/3R1RK1 w - -&quot;,&quot;sol&quot;:[&quot;c4d5&quot;,&quot;e3d5&quot;,&quot;c3d5&quot;,&quot;d1d5&quot;],&quot;si&quot;:&quot;Il più adatto a restarci è un cavallo, perché da lì controlla otto case.&quot;,&quot;altro&quot;:&quot;È una mossa regolare, ma il pezzo non arriva in d5.&quot;,&quot;id&quot;:&quot;sc8-22&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa d5 è debole per il Nero, che non ha più i pedoni delle colonne c ed e in grado di controllarla.",
     "t": "Trova tutte le mosse con cui il Bianco porta un pezzo sulla casa forte d5."
    },
    {
     "l": 2,
     "s": "16.&nbsp;Axf6",
     "tito": "Un alfiere per una casa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3r1k1/pp2bppp/3p1n2/4pPB1/2q1P3/2N5/PPP3PP/R3QRK1 w - - 2 16&quot;,&quot;sol&quot;:[&quot;g5f6&quot;],&quot;si&quot;:&quot;Dopo il cambio nessun pezzo leggero nero può più contendere la casa d5.&quot;,&quot;no&quot;:{&quot;c3d5&quot;:&quot;Troppo presto. Il cavallo in f6 può ancora catturare in d5.&quot;},&quot;altro&quot;:&quot;Quale pezzo leggero nero controlla d5? Eliminalo.&quot;,&quot;id&quot;:&quot;sc8-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in f6 era il solo pezzo leggero nero in grado di catturare in d5. L’alfiere rimasto al Nero è camposcuro, mentre d5 è chiara. Il cambio è alla pari, ma la casa d5 ora appartiene al Bianco.",
     "t": "Smyslov vuole un cavallo in d5 che nessun pezzo leggero nero possa catturare. Gioca il cambio che prepara il piano."
    },
    {
     "l": 2,
     "s": "23.&nbsp;Cf6+ Rh8 24.&nbsp;Txh7#",
     "tito": "Un cavallo in f6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1rk1/p4nnp/2p1p1p1/q1p5/2BPN3/8/PP1Q1P2/1K1R3R b - -&quot;,&quot;prima&quot;:&quot;a5d2&quot;,&quot;linea&quot;:[&quot;e4f6&quot;,&quot;g8h8&quot;,&quot;h1h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Quale casa controllava il pedone g prima di spostarsi?&quot;,&quot;id&quot;:&quot;sc8-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone g nero è in g6 e la casa f6 è rimasta senza difesa di pedone. Il cavallo vi entra con scacco e controlla h7. La torre sulla colonna h cattura il pedone e dà matto.",
     "t": "Il Bianco ha perso molto materiale, ma il Nero ha una casa debole vicino al re. Approfittane.",
     "tag": "Lichess Gi1iv"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Una casa debole per il Nero può essere forte per il Bianco.&quot;,1,&quot;Lo diventa se il Bianco vi porta un pezzo e lo mantiene.&quot;],[&quot;Una casa è debole se in quel momento nessun pezzo la difende.&quot;,0,&quot;Contano i pedoni. I pezzi possono sempre tornare a difenderla.&quot;],[&quot;Un pedone su una casa debole è un pedone debole.&quot;,1,&quot;Nessun altro pedone può proteggerlo.&quot;],[&quot;Le debolezze di pedone restano, perché i pedoni non tornano indietro.&quot;,1,&quot;Per questo prima di spingerli bisogna pensarci.&quot;]],&quot;id&quot;:&quot;sc8-25&quot;}\"></div>",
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
     "l": 2,
     "s": "1.&nbsp;Tf3",
     "tito": "Prima il rinforzo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1r4rk/p4p1p/1qp2PpQ/2bpp3/8/2P5/PP4PP/R1B2R1K w - -&quot;,&quot;sol&quot;:[&quot;f1f3&quot;],&quot;si&quot;:&quot;Dalla terza traversa la torre può passare in h3. Ora il sacrificio in h7 diventa una minaccia.&quot;,&quot;no&quot;:{&quot;h6h7&quot;:&quot;Il re cattura la donna e nessun altro pezzo bianco è pronto a dare scacco.&quot;},&quot;altro&quot;:&quot;Quale pezzo può arrivare in fretta sulla colonna h passando per la terza traversa?&quot;,&quot;id&quot;:&quot;sc8-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Se la donna cattura subito in h7, il re la prende e il Bianco non ha altri pezzi pronti. Con la torre in f3, invece, dopo Dxh7+ e la ripresa del re arriva Th3+ con un attacco decisivo.",
     "t": "La cattura Dxh7+ è troppo precipitosa, perché la donna è sola. Porta sulla terza traversa il pezzo che le manca."
    },
    {
     "l": 2,
     "s": "25.&nbsp;Tg3 g5 26.&nbsp;hxg6",
     "tito": "Dalla colonna e alla g",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2rk1/1q3ppb/4p2p/3p3P/p2P2Q1/2P1R3/P3NPP1/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;b7b2&quot;,&quot;linea&quot;:[&quot;e3g3&quot;,&quot;g7g5&quot;,&quot;h5g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;La donna in g4 attacca g7. Quale pezzo può sostenerla passando per la terza traversa?&quot;,&quot;id&quot;:&quot;sc8-27&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre sale in terza traversa e si sposta in g3, dietro la donna. La minaccia è Dxg7 matto. Se il Nero spinge il pedone g di due case, il Bianco cattura en passant e la posizione del re crolla.",
     "t": "Il Nero ha un pedone passato sul lato di donna e una donna lontana dal re. Aggiungi un attaccante contro g7.",
     "tag": "Lichess UV9qM"
    },
    {
     "l": 1,
     "s": "17…&nbsp;Cxf3+ 18.&nbsp;gxf3 Dxh2#",
     "tito": "Attacco in h2",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rb2k2r/pp3ppp/1n6/2NPn3/7q/4BB2/PP4PP/R2Q1RK1 w kq -&quot;,&quot;prima&quot;:&quot;e3f2&quot;,&quot;linea&quot;:[&quot;e5f3&quot;,&quot;g2f3&quot;,&quot;h4h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Il cavallo in e5 chiude la diagonale del suo alfiere. Spostalo con scacco.&quot;,&quot;id&quot;:&quot;sc8-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in h4 attacca h2, ma l’alfiere in b8 ha la diagonale chiusa dal cavallo in e5. Lo scacco in f3 apre la diagonale e costringe il Bianco a rispondere. La donna cattura in h2, protetta dall’alfiere.",
     "t": "Il bersaglio del Nero è il pedone h2. Contro di esso puntano due pezzi, ma uno ha la strada chiusa.",
     "tag": "Lichess LhwyD"
    },
    {
     "l": 2,
     "s": "27.&nbsp;Th8+ Rg7 28.&nbsp;Dh6#",
     "tito": "Le case scure",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2rk1/p1q3p1/1p2pn2/4Np2/3Pb2R/7Q/P4PPP/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;g7g6&quot;,&quot;linea&quot;:[&quot;h4h8&quot;,&quot;g8g7&quot;,&quot;h3h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Cerca lo scacco che porta il re in g7.&quot;,&quot;id&quot;:&quot;sc8-29&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre dà scacco in h8 e il re è costretto a salire in g7. La donna entra in h6, una casa che il pedone g non difende più, e dà matto.",
     "t": "Il pedone g nero è avanzato in g6. Dai matto in due mosse.",
     "tag": "Lichess 4uFl3"
    },
    {
     "l": 2,
     "s": "Il pedone in f6.",
     "tito": "Il guardiano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;1r4r1/p4p1k/1qp2PpR/3pp3/8/2P5/PP4PP/R1B4K b - - 0 4&quot;,&quot;sol&quot;:[&quot;f6&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;f6&quot;,&quot;g7&quot;]],&quot;r&quot;:[&quot;g7&quot;]},&quot;si&quot;:&quot;Un pedone piazzato vicino al re può valere quanto un pezzo.&quot;,&quot;per&quot;:{&quot;h6&quot;:&quot;La torre dà scacco, ma da h6 non controlla g7.&quot;,&quot;c1&quot;:&quot;L’alfiere protegge la torre in h6, che chiude la sua diagonale.&quot;,&quot;a1&quot;:&quot;La torre in a1 è lontana e non partecipa.&quot;},&quot;aiuto&quot;:&quot;Guarda chi controlla la casa g7.&quot;,&quot;id&quot;:&quot;sc8-30&quot;}\"></div>",
     "nr": 1,
     "t": "È la posizione di matto del paragrafo. Tocca il pezzo o il pedone bianco che impedisce al re di scappare in g7."
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 2,
     "s": "c3, il cavallo.",
     "tito": "Chi manca all’appello?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r2qr1k1/pb1nbp1p/1p2p1pB/2pnP3/3P4/P1NQ1N2/1PB2PPP/R2R2K1 w - - 2 4&quot;,&quot;sol&quot;:[&quot;c3&quot;],&quot;si&quot;:&quot;In e4 guarderà f6 e d6, le case che il pedone in e5 gli prepara.&quot;,&quot;aiuto&quot;:&quot;Cerca il cavallo più lontano dal lato di re.&quot;,&quot;id&quot;:&quot;sc8-31&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna e l’alfiere campochiaro sono sulla diagonale verso h7, l’alfiere camposcuro è in h6, le torri sono al centro. Il cavallo in c3 è ancora lontano, e infatti la mossa del paragrafo era Ce4.",
     "t": "Donna e alfieri puntano già verso il re nero, il cavallo in f3 è a un salto. Quale cavallo bianco deve ancora unirsi all’attacco? Tocca la sua casa."
    },
    {
     "l": 2,
     "s": "1.&nbsp;e5",
     "tito": "Il compito del pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q1rk1/pb1nbppp/1p2pn2/2p5/3PP3/P1N2N2/1PB1QPPP/R1BR2K1 w - -&quot;,&quot;sol&quot;:[&quot;e4e5&quot;],&quot;si&quot;:&quot;Con una sola mossa il pedone allontana un difensore e apre la strada all’alfiere.&quot;,&quot;no&quot;:{&quot;d4d5&quot;:&quot;Una spinta giocabile, ma il cavallo resta in f6.&quot;},&quot;altro&quot;:&quot;Quale pedone può attaccare il cavallo in f6?&quot;,&quot;id&quot;:&quot;sc8-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca il cavallo in f6, che difende il lato di re e deve andarsene. In più apre la diagonale dell’alfiere in c2 verso h7.",
     "t": "Il cavallo in f6 difende il re nero. Caccialo con una spinta che apra anche la diagonale dell’alfiere in c2."
    },
    {
     "l": 2,
     "s": "18.&nbsp;exf7+ Re7 19.&nbsp;Ac5#",
     "tito": "Un pedone e un alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1q1kb1r/5pp1/p1n1Pn1p/1p6/Q1B5/2N1BR2/PP4PP/3R2K1 b kq -&quot;,&quot;prima&quot;:&quot;b5a4&quot;,&quot;linea&quot;:[&quot;e6f7&quot;,&quot;e8e7&quot;,&quot;e3c5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Comincia dal pezzo più modesto.&quot;,&quot;id&quot;:&quot;sc8-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone cattura in f7 con scacco e il re non può riprenderlo, perché lo protegge l’alfiere in c4. Il re va in e7, e l’altro alfiere dà matto in c5. Un pedone, due alfieri e la torre in d1 si sono divisi le case intorno al re.",
     "t": "Nessuno dei pezzi bianchi potrebbe dare matto da solo. Falli collaborare.",
     "tag": "Lichess p2sxe"
    },
    {
     "l": 2,
     "s": "28.&nbsp;Th8+ Cxh8 29.&nbsp;gxh8=D#",
     "tito": "Torre e pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/p1pp1rP1/1pn1pB2/4n3/2P4R/2N3P1/PP4K1/R7 b - -&quot;,&quot;prima&quot;:&quot;e5g6&quot;,&quot;linea&quot;:[&quot;h4h8&quot;,&quot;g6h8&quot;,&quot;g7h8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;La casa g8 è occupata dal re. Da quale altra parte può promuovere il pedone?&quot;,&quot;id&quot;:&quot;sc8-34&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si sacrifica in h8. Il cavallo deve catturarla, e il pedone in g7 cattura a sua volta e diventa donna, protetta dall’alfiere in f6.",
     "t": "Il pedone in g7 è a un passo dalla promozione. Dai matto in due mosse.",
     "tag": "Lichess lM6xY"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;In un piano armonico collaborano anche i pedoni.&quot;,1,&quot;Spesso sono loro ad aprire le linee.&quot;],[&quot;Un attacco con un solo pezzo è più difficile da prevedere, quindi migliore.&quot;,0,&quot;Di solito viene respinto con guadagno di tempo.&quot;],[&quot;Una spinta centrale può servire ad attaccare su un lato.&quot;,1,&quot;Caccia i difensori e apre le diagonali.&quot;],[&quot;Ogni pezzo di un piano armonico deve attaccare la stessa casa.&quot;,0,&quot;Conta che abbiano lo stesso obiettivo, i compiti possono essere diversi.&quot;]],&quot;id&quot;:&quot;sc8-35&quot;}\"></div>",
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
     "s": "13. Dxa8",
     "tito": "Il cavallo distratto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1k2r/2q1bppp/p2ppn2/1p2P3/3N1P2/1nN1BQ2/PPP3PP/R4RK1 w kq - 0 13&quot;,&quot;sol&quot;:[&quot;f3a8&quot;],&quot;si&quot;:&quot;Una torre per un alfiere. Per questo nella partita il Nero ha giocato Ab7.&quot;,&quot;no&quot;:{&quot;a2b3&quot;:&quot;Riprendere è naturale, ma c’è un pezzo di maggior valore indifeso.&quot;},&quot;altro&quot;:&quot;Segui la diagonale della donna fino in fondo.&quot;,&quot;id&quot;:&quot;sc8-36&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in e5 aveva aperto la diagonale f3–a8. La torre in a8 non è protetta, perché l’alfiere in c8 non è ancora uscito e non la difende.",
     "t": "Supponiamo che alla dodicesima mossa Taimanov avesse catturato l’alfiere in b3. Trova la risposta del Bianco."
    },
    {
     "l": 3,
     "s": "18. Dxh5+",
     "tito": "La mossa difficile",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1k2r/4b1pp/p3N3/np2q2n/8/2N1B2Q/PPP3PP/R4RK1 w kq - 1 18&quot;,&quot;sol&quot;:[&quot;h3h5&quot;],&quot;si&quot;:&quot;Dopo Dxh5 arriva Cxg7+, che attacca insieme il re e la donna.&quot;,&quot;no&quot;:{&quot;e6g7&quot;:&quot;È l’idea giusta, ma troppo presto. La donna nera in e5 cattura il cavallo.&quot;},&quot;altro&quot;:&quot;Dai la donna solo se puoi riprenderla subito.&quot;,&quot;id&quot;:&quot;sc8-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in e6 è attaccato e dietro c’è la donna. La donna cattura in h5 con scacco, il Nero riprende, poi Cxg7+ attacca re e donna. Con qualunque altra mossa è il Nero a stare meglio.",
     "t": "Il cavallo in e6 è attaccato dall’alfiere e, se si sposta, la donna in h3 resta esposta. Trova la mossa di Averbach."
    },
    {
     "l": 2,
     "s": "19.&nbsp;Cxg7+ Rd7 20.&nbsp;Cxh5",
     "tito": "Il conto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k2r/4b1pp/p3N3/np5q/8/2N1B3/PPP3PP/R4RK1 w kq - 0 19&quot;,&quot;linea&quot;:[&quot;e6g7&quot;,&quot;e8d7&quot;,&quot;g7h5&quot;],&quot;si&quot;:&quot;La donna è tornata e il Bianco ha due pedoni in più.&quot;,&quot;altro&quot;:&quot;Cerca uno scacco di cavallo che attacchi anche la donna.&quot;,&quot;id&quot;:&quot;sc8-38&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco e attacca la donna. Alla fine il Bianco ha due torri, un alfiere, due cavalli e cinque pedoni, il Nero due torri, due alfieri, un cavallo e tre pedoni. I pezzi si equivalgono, i pedoni sono 5 contro 3.",
     "t": "Averbach ha dato la donna e il Nero ha ripreso in h5. Riprenditi tutto con gli interessi, poi conta il materiale."
    },
    {
     "l": 2,
     "s": "29. Tc5+ e poi la torre prende il cavallo.",
     "tito": "Difesa a distanza",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b5/7N/p1k3r1/4R3/1p1B4/nP6/P1P3PP/5RK1 b - - 2 28&quot;,&quot;prima&quot;:&quot;a3c2&quot;,&quot;linea&quot;:[&quot;e5c5&quot;,&quot;c6d7&quot;,&quot;c5c2&quot;],&quot;si&quot;:&quot;Il pedone era difeso indirettamente.&quot;,&quot;altro&quot;:&quot;Cerca uno scacco sulla colonna del cavallo.&quot;,&quot;id&quot;:&quot;sc8-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Con lo scacco in c5 il re deve spostarsi, e la torre scende lungo la colonna c a catturare in c2.",
     "t": "Il Nero ha provato a prendere il pedone in c2. Mostra perché era un errore."
    },
    {
     "l": 2,
     "s": "35.&nbsp;Ce6+ Axe6 36.&nbsp;Tf8#",
     "tito": "Il finale di Averbach",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bk1N2/7R/p4R1B/8/1p4r1/1Pn5/P1P3PP/6K1 b - - 14 34&quot;,&quot;prima&quot;:&quot;a8b8&quot;,&quot;linea&quot;:[&quot;f8e6&quot;,&quot;c8e6&quot;,&quot;f6f8&quot;],&quot;si&quot;:&quot;Torri, alfiere e cavallo hanno collaborato.&quot;,&quot;altro&quot;:&quot;La torre in f6 vorrebbe andare in f8. Che cosa glielo impedisce?&quot;,&quot;id&quot;:&quot;sc8-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo libera f8 e costringe l’alfiere ad abbandonare l’ottava traversa. Se il re si sposta in e8, la torre dà matto lo stesso in f8.",
     "t": "Le ultime mosse della partita. Dai matto in due."
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "9…&nbsp;Ae6",
     "tito": "Il terzo passo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bqkbnr/pp3ppp/2p3n1/4P3/3P4/1BN5/PPP2PPP/R1BQK2R b KQkq - 1 9&quot;,&quot;sol&quot;:[&quot;c8e6&quot;],&quot;si&quot;:&quot;La casa f7 è coperta, e se gli alfieri si cambiano l’attacco del Bianco si indebolisce.&quot;,&quot;altro&quot;:&quot;Quale pezzo nero può mettersi sulla diagonale fra b3 e f7 e cambiarsi con l’alfiere?&quot;,&quot;id&quot;:&quot;sc8-41&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in e6 copre f7 e propone il cambio dell’alfiere bianco più pericoloso. Chi ha materiale in più è contento di cambiare i pezzi.",
     "t": "Nel gambetto di Halloween il Nero ha un cavallo in più per un pedone. L’alfiere in b3 punta su f7. Chiudi la sua diagonale e proponi il cambio."
    },
    {
     "l": 1,
     "s": "11…&nbsp;Dg2+ 12.&nbsp;Re3 0-0",
     "tito": "Il re al sicuro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/ppp2ppp/2p5/8/4q3/6Pb/PPP1BK1P/RNBQ1R2 w kq -&quot;,&quot;prima&quot;:&quot;f1e1&quot;,&quot;linea&quot;:[&quot;e4g2&quot;,&quot;f2e3&quot;,&quot;e8g8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Sposta la donna con guadagno di tempo, poi pensa al re.&quot;,&quot;id&quot;:&quot;sc8-42&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna deve allontanarsi e lo fa dando scacco. Poi il Nero arrocca, mette il re al riparo e porta in gioco una torre. Il re bianco, invece, è rimasto in mezzo alla scacchiera.",
     "t": "Se l’alfiere in e2 si sposta, la torre in e1 attacca la donna nera, e dietro la donna c’è il re. Risolvi un problema alla volta.",
     "tag": "Lichess POqpT"
    },
    {
     "l": 2,
     "s": "27…&nbsp;Rc8 28.&nbsp;Rf1 Rxb7",
     "tito": "Prendere senza paura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7r/p2k3p/2p3p1/2Pp1p2/3b4/N2Br3/P5PP/1R1R2K1 w - -&quot;,&quot;prima&quot;:&quot;b1b7&quot;,&quot;linea&quot;:[&quot;d7c8&quot;,&quot;g1f1&quot;,&quot;c8b7&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Il re è un pezzo che cattura. Quale casa attacca la torre?&quot;,&quot;id&quot;:&quot;sc8-43&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre bianca in b7 dà scacco. Il re può attaccarla andando in c8, e allo stesso tempo si sottrae allo scacco. Nessun pezzo bianco protegge la torre, e se questa dà scacco in b8 il re la cattura lo stesso.",
     "t": "Il re nero è sotto scacco. Scegli la casa giusta e passa all’attacco.",
     "tag": "Lichess CD9ma"
    },
    {
     "l": 2,
     "s": "36…&nbsp;gxh5 37.&nbsp;gxh5+ Rh8",
     "tito": "Accettare il regalo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r4/1p4kp/p4qp1/8/5NP1/P5Q1/1PPr4/1K1b2RR w - -&quot;,&quot;prima&quot;:&quot;f4h5&quot;,&quot;linea&quot;:[&quot;g6h5&quot;,&quot;g4h5&quot;,&quot;g7h8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Il cavallo si può catturare? Controlla che cosa succede dopo lo scacco.&quot;,&quot;id&quot;:&quot;sc8-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero cattura il cavallo. Il pedone riprende con scacco dalla colonna g, ma il re si sposta in h8 e l’attacco finisce lì. Chi si difende deve calcolare se la minaccia è reale o solo apparente.",
     "t": "Il cavallo bianco dà scacco e attacca anche la donna, e sulla colonna g ci sono donna e torre bianche. Che cosa fai?",
     "tag": "Lichess VQzw2"
    },
    {
     "l": 2,
     "s": "19…&nbsp;Dxf4+ 20.&nbsp;Rb1 0-0",
     "tito": "Prima incassare, poi arroccare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/p1p2p1n/p5p1/3bP1qp/4PN2/7P/PPPQ2P1/2KR3R w kq -&quot;,&quot;prima&quot;:&quot;d2d5&quot;,&quot;linea&quot;:[&quot;g5f4&quot;,&quot;c1b1&quot;,&quot;e8g8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;C’è un cavallo da prendere, e con scacco.&quot;,&quot;id&quot;:&quot;sc8-45&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura in f4 con scacco. Dopo che il re bianco si è spostato, il Nero arrocca, difende la torre in a8 e porta il re lontano dal centro.",
     "t": "La donna bianca attacca la torre in a8 e il re nero è al centro. Trova la difesa in due mosse.",
     "tag": "Lichess v2v6b"
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Chi attacca sta sempre meglio di chi si difende.&quot;,0,&quot;Per attaccare può aver dato troppo materiale.&quot;],[&quot;Restituire una parte del materiale può essere una buona difesa.&quot;,1,&quot;Serve a fermare l’attacco e a completare lo sviluppo.&quot;],[&quot;Chi ha un pezzo in più ha interesse a cambiare gli altri.&quot;,1,&quot;Meno pezzi restano, più conta quello in più.&quot;],[&quot;Ritirare un pezzo è sempre un errore.&quot;,0,&quot;Una ritirata su una casa sicura può far perdere tempo all’attaccante.&quot;]],&quot;id&quot;:&quot;sc8-46&quot;}\"></div>",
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
     "s": "1…&nbsp;Ae7 2.&nbsp;Taf1 Tf8 3.&nbsp;Dd3 Ae8 4.&nbsp;Dg3 Dd8",
     "tito": "Gioca come Lasker",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1q1rbk1/pppb1ppp/3p1n2/3P4/2P1PR2/P1N4P/1PQ1B1PN/R5K1 b - -&quot;,&quot;mosse&quot;:[&quot;f8e7&quot;,&quot;a1f1&quot;,&quot;e8f8&quot;,&quot;c2d3&quot;,&quot;d7e8&quot;,&quot;d3g3&quot;,&quot;c8d8&quot;],&quot;note&quot;:{&quot;1&quot;:&quot;La casa f8 è libera.&quot;,&quot;3&quot;:&quot;E adesso è libera e8.&quot;,&quot;5&quot;:&quot;Il pedone in f7 è difeso dalla torre, dall’alfiere e dal re.&quot;},&quot;si&quot;:&quot;Quattro pezzi hanno cambiato casa e nessun pedone si è mosso.&quot;,&quot;id&quot;:&quot;sc8-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Ogni pezzo libera la casa per il successivo.",
     "t": "Rigioca il raggruppamento, muovendo sia il Nero sia il Bianco: 1… Ae7 2. Taf1 Tf8 3. Dd3 Ae8 4. Dg3 Dd8."
    },
    {
     "l": 1,
     "s": "f4, g3, g5, h4",
     "tito": "Una torre in trappola",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r2q1rk1/pppn2p1/3p1p2/3P2bb/2P1P1Rp/P3N2P/1P2BQPN/5RK1 w - - 2 11&quot;,&quot;sol&quot;:[&quot;f4&quot;,&quot;g3&quot;,&quot;g5&quot;,&quot;h4&quot;],&quot;si&quot;:&quot;In g3 la prende il pedone, in f4 l’alfiere, in g5 il pedone f6, in h4 l’alfiere.&quot;,&quot;aiuto&quot;:&quot;La torre può anche catturare i due pezzi neri vicini.&quot;,&quot;id&quot;:&quot;sc8-48&quot;}\"></div>",
     "nr": 1,
     "sv": "In f4 e g5 c’è di mezzo l’alfiere nero, in g3 e h4 il pedone h. L’alfiere in g5 è protetto dal pedone f6, e il pedone h4 dall’alfiere.",
     "t": "Tocca tutte le case in cui la torre in g4 può andare, catture comprese. In ognuna di esse verrebbe catturata."
    },
    {
     "l": 2,
     "s": "f6 e h6",
     "tito": "Case da non abbandonare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1q1rbk1/pppb1ppp/3p1n2/3P4/2P1PR2/P1N4P/1PQ1B1PN/R5K1 b - -&quot;,&quot;sol&quot;:[&quot;f6&quot;,&quot;h6&quot;],&quot;si&quot;:&quot;Le spinte lasciano case deboli. Più avanti Lasker giocherà h5, ma quando ogni pezzo sarà al suo posto.&quot;,&quot;aiuto&quot;:&quot;Un pedone nero controlla le due case in diagonale davanti a sé, verso la prima traversa.&quot;,&quot;id&quot;:&quot;sc8-49&quot;}\"></div>",
     "nr": 1,
     "sv": "Finché il pedone resta in g7 controlla f6 e h6. Se avanzasse in g5 non potrebbe più difenderle, e un pezzo bianco potrebbe sfruttarle. Per questo Lasker prima sistema i pezzi, e solo dopo muove i pedoni davanti al re.",
     "t": "All’inizio del raggruppamento Lasker non tocca i pedoni davanti al re. Tocca le due case che il pedone in g7 smetterebbe di difendere se avanzasse."
    },
    {
     "l": 3,
     "s": "13…&nbsp;Dxe7+ 14.&nbsp;Rd2 0-0 15.&nbsp;Ac4+ Rh8",
     "tito": "Difendersi e contare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k2r/ppppn1pp/5q2/8/3P1B2/2N3P1/PPP1Q2P/R3KB1R w KQkq -&quot;,&quot;prima&quot;:&quot;e2e7&quot;,&quot;linea&quot;:[&quot;f6e7&quot;,&quot;e1d2&quot;,&quot;e8g8&quot;,&quot;f1c4&quot;,&quot;g8h8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;La donna in e7 dà scacco, ma è protetta?&quot;,&quot;id&quot;:&quot;sc8-50&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero cattura la donna bianca con scacco. Poi arrocca e mette al sicuro il re. Dopo lo scacco dell’alfiere basta spostare il re nell’angolo.",
     "t": "La donna bianca è penetrata in e7. Trova la risposta, poi completa la difesa.",
     "tag": "Lichess eYiEr"
    },
    {
     "l": 2,
     "s": "Ah5",
     "tito": "Il momento del contrattacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r2qbrk1/pppn2p1/3p1p2/3P2b1/2P1P2p/P3N1RP/1P2BQPN/5RK1 w - - 0 10&quot;,&quot;prima&quot;:&quot;g3g4&quot;,&quot;sol&quot;:[&quot;e8h5&quot;],&quot;si&quot;:&quot;Prima la difesa, poi il contrattacco. La torre è in trappola.&quot;,&quot;altro&quot;:&quot;Quale alfiere può raggiungere la diagonale di g4?&quot;,&quot;id&quot;:&quot;sc8-51&quot;}\"></div>",
     "nr": 1,
     "sv": "<b>1…&nbsp;Ae7 2.&nbsp;Taf1 Tf8 3.&nbsp;Dd3 Ae8 4.&nbsp;Dg3 Dd8 5.&nbsp;Cd1 Cd7 6.&nbsp;Ce3 Ag5 7.&nbsp;T4f3 f6 8.&nbsp;Df2 h5 9.&nbsp;Tg3 h4 10.&nbsp;Tg4 Ah5</b>. Lasker ha capito dove arrivava l’attacco, ha sistemato i pezzi e solo adesso passa al contrattacco. La torre in g4 non ha case sicure, e il Nero guadagna almeno una torre per un alfiere.",
     "t": "Il re nero è al sicuro e la torre bianca si è spinta in g4. È il momento del contrattacco. Attacca con un alfiere la torre, che non ha più case sicure."
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc8.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "In ognuna di queste posizioni un giocatore ha già portato i pezzi contro una debolezza dell’avversario. Resta da concludere il piano.",
    "es": [
     {
      "l": 1,
      "s": "27.&nbsp;Dh6#",
      "tito": "1. Case scure",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1rk2/1n2pp1p/n2p1Np1/8/P7/1P4PP/2qQ1PBK/4R3 w - -&quot;,&quot;linea&quot;:[&quot;d2h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Donna in h6 e cavallo in f6, due case deboli occupate.&quot;,&quot;altro&quot;:&quot;Quale casa accanto al pedone g6 è senza difesa?&quot;,&quot;id&quot;:&quot;sc8-52&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone g è avanzato in g6 e il Nero non ha più l’alfiere che proteggeva le case scure. La donna entra in h6. Il re non può andare in g7, controllata dalla donna, né in g8, controllata dal cavallo in f6, e le altre case sono occupate dai suoi pezzi.",
      "t": "Il pedone nero è in g6 e nessuno difende le case scure intorno al re. Dai matto in una mossa.",
      "tag": "Lichess NPLgf"
     },
     {
      "l": 1,
      "s": "36.&nbsp;Ad6#",
      "tito": "2. Il cavallo dominante",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/1p3pnp/p3pNp1/3b4/1P4P1/P1r4P/5P1B/4R1K1 w - -&quot;,&quot;linea&quot;:[&quot;h2d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La casa forte ha deciso la partita.&quot;,&quot;altro&quot;:&quot;Al re restano poche case. Cerca uno scacco in diagonale.&quot;,&quot;id&quot;:&quot;sc8-53&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in f6 toglie al re le case e8 e g8. L’alfiere dà scacco sulla diagonale che passa per e7, una casa che nessun pezzo nero può raggiungere per mettersi in mezzo. Al re non resta nulla.",
      "t": "Il cavallo in f6 è su una casa forte e nessun pedone può cacciarlo. Dai matto in una mossa.",
      "tag": "Lichess KhKjM"
     },
     {
      "l": 1,
      "s": "22.&nbsp;Dxe8#",
      "tito": "3. Una torre senza difesa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k1r3/1pp2pp1/3b3p/4P2q/Q4Pn1/2N5/PP3P1P/n1B1R1K1 w - -&quot;,&quot;linea&quot;:[&quot;a4e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Prima di muovere conviene sempre cercare i pezzi indifesi.&quot;,&quot;altro&quot;:&quot;Segui la diagonale della donna.&quot;,&quot;id&quot;:&quot;sc8-54&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre in e8 non è protetta. La donna nera sembrerebbe difenderla da h5, ma il pedone in f7 chiude la diagonale. La cattura dà scacco sull’ottava traversa e il re, circondato dai suoi pedoni, non ha case.",
      "t": "Un pezzo nero vicino al re è rimasto indifeso. Dai matto in una mossa.",
      "tag": "Lichess X2KNH"
     },
     {
      "l": 2,
      "s": "28.&nbsp;Txh6#",
      "tito": "4. Il pedone in h6",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1r1k/p7/2b3Rp/2p5/2B1p2P/1Pb1PpR1/P4P1B/5K2 w - -&quot;,&quot;linea&quot;:[&quot;g6h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Una torre dà scacco, l’altra chiude la via di fuga.&quot;,&quot;altro&quot;:&quot;Una torre cattura, l’altra controlla.&quot;,&quot;id&quot;:&quot;sc8-55&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone h6 non ha compagni che lo proteggano. La torre lo cattura con scacco, e intanto l’altra torre controlla la colonna g, togliendo al re g7 e g8.",
      "t": "Il pedone h6 è debole e le torri sono pronte. Dai matto in una mossa.",
      "tag": "Lichess uUqdK"
     },
     {
      "l": 2,
      "s": "14.&nbsp;exd8=D#",
      "tito": "5. Il pedone in settima",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3rk2r/ppB1Pp1p/n1b2p2/8/8/5N2/Pq2PKPP/5B1R w k -&quot;,&quot;linea&quot;:[&quot;e7d8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Anche un pedone può essere il pezzo più importante del piano.&quot;,&quot;altro&quot;:&quot;Il pedone cattura in diagonale.&quot;,&quot;id&quot;:&quot;sc8-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone cattura la torre in d8 e diventa donna. Il re non può prenderla perché l’alfiere in c7 la protegge. La nuova donna controlla d7 ed e7, e in f7 c’è un pedone nero.",
      "t": "Il pedone bianco in e7 blocca il re nero. Dai matto in una mossa.",
      "tag": "Lichess 2WYOk"
     },
     {
      "l": 2,
      "s": "10.&nbsp;Dxf7+ Rd8 11.&nbsp;Ce6#",
      "tito": "6. Due pezzi contro f7",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k1r1/pp1nppQp/2pp1np1/q5N1/3P4/2N5/PPP1PPPP/R3KB1R w KQq -&quot;,&quot;linea&quot;:[&quot;g7f7&quot;,&quot;e8d8&quot;,&quot;g5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Due attaccanti contro un difensore.&quot;,&quot;altro&quot;:&quot;Conta attaccanti e difensori di f7.&quot;,&quot;id&quot;:&quot;sc8-57&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna cattura in f7 protetta dal cavallo in g5. Il re può andare solo in d8. A quel punto il cavallo salta in e6 e dà matto, perché la donna in f7 controlla e7 ed e8 e i pezzi neri occupano le altre case.",
      "t": "La donna in g7 e il cavallo in g5 attaccano f7, difeso dal solo re. Dai matto in due mosse.",
      "tag": "Lichess TYepY"
     },
     {
      "l": 3,
      "s": "18.&nbsp;Cxf6+ gxf6 19.&nbsp;Dxh7#",
      "tito": "7. Il difensore di h7",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/1p3ppp/p2bqn2/n2NpQ2/8/3BP1B1/PP3PPP/2R1K2R w K -&quot;,&quot;linea&quot;:[&quot;d5f6&quot;,&quot;g7f6&quot;,&quot;f5h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Prima si elimina il difensore, poi si entra.&quot;,&quot;altro&quot;:&quot;Quale pezzo nero impedisce Dxh7? Eliminalo con scacco.&quot;,&quot;id&quot;:&quot;sc8-58&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna in f5 e l’alfiere in d3 puntano su h7, ma il cavallo in f6 la protegge. Il Bianco lo elimina con scacco. Se il Nero riprende, h7 resta senza difesa. Se il re va in h8, la donna dà matto lo stesso, sempre protetta dall’alfiere.",
      "t": "Donna e alfiere puntano su h7, protetta da un solo cavallo. Dai matto in due mosse.",
      "tag": "Lichess regPH"
     },
     {
      "l": 3,
      "s": "15…&nbsp;Axh2+ 16.&nbsp;Rf1 Txf2#",
      "tito": "8. Tutti contro f2",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2r1k/ppq3pB/2nbp3/3p2N1/3P2nN/8/PP3PPP/R1BQR1K1 b - -&quot;,&quot;linea&quot;:[&quot;d6h2&quot;,&quot;g1f1&quot;,&quot;f8f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Donna, torre, alfiere e cavallo collaborano.&quot;,&quot;altro&quot;:&quot;Comincia con uno scacco dell’alfiere.&quot;,&quot;id&quot;:&quot;sc8-59&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere cattura in h2 con scacco, protetto dal cavallo in g4. Se il re va in f1, la torre cattura in f2 e dà matto, protetta dallo stesso cavallo. Se il re va in h1, è il cavallo a dare matto in f2, sostenuto dalla torre in f8, mentre la donna in c7 protegge l’alfiere.",
      "t": "Il cavallo è vicino al re bianco e la colonna f è aperta. Dai matto in due mosse con il Nero.",
      "tag": "Lichess kBIwX"
     },
     {
      "l": 3,
      "s": "27…&nbsp;Da3+ 28.&nbsp;Db2 Dxb2#",
      "tito": "9. L’altro lato",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r3rk1/5pp1/4b3/p2p3R/q1pN4/2PB4/P2Q1P1P/2KR4 b - -&quot;,&quot;linea&quot;:[&quot;a4a3&quot;,&quot;d2b2&quot;,&quot;a3b2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre in b8 lavorava da lontano.&quot;,&quot;altro&quot;:&quot;La casa b2 è attaccata dalla torre. Avvicina la donna.&quot;,&quot;id&quot;:&quot;sc8-60&quot;}\"></div>",
      "nr": 1,
      "sv": "Il re bianco ha arroccato lungo e la colonna b è aperta. La donna dà scacco in a3. Il Bianco può mettere la donna in b2, dove viene catturata, oppure spostare il re in c2. In tutti e due i casi la donna nera arriva in b2, protetta dalla torre in b8, ed è matto.",
      "t": "Il re bianco è sul lato di donna, vicino a una colonna aperta. Dai matto in due mosse con il Nero.",
      "tag": "Lichess YarJF"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: concludere il piano",
  "gruppi": [
   {
    "istr": "Venti attacchi da concludere con lo scaccomatto, dal più facile al più difficile. Prima di muovere cerca la casa debole vicino al re e conta quanti pezzi la attaccano.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn2k2r/p1p2ppp/2b1p3/2b3N1/3q2Q1/2N5/PPP3PP/R1B2BKR w kq -&quot;,&quot;prima&quot;:&quot;g4d4&quot;,&quot;linea&quot;:[&quot;c5d4&quot;,&quot;c1e3&quot;,&quot;d4e3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo scacco arriva da lontano, in e3, e le case intorno al re sono occupate o controllate.&quot;,&quot;id&quot;:&quot;li-Ea1vK&quot;,&quot;tit&quot;:&quot;Lichess Ea1vK · difficoltà 475&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k2r2/1ppr2p1/p1pb4/7p/3N3B/3P3b/PPP2P2/R3R1K1 b - -&quot;,&quot;prima&quot;:&quot;f8f4&quot;,&quot;linea&quot;:[&quot;e1e8&quot;,&quot;d7d8&quot;,&quot;e8d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pezzo che dà matto in d8 è protetto dall’alfiere in h4. Uno attacca, l’altro sostiene.&quot;,&quot;id&quot;:&quot;li-sD6Qn&quot;,&quot;tit&quot;:&quot;Lichess sD6Qn · difficoltà 568&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k1r4/pp3Bbp/1n1r4/q1p1Q1p1/P5n1/2N1B3/1PP2PPP/1R1R2K1 w - -&quot;,&quot;prima&quot;:&quot;e5g7&quot;,&quot;linea&quot;:[&quot;d6d1&quot;,&quot;b1d1&quot;,&quot;d8d1&quot;,&quot;c3d1&quot;,&quot;a5e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo scacco arriva da lontano, in e1, e le case intorno al re sono occupate o controllate.&quot;,&quot;id&quot;:&quot;li-WKKit&quot;,&quot;tit&quot;:&quot;Lichess WKKit · difficoltà 715&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/1p4pp/p1p5/3p1r2/1P1Pp3/P3P1bq/1B1Q1P1P/4RR1K w - -&quot;,&quot;prima&quot;:&quot;f2g3&quot;,&quot;linea&quot;:[&quot;f5f1&quot;,&quot;e1f1&quot;,&quot;f8f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo scacco arriva da lontano, in f1, e le case intorno al re sono occupate o controllate.&quot;,&quot;id&quot;:&quot;li-pJfTj&quot;,&quot;tit&quot;:&quot;Lichess pJfTj · difficoltà 798&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1kb1r/ppppqn1p/8/n2Pp1BB/4P3/5Q2/PPP2PPP/RN2K2R b KQkq -&quot;,&quot;prima&quot;:&quot;e7g5&quot;,&quot;linea&quot;:[&quot;f3f7&quot;,&quot;e8d8&quot;,&quot;f7e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pezzo che dà matto in e8 è protetto dall’alfiere in h5. Uno attacca, l’altro sostiene.&quot;,&quot;id&quot;:&quot;li-adHgV&quot;,&quot;tit&quot;:&quot;Lichess adHgV · difficoltà 959&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/1b2rp1p/p2pp1BQ/6P1/P7/1P4qP/2P2RP1/5R1K b - -&quot;,&quot;prima&quot;:&quot;f7g6&quot;,&quot;linea&quot;:[&quot;f2f8&quot;,&quot;a8f8&quot;,&quot;f1f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pezzo che dà matto in f8 è protetto dalla donna in h6. Uno attacca, l’altro sostiene.&quot;,&quot;id&quot;:&quot;li-4p3D7&quot;,&quot;tit&quot;:&quot;Lichess 4p3D7 · difficoltà 973&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5b1N/kbp3p1/pp2p1Q1/4P1N1/7q/P2B4/1P3Pp1/2R1R1K1 w - -&quot;,&quot;prima&quot;:&quot;g6h7&quot;,&quot;linea&quot;:[&quot;h4h1&quot;,&quot;h7h1&quot;,&quot;g2h1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pezzo che dà matto in h1 è protetto dall’alfiere in b7. Uno attacca, l’altro sostiene.&quot;,&quot;id&quot;:&quot;li-YztV7&quot;,&quot;tit&quot;:&quot;Lichess YztV7 · difficoltà 977&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;Qk5r/1bqrp1b1/1p3p1n/1PpPp1p1/2P1P2p/R1N1B2P/4BPP1/R5K1 b - -&quot;,&quot;prima&quot;:&quot;b7a8&quot;,&quot;linea&quot;:[&quot;a3a8&quot;,&quot;b8b7&quot;,&quot;a1a7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pezzo che dà matto in a7 è protetto dalla torre in a8. Uno attacca, l’altro sostiene.&quot;,&quot;id&quot;:&quot;li-KIjiY&quot;,&quot;tit&quot;:&quot;Lichess KIjiY · difficoltà 990&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k4q/pp3p2/2p1p3/4Np2/3P1Qn1/1BP4r/PP3P2/R3R1K1 w - -&quot;,&quot;prima&quot;:&quot;e5g4&quot;,&quot;linea&quot;:[&quot;h3h1&quot;,&quot;g1g2&quot;,&quot;h8h3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pezzo che dà matto in h3 è protetto dalla torre in h1. Uno attacca, l’altro sostiene.&quot;,&quot;id&quot;:&quot;li-6ntPl&quot;,&quot;tit&quot;:&quot;Lichess 6ntPl · difficoltà 1108&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/1bp2p1p/1p1p1p2/pP6/2P2R1B/P3n2P/4B1P1/6K1 b - -&quot;,&quot;prima&quot;:&quot;e3g2&quot;,&quot;linea&quot;:[&quot;f4g4&quot;,&quot;g8h8&quot;,&quot;h4f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco arriva da lontano, in f6, e le case intorno al re sono occupate o controllate.&quot;,&quot;id&quot;:&quot;li-npWkH&quot;,&quot;tit&quot;:&quot;Lichess npWkH · difficoltà 1222&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k1nr/1b2ppbp/pn1p2p1/q1pP4/Np2P3/1P1BBN2/P1P1QPPP/2KR3R w kq -&quot;,&quot;prima&quot;:&quot;a4b6&quot;,&quot;linea&quot;:[&quot;a5a3&quot;,&quot;c1b1&quot;,&quot;a3b2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pezzo che dà matto in b2 è protetto dall’alfiere in g7. Uno attacca, l’altro sostiene.&quot;,&quot;id&quot;:&quot;li-3KYRe&quot;,&quot;tit&quot;:&quot;Lichess 3KYRe · difficoltà 1251&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qrnk1/pb2bp2/1p2pR1Q/2p3N1/3P4/2NB4/PPP3PP/R5K1 b - -&quot;,&quot;prima&quot;:&quot;e7f6&quot;,&quot;linea&quot;:[&quot;d3h7&quot;,&quot;f8h7&quot;,&quot;h6h7&quot;,&quot;g8f8&quot;,&quot;h7f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pezzo che dà matto in f7 è protetto dal cavallo in g5. Uno attacca, l’altro sostiene.&quot;,&quot;id&quot;:&quot;li-HZUSl&quot;,&quot;tit&quot;:&quot;Lichess HZUSl · difficoltà 1335&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k4r1/1pp2p1b/3p3p/pP1N1P2/P3P2q/3P1nr1/2P2Q1R/R4B1K w - -&quot;,&quot;prima&quot;:&quot;h2h4&quot;,&quot;linea&quot;:[&quot;g3g1&quot;,&quot;f2g1&quot;,&quot;g8g1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pezzo che dà matto in g1 è protetto dal cavallo in f3. Uno attacca, l’altro sostiene.&quot;,&quot;id&quot;:&quot;li-u2gy9&quot;,&quot;tit&quot;:&quot;Lichess u2gy9 · difficoltà 1367&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qk2r/1bppn1p1/p1n4p/1p2P1N1/1b6/1B3Q2/PP3PPP/RNB1R1K1 b kq -&quot;,&quot;prima&quot;:&quot;h8f8&quot;,&quot;linea&quot;:[&quot;b3f7&quot;,&quot;f8f7&quot;,&quot;f3f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pezzo che dà matto in f7 è protetto dal cavallo in g5. Uno attacca, l’altro sostiene.&quot;,&quot;id&quot;:&quot;li-UoNt0&quot;,&quot;tit&quot;:&quot;Lichess UoNt0 · difficoltà 1446&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1r1k/1pp3pp/1pnp4/3Q1PN1/2B4P/P1N5/1PP3P1/2Kn3R b - -&quot;,&quot;prima&quot;:&quot;d1c3&quot;,&quot;linea&quot;:[&quot;d5g8&quot;,&quot;f8g8&quot;,&quot;g5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco arriva da lontano, in f7, e le case intorno al re sono occupate o controllate.&quot;,&quot;id&quot;:&quot;li-lSQeK&quot;,&quot;tit&quot;:&quot;Lichess lSQeK · difficoltà 1499&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkr2/1b3p2/p3P1n1/1p1n1Q2/3N3p/6pP/PP4P1/R2B1RNK b q -&quot;,&quot;prima&quot;:&quot;d5e3&quot;,&quot;linea&quot;:[&quot;e6f7&quot;,&quot;f8f7&quot;,&quot;f5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pezzo che dà matto in f7 è protetto dalla torre in f1. Uno attacca, l’altro sostiene.&quot;,&quot;id&quot;:&quot;li-qs3ZO&quot;,&quot;tit&quot;:&quot;Lichess qs3ZO · difficoltà 1562&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/2q2pb1/4p1p1/pprp2P1/5PPQ/1PP4R/PK6/7R b - -&quot;,&quot;prima&quot;:&quot;c5c3&quot;,&quot;linea&quot;:[&quot;h4h8&quot;,&quot;g7h8&quot;,&quot;h3h8&quot;,&quot;g8g7&quot;,&quot;h1h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pezzo che dà matto in h7 è protetto dalla torre in h8. Uno attacca, l’altro sostiene.&quot;,&quot;id&quot;:&quot;li-Dv8o7&quot;,&quot;tit&quot;:&quot;Lichess Dv8o7 · difficoltà 1584&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r1q1rk1/3p2bp/1p1P1Np1/p1p1PpN1/3n1P2/PQ4P1/1P1B3P/5RK1 b - -&quot;,&quot;prima&quot;:&quot;g8h8&quot;,&quot;linea&quot;:[&quot;b3g8&quot;,&quot;f8g8&quot;,&quot;g5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco arriva da lontano, in f7, e le case intorno al re sono occupate o controllate.&quot;,&quot;id&quot;:&quot;li-q7j0B&quot;,&quot;tit&quot;:&quot;Lichess q7j0B · difficoltà 1594&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;kr5r/1R6/pRNp1n2/p3b1p1/N7/3B2p1/P4PP1/6K1 b - -&quot;,&quot;prima&quot;:&quot;b8b7&quot;,&quot;linea&quot;:[&quot;b6a6&quot;,&quot;b7a7&quot;,&quot;a6a7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pezzo che dà matto in a7 è protetto dal cavallo in c6. Uno attacca, l’altro sostiene.&quot;,&quot;id&quot;:&quot;li-6aW3Y&quot;,&quot;tit&quot;:&quot;Lichess 6aW3Y · difficoltà 1596&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkb1r/3b1ppp/p2pP3/n5N1/2Q1P3/2N5/PPP3PP/R1B2RK1 b kq -&quot;,&quot;prima&quot;:&quot;a5c4&quot;,&quot;linea&quot;:[&quot;e6f7&quot;,&quot;e8e7&quot;,&quot;c3d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco arriva da lontano, in d5, e le case intorno al re sono occupate o controllate.&quot;,&quot;id&quot;:&quot;li-JAzg6&quot;,&quot;tit&quot;:&quot;Lichess JAzg6 · difficoltà 1600&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Conta i pezzi che possono partecipare all’attacco. Quale manca?&quot;},&quot;id&quot;:&quot;sc8-61&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
