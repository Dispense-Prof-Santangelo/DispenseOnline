/* SCACCHI, CAPITOLO 52 — testi originali. File generato da SCACCHI/generatori/cap52.py: non modificare a mano. */
LIBRO.capitoli.sc52.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "b5, e4, h6",
     "tito": "A caccia di pedoni soli",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/5p2/4p2p/1p6/4P3/8/PP4PP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;b5&quot;,&quot;e4&quot;,&quot;h6&quot;],&quot;si&quot;:&quot;A tutti e tre mancano compagni sulle colonne accanto.&quot;,&quot;aiuto&quot;:&quot;Guarda soltanto le colonne vicine e soltanto i pedoni dello stesso colore. La traversa non conta.&quot;,&quot;id&quot;:&quot;sc52-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Si controllano le colonne vicine, un pedone alla volta. In e4 mancano i vicini delle colonne d e f, in b5 quelli delle colonne a e c, in h6 quello della colonna g.",
     "t": "Tocca tutti i pedoni isolati, bianchi e neri."
    },
    {
     "l": 1,
     "s": "5.&nbsp;dxc5",
     "tito": "Come si isola un pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -&quot;,&quot;sol&quot;:[&quot;d4c5&quot;],&quot;si&quot;:&quot;L’ultimo vicino è scomparso.&quot;,&quot;no&quot;:{&quot;c3d5&quot;:&quot;Il cavallo cattura il pedone, ma la donna nera lo riprende.&quot;},&quot;altro&quot;:&quot;Quale vicino è rimasto al pedone d5?&quot;,&quot;id&quot;:&quot;sc52-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d5 ha un solo vicino, quello in c5. Quando il Bianco lo cattura, sulle colonne c ed e non restano pedoni neri.",
     "t": "Tocca al Bianco. Trova la cattura che lascia subito isolato il pedone d5."
    },
    {
     "l": 2,
     "s": "a5",
     "tito": "Isolato, non arretrato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;6k1/5ppp/3p4/p3p3/4P3/8/PPP2PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;a5&quot;],&quot;per&quot;:{&quot;d6&quot;:&quot;Questo è arretrato. Ha un vicino in e5, che però è andato avanti.&quot;,&quot;e5&quot;:&quot;Ha un vicino in d6, che per di più lo difende.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;a5&quot;],&quot;r&quot;:[&quot;d6&quot;]},&quot;si&quot;:&quot;Sulla colonna b non ci sono pedoni neri. Il pedone d6, invece, un vicino ce l’ha ed è soltanto arretrato.&quot;,&quot;aiuto&quot;:&quot;Chiediti se sulle colonne accanto esiste ancora un pedone nero.&quot;,&quot;id&quot;:&quot;sc52-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Al pedone a5 manca il vicino della colonna b, quindi è isolato. Il pedone d6 un vicino ce l’ha, in e5, ma è già più avanti e non può proteggerlo. È un pedone arretrato.",
     "t": "Due pedoni neri sono deboli, uno è isolato e l’altro è arretrato. Tocca quello <b>isolato</b>."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Axc6",
     "tito": "Basta un cambio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r1rk1/pp3ppp/2n1pn2/1B6/8/4PN2/PP3PPP/3R1RK1 w - -&quot;,&quot;sol&quot;:[&quot;b5c6&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;a7&quot;],&quot;fr&quot;:[[&quot;b7&quot;,&quot;c6&quot;]]},&quot;si&quot;:&quot;Per isolare un pedone di torre è bastato un cambio.&quot;,&quot;altro&quot;:&quot;Quale pezzo nero è difeso dal pedone b7 e può essere catturato?&quot;,&quot;id&quot;:&quot;sc52-4&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone a7 ha un solo vicino, quello in b7. Quando il pedone b riprende in c6, a7 resta isolato, e lo è anche il pedone arrivato in c6. Un pedone sul bordo rimane solo più facilmente di uno centrale, che ha vicini da due parti.",
     "t": "Il pedone a7 ha un solo vicino, in b7. Trova il cambio che lo costringe a spostarsi e lascia a7 isolato."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone isolato può essere difeso soltanto dai pezzi.&quot;,1,&quot;I pedoni che potrebbero proteggerlo stanno sulle colonne vicine, e non ci sono.&quot;],[&quot;Un pedone isolato non può essere un pedone passato.&quot;,0,&quot;Può esserlo, se nessun pedone avversario gli sbarra la strada.&quot;],[&quot;A volte si accetta un pedone isolato per scelta.&quot;,1,&quot;Accade nella difesa Tarrasch.&quot;],[&quot;Un pedone con un vicino più avanzato è isolato.&quot;,0,&quot;In questo caso è arretrato.&quot;]],&quot;id&quot;:&quot;sc52-5&quot;}\"></div>",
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
     "s": "d5",
     "tito": "La casa preziosa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - -&quot;,&quot;sol&quot;:[&quot;d5&quot;],&quot;si&quot;:&quot;Un pezzo nero in d5 blocca il pedone e non teme altri pedoni.&quot;,&quot;aiuto&quot;:&quot;Trova prima il pedone isolato.&quot;,&quot;id&quot;:&quot;sc52-6&quot;}\"></div>",
     "nr": 1,
     "sv": "È la casa davanti al pedone isolato d4. Nessun pedone bianco può controllarla, perché mancano quelli delle colonne c ed e.",
     "t": "Tocca la casa su cui il Nero vuole tenere stabilmente un pezzo."
    },
    {
     "l": 2,
     "s": "c5, e5",
     "tito": "Chi potrebbe scacciarlo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bqk2r/pp2bppp/2n2n2/3p2B1/3N4/2N1P3/PP2BPPP/R2QK2R b KQkq -&quot;,&quot;sol&quot;:[&quot;c5&quot;,&quot;e5&quot;],&quot;si&quot;:&quot;Nessun pedone nero può raggiungerle con una semplice spinta. Il cavallo può essere cambiato, non scacciato da un pedone.&quot;,&quot;aiuto&quot;:&quot;I pedoni neri catturano verso il basso, in diagonale.&quot;,&quot;id&quot;:&quot;sc52-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Un pedone nero attacca d4 soltanto da c5 o da e5. I pedoni delle colonne c ed e non ci sono più, e gli altri non possono arrivare in quelle case senza catturare.",
     "t": "Tocca le due case da cui un pedone nero potrebbe attaccare il cavallo in d4. Poi cerca un pedone che ci possa arrivare avanzando."
    },
    {
     "l": 2,
     "s": "10…&nbsp;Dxd5",
     "tito": "Come riprendere?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - -&quot;,&quot;prima&quot;:&quot;c3d5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d8d5&quot;],&quot;no&quot;:{&quot;e6d5&quot;:&quot;La mossa è giocabile, ma ora è isolato anche il pedone nero, e occupa proprio la casa che serviva ai pezzi.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;d4&quot;],&quot;g&quot;:[&quot;e6&quot;]},&quot;si&quot;:&quot;Il pedone e6 resta al suo posto e continua a controllare d5.&quot;,&quot;altro&quot;:&quot;Immagina la struttura dopo la ripresa con il pedone. Che cosa resta sulla colonna e del Nero?&quot;,&quot;id&quot;:&quot;sc52-8&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa d5 resta a disposizione dei pezzi neri e il pedone e6 la controlla. Con il pedone in d5 anche il Nero avrebbe un pedone isolato, e la casa sarebbe occupata. Se il Bianco attacca la donna con l’alfiere in e4, lei torna indietro senza danni.",
     "t": "Il Bianco ha appena catturato in d5. Riprendi in modo che d4 resti l’unico pedone isolato al centro."
    },
    {
     "l": 2,
     "s": "10…&nbsp;Dxd5",
     "tito": "Isolato non vuol dire indifeso",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pp2bppp/2n2n2/3p2B1/3N4/2N1P3/PP2BPPP/R2QK2R w KQ -&quot;,&quot;prima&quot;:&quot;c3d5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d8d5&quot;,&quot;f6d5&quot;,&quot;d8a5&quot;],&quot;no&quot;:{&quot;c6d4&quot;:&quot;Il cavallo bianco prende in e7 con scacco e il Bianco pareggia i conti.&quot;},&quot;si&quot;:&quot;Attaccare un pedone isolato non basta, bisogna contare i difensori.&quot;,&quot;altro&quot;:&quot;Chi difendeva la casa d5?&quot;,&quot;id&quot;:&quot;sc52-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone era difeso dal cavallo in f6 e dalla donna. Il Bianco ha dato un cavallo per un pedone. Se ora prende in f6, l’alfiere in e7 riprende. Vanno bene anche la ripresa con il cavallo e lo scacco di donna in a5, che attacca l’alfiere in g5.",
     "t": "Il Bianco ha preso il pedone isolato con il cavallo, senza contare i difensori. Trova una mossa che guadagna un pezzo."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Con lo stesso numero di pezzi un pedone isolato cade quasi sempre.&quot;,0,&quot;Chi lo possiede trova di solito tanti difensori quanti sono gli attaccanti.&quot;],[&quot;Un pezzo davanti al pedone isolato non può essere scacciato dai pedoni.&quot;,1,&quot;Mancano quelli delle colonne vicine.&quot;],[&quot;Il cavallo è un ottimo bloccatore.&quot;,1,&quot;Da fermo continua ad attaccare intorno a sé, anche oltre il pedone.&quot;],[&quot;Riprendere con un pedone sulla casa del blocco è sempre la scelta migliore.&quot;,0,&quot;Toglie la casa ai propri pezzi.&quot;]],&quot;id&quot;:&quot;sc52-10&quot;}\"></div>",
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
     "s": "c5 ed e5",
     "tito": "Le case del pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - -&quot;,&quot;sol&quot;:[&quot;c5&quot;,&quot;e5&quot;],&quot;si&quot;:&quot;Sono nel campo avversario, e il pedone le sostiene.&quot;,&quot;aiuto&quot;:&quot;Il pedone isolato è in d4. Quali case controlla?&quot;,&quot;id&quot;:&quot;sc52-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Un pedone controlla le due case in diagonale davanti a sé.",
     "t": "Tocca le due case che il pedone isolato bianco offre ai propri pezzi come punti d’appoggio."
    },
    {
     "l": 2,
     "s": "Cc5 e Ce5",
     "tito": "Due salti in avanti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pp2bppp/2n1p3/3n4/3PN3/P4N2/1PB2PPP/R1BQ1RK1 w - -&quot;,&quot;sol&quot;:[&quot;e4c5&quot;,&quot;f3e5&quot;],&quot;si&quot;:&quot;Il pedone isolato fa da base a tutti e due.&quot;,&quot;altro&quot;:&quot;Le case sostenute sono c5 ed e5. Quale cavallo raggiunge ciascuna?&quot;,&quot;id&quot;:&quot;sc52-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in e4 può saltare in c5, quello in f3 in e5. In entrambe le case lo sostiene il pedone d4.",
     "t": "Trova tutte le mosse che portano un cavallo bianco su una casa sostenuta dal pedone d4."
    },
    {
     "l": 1,
     "s": "1.&nbsp;dxe5",
     "tito": "Che fine fa il pedone d?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q1rk1/pb2bppp/1p2pn2/4n3/3P4/P1N5/1PB2PPP/R1BQ1RK1 w - -&quot;,&quot;sol&quot;:[&quot;d4e5&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;e5&quot;,&quot;f6&quot;,1]],&quot;g&quot;:[&quot;e5&quot;,&quot;f2&quot;]},&quot;si&quot;:&quot;Il pedone non è più isolato e attacca il cavallo in f6. È uno dei motivi per cui il cavallo in e5 dà fastidio.&quot;,&quot;altro&quot;:&quot;In e5 c’è un cavallo nero. Quale pedone lo può catturare?&quot;,&quot;id&quot;:&quot;sc52-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Catturando in e5 il pedone passa sulla colonna e. Il pedone f2 torna a essere un suo vicino, e il cavallo in f6 è attaccato.",
     "t": "Il Nero ha cambiato un cavallo in e5. Riprendi e osserva se il pedone d è ancora isolato."
    },
    {
     "l": 1,
     "s": "40.&nbsp;Ce5+ Re6 41.&nbsp;Txf2",
     "tito": "Dal punto d’appoggio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5R2/pp1k4/2pn4/3p4/3P4/KP3N2/PP1r4/8 b - -&quot;,&quot;prima&quot;:&quot;d2f2&quot;,&quot;linea&quot;:[&quot;f3e5&quot;,&quot;d7e6&quot;,&quot;f8f2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc52-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d4 sostiene la casa e5. Il cavallo vi salta con scacco, e intanto apre la colonna f alla torre, che cattura quella nera in f2.",
     "t": "Tocca al Bianco. Usa la casa sostenuta dal pedone d4.",
     "tag": "Lichess 668Xn"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Le colonne accanto al pedone isolato sono utili alle torri di chi lo possiede.&quot;,1,&quot;Sono semiaperte proprio perché i vicini mancano.&quot;],[&quot;Chi ha il pedone isolato cerca di cambiare più pezzi possibile.&quot;,0,&quot;Ha bisogno dei pezzi per attaccare.&quot;],[&quot;Con il pedone in d4 un cavallo bianco sta molto bene in e5.&quot;,1,&quot;È sostenuto ed è vicino al re avversario.&quot;],[&quot;Un pedone isolato al centro è una debolezza in ogni posizione.&quot;,0,&quot;Con pezzi attivi può essere un’arma.&quot;]],&quot;id&quot;:&quot;sc52-15&quot;}\"></div>",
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
     "s": "L’alfiere in a2 e il cavallo in c3.",
     "tito": "Chi guarda d5?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2r3k1/pbqrbppp/2n1pn2/6B1/3P4/P1NQ1N1P/BP3PP1/3RR1K1 w - -&quot;,&quot;sol&quot;:[&quot;a2&quot;,&quot;c3&quot;],&quot;si&quot;:&quot;Dietro il pedone ci sono anche la donna e la torre, pronte ad aggiungersi appena avanza.&quot;,&quot;aiuto&quot;:&quot;Cerca un pezzo su una diagonale e uno che salta.&quot;,&quot;id&quot;:&quot;sc52-16&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere controlla la diagonale a2-g8, il cavallo salta in d5. La donna è sulla colonna d, ma il pedone d4 le chiude la strada.",
     "t": "Tocca i pezzi bianchi, senza contare i pedoni, che controllano la casa d5."
    },
    {
     "l": 2,
     "s": "6.&nbsp;De8+ Txe8 7.&nbsp;Txe8#",
     "tito": "La via dell’ottava",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rq2k1/pb1r1ppp/2n5/3N2N1/4Q3/P6P/1P3PP1/3RR1K1 b - -&quot;,&quot;prima&quot;:&quot;d8g5&quot;,&quot;linea&quot;:[&quot;e4e8&quot;,&quot;c8e8&quot;,&quot;e1e8&quot;],&quot;si&quot;:&quot;La colonna e, aperta dalla spinta, porta fino al re.&quot;,&quot;altro&quot;:&quot;Quale traversa è rimasta quasi senza difensori?&quot;,&quot;id&quot;:&quot;sc52-17&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera ha lasciato l’ottava traversa per catturare in g5. La donna bianca si sacrifica in e8, la torre riprende e il re, chiuso dai propri pedoni, è matto.",
     "t": "È una variante della partita di Szabó. Il Nero ha appena catturato in g5 con la donna. Matto in due mosse."
    },
    {
     "l": 2,
     "s": "42.&nbsp;d6 Dxc7 43.&nbsp;dxc7",
     "tito": "Avanti senza esitare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2Q2k2/p4qp1/1p1P3p/7P/P7/KP6/8 b - -&quot;,&quot;prima&quot;:&quot;f6e7&quot;,&quot;linea&quot;:[&quot;d5d6&quot;,&quot;e7c7&quot;,&quot;d6c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc52-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca la donna in e7, che è legata allo scambio con quella in c7. Dopo il cambio delle donne il pedone arriva in c7 e nessuno può fermarlo.",
     "t": "Tocca al Bianco. Fai avanzare il pedone isolato nel momento giusto.",
     "tag": "Lichess nb0RJ"
    },
    {
     "l": 2,
     "s": "21.&nbsp;e5+ Rh6 22.&nbsp;exd6",
     "tito": "Il momento giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r6r/pppb2b1/3q2k1/4n1p1/2NBPpnp/2PB4/PPQ1N1PP/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;e5c4&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;g6h6&quot;,&quot;e5d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc52-19&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta scopre l’alfiere in d3, che dà scacco lungo la diagonale, e intanto il pedone attacca la donna in d6. Il re deve muovere e la donna è perduta. La spinta riesce perché i pezzi dietro al pedone sono già pronti.",
     "t": "Tocca al Bianco. Il pedone e4 è isolato, ma i pezzi alle sue spalle sono pronti. Trova la mossa.",
     "tag": "Lichess 0xkVp"
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone isolato che avanza di un passo non è più isolato.&quot;,0,&quot;I vicini mancano ancora, a qualsiasi traversa.&quot;],[&quot;La spinta può essere un sacrificio temporaneo.&quot;,1,&quot;Szabó recupera il pedone con un attacco in più.&quot;],[&quot;Chi gioca contro il pedone può lasciare libera la casa davanti.&quot;,0,&quot;È il primo errore da evitare.&quot;],[&quot;La spinta apre insieme colonne e diagonali.&quot;,1,&quot;Nella partita si aprono le colonne d ed e e la diagonale a2-g8.&quot;]],&quot;id&quot;:&quot;sc52-20&quot;}\"></div>",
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
     "s": "Cd5 e Ad5",
     "tito": "Due modi di bloccare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;2q3k1/1b2bpp1/pn2p2p/1p6/3PN3/1P1Q1BPP/PB3PK1/8 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b6d5&quot;,&quot;b7d5&quot;],&quot;si&quot;:&quot;Lasker scelse il cavallo.&quot;,&quot;altro&quot;:&quot;La casa davanti a d4 è d5. Quali pezzi neri la raggiungono?&quot;,&quot;id&quot;:&quot;sc52-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo salta da b6 a d5, l’alfiere vi arriva lungo la diagonale da b7.",
     "t": "Trova tutte le mosse che mettono un pezzo nero davanti al pedone isolato."
    },
    {
     "l": 2,
     "s": "b4, c3, e3, f4",
     "tito": "Il raggio del cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2q3k1/1b2bpp1/p3p2p/1p1n4/3PN3/1P1Q1BPP/PB3PK1/8 w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b4&quot;,&quot;c3&quot;,&quot;e3&quot;,&quot;f4&quot;],&quot;si&quot;:&quot;Un bloccatore così lavora anche in attacco.&quot;,&quot;aiuto&quot;:&quot;La metà bianca va dalla prima alla quarta traversa.&quot;,&quot;id&quot;:&quot;sc52-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Sono le quattro case della metà bianca che il cavallo controlla da d5. Le altre quattro, b6, c7, e7 e f6, sono nel campo nero.",
     "t": "Tocca le case della metà bianca controllate dal cavallo in d5."
    },
    {
     "l": 1,
     "s": "d5",
     "tito": "Il posto del bloccatore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;q5k1/1b2bpp1/p3p2p/1p6/3PN3/1P3BP1/PB2QPKP/8 b - -&quot;,&quot;gira&quot;:1,&quot;pezzo&quot;:&quot;bN&quot;,&quot;sol&quot;:[&quot;d5&quot;],&quot;no&quot;:{&quot;c6&quot;:&quot;Da qui attacca il pedone, ma non lo ferma. La spinta in d5 è ancora possibile.&quot;,&quot;f5&quot;:&quot;Da qui attacca il pedone, ma non lo ferma. La spinta in d5 è ancora possibile.&quot;,&quot;d6&quot;:&quot;Fra il pedone e il cavallo resta una casa libera, e il pedone può ancora avanzare.&quot;},&quot;altro&quot;:&quot;Bloccare significa stare proprio davanti al pedone. Il pedone isolato è in d4.&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;d5&quot;,&quot;b4&quot;],[&quot;d5&quot;,&quot;c3&quot;],[&quot;d5&quot;,&quot;e3&quot;],[&quot;d5&quot;,&quot;f4&quot;]]},&quot;si&quot;:&quot;Il pedone è fermo, e il cavallo lavora anche verso il campo bianco.&quot;,&quot;id&quot;:&quot;sc52-23&quot;}\"></div>",
     "nr": 1,
     "sv": "In d5 il cavallo ferma il pedone e non può essere scacciato da un pedone, perché al Bianco mancano quelli delle colonne c ed e. Da fermo controlla comunque b4, c3, e3 e f4. Una torre nella stessa casa avrebbe la colonna chiusa proprio dal pedone.",
     "t": "È la posizione di Lasker senza il cavallo nero. Mettilo nella casa in cui <b>blocca</b> il pedone isolato."
    },
    {
     "l": 3,
     "s": "4…&nbsp;Cb4",
     "tito": "La minaccia di Lasker",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2q3k1/1b2bpp1/p3p2p/1p1n4/3PN3/1P1Q1BPP/PB3PK1/8 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d5b4&quot;],&quot;no&quot;:{&quot;d5f4&quot;:&quot;Attacca la donna, ma il pedone g3 lo cattura.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;b4&quot;,&quot;d3&quot;,1],[&quot;b4&quot;,&quot;a2&quot;,1]]},&quot;si&quot;:&quot;Per evitarlo il Bianco giocò il pedone in a3 e indebolì b3. Una minaccia può servire anche se non viene eseguita.&quot;,&quot;altro&quot;:&quot;Da quale casa il cavallo vede insieme d3 e a2?&quot;,&quot;id&quot;:&quot;sc52-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo attacca la donna e il pedone a2. Per impedirlo Rubinstein spinse il pedone in a3, ma da quel momento b3 non può più essere protetto da un pedone in a2. Il cavallo è tornato in b6 per sfruttare questa nuova debolezza.",
     "t": "Lasker ha appena portato il cavallo in d5. Se toccasse ancora al Nero, quale salto del cavallo attaccherebbe la donna e un pedone?"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Prima di attaccare il pedone isolato conviene bloccarlo.&quot;,1,&quot;Altrimenti può avanzare e aprire il gioco.&quot;],[&quot;La partita di Lasker si decide con la cattura di d4.&quot;,0,&quot;Il pedone d4 resta sulla scacchiera. Decide il pedone passato a.&quot;],[&quot;Una seconda debolezza lontana dalla prima è difficile da difendere.&quot;,1,&quot;I pezzi impegnati da una parte non arrivano dall’altra.&quot;],[&quot;Il cambio delle torri ha aiutato il Bianco.&quot;,0,&quot;Con meno pezzi il suo pedone è soltanto un peso.&quot;]],&quot;id&quot;:&quot;sc52-25&quot;}\"></div>",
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
     "s": "1.&nbsp;Ca4",
     "tito": "Il guardiano di d4",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pp3ppp/2n2n2/2bp4/8/2N2NP1/PP2PPBP/R1BQ1RK1 w - -&quot;,&quot;sol&quot;:[&quot;c3a4&quot;],&quot;no&quot;:{&quot;c3e4&quot;:&quot;Il cavallo attacca l’alfiere, ma il pedone d5 lo cattura.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;a4&quot;,&quot;c5&quot;,1]],&quot;g&quot;:[&quot;d4&quot;]},&quot;si&quot;:&quot;Prima si allontanano i guardiani, poi si occupa la casa. Un cavallo sul bordo a volte ha un buon motivo.&quot;,&quot;altro&quot;:&quot;Da quale casa sicura un cavallo attacca c5?&quot;,&quot;id&quot;:&quot;sc52-26&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in c5 e il cavallo in c6 impediscono al Bianco di installarsi in d4. Attaccando l’alfiere il Bianco guadagna un tempo e toglie un guardiano alla casa.",
     "t": "Il Bianco vuole occupare d4, ma l’alfiere in c5 la controlla. Scaccialo con un cavallo."
    },
    {
     "l": 2,
     "s": "Txc4",
     "tito": "Due cavalli, un sostegno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pp2bppp/8/3p4/N1nNn3/4B1P1/PP2PPBP/2RQ1RK1 w - -&quot;,&quot;sol&quot;:[&quot;c1c4&quot;],&quot;si&quot;:&quot;Il pedone d5 sostiene due cavalli e non può farlo se deve catturare.&quot;,&quot;altro&quot;:&quot;Il pedone d5 sostiene il cavallo in c4 e quello in e4. Come si può costringerlo a scegliere?&quot;,&quot;id&quot;:&quot;sc52-27&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura il cavallo. Se il pedone riprende in c4 lascia la diagonale, e l’alfiere in g2 cattura il cavallo in e4. Il Bianco ottiene due pezzi per la torre.",
     "t": "Invece di spostare la donna, il Nero avrebbe potuto portare il cavallo in c4. Mostra perché non andava bene."
    },
    {
     "l": 2,
     "s": "a4, a5, b5, b6, c4, c6, d3, d6, e2, e6, f6",
     "tito": "Una donna con poche case",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1b2rk1/ppB1bppp/q5n1/3p4/N2Nn3/P5P1/1P2PPBP/2RQ1RK1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;a4&quot;,&quot;a5&quot;,&quot;b5&quot;,&quot;b6&quot;,&quot;c4&quot;,&quot;c6&quot;,&quot;d3&quot;,&quot;d6&quot;,&quot;e2&quot;,&quot;e6&quot;,&quot;f6&quot;],&quot;si&quot;:&quot;Sono undici, ma soltanto f6 non è controllata dai pezzi bianchi.&quot;,&quot;aiuto&quot;:&quot;Segui le due direzioni libere, la traversa e la diagonale.&quot;,&quot;id&quot;:&quot;sc52-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si muove dalla casa a6 lungo la sesta traversa e le diagonali. Le case sono undici, ma soltanto in f6 i pezzi bianchi non potrebbero catturarla.",
     "t": "Tocca tutte le case in cui la donna nera può andare, comprese quelle in cui può catturare."
    },
    {
     "l": 2,
     "s": "23.&nbsp;Dxf7",
     "tito": "L’ultimo colpo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3q2rk/p4rpp/1p1Bpbn1/1P5Q/4BP2/P5P1/2RR3P/6K1 b - -&quot;,&quot;prima&quot;:&quot;g6f8&quot;,&quot;sol&quot;:[&quot;h5f7&quot;],&quot;si&quot;:&quot;Con una torre in meno il Nero non ha più nulla da sperare.&quot;,&quot;altro&quot;:&quot;Quale torre nera è rimasta senza difesa?&quot;,&quot;id&quot;:&quot;sc52-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo, spostandosi in f8, ha smesso di coprire la diagonale dell’alfiere verso h7. La torre in f7 non è difesa, e la donna la cattura.",
     "t": "È la fine della partita. Il Nero ha ritirato il cavallo in f8. Trova la mossa che lo convinse ad abbandonare."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Per occupare la casa del blocco può servire scacciare i pezzi che la controllano.&quot;,1,&quot;È il senso delle prime mosse di Capablanca.&quot;],[&quot;Il cavallo nero in e4 e quello bianco in d4 sono ugualmente stabili.&quot;,0,&quot;Quello in e4 può essere attaccato da un pedone in f3.&quot;],[&quot;Un vantaggio si può trasformare in uno diverso.&quot;,1,&quot;Il Bianco rinuncia al blocco e ottiene pezzi molto più attivi.&quot;],[&quot;Un cavallo sul bordo è sempre una mossa sbagliata.&quot;,0,&quot;Qui serve ad allontanare un difensore.&quot;]],&quot;id&quot;:&quot;sc52-30&quot;}\"></div>",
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
     "s": "Il cavallo in e5.",
     "tito": "Il pezzo che guida l’attacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r2q1rk1/pp2bppp/2b1pn2/3nN1B1/3P4/1BNQ4/PP3PPP/3R1RK1 b - -&quot;,&quot;sol&quot;:[&quot;e5&quot;],&quot;si&quot;:&quot;Da e5 il cavallo guarda f7 e g6, accanto al re.&quot;,&quot;aiuto&quot;:&quot;Il pedone d4 controlla c5 ed e5.&quot;,&quot;id&quot;:&quot;sc52-31&quot;}\"></div>",
     "nr": 1,
     "sv": "È sostenuto dal pedone d4, attacca f7 e nessun pedone nero può scacciarlo senza indebolire l’arrocco.",
     "t": "Tocca il pezzo bianco sostenuto dal pedone isolato."
    },
    {
     "l": 2,
     "s": "9.&nbsp;f5",
     "tito": "Il secondo compito del pedone f",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q1rk1/pp2bppp/4pn2/3nN1B1/3P1P2/1B5Q/PP4PP/3R1RK1 b - -&quot;,&quot;prima&quot;:&quot;a8c8&quot;,&quot;sol&quot;:[&quot;f4f5&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;f5&quot;,&quot;e6&quot;,1],[&quot;f1&quot;,&quot;f5&quot;]]},&quot;si&quot;:&quot;Il pedone f lavora prima come sostegno e poi come rottura.&quot;,&quot;altro&quot;:&quot;Che cosa chiude la strada alla torre in f1? Fallo avanzare.&quot;,&quot;id&quot;:&quot;sc52-32&quot;}\"></div>",
     "nr": 1,
     "sv": "In f4 il pedone sosteneva il cavallo. In f5 attacca e6 e, se il Nero cambia, apre la colonna f alla torre in f1, verso il punto f7.",
     "t": "Il pedone in f4 ha dato un sostegno in più al cavallo. Ora usalo per aprire una colonna alla torre in f1."
    },
    {
     "l": 3,
     "s": "11.&nbsp;Cxf7",
     "tito": "Il momento di colpire",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r2rk1/pp2bppp/3q1n2/3nNRB1/3P4/1B5Q/PP4PP/3R2K1 w - -&quot;,&quot;sol&quot;:[&quot;e5f7&quot;,&quot;g5f6&quot;],&quot;si&quot;:&quot;La torre in c8 è indifesa e il punto f7 è troppo debole.&quot;,&quot;altro&quot;:&quot;Il cavallo in e5 guarda da molte mosse una casa vicina al re.&quot;,&quot;id&quot;:&quot;sc52-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo toglie una difesa al re e attira la torre in f7, sulla diagonale dell’alfiere. Va bene anche cominciare dalla cattura in f6 e proseguire con lo stesso sacrificio.",
     "t": "Il Nero ha appena giocato la donna in d6. Trova una mossa vincente per il Bianco."
    },
    {
     "l": 2,
     "s": "15.&nbsp;Dxc8+",
     "tito": "La torre intoccabile",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r3k1/pp3rpp/2qR1b2/8/3P4/1B5Q/PP4PP/3R2K1 b - -&quot;,&quot;prima&quot;:&quot;c6d6&quot;,&quot;sol&quot;:[&quot;h3c8&quot;,&quot;b3f7&quot;],&quot;si&quot;:&quot;La torre in c8 aveva un solo difensore.&quot;,&quot;altro&quot;:&quot;Che cosa difendeva la donna nera prima di catturare?&quot;,&quot;id&quot;:&quot;sc52-34&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera proteggeva la torre in c8. Catturando in d6 la lascia sola, e la donna bianca la prende con scacco. È buona anche la cattura in f7 con scacco, che prepara la stessa idea.",
     "t": "Il Nero ha catturato la torre in d6. Puniscilo."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Chi ha il pedone isolato ha interesse ad arrivare presto al finale.&quot;,0,&quot;Il suo vantaggio sta nei pezzi attivi del mediogioco.&quot;],[&quot;Il pezzo che blocca il pedone non va spostato senza un buon motivo.&quot;,1,&quot;Il salto in b4 di Vidmar libera la casa d5.&quot;],[&quot;Il cavallo in e5 è utile perché guarda f7.&quot;,1,&quot;Nella partita si sacrifica proprio lì.&quot;],[&quot;Con il pedone in d4 l’attacco al re riesce sempre.&quot;,0,&quot;Servono pezzi più attivi di quelli avversari.&quot;]],&quot;id&quot;:&quot;sc52-35&quot;}\"></div>",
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
     "s": "Il Bianco",
     "tito": "Chi vuole cambiare?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r2q1rk1/pp3ppp/2n1bn2/3p4/3N4/2N1P3/PP2BPPP/R2Q1RK1 b - -&quot;,&quot;sol&quot;:[&quot;g1&quot;],&quot;per&quot;:{&quot;g8&quot;:&quot;Il Nero ha il pedone isolato in d5 e i pezzi gli servono per attaccare.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;d5&quot;]},&quot;si&quot;:&quot;Il Bianco gioca contro il pedone d5, e ogni cambio lo rende più debole.&quot;,&quot;aiuto&quot;:&quot;Tocca uno dei due re. Trova prima il pedone isolato.&quot;,&quot;id&quot;:&quot;sc52-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone isolato è quello nero in d5. Con meno pezzi il Nero perde le possibilità di attacco, mentre il pedone resta da difendere. In generale, quindi, i cambi aiutano il Bianco.",
     "t": "Uno dei due giocatori ha un pedone isolato al centro. Tocca il re del giocatore a cui, in generale, conviene cambiare i pezzi."
    },
    {
     "l": 1,
     "s": "e4",
     "tito": "Il pedone che dà il colpo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r2k1/pp1r1ppp/8/3p4/3R4/4P3/PP1R1PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;e3e4&quot;],&quot;si&quot;:&quot;Un pedone attacca il pezzo inchiodato, come abbiamo imparato con le inchiodature.&quot;,&quot;altro&quot;:&quot;Le torri hanno fatto la loro parte. Quale pedone può attaccare d5?&quot;,&quot;id&quot;:&quot;sc52-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone d5 è bloccato e inchiodato sulla torre in d7. Se cattura in e4, la colonna si apre e il Bianco guadagna una torre.",
     "t": "Tocca al Bianco. Trova la spinta che guadagna il pedone isolato."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Rd4",
     "tito": "L’opposizione al momento giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/p2k2p1/1p1p1p1p/1P3P1P/P2KP1P1/8/8 w - -&quot;,&quot;sol&quot;:[&quot;d3d4&quot;],&quot;si&quot;:&quot;Ora è il Nero in Zugzwang.&quot;,&quot;no&quot;:{&quot;d3c3&quot;:&quot;Il re nero va in c7, e all’arrivo in d4 risponde tornando in d6. Lo Zugzwang tocca al Bianco.&quot;},&quot;altro&quot;:&quot;Confronta con la posizione del paragrafo. Chi deve muovere?&quot;,&quot;id&quot;:&quot;sc52-38&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re si mette davanti al pedone quando tocca al Nero. Il re nero deve lasciare d6 e il Bianco entra in c5 o in e5. Se il Bianco perde un tempo, il vantaggio svanisce.",
     "t": "Tocca al Bianco. Trova l’unica mossa che vince."
    },
    {
     "l": 2,
     "s": "54.&nbsp;Rd4 Re6 55.&nbsp;Rc5 d4 56.&nbsp;Rxd4",
     "tito": "Lo stesso re, un’altra partita",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/4k2p/1p1p1p1P/pP3P2/P3K1P1/8/8 b - -&quot;,&quot;prima&quot;:&quot;e6d6&quot;,&quot;linea&quot;:[&quot;e3d4&quot;,&quot;d6e6&quot;,&quot;d4c5&quot;,&quot;d5d4&quot;,&quot;c5d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc52-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco blocca il pedone isolato. Il re nero deve lasciare d6, e il Bianco entra in c5. Il pedone prova ad avanzare, ma il re torna a prenderlo.",
     "t": "Tocca al Bianco. Vinci il finale.",
     "tag": "Lichess EmJGO"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nel finale il pedone isolato è di solito più debole che nel mediogioco.&quot;,1,&quot;Restano pochi pezzi per difenderlo e per attaccare.&quot;],[&quot;Contro un pedone isolato in d5 conviene lasciare al Nero soltanto l’alfiere camposcuro.&quot;,0,&quot;È l’alfiere campochiaro quello che i pedoni sulle case chiare ostacolano.&quot;],[&quot;Un pedone in più garantisce la vittoria in ogni finale di torri.&quot;,0,&quot;Spesso chi difende riesce a pareggiare.&quot;],[&quot;Un pedone inchiodato può essere attaccato con successo da un altro pedone.&quot;,1,&quot;È il compito della spinta in e4.&quot;]],&quot;id&quot;:&quot;sc52-40&quot;}\"></div>",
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
     "s": "c5",
     "tito": "La casa davanti, di lato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1b2rk1/p1q3bp/nnp2pp1/4p3/4P3/PPN1BNP1/2Q2PBP/R1R3K1 b - -&quot;,&quot;sol&quot;:[&quot;c5&quot;],&quot;si&quot;:&quot;Il Nero vorrebbe spingere in c5, e il Bianco glielo impedisce.&quot;,&quot;aiuto&quot;:&quot;Il pedone isolato nero è sulla colonna c, e si muove verso il basso.&quot;,&quot;id&quot;:&quot;sc52-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone isolato è in c6, e la casa davanti è c5. L’alfiere in e3 la controlla già. La donna e la torre lo faranno appena il cavallo lascerà c3.",
     "t": "Tocca la casa davanti al pedone isolato nero."
    },
    {
     "l": 2,
     "s": "12.&nbsp;Dxc6",
     "tito": "Il raccolto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1r3k1/p1qn2bp/B1p1bpp1/P3p3/4P3/P3B1P1/2QN1P1P/1RR3K1 b - -&quot;,&quot;prima&quot;:&quot;c8b8&quot;,&quot;sol&quot;:[&quot;c2c6&quot;],&quot;si&quot;:&quot;Dopo tanta pressione il pedone cade.&quot;,&quot;altro&quot;:&quot;Quanti difensori sono rimasti a c6, e quanti attaccanti ha il Bianco sulla colonna?&quot;,&quot;id&quot;:&quot;sc52-42&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre ha lasciato la colonna c per salvarsi dall’alfiere. Il pedone ha perso un difensore e la donna lo cattura. Dopo il cambio delle donne la torre in c1 riprende.",
     "t": "La torre nera è scappata in b8. Trova la mossa più forte per il Bianco."
    },
    {
     "l": 2,
     "s": "8.&nbsp;Tab1",
     "tito": "Pedoni doppiati per scelta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r4rk1/pq4bp/n1p1bpp1/4p3/P3P3/P3BNP1/2Q2P1P/R1R2BK1 b - -&quot;,&quot;prima&quot;:&quot;a6b8&quot;,&quot;sol&quot;:[&quot;a1b1&quot;],&quot;no&quot;:{&quot;c1b1&quot;:&quot;La colonna è quella giusta, ma questa torre serviva in c1, contro il pedone c6.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;b1&quot;,&quot;b7&quot;,1],[&quot;c2&quot;,&quot;c6&quot;,1]]},&quot;si&quot;:&quot;Un difetto nella struttura in cambio di una colonna aperta e di un attacco alla donna.&quot;,&quot;altro&quot;:&quot;Quale torre non sta ancora facendo nulla?&quot;,&quot;id&quot;:&quot;sc52-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha accettato i pedoni doppiati sulla colonna a, e in cambio ha la colonna b. La torre entra in gioco attaccando la donna in b7, e l’altra resta in c1 a premere su c6.",
     "t": "Catturando in a4 il pedone b ha aperto una colonna. Occupala con una torre senza diminuire la pressione su c6."
    },
    {
     "l": 2,
     "s": "e4",
     "tito": "Centro o lato?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;6k1/5ppp/1p6/3p4/8/1P2P3/4BPPP/6K1 b - -&quot;,&quot;gira&quot;:1,&quot;pezzo&quot;:&quot;bN&quot;,&quot;sol&quot;:[&quot;e4&quot;],&quot;no&quot;:{&quot;c4&quot;:&quot;Il pedone d5 la sostiene, ma il pedone b3 può catturare il cavallo.&quot;,&quot;c5&quot;:&quot;È sostenuta dal pedone b6, ma è ancora nel campo nero.&quot;,&quot;a5&quot;:&quot;È sostenuta dal pedone b6, ma è sul bordo e nel campo nero.&quot;},&quot;altro&quot;:&quot;Il campo bianco va dalla prima alla quarta traversa. Quali case sostiene ciascun pedone isolato?&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;d5&quot;,&quot;e4&quot;]]},&quot;si&quot;:&quot;Il punto d’appoggio più utile lo dà il pedone centrale.&quot;,&quot;id&quot;:&quot;sc52-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d5 offre due case nel campo bianco, c4 ed e4, ma la prima è controllata dal pedone b3. Il pedone in b6 sostiene a5 e c5, che sono nel campo nero e lontane dal re avversario.",
     "t": "Il Nero ha due pedoni isolati, uno al centro e uno di lato. Metti il cavallo nella casa del <b>campo bianco</b> dove un pedone isolato lo sostiene e nessun pezzo o pedone bianco può catturarlo subito."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone isolato di lato è più pericoloso per l’avversario di uno centrale.&quot;,0,&quot;Conserva gli svantaggi e perde quasi tutti i vantaggi.&quot;],[&quot;Contro un pedone isolato in c6 una torre in c1 è ben piazzata.&quot;,1,&quot;Agisce sulla colonna semiaperta.&quot;],[&quot;Difendere un pedone lontano dal centro può togliere dal gioco più pezzi.&quot;,1,&quot;Nella partita ne restano impegnati tre.&quot;],[&quot;Raddoppiare i propri pedoni è sempre un errore.&quot;,0,&quot;Può valere una colonna aperta.&quot;]],&quot;id&quot;:&quot;sc52-45&quot;}\"></div>",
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
     "s": "Il cavallo, da b8 a c6.",
     "tito": "Un bloccatore di passaggio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqk2r/pp3p2/5n1p/3p2p1/3Q4/6B1/PP2PPPP/2KR1BNR b kq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b8c6&quot;],&quot;si&quot;:&quot;La donna non può restare in d4.&quot;,&quot;altro&quot;:&quot;Quale pezzo non ancora sviluppato può attaccare d4?&quot;,&quot;id&quot;:&quot;sc52-46&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in d4 blocca il pedone, ma un pezzo di minor valore la attacca e lei deve andarsene. Il Nero sviluppa e guadagna un tempo.",
     "t": "La donna bianca occupa la casa davanti al pedone isolato. Trova la mossa di sviluppo che la scaccia."
    },
    {
     "l": 2,
     "s": "15…&nbsp;Cb4+",
     "tito": "La minaccia nascosta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r1k2r/pp1q1p2/2n2n1p/3p1bp1/Q7/3BP1B1/PP3PPP/2KR2NR b k -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c6b4&quot;,&quot;c6d4&quot;,&quot;c6e5&quot;,&quot;c6e7&quot;,&quot;c6b8&quot;,&quot;c6d8&quot;,&quot;c6a5&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;c8&quot;,&quot;c1&quot;,1],[&quot;d7&quot;,&quot;a4&quot;,1]]},&quot;si&quot;:&quot;Un solo cavallo copriva due linee. Per questo Keres tolse subito il re dalla colonna c.&quot;,&quot;altro&quot;:&quot;Quale pezzo sta fra la torre in c8 e il re in c1, e anche fra le due donne?&quot;,&quot;id&quot;:&quot;sc52-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo lascia la colonna c e la torre in c8 dà scacco. Nello stesso momento la donna in d7 vede quella in a4. Il Bianco deve rispondere allo scacco e perde la donna, o almeno molto materiale. Lo stesso accade con tutti gli altri salti del cavallo.",
     "t": "Il Nero ha appena portato la donna in d7. Se toccasse ancora a lui, quale pezzo muoverebbe per dare uno scacco di scoperta? Gioca una di queste mosse."
    },
    {
     "l": 2,
     "s": "16…&nbsp;Df5",
     "tito": "L’inchiodatura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r1k2r/pp1q1p2/2n2n1p/3p2p1/Q7/3bP1B1/PP3PPP/1K1R2NR w k -&quot;,&quot;prima&quot;:&quot;d1d3&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d7f5&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;f5&quot;,&quot;b1&quot;,1]],&quot;r&quot;:[&quot;d3&quot;]},&quot;si&quot;:&quot;Un pezzo inchiodato è un bersaglio, come abbiamo visto nel capitolo 10.&quot;,&quot;altro&quot;:&quot;La torre in d3 e il re in b1 sono sulla stessa diagonale. Da dove può entrarci la donna?&quot;,&quot;id&quot;:&quot;sc52-48&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si mette sulla diagonale che porta al re in b1. La torre in d3 non può lasciarla, e il cavallo potrà attaccarla saltando in b4.",
     "t": "Il Bianco ha ripreso in d3 con la torre. Inchiodala al re con la donna."
    },
    {
     "l": 3,
     "s": "Cd2+ oppure Cc3+, poi matto.",
     "tito": "Se la donna scappa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r2rk1/p4p2/7p/3p1qp1/1n2n3/3Q2B1/PP3PPP/1K1R2NR w - -&quot;,&quot;gira&quot;:1,&quot;prima&quot;:&quot;d3a3&quot;,&quot;sol&quot;:[&quot;e4d2&quot;,&quot;e4c3&quot;],&quot;si&quot;:&quot;Uno scacco di scoperta a cui il re non può sfuggire.&quot;,&quot;altro&quot;:&quot;Quale pezzo sta fra la donna in f5 e il re in b1?&quot;,&quot;id&quot;:&quot;sc52-49&quot;}\"></div>",
     "nr": 1,
     "sv": "Tutti e due i salti scoprono la donna in f5, che dà scacco al re in b1. Dopo il salto in d2 il re va in a1 e il cavallo dà matto in c2. Dopo quello in c3 il re va in c1 e la donna dà matto in c2.",
     "t": "Supponiamo che Keres avesse salvato la donna in a3. Trova uno scacco che porta al matto alla mossa successiva."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nella partita il Bianco perde perché non cattura mai il pedone d5 indifeso.&quot;,0,&quot;Perde perché il re è esposto e i pezzi non sono sviluppati.&quot;],[&quot;La torre nera sfrutta una colonna accanto al pedone isolato.&quot;,1,&quot;È la colonna c, su cui si trovava il re bianco.&quot;],[&quot;Il valore di un pedone isolato dipende anche dallo sviluppo dei due giocatori.&quot;,1,&quot;Con pezzi più attivi il pedone è una risorsa.&quot;],[&quot;La donna è il bloccatore più affidabile.&quot;,0,&quot;Qualsiasi pezzo di minor valore può scacciarla.&quot;]],&quot;id&quot;:&quot;sc52-50&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc52.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Posizioni di partite giocate su Lichess. In ognuna c’è un pedone isolato che partecipa alla soluzione, come aiutante, come attaccante o come bersaglio.",
    "es": [
     {
      "l": 1,
      "s": "29.&nbsp;Ae5+ Tf6 30.&nbsp;Axf6#",
      "tito": "Il sostegno in d4",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r1k/p1p4p/2p5/3P2R1/3P1B2/2N3PK/PP3q2/6R1 b - -&quot;,&quot;prima&quot;:&quot;f2g1&quot;,&quot;linea&quot;:[&quot;f4e5&quot;,&quot;f8f6&quot;,&quot;e5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc52-51&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone in d4 sostiene la casa e5. L’alfiere vi entra con scacco e nessuno può scacciarlo. La torre che si interpone in f6 viene catturata, ed è matto perché la torre in g5 chiude la colonna g.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess zuoN6"
     },
     {
      "l": 2,
      "s": "51…&nbsp;Re6 52.&nbsp;Rd3 Rxe5 53.&nbsp;Rd2 Re4 54.&nbsp;Re2 d3+",
      "tito": "Il re davanti al pedone",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3b4/p4k2/Pp5p/1PpNP1p1/2PpK1PP/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;h4h5&quot;,&quot;linea&quot;:[&quot;f7e6&quot;,&quot;e4d3&quot;,&quot;e6e5&quot;,&quot;d3d2&quot;,&quot;e5e4&quot;,&quot;d2e2&quot;,&quot;d4d3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc52-52&quot;}\"></div>",
      "nr": 1,
      "sv": "Il re blocca il pedone in e5 e attacca il cavallo in d5. Il re bianco è costretto ad allontanarsi da e4, il pedone resta senza difesa e il re nero entra al centro.",
      "t": "Tocca al Nero. Vinci il pedone isolato e il finale.",
      "tag": "Lichess TWYrv"
     },
     {
      "l": 1,
      "s": "30.&nbsp;De6#",
      "tito": "La casa e6",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1q3N2/5kr1/p2p3Q/1p1Ppp2/PP6/7P/6P1/R5K1 b - -&quot;,&quot;prima&quot;:&quot;b8f8&quot;,&quot;linea&quot;:[&quot;h6e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc52-53&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone isolato in d5 protegge la casa e6. La donna vi entra senza poter essere catturata, e il re non ha più case.",
      "t": "Tocca al Bianco. Matto in una mossa.",
      "tag": "Lichess pCrpM"
     },
     {
      "l": 2,
      "s": "22.&nbsp;Cf6+ Rg7 23.&nbsp;Txh7#",
      "tito": "Il cavallo in f6",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1rk1/pp3ppp/3p4/3NP1P1/3n4/3B4/PPP3P1/3K3R b - -&quot;,&quot;prima&quot;:&quot;g7g6&quot;,&quot;linea&quot;:[&quot;d5f6&quot;,&quot;g8g7&quot;,&quot;h1h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc52-54&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone isolato in e5 sostiene il cavallo che salta in f6. Il re può andare soltanto in g7, dove la torre dà matto catturando in h7 sotto la protezione dello stesso cavallo.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess Ba9Pz"
     },
     {
      "l": 2,
      "s": "26…&nbsp;Axf2+ 27.&nbsp;Rh1 Cxd6",
      "tito": "Un cavallo al suo posto",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1n3k1/q5pp/3p4/pQbPpr2/2N5/6P1/PPR2PBP/2R3K1 w - -&quot;,&quot;prima&quot;:&quot;c4d6&quot;,&quot;linea&quot;:[&quot;c5f2&quot;,&quot;g1h1&quot;,&quot;c8d6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc52-55&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere cattura in f2 con scacco e si toglie dalla quinta traversa, dove era attaccato. Poi il cavallo cattura in d6, si mette davanti al pedone isolato e attacca la donna in b5.",
      "t": "Tocca al Nero. Guadagna materiale.",
      "tag": "Lichess lfKje"
     },
     {
      "l": 2,
      "s": "46.&nbsp;c6+ Re7 47.&nbsp;Dxa5",
      "tito": "La quinta traversa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r3/2pk4/2r5/q1PQ2p1/4Pb1p/5P1P/4K3/4RR2 b - -&quot;,&quot;prima&quot;:&quot;c6d6&quot;,&quot;linea&quot;:[&quot;c5c6&quot;,&quot;d7e7&quot;,&quot;d5a5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc52-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone isolato si trova fra le due donne. Avanza in c6 con scacco, e la donna bianca cattura quella nera in a5.",
      "t": "Tocca al Bianco. Guadagna la donna.",
      "tag": "Lichess xOcTn"
     },
     {
      "l": 2,
      "s": "39.&nbsp;Cxf5 Axe6 40.&nbsp;dxe6",
      "tito": "Il bersaglio in f5",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2b3k1/5qbn/p2pN1p1/2pP1P2/1pP3Q1/1P4Np/P6P/4BK2 b - -&quot;,&quot;prima&quot;:&quot;g6f5&quot;,&quot;linea&quot;:[&quot;g3f5&quot;,&quot;c8e6&quot;,&quot;d5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc52-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone in f5 è isolato e lo difendono solo i pezzi. Il cavallo lo cattura, e se l’alfiere prende in e6 il pedone d5 riprende e attacca la donna.",
      "t": "Tocca al Bianco. Guadagna un pedone e conserva l’attacco.",
      "tag": "Lichess AkKTQ"
     },
     {
      "l": 3,
      "s": "23.&nbsp;Dxf5 Axf5 24.&nbsp;Cfxd5",
      "tito": "Prima il difensore",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/p2qbppb/p4p2/3p1P2/5NQP/P1N5/1PP5/2K2R1R b - -&quot;,&quot;prima&quot;:&quot;d7f5&quot;,&quot;linea&quot;:[&quot;g4f5&quot;,&quot;h7f5&quot;,&quot;f4d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc52-58&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna nera difende d5. Il Bianco la cambia e poi cattura il pedone con uno dei cavalli, attaccando anche l’alfiere in e7.",
      "t": "Tocca al Bianco. Vinci il pedone isolato.",
      "tag": "Lichess 7xMqW"
     },
     {
      "l": 3,
      "s": "18…&nbsp;c4 19.&nbsp;Txd7+ Txd7 20.&nbsp;Txd7+ Dxd7 21.&nbsp;Axd7 cxb3",
      "tito": "Un passo contro la donna",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r3r/p1qb1kpp/4pp2/2p5/B3P3/1QPR4/P1P2PPP/5RK1 w - -&quot;,&quot;prima&quot;:&quot;f1d1&quot;,&quot;linea&quot;:[&quot;c5c4&quot;,&quot;d3d7&quot;,&quot;d8d7&quot;,&quot;d1d7&quot;,&quot;c7d7&quot;,&quot;a4d7&quot;,&quot;c4b3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc52-59&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone isolato avanza in c4 e attacca la donna in b3. Il Bianco cattura tutto quello che può sulla colonna d, ma alla fine il pedone prende la donna.",
      "t": "Tocca al Nero. Guadagna materiale.",
      "tag": "Lichess 318fh"
     },
     {
      "l": 3,
      "s": "36…&nbsp;Dd4 37.&nbsp;Ac3 Dxc4",
      "tito": "Una donna in mezzo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1r1k1/3b2b1/6pp/1pqPp3/2B1P3/1R3P2/1Q4PP/2R1B2K w - -&quot;,&quot;prima&quot;:&quot;e1b4&quot;,&quot;linea&quot;:[&quot;c5d4&quot;,&quot;b4c3&quot;,&quot;d4c4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc52-60&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna nera era attaccata dall’alfiere in b4. Si sposta in d4, sostenuta dal pedone isolato, e attacca la donna bianca e l’alfiere in c4, che ora è nel mirino anche della torre in c8. Il Bianco non riesce a difendere tutto.",
      "t": "Tocca al Nero. Guadagna un pezzo.",
      "tag": "Lichess jNdCG"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: il pedone isolato",
  "gruppi": [
   {
    "istr": "I problemi vanno dal più facile al più difficile. In ciascuno un pedone isolato sostiene un pezzo, avanza al momento giusto o viene catturato.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q3r/1p1n1kpb/p1n5/2bp2PP/8/1B6/PPPPQ3/R1B1KR2 b Q -&quot;,&quot;prima&quot;:&quot;f7g8&quot;,&quot;linea&quot;:[&quot;b3d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere cattura il pedone isolato e dà matto. Il pedone copriva da solo la diagonale verso il re.&quot;,&quot;id&quot;:&quot;li-nkbQt&quot;,&quot;tit&quot;:&quot;Lichess nkbQt · difficoltà 925&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1r1k1/pp3p2/2p4p/q2p1p2/2nP1P1B/2P1P1R1/P5PP/1BR3K1 b - -&quot;,&quot;prima&quot;:&quot;g8h7&quot;,&quot;linea&quot;:[&quot;b1f5&quot;,&quot;h7h8&quot;,&quot;h4f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere cattura il pedone isolato in f5 con scacco, poi l’altro alfiere chiude in f6.&quot;,&quot;id&quot;:&quot;li-6dSGJ&quot;,&quot;tit&quot;:&quot;Lichess 6dSGJ · difficoltà 1165&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1b2/p2r1ppk/2p1p2B/4P2P/4N2P/8/PP2K1R1/8 b - -&quot;,&quot;prima&quot;:&quot;g7h6&quot;,&quot;linea&quot;:[&quot;e4f6&quot;,&quot;h7h8&quot;,&quot;g2g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone isolato in e5 sostiene il cavallo in f6, poi la torre dà matto in g8.&quot;,&quot;id&quot;:&quot;li-dcfWJ&quot;,&quot;tit&quot;:&quot;Lichess dcfWJ · difficoltà 1169&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1b2/pp1bk3/2n1pp2/2pp1nNB/5PQ1/2NP4/PPP5/R1B1K3 b Q -&quot;,&quot;prima&quot;:&quot;f6g5&quot;,&quot;linea&quot;:[&quot;g4g5&quot;,&quot;e7d6&quot;,&quot;c3b5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone isolato in f4 protegge la donna che cattura in g5.&quot;,&quot;id&quot;:&quot;li-hTtOE&quot;,&quot;tit&quot;:&quot;Lichess hTtOE · difficoltà 1221&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/ppp2p1p/6p1/2pNPb2/2P4R/3Q4/PP3K2/R7 b - -&quot;,&quot;prima&quot;:&quot;f5d3&quot;,&quot;linea&quot;:[&quot;d5f6&quot;,&quot;g8g7&quot;,&quot;h4h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone isolato in e5 sostiene il cavallo in f6.&quot;,&quot;id&quot;:&quot;li-BuCgm&quot;,&quot;tit&quot;:&quot;Lichess BuCgm · difficoltà 1238&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2Q1kb1r/2p3p1/3p3p/P2P4/1P3q2/2N2n2/5P1P/1R5K b - -&quot;,&quot;prima&quot;:&quot;e8f7&quot;,&quot;linea&quot;:[&quot;c8e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone isolato in d5 protegge la donna in e6, ed è matto.&quot;,&quot;id&quot;:&quot;li-I9jx8&quot;,&quot;tit&quot;:&quot;Lichess I9jx8 · difficoltà 1283&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/1pp2r1p/1P1p4/8/1P2PRp1/P5Pq/1B1Q3P/6K1 b - -&quot;,&quot;prima&quot;:&quot;f7f4&quot;,&quot;linea&quot;:[&quot;d2d5&quot;,&quot;f4f7&quot;,&quot;d5g5&quot;,&quot;f7g7&quot;,&quot;g5g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone in e4 sostiene la donna in d5, che poi passa in g5.&quot;,&quot;id&quot;:&quot;li-ghpgZ&quot;,&quot;tit&quot;:&quot;Lichess ghpgZ · difficoltà 1284&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr3r/pbp2ppp/1p2p3/2q1P3/P1N5/2P5/1P2QRPP/R6K b - -&quot;,&quot;prima&quot;:&quot;b7a6&quot;,&quot;linea&quot;:[&quot;c4d6&quot;,&quot;c8b8&quot;,&quot;e2a6&quot;,&quot;d8d6&quot;,&quot;e5d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo salta in d6 con scacco e scopre l’attacco della donna in a6. Se la torre lo cattura, il pedone in e5 riprende.&quot;,&quot;id&quot;:&quot;li-EQzO3&quot;,&quot;tit&quot;:&quot;Lichess EQzO3 · difficoltà 1371&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4Rb1r/5ppp/2pn1k2/3p4/3P2N1/5P2/6PP/1rB2RK1 b - -&quot;,&quot;prima&quot;:&quot;f6f5&quot;,&quot;linea&quot;:[&quot;e8e5&quot;,&quot;f5g6&quot;,&quot;e5g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre dà scacco in e5 protetta dal pedone isolato, poi matto in g5.&quot;,&quot;id&quot;:&quot;li-r4qfQ&quot;,&quot;tit&quot;:&quot;Lichess r4qfQ · difficoltà 1378&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q3r/pp3kpp/6n1/b1Bp1R2/8/1BPP3P/PP4P1/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;d8f6&quot;,&quot;linea&quot;:[&quot;b3d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere cattura in d5, e la donna inchiodata non può riprendere.&quot;,&quot;id&quot;:&quot;li-61U0L&quot;,&quot;tit&quot;:&quot;Lichess 61U0L · difficoltà 1519&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3kbnr/3q1ppb/p3p2p/2pNP3/Q4NPP/4B3/PPP2P2/2KR3R b kq -&quot;,&quot;prima&quot;:&quot;d7a4&quot;,&quot;linea&quot;:[&quot;d5c7&quot;,&quot;e8e7&quot;,&quot;e3c5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo scopre la torre, poi l’alfiere cattura il pedone isolato in c5 e dà matto.&quot;,&quot;id&quot;:&quot;li-1FuDD&quot;,&quot;tit&quot;:&quot;Lichess 1FuDD · difficoltà 1539&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;Qn1qkb1r/p4ppp/5n2/3p3b/3p4/4P3/PP1N1PPP/R1B1KB1R w KQk -&quot;,&quot;prima&quot;:&quot;e3d4&quot;,&quot;linea&quot;:[&quot;d8e7&quot;,&quot;d2e4&quot;,&quot;e7e4&quot;,&quot;c1e3&quot;,&quot;f8b4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone isolato in d5 sostiene la donna che cattura in e4.&quot;,&quot;id&quot;:&quot;li-cQ6fV&quot;,&quot;tit&quot;:&quot;Lichess cQ6fV · difficoltà 1716&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6r1/p2r1k2/1p3p2/3P4/4Qbqp/6P1/PP3P1P/2R1R1K1 b - -&quot;,&quot;prima&quot;:&quot;h4g3&quot;,&quot;linea&quot;:[&quot;e4e6&quot;,&quot;g4e6&quot;,&quot;d5e6&quot;,&quot;f7e8&quot;,&quot;e6d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna entra in e6 protetta dal pedone. Dopo il cambio il pedone passa in e6, dà scacco, attacca la torre in d7 e poi la cattura.&quot;,&quot;id&quot;:&quot;li-ODALJ&quot;,&quot;tit&quot;:&quot;Lichess ODALJ · difficoltà 1727&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k1nr/pp1b1ppp/1q2p3/4P3/4N3/3Q1N2/PP3bPP/R1B2K1R b kq -&quot;,&quot;prima&quot;:&quot;d7b5&quot;,&quot;linea&quot;:[&quot;e4d6&quot;,&quot;b6d6&quot;,&quot;d3b5&quot;,&quot;d6d7&quot;,&quot;b5d7&quot;,&quot;e8d7&quot;,&quot;f1f2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo si appoggia al pedone in e5 e costringe la donna a catturare, poi cade l’alfiere in b5.&quot;,&quot;id&quot;:&quot;li-0kVlq&quot;,&quot;tit&quot;:&quot;Lichess 0kVlq · difficoltà 1803&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r2b/ppp4k/3p4/3PpPRp/2P1Bq2/1P1K1p2/P7/6R1 b - -&quot;,&quot;prima&quot;:&quot;f3f2&quot;,&quot;linea&quot;:[&quot;g5h5&quot;,&quot;f4h6&quot;,&quot;f5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre cattura con scacco e apre la strada al pedone isolato, che dà matto con uno scacco di scoperta.&quot;,&quot;id&quot;:&quot;li-osYFM&quot;,&quot;tit&quot;:&quot;Lichess osYFM · difficoltà 1806&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3B4/3bR1pk/3R4/2npPp1p/5P2/1B2P3/1P4PP/r5K1 w - -&quot;,&quot;prima&quot;:&quot;g1f2&quot;,&quot;linea&quot;:[&quot;c5e4&quot;,&quot;f2f3&quot;,&quot;a1f1&quot;,&quot;f3e2&quot;,&quot;d7b5&quot;,&quot;b3c4&quot;,&quot;b5c4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo entra in e4 sostenuto dal pedone isolato, e il re bianco finisce nella rete.&quot;,&quot;id&quot;:&quot;li-98BY6&quot;,&quot;tit&quot;:&quot;Lichess 98BY6 · difficoltà 1877&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/2p3pp/r2q1p2/3PR3/1pQ5/8/PP4PP/2R3K1 b - -&quot;,&quot;prima&quot;:&quot;d6e5&quot;,&quot;linea&quot;:[&quot;d5d6&quot;,&quot;g8f8&quot;,&quot;d6c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone avanza in d6 e scopre lo scacco della donna, poi cattura in c7.&quot;,&quot;id&quot;:&quot;li-WmTC7&quot;,&quot;tit&quot;:&quot;Lichess WmTC7 · difficoltà 1902&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2krr3/Qp1b2pp/8/3P1p2/1P3q2/5N2/1P4PP/RN4K1 b - -&quot;,&quot;prima&quot;:&quot;f4e3&quot;,&quot;linea&quot;:[&quot;a7e3&quot;,&quot;e8e3&quot;,&quot;a1a8&quot;,&quot;c8c7&quot;,&quot;d5d6&quot;,&quot;c7d6&quot;,&quot;a8d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Dopo lo scambio delle donne il pedone isolato avanza con scacco e porta il re lontano dalla torre in d8.&quot;,&quot;id&quot;:&quot;li-B99zd&quot;,&quot;tit&quot;:&quot;Lichess B99zd · difficoltà 1965&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3q2r1/1p3p1k/p3b1rp/3p1p1N/5Q1P/2P2P2/PP4P1/3RR2K w - -&quot;,&quot;prima&quot;:&quot;d1d2&quot;,&quot;linea&quot;:[&quot;g6g4&quot;,&quot;f3g4&quot;,&quot;d8h4&quot;,&quot;h1g1&quot;,&quot;h4e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre entra in g4 sostenuta dal pedone in f5 e chiude la quarta traversa alla donna.&quot;,&quot;id&quot;:&quot;li-W5EYJ&quot;,&quot;tit&quot;:&quot;Lichess W5EYJ · difficoltà 2009&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r7/5k2/1pqp1pp1/p4n1p/2P1PR1P/8/6Q1/2R4K b - -&quot;,&quot;prima&quot;:&quot;f5e3&quot;,&quot;linea&quot;:[&quot;f4f6&quot;,&quot;f7f6&quot;,&quot;e4e5&quot;,&quot;f6e5&quot;,&quot;g2c6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre attira il re in f6. Il pedone isolato avanza con scacco e apre la diagonale alla donna, che cattura in c6.&quot;,&quot;id&quot;:&quot;li-8NKta&quot;,&quot;tit&quot;:&quot;Lichess 8NKta · difficoltà 2192&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Trova il pedone isolato e chiediti quali case controlla, chi lo difende e che cosa succede se si muove.&quot;},&quot;id&quot;:&quot;sc52-61&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
