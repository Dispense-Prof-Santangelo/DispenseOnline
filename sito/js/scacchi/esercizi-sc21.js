/* SCACCHI, CAPITOLO 21 — testi originali. File generato da SCACCHI/generatori/cap21.py: non modificare a mano. */
LIBRO.capitoli.sc21.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "e4, f1, f3, h1, h3",
     "tito": "Fin dove arriva?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/1p6/2p5/3p4/4p3/6P1/6B1/8 w - -&quot;,&quot;sol&quot;:[&quot;e4&quot;,&quot;f1&quot;,&quot;f3&quot;,&quot;h1&quot;,&quot;h3&quot;],&quot;si&quot;:&quot;Cinque case. Il pedone in e4 nasconde tutto il resto della diagonale.&quot;,&quot;aiuto&quot;:&quot;Segui le due diagonali che passano per g2 e fermati al primo pezzo.&quot;,&quot;id&quot;:&quot;sc21-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Verso sinistra l’alfiere cattura il pedone in e4 e lì si ferma. Il pedone bianco in g3 non è sulle sue diagonali.",
     "t": "Tocca tutte le case che l’alfiere in g2 può raggiungere con una mossa, comprese le catture."
    },
    {
     "l": 2,
     "s": "Bastano 5 mosse.",
     "tito": "Una caccia in coppia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;caccia&quot;,&quot;fen&quot;:&quot;8/1p4p1/8/3p4/2B2p2/8/8/2B5 w - -&quot;,&quot;id&quot;:&quot;sc21-2&quot;,&quot;min&quot;:5}\"></div>",
     "nr": 1,
     "sv": "Ogni alfiere cattura solo i pedoni del proprio colore, quindi conviene dividere prima i bersagli in due gruppi.",
     "t": "Cattura tutti i pedoni con il minor numero di mosse. I pedoni non si muovono."
    },
    {
     "l": 1,
     "s": "e6",
     "tito": "Un bersaglio irraggiungibile",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;8/8/3pp3/6p1/8/p7/8/2B5 w - -&quot;,&quot;sol&quot;:[&quot;e6&quot;],&quot;dopo&quot;:{&quot;g&quot;:[&quot;a3&quot;,&quot;d6&quot;,&quot;g5&quot;]},&quot;si&quot;:&quot;Tutti gli altri sono su case scure, come l’alfiere.&quot;,&quot;per&quot;:{&quot;a3&quot;:&quot;L’alfiere lo attacca già adesso, lungo la diagonale c1–a3.&quot;,&quot;g5&quot;:&quot;L’alfiere lo attacca già adesso, lungo la diagonale c1–h6.&quot;,&quot;d6&quot;:&quot;È su una casa scura. L’alfiere può arrivarci, per esempio catturando prima in a3.&quot;},&quot;aiuto&quot;:&quot;Confronta il colore della casa c1 con quello delle case dei pedoni.&quot;,&quot;id&quot;:&quot;sc21-3&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa c1 è scura, come d6, g5 e a3. Un alfiere non cambia mai colore, quindi il pedone in e6, su una casa chiara, è al sicuro da lui.",
     "t": "Tocca il pedone nero che l’alfiere in c1 non potrà mai attaccare, qualunque percorso segua."
    },
    {
     "l": 1,
     "s": "51.&nbsp;Af6#",
     "tito": "L’alfiere davanti al re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6B1/7p/5b2/2p4k/2P4P/7K/8 b - -&quot;,&quot;prima&quot;:&quot;h6h5&quot;,&quot;linea&quot;:[&quot;g7f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-4&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere dà scacco e controlla g5. Il re bianco toglie g3 e il pedone h3 toglie g4. In h5 c’è un pedone nero.",
     "t": "Il re nero è sul bordo. Dai matto in una mossa.",
     "tag": "Lichess IPp0D"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un alfiere con poche case libere va considerato debole per tutta la partita.&quot;,0,&quot;Nel semiblocco i pedoni possono ancora muoversi e la diagonale può aprirsi.&quot;],[&quot;In una posizione di semiblocco alcune linee sono aperte e altre chiuse.&quot;,1,&quot;È la situazione più comune in apertura e nel mediogioco.&quot;],[&quot;Un pedone proprio può limitare un alfiere quanto uno avversario.&quot;,1,&quot;Anzi di più, perché quello avversario almeno si può catturare.&quot;],[&quot;Un alfiere al centro di una scacchiera vuota raggiunge 7 case.&quot;,0,&quot;Ne raggiunge 13. Le 7 case sono quelle dell’alfiere sul bordo.&quot;]],&quot;id&quot;:&quot;sc21-5&quot;}\"></div>",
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
     "s": "d5 e b7",
     "tito": "Che cosa resta da spostare?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r4rk1/pp1nq1pp/3b1n2/3pp3/8/1P4P1/PBPNQPBP/2R2RK1 w - - 0 2&quot;,&quot;sol&quot;:[&quot;b7&quot;,&quot;d5&quot;],&quot;si&quot;:&quot;Con c4 il Bianco attacca il primo dei due.&quot;,&quot;aiuto&quot;:&quot;La diagonale va da h1 ad a8.&quot;,&quot;id&quot;:&quot;sc21-6&quot;}\"></div>",
     "nr": 1,
     "sv": "I pedoni in e4 e c6 sono spariti con il cambio. Restano d5, attaccabile con c4, e b7, che sarà il bersaglio.",
     "t": "Il Bianco ha appena cambiato i pedoni in d5. Tocca i pedoni che si trovano ancora sulla diagonale dell’alfiere in g2."
    },
    {
     "l": 1,
     "s": "3.&nbsp;Axb7",
     "tito": "Se il pedone scappa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r4rk1/pp1nq1pp/3b1n2/3pp3/2P5/1P4P1/PB1NQPBP/2R2RK1 b - - 0 2&quot;,&quot;prima&quot;:&quot;d5d4&quot;,&quot;sol&quot;:[&quot;g2b7&quot;],&quot;si&quot;:&quot;La diagonale si è aperta e il pedone b7 non aveva difensori.&quot;,&quot;altro&quot;:&quot;Quale linea si è liberata quando il pedone ha lasciato d5?&quot;,&quot;id&quot;:&quot;sc21-7&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in c4 ha attaccato il pedone d5, che chiudeva la diagonale. Avanzando in d4 il pedone si salva, ma lascia libera la strada da g2 a b7.",
     "t": "Il Bianco ha giocato la rottura in c4 e il Nero ha evitato il cambio avanzando in d4. Raccogli il frutto della rottura."
    },
    {
     "l": 1,
     "s": "18…&nbsp;e4 19.&nbsp;dxe4 Axb2",
     "tito": "Un passo, due attacchi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/pp3pbp/4q1p1/2p1p3/8/PP1P4/1BP2PPP/R2Q2K1 w - -&quot;,&quot;prima&quot;:&quot;d1f3&quot;,&quot;linea&quot;:[&quot;e5e4&quot;,&quot;d3e4&quot;,&quot;g7b2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca la donna in f3 e insieme scopre l’alfiere in g7, che guarda b2. Il Bianco non può parare tutto. Dopo la cattura dell’alfiere è attaccata anche la torre in a1.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess kGKtz"
    },
    {
     "l": 1,
     "s": "24.&nbsp;e6+ f6 25.&nbsp;Axf6+",
     "tito": "Fuori dalla diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1rk/p4p1p/bp3p2/2p1P3/2P2q2/1P2RN2/PB3PBP/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;f6f5&quot;,&quot;linea&quot;:[&quot;e5e6&quot;,&quot;f7f6&quot;,&quot;b2f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e5 chiudeva la diagonale all’alfiere in b2. Avanzando dà uno scacco di scoperta. Il pedone nero si interpone in f6, ma l’alfiere lo cattura con un nuovo scacco.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess GbE7X"
    },
    {
     "l": 2,
     "s": "39…&nbsp;e4+ 40.&nbsp;Rxe4 Axc3 41.&nbsp;d7 Af6",
     "tito": "Il pedone apre e il re insegue",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6k1/3P1b1p/1p2p1p1/1P6/2B3P1/6KP/8 w - -&quot;,&quot;prima&quot;:&quot;g2f3&quot;,&quot;linea&quot;:[&quot;e5e4&quot;,&quot;f3e4&quot;,&quot;f6c3&quot;,&quot;d6d7&quot;,&quot;c3f6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-10&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta dà scacco e apre la diagonale f6–c3, dove l’alfiere bianco è indifeso. Il Bianco prende il pedone con il re e perde l’alfiere. Poi il Nero torna in f6 e ferma il pedone d in d8.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess wCllE"
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 1,
     "s": "Qualunque cattura nera in g2 che dà matto.",
     "tito": "Il pedone inchiodato a modo suo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r4rk1/8/ppbPp1qp/2p2P2/2Pb4/P1N5/1PR1B1PP/2QR3K b - - 0 4&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g6g2&quot;,&quot;c6g2&quot;],&quot;si&quot;:&quot;Ecco perché il pedone in e4 non poteva muoversi.&quot;,&quot;altro&quot;:&quot;Segui la diagonale dell’alfiere in c6 fino in fondo.&quot;,&quot;id&quot;:&quot;sc21-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e4 copriva g2. Spostandosi in f5 lascia passare l’alfiere in c6, che sostiene la donna. Il re non ha case perché l’alfiere in d4 controlla g1.",
     "t": "Nella posizione del paragrafo il Bianco ha catturato in f5. Dai matto in una mossa."
    },
    {
     "l": 2,
     "s": "1…&nbsp;e4 2.&nbsp;fxe4 Ad4+",
     "tito": "Un pedone per entrare in gioco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/5pb1/ppbPp1qp/2p1p3/2P5/P1N2P2/1PR1B1PP/2QR2K1 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;e5e4&quot;,&quot;f3e4&quot;,&quot;g7d4&quot;],&quot;si&quot;:&quot;Aprire una linea con uno scacco vuol dire non perdere tempo.&quot;,&quot;altro&quot;:&quot;Quale pedone nero chiude la diagonale che parte da g7?&quot;,&quot;id&quot;:&quot;sc21-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e5 non era debole né attaccato, era d’intralcio. Avanzando libera la diagonale dell’alfiere in g7, che arriva al centro con scacco e quindi senza perdere tempo.",
     "t": "Tocca al Nero. Offri il pedone che chiude l’alfiere in g7, poi porta l’alfiere al centro con guadagno di tempo."
    },
    {
     "l": 2,
     "s": "31…&nbsp;c4+ 32.&nbsp;Db6 Ac5+ 33.&nbsp;Rh1 Axb6",
     "tito": "Una porta verso il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/q3k1pp/p2bP1r1/P1pB4/2Q2p2/5P1P/1P4P1/3R2K1 w - -&quot;,&quot;prima&quot;:&quot;c4b3&quot;,&quot;linea&quot;:[&quot;c5c4&quot;,&quot;b3b6&quot;,&quot;d6c5&quot;,&quot;g1h1&quot;,&quot;c5b6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in c5 chiudeva la diagonale a7–g1. Avanzando attacca la donna in b3 e scopre lo scacco. La donna bianca può soltanto interporsi in b6, e l’alfiere in c5 dà scacco in attesa di catturarla.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess pJJ1f"
    },
    {
     "l": 3,
     "s": "37…&nbsp;f3 38.&nbsp;Dxf3 e4 39.&nbsp;Dxe4 Ae5+ 40.&nbsp;Tg3 Axg3+",
     "tito": "Due pedoni per una diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6rk/p5qp/1p3b2/4p3/4Qp2/2P4R/PP3P1K/4R3 w - -&quot;,&quot;prima&quot;:&quot;e1h1&quot;,&quot;linea&quot;:[&quot;f4f3&quot;,&quot;e4f3&quot;,&quot;e5e4&quot;,&quot;f3e4&quot;,&quot;f6e5&quot;,&quot;h3g3&quot;,&quot;e5g3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero sacrifica due pedoni per liberare la diagonale b8–h2. Con f3 minaccia matto in g2 e libera f4, con e4 libera e5. Poi l’alfiere dà scacco e la torre in g3 è perduta.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess ahJs3"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Si può sacrificare un pedone per dare attività a un alfiere.&quot;,1,&quot;È un sacrificio temporaneo quando il materiale si riprende poco dopo.&quot;],[&quot;Ogni diagonale aperta vale un pedone.&quot;,0,&quot;Dipende da che cosa si trova in fondo alla diagonale.&quot;],[&quot;Uno scacco lungo la linea appena aperta fa guadagnare tempo.&quot;,1,&quot;L’avversario deve rispondere subito.&quot;],[&quot;La rottura si può fare solo quando è il pedone avversario a chiudere la linea.&quot;,0,&quot;Qui il Nero ha spinto il proprio pedone in e5.&quot;]],&quot;id&quot;:&quot;sc21-15&quot;}\"></div>",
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
     "s": "b5",
     "tito": "La casa di passaggio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/8/5B2 w - -&quot;,&quot;sol&quot;:[&quot;b5&quot;],&quot;si&quot;:&quot;Su una scacchiera vuota un alfiere raggiunge ogni casa del suo colore in due mosse al massimo.&quot;,&quot;aiuto&quot;:&quot;Traccia le diagonali che passano per a4 e quella che va da f1 ad a6.&quot;,&quot;id&quot;:&quot;sc21-16&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere esce da f1 lungo la diagonale f1–a6. La casa a4 si trova sulla diagonale a4–e8. Le due linee si incontrano in b5.",
     "t": "L’alfiere deve andare da f1 in a4 in due mosse. Tocca la casa in cui deve fermarsi."
    },
    {
     "l": 1,
     "s": "1.&nbsp;Ae2 Rh8 2.&nbsp;Ac4",
     "tito": "La manovra completa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;r5k1/1p1qbrp1/p2p1n1p/2p1p3/P3P3/2N2BP1/1PPQ1PP1/R4RK1 w - -&quot;,&quot;mosse&quot;:[&quot;f3e2&quot;,&quot;g8h8&quot;,&quot;e2c4&quot;],&quot;si&quot;:&quot;L’alfiere ora attacca la torre in f7.&quot;,&quot;id&quot;:&quot;sc21-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Da f3 non si può arrivare in c4 con una mossa. La casa e2 è sulla diagonale f1–a6, che passa per c4.",
     "t": "Gioca il cambio di diagonale: 1. Ae2 Rh8 2. Ac4."
    },
    {
     "l": 2,
     "s": "e5",
     "tito": "Perché la diagonale resta chiusa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r5k1/1p1qbrp1/p2p1n1p/2p1p3/P3P3/2N2BP1/1PPQ1PP1/R4RK1 w - -&quot;,&quot;sol&quot;:[&quot;e5&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;e4&quot;],&quot;fr&quot;:[[&quot;f3&quot;,&quot;e2&quot;],[&quot;e2&quot;,&quot;c4&quot;]]},&quot;si&quot;:&quot;L’ostacolo non si può spostare, quindi si sposta l’alfiere, passando per e2.&quot;,&quot;per&quot;:{&quot;d6&quot;:&quot;Questo pedone difende e5, ma non è lui a fermare e4.&quot;,&quot;c5&quot;:&quot;Il pedone in c5 controlla d4, che non è sulla strada del pedone in e4.&quot;},&quot;aiuto&quot;:&quot;Un pedone avanza in linea retta. Che cosa c’è davanti a e4?&quot;,&quot;id&quot;:&quot;sc21-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone nero in e5 sta davanti a quello bianco in e4 e gli impedisce di avanzare. Finché resta lì l’alfiere in f3 è chiuso, e conviene spostarlo su un’altra diagonale.",
     "t": "L’alfiere in f3 è chiuso dal proprio pedone in e4. Tocca il pedone nero che impedisce a quel pedone di avanzare."
    },
    {
     "l": 1,
     "s": "16.&nbsp;Ag5 Dxg5 17.&nbsp;Dxg5",
     "tito": "Una casa per l’alfiere, nessuna per la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb1r1k1/pp3ppp/2pb4/3p4/3P2Pq/2N1B2P/PPPQNPR1/2K4R b - -&quot;,&quot;prima&quot;:&quot;b8d7&quot;,&quot;linea&quot;:[&quot;e3g5&quot;,&quot;h4g5&quot;,&quot;d2g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-19&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere passa sulla diagonale c1–h6 protetto dalla donna in d2. La donna nera in h4 non ha case sicure e deve cedersi per l’alfiere.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess 0nOAY"
    },
    {
     "l": 2,
     "s": "18…&nbsp;Ab5 19.&nbsp;Dxb5 axb5",
     "tito": "Spostarsi per far passare la torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q2k1/bp1brpp1/p4n1p/3pN3/5B2/1Q1BP2P/PP3PP1/2R2RK1 w - -&quot;,&quot;prima&quot;:&quot;b3b7&quot;,&quot;linea&quot;:[&quot;d7b5&quot;,&quot;b7b5&quot;,&quot;a6b5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-20&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere lascia la settima traversa, dove la torre in e7 attacca la donna, e da b5 le chiude la colonna. La donna può solo sacrificarsi per l’alfiere.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess M32py"
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 2,
     "s": "d6, d7, e7, f5",
     "tito": "Dove può andare il re?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/4k3/8/2B5/2B5/8/4K3 b - -&quot;,&quot;gira&quot;:0,&quot;sol&quot;:[&quot;d6&quot;,&quot;d7&quot;,&quot;e7&quot;,&quot;f5&quot;],&quot;si&quot;:&quot;I due alfieri gli hanno tolto quattro case, due chiare e due scure.&quot;,&quot;aiuto&quot;:&quot;Segui le diagonali dei due alfieri. Quella che dà scacco continua oltre il re.&quot;,&quot;id&quot;:&quot;sc21-21&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in c4 controlla d5 ed e6 e continua verso f7. L’alfiere in c3 controlla e5 e f6.",
     "t": "Il re nero è sotto scacco. Tocca tutte le case in cui può andare."
    },
    {
     "l": 1,
     "s": "g1, il re bianco",
     "tito": "Che cosa non dice il conto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;6k1/pp3ppp/2n2n2/8/8/2B2B2/PP3PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;g1&quot;],&quot;dopo&quot;:{&quot;g&quot;:[&quot;c3&quot;,&quot;f3&quot;]},&quot;si&quot;:&quot;Il Bianco ha la coppia degli alfieri, e con pochi pedoni al centro le sue diagonali sono aperte.&quot;,&quot;per&quot;:{&quot;g8&quot;:&quot;I punti sono pari, ma i due cavalli hanno il raggio corto. Guarda quante case vedono invece i due alfieri.&quot;},&quot;aiuto&quot;:&quot;Tocca uno dei due re.&quot;,&quot;id&quot;:&quot;sc21-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Sei punti di pezzi leggeri e cinque pedoni per parte. La tabella però non vede la collaborazione fra i due alfieri.",
     "t": "Il materiale è pari. Tocca il re di chi sta meglio."
    },
    {
     "l": 1,
     "s": "33.&nbsp;Ac4 Dxc4 34.&nbsp;bxc4",
     "tito": "Una donna e un re in fila",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/7p/3B2p1/p2P1p2/1p1q4/1P3PK1/P3B1PP/8 b - -&quot;,&quot;prima&quot;:&quot;d4d5&quot;,&quot;linea&quot;:[&quot;e2c4&quot;,&quot;d5c4&quot;,&quot;b3c4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-23&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere inchioda la donna al re ed è protetto dal pedone b3. La donna può solo catturarlo.",
     "t": "Il Nero ha centralizzato la donna. Approfittane.",
     "tag": "Lichess 9wbE0"
    },
    {
     "l": 2,
     "s": "35.&nbsp;Af8#",
     "tito": "Al centro della scacchiera",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;R7/3rk3/2p2p1B/4p2p/1pB1b2P/6PK/1Pn2P2/8 b - -&quot;,&quot;prima&quot;:&quot;c2e1&quot;,&quot;linea&quot;:[&quot;h6f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-24&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in f8, protetto dalla torre, dà scacco e controlla d6. L’alfiere in c4 toglie e6 e f7, la torre l’ottava traversa.",
     "t": "Il re nero è uscito in e7. Dai matto in una mossa.",
     "tag": "Lichess JWgFM"
    },
    {
     "l": 2,
     "s": "30.&nbsp;Ad5+ Ae6 31.&nbsp;Axe6#",
     "tito": "Un’interposizione inutile",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/p6p/3Q2p1/4b3/6b1/P5P1/1B2n1BP/5R1K b - -&quot;,&quot;prima&quot;:&quot;e5d6&quot;,&quot;linea&quot;:[&quot;g2d5&quot;,&quot;g4e6&quot;,&quot;d5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-25&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in d5 dà scacco, quello in b2 controlla h8 e g7, la torre f7 e f8. Il Nero può solo mettere l’alfiere in e6, dove viene catturato con matto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess HRh3H"
    },
    {
     "l": 1,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La coppia degli alfieri vale di più nelle posizioni aperte.&quot;,1,&quot;Più diagonali libere ci sono, più i due alfieri lavorano.&quot;],[&quot;Insieme i due alfieri possono raggiungere tutte le case.&quot;,1,&quot;Uno le chiare, l’altro le scure.&quot;],[&quot;La coppia degli alfieri garantisce la vittoria.&quot;,0,&quot;È un vantaggio medio di circa mezzo pedone, da trasformare in altro.&quot;],[&quot;Due alfieri dello stesso giocatore si muovono sullo stesso colore.&quot;,0,&quot;Ce n’è uno per colore, salvo rarissime promozioni.&quot;]],&quot;id&quot;:&quot;sc21-26&quot;}\"></div>",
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
     "s": "d6",
     "tito": "Il punto di partenza",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1b1k2r/pp3ppp/2n1pn2/2b5/2N2B2/P4N2/1P2PPPP/R3KB1R w KQkq - 0 11&quot;,&quot;sol&quot;:[&quot;d6&quot;],&quot;si&quot;:&quot;Da quella casa nasce il cambio che dà la coppia ad Alekhine.&quot;,&quot;aiuto&quot;:&quot;Cerca una casa della sesta traversa che nessun pedone nero può controllare.&quot;,&quot;id&quot;:&quot;sc21-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone c e il pedone d neri non ci sono più, e quello in e6 è già passato oltre.",
     "t": "Tocca la casa debole nel campo nero in cui il cavallo bianco vuole entrare."
    },
    {
     "l": 1,
     "s": "g8 e c8",
     "tito": "La minaccia in e7",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2r1n1k1/pp1n1pp1/4b2p/PP1Np3/1B2P3/3B1P2/3K2PP/R7 w - - 0 30&quot;,&quot;sol&quot;:[&quot;c8&quot;,&quot;g8&quot;],&quot;si&quot;:&quot;È una forchetta, come quelle del capitolo 13. Per questo il Nero ha dovuto cambiare in d5.&quot;,&quot;aiuto&quot;:&quot;Conta i salti di cavallo che partono da e7.&quot;,&quot;id&quot;:&quot;sc21-28&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in e7 attaccherebbe insieme il re e la torre.",
     "t": "Il Bianco può giocare il cavallo in e7 con scacco. Tocca i due pezzi neri che verrebbero attaccati."
    },
    {
     "l": 2,
     "s": "33.&nbsp;Rc4",
     "tito": "Un pedone avvelenato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3rn1k1/pp3ppp/8/PPnPpB2/1B6/2K2P2/6PP/R7 b - - 4 32&quot;,&quot;prima&quot;:&quot;d8d5&quot;,&quot;sol&quot;:[&quot;c3c4&quot;],&quot;si&quot;:&quot;Un doppio attacco del re, possibile perché non ci sono più le donne.&quot;,&quot;no&quot;:{&quot;b4c5&quot;:&quot;Dopo la ripresa della torre in c5 con scacco il vantaggio svanisce.&quot;},&quot;altro&quot;:&quot;Quale pezzo bianco può attaccare insieme la torre e il cavallo?&quot;,&quot;id&quot;:&quot;sc21-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re attacca la torre in d5 e il cavallo in c5. L’alfiere in b4 guarda anch’esso il cavallo. Il Nero può salvare un pezzo solo.",
     "t": "Il Nero prende il pedone in d5. Punisci la cattura con una mossa tranquilla."
    },
    {
     "l": 2,
     "s": "36…&nbsp;Txd7 37.&nbsp;Ta8+ Ce8 38.&nbsp;Txe8#",
     "tito": "L’ultima combinazione",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/3B1ppp/1P1n4/2pPp3/8/2K2P2/6PP/R7 b - - 2 36&quot;,&quot;prima&quot;:&quot;d8d7&quot;,&quot;linea&quot;:[&quot;a1a8&quot;,&quot;d6e8&quot;,&quot;a8e8&quot;],&quot;si&quot;:&quot;Il matto del corridoio, che conosciamo dal capitolo 2.&quot;,&quot;id&quot;:&quot;sc21-30&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in d7 ha lasciato l’ottava traversa. I pedoni in f7, g7 e h7 chiudono il re, e il cavallo può soltanto ritardare il matto.",
     "t": "Il Nero ha catturato l’alfiere in d7. Dai matto in due mosse."
    },
    {
     "l": 2,
     "s": "25.&nbsp;Thc1",
     "tito": "Il cambio giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2rr2k1/pp1b1ppp/1n3n2/BP2p3/P3P3/3BNP2/3K2PP/R6R w - - 0 25&quot;,&quot;sol&quot;:[&quot;h1c1&quot;],&quot;si&quot;:&quot;La torre in a1 resta a guardia di a4, l’altra si oppone a quella nera in c8.&quot;,&quot;no&quot;:{&quot;a1c1&quot;:&quot;Anche questa torre offre il cambio, ma lascia senza difesa il pedone in a4, attaccato dal cavallo in b6.&quot;},&quot;altro&quot;:&quot;Quale colonna occupa la torre nera in c8? Portaci una torre.&quot;,&quot;id&quot;:&quot;sc21-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Con due alfieri contro alfiere e cavallo il Bianco ha i pezzi leggeri migliori. Le torri sono pezzi accessori, e meno ce ne sono più si vede la differenza.",
     "t": "Il Bianco ha la coppia degli alfieri e vuole cambiare i pezzi accessori. Offri il cambio delle torri senza togliere la difesa al pedone in a4."
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 1,
     "s": "b5, d5, f5, h5",
     "tito": "Il muro bianco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/3b1k2/1b6/p1p1p1p1/P1P1P1P1/1P3PK1/8/8 w - - 0 3&quot;,&quot;sol&quot;:[&quot;b5&quot;,&quot;d5&quot;,&quot;f5&quot;,&quot;h5&quot;],&quot;si&quot;:&quot;Sono tutte le case libere della traversa. Il re nero non può passare.&quot;,&quot;aiuto&quot;:&quot;Guarda le case controllate dai pedoni bianchi della quarta traversa.&quot;,&quot;id&quot;:&quot;sc21-32&quot;}\"></div>",
     "nr": 1,
     "sv": "I pedoni in a4 e c4 controllano b5, quelli in c4 ed e4 controllano d5, quelli in e4 e g4 controllano f5. La casa h5 è controllata da g4.",
     "t": "Tocca le quattro case vuote della quinta traversa in cui il re nero non può entrare."
    },
    {
     "l": 2,
     "s": "d7",
     "tito": "Un alfiere lavora, l’altro no",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;8/3b1k2/1b6/p1p1p1p1/P1P1P1P1/1P3PK1/8/8 w - - 0 3&quot;,&quot;sol&quot;:[&quot;d7&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;d7&quot;,&quot;a4&quot;],[&quot;d7&quot;,&quot;g4&quot;]],&quot;r&quot;:[&quot;b6&quot;]},&quot;si&quot;:&quot;È quello campochiaro. L’altro gira a vuoto, ed è il limite di un alfiere solo.&quot;,&quot;per&quot;:{&quot;b6&quot;:&quot;Questo alfiere percorre le case scure. Di che colore sono le case dei pedoni bianchi?&quot;},&quot;aiuto&quot;:&quot;Tocca uno dei due alfieri neri.&quot;,&quot;id&quot;:&quot;sc21-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Tutti i pedoni bianchi stanno su case chiare. L’alfiere in b6 si muove sulle case scure e non ne attaccherà mai uno, quello in d7 li può attaccare ma li trova difesi.",
     "t": "Tocca l’alfiere nero che può ancora attaccare i pedoni bianchi."
    },
    {
     "l": 2,
     "s": "4.&nbsp;fxg4",
     "tito": "Il prossimo sacrificio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/3b1k2/1b6/p1p1p1p1/P1P1P1P1/1P3P2/6K1/8 b - - 1 3&quot;,&quot;prima&quot;:&quot;d7g4&quot;,&quot;sol&quot;:[&quot;f3g4&quot;],&quot;si&quot;:&quot;Il muro è di nuovo completo.&quot;,&quot;altro&quot;:&quot;Quale pedone può prendere il posto di quello catturato?&quot;,&quot;id&quot;:&quot;sc21-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone f riprende e occupa g4, quindi f5 e h5 restano controllate. Al Nero rimane un alfiere che non può attaccare nulla.",
     "t": "Il Nero prova a sfondare catturando in g4. Come si mantiene chiuso il muro?"
    },
    {
     "l": 2,
     "s": "Un cavallo in d5",
     "tito": "Un tappo sulla diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;pezzo&quot;:&quot;wN&quot;,&quot;fen&quot;:&quot;5rk1/pb3ppp/1p1b4/2p1p3/2P5/3P2P1/PP2NP1P/5RK1 w - -&quot;,&quot;sol&quot;:[&quot;d5&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;b7&quot;],&quot;fr&quot;:[[&quot;c4&quot;,&quot;d5&quot;]]},&quot;si&quot;:&quot;È una casa forte, e per di più toglie all’alfiere la sua diagonale. Chi gioca contro la coppia cerca proprio questo.&quot;,&quot;no&quot;:{&quot;e4&quot;:&quot;Il pedone in d3 lo difende, ma il Nero può scacciarlo con la spinta in f5.&quot;,&quot;f3&quot;:&quot;Nessun pedone lo difende, e l’alfiere ha già molte case libere.&quot;,&quot;c6&quot;:&quot;Qui l’alfiere lo cattura subito.&quot;},&quot;altro&quot;:&quot;La diagonale va da b7 a h1. Cerca la casa difesa da un pedone bianco che i pedoni neri non possono più attaccare.&quot;,&quot;id&quot;:&quot;sc21-35&quot;}\"></div>",
     "nr": 1,
     "sv": "In d5 il cavallo è difeso dal pedone in c4, e nessun pedone nero può più scacciarlo, perché quelli in c5 ed e5 sono già passati oltre. L’alfiere in b7 si trova la strada sbarrata.",
     "t": "Il Nero ha la coppia degli alfieri e il Bianco vuole chiudere le linee. Metti il secondo cavallo bianco sulla diagonale dell’alfiere in b7, in una casa difesa da un pedone bianco e da cui nessun pedone nero possa scacciarlo."
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 1,
     "s": "f3",
     "tito": "Una spinta a doppio taglio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r2qkb1r/pb1n1ppp/4pn2/2p1P3/Np1P4/3B1N2/PP3PPP/R1BQK2R b KQkq - 0 11&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f3&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;b7&quot;,&quot;f3&quot;]],&quot;g&quot;:[&quot;a6&quot;,&quot;c6&quot;,&quot;c8&quot;,&quot;d5&quot;,&quot;e4&quot;,&quot;f3&quot;]},&quot;si&quot;:&quot;L’alfiere in b7 resterà su quella diagonale fino all’ultima mossa.&quot;,&quot;per&quot;:{&quot;g2&quot;:&quot;Su quella diagonale c’è anche g2, ma prima l’alfiere incontra un altro pezzo.&quot;,&quot;e5&quot;:&quot;Il pedone in e5 non è sulla diagonale dell’alfiere. Ne è appena uscito.&quot;},&quot;aiuto&quot;:&quot;Segui la diagonale che parte da b7 e fermati al primo pezzo.&quot;,&quot;id&quot;:&quot;sc21-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e4 fermava l’alfiere in b7. Avanzando in e5 gli ha liberato la diagonale fino al cavallo in f3.",
     "t": "Il Bianco ha appena spinto il pedone da e4 in e5. Tocca il pezzo bianco che l’alfiere in b7 ora attacca."
    },
    {
     "l": 2,
     "s": "36…&nbsp;Aa6",
     "tito": "Il colpo finale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/1b3pp1/4p2p/p3P3/1p3P2/1PbB3P/P5P1/qQ2BK2 b - - 6 36&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b7a6&quot;],&quot;si&quot;:&quot;Un’inchiodatura lungo la diagonale a6–f1.&quot;,&quot;altro&quot;:&quot;L’alfiere in b7 può cambiare diagonale.&quot;,&quot;id&quot;:&quot;sc21-37&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere inchioda quello in d3 al re e lo attacca. La donna in b1 non può più contare sulla sua protezione.",
     "t": "Tocca a Larsen. Trova la mossa che costrinse Uhlmann ad abbandonare."
    },
    {
     "l": 2,
     "s": "36…&nbsp;Aa6 37.&nbsp;Axc3 Dxb1+",
     "tito": "La donna senza guardia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/5pp1/b3p2p/p3P3/1p3P2/1PbB3P/P5P1/qQ2BK2 w - - 7 37&quot;,&quot;prima&quot;:&quot;e1c3&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;a1b1&quot;],&quot;si&quot;:&quot;È un difensore finto, come quelli del capitolo 10.&quot;,&quot;altro&quot;:&quot;Chi difende davvero la donna in b1?&quot;,&quot;id&quot;:&quot;sc21-38&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in d3 sembra difendere b1, ma è inchiodato al re e non può riprendere.",
     "t": "Il Bianco ha risposto catturando in c3. Guadagna la donna."
    },
    {
     "l": 2,
     "s": "36…&nbsp;Aa6 37.&nbsp;Dxa1 Axd3+ 38.&nbsp;Rg1 Axa1",
     "tito": "Prima lo scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/5pp1/b3p2p/p3P3/1p3P2/1PbB3P/P5P1/qQ2BK2 w - - 7 37&quot;,&quot;prima&quot;:&quot;b1a1&quot;,&quot;linea&quot;:[&quot;a6d3&quot;,&quot;f1g1&quot;,&quot;c3a1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Alla fine il Nero ha un alfiere in più.&quot;,&quot;altro&quot;:&quot;Cerca una cattura con scacco prima di riprendere.&quot;,&quot;id&quot;:&quot;sc21-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Catturando in d3 con scacco il Nero guadagna un alfiere. Subito dopo riprende la donna in a1.",
     "t": "Questa volta il Bianco ha catturato la donna. Rispondi in due mosse."
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 2,
     "s": "17…&nbsp;Axf3+",
     "tito": "Attraverso la torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r3k/4qp1p/p4p2/3b1P2/3b4/2Q2RP1/P6P/5BNK w - - 5 17&quot;,&quot;prima&quot;:&quot;c3d4&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d5f3&quot;],&quot;si&quot;:&quot;Uno scacco di scoperta al contrario. Lo scacco lo dà l’alfiere che si muove, e la linea aperta colpisce la donna.&quot;,&quot;altro&quot;:&quot;Che cosa c’è fra la torre in d8 e la donna in d4?&quot;,&quot;id&quot;:&quot;sc21-40&quot;}\"></div>",
     "nr": 1,
     "sv": "La cattura dà scacco al re in h1 e libera la colonna d. Alla mossa seguente la torre in d8 prende la donna.",
     "t": "Il Bianco ha preso l’alfiere in d4 con la donna. Trova la risposta."
    },
    {
     "l": 2,
     "s": "11…&nbsp;Te1",
     "tito": "Una torre che si sposta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4r2k/4qp1p/p4p2/2b2P2/2p5/1P1brRP1/P2Q2BP/3R2NK b - - 0 11&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e3e1&quot;],&quot;si&quot;:&quot;Le torri usano la colonna, gli alfieri le diagonali. Ora il cavallo in g1 è in pericolo.&quot;,&quot;altro&quot;:&quot;Quale pezzo nero sta fra l’alfiere in c5 e la casa g1?&quot;,&quot;id&quot;:&quot;sc21-41&quot;}\"></div>",
     "nr": 1,
     "sv": "In e3 la torre chiudeva la diagonale al proprio alfiere. Entrando in e1 la libera fino a g1, dove il cavallo resta attaccato dalla torre e dall’alfiere.",
     "t": "Il Bianco ha appena spinto il pedone in b3. Porta la torre avanzata sulla prima traversa e apri la diagonale all’alfiere in c5."
    },
    {
     "l": 2,
     "s": "15…&nbsp;Ad5",
     "tito": "La casa chiave",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r3k/4qp1p/p4p2/2b2P2/2b5/5RP1/P1Q4P/5BNK b - - 2 15&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c4d5&quot;],&quot;si&quot;:&quot;Era proprio la casa che Botvinnik preparava cambiando le torri.&quot;,&quot;no&quot;:{&quot;c4f1&quot;:&quot;Cambiare gli alfieri libera il Bianco da quasi tutti i problemi.&quot;},&quot;altro&quot;:&quot;Quale diagonale porta al re in h1?&quot;,&quot;id&quot;:&quot;sc21-42&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in c4 è attaccato. In d5 si salva, inchioda la torre in f3 al re e resta protetto dalla torre in d8.",
     "t": "La donna bianca attacca l’alfiere in c4. Trova la casa migliore per l’alfiere."
    },
    {
     "l": 2,
     "s": "36.&nbsp;Ag6+ Rg8 37.&nbsp;Te8#",
     "tito": "Dalla settima traversa all’ottava",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5kp1/1n3p1p/1p2b2P/p2pB1P1/3P1P2/PPr5/2B1R1K1 b - -&quot;,&quot;prima&quot;:&quot;e5g3&quot;,&quot;linea&quot;:[&quot;e4g6&quot;,&quot;f7g8&quot;,&quot;e1e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-43&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in g6 dà scacco e controlla f7. L’alfiere in d4 copre la fuga dalla parte di f6. Il re va in g8 e la torre dà matto sull’ottava traversa.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess uXzDt"
    },
    {
     "l": 3,
     "s": "19.&nbsp;Ac5+ Re6 20.&nbsp;Ad7#",
     "tito": "Il re inseguito",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4b1r/p3kpp1/3p2b1/qB2Q1Pp/4P2P/4B3/PPP2P2/2KR3R b - -&quot;,&quot;prima&quot;:&quot;d6e5&quot;,&quot;linea&quot;:[&quot;e3c5&quot;,&quot;e7e6&quot;,&quot;b5d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Il primo alfiere spinge il re in e6. Il secondo dà matto da d7, protetto dalla torre in d1. Il pedone in e4 controlla d5 e f5.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess wVQD9"
    },
    {
     "l": 3,
     "s": "44…&nbsp;Ag2+ 45.&nbsp;Re1 Af2#",
     "tito": "Due alfieri e una torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;b5k1/b1r2pp1/7p/4N3/1BB2P2/PP4PP/2r5/3R2K1 w - -&quot;,&quot;prima&quot;:&quot;g1f1&quot;,&quot;linea&quot;:[&quot;a8g2&quot;,&quot;f1e1&quot;,&quot;a7f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-45&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in g2, protetto dalla torre, costringe il re in e1. L’altro alfiere dà matto da f2, protetto anch’esso dalla torre lungo la seconda traversa.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess w5ZZm"
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 1,
     "s": "b8 e c7",
     "tito": "Le uscite sul lato di donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2kr2nr/pp1n1ppp/2p1p3/8/1P1P1B2/2N2Q1P/1PPKBPP1/7q w - -&quot;,&quot;sol&quot;:[&quot;b8&quot;,&quot;c7&quot;],&quot;si&quot;:&quot;Sono le case che l’altro alfiere non potrebbe controllare, perché sono scure.&quot;,&quot;aiuto&quot;:&quot;Le case accanto a c8 sono b8, b7, c7, d7 e d8. Quali sono vuote?&quot;,&quot;id&quot;:&quot;sc21-46&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in f4 le controlla entrambe lungo la diagonale h2–b8. Anche la casa b7 si libererà, ma la controllerà l’alfiere in a6.",
     "t": "Tocca le due case vuote accanto al re nero che sono controllate dall’alfiere in f4."
    },
    {
     "l": 1,
     "s": "18.&nbsp;Aa6#",
     "tito": "Il più semplice",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr1b1r/pp1n1qp1/2Q1p1p1/6Pp/3P1B1P/2PBP3/PP6/2KR3R b - -&quot;,&quot;prima&quot;:&quot;b7c6&quot;,&quot;linea&quot;:[&quot;d3a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone b non c’è più, quindi la donna non deve sacrificarsi. L’alfiere dà scacco da a6 e quello in f4 controlla b8 e c7.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess DuTpn"
    },
    {
     "l": 1,
     "s": "14…&nbsp;Aa3#",
     "tito": "Dal lato del Nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr1b1r/ppp2p1p/5p2/3p1b2/8/1PP1P2P/P2N1PP1/2KR1B1R w - -&quot;,&quot;prima&quot;:&quot;g2g4&quot;,&quot;linea&quot;:[&quot;f8a3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-48&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in f5 controlla c2 e b1. Quello in f8 arriva in a3 e controlla b2. Il cavallo in d2 e la torre in d1 chiudono il resto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess wXUDQ"
    },
    {
     "l": 2,
     "s": "18.&nbsp;Dxc6+ bxc6 19.&nbsp;Aa6#",
     "tito": "Il sacrificio in c6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr2n1/pp1n1pp1/2p1p1p1/8/3P1B2/2P2Q2/PP3PP1/2KR1B1q b - -&quot;,&quot;prima&quot;:&quot;h1h7&quot;,&quot;linea&quot;:[&quot;f3c6&quot;,&quot;b7c6&quot;,&quot;f1a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-49&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura con scacco e il pedone b deve riprendere. L’alfiere va in a6 direttamente da f1.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess Vw1Bo"
    },
    {
     "l": 2,
     "s": "17…&nbsp;Txc3+ 18.&nbsp;bxc3 Aa3#",
     "tito": "Anche la torre può farlo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/ppp2ppp/5P2/2b2b2/8/2Pr2B1/PP1N1P1P/2KR3R w - -&quot;,&quot;prima&quot;:&quot;f6g7&quot;,&quot;linea&quot;:[&quot;d3c3&quot;,&quot;b2c3&quot;,&quot;c5a3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-50&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in d3 chiudeva la diagonale all’alfiere in f5. Sacrificandosi in c3 la libera e devia il pedone b2. L’alfiere dà matto da a3.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess rK5eD"
    },
    {
     "l": 2,
     "s": "L’alfiere in una casa fra d6 e h2, per esempio f4",
     "tito": "Manca un pezzo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;pezzo&quot;:&quot;wB&quot;,&quot;fen&quot;:&quot;2kr2nr/pp1n1ppp/2p1p3/8/1P1P4/2N2Q1P/1PPKBPP1/7q w - -&quot;,&quot;sol&quot;:[&quot;h2&quot;,&quot;g3&quot;,&quot;f4&quot;,&quot;e5&quot;,&quot;d6&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;b8&quot;,&quot;c7&quot;],&quot;fr&quot;:[[&quot;f3&quot;,&quot;c6&quot;],[&quot;e2&quot;,&quot;a6&quot;]]},&quot;si&quot;:&quot;L’alfiere controlla b8 e c7. Il matto di Boden è un lavoro di coppia.&quot;,&quot;no&quot;:{&quot;a5&quot;:&quot;Da qui controlla c7, ma il re può scappare in b8.&quot;,&quot;c7&quot;:&quot;Accanto al re e senza protezione, l’alfiere si può catturare.&quot;},&quot;altro&quot;:&quot;Dopo lo scacco in a6 il re cerca b8 e c7. L’alfiere deve controllarle tutte e due.&quot;,&quot;id&quot;:&quot;sc21-51&quot;}\"></div>",
     "nr": 1,
     "sv": "Senza un alfiere sulla diagonale h2–b8 il re risponde allo scacco in a6 andando in b8 oppure in c7. Da qualunque casa di quella diagonale l’alfiere gli toglie tutte e due le uscite.",
     "t": "Il Bianco vuole sacrificare la donna in c6 e dare matto in a6 con l’alfiere in e2, ma gli manca un pezzo. Metti l’alfiere camposcuro in una casa da cui rende possibile il matto."
    }
   ]
  }
 ],
 "p11": [
  {
   "es": [
    {
     "l": 1,
     "s": "a6",
     "tito": "Una torre in regalo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;2kr2nr/pp1n1ppp/2p1p3/8/1P1P1B2/2N2Q1P/1PP1BPP1/q3K2R w K - 0 2&quot;,&quot;sol&quot;:[&quot;a6&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;e2&quot;,&quot;a6&quot;]],&quot;r&quot;:[&quot;a1&quot;]},&quot;si&quot;:&quot;È la casa da cui l’alfiere darà matto.&quot;,&quot;per&quot;:{&quot;c7&quot;:&quot;Da a5 la donna guardava anche c7, ma il matto non si dà da lì.&quot;,&quot;c6&quot;:&quot;In c6 si sacrificherà la donna bianca. Il matto arriva da un’altra casa.&quot;,&quot;a5&quot;:&quot;È la casa che la donna ha lasciato. Quale casa vicina controllava da lì?&quot;},&quot;aiuto&quot;:&quot;Pensa alla casa in cui arriva l’alfiere campochiaro alla fine dello schema.&quot;,&quot;id&quot;:&quot;sc21-52&quot;}\"></div>",
     "nr": 1,
     "sv": "In a5 la donna nera controllava a6. In a1 è lontana, e l’alfiere in e2 può preparare il matto.",
     "t": "Il Nero ha portato la donna da a5 in a1 per prendere una torre. Tocca la casa, decisiva per il matto di Boden, che la donna non difende più."
    },
    {
     "l": 2,
     "s": "3.&nbsp;Dxc6+ bxc6 4.&nbsp;Aa6#",
     "tito": "Raccogliere i frutti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr2nr/pp1n1ppp/2p1p3/8/1P1P1B2/2N2Q1P/1PPKBPP1/q6R b - - 1 2&quot;,&quot;prima&quot;:&quot;a1h1&quot;,&quot;linea&quot;:[&quot;f3c6&quot;,&quot;b7c6&quot;,&quot;e2a6&quot;],&quot;si&quot;:&quot;Tre pezzi sacrificati, due alfieri rimasti, partita vinta.&quot;,&quot;id&quot;:&quot;sc21-53&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera è nell’angolo e non può difendere né c6 né a6.",
     "t": "Il Nero ha preso anche la seconda torre. Dai matto in due mosse."
    },
    {
     "l": 1,
     "s": "4.&nbsp;Aa6#",
     "tito": "Se riprende il pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2kr2r1/p2b1p2/1pp1q1p1/2Q1B3/4PP2/6N1/PPP1B1Pn/2K1R3 b - - 0 3&quot;,&quot;prima&quot;:&quot;b6c5&quot;,&quot;sol&quot;:[&quot;e2a6&quot;],&quot;si&quot;:&quot;Lo schema è completo.&quot;,&quot;altro&quot;:&quot;Quale diagonale si è liberata del suo difensore?&quot;,&quot;id&quot;:&quot;sc21-54&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c5 non c’è più e il pedone b ha lasciato la sua colonna. Dalla casa e5 l’altro alfiere controlla b8 e c7.",
     "t": "Il Nero ha accettato la donna in c5. Dai matto."
    },
    {
     "l": 2,
     "s": "16.&nbsp;Dxc6+ bxc6 17.&nbsp;Aa6#",
     "tito": "La torre al posto del cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k2b1r/pp3ppp/2p2n2/7q/4pBb1/2Q2N1P/PPP1BPP1/2KR4 b - -&quot;,&quot;prima&quot;:&quot;g4f3&quot;,&quot;linea&quot;:[&quot;c3c6&quot;,&quot;b7c6&quot;,&quot;e2a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-55&quot;}\"></div>",
     "nr": 1,
     "sv": "In d7 e in d8 non ci sono pezzi neri, ma la torre in d1 controlla tutta la colonna. Lo schema funziona lo stesso.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess pWFY5"
    },
    {
     "l": 3,
     "s": "21.&nbsp;Dxc6+ Dxc6 22.&nbsp;Txc6+ bxc6 23.&nbsp;Axa6#",
     "tito": "Una catena di sacrifici",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr3r/1p1n1p2/p1p4p/3q4/1P1Pn1b1/5N2/P1Q1BPPB/2R2RK1 b - -&quot;,&quot;prima&quot;:&quot;h8g8&quot;,&quot;linea&quot;:[&quot;c2c6&quot;,&quot;d5c6&quot;,&quot;c1c6&quot;,&quot;b7c6&quot;,&quot;e2a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-56&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera difende c6, quindi bisogna catturare due volte. Prima la donna attira quella nera, poi la torre attira il pedone b7. L’alfiere cattura in a6 con matto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess fL9gg"
    },
    {
     "l": 3,
     "s": "14…&nbsp;Cxa2+ 15.&nbsp;Axa2 Dxc3+ 16.&nbsp;bxc3 Aa3#",
     "tito": "Aprire anche la seconda diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/ppq1bppp/4p1b1/3p4/1n1P4/2P2N1P/PP1NQPP1/1BKR3R w kq -&quot;,&quot;prima&quot;:&quot;f3e5&quot;,&quot;linea&quot;:[&quot;b4a2&quot;,&quot;b1a2&quot;,&quot;c7c3&quot;,&quot;b2c3&quot;,&quot;e7a3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc21-57&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in b4 chiudeva all’alfiere la strada per a3. Si sacrifica in a2 con scacco e libera la linea. Poi la donna devia il pedone b2 e l’alfiere dà matto.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess uNa6U"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc21.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Nove posizioni giocate su Lichess. In ognuna è un alfiere a decidere. Prima di muovere segui le diagonali fino in fondo.",
    "es": [
     {
      "l": 1,
      "s": "16.&nbsp;Aa6#",
      "tito": "La casa a6",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr2nr/p2p2pp/1p6/1B1p4/5B2/8/PPP2PPP/2K4R w - -&quot;,&quot;linea&quot;:[&quot;b5a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto. Nella soluzione trovi la spiegazione.&quot;,&quot;id&quot;:&quot;sc21-58&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone b è in b6 e la diagonale a6–c8 è libera. L’alfiere in f4 controlla b8 e c7, quello in a6 controlla b7. Le case d7 e d8 sono occupate da un pedone e da una torre neri.",
      "t": "Tocca al Bianco. Matto in una mossa.",
      "tag": "Lichess SGDAK"
     },
     {
      "l": 1,
      "s": "33.&nbsp;Af6#",
      "tito": "Nell’angolo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7k/4n2p/3rB3/2pPp1B1/4P3/P2b2P1/8/6K1 w - -&quot;,&quot;linea&quot;:[&quot;g5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto. Nella soluzione trovi la spiegazione.&quot;,&quot;id&quot;:&quot;sc21-59&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere dà scacco lungo la diagonale maggiore e controlla g7. L’altro controlla g8, e in più chiude la sesta traversa alla torre in d6, che non può catturare in f6.",
      "t": "Tocca al Bianco. Matto in una mossa.",
      "tag": "Lichess 5SplI"
     },
     {
      "l": 1,
      "s": "16…&nbsp;Axa3#",
      "tito": "Una cattura che non finisce il conto",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/pp2bpp1/2p2pb1/3n3p/2PP2PP/P4P1B/P2BQ3/2KR2NR b - -&quot;,&quot;linea&quot;:[&quot;e7a3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Esatto. Nella soluzione trovi la spiegazione.&quot;,&quot;id&quot;:&quot;sc21-60&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone b2 ha lasciato il suo posto per catturare. L’alfiere riprende in a3 con scacco e controlla b2, l’altro da g6 controlla c2 e b1. La torre e l’alfiere bianchi occupano d1 e d2.",
      "t": "Tocca al Nero. Il Bianco ha appena preso la donna in a3. Matto in una mossa.",
      "tag": "Lichess MqzGT"
     },
     {
      "l": 2,
      "s": "30…&nbsp;Ac6+ 31.&nbsp;Td5 Axd5#",
      "tito": "Una torre in mezzo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7k/1p1b2pp/p2P4/2p5/5B2/1PP3P1/P4b1P/3R3K b - -&quot;,&quot;linea&quot;:[&quot;d7c6&quot;,&quot;d1d5&quot;,&quot;c6d5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Esatto. Nella soluzione trovi la spiegazione.&quot;,&quot;id&quot;:&quot;sc21-61&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere in c6 dà scacco e controlla g2, quello in f2 controlla g1. Il Bianco può soltanto interporre la torre, che viene catturata con matto.",
      "t": "Tocca al Nero. Matto in due mosse.",
      "tag": "Lichess uYDtA"
     },
     {
      "l": 2,
      "s": "17.&nbsp;Dxc6+ bxc6 18.&nbsp;Aa6#",
      "tito": "Lo schema di Boden",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr3r/pp1n1pp1/2p1pn1p/8/3q1B2/1P1B1Q1P/P1P2PP1/2R2RK1 w - -&quot;,&quot;linea&quot;:[&quot;f3c6&quot;,&quot;b7c6&quot;,&quot;d3a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto. Nella soluzione trovi la spiegazione.&quot;,&quot;id&quot;:&quot;sc21-62&quot;}\"></div>",
      "nr": 1,
      "sv": "Gli alfieri sono in f4 e in d3, il cavallo e la torre neri in d7 e d8. Il sacrificio della donna in c6 devia il pedone b7, e l’alfiere dà matto da a6.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess 4gCql"
     },
     {
      "l": 2,
      "s": "22…&nbsp;Aa3+ 23.&nbsp;Rb1 Db2#",
      "tito": "L’alfiere accompagna la donna",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2rk1/4bppp/p3p3/3P2P1/P4P1P/1PqBQ3/2P5/2KR3R b - -&quot;,&quot;linea&quot;:[&quot;e7a3&quot;,&quot;c1b1&quot;,&quot;c3b2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Esatto. Nella soluzione trovi la spiegazione.&quot;,&quot;id&quot;:&quot;sc21-63&quot;}\"></div>",
      "nr": 1,
      "sv": "Lo scacco in a3 costringe il re in b1, perché la donna in c3 controlla b2 e d2. Poi la donna entra in b2 protetta dall’alfiere, e il pedone in c2 chiude l’ultima via.",
      "t": "Tocca al Nero. Matto in due mosse.",
      "tag": "Lichess Dx0mb"
     },
     {
      "l": 3,
      "s": "13.&nbsp;Aa3+ Rc7 14.&nbsp;Axe7",
      "tito": "Il re davanti alla donna",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b3nr/pp1pq1pp/2pk4/5Q2/4PP2/2P5/P1P3PP/R1B1K2R w KQ -&quot;,&quot;linea&quot;:[&quot;c1a3&quot;,&quot;d6c7&quot;,&quot;a3e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Esatto. Nella soluzione trovi la spiegazione.&quot;,&quot;id&quot;:&quot;sc21-64&quot;}\"></div>",
      "nr": 1,
      "sv": "È un’infilata lungo la diagonale a3–f8. Se il re si sposta, l’alfiere cattura in e7. Interporre il pedone in c5 non aiuta, perché la donna bianca lo cattura con scacco.",
      "t": "Tocca al Bianco. Il re nero è in d6 e la donna in e7. Guadagna la donna.",
      "tag": "Lichess rHhdE"
     },
     {
      "l": 3,
      "s": "12…&nbsp;Ag4 13.&nbsp;Dxg4 Cxg4",
      "tito": "La donna in gabbia",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/pp2qppp/3p3n/2p1p1NQ/2B1PB1P/2PP4/PP3PP1/R3K2R b KQ -&quot;,&quot;linea&quot;:[&quot;c8g4&quot;,&quot;h5g4&quot;,&quot;h6g4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Esatto. Nella soluzione trovi la spiegazione.&quot;,&quot;id&quot;:&quot;sc21-65&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere in g4, protetto dal cavallo, attacca la donna e le chiude la ritirata lungo la diagonale. I pedoni e i pezzi neri controllano le altre case. Il Bianco può solo darla per l’alfiere.",
      "t": "Tocca al Nero. La donna bianca in h5 si è spinta troppo avanti. Guadagnala.",
      "tag": "Lichess 6hDtG"
     },
     {
      "l": 3,
      "s": "37…&nbsp;Af4+ 38.&nbsp;Rh5 Axh6",
      "tito": "Attraverso il re",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r2/p3k3/1p1p3R/3Bb1K1/2P5/1P6/P7/8 b - -&quot;,&quot;linea&quot;:[&quot;e5f4&quot;,&quot;g5h5&quot;,&quot;f4h6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Esatto. Nella soluzione trovi la spiegazione.&quot;,&quot;id&quot;:&quot;sc21-66&quot;}\"></div>",
      "nr": 1,
      "sv": "Lo scacco in f4 colpisce il re in g5 e, dietro di lui, la torre in h6. Il re deve lasciare la diagonale e la torre cade.",
      "t": "Tocca al Nero. Guadagna la torre in h6.",
      "tag": "Lichess vvyD9"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: due alfieri",
  "gruppi": [
   {
    "istr": "Dal più facile al più difficile. In quasi tutti i problemi lavorano insieme i due alfieri. Quando ne muovi uno, chiediti che cosa controlla l’altro.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k1nQ/p4p1p/2p1b3/8/4P3/1q6/PP1PNbPP/R1BK1B1R w q -&quot;,&quot;prima&quot;:&quot;a2b3&quot;,&quot;linea&quot;:[&quot;e6b3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Le diagonali dei due alfieri si incrociano davanti al re. È il matto di Boden.&quot;,&quot;id&quot;:&quot;li-KhYsN&quot;,&quot;tit&quot;:&quot;Lichess KhYsN · difficoltà 567&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2R1k/pp5p/6p1/8/8/1Bb2P1b/PB3P1P/6K1 b - -&quot;,&quot;prima&quot;:&quot;c8f8&quot;,&quot;linea&quot;:[&quot;b2c3&quot;,&quot;f8f6&quot;,&quot;c3f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un alfiere dà scacco, l’altro toglie le case di fuga su una diagonale vicina.&quot;,&quot;id&quot;:&quot;li-lLrYh&quot;,&quot;tit&quot;:&quot;Lichess lLrYh · difficoltà 680&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr1b1r/3b1ppp/p3p3/2pP4/5B2/4P3/PP1K1PPP/R4B1R b - -&quot;,&quot;prima&quot;:&quot;e6d5&quot;,&quot;linea&quot;:[&quot;f1a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Le diagonali dei due alfieri si incrociano davanti al re. È il matto di Boden.&quot;,&quot;id&quot;:&quot;li-D9cYX&quot;,&quot;tit&quot;:&quot;Lichess D9cYX · difficoltà 681&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3kr3/ppN2ppp/5b2/8/5B2/3B4/PPn1b1PP/R5KR w - -&quot;,&quot;prima&quot;:&quot;d3c2&quot;,&quot;linea&quot;:[&quot;f6d4&quot;,&quot;f4e3&quot;,&quot;d4e3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Un alfiere dà scacco, l’altro toglie le case di fuga su una diagonale vicina.&quot;,&quot;id&quot;:&quot;li-Tccxw&quot;,&quot;tit&quot;:&quot;Lichess Tccxw · difficoltà 794&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkb1r/ppp2ppp/2n1pn2/8/2PP4/5BP1/P3PP1P/RNBQK2R b KQkq -&quot;,&quot;prima&quot;:&quot;d8d4&quot;,&quot;linea&quot;:[&quot;f3c6&quot;,&quot;b7c6&quot;,&quot;d1d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La linea lunga di un alfiere ha deciso, con l’aiuto dell’altro.&quot;,&quot;id&quot;:&quot;li-5NVX8&quot;,&quot;tit&quot;:&quot;Lichess 5NVX8 · difficoltà 850&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/3nbNpp/1p3n2/1p1p4/2P3b1/4P3/PB3PPP/R3KB1R w KQ -&quot;,&quot;prima&quot;:&quot;f7e5&quot;,&quot;linea&quot;:[&quot;e7b4&quot;,&quot;b2c3&quot;,&quot;b4c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Le diagonali dei due alfieri si incrociano davanti al re. È il matto di Boden.&quot;,&quot;id&quot;:&quot;li-Mi2k4&quot;,&quot;tit&quot;:&quot;Lichess Mi2k4 · difficoltà 872&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3kb1r/pppn2pp/8/5pB1/3Pp3/2P5/PP2BPPP/R4RK1 b kq -&quot;,&quot;prima&quot;:&quot;h7h6&quot;,&quot;linea&quot;:[&quot;e2h5&quot;,&quot;g7g6&quot;,&quot;h5g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un alfiere dà scacco, l’altro toglie le case di fuga su una diagonale vicina.&quot;,&quot;id&quot;:&quot;li-1LUTW&quot;,&quot;tit&quot;:&quot;Lichess 1LUTW · difficoltà 921&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/p1p3pp/5p2/1B3n2/3p2P1/1P2b3/PBP4P/RN2R2K w - -&quot;,&quot;prima&quot;:&quot;g4f5&quot;,&quot;linea&quot;:[&quot;c8b7&quot;,&quot;b5c6&quot;,&quot;b7c6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Un alfiere dà scacco, l’altro toglie le case di fuga su una diagonale vicina.&quot;,&quot;id&quot;:&quot;li-MS2cf&quot;,&quot;tit&quot;:&quot;Lichess MS2cf · difficoltà 1010&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kq3r/pp1n1ppp/2p1pn2/2b5/5B2/2N2Q1P/PPP1BPP1/5RK1 b - -&quot;,&quot;prima&quot;:&quot;h8e8&quot;,&quot;linea&quot;:[&quot;f3c6&quot;,&quot;b7c6&quot;,&quot;e2a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un sacrificio apre la diagonale e i due alfieri danno il matto di Boden.&quot;,&quot;id&quot;:&quot;li-pI6Og&quot;,&quot;tit&quot;:&quot;Lichess pI6Og · difficoltà 1043&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1q3r/ppk3pp/3b1B2/2p5/3pP1b1/3P1QP1/PPP2PBP/RN2K2R b KQ -&quot;,&quot;prima&quot;:&quot;g4f3&quot;,&quot;linea&quot;:[&quot;f6d8&quot;,&quot;h8d8&quot;,&quot;g2f3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La linea lunga di un alfiere ha deciso, con l’aiuto dell’altro.&quot;,&quot;id&quot;:&quot;li-bkbpB&quot;,&quot;tit&quot;:&quot;Lichess bkbpB · difficoltà 1061&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3kb1r/pp1nq1pp/2p1pp2/8/2BP1BP1/5Q2/PPP4P/R4RK1 b kq -&quot;,&quot;prima&quot;:&quot;e8c8&quot;,&quot;linea&quot;:[&quot;f3c6&quot;,&quot;b7c6&quot;,&quot;c4a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un sacrificio apre la diagonale e i due alfieri danno il matto di Boden.&quot;,&quot;id&quot;:&quot;li-HAiqV&quot;,&quot;tit&quot;:&quot;Lichess HAiqV · difficoltà 1162&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1kr4/pp1n1b1p/2pR1np1/8/4PB2/2P2P2/P1P1B1PP/1K5R b - -&quot;,&quot;prima&quot;:&quot;f6h5&quot;,&quot;linea&quot;:[&quot;d6c6&quot;,&quot;b7c6&quot;,&quot;e2a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un sacrificio apre la diagonale e i due alfieri danno il matto di Boden.&quot;,&quot;id&quot;:&quot;li-W2HVV&quot;,&quot;tit&quot;:&quot;Lichess W2HVV · difficoltà 1226&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkb1r/pppnp1p1/5n1p/3p1QBb/3P4/2NB1N2/PPP3PP/R3K2R b KQkq -&quot;,&quot;prima&quot;:&quot;g7g6&quot;,&quot;linea&quot;:[&quot;f5g6&quot;,&quot;h5g6&quot;,&quot;d3g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un alfiere dà scacco, l’altro toglie le case di fuga su una diagonale vicina.&quot;,&quot;id&quot;:&quot;li-jvrHy&quot;,&quot;tit&quot;:&quot;Lichess jvrHy · difficoltà 1248&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1r2/1p1b1kpQ/p1p1pbBp/3p4/2PP4/1P2P3/PB4PP/RN4K1 b - -&quot;,&quot;prima&quot;:&quot;f7e7&quot;,&quot;linea&quot;:[&quot;b2a3&quot;,&quot;c6c5&quot;,&quot;a3c5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Le diagonali dei due alfieri si incrociano davanti al re. È il matto di Boden.&quot;,&quot;id&quot;:&quot;li-QPyFw&quot;,&quot;tit&quot;:&quot;Lichess QPyFw · difficoltà 1282&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qk2r/1b3ppp/p1n1pP2/1pb5/5B2/P1pB1N2/1PP2PPP/R2Q1RK1 b kq -&quot;,&quot;prima&quot;:&quot;d8f6&quot;,&quot;linea&quot;:[&quot;f4g5&quot;,&quot;c3b2&quot;,&quot;g5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La linea lunga di un alfiere ha deciso, con l’aiuto dell’altro.&quot;,&quot;id&quot;:&quot;li-3TJWi&quot;,&quot;tit&quot;:&quot;Lichess 3TJWi · difficoltà 1282&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k1rr3/ppp2p2/2nb1q2/8/Q5p1/2PbPNP1/PP1N1PB1/2KRR3 w - -&quot;,&quot;prima&quot;:&quot;a4g4&quot;,&quot;linea&quot;:[&quot;f6c3&quot;,&quot;b2c3&quot;,&quot;d6a3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Un sacrificio apre la diagonale e i due alfieri danno il matto di Boden.&quot;,&quot;id&quot;:&quot;li-qLJC3&quot;,&quot;tit&quot;:&quot;Lichess qLJC3 · difficoltà 1398&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn2r1k1/pp3ppp/1qpbbp2/8/2PP4/1B2BN1P/PP3PP1/R2QK2R b KQ -&quot;,&quot;prima&quot;:&quot;e6c4&quot;,&quot;linea&quot;:[&quot;b3c4&quot;,&quot;b6b4&quot;,&quot;f3d2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La linea lunga di un alfiere ha deciso, con l’aiuto dell’altro.&quot;,&quot;id&quot;:&quot;li-2buXN&quot;,&quot;tit&quot;:&quot;Lichess 2buXN · difficoltà 1465&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1kb1r/pp1n1ppp/1qp1p3/6B1/3PQ3/3B1N2/PPP2PPP/R3K2R b KQkq -&quot;,&quot;prima&quot;:&quot;h7h6&quot;,&quot;linea&quot;:[&quot;e4e6&quot;,&quot;f7e6&quot;,&quot;d3g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un alfiere dà scacco, l’altro toglie le case di fuga su una diagonale vicina.&quot;,&quot;id&quot;:&quot;li-rxnHi&quot;,&quot;tit&quot;:&quot;Lichess rxnHi · difficoltà 1495&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1qkb1r/ppp1pppp/3p4/8/2BP2b1/2P2N2/P1P2PPP/R1BQK2R b KQkq -&quot;,&quot;prima&quot;:&quot;g7g6&quot;,&quot;linea&quot;:[&quot;c4f7&quot;,&quot;e8f7&quot;,&quot;f3g5&quot;,&quot;f7g8&quot;,&quot;d1g4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La linea lunga di un alfiere ha deciso, con l’aiuto dell’altro.&quot;,&quot;id&quot;:&quot;li-xu73v&quot;,&quot;tit&quot;:&quot;Lichess xu73v · difficoltà 1699&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr3r/pp1np2p/1qp2bp1/8/3P1B2/5Q2/PPP3PP/2K1RB1R b - -&quot;,&quot;prima&quot;:&quot;b6d4&quot;,&quot;linea&quot;:[&quot;f3c6&quot;,&quot;b7c6&quot;,&quot;f1a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un sacrificio apre la diagonale e i due alfieri danno il matto di Boden.&quot;,&quot;id&quot;:&quot;li-QsXEl&quot;,&quot;tit&quot;:&quot;Lichess QsXEl · difficoltà 1871&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Segui le diagonali dei due alfieri fino al re avversario.&quot;},&quot;id&quot;:&quot;sc21-67&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
