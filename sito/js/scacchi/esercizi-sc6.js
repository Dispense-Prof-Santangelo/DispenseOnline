/* SCACCHI, CAPITOLO 6 — testi originali. File generato da SCACCHI/generatori/cap06.py: non modificare a mano. */
LIBRO.capitoli.sc6.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "d4, d5, e5",
     "tito": "Le case centrali controllate",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3&quot;,&quot;sol&quot;:[&quot;d4&quot;,&quot;d5&quot;,&quot;e5&quot;],&quot;si&quot;:&quot;Il Bianco ha mosso tre volte e controlla già tre delle quattro case centrali.&quot;,&quot;aiuto&quot;:&quot;Un pedone controlla le case in diagonale davanti a sé, non quella in cui si trova.&quot;,&quot;id&quot;:&quot;sc6-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in f3 controlla d4 ed e5. L’alfiere in c4 controlla d5, e anche il pedone in e4 controlla d5. La casa e4 è occupata dal Bianco, ma nessun altro suo pezzo la controlla.",
     "t": "Tocca le case del centro (d4, e4, d5, e5) che almeno un pezzo o un pedone bianco controlla."
    },
    {
     "l": 1,
     "s": "a1, a8, h1 oppure h8",
     "tito": "Centro e bordo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/8/8 w - -&quot;,&quot;pezzo&quot;:&quot;wN&quot;,&quot;sol&quot;:[&quot;a1&quot;,&quot;a8&quot;,&quot;h1&quot;,&quot;h8&quot;],&quot;si&quot;:&quot;Nell’angolo il cavallo ha due sole mosse, un quarto di quelle che avrebbe al centro.&quot;,&quot;no&quot;:{&quot;a4&quot;:&quot;Sul bordo, a metà della colonna, il cavallo ha ancora quattro mosse.&quot;,&quot;h4&quot;:&quot;Sul bordo, a metà della colonna, il cavallo ha ancora quattro mosse.&quot;,&quot;a2&quot;:&quot;Da qui le mosse sono tre, b4, c3 e c1.&quot;,&quot;b1&quot;:&quot;Da qui le mosse sono tre, a3, c3 e d2.&quot;,&quot;g1&quot;:&quot;Da qui le mosse sono tre, h3, f3 ed e2.&quot;},&quot;altro&quot;:&quot;Da questa casa il cavallo ha più di due mosse. Allontanati ancora dal centro.&quot;,&quot;id&quot;:&quot;sc6-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Da e4 tutte le otto mosse a L restano sulla scacchiera, da a4 ne restano quattro, dall’angolo soltanto due. Più ci si allontana dal centro, meno strade ha il cavallo.",
     "t": "In e4 un cavallo ha otto mosse, in a4 ne ha quattro. Metti il cavallo in una casa da cui ne ha soltanto due."
    },
    {
     "l": 2,
     "s": "La torre, in f3",
     "tito": "L’eccezione",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;8/8/2Q2N2/8/8/2B2R2/8/8 w - -&quot;,&quot;sol&quot;:[&quot;f3&quot;],&quot;si&quot;:&quot;La torre ha sempre 14 case. Per questo nell’apertura non ha fretta di andare al centro, ma cerca una colonna aperta.&quot;,&quot;per&quot;:{&quot;c6&quot;:&quot;La donna ha 27 case dal centro e 21 dal bordo, perché perde quelle in diagonale.&quot;,&quot;c3&quot;:&quot;L’alfiere passa da 13 case al centro a 7 sul bordo.&quot;,&quot;f6&quot;:&quot;Il cavallo passa da otto case a due sole nell’angolo.&quot;},&quot;aiuto&quot;:&quot;Tocca uno dei quattro pezzi. Rileggi la tabella e confronta le due colonne.&quot;,&quot;id&quot;:&quot;sc6-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Da qualunque casa la torre controlla 7 case sulla colonna e 7 sulla traversa. Per lei conta che le linee siano aperte, più che la casa in cui si trova.",
     "t": "Uno di questi quattro pezzi, da solo su una scacchiera vuota, ha lo stesso numero di mosse al centro e nell’angolo. Toccalo."
    },
    {
     "l": 2,
     "s": "Bastano 14 mosse.",
     "tito": "Caccia dal centro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;caccia&quot;,&quot;fen&quot;:&quot;8/1p4p1/8/3p4/4N3/8/1p1p1p2/8 w - -&quot;,&quot;id&quot;:&quot;sc6-4&quot;,&quot;min&quot;:14}\"></div>",
     "nr": 1,
     "t": "Il cavallo parte dal centro. Cattura tutti i pedoni con il minor numero di mosse. I pedoni restano fermi."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Chi controlla il centro può spostare i suoi pezzi da un lato all’altro più in fretta.&quot;,1,&quot;Dal centro partono strade in tutte le direzioni.&quot;],[&quot;Il centro allargato è formato da 12 case.&quot;,0,&quot;Sono 16. Le case intorno alle quattro centrali sono 12.&quot;],[&quot;Un pezzo può controllare il centro anche senza trovarsi al centro.&quot;,1,&quot;Il cavallo in f3, per esempio, controlla d4 ed e5.&quot;],[&quot;Un alfiere sul bordo controlla tante case quante al centro.&quot;,0,&quot;Sulla scacchiera vuota sono 7 invece di 13.&quot;]],&quot;id&quot;:&quot;sc6-5&quot;}\"></div>",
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
     "s": "c5, d5, e5, f5",
     "tito": "Quattro case vietate",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bqk1nr/ppp2ppp/2np4/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq - 0 6&quot;,&quot;sol&quot;:[&quot;c5&quot;,&quot;d5&quot;,&quot;e5&quot;,&quot;f5&quot;],&quot;si&quot;:&quot;In c5 c’è già un alfiere nero, che infatti è attaccato.&quot;,&quot;aiuto&quot;:&quot;Un pedone bianco controlla le due case in diagonale davanti a sé.&quot;,&quot;id&quot;:&quot;sc6-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d4 controlla c5 ed e5, quello in e4 controlla d5 e f5.",
     "t": "Tocca tutte le case controllate dai due pedoni bianchi centrali, comprese quelle occupate dal Nero."
    },
    {
     "l": 2,
     "s": "Ab4+ e Ab6",
     "tito": "Dove scappa l’alfiere?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bqk1nr/ppp2ppp/2np4/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq - 0 6&quot;,&quot;sol&quot;:[&quot;c5b4&quot;,&quot;c5b6&quot;],&quot;si&quot;:&quot;Due sole ritirate sicure. In b4 l’alfiere dà anche scacco.&quot;,&quot;altro&quot;:&quot;Su quella casa il Bianco può catturare l’alfiere, oppure la mossa non salva il pezzo attaccato.&quot;,&quot;id&quot;:&quot;sc6-7&quot;}\"></div>",
     "nr": 1,
     "sv": "In a3 lo prenderebbero il pedone b2 o il cavallo b1. In d4 lo riprenderebbero il cavallo o la donna, e il Nero avrebbe dato 3 punti per 1. Verso f8 la strada è chiusa dal pedone in d6.",
     "t": "Il pedone in d4 attacca l’alfiere in c5. Trova tutte le mosse con cui l’alfiere si mette in salvo senza perdere materiale."
    },
    {
     "l": 2,
     "s": "3… cxd4",
     "tito": "Un pedone di fianco per uno centrale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3&quot;,&quot;prima&quot;:&quot;d2d4&quot;,&quot;sol&quot;:[&quot;c5d4&quot;],&quot;si&quot;:&quot;Il pedone c per il pedone d. È una delle idee di chi risponde 1… c5 a 1. e4.&quot;,&quot;altro&quot;:&quot;Cerca una cattura con cui un pedone di fianco nero elimina un pedone centrale bianco.&quot;,&quot;id&quot;:&quot;sc6-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero dà il pedone c, di fianco, ed elimina il pedone d, che è centrale. In compenso, dopo 4. Cxd4, il Bianco ha un cavallo ben piazzato ed è avanti nello sviluppo.",
     "t": "La partita è cominciata con <b>1. e4 c5 2. Cf3 d6</b> e ora il Bianco spinge in d4. Gioca il cambio che conviene al Nero secondo la regola del paragrafo."
    },
    {
     "l": 1,
     "s": "5. d4",
     "tito": "Realizza il piano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk1nr/ppp2ppp/2np4/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 0 5&quot;,&quot;sol&quot;:[&quot;d2d4&quot;],&quot;si&quot;:&quot;Il pedone attacca due unità nere insieme ed è sostenuto da c3 e da f3.&quot;,&quot;no&quot;:{&quot;d2d3&quot;:&quot;Il pedone difende e4, ma rinuncia ad affiancarsi al compagno. La mossa c3 era stata giocata per la spinta di due case.&quot;},&quot;altro&quot;:&quot;È una mossa regolare, ma il piano era occupare d4.&quot;,&quot;id&quot;:&quot;sc6-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha preparato la spinta con c3. Ora il pedone in d4 attacca e5 e c5, e se il Nero cattura si riprende con il pedone c.",
     "t": "Il Bianco ha giocato c3 con un’idea precisa. Metti il secondo pedone al centro."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone al centro è più difficile da scacciare di un cavallo.&quot;,1,&quot;Per scacciare un cavallo basta attaccarlo con un pedone. Un pedone non teme un attacco di quel tipo.&quot;],[&quot;I pedoni delle colonne c e f sono centrali.&quot;,0,&quot;Sono centrali solo quelli delle colonne d ed e.&quot;],[&quot;La struttura dei pedoni cambia a ogni mossa.&quot;,0,&quot;Cambia solo quando un pedone avanza, cattura o viene catturato.&quot;],[&quot;Il pedone nero in d6 rallenta l’avanzata dei pedoni bianchi in d4 ed e4.&quot;,1,&quot;Controlla e5 e c5.&quot;]],&quot;id&quot;:&quot;sc6-10&quot;}\"></div>",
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
     "s": "8. axb3",
     "tito": "Con quale pedone?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk2r/ppp2ppp/3p1n2/2b1p3/4P3/1nNP1N2/PPP2PPP/R1BQ1RK1 w kq - 0 8&quot;,&quot;sol&quot;:[&quot;a2b3&quot;],&quot;si&quot;:&quot;Il pedone va verso il centro e apre la colonna alla torre.&quot;,&quot;no&quot;:{&quot;c2b3&quot;:&quot;Il materiale torna in pari, ma il pedone c si allontana dal centro.&quot;},&quot;altro&quot;:&quot;Prima bisogna riprendere il pezzo.&quot;,&quot;id&quot;:&quot;sc6-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla colonna a alla colonna b il pedone si avvicina al centro, e in più la torre in a1 si trova su una colonna aperta. Con cxb3 il pedone c si allontanerebbe dal centro e il Bianco non potrebbe più sostenere la spinta in d4.",
     "t": "Il cavallo nero ha appena catturato un alfiere in b3. Riprendi con il pedone giusto."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Verso il centro o verso il bordo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La cattura gxf3 porta il pedone verso il centro.&quot;,1,&quot;Dalla colonna g alla f.&quot;],[&quot;La cattura dxc6 porta il pedone verso il centro.&quot;,0,&quot;Dalla colonna d alla c, quindi si allontana.&quot;],[&quot;La cattura hxg6 porta il pedone verso il centro.&quot;,1,&quot;Dalla colonna h alla g.&quot;],[&quot;La cattura exf5 porta il pedone verso il centro.&quot;,0,&quot;Dalla colonna e alla f, quindi si allontana.&quot;]],&quot;id&quot;:&quot;sc6-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Basta confrontare la colonna di partenza con quella di arrivo. Le colonne centrali sono d ed e.",
     "tag": "VERO O FALSO?"
    },
    {
     "l": 2,
     "s": "Nessun pedone nero, un solo pedone bianco in e4",
     "tito": "Che cosa è rimasto?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bk3r/ppp2ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1B1KB1R w KQ - 0 8&quot;,&quot;sol&quot;:[&quot;e4&quot;],&quot;si&quot;:&quot;C’è un solo pedone centrale, ed è bianco.&quot;,&quot;aiuto&quot;:&quot;Guarda soltanto le colonne d ed e.&quot;,&quot;id&quot;:&quot;sc6-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha cambiato il pedone e in d4 e ha spostato il pedone d in c6. Il Bianco ha perso solo il pedone d.",
     "t": "Questa è la posizione dopo la cattura con il pedone d. Tocca tutti i pedoni, bianchi e neri, che si trovano sulle colonne centrali."
    },
    {
     "l": 2,
     "s": "5…&nbsp;Dd4 6.&nbsp;Cf3 Dxe4+",
     "tito": "L’eccezione, fino in fondo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bqkbnr/1pp2ppp/p1p5/4N3/4P3/8/PPPP1PPP/RNBQK2R b KQkq - 0 5&quot;,&quot;linea&quot;:[&quot;d8d4&quot;,&quot;e5f3&quot;,&quot;d4e4&quot;],&quot;si&quot;:&quot;Il pedone è recuperato, e la donna si è mossa bene perché ogni mossa conteneva una minaccia.&quot;,&quot;no&quot;:{&quot;d8g5&quot;:&quot;La donna attacca il cavallo e il pedone in g2, ma si cercava un attacco al pedone in e4.&quot;,&quot;d8e7&quot;:&quot;La donna attacca il cavallo, ma il pedone in e4 resta coperto. Cerca una casa che li veda tutti e due.&quot;},&quot;id&quot;:&quot;sc6-14&quot;}\"></div>",
     "nr": 1,
     "sv": "La colonna d si è aperta davanti alla donna, che dal centro attacca due bersagli. Il cavallo si salva e il Nero cattura in e4 con scacco, recuperando il pedone.",
     "t": "Tocca al Nero. Trova la mossa di donna che attacca insieme il cavallo in e5 e il pedone in e4, poi recupera il pedone."
    },
    {
     "l": 3,
     "s": "7… d5",
     "tito": "Il pedone che toglie le case",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 7&quot;,&quot;prima&quot;:&quot;f1d3&quot;,&quot;sol&quot;:[&quot;d7d5&quot;],&quot;si&quot;:&quot;Conta quali case controllano i pedoni. Da d5 il pedone nero toglie ai pezzi bianchi c4 ed e4.&quot;,&quot;no&quot;:{&quot;d7d6&quot;:&quot;Un solo passo è prudente, ma non attacca e4 e non sfrutta il sostegno del pedone in c6.&quot;,&quot;c6c5&quot;:&quot;Il pedone si allontana e lascia d5 senza sostegno.&quot;},&quot;altro&quot;:&quot;Cerca una spinta di pedone verso il centro.&quot;,&quot;id&quot;:&quot;sc6-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d5 controlla c4 ed e4 e attacca il pedone bianco. Se il Bianco lo cattura, il Nero riprende con il pedone c6 e conserva un pedone al centro. Riprendendo in c6 con il pedone d, questa spinta non ci sarebbe più.",
     "t": "Il Nero ha ripreso in c6 con il pedone b, verso il centro. Ora raccogli il frutto di quella scelta e gioca la spinta che attacca e4 ed è sostenuta dal pedone in c6."
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "6… d5",
     "tito": "Il contrattacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bqk2r/pppp1ppp/2n2n2/2b5/2BpP3/2P2N2/PP3PPP/RNBQK2R w KQkq - 0 6&quot;,&quot;prima&quot;:&quot;e4e5&quot;,&quot;sol&quot;:[&quot;d7d5&quot;],&quot;si&quot;:&quot;Un attacco al centro si affronta al centro.&quot;,&quot;no&quot;:{&quot;d8e7&quot;:&quot;È l’errore della partita appena vista. La donna si mette davanti al re.&quot;,&quot;f6g8&quot;:&quot;Il cavallo si salva, ma torna a casa e il Bianco ha guadagnato due tempi.&quot;},&quot;altro&quot;:&quot;Non serve spostare il cavallo. Cerca un pedone che attacchi un pezzo bianco.&quot;,&quot;id&quot;:&quot;sc6-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca l’alfiere in c4. Se il Bianco prende il cavallo con exf6, il Nero prende l’alfiere con dxc4 e il conto è in pari.",
     "t": "Il Bianco avanza in e5 e attacca il cavallo. Trova la risposta al centro."
    },
    {
     "l": 2,
     "s": "7. d5 e 7. e5",
     "tito": "Due spinte",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;r1bqk2r/pppp1ppp/1bn2n2/8/2BPP3/5N2/PP3PPP/RNBQK2R w KQkq - 1 7&quot;,&quot;sol&quot;:[&quot;d4d5&quot;,&quot;e4e5&quot;],&quot;si&quot;:&quot;Ogni pedone attacca le case in diagonale davanti a sé, quindi d5 colpisce c6 ed e5 colpisce f6.&quot;,&quot;altro&quot;:&quot;Quella mossa non attacca un cavallo con un pedone centrale.&quot;,&quot;id&quot;:&quot;sc6-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Ognuna delle due attacca un cavallo. In d5 il pedone è sostenuto da e4 e dall’alfiere, in e5 è sostenuto da d4 e dal cavallo.",
     "t": "Il Bianco ha due pedoni affiancati al centro. Trova tutte le spinte di questi due pedoni che attaccano un cavallo."
    },
    {
     "l": 3,
     "s": "4.&nbsp;Cxe5 Cxe5 5.&nbsp;d4",
     "tito": "Un cavallo in prestito",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq - 4 4&quot;,&quot;linea&quot;:[&quot;f3e5&quot;,&quot;c6e5&quot;,&quot;d2d4&quot;],&quot;si&quot;:&quot;Un pedone attacca due pezzi, e il cavallo dato in prestito ritorna.&quot;,&quot;id&quot;:&quot;sc6-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco dà il cavallo per un pedone, ma la spinta in d4 attacca insieme l’alfiere in c5 e il cavallo in e5. Il Nero ne può salvare uno solo, quindi il Bianco recupera il pezzo e resta con un pedone forte al centro.",
     "t": "Il Bianco può catturare in e5 anche se il pedone è difeso, perché ha pronta una spinta. Trova le due mosse."
    },
    {
     "l": 2,
     "s": "10.&nbsp;exd7#",
     "tito": "Il pedone che arriva fino in fondo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1qkb1r/1bpp1pp1/p3P2p/1pn5/8/1B3N2/PPP2PPP/RNBQR1K1 b kq -&quot;,&quot;prima&quot;:&quot;c5b3&quot;,&quot;linea&quot;:[&quot;e6d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc6-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone cattura in d7, attacca il re e apre anche la colonna e, su cui si trova la torre in e1. Il re riceve scacco dal pedone e dalla torre insieme, quindi catturare il pedone con un altro pezzo non basta. Il re non può prenderlo, perché lo protegge la donna in d1, e le altre case sono occupate o controllate.",
     "t": "Il pedone bianco è avanzato fino in e6. Dai scaccomatto in una mossa.",
     "tag": "Lichess 1gQJm"
    },
    {
     "l": 2,
     "s": "9.&nbsp;d5 Ca5 10.&nbsp;d6",
     "tito": "Ogni spinta una minaccia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k1nr/ppppqppp/1bn5/4P3/2BP4/5N2/PP3PPP/RNBQ1RK1 w kq - 1 9&quot;,&quot;linea&quot;:[&quot;d4d5&quot;,&quot;c6a5&quot;,&quot;d5d6&quot;],&quot;si&quot;:&quot;Due spinte, due pezzi attaccati. L’avanzata funziona quando contiene minacce e i pedoni si sostengono.&quot;,&quot;no&quot;:{&quot;e5e6&quot;:&quot;Il pedone resta senza sostegno e il Nero può catturarlo.&quot;},&quot;altro&quot;:&quot;Cerca il pedone centrale che, avanzando, attacca il cavallo in c6.&quot;,&quot;id&quot;:&quot;sc6-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d5 attacca il cavallo, quello in d6 attacca la donna. Ogni spinta è sostenuta dal pedone in e5 e costringe un pezzo nero a spostarsi, quindi il Nero non ha mai il tempo di riorganizzarsi.",
     "t": "È un momento della partita del paragrafo. Con due spinte di pedone attacca due pezzi neri, uno dopo l’altro."
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 1,
     "s": "3… c5",
     "tito": "Attacca la base",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3&quot;,&quot;prima&quot;:&quot;e4e5&quot;,&quot;sol&quot;:[&quot;c7c5&quot;],&quot;si&quot;:&quot;Il pedone d4 è il sostegno di e5.&quot;,&quot;no&quot;:{&quot;f7f6&quot;:&quot;Attacchi la punta della catena, non la base, e indebolisci la diagonale che porta al tuo re.&quot;},&quot;altro&quot;:&quot;Quale pedone bianco protegge e5? È quello da attaccare.&quot;,&quot;id&quot;:&quot;sc6-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e5 è protetto da quello in d4. Attaccando d4 si indebolisce tutta la catena.",
     "t": "Il Bianco avanza in e5. Attacca con un pedone la base della sua catena."
    },
    {
     "l": 1,
     "s": "4. c3",
     "tito": "Costruisci la catena",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 0 4&quot;,&quot;sol&quot;:[&quot;c2c3&quot;],&quot;si&quot;:&quot;Tre pedoni in fila, ognuno protetto da quello che sta dietro.&quot;,&quot;no&quot;:{&quot;d4c5&quot;:&quot;Così il pedone in e5 perde il suo sostegno.&quot;,&quot;b1c3&quot;:&quot;Il cavallo occupa la casa che serve al pedone c.&quot;},&quot;altro&quot;:&quot;Cerca un pedone che possa proteggere d4.&quot;,&quot;id&quot;:&quot;sc6-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in c3 protegge d4, che protegge e5. Se il Nero cattura in d4 si riprende con il pedone.",
     "t": "Il Nero attacca il pedone in d4. Sostienilo con un altro pedone."
    },
    {
     "l": 2,
     "s": "6… Cxe5",
     "tito": "Il pedone rimasto solo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bqkbnr/pp3ppp/2n1p3/3pP3/3Q4/2N5/PPP2PPP/R1B1KBNR w KQkq - 1 6&quot;,&quot;prima&quot;:&quot;d4g4&quot;,&quot;sol&quot;:[&quot;c6e5&quot;],&quot;si&quot;:&quot;Un pedone guadagnato e la donna di nuovo attaccata.&quot;,&quot;altro&quot;:&quot;Guarda il pedone bianco più avanzato. Chi lo protegge?&quot;,&quot;id&quot;:&quot;sc6-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Nessun pezzo bianco protegge più il pedone in e5. Il cavallo lo cattura e attacca anche la donna in g4, che deve spostarsi ancora.",
     "t": "La donna bianca si allontana per attaccare g7. Come approfitta il Nero dell’avanzata prematura del Bianco?"
    },
    {
     "l": 2,
     "s": "8. d5",
     "tito": "Quale spinta è pronta?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqk2r/ppp2ppp/1bnp1n2/8/2BPP3/5N2/PP3PPP/RNBQ1RK1 w kq - 3 8&quot;,&quot;sol&quot;:[&quot;d4d5&quot;],&quot;si&quot;:&quot;La spinta attacca il cavallo in c6, e il pedone sulla nuova casa è protetto due volte.&quot;,&quot;no&quot;:{&quot;e4e5&quot;:&quot;Attacca il cavallo in f6, ma il pedone in d6 può catturare e il centro bianco si scioglie.&quot;,&quot;g2g4&quot;:&quot;Non attacca niente e scopre il tuo re.&quot;,&quot;a2a3&quot;:&quot;Non attacca niente e lascia al Nero un tempo libero.&quot;},&quot;altro&quot;:&quot;Cerca la spinta che attacca un pezzo nero.&quot;,&quot;id&quot;:&quot;sc6-24&quot;}\"></div>",
     "nr": 1,
     "sv": "In d5 il pedone attacca il cavallo in c6 ed è sostenuto dal pedone in e4 e dall’alfiere in c4. La spinta in e5 attacca anch’essa un cavallo, ma dopo 8… dxe5 il centro bianco si scioglie. Quella in g4 scopre il re e quella in a3 non attacca niente.",
     "t": "Tocca al Bianco. Gioca la spinta che attacca un pezzo nero e porta il pedone in una casa dove nessun pedone nero può catturarlo."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone non può mai tornare indietro, perciò ogni spinta è una decisione definitiva.&quot;,1,&quot;È una delle ragioni per cui conviene pensarci bene.&quot;],[&quot;Un pedone molto avanzato è sempre forte.&quot;,0,&quot;Se non è sostenuto diventa un bersaglio.&quot;],[&quot;Una catena di pedoni si attacca di preferenza alla base.&quot;,1,&quot;Se cade la base, gli altri pedoni perdono la protezione.&quot;],[&quot;Se una spinta non attacca niente, è sempre la mossa migliore.&quot;,0,&quot;Senza una minaccia, l’avversario ha il tempo di organizzare la difesa.&quot;]],&quot;id&quot;:&quot;sc6-25&quot;}\"></div>",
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
     "s": "c1, d1, e1",
     "tito": "Il percorso del re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4k3/pppppppp/8/8/8/8/PPPPPPPP/R3K3 w Q -&quot;,&quot;sol&quot;:[&quot;e1&quot;,&quot;d1&quot;,&quot;c1&quot;],&quot;si&quot;:&quot;La casa di partenza, quella attraversata e quella di arrivo del re.&quot;,&quot;aiuto&quot;:&quot;Contano solo le case del re, compresa quella da cui parte.&quot;,&quot;id&quot;:&quot;sc6-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re non può arroccare se si trova sotto scacco, se attraversa una casa controllata o se vi arriva. Nell’arrocco lungo le case sono e1, d1 e c1. La casa b1 la attraversa solo la torre.",
     "t": "Il Bianco vuole arroccare lungo. Tocca le tre case che non devono essere controllate dal Nero."
    },
    {
     "l": 2,
     "s": "0-0-0",
     "tito": "Da quale parte?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q1rk1/pppb1ppp/2np1n2/4p3/4P1PP/2NPBP2/PPPQN3/R3K2R w KQ -&quot;,&quot;sol&quot;:[&quot;e1c1&quot;],&quot;si&quot;:&quot;Lo scudo è intatto solo sul lato di donna. I pedoni avanzati dall’altra parte serviranno ad attaccare.&quot;,&quot;no&quot;:{&quot;e1g1&quot;:&quot;In g1 il re avrebbe davanti pedoni già avanzati, che non lo coprono più.&quot;},&quot;altro&quot;:&quot;Si chiede di arroccare. Guarda quali pedoni non si sono ancora mossi.&quot;,&quot;id&quot;:&quot;sc6-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Sul lato di re i pedoni f, g e h sono avanzati e il re in g1 sarebbe scoperto. Sul lato di donna i pedoni a, b e c sono ancora fermi.",
     "t": "Tocca al Bianco, che può arroccare da tutte e due le parti. Arrocca dove il re è più sicuro, muovendo il re di due case."
    },
    {
     "l": 3,
     "s": "15…&nbsp;Dxe7 16.&nbsp;Dxb7 0-0",
     "tito": "L’arrocco che difende",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/ppp1bqpp/3p4/6B1/2P1Q3/5N2/PP3PPP/R5K1 w kq -&quot;,&quot;prima&quot;:&quot;g5e7&quot;,&quot;linea&quot;:[&quot;f7e7&quot;,&quot;e4b7&quot;,&quot;e8g8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc6-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura l’alfiere e il Bianco, invece di cambiare le donne, prende il pedone in b7 e attacca la torre in a8. L’arrocco sembra ignorare la minaccia, ma collega le due torri. Quella in f8 ora protegge quella in a8, e il Nero conserva il suo vantaggio, due torri contro una torre e un cavallo.",
     "t": "Un pezzo bianco ha appena catturato in e7. Riprendi e poi trova il modo più semplice per difendere la torre che verrà attaccata.",
     "tag": "Lichess uQ88t"
    },
    {
     "l": 3,
     "s": "15…&nbsp;0-0-0+ 16.&nbsp;Rc2 Axg4",
     "tito": "L’arrocco che dà scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/pp3pbp/2p1b1p1/8/5B2/2P2B2/PP3PPP/R2KR3 w kq -&quot;,&quot;prima&quot;:&quot;f3g4&quot;,&quot;linea&quot;:[&quot;e8c8&quot;,&quot;d1c2&quot;,&quot;e6g4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc6-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco si trova sulla colonna d, che è aperta. L’arrocco lungo porta la torre in d8 e dà scacco. Il Bianco deve muovere il re, e il Nero cattura l’alfiere in g4, che non ha più nessuna difesa in tempo utile.",
     "t": "Tocca al Nero. Una sola mossa mette al sicuro il re e attacca quello avversario. Poi guadagna un pezzo.",
     "tag": "Lichess taOjD"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;L’arrocco serve soltanto a difendere il re.&quot;,0,&quot;Porta anche una torre verso le colonne centrali.&quot;],[&quot;Più il centro è aperto, più è urgente arroccare.&quot;,1,&quot;Le colonne aperte portano direttamente al re.&quot;],[&quot;Per l’arrocco lungo bisogna spostare un pezzo in più che per quello corto.&quot;,1,&quot;Cavallo, alfiere e donna invece di cavallo e alfiere.&quot;],[&quot;Dopo l’arrocco conviene spingere subito i pedoni davanti al re.&quot;,0,&quot;Sono lo scudo del re. Ogni spinta apre un buco.&quot;]],&quot;id&quot;:&quot;sc6-30&quot;}\"></div>",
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
     "s": "Ab4, Tae1+ e Tfe1+",
     "tito": "Niente arrocco corto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;r3k2r/ppp2ppp/8/8/8/1P6/P1PB1PPP/R4RK1 w kq -&quot;,&quot;sol&quot;:[&quot;a1e1&quot;,&quot;d2b4&quot;,&quot;f1e1&quot;],&quot;si&quot;:&quot;L’alfiere controlla una casa del percorso, le torri attaccano direttamente il re.&quot;,&quot;altro&quot;:&quot;Dopo questa mossa il Nero può ancora arroccare corto.&quot;,&quot;id&quot;:&quot;sc6-31&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in b4 controlla f8. Le due torri danno scacco in e1, e sotto scacco non si può arroccare.",
     "t": "Il Nero sta per arroccare corto. Trova tutte e tre le mosse del Bianco che glielo impediscono alla prossima mossa."
    },
    {
     "l": 2,
     "s": "1… c5",
     "tito": "Un divieto che si può togliere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r3k2r/p1p2ppp/1p2pn2/8/8/1P6/P1PB1PPP/R4RK1 w kq -&quot;,&quot;prima&quot;:&quot;d2b4&quot;,&quot;sol&quot;:[&quot;c7c5&quot;],&quot;si&quot;:&quot;Il pedone chiude la diagonale e attacca anche l’alfiere. Alla prossima mossa il re potrà passare da f8.&quot;,&quot;no&quot;:{&quot;a7a5&quot;:&quot;L’alfiere è attaccato, ma può ritirarsi in a3 e continuare a controllare f8.&quot;,&quot;f6d5&quot;:&quot;Il cavallo attacca l’alfiere, che però può andare in a3 e continuare a controllare f8.&quot;,&quot;h8g8&quot;:&quot;Se la torre si muove l’arrocco corto è perso per sempre.&quot;},&quot;altro&quot;:&quot;L’alfiere controlla ancora f8. Quale casa della diagonale si può occupare con un pedone?&quot;,&quot;id&quot;:&quot;sc6-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Con c5, sostenuto dal pedone in b6, il Nero chiude la diagonale e attacca l’alfiere. La casa f8 non è più controllata. Il re non si è mai mosso, quindi il diritto di arroccare non era perso, era solo sospeso.",
     "t": "Il Bianco gioca Ab4 e impedisce l’arrocco corto. Trova la mossa che chiude la diagonale e lo rende di nuovo possibile."
    },
    {
     "l": 2,
     "s": "14…&nbsp;Ab4+ 15.&nbsp;Re2 Dxd4",
     "tito": "Uno scacco prima di prendere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkb1r/1p3ppp/p3p3/7Q/3n4/2P4P/PP3PP1/R3KBNR w KQkq -&quot;,&quot;prima&quot;:&quot;c3d4&quot;,&quot;linea&quot;:[&quot;f8b4&quot;,&quot;e1e2&quot;,&quot;d8d4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc6-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco non può coprire lo scacco, quindi il re deve muoversi e perde l’arrocco. Solo dopo il Nero cattura il pedone in d4, con la donna al centro contro un re scoperto.",
     "t": "Il Nero può catturare subito il pedone in d4, ma c’è qualcosa di meglio. Togli l’arrocco al Bianco e poi cattura.",
     "tag": "Lichess LAb1b"
    },
    {
     "l": 2,
     "s": "10.&nbsp;Cf6+ Rf8 11.&nbsp;Dxh6#",
     "tito": "La donna è attaccata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnbqk2r/1p2npbp/p2p2pB/2pN4/2P1P3/8/PP1Q1PPP/R3KBNR b KQkq -&quot;,&quot;prima&quot;:&quot;g7h6&quot;,&quot;linea&quot;:[&quot;d5f6&quot;,&quot;e8f8&quot;,&quot;d2h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc6-34&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna bianca in d2 è attaccata dall’alfiere in h6. Invece di spostarla, il Bianco dà scacco con il cavallo. Il re deve muoversi in f8, e la donna cattura in h6 dando matto.",
     "t": "L’alfiere nero attacca la tua donna. Trova la mossa intermedia e poi il matto.",
     "tag": "Lichess 1p0Zu"
    },
    {
     "l": 3,
     "s": "11.&nbsp;Dxd8+ Txd8 12.&nbsp;Cxe5",
     "tito": "Prima il cambio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkb1r/ppp2ppp/2n1p3/4P2b/2B5/2P2N1P/P1P2PP1/R1BQ1RK1 b kq -&quot;,&quot;prima&quot;:&quot;c6e5&quot;,&quot;linea&quot;:[&quot;d1d8&quot;,&quot;a8d8&quot;,&quot;f3e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc6-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in f3 non poteva catturare in e5, perché avrebbe scoperto la donna in d1 all’alfiere in h5. Cambiando prima le donne, con scacco, il problema sparisce e il Bianco guadagna un cavallo.",
     "t": "Il cavallo in f3 vorrebbe catturare in e5, ma scoprirebbe la donna all’alfiere in h5. Trova l’ordine giusto delle mosse.",
     "tag": "Lichess HCkTj"
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 1,
     "s": "6. Dxf3",
     "tito": "Che cosa ha ottenuto l’arrocco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppp1p1p/8/8/2B1Ppp1/5N2/PPPP2PP/RNBQ1RK1 b kq - 1 5&quot;,&quot;prima&quot;:&quot;g4f3&quot;,&quot;sol&quot;:[&quot;d1f3&quot;],&quot;si&quot;:&quot;Sulla colonna f ci sono donna e torre, sulla diagonale c’è l’alfiere. In cambio di un cavallo il Bianco ha tre pezzi puntati verso f7.&quot;,&quot;no&quot;:{&quot;g2f3&quot;:&quot;Il materiale è lo stesso, ma il pedone chiude la colonna f e scopre il tuo re.&quot;,&quot;f1f3&quot;:&quot;La torre si espone e la donna resta fuori dal gioco.&quot;},&quot;altro&quot;:&quot;C’è un pedone da riprendere in f3.&quot;,&quot;id&quot;:&quot;sc6-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha impiegato una mossa per catturare in f3. Dopo Dxf3 il Bianco ha donna, alfiere e torre che puntano tutti su f7, e il re già al sicuro.",
     "t": "Čigorin ha arroccato e il Nero cattura il cavallo. Riprendi nel modo che porta un altro pezzo contro f7."
    },
    {
     "l": 1,
     "s": "23. Dxd7#",
     "tito": "L’alfiere non può tornare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2kr3/ppp1np1p/5N2/8/2BQ2bq/3P4/PPP5/5RK1 b - - 1 22&quot;,&quot;prima&quot;:&quot;g4d7&quot;,&quot;sol&quot;:[&quot;d4d7&quot;],&quot;si&quot;:&quot;Il cavallo in f6 protegge la donna in d7.&quot;,&quot;no&quot;:{&quot;d4h4&quot;:&quot;Guadagni la donna, ma c’è uno scaccomatto.&quot;},&quot;altro&quot;:&quot;Cerca uno scacco che non si possa parare.&quot;,&quot;id&quot;:&quot;sc6-37&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura l’alfiere accanto al re. Nessun altro pezzo nero può riprenderla, e il re non può farlo perché il cavallo in f6 controlla d7.",
     "t": "Nella partita il Nero, dopo lo scacco in d4, mosse il re. Supponiamo che avesse chiuso la colonna con l’alfiere. Dai matto in una mossa."
    },
    {
     "l": 2,
     "s": "24. Dxh4",
     "tito": "Se cattura l’alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1k1r3/ppp1np1p/4BN2/8/3Q2bq/3P4/PPP5/5RK1 b - - 3 23&quot;,&quot;prima&quot;:&quot;g4e6&quot;,&quot;sol&quot;:[&quot;d4h4&quot;],&quot;si&quot;:&quot;L’alfiere era l’unico pezzo fra le due donne.&quot;,&quot;altro&quot;:&quot;L’alfiere nero si è spostato da g4. Quale linea ha aperto?&quot;,&quot;id&quot;:&quot;sc6-38&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in d4 e quella in h4 stanno sulla stessa traversa. Prima l’alfiere in g4 le separava. Catturando in e6 l’alfiere lascia libera la linea.",
     "t": "Il Nero cattura in e6 con l’alfiere. Approfittane."
    },
    {
     "l": 3,
     "s": "24.&nbsp;Dd7+ Rb8 25.&nbsp;Dxe8+ Cc8 26.&nbsp;Cd7#",
     "tito": "Se cattura il pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1k1r3/ppp1np1p/4BN2/8/3Q2bq/3P4/PPP5/5RK1 b - - 3 23&quot;,&quot;prima&quot;:&quot;f7e6&quot;,&quot;linea&quot;:[&quot;d4d7&quot;,&quot;c8b8&quot;,&quot;d7e8&quot;,&quot;e7c8&quot;,&quot;f6d7&quot;],&quot;si&quot;:&quot;Matto di cavallo, con il re circondato dai suoi stessi pezzi.&quot;,&quot;id&quot;:&quot;sc6-39&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna entra in d7 protetta dal cavallo. Il re va in b8, la donna cattura la torre con scacco e il cavallo nero si mette in mezzo. A quel punto il cavallo bianco dà matto in d7, perché il re è chiuso dai suoi pezzi.",
     "t": "Il Nero cattura in e6 con il pedone. Dai matto in tre mosse."
    },
    {
     "l": 2,
     "s": "28.&nbsp;Cxc6+ bxc6 29.&nbsp;Db4#",
     "tito": "Il finale della partita",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rk2r3/ppp2p1p/2n5/4N3/3Q2B1/3P2q1/PPP5/5R1K w - - 7 28&quot;,&quot;linea&quot;:[&quot;e5c6&quot;,&quot;b7c6&quot;,&quot;d4b4&quot;],&quot;si&quot;:&quot;Aperta l’ultima colonna, il re nero non ha più riparo.&quot;,&quot;id&quot;:&quot;sc6-40&quot;}\"></div>",
     "nr": 1,
     "sv": "La cattura in c6 dà scacco. Il pedone b deve riprendere e apre la colonna b, dove arriva la donna.",
     "t": "Gioca le ultime mosse di Čigorin. Matto in due."
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "11. Dxg7#",
     "tito": "Il Nero arrocca lo stesso",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1k2r/ppp2ppp/2p5/8/3Qn2q/2B5/PPP2PPP/R3KB1R b KQkq - 1 10&quot;,&quot;prima&quot;:&quot;e8g8&quot;,&quot;sol&quot;:[&quot;d4g7&quot;],&quot;si&quot;:&quot;Donna e alfiere sulla stessa diagonale. Per questo l’arrocco era impossibile.&quot;,&quot;no&quot;:{&quot;d4e4&quot;:&quot;Guadagni un cavallo, ma c’è uno scaccomatto.&quot;},&quot;altro&quot;:&quot;Guarda la diagonale dell’alfiere in c3.&quot;,&quot;id&quot;:&quot;sc6-41&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura in g7 protetta dall’alfiere in c3, che controlla tutta la diagonale. Il re non può prenderla e non ha case libere.",
     "t": "Nella partita del paragrafo il Nero, dopo Dd4, non arroccò. Che cosa sarebbe successo se lo avesse fatto?"
    },
    {
     "l": 1,
     "s": "10.&nbsp;Dd8#",
     "tito": "Il pedone in b3",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k1nr/1pp1ppbp/p5p1/3q4/5B2/1PP2P2/1P1QP1PP/2KR1BNR b kq -&quot;,&quot;prima&quot;:&quot;d5b3&quot;,&quot;linea&quot;:[&quot;d2d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc6-42&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera è andata a prendere il pedone in b3 e ha abbandonato d8. La donna bianca vi entra, protetta dalla torre in d1.",
     "t": "La donna nera ha appena catturato un pedone in b3. Che cosa ha lasciato indifeso? Dai matto in una mossa.",
     "tag": "Lichess QXiqc"
    },
    {
     "l": 2,
     "s": "7.&nbsp;Ca4 Dxa1 8.&nbsp;Dxa1",
     "tito": "Il pedone in b2",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1kb1r/1p1ppppp/pqn2n2/2p5/3P1B2/P1N1PN2/1PP2PPP/R2QKB1R b KQkq -&quot;,&quot;prima&quot;:&quot;b6b2&quot;,&quot;linea&quot;:[&quot;c3a4&quot;,&quot;b2a1&quot;,&quot;d1a1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc6-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in a4 attacca la donna, che in b2 non ha nessuna casa sicura. Può solo catturare la torre in a1, ma lì la riprende la donna bianca. Il Nero perde 10 punti e ne guadagna 5 più il pedone.",
     "t": "La donna nera ha appena catturato il pedone in b2. Trova la mossa che la mette in trappola.",
     "tag": "Lichess hNrlz"
    },
    {
     "l": 2,
     "s": "9…&nbsp;Ca5 10.&nbsp;Dxa8 Dxa8",
     "tito": "Il pedone in b7",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qk2r/1pp2ppp/p1nbpn2/1Q1p4/3P4/P1N1PN2/1PP2PPP/R1B1K2R w KQkq -&quot;,&quot;prima&quot;:&quot;b5b7&quot;,&quot;linea&quot;:[&quot;c6a5&quot;,&quot;b7a8&quot;,&quot;d8a8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc6-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Vale anche a colori invertiti. Il cavallo in a5 attacca la donna, e tutte le sue vie di fuga sono controllate. Prendendo la torre in a8 perde comunque la donna.",
     "t": "Questa volta è la donna bianca ad aver preso un pedone in b7. Trova il modo di catturarla.",
     "tag": "Lichess C5LzD"
    },
    {
     "l": 2,
     "s": "1… 0-0",
     "tito": "Che cosa controlli per primo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r3k2r/pp2bppp/1qn1bn2/3p4/5B2/2NB1N2/PP3PPP/R2QR1K1 b kq -&quot;,&quot;sol&quot;:[&quot;e8g8&quot;],&quot;si&quot;:&quot;Il re è al sicuro. Al pedone in b2 si potrà pensare dopo.&quot;,&quot;no&quot;:{&quot;b6b2&quot;:&quot;Il Bianco risponde Cb5 e minaccia uno scacco in c7. Il tuo re è ancora al centro e la donna è lontana.&quot;,&quot;e8c8&quot;:&quot;Da quella parte la colonna c è aperta e il re sarebbe esposto alle torri.&quot;},&quot;altro&quot;:&quot;Il re è ancora in e8, sulla colonna della torre bianca. Mettilo al sicuro.&quot;,&quot;id&quot;:&quot;sc6-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Se la donna cattura in b2, il Bianco risponde Cb5 e minaccia lo scacco in c7, mentre il re nero è ancora al centro, sulla colonna della torre in e1. Dopo l’arrocco, invece, il Nero ha un pedone in più e nessun problema.",
     "t": "Il Nero ha già un pedone in più e la donna potrebbe prenderne un altro in b2. Prima di pensare al materiale, controlla il re. Gioca la mossa più prudente."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone avvelenato non si può catturare per regola.&quot;,0,&quot;La cattura è permessa. Il problema sono le conseguenze.&quot;],[&quot;La donna che cattura in b2 rischia di restare chiusa.&quot;,1,&quot;È lontana dai suoi pezzi e circondata da quelli avversari.&quot;],[&quot;Ogni pedone lasciato indifeso è una trappola.&quot;,0,&quot;A volte è solo un errore. Bisogna controllare.&quot;],[&quot;Se il re è al sicuro, catturare un pedone è meno rischioso.&quot;,1,&quot;La prima domanda da farsi riguarda proprio il re.&quot;]],&quot;id&quot;:&quot;sc6-46&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc6.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Nove posizioni di giocatori qualsiasi, raccolte da Lichess. In ognuna un re è rimasto senza arrocco, e tocca a te approfittarne. L’avversario risponde da solo.",
    "es": [
     {
      "l": 1,
      "s": "12.&nbsp;exf7#",
      "tito": "1. L’ultimo passo del pedone",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3kbnr/pb2pppp/2q1P3/2pQ4/8/2P5/PP3PPP/RNB1K2R w KQkq -&quot;,&quot;linea&quot;:[&quot;e6f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un pedone centrale, ben sostenuto, ha dato matto a un re rimasto al centro.&quot;,&quot;id&quot;:&quot;sc6-47&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone cattura in f7 e libera la diagonale della donna in d5, che lo protegge. Il re quindi non può prenderlo. La donna controlla anche d7 e d8, mentre e7 e f8 sono occupate dal Nero.",
      "t": "Il pedone bianco è arrivato in e6. Dai matto in una mossa.",
      "tag": "Lichess qxYuk"
     },
     {
      "l": 1,
      "s": "8.&nbsp;Dc8#",
      "tito": "2. L’ottava traversa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn2kb1r/ppp1pppp/1q3n2/4NQ2/3pP3/8/PPPP1PPP/RNB1K2R w KQkq -&quot;,&quot;linea&quot;:[&quot;f5c8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna nera in b6 non riesce a tornare in d8, perché il pedone in c7 le chiude la strada.&quot;,&quot;id&quot;:&quot;sc6-48&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna arriva in c8 passando per la diagonale e attacca il re lungo la traversa. Nessun pezzo nero può mettersi in d8. La casa d7 è controllata dalla donna e dal cavallo, le altre sono occupate.",
      "t": "Il Nero ha mosso più volte la donna e poco altro. Dai matto in una mossa.",
      "tag": "Lichess SJScq"
     },
     {
      "l": 1,
      "s": "10.&nbsp;Td8#",
      "tito": "3. Una colonna aperta per un pedone",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb1kb1r/pp3ppp/4p3/4q3/4p2B/1Q6/PP2PPPP/3RKBNR w Kkq -&quot;,&quot;linea&quot;:[&quot;d1d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Preso il pedone, la colonna d è rimasta aperta e senza difesa.&quot;,&quot;id&quot;:&quot;sc6-49&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre scende in d8 protetta dall’alfiere in h4. L’alfiere controlla anche e7, la torre controlla d7, e in f7 e f8 ci sono pezzi neri.",
      "t": "La donna nera aveva catturato un pedone in d4. Mostra perché era avvelenato, con un matto in una mossa.",
      "tag": "Lichess jpSGW"
     },
     {
      "l": 2,
      "s": "15.&nbsp;Dh6#",
      "tito": "4. Il re in f8",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1k1r/ppp1n2p/3p1Np1/2b3NQ/3nP3/8/PP3PPP/R1B2RK1 w - -&quot;,&quot;linea&quot;:[&quot;h5h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Due cavalli tolgono tutte le case al re, la donna fa il resto.&quot;,&quot;id&quot;:&quot;sc6-50&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna dà scacco in h6 lungo la diagonale. Copre g7, il cavallo in g5 copre f7, quello in f6 copre e8 e g8, e in e7 c’è un cavallo nero.",
      "t": "Il re nero è stato costretto a muoversi e non può più arroccare. Dai matto in una mossa.",
      "tag": "Lichess 6NAWl"
     },
     {
      "l": 2,
      "s": "16…&nbsp;Dh4+ 17.&nbsp;g3 Dxg3#",
      "tito": "5. La diagonale aperta",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqk2r/pp3ppp/4p3/2b1P3/3n1P2/P3N2P/1P1B2P1/R2QKB1R b KQkq -&quot;,&quot;linea&quot;:[&quot;d8h4&quot;,&quot;g2g3&quot;,&quot;h4g3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La casa f2 e la diagonale del re sono debolezze da tenere sempre d’occhio.&quot;,&quot;id&quot;:&quot;sc6-51&quot;}\"></div>",
      "nr": 1,
      "sv": "Spingendo il pedone f il Bianco ha aperto la diagonale che va da h4 a e1. Dopo lo scacco può solo coprirsi in g3. La donna cattura il pedone e dà matto, perché il cavallo in d4 controlla e2 e la donna controlla f2.",
      "t": "Tocca al Nero. Il Bianco ha spinto il pedone f senza avere arroccato. Matto in due mosse.",
      "tag": "Lichess 7wcuS"
     },
     {
      "l": 2,
      "s": "8…&nbsp;Axf2+ 9.&nbsp;Re2 Ag4#",
      "tito": "6. Un regalo troppo grande",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bBk2r/1pp2ppp/2p5/p1b5/4n3/2NP4/PPP2PPP/R2QKB1R b KQkq -&quot;,&quot;linea&quot;:[&quot;c5f2&quot;,&quot;e1e2&quot;,&quot;c8g4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;È un’idea simile al matto di Légal del capitolo 2. Tre pezzi leggeri valgono più di una donna, se il re è al centro.&quot;,&quot;id&quot;:&quot;sc6-52&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere cattura in f2 protetto dal cavallo in e4. Il re può andare solo in e2, e lì lo raggiunge il secondo alfiere. Il cavallo controlla d2, l’alfiere in f2 controlla e1 ed e3.",
      "t": "Il Bianco ha appena catturato la donna nera in d8. Ignorala e dai matto in due mosse.",
      "tag": "Lichess 1E8N1"
     },
     {
      "l": 3,
      "s": "15.&nbsp;Aa5+ Rc8 16.&nbsp;Dc7#",
      "tito": "7. Il conto da pagare",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1k2nr/p2b1p1p/5P2/4Q3/3P4/8/P2B1PPP/qN2K1NR w K -&quot;,&quot;linea&quot;:[&quot;d2a5&quot;,&quot;d8c8&quot;,&quot;e5c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna nera è nell’angolo opposto e non può tornare a difendere.&quot;,&quot;id&quot;:&quot;sc6-53&quot;}\"></div>",
      "nr": 1,
      "sv": "Lo scacco in a5 costringe il re in c8, perché e7 ed e8 sono controllate dalla donna e c7 dall’alfiere. Poi la donna entra in c7, protetta dall’alfiere, e dà matto.",
      "t": "La donna nera ha catturato un pedone in b2 e poi la torre in a1. Matto in due mosse.",
      "tag": "Lichess XrKqo"
     },
     {
      "l": 3,
      "s": "8…&nbsp;Dc1+ 9.&nbsp;Re2 Aa6#",
      "tito": "8. La torre avvelenata",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;Qnb1kbnr/p2ppp1p/6p1/2p5/4P3/2B2N2/PqP2PPP/RN2KB1R b KQk -&quot;,&quot;linea&quot;:[&quot;b2c1&quot;,&quot;e1e2&quot;,&quot;c8a6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Vale per i pezzi quello che vale per i pedoni. Prima il re, poi il materiale.&quot;,&quot;id&quot;:&quot;sc6-54&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna dà scacco in c1. Il re può andare solo in e2, e l’alfiere in a6 lo raggiunge lungo la diagonale. La donna controlla d1, d2, e1 ed e3, l’alfiere d3.",
      "t": "Questa volta è la donna bianca a essere andata lontano, a prendere una torre in a8. Matto in due mosse per il Nero.",
      "tag": "Lichess uNhZR"
     },
     {
      "l": 3,
      "s": "11.&nbsp;Dxe5+ Ae6 12.&nbsp;Dxe6#",
      "tito": "9. In mezzo alla scacchiera",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bq1b1r/ppp1k1pp/5n2/4p1Q1/1nB5/2N5/PPPP1PPP/R1B1K2R w KQ -&quot;,&quot;linea&quot;:[&quot;g5e5&quot;,&quot;c8e6&quot;,&quot;e5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La casa decisiva è e6, controllata insieme dalla donna e dall’alfiere.&quot;,&quot;id&quot;:&quot;sc6-55&quot;}\"></div>",
      "nr": 1,
      "sv": "Dopo Dxe5+ il Nero ha due risposte. Se copre in e6 con l’alfiere, la donna lo cattura e dà matto. Se il re va in d7, la donna dà matto in e6. In tutti e due i casi l’alfiere in c4 protegge la donna.",
      "t": "Il re nero è uscito in e7. Matto in due mosse, qualunque sia la risposta.",
      "tag": "Lichess 8I3eF"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: il re rimasto al centro",
  "gruppi": [
   {
    "istr": "Venti posizioni in cui il re avversario non ha arroccato in tempo. Cerca lo scaccomatto, che arriva in una, due o tre mosse. La difficoltà cresce.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pp1n1ppp/4p3/2ppP1N1/3P4/2N2Q2/PPP2PPP/R1B1KB1R b KQkq -&quot;,&quot;prima&quot;:&quot;b8c6&quot;,&quot;linea&quot;:[&quot;f3f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in f7, protetta dal cavallo in g5. Il re è ancora sulla casa di partenza.&quot;,&quot;id&quot;:&quot;li-4xSmH&quot;,&quot;tit&quot;:&quot;Lichess 4xSmH · difficoltà 501&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k2r/pp3ppp/2n5/1B1pP3/1b1Nn2q/8/PP1B1PPP/RN1QK2R w KQkq -&quot;,&quot;prima&quot;:&quot;d2b4&quot;,&quot;linea&quot;:[&quot;h4f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna dà matto in f2, protetta dal cavallo in e4. Il re è ancora sulla casa di partenza.&quot;,&quot;id&quot;:&quot;li-gPv1B&quot;,&quot;tit&quot;:&quot;Lichess gPv1B · difficoltà 542&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnbqk1nr/pp1p1ppp/2p5/4p2Q/1bB1P3/2N5/PPPP1PPP/R1B1K1NR b KQkq -&quot;,&quot;prima&quot;:&quot;b4c3&quot;,&quot;linea&quot;:[&quot;h5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in f7, protetta dall’alfiere in c4. Il re è ancora sulla casa di partenza.&quot;,&quot;id&quot;:&quot;li-b721J&quot;,&quot;tit&quot;:&quot;Lichess b721J · difficoltà 599&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k2r/pppp1ppp/2n2q2/2b1N3/4n3/6PP/PPPP1PB1/RNBQK2R w KQkq -&quot;,&quot;prima&quot;:&quot;g2e4&quot;,&quot;linea&quot;:[&quot;f6f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna dà matto in f2, protetta dall’alfiere in c5. Il re è ancora sulla casa di partenza.&quot;,&quot;id&quot;:&quot;li-f6z6h&quot;,&quot;tit&quot;:&quot;Lichess f6z6h · difficoltà 653&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkbnr/1b5p/2pp3P/1p2p1NQ/4P3/8/PPP2PP1/RN2K2R b KQkq -&quot;,&quot;prima&quot;:&quot;e8e7&quot;,&quot;linea&quot;:[&quot;h5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in f7, protetta dal cavallo in g5. Il re si trova in e7, senza un riparo.&quot;,&quot;id&quot;:&quot;li-0LR5a&quot;,&quot;tit&quot;:&quot;Lichess 0LR5a · difficoltà 704&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/ppp2ppp/2n5/2b1p3/4P1Pq/P1PP3P/5P2/R1BQKBNR w KQ -&quot;,&quot;prima&quot;:&quot;g1f3&quot;,&quot;linea&quot;:[&quot;h4f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna dà matto in f2, protetta dall’alfiere in c5. Il re è ancora sulla casa di partenza.&quot;,&quot;id&quot;:&quot;li-h9GuM&quot;,&quot;tit&quot;:&quot;Lichess h9GuM · difficoltà 738&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1qkbnr/pppb1ppp/8/3Q4/2B1P3/2N5/PP3PPP/R1B1K1NR b KQkq -&quot;,&quot;prima&quot;:&quot;c7c6&quot;,&quot;linea&quot;:[&quot;d5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in f7, protetta dall’alfiere in c4. Il re è ancora sulla casa di partenza.&quot;,&quot;id&quot;:&quot;li-WIvlZ&quot;,&quot;tit&quot;:&quot;Lichess WIvlZ · difficoltà 775&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkbnr/pp1np1pp/2p2p2/3pP3/3P1Pb1/3B1N2/PPP3PP/RNBQ1RK1 b kq -&quot;,&quot;prima&quot;:&quot;h7h5&quot;,&quot;linea&quot;:[&quot;d3g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere dà matto in g6. Il re è ancora sulla casa di partenza.&quot;,&quot;id&quot;:&quot;li-klVKn&quot;,&quot;tit&quot;:&quot;Lichess klVKn · difficoltà 804&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1kbnr/pp2ppp1/2n4p/3N4/3q3B/1P6/P1P2PPP/R2QKBNR b KQkq -&quot;,&quot;prima&quot;:&quot;d4h4&quot;,&quot;linea&quot;:[&quot;d5c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo dà matto in c7. Il re è ancora sulla casa di partenza.&quot;,&quot;id&quot;:&quot;li-F6Phl&quot;,&quot;tit&quot;:&quot;Lichess F6Phl · difficoltà 870&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqkb1r/1p1p1ppp/2n1p1n1/1N3P2/4P3/8/PPP3PP/R1BQKB1R b KQkq -&quot;,&quot;prima&quot;:&quot;g6e7&quot;,&quot;linea&quot;:[&quot;b5d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo dà matto in d6. Il re è ancora sulla casa di partenza.&quot;,&quot;id&quot;:&quot;li-Es1G4&quot;,&quot;tit&quot;:&quot;Lichess Es1G4 · difficoltà 897&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqkb1r/2p2pp1/p1p2n1p/4p3/3PN3/2N5/PPP1QPPP/R1B1K2R b KQkq -&quot;,&quot;prima&quot;:&quot;e5d4&quot;,&quot;linea&quot;:[&quot;e4f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo dà matto in f6. Il re è ancora sulla casa di partenza.&quot;,&quot;id&quot;:&quot;li-aqmSJ&quot;,&quot;tit&quot;:&quot;Lichess aqmSJ · difficoltà 938&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1kb1r/pp3ppp/2n1p3/q1p1P3/1nPP4/P4N2/4NPPP/R1BQKB1R w KQkq -&quot;,&quot;prima&quot;:&quot;c1d2&quot;,&quot;linea&quot;:[&quot;b4d3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo dà matto in d3. Il re è ancora sulla casa di partenza.&quot;,&quot;id&quot;:&quot;li-djiAd&quot;,&quot;tit&quot;:&quot;Lichess djiAd · difficoltà 992&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkb1r/ppp1npp1/2np3p/4N2b/2B1P3/2N4P/PPPP1PP1/R1BQR1K1 b kq -&quot;,&quot;prima&quot;:&quot;h5d1&quot;,&quot;linea&quot;:[&quot;c4f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere dà matto in f7, protetto dal cavallo in e5. Il re è ancora sulla casa di partenza.&quot;,&quot;id&quot;:&quot;li-gS4iS&quot;,&quot;tit&quot;:&quot;Lichess gS4iS · difficoltà 1056&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bkQ2r/ppppn2p/5N2/4P1N1/3n4/2q5/P1P1PPPP/1R1K1B1R b - -&quot;,&quot;prima&quot;:&quot;h8e8&quot;,&quot;linea&quot;:[&quot;g5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo dà matto in f7. Il re si trova in d8, senza un riparo.&quot;,&quot;id&quot;:&quot;li-b4ErI&quot;,&quot;tit&quot;:&quot;Lichess b4ErI · difficoltà 1117&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pp4pR/2pppn2/4N3/2PP4/3Q4/PP2PP2/RNB1KB2 b Qkq -&quot;,&quot;prima&quot;:&quot;h8h7&quot;,&quot;linea&quot;:[&quot;d3g6&quot;,&quot;e8e7&quot;,&quot;g6f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in f7, protetta dal cavallo in e5. Il re si trova in e7, senza un riparo.&quot;,&quot;id&quot;:&quot;li-ssnyU&quot;,&quot;tit&quot;:&quot;Lichess ssnyU · difficoltà 1202&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3kb1r/p3qpp1/2p4p/n6Q/B7/3n3P/PPP2P2/RNB1K2R w KQkq -&quot;,&quot;prima&quot;:&quot;e1f1&quot;,&quot;linea&quot;:[&quot;e7e1&quot;,&quot;f1g2&quot;,&quot;e1f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna dà matto in f2, protetta dal cavallo in d3. Il re si trova in g2, senza un riparo.&quot;,&quot;id&quot;:&quot;li-XY8Ba&quot;,&quot;tit&quot;:&quot;Lichess XY8Ba · difficoltà 1266&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqkb1r/pp1pnppp/2n1p3/1N4B1/3QP3/5N2/PP3PPP/2KR1B1R b kq -&quot;,&quot;prima&quot;:&quot;c6d4&quot;,&quot;linea&quot;:[&quot;b5d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo dà matto in d6. Il re è ancora sulla casa di partenza.&quot;,&quot;id&quot;:&quot;li-tP3kR&quot;,&quot;tit&quot;:&quot;Lichess tP3kR · difficoltà 1310&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bk2nr/1pqp2Q1/2nb3p/1p6/2B1P3/8/PPP2PPP/R1B1K2R b KQ -&quot;,&quot;prima&quot;:&quot;d6e5&quot;,&quot;linea&quot;:[&quot;g7f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in f8. Il re si trova in d8, senza un riparo.&quot;,&quot;id&quot;:&quot;li-AMYGT&quot;,&quot;tit&quot;:&quot;Lichess AMYGT · difficoltà 1352&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn2r1k1/ppp1bppp/8/8/3N2B1/3Q4/PPPP2qP/R1B1K2R w KQ -&quot;,&quot;prima&quot;:&quot;g4f3&quot;,&quot;linea&quot;:[&quot;e7h4&quot;,&quot;e1d1&quot;,&quot;g2h1&quot;,&quot;f3h1&quot;,&quot;e8e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre dà matto in e1, protetta dall’alfiere in h4. Il re si trova in d1, senza un riparo.&quot;,&quot;id&quot;:&quot;li-v6yVa&quot;,&quot;tit&quot;:&quot;Lichess v6yVa · difficoltà 1488&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1kbnr/pp4pp/2B2p2/8/8/1Pp2N2/5PPP/RNBqR1K1 b kq -&quot;,&quot;prima&quot;:&quot;e8f7&quot;,&quot;linea&quot;:[&quot;c6e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere dà matto in e8, protetto dalla torre in e1. Il re si trova in f7, senza un riparo.&quot;,&quot;id&quot;:&quot;li-RiJva&quot;,&quot;tit&quot;:&quot;Lichess RiJva · difficoltà 1646&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Guarda quali case restano al re avversario e quali linee sono aperte verso di lui.&quot;},&quot;id&quot;:&quot;sc6-56&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
