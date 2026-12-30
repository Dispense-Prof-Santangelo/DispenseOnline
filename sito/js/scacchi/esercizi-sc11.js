/* SCACCHI, CAPITOLO 11 — testi originali. File generato da SCACCHI/generatori/cap11.py: non modificare a mano. */
LIBRO.capitoli.sc11.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "e5 e d3",
     "tito": "Trova i tappi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4k3/pp4pp/2n5/4B3/2r5/3N2P1/PP3P1P/4RQK1 w - -&quot;,&quot;sol&quot;:[&quot;e5&quot;,&quot;d3&quot;],&quot;si&quot;:&quot;Dietro l’alfiere c’è la torre in e1, dietro il cavallo c’è la donna in f1.&quot;,&quot;aiuto&quot;:&quot;Parti dalla torre in e1 e dalla donna in f1 e segui le loro linee oltre il primo pezzo bianco.&quot;,&quot;id&quot;:&quot;sc11-1&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in e5 chiude la colonna e alla torre in e1, che altrimenti darebbe scacco al re. Il cavallo in d3 chiude la diagonale alla donna in f1, che altrimenti attaccherebbe la torre in c4.",
     "t": "Due pezzi bianchi fanno da tappo e possono scoprire un attacco a un pezzo nero. Tocca le loro case."
    },
    {
     "l": 1,
     "s": "1. exd5+",
     "tito": "Il pedone sulla colonna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4k3/6pp/8/3r4/4P3/8/6PP/4R1K1 w - -&quot;,&quot;sol&quot;:[&quot;e4d5&quot;],&quot;si&quot;:&quot;Una torre catturata e il re sotto scacco.&quot;,&quot;no&quot;:{&quot;e4e5&quot;:&quot;Il pedone è ancora sulla colonna e. La torre resta coperta.&quot;},&quot;altro&quot;:&quot;È una mossa regolare, ma non scopre la torre in e1.&quot;,&quot;id&quot;:&quot;sc11-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone copre la colonna e. Se avanza resta sulla stessa colonna e la torre rimane coperta. Catturando in d5 invece la libera, guadagna una torre e dà scacco di scoperta.",
     "t": "Il pedone in e4 fa da tappo alla torre. Trova la mossa che la scopre."
    },
    {
     "l": 2,
     "s": "e4",
     "tito": "Un tappo per due linee",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;4k3/7r/8/8/8/8/PP3PPP/1B2R1K1 b - -&quot;,&quot;pezzo&quot;:&quot;wN&quot;,&quot;sol&quot;:[&quot;e4&quot;],&quot;no&quot;:{&quot;e2&quot;:&quot;Qui il cavallo copre soltanto la torre in e1.&quot;,&quot;e5&quot;:&quot;Qui il cavallo copre soltanto la torre in e1.&quot;,&quot;d3&quot;:&quot;Qui il cavallo copre soltanto l’alfiere in b1.&quot;,&quot;f5&quot;:&quot;Qui il cavallo copre soltanto l’alfiere in b1.&quot;},&quot;si&quot;:&quot;Qualunque salto scopre uno scacco e un attacco alla torre in h7.&quot;,&quot;altro&quot;:&quot;Segui la colonna della torre e la diagonale dell’alfiere, e cerca la casa in cui si incrociano.&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;e1&quot;,&quot;e8&quot;,1],[&quot;b1&quot;,&quot;h7&quot;,1]]},&quot;id&quot;:&quot;sc11-3&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in e1 guarda il re lungo la colonna e, l’alfiere in b1 guarda la torre in h7 lungo la diagonale b1–h7. Le due linee si incrociano in e4. Da lì ogni salto del cavallo le apre insieme. Una donna in e4 non potrebbe scoprire lo scacco, perché lo darebbe già lei.",
     "t": "La torre in e1 e l’alfiere in b1 sono pronti ad attaccare. Metti un cavallo bianco nella casa in cui fa da tappo a tutti e due nello stesso momento."
    },
    {
     "l": 2,
     "s": "1. Cc6+",
     "tito": "Inchiodatura o scoperta?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2qk1r1/ppp2ppp/5n2/4N1B1/8/6Q1/PPP2PPP/4R1K1 w - -&quot;,&quot;sol&quot;:[&quot;e5c6&quot;],&quot;no&quot;:{&quot;e5f7&quot;:&quot;Lo scacco c’è e la donna è attaccata, ma il re esce dalla colonna catturando il cavallo.&quot;,&quot;e5g6&quot;:&quot;Lo scacco c’è, ma da g6 il cavallo non attacca la donna.&quot;,&quot;g5f6&quot;:&quot;È l’alfiere che cattura il pezzo inchiodato. Qui cerchiamo la scoperta.&quot;},&quot;si&quot;:&quot;Il pedone in b7 non può catturare, perché il re è sotto lo scacco della torre in e1.&quot;,&quot;altro&quot;:&quot;Guarda di che colore è il pezzo in mezzo. Quello bianco è il tappo della torre in e1.&quot;,&quot;id&quot;:&quot;sc11-4&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in g5 vede la donna in d8 oltre un cavallo nero, quindi si tratta di un’inchiodatura. La torre in e1 vede il re in e8 oltre un cavallo bianco, quindi il Bianco ha pronta una scoperta. In c6 il cavallo attacca la donna mentre la torre dà scacco.",
     "t": "Due cavalli stanno in mezzo a una linea. Uno è inchiodato, l’altro può scoprire uno scacco. Muovi quello che scopre lo scacco e attacca con lui la donna nera, senza regalarlo."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Il pezzo scoperto attacca senza essersi mosso.&quot;,1,&quot;Si muove solo quello che gli stava davanti.&quot;],[&quot;Un cavallo può stare dietro ed essere scoperto da un compagno.&quot;,0,&quot;Il cavallo salta, quindi nessuno può chiudergli una linea.&quot;],[&quot;Un cavallo che fa da tappo libera la linea con qualunque mossa.&quot;,1,&quot;Il suo salto non resta mai sulla stessa colonna, traversa o diagonale.&quot;],[&quot;Un pedone che avanza scopre sempre la torre che ha dietro sulla stessa colonna.&quot;,0,&quot;Avanzando resta sulla colonna. Deve catturare.&quot;]],&quot;id&quot;:&quot;sc11-5&quot;}\"></div>",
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
     "s": "49.&nbsp;Rd3+ Rb5 50.&nbsp;Rxc3",
     "tito": "Il re che attacca",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p2/2kp4/3n4/p2PK1p1/P7/6B1/8 b - -&quot;,&quot;prima&quot;:&quot;d5c3&quot;,&quot;linea&quot;:[&quot;e4d3&quot;,&quot;c6b5&quot;,&quot;d3c3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Anche un re può fare da tappo, e può attaccare i pezzi vicini.&quot;,&quot;id&quot;:&quot;sc11-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re in e4 è il tappo sulla diagonale fra l’alfiere in g2 e il re nero in c6. Andando in d3 scopre lo scacco e attacca il cavallo in c3, che nessuno protegge.",
     "t": "Quale pezzo bianco chiude la diagonale dell’alfiere? Spostalo nella casa giusta.",
     "tag": "Lichess CRLzJ"
    },
    {
     "l": 1,
     "s": "27.&nbsp;d6+ Rh8 28.&nbsp;d7",
     "tito": "Un pedone in corsa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2n3k1/1p4pp/p2p1p2/3PP3/1P2P3/1B6/P5PP/6K1 b - -&quot;,&quot;prima&quot;:&quot;d6e5&quot;,&quot;linea&quot;:[&quot;d5d6&quot;,&quot;g8h8&quot;,&quot;d6d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco ha regalato al pedone una mossa in più.&quot;,&quot;id&quot;:&quot;sc11-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d5 chiude la diagonale all’alfiere in b3. Avanzando in d6 scopre lo scacco, e alla mossa seguente arriva in d7, da dove attacca il cavallo in c8 e minaccia la promozione.",
     "t": "Un pedone bianco vuole arrivare in fondo. Fagli guadagnare un tempo.",
     "tag": "Lichess ZrI3S"
    },
    {
     "l": 2,
     "s": "31.&nbsp;e5+ Rh8 32.&nbsp;exd6",
     "tito": "La spinta in e5",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1r1n1/1b4pk/3q1p1p/1p1P4/p3P1P1/P2Q3P/BPP2R2/1K4R1 b - -&quot;,&quot;prima&quot;:&quot;b7a6&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;h7h8&quot;,&quot;e5d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un pedone ha attaccato la donna in una casa controllata dall’avversario.&quot;,&quot;id&quot;:&quot;sc11-8&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in d3 e il re in h7 sono sulla stessa diagonale, separati dal pedone in e4. Il pedone avanza con scacco di scoperta e attacca la donna in d6. Il pedone in f6 non può catturarlo, perché lo scacco resterebbe.",
     "t": "La donna bianca guarda verso il re nero. Che cosa la ferma?",
     "tag": "Lichess nYlTn"
    },
    {
     "l": 2,
     "s": "23…&nbsp;Ae6+ 24.&nbsp;Rg1 Axh3",
     "tito": "Dietro c’è una torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r2/pp3b2/3k2p1/2pnp1Pp/3p4/1P3N1B/PBP2K1P/3RR3 w - -&quot;,&quot;prima&quot;:&quot;f3e5&quot;,&quot;linea&quot;:[&quot;f7e6&quot;,&quot;f2g1&quot;,&quot;e6h3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il bersaglio era dall’altra parte della scacchiera.&quot;,&quot;id&quot;:&quot;sc11-9&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in f8 e il re in f2 sono sulla stessa colonna, con l’alfiere in f7 in mezzo. L’alfiere va in e6, dà scacco di scoperta e attacca l’alfiere indifeso in h3.",
     "t": "Tocca al Nero. Scegli bene la casa in cui mandare il tappo.",
     "tag": "Lichess 8mGjc"
    },
    {
     "l": 3,
     "s": "30…&nbsp;Cg5#, 30…&nbsp;Ce5#, 30…&nbsp;Ch4#, 30…&nbsp;Cd2#, 30…&nbsp;Cg1#, 30…&nbsp;Ce1#",
     "tito": "Quasi tutte vanno bene",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;8/5pp1/2bp2kp/2b5/1PP5/1P3nP1/1B5P/R6K b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f3g5&quot;,&quot;f3e5&quot;,&quot;f3h4&quot;,&quot;f3d2&quot;,&quot;f3g1&quot;,&quot;f3e1&quot;],&quot;si&quot;:&quot;Sei mosse su otto. Le altre due lasciano una via di fuga.&quot;,&quot;altro&quot;:&quot;Questa non dà matto. Controlla se il re bianco ha ancora una casa.&quot;,&quot;id&quot;:&quot;sc11-10&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in c6 dà scacco lungo la grande diagonale appena il cavallo si sposta. L’alfiere in c5 controlla g1. Il cavallo ha otto mosse, ma in d4 chiuderebbe la diagonale c5–g1 e il re fuggirebbe in g1. In h2 lascerebbe la cattura al re, che uscirebbe dalla diagonale.",
     "t": "Tocca al Nero. Il cavallo in f3 può dare matto in molti modi. Trova tutte le mosse che danno matto.",
     "tag": "Lichess OAnQV"
    },
    {
     "l": 1,
     "s": "1… Ae7, 1… De7, 1… Ce4",
     "tito": "Due pedoni che guardano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pppp1ppp/2N2n2/8/8/8/PPPPQPPP/RNB1KB1R b KQkq - 3 5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f8e7&quot;,&quot;d8e7&quot;,&quot;f6e4&quot;],&quot;si&quot;:&quot;Tre mosse, e nessuna cattura il cavallo. Prima bisogna parare lo scacco.&quot;,&quot;altro&quot;:&quot;Riprova.&quot;,&quot;id&quot;:&quot;sc11-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco viene dalla donna in e2. Il re non ha case libere, quindi si può soltanto mettere un pezzo sulla colonna e. Catturare il cavallo in c6 non parerebbe lo scacco ed è illegale. In tutti e tre i casi il cavallo può prendere la donna, che si trovi in d8 o in e7.",
     "t": "Il cavallo bianco in c6 è attaccato da due pedoni, ma il re è sotto lo scacco della donna in e2. Gioca tutte le mosse che il Nero può fare."
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 1,
     "s": "47…&nbsp;Cf4+ 48.&nbsp;Rf3 Txe5",
     "tito": "Un cavallo ben piazzato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4r3/4nk2/4R1p1/6P1/8/8/4R1K1 w - -&quot;,&quot;prima&quot;:&quot;g1g2&quot;,&quot;linea&quot;:[&quot;e6f4&quot;,&quot;g2f3&quot;,&quot;e7e5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo scacco ha impedito al Bianco di catturare per primo.&quot;,&quot;id&quot;:&quot;sc11-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in e6 è il tappo fra la torre in e7 e quella bianca in e5. Salta in f4 con scacco e scopre la propria torre. La torre in e5 non può cambiarsi in e7, perché prima il Bianco deve muovere il re.",
     "t": "Le torri sono una di fronte all’altra. Tocca al Nero.",
     "tag": "Lichess E4Paq"
    },
    {
     "l": 1,
     "s": "18…&nbsp;Ah2+ 19.&nbsp;Rxh2 Dxd5",
     "tito": "Donne a confronto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/1pp2ppp/p2b4/4Q3/P2P4/2P4P/5PP1/R1B2RK1 w - -&quot;,&quot;prima&quot;:&quot;e5d5&quot;,&quot;linea&quot;:[&quot;d6h2&quot;,&quot;g1h2&quot;,&quot;d8d5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere è stato il prezzo della donna.&quot;,&quot;id&quot;:&quot;sc11-13&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in d6 separa le due donne. Dà scacco in h2 e scopre la donna in d8, che dopo la risposta del re cattura quella bianca in d5. Il Nero dà un alfiere per un pedone e guadagna la donna.",
     "t": "Se l’alfiere si spostasse senza scacco, il Bianco cambierebbe le donne. Trova di meglio.",
     "tag": "Lichess mpA6e"
    },
    {
     "l": 2,
     "s": "19.&nbsp;Ag4+ Axg4 20.&nbsp;Txe5",
     "tito": "La colonna e",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2krr3/ppp2ppp/8/4N2b/1PP1q3/P6P/4BPP1/R1Q1R1K1 b - -&quot;,&quot;prima&quot;:&quot;e4e5&quot;,&quot;linea&quot;:[&quot;e2g4&quot;,&quot;h5g4&quot;,&quot;e1e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere si perde, ma la torre cattura la donna.&quot;,&quot;id&quot;:&quot;sc11-14&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in e2 copre la torre in e1. Con lo scacco in g4 attraversa la diagonale che porta al re in c8 e scopre l’attacco alla donna in e5.",
     "t": "Una donna su una colonna aperta corre sempre un rischio. Dimostralo.",
     "tag": "Lichess kMIXt"
    },
    {
     "l": 2,
     "s": "23.&nbsp;Axf7+ Rxf7 24.&nbsp;Txd8",
     "tito": "Prima lo scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/p3pp1p/1p2b1p1/2pB4/2P5/1P2P1P1/P2R1P1P/5K2 b - -&quot;,&quot;prima&quot;:&quot;e6g4&quot;,&quot;linea&quot;:[&quot;d5f7&quot;,&quot;g8f7&quot;,&quot;d2d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un alfiere per una torre e un pedone.&quot;,&quot;id&quot;:&quot;sc11-15&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere cattura in f7 e dà scacco. Quando il re riprende, la torre in d2 prende quella in d8.",
     "t": "Le torri si guardano sulla colonna d, con un alfiere bianco in mezzo.",
     "tag": "Lichess u6NBB"
    },
    {
     "l": 1,
     "s": "15.&nbsp;Axh7+ Rxh7 16.&nbsp;Dxd4",
     "tito": "Il conto alla fine",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/ppp1bppp/4p3/4P3/1n1P4/3B1P2/PP3P1P/R1BQR1K1 b - -&quot;,&quot;prima&quot;:&quot;d8d4&quot;,&quot;linea&quot;:[&quot;d3h7&quot;,&quot;g8h7&quot;,&quot;d1d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un pedone e una donna in cambio di un alfiere.&quot;,&quot;id&quot;:&quot;sc11-16&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in d3 è fra la donna in d1 e quella nera in d4. Cattura in h7 con scacco e la scopre. Il Bianco prende un pedone e una donna, 1 + 10 = 11 punti, e perde l’alfiere, 3 punti. Il guadagno è di 8 punti.",
     "t": "Tocca al Bianco. Le due donne sono sulla stessa colonna. Scopri l’attacco, poi conta quanti punti hai guadagnato.",
     "tag": "Lichess DnohN"
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "15.&nbsp;Cxd5 cxd5 16.&nbsp;Axb4",
     "tito": "L’alfiere senza difesa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/ppq2ppp/2p1pnb1/4P3/Pb1P4/2N3P1/1P1B1PBP/R2Q1RK1 b - -&quot;,&quot;prima&quot;:&quot;f6d5&quot;,&quot;linea&quot;:[&quot;c3d5&quot;,&quot;c6d5&quot;,&quot;d2b4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Due pezzi leggeri in cambio di uno.&quot;,&quot;id&quot;:&quot;sc11-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c3 copre l’alfiere in d2. Catturando in d5 lo scopre contro l’alfiere indifeso in b4. Il Nero può riprendere il cavallo, ma perde l’altro pezzo.",
     "t": "Quale pezzo nero è indifeso? Attaccalo senza muovere il pezzo che lo attaccherà.",
     "tag": "Lichess r6DVY"
    },
    {
     "l": 1,
     "s": "24.&nbsp;Cxf6+ gxf6 25.&nbsp;Dxh7#",
     "tito": "Verso h7",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rq1rk1/p3bppp/bp2pB2/8/P2PN3/2N5/1PQ2PPP/1B2R1K1 b - -&quot;,&quot;prima&quot;:&quot;e7f6&quot;,&quot;linea&quot;:[&quot;e4f6&quot;,&quot;g7f6&quot;,&quot;c2h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La casa h7 era il vero bersaglio.&quot;,&quot;id&quot;:&quot;sc11-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in e4 chiude la diagonale c2–h7. Cattura in f6 con scacco ed elimina il difensore di h7. La donna, sostenuta dall’alfiere in b1, dà matto.",
     "t": "Donna e alfiere puntano nella stessa direzione. Dai matto in due mosse.",
     "tag": "Lichess cwdUX"
    },
    {
     "l": 3,
     "s": "28.&nbsp;Txf7 Txf7 29.&nbsp;Dxe6",
     "tito": "La torre apre la strada",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4rrk1/5pp1/1qp4p/p3pR2/2PpP1Q1/1P5P/2P3PK/5R2 b - -&quot;,&quot;prima&quot;:&quot;e8e6&quot;,&quot;linea&quot;:[&quot;f5f7&quot;,&quot;f8f7&quot;,&quot;g4e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha preso un pedone e ha aperto la strada alla donna.&quot;,&quot;id&quot;:&quot;sc11-19&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in f5 sta fra la donna in g4 e la torre nera in e6, sulla stessa diagonale. Catturando in f7 attacca la torre in f8 e scopre la donna contro la torre in e6.",
     "t": "La torre in e6 è protetta da un pedone. Cerca una cattura che crei due problemi insieme.",
     "tag": "Lichess mWD6q"
    },
    {
     "l": 2,
     "s": "25.&nbsp;Dg6+ Rf8 26.&nbsp;Txh8#",
     "tito": "Scoperta su una casa lontana",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r2/pp2bk2/2nq1p1Q/2p1pP2/3pP1P1/2PP1P2/PP2K3/R4B1R b - -&quot;,&quot;prima&quot;:&quot;f8h8&quot;,&quot;linea&quot;:[&quot;h6g6&quot;,&quot;f7f8&quot;,&quot;h1h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Davanti c’era la donna e dietro la torre.&quot;,&quot;id&quot;:&quot;sc11-20&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in h6 chiude la colonna h alla torre in h1. Entra in g6 con scacco, protetta dal pedone in f5, e scopre la torre. Il re deve andare in f8 e la torre cattura in h8 con matto.",
     "t": "Per una volta è la donna a fare da tappo. Dai matto in due mosse.",
     "tag": "Lichess PQkq2"
    },
    {
     "l": 2,
     "s": "Il matto in h7 e la cattura in b7.",
     "tito": "Che cosa minaccia il Bianco?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rn1q1rk1/pbpp1ppp/1p2p3/6N1/2PP4/2n3P1/PPQ1PPBP/R3K2R b KQ - 1 10&quot;,&quot;sol&quot;:[&quot;h7&quot;,&quot;b7&quot;],&quot;si&quot;:&quot;Una minaccia di matto e una contro un pezzo indifeso.&quot;,&quot;aiuto&quot;:&quot;Una minaccia riguarda il re, l’altra un pezzo indifeso.&quot;,&quot;id&quot;:&quot;sc11-21&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in c2 e il cavallo in g5 attaccano insieme h7. L’alfiere in g2, scoperto dal cavallo, attacca quello in b7, che nessuno protegge.",
     "t": "È la trappola Monticelli dopo 10. Cg5. Tocca le due case in cui il Bianco minaccia di catturare con effetto decisivo."
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 1,
     "s": "La donna in c4",
     "tito": "Perché non il cavallo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r1kR4/pp2np1p/2n1p1p1/8/2Q1p3/2B5/P1q2PPP/5RK1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c4&quot;],&quot;per&quot;:{&quot;d8&quot;:&quot;La torre dà scacco, ma non è lei a tenere fermo il cavallo.&quot;,&quot;c3&quot;:&quot;L’alfiere è sulla colonna c, ma non attacca il cavallo.&quot;},&quot;aiuto&quot;:&quot;Guarda che cosa si trova sulla colonna c, sotto e sopra il cavallo.&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;c4&quot;,&quot;c8&quot;,1]]},&quot;si&quot;:&quot;Il cavallo è inchiodato al re. È il tema del capitolo 10 al servizio di una scoperta.&quot;,&quot;id&quot;:&quot;sc11-22&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in c4 e il re in c8 sono sulla stessa colonna, con il cavallo in c6 in mezzo. Se il cavallo catturasse in d8, il re resterebbe sotto scacco.",
     "t": "Nella combinazione del paragrafo la torre ha appena catturato in d8. Il cavallo in c6 controlla quella casa ma non può riprendere. Tocca il pezzo bianco che glielo impedisce."
    },
    {
     "l": 2,
     "s": "23…&nbsp;Txd1+ 24.&nbsp;Rxd1 Ag4+ 25.&nbsp;Rd2 Txe5",
     "tito": "Attirare il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2krr3/ppp3pp/4b3/4p3/8/P5P1/1PP3BP/2KRR3 w - -&quot;,&quot;prima&quot;:&quot;e1e5&quot;,&quot;linea&quot;:[&quot;d8d1&quot;,&quot;c1d1&quot;,&quot;e6g4&quot;,&quot;d1d2&quot;,&quot;e8e5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cambio ha portato il re su una diagonale pericolosa.&quot;,&quot;id&quot;:&quot;sc11-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il cambio di torri in d1 il re bianco arriva sulla prima traversa in d1. L’alfiere in e6 può allora dare scacco in g4 e scoprire la torre in e8 contro quella in e5.",
     "t": "Tocca al Nero. L’alfiere copre la torre in e8, ma non ha uno scacco. Procuraglielo.",
     "tag": "Lichess hwrlt"
    },
    {
     "l": 2,
     "s": "22…&nbsp;Cf3+ 23.&nbsp;gxf3 Te1+ 24.&nbsp;Txe1 Dxg5+",
     "tito": "Un sacrificio per la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q4/pp2rk2/3p2pQ/2pPnp2/7R/2N5/PPP3PP/R5K1 w - -&quot;,&quot;prima&quot;:&quot;h6g5&quot;,&quot;linea&quot;:[&quot;e5f3&quot;,&quot;g2f3&quot;,&quot;e7e1&quot;,&quot;a1e1&quot;,&quot;d8g5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre si è spostata con scacco e la donna bianca è caduta.&quot;,&quot;id&quot;:&quot;sc11-24&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna bianca in g5 è sulla diagonale di quella nera in d8, coperta dalla torre in e7. Il cavallo dà scacco in f3 e viene catturato. Poi la torre entra in e1 con scacco e scopre la donna.",
     "t": "Tocca al Nero. La torre in e7 copre la donna in d8. Trova come spostarla con scacco.",
     "tag": "Lichess E0wP7"
    },
    {
     "l": 3,
     "s": "29.&nbsp;Dxc4 Txc4 30.&nbsp;Ah7+ Cxh7 31.&nbsp;Txc4",
     "tito": "Prima cambiare le donne",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3k1/pp3pp1/5n1p/2q5/3p2P1/P2Q4/1PB2PP1/2R3K1 b - -&quot;,&quot;prima&quot;:&quot;c5c4&quot;,&quot;linea&quot;:[&quot;d3c4&quot;,&quot;c8c4&quot;,&quot;c2h7&quot;,&quot;f6h7&quot;,&quot;c1c4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Cambiando le donne il Bianco ha portato una torre nera nel posto giusto.&quot;,&quot;id&quot;:&quot;sc11-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo il cambio di donne in c4 la torre nera si trova di fronte a quella in c1, con l’alfiere in c2 in mezzo. L’alfiere dà scacco in h7 e scopre la torre. Il Bianco guadagna una torre per un alfiere.",
     "t": "Uno scacco in h7 adesso non scoprirebbe nulla di utile. Che cosa succede se in c4 arriva una torre?",
     "tag": "Lichess ViqWP"
    },
    {
     "l": 1,
     "s": "25.&nbsp;Aa5+",
     "tito": "Adesso lo scacco c’è",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1kR4/pp2np1p/2n1p1p1/8/2Q1p3/2B5/P1q2PPP/5RK1 b - -&quot;,&quot;prima&quot;:&quot;c8d8&quot;,&quot;sol&quot;:[&quot;c3a5&quot;],&quot;si&quot;:&quot;Il Nero deve parare lo scacco e la sua donna è perduta.&quot;,&quot;no&quot;:{&quot;c4c6&quot;:&quot;Prendi un cavallo, ma il pedone in b7 riprende la donna.&quot;},&quot;altro&quot;:&quot;L’alfiere deve spostarsi dando scacco, altrimenti il Nero cambia le donne o salva la sua.&quot;,&quot;id&quot;:&quot;sc11-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il re in c8 l’alfiere non aveva uno scacco utile. Ora il re è in d8, sulla diagonale di a5. L’alfiere dà scacco e scopre la donna in c4 contro quella in c2.",
     "t": "L’alfiere in c3 separa le due donne e al Bianco mancava uno scacco. Il re nero è appena stato attirato in d8. Gioca la scoperta."
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "1… Txd1+",
     "tito": "Catturare con scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;5rk1/pp1r1ppp/1qn1pn2/2P5/8/2N2N2/PPP1QPPP/2KR3R b - - 0 1&quot;,&quot;sol&quot;:[&quot;d7d1&quot;],&quot;si&quot;:&quot;Il Bianco non ha il tempo di prendere la donna.&quot;,&quot;altro&quot;:&quot;È una mossa regolare, ma non cattura con scacco.&quot;,&quot;id&quot;:&quot;sc11-27&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in d7 è attaccata, ma può catturare quella in d1 dando scacco. Il Bianco deve rispondere, e poi la donna cattura in c5.",
     "t": "Il Bianco attacca insieme la donna e la torre. Trova la cattura che dà scacco."
    },
    {
     "l": 2,
     "s": "2…&nbsp;Te1#",
     "tito": "Il prezzo della donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;4r1k1/pp3ppn/2n5/3q4/8/2P5/PPQ2PPP/3R2K1 w - - 0 2&quot;,&quot;prima&quot;:&quot;d1d5&quot;,&quot;sol&quot;:[&quot;e8e1&quot;],&quot;si&quot;:&quot;Sarebbe bastato il pedone in h3 per rendere giusta l’idea del Bianco.&quot;,&quot;altro&quot;:&quot;È una mossa regolare, ma la donna è già perduta. Cerca il punto debole sulla prima traversa.&quot;,&quot;id&quot;:&quot;sc11-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre bianca ha lasciato la prima traversa per catturare la donna. Il re in g1 è chiuso dai pedoni in f2, g2 e h2. Con il pedone in h3 avrebbe avuto la casa h2.",
     "t": "Il Bianco ha giocato Axh7+ con il pedone ancora in h2 e adesso cattura la donna. Dimostra che ha smesso di calcolare troppo presto."
    },
    {
     "l": 2,
     "s": "1. Axh7+",
     "tito": "Adesso si può",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4r1k1/pp3ppp/2n2n2/3q4/8/2PB3P/PPQ2PP1/3R2K1 w - -&quot;,&quot;sol&quot;:[&quot;d3h7&quot;],&quot;si&quot;:&quot;Il calcolo è arrivato fino in fondo, compreso lo scacco in e1.&quot;,&quot;altro&quot;:&quot;La donna nera avrebbe il tempo di spostarsi. Serve uno scacco.&quot;,&quot;id&quot;:&quot;sc11-29&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere dà scacco e scopre la torre contro la donna. Dopo la cattura in d5 il Nero ha lo scacco in e1, ma il re si rifugia in h2.",
     "t": "Il pedone è in h3. Vinci la donna."
    },
    {
     "l": 2,
     "s": "10… Ce4",
     "tito": "Chiudere due linee",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rn1q1rk1/pbpp1ppp/1p2p3/6N1/2PP4/2n3P1/PPQ1PPBP/R3K2R b KQ - 1 10&quot;,&quot;sol&quot;:[&quot;c3e4&quot;],&quot;si&quot;:&quot;Il cavallo si mette all’incrocio delle due diagonali.&quot;,&quot;no&quot;:{&quot;d8g5&quot;:&quot;È una mossa possibile e para il matto, ma l’alfiere in b7 cade. Qui si cerca la mossa che chiude entrambe le linee.&quot;},&quot;altro&quot;:&quot;Cerca la casa in cui si incrociano le due diagonali.&quot;,&quot;id&quot;:&quot;sc11-30&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa e4 si trova sia sulla diagonale c2–h7 sia sulla diagonale g2–b7. Con g6 si para il matto, ma l’alfiere in b7 resta in presa.",
     "t": "Il Bianco minaccia il matto in h7 e la cattura in b7. Trova la mossa di cavallo che ostacola tutte e due."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Se una scoperta attacca due pezzi, almeno uno è sempre perduto.&quot;,0,&quot;L’avversario può rispondere con uno scacco o con una mossa che difende entrambi.&quot;],[&quot;Uno scacco dell’avversario può rovinare la nostra scoperta.&quot;,1,&quot;Dobbiamo pararlo, e intanto i suoi pezzi si salvano.&quot;],[&quot;Il pezzo che scopre può lasciare indifesa una casa importante.&quot;,1,&quot;Prima di muoverlo bisogna chiedersi che cosa stava proteggendo.&quot;],[&quot;Il calcolo si può fermare quando si cattura la donna.&quot;,0,&quot;Bisogna guardare almeno la risposta successiva.&quot;]],&quot;id&quot;:&quot;sc11-31&quot;}\"></div>",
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
     "s": "13. Cg6#",
     "tito": "Se il re torna indietro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rn3r1k/pbppq1p1/1p2pN2/4N3/3P4/3B4/PPP2PPP/R3K2R w KQ - 1 13&quot;,&quot;sol&quot;:[&quot;e5g6&quot;],&quot;si&quot;:&quot;Per questo il re nero dovette avanzare.&quot;,&quot;altro&quot;:&quot;È una mossa regolare, ma c’è un matto.&quot;,&quot;id&quot;:&quot;sc11-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in e5 dà scacco da g6 e nessun pezzo nero può catturarlo. Il re è chiuso nell’angolo, perché l’altro cavallo, da f6, controlla sia g8 sia h7.",
     "t": "Thomas avrebbe potuto rispondere al doppio scacco con Rh8. Dai matto in una mossa."
    },
    {
     "l": 2,
     "s": "h6 e h8",
     "tito": "Il re deve muoversi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rn3r2/pbppq1pk/1p2pN2/4N3/3P4/3B4/PPP2PPP/R3K2R b KQ - 0 12&quot;,&quot;sol&quot;:[&quot;h7h8&quot;,&quot;h7h6&quot;],&quot;si&quot;:&quot;Due sole mosse, tutte e due di re.&quot;,&quot;altro&quot;:&quot;Riprova.&quot;,&quot;id&quot;:&quot;sc11-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Il doppio scacco si para solo muovendo il re. In g6 e in g8 arriverebbe rispettivamente sulla diagonale dell’alfiere e in una casa controllata dal cavallo in f6.",
     "t": "Il re nero è attaccato dal cavallo e dall’alfiere. Gioca tutte le mosse che il Nero può fare."
    },
    {
     "l": 2,
     "s": "18. Rd2# e 18. 0-0-0#",
     "tito": "Due modi per finire",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;rn3r2/pbppq1p1/1p2pN2/8/3P2NP/6P1/PPP1BP1R/R3K1k1 w Q - 5 18&quot;,&quot;sol&quot;:[&quot;e1d2&quot;,&quot;e1c1&quot;],&quot;si&quot;:&quot;Lasker scelse la mossa di re, ma anche l’arrocco avrebbe concluso la partita.&quot;,&quot;altro&quot;:&quot;Questa non dà matto. Pensa alla torre in a1.&quot;,&quot;id&quot;:&quot;sc11-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Spostando il re in d2 si apre la prima traversa alla torre in a1. Con l’arrocco lungo la torre arriva in d1. In entrambi i casi il re nero in g1 non ha case.",
     "t": "È la posizione finale prima del matto. Trova tutte e due le mosse che danno matto."
    },
    {
     "l": 3,
     "s": "16. 0-0 oppure 16. Rf1",
     "tito": "Senza dare scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rn3r2/pbppq1p1/1p2pN2/8/3P2NP/3B1kP1/PPP2P2/R3K2R w KQ - 1 16&quot;,&quot;sol&quot;:[&quot;e1g1&quot;,&quot;e1f1&quot;],&quot;si&quot;:&quot;Il re toglie la casa g2 e il Nero non può parare Ch2#.&quot;,&quot;no&quot;:{&quot;d3e2&quot;:&quot;È la mossa della partita e vince, ma dà scacco. Qui ne cerchiamo una senza scacco.&quot;},&quot;altro&quot;:&quot;La casa g2 è la via di fuga del re nero. Quale pezzo può toglierla?&quot;,&quot;id&quot;:&quot;sc11-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il re in g1 o in f1 la casa g2 non è più disponibile per il re nero. Il cavallo in g4 minaccia il matto in h2 e il Nero non ha modo di impedirlo.",
     "t": "Lasker continuò con Ae2+. Trova una mossa che non dà scacco, ma prepara un matto inevitabile del cavallo in h2."
    },
    {
     "l": 2,
     "s": "1. d4 f5 2. Cc3 Cf6 3. Ag5 e6 4. e4 fxe4 5. Cxe4 Ae7 6. Axf6 Axf6 7. Cf3 0-0 8. Ad3 b6 9. Ce5 Ab7 10. Dh5 De7 11. Dxh7+ Rxh7 12. Cxf6+ Rh6 13. Ceg4+ Rg5 14. h4+ Rf4 15. g3+ Rf3 16. Ae2+ Rg2 17. Th2+ Rg1 18. Rd2#",
     "tito": "A memoria",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;mosse&quot;:[&quot;d2d4&quot;,&quot;f7f5&quot;,&quot;b1c3&quot;,&quot;g8f6&quot;,&quot;c1g5&quot;,&quot;e7e6&quot;,&quot;e2e4&quot;,&quot;f5e4&quot;,&quot;c3e4&quot;,&quot;f8e7&quot;,&quot;g5f6&quot;,&quot;e7f6&quot;,&quot;g1f3&quot;,&quot;e8g8&quot;,&quot;f1d3&quot;,&quot;b7b6&quot;,&quot;f3e5&quot;,&quot;c8b7&quot;,&quot;d1h5&quot;,&quot;d8e7&quot;,&quot;h5h7&quot;,&quot;g8h7&quot;,&quot;e4f6&quot;,&quot;h7h6&quot;,&quot;e5g4&quot;,&quot;h6g5&quot;,&quot;h2h4&quot;,&quot;g5f4&quot;,&quot;g2g3&quot;,&quot;f4f3&quot;,&quot;d3e2&quot;,&quot;f3g2&quot;,&quot;h1h2&quot;,&quot;g2g1&quot;,&quot;e1d2&quot;],&quot;note&quot;:{&quot;20&quot;:&quot;Comincia la combinazione.&quot;,&quot;23&quot;:&quot;Doppio scacco. Da qui il re nero può solo camminare.&quot;},&quot;si&quot;:&quot;Il re nero ha attraversato quasi tutta la scacchiera.&quot;,&quot;id&quot;:&quot;sc11-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Dall’undicesima mossa in poi ogni mossa del Bianco è uno scacco.",
     "t": "Rigioca tutta la partita, muovendo per il Bianco e per il Nero."
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 2,
     "s": "3.&nbsp;Th8+ Rf7 4.&nbsp;Tf8+ Dxf8 5.&nbsp;d6#",
     "tito": "Berlino, il finale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r1rb1k1/2p3p1/p2q1pN1/3PpP2/Pp1bP3/1B5R/1P4PP/2B4K w - - 2 3&quot;,&quot;linea&quot;:[&quot;h3h8&quot;,&quot;g8f7&quot;,&quot;h8f8&quot;,&quot;d6f8&quot;,&quot;d5d6&quot;],&quot;si&quot;:&quot;La seconda scoperta dà matto.&quot;,&quot;id&quot;:&quot;sc11-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in h8 porta il re sulla diagonale dell’alfiere. La torre in f8 costringe la donna a lasciare d6, e il pedone può avanzare scoprendo l’alfiere.",
     "t": "È la posizione di Berlino dopo la prima scoperta. Dai matto in tre mosse."
    },
    {
     "l": 2,
     "s": "d6",
     "tito": "A che cosa serve Tf8+?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;1r1rb2R/2p2kp1/p2q1pN1/3PpP2/Pp1bP3/1B6/1P4PP/2B4K w - - 4 4&quot;,&quot;fr&quot;:[[&quot;h8&quot;,&quot;f8&quot;]],&quot;sol&quot;:[&quot;d6&quot;],&quot;per&quot;:{&quot;f8&quot;:&quot;È la casa in cui la donna viene attirata. Quale lascia vuota?&quot;,&quot;d5&quot;:&quot;Qui c’è il pedone che fa da tappo. Dove deve andare?&quot;},&quot;aiuto&quot;:&quot;Chiediti perché il pedone in d5 non può ancora avanzare.&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;d5&quot;,&quot;d6&quot;],[&quot;b3&quot;,&quot;f7&quot;,1]]},&quot;si&quot;:&quot;Il tappo aveva bisogno di una casa libera davanti a sé.&quot;,&quot;id&quot;:&quot;sc11-38&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d5 è il tappo dell’alfiere, ma non può avanzare finché la donna occupa d6. Catturando in f8, la donna gli lascia la strada libera.",
     "t": "Nella combinazione di Berlino il Bianco sacrifica la torre in f8. Tocca la casa che la donna nera deve lasciare libera perché la seconda scoperta sia possibile."
    },
    {
     "l": 2,
     "s": "33…&nbsp;e3+ 34.&nbsp;Re2 exd2+",
     "tito": "Un pedone, due scacchi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/6pp/8/3p4/3Np3/1PP5/3R1KP1/8 w - -&quot;,&quot;prima&quot;:&quot;d4b5&quot;,&quot;linea&quot;:[&quot;e4e3&quot;,&quot;f2e2&quot;,&quot;e3d2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il Bianco deve parare un altro scacco, e la sua torre è già perduta.&quot;,&quot;id&quot;:&quot;sc11-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone avanza con scacco e attacca la torre in d2. Il re la difende andando in e2, ma finisce sulla colonna della torre in e8. Il pedone cattura e la scopre con un secondo scacco.",
     "t": "Tocca al Nero. Un pedone attacca due pezzi e poi scopre una torre.",
     "tag": "Lichess 7UKS5"
    },
    {
     "l": 3,
     "s": "45.&nbsp;Ac4+ Rxc6 46.&nbsp;Axb3+",
     "tito": "Due linee per il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2n5/2P4p/pB1k2p1/P2p4/1r4PP/5K2/2R5 b - -&quot;,&quot;prima&quot;:&quot;h6h5&quot;,&quot;linea&quot;:[&quot;b5c4&quot;,&quot;d5c6&quot;,&quot;c4b3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere ha dato prima uno scacco diretto e poi uno scacco di scoperta.&quot;,&quot;id&quot;:&quot;sc11-40&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere dà scacco in c4 e attacca la torre in b3. Il re cattura in c6, ma entra sulla colonna della torre in c1. L’alfiere prende la torre in b3 e scopre lo scacco.",
     "t": "L’alfiere bianco farà due mosse, e tutte e due daranno scacco.",
     "tag": "Lichess 5DDlh"
    },
    {
     "l": 2,
     "s": "17.&nbsp;Ce7+ Rb8 18.&nbsp;Txd8+ Txd8 19.&nbsp;Txd8#",
     "tito": "Le torri raddoppiate",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr2nr/ppp2ppp/8/3Nn3/8/5B2/PPPR2PP/3R2K1 b - -&quot;,&quot;prima&quot;:&quot;g8h6&quot;,&quot;linea&quot;:[&quot;d5e7&quot;,&quot;c8b8&quot;,&quot;d2d8&quot;,&quot;h8d8&quot;,&quot;d1d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo ha aperto la colonna e ha tolto al re la casa c8.&quot;,&quot;id&quot;:&quot;sc11-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in d5 copre le due torri sulla colonna d. Salta in e7 con scacco e controlla c8. Poi le torri catturano due volte in d8 e il re non ha più case, perché b7 è attaccata dall’alfiere in f3.",
     "t": "Una sola mossa di cavallo apre una colonna e una diagonale. Dai matto in tre mosse.",
     "tag": "Lichess G1fd1"
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "1… Rxf7",
     "tito": "Come si para?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rnb1kb1r/ppp3pp/4B2n/8/8/8/PPP2PPP/RNB1R1K1 w - -&quot;,&quot;prima&quot;:&quot;e6f7&quot;,&quot;sol&quot;:[&quot;e8f7&quot;],&quot;si&quot;:&quot;Contro un doppio scacco può muovere soltanto il re, e qui il re cattura anche un pezzo.&quot;,&quot;no&quot;:{&quot;e8d8&quot;:&quot;Il re si salva, ma lascia vivo l’alfiere, che era in presa.&quot;,&quot;e8d7&quot;:&quot;Il re si salva, ma lascia vivo l’alfiere, che era in presa.&quot;},&quot;altro&quot;:&quot;Deve muovere il re. Uno dei due pezzi che danno scacco è indifeso.&quot;,&quot;id&quot;:&quot;sc11-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Danno scacco l’alfiere in f7 e la torre in e1. Il cavallo in h6 controlla f7 e l’alfiere in f8 potrebbe mettersi in e7, ma ognuna di queste mosse fermerebbe uno scacco solo. Muove il re, che cattura l’alfiere indifeso ed esce dalla colonna e.",
     "t": "Il Bianco ha dato un doppio scacco, ma ha calcolato male. Trova la difesa migliore del Nero."
    },
    {
     "l": 2,
     "s": "Rc7 e Re8",
     "tito": "Le mosse di Tartakower",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rnbk1b1r/pp3ppp/2p5/4q1B1/4n3/8/PPP2PPP/2KR1BNR b - - 1 10&quot;,&quot;sol&quot;:[&quot;d8e8&quot;,&quot;d8c7&quot;],&quot;si&quot;:&quot;Due mosse, e tutte e due portano al matto.&quot;,&quot;altro&quot;:&quot;Riprova.&quot;,&quot;id&quot;:&quot;sc11-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Contro il doppio scacco si può solo muovere il re. In c7 arriva il matto dell’alfiere in d8, in e8 quello della torre in d8.",
     "t": "Réti ha dato doppio scacco. Gioca tutte le mosse che il Nero può fare."
    },
    {
     "l": 1,
     "s": "15.&nbsp;Cc7# oppure 15.&nbsp;Cd6#",
     "tito": "Un cavallo tra re e donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2qkb1r/4pppp/p3n3/1N1p4/Q7/3B3P/PPP2PP1/R3K2R b KQkq -&quot;,&quot;prima&quot;:&quot;e6c5&quot;,&quot;gira&quot;:0,&quot;sol&quot;:[&quot;b5c7&quot;,&quot;b5d6&quot;],&quot;si&quot;:&quot;La casa era difesa, ma contro il doppio scacco non conta.&quot;,&quot;altro&quot;:&quot;Cerca un doppio scacco.&quot;,&quot;id&quot;:&quot;sc11-44&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in a4 e il re in e8 sono sulla stessa diagonale, con il cavallo in b5 in mezzo. Da c7 o da d6 il cavallo dà scacco e scopre la donna. Il re non ha case, e nessuna cattura può parare due scacchi.",
     "t": "Il cavallo in b5 può dare matto. Trova dove.",
     "tag": "Lichess KxaKh"
    },
    {
     "l": 1,
     "s": "18.&nbsp;Ab5+ Rd8 19.&nbsp;Te8#",
     "tito": "Torre e alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3kb1r/ppp2pp1/3p1P2/8/8/5P1p/P1P1BP1P/qN1QR2K b kq -&quot;,&quot;prima&quot;:&quot;a1f6&quot;,&quot;linea&quot;:[&quot;e2b5&quot;,&quot;e8d8&quot;,&quot;e1e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re aveva una sola casa, e non bastava.&quot;,&quot;id&quot;:&quot;sc11-45&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in e2 copre la torre in e1. In b5 dà scacco e scopre la torre. Il re deve andare in d8 e la torre dà matto in e8, protetta dall’alfiere.",
     "t": "Il re nero è ancora al centro. Dai matto in due mosse con un doppio scacco.",
     "tag": "Lichess MojKR"
    },
    {
     "l": 3,
     "s": "15.&nbsp;Ch6+ Rh8 16.&nbsp;Dg8+ Txg8 17.&nbsp;Cf7#",
     "tito": "La donna in g8",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/pp1npNbp/6p1/3Q1b2/2BP4/4P3/P2BKPPP/q6R b - -&quot;,&quot;prima&quot;:&quot;a1h1&quot;,&quot;linea&quot;:[&quot;f7h6&quot;,&quot;g8h8&quot;,&quot;d5g8&quot;,&quot;f8g8&quot;,&quot;h6f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;È il matto affogato del capitolo 2, preparato da un doppio scacco.&quot;,&quot;id&quot;:&quot;sc11-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo va in h6 e dà doppio scacco, insieme alla donna in d5. Il re si ritira nell’angolo. La donna si sacrifica in g8, la torre deve catturare e chiude l’ultima casa del re. Il cavallo dà matto in f7.",
     "t": "Ricordi il matto affogato? Dallo in tre mosse, cominciando con un doppio scacco.",
     "tag": "Lichess D0nVY"
    },
    {
     "l": 3,
     "s": "24…&nbsp;a2+ 25.&nbsp;Rxa2 Cb4+ 26.&nbsp;Rb1 Ta1#",
     "tito": "Attirare e raddoppiare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5kr/5pp1/n4bnp/8/2N1P3/pP2B2P/2PQ1PP1/1K1R3R w - -&quot;,&quot;prima&quot;:&quot;f2f4&quot;,&quot;linea&quot;:[&quot;a3a2&quot;,&quot;b1a2&quot;,&quot;a6b4&quot;,&quot;a2b1&quot;,&quot;a8a1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Dopo il sacrificio il cavallo faceva da tappo proprio davanti al re.&quot;,&quot;id&quot;:&quot;sc11-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone si sacrifica in a2 e porta il re sulla colonna a. Il cavallo in a6 salta in b4 e dà doppio scacco con la torre in a8. Il re torna in b1 e la torre dà matto in a1, protetta dall’alfiere in f6.",
     "t": "Tocca al Nero. Il re bianco non è sulla colonna a. Portacelo e dai matto in tre mosse.",
     "tag": "Lichess WaKCs"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Il doppio scacco nasce sempre da una scoperta.&quot;,1,&quot;Con una mossa sola due pezzi attaccano il re solo se uno scopre l’altro.&quot;],[&quot;Se i due pezzi che danno scacco sono indifesi, il doppio scacco non può essere matto.&quot;,0,&quot;Il re deve comunque muoversi, e può non avere case.&quot;],[&quot;Il re può catturare uno dei due pezzi, se è vicino e indifeso.&quot;,1,&quot;È una mossa di re, quindi è permessa.&quot;],[&quot;Ogni scacco di scoperta è un doppio scacco.&quot;,0,&quot;Serve che anche il pezzo che si sposta dia scacco.&quot;]],&quot;id&quot;:&quot;sc11-48&quot;}\"></div>",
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
     "s": "f6",
     "tito": "Il motore del mulinello",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;5nk1/1p3pR1/1p3B1p/8/8/8/8/6K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f6&quot;],&quot;per&quot;:{&quot;g7&quot;:&quot;È la torre stessa. Chi la difende?&quot;,&quot;g1&quot;:&quot;Il re bianco è sulla colonna g, ma è troppo lontano.&quot;},&quot;aiuto&quot;:&quot;Controlla quale pezzo bianco vede la casa g7.&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;f6&quot;,&quot;g7&quot;]],&quot;g&quot;:[&quot;g7&quot;]},&quot;si&quot;:&quot;Senza quell’alfiere il mulinello non esisterebbe.&quot;,&quot;id&quot;:&quot;sc11-49&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in g7 dà scacco da vicino, ma il re non può catturarla perché l’alfiere in f6 la protegge. Lo stesso alfiere dà scacco quando la torre si allontana.",
     "t": "La torre in g7 dà scacco ed è accanto al re, che però non può catturarla. Tocca il pezzo bianco che la protegge."
    },
    {
     "l": 2,
     "s": "31. Tg5+",
     "tito": "L’ultimo giro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3rn1k/p5R1/3ppB1p/7q/1P1P4/4N3/P4PPP/4R1K1 w - - 3 31&quot;,&quot;sol&quot;:[&quot;g7g5&quot;],&quot;si&quot;:&quot;Dopo la risposta del re la torre cattura la donna.&quot;,&quot;no&quot;:{&quot;g7g4&quot;:&quot;È scacco e non rovina nulla, ma da qui la torre non attacca la donna in h5.&quot;,&quot;g7a7&quot;:&quot;Un altro pedone, ma il mulinello può continuare. Ora recuperiamo la donna.&quot;},&quot;altro&quot;:&quot;La torre deve dare scacco di scoperta e insieme attaccare la donna.&quot;,&quot;id&quot;:&quot;sc11-50&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre scopre l’alfiere e attacca la donna in h5. Il re deve uscire dalla diagonale e la donna cade.",
     "t": "È la partita Torre–Lasker. Interrompi il mulinello con la mossa che attacca la donna in h5."
    },
    {
     "l": 2,
     "s": "19.&nbsp;Ae5#",
     "tito": "Un alfiere e una torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rn3rk1/p2q1pBp/8/8/2p5/2P3R1/PPP3PP/R6K b - -&quot;,&quot;prima&quot;:&quot;d7c7&quot;,&quot;gira&quot;:0,&quot;sol&quot;:[&quot;g7e5&quot;],&quot;si&quot;:&quot;L’alfiere controlla ancora h8, e la torre dà scacco.&quot;,&quot;altro&quot;:&quot;Attenzione, il re potrebbe rifugiarsi in h8.&quot;,&quot;id&quot;:&quot;sc11-51&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in g7 copre la torre in g3. Spostandosi in e5 la scopre, e dalla nuova casa continua a controllare h8 attraverso la diagonale. Il re non può andare in h8 né restare sulla colonna g.",
     "t": "I ruoli sono invertiti, dietro c’è la torre e davanti l’alfiere. Dai matto in una mossa.",
     "tag": "Lichess FNyZf"
    },
    {
     "l": 2,
     "s": "27…&nbsp;Txf2+ 28.&nbsp;Rxf2 Axg5+",
     "tito": "Mezzo giro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r2/p3k3/1p1p1bR1/3Pp1B1/2Pp2P1/3P1R2/PP2K2r/8 w - -&quot;,&quot;prima&quot;:&quot;f3f2&quot;,&quot;linea&quot;:[&quot;h2f2&quot;,&quot;e2f2&quot;,&quot;f6g5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre ha attirato il re sulla linea giusta.&quot;,&quot;id&quot;:&quot;sc11-52&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura in f2 con scacco e viene ripresa. Ora il re è sulla colonna f, davanti all’alfiere in f6 e alla torre in f8. L’alfiere cattura in g5 e scopre lo scacco.",
     "t": "Tocca al Nero. La torre in f8 è coperta dall’alfiere. Chi c’è, o chi ci sarà, in fondo alla colonna?",
     "tag": "Lichess 8aLD6"
    },
    {
     "l": 3,
     "s": "41.&nbsp;Txg6+ Te5 42.&nbsp;Axe5+ Cf6 43.&nbsp;Axf6#",
     "tito": "La torre e la grande diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3r2k/6Rp/p5pP/8/3Bnpb1/1P6/P3R2K/8 b - -&quot;,&quot;prima&quot;:&quot;g4e2&quot;,&quot;linea&quot;:[&quot;g7g6&quot;,&quot;e8e5&quot;,&quot;d4e5&quot;,&quot;e4f6&quot;,&quot;e5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Interporre ha solo ritardato la fine.&quot;,&quot;id&quot;:&quot;sc11-53&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in g7 copre l’alfiere in d4. Catturando in g6 lo scopre. Il Nero interpone prima la torre e poi il cavallo, ma l’alfiere li cattura entrambi e dà matto.",
     "t": "La torre e l’alfiere sono pronti a collaborare. Dai matto in tre mosse.",
     "tag": "Lichess KKQIM"
    },
    {
     "l": 2,
     "s": "e7",
     "tito": "Come si ferma?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;pezzo&quot;:&quot;bP&quot;,&quot;fen&quot;:&quot;5nk1/1p3pR1/1p3B1p/8/8/8/8/6K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e7&quot;],&quot;si&quot;:&quot;Quando la torre scopre lo scacco, il pedone cattura l’alfiere e la manovra finisce.&quot;,&quot;no&quot;:{&quot;e5&quot;:&quot;Il pedone nero cattura verso il basso. Da e5 controlla d4 e f4.&quot;,&quot;g5&quot;:&quot;Il pedone nero cattura in diagonale. Da g5 controlla f4 e h4.&quot;,&quot;d7&quot;:&quot;Da d7 il pedone controlla c6 ed e6, non f6.&quot;},&quot;altro&quot;:&quot;Il pedone nero cattura in diagonale, avanzando verso la prima traversa. Da qui non raggiunge f6.&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;e7&quot;,&quot;f6&quot;,1]]},&quot;id&quot;:&quot;sc11-54&quot;}\"></div>",
     "nr": 1,
     "sv": "Un pedone nero cattura in diagonale verso il basso, quindi da e7 controlla f6 e d6. Dopo 1… Rh8 il Nero minaccia di prendere l’alfiere, e se la torre cattura in f7 con scacco il pedone lo elimina subito.",
     "t": "Il mulinello dipende dall’alfiere in f6. Metti un pedone nero nella casa da cui può catturarlo."
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc11.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Queste posizioni vengono da partite giocate su Lichess. In ognuna c’è una scoperta da eseguire o da preparare. Prima di muovere cerca il tappo e guarda che cosa c’è in fondo alla linea.",
    "es": [
     {
      "l": 1,
      "s": "18…&nbsp;Ad5#",
      "tito": "1. Il tappo sulla colonna g",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q2r1/pp2bk1p/2pP3p/8/3N4/1QP5/P2N1PbP/R4RK1 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;g2d5&quot;],&quot;si&quot;:&quot;La casa d5 non è scelta a caso, perché toglie al re la fuga in h1.&quot;,&quot;id&quot;:&quot;sc11-55&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere in g2 copre la torre in g8. In d5 la scopre e nello stesso tempo controlla h1 lungo la diagonale. Il re non può restare sulla colonna g, e in f1 e f2 ci sono i suoi pezzi.",
      "t": "Tocca al Nero. Il tuo alfiere si trova davanti al re bianco. Dai matto in una mossa.",
      "tag": "Lichess Iw6Ri"
     },
     {
      "l": 1,
      "s": "15.&nbsp;Cf6#",
      "tito": "2. Il cavallo in e4",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkb1r/5ppp/p1np4/1p1b4/2p1N3/5N2/PPPP1PPP/R1B1R1K1 w kq -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;e4f6&quot;],&quot;si&quot;:&quot;Un doppio scacco e nessuna casa libera.&quot;,&quot;id&quot;:&quot;sc11-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo salta in f6 e scopre la torre in e1. Gli scacchi sono due, quindi il pedone in g7 non può risolvere nulla catturando. La casa d7 è controllata dal cavallo, e7 dalla torre, le altre sono occupate.",
      "t": "Il re nero è rimasto al centro. Dai matto in una mossa.",
      "tag": "Lichess 7zPz5"
     },
     {
      "l": 1,
      "s": "19.&nbsp;Axh7+ Rxh7 20.&nbsp;Txc6",
      "tito": "3. La donna sulla colonna c",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2rk1/1b2bppp/p1q1pn2/1N2p3/8/P6P/1PBBQPP1/2RR2K1 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;c2h7&quot;,&quot;g8h7&quot;,&quot;c1c6&quot;],&quot;si&quot;:&quot;Il Bianco ha ottenuto donna e pedone per torre e alfiere.&quot;,&quot;id&quot;:&quot;sc11-57&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere in c2 separa la torre in c1 dalla donna in c6. Cattura in h7 con scacco e, dopo la ripresa del re, la torre prende la donna. Il Nero può riprendere in c6, ma ha dato 11 punti e ne ha avuti 8.",
      "t": "La donna nera ha scelto una colonna pericolosa. Guadagna materiale.",
      "tag": "Lichess PlpFe"
     },
     {
      "l": 2,
      "s": "10.&nbsp;Ab5+ Rf8 11.&nbsp;De8#",
      "tito": "4. L’alfiere davanti alla donna",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb1k2r/pp3ppp/1q6/2bp2B1/8/5N2/PPP1BnPP/RN2QRK1 w kq -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;e2b5&quot;,&quot;e8f8&quot;,&quot;e1e8&quot;],&quot;si&quot;:&quot;La donna, prima coperta e poi scoperta, ha dato matto in e8.&quot;,&quot;id&quot;:&quot;sc11-58&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere in e2 va in b5 e scopre la donna in e1. Contro il doppio scacco il re ha solo f8, perché d8 è controllata dall’alfiere in g5. La donna entra in e8, protetta dall’alfiere in b5.",
      "t": "Dai matto in due mosse.",
      "tag": "Lichess 2L207"
     },
     {
      "l": 2,
      "s": "14.&nbsp;Cf6+ Rd8 15.&nbsp;Te8#",
      "tito": "5. Il re rimasto al centro",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3kb1r/pp3ppp/1qpP4/3n4/2BpN1b1/3P4/PPP2PPP/R1B1R1K1 w kq -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;e4f6&quot;,&quot;e8d8&quot;,&quot;e1e8&quot;],&quot;si&quot;:&quot;Il cavallo ha dato scacco e poi ha protetto la torre.&quot;,&quot;id&quot;:&quot;sc11-59&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo dà doppio scacco in f6 insieme alla torre in e1. Il re va in d8, l’unica casa, e la torre dà matto in e8, protetta dal cavallo. Il pedone in d6 toglie le case c7 ed e7.",
      "t": "Dai matto in due mosse.",
      "tag": "Lichess Cw41l"
     },
     {
      "l": 2,
      "s": "24.&nbsp;Cf6+ gxf6 25.&nbsp;Txd6",
      "tito": "6. La donna sulla colonna d",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/5pp1/p2qb1np/1p1Nn3/2p1P3/P3QN1P/1PB2PP1/3RR1K1 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;d5f6&quot;,&quot;g7f6&quot;,&quot;d1d6&quot;],&quot;si&quot;:&quot;Un cavallo in cambio di una donna.&quot;,&quot;id&quot;:&quot;sc11-60&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in d5 copre la torre in d1. Lo scacco in f6 scopre l’attacco alla donna in d6. Il Nero può catturare il cavallo o spostare il re, ma la donna è perduta.",
      "t": "Il tuo cavallo chiude la colonna d. Vinci la donna nera.",
      "tag": "Lichess qeqfe"
     },
     {
      "l": 3,
      "s": "24.&nbsp;Cxe6+ Rh6 25.&nbsp;Th3#",
      "tito": "7. Il cavallo in g5",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r6r/1pp2pk1/p2pb3/4P1N1/3nB3/P5R1/5PPP/b5K1 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;g5e6&quot;,&quot;g7h6&quot;,&quot;g3h3&quot;],&quot;si&quot;:&quot;Il materiale in più del Nero è rimasto a guardare.&quot;,&quot;id&quot;:&quot;sc11-61&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo cattura in e6 e scopre la torre in g3. Dopo il doppio scacco il re può andare solo in h6, e la torre dà matto in h3. Il cavallo controlla g5 e g7, l’alfiere in e4 controlla g6.",
      "t": "Il Nero ha molto più materiale, ma il suo re è in pericolo. Dai matto in due mosse.",
      "tag": "Lichess jdaSP"
     },
     {
      "l": 3,
      "s": "23.&nbsp;Ce7+ Rh8 24.&nbsp;Cf7+ Txf7 25.&nbsp;Tg8#",
      "tito": "8. Due cavalli all’attacco",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/2q4p/2pNp1N1/ppP5/2pP4/4P3/PPn2P1P/2K3RR w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;g6e7&quot;,&quot;g8h8&quot;,&quot;d6f7&quot;,&quot;f8f7&quot;,&quot;g1g8&quot;],&quot;si&quot;:&quot;Il secondo cavallo si è sacrificato per allontanare la torre dall’ottava traversa.&quot;,&quot;id&quot;:&quot;sc11-62&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in g6 va in e7 e scopre la torre in g1. Il re si ritira in h8. L’altro cavallo dà scacco in f7 e attira la torre, che smette di difendere g8. La torre bianca vi entra con matto, protetta dal cavallo in e7.",
      "t": "Dai matto in tre mosse.",
      "tag": "Lichess Yhvx6"
     },
     {
      "l": 3,
      "s": "23.&nbsp;Txf7+ Rg8 24.&nbsp;Txg7+ Rh8 25.&nbsp;Txh7#",
      "tito": "9. Le torri in settima",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3rk2/1bpRRppp/p7/1pq5/8/1B5P/PPP2PP1/2K5 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;e7f7&quot;,&quot;f8g8&quot;,&quot;f7g7&quot;,&quot;g8h8&quot;,&quot;g7h7&quot;],&quot;si&quot;:&quot;La torre ha catturato tre pedoni, e ogni volta con scacco.&quot;,&quot;id&quot;:&quot;sc11-63&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre cattura in f7, protetta dall’altra torre e dall’alfiere in b3. Diventa il tappo sulla diagonale dell’alfiere, e quando cattura in g7 lo scopre con un doppio scacco. Se il re va in h8, la torre dà matto in h7. Se va in f8, dà matto in g8.",
      "t": "È un piccolo mulinello. Dai matto in tre mosse.",
      "tag": "Lichess H4kFI"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: la scoperta",
  "gruppi": [
   {
    "istr": "Venti problemi, dal più facile al più difficile. La scoperta può essere già pronta, oppure va preparata con la prima mossa.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/pp1k3p/5p2/2bp2p1/3N4/3Pr1P1/PPP3PP/R5K1 w - -&quot;,&quot;prima&quot;:&quot;d4b3&quot;,&quot;linea&quot;:[&quot;e3e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre in e3 ha aperto la strada all’alfiere in c5, che così attacca il re in g1. Gli scacchi sono due.&quot;,&quot;id&quot;:&quot;li-g15Ea&quot;,&quot;tit&quot;:&quot;Lichess g15Ea · difficoltà 495&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr4/p1p2b2/1pp2p2/5Pp1/3bP1P1/P1NB4/1PP5/3R1K2 b - -&quot;,&quot;prima&quot;:&quot;d4e5&quot;,&quot;linea&quot;:[&quot;d3a6&quot;,&quot;c8b8&quot;,&quot;d1d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere in d3 ha aperto la strada alla torre in d1, che così attacca la torre in d8.&quot;,&quot;id&quot;:&quot;li-l9ZPV&quot;,&quot;tit&quot;:&quot;Lichess l9ZPV · difficoltà 683&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2rk1/1p1n1Rpp/p2p4/6q1/3Nn3/1B6/P1PQ2PP/5RK1 b - -&quot;,&quot;prima&quot;:&quot;g5d2&quot;,&quot;linea&quot;:[&quot;f7f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre in f7 ha aperto la strada all’alfiere in b3, che così attacca il re in g8. Gli scacchi sono due.&quot;,&quot;id&quot;:&quot;li-7WwAK&quot;,&quot;tit&quot;:&quot;Lichess 7WwAK · difficoltà 789&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3brkQ/ppq1bp2/5R2/2p5/8/8/PB2N1PP/R5K1 b - -&quot;,&quot;prima&quot;:&quot;g8h8&quot;,&quot;linea&quot;:[&quot;f6h6&quot;,&quot;h8g8&quot;,&quot;h6h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre in f6 ha aperto la strada all’alfiere in b2, che così attacca il re in h8. Gli scacchi sono due.&quot;,&quot;id&quot;:&quot;li-6lRm0&quot;,&quot;tit&quot;:&quot;Lichess 6lRm0 · difficoltà 894&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r1qr1k1/5ppp/2p2N2/6P1/3p2Q1/bp3P2/P1PB3P/1K1R4 b - -&quot;,&quot;prima&quot;:&quot;g7f6&quot;,&quot;linea&quot;:[&quot;g5f6&quot;,&quot;g8h8&quot;,&quot;g4g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone in g5 ha aperto la strada alla donna in g4, che così attacca il re in g8.&quot;,&quot;id&quot;:&quot;li-48W9Y&quot;,&quot;tit&quot;:&quot;Lichess 48W9Y · difficoltà 964&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2rk1/1p1b2p1/4p2p/pP1pP3/P6N/2qB4/5PPP/1Q3RK1 b - -&quot;,&quot;prima&quot;:&quot;c3d4&quot;,&quot;linea&quot;:[&quot;d3h7&quot;,&quot;g8h8&quot;,&quot;h4g6&quot;,&quot;h8h7&quot;,&quot;g6f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in g6 ha aperto la strada alla donna in b1, che così attacca il re in h7. Gli scacchi sono due.&quot;,&quot;id&quot;:&quot;li-ZC6rB&quot;,&quot;tit&quot;:&quot;Lichess ZC6rB · difficoltà 1020&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4k2r/1p3ppp/1n6/1PQnP1q1/4N2r/P4P1P/5P2/R3RK2 b k -&quot;,&quot;prima&quot;:&quot;g5f5&quot;,&quot;linea&quot;:[&quot;e4d6&quot;,&quot;e8f8&quot;,&quot;d6f5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in d6 ha aperto la strada alla donna in c5, che così attacca il re in f8.&quot;,&quot;id&quot;:&quot;li-ObOgH&quot;,&quot;tit&quot;:&quot;Lichess ObOgH · difficoltà 1077&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/pp4pp/2bp3r/3p2q1/3P2B1/2P1P1Q1/PP4P1/2R1R1K1 b - -&quot;,&quot;prima&quot;:&quot;c6d7&quot;,&quot;linea&quot;:[&quot;g4e6&quot;,&quot;d7e6&quot;,&quot;g3g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere in g4 ha aperto la strada alla donna in g3, che così attacca la donna in g5.&quot;,&quot;id&quot;:&quot;li-Z8mvD&quot;,&quot;tit&quot;:&quot;Lichess Z8mvD · difficoltà 1132&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr3r/ppp2p2/2n3q1/7p/4NPb1/6P1/PPP1B2R/R1B1Q1K1 b - -&quot;,&quot;prima&quot;:&quot;g6e4&quot;,&quot;linea&quot;:[&quot;e2g4&quot;,&quot;h5g4&quot;,&quot;e1e4&quot;,&quot;d8d1&quot;,&quot;g1g2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere in e2 ha aperto la strada alla donna in e1, che così attacca la donna in e4.&quot;,&quot;id&quot;:&quot;li-d56FJ&quot;,&quot;tit&quot;:&quot;Lichess d56FJ · difficoltà 1192&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;knq3r1/1Qr2p2/P2p1n1p/R2Pp2b/2N5/3P4/5PPN/1R4K1 b - -&quot;,&quot;prima&quot;:&quot;c7b7&quot;,&quot;linea&quot;:[&quot;a6b7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone in a6 ha aperto la strada alla torre in a5, che così attacca il re in a8. Gli scacchi sono due.&quot;,&quot;id&quot;:&quot;li-kTkiX&quot;,&quot;tit&quot;:&quot;Lichess kTkiX · difficoltà 1272&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1k4r/pp2np1p/2n1p1p1/8/2Q1p3/2B5/P1q2PPP/3R1RK1 b - -&quot;,&quot;prima&quot;:&quot;h8d8&quot;,&quot;linea&quot;:[&quot;d1d8&quot;,&quot;c8d8&quot;,&quot;c3a5&quot;,&quot;c6a5&quot;,&quot;c4c2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere in c3 ha aperto la strada alla donna in c4, che così attacca la donna in c2.&quot;,&quot;id&quot;:&quot;li-nqqpS&quot;,&quot;tit&quot;:&quot;Lichess nqqpS · difficoltà 1320&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/pp3ppp/7q/3p4/5nP1/2PB4/PP1Q1PP1/3Rr1K1 w - -&quot;,&quot;prima&quot;:&quot;d1e1&quot;,&quot;linea&quot;:[&quot;f4h3&quot;,&quot;g2h3&quot;,&quot;h6d2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo in f4 ha aperto la strada alla donna in h6, che così attacca la donna in d2.&quot;,&quot;id&quot;:&quot;li-MOAjJ&quot;,&quot;tit&quot;:&quot;Lichess MOAjJ · difficoltà 1357&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r4/4k3/1p3pp1/p3p3/2rPR3/4K3/PP1R1P1P/8 b - -&quot;,&quot;prima&quot;:&quot;e7e6&quot;,&quot;linea&quot;:[&quot;d4d5&quot;,&quot;d8d5&quot;,&quot;e4c4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone in d4 ha aperto la strada alla torre in e4, che così attacca la torre in c4.&quot;,&quot;id&quot;:&quot;li-ZuMp7&quot;,&quot;tit&quot;:&quot;Lichess ZuMp7 · difficoltà 1404&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k3rr1/bb5p/pq6/n3RB2/1p3Q2/6N1/1PP2PPP/R5K1 b - -&quot;,&quot;prima&quot;:&quot;a5c6&quot;,&quot;linea&quot;:[&quot;e5e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre in e5 ha aperto la strada alla donna in f4, che così attacca il re in b8. Gli scacchi sono due.&quot;,&quot;id&quot;:&quot;li-2EWLE&quot;,&quot;tit&quot;:&quot;Lichess 2EWLE · difficoltà 1431&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1rr3k1/p4pp1/Q4pp1/2q5/3N2P1/7P/Pp3P2/1K1R1R2 w - -&quot;,&quot;prima&quot;:&quot;a6d3&quot;,&quot;linea&quot;:[&quot;c5c1&quot;,&quot;d1c1&quot;,&quot;b2c1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone in b2 ha aperto la strada alla torre in b8, che così attacca il re in b1. Gli scacchi sono due.&quot;,&quot;id&quot;:&quot;li-TYIPU&quot;,&quot;tit&quot;:&quot;Lichess TYIPU · difficoltà 1471&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr1b1r/ppp1pppp/5n2/q4n2/3P4/2NBBP2/PPPQ1P1P/2KR3R b - -&quot;,&quot;prima&quot;:&quot;f5d4&quot;,&quot;linea&quot;:[&quot;e3d4&quot;,&quot;d8d4&quot;,&quot;d3f5&quot;,&quot;a5f5&quot;,&quot;d2d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere in d3 ha aperto la strada alla donna in d2, che così attacca la torre in d4.&quot;,&quot;id&quot;:&quot;li-1SZSt&quot;,&quot;tit&quot;:&quot;Lichess 1SZSt · difficoltà 1522&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1r3/1b3p1k/5PRq/p2pP2p/P2P4/1p1BQ2P/1P5K/6R1 b - -&quot;,&quot;prima&quot;:&quot;h6e3&quot;,&quot;linea&quot;:[&quot;g6g7&quot;,&quot;h7h8&quot;,&quot;g7h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre in g6 ha aperto la strada all’alfiere in d3, che così attacca il re in h7. Gli scacchi sono due.&quot;,&quot;id&quot;:&quot;li-BKRq7&quot;,&quot;tit&quot;:&quot;Lichess BKRq7 · difficoltà 1575&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2k1N/pp2q1pp/3N1n2/b2pn3/5B2/2P5/PP3PPP/R2QKB1R w KQ -&quot;,&quot;prima&quot;:&quot;d6c8&quot;,&quot;linea&quot;:[&quot;e5f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo in e5 ha aperto la strada alla donna in e7, che così attacca il re in e1. Gli scacchi sono due.&quot;,&quot;id&quot;:&quot;li-u4aWN&quot;,&quot;tit&quot;:&quot;Lichess u4aWN · difficoltà 1619&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/p4p2/Bp2b1p1/4R2p/3n4/8/P4PPP/5RK1 w - -&quot;,&quot;prima&quot;:&quot;f1d1&quot;,&quot;linea&quot;:[&quot;d4f3&quot;,&quot;g2f3&quot;,&quot;d8d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo in d4 ha aperto la strada alla torre in d8, che così attacca la torre in d1.&quot;,&quot;id&quot;:&quot;li-n7L1e&quot;,&quot;tit&quot;:&quot;Lichess n7L1e · difficoltà 1656&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/1p4p1/p2q3p/3N4/1PB2p2/2P4P/P1Q3P1/R5K1 b - -&quot;,&quot;prima&quot;:&quot;c8f5&quot;,&quot;linea&quot;:[&quot;d5e7&quot;,&quot;g8h8&quot;,&quot;e7f5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in d5 ha aperto la strada all’alfiere in c4, che così attacca il re in g8. Gli scacchi sono due.&quot;,&quot;id&quot;:&quot;li-ItMe6&quot;,&quot;tit&quot;:&quot;Lichess ItMe6 · difficoltà 1699&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Cerca un tuo pezzo che chiude la linea a un compagno.&quot;},&quot;id&quot;:&quot;sc11-64&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
