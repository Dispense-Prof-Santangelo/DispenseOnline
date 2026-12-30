/* SCACCHI, CAPITOLO 4 — testi originali. File generato da SCACCHI/generatori/cap04.py: non modificare a mano. */
LIBRO.capitoli.sc4.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "a8, c8, d8, f8, g8, h8",
     "tito": "Chi non è ancora entrato?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bqkbnr/1ppp1pp1/p1n4p/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -&quot;,&quot;sol&quot;:[&quot;a8&quot;,&quot;c8&quot;,&quot;d8&quot;,&quot;f8&quot;,&quot;g8&quot;,&quot;h8&quot;],&quot;si&quot;:&quot;Sei pezzi su sette. Solo il cavallo in c6 è in gioco.&quot;,&quot;aiuto&quot;:&quot;Guarda l’ottava traversa e lascia fuori il re.&quot;,&quot;id&quot;:&quot;sc4-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha mosso tre pedoni e un solo pezzo, il cavallo in c6. Le due torri, i due alfieri, la donna e l’altro cavallo sono fermi.",
     "t": "Tocca le case dei pezzi neri che non si sono ancora mossi. Non contare i pedoni e il re."
    },
    {
     "l": 1,
     "s": "g1, il cavallo",
     "tito": "La casa rubata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -&quot;,&quot;prima&quot;:&quot;f2f3&quot;,&quot;sol&quot;:[&quot;g1&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;g1&quot;,&quot;f3&quot;]],&quot;r&quot;:[&quot;f3&quot;]},&quot;si&quot;:&quot;Il cavallo voleva andare in f3, da dove avrebbe attaccato il pedone in e5.&quot;,&quot;per&quot;:{&quot;f1&quot;:&quot;La diagonale dell’alfiere è ancora aperta fino ad a6.&quot;,&quot;d1&quot;:&quot;Il pedone in f3 chiude una diagonale alla donna, che però non deve uscire così presto. Cerca un pezzo leggero.&quot;,&quot;b1&quot;:&quot;Il cavallo di donna può ancora andare in c3.&quot;},&quot;aiuto&quot;:&quot;Cerca un pezzo leggero. Quale andrebbe volentieri in f3?&quot;,&quot;id&quot;:&quot;sc4-2&quot;}\"></div>",
     "nr": 1,
     "sv": "La mossa f3 non sviluppa nessun pezzo e occupa la casa migliore del cavallo di re. Per uscire gli restano e2, dove chiude l’alfiere e la donna, e h3, sul bordo. La mossa giusta era proprio Cf3, che porta in gioco il cavallo e attacca il pedone in e5.",
     "t": "Il Bianco gioca f3, che non sviluppa nessun pezzo. Tocca il pezzo bianco a cui questo pedone ha tolto la casa migliore."
    },
    {
     "l": 2,
     "s": "g1, il re bianco",
     "tito": "Chi ha giocato meglio?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r1bqkbnr/1ppp1pp1/p1n4p/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -&quot;,&quot;sol&quot;:[&quot;g1&quot;],&quot;dopo&quot;:{&quot;g&quot;:[&quot;c4&quot;,&quot;f3&quot;,&quot;g1&quot;],&quot;r&quot;:[&quot;a6&quot;,&quot;h6&quot;]},&quot;si&quot;:&quot;Il Bianco ha un cavallo, un alfiere e il re già a posto. In apertura conta lo sviluppo, anche quando i punti sono pari.&quot;,&quot;per&quot;:{&quot;e8&quot;:&quot;Il Nero ha sviluppato soltanto un cavallo e ha perso due mosse con i pedoni laterali.&quot;},&quot;aiuto&quot;:&quot;Tocca uno dei due re. Conta prima quanti pezzi, pedoni esclusi, ha mosso ciascuno.&quot;,&quot;id&quot;:&quot;sc4-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha due pezzi in gioco e il re arroccato. Il Nero ha sviluppato un solo pezzo e ha speso due mosse per i pedoni a e h, che non aiutano né il centro né gli alfieri. Il materiale è pari.",
     "t": "Sono state giocate quattro mosse per parte e il materiale è pari. Tocca il re di chi ha giocato meglio l’apertura."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Il centro è formato dalle case d4, e4, d5 ed e5.&quot;,1,&quot;Sono le quattro case in mezzo alla scacchiera.&quot;],[&quot;L’apertura finisce quando si cattura il primo pezzo.&quot;,0,&quot;È la fase dello sviluppo, all’incirca le prime 10–12 mosse.&quot;],[&quot;Se il materiale è pari, le due posizioni sono equivalenti.&quot;,0,&quot;Un giocatore può essere molto più sviluppato dell’altro.&quot;],[&quot;Sviluppare un pezzo significa portarlo in gioco.&quot;,1,&quot;Di solito con una sola mossa, su una casa utile.&quot;]],&quot;id&quot;:&quot;sc4-4&quot;}\"></div>",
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
     "s": "d2, e3, f4, g5, h6",
     "tito": "La diagonale aperta da d4",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -&quot;,&quot;sol&quot;:[&quot;d2&quot;,&quot;e3&quot;,&quot;f4&quot;,&quot;g5&quot;,&quot;h6&quot;],&quot;si&quot;:&quot;Prima di d4 non ne aveva nessuna.&quot;,&quot;aiuto&quot;:&quot;Segui la diagonale fino al bordo.&quot;,&quot;id&quot;:&quot;sc4-5&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone ha lasciato d2 e l’alfiere può uscire. Dall’altra parte il pedone in b2 lo blocca ancora.",
     "t": "Il Bianco ha giocato d4. Tocca tutte le case che l’alfiere in c1 può raggiungere adesso."
    },
    {
     "l": 2,
     "s": "d3, d4, e3, e4",
     "tito": "Una mossa, due pezzi liberati",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;sol&quot;:[&quot;d2d3&quot;,&quot;d2d4&quot;,&quot;e2e3&quot;,&quot;e2e4&quot;],&quot;si&quot;:&quot;Sono le mosse dei due pedoni centrali. Con il passo doppio si occupa anche il centro.&quot;,&quot;altro&quot;:&quot;Questa mossa non libera sia la donna sia un alfiere.&quot;,&quot;id&quot;:&quot;sc4-6&quot;}\"></div>",
     "nr": 1,
     "sv": "I pedoni c liberano solo la donna, i pedoni b e g solo un alfiere. I due pedoni centrali liberano insieme la donna e un alfiere, qualunque passo facciano.",
     "t": "Con alcune mosse di pedone il Bianco libera nello stesso tempo la donna e un alfiere. Giocale tutte."
    },
    {
     "l": 1,
     "s": "Ae2, Ad3, Ac4, Ab5, Aa6",
     "tito": "Le uscite dell’alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -&quot;,&quot;sol&quot;:[&quot;f1e2&quot;,&quot;f1d3&quot;,&quot;f1c4&quot;,&quot;f1b5&quot;,&quot;f1a6&quot;],&quot;si&quot;:&quot;Cinque possibilità. Per questo di un alfiere si decide la casa più tardi.&quot;,&quot;altro&quot;:&quot;Muovi solo l’alfiere in f1.&quot;,&quot;id&quot;:&quot;sc4-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa f1 la diagonale aperta arriva fino ad a6. In a6 però l’alfiere verrebbe catturato dal pedone b.",
     "t": "Gioca tutte le mosse possibili dell’alfiere in f1, buone o cattive."
    },
    {
     "l": 2,
     "s": "2…&nbsp;Axa3",
     "tito": "La torre impaziente",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rnbqkbnr/pppp1ppp/8/4p3/P7/8/1PPPPPPP/RNBQKBNR w KQkq -&quot;,&quot;prima&quot;:&quot;a1a3&quot;,&quot;sol&quot;:[&quot;f8a3&quot;],&quot;si&quot;:&quot;Un alfiere per una torre, un guadagno di 2 punti alla seconda mossa.&quot;,&quot;altro&quot;:&quot;La torre è su una diagonale che il pedone e ha appena aperto.&quot;,&quot;id&quot;:&quot;sc4-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Muovendo il pedone e il Nero ha aperto la diagonale del suo alfiere, che ora arriva fino ad a3. Dopo Axa3 il Bianco riprende, ma ha dato 5 punti per 3. Le torri si sviluppano per ultime.",
     "t": "Il Bianco ha giocato 1. a4 per far uscire subito la torre. Punisci il suo errore."
    },
    {
     "l": 2,
     "s": "e2, f3, h3",
     "tito": "Il cavallo ancora fermo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/8/6N1 w - -&quot;,&quot;g&quot;:[&quot;d4&quot;,&quot;e4&quot;,&quot;d5&quot;,&quot;e5&quot;],&quot;sol&quot;:[&quot;e2&quot;,&quot;f3&quot;,&quot;h3&quot;],&quot;si&quot;:&quot;Nessuna di queste case è gialla. Finché resta fermo il cavallo non partecipa alla lotta per il centro.&quot;,&quot;aiuto&quot;:&quot;Due case in una direzione e una di lato. Dal bordo le mosse sono poche.&quot;,&quot;id&quot;:&quot;sc4-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa di partenza il cavallo controlla e2, f3 e h3, e nessuna di queste è una casa centrale. Un alfiere con la diagonale aperta agisce già da lontano, il cavallo invece deve avvicinarsi. Per questo di solito esce per primo.",
     "t": "In giallo c’è il centro. Tocca tutte le case che il cavallo controlla dalla sua casa di partenza."
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 1,
     "s": "2.&nbsp;Cf3",
     "tito": "Sviluppa e minaccia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -&quot;,&quot;sol&quot;:[&quot;g1f3&quot;],&quot;si&quot;:&quot;Un pezzo in gioco e una minaccia, con la stessa mossa.&quot;,&quot;no&quot;:{&quot;d1h5&quot;:&quot;La donna attacca davvero e5, ma la consegna chiede un cavallo.&quot;,&quot;b1c3&quot;:&quot;Il cavallo è ben sviluppato, ma da c3 non attacca nessun pedone.&quot;},&quot;id&quot;:&quot;sc4-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo va in f3 e attacca il pedone in e5. Anche la donna potrebbe attaccarlo, da h5, ma uscirebbe troppo presto.",
     "t": "Sviluppa un cavallo attaccando un pedone nero."
    },
    {
     "l": 1,
     "s": "2…&nbsp;Cc6",
     "tito": "Difendi sviluppando",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -&quot;,&quot;prima&quot;:&quot;g1f3&quot;,&quot;sol&quot;:[&quot;b8c6&quot;],&quot;si&quot;:&quot;La minaccia è parata e un pezzo è entrato in gioco.&quot;,&quot;no&quot;:{&quot;d7d6&quot;:&quot;Il pedone è difeso, ma non hai sviluppato un cavallo.&quot;,&quot;g8f6&quot;:&quot;Il cavallo è ben piazzato, ma il pedone in e5 resta indifeso.&quot;},&quot;id&quot;:&quot;sc4-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Da c6 il cavallo difende e5 e controlla d4. Anche il pedone in d6 difenderebbe e5, ma chiuderebbe l’alfiere in f8.",
     "t": "Il cavallo bianco attacca il pedone in e5. Difendilo sviluppando un cavallo."
    },
    {
     "l": 1,
     "s": "3.&nbsp;Cc3",
     "tito": "Manda via la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -&quot;,&quot;prima&quot;:&quot;d8d5&quot;,&quot;sol&quot;:[&quot;b1c3&quot;],&quot;si&quot;:&quot;Ecco un tempo guadagnato.&quot;,&quot;no&quot;:{&quot;c2c4&quot;:&quot;La donna è attaccata, ma da un pedone. Cerca un pezzo leggero.&quot;},&quot;altro&quot;:&quot;Quale pezzo leggero può controllare d5 in una mossa?&quot;,&quot;id&quot;:&quot;sc4-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c3 controlla d5. La donna è costretta a muoversi e il Bianco ha guadagnato un tempo.",
     "t": "La donna nera ha ripreso in d5. Attaccala sviluppando un pezzo leggero."
    },
    {
     "l": 2,
     "s": "f7",
     "tito": "Il bersaglio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -&quot;,&quot;sol&quot;:[&quot;f7&quot;],&quot;si&quot;:&quot;Alfiere e cavallo puntano sullo stesso pedone.&quot;,&quot;aiuto&quot;:&quot;Segui la diagonale dell’alfiere in c4 e i salti del cavallo in g5.&quot;,&quot;id&quot;:&quot;sc4-13&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in c4 e il cavallo in g5 attaccano insieme il pedone in f7, difeso soltanto dal re.",
     "t": "Il Bianco ha appena giocato Cg5. Quale casa è attaccata due volte e difesa solo dal re? Toccala."
    },
    {
     "l": 3,
     "s": "4…&nbsp;d5",
     "tito": "Una difesa al centro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -&quot;,&quot;prima&quot;:&quot;f3g5&quot;,&quot;sol&quot;:[&quot;d7d5&quot;],&quot;si&quot;:&quot;Il pedone chiude la diagonale, occupa il centro e libera un alfiere.&quot;,&quot;altro&quot;:&quot;La diagonale va da c4 a f7 e passa per d5 ed e6.&quot;,&quot;id&quot;:&quot;sc4-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone si mette sulla diagonale dell’alfiere, attacca l’alfiere e il pedone in e4, e libera l’alfiere in c8. Un cavallo in g5 da solo non basta a prendere f7 senza danni.",
     "t": "Il Bianco minaccia di catturare in f7. Chiudi la diagonale dell’alfiere con un pedone centrale."
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "e4, f3, c4, c3 e g1",
     "tito": "I tempi del Bianco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bqkb1r/1ppp1pp1/p1n2n1p/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQ1RK1 w kq -&quot;,&quot;sol&quot;:[&quot;e4&quot;,&quot;f3&quot;,&quot;c4&quot;,&quot;c3&quot;,&quot;g1&quot;],&quot;si&quot;:&quot;Un pedone centrale, tre pezzi leggeri e l’arrocco. Cinque tempi in cinque mosse.&quot;,&quot;aiuto&quot;:&quot;Cerca chi ha lasciato la casa iniziale. Anche l’arrocco conta come un tempo.&quot;,&quot;id&quot;:&quot;sc4-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Pedone e, cavallo in f3, alfiere in c4, arrocco e cavallo in c3. Tutte le cinque mosse sono state utili, quindi il Bianco ha ottenuto 5 tempi.",
     "t": "Sono state giocate cinque mosse per parte e ogni mossa del Bianco è stata un tempo. Tocca i pezzi e i pedoni bianchi che le hanno fatte. Per l’arrocco tocca il re."
    },
    {
     "l": 2,
     "s": "a6 e h6",
     "tito": "I tempi del Nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bqkb1r/1ppp1pp1/p1n2n1p/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQ1RK1 w kq -&quot;,&quot;sol&quot;:[&quot;a6&quot;,&quot;h6&quot;],&quot;si&quot;:&quot;Due mosse sprecate su cinque. I tempi del Nero sono 3.&quot;,&quot;aiuto&quot;:&quot;Un tempo è una mossa utile allo sviluppo. I pedoni a e h non sono centrali.&quot;,&quot;id&quot;:&quot;sc4-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e5 e i due cavalli valgono un tempo ciascuno. Le mosse dei pedoni a6 e h6 non sviluppano nulla. Il Nero ha quindi 3 tempi, due in meno del Bianco.",
     "t": "La posizione è la stessa. Questa volta tocca i pezzi e i pedoni neri che si sono mossi <b>senza</b> guadagnare un tempo."
    },
    {
     "l": 2,
     "s": "4.&nbsp;Cxd4",
     "tito": "Il cavallo che riparte",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -&quot;,&quot;prima&quot;:&quot;c6d4&quot;,&quot;sol&quot;:[&quot;f3d4&quot;],&quot;si&quot;:&quot;Il Nero riprende con il pedone e non ha più nessun pezzo in gioco.&quot;,&quot;no&quot;:{&quot;f3e5&quot;:&quot;Il pedone sembra gratis, ma Dg5 attacca insieme il cavallo e il pedone in g2, e il Bianco finisce nei guai.&quot;,&quot;c4f7&quot;:&quot;Il re cattura l’alfiere e il Bianco ha dato 3 punti per 1.&quot;},&quot;altro&quot;:&quot;Si può giocare, ma qui si chiede di cambiare il cavallo nero.&quot;,&quot;id&quot;:&quot;sc4-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha mosso due volte lo stesso cavallo. Dopo <b>4.&nbsp;Cxd4 exd4</b> quel cavallo è sparito insieme ai suoi due tempi, e al Nero non resta nessun pezzo in gioco. Il Bianco ha l’alfiere sviluppato e può arroccare.",
     "t": "Il Nero muove per la seconda volta il cavallo e lascia fermi tutti gli altri. Rispondi con un cambio che lo lasci senza pezzi sviluppati."
    },
    {
     "l": 2,
     "s": "1.&nbsp;e4 d5 2.&nbsp;exd5 Dxd5 3.&nbsp;Cc3 Da5 4.&nbsp;d4 Cf6 5.&nbsp;Cf3",
     "tito": "Il conto mossa per mossa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;mosse&quot;:[&quot;e2e4&quot;,&quot;d7d5&quot;,&quot;e4d5&quot;,&quot;d8d5&quot;,&quot;b1c3&quot;,&quot;d5a5&quot;,&quot;d2d4&quot;,&quot;g8f6&quot;,&quot;g1f3&quot;],&quot;note&quot;:{&quot;1&quot;:&quot;Un tempo per il Bianco.&quot;,&quot;2&quot;:&quot;Un tempo per il Nero.&quot;,&quot;3&quot;:&quot;Una cattura con un pedone già mosso. Nessun tempo.&quot;,&quot;4&quot;:&quot;La donna è uscita troppo presto. Nessun tempo.&quot;,&quot;5&quot;:&quot;Secondo tempo del Bianco, e la donna è attaccata.&quot;,&quot;6&quot;:&quot;La donna si muove ancora. Nessun tempo.&quot;,&quot;7&quot;:&quot;Terzo tempo del Bianco.&quot;,&quot;8&quot;:&quot;Secondo tempo del Nero.&quot;},&quot;si&quot;:&quot;Quattro tempi per il Bianco e due per il Nero.&quot;,&quot;id&quot;:&quot;sc4-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha ottenuto e4, Cc3, d4 e Cf3, cioè 4 tempi. Il Nero ha ottenuto d5 e Cf6, cioè 2. La cattura exd5 e le due mosse di donna non contano. Il vantaggio è di 2 tempi.",
     "t": "Gioca queste mosse, per il Bianco e per il Nero, e tieni il conto dei tempi di ciascuno. <b>1.&nbsp;e4 d5 2.&nbsp;exd5 Dxd5 3.&nbsp;Cc3 Da5 4.&nbsp;d4 Cf6 5.&nbsp;Cf3</b>"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;In apertura il tempo si misura con l’orologio.&quot;,0,&quot;È una mossa utile allo sviluppo.&quot;],[&quot;Muovere due volte lo stesso pezzo può essere giusto, se si guadagna materiale.&quot;,1,&quot;Serve però un buon motivo.&quot;],[&quot;Ogni mossa di pedone è un tempo.&quot;,0,&quot;Contano i pedoni centrali, che liberano i pezzi.&quot;],[&quot;Si guadagna un tempo sviluppando un pezzo che attacca la donna avversaria.&quot;,1,&quot;La donna deve muoversi di nuovo e noi abbiamo un pezzo in più in gioco.&quot;]],&quot;id&quot;:&quot;sc4-19&quot;}\"></div>",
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
     "s": "2…&nbsp;Cc6",
     "tito": "La prima difesa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -&quot;,&quot;prima&quot;:&quot;d1h5&quot;,&quot;sol&quot;:[&quot;b8c6&quot;],&quot;si&quot;:&quot;Difesa e sviluppo insieme.&quot;,&quot;no&quot;:{&quot;g7g6&quot;:&quot;La donna cattura in e5 con scacco e poi prende la torre in h8.&quot;,&quot;g8f6&quot;:&quot;Attacchi la donna, ma il pedone in e5 resta indifeso.&quot;},&quot;id&quot;:&quot;sc4-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo difende e5 e si sviluppa. Giocare g6 sarebbe un grave errore, perché la donna catturerebbe in e5 dando scacco e attaccando anche la torre in h8.",
     "t": "La donna bianca attacca il pedone in e5. Difendilo sviluppando un cavallo."
    },
    {
     "l": 1,
     "s": "3…&nbsp;g6",
     "tito": "Ferma il barbiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bqkbnr/pppp1ppp/2n5/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq -&quot;,&quot;prima&quot;:&quot;f1c4&quot;,&quot;sol&quot;:[&quot;g7g6&quot;],&quot;si&quot;:&quot;La donna deve muoversi di nuovo.&quot;,&quot;no&quot;:{&quot;g8f6&quot;:&quot;Attacchi la donna, ma non pari la minaccia. Segue Dxf7 matto.&quot;,&quot;d8e7&quot;:&quot;Il matto è parato, ma la donna bianca non è attaccata.&quot;,&quot;d8f6&quot;:&quot;Il matto è parato, ma la donna bianca non è attaccata.&quot;},&quot;id&quot;:&quot;sc4-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone chiude la diagonale fra h5 e f7 e attacca la donna. Anche De7 e Df6 parano il matto, ma non la scacciano.",
     "t": "Il Bianco minaccia il matto in f7. Para la minaccia attaccando la donna."
    },
    {
     "l": 2,
     "s": "7…&nbsp;Ac2 8.&nbsp;0-0 Axd1",
     "tito": "Una donna in casa propria",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn2kb1r/ppq1pppp/5n2/3p1b2/3P4/5NP1/PP1NPP1P/R1BQKB1R w KQkq -&quot;,&quot;prima&quot;:&quot;f1g2&quot;,&quot;linea&quot;:[&quot;f5c2&quot;,&quot;e1g1&quot;,&quot;c2d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Se la donna prende l’alfiere, la donna nera riprende.&quot;,&quot;id&quot;:&quot;sc4-22&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in d1 non si è ancora mossa, eppure non ha più case, perché i suoi stessi pezzi la circondano. L’alfiere in c2 è protetto dalla donna in c7, quindi prenderlo costa la donna per un alfiere. Una donna troppo coperta corre rischi quanto una troppo esposta.",
     "t": "La donna bianca è chiusa dai suoi pezzi. Attaccala.",
     "tag": "Lichess LH6m5"
    },
    {
     "l": 2,
     "s": "9…&nbsp;Ab4 10.&nbsp;b3 Axc3",
     "tito": "Senza uscita",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkbnr/pp3ppp/2n1p3/3pP3/2pP4/3QBN2/PPP2PPP/RN3RK1 w kq -&quot;,&quot;prima&quot;:&quot;d3c3&quot;,&quot;linea&quot;:[&quot;f8b4&quot;,&quot;b2b3&quot;,&quot;b4c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna non aveva nessuna casa sicura.&quot;,&quot;id&quot;:&quot;sc4-23&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere attacca la donna in c3. Tutte le case che può raggiungere sono controllate dal pedone in c4, dal pedone in d5, dall’alfiere o dal cavallo. Nel migliore dei casi il Bianco cede la donna per un alfiere.",
     "t": "La donna bianca è uscita presto. Attaccala quando non ha più case.",
     "tag": "Lichess rr0kG"
    },
    {
     "l": 2,
     "s": "4.&nbsp;Cxd5",
     "tito": "Protetta ma non al sicuro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -&quot;,&quot;prima&quot;:&quot;e7e6&quot;,&quot;sol&quot;:[&quot;c3d5&quot;],&quot;si&quot;:&quot;Il pedone riprenderà il cavallo, ma il Nero ha dato 10 punti per 3.&quot;,&quot;no&quot;:{&quot;f1b5&quot;:&quot;Anche questo scacco costa caro al Nero, ma c’è una cattura ancora più semplice.&quot;},&quot;altro&quot;:&quot;Conta quanto vale la donna e quanto vale il pezzo che la attacca.&quot;,&quot;id&quot;:&quot;sc4-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Se un cavallo attacca una donna difesa e lei resta ferma, il cavallo la cattura e viene ripreso. Lo scambio è di 10 punti contro 3. Per questo una donna attaccata da un pezzo leggero deve muoversi anche quando è protetta.",
     "t": "Il Nero protegge la donna con il pedone in e6 e pensa che basti. Dimostragli che sbaglia."
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "c5, d5, e5, f5",
     "tito": "Lo spazio dei pedoni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pppnbppp/3ppn2/8/2BPP3/2N2N2/PPP2PPP/R1BQ1RK1 w - -&quot;,&quot;sol&quot;:[&quot;c5&quot;,&quot;d5&quot;,&quot;e5&quot;,&quot;f5&quot;],&quot;si&quot;:&quot;Quattro case nella metà del Nero. I pedoni neri, fermi in d6 ed e6, non ne controllano nessuna in quella del Bianco.&quot;,&quot;aiuto&quot;:&quot;Un pedone controlla le due case in diagonale davanti a sé, non quella di fronte.&quot;,&quot;id&quot;:&quot;sc4-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d4 controlla c5 ed e5, quello in e4 controlla d5 e f5. Sono quattro case della metà avversaria. I pedoni neri in d6 ed e6 controllano le stesse case, che però stanno nella loro metà, quindi il Bianco ha più spazio.",
     "t": "Il materiale è pari, ma il Bianco ha più spazio. Tocca le case della metà avversaria controllate dai pedoni bianchi in d4 ed e4."
    },
    {
     "l": 1,
     "s": "8.&nbsp;h3",
     "tito": "Un pedone contro la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rn2kbnr/pbpp2pp/1p6/3P1p2/4P1q1/2N2N2/PPP2PPP/R1BQKB1R w KQkq -&quot;,&quot;sol&quot;:[&quot;h2h3&quot;],&quot;si&quot;:&quot;La donna deve spostarsi ancora una volta.&quot;,&quot;altro&quot;:&quot;La donna è in g4. Quale pedone può controllare quella casa?&quot;,&quot;id&quot;:&quot;sc4-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in h3 controlla g4 ed è difeso dalla torre. La donna deve muoversi per la quarta volta.",
     "t": "Attacca la donna nera con un pedone."
    },
    {
     "l": 2,
     "s": "4.&nbsp;e5",
     "tito": "Guadagna spazio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqk1nr/ppppbppp/4p3/8/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -&quot;,&quot;prima&quot;:&quot;g8f6&quot;,&quot;sol&quot;:[&quot;e4e5&quot;],&quot;si&quot;:&quot;Il cavallo deve andarsene e il centro è più avanzato.&quot;,&quot;no&quot;:{&quot;d4d5&quot;:&quot;Il pedone avanza, ma non attacca il cavallo in f6.&quot;},&quot;id&quot;:&quot;sc4-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca il cavallo in f6, che deve spostarsi, e controlla d6 e f6. Il pedone in d4 lo sostiene.",
     "t": "Avanza un pedone centrale guadagnando spazio e un tempo."
    },
    {
     "l": 3,
     "s": "5.&nbsp;Axf7+ Rxf7 6.&nbsp;Cg5+ Re8 7.&nbsp;Ce6",
     "tito": "Il bilancio si riscuote",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqk1nr/pppnppbp/3p2p1/8/2BPP3/5N2/PPP2PPP/RNBQK2R w KQkq -&quot;,&quot;linea&quot;:[&quot;c4f7&quot;,&quot;e8f7&quot;,&quot;f3g5&quot;,&quot;f7e8&quot;,&quot;g5e6&quot;],&quot;si&quot;:&quot;La donna nera è circondata dai suoi stessi pezzi. Un vantaggio di posizione è diventato materiale.&quot;,&quot;altro&quot;:&quot;Il re nero va attirato in f7. Poi il cavallo cerca la casa e6.&quot;,&quot;id&quot;:&quot;sc4-28&quot;}\"></div>",
     "nr": 1,
     "sv": "Il materiale è pari, ma il cavallo in d7 chiude l’alfiere in c8 e la donna, e al re nero restano poche case. L’alfiere attira il re in f7, il cavallo dà scacco e poi entra in e6, dove attacca la donna, che non può fuggire. Se il re andasse in f6, la donna bianca darebbe matto in f3. Se invece il Nero non prende l’alfiere, ha comunque perso un pedone.",
     "t": "Il materiale è pari, il Bianco è più avanti nel centro e i pezzi neri si intralciano. Trova le tre mosse che vincono la donna, cominciando con un sacrificio in f7."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un vantaggio di sviluppo va sfruttato in fretta.&quot;,1,&quot;L’avversario, se ha tempo, completa le sue mosse e il vantaggio sparisce.&quot;],[&quot;Chi ha più spazio ha sempre anche più materiale.&quot;,0,&quot;Sono due cose diverse. Si può avere più spazio con il materiale pari.&quot;],[&quot;Un pedone in e5 toglie al cavallo nero la casa f6.&quot;,1,&quot;Il pedone bianco controlla d6 e f6.&quot;],[&quot;Una mossa che attacca qualcosa non è mai una perdita di tempo.&quot;,0,&quot;Se l’attacco si para facilmente e la mossa non sviluppa, il tempo è perso.&quot;]],&quot;id&quot;:&quot;sc4-29&quot;}\"></div>",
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
     "s": "3.&nbsp;Cxe5 fxe5 4.&nbsp;Dh5+",
     "tito": "La diagonale scoperta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -&quot;,&quot;prima&quot;:&quot;f7f6&quot;,&quot;linea&quot;:[&quot;f3e5&quot;,&quot;f6e5&quot;,&quot;d1h5&quot;],&quot;si&quot;:&quot;Il cavallo vale 3 punti, ma il re nero non ha più riparo e il Bianco riprenderà materiale con gli interessi.&quot;,&quot;altro&quot;:&quot;Il pedone in f6 non può riprendere senza aprire del tutto la diagonale. Comincia da e5.&quot;,&quot;id&quot;:&quot;sc4-30&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in f7 copriva la diagonale fra e8 e h5. Quando avanza in f6, la donna bianca può dare scacco da h5. Se il re va in e7 la donna cattura in e5 con un altro scacco. Se il Nero gioca g6, Dxe5+ attacca insieme il re e la torre in h8.",
     "t": "Il Nero difende il pedone in e5 con f6 e scopre il proprio re. Trova le due mosse che lo puniscono."
    },
    {
     "l": 2,
     "s": "d7, f8",
     "tito": "L’uscita del re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqk2r/1pp1b2p/p4p1p/4p2Q/2BPP3/2P5/PP1N1PPP/R3K2R b KQkq -&quot;,&quot;sol&quot;:[&quot;d7&quot;,&quot;f8&quot;],&quot;si&quot;:&quot;La casa d7 è libera e il matto immediato non c’è più.&quot;,&quot;aiuto&quot;:&quot;Il re non può restare sulla diagonale della donna.&quot;,&quot;id&quot;:&quot;sc4-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re può andare in f8 o in d7. In f8 c’è il matto con Df7, quindi l’unica difesa è d7. Nella partita del paragrafo quella casa era occupata dall’alfiere.",
     "t": "È la partita del paragrafo, ma alla settima mossa il Nero ha giocato a6 invece di Ad7. Tocca le case in cui il re può andare."
    },
    {
     "l": 1,
     "s": "7.&nbsp;Axg6#",
     "tito": "Sette mosse",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1qkbnr/pppbp2p/6Q1/3p4/3P4/3B4/PPP2PPP/RNB1K1NR b KQkq -&quot;,&quot;prima&quot;:&quot;h7g6&quot;,&quot;linea&quot;:[&quot;d3g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La stessa diagonale indebolita, questa volta sfruttata dall’alfiere.&quot;,&quot;id&quot;:&quot;sc4-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone f nero non c’è più e la diagonale fra h5 ed e8 è rimasta aperta. L’alfiere cattura in g6 e dà scacco lungo quella diagonale. Nessun pezzo nero può mettersi in f7 o prendere l’alfiere, e il re è chiuso dai suoi.",
     "t": "Il re nero è scoperto. Trova il matto in una mossa.",
     "tag": "Lichess dirJo"
    },
    {
     "l": 2,
     "s": "9.&nbsp;Axf7+ Rd7 10.&nbsp;De6#",
     "tito": "Ancora f7",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkb1r/ppp2p1p/2np3p/8/2BpP1b1/1QP2N1P/PP3PP1/RN2K2R b KQkq -&quot;,&quot;prima&quot;:&quot;g4f3&quot;,&quot;linea&quot;:[&quot;c4f7&quot;,&quot;e8d7&quot;,&quot;b3e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Prima l’alfiere porta fuori il re, poi la donna lo chiude.&quot;,&quot;id&quot;:&quot;sc4-33&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere cattura in f7, protetto dalla donna in b3 lungo la diagonale. Il re non può prenderlo e deve uscire allo scoperto, in d7 o in e7. In tutti e due i casi la donna arriva in e6, protetta dall’alfiere, e il re non ha più case.",
     "t": "Donna e alfiere puntano su f7. Matto in due mosse.",
     "tag": "Lichess s9s8o"
    },
    {
     "l": 2,
     "s": "4.&nbsp;d3",
     "tito": "Difendi e libera",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -&quot;,&quot;prima&quot;:&quot;g8f6&quot;,&quot;sol&quot;:[&quot;d2d3&quot;],&quot;si&quot;:&quot;Il pedone è difeso e l’alfiere in c1 può uscire.&quot;,&quot;no&quot;:{&quot;b1c3&quot;:&quot;Difende e sviluppa, ma il Nero può rispondere Cxe4. Se il cavallo riprende, d5 attacca insieme cavallo e alfiere. E qui si chiede un pedone.&quot;,&quot;d1e2&quot;:&quot;Il pedone è difeso, ma con la donna. Qui si chiede un pedone.&quot;},&quot;altro&quot;:&quot;Quale mossa di pedone difende e4?&quot;,&quot;id&quot;:&quot;sc4-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d3 difende e4 e apre la diagonale all’alfiere in c1. Difendere con il cavallo in c3 sembra altrettanto naturale, ma dopo Cxe4 il cavallo bianco riprende e il pedone in d5 attacca insieme cavallo e alfiere. Il Nero recupera il pezzo.",
     "t": "Il cavallo nero attacca il pedone in e4. Difendilo con un pedone che apra anche la strada a un alfiere."
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 1,
     "s": "d4, e4, d5, e5",
     "tito": "Le quattro case",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;d4&quot;,&quot;e4&quot;,&quot;d5&quot;,&quot;e5&quot;],&quot;si&quot;:&quot;Sono le case su cui si concentra la lotta dell’apertura.&quot;,&quot;aiuto&quot;:&quot;Colonne d ed e, traverse 4 e 5.&quot;,&quot;id&quot;:&quot;sc4-35&quot;}\"></div>",
     "nr": 1,
     "t": "Tocca le case del centro in senso stretto."
    },
    {
     "l": 2,
     "s": "c3, c4, c5, c6, d3, d6, e3, e6, f3, f4, f5, f6",
     "tito": "La corona",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;c3&quot;,&quot;c4&quot;,&quot;c5&quot;,&quot;c6&quot;,&quot;d3&quot;,&quot;d6&quot;,&quot;e3&quot;,&quot;e6&quot;,&quot;f3&quot;,&quot;f4&quot;,&quot;f5&quot;,&quot;f6&quot;],&quot;si&quot;:&quot;Da ognuna di queste case un cavallo ha otto mosse.&quot;,&quot;aiuto&quot;:&quot;Il quadrato ha per vertici c3, f3, f6 e c6.&quot;,&quot;id&quot;:&quot;sc4-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il centro allargato è il quadrato da c3 a f6. Togliendo le quattro case centrali ne restano dodici, disposte come una cornice.",
     "t": "Tocca le dodici case che, insieme alle quattro del centro, formano il centro allargato."
    },
    {
     "l": 2,
     "s": "6.&nbsp;cxd4",
     "tito": "Due pedoni affiancati",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk2r/pppp1ppp/2n2n2/2b1p3/2BPP3/2P2N2/PP3PPP/RNBQK2R b KQkq -&quot;,&quot;prima&quot;:&quot;e5d4&quot;,&quot;sol&quot;:[&quot;c3d4&quot;],&quot;si&quot;:&quot;Il centro è di nuovo occupato da due pedoni, e l’alfiere nero deve muoversi.&quot;,&quot;no&quot;:{&quot;f3d4&quot;:&quot;Riprendi il pedone, ma al centro ne resta uno solo.&quot;},&quot;id&quot;:&quot;sc4-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Riprendendo con il pedone c il Bianco ottiene due pedoni affiancati in d4 ed e4, e attacca l’alfiere in c5. Se riprende con il cavallo, al centro resta un pedone solo.",
     "t": "Il Nero ha catturato in d4. Riprendi in modo da avere due pedoni al centro."
    },
    {
     "l": 1,
     "s": "3.&nbsp;d5",
     "tito": "Il pedone che scaccia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -&quot;,&quot;prima&quot;:&quot;b8c6&quot;,&quot;sol&quot;:[&quot;d4d5&quot;],&quot;si&quot;:&quot;Un pezzo da 3 punti si allontana da uno che ne vale 1.&quot;,&quot;altro&quot;:&quot;Quale pedone può controllare c6 con un passo?&quot;,&quot;id&quot;:&quot;sc4-38&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca il cavallo in c6, che deve spostarsi. È difeso dal pedone in c4 e dalla donna.",
     "t": "Attacca il cavallo in c6 con un pedone."
    },
    {
     "l": 2,
     "s": "4.&nbsp;d5",
     "tito": "Un pedone contro due pezzi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqkbnr/ppp1pppp/2np4/8/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -&quot;,&quot;prima&quot;:&quot;c8e6&quot;,&quot;sol&quot;:[&quot;d4d5&quot;],&quot;si&quot;:&quot;Uno dei due pezzi è perduto. Al centro il pedone scaccia tutti.&quot;,&quot;altro&quot;:&quot;Quale pedone, avanzando, controllerebbe insieme c6 ed e6?&quot;,&quot;id&quot;:&quot;sc4-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone, sostenuto da quello in e4, attacca insieme il cavallo in c6 e l’alfiere in e6. Il Nero può salvarne soltanto uno. Un pezzo minacciato da un pedone deve quasi sempre spostarsi, anche se è difeso, e per questo conviene occupare il centro con i pedoni.",
     "t": "Il Nero ha messo due pezzi davanti ai pedoni centrali bianchi. Attaccali tutti e due con una mossa sola."
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "5.&nbsp;c3",
     "tito": "Che cosa ha comprato il pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk1nr/pppp1ppp/2n5/2b1p3/1PB1P3/5N2/P1PP1PPP/RNBQK2R b KQkq -&quot;,&quot;prima&quot;:&quot;c5b4&quot;,&quot;sol&quot;:[&quot;c2c3&quot;],&quot;si&quot;:&quot;Un tempo guadagnato e il centro in arrivo. Un gambetto è uno scambio fra materiale e sviluppo.&quot;,&quot;no&quot;:{&quot;a2a3&quot;:&quot;L’alfiere è attaccato, ma questo pedone non aiuta il centro.&quot;},&quot;altro&quot;:&quot;Cerca una mossa di pedone che attacchi l’alfiere in b4.&quot;,&quot;id&quot;:&quot;sc4-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca l’alfiere, che deve muoversi per la terza volta, e intanto prepara d4. In cambio di un pedone il Bianco ottiene tempi di sviluppo e un centro forte.",
     "t": "Il Nero accetta il gambetto Evans. Attacca l’alfiere con un pedone che prepari anche la spinta in d4."
    },
    {
     "l": 1,
     "s": "24.&nbsp;Df7#",
     "tito": "Se il re va in f8",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1k1nr/ppp3pp/4Pp2/2qN3Q/2B5/1P6/5PPP/R4RK1 b kq -&quot;,&quot;prima&quot;:&quot;e8f8&quot;,&quot;sol&quot;:[&quot;h5f7&quot;],&quot;si&quot;:&quot;Ancora una volta il matto arriva in f7.&quot;,&quot;altro&quot;:&quot;C’è un matto in una mossa.&quot;,&quot;id&quot;:&quot;sc4-41&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna è protetta dal pedone in e6. Il re non può prenderla e tutte le case intorno sono sotto controllo.",
     "t": "Nella partita, dopo Dh5+, il Nero ha giocato Rd8. Che cosa sarebbe successo con Rf8?"
    },
    {
     "l": 3,
     "s": "24.&nbsp;Cxf6+ Cxf6 25.&nbsp;Dxc5",
     "tito": "Se il pedone va in g6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k1nr/ppp3pp/4Pp2/2qN3Q/2B5/1P6/5PPP/R4RK1 b kq -&quot;,&quot;prima&quot;:&quot;g7g6&quot;,&quot;linea&quot;:[&quot;d5f6&quot;,&quot;g8f6&quot;,&quot;h5c5&quot;],&quot;si&quot;:&quot;Il cavallo si è tolto di mezzo con scacco e la donna nera è caduta.&quot;,&quot;no&quot;:{&quot;h5h4&quot;:&quot;La donna si salva, ma c’è molto di meglio.&quot;,&quot;h5f3&quot;:&quot;La donna si salva, ma c’è molto di meglio.&quot;},&quot;id&quot;:&quot;sc4-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo cattura in f6 e dà scacco, liberando la quinta traversa fra le due donne. Il Nero deve rispondere allo scacco, e poi la donna bianca prende quella nera, rimasta indifesa.",
     "t": "E con g6, che attacca la donna bianca? Trova la risposta di Morphy in due mosse."
    },
    {
     "l": 3,
     "s": "17.&nbsp;Dh5+",
     "tito": "L’alfiere che non si può prendere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1k1nr/ppp3pp/1bn1Pp2/2q5/2B2N1N/4B3/P4PPP/R2Q1RK1 b kq -&quot;,&quot;prima&quot;:&quot;c5c4&quot;,&quot;sol&quot;:[&quot;d1h5&quot;],&quot;si&quot;:&quot;La donna nera è lontana e il re è scoperto.&quot;,&quot;altro&quot;:&quot;Il pedone f nero non è più in f7. Quale linea si è aperta?&quot;,&quot;id&quot;:&quot;sc4-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco arriva lungo la diagonale aperta da f6. Se il Nero si copre con g6, il Bianco cattura con il cavallo in h4 e l’attacco diventa irresistibile, perché il re è solo e gli altri pezzi neri sono fermi.",
     "t": "La donna nera ha preso l’alfiere in c4. Trova la mossa che giustifica il sacrificio."
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 1,
     "s": "6.&nbsp;0-0",
     "tito": "Al sicuro in una mossa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq -&quot;,&quot;sol&quot;:[&quot;e1g1&quot;],&quot;si&quot;:&quot;Re al sicuro e torre più vicina al centro.&quot;,&quot;altro&quot;:&quot;Il re si muove di due case verso la torre.&quot;,&quot;id&quot;:&quot;sc4-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Cavallo e alfiere di re sono usciti e fra il re e la torre non c’è più nessuno.",
     "t": "Porta il re dietro lo scudo di pedoni."
    },
    {
     "l": 1,
     "s": "La colonna e, da e1 a e8",
     "tito": "La colonna aperta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -&quot;,&quot;sol&quot;:[&quot;e1&quot;,&quot;e2&quot;,&quot;e3&quot;,&quot;e4&quot;,&quot;e5&quot;,&quot;e6&quot;,&quot;e7&quot;,&quot;e8&quot;],&quot;si&quot;:&quot;Nessun pedone, né bianco né nero. Per definizione contano solo i pedoni.&quot;,&quot;aiuto&quot;:&quot;Cerca una colonna senza pedoni. I pezzi non contano.&quot;,&quot;id&quot;:&quot;sc4-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulla colonna d è rimasto il pedone bianco in d2 e il pedone nero in d7. Sulla colonna e non ci sono più pedoni. I cavalli e gli altri pezzi non contano.",
     "t": "In questa posizione c’è una sola colonna aperta. Tocca tutte le sue otto case."
    },
    {
     "l": 1,
     "s": "12.&nbsp;Te8#",
     "tito": "La torre entra",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2knr/ppp2ppp/3bq3/1B6/3P4/2N2P2/PPP2K1P/R1BQR3 b - -&quot;,&quot;prima&quot;:&quot;e6h3&quot;,&quot;linea&quot;:[&quot;e1e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre arriva in e8 perché nessun pedone la ferma.&quot;,&quot;id&quot;:&quot;sc4-46&quot;}\"></div>",
     "nr": 1,
     "sv": "La colonna e è aperta e la torre la percorre fino in fondo. In e8 è protetta dall’alfiere in b5 e il re, chiuso fra i suoi pedoni e i suoi pezzi, non ha case.",
     "t": "Il re nero non ha arroccato e la colonna e è aperta. Matto in una mossa.",
     "tag": "Lichess 2ZpDT"
    },
    {
     "l": 2,
     "s": "9.&nbsp;Ag5+ Re8 10.&nbsp;Td8#",
     "tito": "Due scacchi in uno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bk2nr/ppp2ppp/8/4n3/1bB1p3/2N5/PPPB1PPP/2KR2NR b - -&quot;,&quot;prima&quot;:&quot;e5c4&quot;,&quot;linea&quot;:[&quot;d2g5&quot;,&quot;d8e8&quot;,&quot;d1d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re al centro è finito su una colonna aperta.&quot;,&quot;id&quot;:&quot;sc4-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Quando l’alfiere va in g5 la colonna d si apre, e il re riceve scacco sia dall’alfiere sia dalla torre. Contro due scacchi insieme si può solo muovere il re. Dopo Re8 la torre arriva in d8, protetta dall’alfiere, ed è matto.",
     "t": "Torre e alfiere bianchi sono sulla stessa colonna del re. Matto in due mosse.",
     "tag": "Lichess LdPvn"
    },
    {
     "l": 3,
     "s": "11…&nbsp;Dd1+ 12.&nbsp;Dxd1 Txd1#",
     "tito": "La donna apre la porta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr1b1r/ppp2ppp/3q4/4n3/4p1b1/2P1PNP1/PPQ2PBP/R1B1K2R w KQ -&quot;,&quot;prima&quot;:&quot;f3e5&quot;,&quot;linea&quot;:[&quot;d6d1&quot;,&quot;c2d1&quot;,&quot;d8d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Dieci punti regalati, ma il re non era al sicuro.&quot;,&quot;id&quot;:&quot;sc4-48&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera si sacrifica in d1. La donna bianca deve prenderla, perché il re non può, e la torre riprende dando matto. L’alfiere in g4 controlla la diagonale fino a d1 e toglie al re la casa e2.",
     "t": "Il re bianco non ha arroccato. Il Nero dà matto in due mosse.",
     "tag": "Lichess kFvZw"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Una colonna con un solo pedone è aperta.&quot;,0,&quot;Non deve esserci nessun pedone, né bianco né nero.&quot;],[&quot;L’arrocco è anche una mossa di sviluppo.&quot;,1,&quot;Porta la torre fuori dall’angolo.&quot;],[&quot;Conviene lasciare fermi i pedoni davanti al re arroccato, se si può.&quot;,1,&quot;Ogni avanzata lascia case scoperte.&quot;],[&quot;Il re è più sicuro al centro, perché ha più pezzi intorno.&quot;,0,&quot;Al centro si aprono le prime linee.&quot;]],&quot;id&quot;:&quot;sc4-49&quot;}\"></div>",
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
     "s": "14.&nbsp;Df7#",
     "tito": "Se il re va in f8",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk2r/ppppn1pp/8/3Bb2Q/3p4/8/PPP2PPP/RN2R1K1 b kq -&quot;,&quot;prima&quot;:&quot;e8f8&quot;,&quot;sol&quot;:[&quot;h5f7&quot;],&quot;si&quot;:&quot;Donna in f7, alfiere sulla diagonale. Lo schema è sempre quello.&quot;,&quot;altro&quot;:&quot;C’è un matto in una mossa.&quot;,&quot;id&quot;:&quot;sc4-50&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna è protetta dall’alfiere in d5. Il re non può prenderla e non ha case.",
     "t": "Nella partita, dopo Dh5+, il Nero si è coperto con g6. Perché non ha mosso il re?"
    },
    {
     "l": 1,
     "s": "9.&nbsp;Te1+",
     "tito": "La ragione della presa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk2r/pppp2pp/2n2P2/2bB4/3pn3/5N2/PPP2PPP/RNBQ1RK1 b kq -&quot;,&quot;prima&quot;:&quot;e4f6&quot;,&quot;sol&quot;:[&quot;f1e1&quot;],&quot;si&quot;:&quot;La presa en passant serviva a questo. Contro un re al centro si aprono le linee.&quot;,&quot;no&quot;:{&quot;d1e2&quot;:&quot;Lo scacco arriva sulla colonna giusta, ma la donna si espone. C’è un pezzo più adatto alle colonne aperte.&quot;,&quot;c1g5&quot;:&quot;È la mossa di Morphy, che diede lo scacco poco dopo. Qui si chiede di occupare subito la colonna aperta.&quot;},&quot;altro&quot;:&quot;Quale colonna non ha più pedoni? Quale pezzo può arrivarci con una mossa?&quot;,&quot;id&quot;:&quot;sc4-51&quot;}\"></div>",
     "nr": 1,
     "sv": "Con la cattura en passant sono spariti il pedone in e5 e, dopo la ripresa, quello in f6. Sulla colonna e non restano pedoni, e la torre, che l’arrocco ha già portato in f1, arriva di fronte al re con una mossa sola. Morphy scelse di sviluppare prima l’alfiere in g5 e diede lo scacco due mosse dopo.",
     "t": "Morphy ha catturato en passant e il Nero riprende con il cavallo. La colonna del re nero ora è aperta. Occupala subito con scacco."
    },
    {
     "l": 2,
     "s": "d6",
     "tito": "Una minaccia nascosta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bqkr2/pp1pn2p/2p3p1/3BQ3/3pN3/8/PPP2PPP/R3R1K1 b q -&quot;,&quot;sol&quot;:[&quot;d6&quot;],&quot;si&quot;:&quot;Il cavallo in d6 darebbe scacco e il re non avrebbe case.&quot;,&quot;aiuto&quot;:&quot;Cerca una casa da cui il cavallo attacca e8.&quot;,&quot;id&quot;:&quot;sc4-52&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa e4 il cavallo può saltare in d6. Il re sarebbe sotto scacco, con tutte le case intorno occupate o controllate. Per questo il Nero ha giocato d6.",
     "t": "Morphy ha appena giocato Ce4. Se toccasse di nuovo a lui, su quale casa il cavallo darebbe matto?"
    },
    {
     "l": 2,
     "s": "18.&nbsp;Dxd6",
     "tito": "L’altra difesa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqkr2/pp2n2p/2pN2p1/3BQ3/3p4/8/PPP2PPP/R3R1K1 b q -&quot;,&quot;prima&quot;:&quot;d8d6&quot;,&quot;sol&quot;:[&quot;e5d6&quot;],&quot;si&quot;:&quot;Dieci punti per tre. Nemmeno questa difesa salvava il Nero.&quot;,&quot;altro&quot;:&quot;Controlla se la donna nera in d6 è difesa.&quot;,&quot;id&quot;:&quot;sc4-53&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera è attaccata da quella bianca e nessun pezzo può riprendere in d6. Il Nero avrebbe dato la donna per un cavallo.",
     "t": "Se il Nero avesse preso il cavallo con la donna, come avrebbe risposto Morphy?"
    },
    {
     "l": 3,
     "s": "12.&nbsp;Dxe5+ Rf7 13.&nbsp;De6#",
     "tito": "Un re a passeggio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkbnr/1pp3pp/p7/n2Pp2Q/P1p5/2N1P3/1P3PPP/R1B1K2R b KQkq -&quot;,&quot;prima&quot;:&quot;e8e7&quot;,&quot;linea&quot;:[&quot;h5e5&quot;,&quot;e7f7&quot;,&quot;e5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lontano dallo scudo di pedoni il re è un bersaglio facile.&quot;,&quot;id&quot;:&quot;sc4-54&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura in e5 e dà scacco. Il re può andare in f7 o in d7, ma in tutti e due i casi la donna dà il secondo scacco da e6, casa protetta dal pedone in d5. Le case di fuga sono occupate dai suoi pezzi o controllate dalla donna.",
     "t": "Il re nero è salito in e7 e ha perso l’arrocco. Matto in due mosse.",
     "tag": "Lichess aM2oO"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc4.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Posizioni raggiunte nelle prime mosse di partite giocate su Lichess. In ognuna un re non è al sicuro. Dove non è scritto altro, il matto è in una mossa.",
    "es": [
     {
      "l": 1,
      "s": "9…&nbsp;Dxf2#",
      "tito": "1. Il re rimasto in e1",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1k2r/ppppNpp1/5q1p/8/2B1P3/2P1b3/PP3PPP/RN1QK2R b KQkq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f6f2&quot;],&quot;si&quot;:&quot;Il punto debole del Bianco è f2, come f7 per il Nero.&quot;,&quot;altro&quot;:&quot;È una mossa regolare, ma non è matto.&quot;,&quot;id&quot;:&quot;sc4-55&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna prende in f2, un pedone che solo il re difendeva, ed è protetta dall’alfiere in e3. Il re non può catturarla. La casa d1 è occupata dalla sua donna, le altre sono controllate da quella nera.",
      "t": "Tocca al Nero. Dai matto in una mossa.",
      "tag": "Lichess dRln0"
     },
     {
      "l": 1,
      "s": "10.&nbsp;Dxf7#",
      "tito": "2. La solita casa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rn1qkb1r/5ppp/2bp4/pp2p3/8/PB3Q2/1PPP1PPP/R1B1K1NR w KQkq -&quot;,&quot;gira&quot;:0,&quot;sol&quot;:[&quot;f3f7&quot;],&quot;si&quot;:&quot;Donna e alfiere, lo schema del barbiere.&quot;,&quot;altro&quot;:&quot;È una mossa regolare, ma non è matto.&quot;,&quot;id&quot;:&quot;sc4-56&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna cattura in f7 con l’appoggio dell’alfiere in b3. Il Nero ha speso quattro mosse per i pedoni e il suo alfiere in f8 è ancora fermo, perciò non ha potuto arroccare.",
      "t": "Tocca al Bianco. Dai matto in una mossa.",
      "tag": "Lichess QyQi3"
     },
     {
      "l": 1,
      "s": "10…&nbsp;Axf2#",
      "tito": "3. Un re senza case",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1k2r/pp1n1ppp/1qp2n2/2bP4/5N2/1P1p3P/PBPN1PP1/R2QKB1R b KQkq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c5f2&quot;],&quot;si&quot;:&quot;I pezzi rimasti in casa hanno tolto al re ogni via di fuga.&quot;,&quot;altro&quot;:&quot;È una mossa regolare, ma non è matto.&quot;,&quot;id&quot;:&quot;sc4-57&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere cattura in f2, protetto dalla donna in b6. Il re è chiuso in e1 dai suoi stessi pezzi, e l’unica casa vuota, e2, è controllata dal pedone in d3.",
      "t": "Tocca al Nero. Dai matto in una mossa.",
      "tag": "Lichess GtuLB"
     },
     {
      "l": 2,
      "s": "11…&nbsp;Af2#",
      "tito": "4. La donna lontana da casa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk2r/pp3ppp/8/2b5/4pPn1/1P6/PBQ1N1PP/RN2KB1R b KQkq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c5f2&quot;],&quot;si&quot;:&quot;La colonna aperta toglie al re due case.&quot;,&quot;altro&quot;:&quot;È una mossa regolare, ma non è matto.&quot;,&quot;id&quot;:&quot;sc4-58&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere va in f2, protetto dal cavallo in g4. La donna bianca non può intervenire, perché il cavallo in e2 le chiude la seconda traversa. La donna nera controlla d1 e d2 lungo la colonna d, che è aperta.",
      "t": "La donna bianca è uscita presto, il re non ha arroccato. Tocca al Nero, matto in una mossa.",
      "tag": "Lichess Ry4xT"
     },
     {
      "l": 2,
      "s": "6…&nbsp;Axf2+ 7.&nbsp;Rd2 De3#",
      "tito": "5. Alla sesta mossa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb1k2r/pp1p1ppp/1q2pB2/2b5/8/2N2N2/PPP1PPPP/R2QKB1R b KQkq -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;c5f2&quot;,&quot;e1d2&quot;,&quot;b6e3&quot;],&quot;si&quot;:&quot;Il Bianco aveva appena catturato un cavallo, ma il re era solo.&quot;,&quot;id&quot;:&quot;sc4-59&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere cattura in f2 con scacco, protetto dalla donna in b6. Il re può andare solo in d2, e lì la donna scende in e3, protetta dall’alfiere. La casa c1 sembra libera, ma si trova sulla stessa diagonale dello scacco.",
      "t": "Tocca al Nero. Matto in due mosse.",
      "tag": "Lichess Dgc5n"
     },
     {
      "l": 2,
      "s": "14.&nbsp;Dd5+ Ae6 15.&nbsp;Dxe6#",
      "tito": "6. L’arrocco mancato",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q2kr/pppb2pp/2np4/6Q1/4P1nN/2NP4/PPP4p/R1B2R1K w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;g5d5&quot;,&quot;d7e6&quot;,&quot;d5e6&quot;],&quot;si&quot;:&quot;La colonna f era aperta e la torre la controllava tutta.&quot;,&quot;id&quot;:&quot;sc4-60&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna dà scacco da d5. Il Nero può solo coprirsi con l’alfiere in e6, e la donna lo cattura dando matto. La torre in f1, sulla colonna aperta, controlla f7 e f8.",
      "t": "Il re nero è arrivato in g8 a piedi e la torre è chiusa nell’angolo. Tocca al Bianco, matto in due mosse.",
      "tag": "Lichess trrBg"
     },
     {
      "l": 3,
      "s": "11…&nbsp;Axf2+ 12.&nbsp;Rf1 Ah3#",
      "tito": "7. Dieci punti non bastano",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bB1rk1/pp3ppp/2pp4/2b1p3/2B1n3/3P1P2/PPP1NP1P/R2QK2R b KQ -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;c5f2&quot;,&quot;e1f1&quot;,&quot;c8h3&quot;],&quot;si&quot;:&quot;Lo scudo di pedoni era rotto e i pezzi neri erano tutti in gioco.&quot;,&quot;id&quot;:&quot;sc4-61&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere cattura in f2, protetto dal cavallo in e4, che controlla anche d2. Il re può andare solo in f1. Il secondo alfiere arriva in h3 e dà matto, perché il pedone g non c’è più e la diagonale è libera.",
      "t": "Il Nero ha appena perso la donna, ma il re bianco è al centro. Matto in due mosse.",
      "tag": "Lichess bwljB"
     },
     {
      "l": 3,
      "s": "12.&nbsp;Df7+ Rd6 13.&nbsp;Cc4#",
      "tito": "8. Il re in mezzo alla scacchiera",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bq1b1r/ppp1k2p/2n2n2/4N2Q/3Pp3/8/PPP2PPP/R1B1K2R w KQ -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;h5f7&quot;,&quot;e7d6&quot;,&quot;e5c4&quot;],&quot;si&quot;:&quot;Pochi pezzi, ma tutti intorno al re.&quot;,&quot;id&quot;:&quot;sc4-62&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna dà scacco in f7, protetta dal cavallo, e lascia al re la sola casa d6. Il cavallo salta allora in c4 e dà matto. Il pedone in d4 controlla c5 ed e5, la donna tutte le altre case libere.",
      "t": "Il re nero è salito in e7. Tocca al Bianco, matto in due mosse.",
      "tag": "Lichess hd1qJ"
     },
     {
      "l": 3,
      "s": "19…&nbsp;Dg2+ 20.&nbsp;Re1 Dxf2#",
      "tito": "9. Lo scudo sparito",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4B1k1/ppp2pp1/1b1p2qp/3N4/5n2/1P3N1P/PBP2P2/R2Q1K2 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;g6g2&quot;,&quot;f1e1&quot;,&quot;g2f2&quot;],&quot;si&quot;:&quot;Senza scudo di pedoni l’arrocco non protegge più.&quot;,&quot;id&quot;:&quot;sc4-63&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna entra in g2, protetta dal cavallo in f4, e il re deve tornare in e1. Poi la donna cattura in f2 con l’appoggio dell’alfiere in b6. In d1 c’è la donna bianca, le altre case sono controllate.",
      "t": "Il Bianco aveva arroccato, ma il pedone in g2 non c’è più. Tocca al Nero, matto in due mosse.",
      "tag": "Lichess rHUzZ"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: il re al centro",
  "gruppi": [
   {
    "istr": "Venti problemi dal database aperto di Lichess, dal più facile al più impegnativo. Siamo sempre nelle prime tredici mosse e il re avversario non ha arroccato. Trova il matto, in una o in due mosse.",
    "es": [
     {
      "l": 2,
      "s": "Prima si cercano tutti gli scacchi possibili, poi per ciascuno si controllano le case di fuga del re, le coperture e le catture.",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1qkbnr/pb2pppp/1ppp4/8/2B1P3/2NP1Q2/PPP2PPP/R1B1K1NR b KQkq -&quot;,&quot;prima&quot;:&quot;b8d7&quot;,&quot;linea&quot;:[&quot;f3f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Matto. Lo scacco viene dalla donna in f7, protetta dall’alfiere in c4. Il re nero era ancora in e8, la casa di partenza.&quot;,&quot;id&quot;:&quot;li-zWG0V&quot;,&quot;tit&quot;:&quot;Lichess zWG0V · difficoltà 399&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn2k2r/ppp2ppp/4pqb1/3p4/3Pn2N/2PBP1P1/PP3PP1/RN1QK2R w KQkq -&quot;,&quot;prima&quot;:&quot;h4g6&quot;,&quot;linea&quot;:[&quot;f6f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Matto. Lo scacco viene dalla donna in f2, protetta dal cavallo in e4. Il re bianco era ancora in e1, la casa di partenza.&quot;,&quot;id&quot;:&quot;li-Z9uZn&quot;,&quot;tit&quot;:&quot;Lichess Z9uZn · difficoltà 583&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb1k2r/pp3ppp/1qP5/4p3/6n1/2NPBN2/PPP2KPP/R2Q1B1R w kq -&quot;,&quot;prima&quot;:&quot;f2e2&quot;,&quot;linea&quot;:[&quot;b6e3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Matto. Lo scacco viene dalla donna in e3, protetta dal cavallo in g4. Il re bianco si trovava in e2, lontano dal riparo dell’arrocco.&quot;,&quot;id&quot;:&quot;li-LpHiO&quot;,&quot;tit&quot;:&quot;Lichess LpHiO · difficoltà 672&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qk2r/pp2ppbp/2b2np1/4N3/3P4/BQP5/5PPP/RN2K2R b KQkq -&quot;,&quot;prima&quot;:&quot;c6g2&quot;,&quot;linea&quot;:[&quot;b3f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Matto. Lo scacco viene dalla donna in f7, protetta dal cavallo in e5. Il re nero era ancora in e8, la casa di partenza.&quot;,&quot;id&quot;:&quot;li-4jEB3&quot;,&quot;tit&quot;:&quot;Lichess 4jEB3 · difficoltà 722&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1kb1r/3pqppp/p1n5/1pPP4/5p2/5N2/PPP3PP/RNBQK2R w KQkq -&quot;,&quot;prima&quot;:&quot;e1d2&quot;,&quot;linea&quot;:[&quot;e7e3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Matto. Lo scacco viene dalla donna in e3, protetta dal pedone in f4. Il re bianco si trovava in d2, lontano dal riparo dell’arrocco.&quot;,&quot;id&quot;:&quot;li-VuVAP&quot;,&quot;tit&quot;:&quot;Lichess VuVAP · difficoltà 796&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bkr3/ppppbppp/5n2/8/3P1B2/8/PPP1QPPP/RN2KB1R w KQ -&quot;,&quot;prima&quot;:&quot;e2c4&quot;,&quot;linea&quot;:[&quot;e7b4&quot;,&quot;e1d1&quot;,&quot;e8e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Matto. Lo scacco viene dalla torre in e1, protetta dall’alfiere in b4. Il re bianco era ancora in e1, la casa di partenza.&quot;,&quot;id&quot;:&quot;li-YMpbv&quot;,&quot;tit&quot;:&quot;Lichess YMpbv · difficoltà 805&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k2r/pp1pppbp/1qn3p1/4P3/5Bn1/2N2N2/PPP2PPP/R2QKB1R w KQkq -&quot;,&quot;prima&quot;:&quot;c3d5&quot;,&quot;linea&quot;:[&quot;b6f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Matto. Lo scacco viene dalla donna in f2, protetta dal cavallo in g4. Il re bianco era ancora in e1, la casa di partenza.&quot;,&quot;id&quot;:&quot;li-CgArU&quot;,&quot;tit&quot;:&quot;Lichess CgArU · difficoltà 859&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb1kb1N/ppp1q2p/6p1/3p4/8/8/PPPPBPPP/RNBKR3 b q -&quot;,&quot;prima&quot;:&quot;e7g7&quot;,&quot;linea&quot;:[&quot;e2b5&quot;,&quot;e8d8&quot;,&quot;e1e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Matto. Lo scacco viene dalla torre in e8, protetta dall’alfiere in b5. Il re nero era ancora in e8, la casa di partenza.&quot;,&quot;id&quot;:&quot;li-7TolB&quot;,&quot;tit&quot;:&quot;Lichess 7TolB · difficoltà 893&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k2r/pp3ppp/1qn1pn2/2b3B1/8/2NP1N2/PPP2PPP/R2QKB1R w KQkq -&quot;,&quot;prima&quot;:&quot;g5f6&quot;,&quot;linea&quot;:[&quot;c5f2&quot;,&quot;e1d2&quot;,&quot;b6e3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Matto. Lo scacco viene dalla donna in e3, protetta dall’alfiere in f2. Il re bianco era ancora in e1, la casa di partenza.&quot;,&quot;id&quot;:&quot;li-Awu0K&quot;,&quot;tit&quot;:&quot;Lichess Awu0K · difficoltà 908&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn2k2r/p3bppp/1p2p3/3q3b/3P1B2/1Q2P2P/P4PP1/R3KBNR w KQkq -&quot;,&quot;prima&quot;:&quot;b3d5&quot;,&quot;linea&quot;:[&quot;e7b4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Matto. Lo scacco viene dall’alfiere in b4. Il re bianco era ancora in e1, la casa di partenza.&quot;,&quot;id&quot;:&quot;li-DseoO&quot;,&quot;tit&quot;:&quot;Lichess DseoO · difficoltà 961&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1qk1r/ppppb3/2n2np1/6Qp/2BPP3/8/PP3PPP/RNB1K2R b KQ -&quot;,&quot;prima&quot;:&quot;c6d4&quot;,&quot;linea&quot;:[&quot;g5h6&quot;,&quot;h8h6&quot;,&quot;c1h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Matto. Lo scacco viene dall’alfiere in h6. Il re nero si trovava in f8, lontano dal riparo dell’arrocco.&quot;,&quot;id&quot;:&quot;li-3l1vX&quot;,&quot;tit&quot;:&quot;Lichess 3l1vX · difficoltà 973&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqkbnr/ppppnppp/8/1N1Pp3/8/8/PPP1PPPP/R1BQKBNR b KQkq -&quot;,&quot;prima&quot;:&quot;c7c6&quot;,&quot;linea&quot;:[&quot;b5d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Matto. Lo scacco viene dal cavallo in d6. Il re nero era ancora in e8, la casa di partenza.&quot;,&quot;id&quot;:&quot;li-NrT39&quot;,&quot;tit&quot;:&quot;Lichess NrT39 · difficoltà 1093&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bq1b1r/ppp1k1pp/8/3Bp3/4Q3/8/PPnP1PPP/RNB2K1R b - -&quot;,&quot;prima&quot;:&quot;c2a1&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;c8e6&quot;,&quot;e5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Matto. Lo scacco viene dalla donna in e6, protetta dall’alfiere in d5. Il re nero si trovava in e7, lontano dal riparo dell’arrocco.&quot;,&quot;id&quot;:&quot;li-e9jq9&quot;,&quot;tit&quot;:&quot;Lichess e9jq9 · difficoltà 1217&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1b1r/1bp3pp/p3k3/1p1np3/3nQ3/1B6/PPPP1PPP/RNB1R1K1 b - -&quot;,&quot;prima&quot;:&quot;d4b3&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;e6f7&quot;,&quot;e5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Matto. Lo scacco viene dalla donna in e6, protetta dalla torre in e1. Il re nero si trovava in e6, lontano dal riparo dell’arrocco.&quot;,&quot;id&quot;:&quot;li-L5EDX&quot;,&quot;tit&quot;:&quot;Lichess L5EDX · difficoltà 1273&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqkbnr/pppp4/2n2p2/5QNp/4Pp1P/2N5/PPPP2P1/R1B1KB1R b KQkq -&quot;,&quot;prima&quot;:&quot;f6g5&quot;,&quot;linea&quot;:[&quot;f5g6&quot;,&quot;e8e7&quot;,&quot;c3d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Matto. Lo scacco viene dal cavallo in d5. Il re nero era ancora in e8, la casa di partenza.&quot;,&quot;id&quot;:&quot;li-dv6ki&quot;,&quot;tit&quot;:&quot;Lichess dv6ki · difficoltà 1286&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1qkbnr/1p3ppp/p2p4/2p1N3/2B1P1b1/P1N5/1PPP1PPP/R1BQK2R b KQkq -&quot;,&quot;prima&quot;:&quot;g4d1&quot;,&quot;linea&quot;:[&quot;c4f7&quot;,&quot;e8e7&quot;,&quot;c3d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Matto. Lo scacco viene dal cavallo in d5. Il re nero era ancora in e8, la casa di partenza.&quot;,&quot;id&quot;:&quot;li-vlb8r&quot;,&quot;tit&quot;:&quot;Lichess vlb8r · difficoltà 1368&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k2r/pp3ppp/3b4/2p1q3/3n4/2NP2P1/PP2BP1P/R1BQK2R w KQkq -&quot;,&quot;prima&quot;:&quot;c1f4&quot;,&quot;linea&quot;:[&quot;d4f3&quot;,&quot;e1f1&quot;,&quot;c8h3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Matto. Lo scacco viene dall’alfiere in h3. Il re bianco era ancora in e1, la casa di partenza.&quot;,&quot;id&quot;:&quot;li-qEaxU&quot;,&quot;tit&quot;:&quot;Lichess qEaxU · difficoltà 1424&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1kb1r/ppp2ppp/2n2n2/qN2p3/8/4B3/PPP3PP/2KRQBNR b kq -&quot;,&quot;prima&quot;:&quot;a5e1&quot;,&quot;linea&quot;:[&quot;b5c7&quot;,&quot;e8e7&quot;,&quot;e3c5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Matto. Lo scacco viene dall’alfiere in c5. Il re nero era ancora in e8, la casa di partenza.&quot;,&quot;id&quot;:&quot;li-nEBgj&quot;,&quot;tit&quot;:&quot;Lichess nEBgj · difficoltà 1645&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1kbnr/pp2qppp/2p5/1Q1Pn3/8/8/PPPP2PP/RNB1KBNR w KQkq -&quot;,&quot;prima&quot;:&quot;d5c6&quot;,&quot;linea&quot;:[&quot;e5d3&quot;,&quot;e1d1&quot;,&quot;d3f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Matto. Lo scacco viene dal cavallo in f2. Il re bianco era ancora in e1, la casa di partenza.&quot;,&quot;id&quot;:&quot;li-xMwqA&quot;,&quot;tit&quot;:&quot;Lichess xMwqA · difficoltà 1741&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1qkb1r/ppp1nppp/8/3NN3/2B1P1b1/8/PPPP1PPP/R1BQK2R b KQkq -&quot;,&quot;prima&quot;:&quot;g4d1&quot;,&quot;linea&quot;:[&quot;d5f6&quot;,&quot;g7f6&quot;,&quot;c4f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Matto. Lo scacco viene dall’alfiere in f7, protetto dal cavallo in e5. Il re nero era ancora in e8, la casa di partenza.&quot;,&quot;id&quot;:&quot;li-BskjF&quot;,&quot;tit&quot;:&quot;Lichess BskjF · difficoltà 1862&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Guarda le case intorno al re e cerca uno scacco che non gli lasci uscite.&quot;},&quot;id&quot;:&quot;sc4-64&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
