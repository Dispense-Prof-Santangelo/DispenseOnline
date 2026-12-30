/* SCACCHI, CAPITOLO 56 — testi originali. File generato da SCACCHI/generatori/cap56.py: non modificare a mano. */
LIBRO.capitoli.sc56.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "c5, d5, e5, f5",
     "tito": "Le case controllate",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4k3/ppp2ppp/8/8/3PP3/8/PP3PPP/4K3 w - -&quot;,&quot;sol&quot;:[&quot;c5&quot;,&quot;d5&quot;,&quot;e5&quot;,&quot;f5&quot;],&quot;si&quot;:&quot;Un muro di quattro case nella metà nera della scacchiera.&quot;,&quot;aiuto&quot;:&quot;I pedoni controllano in diagonale, non in avanti.&quot;,&quot;id&quot;:&quot;sc56-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Ogni pedone controlla le due case in diagonale davanti a sé. Il pedone d4 controlla c5 ed e5, il pedone e4 controlla d5 e f5.",
     "t": "Tocca tutte le case controllate dai due pedoni centrali bianchi."
    },
    {
     "l": 1,
     "s": "8.&nbsp;Cbxd2 d5",
     "tito": "Una mossa per fermarli",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk2r/pppp1ppp/2n2n2/8/2BPP3/5N2/PP1b1PPP/RN1QK2R w KQkq -&quot;,&quot;prima&quot;:&quot;b1d2&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d7d5&quot;],&quot;si&quot;:&quot;Il centro non fa in tempo a muoversi.&quot;,&quot;altro&quot;:&quot;Quale pedone può avanzare di due passi e attaccare due bersagli?&quot;,&quot;id&quot;:&quot;sc56-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca e4 e l’alfiere in c4. Il Bianco deve cambiare in d5 e resta con un solo pedone centrale, isolato.",
     "t": "Il Bianco ha appena ripreso in d2 e vuole avanzare. Colpisci il centro con un pedone."
    },
    {
     "l": 2,
     "s": "3.&nbsp;e4 e5",
     "tito": "Anche contro il gambetto di donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq -&quot;,&quot;prima&quot;:&quot;e2e4&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e7e5&quot;],&quot;no&quot;:{&quot;c7c5&quot;:&quot;Il Bianco avanza in d5 e il suo centro guadagna spazio.&quot;,&quot;b7b5&quot;:&quot;Il pedone in c4 non si riesce a tenere, e il centro bianco resta intatto.&quot;},&quot;si&quot;:&quot;Il centro va colpito subito.&quot;,&quot;altro&quot;:&quot;Nelle aperture di pedone di donna la spinta tipica non è in d5.&quot;,&quot;id&quot;:&quot;sc56-3&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta attacca d4. Se il Bianco cattura, il Nero cambia le donne e il re bianco perde l’arrocco.",
     "t": "Il Bianco ha formato il centro mobile. Rispondi con la spinta di due passi del pedone centrale."
    },
    {
     "l": 2,
     "s": "13.&nbsp;e5 f5 14.&nbsp;exf6",
     "tito": "Quando il centro avanza",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnbq1rk1/pp2ppb1/2pp4/6pQ/3PP3/2NB2P1/PPP3PP/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;e7e6&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;f7f5&quot;,&quot;e5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-4&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta apre la diagonale all’alfiere in d3 e minaccia il matto in h7. Il Nero si difende con il pedone f, ma il Bianco lo cattura en passant.",
     "t": "Nessuno ha fermato i pedoni bianchi. Trova la spinta che decide.",
     "tag": "Lichess BUhRY"
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un centro mobile garantisce sempre un vantaggio.&quot;,0,&quot;Solo se non viene smontato subito dall’avversario.&quot;],[&quot;Due pedoni affiancati in quarta traversa controllano quattro case della quinta.&quot;,1,&quot;Sono c5, d5, e5 e f5 per i pedoni in d4 ed e4.&quot;],[&quot;Contro un centro mobile conviene aspettare che avanzi.&quot;,0,&quot;Avanzando scaccia i pezzi. Va colpito prima.&quot;],[&quot;Chi scaccia un pezzo con un pedone guadagna un tempo.&quot;,1,&quot;Il pezzo attaccato deve muoversi di nuovo.&quot;]],&quot;id&quot;:&quot;sc56-5&quot;}\"></div>",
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
     "s": "10.&nbsp;exd5",
     "tito": "Un tempo speso due volte",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/2N2N2/P4PPP/R1BQ1RK1 b kq -&quot;,&quot;prima&quot;:&quot;d6d5&quot;,&quot;sol&quot;:[&quot;e4d5&quot;],&quot;no&quot;:{&quot;c3d5&quot;:&quot;Il pedone è preso e il Bianco sta bene, ma nessun pezzo nero è costretto a muoversi. Cerca la cattura che attacca anche il cavallo.&quot;,&quot;c4d5&quot;:&quot;Il pedone è preso, ma nessun pezzo nero è costretto a muoversi. Cerca la cattura che attacca anche il cavallo.&quot;},&quot;si&quot;:&quot;Il Nero ha perso un pedone e deve ancora salvare il cavallo. La spinta liberatrice in due tempi arriva tardi.&quot;,&quot;altro&quot;:&quot;Quale cattura in d5 attacca subito c6?&quot;,&quot;id&quot;:&quot;sc56-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone d nero ha impiegato due mosse per arrivare in d5, una per andare in d6 e una per avanzare ancora. Intanto il Bianco ha sviluppato tutto. La cattura guadagna un pedone e attacca il cavallo in c6, che deve muoversi.",
     "t": "Nel gambetto Evans il Nero prova lo stesso colpo dell’Italiana, ma il suo pedone era già in d6. Gioca la risposta che prende un pedone e guadagna anche un tempo."
    },
    {
     "l": 1,
     "s": "6.&nbsp;e5 d5",
     "tito": "Il contrattacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk2r/pppp1ppp/2n2n2/2b5/2BpP3/2P2N2/PP3PPP/RNBQK2R w KQkq -&quot;,&quot;prima&quot;:&quot;e4e5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d7d5&quot;],&quot;no&quot;:{&quot;f6g4&quot;:&quot;Il Bianco riprende in d4 e il suo centro resta in piedi.&quot;,&quot;f6e4&quot;:&quot;Senza il sostegno del pedone in d5 il cavallo viene subito attaccato.&quot;},&quot;si&quot;:&quot;Attacco contro attacco.&quot;,&quot;altro&quot;:&quot;Invece di salvare il pezzo attaccato, attaccane uno dell’avversario.&quot;,&quot;id&quot;:&quot;sc56-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca l’alfiere in c4 e difende la casa e4, dove il cavallo potrà andare. Se si muove subito il cavallo, il Bianco riprende in d4 e tiene il centro.",
     "t": "Il pedone attacca il cavallo in f6. Trova la risposta migliore."
    },
    {
     "l": 2,
     "s": "7.&nbsp;Ab5 Ce4",
     "tito": "Dopo la ritirata dell’alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk2r/ppp2ppp/2n2n2/2bpP3/2Bp4/2P2N2/PP3PPP/RNBQK2R w KQkq d6&quot;,&quot;prima&quot;:&quot;c4b5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f6e4&quot;],&quot;si&quot;:&quot;Un cavallo al centro, sostenuto da un pedone.&quot;,&quot;altro&quot;:&quot;Una casa centrale è ora difesa dal pedone d5.&quot;,&quot;id&quot;:&quot;sc56-8&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa e4 è difesa dal pedone in d5. Il cavallo si salva e occupa il centro.",
     "t": "L’alfiere si è salvato, il cavallo è ancora attaccato. Qual è la casa migliore per lui?"
    },
    {
     "l": 3,
     "s": "13.&nbsp;e5 f5 14.&nbsp;exf6",
     "tito": "Il centro contro il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1q1rk1/1bppbp1n/p3p2Q/1p6/3PP3/P1NB1N1P/1PP2PP1/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;g8h8&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;f7f5&quot;,&quot;e5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-9&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta scopre l’alfiere in d3 e minaccia il matto in h7. Il Nero può opporsi solo con il pedone f, che viene catturato en passant e apre altre linee.",
     "t": "Il Bianco ha un centro mobile e la donna vicino al re. Trova la spinta.",
     "tag": "Lichess Ii5Yj"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nel gambetto Evans il Bianco dà un pedone per costruire il centro.&quot;,1,&quot;Ogni attacco all’alfiere gli fa guadagnare un tempo.&quot;],[&quot;Chi ha sacrificato un pedone per il centro può aspettare tranquillo.&quot;,0,&quot;Se il Nero completa lo sviluppo resta con un pedone in più.&quot;],[&quot;Con l’alfiere bianco in c4, la spinta del Nero in d5 attacca un pezzo.&quot;,1,&quot;Per questo si può lasciare un cavallo sotto attacco.&quot;],[&quot;Quando un pedone attacca un pezzo bisogna sempre spostare quel pezzo.&quot;,0,&quot;Si può anche attaccare un pezzo dello stesso valore.&quot;]],&quot;id&quot;:&quot;sc56-10&quot;}\"></div>",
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
     "s": "Ae2, Ad3, Ac4, Ab5+, Aa6",
     "tito": "Tutte le strade dell’alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -&quot;,&quot;sol&quot;:[&quot;f1e2&quot;,&quot;f1d3&quot;,&quot;f1c4&quot;,&quot;f1b5&quot;,&quot;f1a6&quot;],&quot;si&quot;:&quot;Lo spazio si misura anche così, contando le case.&quot;,&quot;altro&quot;:&quot;Segui la diagonale da f1 fino al bordo.&quot;,&quot;id&quot;:&quot;sc56-11&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere raggiunge cinque case. In a6 però verrebbe catturato, quindi quelle utili sono quattro. L’alfiere nero in f8 ne ha una sola.",
     "t": "Trova tutte le mosse dell’alfiere bianco in f1."
    },
    {
     "l": 1,
     "s": "d6",
     "tito": "Il punto debole",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r2q1rk1/pp2bpp1/2pp3p/4n3/4P3/1B2N3/PPPQ1PPP/R4RK1 b - -&quot;,&quot;sol&quot;:[&quot;d6&quot;],&quot;si&quot;:&quot;La colonna d è semiaperta per il Bianco, che lo attaccherà con la torre e la donna.&quot;,&quot;aiuto&quot;:&quot;Quale pedone ha perso il suo difensore?&quot;,&quot;id&quot;:&quot;sc56-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Finché il pedone c era in c7 difendeva d6. Ora il pedone d6 può contare solo sui pezzi.",
     "t": "Il Nero ha scacciato il cavallo con il pedone c. Tocca il pedone nero che è diventato debole."
    },
    {
     "l": 1,
     "s": "13.&nbsp;Dxd6#",
     "tito": "Dritti su d6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b3nr/ppNk1ppp/3p4/8/4P3/8/PqPQ1PPP/3RKB1R b K -&quot;,&quot;prima&quot;:&quot;d7c7&quot;,&quot;linea&quot;:[&quot;d2d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-13&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura il pedone d6 e dà matto. Il re ha intorno i suoi stessi pezzi e nessuna casa libera.",
     "t": "Il Nero ha preso un pedone in b2 e ha dimenticato quello in d6. Matto in una mossa.",
     "tag": "Lichess ubzRW"
    },
    {
     "l": 2,
     "s": "16.&nbsp;f5 Axf5 17.&nbsp;exf5",
     "tito": "Lo spazio diventa materiale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/1pp2ppp/p2pb3/4n3/4PP2/P1P1P3/1P1NB2P/R3K2R b KQ -&quot;,&quot;prima&quot;:&quot;e5d7&quot;,&quot;linea&quot;:[&quot;f4f5&quot;,&quot;e6f5&quot;,&quot;e4f5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca l’alfiere in e6, che non ha case libere. Il Nero lo cede per un pedone.",
     "t": "Il pedone in e4 toglie già d5 e f5 all’alfiere nero. Completa il lavoro.",
     "tag": "Lichess AXx9B"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nel piccolo centro il Nero non ha pedoni sulla colonna e.&quot;,1,&quot;Il pedone e nero è stato cambiato, e quello rimasto è in d6.&quot;],[&quot;Un cavallo in d5 si scaccia senza conseguenze con il pedone in c6.&quot;,0,&quot;Il pedone d6 perde il suo difensore e diventa arretrato.&quot;],[&quot;Il Bianco ha più spazio.&quot;,1,&quot;Il suo pedone è un passo più avanti di quello nero.&quot;],[&quot;Con il piccolo centro il Bianco deve attaccare subito il re.&quot;,0,&quot;È un vantaggio che dura, si può sfruttare con calma.&quot;]],&quot;id&quot;:&quot;sc56-15&quot;}\"></div>",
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
     "s": "4…&nbsp;Cxd5 5.&nbsp;Dxd5",
     "tito": "Con che cosa riprendere?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2qrbk1/ppp1npp1/3p3p/3N4/4P3/1B6/PPPQ1PPP/3RR1K1 b - -&quot;,&quot;prima&quot;:&quot;e7d5&quot;,&quot;sol&quot;:[&quot;d2d5&quot;],&quot;no&quot;:{&quot;b3d5&quot;:&quot;Il punto forte resta ai pezzi, ma l’alfiere attacca soltanto b7 e il Nero fa in tempo a difendersi con il pedone in c6. C’è una ripresa che attacca due pedoni.&quot;,&quot;e4d5&quot;:&quot;Il punto forte è occupato da un pedone e le torri si cambieranno sulla colonna e. La posizione diventa pari.&quot;},&quot;si&quot;:&quot;La donna attacca b7 e, sostenuta dall’alfiere in b3, anche f7. Uno dei due pedoni cade.&quot;,&quot;altro&quot;:&quot;La casa d5 serve ai pezzi, non ai pedoni. Quale pezzo da lì attacca di più?&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;d5&quot;,&quot;b7&quot;,1],[&quot;d5&quot;,&quot;f7&quot;,1]]},&quot;id&quot;:&quot;sc56-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Si riprende con un pezzo, e il migliore è la donna. Da d5 attacca b7 e, insieme all’alfiere in b3, anche f7. Il Nero non può difendere tutto. Con l’alfiere si attacca soltanto b7. La ripresa con il pedone chiude invece la colonna d e apre la colonna e ai cambi.",
     "t": "Il Nero ha cambiato il cavallo in d5. Riprendi con il pezzo che crea due minacce nello stesso momento."
    },
    {
     "l": 2,
     "s": "7…&nbsp;Txb2 8.&nbsp;Ab3",
     "tito": "Chiudi la porta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1r1qrbk1/2p2pp1/p2p3p/3B4/4P3/8/PPPQ1PPP/3RR1K1 b - -&quot;,&quot;prima&quot;:&quot;b8b2&quot;,&quot;sol&quot;:[&quot;d5b3&quot;],&quot;si&quot;:&quot;Una torre in seconda traversa può essere una prigioniera.&quot;,&quot;altro&quot;:&quot;Quale colonna le serve per tornare a casa?&quot;,&quot;id&quot;:&quot;sc56-17&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si mette alle spalle della torre, che non ha più case sicure. La donna in c3 la attaccherà.",
     "t": "La torre nera ha preso in b2. Trova la mossa che la intrappola."
    },
    {
     "l": 2,
     "s": "10.&nbsp;f3 d5",
     "tito": "Il momento della spinta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqrbk1/ppp2pp1/3p1n1p/8/3NP3/2N1B3/PPPQBPPP/R4RK1 w - -&quot;,&quot;prima&quot;:&quot;f2f3&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d6d5&quot;],&quot;si&quot;:&quot;È la mossa a cui servivano la torre in e8 e il cavallo in f6.&quot;,&quot;altro&quot;:&quot;Quale pedone può attaccare e4?&quot;,&quot;id&quot;:&quot;sc56-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca e4, che è sulla stessa colonna della torre in e8. Dopo i cambi in d5 il piccolo centro non c’è più.",
     "t": "I pezzi neri sono schierati. Gioca la spinta che elimina il piccolo centro."
    },
    {
     "l": 3,
     "s": "11.&nbsp;Dd5+ Rf6 12.&nbsp;Df5#",
     "tito": "Il re esce al centro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bq1r2/pppnbkpp/2npN3/8/4P3/2N4P/PPP2PP1/R1BQ1RK1 b - -&quot;,&quot;prima&quot;:&quot;f7e6&quot;,&quot;linea&quot;:[&quot;d1d5&quot;,&quot;e6f6&quot;,&quot;d5f5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-19&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco in d5, il punto forte del piccolo centro. Il re può andare solo in f6 e la donna dà matto in f5, protetta dal pedone in e4.",
     "t": "Il pedone in e4 controlla d5 e f5. Matto in due mosse.",
     "tag": "Lichess HP9lE"
    },
    {
     "l": 1,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Chi ha meno spazio di solito cerca i cambi.&quot;,1,&quot;Con meno pezzi si sta meno stretti.&quot;],[&quot;Il Nero si libera con la spinta in d5.&quot;,1,&quot;Così elimina il pedone in e4.&quot;],[&quot;Riprendere in d5 con il pedone conserva il punto forte.&quot;,0,&quot;Lo occupa, e i pezzi non possono più usarlo.&quot;],[&quot;Cambiare un cavallo in d5 obbliga il Nero a muovere il pedone c.&quot;,0,&quot;Il cavallo può arrivare in e7 e cambiarsi senza toccare i pedoni.&quot;]],&quot;id&quot;:&quot;sc56-20&quot;}\"></div>",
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
     "s": "b2, g2, b7, g7",
     "tito": "Le quattro case del fianchetto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;sol&quot;:[&quot;b2&quot;,&quot;g2&quot;,&quot;b7&quot;,&quot;g7&quot;],&quot;si&quot;:&quot;Da ognuna parte una diagonale maggiore.&quot;,&quot;aiuto&quot;:&quot;Due sono in seconda traversa e due in settima, sulle colonne dei cavalli.&quot;,&quot;id&quot;:&quot;sc56-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Sono le case da cui partono i pedoni b e g. Quando il pedone avanza di un passo, l’alfiere può occuparle.",
     "t": "Tocca tutte le case in cui un alfiere, bianco o nero, si trova in fianchetto."
    },
    {
     "l": 2,
     "s": "d4 ed e5",
     "tito": "A distanza",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/1P6/PBPPPPPP/RN1QKBNR b KQkq -&quot;,&quot;sol&quot;:[&quot;d4&quot;,&quot;e5&quot;],&quot;si&quot;:&quot;Senza un solo pedone in quarta traversa il Bianco è già presente al centro.&quot;,&quot;aiuto&quot;:&quot;Il centro è formato da d4, e4, d5 ed e5.&quot;,&quot;id&quot;:&quot;sc56-22&quot;}\"></div>",
     "nr": 1,
     "sv": "La diagonale dell’alfiere in b2 passa per c3, d4, e5, f6 e g7. Le case centrali sono d4 ed e5.",
     "t": "Tocca le case del centro controllate dall’alfiere in b2."
    },
    {
     "l": 2,
     "s": "f6 e h6",
     "tito": "Il prezzo della spinta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppp1p/6p1/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -&quot;,&quot;sol&quot;:[&quot;f6&quot;,&quot;h6&quot;],&quot;si&quot;:&quot;Sarà l’alfiere in g7 a sorvegliarle.&quot;,&quot;aiuto&quot;:&quot;Un pedone in g7 controlla le due case in diagonale davanti a sé, verso il basso.&quot;,&quot;id&quot;:&quot;sc56-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in g7 difendeva f6 e h6. Avanzando in g6 smette di farlo e controlla f5 e h5.",
     "t": "Il Nero ha spinto il pedone da g7 a g6. Tocca le due case che quel pedone difendeva e che ora non difende più."
    },
    {
     "l": 1,
     "s": "5…&nbsp;Axg2 6.&nbsp;Cf3 Axh1",
     "tito": "La grande diagonale è libera",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1qkbnr/pbp1pppp/1p6/8/2BP4/4P3/PP3PPP/RNBQK1NR w KQkq -&quot;,&quot;prima&quot;:&quot;b1c3&quot;,&quot;linea&quot;:[&quot;b7g2&quot;,&quot;g1f3&quot;,&quot;g2h1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-24&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in b7 percorre tutta la diagonale e cattura in g2. La torre in h1 non ha case per fuggire.",
     "t": "Il Bianco ha sviluppato l’alfiere di re e ha lasciato scoperto g2. Tocca al Nero.",
     "tag": "Lichess xk0rC"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un alfiere in fianchetto controlla due case del centro, se la diagonale è libera.&quot;,1,&quot;Ogni diagonale maggiore attraversa due case centrali.&quot;],[&quot;Il fianchetto richiede una mossa sola.&quot;,0,&quot;Prima si muove il pedone, poi l’alfiere.&quot;],[&quot;Gli ipermoderni volevano controllare il centro con i pezzi.&quot;,1,&quot;Attaccavano da lontano i pedoni avversari.&quot;],[&quot;Il fianchetto è molto comune nelle partite aperte con i pedoni in e4 ed e5.&quot;,0,&quot;Lì il tempo conta troppo, e si trova più spesso nelle posizioni chiuse.&quot;]],&quot;id&quot;:&quot;sc56-25&quot;}\"></div>",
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
     "s": "1.&nbsp;e4 e5 2.&nbsp;Cf3 Cc6 3.&nbsp;Ab5 g6 4.&nbsp;d4 exd4 5.&nbsp;Cxd4 Ag7",
     "tito": "L’apertura di Steinitz",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;gira&quot;:1,&quot;mosse&quot;:[&quot;e2e4&quot;,&quot;e7e5&quot;,&quot;g1f3&quot;,&quot;b8c6&quot;,&quot;f1b5&quot;,&quot;g7g6&quot;,&quot;d2d4&quot;,&quot;e5d4&quot;,&quot;f3d4&quot;,&quot;f8g7&quot;],&quot;note&quot;:{&quot;6&quot;:&quot;Il pedone fa posto all’alfiere.&quot;,&quot;10&quot;:&quot;L’alfiere attacca subito il cavallo in d4.&quot;},&quot;si&quot;:&quot;Il centro è vuoto di pedoni neri, ma non è indifeso.&quot;,&quot;id&quot;:&quot;sc56-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero prepara il fianchetto alla terza mossa e lascia al Bianco il centro. L’alfiere arriva in g7 attaccando il cavallo in d4.",
     "t": "Gioca le prime cinque mosse della partita."
    },
    {
     "l": 2,
     "s": "d5",
     "tito": "Una ritirata con uno scopo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r1bq1rk1/ppppnpbp/5np1/1B6/3NP3/2N1B3/PPP2PPP/R2Q1RK1 w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d5&quot;],&quot;per&quot;:{&quot;f5&quot;:&quot;Anche f5 è controllata dal cavallo, ma lì il pedone f indebolirebbe il re e non attaccherebbe meglio il centro.&quot;,&quot;d6&quot;:&quot;In d6 il pedone arriva anche senza il cavallo in e7, e il Bianco conserverebbe il piccolo centro.&quot;,&quot;e5&quot;:&quot;La colonna e nera non ha più pedoni.&quot;},&quot;si&quot;:&quot;È la spinta che libera tutta la posizione.&quot;,&quot;aiuto&quot;:&quot;Quale casa centrale controlla il cavallo da e7?&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;d7&quot;,&quot;d5&quot;],[&quot;e7&quot;,&quot;d5&quot;],[&quot;f6&quot;,&quot;d5&quot;]],&quot;g&quot;:[&quot;d5&quot;]},&quot;id&quot;:&quot;sc56-27&quot;}\"></div>",
     "nr": 1,
     "sv": "In e7 il cavallo controlla d5, insieme all’altro cavallo e alla donna. Il pedone d può avanzare di due passi ed eliminare e4.",
     "t": "Steinitz ha portato il cavallo da c6 a e7. Tocca la casa in cui vuole spingere un pedone con l’aiuto di quel cavallo."
    },
    {
     "l": 2,
     "s": "d5 oppure c6, seguita da d5",
     "tito": "Il centro si apre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1rk1/ppppnpbp/5np1/1B6/3NP3/2N1B3/PPP2PPP/R2Q1RK1 w - -&quot;,&quot;prima&quot;:&quot;d1d2&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d7d5&quot;,&quot;c7c6&quot;],&quot;si&quot;:&quot;Il Nero ottiene linee aperte per tutti i pezzi.&quot;,&quot;altro&quot;:&quot;Il cavallo in e7 ha preparato una spinta.&quot;,&quot;id&quot;:&quot;sc56-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta immediata elimina il pedone e4 e apre linee ai pezzi neri. Anche prepararla con il pedone in c6 è buono.",
     "t": "Continua come Steinitz. Attacca il centro."
    },
    {
     "l": 2,
     "s": "15.&nbsp;Axd2 Axb2",
     "tito": "La ripresa sbagliata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r4rk1/ppp2pbp/6p1/8/6b1/1N2B3/PPPq1PPP/R4RK1 w - -&quot;,&quot;prima&quot;:&quot;e3d2&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g7b2&quot;],&quot;si&quot;:&quot;Ecco perché Englisch riprese con il cavallo.&quot;,&quot;altro&quot;:&quot;Guarda che cosa c’è in fondo alla diagonale dell’alfiere in g7.&quot;,&quot;id&quot;:&quot;sc56-29&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere percorre la diagonale e cattura il pedone indifeso, attaccando anche la torre in a1.",
     "t": "Se il Bianco avesse ripreso in d2 con l’alfiere, che cosa avrebbe giocato il Nero?"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Steinitz occupò il centro con i pedoni fin dall’inizio.&quot;,0,&quot;Cambiò il pedone e lo colpì da lontano.&quot;],[&quot;L’alfiere in g7 attaccava il cavallo in d4.&quot;,1,&quot;Tutta la diagonale era libera.&quot;],[&quot;Alla fine del nostro esempio il Nero ha la coppia degli alfieri.&quot;,1,&quot;Il Bianco ha ceduto l’alfiere campochiaro in g4.&quot;],[&quot;Il fianchetto è la scelta migliore in ogni partita aperta.&quot;,0,&quot;Di solito lì è troppo lento.&quot;]],&quot;id&quot;:&quot;sc56-30&quot;}\"></div>",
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
     "s": "8.&nbsp;d5 Axc3+",
     "tito": "La diagonale si apre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqk2r/pp2ppbp/6p1/2p5/2BPP3/2P5/P4PPP/R1BQK1NR w KQkq -&quot;,&quot;prima&quot;:&quot;d4d5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g7c3&quot;],&quot;si&quot;:&quot;Un pedone centrale non copriva soltanto il centro.&quot;,&quot;altro&quot;:&quot;Che cosa vede ora l’alfiere in g7?&quot;,&quot;id&quot;:&quot;sc56-31&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere dà scacco e attacca la torre in a1. È un doppio attacco reso possibile dal pedone che ha lasciato d4.",
     "t": "Il Bianco ha spinto in d5. Trova la risposta più forte."
    },
    {
     "l": 2,
     "s": "8.&nbsp;dxc5 Axc3+",
     "tito": "E se cattura?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqk2r/pp2ppbp/6p1/2p5/2BPP3/2P5/P4PPP/R1BQK1NR w KQkq -&quot;,&quot;prima&quot;:&quot;d4c5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g7c3&quot;],&quot;si&quot;:&quot;Il pedone d4 era legato alla difesa della diagonale.&quot;,&quot;altro&quot;:&quot;La diagonale a1-h8 è libera fino a c3.&quot;,&quot;id&quot;:&quot;sc56-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Anche in questo caso il pedone lascia d4 e l’alfiere cattura in c3 con scacco, attaccando la torre in a1.",
     "t": "Il Bianco ha preferito catturare in c5. Punisci la scelta."
    },
    {
     "l": 1,
     "s": "L’alfiere in g7 e il pedone in c5.",
     "tito": "Chi attacca d4?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqk2r/pp2ppbp/6p1/2p5/2BPP3/2P5/P4PPP/R1BQK1NR w KQkq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c5&quot;,&quot;g7&quot;],&quot;si&quot;:&quot;Un pedone e un alfiere bastano a tenere fermi due pedoni.&quot;,&quot;aiuto&quot;:&quot;Uno è vicino, l’altro è lontano.&quot;,&quot;id&quot;:&quot;sc56-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca in diagonale, l’alfiere lungo la grande diagonale. Il cavallo in c6 può diventare il terzo attaccante.",
     "t": "Tocca il pezzo e il pedone neri che attaccano d4 in questo momento."
    },
    {
     "l": 3,
     "s": "14…&nbsp;Cxd3 15.&nbsp;Dxd3 Cxc3 16.&nbsp;Axc3 Dxd3 17.&nbsp;cxd3 Axc3",
     "tito": "Una diagonale e molti scambi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/1p3pbp/p1p3p1/3nn3/8/1PNBP2P/P1P2PP1/R1BQ1RK1 w - -&quot;,&quot;prima&quot;:&quot;c1b2&quot;,&quot;linea&quot;:[&quot;e5d3&quot;,&quot;d1d3&quot;,&quot;d5c3&quot;,&quot;b2c3&quot;,&quot;d8d3&quot;,&quot;c2d3&quot;,&quot;g7c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero elimina prima l’alfiere in d3 e poi il cavallo in c3. A ogni passo il Bianco deve riprendere. Alla fine l’alfiere in g7 cattura in c3 senza che nessuno possa rispondere, e il Nero ha guadagnato un pezzo.",
     "t": "Tocca al Nero. Calcola gli scambi fino in fondo, tenendo d’occhio l’alfiere in g7.",
     "tag": "Lichess C014Z"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nella difesa Grünfeld il Nero invita il Bianco a costruire il centro.&quot;,1,&quot;Poi lo attacca con i pezzi e con il pedone c.&quot;],[&quot;La spinta in c5 serve a difendere il cavallo.&quot;,0,&quot;Serve ad attaccare d4.&quot;],[&quot;Il Bianco sostiene d4 con un cavallo e con un alfiere.&quot;,1,&quot;Le case tipiche sono e2 ed e3.&quot;],[&quot;Un centro di pedoni non può mai essere attaccato dai pezzi.&quot;,0,&quot;È l’idea su cui si basa questa difesa.&quot;]],&quot;id&quot;:&quot;sc56-35&quot;}\"></div>",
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
     "s": "b7",
     "tito": "Dove mandare l’alfiere?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;rn1qkb1r/p1pp1ppp/1p2pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -&quot;,&quot;pezzo&quot;:&quot;bB&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b7&quot;],&quot;si&quot;:&quot;L’alfiere ostruito ha trovato un’altra strada e guarda il centro da lontano.&quot;,&quot;no&quot;:{&quot;c8&quot;:&quot;È la casa di partenza, e da qui i pedoni in d7 ed e6 gli chiudono la strada verso il centro.&quot;,&quot;a6&quot;:&quot;Da a6 l’alfiere attacca c4, ma non è in fianchetto e non controlla il centro.&quot;,&quot;e7&quot;:&quot;L’alfiere tolto da c8 si muove sulle case chiare. Questa è scura.&quot;},&quot;altro&quot;:&quot;Il fianchetto di donna del Nero si fa sulla seconda casa della colonna b, contando dalla sua parte.&quot;,&quot;dopo&quot;:{&quot;r&quot;:[&quot;e6&quot;],&quot;fr&quot;:[[&quot;b7&quot;,&quot;e4&quot;]]},&quot;id&quot;:&quot;sc56-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e6 chiude la diagonale naturale dell’alfiere in c8. Da b7 l’alfiere percorre l’altra diagonale e controlla d5 ed e4.",
     "t": "Il Nero ha i pedoni in e6 e in b6, e abbiamo tolto dalla scacchiera l’alfiere che stava in c8. Mettilo nella casa del fianchetto."
    },
    {
     "l": 1,
     "s": "d5 ed e4",
     "tito": "I pedoni che ostruiscono",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbq1rk1/ppp2pbp/3p1np1/3Pp3/2P1P3/2N3P1/PP3PBP/R1BQK1NR b KQ -&quot;,&quot;sol&quot;:[&quot;e4&quot;,&quot;d5&quot;],&quot;si&quot;:&quot;Due pedoni propri. L’alfiere per ora fa la guardia.&quot;,&quot;aiuto&quot;:&quot;Parti da g2 e sali verso sinistra.&quot;,&quot;id&quot;:&quot;sc56-37&quot;}\"></div>",
     "nr": 1,
     "sv": "La diagonale da g2 passa per f3, e4, d5, c6 e b7. Su e4 e su d5 ci sono pedoni bianchi.",
     "t": "Tocca i pedoni bianchi che si trovano sulla diagonale dell’alfiere in g2."
    },
    {
     "l": 3,
     "s": "Le case d4 e f4.",
     "tito": "Il costo della spinta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqnrk1/ppp3bp/3p4/3P1p2/2P1p3/2N3P1/PP2NPBP/R1BQ1RK1 w - -&quot;,&quot;sol&quot;:[&quot;d4&quot;,&quot;f4&quot;],&quot;si&quot;:&quot;Il cavallo in e2 può andare in tutte e due.&quot;,&quot;aiuto&quot;:&quot;Che cosa controllava il pedone nero da e5?&quot;,&quot;id&quot;:&quot;sc56-38&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e5 controllava d4 e f4. Dopo la spinta in e4 i cavalli bianchi possono occuparle, e il Bianco sta meglio.",
     "t": "Il Nero ha appena spinto da e5 in e4 per aprire la diagonale. Tocca le due case che quel pedone non controlla più."
    },
    {
     "l": 2,
     "s": "17…&nbsp;Axc3+ 18.&nbsp;bxc3 Dxe4",
     "tito": "Scacco lungo la diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r3r1k/p1p2pbp/4b3/6R1/1q2n3/2N1PQ2/PPP2PP1/3RKBN1 w - -&quot;,&quot;prima&quot;:&quot;f3e4&quot;,&quot;linea&quot;:[&quot;g7c3&quot;,&quot;b2c3&quot;,&quot;b4e4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-39&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere cattura in c3 con scacco. Il pedone riprende e la donna nera può catturare in e4, dove la donna bianca ha perso il suo difensore.",
     "t": "Tocca al Nero. L’alfiere in g7 ha la diagonale libera fino a c3.",
     "tag": "Lichess E6rF1"
    },
    {
     "l": 2,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Una diagonale con un pedone in mezzo è chiusa.&quot;,1,&quot;Non importa di che colore sia il pedone.&quot;],[&quot;Con il pedone in d6 l’alfiere di re nero trova una buona casa in g7.&quot;,1,&quot;La sua diagonale naturale è ostruita.&quot;],[&quot;Un alfiere in fianchetto su diagonale chiusa è sempre un errore.&quot;,0,&quot;Può aspettare una rottura che la aprirà.&quot;],[&quot;Nella posizione dell’Est-Indiana il pedone in e5 aiuta l’alfiere in g7.&quot;,0,&quot;Gli chiude la diagonale, anche se controlla case importanti.&quot;]],&quot;id&quot;:&quot;sc56-40&quot;}\"></div>",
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
     "s": "2…&nbsp;hxg6 3.&nbsp;Dh7#",
     "tito": "Una mossa sprecata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r2rk1/1p1b1pbp/p2p2P1/q1nPp1P1/4P2Q/2N2P2/PP1BB3/2KR3R b - -&quot;,&quot;prima&quot;:&quot;h7g6&quot;,&quot;sol&quot;:[&quot;h4h7&quot;],&quot;si&quot;:&quot;La casa f8 era indispensabile al re.&quot;,&quot;altro&quot;:&quot;La colonna h è aperta e la torre sostiene la donna.&quot;,&quot;id&quot;:&quot;sc56-41&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre è ancora in f8 e toglie al re l’unica casa di fuga. La donna in h7 è protetta dalla torre in h1.",
     "t": "Il Nero ha giocato il pedone in a6 invece di muovere la torre. Dai scaccomatto."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Tfe8 (va bene anche Tfd8)",
     "tito": "Un posto per il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r2rk1/pp1b1pbp/3p2p1/q1nPp1PP/4P2Q/2N2P2/PP1BB3/2KR3R b - -&quot;,&quot;sol&quot;:[&quot;f8e8&quot;,&quot;f8d8&quot;],&quot;no&quot;:{&quot;g6h5&quot;:&quot;La cattura apre altre linee verso il re e toglie il pedone che lo copriva.&quot;,&quot;h7h6&quot;:&quot;Il pedone g bianco lo cattura e la colonna h si apre lo stesso.&quot;},&quot;si&quot;:&quot;Dopo il cambio in g6 e lo scacco in h7 il re va in f8 ed è al sicuro.&quot;,&quot;altro&quot;:&quot;Quale pezzo nero occupa la casa in cui il re potrebbe scappare?&quot;,&quot;dopo&quot;:{&quot;g&quot;:[&quot;f8&quot;],&quot;r&quot;:[&quot;h7&quot;]},&quot;id&quot;:&quot;sc56-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco minaccia di cambiare in g6 e di dare scacco in h7. Con la torre in f8 sarebbe matto. Quando la torre si sposta, il re ha la casa f8 e l’alfiere in g7 copre h8.",
     "t": "Tocca al Nero. Il Bianco vuole cambiare in g6 e dare matto in h7. Con una mossa tranquilla lascia libera una casa di fuga al re."
    },
    {
     "l": 2,
     "s": "Ah6",
     "tito": "Il cambio giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pp2ppbp/2np1np1/8/4P3/2N1BP2/PPPQN1PP/2KR1B1R w - -&quot;,&quot;sol&quot;:[&quot;e3h6&quot;],&quot;si&quot;:&quot;Donna e alfiere sulla stessa diagonale lavorano insieme.&quot;,&quot;altro&quot;:&quot;Da quale casa l’alfiere bianco può attaccare quello in g7 restando protetto dalla donna?&quot;,&quot;id&quot;:&quot;sc56-43&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere sostenuto dalla donna si offre in cambio. Quando i due alfieri saranno scomparsi, le case scure intorno al re nero resteranno senza difesa.",
     "t": "Il Bianco vuole attaccare il re arroccato. Trova la mossa che propone il cambio dell’alfiere in g7."
    },
    {
     "l": 2,
     "s": "24.&nbsp;Cf6+ Rg7 25.&nbsp;Txh7#",
     "tito": "Le case scure abbandonate",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2rk1/1pq2p1p/p3p1p1/3pP1P1/3QRPN1/2P4R/PP5P/6K1 b - -&quot;,&quot;prima&quot;:&quot;d5e4&quot;,&quot;linea&quot;:[&quot;g4f6&quot;,&quot;g8g7&quot;,&quot;h3h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco in f6, una casa che nessun alfiere difende più. Il re va in g7 e la torre dà matto catturando in h7, protetta dal cavallo.",
     "t": "Il Nero ha il pedone in g6 ma non ha più l’alfiere. Matto in due mosse.",
     "tag": "Lichess aVgga"
    },
    {
     "l": 1,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;L’alfiere in g7 difende le case f6 e h6.&quot;,1,&quot;Sono quelle lasciate scoperte dal pedone g.&quot;],[&quot;Chi attacca un arrocco con fianchetto cerca di cambiare quell’alfiere.&quot;,1,&quot;Il metodo tipico è portare un alfiere in h6.&quot;],[&quot;Con i pedoni in f7, g6 e h7 il re è più sicuro senza alfiere.&quot;,0,&quot;Senza alfiere le case scure sono indifese.&quot;],[&quot;Nell’esempio il pedone bianco in g5 aiutava l’alfiere in d2.&quot;,0,&quot;Gli chiudeva la strada verso h6.&quot;]],&quot;id&quot;:&quot;sc56-45&quot;}\"></div>",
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
     "s": "1…&nbsp;gxf6 2.&nbsp;Cg5",
     "tito": "Il cavallo apre la diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rn1q1rk1/pbp1bppp/1p2pB2/8/2pP4/2N2NP1/PPQ1PPBP/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;g7f6&quot;,&quot;sol&quot;:[&quot;f3g5&quot;],&quot;si&quot;:&quot;Due minacce, e una sola si può parare.&quot;,&quot;altro&quot;:&quot;Quale pezzo si trova fra i due alfieri?&quot;,&quot;id&quot;:&quot;sc56-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo minaccia di nuovo il matto in h7 e scopre l’alfiere in g2. Se il pedone lo cattura, l’alfiere prende in b7 e guadagna la torre in a8.",
     "t": "Questa volta il Nero ha ripreso con il pedone. Trova la mossa più forte."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Axf3 2.&nbsp;Axe7",
     "tito": "Una cattura intermedia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1q1rk1/pbp1bppp/1p2pB2/8/2pP4/2N2NP1/PPQ1PPBP/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;b7f3&quot;,&quot;linea&quot;:[&quot;f6e7&quot;,&quot;d8e7&quot;,&quot;g2f3&quot;],&quot;si&quot;:&quot;Tre catture bianche contro due nere.&quot;,&quot;altro&quot;:&quot;Prima di riprendere in f3, guarda che cos’altro si può catturare.&quot;,&quot;id&quot;:&quot;sc56-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha già guadagnato un cavallo e ora cattura anche l’alfiere in e7, attaccando la donna. Il Nero riprende, e il Bianco prende in f3.",
     "t": "Il Nero ha catturato il cavallo in f3. Trova la sequenza che lascia il Bianco con un pezzo in più."
    },
    {
     "l": 2,
     "s": "20.&nbsp;Axf6 Axf6 21.&nbsp;Dxd5",
     "tito": "Eliminare chi difende",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1r2/1bp3bk/pp1p1npp/3N1p2/5P2/1P3N1P/PBPQB1P1/1R3RK1 b - -&quot;,&quot;prima&quot;:&quot;b7d5&quot;,&quot;linea&quot;:[&quot;b2f6&quot;,&quot;g7f6&quot;,&quot;d2d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-48&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere cattura in f6 e toglie un difensore a d5. Se il Nero riprende, la donna bianca prende l’alfiere in d5.",
     "t": "L’alfiere bianco in b2 guarda f6, e quello nero in d5 ha pochi difensori. Tocca al Bianco.",
     "tag": "Lichess 8APQ6"
    },
    {
     "l": 3,
     "s": "9.&nbsp;Cg5 Cxe2+ 10.&nbsp;Dxe2 Axg2",
     "tito": "Lo stesso salto, ma perde",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1q1rk1/pbppbppp/1p2p3/8/2PP4/2n2NP1/PPQ1PPBP/R1B2RK1 w - -&quot;,&quot;prima&quot;:&quot;f3g5&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;c3e2&quot;,&quot;c2e2&quot;,&quot;b7g2&quot;],&quot;si&quot;:&quot;Uno scacco intermedio capovolge la combinazione.&quot;,&quot;altro&quot;:&quot;Quale pezzo nero può catturare dando scacco?&quot;,&quot;id&quot;:&quot;sc56-49&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c3 si toglie con scacco e la donna deve riprendere, abbandonando la diagonale di h7. Ora il Nero cattura in g2 e la minaccia di matto non c’è più. Il Bianco ha perso un pezzo.",
     "t": "Il cavallo bianco minaccia il matto in h7 e scopre l’alfiere. Ma il Nero ha uno scacco. Trova la confutazione."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;L’alfiere in g2 è spesso difeso dal re.&quot;,1,&quot;Con l’arrocco corto il re è in g1.&quot;],[&quot;L’alfiere in b7 è difeso dalla torre in a8.&quot;,0,&quot;La torre si muove in linea retta e non raggiunge b7.&quot;],[&quot;Due alfieri sulla stessa diagonale si neutralizzano sempre.&quot;,0,&quot;Se la diagonale si apre, perde chi ha l’alfiere indifeso.&quot;],[&quot;Il salto di un cavallo da f3 può scoprire l’alfiere in g2.&quot;,1,&quot;È il modo più comune di aprire la diagonale.&quot;]],&quot;id&quot;:&quot;sc56-50&quot;}\"></div>",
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
     "s": "20…&nbsp;Df6 21.&nbsp;e5",
     "tito": "L’occasione",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q1rk1/pp1n1pp1/7p/2pP3b/2P1P3/1PQ5/P2N1PPP/4RRK1 b - -&quot;,&quot;prima&quot;:&quot;d8f6&quot;,&quot;sol&quot;:[&quot;e4e5&quot;],&quot;si&quot;:&quot;Un centro mobile avanza meglio quando attacca qualcosa.&quot;,&quot;altro&quot;:&quot;Quale pedone può attaccare la donna?&quot;,&quot;id&quot;:&quot;sc56-51&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca la donna e avanza guadagnando un tempo. Da qui in poi i pedoni bianchi non si fermano più.",
     "t": "Il Nero ha messo la donna in f6. Trova la spinta che ne approfitta."
    },
    {
     "l": 1,
     "s": "d5, e6, f5",
     "tito": "Il cuneo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;1r3rk1/pp1n2pb/1q2Pp1p/2pP1P2/2P1N1P1/1P4Q1/P6P/4RRK1 b - -&quot;,&quot;sol&quot;:[&quot;d5&quot;,&quot;e6&quot;,&quot;f5&quot;],&quot;si&quot;:&quot;Ognuno dei due pedoni alla base protegge la punta.&quot;,&quot;aiuto&quot;:&quot;La punta è in sesta traversa.&quot;,&quot;id&quot;:&quot;sc56-52&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e6 è sostenuto dai compagni in d5 e in f5, e divide in due la posizione nera.",
     "t": "Tocca i tre pedoni bianchi che formano il cuneo, cioè il pedone più avanzato e i due che lo sostengono."
    },
    {
     "l": 3,
     "s": "37…&nbsp;gxf6 38.&nbsp;g7+",
     "tito": "Se il pedone cattura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r1r1k/p2P2p1/1q3NPp/1pp5/2P4P/1P4Q1/P7/4RR1K b - -&quot;,&quot;prima&quot;:&quot;g7f6&quot;,&quot;sol&quot;:[&quot;g6g7&quot;],&quot;si&quot;:&quot;I pedoni passati lavorano in coppia, uno in d7 e uno in g7.&quot;,&quot;altro&quot;:&quot;Quale pedone è rimasto senza avversari davanti?&quot;,&quot;id&quot;:&quot;sc56-53&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone dà scacco e attacca la torre in f8. Se il re va in g8, il pedone cattura la torre e diventa donna o torre.",
     "t": "Bronstein ha sacrificato il cavallo in f6. Supponiamo che il Nero lo catturi con il pedone. Trova la mossa più forte."
    },
    {
     "l": 2,
     "s": "25.&nbsp;g4 Dg6 26.&nbsp;f5",
     "tito": "Una donna in fuga",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r3rk1/pp1n1pp1/6bp/2pPPq2/2P1NP2/1P3Q2/P5PP/4RRK1 b - -&quot;,&quot;prima&quot;:&quot;g6h7&quot;,&quot;linea&quot;:[&quot;g2g4&quot;,&quot;f5g6&quot;,&quot;f4f5&quot;],&quot;si&quot;:&quot;Due mosse guadagnate, e il cuneo è pronto.&quot;,&quot;altro&quot;:&quot;Quali pedoni bianchi possono attaccare la donna senza essere catturati?&quot;,&quot;id&quot;:&quot;sc56-54&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone g attacca la donna, che può andare soltanto in g6 per non perdere altro materiale. Il pedone f la attacca di nuovo. Un pezzo di grande valore è un pessimo bloccatore, perché ogni attacco fa avanzare i pedoni.",
     "t": "Bronstein–Rojahn. La donna nera, attaccata per la prima volta in f6, è finita in f5. Scacciala altre due volte con i pedoni."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Il sacrificio di Bronstein vinceva con certezza.&quot;,0,&quot;Con una difesa precisa il Nero sarebbe stato meglio.&quot;],[&quot;Il Bianco vinse grazie ai pedoni centrali.&quot;,1,&quot;Diventarono un cuneo che scacciò tutti i pezzi neri.&quot;],[&quot;Alla fine un pedone bianco era arrivato in settima traversa.&quot;,1,&quot;Era il pedone in d7.&quot;],[&quot;Il Nero fece bene a mettere la donna davanti ai pedoni.&quot;,0,&quot;I pedoni avanzarono attaccandola.&quot;]],&quot;id&quot;:&quot;sc56-55&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc56.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Dieci posizioni prese da partite giocate su Lichess. In ognuna decide un alfiere in fianchetto, una grande diagonale o una casa rimasta senza difesa. Prima di muovere segui le diagonali fino in fondo.",
    "es": [
     {
      "l": 1,
      "s": "19.&nbsp;Ad5#",
      "tito": "Una diagonale senza ostacoli",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3kr/2pn2pp/p7/npq5/3p4/B2P2P1/P1N1PPBP/R3K2R b KQ -&quot;,&quot;prima&quot;:&quot;c5c2&quot;,&quot;linea&quot;:[&quot;g2d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-56&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere va in d5 e dà matto. Il re in g8 è chiuso dai suoi stessi pezzi, e l’altro alfiere in a3 controlla f8.",
      "t": "Tocca al Bianco. Matto in una mossa.",
      "tag": "Lichess uTjQX"
     },
     {
      "l": 1,
      "s": "18.&nbsp;Axc6+ bxc6 19.&nbsp;Dxd4",
      "tito": "Scacco prima della cattura",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/pp3pp1/2n1pq1p/8/3N4/6P1/PP3PBP/R2Q1RK1 b kq -&quot;,&quot;prima&quot;:&quot;f6d4&quot;,&quot;linea&quot;:[&quot;g2c6&quot;,&quot;b7c6&quot;,&quot;d1d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-57&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere in g2 cattura in c6 con scacco. Il Nero deve riprendere, e intanto la donna nera in d4 è rimasta senza difesa.",
      "t": "Le due donne si guardano. Tocca al Bianco.",
      "tag": "Lichess S3nrb"
     },
     {
      "l": 1,
      "s": "10…&nbsp;Axg2 11.&nbsp;f3 Axh1",
      "tito": "La torre chiusa nell’angolo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1qk2r/pbp2p2/1p1ppn1p/6p1/2PP4/2PBP1B1/P4PPP/R2QK1NR w KQkq -&quot;,&quot;prima&quot;:&quot;d1e2&quot;,&quot;linea&quot;:[&quot;b7g2&quot;,&quot;f2f3&quot;,&quot;g2h1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-58&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere in b7 cattura in g2 e attacca la torre in h1. Il pedone f prova a chiuderlo, ma la torre cade.",
      "t": "Tocca al Nero. Che cosa c’è in fondo alla diagonale?",
      "tag": "Lichess QzDwB"
     },
     {
      "l": 2,
      "s": "16…&nbsp;Cxf3+ 17.&nbsp;gxf3 Axe5",
      "tito": "Una difesa di passaggio",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r1k/pbp2pbp/1p4pn/1B2p3/3nP3/2N2NBP/PPPR1PP1/5RK1 w - -&quot;,&quot;prima&quot;:&quot;g3e5&quot;,&quot;linea&quot;:[&quot;d4f3&quot;,&quot;g2f3&quot;,&quot;g7e5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-59&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in d4 si toglie con scacco e apre la diagonale a g7. Dopo la ripresa in f3 l’alfiere cattura quello in e5.",
      "t": "Il cavallo nero in d4 chiude la diagonale del suo alfiere. Tocca al Nero.",
      "tag": "Lichess PXAjk"
     },
     {
      "l": 2,
      "s": "24…&nbsp;Ad4+ 25.&nbsp;Rh1 Dxd5",
      "tito": "Interrompere la linea",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r6k/pb4bp/1pnP2p1/2p5/2B1qB2/8/P5PP/2RQ1RK1 w - -&quot;,&quot;prima&quot;:&quot;c4d5&quot;,&quot;linea&quot;:[&quot;g7d4&quot;,&quot;g1h1&quot;,&quot;e4d5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-60&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere entra in d4 con scacco e si mette fra la donna bianca in d1 e l’alfiere in d5. La donna nera può così catturarlo.",
      "t": "Tocca al Nero. L’alfiere in d5 è difeso dalla donna, ma si può tagliare il collegamento.",
      "tag": "Lichess Opts6"
     },
     {
      "l": 2,
      "s": "19…&nbsp;Axf3 20.&nbsp;gxf3 Dxg5+",
      "tito": "Il difensore scompare",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/1b1nbppp/p3pn2/q5B1/Ppr5/1Q2PN2/1P2BPPP/2RR2K1 w - -&quot;,&quot;prima&quot;:&quot;e2c4&quot;,&quot;linea&quot;:[&quot;b7f3&quot;,&quot;g2f3&quot;,&quot;a5g5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-61&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere in b7 cattura il cavallo in f3, che difendeva l’alfiere in g5. Il Bianco riprende e la donna nera prende in g5 con scacco.",
      "t": "Tocca al Nero. Quale pezzo bianco difende l’alfiere in g5?",
      "tag": "Lichess Il7s7"
     },
     {
      "l": 2,
      "s": "14…&nbsp;Axb2+ 15.&nbsp;Rb1 Ac3+",
      "tito": "Il re sulla colonna c",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r1q1rk1/p2bppbp/2pp2pB/8/2B1n2P/2N2P2/PPPQ2P1/2KR3R w - -&quot;,&quot;prima&quot;:&quot;c3e4&quot;,&quot;linea&quot;:[&quot;g7b2&quot;,&quot;c1b1&quot;,&quot;b2c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-62&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere cattura in b2 con scacco. Il re va in b1 e l’alfiere si toglie scoprendo la torre in b8, che dà scacco. Intanto attacca la donna in d2.",
      "t": "Il Bianco ha arroccato lungo e l’alfiere in g7 punta su b2. Tocca al Nero.",
      "tag": "Lichess gzOjB"
     },
     {
      "l": 3,
      "s": "11…&nbsp;Ah6 12.&nbsp;f4 gxf3 13.&nbsp;Dxh6 Txh6",
      "tito": "La donna sulla diagonale",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnbqk2r/ppp1ppb1/3p4/7p/3PP1pN/2N3P1/PPPQ1PP1/R3KB1R w KQkq -&quot;,&quot;prima&quot;:&quot;e1c1&quot;,&quot;linea&quot;:[&quot;g7h6&quot;,&quot;f2f4&quot;,&quot;g4f3&quot;,&quot;d2h6&quot;,&quot;h8h6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-63&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere inchioda la donna al re da h6. Il pedone in f4 prova a chiudere, ma viene catturato en passant, e la donna è perduta.",
      "t": "La donna bianca e il re sono sulla stessa diagonale. Tocca al Nero.",
      "tag": "Lichess lkGZx"
     },
     {
      "l": 3,
      "s": "25…&nbsp;Aa6+ 26.&nbsp;c4 Axc4+ 27.&nbsp;Re1 Td1#",
      "tito": "Un matto con due alfieri",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r4/pb1r1kpR/1p2pp2/8/8/2P1PNP1/PP2KP1R/8 w - -&quot;,&quot;prima&quot;:&quot;h7h8&quot;,&quot;linea&quot;:[&quot;b7a6&quot;,&quot;c3c4&quot;,&quot;a6c4&quot;,&quot;e2e1&quot;,&quot;d7d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-64&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere dà scacco da a6 e poi cattura in c4. Il re deve tornare in e1, e la torre dà matto in d1.",
      "t": "Tocca al Nero. Matto in tre mosse.",
      "tag": "Lichess 7b2op"
     },
     {
      "l": 3,
      "s": "26…&nbsp;De4+ 27.&nbsp;Axe4 Axe4+ 28.&nbsp;f3 Axf3#",
      "tito": "Due diagonali e una torre",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4rk2/7p/2bp2p1/3Bp3/2q5/6P1/PB1QnP1P/4R2K w - -&quot;,&quot;prima&quot;:&quot;e1d1&quot;,&quot;linea&quot;:[&quot;c4e4&quot;,&quot;d5e4&quot;,&quot;c6e4&quot;,&quot;f2f3&quot;,&quot;e4f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc56-65&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna si sacrifica in e4. L’alfiere riprende, quello nero in c6 cattura con scacco lungo la grande diagonale e, dopo il pedone in f3, dà matto.",
      "t": "La casa h1 è in fondo alla diagonale dell’alfiere in c6. Matto in tre mosse.",
      "tag": "Lichess avPtA"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: le grandi diagonali",
  "gruppi": [
   {
    "istr": "Venti problemi con alfieri in fianchetto o su una diagonale maggiore, dal più facile al più difficile.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/1b1p1ppp/p7/1p2P3/8/3Bbq2/PPP1N1PP/R2Q3K w - -&quot;,&quot;prima&quot;:&quot;g2f3&quot;,&quot;linea&quot;:[&quot;b7f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere in b7 cattura in f3 e dà matto. L’altro alfiere toglie al re l’ultima casa.&quot;,&quot;id&quot;:&quot;li-2tHTh&quot;,&quot;tit&quot;:&quot;Lichess 2tHTh · difficoltà 500&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r3rk1/1b2nppp/5n2/pB6/P1N5/B1P2q2/Q4bPP/1R5K w - -&quot;,&quot;prima&quot;:&quot;g2f3&quot;,&quot;linea&quot;:[&quot;b7f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;I due alfieri coprono insieme le case intorno al re nell’angolo.&quot;,&quot;id&quot;:&quot;li-uwOYz&quot;,&quot;tit&quot;:&quot;Lichess uwOYz · difficoltà 583&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r3k/1b5p/2q3p1/4Q3/2Bb4/1P6/1B4PP/7K b - -&quot;,&quot;prima&quot;:&quot;d4e5&quot;,&quot;linea&quot;:[&quot;b2e5&quot;,&quot;c6f6&quot;,&quot;e5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna si interpone, ma l’alfiere la cattura ed è matto.&quot;,&quot;id&quot;:&quot;li-ZYYFN&quot;,&quot;tit&quot;:&quot;Lichess ZYYFN · difficoltà 630&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r5k/1p2q2p/p2p1Qp1/2pB4/2P5/1P4NP/PB3PP1/6K1 b - -&quot;,&quot;prima&quot;:&quot;e7f6&quot;,&quot;linea&quot;:[&quot;b2f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere in b2 cattura la donna in f6. Quello in d5 controlla g8.&quot;,&quot;id&quot;:&quot;li-ihGnB&quot;,&quot;tit&quot;:&quot;Lichess ihGnB · difficoltà 734&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/1b3pp1/6r1/pp2Q3/3R4/1BPP1q2/P6P/5R1K w - -&quot;,&quot;prima&quot;:&quot;f1f3&quot;,&quot;linea&quot;:[&quot;b7f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere in b7 arriva in f3 con matto. La torre in g6 chiude la colonna.&quot;,&quot;id&quot;:&quot;li-1HUGw&quot;,&quot;tit&quot;:&quot;Lichess 1HUGw · difficoltà 747&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r3k/pp5p/2p2Q2/8/2P5/4Pq2/PBB4P/4K1R1 b - -&quot;,&quot;prima&quot;:&quot;f3f6&quot;,&quot;linea&quot;:[&quot;b2f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La diagonale da b2 a h8 è libera. L’alfiere cattura in f6 e dà matto.&quot;,&quot;id&quot;:&quot;li-DtCs2&quot;,&quot;tit&quot;:&quot;Lichess DtCs2 · difficoltà 820&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnbr3k/pp4bp/6p1/5pN1/6P1/1Qq4P/P3PP2/R3KB1R w KQ -&quot;,&quot;prima&quot;:&quot;b3c3&quot;,&quot;linea&quot;:[&quot;g7c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere in g7 cattura la donna in c3 ed è matto, perché la torre in d8 chiude la fuga.&quot;,&quot;id&quot;:&quot;li-vS704&quot;,&quot;tit&quot;:&quot;Lichess vS704 · difficoltà 833&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/p5b1/1p2q1p1/2p4p/2P1R2P/P7/1P4P1/5RK1 w - -&quot;,&quot;prima&quot;:&quot;e4e6&quot;,&quot;linea&quot;:[&quot;g7d4&quot;,&quot;g1h2&quot;,&quot;f8f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere dà scacco e scopre la torre in f8, che cattura quella in f1.&quot;,&quot;id&quot;:&quot;li-7YMix&quot;,&quot;tit&quot;:&quot;Lichess 7YMix · difficoltà 845&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/pp5p/2p2p2/3nr3/8/3PP1P1/PPP1R1BP/2K5 b - -&quot;,&quot;prima&quot;:&quot;e5e3&quot;,&quot;linea&quot;:[&quot;g2d5&quot;,&quot;c6d5&quot;,&quot;e2e3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Prima la cattura con scacco in d5, poi quella della torre in e3.&quot;,&quot;id&quot;:&quot;li-nZaZm&quot;,&quot;tit&quot;:&quot;Lichess nZaZm · difficoltà 873&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4rrk1/8/6bp/p1p5/PpPN4/6qP/6B1/3Q2RK b - -&quot;,&quot;prima&quot;:&quot;c5d4&quot;,&quot;linea&quot;:[&quot;g2d5&quot;,&quot;g8h7&quot;,&quot;g1g3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere si sposta con scacco e la torre in g1 vede la donna in g3.&quot;,&quot;id&quot;:&quot;li-XPqhG&quot;,&quot;tit&quot;:&quot;Lichess XPqhG · difficoltà 972&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7r/1pkR2pp/p3pp2/b3N3/8/2n5/2P2PBP/6K1 b - -&quot;,&quot;prima&quot;:&quot;c7c8&quot;,&quot;linea&quot;:[&quot;g2b7&quot;,&quot;c8b8&quot;,&quot;e5c6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere in g2 percorre tutta la diagonale e prende in b7. Il cavallo dà matto in c6.&quot;,&quot;id&quot;:&quot;li-VXMbu&quot;,&quot;tit&quot;:&quot;Lichess VXMbu · difficoltà 1092&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/pbpp2pp/1p2p2n/2bq3Q/6P1/3B1P2/PPP4P/R1B2R1K w - -&quot;,&quot;prima&quot;:&quot;c1h6&quot;,&quot;linea&quot;:[&quot;d5f3&quot;,&quot;f1f3&quot;,&quot;b7f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna si sacrifica in f3, e l’alfiere in b7 riprende con matto.&quot;,&quot;id&quot;:&quot;li-LlkT3&quot;,&quot;tit&quot;:&quot;Lichess LlkT3 · difficoltà 1104&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7k/pbNp2p1/1p4Bp/4P3/3b2r1/5R2/PPP4P/5R1K w - -&quot;,&quot;prima&quot;:&quot;g6d3&quot;,&quot;linea&quot;:[&quot;b7f3&quot;,&quot;f1f3&quot;,&quot;g4g1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere dà scacco in f3 e devia la torre. Quella nera dà matto in g1.&quot;,&quot;id&quot;:&quot;li-RVXm3&quot;,&quot;tit&quot;:&quot;Lichess RVXm3 · difficoltà 1154&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/R4ppp/8/1P2b3/8/P4QPP/3qP1BK/2r5 b - -&quot;,&quot;prima&quot;:&quot;d2e1&quot;,&quot;linea&quot;:[&quot;f3f7&quot;,&quot;f8f7&quot;,&quot;a7a8&quot;,&quot;e5b8&quot;,&quot;a8b8&quot;,&quot;c1c8&quot;,&quot;b8c8&quot;,&quot;f7f8&quot;,&quot;g2d5&quot;,&quot;g8h8&quot;,&quot;c8f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna si sacrifica in f7. Le torri entrano in ottava e l’alfiere in g2 completa il lavoro da d5.&quot;,&quot;id&quot;:&quot;li-XlRrr&quot;,&quot;tit&quot;:&quot;Lichess XlRrr · difficoltà 1258&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/1p2rp1p/pQp2bp1/3p4/P4BqP/6P1/2P2PBK/8 b - -&quot;,&quot;prima&quot;:&quot;e7d7&quot;,&quot;linea&quot;:[&quot;g2h3&quot;,&quot;g4e2&quot;,&quot;h3d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere va in h3 e colpisce la donna e la torre sulla stessa linea.&quot;,&quot;id&quot;:&quot;li-YIgJC&quot;,&quot;tit&quot;:&quot;Lichess YIgJC · difficoltà 1322&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3n1k1r/3q1Pbp/3p2p1/1p1Qp3/1P3P2/7P/PBr3P1/1R3RK1 b - -&quot;,&quot;prima&quot;:&quot;e5f4&quot;,&quot;linea&quot;:[&quot;b2g7&quot;,&quot;f8g7&quot;,&quot;d5d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere attira il re in g7, e la donna dà scacco in d4.&quot;,&quot;id&quot;:&quot;li-6ALen&quot;,&quot;tit&quot;:&quot;Lichess 6ALen · difficoltà 1513&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/1b2qpbp/p5p1/R2r4/1PNB4/4QP2/6PP/2R3K1 w - -&quot;,&quot;prima&quot;:&quot;e3e7&quot;,&quot;linea&quot;:[&quot;g7d4&quot;,&quot;g1f1&quot;,&quot;e8e7&quot;,&quot;a5d5&quot;,&quot;b7d5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere prende in d4 con scacco prima di riprendere la donna.&quot;,&quot;id&quot;:&quot;li-vuTbm&quot;,&quot;tit&quot;:&quot;Lichess vuTbm · difficoltà 1527&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r3k/p2Q2bp/bp3qp1/2p2p2/4p3/1BP1P1B1/PP3PPP/R3K2R w KQ -&quot;,&quot;prima&quot;:&quot;d7e6&quot;,&quot;linea&quot;:[&quot;f6c3&quot;,&quot;b2c3&quot;,&quot;g7c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna si sacrifica in c3 e l’alfiere in g7 riprende con matto.&quot;,&quot;id&quot;:&quot;li-SJrOV&quot;,&quot;tit&quot;:&quot;Lichess SJrOV · difficoltà 1775&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1R3/pp1r1kbp/6p1/5pB1/8/3p2P1/PP3PBP/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;h7h6&quot;,&quot;linea&quot;:[&quot;g2d5&quot;,&quot;d7d5&quot;,&quot;e1e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere in d5 devia la torre, e quella bianca dà matto in e7.&quot;,&quot;id&quot;:&quot;li-NFoKR&quot;,&quot;tit&quot;:&quot;Lichess NFoKR · difficoltà 1827&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/1bp3p1/1p4Rp/p4n2/P1P2q2/B4N2/B1Q2PK1/R7 w - -&quot;,&quot;prima&quot;:&quot;c2e2&quot;,&quot;linea&quot;:[&quot;b7f3&quot;,&quot;e2f3&quot;,&quot;f5h4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere cattura in f3 con scacco. Quando la donna riprende, il cavallo la attacca insieme al re.&quot;,&quot;id&quot;:&quot;li-koawp&quot;,&quot;tit&quot;:&quot;Lichess koawp · difficoltà 2031&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Segui la diagonale dell’alfiere fino al bordo. Quali pezzi incontra, e quale si può togliere di mezzo con uno scacco?&quot;},&quot;id&quot;:&quot;sc56-66&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
