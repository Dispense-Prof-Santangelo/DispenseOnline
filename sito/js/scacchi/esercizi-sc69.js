/* SCACCHI, CAPITOLO 69 — testi originali. File generato da SCACCHI/generatori/cap69.py: non modificare a mano. */
LIBRO.capitoli.sc69.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "e4, d6, e7",
     "tito": "Contare al centro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -&quot;,&quot;sol&quot;:[&quot;e4&quot;,&quot;d6&quot;,&quot;e7&quot;],&quot;si&quot;:&quot;Uno contro due. È il guadagno del Nero.&quot;,&quot;aiuto&quot;:&quot;Guarda soltanto le colonne d ed e, dalla prima all’ottava traversa.&quot;,&quot;id&quot;:&quot;sc69-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha perso il pedone d, il Nero il pedone c. Sulle colonne d ed e restano un pedone bianco e due neri.",
     "t": "Lo scambio è avvenuto. Tocca tutti i pedoni, bianchi e neri, che si trovano sulle colonne centrali d ed e."
    },
    {
     "l": 1,
     "s": "3…&nbsp;Cc6",
     "tito": "La donna uscita presto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -&quot;,&quot;prima&quot;:&quot;d1d4&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b8c6&quot;],&quot;si&quot;:&quot;Per questo il Bianco prepara la spinta con il cavallo in f3.&quot;,&quot;altro&quot;:&quot;Quale pezzo nero può svilupparsi attaccando la donna?&quot;,&quot;id&quot;:&quot;sc69-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo si sviluppa e attacca la donna, che deve muovere di nuovo. Il Nero guadagna un tempo.",
     "t": "Il Bianco ha ripreso in d4 con la donna. Trova la mossa di sviluppo che guadagna un tempo."
    },
    {
     "l": 2,
     "s": "Il cavallo in d4",
     "tito": "Che cosa dà il Nero?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -&quot;,&quot;sol&quot;:[&quot;d4&quot;],&quot;per&quot;:{&quot;e4&quot;:&quot;Questo è un pedone. Cerca un pezzo.&quot;,&quot;d6&quot;:&quot;Questo è un pedone. Il Nero non ha ancora sviluppato nessun pezzo.&quot;,&quot;e7&quot;:&quot;Questo è un pedone, ed è ancora sulla sua casa di partenza.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;d4&quot;],&quot;fr&quot;:[[&quot;f1&quot;,&quot;b5&quot;],[&quot;c1&quot;,&quot;g5&quot;]]},&quot;si&quot;:&quot;Il cavallo domina il centro, e i due alfieri bianchi possono già uscire. È un vantaggio che va usato presto, prima che il Nero completi lo sviluppo.&quot;,&quot;aiuto&quot;:&quot;Confronta quanti pezzi ciascuno ha già messo in gioco.&quot;,&quot;id&quot;:&quot;sc69-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha mosso solo pedoni, il Bianco ha già un cavallo al centro e le diagonali dei suoi alfieri aperte. In cambio della maggioranza centrale il Nero concede sviluppo e spazio.",
     "t": "Il Nero ha due pedoni centrali contro uno. In cambio il Bianco è avanti nello sviluppo. Tocca l’unico <b>pezzo</b>, fra tutti quelli sulla scacchiera, che ha già lasciato la prima fila."
    },
    {
     "l": 1,
     "s": "7.&nbsp;Cd6#",
     "tito": "Un alfiere chiuso in casa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqkb1r/1p1pnppp/p1n1p3/1Bp5/2N1P3/2P2N2/PP1P1PPP/R1BQK2R b KQkq -&quot;,&quot;prima&quot;:&quot;a6b5&quot;,&quot;linea&quot;:[&quot;c4d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc69-4&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco e il re non ha case, perché intorno a lui ci sono solo pezzi neri. L’alfiere in f8 potrebbe catturare in d6, ma il cavallo in e7 gli chiude la diagonale. Dopo c5 la casa d6 va sorvegliata.",
     "t": "Una Siciliana finita alla settima mossa. Tocca al Bianco. Matto in una mossa.",
     "tag": "Lichess BPVLe"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Il pedone in c5 controlla la casa d4.&quot;,1,&quot;La controlla in diagonale.&quot;],[&quot;Nella Siciliana il Nero cambia un pedone centrale con uno di fianco.&quot;,0,&quot;È il contrario. Dà il pedone c e prende il pedone d.&quot;],[&quot;Dopo lo scambio in d4 il Nero ha la colonna c semiaperta.&quot;,1,&quot;Lì porterà una torre o la donna.&quot;],[&quot;Carrera fu il primo a giocare la mossa 1… c5.&quot;,0,&quot;La mossa era già nota nel Cinquecento.&quot;]],&quot;id&quot;:&quot;sc69-5&quot;}\"></div>",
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
     "s": "c4",
     "tito": "La casa del cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r2q1rk1/pp1bppbp/3p1np1/n7/3NP3/2N1BP2/PPPQ2PP/2KR1B1R w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c4&quot;],&quot;si&quot;:&quot;È la casa più ambita dai cavalli neri.&quot;,&quot;aiuto&quot;:&quot;Un salto a L verso il campo avversario.&quot;,&quot;id&quot;:&quot;sc69-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Da c4 il cavallo attacca b2, e3 e d2. Una torre in c8 potrà sostenerlo.",
     "t": "Il Nero ha portato il cavallo in a5. Tocca la casa sulla colonna c che vuole raggiungere."
    },
    {
     "l": 1,
     "s": "9…&nbsp;d5",
     "tito": "Il momento giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 w - -&quot;,&quot;prima&quot;:&quot;h2h3&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d6d5&quot;],&quot;si&quot;:&quot;Il termometro segna parità.&quot;,&quot;altro&quot;:&quot;Quale spinta elimina il pedone in e4?&quot;,&quot;id&quot;:&quot;sc69-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone e4 è costretto a cambiarsi. Dopo i cambi il centro si svuota e il Nero è in parità.",
     "t": "Il Bianco ha perso un tempo. Gioca la spinta liberatrice."
    },
    {
     "l": 2,
     "s": "12.&nbsp;b3 Cxe3 13.&nbsp;Dxe3 Da5",
     "tito": "Il prezzo di b3",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rq1rk1/pp1bppbp/3p1np1/8/2nNP3/2N1BP2/PPP2QPP/2KR1B1R w - -&quot;,&quot;prima&quot;:&quot;b2b3&quot;,&quot;linea&quot;:[&quot;c4e3&quot;,&quot;f2e3&quot;,&quot;d8a5&quot;],&quot;gira&quot;:1,&quot;dopo&quot;:{&quot;r&quot;:[&quot;c3&quot;],&quot;fr&quot;:[[&quot;a5&quot;,&quot;c3&quot;,1],[&quot;c8&quot;,&quot;c3&quot;,1]]},&quot;si&quot;:&quot;Il cavallo in c3 è sotto il tiro di donna e torre, e il re bianco è rimasto scoperto. Per questo il Bianco preferisce spesso cambiare il cavallo in c4 con l’alfiere.&quot;,&quot;altro&quot;:&quot;Quale pezzo bianco proteggeva il pedone finché era in b2?&quot;,&quot;id&quot;:&quot;sc69-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo si cambia con l’alfiere e attira la donna in e3. Poi la donna nera attacca il cavallo in c3 insieme alla torre in c8. Con il pedone ancora in b2 il cavallo sarebbe protetto, dopo b3 nessun pedone può più difenderlo.",
     "t": "Il Bianco ha scacciato il cavallo da c4 con il pedone in b3. Cambia il cavallo con il pezzo più utile, poi attacca il pezzo che ha perso il suo sostegno. Due mosse."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Di solito il Bianco attacca sul lato di re e il Nero preme sulla colonna c.&quot;,1,&quot;Sono i due piani tipici.&quot;],[&quot;Il Bianco può permettersi molte mosse lente, perché ha più spazio.&quot;,0,&quot;Il suo vantaggio svanisce se il Nero gioca …d5.&quot;],[&quot;Il cavallo bianco in c3 aiuta a controllare d5.&quot;,1,&quot;Insieme al pedone in e4.&quot;],[&quot;Il Nero può arrivare in c4 con un cavallo passando da a5 o da e5.&quot;,1,&quot;Tutte e due le strade partono da c6 o da d7.&quot;]],&quot;id&quot;:&quot;sc69-9&quot;}\"></div>",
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
     "s": "6…&nbsp;Ae7",
     "tito": "Quale struttura?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pp3ppp/3ppn2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -&quot;,&quot;prima&quot;:&quot;f1e2&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f8e7&quot;],&quot;no&quot;:{&quot;g7g6&quot;:&quot;Il fianchetto appartiene al Dragone, che ha il pedone ancora in e7.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;d6&quot;,&quot;e6&quot;]},&quot;si&quot;:&quot;I pedoni in d6 ed e6 gli lasciano una casa sola, ma sicura. Ora il Nero può arroccare.&quot;,&quot;altro&quot;:&quot;Dove sono il pedone d e il pedone e del Nero? Cerca la riga giusta della tabella.&quot;,&quot;id&quot;:&quot;sc69-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e6 controlla d5 e f5, quello in d6 controlla e5 e c5. È la struttura con i pedoni in d6 ed e6, e in questa struttura l’alfiere di re esce in e7.",
     "t": "Guarda i pedoni centrali del Nero e riconosci la struttura nella tabella del paragrafo. Poi sviluppa l’alfiere di re nella casa che la tabella gli assegna."
    },
    {
     "l": 1,
     "s": "1.&nbsp;e4 c5 2.&nbsp;Cf3 Cc6 3.&nbsp;d4 cxd4 4.&nbsp;Cxd4 Cf6 5.&nbsp;Cc3 d6",
     "tito": "Stessa posizione, altra strada",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;gira&quot;:1,&quot;mosse&quot;:[&quot;e2e4&quot;,&quot;c7c5&quot;,&quot;g1f3&quot;,&quot;b8c6&quot;,&quot;d2d4&quot;,&quot;c5d4&quot;,&quot;f3d4&quot;,&quot;g8f6&quot;,&quot;b1c3&quot;,&quot;d7d6&quot;],&quot;note&quot;:{&quot;8&quot;:&quot;Attacca e4, e il Bianco deve difenderlo.&quot;,&quot;10&quot;:&quot;La stessa posizione si raggiunge con 2… d6 e 5… Cc6.&quot;},&quot;si&quot;:&quot;Due strade, una posizione. È una trasposizione.&quot;,&quot;id&quot;:&quot;sc69-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Si arriva alla stessa posizione anche giocando il pedone in d6 alla seconda mossa e il cavallo in c6 alla quinta.",
     "t": "Gioca queste mosse. Il Nero sviluppa prima il cavallo in c6 e solo dopo spinge il pedone in d6."
    },
    {
     "l": 2,
     "s": "5…&nbsp;dxe5",
     "tito": "Il pedone sospeso",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -&quot;,&quot;prima&quot;:&quot;e4e5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d6e5&quot;],&quot;no&quot;:{&quot;d8a5&quot;:&quot;Lo scacco riguadagna il pedone, ma poi la donna resta esposta e il Bianco si sviluppa attaccandola. C’è una cattura più semplice, che attacca anche un pezzo.&quot;,&quot;f6e4&quot;:&quot;Il cavallo resta senza un sostegno sicuro. Il pedone in e5 si può prendere subito.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;e5&quot;,&quot;d4&quot;,1]]},&quot;si&quot;:&quot;Un pedone guadagnato e il cavallo in d4 attaccato.&quot;,&quot;altro&quot;:&quot;Quale pedone nero può catturare in e5?&quot;,&quot;id&quot;:&quot;sc69-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e5 non ha difensori. Il pedone d lo cattura e attacca anche il cavallo in d4, che deve spostarsi. Se il Bianco cambia le donne in d8, deve ancora salvare il cavallo e resta con un pedone in meno.",
     "t": "Il Bianco ha spinto in e5 e attacca il cavallo. Trova la cattura migliore."
    },
    {
     "l": 2,
     "s": "5.&nbsp;c4",
     "tito": "Se il Nero non attacca e4",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -&quot;,&quot;prima&quot;:&quot;g7g6&quot;,&quot;sol&quot;:[&quot;c2c4&quot;],&quot;no&quot;:{&quot;b1c3&quot;:&quot;È una buona mossa di sviluppo e controlla d5, ma chiude la strada al pedone c. Qui si chiede una spinta di pedone.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;c4&quot;,&quot;e4&quot;],&quot;r&quot;:[&quot;d5&quot;]},&quot;si&quot;:&quot;La liberazione in d5 diventa molto difficile. Ecco perché di solito il Nero gioca prima il cavallo in f6.&quot;,&quot;altro&quot;:&quot;Quale pedone può affiancare quello in e4 e guardare la stessa casa d5?&quot;,&quot;id&quot;:&quot;sc69-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Con i pedoni in c4 ed e4 il Bianco controlla d5 due volte. Giocando 4… Cf6 il Nero lo avrebbe obbligato a difendere e4 con il cavallo in c3, e il cavallo avrebbe sbarrato la strada al pedone c.",
     "t": "Questa volta alla quarta mossa il Nero non ha attaccato e4 con il cavallo. Il pedone c bianco è ancora libero. Gioca la spinta che rinforza il controllo di <b>d5</b>."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nella Siciliana aperta il Bianco gioca Cf3 e poi d4.&quot;,1,&quot;È la strada più frequente.&quot;],[&quot;Nel Dragone l’alfiere di re nero va in e7.&quot;,0,&quot;Va in g7, sulla diagonale lunga.&quot;],[&quot;Con i pedoni in d6 ed e5 il Nero non ha case deboli.&quot;,0,&quot;Nessun pedone nero può più controllare d5.&quot;],[&quot;Con i pedoni in d6 ed e6 il Nero controlla d5 e f5.&quot;,1,&quot;È il compito del pedone in e6.&quot;]],&quot;id&quot;:&quot;sc69-14&quot;}\"></div>",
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
     "s": "d6, e7, f7, g6, h7",
     "tito": "Il dorso del drago",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d6&quot;,&quot;e7&quot;,&quot;f7&quot;,&quot;g6&quot;,&quot;h7&quot;],&quot;si&quot;:&quot;I pedoni in a7 e b7 restano fuori dal disegno.&quot;,&quot;aiuto&quot;:&quot;Parti da h7 e vai verso il centro.&quot;,&quot;id&quot;:&quot;sc69-15&quot;}\"></div>",
     "nr": 1,
     "sv": "I cinque pedoni formano una linea spezzata che scende e risale.",
     "t": "Tocca i cinque pedoni neri che danno il nome alla variante."
    },
    {
     "l": 2,
     "s": "7.&nbsp;Ab5+",
     "tito": "Un salto affrettato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -&quot;,&quot;prima&quot;:&quot;f6g4&quot;,&quot;sol&quot;:[&quot;f1b5&quot;],&quot;si&quot;:&quot;Il re al centro rende sbagliata una mossa che sembrava naturale.&quot;,&quot;altro&quot;:&quot;Il re nero è ancora in e8. Cerca uno scacco.&quot;,&quot;id&quot;:&quot;sc69-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero voleva cambiare l’alfiere in e3. Lo scacco lo obbliga a interporre un pezzo. Se è l’alfiere in d7 la donna cattura il cavallo in g4, se è il cavallo in c6 il Bianco prende lì due volte, la seconda con scacco, e guadagna la torre in a8.",
     "t": "Il Nero ha attaccato l’alfiere in e3 prima di arroccare. Trova la mossa che lo punisce."
    },
    {
     "l": 2,
     "s": "9.&nbsp;Cb3",
     "tito": "La ritirata del cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk2r/pp2ppbp/2np1np1/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b kq -&quot;,&quot;prima&quot;:&quot;e8g8&quot;,&quot;sol&quot;:[&quot;d4b3&quot;],&quot;no&quot;:{&quot;d4f3&quot;:&quot;La colonna d si apre, ma il cavallo non controlla a5.&quot;,&quot;d4c6&quot;:&quot;Il cambio rinforza il centro nero, perché il pedone b riprende verso d5.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;d5&quot;,&quot;a5&quot;],&quot;fr&quot;:[[&quot;d1&quot;,&quot;d5&quot;],[&quot;b3&quot;,&quot;a5&quot;]]},&quot;si&quot;:&quot;Un passo indietro che apre la colonna alla donna e sorveglia a5.&quot;,&quot;altro&quot;:&quot;Da quale casa il cavallo controlla a5 e lascia libera la colonna d?&quot;,&quot;id&quot;:&quot;sc69-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il cavallo in d4 la donna non vede d5. Dopo la ritirata la spinta del Nero incontra la donna e il pedone e4, e il cavallo nero passa più a fatica da a5.",
     "t": "Il Nero prepara la spinta in d5 e il salto del cavallo in a5. Trova la ritirata del cavallo d4 che ostacola tutti e due i piani."
    },
    {
     "l": 2,
     "s": "7…&nbsp;Ch5",
     "tito": "Dove va il cavallo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqk2r/pp2ppbp/3p1np1/8/3NPP2/2N5/PPP3PP/R1BQKB1R w KQkq -&quot;,&quot;prima&quot;:&quot;e4e5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f6h5&quot;],&quot;no&quot;:{&quot;f6d5&quot;:&quot;Dopo il cambio in d5 e lo scacco dell’alfiere in b5 il Nero è in difficoltà.&quot;,&quot;d6e5&quot;:&quot;Dopo fxe5 il cavallo deve ancora muoversi, e lo scacco in b5 diventa pericoloso.&quot;},&quot;si&quot;:&quot;Un cavallo sul bordo, ma con un bersaglio.&quot;,&quot;altro&quot;:&quot;Quale casa permette al cavallo di attaccare un pedone?&quot;,&quot;id&quot;:&quot;sc69-18&quot;}\"></div>",
     "nr": 1,
     "sv": "In h5 il cavallo attacca f4 e il pedone in e5 resta sotto pressione. In d5 invece verrebbe cambiato, e lo scacco in b5 metterebbe il re in difficoltà.",
     "t": "Il pedone attacca il cavallo in f6. Trova la risposta consigliata nel paragrafo."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;L’alfiere in g7 e la torre in c8 puntano entrambi verso c3.&quot;,1,&quot;È l’incrocio più importante del Dragone.&quot;],[&quot;Con l’alfiere in e2 il Bianco prepara di solito l’arrocco lungo.&quot;,0,&quot;Prepara quello corto.&quot;],[&quot;La mossa f4 toglie la casa e5 al cavallo nero.&quot;,1,&quot;E prepara f5.&quot;],[&quot;L’alfiere bianco in g2 serve ad attaccare h7.&quot;,0,&quot;Serve a controllare d5.&quot;]],&quot;id&quot;:&quot;sc69-19&quot;}\"></div>",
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
     "s": "17…&nbsp;e4",
     "tito": "La spinta con un pezzo attaccato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2r2k1/ppq2pbp/5np1/3pp3/2b1PP2/1PN1BB2/P1PQ2PP/2R1R1K1 w - -&quot;,&quot;prima&quot;:&quot;e4d5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e5e4&quot;],&quot;no&quot;:{&quot;c4d5&quot;:&quot;I cavalli e gli alfieri si cambiano in d5 e alla fine il Nero ha un pezzo in meno.&quot;,&quot;c4a6&quot;:&quot;L’alfiere si salva, ma il Bianco prende in e5 e resta con due pedoni in più.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;e4&quot;,&quot;f3&quot;,1],[&quot;g7&quot;,&quot;c3&quot;,1]]},&quot;si&quot;:&quot;Un attacco in cambio di un attacco.&quot;,&quot;altro&quot;:&quot;Quale mossa di pedone apre la diagonale dell’alfiere in g7?&quot;,&quot;id&quot;:&quot;sc69-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e4 attacca l’alfiere f3 e apre la diagonale dell’alfiere g7 verso c3. Il Bianco può prendere l’alfiere in c4, ma il Nero riprende il pezzo in f3.",
     "t": "L’alfiere nero in c4 è attaccato, e il Bianco ha appena preso il pedone in d5. Trova l’idea di Botvinnik. Non salvare l’alfiere, attaccane un altro."
    },
    {
     "l": 2,
     "s": "21…&nbsp;f2+",
     "tito": "Il pedone che apre la porta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2r2k1/pp3pbp/6p1/q1PP4/5Pn1/2N1Bp2/P1PQ2PP/2RR2K1 w - -&quot;,&quot;prima&quot;:&quot;e3d4&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f3f2&quot;],&quot;si&quot;:&quot;Un pedone sulla sesta traversa del Bianco vale un attacco.&quot;,&quot;altro&quot;:&quot;Quale tuo pedone può dare scacco?&quot;,&quot;id&quot;:&quot;sc69-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco porta il re su una casa peggiore. Poi la donna arriva in a6 e l’alfiere viene catturato in d4.",
     "t": "Il Bianco ha appena messo l’alfiere in d4. Trova la mossa che lo punisce."
    },
    {
     "l": 2,
     "s": "22…&nbsp;Da6+",
     "tito": "L’altra diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2r2k1/pp3pbp/6p1/q1PP4/3B1Pn1/2N5/P1PQ1pPP/2RR2K1 w - -&quot;,&quot;prima&quot;:&quot;g1f1&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;a5a6&quot;],&quot;si&quot;:&quot;Da a6 la donna raggiunge f1, e poi potrà tornare sul lato di re.&quot;,&quot;altro&quot;:&quot;La tua donna può dare scacco lungo una diagonale.&quot;,&quot;id&quot;:&quot;sc69-22&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco da a6 e il Bianco deve interporre la propria in e2. Subito dopo l’alfiere prende in d4.",
     "t": "Il re è andato in f1. Continua l’attacco."
    },
    {
     "l": 2,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La mossa b3 ha tolto il sostegno al cavallo in c3.&quot;,1,&quot;Da quel momento l’alfiere g7 ha un bersaglio.&quot;],[&quot;La torre nera in d8 preparava la spinta in d5.&quot;,1,&quot;Sostiene il pedone e guarda la donna in d2.&quot;],[&quot;Dopo 18. bxc4 il Nero ha perso un pezzo per sempre.&quot;,0,&quot;Lo riprende subito in f3.&quot;],[&quot;Botvinnik ha vinto grazie a un finale migliore.&quot;,0,&quot;Ha vinto con un attacco diretto al re.&quot;]],&quot;id&quot;:&quot;sc69-23&quot;}\"></div>",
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
     "s": "6.&nbsp;f3 Ag7 7.&nbsp;Ae3 0-0 8.&nbsp;Dd2 Cc6 9.&nbsp;0-0-0",
     "tito": "La disposizione del Bianco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -&quot;,&quot;mosse&quot;:[&quot;f2f3&quot;,&quot;f8g7&quot;,&quot;c1e3&quot;,&quot;e8g8&quot;,&quot;d1d2&quot;,&quot;b8c6&quot;,&quot;e1c1&quot;],&quot;note&quot;:{&quot;1&quot;:&quot;Il cavallo nero non può più saltare in g4 senza perdita.&quot;,&quot;5&quot;:&quot;Donna e alfiere guardano h6.&quot;},&quot;si&quot;:&quot;Ora può partire il pedone h.&quot;,&quot;id&quot;:&quot;sc69-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Prima il centro, poi la batteria di donna e alfiere verso h6, infine il re al sicuro sull’altro lato.",
     "t": "Costruisci l’attacco Jugoslavo. Gioca le mosse per il Bianco e per il Nero."
    },
    {
     "l": 1,
     "s": "e4, g4",
     "tito": "A che serve f3?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N2P2/PPP3PP/R1BQKB1R b KQkq -&quot;,&quot;sol&quot;:[&quot;e4&quot;,&quot;g4&quot;],&quot;si&quot;:&quot;Un pedone, due lavori.&quot;,&quot;aiuto&quot;:&quot;Un pedone bianco controlla le due case in diagonale davanti a sé.&quot;,&quot;id&quot;:&quot;sc69-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone sostiene e4 e toglie g4 al cavallo nero. Senza f3 il cavallo potrebbe saltare in g4 e cambiare l’alfiere in e3, il pezzo che deve andare in h6.",
     "t": "Il pedone in f3 fa due lavori. Tocca le due case che controlla. In una c’è un pedone da sostenere, nell’altra vorrebbe saltare il cavallo nero."
    },
    {
     "l": 2,
     "s": "8…&nbsp;Db6",
     "tito": "La punizione",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk2r/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R w KQkq -&quot;,&quot;prima&quot;:&quot;f1c4&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d8b6&quot;],&quot;si&quot;:&quot;Due bersagli in una mossa, b2 e d4.&quot;,&quot;altro&quot;:&quot;Il cavallo in d4 è difeso dall’alfiere e dalla donna. Aggiungi un attaccante.&quot;,&quot;id&quot;:&quot;sc69-26&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna attacca b2 e d4. Se il Bianco gioca la donna in d2 o ritira l’alfiere in b3, il cavallo prende in e4 e il Nero guadagna un pedone.",
     "t": "Il Bianco ha giocato l’alfiere in c4 troppo presto. Trova la mossa che mette in difficoltà i suoi pezzi al centro."
    },
    {
     "l": 2,
     "s": "9…&nbsp;Cxe4",
     "tito": "La grande diagonale si apre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1k2r/pp2ppbp/1qnp1np1/8/2BNP3/2N1BP2/PPP3PP/R2QK2R w KQkq -&quot;,&quot;prima&quot;:&quot;d1d2&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f6e4&quot;],&quot;si&quot;:&quot;Un attacco di scoperta sul cavallo in d4.&quot;,&quot;altro&quot;:&quot;Quale pezzo chiude la diagonale all’alfiere in g7?&quot;,&quot;id&quot;:&quot;sc69-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo cattura un pedone e scopre l’alfiere. In d4 il Nero ha tre attaccanti. Se il cavallo bianco prende in e4, l’alfiere cattura in d4 e il Nero ha un pedone in più.",
     "t": "Il Bianco ha difeso b2 con la donna. Guadagna un pedone."
    },
    {
     "l": 3,
     "s": "13…&nbsp;Txc3",
     "tito": "Adesso o mai più",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2rq1rk1/pp1bpp1p/3p1npb/4n3/3NP2P/1BN2P2/PPPQ2P1/R3K2R w KQ -&quot;,&quot;prima&quot;:&quot;d2h6&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c8c3&quot;],&quot;no&quot;:{&quot;d8a5&quot;:&quot;È una buona mossa, ma prepara soltanto il sacrificio. Qui si chiede di giocarlo subito.&quot;},&quot;si&quot;:&quot;Due punti in cambio dell’iniziativa.&quot;,&quot;altro&quot;:&quot;Quale pezzo bianco regge la posizione sul lato di donna?&quot;,&quot;id&quot;:&quot;sc69-28&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco minaccia di aprire la colonna h con h5. Il sacrificio rovina i pedoni in c2 e c3, e la donna in a5 costringe quella bianca a tornare in d2.",
     "t": "Il Bianco ha portato la donna in h6. Trova il sacrificio tipico del Dragone."
    },
    {
     "l": 2,
     "s": "18.&nbsp;Txh8+ Rg7 19.&nbsp;Dh6#",
     "tito": "La colonna h aperta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3rBkb/pp2pp2/2bp1np1/q7/2B1P1P1/2N2P2/PPPQ4/2KR3R b - -&quot;,&quot;prima&quot;:&quot;g8f8&quot;,&quot;linea&quot;:[&quot;h1h8&quot;,&quot;f8g7&quot;,&quot;d2h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc69-29&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura l’alfiere in h8 con scacco. Se il re va in g7 per attaccarla, la donna entra in h6 e dà matto, protetta proprio dalla torre. Se il cavallo si interpone in g8, la donna dà matto nella stessa casa.",
     "t": "Il Nero non ha fatto in tempo a contrattaccare. Tocca al Bianco. Matto in due mosse.",
     "tag": "Lichess M1dvc"
    },
    {
     "l": 2,
     "s": "a) V · b) V · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nell’attacco Jugoslavo il pedone in g6 è il gancio per la spinta in h5.&quot;,1,&quot;La colonna h si apre proprio lì.&quot;],[&quot;L’alfiere in c4 ostacola la spinta del Nero in d5.&quot;,1,&quot;È la ragione principale della mossa.&quot;],[&quot;Il cambio degli alfieri in h6 conviene soprattutto al Nero.&quot;,0,&quot;Gli toglie il miglior difensore del re.&quot;],[&quot;Dopo il sacrificio in c3 il Nero ha due punti in meno.&quot;,1,&quot;Ha dato una torre per un cavallo.&quot;]],&quot;id&quot;:&quot;sc69-30&quot;}\"></div>",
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
     "s": "8…&nbsp;d5",
     "tito": "Due passi in uno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pp1pppbp/2n2np1/8/3NP3/2N1B3/PPP1BPPP/R2QK2R w KQ -&quot;,&quot;prima&quot;:&quot;e1g1&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d7d5&quot;],&quot;si&quot;:&quot;È il senso della parola «accelerato».&quot;,&quot;altro&quot;:&quot;Qual è la spinta liberatrice della Siciliana?&quot;,&quot;id&quot;:&quot;sc69-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone parte da d7 e arriva in d5 con una sola mossa. I cambi al centro portano alla parità.",
     "t": "Il Nero non ha ancora mosso il pedone d. Approfittane."
    },
    {
     "l": 2,
     "s": "d4",
     "tito": "La casa scoperta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pp2ppbp/2np1np1/8/2PNP3/2N1B3/PP2BPPP/R2QK2R w KQ -&quot;,&quot;sol&quot;:[&quot;d4&quot;],&quot;si&quot;:&quot;I pezzi neri guardano d4 con l’alfiere in g7 e con il cavallo in c6.&quot;,&quot;aiuto&quot;:&quot;È la casa fra i due pedoni.&quot;,&quot;id&quot;:&quot;sc69-32&quot;}\"></div>",
     "nr": 1,
     "sv": "I pedoni in c4 ed e4 controllano b5, d5 e f5. Nessun pedone bianco potrà più difendere d4.",
     "t": "Con i pedoni in c4 ed e4 una casa centrale del Bianco non può più essere difesa da un pedone. Toccala."
    },
    {
     "l": 1,
     "s": "8…&nbsp;Cxd4",
     "tito": "Il cavallo offerto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk2r/pp1pppbp/2n3p1/8/2PNP1n1/2N1B3/PP3PPP/R2QKB1R w KQkq -&quot;,&quot;prima&quot;:&quot;d1g4&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c6d4&quot;],&quot;no&quot;:{&quot;g7d4&quot;:&quot;Dopo il cambio in d4 perdi l’alfiere del fianchetto e le case scure intorno al re.&quot;},&quot;si&quot;:&quot;Ora il cavallo minaccia anche lo scacco in c2.&quot;,&quot;altro&quot;:&quot;Guarda chi difendeva il cavallo bianco in d4.&quot;,&quot;id&quot;:&quot;sc69-33&quot;}\"></div>",
     "nr": 1,
     "sv": "La cattura riprende il pezzo, e dal centro il cavallo guarda c2. Il Nero ha cambiato un cavallo, come desiderava.",
     "t": "Il Bianco ha preso il cavallo in g4. Riprendi il pezzo nel modo migliore."
    },
    {
     "l": 2,
     "s": "13.&nbsp;Axf7+ Rxf7 14.&nbsp;Dxd8",
     "tito": "Il difensore distratto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqnrk1/p3ppbp/6p1/3BP3/5P2/8/PPP3PP/R1BQ1RK1 b - -&quot;,&quot;prima&quot;:&quot;a8b8&quot;,&quot;linea&quot;:[&quot;d5f7&quot;,&quot;g8f7&quot;,&quot;d1d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc69-34&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere cattura in f7 con scacco e costringe il re a uscire. Da quel momento nessuno difende più la donna in d8, e la colonna d è aperta.",
     "t": "Da un Dragone accelerato. Tocca al Bianco. Guadagna la donna.",
     "tag": "Lichess ac4G9"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nel Dragone accelerato il Nero spera di giocare d5 in una mossa sola.&quot;,1,&quot;Risparmia il passaggio per d6.&quot;],[&quot;La formazione Maróczy vince da sola.&quot;,0,&quot;Dà un piccolo vantaggio di spazio.&quot;],[&quot;Nella formazione Maróczy al Nero conviene cambiare qualche pezzo.&quot;,1,&quot;Ha meno spazio e i suoi pezzi si ostacolano.&quot;],[&quot;Con il cavallo in c3 il Bianco può ancora spingere subito in c4.&quot;,0,&quot;Il cavallo gli sbarra la strada.&quot;]],&quot;id&quot;:&quot;sc69-35&quot;}\"></div>",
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
     "l": 2,
     "s": "30.&nbsp;Ce6+",
     "tito": "La forchetta finale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5r2/2q1p1k1/p5p1/1pp2QN1/3b4/1P6/P5PP/2R2R1K b - -&quot;,&quot;prima&quot;:&quot;f8f5&quot;,&quot;sol&quot;:[&quot;g5e6&quot;],&quot;si&quot;:&quot;Il sacrificio di donna era un prestito.&quot;,&quot;altro&quot;:&quot;Cerca un salto di cavallo che attacchi due pezzi.&quot;,&quot;id&quot;:&quot;sc69-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco al re in g7 e attacca la donna in c7. Dopo la cattura della donna il Bianco ha un vantaggio di materiale decisivo.",
     "t": "Supponiamo che Parma non abbandoni e riprenda la donna con la torre. Trova la risposta."
    },
    {
     "l": 2,
     "s": "30.&nbsp;Ce6+",
     "tito": "E con il pedone?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5r2/2q1p1k1/p5p1/1pp2QN1/3b4/1P6/P5PP/2R2R1K b - -&quot;,&quot;prima&quot;:&quot;g6f5&quot;,&quot;sol&quot;:[&quot;g5e6&quot;],&quot;no&quot;:{&quot;f1f5&quot;:&quot;Il Nero riprende e il Bianco resta senza la donna. Prima bisogna recuperarla.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;e6&quot;,&quot;c7&quot;,1],[&quot;e6&quot;,&quot;g7&quot;,1]]},&quot;si&quot;:&quot;Cambia la ripresa, non la risposta. Il cavallo attacca re e donna.&quot;,&quot;altro&quot;:&quot;Il cavallo e la donna nera sono ancora allo stesso posto.&quot;,&quot;id&quot;:&quot;sc69-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in g5 raggiunge e6 in entrambi i casi. Nessun pezzo nero controlla quella casa. Il Bianco cattura la donna e resta con molto materiale in più.",
     "t": "Questa volta il Nero riprende in f5 con il pedone g. Vale ancora la risposta di prima?"
    },
    {
     "l": 1,
     "s": "a5",
     "tito": "La donna isolata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1r3k1/3bppb1/p2p1np1/qpP5/4P3/1PN1B3/P2QB1PP/2R2RK1 b - -&quot;,&quot;sol&quot;:[&quot;a5&quot;],&quot;si&quot;:&quot;Il pedone in c5 le chiude la strada.&quot;,&quot;aiuto&quot;:&quot;È il pezzo più forte, ed è lontano dal suo re.&quot;,&quot;id&quot;:&quot;sc69-38&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna è entrata in a5 all’undicesima mossa e ha dovuto aspettare la ventisettesima per tornare a difendere.",
     "t": "Dopo 17. c5 un pezzo nero ha perso la sua traversa di ritorno verso il lato di re. Toccalo."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Dopo 5. c4 il Bianco controlla d5 con due pedoni.&quot;,1,&quot;È la formazione Maróczy.&quot;],[&quot;Un centro solido impedisce al Bianco di attaccare sul lato di re.&quot;,0,&quot;Al contrario, glielo permette.&quot;],[&quot;Alla ventesima mossa il Nero poteva riprendere la torre in a8 con gioco pari.&quot;,1,&quot;Ha preferito l’attacco, che non bastava.&quot;],[&quot;Tal ha vinto perché aveva un pedone passato.&quot;,0,&quot;Ha vinto con un attacco e una forchetta.&quot;]],&quot;id&quot;:&quot;sc69-39&quot;}\"></div>",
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
     "s": "7.&nbsp;Axf6",
     "tito": "Perché non g6?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqkb1r/pp2pppp/2np1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -&quot;,&quot;prima&quot;:&quot;g7g6&quot;,&quot;sol&quot;:[&quot;g5f6&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;d6&quot;],&quot;fr&quot;:[[&quot;e7&quot;,&quot;f6&quot;]]},&quot;si&quot;:&quot;Il pedone e7 dovrà riprendere e d6 resterà debole. Per questo si preferisce il pedone in e6.&quot;,&quot;altro&quot;:&quot;Che cosa attacca l’alfiere in g5?&quot;,&quot;id&quot;:&quot;sc69-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la cattura il Nero deve riprendere con il pedone e7. Restano pedoni doppiati sulla colonna f e il pedone d6 non ha più il sostegno di altri pedoni.",
     "t": "Nella variante Classica il Nero ha giocato il pedone in g6, come in un Dragone. Trova la cattura che gli rovina i pedoni."
    },
    {
     "l": 3,
     "s": "10…&nbsp;Cxe4",
     "tito": "Un difensore finto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pp2bpp1/2nppn1p/8/4P2B/1NN5/PPPQ1PPP/R3KB1R w KQ -&quot;,&quot;prima&quot;:&quot;e1c1&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f6e4&quot;],&quot;si&quot;:&quot;L’alfiere in h4 non aveva difensori.&quot;,&quot;altro&quot;:&quot;L’inchiodatura del cavallo in f6 è relativa. Che cosa scopre se si muove?&quot;,&quot;id&quot;:&quot;sc69-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo prende un pedone, attacca la donna e scopre l’alfiere in h4. Il Bianco non può salvare tutto.",
     "t": "Il Bianco ha appena arroccato lungo. Trova la mossa che guadagna un pedone."
    },
    {
     "l": 3,
     "s": "14.&nbsp;Axe7",
     "tito": "La casa sbagliata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r4rk1/pp1bbppp/4pn2/q3P1B1/2BQ4/2N5/PPP3PP/2KR3R b - -&quot;,&quot;prima&quot;:&quot;f6d5&quot;,&quot;sol&quot;:[&quot;g5e7&quot;],&quot;si&quot;:&quot;Il Nero non riesce a riprendere tutto.&quot;,&quot;altro&quot;:&quot;Quale cattura è disponibile sulla diagonale del tuo alfiere?&quot;,&quot;id&quot;:&quot;sc69-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in d5 difende e7, ma l’alfiere in d7 resta attaccato dalla donna. Se il Nero riprende in e7, la donna cattura in d7. Se cattura in c3, il Bianco riprende e resta con un pezzo in più.",
     "t": "Nella variante Rauzer il Nero ha risposto con il cavallo in d5, invece che con l’alfiere in c6. Guadagna un pezzo."
    },
    {
     "l": 2,
     "s": "14.&nbsp;Cxc6 Axc6 15.&nbsp;Txd8+",
     "tito": "Togliere il sostegno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2N1k1r/p2b1ppp/2n1p3/8/3NP1n1/8/PPPR1PPP/2K2B1R b - -&quot;,&quot;prima&quot;:&quot;a8d8&quot;,&quot;linea&quot;:[&quot;d4c6&quot;,&quot;d7c6&quot;,&quot;d2d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc69-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c6 protegge la torre in d8. Il Bianco lo cattura e libera intanto la colonna d. Se l’alfiere riprende, abbandona d7 e la torre bianca entra in d8 con scacco.",
     "t": "Dalla variante Classica, con le torri sulla colonna d. Tocca al Bianco. Guadagna materiale.",
     "tag": "Lichess wFIP2"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La variante Rauzer prepara l’arrocco lungo.&quot;,1,&quot;Con la donna in d2 e la torre in d1.&quot;],[&quot;Dopo 7. Cxc6 bxc6 8. e5 il Nero è perduto.&quot;,0,&quot;Anzi, con un gioco preciso sta bene.&quot;],[&quot;Nella variante Rauzer la torre in d1 preme sul pedone in d6.&quot;,1,&quot;È il punto più debole della struttura.&quot;],[&quot;Chi ha meno spazio di solito cambia volentieri i cavalli in d4.&quot;,1,&quot;Gli altri pezzi hanno più libertà.&quot;]],&quot;id&quot;:&quot;sc69-44&quot;}\"></div>",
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
     "s": "c5, d5, e5, f5",
     "tito": "La barriera",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pp3ppp/3ppn2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -&quot;,&quot;sol&quot;:[&quot;c5&quot;,&quot;d5&quot;,&quot;e5&quot;,&quot;f5&quot;],&quot;si&quot;:&quot;Quattro case vicine, senza buchi.&quot;,&quot;aiuto&quot;:&quot;Un pedone nero controlla le due case in diagonale davanti a sé, verso il Bianco.&quot;,&quot;id&quot;:&quot;sc69-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d6 controlla c5 ed e5, quello in e6 controlla d5 e f5.",
     "t": "Tocca le quattro case controllate dai pedoni neri in d6 ed e6."
    },
    {
     "l": 1,
     "s": "b5",
     "tito": "La mossa a6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;rnbqkb1r/pp3ppp/3ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -&quot;,&quot;prima&quot;:&quot;a7a6&quot;,&quot;sol&quot;:[&quot;b5&quot;],&quot;per&quot;:{&quot;b6&quot;:&quot;Un pedone nero avanza verso il basso. La casa b6 è di fianco, non davanti.&quot;,&quot;a5&quot;:&quot;Il pedone può andarci, ma non la controlla. I pedoni catturano in diagonale.&quot;,&quot;a4&quot;:&quot;È troppo lontana, il pedone in a6 non la raggiunge.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;b5&quot;],&quot;fr&quot;:[[&quot;b7&quot;,&quot;b5&quot;]]},&quot;si&quot;:&quot;È anche la casa della futura spinta del pedone b. Intanto la donna può stare tranquilla in c7.&quot;,&quot;aiuto&quot;:&quot;Quale casa controlla il pedone in a6?&quot;,&quot;id&quot;:&quot;sc69-46&quot;}\"></div>",
     "nr": 1,
     "sv": "I cavalli bianchi non possono più disturbare la donna in c7 o il pedone in d6 saltando in b5. Più tardi il Nero ci arriverà con il pedone b.",
     "t": "Nella Scheveningen il Nero gioca quasi sempre il pedone in a6. Tocca la casa che questa mossa toglie ai pezzi bianchi."
    },
    {
     "l": 3,
     "s": "24.&nbsp;Df7+ Txf7 25.&nbsp;Txf7+ Rh8 26.&nbsp;Ad4+",
     "tito": "Geller conclude",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/1pqbb2p/p2p2pN/3p2Pn/P3P3/4B3/1PP2Q1P/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;g8g7&quot;,&quot;linea&quot;:[&quot;f2f7&quot;,&quot;f8f7&quot;,&quot;f1f7&quot;,&quot;g7h8&quot;,&quot;e3d4&quot;],&quot;si&quot;:&quot;Una donna in cambio di un re senza difese.&quot;,&quot;id&quot;:&quot;sc69-47&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna attira la torre in f7, la torre bianca riprende con scacco e l’alfiere completa l’attacco sulla grande diagonale. Il Nero deve restituire tutto il materiale, e non basta.",
     "t": "Il re nero è andato in g7. Trova la combinazione, tre mosse."
    },
    {
     "l": 2,
     "s": "15…&nbsp;Dxc3+ 16.&nbsp;Rb1 Dxb2#",
     "tito": "Il re dietro un pedone inchiodato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/pb3pp1/2p1p2p/8/2q3P1/b1P1BQ2/PP3PBP/R3K1R1 w Qkq -&quot;,&quot;prima&quot;:&quot;e1c1&quot;,&quot;linea&quot;:[&quot;c4c3&quot;,&quot;c1b1&quot;,&quot;c3b2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc69-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in b2 è inchiodato sul re dall’alfiere in a3 e non può catturare in c3. La donna prende con scacco e poi dà matto in b2, protetta dall’alfiere.",
     "t": "Da una Scheveningen con l’arrocco lungo. Tocca al Nero. Matto in due mosse.",
     "tag": "Lichess th1tp"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nella Scheveningen i pedoni neri centrali stanno in d6 ed e6.&quot;,1,&quot;È il piccolo centro.&quot;],[&quot;La Scheveningen dà al Nero molto spazio.&quot;,0,&quot;Ha poco spazio, ma una struttura solida.&quot;],[&quot;Geller ha giocato a4 per fermare la spinta in b5.&quot;,1,&quot;Prima di attaccare ha frenato il contrattacco.&quot;],[&quot;Spostare la torre da f8 a c8 è sempre senza rischi.&quot;,0,&quot;In questa partita ha indebolito f7.&quot;]],&quot;id&quot;:&quot;sc69-49&quot;}\"></div>",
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
     "l": 1,
     "s": "7.&nbsp;g5",
     "tito": "Che cosa vuole g4?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pp3ppp/3ppn2/8/3NP1P1/2N5/PPP2P1P/R1BQKB1R b KQkq -&quot;,&quot;prima&quot;:&quot;a7a6&quot;,&quot;sol&quot;:[&quot;g4g5&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;g5&quot;,&quot;f6&quot;,1]]},&quot;si&quot;:&quot;Il cavallo deve andarsene. Meno pezzi neri al centro, meno possibilità di giocare d5.&quot;,&quot;altro&quot;:&quot;Che cosa succede se il pedone avanza ancora di una casa?&quot;,&quot;id&quot;:&quot;sc69-50&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in f6 attacca e4 e sostiene la spinta in d5. Dopo g5 deve lasciare il centro, e il Bianco ha guadagnato spazio sul lato di re.",
     "t": "Il Bianco ha giocato g4 e il Nero ha risposto sul lato di donna. Porta a termine l’idea dell’attacco Keres."
    },
    {
     "l": 2,
     "s": "6…&nbsp;Axg4",
     "tito": "Lo spazio dietro e6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -&quot;,&quot;prima&quot;:&quot;g2g4&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c8g4&quot;],&quot;no&quot;:{&quot;f6g4&quot;:&quot;Arriva lo scacco dell’alfiere in b5. Se il Nero si copre con l’alfiere in d7, la donna prende il cavallo in g4. Se si copre con il cavallo in c6, il Bianco vi cattura due volte e attacca la torre in a8.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;g4&quot;,&quot;e7&quot;],&quot;fr&quot;:[[&quot;g4&quot;,&quot;d1&quot;,1]]},&quot;si&quot;:&quot;L’alfiere prende il pedone e attacca anche la donna.&quot;,&quot;altro&quot;:&quot;Quale pezzo nero vede g4 proprio perché il pedone e non si è mosso?&quot;,&quot;id&quot;:&quot;sc69-51&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il pedone in e7 l’alfiere in c8 vede g4 e cattura il pedone. Nella Scheveningen il pedone in e6 gli chiude la diagonale, e per questo lì la spinta è buona.",
     "t": "Il Bianco ha giocato g4 contro un <b>Dragone</b>, dove il pedone nero è ancora in e7. Trova la cattura che guadagna un pedone senza rischi."
    },
    {
     "l": 2,
     "s": "29.&nbsp;Txd5",
     "tito": "La torre di Karpov",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3k2r/1p3p2/p2p1b1B/3nq2P/8/2PR4/PP1QB3/R2K4 b kq -&quot;,&quot;prima&quot;:&quot;h8h6&quot;,&quot;sol&quot;:[&quot;d3d5&quot;],&quot;si&quot;:&quot;Il cavallo cade e la donna nera deve muoversi.&quot;,&quot;altro&quot;:&quot;Quale cattura attacca nello stesso tempo la donna nera?&quot;,&quot;id&quot;:&quot;sc69-52&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre prende il cavallo e attacca la donna. La cattura immediata in h6 con la donna permetterebbe al cavallo di saltare in f4 e attaccare la torre in d3.",
     "t": "Il Nero ha appena catturato in h6 e attacca la tua donna da lontano. Trova la risposta di Karpov."
    },
    {
     "l": 3,
     "s": "32.&nbsp;Dxh6",
     "tito": "Due torri a confronto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3k3/1p3p2/p2p1b1r/7P/8/2PR4/PPKQB3/R6q b q -&quot;,&quot;prima&quot;:&quot;h1a1&quot;,&quot;sol&quot;:[&quot;d2h6&quot;],&quot;no&quot;:{&quot;d2e3&quot;:&quot;È uno scacco utile, ma il Nero si copre con l’alfiere e guadagna tempo. La torre in h6 è da prendere subito.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;e8&quot;]},&quot;si&quot;:&quot;Una torre per una torre, e adesso la donna bianca è accanto al re nero.&quot;,&quot;altro&quot;:&quot;Controlla quali pezzi neri sono senza difesa.&quot;,&quot;id&quot;:&quot;sc69-53&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha catturato la torre in a1, il Bianco prende quella in h6, che nessuno difendeva. Il materiale torna pari, ma il re nero rimane solo, mentre la donna nera è lontana.",
     "t": "Il Nero ha appena preso la torre in a1. Karpov lo aveva previsto. Trova la sua risposta."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Contro l’attacco Keres il Nero deve reagire al centro.&quot;,1,&quot;Con d5 o con e5.&quot;],[&quot;Dopo g4 e g5 l’arrocco corto è la soluzione più sicura per il Nero.&quot;,0,&quot;Lì i pedoni bianchi sono già avanzati.&quot;],[&quot;Nella partita di Karpov il cavallo bianco è entrato in d5, casa indebolita da e5.&quot;,1,&quot;È il difetto della struttura con i pedoni in d6 ed e5.&quot;],[&quot;L’attacco Keres si gioca contro il Dragone.&quot;,0,&quot;Si gioca contro la struttura con il pedone in e6.&quot;]],&quot;id&quot;:&quot;sc69-54&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc69.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Posizioni di partite giocate su Lichess, tutte nate dalle varianti della Siciliana studiate nel capitolo.",
    "es": [
     {
      "l": 1,
      "s": "17…&nbsp;Da1+ 18.&nbsp;Cb1 Ca2#",
      "tito": "Il cavallo che aspettava",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/pb2ppbp/3p2p1/qp4P1/1n1BPP2/1PN2B2/1PPQ3P/2KR3R w - -&quot;,&quot;prima&quot;:&quot;d4g7&quot;,&quot;linea&quot;:[&quot;a5a1&quot;,&quot;c3b1&quot;,&quot;b4a2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc69-55&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna entra in a1 con scacco e il cavallo deve interporsi in b1. Così il re resta chiuso dai suoi pezzi, e il cavallo in a2 dà matto.",
      "t": "Da un Dragone accelerato con gli arrocchi opposti. Tocca al Nero. Matto in due mosse.",
      "tag": "Lichess mMzzT"
     },
     {
      "l": 2,
      "s": "10.&nbsp;Cc7+ Dxc7 11.&nbsp;Dxf7+ Rd8 12.&nbsp;Df8#",
      "tito": "Il punto f7",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqk1nr/pp1ppp1p/2n2bp1/3N2B1/2B1P3/5Q2/PPP2PPP/R3K2R b KQkq -&quot;,&quot;prima&quot;:&quot;f6g5&quot;,&quot;linea&quot;:[&quot;d5c7&quot;,&quot;d8c7&quot;,&quot;f3f7&quot;,&quot;e8d8&quot;,&quot;f7f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc69-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo dà scacco in c7 e attira la donna, che lascia l’ottava traversa. La donna bianca prende in f7 e poi entra in f8.",
      "t": "Da un Dragone accelerato. Tocca al Bianco. Matto in tre mosse.",
      "tag": "Lichess NLOs6"
     },
     {
      "l": 2,
      "s": "14…&nbsp;Ce5 15.&nbsp;Dg3 Dxe7",
      "tito": "Un salto con due bersagli",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r3rk1/pbqnppbp/2pp2p1/6B1/4P3/2NB1Q1P/PPP2PP1/1R2R1K1 w - -&quot;,&quot;prima&quot;:&quot;g5e7&quot;,&quot;linea&quot;:[&quot;d7e5&quot;,&quot;f3g3&quot;,&quot;c7e7&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc69-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo va in e5 e attacca la donna in f3. Intanto ha aperto la settima traversa, e la donna in c7 vede l’alfiere in e7. Quando la donna bianca si sposta, l’alfiere cade.",
      "t": "Da un Dragone. Tocca al Nero. Guadagna un pezzo.",
      "tag": "Lichess ZwfN8"
     },
     {
      "l": 2,
      "s": "14…&nbsp;Axg5+ 15.&nbsp;Rb1 cxd5",
      "tito": "Prima lo scacco",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/p3bppp/1qp5/3np1B1/2B1P3/2N5/PPP3PP/2KRQ2R w - -&quot;,&quot;prima&quot;:&quot;c3d5&quot;,&quot;linea&quot;:[&quot;e7g5&quot;,&quot;c1b1&quot;,&quot;c6d5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc69-58&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere in e7 è attaccato, ma può catturare per primo quello in g5, e lo fa con scacco. Il Bianco deve muovere il re, e solo dopo il pedone prende il cavallo in d5.",
      "t": "Dalla variante Rauzer. Tocca al Nero. Guadagna un pezzo.",
      "tag": "Lichess wQuyX"
     },
     {
      "l": 2,
      "s": "17.&nbsp;Dxc3 Txc3 18.&nbsp;Ad4",
      "tito": "La torre senza ritorno",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1k2r/1pqnpp2/p2p2pp/7n/4PP2/1NP1Q3/P1P2BPP/R4RK1 b k -&quot;,&quot;prima&quot;:&quot;c7c3&quot;,&quot;linea&quot;:[&quot;e3c3&quot;,&quot;c8c3&quot;,&quot;f2d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc69-59&quot;}\"></div>",
      "nr": 1,
      "sv": "Il Bianco cambia le donne in c3 e poi l’alfiere in d4 si mette fra le due torri nere, in c3 e in h8, e le attacca insieme lungo la stessa diagonale.",
      "t": "Da un Dragone. Tocca al Bianco. Guadagna materiale.",
      "tag": "Lichess 4QSCg"
     },
     {
      "l": 2,
      "s": "8.&nbsp;Cxc6 bxc6 9.&nbsp;Cxe4",
      "tito": "Due cavalli in presa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqk2r/pp1pppbp/2n2np1/8/3NP3/6N1/PPP2PPP/R1BQKB1R b KQkq -&quot;,&quot;prima&quot;:&quot;f6e4&quot;,&quot;linea&quot;:[&quot;d4c6&quot;,&quot;b7c6&quot;,&quot;g3e4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc69-60&quot;}\"></div>",
      "nr": 1,
      "sv": "Il Nero contava sull’attacco dell’alfiere al cavallo in d4. Il Bianco prende prima in c6, e dopo la ripresa cattura l’altro cavallo in e4.",
      "t": "Da un Dragone accelerato. Tocca al Bianco. Guadagna un pezzo.",
      "tag": "Lichess KX0Ve"
     },
     {
      "l": 3,
      "s": "14…&nbsp;Axb2+ 15.&nbsp;Cxb2 Dxb2+ 16.&nbsp;Rd1 Ag4+",
      "tito": "L’alfiere apre la porta",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r3rk1/p2bppbp/1qpp2pB/8/4n3/5P2/PPPQ2PP/2KNRB1R w - -&quot;,&quot;prima&quot;:&quot;f3e4&quot;,&quot;linea&quot;:[&quot;g7b2&quot;,&quot;d1b2&quot;,&quot;b6b2&quot;,&quot;c1d1&quot;,&quot;d7g4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc69-61&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere si sacrifica in b2, dove si incrociano la diagonale e la colonna b. La donna riprende con scacco, il re scappa in d1 e l’altro alfiere lo raggiunge da g4.",
      "t": "Da un Dragone. Tocca al Nero. Vinci materiale con un attacco al re.",
      "tag": "Lichess ZqlH3"
     },
     {
      "l": 3,
      "s": "12.&nbsp;Axf7+ Rxf7 13.&nbsp;Dd5+ Rg7 14.&nbsp;Axd8",
      "tito": "La donna scoperta",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqk2r/pp1p1p1p/2nQ1np1/4p1B1/2B1P1P1/8/PPP2P1P/RN2K2R b KQkq -&quot;,&quot;prima&quot;:&quot;f6e4&quot;,&quot;linea&quot;:[&quot;c4f7&quot;,&quot;e8f7&quot;,&quot;d6d5&quot;,&quot;f7g7&quot;,&quot;g5d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc69-62&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere si sacrifica in f7 e trascina fuori il re, che difendeva la donna in d8. Dopo lo scacco in d5 l’alfiere in g5 la cattura.",
      "t": "Da un Dragone accelerato. Tocca al Bianco. Guadagna la donna.",
      "tag": "Lichess p5O1x"
     },
     {
      "l": 3,
      "s": "19.&nbsp;Dxh7+ Rxh7 20.&nbsp;Th5+ Rg8 21.&nbsp;Th8#",
      "tito": "La torre di riserva",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2r2k1/pp2bp1p/2b1p1p1/3qR3/5P2/P1BB3Q/1PP3PP/5RK1 b - -&quot;,&quot;prima&quot;:&quot;d5d6&quot;,&quot;linea&quot;:[&quot;h3h7&quot;,&quot;g8h7&quot;,&quot;e5h5&quot;,&quot;h7g8&quot;,&quot;h5h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc69-63&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna si sacrifica in h7. Il pedone in g6 non può prendere la torre che dà scacco in h5, perché è inchiodato dall’alfiere in d3. L’altro alfiere, in c3, protegge la torre in h8.",
      "t": "Da una Scheveningen. Tocca al Bianco. Matto in tre mosse.",
      "tag": "Lichess 2znfX"
     },
     {
      "l": 3,
      "s": "19…&nbsp;Da1+ 20.&nbsp;Cb1 Dxb2+ 21.&nbsp;Axb2 Axb2#",
      "tito": "La diagonale del Dragone",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r3rk1/p3ppbp/2ppb1p1/q6P/3BP1P1/2N2P1R/1PPQ4/2KR4 w - -&quot;,&quot;prima&quot;:&quot;h5g6&quot;,&quot;linea&quot;:[&quot;a5a1&quot;,&quot;c3b1&quot;,&quot;a1b2&quot;,&quot;d4b2&quot;,&quot;g7b2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc69-64&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna dà scacco in a1 e poi si sacrifica in b2. L’alfiere bianco riprende e apre la grande diagonale, e l’alfiere in g7 dà matto dalla casa b2, sostenuto dalla torre.",
      "t": "Da un Dragone accelerato. Tocca al Nero. Matto in tre mosse.",
      "tag": "Lichess fONqC"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: la Siciliana aperta",
  "gruppi": [
   {
    "istr": "Venti problemi nati dal Dragone, dalla variante Classica, dalla Rauzer e dalla Scheveningen, dal più facile al più difficile. Ritroverai la grande diagonale, la colonna h, i pezzi indifesi e i re al centro.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b3k1/pp3p1p/5B2/2n1p3/4P3/8/PPPrB1PP/3R1RK1 b - -&quot;,&quot;prima&quot;:&quot;d2e2&quot;,&quot;linea&quot;:[&quot;d1d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre entra in d8. L’alfiere in f6 le fa da sostegno e toglie g7 al re.&quot;,&quot;id&quot;:&quot;li-Bfmnw&quot;,&quot;tit&quot;:&quot;Lichess Bfmnw · difficoltà 460&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1rk1/pp2ppbp/1q1p2p1/5P2/4P3/2N2P2/PPPQB2P/1K1R3R w - -&quot;,&quot;prima&quot;:&quot;c3d5&quot;,&quot;linea&quot;:[&quot;b6b2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere in g7 protegge la donna in b2, il matto più tipico del Dragone.&quot;,&quot;id&quot;:&quot;li-DXjCj&quot;,&quot;tit&quot;:&quot;Lichess DXjCj · difficoltà 528&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1rq2kb/pp1bp2p/2np2pB/3N2Pn/2B1P3/1N3P2/PPPQ4/R3K2R b KQ -&quot;,&quot;prima&quot;:&quot;c6e5&quot;,&quot;linea&quot;:[&quot;d5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Doppio scacco del cavallo e dell’alfiere in c4. L’alfiere in h6 toglie f8 al re.&quot;,&quot;id&quot;:&quot;li-fIrmt&quot;,&quot;tit&quot;:&quot;Lichess fIrmt · difficoltà 673&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rkR/1p1bppB1/p2p1np1/q7/3nP1P1/2r2P2/PPPQ4/2KR1B2 b - -&quot;,&quot;prima&quot;:&quot;g8g7&quot;,&quot;linea&quot;:[&quot;d2h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre in h8 sostiene la donna in h6. Il re non ha più il suo alfiere.&quot;,&quot;id&quot;:&quot;li-CkTTK&quot;,&quot;tit&quot;:&quot;Lichess CkTTK · difficoltà 679&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/pp1pppbp/6p1/q7/1n1Nn3/2N1B3/PPPQBPPP/1K1R3R w - -&quot;,&quot;prima&quot;:&quot;c3e4&quot;,&quot;linea&quot;:[&quot;a5a2&quot;,&quot;b1c1&quot;,&quot;a2a1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna prende in a2 e scende in a1. Il re in c1 è chiuso dai suoi stessi pezzi.&quot;,&quot;id&quot;:&quot;li-8EpFU&quot;,&quot;tit&quot;:&quot;Lichess 8EpFU · difficoltà 718&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqkb1r/p3p2p/2p2pp1/3np3/4Q3/3B4/PPP2PPP/RNB2RK1 b kq -&quot;,&quot;prima&quot;:&quot;c8d7&quot;,&quot;linea&quot;:[&quot;e4g6&quot;,&quot;h7g6&quot;,&quot;d3g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna si sacrifica in g6. L’alfiere riprende con matto, perché la diagonale verso e8 è indifesa.&quot;,&quot;id&quot;:&quot;li-TR7XM&quot;,&quot;tit&quot;:&quot;Lichess TR7XM · difficoltà 763&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b4k/p2rBB1p/2p3p1/4R3/6n1/2N5/PPP3P1/5R1K b - -&quot;,&quot;prima&quot;:&quot;g4e5&quot;,&quot;linea&quot;:[&quot;e7f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere arriva in f6 con matto. L’altro alfiere controlla g8.&quot;,&quot;id&quot;:&quot;li-gTR5d&quot;,&quot;tit&quot;:&quot;Lichess gTR5d · difficoltà 770&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k1nr/p2qppbp/6p1/3p4/8/1Q6/PPP1BPPP/RNB1K2R b KQkq -&quot;,&quot;prima&quot;:&quot;g8f6&quot;,&quot;linea&quot;:[&quot;e2b5&quot;,&quot;e8g8&quot;,&quot;b5d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna in d7 è inchiodata sul re e non può evitare la cattura.&quot;,&quot;id&quot;:&quot;li-4PZjM&quot;,&quot;tit&quot;:&quot;Lichess 4PZjM · difficoltà 856&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqk2r/p3ppbp/6p1/3n4/8/2N1B3/PPP2PPP/R2QK2R w KQkq -&quot;,&quot;prima&quot;:&quot;d1d5&quot;,&quot;linea&quot;:[&quot;g7c3&quot;,&quot;b2c3&quot;,&quot;d8d5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere elimina con scacco il cavallo che difendeva la donna in d5. Poi il Nero la cattura.&quot;,&quot;id&quot;:&quot;li-uNQXh&quot;,&quot;tit&quot;:&quot;Lichess uNQXh · difficoltà 926&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/B2bppbp/3p1np1/1p6/4P3/2N2P2/PPPQB1PP/1K1R3R w - -&quot;,&quot;prima&quot;:&quot;c3b5&quot;,&quot;linea&quot;:[&quot;d7b5&quot;,&quot;e2b5&quot;,&quot;a8a7&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il Nero elimina il cavallo che proteggeva l’alfiere in a7, poi lo cattura.&quot;,&quot;id&quot;:&quot;li-nm6Mw&quot;,&quot;tit&quot;:&quot;Lichess nm6Mw · difficoltà 931&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqkb1r/pp3pp1/2n2n1p/3p4/3N4/2N5/PPP1BPPP/R1BQR1K1 b kq -&quot;,&quot;prima&quot;:&quot;c6d4&quot;,&quot;linea&quot;:[&quot;e2b5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Doppio scacco. L’alfiere va in b5 e scopre la torre in e1.&quot;,&quot;id&quot;:&quot;li-rYeho&quot;,&quot;tit&quot;:&quot;Lichess rYeho · difficoltà 989&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/1bqpnpbp/p3p1p1/1p5P/1n2P1P1/1NN1BP2/PPPQ4/2KR1B1R w kq -&quot;,&quot;prima&quot;:&quot;c3b1&quot;,&quot;linea&quot;:[&quot;b4a2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo in a2 dà matto. Il re è chiuso dai suoi stessi pezzi.&quot;,&quot;id&quot;:&quot;li-SzEpH&quot;,&quot;tit&quot;:&quot;Lichess SzEpH · difficoltà 1026&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b4r/1p2ppkp/p1np1np1/2q5/4P3/1BN1BQ2/P1P2PPP/1R3RK1 b - -&quot;,&quot;prima&quot;:&quot;c5c3&quot;,&quot;linea&quot;:[&quot;e3h6&quot;,&quot;g7h6&quot;,&quot;f3c3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco in h6 scopre la donna bianca contro quella nera lungo la terza traversa.&quot;,&quot;id&quot;:&quot;li-wnRxb&quot;,&quot;tit&quot;:&quot;Lichess wnRxb · difficoltà 1138&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k2r/pp2ppb1/3p4/2QN1p2/4P1p1/5P2/PPP3PP/1K1R3R b kq -&quot;,&quot;prima&quot;:&quot;d6c5&quot;,&quot;linea&quot;:[&quot;d5c7&quot;,&quot;e8f8&quot;,&quot;d1d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in c7 dà scacco e copre e8. La torre entra in d8.&quot;,&quot;id&quot;:&quot;li-GGaOm&quot;,&quot;tit&quot;:&quot;Lichess GGaOm · difficoltà 1358&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqk2r/p3bppp/2pp4/4n2Q/4PR2/2NB4/PPP3PP/R1B4K w kq -&quot;,&quot;prima&quot;:&quot;f4f1&quot;,&quot;linea&quot;:[&quot;c8g4&quot;,&quot;h5e5&quot;,&quot;d6e5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere in g4 attacca la donna, che non ha più case. Il Bianco può prendere solo un cavallo.&quot;,&quot;id&quot;:&quot;li-EKfBq&quot;,&quot;tit&quot;:&quot;Lichess EKfBq · difficoltà 1499&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rkb/p2bpp1p/1r1p1npP/q7/2pNP3/2N1BP2/PPPQ2P1/KR5R w - -&quot;,&quot;prima&quot;:&quot;c3d5&quot;,&quot;linea&quot;:[&quot;a5a2&quot;,&quot;a1a2&quot;,&quot;b6a6&quot;,&quot;d2a5&quot;,&quot;a6a5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna trascina il re sulla colonna a. La torre arriva in a6, e il pedone in c4 e la torre in b1 tolgono al re ogni casa.&quot;,&quot;id&quot;:&quot;li-hmsnc&quot;,&quot;tit&quot;:&quot;Lichess hmsnc · difficoltà 1610&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3qk2r/1p1bppb1/p3P1p1/7p/2rN2nP/2N1B3/PPPQ2P1/R4RK1 b k -&quot;,&quot;prima&quot;:&quot;g4e3&quot;,&quot;linea&quot;:[&quot;e6f7&quot;,&quot;e8f8&quot;,&quot;d4e6&quot;,&quot;d7e6&quot;,&quot;d2d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone dà scacco in f7, poi il cavallo in e6 attira l’alfiere e apre la colonna d. La donna bianca arriva in d8.&quot;,&quot;id&quot;:&quot;li-G8hKa&quot;,&quot;tit&quot;:&quot;Lichess G8hKa · difficoltà 1753&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k2r/4bppp/p1q1pn2/1p4B1/4BP2/2N5/PPPQ2PP/2KR3R b kq -&quot;,&quot;prima&quot;:&quot;f6e4&quot;,&quot;linea&quot;:[&quot;d2d8&quot;,&quot;e7d8&quot;,&quot;d1d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna si sacrifica in d8 e la torre dà matto, con l’alfiere in g5 che chiude e7.&quot;,&quot;id&quot;:&quot;li-SHVad&quot;,&quot;tit&quot;:&quot;Lichess SHVad · difficoltà 1788&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rqr1k1/3b1pb1/3p1nQR/pp1N4/3pP3/1B3P2/PPP3P1/R3K3 b Q -&quot;,&quot;prima&quot;:&quot;f7g6&quot;,&quot;linea&quot;:[&quot;d5e7&quot;,&quot;g8f8&quot;,&quot;e7g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Doppio scacco del cavallo e dell’alfiere in b3. Il re va in f8 e il cavallo dà matto in g6.&quot;,&quot;id&quot;:&quot;li-OZMdn&quot;,&quot;tit&quot;:&quot;Lichess OZMdn · difficoltà 1954&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/pp1bbppp/1q1pp3/8/3Bn3/1N6/PPPQB2P/2KR2R1 b - -&quot;,&quot;prima&quot;:&quot;e4d2&quot;,&quot;linea&quot;:[&quot;g1g7&quot;,&quot;g8h8&quot;,&quot;g7g8&quot;,&quot;h8g8&quot;,&quot;d1g1&quot;,&quot;e7g5&quot;,&quot;g1g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Le due torri aprono la colonna g davanti all’alfiere in d4.&quot;,&quot;id&quot;:&quot;li-HOjEF&quot;,&quot;tit&quot;:&quot;Lichess HOjEF · difficoltà 2087&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Guarda la grande diagonale, le colonne aperte vicino al re e i pezzi indifesi, poi cerca gli scacchi.&quot;},&quot;id&quot;:&quot;sc69-65&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
