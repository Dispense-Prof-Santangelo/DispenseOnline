/* SCACCHI, CAPITOLO 53 — testi originali. File generato da SCACCHI/generatori/cap53.py: non modificare a mano. */
LIBRO.capitoli.sc53.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "c4, d4",
     "tito": "Trova la coppia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r2q1rk1/pb2bppp/1pn1pn2/8/2PP4/2NB1N2/PB2QPPP/R4RK1 b - -&quot;,&quot;sol&quot;:[&quot;c4&quot;,&quot;d4&quot;],&quot;si&quot;:&quot;Sono affiancati e nessun pedone può difenderli.&quot;,&quot;aiuto&quot;:&quot;Cerca due pedoni sulla stessa traversa, senza compagni ai lati.&quot;,&quot;id&quot;:&quot;sc53-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulle colonne b ed e non ci sono pedoni bianchi. I pedoni f2, g2 e h2 sono uniti, il pedone a2 è isolato.",
     "t": "Tocca i due pedoni sospesi del Bianco."
    },
    {
     "l": 2,
     "s": "e3",
     "tito": "Sospesi oppure no?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;4k3/pp3ppp/4p3/8/2PP4/4P3/5PPP/4K3 w - -&quot;,&quot;sol&quot;:[&quot;e3&quot;],&quot;per&quot;:{&quot;f2&quot;:&quot;Il pedone f2 non è su una colonna accanto alla coppia.&quot;,&quot;c4&quot;:&quot;Questo fa parte della coppia. Cerca un compagno sulle colonne ai lati.&quot;,&quot;d4&quot;:&quot;Questo fa parte della coppia. Cerca un compagno sulle colonne ai lati.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;e3&quot;],&quot;fr&quot;:[[&quot;e3&quot;,&quot;d4&quot;]]},&quot;si&quot;:&quot;Un compagno sulla colonna vicina può difendere d4, e cambia tutto.&quot;,&quot;aiuto&quot;:&quot;Controlla le due colonne ai lati della coppia, la b e la e.&quot;,&quot;id&quot;:&quot;sc53-2&quot;}\"></div>",
     "nr": 1,
     "sv": "La definizione chiede che entrambe le colonne ai lati siano prive di pedoni amici. Qui il pedone e3 sostiene d4, e la coppia non è sospesa.",
     "t": "I pedoni in c4 e d4 sembrano sospesi, ma non lo sono. Tocca il pedone bianco che fa la differenza."
    },
    {
     "l": 1,
     "s": "1.&nbsp;Tc1",
     "tito": "Chi difende c4?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r3k1/pp3ppp/4p3/8/2PP4/8/P4PPP/R5K1 w - -&quot;,&quot;sol&quot;:[&quot;a1c1&quot;],&quot;no&quot;:{&quot;c4c5&quot;:&quot;Il pedone si salva, ma ha lasciato il compagno. In d4 resta un pedone arretrato.&quot;,&quot;d4d5&quot;:&quot;La coppia si spezza e il pedone c4 cade subito.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;c1&quot;,&quot;c4&quot;]],&quot;r&quot;:[&quot;c4&quot;]},&quot;si&quot;:&quot;Un pezzo deve fare la guardia a un pedone. È questa la debolezza dei pedoni sospesi.&quot;,&quot;altro&quot;:&quot;Quale pezzo bianco può mettersi sulla colonna c?&quot;,&quot;id&quot;:&quot;sc53-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Un pedone bianco potrebbe difendere c4 solo da b3 o da d3. Il pedone b non c’è più e il pedone d è già passato oltre. Tocca quindi alla torre.",
     "t": "La torre nera attacca il pedone in c4. Nessun pedone bianco può proteggerlo. Difendilo con un pezzo, senza muovere i pedoni."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Due pedoni affiancati si difendono a vicenda.&quot;,0,&quot;Il pedone difende in diagonale, in avanti.&quot;],[&quot;I pedoni sospesi del Nero si trovano spesso in c5 e d5.&quot;,1,&quot;Corrispondono a c4 e d4 per il Bianco.&quot;],[&quot;Le colonne c e d sono spesso semiaperte per chi combatte i pedoni sospesi.&quot;,1,&quot;I suoi pedoni su quelle colonne sono stati cambiati.&quot;],[&quot;Se i due pedoni sono sospesi, chi li possiede ha un pedone in meno.&quot;,0,&quot;È una questione di struttura, non di quantità. Il materiale di solito è pari.&quot;]],&quot;id&quot;:&quot;sc53-4&quot;}\"></div>",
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
     "s": "b4, c4, d4, e4",
     "tito": "Le quattro case",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4k3/p4ppp/8/2pp4/8/1P2P3/P4PPP/4K3 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b4&quot;,&quot;c4&quot;,&quot;d4&quot;,&quot;e4&quot;],&quot;si&quot;:&quot;Un cavallo bianco faticherà a trovare una casa al centro.&quot;,&quot;aiuto&quot;:&quot;I pedoni neri catturano verso il basso, in diagonale.&quot;,&quot;id&quot;:&quot;sc53-5&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone c5 controlla b4 e d4, il pedone d5 controlla c4 ed e4.",
     "t": "Tocca le quattro case controllate dai pedoni neri in c5 e d5."
    },
    {
     "l": 1,
     "s": "d5",
     "tito": "La casa perduta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;3r2k1/pp2nppp/4p3/2P5/3P4/5N2/P4PPP/3R2K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d5&quot;],&quot;si&quot;:&quot;È anche la casa davanti al pedone arretrato.&quot;,&quot;aiuto&quot;:&quot;Prima della spinta la controllava il pedone c.&quot;,&quot;id&quot;:&quot;sc53-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il pedone in c5 e l’altro in d4 nessun pedone bianco può più controllare d5.",
     "t": "Il Bianco ha spinto il pedone in c5. Tocca la casa che un pezzo nero può occupare senza essere più scacciato dai pedoni."
    },
    {
     "l": 1,
     "s": "27…&nbsp;c4+ 28.&nbsp;Rh1 cxd3",
     "tito": "Quando la spinta ha uno scopo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/q4pbp/6p1/2ppP3/P4P2/1P6/4Q1PP/1R3RK1 w - -&quot;,&quot;prima&quot;:&quot;e2d3&quot;,&quot;linea&quot;:[&quot;c5c4&quot;,&quot;g1h1&quot;,&quot;c4d3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone c avanza, attacca la donna in d3 e scopre la diagonale della donna nera, che dà scacco. Il re deve spostarsi e il pedone cattura la donna.",
     "t": "Tocca al Nero, che ha i pedoni sospesi in c5 e d5. Trova la spinta migliore.",
     "tag": "Lichess T6q2z"
    },
    {
     "l": 2,
     "s": "43.&nbsp;c5+ Rc6 44.&nbsp;Rxe2",
     "tito": "Una mossa intermedia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3k1p1p/3p1pp1/2PP4/3K1P1P/r3R1P1/8 b - -&quot;,&quot;prima&quot;:&quot;a2e2&quot;,&quot;linea&quot;:[&quot;c4c5&quot;,&quot;d6c6&quot;,&quot;d3e2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-8&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in e2 può essere catturata subito, ma il Nero prenderebbe in c4 con scacco. Il Bianco mette prima in salvo il pedone, con uno scacco che toglie al Nero il tempo di salvare la torre.",
     "t": "I pedoni bianchi in c4 e d4 sono sospesi e uno è attaccato. Trova l’ordine giusto delle mosse.",
     "tag": "Lichess SttH8"
    },
    {
     "l": 2,
     "s": "1…&nbsp;Ad5",
     "tito": "Il secondo attaccante",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r3k1/p4ppp/1pb1p3/8/2PP4/5N2/P4PPP/2R3K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c6d5&quot;],&quot;no&quot;:{&quot;c6b5&quot;:&quot;Anche da qui l’alfiere attacca c4, ma il pedone d4 rimane libero di avanzare.&quot;,&quot;c6f3&quot;:&quot;Il cambio è possibile, ma l’alfiere può fare di più contro c4.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;d5&quot;,&quot;c4&quot;,1],[&quot;c8&quot;,&quot;c4&quot;,1]],&quot;r&quot;:[&quot;c4&quot;]},&quot;si&quot;:&quot;Con pochi pezzi i pedoni sospesi si difendono con fatica. Il pedone c4 non può prendere in d5, perché cadrebbe la torre in c1.&quot;,&quot;altro&quot;:&quot;La casa davanti a d4 sembra controllata dal pedone c4. Quel pedone può davvero lasciare la colonna c?&quot;,&quot;id&quot;:&quot;sc53-9&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere attacca c4 insieme alla torre e chiude la strada al pedone d4. Il pedone c non può catturarlo, perché la torre in c1 resterebbe senza protezione e il Nero la prenderebbe con scacco.",
     "t": "La torre nera attacca già il pedone c4. Aggiungi l’alfiere all’attacco, nella casa davanti all’altro pedone sospeso."
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 1,
     "s": "1. d4 d5 2. c4 e6 3. Cc3 Cf6 4. Ag5 Ae7 5. e3 Cbd7 6. Cf3 0-0 7. Tc1 b6 8. cxd5 exd5 9. Ab5 Ab7 10. 0-0 a6 11. Aa4 c5 12. dxc5 bxc5",
     "tito": "Le due catture",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;gira&quot;:1,&quot;mosse&quot;:[&quot;d2d4&quot;,&quot;d7d5&quot;,&quot;c2c4&quot;,&quot;e7e6&quot;,&quot;b1c3&quot;,&quot;g8f6&quot;,&quot;c1g5&quot;,&quot;f8e7&quot;,&quot;e2e3&quot;,&quot;b8d7&quot;,&quot;g1f3&quot;,&quot;e8g8&quot;,&quot;a1c1&quot;,&quot;b7b6&quot;,&quot;c4d5&quot;,&quot;e6d5&quot;,&quot;f1b5&quot;,&quot;c8b7&quot;,&quot;e1g1&quot;,&quot;a7a6&quot;,&quot;b5a4&quot;,&quot;c7c5&quot;,&quot;d4c5&quot;,&quot;b6c5&quot;],&quot;note&quot;:{&quot;16&quot;:&quot;La colonna e non ha più pedoni neri.&quot;,&quot;24&quot;:&quot;Ora anche la colonna b è vuota.&quot;},&quot;si&quot;:&quot;I pedoni in c5 e d5 sono sospesi.&quot;,&quot;id&quot;:&quot;sc53-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone e cattura in d5 all’ottava mossa, il pedone b in c5 alla dodicesima.",
     "t": "Gioca sulla scacchiera le mosse scritte e osserva quando si svuotano le colonne e e b."
    },
    {
     "l": 2,
     "s": "12…&nbsp;Cxc5",
     "tito": "Pedoni sospesi, ma non adesso",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q1rk1/1b1nbppp/pp3n2/2pp2B1/B2P4/2N1PN2/PP3PPP/2RQ1RK1 w - -&quot;,&quot;prima&quot;:&quot;d4c5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d7c5&quot;],&quot;no&quot;:{&quot;b6c5&quot;:&quot;Così nascono i pedoni sospesi, ma è troppo presto. Dopo i cambi in d7 e in e7 il Bianco prende in d5 e guadagna un pedone.&quot;,&quot;e7c5&quot;:&quot;L’alfiere lascia il cavallo in f6 inchiodato e senza sostegno. Il Bianco cambia in d7 e poi in f6 e rovina l’arrocco.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;c5&quot;,&quot;a4&quot;,1]],&quot;g&quot;:[&quot;d5&quot;]},&quot;si&quot;:&quot;Prima di accettare i pedoni sospesi si guarda se i pezzi sono pronti.&quot;,&quot;altro&quot;:&quot;Quale pezzo può riprendere e attaccare subito l’alfiere in a4?&quot;,&quot;id&quot;:&quot;sc53-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il pedone nascono i pedoni sospesi in c5 e d5, ma i pezzi non sono pronti a difenderli. Il Bianco cambia in d7 e in e7 e poi prende in d5. Con il cavallo il pedone d5 resta isolato, però è ben difeso e l’alfiere in a4 è attaccato.",
     "t": "Il Bianco ha catturato in c5. Riprendi nel modo più prudente, cioè senza creare due pedoni che non sapresti difendere."
    },
    {
     "l": 2,
     "s": "13.&nbsp;Axd7",
     "tito": "Il sostegno da eliminare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q1rk1/1b1nbppp/p4n2/2pp2B1/B7/2N1PN2/PP3PPP/2RQ1RK1 w - -&quot;,&quot;sol&quot;:[&quot;a4d7&quot;],&quot;si&quot;:&quot;Senza i cavalli i pedoni restano soli.&quot;,&quot;altro&quot;:&quot;Quali pezzi neri difendono d5 e c5? Quale puoi catturare?&quot;,&quot;id&quot;:&quot;sc53-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo il cambio in d7 il pedone d5 perde un difensore. Se il cavallo riprende, seguono il cambio in e7 e la cattura in d5.",
     "t": "I pedoni neri sono appena diventati sospesi. Trova il cambio che permette di guadagnarne uno."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;I pedoni sospesi sul centro nascono di solito da due catture verso il centro.&quot;,1,&quot;Così si svuotano le colonne b ed e.&quot;],[&quot;Nascono solo per il Nero.&quot;,0,&quot;Nella partita del paragrafo 8 li avrà il Bianco.&quot;],[&quot;Prima di accettarli bisogna guardare se i pezzi sono pronti a difenderli.&quot;,1,&quot;Altrimenti uno dei due cade subito.&quot;],[&quot;Una ripresa di pezzo in c5 avrebbe lasciato isolato il pedone in d5.&quot;,1,&quot;Il pedone b sarebbe rimasto in b6, lontano da d5.&quot;]],&quot;id&quot;:&quot;sc53-13&quot;}\"></div>",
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
     "s": "c4 e d4",
     "tito": "Il lavoro dei pedoni bianchi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/p4ppp/8/2pp4/8/1P2PN2/PBQ1BPPP/2RR2K1 w - -&quot;,&quot;sol&quot;:[&quot;c4&quot;,&quot;d4&quot;],&quot;si&quot;:&quot;Così la coppia nera non può avanzare senza farsi cambiare.&quot;,&quot;aiuto&quot;:&quot;Sono le case in cui i pedoni neri arriverebbero con una spinta.&quot;,&quot;id&quot;:&quot;sc53-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone b3 controlla c4, il pedone e3 controlla d4. Se un pedone nero avanza può essere cambiato.",
     "t": "Tocca le due case davanti ai pedoni neri che sono controllate dai pedoni bianchi."
    },
    {
     "l": 2,
     "s": "d1",
     "tito": "La torre giusta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;6k1/p4ppp/8/2pp4/8/1P2PN2/PBQ1BPPP/2R3K1 w - -&quot;,&quot;pezzo&quot;:&quot;wR&quot;,&quot;sol&quot;:[&quot;d1&quot;],&quot;no&quot;:{&quot;e1&quot;:&quot;Davanti alla torre ci sono pezzi e pedoni bianchi, e nessun bersaglio.&quot;,&quot;f1&quot;:&quot;La colonna f è chiusa dai propri pedoni.&quot;,&quot;b1&quot;:&quot;Sulla colonna b non ci sono pedoni sospesi da attaccare.&quot;},&quot;altro&quot;:&quot;Il secondo pedone sospeso è in d5. Quale colonna ci arriva?&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;c1&quot;,&quot;c5&quot;,1],[&quot;d1&quot;,&quot;d5&quot;,1]],&quot;r&quot;:[&quot;c5&quot;,&quot;d5&quot;]},&quot;si&quot;:&quot;Ogni torre ha davanti un bersaglio e lega un pezzo nero alla difesa.&quot;,&quot;id&quot;:&quot;sc53-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Le colonne c e d sono semiaperte per il Bianco e portano ai due pedoni. Una torre è già in c1 contro c5, l’altra in d1 attacca d5. Così tutti e due i pedoni sono sotto pressione.",
     "t": "Una torre bianca guarda già il pedone c5. Metti l’altra nella casa della <b>prima traversa</b> da cui attacca il secondo pedone sospeso."
    },
    {
     "l": 1,
     "s": "39…&nbsp;fxe4+ 40.&nbsp;Re3 Txf1",
     "tito": "Attaccato e catturato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r2/p6p/1ppk4/5pp1/P2P4/3KP1P1/1P5P/5R2 w - -&quot;,&quot;prima&quot;:&quot;e3e4&quot;,&quot;linea&quot;:[&quot;f5e4&quot;,&quot;d3e3&quot;,&quot;f8f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone f cattura in e4 con scacco e apre la strada alla torre in f8, che attacca quella bianca in f1. Il re deve muovere e la torre è perduta.",
     "t": "I pedoni bianchi in d4 ed e4 non hanno vicini. Tocca al Nero.",
     "tag": "Lichess Gwyd4"
    },
    {
     "l": 2,
     "s": "18.&nbsp;Dxd5+ Rh8 19.&nbsp;Dxd3 Cxg5 20.&nbsp;Axg5",
     "tito": "Un pedone senza guardie",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/ppq3pn/2n5/2Ppp1N1/4b3/1QP5/P4PPP/R1B2RK1 b - -&quot;,&quot;prima&quot;:&quot;e4d3&quot;,&quot;linea&quot;:[&quot;b3d5&quot;,&quot;g8h8&quot;,&quot;d5d3&quot;,&quot;h7g5&quot;,&quot;c1g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-17&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna prende il pedone in d5 con scacco e attacca anche l’alfiere in d3. Dopo la mossa del re l’alfiere cade.",
     "t": "I pedoni neri in d5 ed e5 sono sospesi. Tocca al Bianco.",
     "tag": "Lichess 5iC2N"
    },
    {
     "l": 3,
     "s": "20.&nbsp;Cxc4 Txe2 21.&nbsp;Cxd6+ Rf8 22.&nbsp;Txe2",
     "tito": "Una cattura che ne prepara un’altra",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3r1k1/1bq3pp/p2b1p2/2p1N3/3p1B2/1Q6/PPP1RPPP/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;c5c4&quot;,&quot;linea&quot;:[&quot;e5c4&quot;,&quot;e8e2&quot;,&quot;c4d6&quot;,&quot;g8f8&quot;,&quot;e1e2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo prende in c4 e apre la diagonale alla donna in b3. Il Nero cambia una torre, ma il cavallo cattura l’alfiere in d6 con scacco di scoperta, e poi il Bianco riprende la torre.",
     "t": "I pedoni neri in c4 e d4 sono avanzati insieme, ma uno si può prendere. Tocca al Bianco.",
     "tag": "Lichess K4Guv"
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 2,
     "s": "5…&nbsp;Cxd4",
     "tito": "Un’occasione mancata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r2rk1/p1q2ppp/1pn1pb2/8/P1PP4/1Q2BN2/5PPP/R1R3K1 w - -&quot;,&quot;prima&quot;:&quot;e3g5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c6d4&quot;],&quot;no&quot;:{&quot;f6d4&quot;:&quot;Si guadagna un pedone, ma c’è una cattura ancora più forte, che attacca anche la donna.&quot;,&quot;f6g5&quot;:&quot;Buona, ma la cattura del cavallo in d4 è più forte, perché attacca subito la donna.&quot;},&quot;si&quot;:&quot;Il pedone sospeso cade.&quot;,&quot;altro&quot;:&quot;Quale cattura attacca anche la donna bianca?&quot;,&quot;id&quot;:&quot;sc53-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo prende il pedone e attacca la donna in b3. Se il cavallo bianco riprende, l’alfiere nero cattura in g5 e attacca la torre in c1. Anche le catture con l’alfiere in d4 e in g5 sono buone, ma rendono un po’ meno.",
     "t": "Il Bianco ha portato l’alfiere in g5 e ha lasciato d4 poco difeso. Trova la mossa che Kotov non giocò."
    },
    {
     "l": 2,
     "s": "c1, d3",
     "tito": "Al servizio di un pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2r2rk1/p1q2ppp/1p2pb2/n5B1/P1PP4/3Q1N2/5PPP/R1R3K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c1&quot;,&quot;d3&quot;],&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;d3&quot;,&quot;c4&quot;],[&quot;c1&quot;,&quot;c4&quot;]]},&quot;si&quot;:&quot;Due dei pezzi migliori del Bianco fanno la guardia a un pedone.&quot;,&quot;aiuto&quot;:&quot;Cerca lungo la colonna c e lungo le diagonali che arrivano in c4.&quot;,&quot;id&quot;:&quot;sc53-20&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in d3 protegge c4 in diagonale, la torre in c1 lo protegge da dietro. Finché restano lì non possono fare altro.",
     "t": "Il pedone c4 è attaccato dal cavallo in a5. Tocca i due pezzi bianchi che lo difendono."
    },
    {
     "l": 1,
     "s": "d6",
     "tito": "La casa del bloccatore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2rq3k/p1r2p1p/1p1npp2/3P3P/P1P3Q1/2R2N2/5PP1/2R3K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d6&quot;],&quot;si&quot;:&quot;Dal cavallo in d6 dipende tutta la strategia del Nero.&quot;,&quot;aiuto&quot;:&quot;È la casa davanti al pedone.&quot;,&quot;id&quot;:&quot;sc53-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Davanti al pedone in d5 c’è la casa d6. Il cavallo la occupa e da lì attacca anche c4.",
     "t": "Il pedone d è appena avanzato. Tocca la casa in cui un pezzo nero lo tiene bloccato."
    },
    {
     "l": 2,
     "s": "14…&nbsp;e5",
     "tito": "Senza cambiare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2rq3k/p1r2p1p/1p1npp2/7P/P1PP2Q1/2R2N2/5PP1/2R3K1 w - -&quot;,&quot;prima&quot;:&quot;d4d5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e6e5&quot;],&quot;no&quot;:{&quot;e6d5&quot;:&quot;Il cambio toglie al Bianco il pedone arretrato in c4, che è il bersaglio migliore.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;c5&quot;],&quot;r&quot;:[&quot;c4&quot;],&quot;b&quot;:[&quot;d5&quot;]},&quot;si&quot;:&quot;La coppia si è disunita, e il pedone rimasto indietro è debole.&quot;,&quot;altro&quot;:&quot;Il pedone e6 è attaccato. Invece di prendere può avanzare.&quot;,&quot;id&quot;:&quot;sc53-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Con la spinta in e5 il pedone d5 rimane fermo davanti al cavallo, il pedone c4 resta arretrato e la casa c5, che nessun pedone bianco controlla più, aspetta una torre nera.",
     "t": "Il Bianco ha spinto in d5 e propone il cambio. Rispondi con una mossa di pedone che lo evita e lascia c4 senza compagno."
    },
    {
     "l": 1,
     "s": "20…&nbsp;Dxh5",
     "tito": "Il raccolto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r4k/p4p1p/1p3p2/2rPp1qP/P1Pn4/2R3P1/4QPN1/3R2K1 w - -&quot;,&quot;prima&quot;:&quot;e2f1&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g5h5&quot;],&quot;si&quot;:&quot;Il cedimento è arrivato lontano dai pedoni sospesi.&quot;,&quot;altro&quot;:&quot;Guarda che cosa attacca la donna in g5.&quot;,&quot;id&quot;:&quot;sc53-23&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna prende il pedone h5 senza rischi. Il cavallo in d4 domina il centro.",
     "t": "I pezzi bianchi sono tutti in difesa. Trova il pedone che nessuno protegge."
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 2,
     "s": "1.&nbsp;b4",
     "tito": "Il colpo di lato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rn3rk1/pb2bpp1/4qn1p/2pp4/8/1P3NP1/PBQNPPBP/2R2RK1 w - -&quot;,&quot;sol&quot;:[&quot;b3b4&quot;],&quot;si&quot;:&quot;Il pedone c5 deve decidere.&quot;,&quot;altro&quot;:&quot;Quale pedone bianco può attaccare c5?&quot;,&quot;id&quot;:&quot;sc53-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone costringe la coppia a dividersi. Se il Nero cattura, la donna entra in c7 e la casa d4 è libera per i pezzi bianchi.",
     "t": "I pezzi bianchi sono pronti. Trova la spinta che attacca i pedoni sospesi."
    },
    {
     "l": 1,
     "s": "1…&nbsp;d4",
     "tito": "La risposta all’errore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r2rk1/p3qp2/1n3npp/2pp4/8/2N1P1N1/PPQ2PPP/2RR2K1 w - -&quot;,&quot;prima&quot;:&quot;e3e4&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d5d4&quot;],&quot;si&quot;:&quot;L’avanzata guadagna un tempo.&quot;,&quot;altro&quot;:&quot;Invece di cambiare, un pedone può avanzare e attaccare un pezzo.&quot;,&quot;id&quot;:&quot;sc53-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca il cavallo, diventa passato e resta difeso dal compagno in c5.",
     "t": "Il Bianco ha spinto troppo presto in e4. Trova la mossa che lo dimostra."
    },
    {
     "l": 3,
     "s": "8…&nbsp;g5 9.&nbsp;Dxh5 Th6",
     "tito": "La donna senza ritorno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/p3qp2/1nrr2pQ/2p1n2p/3pP3/1P3P2/P3N1PP/2RR1NK1 w - -&quot;,&quot;prima&quot;:&quot;h2h3&quot;,&quot;linea&quot;:[&quot;g6g5&quot;,&quot;h6h5&quot;,&quot;d6h6&quot;],&quot;gira&quot;:1,&quot;no&quot;:{&quot;d4d3&quot;:&quot;È una buona spinta, ma la donna bianca si può catturare.&quot;},&quot;si&quot;:&quot;La donna non ha più case.&quot;,&quot;altro&quot;:&quot;Chiudi prima la diagonale fra h6 e d2.&quot;,&quot;id&quot;:&quot;sc53-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in g5 chiude alla donna la via del ritorno sulla diagonale. In h5 la donna viene catturata dalla torre che si sposta lungo la sesta traversa. Se la donna prende la torre, il Nero riprende con l’altra.",
     "t": "Il Bianco non ha visto il pericolo e ha giocato il pedone in h3. Cattura la donna."
    },
    {
     "l": 2,
     "s": "1.&nbsp;b3",
     "tito": "Prima trattenerli",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r2rk1/p3qp2/1n3npp/2pp4/8/2N1P1N1/PPQ2PPP/2RR2K1 w - -&quot;,&quot;sol&quot;:[&quot;b2b3&quot;],&quot;no&quot;:{&quot;e3e4&quot;:&quot;È la spinta affrettata vista nel paragrafo. Il pedone d5 avanza e attacca il cavallo in c3.&quot;,&quot;b2b4&quot;:&quot;Il pedone si offre al cambio e dopo la cattura il cavallo in c3 è attaccato.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;b3&quot;,&quot;e3&quot;],&quot;fr&quot;:[[&quot;b3&quot;,&quot;c4&quot;],[&quot;e3&quot;,&quot;d4&quot;]]},&quot;si&quot;:&quot;Prima si trattengono i pedoni, poi si attaccano.&quot;,&quot;altro&quot;:&quot;Da quale casa un pedone bianco controlla c4?&quot;,&quot;id&quot;:&quot;sc53-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il pedone in b3 il pedone c5 non può più avanzare senza essere preso. Il pedone e3 fa lo stesso lavoro con d4. Le torri possono poi aumentare la pressione, e la posizione è in equilibrio.",
     "t": "Il pedone e3 controlla già d4. Gioca la spinta che controlla anche c4 e trattiene tutta la coppia nera."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La spinta in b4 funziona in ogni posizione.&quot;,0,&quot;Serve che i pezzi siano pronti e che il pedone c5 non possa avanzare con guadagno di tempo.&quot;],[&quot;Dopo il cambio in c5 il pedone d5 resta isolato.&quot;,1,&quot;Il suo unico vicino non c’è più.&quot;],[&quot;Un pedone passato in d4, difeso da c5, è un punto debole.&quot;,0,&quot;È un punto di forza, perché il compagno lo sostiene.&quot;],[&quot;Un cavallo in c3 può subire l’avanzata del pedone in d4.&quot;,1,&quot;Viene attaccato e deve spostarsi.&quot;]],&quot;id&quot;:&quot;sc53-28&quot;}\"></div>",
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
     "s": "4.&nbsp;Axh7+ Rxh7 5.&nbsp;Txd5",
     "tito": "Il pedone intoccabile",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rq1rk1/pb2bppp/1p6/n2P4/8/3B1N2/PB2QPPP/3R1RK1 b - -&quot;,&quot;prima&quot;:&quot;d8d5&quot;,&quot;linea&quot;:[&quot;d3h7&quot;,&quot;g8h7&quot;,&quot;d1d5&quot;],&quot;no&quot;:{&quot;e2e7&quot;:&quot;Si guadagna l’alfiere rimasto senza difesa, ma c’è un bersaglio molto più grande.&quot;},&quot;si&quot;:&quot;Un attacco di scoperta sulla colonna d.&quot;,&quot;altro&quot;:&quot;Che cosa c’è fra la torre in d1 e la donna nera?&quot;,&quot;id&quot;:&quot;sc53-29&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si sacrifica in h7 con scacco e scopre la torre in d1. Il re cattura, ma la donna in d5 è perduta.",
     "t": "Il Nero ha preso il pedone in d5 con la donna. Mostra perché era un errore."
    },
    {
     "l": 2,
     "s": "2.&nbsp;Cxd5",
     "tito": "Continuare la rottura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2rq1rk1/pb2bppp/1p2pn2/n2P4/2P5/2NB1N2/PB2QPPP/3R1RK1 b - -&quot;,&quot;prima&quot;:&quot;e6d5&quot;,&quot;sol&quot;:[&quot;c3d5&quot;],&quot;no&quot;:{&quot;c4d5&quot;:&quot;Il Bianco riprende il pedone, ma il cavallo in c3 chiude ancora la diagonale di b2.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;b2&quot;,&quot;f6&quot;,1]]},&quot;si&quot;:&quot;L’alfiere in b2 ora vede f6 e il cavallo è al centro.&quot;,&quot;altro&quot;:&quot;Che cosa c’è ancora fra l’alfiere in b2 e il cavallo in f6?&quot;,&quot;id&quot;:&quot;sc53-30&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo riprende e lascia la casa c3. La diagonale dell’alfiere in b2 è tutta libera fino a f6, dove si trova un difensore del re. Il pedone d4, che la chiudeva, non c’è più.",
     "t": "Il pedone d ha aperto la strada e il Nero lo ha preso. Riprendi in modo da liberare anche la diagonale dell’alfiere in b2."
    },
    {
     "l": 2,
     "s": "28.&nbsp;d6+ Rh7 29.&nbsp;Th1+ Dh6+ 30.&nbsp;Txh6+",
     "tito": "Una spinta con scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/1p1b2q1/p5p1/2pPb3/2B1P3/8/PP2Q1P1/2K2R2 b - -&quot;,&quot;prima&quot;:&quot;a8f8&quot;,&quot;linea&quot;:[&quot;d5d6&quot;,&quot;g8h7&quot;,&quot;f1h1&quot;,&quot;g7h6&quot;,&quot;h1h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d6 scopre l’alfiere in c4, che dà scacco. Il re va in h7, la torre dà scacco in h1 e il Nero può soltanto interporre la donna.",
     "t": "I pedoni bianchi in d5 ed e4 sono liberi di avanzare. Trova la spinta giusta.",
     "tag": "Lichess bVdLI"
    },
    {
     "l": 2,
     "s": "44.&nbsp;e5 Rf7 45.&nbsp;e6+ Re7 46.&nbsp;exd7",
     "tito": "Avanza quello di dietro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/2r3pp/p7/1p1P4/4P3/7P/6PK/3R4 b - -&quot;,&quot;prima&quot;:&quot;c7d7&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;g8f7&quot;,&quot;e5e6&quot;,&quot;f7e7&quot;,&quot;e6d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone raggiunge il compagno e minaccia la spinta in e6, che attacca la torre in d7. Se il re si avvicina, la spinta arriva con scacco e la torre è perduta.",
     "t": "Tocca al Bianco. I pedoni d5 ed e4 non hanno vicini, ma possono sostenersi.",
     "tag": "Lichess oTf8x"
    },
    {
     "l": 3,
     "s": "27…&nbsp;d4+ 28.&nbsp;Ag2 Cf2+ 29.&nbsp;Dxf2 Dxf2",
     "tito": "La diagonale dietro al pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;b5k1/7p/p4Q2/2pp4/8/2Pnq1PB/7P/R5K1 w - -&quot;,&quot;prima&quot;:&quot;g1h1&quot;,&quot;linea&quot;:[&quot;d5d4&quot;,&quot;h3g2&quot;,&quot;d3f2&quot;,&quot;f6f2&quot;,&quot;e3f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-33&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in d4 apre la grande diagonale all’alfiere in a8, che dà scacco al re in h1. Il Bianco si interpone, ma lo scacco del cavallo in f2 costringe la donna a catturare, e la donna nera la riprende.",
     "t": "Tocca al Nero, con i pedoni sospesi in c5 e d5. Quale linea conviene aprire?",
     "tag": "Lichess wCM4b"
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 1,
     "s": "La diagonale da b2 a g7.",
     "tito": "Quale linea si apre?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2r1r1k1/pb2bppp/1pn1pn2/3P4/2P2q2/2N2N2/PB2QPPP/1BRR2K1 b - -&quot;,&quot;sol&quot;:[&quot;b2&quot;],&quot;si&quot;:&quot;L’alfiere punta verso g7.&quot;,&quot;aiuto&quot;:&quot;È un pezzo in fianchetto.&quot;,&quot;id&quot;:&quot;sc53-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il pedone in d4 l’alfiere era chiuso. Dopo la spinta guarda f6 e g7, attraverso il cavallo in c3 che può spostarsi con guadagno di tempo.",
     "t": "Keres ha spinto il pedone in d5. Tocca il pezzo bianco che era chiuso dal pedone in d4 e ora torna attivo sulla diagonale."
    },
    {
     "l": 2,
     "s": "16.&nbsp;d5",
     "tito": "Il segnale d’attacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r1r1k1/pb2bppp/1pnqpn2/8/2PP4/2N2N2/PB2QPPP/1BRR2K1 b - -&quot;,&quot;prima&quot;:&quot;d6f4&quot;,&quot;sol&quot;:[&quot;d4d5&quot;],&quot;no&quot;:{&quot;c3e4&quot;:&quot;È una mossa giocabile, ma lascia al Nero il tempo di attaccare c4.&quot;},&quot;si&quot;:&quot;La coppia passa all’attacco.&quot;,&quot;altro&quot;:&quot;Quale dei due pedoni sospesi può aprire più linee?&quot;,&quot;id&quot;:&quot;sc53-35&quot;}\"></div>",
     "nr": 1,
     "sv": "I pezzi bianchi sono schierati e la donna nera è finita in f4. La rottura apre la colonna d e la diagonale dell’alfiere in b2.",
     "t": "La donna nera è appena arrivata in f4. Trova la mossa di Keres."
    },
    {
     "l": 2,
     "s": "24.&nbsp;Cxf7 Rxf7 25.&nbsp;De6#",
     "tito": "Se il pedone va in g6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1nr2bk1/pb3ppp/1p5q/3P2N1/4Q3/8/PB3PPP/1B1R2K1 b - -&quot;,&quot;prima&quot;:&quot;g7g6&quot;,&quot;linea&quot;:[&quot;g5f7&quot;,&quot;g8f7&quot;,&quot;e4e6&quot;],&quot;si&quot;:&quot;Il pedone d5, uno dei due sospesi, sostiene il matto.&quot;,&quot;altro&quot;:&quot;Attira il re in f7.&quot;,&quot;id&quot;:&quot;sc53-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo si sacrifica in f7. Se il re cattura, la donna entra in e6. Il pedone d5 protegge la donna, l’alfiere in b2 controlla g7 e quello nero in f8 chiude la strada al suo stesso re.",
     "t": "In questa variante il Nero difende h7 con il pedone in g6. Matto in due mosse, se il re accetta il sacrificio."
    },
    {
     "l": 2,
     "s": "Il cavallo in b8 e la torre in c8.",
     "tito": "I pezzi che non giocano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;1nr2bk1/pb3ppp/1p5q/3P2N1/4Q3/8/PB3PPP/1B1R2K1 b - -&quot;,&quot;sol&quot;:[&quot;b8&quot;,&quot;c8&quot;],&quot;si&quot;:&quot;La perdita di tempo del cavallo si fa sentire.&quot;,&quot;aiuto&quot;:&quot;Sono sul lato di donna.&quot;,&quot;id&quot;:&quot;sc53-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha quattro pezzi sulla scacchiera oltre al re e all’alfiere in b7, ma due sono fermi sull’ottava traversa mentre il Bianco attacca con tutti i suoi.",
     "t": "Il Bianco attacca f7 e h7. Tocca i due pezzi neri sull’ottava traversa, oltre al re e all’alfiere, che non aiutano la difesa."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Prima di spingere in d5 Keres ha messo in gioco tutti i pezzi.&quot;,1,&quot;Le due torri, gli alfieri e la donna erano già schierati.&quot;],[&quot;Dopo il cambio in d5 i pedoni bianchi sono ancora sospesi.&quot;,0,&quot;È rimasto un pedone solo, in d5.&quot;],[&quot;Il pedone d5 ha tolto spazio ai pezzi neri.&quot;,1,&quot;Controllava c6 ed e6 e ha scacciato il cavallo.&quot;],[&quot;Keres ha vinto nel finale grazie al pedone passato.&quot;,0,&quot;Ha vinto con l’attacco al re.&quot;]],&quot;id&quot;:&quot;sc53-38&quot;}\"></div>",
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
     "l": 2,
     "s": "2…&nbsp;d4",
     "tito": "Togliere l’ostacolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r1rk1/p3qp1p/2bb2p1/2pp4/8/1P2PN2/PBQn1PPP/2R2RK1 w - -&quot;,&quot;prima&quot;:&quot;f3d2&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d5d4&quot;],&quot;no&quot;:{&quot;c5c4&quot;:&quot;Si muove il pedone sbagliato. L’alfiere in c6 resta chiuso.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;c6&quot;,&quot;g2&quot;,1],[&quot;d6&quot;,&quot;h2&quot;,1]],&quot;r&quot;:[&quot;g2&quot;,&quot;h2&quot;]},&quot;si&quot;:&quot;Gli alfieri puntano su g2 e h2.&quot;,&quot;altro&quot;:&quot;Quale pedone nero si trova sulla diagonale dell’alfiere in c6?&quot;,&quot;id&quot;:&quot;sc53-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d5 chiudeva la strada all’alfiere in c6. Dopo la spinta tutti e due gli alfieri guardano l’arrocco, uno verso g2 e l’altro verso h2.",
     "t": "L’alfiere in d6 vede già h2. Trova la spinta di Tarrasch che apre la strada anche all’altro alfiere."
    },
    {
     "l": 3,
     "s": "6…&nbsp;Dg4+ 7.&nbsp;Rh1 Td5",
     "tito": "Se il re accetta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1rk1/p4p1p/6p1/2p5/3P3q/1P6/PBQN1Pb1/2R2RK1 w - -&quot;,&quot;prima&quot;:&quot;g1g2&quot;,&quot;linea&quot;:[&quot;h4g4&quot;,&quot;g2h1&quot;,&quot;d8d5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Torre e donna danno matto sulla colonna h.&quot;,&quot;altro&quot;:&quot;Dopo lo scacco, quale torre può raggiungere la colonna h?&quot;,&quot;id&quot;:&quot;sc53-40&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco e controlla la colonna g. La torre arriva in d5 e minaccia il matto in h5. Il Bianco può evitarlo solo dando la donna.",
     "t": "In questa variante il re cattura il secondo alfiere. Trova lo scacco e la mossa tranquilla che decide."
    },
    {
     "l": 3,
     "s": "12…&nbsp;Dg3+ 13.&nbsp;Rd2 Df2+ 14.&nbsp;Rd1 De2#",
     "tito": "Una strada più breve",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/p6p/6p1/2pP1p2/4r3/1PQ1KP2/PB4q1/2R2b2 w - -&quot;,&quot;prima&quot;:&quot;f3e4&quot;,&quot;linea&quot;:[&quot;g2g3&quot;,&quot;e3d2&quot;,&quot;g3f2&quot;,&quot;d2d1&quot;,&quot;f2e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Tre scacchi di donna.&quot;,&quot;altro&quot;:&quot;Comincia con uno scacco che spinge il re verso la prima traversa.&quot;,&quot;id&quot;:&quot;sc53-41&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna insegue il re da sola. L’alfiere in f1 protegge la casa del matto.",
     "t": "Qui Tarrasch continuò con il pedone in f4, che vince lo stesso. Trova il matto in tre mosse."
    },
    {
     "l": 1,
     "s": "16…&nbsp;Ab5#",
     "tito": "L’ultimo scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4r1k1/p6p/4K1p1/2pP4/4P3/1PQ5/PB5q/2R2b2 w - -&quot;,&quot;prima&quot;:&quot;e6d7&quot;,&quot;sol&quot;:[&quot;f1b5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re ha attraversato tutta la scacchiera.&quot;,&quot;altro&quot;:&quot;L’alfiere in f1 è lontano, ma la sua diagonale è libera.&quot;,&quot;id&quot;:&quot;sc53-42&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere va in b5 e dà matto. La torre in e8 controlla la colonna e e l’ottava traversa, la donna in h2 le case scure sulla diagonale fino a c7.",
     "t": "Il re bianco è finito in d7. Dai matto in una mossa."
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 2,
     "s": "3.&nbsp;Axh7+ Rxh7 4.&nbsp;Txd5",
     "tito": "La donna in trappola",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/p2qbppp/1pn5/3PB3/b7/3B1N2/P2RQPPP/1R4K1 b - -&quot;,&quot;prima&quot;:&quot;d7d5&quot;,&quot;linea&quot;:[&quot;d3h7&quot;,&quot;g8h7&quot;,&quot;d2d5&quot;],&quot;si&quot;:&quot;Lo stesso motivo visto nel paragrafo 7.&quot;,&quot;altro&quot;:&quot;Quale pezzo può lasciare la colonna d dando scacco?&quot;,&quot;id&quot;:&quot;sc53-43&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere libera la colonna d con uno scacco. Il re deve prendere e la torre cattura la donna.",
     "t": "In questa variante il Nero ha preso in d5 con la donna. Approfittane."
    },
    {
     "l": 2,
     "s": "4.&nbsp;De4",
     "tito": "Due bersagli",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r4rk1/p3bppp/1p1qp3/2PPN3/b7/3B4/P2RQPPP/1R4K1 b - -&quot;,&quot;prima&quot;:&quot;d6c5&quot;,&quot;sol&quot;:[&quot;e2e4&quot;],&quot;no&quot;:{&quot;d5e6&quot;:&quot;Anche questa cattura è buona, ma dopo g6 il Nero para il matto. C’è una mossa che attacca due bersagli.&quot;,&quot;e5f7&quot;:&quot;Il sacrificio dà qualcosa, ma il doppio attacco vince un pezzo intero.&quot;},&quot;si&quot;:&quot;Per questo Szabó riprese con il pedone.&quot;,&quot;altro&quot;:&quot;Da quale casa la donna vede sia h7 sia a4?&quot;,&quot;id&quot;:&quot;sc53-44&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna minaccia il matto in h7 e attacca l’alfiere in a4 lungo la quarta traversa. Il Nero può parare una sola minaccia.",
     "t": "In questa variante la donna nera ha preso il pedone in c5. Trova il doppio attacco."
    },
    {
     "l": 3,
     "s": "5.&nbsp;dxe6+ Rg8 6.&nbsp;Axh7+ Rxh7 7.&nbsp;Txd6",
     "tito": "Se riprende il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/p3bNpp/3qp3/2pP4/b7/3B4/P2RQPPP/1R4K1 b - -&quot;,&quot;prima&quot;:&quot;g8f7&quot;,&quot;linea&quot;:[&quot;d5e6&quot;,&quot;f7g8&quot;,&quot;d3h7&quot;,&quot;g8h7&quot;,&quot;d2d6&quot;],&quot;no&quot;:{&quot;e2h5&quot;:&quot;Lo scacco è buono, ma non sfrutta la torre in d2 che guarda la donna.&quot;},&quot;si&quot;:&quot;Due scacchi per aprire la colonna d.&quot;,&quot;altro&quot;:&quot;Fra la torre in d2 e la donna in d6 ci sono due pezzi bianchi. Spostali con guadagno di tempo.&quot;,&quot;id&quot;:&quot;sc53-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone cattura con scacco e apre la colonna d. Poi l’alfiere si sposta in h7, ancora con scacco, e la torre in d2 può prendere la donna.",
     "t": "In questa variante il cavallo in f7 viene preso dal re. Guadagna la donna in tre mosse."
    },
    {
     "l": 3,
     "s": "10.&nbsp;Tb8+ Td8 11.&nbsp;Txd8+ Axd8 12.&nbsp;De8+ Axe8 13.&nbsp;fxe8=D#",
     "tito": "L’ultima minaccia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/p2rbPpp/7q/2p5/b3Q3/3B4/PR3PPP/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;h6h4&quot;,&quot;linea&quot;:[&quot;b2b8&quot;,&quot;d7d8&quot;,&quot;b8d8&quot;,&quot;e7d8&quot;,&quot;e4e8&quot;,&quot;a4e8&quot;,&quot;f7e8q&quot;],&quot;si&quot;:&quot;Il pedone d, partito da d4, ha finito la sua corsa in e8.&quot;,&quot;altro&quot;:&quot;Comincia con la torre. Alla fine servirà un sacrificio nella casa di promozione.&quot;,&quot;id&quot;:&quot;sc53-46&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre entra in b8 e costringe quella nera a interporsi. Dopo il cambio la donna si sacrifica in e8 e il pedone, arrivato fino a f7, promuove dando matto.",
     "t": "Szabó abbandonò. Se avesse giocato la donna in h4, come avrebbe vinto il Bianco? Matto in quattro mosse."
    },
    {
     "l": 2,
     "s": "17…&nbsp;d4+ 18.&nbsp;Cd5 Axd5+ 19.&nbsp;Cf3 Axf3#",
     "tito": "Un’altra spinta, un’altra scoperta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k5/pp2Q2p/1qb1p3/3pP3/8/2N2N2/PPP2b1P/R1B2RrK w - -&quot;,&quot;prima&quot;:&quot;f3g1&quot;,&quot;linea&quot;:[&quot;d5d4&quot;,&quot;c3d5&quot;,&quot;c6d5&quot;,&quot;g1f3&quot;,&quot;d5f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone avanza in d4 e l’alfiere in c6 dà scacco lungo la grande diagonale. I due cavalli si interpongono uno dopo l’altro, e l’alfiere li cattura entrambi dando matto.",
     "t": "Tocca al Nero. I pedoni d5 ed e6 non hanno vicini. Trova la spinta che apre una linea. Matto in tre mosse.",
     "tag": "Lichess 5kahf"
    }
   ]
  }
 ],
 "p11": [
  {
   "es": [
    {
     "l": 1,
     "s": "c5",
     "tito": "La spinta da impedire",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4k3/p4ppp/2p5/3p4/8/1P2P3/P4PPP/4K3 w - -&quot;,&quot;sol&quot;:[&quot;c5&quot;],&quot;si&quot;:&quot;È la casa davanti al pedone arretrato.&quot;,&quot;aiuto&quot;:&quot;Quale pedone è rimasto indietro? Dove vorrebbe andare?&quot;,&quot;id&quot;:&quot;sc53-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Se il pedone c6 arrivasse in c5, i pedoni sarebbero affiancati e controllerebbero di nuovo quattro case.",
     "t": "I pedoni neri in c6 e d5 sono quasi sospesi. Tocca la casa che il Bianco dovrebbe occupare per bloccarli."
    },
    {
     "l": 2,
     "s": "4.&nbsp;Rd4",
     "tito": "Il lavoro del re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r5/5p1p/p1pk2p1/R2p4/8/1P1KPP2/P5PP/8 b - -&quot;,&quot;prima&quot;:&quot;c8a8&quot;,&quot;sol&quot;:[&quot;d3d4&quot;],&quot;no&quot;:{&quot;d3c3&quot;:&quot;Da qui il re non controlla c5, e il pedone nero può avanzare.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;d4&quot;],&quot;r&quot;:[&quot;c5&quot;,&quot;c6&quot;]},&quot;si&quot;:&quot;Il re fa la guardia al posto della torre, che è troppo forte per questo compito.&quot;,&quot;altro&quot;:&quot;Da quale casa centrale il re controlla c5?&quot;,&quot;id&quot;:&quot;sc53-49&quot;}\"></div>",
     "nr": 1,
     "sv": "Dal centro il re impedisce la spinta in c5 e libera la torre, che può tenere sotto attacco a6. Poi il pedone in b4 aggiungerà un secondo controllo.",
     "t": "Il Nero vorrebbe spingere in c5 e ottenere veri pedoni sospesi. Impediscilo con una mossa di re."
    },
    {
     "l": 2,
     "s": "12…&nbsp;Df1#",
     "tito": "Il matto nascosto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r3k1/p4p1p/bp4p1/8/5q2/P1P1R1B1/2B3PP/2Qr2K1 w - -&quot;,&quot;prima&quot;:&quot;c2d1&quot;,&quot;sol&quot;:[&quot;f4f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere in a6 sostiene la donna.&quot;,&quot;altro&quot;:&quot;L’alfiere in a6 controlla una casa accanto al re.&quot;,&quot;id&quot;:&quot;sc53-50&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere ha lasciato la diagonale da c2 a h7 e soprattutto la torre in d1 ha attirato il pezzo lontano da f1. La donna entra in f1 protetta dall’alfiere in a6.",
     "t": "Il Bianco ha catturato la torre in d1 con l’alfiere. Dai matto in una mossa."
    },
    {
     "l": 1,
     "s": "49.&nbsp;Rxc6 Re4 50.&nbsp;Rc5",
     "tito": "Un pedone arretrato da raccogliere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/2pK4/3p4/3P2k1/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;g4f4&quot;,&quot;linea&quot;:[&quot;d6c6&quot;,&quot;f4e4&quot;,&quot;c6c5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-51&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re prende il pedone c6, che nessuno difende. Il re nero attacca d4, ma il Bianco lo protegge da c5 e poi raccoglie anche d5.",
     "t": "I pedoni neri in c6 e d5 sono quasi sospesi. Vinci il finale.",
     "tag": "Lichess pnI8z"
    },
    {
     "l": 1,
     "s": "32…&nbsp;d4 33.&nbsp;Re4 dxc3",
     "tito": "Il passo che cambia tutto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/5p2/8/p1rp4/2p5/P1R3P1/2P2PK1/8 w - -&quot;,&quot;prima&quot;:&quot;g2f3&quot;,&quot;linea&quot;:[&quot;d5d4&quot;,&quot;f3e4&quot;,&quot;d4c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-52&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in d4 attacca insieme il re e la torre in c3. Il re può spostarsi, la torre no.",
     "t": "Tocca al Nero. I pedoni c4 e d5 sono sfalsati, ma quello di dietro può avanzare.",
     "tag": "Lichess 4tss7"
    },
    {
     "l": 2,
     "s": "33.&nbsp;Axe6+ Dxe6 34.&nbsp;Dd8+ De8 35.&nbsp;Dxe8#",
     "tito": "Il pedone e6 non basta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/6pp/1q2p3/3pP1Q1/1P1rb1B1/7P/1P3R1K/8 b - -&quot;,&quot;prima&quot;:&quot;d4b4&quot;,&quot;linea&quot;:[&quot;g4e6&quot;,&quot;b6e6&quot;,&quot;g5d8&quot;,&quot;e6e8&quot;,&quot;d8e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-53&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere cattura in e6 con scacco e attira la donna, che era l’unica a sorvegliare l’ottava traversa. La donna bianca entra in d8 e dà matto.",
     "t": "I pedoni neri in d5 ed e6 sono quasi sospesi. Tocca al Bianco. Matto in tre mosse.",
     "tag": "Lichess Fcpzn"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc53.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Dieci posizioni prese da partite giocate su Lichess. In ognuna uno dei due giocatori ha una coppia di pedoni senza vicini, sospesi o quasi sospesi. Prima di muovere cerca la coppia e chiediti se può avanzare o se va attaccata.",
    "es": [
     {
      "l": 1,
      "s": "37.&nbsp;hxg4+ Rh4 38.&nbsp;Cf3#",
      "tito": "Un re tra due pedoni",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r7/6R1/4pp1p/5p1k/2PP2P1/p6P/2bN1P1K/8 b - -&quot;,&quot;prima&quot;:&quot;f5g4&quot;,&quot;linea&quot;:[&quot;h3g4&quot;,&quot;h5h4&quot;,&quot;d2f3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-54&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone cattura in g4 con scacco e il re deve andare in h4. Il cavallo dà matto da f3.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess Og4Vg"
     },
     {
      "l": 1,
      "s": "49.&nbsp;e5+ Rh6 50.&nbsp;exd6",
      "tito": "La diagonale nascosta",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3p2k1/p2P2P1/P3PbK1/2pB4/8/8 b - -&quot;,&quot;prima&quot;:&quot;f4g5&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;g6h6&quot;,&quot;e5d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-55&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone in e4 avanza in e5 e scopre lo scacco dell’alfiere in d3. Poi cattura in d6 e resta un pedone passato.",
      "t": "Tocca al Bianco, con i pedoni in d5 ed e4. Trova la spinta migliore.",
      "tag": "Lichess AqYl0"
     },
     {
      "l": 2,
      "s": "24.&nbsp;h6+ Rf8 25.&nbsp;Dxc8+",
      "tito": "Un re fra le torri",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r4r/1Q4kp/p2p2p1/5pqP/3PPp2/6P1/bP1K2B1/3R3R b - -&quot;,&quot;prima&quot;:&quot;a2f7&quot;,&quot;linea&quot;:[&quot;h5h6&quot;,&quot;g7f8&quot;,&quot;b7c8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Lo scacco di pedone spinge il re in f8, dove chiude la strada fra la torre in h8 e quella in c8. La donna può catturare in c8 con scacco.",
      "t": "Tocca al Bianco. Come si toglie la protezione alla torre in c8?",
      "tag": "Lichess sbO8s"
     },
     {
      "l": 2,
      "s": "19…&nbsp;Txc3+ 20.&nbsp;bxc3 Aa3#",
      "tito": "Le diagonali incrociate",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rn4/pp3kp1/3b2p1/3ppb2/8/2P2PP1/PP1N2P1/2KR1B1R w - -&quot;,&quot;prima&quot;:&quot;g3g4&quot;,&quot;linea&quot;:[&quot;c8c3&quot;,&quot;b2c3&quot;,&quot;d6a3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-57&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre si sacrifica in c3 per aprire la difesa. Dopo la ripresa l’alfiere in a3 dà matto, e quello in f5 controlla b1 e c2.",
      "t": "Tocca al Nero. I pedoni d5 ed e5 dominano il centro, il colpo arriva di lato. Matto in due mosse.",
      "tag": "Lichess G3VGr"
     },
     {
      "l": 2,
      "s": "24.&nbsp;Ce5+ Rd6 25.&nbsp;Td7#",
      "tito": "Una rete al centro",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r7/pbpp1NR1/1pk1p3/8/nnPPB3/4K3/P4P1P/8 b - -&quot;,&quot;prima&quot;:&quot;d7d5&quot;,&quot;linea&quot;:[&quot;f7e5&quot;,&quot;c6d6&quot;,&quot;g7d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-58&quot;}\"></div>",
      "nr": 1,
      "sv": "I pedoni c4 e d4 tolgono al re nero le case c5 ed e5 e proteggono i pezzi. Il cavallo dà scacco in e5, la torre dà matto in d7.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess 9S8mb"
     },
     {
      "l": 2,
      "s": "37.&nbsp;c6 Re7 38.&nbsp;Rc5",
      "tito": "Prima avanzare, poi difendere",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r6/7p/5k2/2PP2p1/3K4/1p6/7P/1R6 b - -&quot;,&quot;prima&quot;:&quot;b3b2&quot;,&quot;linea&quot;:[&quot;c5c6&quot;,&quot;f6e7&quot;,&quot;d4c5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-59&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone avanza in c6 e costringe il re a sorvegliarlo. Poi il re bianco va in c5 a sostenere la coppia, che diventa inarrestabile.",
      "t": "I pedoni bianchi in c5 e d5 sono sospesi, ma vicini alla meta. Tocca al Bianco.",
      "tag": "Lichess KAKo9"
     },
     {
      "l": 3,
      "s": "30.&nbsp;d6+ cxd6 31.&nbsp;Txc5 dxc5 32.&nbsp;Cf5+ Rf7 33.&nbsp;Cxh4",
      "tito": "Due sacrifici per una forchetta",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6r1/1pp1k3/p4p2/3P1R2/P1pNP2r/1n3K2/1P4P1/3R4 b - -&quot;,&quot;prima&quot;:&quot;b3c5&quot;,&quot;linea&quot;:[&quot;d5d6&quot;,&quot;c7d6&quot;,&quot;f5c5&quot;,&quot;d6c5&quot;,&quot;d4f5&quot;,&quot;e7f7&quot;,&quot;f5h4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-60&quot;}\"></div>",
      "nr": 1,
      "sv": "La spinta in d6 dà scacco e attira il pedone c. La torre prende il cavallo in c5 e dopo la ripresa il cavallo in f5 attacca re e torre.",
      "t": "I pedoni bianchi in d5 ed e4 avanzano. Calcola fino alla forchetta.",
      "tag": "Lichess K8cZg"
     },
     {
      "l": 3,
      "s": "75…&nbsp;c3+ 76.&nbsp;Rc2 cxb2 77.&nbsp;Rxb2 Re4 78.&nbsp;Rc2 Re3 79.&nbsp;Rd1 Rd3",
      "tito": "Il pedone che fa la forchetta",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/3k4/2pp4/8/1N6/3K4 w - -&quot;,&quot;prima&quot;:&quot;d1d2&quot;,&quot;linea&quot;:[&quot;c4c3&quot;,&quot;d2c2&quot;,&quot;c3b2&quot;,&quot;c2b2&quot;,&quot;d5e4&quot;,&quot;b2c2&quot;,&quot;e4e3&quot;,&quot;c2d1&quot;,&quot;e3d3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-61&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone in c3 attacca re e cavallo. Dopo il cambio resta il pedone passato in d4, e il re nero si avvicina per scortarlo.",
      "t": "Tocca al Nero, con i pedoni in c4 e d4. Trova la spinta e poi il modo di vincere il finale.",
      "tag": "Lichess XlgjN"
     },
     {
      "l": 3,
      "s": "23.&nbsp;Txf8+ Rxf8 24.&nbsp;Df5+ Tf6 25.&nbsp;Dc8+ Rf7 26.&nbsp;De8#",
      "tito": "Donna da sola",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4Rrk1/ppp3p1/1r5p/8/2PP4/1P1Q4/q5PP/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;a2b3&quot;,&quot;linea&quot;:[&quot;e8f8&quot;,&quot;g8f8&quot;,&quot;d3f5&quot;,&quot;b6f6&quot;,&quot;f5c8&quot;,&quot;f8f7&quot;,&quot;c8e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-62&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cambio in f8 attira il re. La donna dà scacco in f5, la torre si interpone e l’inseguimento continua in c8 e in e8, dove è matto.",
      "t": "Tocca al Bianco. Matto in quattro mosse.",
      "tag": "Lichess tYDZn"
     },
     {
      "l": 3,
      "s": "28.&nbsp;cxb6 Db7 29.&nbsp;Cc5 Dxb6 30.&nbsp;Cd7+ Rb7 31.&nbsp;Cxb6",
      "tito": "Presa al volo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k2r3/qpp3p1/p7/2PP3p/N4Q2/8/P5PP/5K2 b - -&quot;,&quot;prima&quot;:&quot;b7b5&quot;,&quot;linea&quot;:[&quot;c5b6&quot;,&quot;a7b7&quot;,&quot;a4c5&quot;,&quot;b7b6&quot;,&quot;c5d7&quot;,&quot;b8b7&quot;,&quot;d7b6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc53-63&quot;}\"></div>",
      "nr": 1,
      "sv": "La presa en passant apre la strada e attacca la donna. Poi il cavallo salta in c5 e dà scacco in d7, guadagnando la donna.",
      "t": "Il pedone nero è appena avanzato in b5, accanto al pedone c5. Tocca al Bianco.",
      "tag": "Lichess OlUIv"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: coppie di pedoni senza vicini",
  "gruppi": [
   {
    "istr": "Venti problemi, dal più facile al più difficile. In ogni posizione c’è una coppia di pedoni sospesi o quasi sospesi. A volte è la coppia a vincere, altre volte fa solo da sfondo a un colpo tattico.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7k/2r3p1/7p/2Npp3/4P3/4R3/5PPP/6K1 w - -&quot;,&quot;prima&quot;:&quot;c5e6&quot;,&quot;linea&quot;:[&quot;c7c1&quot;,&quot;e3e1&quot;,&quot;c1e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre entra in c1 e il matto del corridoio è inevitabile.&quot;,&quot;id&quot;:&quot;li-M9bnG&quot;,&quot;tit&quot;:&quot;Lichess M9bnG · difficoltà 399&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6k1/3p1p2/p2B1Kn1/1p1P2P1/1P2P3/P3R3/2r5 w - -&quot;,&quot;prima&quot;:&quot;e3e4&quot;,&quot;linea&quot;:[&quot;c1f1&quot;,&quot;e2f2&quot;,&quot;f1f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre dà scacco in f1 e cattura quella che si interpone.&quot;,&quot;id&quot;:&quot;li-07fRV&quot;,&quot;tit&quot;:&quot;Lichess 07fRV · difficoltà 540&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqk2r/pp1n3p/2pBpnQ1/P7/2PP4/3B1N2/5PPP/R5K1 b kq -&quot;,&quot;prima&quot;:&quot;h7g6&quot;,&quot;linea&quot;:[&quot;d3g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Matto di Boden, con i due alfieri in d6 e in g6. I pedoni c4 e d4 non servono nemmeno.&quot;,&quot;id&quot;:&quot;li-uY0eX&quot;,&quot;tit&quot;:&quot;Lichess uY0eX · difficoltà 603&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6p1/7p/3kp3/3p4/3N1KPP/8/8 w - -&quot;,&quot;prima&quot;:&quot;h3h4&quot;,&quot;linea&quot;:[&quot;e5e4&quot;,&quot;f3f2&quot;,&quot;e4d3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone e avanza con scacco e attacca anche il cavallo in d3.&quot;,&quot;id&quot;:&quot;li-O2BVf&quot;,&quot;tit&quot;:&quot;Lichess O2BVf · difficoltà 771&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6r1/8/2k2R2/p7/2pp2r1/P5PK/1P2R3/8 b - -&quot;,&quot;prima&quot;:&quot;c6c5&quot;,&quot;linea&quot;:[&quot;e2e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre in e5 dà matto. I pedoni c4 e d4 tolgono al loro stesso re due case di fuga.&quot;,&quot;id&quot;:&quot;li-JGrOK&quot;,&quot;tit&quot;:&quot;Lichess JGrOK · difficoltà 775&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/8/K3p3/3p4/8/5PP1/8/8 w - -&quot;,&quot;prima&quot;:&quot;a6b6&quot;,&quot;linea&quot;:[&quot;d5d4&quot;,&quot;b6c5&quot;,&quot;d4d3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone d corre e il re bianco è fuori dal quadrato.&quot;,&quot;id&quot;:&quot;li-vxhJ9&quot;,&quot;tit&quot;:&quot;Lichess vxhJ9 · difficoltà 909&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2K5/p3p1p1/P2pP1Pp/2k4P/2P5/8/8 w - -&quot;,&quot;prima&quot;:&quot;c7b6&quot;,&quot;linea&quot;:[&quot;c4c3&quot;,&quot;b6a6&quot;,&quot;d5d4&quot;,&quot;a6b5&quot;,&quot;d4d3&quot;,&quot;a5a6&quot;,&quot;d3d2&quot;,&quot;a6a7&quot;,&quot;d2d1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re prende il pedone c3 e poi il pedone d arriva per primo.&quot;,&quot;id&quot;:&quot;li-UzMA6&quot;,&quot;tit&quot;:&quot;Lichess UzMA6 · difficoltà 1062&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5k2/1p2p1p1/1K1pP2p/5PP1/8/P6P/8 w - -&quot;,&quot;prima&quot;:&quot;b5b6&quot;,&quot;linea&quot;:[&quot;d5d4&quot;,&quot;b6c5&quot;,&quot;d4d3&quot;,&quot;c5d4&quot;,&quot;d3d2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La spinta in d4 è tranquilla, ma il re bianco arriva con una mossa di ritardo.&quot;,&quot;id&quot;:&quot;li-Hk9VG&quot;,&quot;tit&quot;:&quot;Lichess Hk9VG · difficoltà 1083&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r4/5r1p/4k1p1/1pBpp1P1/2n4P/PpP2R2/1P6/1K3R2 b - -&quot;,&quot;prima&quot;:&quot;d8d7&quot;,&quot;linea&quot;:[&quot;f3f6&quot;,&quot;f7f6&quot;,&quot;f1f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Una torre si sacrifica in f6, l’altra riprende e dà matto, protetta dal pedone g5.&quot;,&quot;id&quot;:&quot;li-j1HmM&quot;,&quot;tit&quot;:&quot;Lichess j1HmM · difficoltà 1200&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/p1p5/3pbp2/P3k1r1/1P1R2P1/2P1NK2/8 b - -&quot;,&quot;prima&quot;:&quot;c6c5&quot;,&quot;linea&quot;:[&quot;d3e3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Matto con la torre in e3, protetta dai pezzi vicini.&quot;,&quot;id&quot;:&quot;li-10nJf&quot;,&quot;tit&quot;:&quot;Lichess 10nJf · difficoltà 1232&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p2N3/3p4/3P2p1/pb1kP1P1/5K2/P7/8 b - -&quot;,&quot;prima&quot;:&quot;b7b5&quot;,&quot;linea&quot;:[&quot;e7c6&quot;,&quot;d4c5&quot;,&quot;c6b4&quot;,&quot;c5b4&quot;,&quot;e4e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La forchetta guadagna l’alfiere. Il pedone e5 crea poi un pedone passato.&quot;,&quot;id&quot;:&quot;li-EAn1P&quot;,&quot;tit&quot;:&quot;Lichess EAn1P · difficoltà 1339&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5b2/pBp2P2/P2p4/1Pk3K1/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;b6c5&quot;,&quot;linea&quot;:[&quot;d5d4&quot;,&quot;g4f5&quot;,&quot;d4d3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone d avanza due volte e l’alfiere bianco non riesce a fermarlo.&quot;,&quot;id&quot;:&quot;li-nXiN4&quot;,&quot;tit&quot;:&quot;Lichess nXiN4 · difficoltà 1363&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7k/6p1/7p/2PP1b2/3Q1N2/5K1P/8/5q2 w - -&quot;,&quot;prima&quot;:&quot;f3e3&quot;,&quot;linea&quot;:[&quot;f1g1&quot;,&quot;e3f3&quot;,&quot;g1d4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Un’infilata. La donna dà scacco in g1 e cattura quella in d4, che difendeva i pedoni c5 e d5.&quot;,&quot;id&quot;:&quot;li-yZzv4&quot;,&quot;tit&quot;:&quot;Lichess yZzv4 · difficoltà 1462&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r1k/6pp/p1Q5/1p1p4/3Prq2/PP3PnP/6PK/R3R3 w - -&quot;,&quot;prima&quot;:&quot;f3e4&quot;,&quot;linea&quot;:[&quot;g3f1&quot;,&quot;h2g1&quot;,&quot;f4h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Doppio scacco di cavallo e donna, poi matto in h2.&quot;,&quot;id&quot;:&quot;li-rNlgP&quot;,&quot;tit&quot;:&quot;Lichess rNlgP · difficoltà 1482&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k5/Rr5p/1P1p2pP/3Pp3/2P1P3/2K5/8/8 w - -&quot;,&quot;prima&quot;:&quot;a7b7&quot;,&quot;linea&quot;:[&quot;c8b7&quot;,&quot;c4c5&quot;,&quot;d6c5&quot;,&quot;d5d6&quot;,&quot;b7b6&quot;,&quot;d6d7&quot;,&quot;b6c7&quot;,&quot;d7d8q&quot;,&quot;c7d8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re prende la torre, ma la spinta in c5 apre la strada al pedone d.&quot;,&quot;id&quot;:&quot;li-c9HTy&quot;,&quot;tit&quot;:&quot;Lichess c9HTy · difficoltà 1510&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1pp5/p7/1P1Pp1k1/P3P3/8/6Kp/8 b - -&quot;,&quot;prima&quot;:&quot;g5f4&quot;,&quot;linea&quot;:[&quot;b5b6&quot;,&quot;c7b6&quot;,&quot;d5d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il sacrificio in b6 distrae il pedone c, e il pedone d6 non si ferma più.&quot;,&quot;id&quot;:&quot;li-m4Rgk&quot;,&quot;tit&quot;:&quot;Lichess m4Rgk · difficoltà 1575&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;b5r1/6k1/8/3pP3/2pP2R1/1pn4P/1P4PN/6K1 b - -&quot;,&quot;prima&quot;:&quot;g7f7&quot;,&quot;linea&quot;:[&quot;e5e6&quot;,&quot;f7f8&quot;,&quot;e6e7&quot;,&quot;f8f7&quot;,&quot;g4g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La coppia avanza con due scacchi e la torre in g8 cade.&quot;,&quot;id&quot;:&quot;li-Xf97G&quot;,&quot;tit&quot;:&quot;Lichess Xf97G · difficoltà 1624&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3r1k1/8/p4p1p/3p1bp1/2p5/2q1BP1P/R1P2QP1/4R2K b - -&quot;,&quot;prima&quot;:&quot;d5d4&quot;,&quot;linea&quot;:[&quot;e3d2&quot;,&quot;e8e1&quot;,&quot;f2e1&quot;,&quot;c3d2&quot;,&quot;e1d2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere in d2 attacca la donna, che non ha più case sicure.&quot;,&quot;id&quot;:&quot;li-5Smbx&quot;,&quot;tit&quot;:&quot;Lichess 5Smbx · difficoltà 1704&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1p2k2p/bP1pP1p1/P2Pp1P1/1K5P/8/2B5 w - -&quot;,&quot;prima&quot;:&quot;c1b2&quot;,&quot;linea&quot;:[&quot;e4e3&quot;,&quot;b2c3&quot;,&quot;e3e2&quot;,&quot;c3a5&quot;,&quot;b6a5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone e avanza due volte. L’alfiere bianco ne cattura un altro, ma non può fermarlo.&quot;,&quot;id&quot;:&quot;li-qDcGz&quot;,&quot;tit&quot;:&quot;Lichess qDcGz · difficoltà 1758&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3k1K2/8/1p6/1P1pp3/8/3B4/8 w - -&quot;,&quot;prima&quot;:&quot;f7f6&quot;,&quot;linea&quot;:[&quot;e4e3&quot;,&quot;d2c1&quot;,&quot;d7d6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La spinta attacca l’alfiere, poi il re torna a difendere il pedone d4.&quot;,&quot;id&quot;:&quot;li-vPCfV&quot;,&quot;tit&quot;:&quot;Lichess vPCfV · difficoltà 1968&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Guarda prima gli scacchi e le catture. Poi chiediti quale linea si apre se uno dei due pedoni avanza.&quot;},&quot;id&quot;:&quot;sc53-64&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
