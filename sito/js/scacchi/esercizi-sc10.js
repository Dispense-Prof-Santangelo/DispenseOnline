/* SCACCHI, CAPITOLO 10 — testi originali. File generato da SCACCHI/generatori/cap10.py: non modificare a mano. */
LIBRO.capitoli.sc10.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "c6 ed e7",
     "tito": "Chi è inchiodato?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4k3/4np2/2b3r1/7B/B7/8/7K/4R3 b - -&quot;,&quot;sol&quot;:[&quot;c6&quot;,&quot;e7&quot;],&quot;si&quot;:&quot;In g6 la torre è libera, perché dietro di lei c’è ancora il pedone in f7.&quot;,&quot;aiuto&quot;:&quot;Parti dal re nero e segui le linee. Deve esserci un solo pezzo nero in mezzo.&quot;,&quot;id&quot;:&quot;sc10-1&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in a4 arriva fino al re passando per c6, la torre in e1 passando per e7. Fra l’alfiere in h5 e il re ci sono invece due pezzi neri, la torre in g6 e il pedone in f7, quindi nessuno dei due è inchiodato.",
     "t": "Tocca tutti i pezzi neri inchiodati al re."
    },
    {
     "l": 1,
     "s": "1.&nbsp;Cxe5",
     "tito": "Difeso davvero?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2qk2r/ppp1bppp/2n1bn2/1B2p3/8/2NP1N2/PPP2PPP/R1BQ1RK1 w kq -&quot;,&quot;sol&quot;:[&quot;f3e5&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;b5&quot;,&quot;e8&quot;,1]],&quot;r&quot;:[&quot;c6&quot;]},&quot;si&quot;:&quot;Il cavallo in c6 difende il pedone solo in apparenza.&quot;,&quot;no&quot;:{&quot;b5c6&quot;:&quot;Anche il cambio in c6 è una buona mossa, ma qui si chiede di catturare subito il pedone in e5.&quot;},&quot;altro&quot;:&quot;Guarda la diagonale dell’alfiere in b5 fino in fondo, poi il pedone in e5.&quot;,&quot;id&quot;:&quot;sc10-2&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in b5 inchioda il cavallo in c6 al re in e8, perché la casa d7 è vuota. Il cavallo in c6 non può riprendere in e5 e il pedone è guadagnato.",
     "t": "Il pedone in e5 sembra difeso dal cavallo in c6. Approfitta dell’inchiodatura e catturalo."
    },
    {
     "l": 2,
     "s": "Il cavallo in e7",
     "tito": "Il pezzo immobile",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;4k2r/pp2npp1/6bp/8/8/2N2B2/PP3PPP/4R1K1 b k -&quot;,&quot;sol&quot;:[&quot;e7&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;e1&quot;,&quot;e8&quot;,1]]},&quot;si&quot;:&quot;È inchiodato in modo assoluto, e un cavallo inchiodato al re non può mai muoversi.&quot;,&quot;per&quot;:{&quot;e8&quot;:&quot;Il re può muoversi, e può anche arroccare, perché non è sotto scacco.&quot;,&quot;h8&quot;:&quot;La torre può muoversi lungo l’ottava traversa e verso h7.&quot;,&quot;g6&quot;:&quot;L’alfiere ha la diagonale verso b1 libera.&quot;},&quot;aiuto&quot;:&quot;Cerca un pezzo nero che, spostandosi, scoprirebbe il suo re.&quot;,&quot;id&quot;:&quot;sc10-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in e7 si trova fra la torre in e1 e il re in e8. Qualunque sua mossa scoprirebbe il re, quindi le regole la vietano.",
     "t": "Tocca al Nero. Uno dei suoi pezzi non ha nessuna mossa permessa dalle regole. Toccalo."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;In un’inchiodatura assoluta il bersaglio è il re.&quot;,1,&quot;Per questo lasciare la linea è vietato.&quot;],[&quot;Un cavallo inchiodato al re può muoversi se cattura qualcosa.&quot;,0,&quot;Anche una cattura lascerebbe il re sotto scacco.&quot;],[&quot;I tre pezzi di un’inchiodatura si trovano sulla stessa linea.&quot;,1,&quot;Una colonna, una traversa o una diagonale.&quot;],[&quot;Se fra chi inchioda e il re ci sono due pezzi neri, sono inchiodati tutti e due.&quot;,0,&quot;Se se ne muove uno, l’altro copre ancora il re.&quot;]],&quot;id&quot;:&quot;sc10-4&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    },
    {
     "l": 2,
     "s": "34.&nbsp;Tf8#",
     "tito": "Il cavallo non arriva",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;b3k3/3n1pr1/1q1BQ1p1/1B1pP1P1/3P4/8/1P5P/5RK1 b - -&quot;,&quot;prima&quot;:&quot;f7e6&quot;,&quot;linea&quot;:[&quot;f1f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in d7 è inchiodato e non può catturare.&quot;,&quot;id&quot;:&quot;sc10-5&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre dà scacco in f8, protetta dall’alfiere in d6. Il cavallo in d7 controllerebbe quella casa, ma l’alfiere in b5 lo inchioda al re. La torre controlla d8, l’alfiere in d6 controlla e7.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess SztN3"
    }
   ]
  }
 ],
 "p2": [
  {
   "es": [
    {
     "l": 1,
     "s": "Il cavallo in f6",
     "tito": "Vietato o sconsigliato?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r1bqkb1r/ppp2ppp/2np1n2/1B2p1B1/4P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -&quot;,&quot;sol&quot;:[&quot;f6&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;b5&quot;,&quot;e8&quot;,1],[&quot;g5&quot;,&quot;d8&quot;,1]]},&quot;si&quot;:&quot;Dietro il cavallo in f6 c’è la donna, non il re. L’inchiodatura è relativa.&quot;,&quot;per&quot;:{&quot;c6&quot;:&quot;Dietro il cavallo in c6 c’è il re. L’inchiodatura è assoluta e muoverlo è vietato.&quot;},&quot;aiuto&quot;:&quot;Tocca uno dei due cavalli neri. Guarda che cosa c’è dietro ciascuno.&quot;,&quot;id&quot;:&quot;sc10-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c6 è inchiodato al re, quindi non può muoversi. Il cavallo in f6 è inchiodato alla donna, quindi può muoversi, anche se di solito il Nero perderebbe la donna.",
     "t": "I due cavalli neri sono inchiodati. Tocca quello che, secondo le regole, può comunque muoversi."
    },
    {
     "l": 2,
     "s": "Axd8",
     "tito": "Quanto costa?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqkb1r/ppp2ppp/2np1n2/1B2p1B1/4P3/3P1N2/PPP2PPP/RN1QK2R b KQkq -&quot;,&quot;prima&quot;:&quot;f6e4&quot;,&quot;sol&quot;:[&quot;g5d8&quot;],&quot;si&quot;:&quot;Un pedone guadagnato, una donna persa, un alfiere ripreso. Il Nero ha perso 6 punti.&quot;,&quot;no&quot;:{&quot;d3e4&quot;:&quot;Guadagni un cavallo, ma dietro il cavallo c’era qualcosa che vale molto di più.&quot;},&quot;altro&quot;:&quot;Che cosa c’era dietro il cavallo in f6, sulla diagonale dell’alfiere?&quot;,&quot;id&quot;:&quot;sc10-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo ha catturato un pedone, +1 per il Nero, poi il Bianco cattura la donna, −10. Il Nero riprenderà l’alfiere con il re, +3. Il conto è 1 − 10 + 3 = −6.",
     "t": "Il Nero cattura in e4 con il cavallo inchiodato. Fagli pagare il prezzo, poi calcola quanti punti ha perso dopo la ripresa del re."
    },
    {
     "l": 2,
     "s": "5.&nbsp;Cxe5 Axd1 6.&nbsp;Axf7+ Re7 7.&nbsp;Cd5#",
     "tito": "Légal ritorna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5&quot;,&quot;linea&quot;:[&quot;f3e5&quot;,&quot;g4d1&quot;,&quot;c4f7&quot;,&quot;e8e7&quot;,&quot;c3d5&quot;],&quot;si&quot;:&quot;Tre pezzi leggeri danno matto e la donna persa non conta più.&quot;,&quot;id&quot;:&quot;sc10-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in f3 è inchiodato alla donna in d1, ma l’inchiodatura è relativa. Se il Nero prende la donna subisce il matto. Se invece riprende con 5… dxe5, il Bianco cattura l’alfiere in g4 e resta con un pedone in più.",
     "t": "Il cavallo in f3 è inchiodato alla donna. Muovilo lo stesso e dai matto."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pezzo inchiodato alla donna non può muoversi per regola.&quot;,0,&quot;La regola protegge soltanto il re.&quot;],[&quot;Un’inchiodatura è relativa anche se il bersaglio è una torre indifesa.&quot;,1,&quot;Basta che muovendo il pezzo si perda materiale.&quot;],[&quot;Muovere un pezzo inchiodato alla donna è sempre un errore.&quot;,0,&quot;Può convenire se si ottiene un matto o un guadagno maggiore.&quot;],[&quot;Un cavallo inchiodato a una torre può dare scacco muovendosi.&quot;,1,&quot;E lo scacco può dare il tempo di salvare la torre.&quot;]],&quot;id&quot;:&quot;sc10-9&quot;}\"></div>",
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
     "s": "d3, d4, d5, d6",
     "tito": "La donna sulla colonna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;3k4/3q4/8/8/8/3R4/8/3K4 b - -&quot;,&quot;sol&quot;:[&quot;d3&quot;,&quot;d4&quot;,&quot;d5&quot;,&quot;d6&quot;],&quot;si&quot;:&quot;Tutte sulla colonna d, compresa la casa della torre.&quot;,&quot;aiuto&quot;:&quot;La donna non può lasciare la colonna d.&quot;,&quot;id&quot;:&quot;sc10-10&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si trova fra la torre in d3 e il re in d8. Può scorrere lungo la colonna d e catturare la torre.",
     "t": "La donna nera è inchiodata al re. Tocca tutte le case in cui può andare."
    },
    {
     "l": 2,
     "s": "b7, c6 oppure d5",
     "tito": "La torre sulla diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;k7/8/8/8/4B3/8/8/6K1 b - -&quot;,&quot;pezzo&quot;:&quot;bR&quot;,&quot;sol&quot;:[&quot;b7&quot;,&quot;c6&quot;,&quot;d5&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;e4&quot;,&quot;a8&quot;,1]]},&quot;si&quot;:&quot;Una torre inchiodata in diagonale è completamente ferma. Non ha nessuna mossa.&quot;,&quot;altro&quot;:&quot;La torre deve trovarsi sulla diagonale fra l’alfiere in e4 e il re in a8.&quot;,&quot;id&quot;:&quot;sc10-11&quot;}\"></div>",
     "nr": 1,
     "sv": "In ognuna di queste case la torre si trova fra l’alfiere e il re, sulla diagonale e4–a8. Si muove solo in verticale e in orizzontale, quindi ogni sua mossa lascerebbe la diagonale ed è vietata.",
     "t": "L’alfiere dà scacco al re nero. Metti la torre nera in una casa in cui para lo scacco e resta inchiodata."
    },
    {
     "l": 2,
     "s": "Te7, Te6, Te4, Te3, Te2, Txe1+",
     "tito": "Una torre contro una torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;4k3/8/8/4r3/8/8/8/4R1K1 b - -&quot;,&quot;sol&quot;:[&quot;e5e7&quot;,&quot;e5e6&quot;,&quot;e5e4&quot;,&quot;e5e3&quot;,&quot;e5e2&quot;,&quot;e5e1&quot;],&quot;si&quot;:&quot;Resta sempre sulla linea dell’inchiodatura.&quot;,&quot;altro&quot;:&quot;Questa è una mossa del re. Muovi soltanto la torre.&quot;,&quot;id&quot;:&quot;sc10-12&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre può scorrere sulla colonna e, da e7 fino alla cattura in e1.",
     "t": "La torre nera in e5 è inchiodata al re. Gioca tutte le sue mosse possibili."
    },
    {
     "l": 2,
     "s": "1… Dxe1#",
     "tito": "Chi ha inchiodato chi?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;4k3/ppp2ppp/4q3/8/8/8/PPP2PPP/4R1K1 b - -&quot;,&quot;sol&quot;:[&quot;e6e1&quot;],&quot;si&quot;:&quot;Matto. Un pezzo che si muove come chi lo inchioda può catturarlo.&quot;,&quot;altro&quot;:&quot;È una mossa regolare, ma c’è molto di meglio.&quot;,&quot;id&quot;:&quot;sc10-13&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si muove lungo le colonne come la torre, quindi può catturarla. In più il re bianco è chiuso dai suoi pedoni.",
     "t": "Il Bianco ha appena inchiodato la donna in e6 con la torre, senza proteggerla. Rispondi."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone può essere inchiodato.&quot;,1,&quot;E può costare molto, se si trova davanti al re.&quot;],[&quot;Un cavallo può inchiodare una torre al re.&quot;,0,&quot;Il cavallo non agisce lungo le linee.&quot;],[&quot;Un alfiere inchiodato da una torre può catturarla.&quot;,0,&quot;L’alfiere si muove in diagonale, la torre lo attacca in verticale o in orizzontale.&quot;],[&quot;Una donna inchiodata al re può sempre scorrere lungo la linea, se c’è spazio.&quot;,1,&quot;La donna si muove in tutte le direzioni.&quot;]],&quot;id&quot;:&quot;sc10-14&quot;}\"></div>",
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
     "s": "5… Ad7 oppure 5… Cd7",
     "tito": "Quale mossa libera il cavallo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bqkb1r/ppp2ppp/2np1n2/1B2p3/4P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq - 0 5&quot;,&quot;sol&quot;:[&quot;c8d7&quot;,&quot;f6d7&quot;],&quot;dopo&quot;:{&quot;v&quot;:[&quot;d7&quot;],&quot;fr&quot;:[[&quot;b5&quot;,&quot;e8&quot;,1]]},&quot;si&quot;:&quot;Fra il cavallo in c6 e il re ora c’è un pezzo difeso. Il cavallo può muoversi.&quot;,&quot;no&quot;:{&quot;d8d7&quot;:&quot;Ora dietro il cavallo c’è la donna, e l’inchiodatura è diventata relativa. Serve un pezzo che valga meno.&quot;,&quot;e8e7&quot;:&quot;Il re lascia la diagonale, ma perde l’arrocco e resta esposto al centro.&quot;,&quot;a7a6&quot;:&quot;Il pedone attacca l’alfiere, ma per ora il cavallo resta inchiodato.&quot;,&quot;f8e7&quot;:&quot;Prepara l’arrocco, ma per ora il cavallo resta inchiodato.&quot;},&quot;altro&quot;:&quot;Con questa mossa il re resta sulla diagonale e dietro il cavallo non c’è ancora nessuno.&quot;,&quot;id&quot;:&quot;sc10-15&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in d7 si mette fra il cavallo e il re e sviluppa un pezzo, perciò è la scelta più naturale. Anche l’altro cavallo può andare in d7. Con la donna in d7, invece, il cavallo resterebbe inchiodato a lei.",
     "t": "Tocca al Nero. Togli subito l’inchiodatura al cavallo in c6 mettendo dietro di lui un pezzo leggero difeso."
    },
    {
     "l": 2,
     "s": "12…&nbsp;0-0-0+ 13.&nbsp;Re2 Cxe5",
     "tito": "Una mossa del re, due vantaggi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3kb1r/pp2pppp/2n3b1/1B6/6P1/2P2N1P/PP3P2/R1BK3R w kq -&quot;,&quot;prima&quot;:&quot;f3e5&quot;,&quot;linea&quot;:[&quot;e8c8&quot;,&quot;d1e2&quot;,&quot;c6e5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’arrocco ha spostato il bersaglio e ha dato scacco.&quot;,&quot;id&quot;:&quot;sc10-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c6 è inchiodato e attaccato due volte. Con l’arrocco lungo il re lascia la diagonale e la torre arriva in d8 dando scacco al re in d1. Il Bianco deve occuparsi dello scacco e il cavallo, ormai libero, cattura in e5.",
     "t": "Il tuo cavallo in c6 è inchiodato e attaccato due volte. Liberalo nel modo migliore.",
     "tag": "Lichess PTLem"
    },
    {
     "l": 2,
     "s": "13.&nbsp;0-0-0+ Rc7 14.&nbsp;Axc5",
     "tito": "Tocca al Bianco liberarsi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bk3r/pp4pp/2n2p2/2b5/8/2P1BN2/P4PPP/R3KB1R b KQ -&quot;,&quot;prima&quot;:&quot;h8e8&quot;,&quot;linea&quot;:[&quot;e1c1&quot;,&quot;d8c7&quot;,&quot;e3c5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere in e3 non è più inchiodato e cattura.&quot;,&quot;id&quot;:&quot;sc10-17&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in e3 è inchiodato dalla torre in e8 ed è attaccato dall’alfiere in c5. L’arrocco lungo toglie il re dalla colonna e, con lo scacco della torre in d1. Dopo la risposta del re l’alfiere, libero, cattura in c5.",
     "t": "Il tuo alfiere in e3 è inchiodato al re. Trova la mossa che lo libera guadagnando tempo.",
     "tag": "Lichess Me4dx"
    },
    {
     "l": 3,
     "s": "6. Te1",
     "tito": "Dalla padella alla brace",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQ1RK1 b kq - 3 5&quot;,&quot;prima&quot;:&quot;f6e4&quot;,&quot;sol&quot;:[&quot;f1e1&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;f1&quot;,&quot;e1&quot;],[&quot;e1&quot;,&quot;e8&quot;,1]]},&quot;si&quot;:&quot;La colonna e è aperta e porta dritta al re nero.&quot;,&quot;no&quot;:{&quot;c4f7&quot;:&quot;Il re cattura l’alfiere e il cavallo in e4 resta libero.&quot;,&quot;d1e2&quot;:&quot;Anche la donna inchioda il cavallo, ma vale troppo per questo compito. Dopo d5 il cavallo è difeso e una cattura in e4 costerebbe la donna.&quot;},&quot;altro&quot;:&quot;Cerca il pezzo che può occupare la colonna e.&quot;,&quot;id&quot;:&quot;sc10-18&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre va in e1 e inchioda il cavallo al re in e8. Il Nero in questa apertura deve rispondere subito con d5, altrimenti il Bianco attacca ancora il cavallo e lo guadagna.",
     "t": "Il Nero cattura in e4 con il cavallo. Inchiodalo."
    },
    {
     "l": 2,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;L’arrocco può liberare un pezzo inchiodato.&quot;,1,&quot;Sposta il re, che è il bersaglio.&quot;],[&quot;Il pezzo che si mette dietro quello inchiodato dovrebbe essere difeso.&quot;,1,&quot;Altrimenti l’inchiodatura rimane, con un nuovo bersaglio indifeso.&quot;],[&quot;Se il pezzo che inchioda si ritira sulla stessa linea, l’inchiodatura finisce.&quot;,0,&quot;Conta la linea, non la distanza.&quot;],[&quot;Cacciare un alfiere con i pedoni è sempre senza rischi.&quot;,0,&quot;Davanti al re arroccato possono nascere case deboli.&quot;]],&quot;id&quot;:&quot;sc10-19&quot;}\"></div>",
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
     "s": "13.&nbsp;Cxd6#",
     "tito": "Il pedone di guardia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkb1r/3nppp1/3p3p/pNp5/4nP2/P4N2/1PPPQ1PP/R1B1K2R b KQkq -&quot;,&quot;prima&quot;:&quot;e4f6&quot;,&quot;linea&quot;:[&quot;b5d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone in e7 era un difensore finto.&quot;,&quot;id&quot;:&quot;sc10-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo cattura in d6 e dà scacco. Il pedone in e7 non può prenderlo, perché la donna in e2 lo inchioda al re. Il re non ha case, sono tutte occupate dai suoi pezzi.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess A8SB2"
    },
    {
     "l": 1,
     "s": "37.&nbsp;Txe8#",
     "tito": "Una torre senza ritorno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1R5k/p5rp/P5b1/4Bp2/3Pp3/4P2P/2q2PPK/8 b - -&quot;,&quot;prima&quot;:&quot;g6e8&quot;,&quot;linea&quot;:[&quot;b8e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre in g7 è inchiodata e non può coprire lo scacco.&quot;,&quot;id&quot;:&quot;sc10-21&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura l’alfiere in e8 e dà scacco. La torre in g7 dovrebbe tornare in g8 a coprire il re, ma l’alfiere in e5 la inchioda in h8.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess amsW4"
    },
    {
     "l": 2,
     "s": "26.&nbsp;Cd5+ Rd6 27.&nbsp;Cxf6",
     "tito": "Scacco e guadagno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/1p3p1p/p1r1pbp1/8/2P1R3/2N1P3/PPK3PP/8 b - -&quot;,&quot;prima&quot;:&quot;f8e7&quot;,&quot;linea&quot;:[&quot;c3d5&quot;,&quot;e7d6&quot;,&quot;d5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo è entrato in una casa difesa da un pedone inchiodato.&quot;,&quot;id&quot;:&quot;sc10-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e6 è inchiodato dalla torre in e4, quindi il cavallo può entrare in d5 senza essere catturato. Da lì dà scacco e attacca l’alfiere in f6.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess KLwTt"
    },
    {
     "l": 2,
     "s": "1… f5",
     "tito": "L’aggressore più economico",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r3r1k1/ppp2ppp/3b4/8/4N3/3P4/PPP3PP/R3K2R b - -&quot;,&quot;sol&quot;:[&quot;f7f5&quot;],&quot;si&quot;:&quot;Il cavallo non può fuggire e un pedone sta per catturarlo.&quot;,&quot;no&quot;:{&quot;e8e4&quot;:&quot;Il pedone in d3 riprende. Daresti 5 punti per 3.&quot;},&quot;altro&quot;:&quot;Cerca un pedone che possa attaccare il cavallo.&quot;,&quot;id&quot;:&quot;sc10-23&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in e8 inchioda il cavallo in e4, difeso dal pedone in d3. Il pedone in f5 lo attacca. Se il re bianco si sposta, il Nero cattura e guadagna 2 punti dopo la ripresa.",
     "t": "Il cavallo in e4 è inchiodato e difeso dal pedone. Attaccalo con il pezzo giusto."
    },
    {
     "l": 3,
     "s": "e6 è inchiodato dalla torre, c6 dall’alfiere.",
     "tito": "Due pedoni incantati",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1b1k2r/p1q2ppp/2pbp3/1BpQ4/8/8/PPPP1PPP/RNB1R1K1 b kq - 0 2&quot;,&quot;sol&quot;:[&quot;b5&quot;,&quot;e1&quot;],&quot;si&quot;:&quot;Sono i due bracci della croce, che si incontrano sul re in e8.&quot;,&quot;aiuto&quot;:&quot;Segui la diagonale e la colonna che arrivano al re nero.&quot;,&quot;id&quot;:&quot;sc10-24&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in d5 è nella portata di entrambi i pedoni. Il pedone in e6 si trova fra la torre in e1 e il re, il pedone in c6 fra l’alfiere in b5 e il re.",
     "t": "È la posizione di Rossolimo dopo Dxd5. Tocca i due pezzi bianchi che impediscono ai pedoni di catturare la donna."
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "27…&nbsp;Ac5 28.&nbsp;Rg2 Axd4",
     "tito": "Una sola diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4n1k1/2q2ppp/1pPbp3/pB6/P2Q1P2/4P1P1/1B5P/6K1 w - -&quot;,&quot;prima&quot;:&quot;e3e4&quot;,&quot;linea&quot;:[&quot;d6c5&quot;,&quot;g1g2&quot;,&quot;c5d4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna è inchiodata e perduta.&quot;,&quot;id&quot;:&quot;sc10-25&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in c5, protetto dal pedone in b6, inchioda la donna in d4 al re in g1. La donna può al massimo catturare l’alfiere e farsi riprendere.",
     "t": "La donna bianca e il suo re sono sulla stessa diagonale. Approfittane.",
     "tag": "Lichess tIffC"
    },
    {
     "l": 1,
     "s": "22.&nbsp;Af5 Dxf5 23.&nbsp;gxf5",
     "tito": "Il pedone fa da appoggio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k1r1/pp3p2/2b1qn1p/2Pp2p1/3Q2P1/2PBPP2/P6P/3R1RK1 b q -&quot;,&quot;prima&quot;:&quot;e8c8&quot;,&quot;linea&quot;:[&quot;d3f5&quot;,&quot;e6f5&quot;,&quot;g4f5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna nera non può lasciare la diagonale f5–c8.&quot;,&quot;id&quot;:&quot;sc10-26&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in f5, protetto dal pedone in g4, inchioda la donna in e6 al re in c8. Il Nero può solo cambiare la donna con l’alfiere.",
     "t": "Cerca due pezzi neri importanti sulla stessa diagonale.",
     "tag": "Lichess BoMkw"
    },
    {
     "l": 2,
     "s": "16.&nbsp;Te1 Dxe1+ 17.&nbsp;Dxe1+",
     "tito": "La colonna del re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k1r1/ppp1qp1p/2np2p1/8/2P1PP2/8/PP1Q2PP/2KR1B1R b q -&quot;,&quot;prima&quot;:&quot;e7e4&quot;,&quot;linea&quot;:[&quot;d1e1&quot;,&quot;e4e1&quot;,&quot;d2e1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Donna nera e re nero erano sulla stessa colonna aperta.&quot;,&quot;id&quot;:&quot;sc10-27&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in e1, protetta dalla donna in d2, inchioda la donna nera al re in e8. Se cattura, il Bianco riprende e guadagna 5 punti.",
     "t": "La donna nera è entrata al centro della scacchiera. Fagliela pagare.",
     "tag": "Lichess 3jUC3"
    },
    {
     "l": 3,
     "s": "16.&nbsp;Txe6+ Dxe6 17.&nbsp;Te1",
     "tito": "Prima attirare, poi inchiodare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1kb1r/p5pp/2pq4/3p4/8/2B5/PPPQ1PPP/R3R1K1 b kq -&quot;,&quot;prima&quot;:&quot;c8e6&quot;,&quot;linea&quot;:[&quot;e1e6&quot;,&quot;d6e6&quot;,&quot;a1e1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Con il primo sacrificio la donna è arrivata sulla linea giusta.&quot;,&quot;id&quot;:&quot;sc10-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si sacrifica in e6 per portare la donna sulla colonna del re. Poi l’altra torre va in e1 e la inchioda. Il Bianco dà una torre per un alfiere, e guadagna la donna per l’altra torre.",
     "t": "Il pezzo in e6 è un alfiere. Che cosa succederebbe se al suo posto ci fosse la donna?",
     "tag": "Lichess WHVH5"
    },
    {
     "l": 2,
     "s": "2… Txe2",
     "tito": "Perché proprio in g2?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;4r3/1p4pk/2b2p2/7p/3B1P2/7P/4RQq1/7K w - - 0 2&quot;,&quot;prima&quot;:&quot;f2g2&quot;,&quot;sol&quot;:[&quot;e8e2&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;c6&quot;,&quot;h1&quot;,1]]},&quot;si&quot;:&quot;La donna in g2 è inchiodata e non può riprendere in e2. La torre bianca ha perso il suo unico difensore.&quot;,&quot;no&quot;:{&quot;c6g2&quot;:&quot;Riprendi la donna, ma dopo Txg2 il conto è quasi pari. L’alfiere fa di più restando in c6 a inchiodare.&quot;},&quot;altro&quot;:&quot;Quale pezzo bianco era difeso soltanto dalla donna, che ora è inchiodata?&quot;,&quot;id&quot;:&quot;sc10-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Il sacrificio in g2 ha attirato la donna bianca davanti al suo re, dove l’alfiere in c6 la inchioda. La donna non difende più la torre in e2, che cade.",
     "t": "Botvinnik ha sacrificato la donna in g2 e il Bianco riprende con la sua. Raccogli il frutto della combinazione."
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 1,
     "s": "60.&nbsp;Th4 Re5 61.&nbsp;Txe4+",
     "tito": "Tutto sulla quarta traversa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7R/8/8/2k5/4q3/6PK/7P/8 b - -&quot;,&quot;prima&quot;:&quot;c5d4&quot;,&quot;linea&quot;:[&quot;h8h4&quot;,&quot;d4e5&quot;,&quot;h4e4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Donna e re neri erano sulla stessa traversa.&quot;,&quot;id&quot;:&quot;sc10-30&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in h4, protetta dal re e dal pedone in g3, inchioda la donna al re in d4. Il re nero può solo spostarsi, e la torre cattura la donna.",
     "t": "Una torre contro una donna. Con una mossa i ruoli si rovesciano.",
     "tag": "Lichess zzMzM"
    },
    {
     "l": 2,
     "s": "64…&nbsp;Ad1 65.&nbsp;Ra3 Axc2",
     "tito": "L’alfiere e la torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6p1/2R2pkp/8/K4B1P/5nP1/2p1b3/8 w - -&quot;,&quot;prima&quot;:&quot;c6c2&quot;,&quot;linea&quot;:[&quot;e2d1&quot;,&quot;a4a3&quot;,&quot;d1c2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Una torre inchiodata in diagonale è completamente ferma.&quot;,&quot;id&quot;:&quot;sc10-31&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in d1 inchioda la torre in c2 al re in a4. La torre non si muove in diagonale, quindi non può difendersi.",
     "t": "La torre bianca e il re sono sulla stessa diagonale. Inchiodala.",
     "tag": "Lichess 9hA7m"
    },
    {
     "l": 3,
     "s": "33…&nbsp;Ac4 34.&nbsp;Tc1 Th1+ 35.&nbsp;Rg2 Txc1",
     "tito": "Non basta inchiodare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p3R1pp/2k5/3b4/3P4/6P1/7r/4RK2 w - -&quot;,&quot;prima&quot;:&quot;e7e2&quot;,&quot;linea&quot;:[&quot;d5c4&quot;,&quot;e1c1&quot;,&quot;h2h1&quot;,&quot;f1g2&quot;,&quot;h1c1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Alla contro-inchiodatura del Bianco si risponde con uno scacco.&quot;,&quot;id&quot;:&quot;sc10-32&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in c4 inchioda la torre in e2 al re. Il Bianco risponde con Tc1 e inchioda a sua volta l’alfiere al re nero in c6. Lo scacco in h1 costringe però il re a spostarsi e la torre nera cattura in c1.",
     "t": "Inchioda la torre in e2 e preparati a una difesa ingegnosa.",
     "tag": "Lichess S4aRt"
    },
    {
     "l": 3,
     "s": "2. g3",
     "tito": "Un cambio di pezzi, un cambio di destino",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/4pk2/4rpp1/8/2B5/6P1/7K w - - 0 2&quot;,&quot;sol&quot;:[&quot;g2g3&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;c3&quot;,&quot;f6&quot;,1]]},&quot;si&quot;:&quot;La torre non può andarsene. La mossa g3 controlla f4 e lascia al Nero l’obbligo di muovere.&quot;,&quot;no&quot;:{&quot;c3e5&quot;:&quot;Il re riprende subito e i pedoni neri in più vincono la partita.&quot;,&quot;g2g4&quot;:&quot;Il pedone nero in f5 può catturarlo e i pedoni neri avanzano.&quot;},&quot;altro&quot;:&quot;Così il Nero spinge i suoi pedoni e vince. Serve una mossa di pedone che controlli f4.&quot;,&quot;id&quot;:&quot;sc10-33&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in e5 è inchiodata al re e non può catturare l’alfiere in diagonale, come avrebbe fatto invece un alfiere nella stessa casa. Non c’è fretta di prenderla. La mossa g3 controlla f4 e frena i pedoni neri.",
     "t": "Tarrasch ha ottenuto in e5 una torre inchiodata, che non può difendersi. Catturarla subito non basta. Trova la mossa d’attesa, di pedone, che frena i pedoni neri."
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 2,
     "s": "12. Axe7 oppure 12. Dxe7",
     "tito": "Un arrocco che costa caro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk2r/ppp1bp1p/5np1/4Q3/2B1P3/B1P5/P4PPP/RN2K2R b KQkq - 2 11&quot;,&quot;prima&quot;:&quot;e8g8&quot;,&quot;sol&quot;:[&quot;a3e7&quot;,&quot;e5e7&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;a3&quot;,&quot;e7&quot;,1],[&quot;e5&quot;,&quot;e7&quot;,1]]},&quot;si&quot;:&quot;Due attacchi contro una sola difesa.&quot;,&quot;no&quot;:{&quot;e5f6&quot;:&quot;Ora l’alfiere in e7 non è più inchiodato e cattura la tua donna.&quot;},&quot;altro&quot;:&quot;Conta gli attacchi e le difese dell’alfiere in e7.&quot;,&quot;id&quot;:&quot;sc10-34&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in e7 è attaccato due volte, dalla donna in e5 e dall’alfiere in a3, ed è difeso una volta sola, dalla donna in d8. Con Axe7 il Bianco guadagna un pezzo e conserva le donne. Anche Dxe7 guadagna un pezzo, dopo il cambio delle donne.",
     "t": "In questa variante Celle arrocca all’undicesima mossa. Guadagna un pezzo."
    },
    {
     "l": 2,
     "s": "12. Dxf6",
     "tito": "La donna può prendere?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1k1r/ppp1bp1p/5np1/4Q3/2B1P3/B1P5/P4PPP/RN2K2R w KQ - 3 12&quot;,&quot;sol&quot;:[&quot;e5f6&quot;],&quot;si&quot;:&quot;Il re ha lasciato una linea ed è finito su un’altra.&quot;,&quot;no&quot;:{&quot;a3e7&quot;:&quot;La donna nera riprende e l’inchiodatura sparisce.&quot;},&quot;altro&quot;:&quot;Cerca il pezzo che l’alfiere in e7 non può più difendere.&quot;,&quot;id&quot;:&quot;sc10-35&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in e7 è inchiodato dall’alfiere in a3 al re in f8, quindi non può riprendere in f6. Il cavallo è guadagnato e la donna attacca anche la torre in h8 e il pedone in f7.",
     "t": "In questa variante il Nero ha spostato il re in f8. Trova la cattura che sfrutta l’inchiodatura."
    },
    {
     "l": 3,
     "s": "22.&nbsp;Dd6+ Re8 23.&nbsp;Tfe1+ Ae6 24.&nbsp;Dd7#",
     "tito": "Il matto mancato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r2/ppQbkp1p/8/1p3q2/6n1/2P5/P4PPP/3R1RK1 w - - 0 22&quot;,&quot;linea&quot;:[&quot;c7d6&quot;,&quot;e7e8&quot;,&quot;f1e1&quot;,&quot;d7e6&quot;,&quot;d6d7&quot;],&quot;si&quot;:&quot;L’alfiere in e6 è inchiodato e non può catturare la donna.&quot;,&quot;id&quot;:&quot;sc10-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo gli scacchi della donna e della torre l’alfiere si interpone in e6 e resta inchiodato al re. La donna dà matto in d7, una casa che l’alfiere controllerebbe se fosse libero. Il Nero poteva allungare la resistenza portando il re in d8, ma avrebbe perso la torre in f8.",
     "t": "Qui il Nero ha catturato in f5 con la donna, una mossa che nella partita evitò. Dai matto in tre mosse contro questa difesa."
    },
    {
     "l": 2,
     "s": "23. f6+",
     "tito": "La linea della settima traversa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r2r2/ppQRkp1p/4q3/1p3P2/6n1/2P5/P4PPP/5RK1 b - - 0 22&quot;,&quot;prima&quot;:&quot;e6d7&quot;,&quot;sol&quot;:[&quot;f5f6&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;c7&quot;,&quot;e7&quot;,1]]},&quot;si&quot;:&quot;Uno scacco. Il re deve muoversi o catturare, e la donna in d7 perde il suo difensore.&quot;,&quot;no&quot;:{&quot;c7d7&quot;:&quot;Il re riprende e il Nero resta con una torre e un pezzo in più.&quot;},&quot;altro&quot;:&quot;La donna nera minaccia di catturare in c7. Cerca uno scacco di pedone.&quot;,&quot;id&quot;:&quot;sc10-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la ripresa in d7 la donna nera sta fra la donna bianca in c7 e il re in e7. È inchiodata, ma può scorrere sulla traversa e catturare in c7. Lo scacco di pedone non le lascia il tempo di farlo.",
     "t": "Il Bianco ha sacrificato una torre in d7. La donna nera è inchiodata al re, ma può catturare la tua. Trova la mossa di Fischer, che non le dà il tempo."
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "17.&nbsp;Cg6#",
     "tito": "Il cavallo davanti alla donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2r1k/ppqn2pp/2p5/5pBQ/2BPpb1N/8/PPP2PP1/R3R2K b - -&quot;,&quot;prima&quot;:&quot;f4g5&quot;,&quot;linea&quot;:[&quot;h4g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone in h7 è inchiodato sulla colonna h.&quot;,&quot;id&quot;:&quot;sc10-38&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco in g6. Il pedone in h7 non può catturarlo, perché la donna in h5 lo inchioda al re in h8. La casa g8 è controllata dall’alfiere in c4.",
     "t": "L’avversario ha appena mosso. Trova la mossa migliore.",
     "tag": "Lichess YvCS5"
    },
    {
     "l": 1,
     "s": "27…&nbsp;Cg3#",
     "tito": "Tocca al Nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r3/1p1k2p1/3p3p/4p2n/p6q/1bP2P2/3P2PP/NQB3RK w - -&quot;,&quot;prima&quot;:&quot;a1b3&quot;,&quot;linea&quot;:[&quot;h5g3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone in h2 non può lasciare la colonna h.&quot;,&quot;id&quot;:&quot;sc10-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco in g3. Il pedone in h2 non può catturarlo, perché la donna in h4 lo inchioda al re in h1.",
     "t": "Il pedone in h2 protegge la casa g3? Verificalo.",
     "tag": "Lichess wviCy"
    },
    {
     "l": 2,
     "s": "33.&nbsp;Dh6+ Rg8 34.&nbsp;Dxg7#",
     "tito": "La diagonale lunga",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/1p4p1/p3Q3/7p/5P2/P1B5/1P3KP1/2q5 b - -&quot;,&quot;prima&quot;:&quot;g8h8&quot;,&quot;linea&quot;:[&quot;e6h6&quot;,&quot;h8g8&quot;,&quot;h6g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone in g7 non ha potuto catturare in h6.&quot;,&quot;id&quot;:&quot;sc10-40&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in c3 inchioda il pedone in g7 al re in h8. La donna può quindi entrare in h6 con scacco, e dopo la ritirata del re cattura in g7, protetta dall’alfiere.",
     "t": "Il pedone in g7 è inchiodato. Dai matto in due mosse.",
     "tag": "Lichess zZdke"
    },
    {
     "l": 2,
     "s": "27…&nbsp;Txh3+ 28.&nbsp;Rg1 Dh2#",
     "tito": "Il pedone in g2",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k5/p2r2p1/P4n2/1N1bq2r/8/3B1Q1P/1P4P1/R4R1K w - -&quot;,&quot;prima&quot;:&quot;f3f2&quot;,&quot;linea&quot;:[&quot;h5h3&quot;,&quot;h1g1&quot;,&quot;e5h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone in g2 era un difensore finto.&quot;,&quot;id&quot;:&quot;sc10-41&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in d5 inchioda il pedone in g2 al re in h1. La torre può quindi catturare in h3 con scacco, e dopo la fuga del re la donna dà matto in h2.",
     "t": "Il pedone in h3 sembra difeso. Dai matto in due mosse.",
     "tag": "Lichess gyFma"
    },
    {
     "l": 2,
     "s": "L’alfiere in c4",
     "tito": "Che cosa manca al Nero?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1b1r1k1/pp3pp1/1np3N1/4q3/2B5/4P3/PP3PP1/2R2K1R b - - 1 2&quot;,&quot;sol&quot;:[&quot;c4&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;c4&quot;,&quot;g8&quot;,1],[&quot;h1&quot;,&quot;h8&quot;,1]]},&quot;si&quot;:&quot;Il pedone in f7 è inchiodato al re in g8. La cattura è vietata dalle regole.&quot;,&quot;per&quot;:{&quot;h1&quot;:&quot;La torre minaccia il matto in h8, ma non impedisce al pedone di catturare.&quot;,&quot;g6&quot;:&quot;Il cavallo è il pezzo che il pedone vorrebbe catturare. Chi glielo vieta?&quot;},&quot;aiuto&quot;:&quot;Parti dal re in g8 e segui la diagonale che passa per f7.&quot;,&quot;id&quot;:&quot;sc10-42&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in c4 inchioda il pedone in f7 al re. Se il pedone catturasse in g6, il re in g8 resterebbe sotto scacco.",
     "t": "Nella partita Abrahams–Thynne il pedone in f7 non può catturare il cavallo in g6. Tocca il pezzo bianco che glielo impedisce."
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 1,
     "s": "d8",
     "tito": "La casa decisiva",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16&quot;,&quot;sol&quot;:[&quot;d8&quot;],&quot;si&quot;:&quot;Dietro il cavallo c’è una casa vuota, ma vale una partita.&quot;,&quot;aiuto&quot;:&quot;Segui la colonna della torre bianca oltre il cavallo.&quot;,&quot;id&quot;:&quot;sc10-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Se il cavallo in d7 si spostasse, la torre in d1 arriverebbe in d8 dando matto, protetta dall’alfiere in g5.",
     "t": "È la partita di Morphy, che studieremo nel prossimo paragrafo. Il cavallo in d7 è inchiodato a una casa. Quale?"
    },
    {
     "l": 2,
     "s": "1.&nbsp;f5 Axa2 2.&nbsp;Te8#",
     "tito": "Dietro l’alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/pp1p1ppp/4b3/8/5P2/8/PPP3PP/4R1K1 w - -&quot;,&quot;linea&quot;:[&quot;f4f5&quot;,&quot;e6a2&quot;,&quot;e1e8&quot;],&quot;si&quot;:&quot;L’alfiere non poteva lasciare la colonna e.&quot;,&quot;no&quot;:{&quot;e1e6&quot;:&quot;Il Nero riprende con un pedone. Daresti 5 punti per 3.&quot;},&quot;id&quot;:&quot;sc10-44&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in e6 è inchiodato alla casa e8. Il pedone in f5 lo attacca. Se l’alfiere si allontana, la torre dà matto. Se resta, viene catturato.",
     "t": "L’alfiere in e6 è difeso. Attaccalo e scopri che cosa succede se scappa."
    },
    {
     "l": 2,
     "s": "25.&nbsp;Dxc8+ Axc8 26.&nbsp;Te8#",
     "tito": "Costretto ad andarsene",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1Q4k1/5ppp/4b3/p2p4/8/6P1/q1r3BP/4R2K b - -&quot;,&quot;prima&quot;:&quot;c2c8&quot;,&quot;linea&quot;:[&quot;b8c8&quot;,&quot;e6c8&quot;,&quot;e1e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere era inchiodato alla casa e8.&quot;,&quot;id&quot;:&quot;sc10-45&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in e6 chiude la colonna e protegge la torre in c8. Il sacrificio di donna in c8 lo costringe a riprendere, e la torre bianca arriva in e8.",
     "t": "Quale casa sta coprendo l’alfiere in e6? Fallo spostare.",
     "tag": "Lichess s4YXj"
    },
    {
     "l": 3,
     "s": "30…&nbsp;Dxe1+ 31.&nbsp;Cxe1 Tf1#",
     "tito": "Dietro il cavallo bianco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r1k/p5p1/7p/3QP3/8/2P1bN2/PP2q1PP/3R3K w - -&quot;,&quot;prima&quot;:&quot;d1e1&quot;,&quot;linea&quot;:[&quot;e2e1&quot;,&quot;f3e1&quot;,&quot;f8f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo era inchiodato alla casa f1.&quot;,&quot;id&quot;:&quot;sc10-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in f3 chiude la colonna f e protegge la torre in e1. Dopo il sacrificio di donna deve riprendere, e la torre nera dà matto in f1. La casa g1 è controllata dall’alfiere in e3.",
     "t": "Il cavallo in f3 ha due compiti. Costringilo a scegliere.",
     "tag": "Lichess popXu"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pezzo può essere inchiodato a una casa vuota.&quot;,1,&quot;Se da quella casa l’avversario darebbe matto o vincerebbe molto.&quot;],[&quot;Muovere un pezzo inchiodato a una casa è vietato dalle regole.&quot;,0,&quot;È permesso, ma si paga subito.&quot;],[&quot;Dare al re una casa di fuga può togliere valore a questa inchiodatura.&quot;,1,&quot;Se in quella casa non c’è più matto, il pezzo torna libero.&quot;],[&quot;L’inchiodatura a una casa si può fare solo con una torre.&quot;,0,&quot;Può farla anche una donna o un alfiere, purché agisca lungo una linea.&quot;]],&quot;id&quot;:&quot;sc10-47&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ],
 "p11": [
  {
   "es": [
    {
     "l": 2,
     "s": "5.&nbsp;Dxd8+ Rxd8 6.&nbsp;Cxe5",
     "tito": "Una ripresa sbagliata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1qkbnr/ppp2ppp/8/4p3/4P1b1/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 5&quot;,&quot;linea&quot;:[&quot;d1d8&quot;,&quot;e8d8&quot;,&quot;f3e5&quot;],&quot;si&quot;:&quot;Senza donna in d1 l’inchiodatura è scomparsa, e il pedone in e5 è caduto.&quot;,&quot;no&quot;:{&quot;f3e5&quot;:&quot;L’alfiere in g4 cattura la tua donna.&quot;},&quot;altro&quot;:&quot;Si tratta di togliere il bersaglio dalla linea.&quot;,&quot;id&quot;:&quot;sc10-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo 5. Dxd8+ Rxd8 dietro il cavallo in f3 non c’è più la donna, quindi il cavallo è libero e cattura il pedone in e5.",
     "t": "Il Nero ha ripreso in e5 invece di cambiare in f3. Libera il cavallo in f3 dall’inchiodatura e guadagna il pedone."
    },
    {
     "l": 2,
     "s": "12. 0-0-0",
     "tito": "Due cavalli, due inchiodature",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3kb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/R3K2R w KQkq - 1 12&quot;,&quot;sol&quot;:[&quot;e1c1&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;b5&quot;,&quot;e8&quot;,1],[&quot;g5&quot;,&quot;e7&quot;,1],[&quot;d1&quot;,&quot;d7&quot;]]},&quot;si&quot;:&quot;L’inchiodatura in d7 è assoluta, quella in f6 è relativa. La torre aggiunge un attaccante contro il pezzo che non può fuggire.&quot;,&quot;no&quot;:{&quot;a1d1&quot;:&quot;La torre attacca il cavallo, ma il tuo re resta al centro. C’è una mossa che fa le due cose insieme.&quot;,&quot;e1g1&quot;:&quot;Il re è al sicuro, ma nessun nuovo pezzo attacca d7.&quot;},&quot;altro&quot;:&quot;Quale mossa muove insieme il re e una torre, portandola sulla colonna d?&quot;,&quot;id&quot;:&quot;sc10-49&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in d7 è inchiodato al re dall’alfiere in b5, quello in f6 alla donna dall’alfiere in g5. Con l’arrocco lungo la torre arriva in d1 e attacca il cavallo in d7, che non può muoversi. L’altro cavallo, che dovrebbe difenderlo, è legato alla donna.",
     "t": "Siamo alla dodicesima mossa di Morphy e i due cavalli neri sono inchiodati. Con una sola mossa metti al sicuro il re e attacca il cavallo in d7."
    },
    {
     "l": 2,
     "s": "16.&nbsp;Db8+ Cxb8 17.&nbsp;Td8#",
     "tito": "Il finale di Morphy",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16&quot;,&quot;linea&quot;:[&quot;b3b8&quot;,&quot;d7b8&quot;,&quot;d1d8&quot;],&quot;si&quot;:&quot;Torre e alfiere bastano a chiudere la partita.&quot;,&quot;id&quot;:&quot;sc10-50&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in d7 è inchiodato alla casa d8. Il sacrificio lo costringe a lasciare la colonna, perché catturare la donna è l’unica mossa legale.",
     "t": "Dai matto in due mosse, come Morphy."
    },
    {
     "l": 3,
     "s": "1. e4 e5 2. Cf3 d6 3. d4 Ag4 4. dxe5 Axf3 5. Dxf3 dxe5 6. Ac4 Cf6 7. Db3 De7 8. Cc3 c6 9. Ag5 b5 10. Cxb5 cxb5 11. Axb5+ Cbd7 12. 0-0-0 Td8 13. Txd7 Txd7 14. Td1 De6 15. Axd7+ Cxd7 16. Db8+ Cxb8 17. Td8#",
     "tito": "A memoria",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;mosse&quot;:[&quot;e2e4&quot;,&quot;e7e5&quot;,&quot;g1f3&quot;,&quot;d7d6&quot;,&quot;d2d4&quot;,&quot;c8g4&quot;,&quot;d4e5&quot;,&quot;g4f3&quot;,&quot;d1f3&quot;,&quot;d6e5&quot;,&quot;f1c4&quot;,&quot;g8f6&quot;,&quot;f3b3&quot;,&quot;d8e7&quot;,&quot;b1c3&quot;,&quot;c7c6&quot;,&quot;c1g5&quot;,&quot;b7b5&quot;,&quot;c3b5&quot;,&quot;c6b5&quot;,&quot;c4b5&quot;,&quot;b8d7&quot;,&quot;e1c1&quot;,&quot;a8d8&quot;,&quot;d1d7&quot;,&quot;d8d7&quot;,&quot;h1d1&quot;,&quot;e7e6&quot;,&quot;b5d7&quot;,&quot;f6d7&quot;,&quot;b3b8&quot;,&quot;d7b8&quot;,&quot;d1d8&quot;],&quot;note&quot;:{&quot;10&quot;:&quot;Seguono due minacce della donna, in f7 e in b7.&quot;,&quot;20&quot;:&quot;Lo scacco in b5 porta al centro della partita.&quot;},&quot;si&quot;:&quot;È una delle partite più rigiocate della storia.&quot;,&quot;id&quot;:&quot;sc10-51&quot;}\"></div>",
     "nr": 1,
     "sv": "Le mosse si ricordano meglio se di ognuna si sa spiegare lo scopo.",
     "t": "Rigioca tutta la partita, muovendo per il Bianco e per il Nero."
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc10.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "In ognuna di queste posizioni, prese da partite giocate su Lichess, c’è un’inchiodatura da sfruttare o da creare. Prima di muovere cerca i pezzi allineati.",
    "es": [
     {
      "l": 1,
      "s": "15.&nbsp;Txd8#",
      "tito": "1. La donna che non può difendere",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k1r1bnr/ppq2ppp/8/8/4PB2/2N5/PP3PPP/3R1RK1 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;d1d8&quot;],&quot;si&quot;:&quot;La donna in c7 è inchiodata sulla diagonale f4–b8.&quot;,&quot;id&quot;:&quot;sc10-52&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna in c7 dovrebbe riprendere in d8, ma l’alfiere in f4 la inchioda al re in b8. Le case a8 e c8 sono controllate dalla torre, le altre sono occupate da pezzi neri.",
      "t": "La torre nera in d8 sembra difesa. Dai matto in una mossa.",
      "tag": "Lichess TwuCT"
     },
     {
      "l": 1,
      "s": "35.&nbsp;Dxh7#",
      "tito": "2. L’alfiere fermo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/1p5p/p2P2b1/8/7Q/P2qp3/1Pr5/K5RR w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;h4h7&quot;],&quot;si&quot;:&quot;L’alfiere in g6 è inchiodato sulla colonna g.&quot;,&quot;id&quot;:&quot;sc10-53&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere in g6 non può catturare la donna in h7, perché la torre in g1 lo inchioda al re. Nemmeno il re può prenderla, perché è protetta dalla torre in h1.",
      "t": "Il Nero minaccia di vincere, ma tocca a te. Dai matto in una mossa.",
      "tag": "Lichess LyQNf"
     },
     {
      "l": 1,
      "s": "19…&nbsp;Ab6 20.&nbsp;Dxb6 Cxb6",
      "tito": "3. La donna sulla diagonale",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/2bn2pp/p3p3/1p2P3/1Np1NP1q/4Q2P/PPP3P1/R4RK1 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;c7b6&quot;,&quot;e3b6&quot;,&quot;d7b6&quot;],&quot;si&quot;:&quot;La donna bianca non poteva lasciare la diagonale.&quot;,&quot;id&quot;:&quot;sc10-54&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere in b6 inchioda la donna in e3 al re in g1. La donna può solo scorrere sulla diagonale, quindi cattura l’alfiere e viene ripresa dal cavallo in d7. Il Nero dà 3 punti e ne prende 10.",
      "t": "La donna bianca e il re sono allineati. Crea l’inchiodatura.",
      "tag": "Lichess dkbty"
     },
     {
      "l": 2,
      "s": "19.&nbsp;Dxh6+ Rg8 20.&nbsp;Dxg7#",
      "tito": "4. Il pedone che non può catturare",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2r1k/2p1b1p1/p1q1p2p/4Bp1P/2pP4/2P1Q1P1/P1P2P2/3R1RK1 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;e3h6&quot;,&quot;h8g8&quot;,&quot;h6g7&quot;],&quot;si&quot;:&quot;Il pedone in g7 non ha difeso h6 e poi è caduto anche lui.&quot;,&quot;id&quot;:&quot;sc10-55&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere in e5 inchioda il pedone in g7 al re in h8, quindi la donna può catturare in h6. Dopo la ritirata del re la donna prende anche in g7, protetta dallo stesso alfiere.",
      "t": "Dai matto in due mosse sfruttando un pedone inchiodato.",
      "tag": "Lichess IL84V"
     },
     {
      "l": 2,
      "s": "26.&nbsp;Cb6+ Rb8 27.&nbsp;Da8#",
      "tito": "5. Il cavallo in b6",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr4/2p1b1p1/2Qp4/2p2q1b/2N1p3/2KP4/PPP2P1r/R1B2R2 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;c4b6&quot;,&quot;c8b8&quot;,&quot;c6a8&quot;],&quot;si&quot;:&quot;Il pedone in c7 era un difensore finto.&quot;,&quot;id&quot;:&quot;sc10-56&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna in c6 inchioda il pedone in c7 al re in c8. Il cavallo entra in b6 con scacco e nessuno può prenderlo. Il re va in b8 e la donna dà matto in a8, protetta dal cavallo.",
      "t": "Il re nero sembra al riparo dietro il pedone in c7. Dai matto in due mosse.",
      "tag": "Lichess 4Apb5"
     },
     {
      "l": 2,
      "s": "30…&nbsp;Ac5 31.&nbsp;Rh2 Axe3",
      "tito": "6. La torre sulla diagonale",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5bk1/pp3p1p/6p1/3PP3/8/P3RN1P/1Pr3P1/6K1 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;f8c5&quot;,&quot;g1h2&quot;,&quot;c5e3&quot;],&quot;si&quot;:&quot;La torre in e3 era completamente ferma.&quot;,&quot;id&quot;:&quot;sc10-57&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere in c5 inchioda la torre in e3 al re in g1. La torre non si muove in diagonale, e se il cavallo si interpone in d4 viene catturato a sua volta. Il re si sposta e il Nero prende la torre.",
      "t": "Trova due pezzi bianchi allineati e guadagna materiale.",
      "tag": "Lichess UpRZ0"
     },
     {
      "l": 3,
      "s": "24.&nbsp;Axe6 Txe2 25.&nbsp;Axf7+ Rxf7 26.&nbsp;Txe2",
      "tito": "7. La donna attaccata",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/5qpp/p2pp3/1pp1n3/4P3/P1PP3P/B1P1QrP1/4R2K w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;a2e6&quot;,&quot;f2e2&quot;,&quot;e6f7&quot;,&quot;g8f7&quot;,&quot;e1e2&quot;],&quot;si&quot;:&quot;Alla fine il Bianco ha una torre in più.&quot;,&quot;id&quot;:&quot;sc10-58&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere cattura in e6 e inchioda la donna in f7 al re in g8. Se il Nero prende la donna bianca, l’alfiere prende quella nera con scacco e solo dopo la torre riprende in e2. È una cattura intermedia, come quelle del capitolo 9. Se invece il Nero cattura l’alfiere, la donna bianca prende la torre in f2.",
      "t": "La torre in f2 attacca la tua donna. Invece di spostarla, trova un’inchiodatura.",
      "tag": "Lichess fw1bu"
     },
     {
      "l": 3,
      "s": "24…&nbsp;Dxg2+ 25.&nbsp;Txg2 Te1#",
      "tito": "8. Il sacrificio che inchioda",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1kB/pbp2p2/1pqP1Q1p/P4B2/6p1/2P5/P5PP/RN4RK b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;c6g2&quot;,&quot;g1g2&quot;,&quot;e8e1&quot;],&quot;si&quot;:&quot;La torre in g2 è inchiodata sulla diagonale b7–h1.&quot;,&quot;id&quot;:&quot;sc10-59&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna in g2 è protetta dall’alfiere in b7, quindi il re non può prenderla. La torre deve catturare e finisce inchiodata davanti al suo re. Quando la torre nera scende in e1, quella bianca non può tornare in g1.",
      "t": "Il re bianco è chiuso nell’angolo. Dai matto in due mosse.",
      "tag": "Lichess 4e8x1"
     },
     {
      "l": 3,
      "s": "13…&nbsp;Dxf2+ 14.&nbsp;Txf2 Te1#",
      "tito": "9. Una torre incollata",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;Q1b1r1k1/p1p2ppp/8/2b5/3q4/8/PPP2PPP/RNB2RK1 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;d4f2&quot;,&quot;f1f2&quot;,&quot;e8e1&quot;],&quot;si&quot;:&quot;La torre in f2 non ha potuto tornare in f1.&quot;,&quot;id&quot;:&quot;sc10-60&quot;}\"></div>",
      "nr": 1,
      "sv": "Se la torre cattura in f2, l’alfiere in c5 la inchioda al re in g1, e la torre nera dà matto in e1. Se invece il re va in h1, la donna cattura in f1 ed è matto lo stesso.",
      "t": "La donna bianca è lontana, in a8. Dai matto in due mosse.",
      "tag": "Lichess Qf79S"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: l’inchiodatura",
  "gruppi": [
   {
    "istr": "Venti problemi, dal più facile al più difficile. L’inchiodatura può essere già sulla scacchiera, oppure va creata con la prima mossa.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/p4Qpp/2p5/7n/5p1q/1BP2P2/P1P1R2P/7K b - -&quot;,&quot;prima&quot;:&quot;f8f7&quot;,&quot;linea&quot;:[&quot;e2e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In f7 una torre nera non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in b3.&quot;,&quot;id&quot;:&quot;li-r1kUA&quot;,&quot;tit&quot;:&quot;Lichess r1kUA · difficoltà 533&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4Q1k1/1b3rpp/ppq5/2p5/P1Bb2P1/2NP1P1P/1PP3K1/R3R3 b - -&quot;,&quot;prima&quot;:&quot;c6e8&quot;,&quot;linea&quot;:[&quot;e1e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In f7 una torre nera non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in c4.&quot;,&quot;id&quot;:&quot;li-M1kpK&quot;,&quot;tit&quot;:&quot;Lichess M1kpK · difficoltà 661&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2b2rk1/2b2Qpp/2p5/ppN5/3P3q/1BP4P/PP3PP1/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;f8f7&quot;,&quot;linea&quot;:[&quot;e1e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In f7 una torre nera non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in b3.&quot;,&quot;id&quot;:&quot;li-2xYfc&quot;,&quot;tit&quot;:&quot;Lichess 2xYfc · difficoltà 764&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p1Q2rk/7p/p3N3/8/3q1P2/5KPP/8 b - -&quot;,&quot;prima&quot;:&quot;d3g6&quot;,&quot;linea&quot;:[&quot;e5g6&quot;,&quot;g7d7&quot;,&quot;g6f8&quot;,&quot;h7g7&quot;,&quot;f8d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In g7 una torre nera non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in d7.&quot;,&quot;id&quot;:&quot;li-qiFzP&quot;,&quot;tit&quot;:&quot;Lichess qiFzP · difficoltà 863&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3kb1r/1p1R1ppp/p1q1p3/1N2p1B1/Q7/1P3P2/1P3P1P/R5K1 b kq -&quot;,&quot;prima&quot;:&quot;c6d7&quot;,&quot;linea&quot;:[&quot;b5c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In d7 la donna nera non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in a4.&quot;,&quot;id&quot;:&quot;li-F9xtM&quot;,&quot;tit&quot;:&quot;Lichess F9xtM · difficoltà 931&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2Q1k2r/3nqppp/pr1B4/1p1P4/8/1P6/1PP2PPP/R5K1 b k -&quot;,&quot;prima&quot;:&quot;e7d8&quot;,&quot;linea&quot;:[&quot;a1e1&quot;,&quot;d7e5&quot;,&quot;e1e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In d8 la donna nera non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in c8.&quot;,&quot;id&quot;:&quot;li-GZWdH&quot;,&quot;tit&quot;:&quot;Lichess GZWdH · difficoltà 1043&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k2r/pp1p1ppp/1q6/3P4/1bN1n3/2B2n2/PP2BPPP/RN1QK2R w KQkq -&quot;,&quot;prima&quot;:&quot;e2f3&quot;,&quot;linea&quot;:[&quot;b6f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;In c3 un alfiere bianco non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in b4.&quot;,&quot;id&quot;:&quot;li-DOcyS&quot;,&quot;tit&quot;:&quot;Lichess DOcyS · difficoltà 1083&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rr4/1Q4pB/p4b2/5N2/k3n3/4B3/6PP/2R4K w - -&quot;,&quot;prima&quot;:&quot;c1c8&quot;,&quot;linea&quot;:[&quot;d8d1&quot;,&quot;e3g1&quot;,&quot;e4f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;In g1 un alfiere bianco non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in d1.&quot;,&quot;id&quot;:&quot;li-t2me6&quot;,&quot;tit&quot;:&quot;Lichess t2me6 · difficoltà 1133&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2kbR/3R4/6N1/1p6/5P2/2b1P2P/5K2/q7 b - -&quot;,&quot;prima&quot;:&quot;f8e8&quot;,&quot;linea&quot;:[&quot;d7e7&quot;,&quot;e8d8&quot;,&quot;h8g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In g8 un alfiere nero non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in h8.&quot;,&quot;id&quot;:&quot;li-HYAS3&quot;,&quot;tit&quot;:&quot;Lichess HYAS3 · difficoltà 1167&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqkb1r/pp1nppp1/2p4p/6B1/4N3/8/PPP1QPPP/R3KBNR b KQkq -&quot;,&quot;prima&quot;:&quot;h6g5&quot;,&quot;linea&quot;:[&quot;e4d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In e7 un pedone nero non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in e2.&quot;,&quot;id&quot;:&quot;li-0TV4F&quot;,&quot;tit&quot;:&quot;Lichess 0TV4F · difficoltà 1275&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6rk/ppp5/1bPp1p1p/7q/3P4/P1Q1B3/4KP2/R5R1 w - -&quot;,&quot;prima&quot;:&quot;e2d2&quot;,&quot;linea&quot;:[&quot;b6a5&quot;,&quot;g1g8&quot;,&quot;h8g8&quot;,&quot;c6b7&quot;,&quot;a5c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;In c3 la donna bianca non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in a5.&quot;,&quot;id&quot;:&quot;li-WQFpx&quot;,&quot;tit&quot;:&quot;Lichess WQFpx · difficoltà 1311&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1b6/5pk1/1pQ4p/3p3P/1P1Pq3/2P3P1/5RK1 w - -&quot;,&quot;prima&quot;:&quot;g1h1&quot;,&quot;linea&quot;:[&quot;e3h3&quot;,&quot;h1g1&quot;,&quot;h3g2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;In g2 un pedone bianco non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in b7.&quot;,&quot;id&quot;:&quot;li-GZpAR&quot;,&quot;tit&quot;:&quot;Lichess GZpAR · difficoltà 1336&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1k2r/p2bppbp/1pn3p1/1B6/1B1PP3/q7/P1Q1NPPP/1R3RK1 b k -&quot;,&quot;prima&quot;:&quot;c6b4&quot;,&quot;linea&quot;:[&quot;c2c8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In d7 un alfiere nero non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in b5.&quot;,&quot;id&quot;:&quot;li-hnn0X&quot;,&quot;tit&quot;:&quot;Lichess hnn0X · difficoltà 1401&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4rr2/pp2qp1k/2pR3p/4n2B/2P1p2P/4Q3/P1P2P2/2KR4 b - -&quot;,&quot;prima&quot;:&quot;e5g6&quot;,&quot;linea&quot;:[&quot;h5g6&quot;,&quot;f7g6&quot;,&quot;d6d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In e7 la donna nera non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in d7.&quot;,&quot;id&quot;:&quot;li-N9Ewa&quot;,&quot;tit&quot;:&quot;Lichess N9Ewa · difficoltà 1461&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/5pp1/1R5p/1Q2pq2/1P6/4PB2/3n1PPP/6K1 w - -&quot;,&quot;prima&quot;:&quot;b5e2&quot;,&quot;linea&quot;:[&quot;f5b1&quot;,&quot;e2d1&quot;,&quot;d2f3&quot;,&quot;g2f3&quot;,&quot;b1d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;In d1 la donna bianca non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in b1.&quot;,&quot;id&quot;:&quot;li-yD7wk&quot;,&quot;tit&quot;:&quot;Lichess yD7wk · difficoltà 1490&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r3r/1q1k1b2/1Pppppp1/2p4p/4P1nP/R1QP1N2/1PPK1PP1/R7 b - -&quot;,&quot;prima&quot;:&quot;d8a8&quot;,&quot;linea&quot;:[&quot;a3a7&quot;,&quot;a8a7&quot;,&quot;a1a7&quot;,&quot;b7a7&quot;,&quot;b6a7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In b7 la donna nera non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in a7.&quot;,&quot;id&quot;:&quot;li-eZmzD&quot;,&quot;tit&quot;:&quot;Lichess eZmzD · difficoltà 1536&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/2q2pp1/2b1p3/1p2P3/2p1PBQP/6P1/5PBK/r7 b - -&quot;,&quot;prima&quot;:&quot;c7b7&quot;,&quot;linea&quot;:[&quot;f4h6&quot;,&quot;f7f5&quot;,&quot;e5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In g7 un pedone nero non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in g4.&quot;,&quot;id&quot;:&quot;li-0zOSD&quot;,&quot;tit&quot;:&quot;Lichess 0zOSD · difficoltà 1583&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1rk1/1pp3pp/1q2p1p1/p3P3/2PP1R2/3P4/P4QPP/5RK1 w - -&quot;,&quot;prima&quot;:&quot;d4d5&quot;,&quot;linea&quot;:[&quot;f8f4&quot;,&quot;f2b6&quot;,&quot;f4f1&quot;,&quot;g1f1&quot;,&quot;c7b6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;In f2 la donna bianca non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in b6.&quot;,&quot;id&quot;:&quot;li-pMzj5&quot;,&quot;tit&quot;:&quot;Lichess pMzj5 · difficoltà 1618&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1r1k1/pp3p2/5q1p/3P2p1/3b4/2NR4/PP2QPPP/5RK1 w - -&quot;,&quot;prima&quot;:&quot;e2h5&quot;,&quot;linea&quot;:[&quot;f6f2&quot;,&quot;f1f2&quot;,&quot;e8e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;In f2 una torre bianca non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in d4.&quot;,&quot;id&quot;:&quot;li-rqnn5&quot;,&quot;tit&quot;:&quot;Lichess rqnn5 · difficoltà 1657&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3Q4/8/5rp1/2p3kp/3p1N2/3P2PK/P2q4/8 b - -&quot;,&quot;prima&quot;:&quot;d2d1&quot;,&quot;linea&quot;:[&quot;f4e6&quot;,&quot;g5h6&quot;,&quot;d8h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In f6 una torre nera non può lasciare la linea che porta al suo re. Il pezzo che inchioda è in d8.&quot;,&quot;id&quot;:&quot;li-yaCn7&quot;,&quot;tit&quot;:&quot;Lichess yaCn7 · difficoltà 1695&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Parti dai due re e segui le linee aperte.&quot;},&quot;id&quot;:&quot;sc10-61&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
