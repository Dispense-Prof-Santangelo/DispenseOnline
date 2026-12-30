/* SCACCHI, CAPITOLO 1 — testi originali. File generato da SCACCHI/generatori/cap01.py: non modificare a mano. */
LIBRO.capitoli.sc1.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "Prima si trova la colonna con la lettera, poi si sale fino alla traversa con il numero.",
     "tito": "Trova la casa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;casa&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/8/8 w - -&quot;,&quot;n&quot;:8,&quot;id&quot;:&quot;sc1-1&quot;}\"></div>",
     "nr": 1,
     "tag": "ALLENAMENTO"
    },
    {
     "l": 1,
     "s": "a1, b2, c3, d4, e5, f6, g7, h8",
     "tito": "La diagonale maggiore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;a1&quot;,&quot;b2&quot;,&quot;c3&quot;,&quot;d4&quot;,&quot;e5&quot;,&quot;f6&quot;,&quot;g7&quot;,&quot;h8&quot;],&quot;si&quot;:&quot;Sono tutte case scure, e uniscono due angoli opposti.&quot;,&quot;aiuto&quot;:&quot;Ogni casa della diagonale tocca la successiva solo con un vertice.&quot;,&quot;id&quot;:&quot;sc1-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Partendo da a1, a ogni passo si va avanti di una lettera e di un numero.",
     "t": "Tocca tutte le case della diagonale maggiore che parte da a1."
    },
    {
     "l": 1,
     "s": "c1, c2, c3, c4, c5, c6, c7, c8",
     "tito": "Incroci",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;c1&quot;,&quot;c2&quot;,&quot;c3&quot;,&quot;c4&quot;,&quot;c5&quot;,&quot;c6&quot;,&quot;c7&quot;,&quot;c8&quot;],&quot;si&quot;:&quot;Una colonna va da un giocatore all’altro e alterna case scure e chiare.&quot;,&quot;aiuto&quot;:&quot;Le colonne sono verticali.&quot;,&quot;id&quot;:&quot;sc1-3&quot;}\"></div>",
     "nr": 1,
     "t": "Tocca tutte le case della colonna c."
    },
    {
     "l": 2,
     "s": "a5, c5, e5, g5",
     "tito": "Dello stesso colore di a1",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/8/8 w - -&quot;,&quot;nocoord&quot;:1,&quot;sol&quot;:[&quot;a5&quot;,&quot;c5&quot;,&quot;e5&quot;,&quot;g5&quot;],&quot;si&quot;:&quot;Sono le quattro case scure della traversa. Da a1 si raggiungono sempre con un numero pari di passi.&quot;,&quot;aiuto&quot;:&quot;La traversa 5 è la quinta dal basso, e a1 è scura.&quot;,&quot;id&quot;:&quot;sc1-4&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa a1 è scura. Spostandosi di una casa in orizzontale o in verticale il colore cambia, quindi dopo un numero pari di passi si torna sul colore di partenza. Da a1 ad a5 i passi sono 4, da a1 a g5 sono 6 + 4 = 10. Lungo la traversa 5 il colore si alterna, perciò le case scure sono a5, c5, e5 e g5.",
     "t": "La casa a1 è l’angolo in basso a sinistra. Sulla scacchiera senza lettere e numeri, tocca tutte le case della traversa 5 che hanno lo stesso colore di a1."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La casa nell’angolo alla destra di ogni giocatore è scura.&quot;,0,&quot;Deve essere chiara.&quot;],[&quot;Una diagonale è formata da case dello stesso colore.&quot;,1,&quot;Le case di una diagonale si toccano solo per un vertice.&quot;],[&quot;Le traverse si indicano con le lettere.&quot;,0,&quot;Le lettere indicano le colonne, i numeri le traverse.&quot;],[&quot;La casa h1 è chiara.&quot;,1,&quot;È l’angolo a destra del Bianco.&quot;]],&quot;id&quot;:&quot;sc1-5&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    },
    {
     "l": 3,
     "s": "Le colonne centrali sono d ed e, le traverse centrali 4 e 5. Partendo dal centro si arriva prima.",
     "tito": "Trova la casa, senza aiuti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;casa&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/8/8 w - -&quot;,&quot;n&quot;:8,&quot;nocoord&quot;:1,&quot;id&quot;:&quot;sc1-6&quot;}\"></div>",
     "nr": 1,
     "t": "Lo stesso esercizio, ma le lettere e i numeri sul bordo non ci sono più.",
     "tag": "ALLENAMENTO"
    }
   ]
  }
 ],
 "p2": [
  {
   "es": [
    {
     "l": 1,
     "s": "b1, g1, b8, g8",
     "tito": "La casa dei cavalli",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;b1&quot;,&quot;g1&quot;,&quot;b8&quot;,&quot;g8&quot;],&quot;si&quot;:&quot;I cavalli partono fra la torre e l’alfiere.&quot;,&quot;aiuto&quot;:&quot;Negli angoli ci sono le torri.&quot;,&quot;id&quot;:&quot;sc1-7&quot;}\"></div>",
     "nr": 1,
     "sv": "I cavalli stanno accanto alle torri, che occupano gli angoli.",
     "t": "Tocca le quattro case da cui partono i cavalli."
    },
    {
     "l": 1,
     "s": "d1 ed e1. Il re e la donna del Bianco sono scambiati.",
     "tito": "Chi è fuori posto?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBKQBNR w - -&quot;,&quot;sol&quot;:[&quot;d1&quot;,&quot;e1&quot;],&quot;si&quot;:&quot;La donna bianca deve stare su una casa chiara, d1.&quot;,&quot;aiuto&quot;:&quot;Ricorda la regola della donna e del suo colore.&quot;,&quot;id&quot;:&quot;sc1-8&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna va sul suo colore. La casa d1 è chiara, quindi lì ci deve essere la donna bianca.",
     "t": "Due pezzi non sono al loro posto. Tocca le loro case."
    },
    {
     "l": 2,
     "s": "f8 e g8. L’alfiere e il cavallo di re del Nero sono scambiati.",
     "tito": "Un’altra svista",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqknbr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w - -&quot;,&quot;sol&quot;:[&quot;f8&quot;,&quot;g8&quot;],&quot;si&quot;:&quot;Dall’angolo verso il centro si trovano torre, cavallo e alfiere.&quot;,&quot;aiuto&quot;:&quot;Confronta il lato di re del Nero con quello del Bianco.&quot;,&quot;id&quot;:&quot;sc1-9&quot;}\"></div>",
     "nr": 1,
     "t": "Anche qui ci sono due pezzi scambiati. Tocca le loro case."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La donna nera comincia su una casa scura.&quot;,1,&quot;Parte da d8, che è scura come lei.&quot;],[&quot;Comincia il giocatore più esperto.&quot;,0,&quot;Comincia sempre il Bianco, e il colore si sorteggia.&quot;],[&quot;Ogni giocatore ha due torri, due cavalli e due alfieri.&quot;,1,&quot;Con re, donna e otto pedoni fanno 16 pezzi.&quot;],[&quot;Il re bianco comincia sul lato di donna.&quot;,0,&quot;Comincia in e1, sul lato di re, che va dalla colonna e alla h.&quot;]],&quot;id&quot;:&quot;sc1-10&quot;}\"></div>",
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
     "s": "c3, c4, d2, e2, e3",
     "tito": "Dove può andare il re?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/8/3PP3/3K4/2P5/8 w - -&quot;,&quot;sol&quot;:[&quot;c3&quot;,&quot;c4&quot;,&quot;d2&quot;,&quot;e2&quot;,&quot;e3&quot;],&quot;si&quot;:&quot;Le case d4, e4 e c2 sono occupate da pezzi propri.&quot;,&quot;aiuto&quot;:&quot;Il re non può andare dove c’è un suo pedone.&quot;,&quot;id&quot;:&quot;sc1-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Delle otto case intorno a d3 tre sono occupate dai pedoni bianchi.",
     "t": "Tocca tutte le case raggiungibili dal re."
    },
    {
     "l": 2,
     "s": "a4, b4, b6, c3, c4, c5, d3, d5, d6, d7, d8, e3, e4, e5, f2, f4, f6, g1",
     "tito": "Dove può andare la donna?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/1p3p2/8/3Q2P1/8/1P1P4/8 w - -&quot;,&quot;sol&quot;:[&quot;a4&quot;,&quot;b4&quot;,&quot;b6&quot;,&quot;c3&quot;,&quot;c4&quot;,&quot;c5&quot;,&quot;d3&quot;,&quot;d5&quot;,&quot;d6&quot;,&quot;d7&quot;,&quot;d8&quot;,&quot;e3&quot;,&quot;e4&quot;,&quot;e5&quot;,&quot;f2&quot;,&quot;f4&quot;,&quot;f6&quot;,&quot;g1&quot;],&quot;si&quot;:&quot;La donna si ferma prima di b2, d2 e g4 e può catturare in b6 e f6.&quot;,&quot;aiuto&quot;:&quot;Controlla una direzione alla volta. Le catture contano.&quot;,&quot;id&quot;:&quot;sc1-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Si percorrono le otto direzioni una alla volta, fermandosi prima dei pezzi propri e sopra quelli avversari.",
     "t": "Tocca tutte le case raggiungibili dalla donna, comprese quelle in cui cattura."
    },
    {
     "l": 1,
     "s": "Uno dei quattro angoli, a1, a8, h1 oppure h8",
     "tito": "Il posto peggiore per il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/8/8 w - -&quot;,&quot;pezzo&quot;:&quot;wK&quot;,&quot;sol&quot;:[&quot;a1&quot;,&quot;a8&quot;,&quot;h1&quot;,&quot;h8&quot;],&quot;si&quot;:&quot;Dall’angolo il re ha solo 3 case. Gli altri tre angoli vanno altrettanto bene.&quot;,&quot;altro&quot;:&quot;Da qui le case raggiungibili sono più di tre. Conta quelle intorno al re, e cerca un posto in cui molte direzioni finiscano fuori.&quot;,&quot;id&quot;:&quot;sc1-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Nell’angolo metà delle direzioni finisce fuori dalla scacchiera. Dalla casa a1, per esempio, il re può andare soltanto in a2, b1 e b2. Sul bordo le case sono 5, lontano dai bordi 8.",
     "t": "Metti il re in una casa da cui può raggiungere soltanto 3 case."
    },
    {
     "l": 1,
     "s": "Bastano 4 mosse, per esempio Re3, Rd4, Rxd5, Rxc4.",
     "tito": "Caccia al pedone con il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;caccia&quot;,&quot;fen&quot;:&quot;8/8/8/3p4/2p5/8/3K4/8 w - -&quot;,&quot;id&quot;:&quot;sc1-14&quot;,&quot;min&quot;:4}\"></div>",
     "nr": 1,
     "t": "Cattura tutti i pedoni con il minor numero di mosse. I pezzi neri restano fermi. Ricorda che il re non può andare su una casa che controllano."
    },
    {
     "l": 2,
     "s": "Bastano 5 mosse, per esempio Dxh1, Dxh8, Dxb8, Dxe5, Dxc3.",
     "tito": "Caccia con la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;caccia&quot;,&quot;fen&quot;:&quot;1n5n/8/8/4p3/8/2p5/8/3Q3b w - -&quot;,&quot;id&quot;:&quot;sc1-15&quot;,&quot;min&quot;:5}\"></div>",
     "nr": 1,
     "t": "Cattura tutti i pezzi neri con il minor numero di mosse. I pezzi neri restano fermi."
    },
    {
     "l": 3,
     "s": "Bastano 9 mosse, per esempio Dxd7, Dxh7, Dxe4, Dxa8, Dxa5, Dxg5, Dxg2, Dg8, Dxb3.",
     "tito": "Caccia lunga",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;caccia&quot;,&quot;fen&quot;:&quot;n7/3p3p/8/p5p1/4p3/1p6/6p1/3Q4 w - -&quot;,&quot;id&quot;:&quot;sc1-16&quot;,&quot;min&quot;:9}\"></div>",
     "nr": 1,
     "t": "Un cavallo e sette pedoni sparsi. Cerca un ordine in cui ogni cattura prepara la successiva."
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "c4, d3, d5, d6, d7, e4, f4, g4",
     "tito": "Dove può andare la torre?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/3p4/8/8/1P1R2p1/8/3P4/8 w - -&quot;,&quot;sol&quot;:[&quot;c4&quot;,&quot;d3&quot;,&quot;d5&quot;,&quot;d6&quot;,&quot;d7&quot;,&quot;e4&quot;,&quot;f4&quot;,&quot;g4&quot;],&quot;si&quot;:&quot;La torre cattura in d7 e g4 e si ferma prima di b4 e d2.&quot;,&quot;aiuto&quot;:&quot;Solo linee verticali e orizzontali.&quot;,&quot;id&quot;:&quot;sc1-17&quot;}\"></div>",
     "nr": 1,
     "t": "Tocca tutte le case raggiungibili dalla torre, catture comprese."
    },
    {
     "l": 2,
     "s": "Ta6 oppure Tf1",
     "tito": "Due mosse bastano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/8/R7 w - -&quot;,&quot;g&quot;:[&quot;f6&quot;],&quot;sol&quot;:[&quot;a1a6&quot;,&quot;a1f1&quot;],&quot;si&quot;:&quot;Le strade più brevi sono due, una passa da a6 e l’altra da f1.&quot;,&quot;altro&quot;:&quot;Da questa casa la torre non vede f6.&quot;,&quot;id&quot;:&quot;sc1-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Con una mossa la torre cambia colonna oppure traversa, non tutte e due. Può quindi andare prima sulla traversa 6, in a6, oppure prima sulla colonna f, in f1. Da lì arriva in f6 con la mossa seguente. Su una scacchiera vuota due mosse bastano sempre.",
     "t": "La torre deve andare da a1 a f6, la casa in giallo, in due mosse. Gioca tutte le prime mosse che lo permettono."
    },
    {
     "l": 2,
     "s": "b7, c6, f5",
     "tito": "L’alfiere e i colori",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/1p4p1/2pp4/5p2/7p/8/8/2B5 w - -&quot;,&quot;sol&quot;:[&quot;b7&quot;,&quot;c6&quot;,&quot;f5&quot;],&quot;si&quot;:&quot;Sono su case chiare, e un alfiere non cambia mai colore.&quot;,&quot;aiuto&quot;:&quot;Confronta il colore di c1 con quello delle case dei pedoni.&quot;,&quot;id&quot;:&quot;sc1-19&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in c1 si trova su una casa scura e resterà sempre sulle case scure. I pedoni in b7, c6 e f5 stanno su case chiare, quindi non potrà mai prenderli. Quelli in d6, g7 e h4 sono su case scure e prima o poi si possono raggiungere.",
     "t": "Tocca i pedoni neri che l’alfiere in c1 non potrà mai catturare, se restano fermi dove sono."
    },
    {
     "l": 1,
     "s": "Bastano 4 mosse, per esempio Txf1, Txf6, Txc6, Txc3.",
     "tito": "Caccia con la torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;caccia&quot;,&quot;fen&quot;:&quot;8/8/2p2p2/8/8/2p5/8/5b1R w - -&quot;,&quot;id&quot;:&quot;sc1-20&quot;,&quot;min&quot;:4}\"></div>",
     "nr": 1,
     "t": "Cattura tutti i pezzi neri con il minor numero di mosse."
    },
    {
     "l": 2,
     "s": "Bastano 6 mosse, per esempio Axb2, Axd4, Axf6, Ad8, Axb6, Axf2.",
     "tito": "Caccia con l’alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;caccia&quot;,&quot;fen&quot;:&quot;8/8/1p3p2/8/3p4/8/1p3p2/2B5 w - -&quot;,&quot;id&quot;:&quot;sc1-21&quot;,&quot;min&quot;:6}\"></div>",
     "nr": 1,
     "t": "Cattura tutti i pedoni con il minor numero di mosse."
    },
    {
     "l": 3,
     "s": "Bastano 7 mosse, per esempio Ta7, Txc7, Txg7, Tf7, Txf2, Tf4, Txb4.",
     "tito": "Torre contro torre di guardia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;caccia&quot;,&quot;vigila&quot;:1,&quot;fen&quot;:&quot;8/2p3p1/8/8/1n6/8/5p2/R7 w - -&quot;,&quot;id&quot;:&quot;sc1-22&quot;,&quot;min&quot;:7}\"></div>",
     "nr": 1,
     "t": "Questa volta i pezzi neri restano fermi ma sorvegliano le loro case. Non fermarti dove verresti catturato, altrimenti la mossa non vale.",
     "tag": "SFIDA"
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 1,
     "s": "c5, d2, d6, f2, f6, g3, g5",
     "tito": "Le case del cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/3p4/8/4N3/2P5/8/8 w - -&quot;,&quot;sol&quot;:[&quot;c5&quot;,&quot;d2&quot;,&quot;d6&quot;,&quot;f2&quot;,&quot;f6&quot;,&quot;g3&quot;,&quot;g5&quot;],&quot;si&quot;:&quot;Sette case, perché in c3 c’è un pedone bianco. In d6 il cavallo può catturare.&quot;,&quot;aiuto&quot;:&quot;Intorno al centro le case sono otto, ma una può essere occupata da un pezzo proprio.&quot;,&quot;id&quot;:&quot;sc1-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Si contano due case in una direzione e una di lato. La casa c3 è occupata da un pedone bianco.",
     "t": "Tocca tutte le case raggiungibili dal cavallo."
    },
    {
     "l": 1,
     "s": "Ca3, Cc3, Cf3, Ch3",
     "tito": "Le prime mosse dei cavalli",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;sol&quot;:[&quot;b1a3&quot;,&quot;b1c3&quot;,&quot;g1f3&quot;,&quot;g1h3&quot;],&quot;si&quot;:&quot;Quattro mosse. Con le 16 dei pedoni fanno le 20 possibili prime mosse del Bianco.&quot;,&quot;altro&quot;:&quot;È una mossa regolare, ma qui muoviamo solo i cavalli.&quot;,&quot;id&quot;:&quot;sc1-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo salta i pedoni. Dalle case di partenza può andare solo sulla terza traversa.",
     "t": "Gioca tutte le mosse possibili dei cavalli bianchi dalla posizione iniziale."
    },
    {
     "l": 2,
     "s": "e6",
     "tito": "Alla sesta mossa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;8/8/1p2p3/8/5p2/2p5/8/1N6 w - -&quot;,&quot;sol&quot;:[&quot;e6&quot;],&quot;si&quot;:&quot;Sei è un numero pari, quindi il cavallo è tornato sul colore di partenza. La casa e6 è l’unica chiara.&quot;,&quot;per&quot;:{&quot;b6&quot;:&quot;La casa b6 è scura. Il cavallo ci arriva solo con un numero dispari di mosse.&quot;,&quot;c3&quot;:&quot;La casa c3 è scura. Il cavallo ci arriva solo con un numero dispari di mosse.&quot;,&quot;f4&quot;:&quot;La casa f4 è scura. Il cavallo ci arriva solo con un numero dispari di mosse.&quot;},&quot;aiuto&quot;:&quot;Tocca uno dei pedoni neri. A ogni mossa il cavallo cambia colore.&quot;,&quot;id&quot;:&quot;sc1-25&quot;}\"></div>",
     "nr": 1,
     "sv": "A ogni mossa il cavallo cambia colore. Parte da b1, una casa chiara, e dopo 6 mosse, numero pari, è di nuovo su una casa chiara. Fra i quattro pedoni soltanto quello in e6 sta su una casa chiara. Una strada possibile è Cd2, Ce4, Cg5, Ce4, Cc5 e Cxe6.",
     "t": "I pedoni restano fermi. Il cavallo parte da b1, una casa chiara, e cattura il suo primo pedone esattamente alla sesta mossa. Uno solo dei quattro pedoni può essere quello catturato. Toccalo."
    },
    {
     "l": 1,
     "s": "Bastano 3 mosse, per esempio Cxc4, Cxd6, Cxf5.",
     "tito": "Caccia con il cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;caccia&quot;,&quot;fen&quot;:&quot;8/8/3p4/5p2/2p5/8/3N4/8 w - -&quot;,&quot;id&quot;:&quot;sc1-26&quot;,&quot;min&quot;:3}\"></div>",
     "nr": 1,
     "t": "Cattura tutti i pedoni con il minor numero di mosse."
    },
    {
     "l": 2,
     "s": "Bastano 8 mosse, per esempio Cb3, Cxa1, Cb3, Cc5, Cd7, Cf8, Cg6, Cxh8.",
     "tito": "Il cavallo e l’angolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;caccia&quot;,&quot;fen&quot;:&quot;7b/8/8/8/3N4/8/8/b7 w - -&quot;,&quot;id&quot;:&quot;sc1-27&quot;,&quot;min&quot;:8}\"></div>",
     "nr": 1,
     "t": "Due alfieri negli angoli opposti. Trova la strada più breve per prenderli tutti e due."
    },
    {
     "l": 3,
     "s": "Bastano 11 mosse, per esempio Cxe7, Cg8, Cxf6, Ce8, Cxc7, Ca8, Cxb6, Cd5, Cxf4, Cd5, Cxb4.",
     "tito": "Sei pedoni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;caccia&quot;,&quot;fen&quot;:&quot;8/2p1p3/1p3p2/3N4/1p3p2/8/8/8 w - -&quot;,&quot;id&quot;:&quot;sc1-28&quot;,&quot;min&quot;:11}\"></div>",
     "nr": 1,
     "t": "Un pedone dopo l’altro. Cerca l’ordine giusto."
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "d3, e3, e4, f3",
     "tito": "Le mosse di un pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/3n1n2/4P3/8 w - -&quot;,&quot;sol&quot;:[&quot;d3&quot;,&quot;e3&quot;,&quot;e4&quot;,&quot;f3&quot;],&quot;si&quot;:&quot;Due avanzando e due catturando.&quot;,&quot;aiuto&quot;:&quot;Il pedone avanza in un modo e cattura in un altro.&quot;,&quot;id&quot;:&quot;sc1-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone è sulla casa di partenza, quindi può avanzare di una o due case. In diagonale può catturare i due cavalli.",
     "t": "Tocca tutte le case in cui può arrivare il pedone bianco."
    },
    {
     "l": 2,
     "s": "g3 oppure g4. Il pedone in g2 è l’unico che può muoversi.",
     "tito": "L’unico pedone libero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;8/8/8/1p2p3/1P2P3/8/6P1/8 w - -&quot;,&quot;sol&quot;:[&quot;g2g3&quot;,&quot;g2g4&quot;],&quot;si&quot;:&quot;Gli altri due pedoni sono bloccati.&quot;,&quot;altro&quot;:&quot;Riprova.&quot;,&quot;id&quot;:&quot;sc1-30&quot;}\"></div>",
     "nr": 1,
     "sv": "I pedoni in b4 ed e4 sono bloccati dai pedoni neri davanti a loro.",
     "t": "Trova tutte le mosse possibili del Bianco."
    },
    {
     "l": 2,
     "s": "exd8=D",
     "tito": "Promozione con cattura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r4/4P1k1/8/8/8/8/6K1/8 w - -&quot;,&quot;sol&quot;:[&quot;e7d8q&quot;],&quot;si&quot;:&quot;Una donna in più e la torre nera eliminata, con una sola mossa.&quot;,&quot;no&quot;:{&quot;e7e8q&quot;:&quot;La torre in d8 catturerebbe subito la nuova donna.&quot;,&quot;e7d8r&quot;:&quot;La cattura è giusta, ma una donna vale di più.&quot;,&quot;e7d8b&quot;:&quot;La cattura è giusta, ma una donna vale di più.&quot;,&quot;e7d8n&quot;:&quot;La cattura è giusta, ma una donna vale di più.&quot;},&quot;altro&quot;:&quot;Cerca una mossa del pedone.&quot;,&quot;id&quot;:&quot;sc1-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Se il pedone avanza in e8 la torre nera lo cattura. Catturando la torre, invece, il pedone si promuove e guadagna anche 5 punti.",
     "t": "Promuovi il pedone nel modo più vantaggioso."
    },
    {
     "l": 2,
     "s": "Bastano 4 mosse, per esempio bxc3, cxd4, dxe5, exf6.",
     "tito": "Un pedone affamato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;caccia&quot;,&quot;fen&quot;:&quot;8/8/5p2/4p3/3p4/2p5/1P6/8 w - -&quot;,&quot;id&quot;:&quot;sc1-32&quot;,&quot;min&quot;:4}\"></div>",
     "nr": 1,
     "t": "Con il solo pedone cattura tutti i pezzi neri con il minor numero di mosse."
    },
    {
     "l": 1,
     "s": "a) F · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone può catturare il pezzo che gli sta davanti.&quot;,0,&quot;Cattura solo in diagonale. Davanti resta bloccato.&quot;],[&quot;Un pedone promosso deve diventare una donna.&quot;,0,&quot;Si può scegliere anche torre, alfiere o cavallo.&quot;],[&quot;Si possono avere due donne dello stesso colore.&quot;,1,&quot;Basta promuovere un pedone mentre la donna è ancora in gioco.&quot;],[&quot;Un pedone nero si promuove sulla prima traversa.&quot;,1,&quot;Avanza verso il lato del Bianco.&quot;]],&quot;id&quot;:&quot;sc1-33&quot;}\"></div>",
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
     "s": "Dxf6 e Dxh4",
     "tito": "Tutte le catture",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;4k3/8/2p2n2/8/2B2Q1p/8/8/4K3 w - -&quot;,&quot;sol&quot;:[&quot;f4f6&quot;,&quot;f4h4&quot;],&quot;si&quot;:&quot;La donna ha due bersagli, l’alfiere nessuno.&quot;,&quot;altro&quot;:&quot;Questa mossa è regolare, ma non cattura nulla.&quot;,&quot;id&quot;:&quot;sc1-34&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere controlla case vuote. Il pedone in c6 non è raggiunto da nessuno.",
     "t": "Trova tutte le catture possibili del Bianco."
    },
    {
     "l": 2,
     "s": "exd6 e.p.",
     "tito": "Passando accanto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4k3/3p4/8/4P3/8/8/8/4K3 b - -&quot;,&quot;prima&quot;:&quot;d7d5&quot;,&quot;sol&quot;:[&quot;e5d6&quot;],&quot;si&quot;:&quot;Il pedone nero in d5 è uscito dalla scacchiera, anche se il nostro è arrivato in d6.&quot;,&quot;altro&quot;:&quot;È una mossa regolare, ma così perdi il diritto alla presa en passant.&quot;,&quot;id&quot;:&quot;sc1-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone nero ha fatto due passi ed è finito accanto a quello bianco. Il Bianco cattura come se si fosse fermato in d6.",
     "t": "Il Nero avanza di due case. Rispondi con la presa en passant."
    },
    {
     "l": 2,
     "s": "dxe3 e.p.",
     "tito": "Tocca al Nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;4k3/8/8/8/3p4/8/4P3/4K3 w - -&quot;,&quot;prima&quot;:&quot;e2e4&quot;,&quot;sol&quot;:[&quot;d4e3&quot;],&quot;si&quot;:&quot;Il pedone nero va in e3, la casa che il pedone bianco ha attraversato.&quot;,&quot;altro&quot;:&quot;È una mossa regolare, ma non è la presa en passant.&quot;,&quot;id&quot;:&quot;sc1-36&quot;}\"></div>",
     "nr": 1,
     "t": "La presa en passant vale anche per il Nero. Trovala."
    },
    {
     "l": 2,
     "s": "e6 e f6",
     "tito": "Troppo tardi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4k3/8/5n2/3pP3/8/8/8/4K3 w - -&quot;,&quot;sol&quot;:[&quot;e6&quot;,&quot;f6&quot;],&quot;si&quot;:&quot;In d6 non si può più andare. Il diritto alla presa en passant è durato una mossa sola.&quot;,&quot;aiuto&quot;:&quot;Il pedone avanza dritto e cattura in diagonale. La presa en passant vale solo subito dopo il passo doppio.&quot;,&quot;id&quot;:&quot;sc1-37&quot;}\"></div>",
     "nr": 1,
     "sv": "La presa en passant si poteva fare soltanto alla mossa immediatamente successiva. Ora il pedone in e5 può avanzare in e6 oppure catturare normalmente il cavallo in f6, ma non può più andare in d6.",
     "t": "Il Nero ha giocato d7–d5, accanto al nostro pedone in e5. Noi abbiamo mosso il re, poi il Nero ha portato un cavallo in f6. Tocca tutte le case in cui il pedone in e5 può andare adesso."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Se si può catturare, bisogna farlo.&quot;,0,&quot;La cattura è una scelta, non un obbligo.&quot;],[&quot;Tutti i pezzi, tranne il pedone, catturano come si muovono.&quot;,1,&quot;Il pedone avanza dritto e cattura in diagonale.&quot;],[&quot;Un cavallo può catturare en passant.&quot;,0,&quot;Solo un pedone può farlo, e solo contro un pedone.&quot;],[&quot;Vince chi cattura più pezzi.&quot;,0,&quot;Si vince con lo scaccomatto.&quot;]],&quot;id&quot;:&quot;sc1-38&quot;}\"></div>",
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
     "s": "g1, il re bianco. Il Bianco è avanti di 2 punti.",
     "tito": "Chi è in vantaggio?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;6k1/5ppp/2n5/8/8/8/5PPP/2R3K1 w - -&quot;,&quot;sol&quot;:[&quot;g1&quot;],&quot;si&quot;:&quot;Il Bianco ha 8 punti contro 6. Torre contro cavallo vale 2 punti.&quot;,&quot;per&quot;:{&quot;g8&quot;:&quot;I pedoni sono pari. Confronta il cavallo nero con la torre bianca.&quot;},&quot;aiuto&quot;:&quot;Tocca uno dei due re. Torre 5, cavallo 3, pedone 1.&quot;,&quot;id&quot;:&quot;sc1-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha torre e tre pedoni, 5 + 3 = 8 punti. Il Nero ha cavallo e tre pedoni, 3 + 3 = 6 punti.",
     "t": "Conta il materiale dei due giocatori, senza i re. Poi tocca il re di chi è in vantaggio."
    },
    {
     "l": 1,
     "s": "Axb6",
     "tito": "Un buon cambio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5rk1/p4ppp/1r3n2/8/3B4/8/PP3PPP/3RR1K1 w - -&quot;,&quot;sol&quot;:[&quot;d4b6&quot;],&quot;si&quot;:&quot;Il Nero riprende con il pedone, ma il Bianco ha guadagnato 2 punti.&quot;,&quot;no&quot;:{&quot;d4f6&quot;:&quot;Un alfiere per un cavallo, 3 punti per 3. C’è un cambio migliore.&quot;},&quot;altro&quot;:&quot;Cattura con l’alfiere in d4.&quot;,&quot;id&quot;:&quot;sc1-40&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in b6 e il cavallo in f6 sono tutti e due difesi da un pedone, quindi in ogni caso il Nero riprenderà l’alfiere. Prendendo la torre il Bianco dà 3 punti e ne riceve 5, prendendo il cavallo dà 3 e riceve 3.",
     "t": "L’alfiere in d4 può catturare due pezzi, tutti e due difesi. Scegli la cattura che fa guadagnare materiale."
    },
    {
     "l": 2,
     "s": "Txb7",
     "tito": "Difeso o indifeso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/1b3p1p/6p1/5n2/8/8/1R4PP/5RK1 w - -&quot;,&quot;sol&quot;:[&quot;b2b7&quot;],&quot;si&quot;:&quot;L’alfiere era indifeso. Tre punti senza dare nulla in cambio.&quot;,&quot;no&quot;:{&quot;f1f5&quot;:&quot;Il pedone in g6 riprenderebbe. Una torre per un cavallo è una perdita di 2 punti.&quot;},&quot;id&quot;:&quot;sc1-41&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in b7 non è protetto da nessuno. Il cavallo in f5 invece è protetto dal pedone in g6, e catturarlo con la torre farebbe perdere 2 punti.",
     "t": "Il Bianco può catturare due pezzi. Scegli la cattura giusta."
    },
    {
     "l": 2,
     "s": "cxd5",
     "tito": "Con quale pezzo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4k3/pp3ppp/4p3/3p4/2P5/1B1Q4/PP3PPP/4K3 w - -&quot;,&quot;sol&quot;:[&quot;c4d5&quot;],&quot;si&quot;:&quot;Se il Nero riprende, abbiamo dato un pedone per un pedone.&quot;,&quot;no&quot;:{&quot;d3d5&quot;:&quot;Dopo exd5 avresti dato la donna per un pedone.&quot;},&quot;id&quot;:&quot;sc1-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d5 è protetto dal pedone in e6. Con qualunque pezzo si catturi, il Nero può riprendere. Conviene catturare con quello che vale meno, il pedone.",
     "t": "Quasi tutti i pezzi bianchi attaccano il pedone in d5, che è protetto. Con quale conviene catturarlo?"
    },
    {
     "l": 2,
     "s": "exd5. Il Bianco ha perso 2 punti.",
     "tito": "Conta fino in fondo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;4k3/5pb1/4p3/3n4/8/8/1P3P2/3RK3 w - -&quot;,&quot;prima&quot;:&quot;d1d5&quot;,&quot;sol&quot;:[&quot;e6d5&quot;],&quot;si&quot;:&quot;Tre punti guadagnati e cinque persi. Per il Bianco il bilancio è −2.&quot;,&quot;no&quot;:{&quot;g7b2&quot;:&quot;Prendi un pedone, 1 punto, e lasci scappare una torre che ne vale 5.&quot;},&quot;altro&quot;:&quot;La torre in d5 si può catturare.&quot;,&quot;id&quot;:&quot;sc1-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha preso un cavallo, 3 punti, ma il cavallo era difeso. Dopo exd5 perde la torre, 5 punti, e il suo bilancio è 3 − 5 = −2.",
     "t": "Il Bianco prende il cavallo con la torre e pensa di aver guadagnato 3 punti. Gioca la mossa del Nero che gli fa cambiare idea."
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "0-0",
     "tito": "Al sicuro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -&quot;,&quot;sol&quot;:[&quot;e1g1&quot;],&quot;si&quot;:&quot;Il re è dietro i suoi pedoni e la torre si avvicina al centro.&quot;,&quot;altro&quot;:&quot;Muovi il re di due case verso la torre.&quot;,&quot;id&quot;:&quot;sc1-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re va da e1 a g1 e la torre da h1 a f1.",
     "t": "Fai l’arrocco corto."
    },
    {
     "l": 1,
     "s": "0-0-0",
     "tito": "Arrocco lungo del Nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r3kbnr/pppq1ppp/2npb3/4p3/4P3/2NPB3/PPPQ1PPP/R3KBNR b KQkq -&quot;,&quot;sol&quot;:[&quot;e8c8&quot;],&quot;si&quot;:&quot;Il re arriva in c8 e la torre in d8.&quot;,&quot;altro&quot;:&quot;Muovi il re di due case verso la torre in a8.&quot;,&quot;id&quot;:&quot;sc1-45&quot;}\"></div>",
     "nr": 1,
     "t": "Arrocca con il Nero sul lato di donna."
    },
    {
     "l": 2,
     "s": "a6, l’alfiere",
     "tito": "Chi impedisce l’arrocco?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;3rk3/8/b7/8/1n6/8/5PPP/4K2R w K -&quot;,&quot;sol&quot;:[&quot;a6&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;a6&quot;,&quot;f1&quot;,1]],&quot;r&quot;:[&quot;f1&quot;]},&quot;si&quot;:&quot;L’alfiere controlla f1, e il re non può attraversare una casa controllata.&quot;,&quot;per&quot;:{&quot;d8&quot;:&quot;La torre controlla d1. Il re, per arroccare corto, passa dall’altra parte.&quot;,&quot;b4&quot;:&quot;Il cavallo controlla d3, c2 e altre case, ma nessuna fra e1 e g1.&quot;},&quot;aiuto&quot;:&quot;Il re deve passare da f1 e arrivare in g1. Quale pezzo nero controlla una di queste case?&quot;,&quot;id&quot;:&quot;sc1-46&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere nero in a6 controlla la diagonale fino a f1, la casa che il re dovrebbe attraversare. La torre in d8 controlla d1, che servirebbe per l’arrocco lungo. Il cavallo in b4 non controlla nessuna casa fra e1 e g1.",
     "t": "Re e torre bianchi non si sono mai mossi, eppure il Bianco non può arroccare corto. Tocca il pezzo nero che glielo impedisce."
    },
    {
     "l": 3,
     "s": "0-0-0",
     "tito": "E adesso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1r2k3/8/8/8/8/8/P1P5/R3K3 w Q -&quot;,&quot;sol&quot;:[&quot;e1c1&quot;],&quot;si&quot;:&quot;Contano solo le case del re, d1 e c1. La casa b1 può essere controllata.&quot;,&quot;no&quot;:{&quot;a2a3&quot;:&quot;L’arrocco è permesso. La torre nera controlla b1, ma il re non passa da quella casa.&quot;},&quot;altro&quot;:&quot;Le risposte possibili sono due, l’arrocco lungo oppure a3.&quot;,&quot;id&quot;:&quot;sc1-47&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre nera in b8 controlla la casa b1. Il re però passa solo da d1 e arriva in c1, che sono libere e non controllate. La casa b1 la attraversa soltanto la torre, e per lei non ci sono divieti.",
     "t": "Re e torre bianchi non si sono mai mossi. Se l’arrocco lungo è permesso, giocalo. Se è vietato, avanza il pedone in a3."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nell’arrocco il re si sposta sempre di due case.&quot;,1,&quot;Vale sia per il corto sia per il lungo.&quot;],[&quot;Se il re si è mosso ed è tornato al suo posto, può ancora arroccare.&quot;,0,&quot;Il diritto si perde per sempre.&quot;],[&quot;Si può arroccare per uscire da uno scacco.&quot;,0,&quot;Sotto scacco l’arrocco è vietato.&quot;],[&quot;Si può arroccare anche se la torre è attaccata.&quot;,1,&quot;Le condizioni sull’attacco riguardano solo il re.&quot;]],&quot;id&quot;:&quot;sc1-48&quot;}\"></div>",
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
     "s": "1. e4 e5 2. Cf3 Cc6 3. Ac4 Ac5 4. 0-0",
     "tito": "Gioca le mosse scritte",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;mosse&quot;:[&quot;e2e4&quot;,&quot;e7e5&quot;,&quot;g1f3&quot;,&quot;b8c6&quot;,&quot;f1c4&quot;,&quot;f8c5&quot;,&quot;e1g1&quot;],&quot;si&quot;:&quot;Hai rigiocato l’inizio di una delle aperture più antiche, la partita Italiana.&quot;,&quot;id&quot;:&quot;sc1-49&quot;}\"></div>",
     "nr": 1,
     "t": "Leggi la notazione e gioca le mosse, sia del Bianco sia del Nero."
    },
    {
     "l": 1,
     "s": "Il cavallo cattura il pedone in e5.",
     "tito": "Dalla scrittura alla mossa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4k3/5p2/8/4p3/8/5N2/1B3P2/4K3 w - -&quot;,&quot;sol&quot;:[&quot;f3e5&quot;],&quot;si&quot;:&quot;Sigla del pezzo, segno della cattura, casa di arrivo.&quot;,&quot;no&quot;:{&quot;b2e5&quot;:&quot;Hai catturato con l’alfiere, e questa mossa si scrive Axe5.&quot;},&quot;altro&quot;:&quot;La C indica il cavallo, la x una cattura, e5 la casa di arrivo.&quot;,&quot;id&quot;:&quot;sc1-50&quot;}\"></div>",
     "nr": 1,
     "sv": "La C è la sigla del cavallo, la x indica una cattura, e5 è la casa di arrivo.",
     "t": "Gioca la mossa <b>Cxe5</b>."
    },
    {
     "l": 2,
     "s": "La torre in a1 va in d1.",
     "tito": "Due torri",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4k3/8/8/8/8/8/5PPP/R4RK1 w - -&quot;,&quot;sol&quot;:[&quot;a1d1&quot;],&quot;si&quot;:&quot;La lettera a dice che si muove la torre della colonna a.&quot;,&quot;no&quot;:{&quot;f1d1&quot;:&quot;Hai mosso la torre della colonna f, e questa mossa si scrive Tfd1.&quot;},&quot;altro&quot;:&quot;La casa di arrivo è d1. La lettera a indica la colonna da cui parte la torre.&quot;,&quot;id&quot;:&quot;sc1-51&quot;}\"></div>",
     "nr": 1,
     "sv": "Entrambe le torri possono andare in d1. La lettera dopo la sigla è la colonna di partenza di quella che muove.",
     "t": "Gioca la mossa <b>Tad1</b>."
    },
    {
     "l": 2,
     "s": "Dxd5",
     "tito": "Dall’inglese all’italiano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4k3/pp3ppp/8/3p4/8/1BNQ4/PP3PPP/4K3 w - -&quot;,&quot;sol&quot;:[&quot;d3d5&quot;],&quot;si&quot;:&quot;In italiano si scrive Dxd5. La Q sta per &lt;i&gt;queen&lt;/i&gt;, la donna.&quot;,&quot;no&quot;:{&quot;c3d5&quot;:&quot;In inglese il cavallo è la N, &lt;i&gt;knight&lt;/i&gt;.&quot;,&quot;b3d5&quot;:&quot;In inglese l’alfiere è la B, &lt;i&gt;bishop&lt;/i&gt;.&quot;},&quot;altro&quot;:&quot;La mossa è una cattura in d5. Quale pezzo si indica con la Q?&quot;,&quot;id&quot;:&quot;sc1-52&quot;}\"></div>",
     "nr": 1,
     "sv": "La Q è la donna, <i>queen</i>. Le case non cambiano, cambia solo la sigla del pezzo. Con il cavallo si leggerebbe la N, con l’alfiere la B.",
     "t": "Su un sito in inglese leggi <b>Qxd5</b>. Tre pezzi bianchi possono catturare in d5. Gioca la mossa scritta."
    },
    {
     "l": 2,
     "s": "Te1",
     "tito": "Attenzione alla R",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/5pp1/7p/8/8/8/5PPP/R4K2 w - -&quot;,&quot;sol&quot;:[&quot;a1e1&quot;],&quot;si&quot;:&quot;In inglese la R è la torre. In italiano questa mossa si scrive Te1.&quot;,&quot;no&quot;:{&quot;f1e1&quot;:&quot;Hai letto la R all’italiana. In inglese il re si indica con la K.&quot;},&quot;altro&quot;:&quot;La casa di arrivo è e1.&quot;,&quot;id&quot;:&quot;sc1-53&quot;}\"></div>",
     "nr": 1,
     "sv": "In inglese la R è <i>rook</i>, la torre. Il re è K, <i>king</i>.",
     "t": "Nello stesso sito inglese leggi <b>Re1</b>. Sia il re sia la torre possono andare in e1. Gioca la mossa scritta."
    },
    {
     "l": 3,
     "s": "1. d4 Cf6 2. Cc3 d5 3. Ag5 Cbd7 4. Cxd5 Cxd5 5. Axe7 Axe7",
     "tito": "Una partita più lunga",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;mosse&quot;:[&quot;d2d4&quot;,&quot;g8f6&quot;,&quot;b1c3&quot;,&quot;d7d5&quot;,&quot;c1g5&quot;,&quot;b8d7&quot;,&quot;c3d5&quot;,&quot;f6d5&quot;,&quot;g5e7&quot;,&quot;f8e7&quot;],&quot;note&quot;:{&quot;6&quot;:&quot;La b dice quale dei due cavalli si è mosso.&quot;},&quot;si&quot;:&quot;Conta il materiale. Il Bianco ha dato un cavallo e un alfiere, 6 punti, e ha preso due pedoni.&quot;,&quot;id&quot;:&quot;sc1-54&quot;}\"></div>",
     "nr": 1,
     "t": "Rigioca questa apertura. Attenzione alla terza mossa del Nero."
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc1.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Le posizioni vengono da partite giocate su Lichess. Accanto a ogni esercizio c’è il codice del problema. Per risolverli basta quello che abbiamo studiato in questo capitolo.",
    "es": [
     {
      "l": 1,
      "s": "1… fxe3",
      "tito": "1. Il pezzo indifeso",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;2k5/p4p2/Pp1p4/2pPp3/4Ppqb/4R3/1PPNN2Q/5K2 b - -&quot;,&quot;sol&quot;:[&quot;f4e3&quot;],&quot;si&quot;:&quot;La torre era indifesa.&quot;,&quot;no&quot;:{&quot;g4e2&quot;:&quot;In e2 la donna verrebbe ripresa. Daresti 10 punti per 3.&quot;},&quot;id&quot;:&quot;sc1-55&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre bianca in e3 non è difesa da nessun pezzo. Il pedone in f4 la cattura in diagonale e il Nero guadagna 5 punti. L’altra cattura, Dxe2, è un errore, perché in e2 la donna verrebbe ripresa e il Nero perderebbe 10 punti per 3.",
      "t": "Il Bianco ha appena portato la torre in e3. Trova il pezzo che si può catturare senza perdere nulla.",
      "tag": "Lichess E2QJR"
     },
     {
      "l": 1,
      "s": "1. Cxb5",
      "tito": "2. Un altro pezzo indifeso",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2r4/p3k1pp/np2pp2/1bb5/1pNN1P2/1P2B3/P1P3PP/R2R2K1 w - -&quot;,&quot;sol&quot;:[&quot;d4b5&quot;],&quot;si&quot;:&quot;L’alfiere in b5 non era protetto.&quot;,&quot;no&quot;:{&quot;c4b6&quot;:&quot;Il pedone in b6 è difeso. Daresti 3 punti per 1.&quot;,&quot;d4e6&quot;:&quot;Il pedone in e6 è difeso dal re. Daresti 3 punti per 1.&quot;},&quot;id&quot;:&quot;sc1-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Nessun pezzo nero può arrivare in b5. Le altre catture, Cxb6 e Cxe6, prendono pedoni difesi.",
      "t": "Un pezzo nero non è difeso da nessuno. Catturalo.",
      "tag": "Lichess M5T6a"
     },
     {
      "l": 1,
      "s": "1. gxh6 e.p.",
      "tito": "3. Passando",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/5p1p/6p1/3pP1P1/5P2/3KP3/8/8 b - -&quot;,&quot;prima&quot;:&quot;h7h5&quot;,&quot;sol&quot;:[&quot;g5h6&quot;],&quot;si&quot;:&quot;Presa en passant.&quot;,&quot;id&quot;:&quot;sc1-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone nero è passato da h7 a h5 e si trova accanto a quello bianco in g5. Aspettando anche una sola mossa il diritto si perderebbe.",
      "t": "Il Nero gioca h7–h5. Il Bianco ha una sola cattura possibile.",
      "tag": "Lichess oye90"
     },
     {
      "l": 1,
      "s": "1. c4 d5 2. cxd5 Cf6 3. Cc3 Cxd5 4. Cxd5 Dxd5 5. Cf3 Cc6",
      "tito": "4. Da Lichess all’italiano",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;mosse&quot;:[&quot;c2c4&quot;,&quot;d7d5&quot;,&quot;c4d5&quot;,&quot;g8f6&quot;,&quot;b1c3&quot;,&quot;f6d5&quot;,&quot;c3d5&quot;,&quot;d8d5&quot;,&quot;g1f3&quot;,&quot;b8c6&quot;],&quot;si&quot;:&quot;È l’inizio di una partita vera, la stessa del paragrafo 10.&quot;,&quot;id&quot;:&quot;sc1-58&quot;}\"></div>",
      "nr": 1,
      "sv": "Basta cambiare N in C e Q in D. I pedoni non hanno sigla in nessuna lingua.",
      "t": "In inglese queste mosse si scrivono <i>1. c4 d5 2. cxd5 Nf6 3. Nc3 Nxd5 4. Nxd5 Qxd5 5. Nf3 Nc6</i>. Giocale leggendo la versione italiana.",
      "tag": "Lichess IuXId"
     },
     {
      "l": 2,
      "s": "0-0-0",
      "tito": "5. Si può arroccare?",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rn2k1r1/pp2p2p/2p3p1/4P3/5Q2/4P2P/PPP2Pq1/R3K2R w KQq -&quot;,&quot;sol&quot;:[&quot;e1c1&quot;],&quot;si&quot;:&quot;La donna in g2 sorveglia f1 e g1, ma non le case dall’altra parte.&quot;,&quot;altro&quot;:&quot;Qui serve un arrocco. Controlla le case attraversate dal re da una parte e dall’altra.&quot;,&quot;id&quot;:&quot;sc1-59&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna nera in g2 controlla f1 e g1, la casa che il re attraverserebbe e quella di arrivo, quindi l’arrocco corto è vietato. Per quello lungo b1, c1 e d1 sono libere e né d1 né c1 sono controllate.",
      "t": "Tocca al Bianco, che non ha mai mosso né il re né le torri. Uno solo dei due arrocchi è permesso. Giocalo.",
      "tag": "Lichess XwlXE"
     },
     {
      "l": 2,
      "s": "1. exf6 e.p.",
      "tito": "6. Trova la presa en passant",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q1r1k/ppp1bp1p/2n1b2p/3pP3/8/2PQ1N1P/P1B2PP1/RN2R1K1 b - -&quot;,&quot;prima&quot;:&quot;f7f5&quot;,&quot;sol&quot;:[&quot;e5f6&quot;],&quot;si&quot;:&quot;Il pedone nero in f5 è catturato come se si fosse fermato in f6.&quot;,&quot;no&quot;:{&quot;d3d5&quot;:&quot;Il pedone in d5 è difeso. Perderesti la donna.&quot;,&quot;d3f5&quot;:&quot;Il pedone in f5 è difeso. Perderesti la donna.&quot;},&quot;id&quot;:&quot;sc1-60&quot;}\"></div>",
      "nr": 1,
      "sv": "Le altre due catture, Dxd5 e Dxf5, prendono pedoni difesi e farebbero perdere la donna.",
      "t": "Il Nero gioca f7–f5. Il Bianco ha tre catture possibili. Gioca quella en passant.",
      "tag": "Lichess Bd6xG"
     },
     {
      "l": 2,
      "s": "1… Cxg4",
      "tito": "7. Conta i punti",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r4rk1/5ppp/p1p1pq2/1p2n1B1/6Q1/3P3P/PPP2PP1/R4RK1 b - -&quot;,&quot;sol&quot;:[&quot;e5g4&quot;],&quot;si&quot;:&quot;Conta fino in fondo. Dopo Axf6 Cxf6 il Nero resta in vantaggio di 3 punti.&quot;,&quot;no&quot;:{&quot;f6g5&quot;:&quot;La donna bianca in g4 riprenderebbe. Dieci punti per tre.&quot;,&quot;f6f2&quot;:&quot;Il pedone in f2 è difeso dalla torre e dal re.&quot;,&quot;e5d3&quot;:&quot;Prendi un pedone, ma lasci la tua donna attaccata.&quot;},&quot;id&quot;:&quot;sc1-61&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo cattura la donna, +10. Il Bianco può rispondere Axf6, −10, ma il Nero riprende con Cxf6, +3. Alla fine il Nero ha un alfiere in più.",
      "t": "L’alfiere bianco in g5 attacca la donna nera. Il Nero ha quattro catture. Qual è la migliore?",
      "tag": "Lichess r2SDs"
     },
     {
      "l": 2,
      "s": "1. gxh4",
      "tito": "8. Due pezzi indifesi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1r3qk1/1ppb2p1/p2p1p1p/3P4/2P4n/PP3QPB/1B3P1P/4R1K1 w - -&quot;,&quot;sol&quot;:[&quot;g3h4&quot;],&quot;si&quot;:&quot;Un pezzo guadagnato e nessun pericolo rimasto.&quot;,&quot;no&quot;:{&quot;h3d7&quot;:&quot;Il cavallo in h4 catturerebbe la donna in f3.&quot;,&quot;f3f6&quot;:&quot;Il pedone in f6 è difeso. Perderesti la donna.&quot;,&quot;b2f6&quot;:&quot;Il pedone in f6 è difeso, e la tua donna resta attaccata.&quot;},&quot;id&quot;:&quot;sc1-62&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo nero in h4 attacca la donna bianca in f3. Catturandolo si guadagnano 3 punti e si elimina la minaccia. Con Axd7 si guadagnerebbe un alfiere, ma il cavallo prenderebbe la donna.",
      "t": "L’alfiere in d7 e il cavallo in h4 sono tutti e due indifesi. Un pezzo nero, però, attacca la tua donna. Quale cattura scegli?",
      "tag": "Lichess Ih7Ko"
     },
     {
      "l": 3,
      "s": "0-0",
      "tito": "9. Uno sì e uno no",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q3r/1p3pk1/p2p1n2/4p1Qp/2BpP1b1/3P2N1/PPP5/R3K2R b KQ -&quot;,&quot;prima&quot;:&quot;g7f8&quot;,&quot;sol&quot;:[&quot;e1g1&quot;],&quot;si&quot;:&quot;L’alfiere in g4 sorveglia d1 e vieta l’altro arrocco. La torre ora attacca il cavallo in f6.&quot;,&quot;altro&quot;:&quot;Qui serve un arrocco. Segui le diagonali degli alfieri neri.&quot;,&quot;id&quot;:&quot;sc1-63&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere nero in g4 controlla d1, una casa che il re dovrebbe attraversare per andare in c1. Le case f1 e g1 invece non sono controllate, quindi l’arrocco corto è permesso. In più la torre arriva in f1 e attacca il cavallo in f6 lungo la colonna f.",
      "t": "La donna bianca ha dato scacco in g5 e il re nero si ritira in f8. Il re e le torri del Bianco non si sono mai mossi e in mezzo non ci sono pezzi. Gioca l’unico arrocco permesso.",
      "tag": "Lichess fKXxF"
     },
     {
      "l": 3,
      "s": "Cxb5, Cxd5, Cxg5, Dxb5, Dxf5, exf6 e.p.",
      "tito": "10. Tutte le catture",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;r2q1rk1/3bbp2/p1n1p2p/1p1pP1p1/3P4/2NQ1NP1/PPB3PP/R3R1K1 b - -&quot;,&quot;prima&quot;:&quot;f7f5&quot;,&quot;sol&quot;:[&quot;c3b5&quot;,&quot;c3d5&quot;,&quot;d3b5&quot;,&quot;d3f5&quot;,&quot;e5f6&quot;,&quot;f3g5&quot;],&quot;si&quot;:&quot;Tutte e sei, compresa quella en passant.&quot;,&quot;altro&quot;:&quot;È una mossa regolare, ma non cattura nulla.&quot;,&quot;id&quot;:&quot;sc1-64&quot;}\"></div>",
      "nr": 1,
      "sv": "La più facile da dimenticare è la presa en passant.",
      "t": "Il Nero gioca f7–f5. Trova tutte e sei le catture del Bianco, buone o cattive.",
      "tag": "Lichess 2H5ws"
     },
     {
      "l": 3,
      "s": "1… dxe4",
      "tito": "11. Riprendere e contare",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r2q1rk1/pb2nppp/1p2p3/2pp4/P2PN3/2PBPN2/1P3PPP/R2QR1K1 b - -&quot;,&quot;sol&quot;:[&quot;d5e4&quot;],&quot;si&quot;:&quot;Un cavallo per un cavallo. E la diagonale dell’alfiere in b7 ora è aperta.&quot;,&quot;no&quot;:{&quot;c5d4&quot;:&quot;Prendi un pedone, ma resti con un cavallo in meno.&quot;},&quot;id&quot;:&quot;sc1-65&quot;}\"></div>",
      "nr": 1,
      "sv": "Il Bianco ha appena preso un cavallo in e4, e riprendendo subito il conto torna in pari. Se poi il Bianco gioca Axe4, il pedone d5 non c’è più e l’alfiere in b7 cattura a sua volta in e4.",
      "t": "Il Bianco ha appena catturato un cavallo nero in e4. Il Nero può catturare con il pedone c5 o con il pedone d5. Quale scegli?",
      "tag": "Lichess XYxGl"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: il pezzo indifeso",
  "gruppi": [
   {
    "istr": "Venti problemi dal database aperto di Lichess, dal più facile al più impegnativo. In ognuno l’avversario fa una mossa e lascia un pezzo senza difesa. Trovalo e catturalo.",
    "es": [
     {
      "l": 2,
      "s": "Prima si guarda che cosa è cambiato con l’ultima mossa. Poi per ogni pezzo avversario che si può raggiungere ci si chiede se un compagno lo protegge.",
      "tito": "Venti pezzi da trovare",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;id&quot;:&quot;li-I4VEG&quot;,&quot;fen&quot;:&quot;8/8/6P1/4n2P/3k4/8/K7/8 b - -&quot;,&quot;prima&quot;:&quot;e5g6&quot;,&quot;sol&quot;:[&quot;h5g6&quot;],&quot;gira&quot;:0,&quot;tit&quot;:&quot;Lichess I4VEG · difficoltà 540&quot;,&quot;si&quot;:&quot;Il cavallo in g6 era indifeso. Il pedone cattura e nessuno può riprendere, quindi si guadagnano 3 punti.&quot;},{&quot;id&quot;:&quot;li-Efv1N&quot;,&quot;fen&quot;:&quot;6k1/pb5p/1pq3p1/5p2/3B4/P1pP1N1P/2P1Q2b/6K1 w - -&quot;,&quot;prima&quot;:&quot;e2h2&quot;,&quot;sol&quot;:[&quot;c6f3&quot;],&quot;gira&quot;:1,&quot;tit&quot;:&quot;Lichess Efv1N · difficoltà 582&quot;,&quot;si&quot;:&quot;Il cavallo in f3 era indifeso. La donna cattura e nessuno può riprendere, quindi si guadagnano 3 punti.&quot;},{&quot;id&quot;:&quot;li-vOuax&quot;,&quot;fen&quot;:&quot;b7/P4p2/5k1p/1Bp2p2/2P2P2/4K1PP/8/8 w - -&quot;,&quot;prima&quot;:&quot;b5c6&quot;,&quot;sol&quot;:[&quot;a8c6&quot;],&quot;gira&quot;:1,&quot;tit&quot;:&quot;Lichess vOuax · difficoltà 611&quot;,&quot;si&quot;:&quot;L’alfiere in c6 era indifeso. L’alfiere cattura e nessuno può riprendere, quindi si guadagnano 3 punti.&quot;},{&quot;id&quot;:&quot;li-hBCTw&quot;,&quot;fen&quot;:&quot;5rk1/5qp1/1NpR1p1p/2P1p3/1b2P2P/pb2QNP1/5P2/5BK1 w - -&quot;,&quot;prima&quot;:&quot;e3b3&quot;,&quot;sol&quot;:[&quot;f7b3&quot;],&quot;gira&quot;:1,&quot;tit&quot;:&quot;Lichess hBCTw · difficoltà 627&quot;,&quot;si&quot;:&quot;La donna in b3 era indifesa. La donna cattura e nessuno può riprendere, quindi si guadagnano 10 punti.&quot;},{&quot;id&quot;:&quot;li-XzePZ&quot;,&quot;fen&quot;:&quot;6k1/p5p1/1p5p/5P2/5pP1/1Pn2P2/P1p4P/2N1K3 b - -&quot;,&quot;prima&quot;:&quot;c3a2&quot;,&quot;sol&quot;:[&quot;c1a2&quot;],&quot;gira&quot;:0,&quot;tit&quot;:&quot;Lichess XzePZ · difficoltà 636&quot;,&quot;si&quot;:&quot;Il cavallo in a2 era indifeso. Il cavallo cattura e nessuno può riprendere, quindi si guadagnano 3 punti.&quot;},{&quot;id&quot;:&quot;li-QCHCE&quot;,&quot;fen&quot;:&quot;8/8/1p6/p3kb2/P7/3B4/2pK4/8 b - -&quot;,&quot;prima&quot;:&quot;e5d4&quot;,&quot;sol&quot;:[&quot;d3f5&quot;],&quot;gira&quot;:0,&quot;tit&quot;:&quot;Lichess QCHCE · difficoltà 637&quot;,&quot;si&quot;:&quot;L’alfiere in f5 era indifeso. L’alfiere cattura e nessuno può riprendere, quindi si guadagnano 3 punti.&quot;},{&quot;id&quot;:&quot;li-ndHLD&quot;,&quot;fen&quot;:&quot;3r4/3P4/3R4/8/8/6p1/4k1Kp/8 b - -&quot;,&quot;prima&quot;:&quot;d8d7&quot;,&quot;sol&quot;:[&quot;d6d7&quot;],&quot;gira&quot;:0,&quot;tit&quot;:&quot;Lichess ndHLD · difficoltà 651&quot;,&quot;si&quot;:&quot;La torre in d7 era indifesa. La torre cattura e nessuno può riprendere, quindi si guadagnano 5 punti.&quot;},{&quot;id&quot;:&quot;li-lfdaY&quot;,&quot;fen&quot;:&quot;4r3/5kpp/p4p2/1p1n4/1Pp2P2/P2bBPP1/3P1K1P/4R3 b - -&quot;,&quot;prima&quot;:&quot;d5b6&quot;,&quot;sol&quot;:[&quot;e3b6&quot;],&quot;gira&quot;:0,&quot;tit&quot;:&quot;Lichess lfdaY · difficoltà 672&quot;,&quot;si&quot;:&quot;Il cavallo in b6 era indifeso. L’alfiere cattura e nessuno può riprendere, quindi si guadagnano 3 punti.&quot;},{&quot;id&quot;:&quot;li-rQflk&quot;,&quot;fen&quot;:&quot;8/2r2P2/6P1/p7/1p4K1/k7/8/8 b - -&quot;,&quot;prima&quot;:&quot;c7f7&quot;,&quot;sol&quot;:[&quot;g6f7&quot;],&quot;gira&quot;:0,&quot;tit&quot;:&quot;Lichess rQflk · difficoltà 673&quot;,&quot;si&quot;:&quot;La torre in f7 era indifesa. Il pedone cattura e nessuno può riprendere, quindi si guadagnano 5 punti.&quot;},{&quot;id&quot;:&quot;li-LOa6e&quot;,&quot;fen&quot;:&quot;8/8/6k1/1p2KpP1/2b5/8/3B4/8 b - -&quot;,&quot;prima&quot;:&quot;c4d5&quot;,&quot;sol&quot;:[&quot;e5d5&quot;],&quot;gira&quot;:0,&quot;tit&quot;:&quot;Lichess LOa6e · difficoltà 675&quot;,&quot;si&quot;:&quot;L’alfiere in d5 era indifeso. Il re cattura e nessuno può riprendere, quindi si guadagnano 3 punti.&quot;},{&quot;id&quot;:&quot;li-4Fwjw&quot;,&quot;fen&quot;:&quot;6r1/6P1/5K2/2k4P/8/8/3n4/8 b - -&quot;,&quot;prima&quot;:&quot;g8g7&quot;,&quot;sol&quot;:[&quot;f6g7&quot;],&quot;gira&quot;:0,&quot;tit&quot;:&quot;Lichess 4Fwjw · difficoltà 691&quot;,&quot;si&quot;:&quot;La torre in g7 era indifesa. Il re cattura e nessuno può riprendere, quindi si guadagnano 5 punti.&quot;},{&quot;id&quot;:&quot;li-cMBXW&quot;,&quot;fen&quot;:&quot;8/5kB1/p3bp1P/1pPp1p1P/1P1P1K2/P7/8/8 w - -&quot;,&quot;prima&quot;:&quot;h6h7&quot;,&quot;sol&quot;:[&quot;f7g7&quot;],&quot;gira&quot;:1,&quot;tit&quot;:&quot;Lichess cMBXW · difficoltà 697&quot;,&quot;si&quot;:&quot;L’alfiere in g7 era indifeso. Il re cattura e nessuno può riprendere, quindi si guadagnano 3 punti.&quot;},{&quot;id&quot;:&quot;li-mDxnD&quot;,&quot;fen&quot;:&quot;3br3/1p3pkp/pnr3p1/n1p5/P3P1N1/2P1BP2/4B1PP/1R1R2K1 w - -&quot;,&quot;prima&quot;:&quot;e3c5&quot;,&quot;sol&quot;:[&quot;c6c5&quot;],&quot;gira&quot;:1,&quot;tit&quot;:&quot;Lichess mDxnD · difficoltà 711&quot;,&quot;si&quot;:&quot;L’alfiere in c5 era indifeso. La torre cattura e nessuno può riprendere, quindi si guadagnano 3 punti.&quot;},{&quot;id&quot;:&quot;li-v3jER&quot;,&quot;fen&quot;:&quot;2r3k1/5p2/3RqBp1/4Pp1p/5P1P/7K/6P1/8 b - -&quot;,&quot;prima&quot;:&quot;e6d6&quot;,&quot;sol&quot;:[&quot;e5d6&quot;],&quot;gira&quot;:0,&quot;tit&quot;:&quot;Lichess v3jER · difficoltà 715&quot;,&quot;si&quot;:&quot;La donna in d6 era indifesa. Il pedone cattura e nessuno può riprendere, quindi si guadagnano 10 punti.&quot;},{&quot;id&quot;:&quot;li-dQWGR&quot;,&quot;fen&quot;:&quot;8/8/P4k2/R6P/r7/3K4/8/8 w - -&quot;,&quot;prima&quot;:&quot;a6a7&quot;,&quot;sol&quot;:[&quot;a4a5&quot;],&quot;gira&quot;:1,&quot;tit&quot;:&quot;Lichess dQWGR · difficoltà 733&quot;,&quot;si&quot;:&quot;La torre in a5 era indifesa. La torre cattura e nessuno può riprendere, quindi si guadagnano 5 punti.&quot;},{&quot;id&quot;:&quot;li-pHIxh&quot;,&quot;fen&quot;:&quot;8/8/8/8/pK6/N7/1k6/8 w - -&quot;,&quot;prima&quot;:&quot;b4a5&quot;,&quot;sol&quot;:[&quot;b2a3&quot;],&quot;gira&quot;:1,&quot;tit&quot;:&quot;Lichess pHIxh · difficoltà 749&quot;,&quot;si&quot;:&quot;Il cavallo in a3 era indifeso. Il re cattura e nessuno può riprendere, quindi si guadagnano 3 punti.&quot;},{&quot;id&quot;:&quot;li-ydZDc&quot;,&quot;fen&quot;:&quot;8/8/8/4bR2/2pk1p2/5P2/2K5/8 w - -&quot;,&quot;prima&quot;:&quot;f5e5&quot;,&quot;sol&quot;:[&quot;d4e5&quot;],&quot;gira&quot;:1,&quot;tit&quot;:&quot;Lichess ydZDc · difficoltà 757&quot;,&quot;si&quot;:&quot;La torre in e5 era indifesa. Il re cattura e nessuno può riprendere, quindi si guadagnano 5 punti.&quot;},{&quot;id&quot;:&quot;li-SdFCO&quot;,&quot;fen&quot;:&quot;8/8/R1b5/8/5p2/6pk/8/6K1 b - -&quot;,&quot;prima&quot;:&quot;f4f3&quot;,&quot;sol&quot;:[&quot;a6c6&quot;],&quot;gira&quot;:0,&quot;tit&quot;:&quot;Lichess SdFCO · difficoltà 772&quot;,&quot;si&quot;:&quot;L’alfiere in c6 era indifeso. La torre cattura e nessuno può riprendere, quindi si guadagnano 3 punti.&quot;},{&quot;id&quot;:&quot;li-LfQzN&quot;,&quot;fen&quot;:&quot;2rr3k/1p2q1pp/p7/4pb2/2BN4/7P/PP1Q1PP1/4RRK1 b - -&quot;,&quot;prima&quot;:&quot;c8c4&quot;,&quot;sol&quot;:[&quot;d4f5&quot;],&quot;gira&quot;:0,&quot;tit&quot;:&quot;Lichess LfQzN · difficoltà 790&quot;,&quot;si&quot;:&quot;L’alfiere in f5 era indifeso. Il cavallo cattura e nessuno può riprendere, quindi si guadagnano 3 punti.&quot;},{&quot;id&quot;:&quot;li-wk7Ih&quot;,&quot;fen&quot;:&quot;r1bqkbnr/pppn2pp/8/4pp2/2P5/2N2N2/PP2PPPP/R1BQKB1R w KQkq -&quot;,&quot;prima&quot;:&quot;f3e5&quot;,&quot;sol&quot;:[&quot;d7e5&quot;],&quot;gira&quot;:1,&quot;tit&quot;:&quot;Lichess wk7Ih · difficoltà 795&quot;,&quot;si&quot;:&quot;Il cavallo in e5 era indifeso. Il cavallo cattura e nessuno può riprendere, quindi si guadagnano 3 punti.&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Conta che cosa guadagni e che cosa può riprendere l’avversario. C’è un pezzo completamente indifeso.&quot;},&quot;id&quot;:&quot;sc1-66&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
