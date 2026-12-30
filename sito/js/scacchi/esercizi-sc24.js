/* SCACCHI, CAPITOLO 24 — testi originali. File generato da SCACCHI/generatori/cap24.py: non modificare a mano. */
LIBRO.capitoli.sc24.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "b7 e f7",
     "tito": "I bersagli",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/1p1R1p1p/p3p1p1/8/8/8/5PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;b7&quot;,&quot;f7&quot;],&quot;si&quot;:&quot;La torre attacca il primo pezzo che incontra in ogni direzione.&quot;,&quot;aiuto&quot;:&quot;Parti da d7 e vai prima a sinistra, poi a destra.&quot;,&quot;id&quot;:&quot;sc24-1&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre vede lungo la traversa finché non incontra un pezzo. A sinistra il primo è in b7, a destra il primo è in f7. Il pedone h7 è coperto da f7.",
     "t": "Tocca i pedoni neri attaccati dalla torre."
    },
    {
     "l": 1,
     "s": "Bastano 5 mosse.",
     "tito": "A tavola in settima",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;caccia&quot;,&quot;fen&quot;:&quot;8/pp1R1ppp/8/8/8/8/8/8 w - -&quot;,&quot;id&quot;:&quot;sc24-2&quot;,&quot;min&quot;:5}\"></div>",
     "nr": 1,
     "sv": "La torre deve sempre catturare qualcosa e non tornare indietro a vuoto. Si comincia dal lato con due pedoni, poi si percorre tutta la traversa.",
     "t": "Cattura tutti i pedoni con il minor numero di mosse. I pedoni restano fermi."
    },
    {
     "l": 2,
     "s": "1…&nbsp;b6",
     "tito": "Una difesa migliore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r5k1/ppR2p1p/6p1/1P6/8/6P1/P4P1P/6K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b7b6&quot;],&quot;si&quot;:&quot;Toglie il bersaglio, e nessun pezzo deve fare la guardia.&quot;,&quot;no&quot;:{&quot;a8b8&quot;:&quot;Difende b7, ma la torre resta legata a quel pedone. È la difesa passiva del paragrafo.&quot;,&quot;a7a6&quot;:&quot;Il pedone in b7 resta attaccato e indifeso.&quot;,&quot;g8f8&quot;:&quot;Il re si avvicina, ma intanto cade il pedone in b7.&quot;},&quot;altro&quot;:&quot;Una buona difesa non mette un pezzo a fare la guardia a un pedone. Quale pedone è attaccato?&quot;,&quot;id&quot;:&quot;sc24-3&quot;}\"></div>",
     "nr": 1,
     "sv": "In b6 il pedone è difeso da a7 e non è più sulla settima traversa. La torre nera resta libera di aspettare e il re può raggiungere g7 per proteggere f7.",
     "t": "La torre bianca è appena entrata in c7 e attacca b7. Trova la difesa che toglie il bersaglio senza legare la torre nera."
    },
    {
     "l": 1,
     "s": "5.&nbsp;Txf7",
     "tito": "Il re abbandona il suo posto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1r2k3/ppR2p1p/6p1/1P6/4K3/6P1/P4P1P/8 b - -&quot;,&quot;prima&quot;:&quot;e8d8&quot;,&quot;sol&quot;:[&quot;c7f7&quot;],&quot;si&quot;:&quot;La torre fugge catturando. Il re aveva un compito e lo ha lasciato.&quot;,&quot;altro&quot;:&quot;Quale pedone difendeva il re quando era in e8?&quot;,&quot;id&quot;:&quot;sc24-4&quot;}\"></div>",
     "nr": 1,
     "sv": "In e8 il re difendeva f7. In d8 attacca la torre, ma questa si mette in salvo catturando il pedone.",
     "t": "Il re nero è andato in d8 per scacciare la torre. Mostra perché è un errore."
    },
    {
     "l": 3,
     "s": "30.&nbsp;Tf7 Txf7 31.&nbsp;Txf7",
     "tito": "Porta in faccia alla donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r1k/1p2q1pn/2p2pQp/1p1pPR2/8/P1PP3P/1P4P1/2B2RK1 b - -&quot;,&quot;prima&quot;:&quot;f6e5&quot;,&quot;linea&quot;:[&quot;f5f7&quot;,&quot;f8f7&quot;,&quot;f1f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-5&quot;}\"></div>",
     "nr": 1,
     "sv": "In f7 la torre attacca insieme la donna in e7 e il pedone g7, e dietro il pedone c’è il matto. La cattura non risolve, perché la seconda torre prende il posto della prima.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess lTKeB"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Per il Nero la torre in settima si trova sulla traversa 2.&quot;,1,&quot;Si conta dalla parte di chi attacca.&quot;],[&quot;Una torre in settima serve solo se cattura subito qualcosa.&quot;,0,&quot;Può legare i pezzi avversari alla difesa e chiudere il re.&quot;],[&quot;La torre può impedire al re avversario di uscire dall’ultima traversa.&quot;,1,&quot;Il re non può andare sulle case che essa controlla.&quot;],[&quot;La torre in settima vince sempre.&quot;,0,&quot;Se non trova bersagli il suo effetto è molto minore.&quot;]],&quot;id&quot;:&quot;sc24-6&quot;}\"></div>",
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
     "s": "f7, g7 e h7",
     "tito": "Il recinto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/1R6/8/8/8/8/5PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;f7&quot;,&quot;g7&quot;,&quot;h7&quot;],&quot;si&quot;:&quot;Al re restano soltanto f8 e h8.&quot;,&quot;aiuto&quot;:&quot;Sono sulla stessa traversa della torre.&quot;,&quot;id&quot;:&quot;sc24-7&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre controlla l’intera settima traversa, quindi anche le tre case davanti al re.",
     "t": "Tocca le case vicine al re nero che la torre gli vieta."
    },
    {
     "l": 1,
     "s": "f7, g7 e h8",
     "tito": "Che settima è?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;5rk1/1R2p2p/6p1/8/8/8/5PPP/6K1 b - -&quot;,&quot;sol&quot;:[&quot;f7&quot;,&quot;g7&quot;,&quot;h8&quot;],&quot;si&quot;:&quot;Oltre e7 la torre non vede più nulla. Se il pedone sparisse la settima diventerebbe assoluta, e al re resterebbe solo h8.&quot;,&quot;aiuto&quot;:&quot;Segui la settima traversa dalla torre verso destra e fermati al primo pezzo.&quot;,&quot;id&quot;:&quot;sc24-8&quot;}\"></div>",
     "nr": 1,
     "sv": "La settima è relativa, perché il pedone in e7 interrompe la traversa. Il re può uscire in f7 o in g7 senza chiedere il permesso alla torre.",
     "t": "La torre bianca è in settima. Tocca tutte le case in cui il re nero può andare."
    },
    {
     "l": 2,
     "s": "2.&nbsp;Tf8+ Txf8+ 3.&nbsp;gxf8=D+",
     "tito": "Due debolezze del re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k4r1/5RP1/8/8/8/5K2/8/8 w - -&quot;,&quot;linea&quot;:[&quot;f7f8&quot;,&quot;g8f8&quot;,&quot;g7f8q&quot;],&quot;si&quot;:&quot;Il pedone ha promosso con scacco.&quot;,&quot;altro&quot;:&quot;Il re è sull’ottava traversa, come la sua torre.&quot;,&quot;id&quot;:&quot;sc24-9&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si offre con scacco. Se viene catturata, il pedone riprende e promuove. Se il re si muove, cade la torre nera.",
     "t": "La torre nera ferma il pedone. Trova la mossa che lo libera subito."
    },
    {
     "l": 1,
     "s": "46.&nbsp;Cf6+ Rh8 47.&nbsp;Th7#",
     "tito": "Il cavallo chiude la porta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5bk1/1R6/8/3N4/4P3/1pK5/1r6/8 b - -&quot;,&quot;prima&quot;:&quot;b2e2&quot;,&quot;linea&quot;:[&quot;d5f6&quot;,&quot;g8h8&quot;,&quot;b7h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo toglie g8 al re e protegge h7. La torre in settima assoluta fa il resto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess DaJid"
    },
    {
     "l": 2,
     "s": "36.&nbsp;Tg8+ Tf8 37.&nbsp;Te7#",
     "tito": "Il pedone in d6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3rk3/R2b1r2/2pP2Rp/1p6/3P4/3P3P/1P4P1/7K b - -&quot;,&quot;prima&quot;:&quot;d7h3&quot;,&quot;linea&quot;:[&quot;g6g8&quot;,&quot;f7f8&quot;,&quot;a7e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in g8 costringe la torre nera a lasciare la settima per coprire il re. Ora la traversa è libera e la torre bianca dà matto in e7, protetta dal pedone.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess HjIuj"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nella settima assoluta il bersaglio principale sono i pedoni.&quot;,0,&quot;È il re chiuso sull’ultima traversa.&quot;],[&quot;Una settima relativa può diventare assoluta se spariscono i pedoni che la interrompono.&quot;,1,&quot;Lo vedremo presto con i sacrifici.&quot;],[&quot;Un re chiuso dalla torre può comunque attraversare la settima traversa quando vuole.&quot;,0,&quot;Tutte quelle case sono controllate.&quot;],[&quot;Un re prigioniero non riesce a fermare un pedone lontano.&quot;,1,&quot;È ciò che accade nel finale del paragrafo.&quot;]],&quot;id&quot;:&quot;sc24-12&quot;}\"></div>",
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
     "s": "3.&nbsp;Txa7#",
     "tito": "L’angolo sbagliato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;k7/p3R3/1pNp2p1/8/7p/5p2/K1P2q2/8 w - -&quot;,&quot;sol&quot;:[&quot;e7a7&quot;],&quot;si&quot;:&quot;Matto. Per questo il re deve sempre tornare in c8.&quot;,&quot;altro&quot;:&quot;La torre può catturare lungo la settima.&quot;,&quot;id&quot;:&quot;sc24-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c6 protegge a7 e controlla b8. Il re nell’angolo non ha case.",
     "t": "Nella posizione della patta il Nero ha giocato il re in a8 invece che in c8. Che cosa succede?"
    },
    {
     "l": 2,
     "s": "4.&nbsp;Cc6+",
     "tito": "Il ritorno del cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3k4/N3R3/1p1p2p1/8/7p/5p2/K1P2q2/8 w - -&quot;,&quot;sol&quot;:[&quot;a7c6&quot;],&quot;si&quot;:&quot;Una sola mossa risolve due problemi, e il Nero non può sfuggire allo scacco perpetuo.&quot;,&quot;altro&quot;:&quot;Serve uno scacco che protegga anche la torre in e7.&quot;,&quot;id&quot;:&quot;sc24-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re in d8 attacca la torre in e7. In c6 il cavallo dà scacco e intanto la protegge, così il re deve allontanarsi e gli scacchi continuano.",
     "t": "Il re nero attacca la torre. Trova la mossa che salva la torre e insieme la patta."
    },
    {
     "l": 2,
     "s": "3…&nbsp;Tg2+",
     "tito": "Il re in d1",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/pp5p/5p2/3p2p1/bP1PpP2/P3P1P1/1Br5/3K2Q1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c2g2&quot;],&quot;si&quot;:&quot;È uno scacco di scoperta e la donna in g1 è attaccata.&quot;,&quot;no&quot;:{&quot;c2b2&quot;:&quot;È uno scacco di scoperta e guadagna un alfiere, ma c’è un bersaglio più grande.&quot;},&quot;altro&quot;:&quot;La torre copre la diagonale dell’alfiere. Dove conviene spostarla?&quot;,&quot;id&quot;:&quot;sc24-15&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si sposta e scopre l’alfiere in a4, che dà scacco al re. La torre in g2 attacca la donna, e il Bianco non può parare tutto.",
     "t": "Skipworth sceglie il re in d1. Con quale mossa il Nero guadagna la donna?"
    },
    {
     "l": 2,
     "s": "60.&nbsp;Tg8+ Rxd7 61.&nbsp;Tg7+ Rd6 62.&nbsp;Txa7",
     "tito": "Infilata in settima",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3k4/3P2R1/5p2/2p1bP2/r1P5/1K2P3/P7/8 b - -&quot;,&quot;prima&quot;:&quot;a4a7&quot;,&quot;linea&quot;:[&quot;g7g8&quot;,&quot;d8d7&quot;,&quot;g8g7&quot;,&quot;d7d6&quot;,&quot;g7a7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in g8 attira il re in d7. Poi la torre torna in settima con scacco, e quando il re si allontana cade la torre in a7. È l’infilata del capitolo 12.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess oJvEp"
    },
    {
     "l": 3,
     "s": "50…&nbsp;Txf2+ 51.&nbsp;Rg1 Txf3+ 52.&nbsp;Rh2 Tf2+ 53.&nbsp;Rh3 Ta2",
     "tito": "Un mulinello contro la promozione",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/PR5p/5k2/1Pb2p2/7P/3p1BP1/r4P2/5K2 w - -&quot;,&quot;prima&quot;:&quot;b5b6&quot;,&quot;linea&quot;:[&quot;a2f2&quot;,&quot;f1g1&quot;,&quot;f2f3&quot;,&quot;g1h2&quot;,&quot;f3f2&quot;,&quot;h2h3&quot;,&quot;f2a2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-17&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in settima dà scacco, poi cattura l’alfiere con uno scacco di scoperta, torna in f2 con un altro scacco di scoperta e infine va dietro al pedone a7. Il Nero ha guadagnato un pezzo e fermato la promozione.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess UUAkH"
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "25.&nbsp;Tc7+",
     "tito": "Entra la seconda torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3r3/p5kp/1n2pp2/3p4/3P1P2/1P1Q1N2/q5PP/2R3K1 w - -&quot;,&quot;sol&quot;:[&quot;c1c7&quot;],&quot;si&quot;:&quot;La settima è diventata assoluta. Donna e torre finiranno il lavoro.&quot;,&quot;altro&quot;:&quot;Il re è sulla settima traversa. Quale torre può raggiungerla con scacco?&quot;,&quot;id&quot;:&quot;sc24-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone g7 interrompeva la traversa e copriva il re. Ora la settima è libera e la seconda torre vi entra con scacco.",
     "t": "Il Bianco ha dato una torre per un pedone. Fai fruttare subito la traversa che si è aperta."
    },
    {
     "l": 1,
     "s": "24.&nbsp;Txh7+ Rg8 25.&nbsp;Df7#",
     "tito": "La donna sostiene la torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r6k/pp1QR1bp/2p3p1/2P3qn/1P6/6P1/P5BP/R5K1 b - -&quot;,&quot;prima&quot;:&quot;g7a1&quot;,&quot;linea&quot;:[&quot;e7h7&quot;,&quot;h8g8&quot;,&quot;d7f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-19&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in h7 è protetta dalla donna lungo la settima traversa. Il re deve tornare in g8, e la donna dà matto in f7, protetta a sua volta dalla torre.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess 2Q0al"
    },
    {
     "l": 2,
     "s": "35.&nbsp;Txg7+ Rxg7 36.&nbsp;Df7#",
     "tito": "Re in vetrina",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1kr/1p1b1Rp1/p2P3p/3q4/1P6/8/1P3QPN/5RK1 b - -&quot;,&quot;prima&quot;:&quot;d5d6&quot;,&quot;linea&quot;:[&quot;f7g7&quot;,&quot;g8g7&quot;,&quot;f2f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-20&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre attira il re in g7. La donna dà matto in f7, protetta dalla torre in f1. L’alfiere e i pezzi neri vicini al re gli tolgono le case di fuga.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess yNfXU"
    },
    {
     "l": 2,
     "s": "38.&nbsp;Txg7+ Rxg7 39.&nbsp;Dh6+ Rg8 40.&nbsp;Dh8#",
     "tito": "Una torre inchiodata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/5rbR/2p1Q3/3p4/3P1P2/pq2P3/4K1PR/8 b - -&quot;,&quot;prima&quot;:&quot;a3a2&quot;,&quot;linea&quot;:[&quot;h7g7&quot;,&quot;g8g7&quot;,&quot;e6h6&quot;,&quot;g7g8&quot;,&quot;h6h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-21&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre nera in f7 è inchiodata dalla donna e non può difendere g7. Dopo la cattura la donna entra in h6 e poi in h8, protetta dalla torre in h2.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess riYQs"
    },
    {
     "l": 3,
     "s": "34.&nbsp;Ad5+ Rh8 35.&nbsp;Dxh6+ gxh6 36.&nbsp;Th7#",
     "tito": "Prima chiudere, poi sacrificare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/p1R3p1/1p4Kp/5p1P/5Q2/5BP1/5q2/5b2 b - -&quot;,&quot;prima&quot;:&quot;f2b2&quot;,&quot;linea&quot;:[&quot;f3d5&quot;,&quot;g8h8&quot;,&quot;f4h6&quot;,&quot;g7h6&quot;,&quot;c7h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-22&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere dà scacco e tiene sotto controllo g8. Poi la donna si sacrifica in h6 e, quando il pedone g7 cattura, la settima traversa si apre fino a h7. La torre dà matto protetta dal re.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess lF8me"
    },
    {
     "l": 3,
     "s": "33.&nbsp;Txg7+ Rxg7 34.&nbsp;Txf7+ Rh8 35.&nbsp;Th7+ Rg8 36.&nbsp;Cf6+ Rf8 37.&nbsp;Cxe6#",
     "tito": "Pulizia completa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2rk1/pp1N1pbR/4p1p1/6N1/3PP1K1/5R2/P2q4/8 b - -&quot;,&quot;prima&quot;:&quot;f8d8&quot;,&quot;linea&quot;:[&quot;h7g7&quot;,&quot;g8g7&quot;,&quot;f3f7&quot;,&quot;g7h8&quot;,&quot;f7h7&quot;,&quot;h8g8&quot;,&quot;d7f6&quot;,&quot;g8f8&quot;,&quot;g5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-23&quot;}\"></div>",
     "nr": 1,
     "sv": "La prima torre elimina g7 e la seconda cattura f7. La settima è diventata assoluta. I due cavalli tolgono al re le ultime case e danno matto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess bgU8f"
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 1,
     "s": "2.&nbsp;Tfg7+",
     "tito": "Le torri si danno la mano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4r1k1/5R1R/8/7p/8/1n6/pp4PK/8 w - -&quot;,&quot;sol&quot;:[&quot;f7g7&quot;,&quot;h7g7&quot;],&quot;si&quot;:&quot;Lo scacco continua e la partita finisce patta.&quot;,&quot;altro&quot;:&quot;Lo scacco va dato su una casa protetta dall’altra torre.&quot;,&quot;id&quot;:&quot;sc24-24&quot;}\"></div>",
     "nr": 1,
     "sv": "In g7 la torre è protetta dalla compagna in h7, e il re deve tornare in f8. Gli altri scacchi, in f8 o in h8, regalano una torre. Anche la torre h7 può dare scacco in g7, protetta da quella in f7.",
     "t": "Il Nero sta per promuovere. Continua a dare scacco senza perdere una torre."
    },
    {
     "l": 1,
     "s": "43.&nbsp;Tdc7#",
     "tito": "Due torri, un matto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k1r4/1R1R4/6p1/8/8/1p4P1/r6P/6K1 b - -&quot;,&quot;prima&quot;:&quot;b8c8&quot;,&quot;linea&quot;:[&quot;d7c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-25&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in c7 è protetta dalla compagna in b7. Il re è chiuso fra la settima traversa e la sua torre in d8.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess HUjoP"
    },
    {
     "l": 1,
     "s": "44.&nbsp;Tbf7#",
     "tito": "Il re fra le sue torri",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/1R4R1/5p1p/6pP/8/6P1/3prPK1/8 b - -&quot;,&quot;prima&quot;:&quot;g8f8&quot;,&quot;linea&quot;:[&quot;b7f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-26&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in f7 è protetta da quella in g7. In e8 c’è una torre nera, e tutta la settima è controllata.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess zmujn"
    },
    {
     "l": 2,
     "s": "27.&nbsp;Tc8+ Rd7 28.&nbsp;T1c7#",
     "tito": "Dall’ottava alla settima",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3k3r/2R1b1p1/rB2p1pp/p2pP3/8/P7/1P3PPP/2R3K1 b - -&quot;,&quot;prima&quot;:&quot;a6b6&quot;,&quot;linea&quot;:[&quot;c7c8&quot;,&quot;d8d7&quot;,&quot;c1c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco sull’ottava traversa spinge il re in d7. La seconda torre dà matto in c7, protetta dalla prima lungo la colonna c.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess JcxQn"
    },
    {
     "l": 3,
     "s": "28.&nbsp;Dxe7+ Dxe7 29.&nbsp;Tg8+ Rf7 30.&nbsp;T1g7#",
     "tito": "La donna apre la strada",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2k2/p2Qn1Rp/1p2pr2/5q2/8/8/PP3P2/K5R1 b - -&quot;,&quot;prima&quot;:&quot;f5c5&quot;,&quot;linea&quot;:[&quot;d7e7&quot;,&quot;c5e7&quot;,&quot;g7g8&quot;,&quot;f8f7&quot;,&quot;g1g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna elimina il cavallo, che difendeva g8, e attira la donna nera in e7. Lì occupa la casa di fuga del re. Le due torri danno matto sulla colonna g.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess NlPsI"
    },
    {
     "l": 2,
     "s": "a) V · b) V · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Due torri sulla stessa traversa si proteggono, se fra loro non c’è nulla.&quot;,1,&quot;Per questo il re non può catturarle.&quot;],[&quot;Chi ha due torri in settima può spesso ottenere almeno lo scacco perpetuo.&quot;,1,&quot;È una risorsa preziosa quando si è in svantaggio.&quot;],[&quot;Nel ciclo del paragrafo il Bianco cattura con scacco.&quot;,0,&quot;Cattura minacciando il matto. Lo scacco arriva alla mossa successiva.&quot;],[&quot;Per interrompere il ciclo il Nero avrebbe bisogno di una mossa libera.&quot;,1,&quot;Ma ogni mossa bianca contiene una minaccia da parare.&quot;]],&quot;id&quot;:&quot;sc24-29&quot;}\"></div>",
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
     "s": "Il pedone in h6.",
     "tito": "Il sostegno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;1r3k2/6RR/p5pP/8/6K1/5P2/r7/1q6 w - -&quot;,&quot;sol&quot;:[&quot;h6&quot;],&quot;si&quot;:&quot;Senza quel pedone il re catturerebbe la torre in g7.&quot;,&quot;aiuto&quot;:&quot;Chi protegge la torre in g7 quando l’altra se ne va?&quot;,&quot;id&quot;:&quot;sc24-30&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone controlla g7 in diagonale. Quando la torre h7 sale in h8, la compagna resta protetta.",
     "t": "Tocca il pezzo che rende possibile il matto in h8."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Af6",
     "tito": "Un alfiere al posto del pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1r2k2/6RR/7p/8/p6B/8/6PK/8 w - -&quot;,&quot;sol&quot;:[&quot;h4f6&quot;],&quot;si&quot;:&quot;L’alfiere fa da appoggio, come il pedone nell’esempio del paragrafo.&quot;,&quot;no&quot;:{&quot;h4e7&quot;:&quot;È uno scacco, ma da e7 l’alfiere non protegge la torre in g7.&quot;,&quot;h7h8&quot;:&quot;La torre in g7 è rimasta senza protezione, e il re la cattura.&quot;,&quot;h4g5&quot;:&quot;In g5 l’alfiere non protegge g7, e il pedone lo cattura.&quot;},&quot;altro&quot;:&quot;L’alfiere deve proteggere la torre in g7.&quot;,&quot;id&quot;:&quot;sc24-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Da f6 l’alfiere protegge la torre in g7. L’altra torre è libera di dare matto in h8, e la minaccia non si può più parare.",
     "t": "Il Bianco vuole dare matto in h8 alla prossima mossa. Prepara il matto portando l’alfiere nel posto giusto."
    },
    {
     "l": 2,
     "s": "45.&nbsp;Ch6+ Rh8 46.&nbsp;Txh7#",
     "tito": "Un cavallo in h6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/4RR1p/1q4p1/8/2p3N1/pp5P/r5P1/7K b - -&quot;,&quot;prima&quot;:&quot;a2f2&quot;,&quot;linea&quot;:[&quot;g4h6&quot;,&quot;g8h8&quot;,&quot;f7h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco e controlla g8. Quando il re va nell’angolo, la torre cattura h7 protetta dalla compagna in e7.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess fGVaN"
    },
    {
     "l": 2,
     "s": "38.&nbsp;Cxh6+ Rh8 39.&nbsp;Th7#",
     "tito": "Porta aperta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/R2R1N2/4p2p/2P2p2/1nP5/7P/p4PPK/2r5 b - -&quot;,&quot;prima&quot;:&quot;a2a1q&quot;,&quot;linea&quot;:[&quot;f7h6&quot;,&quot;g8h8&quot;,&quot;d7h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo cattura in h6 con scacco e intanto libera la settima traversa. La torre corre in h7, protetta dall’altra torre in a7.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess ZSUoU"
    },
    {
     "l": 2,
     "s": "28.&nbsp;Txh7+ Txh7 29.&nbsp;Txh7#",
     "tito": "Scambio e matto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r6k/b1R3Rp/p3pN2/1p2p3/7r/P7/6K1/8 b - -&quot;,&quot;prima&quot;:&quot;h4h6&quot;,&quot;linea&quot;:[&quot;g7h7&quot;,&quot;h6h7&quot;,&quot;c7h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-34&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre nera è costretta a catturare in h7. La seconda torre riprende e dà matto. Il cavallo in f6 la protegge e controlla g8.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess zY0dA"
    },
    {
     "l": 3,
     "s": "40.&nbsp;Tf7+ Rg8 41.&nbsp;Ch6+ Rh8 42.&nbsp;Txh7#",
     "tito": "Il re spinto nell’angolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4nk2/1R1R3p/8/3K1Np1/2p5/3p1P1P/r3r3/8 b - -&quot;,&quot;prima&quot;:&quot;d3d2&quot;,&quot;linea&quot;:[&quot;d7f7&quot;,&quot;f8g8&quot;,&quot;f5h6&quot;,&quot;g8h8&quot;,&quot;f7h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-35&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre dà scacco in f7 e porta il re in g8. Il cavallo in h6 lo spinge in h8, e la torre cattura h7 con il matto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess fsSCM"
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 1,
     "s": "1…&nbsp;e5",
     "tito": "Un pedone per una colonna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r1bk1/p4ppp/Qp2p3/8/1P1B4/Pq2P1P1/2r2P1P/R3R1K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e6e5&quot;],&quot;si&quot;:&quot;È uno sgombero di linea, come nel capitolo 16. Capablanca diede volentieri il pedone.&quot;,&quot;no&quot;:{&quot;d8d4&quot;:&quot;La torre viene ripresa dal pedone in e3, e la seconda torre non c’è più.&quot;},&quot;altro&quot;:&quot;Quale pedone può attaccare l’alfiere?&quot;,&quot;id&quot;:&quot;sc24-36&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in d4 chiude la colonna d. Attaccato dal pedone deve spostarsi, e la torre in d8 può scendere in d2.",
     "t": "La torre in d8 vuole raggiungere la compagna in settima, ma l’alfiere in d4 le sbarra la strada. Scaccialo."
    },
    {
     "l": 3,
     "s": "3…&nbsp;Dxe3 4.&nbsp;fxe3 Tg2+ 5.&nbsp;Rh1 Txh2+ 6.&nbsp;Rg1 Tcg2#",
     "tito": "Donna e due torri",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5bk1/p4ppp/Qp6/4B3/1P6/Pq2P1P1/2rr1P1P/R4RK1 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;b3e3&quot;,&quot;f2e3&quot;,&quot;d2g2&quot;,&quot;g1h1&quot;,&quot;g2h2&quot;,&quot;h1g1&quot;,&quot;c2g2&quot;],&quot;si&quot;:&quot;Le due torri in settima hanno fatto tutto da sole.&quot;,&quot;altro&quot;:&quot;Il pedone f2 è l’ultimo ostacolo sulla traversa.&quot;,&quot;id&quot;:&quot;sc24-37&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna attira il pedone f2 fuori dalla seconda traversa. Poi le due torri danno matto senza altri aiuti.",
     "t": "Rigioca la combinazione preparata da Capablanca. Matto in quattro mosse, se il pedone cattura."
    },
    {
     "l": 2,
     "s": "39…&nbsp;Dxh3+ 40.&nbsp;gxh3 Th2#",
     "tito": "Una traversa affollata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7R/6p1/p1Q4p/1p5k/1P6/P5qP/4rrP1/6RK w - -&quot;,&quot;prima&quot;:&quot;h8d8&quot;,&quot;linea&quot;:[&quot;g3h3&quot;,&quot;g2h3&quot;,&quot;f2h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-38&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura in h3 e attira il pedone g2, che era l’ultimo ostacolo sulla traversa. La torre va in h2, protetta dalla compagna.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess smeWH"
    },
    {
     "l": 2,
     "s": "42…&nbsp;Tgxg2+ 43.&nbsp;Rxf1 Tbf2#",
     "tito": "Un cavallo non basta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6rk/2Q1R2p/5p2/4p2p/7P/Pr4P1/4RnqK w - -&quot;,&quot;prima&quot;:&quot;h1g1&quot;,&quot;linea&quot;:[&quot;g7g2&quot;,&quot;g1f1&quot;,&quot;b2f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-39&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura in g2 con scacco, protetta dall’altra torre. Il re prende il cavallo in f1, ma la seconda torre dà matto in f2.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess 2EubZ"
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 1,
     "s": "d5",
     "tito": "Il piano di Karpov",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r3k2r/1p2bppp/pqnp1n2/4pPB1/P3P3/1PN5/1P2B1PP/R2QK2R w KQkq -&quot;,&quot;sol&quot;:[&quot;d5&quot;],&quot;si&quot;:&quot;Nessun pedone nero può più controllarla.&quot;,&quot;aiuto&quot;:&quot;È una casa centrale che il cavallo in c3 vede già.&quot;,&quot;id&quot;:&quot;sc24-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Con l’ottava, la decima e la dodicesima mossa il Bianco elimina uno dopo l’altro i difensori di d5.",
     "t": "Karpov sta per cambiare l’alfiere con il cavallo in f6. Tocca la casa che vuole occupare con il cavallo c3."
    },
    {
     "l": 1,
     "s": "35.&nbsp;Tf3#",
     "tito": "L’ultima mossa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4rr2/6R1/3p1p2/pp1Bp3/P2bPkP1/1P5R/1P2K3/8 w - -&quot;,&quot;sol&quot;:[&quot;h3f3&quot;],&quot;si&quot;:&quot;È il matto che convinse Mecking ad abbandonare.&quot;,&quot;altro&quot;:&quot;Una torre controlla la colonna g. L’altra può dare scacco.&quot;,&quot;id&quot;:&quot;sc24-41&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in g7 controlla la colonna g, il re bianco controlla e3 e l’alfiere d5 protegge e4. Lo scacco in f3 è matto.",
     "t": "Il Nero non ha abbandonato e ha giocato un pedone. Concludi la partita."
    },
    {
     "l": 2,
     "s": "34…&nbsp;Rg5",
     "tito": "Uno scacco troppo presto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4rr2/1p5R/3p1p2/p2Bp3/P2bPkP1/1P5R/1P2K3/8 w - -&quot;,&quot;prima&quot;:&quot;h3f3&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f4g5&quot;],&quot;si&quot;:&quot;Prima si chiude la gabbia, poi si dà scacco.&quot;,&quot;no&quot;:{&quot;f4g4&quot;:&quot;Prendendo il pedone il re resta in trappola. La torre dà scacco in g7 e il matto arriva poco dopo.&quot;},&quot;altro&quot;:&quot;Il re ha due case. In una è ancora vicino al matto.&quot;,&quot;id&quot;:&quot;sc24-42&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa g5 è ancora libera e il re si salva. Per questo Karpov giocò prima la torre in g7, che controlla la colonna g, e tenne in serbo lo scacco in f3.",
     "t": "Karpov giocò la torre in g7. Se avesse dato subito scacco in f3, come qui, il Nero si sarebbe salvato dal matto. Trova la mossa del re."
    },
    {
     "l": 1,
     "s": "49.&nbsp;Te8+ Rd7 50.&nbsp;T4e7#",
     "tito": "Due torri dietro al re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2rkR3/p1pr2pp/1p6/1P2RPKP/6P1/8/8 b - -&quot;,&quot;prima&quot;:&quot;d7d8&quot;,&quot;linea&quot;:[&quot;e7e8&quot;,&quot;d8d7&quot;,&quot;e4e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-43&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre dà scacco in e8 e spinge il re in d7. L’altra torre dà matto in e7, protetta dalla prima.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess WOSkN"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Karpov ha aperto la colonna h con l’avanzata del pedone.&quot;,1,&quot;Il pedone h è arrivato in h5 e ha catturato in g6.&quot;],[&quot;Il cambio delle donne ha tolto al Bianco ogni possibilità di attacco.&quot;,0,&quot;Le torri hanno dato matto anche senza donne.&quot;],[&quot;La torre in g7 controlla la casa g5.&quot;,1,&quot;Fra le due case la colonna è libera.&quot;],[&quot;Il re bianco è rimasto sempre dietro i suoi pedoni.&quot;,0,&quot;Dopo il cambio delle donne è uscito al centro e ha aiutato le torri.&quot;]],&quot;id&quot;:&quot;sc24-44&quot;}\"></div>",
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
     "s": "La torre in b8.",
     "tito": "Chi difende l’ottava?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;1r4k1/p1q2ppp/8/8/8/1P4P1/P2Q1P1P/4R1K1 w - -&quot;,&quot;sol&quot;:[&quot;b8&quot;],&quot;si&quot;:&quot;Quella torre non può lasciare l’ultima traversa.&quot;,&quot;aiuto&quot;:&quot;Quale pezzo controlla la casa e8?&quot;,&quot;id&quot;:&quot;sc24-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Se la torre in b8 si allontana o viene deviata, la torre bianca entra in e8 e il re è senza aria.",
     "t": "La torre bianca vorrebbe entrare in e8. Tocca il pezzo nero che lo impedisce."
    },
    {
     "l": 1,
     "s": "34…&nbsp;Dxe1+ 35.&nbsp;Txe1 Txe1#",
     "tito": "Effetto specchio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4rr1k/p5pp/1pR1Rp2/1P6/1B3p2/1Q6/P5PP/q6K w - -&quot;,&quot;prima&quot;:&quot;b4e1&quot;,&quot;linea&quot;:[&quot;a1e1&quot;,&quot;e6e1&quot;,&quot;e8e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Dietro la torre bianca in e6 la torre nera in e8 guarda ancora e1. La donna cattura l’alfiere, la torre bianca riprende e lascia passare quella nera.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess 4L5xg"
    },
    {
     "l": 1,
     "s": "20…&nbsp;Dd1+ 21.&nbsp;Txd1 Txd1#",
     "tito": "Una casa per due pezzi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2r2k1/5ppp/1p1q4/4p2b/2B1p3/P1Q1P1BP/1PP2PP1/2K4R w - -&quot;,&quot;prima&quot;:&quot;g3e5&quot;,&quot;linea&quot;:[&quot;d6d1&quot;,&quot;h1d1&quot;,&quot;d8d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-47&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna e la torre in d8 sono sulla stessa colonna. La donna si offre in d1, la torre bianca cattura e la torre nera riprende con il matto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess 6kxUl"
    },
    {
     "l": 2,
     "s": "22…&nbsp;Dxf2+ 23.&nbsp;Cxf2 Txe1#",
     "tito": "Il cavallo aveva un compito",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/pp3p1p/1qp2p2/3p4/5B2/2PN4/PP2rRPP/5RK1 w - -&quot;,&quot;prima&quot;:&quot;f1e1&quot;,&quot;linea&quot;:[&quot;b6f2&quot;,&quot;d3f2&quot;,&quot;e2e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in d3 difende la torre in e1. Quando cattura la donna in f2 abbandona quella casa, e la torre nera dà matto sulla prima traversa.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess B3RxU"
    },
    {
     "l": 2,
     "s": "37.&nbsp;Tc8+ Txc8 38.&nbsp;dxc8=D#",
     "tito": "Il pedone in settima",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r4k1/2RP1ppp/8/8/8/p1B1b1P1/1p4KP/8 b - -&quot;,&quot;prima&quot;:&quot;b2b1q&quot;,&quot;linea&quot;:[&quot;c7c8&quot;,&quot;b8c8&quot;,&quot;d7c8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-49&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si sacrifica in c8 per deviare quella nera. Il pedone cattura e promuove dando matto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess lJ2zx"
    },
    {
     "l": 2,
     "s": "33.&nbsp;Df8+ Txf8 34.&nbsp;Txf8#",
     "tito": "In fondo alla colonna f",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r3k/pp3Qp1/2b4p/3nr3/8/2P1PR1P/PPB2KPq/R7 b - -&quot;,&quot;prima&quot;:&quot;e5e7&quot;,&quot;linea&quot;:[&quot;f7f8&quot;,&quot;d8f8&quot;,&quot;f3f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-50&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna entra in f8, dove la torre in f3 la sostiene lungo la colonna. La torre nera cattura e quella bianca riprende con il matto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess dnCyB"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone in h3 può dare aria al re in g1.&quot;,1,&quot;Libera la casa h2.&quot;],[&quot;Se l’ultima traversa è difesa una volta, il re è sempre al sicuro.&quot;,0,&quot;Il difensore si può catturare, deviare o attirare altrove.&quot;],[&quot;Nell’effetto specchio due pezzi si sostengono attraverso un pezzo avversario.&quot;,1,&quot;È un caso di raggi X.&quot;],[&quot;Il matto del corridoio è un matto sull’ultima traversa.&quot;,1,&quot;Il re è chiuso dai propri pedoni.&quot;]],&quot;id&quot;:&quot;sc24-51&quot;}\"></div>",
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
     "s": "2.&nbsp;f5+",
     "tito": "Il pedone apre la diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;R6R/1r3pp1/4p1kp/3pP3/1r2qPP1/7P/1P1Q3K/8 w - -&quot;,&quot;sol&quot;:[&quot;f4f5&quot;],&quot;si&quot;:&quot;Due effetti con una mossa, e uno scacco che non lascia respiro al Nero.&quot;,&quot;altro&quot;:&quot;Quale pedone bianco si trova sulla diagonale fra d2 e h6?&quot;,&quot;id&quot;:&quot;sc24-52&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in f4 stava sulla diagonale da d2 a h6. Avanzando la libera, e il pezzo nero che cattura occupa f5 e toglie una casa al proprio re.",
     "t": "La donna in d2 vorrebbe arrivare in h6, ma ha un pedone proprio sulla strada. Toglilo di mezzo guadagnando tempo."
    },
    {
     "l": 3,
     "s": "3.&nbsp;Dxh6+ gxh6 4.&nbsp;Tag8#",
     "tito": "Il matto di Bernstein",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;R6R/1r3pp1/4p1kp/3pPq2/1r4P1/7P/1P1Q3K/8 w - -&quot;,&quot;linea&quot;:[&quot;d2h6&quot;,&quot;g7h6&quot;,&quot;a8g8&quot;],&quot;si&quot;:&quot;Le due torri in ottava controllano le colonne g e h.&quot;,&quot;altro&quot;:&quot;Il pedone g7 chiude la colonna g. Come lo si sposta?&quot;,&quot;id&quot;:&quot;sc24-53&quot;}\"></div>",
     "nr": 1,
     "sv": "Anche dopo la cattura con la donna il pedone g7 chiude la colonna g. Il sacrificio in h6 lo sposta.",
     "t": "Kotov poteva catturare in f5 con la donna. Trova il matto in due mosse."
    },
    {
     "l": 2,
     "s": "4.&nbsp;Txf8#",
     "tito": "Se il Nero non si dà aria",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3R1bk1/1r3ppp/2p3q1/2B5/2P5/P4N1P/1n3PP1/3R2K1 w - -&quot;,&quot;sol&quot;:[&quot;d8f8&quot;],&quot;si&quot;:&quot;Matto. Per questo la mossa h6 era necessaria.&quot;,&quot;altro&quot;:&quot;L’alfiere in f8 è attaccato due volte e non si può muovere.&quot;,&quot;id&quot;:&quot;sc24-54&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura l’alfiere inchiodato, protetta da quello bianco in c5. Il re è senza aria.",
     "t": "Molina salva la torre invece di giocare il pedone in h6. Come conclude Alekhine?"
    },
    {
     "l": 2,
     "s": "33…&nbsp;Dxc1+ 34.&nbsp;Txc1 Txc1+ 35.&nbsp;Ce1 Txe1#",
     "tito": "Tre pezzi su una colonna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1r3k1/2Q3p1/2R2p1p/3Pp3/4P3/1P3N2/Pq3PPP/2R3K1 w - -&quot;,&quot;prima&quot;:&quot;c7d6&quot;,&quot;linea&quot;:[&quot;b2c1&quot;,&quot;c6c1&quot;,&quot;c8c1&quot;,&quot;f3e1&quot;,&quot;c1e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-55&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna e le due torri nere agiscono sulla colonna c. Dopo i cambi in c1 il cavallo si interpone, ma non è difeso e la torre dà matto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess TSRpI"
    },
    {
     "l": 3,
     "s": "22…&nbsp;Df2 23.&nbsp;Txf2 Txe1+ 24.&nbsp;Tf1 Txf1#",
     "tito": "Una donna davanti al re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/1p3p1p/3p2p1/pP1P4/P2q4/1Q3P2/4r1PP/1R3R1K w - -&quot;,&quot;prima&quot;:&quot;b1e1&quot;,&quot;linea&quot;:[&quot;d4f2&quot;,&quot;f1f2&quot;,&quot;e2e1&quot;,&quot;f2f1&quot;,&quot;e1f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-56&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in f2 minaccia il matto in g2 e attacca le due torri. Se viene catturata, la torre bianca lascia la prima traversa e quella nera entra in e1.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess Kckef"
    },
    {
     "l": 3,
     "s": "20.&nbsp;Dxb8+ Cxb8 21.&nbsp;Tc8+ De8 22.&nbsp;Txe8#",
     "tito": "Verso l’ottava",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/ppQ2ppp/2n5/3b4/8/4qP2/P5PP/R1R4K b - -&quot;,&quot;prima&quot;:&quot;a8b8&quot;,&quot;linea&quot;:[&quot;c7b8&quot;,&quot;c6b8&quot;,&quot;c1c8&quot;,&quot;e3e8&quot;,&quot;c8e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc24-57&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura la torre che difende l’ottava. Il cavallo riprende e libera la colonna c. La torre entra in c8 e il Nero può solo ritardare il matto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess isDJ4"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc24.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Posizioni di partite giocate su Lichess. In ciascuna una torre agisce sulla settima o sull’ottava traversa.",
    "es": [
     {
      "l": 1,
      "s": "64.&nbsp;Te7#",
      "tito": "Avanti e di lato",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/R4p2/4kP2/4P3/4K3/p1r5/8/8 w - -&quot;,&quot;linea&quot;:[&quot;a7e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto.&quot;,&quot;altro&quot;:&quot;Cerca prima gli scacchi, e guarda quali case restano al re.&quot;,&quot;id&quot;:&quot;sc24-58&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre resta in settima e passa da a7 a e7, dove la protegge il pedone f6. Il re bianco controlla d5 e f5, il pedone e5 controlla d6, la torre controlla d7.",
      "t": "Tocca al Bianco. Matto in una mossa.",
      "tag": "Lichess C9cI3"
     },
     {
      "l": 1,
      "s": "52…&nbsp;Txh2#",
      "tito": "La settima del Nero",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;Q4R2/8/6kp/2p3p1/5p2/1P3n2/5r1P/7K b - -&quot;,&quot;linea&quot;:[&quot;f2h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Esatto.&quot;,&quot;altro&quot;:&quot;Cerca prima gli scacchi, e guarda quali case restano al re.&quot;,&quot;id&quot;:&quot;sc24-59&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre cattura in h2, protetta dal cavallo in f3, che controlla anche g1. La casa g2 è sulla traversa della torre.",
      "t": "Tocca al Nero. Matto in una mossa.",
      "tag": "Lichess UHkqv"
     },
     {
      "l": 1,
      "s": "25…&nbsp;Tgxg2#",
      "tito": "Arriva la seconda torre",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4k1r1/4bp1p/p2p1p2/3Bp3/4P3/7P/PR3rP1/3Q2KR b - -&quot;,&quot;linea&quot;:[&quot;g8g2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Esatto.&quot;,&quot;altro&quot;:&quot;Cerca prima gli scacchi, e guarda quali case restano al re.&quot;,&quot;id&quot;:&quot;sc24-60&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre scende da g8 e cattura in g2, protetta dalla compagna in f2. Le due torri tolgono al re f1 e h2, e in h1 c’è una torre bianca.",
      "t": "Tocca al Nero. Matto in una mossa.",
      "tag": "Lichess 0f2EG"
     },
     {
      "l": 2,
      "s": "38.&nbsp;Cb6+ Ra7 39.&nbsp;Txb7#",
      "tito": "Il cavallo si fa da parte",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;k5r1/1pRN1R2/p7/3P3p/6n1/8/r7/6K1 w - -&quot;,&quot;linea&quot;:[&quot;d7b6&quot;,&quot;a8a7&quot;,&quot;c7b7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto.&quot;,&quot;altro&quot;:&quot;Cerca prima gli scacchi, e guarda quali case restano al re.&quot;,&quot;id&quot;:&quot;sc24-61&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo dà scacco in b6 e libera la settima traversa fra le due torri. La torre in c7 cattura b7, protetta da quella in f7. Il cavallo controlla a8.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess CTejo"
     },
     {
      "l": 2,
      "s": "38.&nbsp;Cf6+ Rh8 39.&nbsp;Th7#",
      "tito": "Doppio scacco",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1bk1/1R6/3r2p1/1PKN1p1p/2B2P2/8/1P4PP/8 w - -&quot;,&quot;linea&quot;:[&quot;d5f6&quot;,&quot;g8h8&quot;,&quot;b7h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto.&quot;,&quot;altro&quot;:&quot;Cerca prima gli scacchi, e guarda quali case restano al re.&quot;,&quot;id&quot;:&quot;sc24-62&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in f6 dà scacco e scopre l’alfiere in c4. Contro uno scacco doppio il re deve muoversi, e può andare solo in h8. La torre dà matto in h7, protetta dal cavallo.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess AeGtd"
     },
     {
      "l": 2,
      "s": "26…&nbsp;Dxc1+ 27.&nbsp;Axc1 Te1#",
      "tito": "Il re bianco senza aria",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/pp6/2qp1Qpp/5b2/1P1P1P2/8/P2B2PP/2R4K b - -&quot;,&quot;linea&quot;:[&quot;c6c1&quot;,&quot;d2c1&quot;,&quot;e8e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Esatto.&quot;,&quot;altro&quot;:&quot;Cerca prima gli scacchi, e guarda quali case restano al re.&quot;,&quot;id&quot;:&quot;sc24-63&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre in c1 è l’unica a difendere la prima traversa. La donna la cattura con scacco, l’alfiere deve riprendere e la torre nera dà matto in e1.",
      "t": "Tocca al Nero. Matto in due mosse.",
      "tag": "Lichess RBHMH"
     },
     {
      "l": 2,
      "s": "22.&nbsp;Dxd8+ Cxd8 23.&nbsp;Te8#",
      "tito": "Un solo guardiano",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;b2r2k1/5ppp/1Qn2b2/3p4/Bp3q2/5N2/1PP2PPP/4R1K1 w - -&quot;,&quot;linea&quot;:[&quot;b6d8&quot;,&quot;c6d8&quot;,&quot;e1e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto.&quot;,&quot;altro&quot;:&quot;Cerca prima gli scacchi, e guarda quali case restano al re.&quot;,&quot;id&quot;:&quot;sc24-64&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre in d8 difende da sola l’ottava traversa. La donna la elimina con scacco. Con qualunque pezzo riprenda il Nero, la torre bianca entra in e8.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess 7r6b8"
     },
     {
      "l": 2,
      "s": "38…&nbsp;Cf3+ 39.&nbsp;Rh1 Th2#",
      "tito": "Il cavallo prepara h2",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7R/1p2p2R/1p1pP1k1/3n2P1/3Nn2P/4r3/6K1 b - -&quot;,&quot;linea&quot;:[&quot;d4f3&quot;,&quot;g1h1&quot;,&quot;e2h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Esatto.&quot;,&quot;altro&quot;:&quot;Cerca prima gli scacchi, e guarda quali case restano al re.&quot;,&quot;id&quot;:&quot;sc24-65&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in f3 dà scacco e protegge h2. Al re resta solo h1, e la torre lo raggiunge lungo la seconda traversa.",
      "t": "Tocca al Nero. Matto in due mosse.",
      "tag": "Lichess iNNKd"
     },
     {
      "l": 3,
      "s": "46…&nbsp;Cf2+ 47.&nbsp;Txf2 Tg1#",
      "tito": "La colonna si apre",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7k/2R3rp/3p4/1N1Pn3/1P2Pn2/6R1/7K b - -&quot;,&quot;linea&quot;:[&quot;e4f2&quot;,&quot;g2f2&quot;,&quot;g6g1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Esatto.&quot;,&quot;altro&quot;:&quot;Cerca prima gli scacchi, e guarda quali case restano al re.&quot;,&quot;id&quot;:&quot;sc24-66&quot;}\"></div>",
      "nr": 1,
      "sv": "Lo scacco in f2 costringe la torre g2 a catturare e a lasciare la colonna g. La torre nera scende in g1, protetta dal cavallo in f3, e dà matto.",
      "t": "Tocca al Nero. Matto in due mosse.",
      "tag": "Lichess AMWds"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: settima e ottava",
  "gruppi": [
   {
    "istr": "I problemi vanno dal più facile al più difficile. Quando muove il Nero, la settima è la traversa 2 e l’ottava è la traversa 1.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/pb3q2/2R1p1p1/3p3p/N7/1P4bP/P2Q2P1/3R3K w - -&quot;,&quot;prima&quot;:&quot;c6c3&quot;,&quot;linea&quot;:[&quot;f7f1&quot;,&quot;d1f1&quot;,&quot;f8f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il sacrificio della donna ha tolto il difensore dell’ultima traversa, e la torre è entrata.&quot;,&quot;id&quot;:&quot;li-TNH13&quot;,&quot;tit&quot;:&quot;Lichess TNH13 · difficoltà 504&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr3r/Bppq4/3b3p/3Pppp1/1PQ5/2R5/P4PPP/2R3K1 b - -&quot;,&quot;prima&quot;:&quot;d7a4&quot;,&quot;linea&quot;:[&quot;c4c7&quot;,&quot;d6c7&quot;,&quot;c3c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha usato la settima traversa per chiudere il re e dare matto.&quot;,&quot;id&quot;:&quot;li-VyAp2&quot;,&quot;tit&quot;:&quot;Lichess VyAp2 · difficoltà 572&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2k2/R5R1/4N1p1/7p/4p3/1P2P1bP/3r4/6K1 b - -&quot;,&quot;prima&quot;:&quot;f8e8&quot;,&quot;linea&quot;:[&quot;g7e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Le due torri in settima si proteggono a vicenda.&quot;,&quot;id&quot;:&quot;li-w5rBz&quot;,&quot;tit&quot;:&quot;Lichess w5rBz · difficoltà 744&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r6k/1pp1b1r1/5N1p/p3P3/1nP2P1q/P7/1P1Q2BP/3R3K b - -&quot;,&quot;prima&quot;:&quot;a8d8&quot;,&quot;linea&quot;:[&quot;d2d8&quot;,&quot;e7d8&quot;,&quot;d1d8&quot;,&quot;g7g8&quot;,&quot;d8g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il sacrificio della donna ha tolto il difensore dell’ultima traversa, e la torre è entrata.&quot;,&quot;id&quot;:&quot;li-0CFuR&quot;,&quot;tit&quot;:&quot;Lichess 0CFuR · difficoltà 756&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/pp3p2/2b5/2P2R1N/2P4P/P5P1/3r2r1/4RK2 w - -&quot;,&quot;prima&quot;:&quot;h5f4&quot;,&quot;linea&quot;:[&quot;d2f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Le due torri in settima si proteggono a vicenda.&quot;,&quot;id&quot;:&quot;li-PMSnT&quot;,&quot;tit&quot;:&quot;Lichess PMSnT · difficoltà 921&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qk1r1/3pbp2/4p2p/pNp1P3/Pp3R2/1B6/1PP2K1P/3R4 b q -&quot;,&quot;prima&quot;:&quot;e7g5&quot;,&quot;linea&quot;:[&quot;b5d6&quot;,&quot;e8e7&quot;,&quot;f4f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha usato la settima traversa per chiudere il re e dare matto.&quot;,&quot;id&quot;:&quot;li-gHBaj&quot;,&quot;tit&quot;:&quot;Lichess gHBaj · difficoltà 972&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/2Q3pp/p7/2Pq4/P2P4/4n2P/5R1K/8 b - -&quot;,&quot;prima&quot;:&quot;d5d4&quot;,&quot;linea&quot;:[&quot;c7f7&quot;,&quot;g8h8&quot;,&quot;f7f8&quot;,&quot;a8f8&quot;,&quot;f2f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il sacrificio della donna ha tolto il difensore dell’ultima traversa, e la torre è entrata.&quot;,&quot;id&quot;:&quot;li-8Pakr&quot;,&quot;tit&quot;:&quot;Lichess 8Pakr · difficoltà 991&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/2R1RNbp/p2p1Qp1/1p1P4/4b3/1P5P/5PPK/1q6 b - -&quot;,&quot;prima&quot;:&quot;g7f6&quot;,&quot;linea&quot;:[&quot;f7h6&quot;,&quot;g8h8&quot;,&quot;e7h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Le due torri in settima si proteggono a vicenda.&quot;,&quot;id&quot;:&quot;li-rQYO3&quot;,&quot;tit&quot;:&quot;Lichess rQYO3 · difficoltà 1007&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1k2/5p2/2p1P1p1/1p4P1/p1nP4/7R/6K1/7R b - -&quot;,&quot;prima&quot;:&quot;f7e6&quot;,&quot;linea&quot;:[&quot;h3h8&quot;,&quot;f8e7&quot;,&quot;h1h7&quot;,&quot;e7d6&quot;,&quot;h8d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha usato la settima traversa per chiudere il re e dare matto.&quot;,&quot;id&quot;:&quot;li-2pTAq&quot;,&quot;tit&quot;:&quot;Lichess 2pTAq · difficoltà 1169&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/pr1P1ppp/8/Q1p2q2/8/4P3/P4PPP/2RR1K2 b - -&quot;,&quot;prima&quot;:&quot;b7d7&quot;,&quot;linea&quot;:[&quot;a5d8&quot;,&quot;d7d8&quot;,&quot;d1d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il sacrificio della donna ha tolto il difensore dell’ultima traversa, e la torre è entrata.&quot;,&quot;id&quot;:&quot;li-eB48m&quot;,&quot;tit&quot;:&quot;Lichess eB48m · difficoltà 1177&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;k2r2r1/2R2R2/1pN4p/6b1/q5P1/P2P4/KP6/8 b - -&quot;,&quot;prima&quot;:&quot;d8c8&quot;,&quot;linea&quot;:[&quot;c7a7&quot;,&quot;a4a7&quot;,&quot;f7a7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Le due torri in settima si proteggono a vicenda.&quot;,&quot;id&quot;:&quot;li-PLZfj&quot;,&quot;tit&quot;:&quot;Lichess PLZfj · difficoltà 1282&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3NN1k1/p3R3/1p5b/2p4p/P7/6r1/2Kp4/8 b - -&quot;,&quot;prima&quot;:&quot;g3g1&quot;,&quot;linea&quot;:[&quot;e8f6&quot;,&quot;g8h8&quot;,&quot;e7h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha usato la settima traversa per chiudere il re e dare matto.&quot;,&quot;id&quot;:&quot;li-8cGZN&quot;,&quot;tit&quot;:&quot;Lichess 8cGZN · difficoltà 1302&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;k1r5/pp3p2/5p2/5Q2/1P4P1/7q/r1B4P/2R4K b - -&quot;,&quot;prima&quot;:&quot;c8c2&quot;,&quot;linea&quot;:[&quot;f5c8&quot;,&quot;c2c8&quot;,&quot;c1c8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il sacrificio della donna ha tolto il difensore dell’ultima traversa, e la torre è entrata.&quot;,&quot;id&quot;:&quot;li-FTYW6&quot;,&quot;tit&quot;:&quot;Lichess FTYW6 · difficoltà 1370&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/p5p1/5p2/5n2/3P1P2/1P3BPb/P1r4N/R6K w - -&quot;,&quot;prima&quot;:&quot;f3g4&quot;,&quot;linea&quot;:[&quot;f5g3&quot;,&quot;h1g1&quot;,&quot;c2g2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre ha usato la settima traversa per chiudere il re e dare matto.&quot;,&quot;id&quot;:&quot;li-sf5Nt&quot;,&quot;tit&quot;:&quot;Lichess sf5Nt · difficoltà 1446&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2r2bk/1p5p/4p3/2p2pNR/n1Pn1P2/Pp1BN3/7P/2K3R1 b - -&quot;,&quot;prima&quot;:&quot;d4f3&quot;,&quot;linea&quot;:[&quot;h5h7&quot;,&quot;g8h7&quot;,&quot;g5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha usato la settima traversa per chiudere il re e dare matto.&quot;,&quot;id&quot;:&quot;li-cWCIb&quot;,&quot;tit&quot;:&quot;Lichess cWCIb · difficoltà 1564&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/5p2/7p/3R1p2/3P1P2/PqQ5/5PPP/1rR3K1 w - -&quot;,&quot;prima&quot;:&quot;d5c5&quot;,&quot;linea&quot;:[&quot;b3d1&quot;,&quot;c1d1&quot;,&quot;b1d1&quot;,&quot;c3e1&quot;,&quot;d1e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il sacrificio della donna ha tolto il difensore dell’ultima traversa, e la torre è entrata.&quot;,&quot;id&quot;:&quot;li-1SsBG&quot;,&quot;tit&quot;:&quot;Lichess 1SsBG · difficoltà 1611&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p3N1pk/4R2p/8/P4P2/6P1/r6r/4RK2 w - -&quot;,&quot;prima&quot;:&quot;e7f5&quot;,&quot;linea&quot;:[&quot;h2h1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Le due torri in settima si proteggono a vicenda.&quot;,&quot;id&quot;:&quot;li-iYWR3&quot;,&quot;tit&quot;:&quot;Lichess iYWR3 · difficoltà 1614&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;k7/7p/p3p3/5n2/2N2P2/3P1bP1/PP5r/R3RK2 w - -&quot;,&quot;prima&quot;:&quot;c4e5&quot;,&quot;linea&quot;:[&quot;f5g3&quot;,&quot;f1g1&quot;,&quot;h2g2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre ha usato la settima traversa per chiudere il re e dare matto.&quot;,&quot;id&quot;:&quot;li-OLvFo&quot;,&quot;tit&quot;:&quot;Lichess OLvFo · difficoltà 1675&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/pp3ppp/4p3/1bq1n2P/6Q1/2B5/PPP3P1/2K2B1R w - -&quot;,&quot;prima&quot;:&quot;c3e5&quot;,&quot;linea&quot;:[&quot;c5e3&quot;,&quot;c1b1&quot;,&quot;e3e1&quot;,&quot;g4d1&quot;,&quot;d8d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il sacrificio della donna ha tolto il difensore dell’ultima traversa, e la torre è entrata.&quot;,&quot;id&quot;:&quot;li-LkyVr&quot;,&quot;tit&quot;:&quot;Lichess LkyVr · difficoltà 1750&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/pp3p2/4p1p1/2qpPnP1/4NP1p/3Q4/PPPR3P/2KR4 b kq -&quot;,&quot;prima&quot;:&quot;d5e4&quot;,&quot;linea&quot;:[&quot;d3d8&quot;,&quot;a8d8&quot;,&quot;d2d8&quot;,&quot;e8e7&quot;,&quot;d1d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha usato la settima traversa per chiudere il re e dare matto.&quot;,&quot;id&quot;:&quot;li-lYlWp&quot;,&quot;tit&quot;:&quot;Lichess lYlWp · difficoltà 1893&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Guarda le case che restano al re, poi cerca lo scacco che le chiude tutte.&quot;},&quot;id&quot;:&quot;sc24-67&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
