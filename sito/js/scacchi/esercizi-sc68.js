/* SCACCHI, CAPITOLO 68 — testi originali. File generato da SCACCHI/generatori/cap68.py: non modificare a mano. */
LIBRO.capitoli.sc68.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "c5, f6",
     "tito": "Le due rotture",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c5&quot;,&quot;f6&quot;],&quot;si&quot;:&quot;Di solito si comincia dalla base.&quot;,&quot;aiuto&quot;:&quot;Un pedone nero attacca le due case davanti a sé, in diagonale.&quot;,&quot;id&quot;:&quot;sc68-1&quot;}\"></div>",
     "nr": 1,
     "sv": "In c5 il pedone nero attacca d4, la base della catena. In f6 attacca e5, la punta.",
     "t": "Il Bianco ha formato la catena d4–e5. Tocca le due case in cui un pedone nero può arrivare per attaccarla."
    },
    {
     "l": 1,
     "s": "L’alfiere in c8",
     "tito": "Il prezzo da pagare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c8&quot;],&quot;per&quot;:{&quot;f8&quot;:&quot;Questo alfiere ci guadagna. La sua diagonale si è aperta proprio con il pedone in e6.&quot;,&quot;d8&quot;:&quot;La donna può uscire dall’altra parte, lungo la diagonale verso h4.&quot;,&quot;g8&quot;:&quot;Il cavallo salta gli altri pezzi e può uscire in f6 o in e7.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;c8&quot;,&quot;e6&quot;,&quot;d5&quot;]},&quot;si&quot;:&quot;È il cattivo alfiere francese.&quot;,&quot;aiuto&quot;:&quot;Quale diagonale chiude il pedone in e6?&quot;,&quot;id&quot;:&quot;sc68-2&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si muove sulle case chiare e i pedoni in e6 e d5 stanno su case chiare. È il problema che il Nero deve risolvere in quasi tutte le varianti.",
     "t": "Tocca il pezzo nero che soffre di più per la mossa del pedone in e6."
    },
    {
     "l": 2,
     "s": "Il pedone in e6",
     "tito": "Un’idea di Čigorin",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;rnbqkbnr/ppp2ppp/4p3/3p4/4P3/8/PPPPQPPP/RNB1KBNR w KQkq -&quot;,&quot;prima&quot;:&quot;e4d5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e6&quot;],&quot;per&quot;:{&quot;d8&quot;:&quot;La donna può riprendere, ma si espone presto.&quot;,&quot;e8&quot;:&quot;Il re è il motivo dell’inchiodatura, non il pezzo inchiodato.&quot;,&quot;g8&quot;:&quot;Il cavallo non è inchiodato. Può andare in f6 e preparare la ripresa.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;e2&quot;,&quot;e8&quot;,1]],&quot;g&quot;:[&quot;e6&quot;]},&quot;si&quot;:&quot;La donna in e2 guarda il re attraverso il pedone.&quot;,&quot;aiuto&quot;:&quot;Segui la colonna e, dalla donna bianca fino al re nero.&quot;,&quot;id&quot;:&quot;sc68-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo il cambio in d5 la donna in e2 vede il re lungo la colonna e. Il pedone e6 non può allontanarsi dalla colonna, quindi non può riprendere. Il Nero dovrà farlo con la donna o con un cavallo.",
     "t": "Contro la Francese il russo Michail Čigorin giocava spesso la donna in e2. Qui il Nero ha spinto lo stesso in d5 e il Bianco ha cambiato. Tocca il pezzo o il pedone nero che vorrebbe riprendere ma non può, perché è inchiodato."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La mossa del pedone in e6 prepara la spinta in d5.&quot;,1,&quot;Il pedone in d5 avrà un sostegno.&quot;],[&quot;Nella Francese il Nero attacca soprattutto sul lato di re.&quot;,0,&quot;Di solito cerca gioco sul lato di donna e contro d4.&quot;],[&quot;Il pedone in e6 protegge il punto f7 dagli attacchi lungo la diagonale di c4.&quot;,1,&quot;La diagonale da c4 a f7 è chiusa.&quot;],[&quot;Dopo la spinta bianca in e5 la base della catena è d4.&quot;,1,&quot;È il pedone che sostiene l’altro.&quot;]],&quot;id&quot;:&quot;sc68-4&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    },
    {
     "l": 1,
     "s": "10.&nbsp;Cd6#",
     "tito": "Chiuso dai propri pezzi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkbnr/p2b1p1p/1pn1p1p1/2p1P3/3pNP2/3P1N2/PPPBB1PP/R2QK2R b KQkq -&quot;,&quot;prima&quot;:&quot;g8e7&quot;,&quot;linea&quot;:[&quot;e4d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-5&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo salta in d6, dove lo difende il pedone in e5. L’alfiere in f8 non può prenderlo, perché il cavallo in e7 gli chiude la strada. È un matto affogato.",
     "t": "Una Francese in cui il Nero ha ritardato l’arrocco. Tocca al Bianco. Matto in una mossa.",
     "tag": "Lichess nR9IL"
    }
   ]
  }
 ],
 "p2": [
  {
   "es": [
    {
     "l": 1,
     "s": "d7, e6, f5, g4, h3",
     "tito": "Dove può andare l’alfiere?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkbnr/ppp2ppp/8/3p4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d7&quot;,&quot;e6&quot;,&quot;f5&quot;,&quot;g4&quot;,&quot;h3&quot;],&quot;si&quot;:&quot;Prima del cambio poteva raggiungere soltanto d7.&quot;,&quot;aiuto&quot;:&quot;Il pedone d non è più in d7 e il pedone e non è più in e6.&quot;,&quot;id&quot;:&quot;sc68-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo il cambio la diagonale da c8 a h3 è libera fino in fondo. In h3 il Bianco potrebbe però catturare l’alfiere.",
     "t": "Tocca tutte le case che l’alfiere in c8 può raggiungere con una mossa."
    },
    {
     "l": 2,
     "s": "11…&nbsp;Af3",
     "tito": "Il pedone da non prendere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2kr2nr/ppp2ppp/2nb4/3p4/3P1Nb1/2PB2P1/PPK2P1P/RNB4R w - -&quot;,&quot;prima&quot;:&quot;f4d5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g4f3&quot;],&quot;no&quot;:{&quot;c6d4&quot;:&quot;Uno scacco che riporta soltanto alla parità.&quot;},&quot;si&quot;:&quot;Un doppio attacco lungo la diagonale.&quot;,&quot;altro&quot;:&quot;Quale casa indebolita dal pedone in g3 permette un doppio attacco?&quot;,&quot;id&quot;:&quot;sc68-7&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere attacca insieme il cavallo in d5 e la torre in h1. Il Bianco può salvarne uno solo.",
     "t": "Invece di portare la torre in e1 il Bianco ha preso il pedone in d5. Punisci l’errore."
    },
    {
     "l": 1,
     "s": "5…&nbsp;Ag4",
     "tito": "Rompere la simmetria",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqkbnr/ppp2ppp/2n5/3p4/3P4/3B4/PPP2PPP/RNBQK1NR w KQkq -&quot;,&quot;prima&quot;:&quot;g1f3&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c8g4&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;g4&quot;,&quot;d1&quot;,1]]},&quot;si&quot;:&quot;Prima del cambio in d5 questo alfiere non poteva nemmeno uscire.&quot;,&quot;altro&quot;:&quot;Quale pezzo nero può mettersi sulla diagonale fra f3 e d1?&quot;,&quot;id&quot;:&quot;sc68-8&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere, libero dopo il cambio, inchioda il cavallo sulla donna. Poi il Nero può portare la donna in d7 e arroccare lungo. La posizione dei pedoni resta simmetrica, quella dei pezzi no.",
     "t": "I pedoni sono simmetrici e al Bianco resta soltanto il vantaggio del tratto. Il Nero vuole giocare per vincere e prepara l’arrocco lungo. Inchioda il cavallo in f3."
    },
    {
     "l": 1,
     "s": "18…&nbsp;Dxg2#",
     "tito": "L’alfiere che guarda da lontano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rr2k1/pb2bppp/2q2n2/2p2BB1/3p4/2P3N1/PP3PPP/R2Q1RK1 w - -&quot;,&quot;prima&quot;:&quot;f5c8&quot;,&quot;linea&quot;:[&quot;c6g2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-9&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura in g2 protetta dall’alfiere in b7, che sta alle sue spalle sulla stessa diagonale. Il re non ha case.",
     "t": "Una variante di cambio in cui l’alfiere nero ha trovato una diagonale lunga. Tocca al Nero. Matto in una mossa.",
     "tag": "Lichess rQquI"
    },
    {
     "l": 2,
     "s": "15.&nbsp;Ag5 Dxg5 16.&nbsp;Dxg5",
     "tito": "Una donna senza ritorno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/ppp2ppp/2nb4/3p4/3P2Pq/2N1B2P/PPPQ1P2/2K4R b kq -&quot;,&quot;prima&quot;:&quot;c6e7&quot;,&quot;linea&quot;:[&quot;e3g5&quot;,&quot;h4g5&quot;,&quot;d2g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-10&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere entra in g5 e attacca la donna, che non ha più case. Il Nero può soltanto cederla per l’alfiere.",
     "t": "La donna nera si è spinta fino in h4, e questa volta non c’è una via d’uscita. Tocca al Bianco. Guadagnala.",
     "tag": "Lichess N4ml3"
    },
    {
     "l": 2,
     "s": "13.&nbsp;Txe7+ Dxe7 14.&nbsp;Dxc6+ Dd7 15.&nbsp;Dxa8+",
     "tito": "Allontanare il difensore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qk2r/p3bppp/2p2n2/2Qp4/5P2/4R3/PPP3PP/RNB3K1 b kq -&quot;,&quot;prima&quot;:&quot;d8d7&quot;,&quot;linea&quot;:[&quot;e3e7&quot;,&quot;d7e7&quot;,&quot;c5c6&quot;,&quot;e7d7&quot;,&quot;c6a8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-11&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si sacrifica in e7 e attira la donna, che difendeva c6. La donna bianca entra in c6 con scacco e poi prende la torre in a8.",
     "t": "La colonna e è aperta e il re nero è ancora al centro. Tocca al Bianco.",
     "tag": "Lichess B0WVe"
    },
    {
     "l": 2,
     "s": "18…&nbsp;Dxc3+ 19.&nbsp;bxc3 Aa3#",
     "tito": "Arrocco lungo, attacco nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4rr1k/pp3pp1/3b1qb1/3p4/8/2PQ1PN1/PP1N2PP/2KR3R w - -&quot;,&quot;prima&quot;:&quot;d3d5&quot;,&quot;linea&quot;:[&quot;f6c3&quot;,&quot;b2c3&quot;,&quot;d6a3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-12&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si sacrifica in c3 e apre la strada all’altro alfiere, che dà matto in a3. L’alfiere in g6 controlla b1 e c2. È il matto di Boden del capitolo 21.",
     "t": "Il Bianco ha arroccato lungo. Tocca al Nero. Matto in due mosse.",
     "tag": "Lichess Vs10n"
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 2,
     "s": "8…&nbsp;Cf5",
     "tito": "Il terzo attaccante",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1kb1r/pp2nppp/1qn1p3/3pP3/3P4/5N2/PP2BPPP/RNBQK2R w KQkq -&quot;,&quot;prima&quot;:&quot;e1g1&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e7f5&quot;],&quot;si&quot;:&quot;Il Bianco non ha il tempo di aggiungere un difensore.&quot;,&quot;altro&quot;:&quot;Quale pezzo nero non partecipa ancora all’assedio?&quot;,&quot;id&quot;:&quot;sc68-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone d4 è attaccato da donna, cavallo in c6 e cavallo in f5. I difensori sono soltanto due, la donna e il cavallo in f3, e il pedone cade.",
     "t": "Il Bianco ha arroccato invece di portare un cavallo verso c2. Attacca d4 una terza volta."
    },
    {
     "l": 1,
     "s": "c2, d1, f3",
     "tito": "I tre difensori",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1b1kb1r/pp3ppp/1qn1p3/3pPn2/3P4/5N2/PPN1BPPP/R1BQK2R b KQkq -&quot;,&quot;sol&quot;:[&quot;c2&quot;,&quot;d1&quot;,&quot;f3&quot;],&quot;si&quot;:&quot;Se uno solo si allontana, il pedone cade.&quot;,&quot;aiuto&quot;:&quot;Cerca due cavalli e un pezzo sulla colonna d.&quot;,&quot;id&quot;:&quot;sc68-14&quot;}\"></div>",
     "nr": 1,
     "sv": "I due cavalli e la donna difendono d4. Gli attaccanti sono altrettanti, quindi il pedone è al sicuro.",
     "t": "Tocca i pezzi bianchi che difendono il pedone in d4."
    },
    {
     "l": 2,
     "s": "6…&nbsp;Dxb2",
     "tito": "I compiti della donna in b6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R w KQkq -&quot;,&quot;prima&quot;:&quot;c1e3&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b6b2&quot;],&quot;no&quot;:{&quot;c5d4&quot;:&quot;Il cambio è possibile, ma l’alfiere in e3 è lì proprio per difendere d4. C’è un pedone rimasto senza difesa.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;b2&quot;,&quot;a1&quot;,1],[&quot;b2&quot;,&quot;c3&quot;,1]]},&quot;si&quot;:&quot;Una donna, due bersagli. Il Bianco ne può difendere uno solo.&quot;,&quot;altro&quot;:&quot;Che cosa proteggeva l’alfiere quando era in c1?&quot;,&quot;id&quot;:&quot;sc68-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa b6 la donna vede il pedone d4 lungo la diagonale e il pedone b2 lungo la colonna. L’alfiere in c1 proteggeva b2 e non poteva muoversi senza lasciarlo. Dopo la cattura la donna attacca anche la torre in a1.",
     "t": "Il Bianco ha portato l’alfiere in e3 per difendere d4. Mostra qual era il suo altro compito."
    },
    {
     "l": 2,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Il pedone in e5 impedisce al cavallo nero di stare in f6.&quot;,1,&quot;Per questo il cavallo passa da e7 a f5.&quot;],[&quot;Il cavallo bianco va in a3 per raggiungere c2.&quot;,1,&quot;Da c2 difende d4.&quot;],[&quot;Dopo la spinta in e5 il Nero dovrebbe aspettare.&quot;,0,&quot;Deve attaccare subito la catena, altrimenti lo spazio del Bianco diventa un vantaggio stabile.&quot;],[&quot;Nimzowitsch voleva tenere a ogni costo il pedone in d4.&quot;,0,&quot;Era disposto a cederlo per bloccare e6 con i pezzi.&quot;]],&quot;id&quot;:&quot;sc68-16&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    },
    {
     "l": 1,
     "s": "13.&nbsp;Dxf7#",
     "tito": "Donna e cavallo contro f7",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qk2r/pp3ppp/b2bp3/2ppNn2/P2P2P1/2P2Q2/1PN2P1P/R1B1K2R b KQkq -&quot;,&quot;prima&quot;:&quot;f5h4&quot;,&quot;linea&quot;:[&quot;f3f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-17&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura in f7 protetta dal cavallo in e5. Il re è chiuso dalla donna e dall’alfiere neri.",
     "t": "Una variante di avanzata. Il re nero è ancora al centro. Tocca al Bianco. Matto in una mossa.",
     "tag": "Lichess FhsIj"
    },
    {
     "l": 2,
     "s": "18.&nbsp;Txc8+ Rd7 19.&nbsp;Cb6#",
     "tito": "L’alfiere rimasto a casa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2b1k2r/1p3ppp/p3p3/1q1pPnB1/Nb1P4/1P1Q1N2/P4PPP/2R3K1 b k -&quot;,&quot;prima&quot;:&quot;b5d3&quot;,&quot;linea&quot;:[&quot;c1c8&quot;,&quot;e8d7&quot;,&quot;a4b6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-18&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura l’alfiere in c8 con scacco. L’alfiere in g5 controlla d8 ed e7, quindi il re può andare solo in d7. Il cavallo dà matto in b6 e intanto protegge la torre.",
     "t": "Il cattivo alfiere non è mai uscito. Tocca al Bianco. Matto in due mosse.",
     "tag": "Lichess zMBaj"
    },
    {
     "l": 3,
     "s": "12.&nbsp;Cxf7 Dxf7 13.&nbsp;Ag6 Dxg6 14.&nbsp;Dxg6+",
     "tito": "Il pedone e6 non regge",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1kb1r/ppq2ppp/2n1p3/3pP1NQ/3n1P2/3B4/PP4PP/RNB2RK1 b kq -&quot;,&quot;prima&quot;:&quot;h7h6&quot;,&quot;linea&quot;:[&quot;g5f7&quot;,&quot;c7f7&quot;,&quot;d3g6&quot;,&quot;f7g6&quot;,&quot;h5g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo cattura in f7 e attacca la torre in h8. Se la donna riprende, l’alfiere entra in g6 e la inchioda al re. Il Bianco guadagna la donna per due pezzi leggeri.",
     "t": "La donna bianca in h5 guarda f7 e il re nero non ha arroccato. Trova il sacrificio che guadagna la donna.",
     "tag": "Lichess th74y"
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "7…&nbsp;cxb3",
     "tito": "Al passaggio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1kbnr/pp3ppp/1qn1p3/3pP3/2pP4/P1P2N2/1P3PPP/RNBQKB1R w KQkq -&quot;,&quot;prima&quot;:&quot;b2b4&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c4b3&quot;],&quot;si&quot;:&quot;La presa si può fare solo adesso.&quot;,&quot;altro&quot;:&quot;Il pedone bianco ha fatto due passi e si trova accanto a uno nero.&quot;,&quot;id&quot;:&quot;sc68-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone bianco è avanzato di due case e si trova accanto a quello in c4. Il Nero lo cattura come se si fosse fermato in b3.",
     "t": "Il Bianco ha spinto lo stesso in b4. Elimina subito quel pedone."
    },
    {
     "l": 1,
     "s": "b3",
     "tito": "La casa indebolita",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1b1kbnr/pp3ppp/1qn1p3/3pP3/2pP4/P1P2N2/1P3PPP/RNBQKB1R w KQkq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b3&quot;],&quot;si&quot;:&quot;Il Nero ci porterà un cavallo passando da a5.&quot;,&quot;aiuto&quot;:&quot;Un pedone in a2 controlla una sola casa.&quot;,&quot;id&quot;:&quot;sc68-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Quando il pedone era in a2 controllava b3. Dopo la mossa in a3 nessun pedone può più difenderla, e un cavallo nero può arrivarci da a5.",
     "t": "Tocca la casa del lato di donna che il pedone bianco, avanzando da a2 ad a3, ha smesso di controllare."
    },
    {
     "l": 2,
     "s": "7.&nbsp;b4",
     "tito": "Che cosa voleva il Bianco?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/P1P2N2/1P3PPP/RNBQKB1R b KQkq -&quot;,&quot;prima&quot;:&quot;c8d7&quot;,&quot;sol&quot;:[&quot;b2b4&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;a3&quot;,&quot;b4&quot;],[&quot;b4&quot;,&quot;c5&quot;,1]]},&quot;si&quot;:&quot;Il Bianco gioca anche sul lato del Nero.&quot;,&quot;altro&quot;:&quot;Quale pedone può avanzare ed essere sostenuto da quello in a3?&quot;,&quot;id&quot;:&quot;sc68-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il pedone in b4 il Bianco guadagna spazio sul lato di donna, libera b2 per l’alfiere e toglie alla donna nera il bersaglio della colonna b.",
     "t": "Il Bianco ha giocato il pedone in a3 e il Nero, con l’alfiere in d7, ha lasciato fare. Gioca la spinta che quel pedone preparava."
    },
    {
     "l": 3,
     "s": "15…&nbsp;Ab5+ 16.&nbsp;Dxb5+ Dxb5+ 17.&nbsp;Rd2 Txf1",
     "tito": "Uno scacco che sposta la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4k1nr/pp1b1ppp/4p3/3pP3/1Q1P4/Bq3N2/5PPP/RNr1KB1R w KQk -&quot;,&quot;prima&quot;:&quot;e1e2&quot;,&quot;linea&quot;:[&quot;d7b5&quot;,&quot;b4b5&quot;,&quot;b3b5&quot;,&quot;e2d2&quot;,&quot;c1f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-23&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere dà scacco in b5 e la donna bianca deve prenderlo. La donna nera riprende, ancora con scacco, e poi la torre cattura l’alfiere in f1.",
     "t": "In questa Francese il lato di donna è aperto e il re bianco è in e2. Tocca al Nero.",
     "tag": "Lichess cOCZI"
    },
    {
     "l": 3,
     "s": "19.&nbsp;Df2+ Rg8 20.&nbsp;Df7+ Rh8 21.&nbsp;Txc3",
     "tito": "Prima gli scacchi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn3k2/pp1b2p1/4p1Bp/3pP3/1b1P2P1/q1N1P3/P2Q3P/2R3K1 b - -&quot;,&quot;prima&quot;:&quot;b4c3&quot;,&quot;linea&quot;:[&quot;d2f2&quot;,&quot;f8g8&quot;,&quot;f2f7&quot;,&quot;g8h8&quot;,&quot;c1c3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-24&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco in f2 e poi in f7, dove chiude il re nell’angolo. Solo allora la torre prende in c3. Se la donna nera riprende, la donna bianca dà matto in f8.",
     "t": "L’alfiere in c3 è attaccato ma difeso. Tocca al Bianco. Prepara la cattura con due scacchi.",
     "tag": "Lichess 6YPHS"
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 1,
     "s": "d4",
     "tito": "Davanti all’isolato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bqk2r/pp2nppp/2n5/1Bbp4/8/1N3N2/PPP2PPP/R1BQ1RK1 b kq -&quot;,&quot;sol&quot;:[&quot;d4&quot;],&quot;si&quot;:&quot;È la casa di blocco.&quot;,&quot;aiuto&quot;:&quot;La casa di blocco è quella davanti al pedone.&quot;,&quot;id&quot;:&quot;sc68-25&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa d4 non può essere attaccata da nessun pedone nero. I due cavalli bianchi la controllano, e uno di loro ci si installerà.",
     "t": "Il pedone nero in d5 è isolato. Tocca la casa in cui il Bianco vorrà mettere un cavallo per bloccarlo."
    },
    {
     "l": 2,
     "s": "4.&nbsp;c3",
     "tito": "Il vantaggio del cavallo in d2",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -&quot;,&quot;prima&quot;:&quot;f8b4&quot;,&quot;sol&quot;:[&quot;c2c3&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;c3&quot;,&quot;b4&quot;,1],[&quot;c3&quot;,&quot;d4&quot;]]},&quot;si&quot;:&quot;L’alfiere deve ritirarsi. In cambio il Bianco controlla meno d5.&quot;,&quot;altro&quot;:&quot;Quale pedone può attaccare l’alfiere in b4 e sostenere d4?&quot;,&quot;id&quot;:&quot;sc68-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il cavallo in c3 l’alfiere in b4 lo inchioderebbe al re. Con il cavallo in d2, invece, il pedone c è libero. Scaccia l’alfiere con guadagno di tempo e sostiene d4.",
     "t": "Il Nero ha giocato l’alfiere in b4, come farebbe contro il cavallo in c3. Rispondi con la mossa di pedone che il cavallo in d2 rende possibile."
    },
    {
     "l": 2,
     "s": "11.&nbsp;Df3",
     "tito": "La mossa superficiale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1kb1r/pp3ppp/3qpn2/8/2BN4/8/PPP2PPP/R1BQ1RK1 b kq -&quot;,&quot;prima&quot;:&quot;b7b6&quot;,&quot;sol&quot;:[&quot;d1f3&quot;],&quot;si&quot;:&quot;La grande diagonale è rimasta aperta proprio contro la torre.&quot;,&quot;altro&quot;:&quot;Quale pezzo nero in fondo alla grande diagonale è rimasto senza difesa?&quot;,&quot;id&quot;:&quot;sc68-27&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna attacca la torre in a8 sulla diagonale. Se la torre va in b8, l’alfiere entra in f4 e attacca la donna e, dietro di lei, la torre.",
     "t": "Il Nero ha preparato il fianchetto troppo presto, invece di giocare il pedone in a6. Trova la mossa che lo punisce."
    },
    {
     "l": 1,
     "s": "19.&nbsp;Dxb5+ Dxb5 20.&nbsp;Cxb5",
     "tito": "Contare i difensori di b5",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/pp1b1pp1/1q2p2p/3pP3/3N1P2/3Q4/PP4PP/2R2RK1 b kq -&quot;,&quot;prima&quot;:&quot;d7b5&quot;,&quot;linea&quot;:[&quot;d3b5&quot;,&quot;b6b5&quot;,&quot;d4b5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-28&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in b5 è attaccato dalla donna e dal cavallo, ma lo difende soltanto la donna. Dopo i due cambi il Bianco ha un pezzo in più.",
     "t": "L’alfiere nero attacca la donna bianca. Tocca al Bianco. Guadagna un pezzo.",
     "tag": "Lichess Mu04r"
    },
    {
     "l": 2,
     "s": "15…&nbsp;Da5+ 16.&nbsp;Ad2 Dxb5 17.&nbsp;Dxb5 Axb5",
     "tito": "L’alfiere riprende per ultimo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qk2r/pp1b2pp/5b2/1B1pn3/8/6N1/PP3PPP/R1BQK2R w KQkq -&quot;,&quot;prima&quot;:&quot;d1d5&quot;,&quot;linea&quot;:[&quot;d8a5&quot;,&quot;c1d2&quot;,&quot;a5b5&quot;,&quot;d5b5&quot;,&quot;d7b5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in a5 attacca anche l’alfiere in b5. Il Bianco si copre, poi in b5 si cambiano tutti i pezzi e l’alfiere in d7 riprende per ultimo.",
     "t": "La donna bianca in d5 sembra dominare. Tocca al Nero. Guadagna un pezzo con uno scacco.",
     "tag": "Lichess ylU1s"
    },
    {
     "l": 2,
     "s": "16.&nbsp;Ad4 Dxd4 17.&nbsp;Cxd4",
     "tito": "Una donna ingorda",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/pp1n1pbp/1q2p1p1/3pP3/8/3BB3/PPN2PPP/R2QR1K1 b - -&quot;,&quot;prima&quot;:&quot;b6b2&quot;,&quot;linea&quot;:[&quot;e3d4&quot;,&quot;b2d4&quot;,&quot;c2d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-30&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in d4 attacca la donna in b2. Lei non ha case libere e deve cedersi per l’alfiere.",
     "t": "La donna nera ha preso un pedone in b2. Tocca al Bianco. Mostra che non può più uscire.",
     "tag": "Lichess HuBKN"
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "e6",
     "tito": "Il pedone arretrato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1b1k2r/pp4pp/1qnbpn2/3p4/3P4/3B1N2/PP2NPPP/R1BQ1RK1 w kq -&quot;,&quot;sol&quot;:[&quot;e6&quot;],&quot;si&quot;:&quot;Il Nero vorrebbe spingerlo in e5.&quot;,&quot;aiuto&quot;:&quot;Cerca un pedone che non può più essere difeso da un altro pedone.&quot;,&quot;id&quot;:&quot;sc68-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone e6 è rimasto indietro rispetto a d5 e la colonna e, davanti a lui, è aperta alle torri bianche.",
     "t": "Tocca il pedone nero arretrato."
    },
    {
     "l": 2,
     "s": "8.&nbsp;Cf3",
     "tito": "Perché in e2?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P4/2PB4/PP1NNPPP/R1BQK2R b KQkq -&quot;,&quot;prima&quot;:&quot;d8b6&quot;,&quot;sol&quot;:[&quot;d2f3&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;f3&quot;,&quot;d4&quot;],[&quot;e2&quot;,&quot;d4&quot;]],&quot;g&quot;:[&quot;d4&quot;]},&quot;si&quot;:&quot;Tutti e due i cavalli difendono d4, e l’alfiere in c1 ha di nuovo la strada libera.&quot;,&quot;altro&quot;:&quot;Quale casa è rimasta libera per il cavallo che ora è in d2?&quot;,&quot;id&quot;:&quot;sc68-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo di re è andato in e2 per lasciare f3 all’altro. Da e2 e da f3 i due cavalli difendono d4 insieme alla donna e al pedone c, e nessuno è di troppo.",
     "t": "Il Bianco ha portato il cavallo di re in e2, invece che nella sua casa naturale, f3. Ora la donna nera preme su d4. Gioca la mossa che spiega quella scelta."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La spinta in f6 attacca la punta della catena.&quot;,1,&quot;La punta è il pedone in e5.&quot;],[&quot;Con 3… Cf6 il Nero vuole impedire la spinta in e5.&quot;,0,&quot;Al contrario, la provoca.&quot;],[&quot;Se il Nero riesce a spingere in e5 il suo alfiere in c8 si libera.&quot;,1,&quot;La diagonale da c8 a h3 si riapre.&quot;],[&quot;Al Bianco conviene controllare la casa e5.&quot;,1,&quot;Così il pedone e6 resta arretrato.&quot;]],&quot;id&quot;:&quot;sc68-33&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    },
    {
     "l": 1,
     "s": "19.&nbsp;Dxg7#",
     "tito": "Il re fra le sue torri",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqrk1Q/1p1n2p1/2n1p3/p1ppPpN1/3P4/P1P5/1P2NPPP/1R2K2R b K -&quot;,&quot;prima&quot;:&quot;f8e7&quot;,&quot;linea&quot;:[&quot;h8g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-34&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna cattura in g7 con l’aiuto del cavallo in g5, che difende f7. La donna, la torre e il cavallo neri tolgono al re le altre case.",
     "t": "Una variante Tarrasch finita male per il Nero. Tocca al Bianco. Matto in una mossa.",
     "tag": "Lichess 57HxN"
    },
    {
     "l": 3,
     "s": "19.&nbsp;Dxe6+ fxe6 20.&nbsp;Axg6#",
     "tito": "Due diagonali che si incrociano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqk2r/1p1n1pbp/4p1p1/1P1pP3/pB1P1PQP/3B1N2/1P4P1/3K3R b kq -&quot;,&quot;prima&quot;:&quot;h7h5&quot;,&quot;linea&quot;:[&quot;g4e6&quot;,&quot;f7e6&quot;,&quot;d3g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-35&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si sacrifica in e6 e costringe il pedone f a prendere. L’alfiere entra in g6 e dà matto, mentre quello in b4 controlla e7 e f8. È un altro matto di Boden.",
     "t": "Il re nero non ha arroccato e i due alfieri bianchi guardano il suo campo. Tocca al Bianco. Matto in due mosse.",
     "tag": "Lichess pnNfB"
    },
    {
     "l": 3,
     "s": "17.&nbsp;Axh7+ Cxh7 18.&nbsp;Txg7+ Rxg7 19.&nbsp;Dg6+ Rh8 20.&nbsp;Cf7#",
     "tito": "Tre sacrifici in fila",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qrnk1/pp1n1ppp/2pb4/3pN3/3P1P2/2PB2RP/PPQB2P1/R5K1 b - -&quot;,&quot;prima&quot;:&quot;f7f6&quot;,&quot;linea&quot;:[&quot;d3h7&quot;,&quot;f8h7&quot;,&quot;g3g7&quot;,&quot;g8g7&quot;,&quot;c2g6&quot;,&quot;g7h8&quot;,&quot;e5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-36&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si sacrifica in h7, poi la torre in g7. La donna dà scacco in g6 e il cavallo conclude in f7, protetto dalla donna.",
     "t": "Il Nero ha spinto in f6 senza badare al suo re. Tocca al Bianco. Matto in quattro mosse.",
     "tag": "Lichess gSFFz"
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 3,
     "s": "9.&nbsp;h3 Dxg2 10.&nbsp;Th2",
     "tito": "La donna senza case",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1kb1r/ppp2ppp/2n1p3/5qB1/3P4/3B1N2/PPP2PPP/R2QK2R b KQkq -&quot;,&quot;prima&quot;:&quot;f5g4&quot;,&quot;linea&quot;:[&quot;h2h3&quot;,&quot;g4g2&quot;,&quot;h1h2&quot;],&quot;si&quot;:&quot;Le mosse di donna si pagano una alla volta.&quot;,&quot;altro&quot;:&quot;Comincia attaccando la donna con un pedone.&quot;,&quot;id&quot;:&quot;sc68-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca la donna. L’unica fuga è catturare in g2, ma la torre la attacca ancora e tutte le altre case sono controllate.",
     "t": "Il Nero ha ripreso in f6 con la donna e poi l’ha spostata altre due volte. Ora è in g4. Chiudila in trappola."
    },
    {
     "l": 1,
     "s": "Il pedone in d4",
     "tito": "Che cosa cede il Nero?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -&quot;,&quot;sol&quot;:[&quot;d4&quot;],&quot;per&quot;:{&quot;e6&quot;:&quot;Questo è il pedone nero, ed è ancora nel suo campo.&quot;,&quot;c2&quot;:&quot;Il pedone è ancora sulla sua casa di partenza.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;d4&quot;],&quot;r&quot;:[&quot;c5&quot;,&quot;e5&quot;]},&quot;si&quot;:&quot;Un pedone in quarta traversa contro uno in sesta. In cambio il Nero ha una posizione senza debolezze.&quot;,&quot;aiuto&quot;:&quot;Confronta i pedoni sulla colonna d e sulla colonna e.&quot;,&quot;id&quot;:&quot;sc68-38&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la cattura in e4 il Nero non ha più un pedone centrale in quinta traversa. Il Bianco conserva quello in d4, che toglie ai pezzi neri le case c5 ed e5 e gli dà più libertà di movimento.",
     "t": "Nella variante Rubinstein il Nero cede il centro. Tocca il pedone che ora assicura al Bianco più spazio."
    },
    {
     "l": 2,
     "s": "6…&nbsp;Cxf6",
     "tito": "Con quale pezzo riprendere?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqkb1r/pppn1ppp/4pn2/8/3PN3/5N2/PPP2PPP/R1BQKB1R w KQkq -&quot;,&quot;prima&quot;:&quot;e4f6&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d7f6&quot;],&quot;no&quot;:{&quot;g7f6&quot;:&quot;I pedoni si raddoppiano e il lato di re si indebolisce. Il cavallo in d7 non sarebbe servito.&quot;,&quot;d8f6&quot;:&quot;La donna si espone all’alfiere in g5 e perde tempo.&quot;},&quot;si&quot;:&quot;Pedoni sani e nessuna perdita di tempo.&quot;,&quot;altro&quot;:&quot;Perché il Nero ha sviluppato per primo il cavallo di donna?&quot;,&quot;id&quot;:&quot;sc68-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo era già in d7 proprio per questo. Riprende in f6 senza rovinare i pedoni e senza esporre la donna.",
     "t": "Il Bianco ha preso in f6 con scacco. Riprendi nel modo che giustifica la mossa precedente del cavallo in d7."
    },
    {
     "l": 1,
     "s": "17.&nbsp;Cf7#",
     "tito": "Affogato dietro i pedoni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qr1Qk/pppnb1pp/2b2n1N/8/3P4/3B4/PPPB1PPP/2KR3R b - -&quot;,&quot;prima&quot;:&quot;e8g8&quot;,&quot;linea&quot;:[&quot;h6f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco in f7. La torre in g8 e i pedoni in g7 e h7 chiudono il re nell’angolo.",
     "t": "Una variante Rubinstein. Il cavallo bianco è in h6. Tocca al Bianco. Matto in una mossa.",
     "tag": "Lichess yxGjx"
    },
    {
     "l": 2,
     "s": "12…&nbsp;Cxe5 13.&nbsp;dxe5 Dxd3",
     "tito": "Una colonna nascosta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1rbq1rk1/pppn1pbp/4p1p1/4N3/3P4/2PB4/PP3PPP/R1BQR1K1 w - -&quot;,&quot;prima&quot;:&quot;c1d2&quot;,&quot;linea&quot;:[&quot;d7e5&quot;,&quot;d4e5&quot;,&quot;d8d3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo cattura in e5 e apre la colonna d alla donna. Se il Bianco riprende con il pedone, l’alfiere in d3 è indifeso.",
     "t": "Il cavallo nero in d7 copre la sua donna. Tocca al Nero. Guadagna un pezzo.",
     "tag": "Lichess IzWnj"
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 1,
     "s": "17.&nbsp;Cf6#",
     "tito": "Se cattura il pedone e",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2qkn1r/pb2bp2/1pp1p3/3P1p1p/2B1N3/5NQ1/PPP2PPP/1K1RR3 b kq -&quot;,&quot;prima&quot;:&quot;e6d5&quot;,&quot;sol&quot;:[&quot;e4f6&quot;],&quot;si&quot;:&quot;Il matto che giustifica la mossa 16.&quot;,&quot;altro&quot;:&quot;Quale pezzo nero è inchiodato sulla colonna e?&quot;,&quot;id&quot;:&quot;sc68-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco in f6. L’alfiere in e7 non può catturarlo, perché è inchiodato dalla torre in e1, e il re non ha case.",
     "t": "Il Nero ha catturato in d5 con il pedone e. Matto in una mossa."
    },
    {
     "l": 2,
     "s": "17.&nbsp;dxe6",
     "tito": "Se cattura il cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2qkn1r/pb2bp2/1pp1p3/3P1p1p/2B1N3/5NQ1/PPP2PPP/1K1RR3 b kq -&quot;,&quot;prima&quot;:&quot;f5e4&quot;,&quot;sol&quot;:[&quot;d5e6&quot;],&quot;no&quot;:{&quot;d5c6&quot;:&quot;Vince anche questa, perché la torre attacca la donna, ma manca la seconda minaccia, quella di matto in f7.&quot;},&quot;si&quot;:&quot;Una minaccia alla donna e una al re.&quot;,&quot;altro&quot;:&quot;Cerca una cattura di pedone che apra la colonna d e punti a f7.&quot;,&quot;id&quot;:&quot;sc68-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone apre la colonna d. La torre attacca la donna in d8 e il pedone minaccia di dare matto in f7, sostenuto dall’alfiere in c4.",
     "t": "Questa volta il Nero ha preso il cavallo. Trova la mossa con due minacce."
    },
    {
     "l": 3,
     "s": "21.&nbsp;Cd6+ Axd6 22.&nbsp;Cxd7+, con matto alla mossa dopo",
     "tito": "Il colpo dopo l’altra difesa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqkr2/p2nbpQ1/1p2p3/1B1RNp1p/4N3/8/PPP2PPP/1K2R3 b q -&quot;,&quot;prima&quot;:&quot;e6d5&quot;,&quot;sol&quot;:[&quot;e4d6&quot;,&quot;e4f6&quot;],&quot;si&quot;:&quot;L’altro cavallo prenderà in d7 e il matto arriva in f8.&quot;,&quot;altro&quot;:&quot;L’alfiere in e7 chiude la colonna. Come si può allontanare con uno scacco?&quot;,&quot;id&quot;:&quot;sc68-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo si sacrifica in d6, oppure in f6, e allontana l’alfiere dalla colonna e. L’altro cavallo cattura in d7 e scopre lo scacco della torre. Qualunque cosa il Nero interponga, la donna dà matto in f8.",
     "t": "Alla mossa 18 il Nero poteva difendersi con l’alfiere in c8. Dopo un sacrificio di torre in d5 si arriva qui. Trova lo scacco che toglie l’alfiere dalla colonna e."
    },
    {
     "l": 2,
     "s": "Il re in e8",
     "tito": "Dove sbagliò il Nero?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r2qk2r/pb1nbp2/1pp1pp2/7p/2BPN3/5NQ1/PPP2PPP/1K1R3R b kq -&quot;,&quot;prima&quot;:&quot;d7f8&quot;,&quot;sol&quot;:[&quot;e8&quot;],&quot;per&quot;:{&quot;h8&quot;:&quot;La torre difende h5 e sta meglio di altri pezzi.&quot;,&quot;d8&quot;:&quot;La donna è poco attiva, ma non è il pezzo più in pericolo.&quot;,&quot;e7&quot;:&quot;L’alfiere copre la colonna e. È utile, anche se sarà presto inchiodato.&quot;,&quot;f8&quot;:&quot;Questo cavallo è il pezzo che ha occupato il rifugio.&quot;,&quot;h5&quot;:&quot;Il pedone è avanzato, ma lo difende la torre in h8.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;e8&quot;,&quot;f8&quot;],&quot;fr&quot;:[[&quot;h1&quot;,&quot;e1&quot;],[&quot;e1&quot;,&quot;e8&quot;,1]]},&quot;si&quot;:&quot;Un re al centro e tutti i pezzi bianchi pronti. L’attacco può cominciare.&quot;,&quot;aiuto&quot;:&quot;Chi avrebbe avuto bisogno della casa f8?&quot;,&quot;id&quot;:&quot;sc68-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in f8 occupa la casa che serviva al re. Con il centro ancora aperto a una rottura, il re doveva spostarsi o prepararsi ad arroccare. Il Bianco porta l’ultima torre in e1 e poi rompe in d5.",
     "t": "Alla quattordicesima mossa il Nero ha portato il cavallo in f8. Tocca il pezzo nero a cui questa mossa ha tolto l’ultimo rifugio sul lato di re."
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 2,
     "s": "5.&nbsp;f4",
     "tito": "Il pedone che manca",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -&quot;,&quot;prima&quot;:&quot;f6d7&quot;,&quot;sol&quot;:[&quot;f2f4&quot;],&quot;dopo&quot;:{&quot;g&quot;:[&quot;c3&quot;],&quot;fr&quot;:[[&quot;f4&quot;,&quot;e5&quot;]]},&quot;si&quot;:&quot;Si difende la punta invece della base.&quot;,&quot;altro&quot;:&quot;Da quale casa un pedone bianco può proteggere e5?&quot;,&quot;id&quot;:&quot;sc68-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Nelle altre varianti il pedone in c3 sostiene d4. Qui la casa è occupata dal cavallo, quindi il Bianco sostiene la punta della catena con f4 e difende d4 con i pezzi.",
     "t": "Il cavallo in c3 impedisce al pedone c di sostenere d4. Rinforza allora la punta della catena, il pedone in e5, con un altro <b>pedone</b>."
    },
    {
     "l": 2,
     "s": "a) V · b) V · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Dopo gli arrocchi opposti il Nero avanza i pedoni a e b.&quot;,1,&quot;Vuole aprire linee contro il re in c1.&quot;],[&quot;La spinta bianca in f5 mira a rompere la struttura nera.&quot;,1,&quot;Attacca e6, il pedone che sostiene d5.&quot;],[&quot;Il cavallo in c3 rende impossibile l’attacco a d5.&quot;,0,&quot;Al contrario, il cavallo in c3 attacca proprio d5.&quot;],[&quot;Il Bianco può usare la torre in h1 passando dalla terza traversa.&quot;,1,&quot;Per esempio da h3 a g3.&quot;]],&quot;id&quot;:&quot;sc68-47&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    },
    {
     "l": 1,
     "s": "16…&nbsp;De3#",
     "tito": "Il pedone d4 aiuta la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/p2n1ppp/4p3/1p1pP3/3p1P2/2q5/PN1N1KPP/R2Q1B1R w - -&quot;,&quot;prima&quot;:&quot;d1c1&quot;,&quot;linea&quot;:[&quot;c3e3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-48&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna entra in e3, protetta dal pedone in d4. Controlla le case intorno al re, che non può muoversi.",
     "t": "Nella variante Steinitz il centro bianco è crollato. Tocca al Nero. Matto in una mossa.",
     "tag": "Lichess dj5g8"
    },
    {
     "l": 2,
     "s": "18.&nbsp;Dg8+ Txg8 19.&nbsp;Cf7#",
     "tito": "Il matto più famoso",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/pp1n2pp/1q5N/3QPp2/8/2p5/PPP2PPP/1R3RK1 b - -&quot;,&quot;prima&quot;:&quot;g8h8&quot;,&quot;linea&quot;:[&quot;d5g8&quot;,&quot;f8g8&quot;,&quot;h6f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-49&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si sacrifica in g8 e costringe la torre a chiudere il proprio re. Il cavallo dà matto in f7. È il matto affogato del capitolo 2.",
     "t": "Il cavallo bianco è già in h6. Tocca al Bianco. Matto in due mosse.",
     "tag": "Lichess mlsCO"
    },
    {
     "l": 3,
     "s": "20.&nbsp;Th8+ Re7 21.&nbsp;Dxg7+ Rd8 22.&nbsp;Cxe6#",
     "tito": "Una torre inchiodata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2b1rk2/1p1n1pp1/1qn1p3/1rbpP1Q1/p2N1P2/P3B2R/1PP3PP/R6K b - -&quot;,&quot;prima&quot;:&quot;f7f6&quot;,&quot;linea&quot;:[&quot;h3h8&quot;,&quot;f8e7&quot;,&quot;g5g7&quot;,&quot;e7d8&quot;,&quot;d4e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-50&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre dà scacco in h8 e il re scappa verso il centro. La donna lo spinge in d8 e il cavallo cattura in e6 con matto. La torre in e8 non può riprendere, perché è inchiodata.",
     "t": "L’attacco sul lato di re del Bianco è arrivato prima. Matto in tre mosse.",
     "tag": "Lichess otPI0"
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 2,
     "s": "10…&nbsp;Dc3+",
     "tito": "Perché non riprendere?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnb1k1r1/ppq1np1Q/4p3/3pP3/3p4/P1P5/2P2PPP/R1B1KBNR w KQq -&quot;,&quot;prima&quot;:&quot;c3d4&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c7c3&quot;],&quot;si&quot;:&quot;Il pedone in c3 serviva a chiudere la porta.&quot;,&quot;altro&quot;:&quot;Quale casa si è liberata sulla colonna c?&quot;,&quot;id&quot;:&quot;sc68-51&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna entra in c3 con scacco e attacca anche la torre in a1 e il pedone d4. Il re deve muoversi e il Nero guadagna molto materiale.",
     "t": "Il Bianco ha ripreso in d4 con il pedone, invece di giocare il cavallo in e2. Trova la risposta."
    },
    {
     "l": 1,
     "s": "g7",
     "tito": "Il difensore scomparso",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqk2r/pp2nppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR w KQkq -&quot;,&quot;sol&quot;:[&quot;g7&quot;],&quot;si&quot;:&quot;È il motivo della sortita di donna.&quot;,&quot;aiuto&quot;:&quot;La donna in g4 percorre la colonna g.&quot;,&quot;id&quot;:&quot;sc68-52&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in f8 proteggeva g7. Dopo il cambio in c3 nessun pezzo nero lo sostituisce, e la donna in g4 attacca il pedone.",
     "t": "Il Nero ha ceduto l’alfiere camposcuro. Tocca il pedone nero che la donna bianca andrà ad attaccare da g4."
    },
    {
     "l": 1,
     "s": "L’alfiere in c1",
     "tito": "Che cosa ha dato il Nero?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;rnbqk2r/pp2nppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR w KQkq -&quot;,&quot;sol&quot;:[&quot;c1&quot;],&quot;per&quot;:{&quot;f1&quot;:&quot;Questo alfiere si muove sulle case chiare, come quello nero in c8.&quot;,&quot;c8&quot;:&quot;Questo è un pezzo nero.&quot;,&quot;d1&quot;:&quot;La donna si muove su case di ogni colore, e quella nera è ancora in gioco.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;d6&quot;,&quot;f8&quot;,&quot;g7&quot;],&quot;fr&quot;:[[&quot;a3&quot;,&quot;f8&quot;,1]]},&quot;si&quot;:&quot;L’alfiere camposcuro bianco è rimasto padrone delle case scure. Un cambio con vantaggi per tutti e due.&quot;,&quot;aiuto&quot;:&quot;Di che colore erano le case dell’alfiere nero che si è cambiato?&quot;,&quot;id&quot;:&quot;sc68-53&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha ceduto l’alfiere camposcuro. Le case scure, come d6 e f6, restano meno protette, e per questo il Bianco vorrà portare l’alfiere sulla diagonale che da a3 arriva a f8.",
     "t": "Con il cambio in c3 il Nero ha rovinato i pedoni bianchi, ma ha dato un alfiere. Tocca il pezzo bianco che adesso non ha più un avversario sulle case del suo colore."
    },
    {
     "l": 2,
     "s": "11…&nbsp;Dc3+ 12.&nbsp;Ad2 Dxd4",
     "tito": "Uno scacco di passaggio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn2k2r/ppqbnppp/4p3/3pP3/1P1p1P2/P4N2/2P3PP/R1BQKB1R w KQkq -&quot;,&quot;prima&quot;:&quot;f3d4&quot;,&quot;linea&quot;:[&quot;c7c3&quot;,&quot;c1d2&quot;,&quot;c3d4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-54&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in c3 costringe il Bianco a coprirsi con l’alfiere. La donna cattura allora il cavallo in d4, che ha perso la protezione della sua donna.",
     "t": "Il pedone c è sparito e la casa c3 è libera. Tocca al Nero. Guadagna un pezzo.",
     "tag": "Lichess 7iCWT"
    },
    {
     "l": 2,
     "s": "16.&nbsp;Dh7+ Rf8 17.&nbsp;Dh8+ Re7 18.&nbsp;Axg5+",
     "tito": "Il re esce, la donna resta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bq2k1/1pp2rp1/p1n1p3/b2pP1pQ/8/2PB4/PP3P1P/R1B2RK1 b - -&quot;,&quot;prima&quot;:&quot;c6e5&quot;,&quot;linea&quot;:[&quot;h5h7&quot;,&quot;g8f8&quot;,&quot;h7h8&quot;,&quot;f8e7&quot;,&quot;c1g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-55&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà due scacchi e attira il re in e7. Lo scacco dell’alfiere in g5 colpisce il re e, dietro di lui, la donna in d8.",
     "t": "Le case scure intorno al re nero sono senza difesa. Tocca al Bianco.",
     "tag": "Lichess DpZ93"
    },
    {
     "l": 2,
     "s": "18.&nbsp;Cg5+ Dxg5 19.&nbsp;Axg5",
     "tito": "Un pedone inchiodato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b5/pp1q1ppk/1bn4p/7Q/5B2/5N1P/PPP2PP1/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;d7f5&quot;,&quot;linea&quot;:[&quot;f3g5&quot;,&quot;f5g5&quot;,&quot;f4g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-56&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco in g5. Il pedone in h6 è inchiodato dalla donna in h5 e non può prenderlo. La donna nera deve sacrificarsi.",
     "t": "Le due donne si guardano. Tocca al Bianco. Guadagna la donna.",
     "tag": "Lichess EV0Sz"
    },
    {
     "l": 2,
     "s": "17.&nbsp;Ta1 Db2 18.&nbsp;Tfb1",
     "tito": "Il pedone a costa caro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/p3nppp/4p3/3pP3/2p2P2/5N2/q1PQB1PP/3R1RK1 b - -&quot;,&quot;prima&quot;:&quot;c8d7&quot;,&quot;linea&quot;:[&quot;d1a1&quot;,&quot;a2b2&quot;,&quot;f1b1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-57&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre va in a1 e attacca la donna. Lei può spostarsi solo in b2, e l’altra torre la attacca di nuovo da b1. È chiusa.",
     "t": "La donna nera ha preso il pedone in a2. Tocca al Bianco. Intrappolala con le torri.",
     "tag": "Lichess jLsSX"
    }
   ]
  }
 ],
 "p11": [
  {
   "es": [
    {
     "l": 2,
     "s": "9…&nbsp;d4",
     "tito": "Il pedone avvelenato in c5",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqk3/pp3p1p/4pnr1/b1pp4/3PP3/P1N1Q3/1PP2PPP/R1B1KBNR w KQq -&quot;,&quot;prima&quot;:&quot;d4c5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d5d4&quot;],&quot;si&quot;:&quot;Anche per questo l’inchiodatura in a5 andava mantenuta.&quot;,&quot;altro&quot;:&quot;Un pedone nero può attaccare due pezzi con un solo passo.&quot;,&quot;id&quot;:&quot;sc68-58&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca insieme la donna in e3 e il cavallo in c3, che è inchiodato al re. Il Bianco perde un pezzo.",
     "t": "Il Bianco ha preso in c5. Trova la forchetta di pedone."
    },
    {
     "l": 1,
     "s": "g4, g7, h6, e3",
     "tito": "Contare i tempi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqk3/ppp2p1p/4pnr1/3p4/1b1PP3/2N1Q3/PPP2PPP/R1B1KBNR b KQq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g4&quot;,&quot;g7&quot;,&quot;h6&quot;,&quot;e3&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;d1&quot;,&quot;g4&quot;],[&quot;g4&quot;,&quot;g7&quot;],[&quot;g7&quot;,&quot;h6&quot;],[&quot;h6&quot;,&quot;e3&quot;]]},&quot;si&quot;:&quot;Quattro mosse per un pedone non sono un buon affare.&quot;,&quot;aiuto&quot;:&quot;Le mosse sono quelle della scacchiera del paragrafo. La prima casa è sulla colonna g, l’ultima è quella della donna.&quot;,&quot;id&quot;:&quot;sc68-59&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna ha mosso quattro volte. Nello stesso tempo il Nero ha sviluppato alfiere, cavallo e torre. In cambio il Bianco ha solo un pedone.",
     "t": "Il Bianco ha mosso la donna già alla quarta mossa, ha preso il pedone g7 e poi ha dovuto spostarla altre due volte. Tocca tutte le case in cui la donna si è fermata, dalla prima uscita fino a quella in cui si trova ora."
    },
    {
     "l": 2,
     "s": "6…&nbsp;Ch6",
     "tito": "Difendersi attaccando",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnb1k1nr/ppp2ppp/4p3/8/1b1qp1Q1/2N5/PPPB1PPP/R3KBNR w KQkq -&quot;,&quot;prima&quot;:&quot;g1f3&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g8h6&quot;],&quot;no&quot;:{&quot;g8f6&quot;:&quot;Anche da qui il cavallo attacca la donna, ma il Bianco può prendere in g7 e colpire la torre.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;h6&quot;,&quot;g4&quot;,1],[&quot;f3&quot;,&quot;d4&quot;,1]]},&quot;si&quot;:&quot;Una donna per una donna.&quot;,&quot;altro&quot;:&quot;Da quale casa un cavallo nero attacca g4, senza lasciare g7?&quot;,&quot;id&quot;:&quot;sc68-60&quot;}\"></div>",
     "nr": 1,
     "sv": "Le due donne sono attaccate da un cavallo. Se il Bianco prende in d4, il Nero prende in g4.",
     "t": "Il cavallo in f3 attacca la donna nera. Rispondi con una mossa di sviluppo che attacca la donna bianca."
    },
    {
     "l": 2,
     "s": "9.&nbsp;Ag5 Dg6 10.&nbsp;Axg6",
     "tito": "Una donna in trappola",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb1k2r/ppp2ppp/4pq2/3p4/3Pn1Q1/P1PBB3/2P2PPP/R3K1NR b KQkq -&quot;,&quot;prima&quot;:&quot;e4c3&quot;,&quot;linea&quot;:[&quot;e3g5&quot;,&quot;f6g6&quot;,&quot;d3g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-61&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in g5 attacca la donna. L’unica casa che le resta è g6, dove la cattura l’altro alfiere.",
     "t": "La donna nera si è sviluppata in f6. Tocca al Bianco. Guadagnala.",
     "tag": "Lichess XbVvl"
    },
    {
     "l": 2,
     "s": "13.&nbsp;Tf1 De3 14.&nbsp;Txf6",
     "tito": "La colonna f",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k2r/ppp2p2/2q1pn1p/6p1/1b1P4/2N2PB1/PPP1N2P/R2QK2R b KQkq -&quot;,&quot;prima&quot;:&quot;c6f3&quot;,&quot;linea&quot;:[&quot;h1f1&quot;,&quot;f3e3&quot;,&quot;f1f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-62&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in f1 attacca la donna, che era l’unica difesa del cavallo in f6. Quando la donna si sposta, la torre cattura il cavallo.",
     "t": "La donna nera è entrata in f3. Tocca al Bianco. Guadagna un pezzo.",
     "tag": "Lichess w1NKu"
    },
    {
     "l": 3,
     "s": "14.&nbsp;Dd8+ Rxd8 15.&nbsp;Af6+ Re8 16.&nbsp;Td8#",
     "tito": "Come a teatro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb1k3/ppp2p1p/2q1p1r1/3n4/1b1Bp2Q/2N5/PPP1NPPP/3RKB1R b Kq -&quot;,&quot;prima&quot;:&quot;d5c3&quot;,&quot;linea&quot;:[&quot;h4d8&quot;,&quot;e8d8&quot;,&quot;d4f6&quot;,&quot;d8e8&quot;,&quot;d1d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-63&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si sacrifica in d8 e attira il re. L’alfiere si sposta in f6 e scopre la torre, un doppio scacco. Il re torna in e8 e la torre dà matto in d8. È il matto dell’Opera del capitolo 10, preparato da un sacrificio di donna.",
     "t": "In una Winawer il re nero è rimasto in e8. Tocca al Bianco. Matto in tre mosse.",
     "tag": "Lichess nmzH7"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc68.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Dodici posizioni nate dalla difesa Francese. Le prime due vengono da partite di torneo riportate da Kasparov, le altre da partite giocate su Lichess.",
    "es": [
     {
      "l": 3,
      "s": "27.&nbsp;Txh7+ Rxh7 28.&nbsp;Dxg6+ Rh8 29.&nbsp;Dh7#",
      "tito": "Kudrin–Chow, Chicago 1989",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1r1k/1b1R3p/pp2Q1p1/8/1P3q2/2P2P1P/P1B3P1/4R2K b - -&quot;,&quot;prima&quot;:&quot;b7c8&quot;,&quot;linea&quot;:[&quot;d7h7&quot;,&quot;h8h7&quot;,&quot;e6g6&quot;,&quot;h7h8&quot;,&quot;g6h7&quot;],&quot;si&quot;:&quot;L’alfiere in c2 ha aspettato tutta la partita.&quot;,&quot;altro&quot;:&quot;Quale diagonale porta dall’alfiere in c2 al re nero?&quot;,&quot;id&quot;:&quot;sc68-64&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre si sacrifica in h7 e porta il re allo scoperto. La donna cattura in g6 protetta dall’alfiere in c2, poi dà matto in h7.",
      "t": "Variante Tarrasch con la donna in d5. L’alfiere nero, uscito finalmente da b7, attacca la donna. Tocca al Bianco. Matto in tre mosse.",
      "tag": "Partita di torneo"
     },
     {
      "l": 2,
      "s": "16.&nbsp;Axh6",
      "tito": "Rogers–Seberry, Sydney 1986",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1br2k1/ppq1bpp1/4pn1p/4N3/8/3B4/PPP1QPPP/2BRR1K1 b - -&quot;,&quot;prima&quot;:&quot;b7b6&quot;,&quot;sol&quot;:[&quot;c1h6&quot;],&quot;si&quot;:&quot;Il Bianco vinse in ventiquattro mosse.&quot;,&quot;altro&quot;:&quot;Quale pedone vicino al re nero è attaccato da un pezzo bianco?&quot;,&quot;id&quot;:&quot;sc68-65&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere cattura in h6. Se il pedone g riprende, la donna passa in f3 e poi in g3 con scacco. Attacca così la torre in a8 e il re, e il Nero non può parare tutto.",
      "t": "Variante Rubinstein. Il Nero ha appena preparato il fianchetto. Trova il sacrificio che apre l’arrocco.",
      "tag": "Partita di torneo"
     },
     {
      "l": 1,
      "s": "18…&nbsp;De1+ 19.&nbsp;Txe1 Txe1#",
      "tito": "La colonna e decide",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/pp2qpp1/2p4p/3p1Q2/3P2n1/2N5/PPP2PPP/R5K1 w - -&quot;,&quot;prima&quot;:&quot;h2h3&quot;,&quot;linea&quot;:[&quot;e7e1&quot;,&quot;a1e1&quot;,&quot;e8e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-66&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna si sacrifica in e1 e attira la torre. L’altra torre riprende ed è matto del corridoio.",
      "t": "Una variante di cambio. Tocca al Nero. Matto in due mosse.",
      "tag": "Lichess ut8e0"
     },
     {
      "l": 1,
      "s": "13…&nbsp;Dxf2+ 14.&nbsp;Rh1 Df1+ 15.&nbsp;Dxf1 Txf1#",
      "tito": "Tre passi verso f1",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn2nrk1/pp3qpp/2pbR3/3p1B2/3P4/2N5/PPP2PPP/R1BQ2K1 w - -&quot;,&quot;prima&quot;:&quot;f5h3&quot;,&quot;linea&quot;:[&quot;f7f2&quot;,&quot;g1h1&quot;,&quot;f2f1&quot;,&quot;d1f1&quot;,&quot;f8f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-67&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna cattura in f2 e poi dà scacco in f1, sostenuta dalla torre. Il Bianco riprende e la torre dà matto.",
      "t": "La donna e la torre nere sono sulla stessa colonna. Tocca al Nero. Matto in tre mosse.",
      "tag": "Lichess 1YBU1"
     },
     {
      "l": 1,
      "s": "17…&nbsp;Ca2#",
      "tito": "Affogato in prima traversa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r4r/pp1k1pp1/4p2p/3pP3/1n1N1P2/2N5/1PPQ2PP/q1KR3R w - -&quot;,&quot;prima&quot;:&quot;c3b1&quot;,&quot;linea&quot;:[&quot;b4a2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-68&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo dà scacco in a2. Il re in c1 è chiuso dai suoi pezzi e la donna nera in a1 inchioda il cavallo in b1.",
      "t": "La donna nera è già in a1. Matto in una mossa.",
      "tag": "Lichess FViTI"
     },
     {
      "l": 2,
      "s": "18.&nbsp;Ad5+ Ae6 19.&nbsp;Axe6#",
      "tito": "Due alfieri e un angolo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b3kr/ppp1bp1p/2n4B/7p/4B3/2PR4/P1P2PPP/5RK1 b - -&quot;,&quot;prima&quot;:&quot;f7f5&quot;,&quot;linea&quot;:[&quot;e4d5&quot;,&quot;c8e6&quot;,&quot;d5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-69&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere dà scacco in d5 e poi cattura quello che si interpone in e6. L’altro alfiere in h6 toglie al re f8 e g7.",
      "t": "Il re nero è rimasto in g8 con la torre in h8. Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess bjaZu"
     },
     {
      "l": 2,
      "s": "19…&nbsp;Cf3+ 20.&nbsp;Rh1 Th8+ 21.&nbsp;Ah2 Txh2#",
      "tito": "Un matto arabo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k3r1/1b1p4/p2qp3/1p6/3nPB2/2NB4/1PP2PP1/R4RK1 w - -&quot;,&quot;prima&quot;:&quot;f4d6&quot;,&quot;linea&quot;:[&quot;d4f3&quot;,&quot;g1h1&quot;,&quot;g8h8&quot;,&quot;d6h2&quot;,&quot;h8h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-70&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo dà scacco in f3. Il pedone g2 non può prenderlo, perché è inchiodato dalla torre in g8. La torre passa in h8 e poi cattura in h2 con matto.",
      "t": "Tocca al Nero. Matto in tre mosse.",
      "tag": "Lichess DX7CF"
     },
     {
      "l": 2,
      "s": "18.&nbsp;Dxh7+ Rxh7 19.&nbsp;Th3+ Ah4 20.&nbsp;Txh4+ Dh5 21.&nbsp;Txh5#",
      "tito": "La colonna h",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn2qr1k/1bppbnpp/pp6/5P1Q/2B1PB2/2N2R2/PPP3PP/R5K1 b - -&quot;,&quot;prima&quot;:&quot;f7d6&quot;,&quot;linea&quot;:[&quot;h5h7&quot;,&quot;h8h7&quot;,&quot;f3h3&quot;,&quot;e7h4&quot;,&quot;h3h4&quot;,&quot;e8h5&quot;,&quot;h4h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-71&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna si sacrifica in h7 e la torre entra dalla terza traversa. Il Nero può soltanto interporre due pezzi, uno alla volta.",
      "t": "Il re nero è chiuso nell’angolo. Tocca al Bianco. Matto in quattro mosse.",
      "tag": "Lichess JWD21"
     },
     {
      "l": 3,
      "s": "18.&nbsp;Cxf6+ gxf6 19.&nbsp;Dg4+ Rh8 20.&nbsp;Cxf7#",
      "tito": "I due cavalli",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3r1k1/1p3ppp/pqn2b2/3NN3/P2p4/8/1PP2PPP/R2QR1K1 b - -&quot;,&quot;prima&quot;:&quot;b6b2&quot;,&quot;linea&quot;:[&quot;d5f6&quot;,&quot;g7f6&quot;,&quot;d1g4&quot;,&quot;g8h8&quot;,&quot;e5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-72&quot;}\"></div>",
      "nr": 1,
      "sv": "Il primo cavallo cattura in f6 con scacco e apre la colonna g. La donna dà scacco in g4 e il secondo cavallo dà matto in f7.",
      "t": "I cavalli bianchi sono al centro. Matto in tre mosse.",
      "tag": "Lichess BsQA3"
     },
     {
      "l": 3,
      "s": "12.&nbsp;Cxf7 Rxf7 13.&nbsp;Dh5+",
      "tito": "Il re attirato in f7",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qk2r/pbpnbppp/1p2pN2/4N1B1/3P4/3B4/PPP3PP/R2Q1RK1 b kq -&quot;,&quot;prima&quot;:&quot;g7f6&quot;,&quot;linea&quot;:[&quot;e5f7&quot;,&quot;e8f7&quot;,&quot;d1h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-73&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo attacca la donna e la torre, quindi va preso. Lo scacco in h5 trova il re scoperto. Se il pedone g lo para, l’alfiere cattura in g6.",
      "t": "Una variante Rubinstein. Il Nero ha spinto in f6 per scacciare il cavallo e l’alfiere. Tocca al Bianco.",
      "tag": "Lichess 6F41S"
     },
     {
      "l": 3,
      "s": "15.&nbsp;Axh7+ Rxh7 16.&nbsp;Dh5+ Rg8 17.&nbsp;Cxf7 Axf7 18.&nbsp;Dxf7+",
      "tito": "Il sacrificio più classico",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bq2k1/ppp2ppp/8/n3N3/1b1P4/2NBr2P/PP4P1/R2Q1RK1 b - -&quot;,&quot;prima&quot;:&quot;c8e6&quot;,&quot;linea&quot;:[&quot;d3h7&quot;,&quot;g8h7&quot;,&quot;d1h5&quot;,&quot;h7g8&quot;,&quot;e5f7&quot;,&quot;e6f7&quot;,&quot;h5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-74&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere si sacrifica in h7 e la donna entra in h5. Il cavallo cattura in f7 e il Bianco riprende un pezzo con un attacco molto forte.",
      "t": "Il re nero ha soltanto tre pedoni a difenderlo. Tocca al Bianco. Calcola fino alla quarta mossa.",
      "tag": "Lichess 8C1l0"
     },
     {
      "l": 3,
      "s": "20.&nbsp;Cxf7+ Txf7 21.&nbsp;Cg6+ Rxh7 22.&nbsp;Cf8+ Rg8 23.&nbsp;Dh7+ Rxf8 24.&nbsp;Dh8#",
      "tito": "Un cavallo in giro per l’arrocco",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r1k/3nbppB/b3p2p/qp1pP1N1/2nP1N1P/P7/2Q2PP1/R1B2K1R b - -&quot;,&quot;prima&quot;:&quot;b5b4&quot;,&quot;linea&quot;:[&quot;g5f7&quot;,&quot;f8f7&quot;,&quot;f4g6&quot;,&quot;h8h7&quot;,&quot;g6f8&quot;,&quot;h7g8&quot;,&quot;c2h7&quot;,&quot;g8f8&quot;,&quot;h7h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc68-75&quot;}\"></div>",
      "nr": 1,
      "sv": "Il primo cavallo si sacrifica in f7. Il secondo dà scacco in g6 e poi in f8, scoprendo la batteria della donna. Il matto arriva in h8.",
      "t": "Il pedone in h7 è bianco e il re nero gli sta accanto. Matto in cinque mosse.",
      "tag": "Lichess dzLfv"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: colpi dalla Francese",
  "gruppi": [
   {
    "istr": "Venti problemi, dal più facile al più difficile, tutti nati dalla difesa Francese. A volte attacca il Bianco sul lato di re, a volte il Nero sfrutta una linea aperta.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/ppq2ppp/2nbp3/3p4/3P2P1/P1PQBN2/1PB2PP1/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;b7b6&quot;,&quot;linea&quot;:[&quot;d3h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna cattura in h7 sostenuta dall’alfiere in c2.&quot;,&quot;id&quot;:&quot;li-4Zi1R&quot;,&quot;tit&quot;:&quot;Lichess 4Zi1R · difficoltà 399&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1qr1Qk/pp4pp/2p2p1N/8/1b1P4/2N1P3/PP4PP/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;e8g8&quot;,&quot;linea&quot;:[&quot;h6f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo dà un matto affogato in f7.&quot;,&quot;id&quot;:&quot;li-mGxQC&quot;,&quot;tit&quot;:&quot;Lichess mGxQC · difficoltà 689&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkbnr/pp3ppp/2n5/8/3P4/5B2/P1P2PPP/RNBQK2R b KQkq -&quot;,&quot;prima&quot;:&quot;d8d4&quot;,&quot;linea&quot;:[&quot;f3c6&quot;,&quot;b7c6&quot;,&quot;d1d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Prima l’alfiere si cambia con scacco, poi la donna cattura quella nera rimasta indifesa.&quot;,&quot;id&quot;:&quot;li-A2cj0&quot;,&quot;tit&quot;:&quot;Lichess A2cj0 · difficoltà 745&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1b1r/4nR1p/b3k2p/p2pPB1Q/1ppP4/2P5/PP4PP/RN4K1 b - -&quot;,&quot;prima&quot;:&quot;e7f5&quot;,&quot;linea&quot;:[&quot;h5f5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna prende in f5 protetta dalla torre in f7.&quot;,&quot;id&quot;:&quot;li-gCybY&quot;,&quot;tit&quot;:&quot;Lichess gCybY · difficoltà 813&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qr2k/pp1n1Qp1/2pbN2p/3p1n2/3P4/2N4P/PPP2PP1/R1B1R1K1 w - -&quot;,&quot;prima&quot;:&quot;e6d8&quot;,&quot;linea&quot;:[&quot;e8e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre entra in e1 e l’alfiere in d6 controlla h2.&quot;,&quot;id&quot;:&quot;li-LLCWz&quot;,&quot;tit&quot;:&quot;Lichess LLCWz · difficoltà 853&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qk1Q1/p1pp1p2/1p2pBr1/4Pn2/8/8/PPPN1P1P/2K3RR b q -&quot;,&quot;prima&quot;:&quot;g6g8&quot;,&quot;linea&quot;:[&quot;g1g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre prende in g8 e l’alfiere in f6 controlla d8 ed e7.&quot;,&quot;id&quot;:&quot;li-5amZY&quot;,&quot;tit&quot;:&quot;Lichess 5amZY · difficoltà 886&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;N1bk3r/pp1n1ppp/4p3/3pP3/P2p1P2/2q5/2PK2PP/R2Q1B1R w - -&quot;,&quot;prima&quot;:&quot;d2e2&quot;,&quot;linea&quot;:[&quot;c3e3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna entra in e3 protetta dal pedone in d4.&quot;,&quot;id&quot;:&quot;li-WzDah&quot;,&quot;tit&quot;:&quot;Lichess WzDah · difficoltà 894&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2r1k/2q3p1/3b1n1p/p1nB1p2/Pp6/4BP1P/1PPQN1P1/1NKR3R w - -&quot;,&quot;prima&quot;:&quot;d5a8&quot;,&quot;linea&quot;:[&quot;c5b3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo salta in b3. Il pedone c2 è inchiodato dalla donna in c7.&quot;,&quot;id&quot;:&quot;li-OHwzt&quot;,&quot;tit&quot;:&quot;Lichess OHwzt · difficoltà 934&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bQ1rk1/pp2nppp/4p3/2P1q3/2B5/P1N5/1P3PPP/3R1RK1 b - -&quot;,&quot;prima&quot;:&quot;e5c5&quot;,&quot;linea&quot;:[&quot;d8f8&quot;,&quot;g8f8&quot;,&quot;d1d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna si sacrifica in f8 e la torre dà matto in d8.&quot;,&quot;id&quot;:&quot;li-nLYDi&quot;,&quot;tit&quot;:&quot;Lichess nLYDi · difficoltà 970&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rbk2r/pp1bnp2/1qn1pQ1p/3pP3/2pP2B1/2P3PN/PP5P/RNB2RK1 b k -&quot;,&quot;prima&quot;:&quot;e7g6&quot;,&quot;linea&quot;:[&quot;f6f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna cattura in f7 sostenuta dalla torre in f1.&quot;,&quot;id&quot;:&quot;li-VCFDu&quot;,&quot;tit&quot;:&quot;Lichess VCFDu · difficoltà 982&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/pQp2ppp/1n6/4r3/3q4/1PN5/P4PPP/3R1RK1 b - -&quot;,&quot;prima&quot;:&quot;d4c3&quot;,&quot;linea&quot;:[&quot;b7a8&quot;,&quot;b6a8&quot;,&quot;d1d8&quot;,&quot;e5e8&quot;,&quot;d8e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna prende la torre in a8 e attira il cavallo. La torre conclude in ottava traversa.&quot;,&quot;id&quot;:&quot;li-fB8aa&quot;,&quot;tit&quot;:&quot;Lichess fB8aa · difficoltà 1197&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1qkb1r/1b1pnpp1/1p2p2p/pN2P3/2Pp4/P2B1N2/1P2QPPP/R1B1K2R b KQkq -&quot;,&quot;prima&quot;:&quot;b7f3&quot;,&quot;linea&quot;:[&quot;b5d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un matto affogato in d6, con il cavallo protetto dal pedone in e5.&quot;,&quot;id&quot;:&quot;li-VL6zZ&quot;,&quot;tit&quot;:&quot;Lichess VL6zZ · difficoltà 1304&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/pp1n1p2/2p1pnp1/6q1/2BP1P1R/2P4Q/P1P3PP/R5K1 b - -&quot;,&quot;prima&quot;:&quot;g5f5&quot;,&quot;linea&quot;:[&quot;h4h8&quot;,&quot;g8g7&quot;,&quot;h3h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre dà scacco in h8 e la donna conclude in h6.&quot;,&quot;id&quot;:&quot;li-molGc&quot;,&quot;tit&quot;:&quot;Lichess molGc · difficoltà 1327&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k1nr/p2bbp1p/4p1p1/q3P3/6Q1/2N1B3/PPP2PPP/R4RK1 b kq -&quot;,&quot;prima&quot;:&quot;a5e5&quot;,&quot;linea&quot;:[&quot;e3d4&quot;,&quot;e5f5&quot;,&quot;g4f5&quot;,&quot;g6f5&quot;,&quot;d4h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere in d4 infila la donna e la torre in h8.&quot;,&quot;id&quot;:&quot;li-jOx16&quot;,&quot;tit&quot;:&quot;Lichess jOx16 · difficoltà 1499&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb1k1nr/pp4Qp/4p3/3pP3/8/3K2P1/PPP1B2P/RNq5 b kq -&quot;,&quot;prima&quot;:&quot;c1b2&quot;,&quot;linea&quot;:[&quot;e2h5&quot;,&quot;e8d8&quot;,&quot;g7f8&quot;,&quot;d8c7&quot;,&quot;f8d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Tre scacchi portano il re in c7, dove la donna dà matto da d6.&quot;,&quot;id&quot;:&quot;li-4Z27Q&quot;,&quot;tit&quot;:&quot;Lichess 4Z27Q · difficoltà 1579&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rqkbQ1/1p1bn2N/2n2r2/1pp5/3p4/3P4/PPP2PPP/R3R1K1 b - -&quot;,&quot;prima&quot;:&quot;f6f5&quot;,&quot;linea&quot;:[&quot;g8g6&quot;,&quot;f5f7&quot;,&quot;h7f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre che si interpone in f7 è inchiodata, l’alfiere in e7 anche. Il cavallo dà matto in f6.&quot;,&quot;id&quot;:&quot;li-0Di6g&quot;,&quot;tit&quot;:&quot;Lichess 0Di6g · difficoltà 1747&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/pQ3ppp/3b4/5N2/7q/3P3n/PP4P1/R1B2RK1 w - -&quot;,&quot;prima&quot;:&quot;g1h1&quot;,&quot;linea&quot;:[&quot;h3f2&quot;,&quot;h1g1&quot;,&quot;d6h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Un doppio scacco e poi l’alfiere in h2.&quot;,&quot;id&quot;:&quot;li-z0A3z&quot;,&quot;tit&quot;:&quot;Lichess z0A3z · difficoltà 1799&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3kb1r/ppp2ppp/2n2n2/4Nb2/QqB5/2NRB3/PP3PPP/2K4R b kq -&quot;,&quot;prima&quot;:&quot;b4a4&quot;,&quot;linea&quot;:[&quot;c4f7&quot;,&quot;e8e7&quot;,&quot;e3c5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;I due alfieri bastano, uno in f7 e l’altro in c5.&quot;,&quot;id&quot;:&quot;li-oWlhl&quot;,&quot;tit&quot;:&quot;Lichess oWlhl · difficoltà 1826&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/ppq1brp1/2p1pn1p/3p4/3P3N/2PB4/PPQ2PPP/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;f6g4&quot;,&quot;linea&quot;:[&quot;d3h7&quot;,&quot;g8h8&quot;,&quot;h4g6&quot;,&quot;h8h7&quot;,&quot;g6f8&quot;,&quot;h7g8&quot;,&quot;c2h7&quot;,&quot;g8f8&quot;,&quot;h7h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo gira intorno al re e la donna dà matto in h8.&quot;,&quot;id&quot;:&quot;li-T26WS&quot;,&quot;tit&quot;:&quot;Lichess T26WS · difficoltà 2005&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/ppp1q3/3b4/4ppNQ/7P/3P2R1/PPP3P1/2Kn4 b - -&quot;,&quot;prima&quot;:&quot;e5e4&quot;,&quot;linea&quot;:[&quot;g5f7&quot;,&quot;d6g3&quot;,&quot;h5g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo scopre la torre in g3, poi la donna dà matto in g6.&quot;,&quot;id&quot;:&quot;li-m88ty&quot;,&quot;tit&quot;:&quot;Lichess m88ty · difficoltà 2115&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Controlla prima gli scacchi, poi le catture. Quale pezzo dell’avversario è inchiodato o sovraccaricato?&quot;},&quot;id&quot;:&quot;sc68-76&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
