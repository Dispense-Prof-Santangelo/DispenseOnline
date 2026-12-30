/* SCACCHI, CAPITOLO 49 — testi originali. File generato da SCACCHI/generatori/cap49.py: non modificare a mano. */
LIBRO.capitoli.sc49.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "f7 e g6",
     "tito": "Le case di blocco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/4k3/5P2/6P1/p3K2n/8/3N4/8 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f7&quot;,&quot;g6&quot;],&quot;si&quot;:&quot;Il re andrà in f7 e il cavallo in g6.&quot;,&quot;aiuto&quot;:&quot;Guarda la casa subito davanti a ciascun pedone.&quot;,&quot;id&quot;:&quot;sc49-1&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa di blocco è quella immediatamente davanti al pedone. Per il pedone f6 è f7, per il pedone g5 è g6.",
     "t": "I pedoni bianchi in f6 e g5 vanno fermati tutti e due. Tocca le due case di blocco."
    },
    {
     "l": 3,
     "s": "1.&nbsp;Cc4",
     "tito": "La mossa giusta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/4k3/8/5PP1/p3K2n/8/3N4/8 w - -&quot;,&quot;sol&quot;:[&quot;d2c4&quot;,&quot;d2b1&quot;],&quot;no&quot;:{&quot;e4d3&quot;:&quot;Così il cavallo nero cattura in f5.&quot;,&quot;e4d4&quot;:&quot;Così il cavallo nero cattura in f5 con scacco.&quot;,&quot;f5f6&quot;:&quot;È la mossa che permette il blocco.&quot;},&quot;si&quot;:&quot;Senza il pedone a4 il cavallo bianco sarà libero di aiutare i pedoni.&quot;,&quot;altro&quot;:&quot;Da quali case il cavallo controlla a3 e può poi attaccare a4?&quot;,&quot;id&quot;:&quot;sc49-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco si occupa prima del pedone a4. Da c4 il cavallo controlla a3 e può andare in b6 ad attaccare a4. Va bene anche Cb1, che controlla a3 e prepara Cc3. I pedoni restano affiancati e il Nero non ha case per bloccarli.",
     "t": "Invece dello scacco in f6 il Bianco ha di meglio. Trova una mossa di cavallo che prepari la cattura del pedone nero senza lasciarlo passare."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Cxe5 2.&nbsp;Rxe5 a2",
     "tito": "Il cavallo che non può allontanarsi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5k2/5Pn1/6P1/4K3/p4N2/8/8 w - -&quot;,&quot;prima&quot;:&quot;f3e5&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;g6e5&quot;,&quot;e4e5&quot;,&quot;a3a2&quot;],&quot;si&quot;:&quot;Un pedone lontano può tenere in vita un blocco, perché lega il pezzo che dovrebbe romperlo.&quot;,&quot;altro&quot;:&quot;Che cosa resta a fermare il pedone a, se i cavalli si cambiano?&quot;,&quot;id&quot;:&quot;sc49-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo bianco voleva scacciare il bloccatore, ma era lui a sorvegliare il pedone a. Dopo il cambio il re bianco è troppo lontano, e il pedone arriva in a1. Per questo, finché il pedone a è vivo, il Bianco non può rompere il blocco e la posizione è patta.",
     "t": "I pedoni f6 e g5 sono bloccati. Il Bianco ha perso la pazienza, ha lasciato avanzare il tuo pedone in a3 e ora attacca il bloccatore con uno scacco. Dimostra che ha sbagliato."
    },
    {
     "l": 2,
     "s": "64.&nbsp;Rf3 b5 65.&nbsp;axb5",
     "tito": "Il re si mette davanti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1p4k1/p1p5/P2p1pP1/1P1P4/2P2K2/8 b - -&quot;,&quot;prima&quot;:&quot;g6g5&quot;,&quot;linea&quot;:[&quot;f2f3&quot;,&quot;b6b5&quot;,&quot;a4b5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Quale pezzo può occupare la casa davanti al pedone?&quot;,&quot;id&quot;:&quot;sc49-4&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re ferma il pedone f4 e insieme lo attacca. Il re nero deve proteggerlo e non ha mosse utili, quindi toccherà a un pedone nero avanzare. In b5 viene catturato.",
     "t": "Tocca al Bianco. Il pedone nero in f4 è passato. Fermalo nel modo più utile.",
     "tag": "Lichess My68y"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone bloccato può ancora catturare in diagonale.&quot;,1,&quot;Il blocco gli impedisce soltanto di avanzare.&quot;],[&quot;Si possono bloccare soltanto i pedoni passati.&quot;,0,&quot;Qualunque pedone può essere bloccato, anche una catena intera.&quot;],[&quot;Due pedoni affiancati sono più difficili da bloccare.&quot;,1,&quot;Ognuno dei due controlla la casa davanti all’altro.&quot;],[&quot;Una posizione bloccata è una posizione in cui il re non può muoversi.&quot;,0,&quot;È una posizione in cui i pedoni sono incastrati fra loro.&quot;]],&quot;id&quot;:&quot;sc49-5&quot;}\"></div>",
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
     "s": "1…&nbsp;d4 2.&nbsp;exd4 Rd5",
     "tito": "La stessa idea, con il Nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4p3/2k4B/3p1p2/1p3P2/4P3/5P1K/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;d5d4&quot;,&quot;e3d4&quot;,&quot;c6d5&quot;],&quot;si&quot;:&quot;Il pedone d4 è bloccato e il pedone b si promuoverà.&quot;,&quot;altro&quot;:&quot;Offri un pedone sulla grande diagonale, poi impedisci al pedone che ha catturato di muoversi.&quot;,&quot;id&quot;:&quot;sc49-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone si sacrifica in d4. Dopo la cattura il re nero occupa d5 e il pedone bianco in d4 resta fermo sulla grande diagonale. L’alfiere non raggiunge più il pedone b.",
     "t": "Tocca al Nero. L’alfiere bianco vuole andare in g7 a fermare il pedone b4. Chiudigli la strada."
    },
    {
     "l": 2,
     "s": "d5, e2 ed f5",
     "tito": "Le tre porte chiuse",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/5p1k/8/1P1p1p2/3K1P2/7b/4P3/8 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d5&quot;,&quot;e2&quot;,&quot;f5&quot;],&quot;si&quot;:&quot;Due dei tre pedoni sono neri. L’alfiere è prigioniero dei suoi.&quot;,&quot;aiuto&quot;:&quot;Segui le diagonali che portano ad a8, c8 e a6.&quot;,&quot;id&quot;:&quot;sc49-7&quot;}\"></div>",
     "nr": 1,
     "sv": "La grande diagonale è chiusa in d5, la diagonale h3–c8 in f5, e per la via f1–a6 il pedone e2 è il primo ostacolo.",
     "t": "L’alfiere in h3 vorrebbe raggiungere a8, c8 oppure a6. Tocca i tre pedoni, di qualunque colore, che gli chiudono queste strade."
    },
    {
     "l": 2,
     "s": "1…&nbsp;f4",
     "tito": "Il muro con una crepa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/5p1k/8/1P1p1p2/3K4/7b/4P3/8 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f5f4&quot;],&quot;no&quot;:{&quot;h3g2&quot;:&quot;La grande diagonale è chiusa dal pedone in d5. Da qui l’alfiere non ferma il pedone b.&quot;,&quot;h7g6&quot;:&quot;Il re è troppo lontano dal pedone b. Bisogna far lavorare l’alfiere.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;h3&quot;,&quot;c8&quot;]]},&quot;si&quot;:&quot;Ecco a che cosa serviva il pedone in f4. Teneva fermo quello in f5.&quot;,&quot;altro&quot;:&quot;Quale pedone chiude la diagonale che porta in c8?&quot;,&quot;id&quot;:&quot;sc49-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone lascia f5 e riapre la diagonale h3–c8. L’alfiere torna in gioco e raggiunge il pedone b. Con un pedone bianco in f4 questa spinta sarebbe impossibile, e il muro reggerebbe.",
     "t": "È lo studio del paragrafo, ma senza il pedone bianco in f4. Tocca al Nero. L’alfiere in h3 è chiuso dai suoi stessi pedoni. Liberalo."
    },
    {
     "l": 2,
     "s": "51…&nbsp;d4 52.&nbsp;Ac4 d3 53.&nbsp;Ab3 e2",
     "tito": "Un passo che chiude",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/1B1p4/8/4pK2/3k4/8 w - -&quot;,&quot;prima&quot;:&quot;b5e2&quot;,&quot;linea&quot;:[&quot;d5d4&quot;,&quot;e2c4&quot;,&quot;d4d3&quot;,&quot;c4b3&quot;,&quot;e3e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Il pedone d può sia attaccare l’alfiere sia togliergli la strada.&quot;,&quot;id&quot;:&quot;sc49-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone avanza in d4 e poi in d3 con attacco all’alfiere. In d3 chiude anche la diagonale c4–f1, l’unica da cui l’alfiere controlla e2. Quando si sposta, il pedone e avanza in e2 e non si ferma più.",
     "t": "Tocca al Nero. L’alfiere bianco e il re fermano il pedone e3. Usa l’altro pedone.",
     "tag": "Lichess Iv58m"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone può chiudere la linea a un pezzo del suo stesso colore.&quot;,1,&quot;È il caso del pedone d5 e dell’alfiere nero.&quot;],[&quot;Se il pedone che chiude la linea può avanzare, il muro è sicuro.&quot;,0,&quot;Avanzando riapre la linea, come 2… f4 nel secondo esempio.&quot;],[&quot;Nello studio il Bianco blocca il pedone d5 con il re.&quot;,1,&quot;Il re va in d4.&quot;],[&quot;Bastava spingere subito il pedone b.&quot;,0,&quot;L’alfiere in g2 avrebbe controllato la grande diagonale in tempo.&quot;]],&quot;id&quot;:&quot;sc49-10&quot;}\"></div>",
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
     "s": "1…&nbsp;d5",
     "tito": "Un solo passo, due effetti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1qr1k/2ppn1b1/2n3p1/1p4Np/2B2PP1/2B4Q/PPP4P/2KR2R1 w - -&quot;,&quot;prima&quot;:&quot;g4h5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d7d5&quot;],&quot;no&quot;:{&quot;d7d6&quot;:&quot;Apre la diagonale all’alfiere c8, ma quella dell’alfiere c4 resta libera.&quot;,&quot;b5c4&quot;:&quot;Elimina un alfiere, ma il Bianco apre la colonna g e il suo attacco arriva prima.&quot;,&quot;g6h5&quot;:&quot;Il Bianco dà scacco in f7 con il cavallo e vince la donna.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;c8&quot;,&quot;h3&quot;,1]],&quot;r&quot;:[&quot;d5&quot;]},&quot;si&quot;:&quot;Per impedire questa spinta il Bianco, nella partita, spende una torre.&quot;,&quot;altro&quot;:&quot;Guarda gli alfieri in c8 e in c4. Quale pedone si trova fra le loro diagonali?&quot;,&quot;id&quot;:&quot;sc49-11&quot;}\"></div>",
     "nr": 1,
     "sv": "In d5 il pedone si trova sulla linea fra c4 e g8, e chiude l’alfiere bianco. Lasciando d7 apre invece la diagonale dell’alfiere c8, che attacca la donna in h3.",
     "t": "Il Bianco non ha pensato al pedone d7 e ha catturato subito in h5. Tocca al Nero. Con una sola mossa apri una diagonale a un tuo alfiere e chiudine una a un alfiere bianco."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Dxh5+ gxh5 2.&nbsp;Th6#",
     "tito": "La minaccia nascosta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1qr1k/2ppn1b1/2nR2p1/6Np/1pB2PP1/2B4Q/PPP4P/2K3R1 w - -&quot;,&quot;linea&quot;:[&quot;h3h5&quot;,&quot;g6h5&quot;,&quot;d6h6&quot;],&quot;si&quot;:&quot;La torre in d6 non serviva soltanto a bloccare.&quot;,&quot;altro&quot;:&quot;La torre vuole arrivare in h6. Che cosa le chiude la strada?&quot;,&quot;id&quot;:&quot;sc49-12&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si sacrifica per aprire la colonna h e la sesta traversa. L’alfiere in g7 è inchiodato dall’alfiere in c3 e non può catturare la torre, mentre l’alfiere in c4 toglie al re la casa g8.",
     "t": "Dopo Td6 il Nero si distrae e attacca l’alfiere in c3 con il pedone. Trova il matto."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Dg3+",
     "tito": "La via più breve",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1qr2/3p1N2/2np2k1/1p5p/2B2P2/7Q/PPP4P/2K5 w - -&quot;,&quot;sol&quot;:[&quot;h3g3&quot;,&quot;h3g2&quot;],&quot;no&quot;:{&quot;f4f5&quot;:&quot;È la mossa della partita, vince ma richiede più tempo.&quot;},&quot;si&quot;:&quot;Sulla colonna g il re non ha difese.&quot;,&quot;altro&quot;:&quot;Dai scacco con la donna sulla colonna aperta.&quot;,&quot;id&quot;:&quot;sc49-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Se il re va in f6 segue Dg5 matto, se va in h7 Ad3+ porta al matto alla mossa dopo, se va in f5 Cxd6+ e poi Dg5 matto. È buona anche Dg2+, con la stessa durata.",
     "t": "Nella partita il Bianco giocò f5+. Trova lo scacco che dà matto in tre mosse al massimo."
    },
    {
     "l": 1,
     "s": "1.&nbsp;Dg3#",
     "tito": "L’altra fuga",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1b1qr2/3p4/2nN4/1p4Qp/2B5/5k2/PPP4P/2K5 w - -&quot;,&quot;sol&quot;:[&quot;g5g3&quot;],&quot;si&quot;:&quot;Il pedone h2 protegge la donna.&quot;,&quot;altro&quot;:&quot;Avvicina la donna su una casa protetta.&quot;,&quot;id&quot;:&quot;sc49-14&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna è protetta dal pedone h2 e controlla tutte le case rimaste intorno al re.",
     "t": "Alla nona mossa il re nero sceglie f3 invece di d4. Dai matto."
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "d4",
     "tito": "Il colore conta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;6k1/5p2/1p2b3/3p2p1/8/8/5PP1/6K1 w - -&quot;,&quot;pezzo&quot;:&quot;wN&quot;,&quot;sol&quot;:[&quot;d4&quot;],&quot;no&quot;:{&quot;b5&quot;:&quot;Il cavallo blocca il pedone b, ma b5 è una casa chiara. L’alfiere può arrivare in d7 e attaccarlo.&quot;,&quot;g4&quot;:&quot;Il cavallo blocca il pedone g, ma g4 è una casa chiara, e l’alfiere la vede già.&quot;,&quot;f6&quot;:&quot;Questa casa è davanti al pedone f7, ma fermare un pedone sulla casa di partenza serve a poco, e il cavallo dà soltanto scacco. Cerca davanti ai pedoni avanzati.&quot;,&quot;b4&quot;:&quot;Il pedone b non è ancora arrivato in b5. La casa di blocco è quella subito davanti.&quot;},&quot;altro&quot;:&quot;Trova prima le case davanti ai pedoni neri, poi guarda il loro colore.&quot;,&quot;dopo&quot;:{&quot;g&quot;:[&quot;d4&quot;],&quot;r&quot;:[&quot;d5&quot;]},&quot;si&quot;:&quot;La casa d4 è scura. Il cavallo ferma il pedone e nessuno può scacciarlo.&quot;,&quot;id&quot;:&quot;sc49-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Un pedone si blocca dalla casa che ha davanti. Per i pedoni neri in b6, d5 e g5 le case sono b5, d4 e g4. Solo d4 è scura, e l’alfiere campochiaro non potrà mai attaccarla.",
     "t": "Il Nero ha soltanto un alfiere, che si muove sulle case chiare. Metti un cavallo bianco <b>davanti a un pedone nero</b>, in una casa in cui l’alfiere non possa mai attaccarlo."
    },
    {
     "l": 2,
     "s": "Il pedone f5.",
     "tito": "Due guardiani per due pedoni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;5b2/pkp5/1p3p1p/4pP2/2P1N1P1/1P5P/PK6/8 b - -&quot;,&quot;sol&quot;:[&quot;f5&quot;],&quot;si&quot;:&quot;Con f5 occupata, il compagno f6 non può aiutare.&quot;,&quot;aiuto&quot;:&quot;Quale pedone nero vorrebbe attaccare e4?&quot;,&quot;id&quot;:&quot;sc49-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in e4 ferma e5. Il pedone nero in f6 potrebbe scacciarlo avanzando in f5, ma lì c’è già un pedone bianco.",
     "t": "Il cavallo in e4 ferma il pedone passato. Quale pedone bianco impedisce che un pedone nero lo scacci? Toccalo."
    },
    {
     "l": 2,
     "s": "70.&nbsp;h5 Af8 71.&nbsp;h6 Ab4 72.&nbsp;g7",
     "tito": "Il compagno avanza",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5b2/7K/5kP1/8/7P/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;f8g7&quot;,&quot;linea&quot;:[&quot;h4h5&quot;,&quot;g7f8&quot;,&quot;h5h6&quot;,&quot;f8b4&quot;,&quot;g6g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Il pedone h è libero di avanzare.&quot;,&quot;id&quot;:&quot;sc49-17&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere nero blocca il pedone g6 stando in g7. Il Bianco porta avanti l’altro pedone. In h6 attacca g7, e l’alfiere non può più tornare davanti al pedone g.",
     "t": "Tocca al Bianco. L’alfiere in g7 sembra un bloccatore solido. Trova chi lo caccerà.",
     "tag": "Lichess 7J9hw"
    },
    {
     "l": 1,
     "s": "55.&nbsp;De2 Dxe2+ 56.&nbsp;Rxe2",
     "tito": "Un cambio per bloccare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/kp6/8/3q2P1/4pQ2/8/5K2 b - -&quot;,&quot;prima&quot;:&quot;d4d3&quot;,&quot;linea&quot;:[&quot;f3e2&quot;,&quot;d3e2&quot;,&quot;f1e2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Quale mossa para lo scacco e occupa la casa davanti al pedone e3?&quot;,&quot;id&quot;:&quot;sc49-18&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si mette fra il re e la donna nera, davanti al pedone e3. Dopo il cambio il re riprende e resta lui a bloccare il pedone, mentre il pedone g4 è lontano dal re nero.",
     "t": "Tocca al Bianco, sotto scacco. Trova la parata che ferma anche il pedone nero.",
     "tag": "Lichess J5RW5"
    },
    {
     "l": 2,
     "s": "55.&nbsp;Rd2 Tc6 56.&nbsp;Rxd3",
     "tito": "Davanti e all’attacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2P1R3/8/7p/7P/3p1k2/2r5/3K4 b - -&quot;,&quot;prima&quot;:&quot;c2c5&quot;,&quot;linea&quot;:[&quot;d1d2&quot;,&quot;c5c6&quot;,&quot;d2d3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Occupa la casa davanti al pedone.&quot;,&quot;id&quot;:&quot;sc49-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re blocca il pedone d3 e lo attacca. La torre nera deve restare sulla colonna c a sorvegliare c7, quindi non può difenderlo.",
     "t": "Tocca al Bianco. Il pedone nero in d3 è vicino alla promozione.",
     "tag": "Lichess kAJ5Z"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone isolato è facile da bloccare.&quot;,1,&quot;Non ha compagni che possano scacciare il bloccatore.&quot;],[&quot;Un blocco è sicuro anche se un pedone vicino può avanzare.&quot;,0,&quot;Quel pedone arriverà ad attaccare il bloccatore.&quot;],[&quot;Contro un alfiere campochiaro conviene una casa di blocco scura.&quot;,1,&quot;L’alfiere non potrà mai attaccarla.&quot;],[&quot;Chi ha l’unico pedone passato sta sempre meglio.&quot;,0,&quot;Nel primo esempio del paragrafo stava meglio l’altro giocatore.&quot;]],&quot;id&quot;:&quot;sc49-20&quot;}\"></div>",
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
     "s": "L’alfiere in g7.",
     "tito": "Chi soffre di più?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2rr2k1/3nqpbp/p5p1/2p5/3pP3/BP1N1P2/P5PP/2RQR1K1 w - -&quot;,&quot;sol&quot;:[&quot;g7&quot;],&quot;si&quot;:&quot;Un pedone bloccato può chiudere i pezzi del suo colore.&quot;,&quot;aiuto&quot;:&quot;Quale pezzo si muoveva sulla linea che passa per d4?&quot;,&quot;id&quot;:&quot;sc49-21&quot;}\"></div>",
     "nr": 1,
     "sv": "La sua diagonale parte da g7 e passa per f6, e5 e d4. In d4 ora c’è un pedone fermo.",
     "t": "Il pedone nero è arrivato in d4 e non può più avanzare. Quale pezzo nero ha perso di più? Toccalo."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Tc4",
     "tito": "Cavallo inamovibile",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2rr2k1/3nqpbp/p5p1/2p5/3pP3/BP1N1P2/P5PP/2RQR1K1 w - -&quot;,&quot;sol&quot;:[&quot;c1c4&quot;],&quot;no&quot;:{&quot;c1c5&quot;:&quot;La torre viene catturata, e il blocco crolla.&quot;,&quot;c1c2&quot;:&quot;Il pedone c resta libero di avanzare.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;d3&quot;],&quot;r&quot;:[&quot;c4&quot;,&quot;e4&quot;]},&quot;si&quot;:&quot;Anche la torre in c4 è un bloccatore, e protegge l’altro.&quot;,&quot;altro&quot;:&quot;Quale pedone nero potrebbe arrivare in c4?&quot;,&quot;id&quot;:&quot;sc49-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Un pedone nero attaccherebbe d3 solo da c4 o da e4. Sulla colonna e il Nero non ha pedoni. Resta il pedone c5, e la torre in c4 lo ferma. Da quel momento nessun pedone potrà scacciare il cavallo.",
     "t": "Il cavallo in d3 blocca il pedone d4. Un solo pedone nero può ancora avanzare e scacciarlo. Fermalo con una torre."
    },
    {
     "l": 2,
     "s": "50.&nbsp;Rc3 Re4 51.&nbsp;Rxc4",
     "tito": "Bloccato e catturato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3k2p1/p6p/P1pP1P1P/8/3K4/8 b - -&quot;,&quot;prima&quot;:&quot;d6d5&quot;,&quot;linea&quot;:[&quot;d2c3&quot;,&quot;d5e4&quot;,&quot;c3c4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Blocca il pedone con il re e aspetta.&quot;,&quot;id&quot;:&quot;sc49-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re si mette davanti al pedone c4, che da passato diventa un bersaglio. Il re nero deve difenderlo e insieme fermare gli altri, ma è il suo turno. Appena si allontana da c4, il pedone cade.",
     "t": "Tocca al Bianco. Il Nero ha un pedone passato in c4. Dimostra che è una debolezza.",
     "tag": "Lichess r4ytV"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Sui pedoni mobili",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Due pedoni affiancati controllano quattro case davanti a loro.&quot;,1,&quot;Se non sono sui bordi, ciascuno ne controlla due.&quot;],[&quot;Spingendo uno dei due, l’altro resta sempre protetto.&quot;,0,&quot;Il compagno rimasto indietro perde spesso il suo sostegno.&quot;],[&quot;Nell’esempio il blocco vince la partita da solo.&quot;,0,&quot;La posizione resta in equilibrio, ma il Nero deve difendersi.&quot;],[&quot;Un pedone passato protetto da un altro pedone può essere bloccato.&quot;,1,&quot;La protezione non lo aiuta ad avanzare.&quot;]],&quot;id&quot;:&quot;sc49-24&quot;}\"></div>",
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
     "s": "d5 e f5",
     "tito": "Che cosa vede il bloccatore?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnb1kbnr/pp4pp/2p2q2/3p4/3Pp3/1B2N3/PPP2PPP/RNBQK2R b KQkq -&quot;,&quot;sol&quot;:[&quot;d5&quot;,&quot;f5&quot;],&quot;si&quot;:&quot;È la ragione per cui il cavallo è un bloccatore così efficace.&quot;,&quot;aiuto&quot;:&quot;Un pedone nero protegge le case in diagonale davanti a sé, cioè verso il basso.&quot;,&quot;id&quot;:&quot;sc49-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa e3 il cavallo attacca d5 e f5. Sono proprio le case da cui un pedone nero può sostenere quello in e4.",
     "t": "Il pedone in e4 può essere protetto da un pedone nero in due case soltanto. Tocca le due case. Il cavallo in e3 le attacca entrambe."
    },
    {
     "l": 1,
     "s": "f4",
     "tito": "Il pedone che non c’è",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;rnb1kbnr/pp4pp/2p2q2/3p4/3Pp3/1B2N3/PPP2PPP/RNBQK2R b KQkq -&quot;,&quot;gira&quot;:1,&quot;pezzo&quot;:&quot;bP&quot;,&quot;sol&quot;:[&quot;f4&quot;],&quot;no&quot;:{&quot;f5&quot;:&quot;Da qui il pedone protegge e4, ma non attacca ancora il cavallo. Gli manca un passo.&quot;,&quot;d2&quot;:&quot;Un pedone nero cattura verso il basso, quindi da d2 non attacca e3.&quot;},&quot;altro&quot;:&quot;Un pedone nero cattura in diagonale verso il basso. Da quali case arriva in e3?&quot;,&quot;dopo&quot;:{&quot;g&quot;:[&quot;f4&quot;],&quot;fr&quot;:[[&quot;f4&quot;,&quot;e3&quot;,1]]},&quot;si&quot;:&quot;Quel pedone è stato cambiato all’inizio della partita. La spinta in f5 è costata cara.&quot;,&quot;id&quot;:&quot;sc49-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Un pedone nero in f4 attaccherebbe e3. Il Nero ha cambiato il suo pedone f nell’apertura, quindi non può farlo.",
     "t": "Il cavallo in e3 blocca il pedone e4. Se il Nero avesse un pedone in più, potrebbe scacciarlo. Metti un pedone nero nella casa da cui attaccherebbe il cavallo."
    },
    {
     "l": 2,
     "s": "1.&nbsp;f7+ Rf8 2.&nbsp;Dxh7",
     "tito": "Il pedone f decide",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1r2k1/1p1q2pp/p4P2/3n4/3PQ3/1B6/PP4PP/R4RK1 w - -&quot;,&quot;linea&quot;:[&quot;f6f7&quot;,&quot;g8f8&quot;,&quot;e4h7&quot;],&quot;si&quot;:&quot;Il pedone in f7 tiene chiuso il re.&quot;,&quot;altro&quot;:&quot;Comincia con lo scacco del pedone.&quot;,&quot;id&quot;:&quot;sc49-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone scaccia il re dalla difesa di h7. La donna cattura e minaccia di dare scacco in h8. Se il re andasse in h8, f8=D+ porterebbe al matto alla mossa dopo.",
     "t": "Supponiamo che il Nero, dopo la spinta in f6, giochi a6. Trova la continuazione più forte del Bianco."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Sulla partita con Behting",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Il Bianco ha bloccato un pedone passato.&quot;,0,&quot;Il pedone e4 non era passato, era soltanto avanzato.&quot;],[&quot;I due cavalli bianchi hanno occupato la stessa casa e3 in momenti diversi.&quot;,1,&quot;Partito il primo, è arrivato il secondo.&quot;],[&quot;Con c4 il Bianco attacca la catena nera.&quot;,1,&quot;Con la punta ferma, si colpisce chi la sostiene.&quot;],[&quot;Il Nero ha perso per un matto alla ventesima mossa.&quot;,0,&quot;Ha perso i pedoni centrali e poi un pezzo.&quot;]],&quot;id&quot;:&quot;sc49-28&quot;}\"></div>",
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
     "s": "d4 ed e5",
     "tito": "Le case chiave",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r4rk1/pp1b2pp/1q1bpn2/3pB3/1P6/2PB1N2/P3QPPP/R4RK1 b - -&quot;,&quot;sol&quot;:[&quot;e5&quot;,&quot;d4&quot;],&quot;si&quot;:&quot;Alfiere e cavallo bianchi le controllano tutte e due.&quot;,&quot;aiuto&quot;:&quot;Le case subito davanti ai due pedoni neri.&quot;,&quot;id&quot;:&quot;sc49-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha ceduto i pedoni che occupavano proprio queste case e le ha riempite con i pezzi.",
     "t": "I pedoni neri in e6 e d5 vorrebbero avanzare. Tocca le loro due case di blocco."
    },
    {
     "l": 2,
     "s": "e5, f3 ed e2",
     "tito": "Quanti controlli su e5?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r4rk1/pp1b2pp/1q1bpn2/3pB3/1P6/2PB1N2/P3QPPP/R4RK1 b - -&quot;,&quot;sol&quot;:[&quot;e5&quot;,&quot;f3&quot;,&quot;e2&quot;],&quot;si&quot;:&quot;Tre pezzi per una casa di blocco. Il pedone e6 non passerà.&quot;,&quot;aiuto&quot;:&quot;Segui la colonna e fino in fondo, poi cerca il cavallo che vede e5.&quot;,&quot;id&quot;:&quot;sc49-30&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere è in e5, il cavallo in f3 e la donna in e2 lo sostengono. Tre pezzi si occupano di una sola casa, e più avanti si aggiungerà una torre.",
     "t": "Tocca tutti i pezzi bianchi che si occupano della casa e5, sia quello che la occupa sia quelli che la difendono."
    },
    {
     "l": 3,
     "s": "1.&nbsp;Dg6",
     "tito": "Il sacrificio accettato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r4k/p2b1rpn/1pq1p3/3p4/1P1B4/2P3R1/P1Q2PPP/5RK1 w - -&quot;,&quot;sol&quot;:[&quot;c2g6&quot;],&quot;si&quot;:&quot;La donna entra e il Nero non può difendere tutto.&quot;,&quot;altro&quot;:&quot;Porta la donna vicino al re, attaccando la torre.&quot;,&quot;id&quot;:&quot;sc49-31&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna attacca la torre in f7 e, insieme alla torre in g3, il punto g7. Minaccia anche Th3 contro il re.",
     "t": "Salwe non prese l’alfiere in h7. Se l’avesse fatto, come avrebbe continuato il Bianco?"
    },
    {
     "l": 2,
     "s": "18… Ce4",
     "tito": "Senza cedere l’alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2r1brk1/ppq3pp/3bpn2/3pN3/1P1B4/2PB4/P3QPPP/4RRK1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f6e4&quot;],&quot;no&quot;:{&quot;d6e5&quot;:&quot;È la mossa della partita. Il Bianco riprende con l’alfiere, e le case scure restano senza difensori.&quot;,&quot;f6g4&quot;:&quot;Il cavallo bianco e la donna controllano g4, e il pezzo si perde.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;e4&quot;],&quot;r&quot;:[&quot;d4&quot;,&quot;e5&quot;]},&quot;si&quot;:&quot;L’alfiere in d6 continua a guardare e5, la casa del bloccatore.&quot;,&quot;altro&quot;:&quot;Dalla casa f6 il cavallo può raggiungere una casa centrale difesa da un pedone.&quot;,&quot;id&quot;:&quot;sc49-32&quot;}\"></div>",
     "nr": 1,
     "sv": "I bloccatori bianchi stanno in d4 e in e5, due case scure. Con 1…&nbsp;Axe5 Salwe cedette l’unico pezzo capace di contenderle, e da quel momento comandarono i pezzi bianchi. Con il cavallo in e4 è invece il Bianco che deve decidere, e se lo cattura perde il suo alfiere campochiaro. Il Nero conserva il proprio.",
     "t": "Diciottesima mossa. Salwe catturò in e5 con l’alfiere, e fu un errore. Conserva quell’alfiere e porta invece il cavallo al centro, su una casa protetta dal pedone d5."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Con 7. dxc5 il Bianco cede un pedone centrale per un’idea.&quot;,1,&quot;Vuole la casa d4 per i pezzi.&quot;],[&quot;Il Nero non è mai riuscito a spingere il pedone in e5.&quot;,0,&quot;Ci è riuscito alla ventiquattresima mossa, troppo tardi.&quot;],[&quot;Per dominare il centro bisogna occuparlo con i pedoni.&quot;,0,&quot;La partita mostra che lo si può dominare con i pezzi.&quot;],[&quot;Alla fine l’alfiere in d3 blocca un pedone passato.&quot;,1,&quot;Il pedone nero in d4.&quot;]],&quot;id&quot;:&quot;sc49-33&quot;}\"></div>",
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
     "s": "f4",
     "tito": "La base del pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6rk/1bpq2rp/p1p1n1p1/3pPp2/1P3P2/2Q1BR2/P1P1B1PP/3R3K b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f4&quot;],&quot;si&quot;:&quot;Il cavallo la attacca dalla casa di blocco.&quot;,&quot;aiuto&quot;:&quot;Un pedone bianco protegge le case in diagonale davanti a sé.&quot;,&quot;id&quot;:&quot;sc49-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone e5 è protetto soltanto da quello in f4. Se f4 cade o si sposta, e5 resta isolato.",
     "t": "Il pedone bianco in e5 è protetto da un altro pedone. Tocca la sua base, che è anche un bersaglio del cavallo in e6."
    },
    {
     "l": 1,
     "s": "1.&nbsp;Cd3",
     "tito": "A chi affidare la guardia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3rr1k1/3q1ppp/1pn5/8/3p1N2/1Q4P1/PP3P1P/3RR1K1 w - -&quot;,&quot;sol&quot;:[&quot;f4d3&quot;],&quot;no&quot;:{&quot;b3d3&quot;:&quot;La donna blocca il pedone, ma un cavallo nero in e5 o in b4 la scaccerà subito.&quot;,&quot;d1d3&quot;:&quot;La torre blocca il pedone, ma perde la sua libertà, e il cavallo nero può attaccarla.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;d3&quot;],&quot;r&quot;:[&quot;d4&quot;]},&quot;si&quot;:&quot;Più un pezzo vale, meno conviene metterlo di guardia.&quot;,&quot;altro&quot;:&quot;Quale dei tre perde di meno restando fermo?&quot;,&quot;id&quot;:&quot;sc49-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Donna, torre e cavallo possono arrivare tutti e tre in d3. La donna e la torre sarebbero scacciate da pezzi di valore minore e perderebbero le loro linee. Il cavallo vale meno e resta attivo anche da fermo, perché da d3 controlla b4, c5, e5 e f4.",
     "t": "Siamo nel mediogioco. Il pedone nero in d4 è passato e va bloccato in d3. Ci possono andare la donna, una torre o il cavallo. Scegli il bloccatore giusto."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Dc6+",
     "tito": "Il re ha catturato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6rk/2pq2rp/p3B3/2p1Pp2/1P1p1p2/Q3B1R1/P1P3KP/3R4 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d7c6&quot;],&quot;no&quot;:{&quot;g7g3&quot;:&quot;Vince anche questa cattura, ma lo scacco di donna è più forte.&quot;,&quot;d7e6&quot;:&quot;Riprende un pezzo, ma lascia tempo al Bianco.&quot;},&quot;si&quot;:&quot;La diagonale aperta dal Nero con c5 e d4 porta fino al re.&quot;,&quot;altro&quot;:&quot;Quale scacco sfrutta la grande diagonale?&quot;,&quot;id&quot;:&quot;sc49-36&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco sulla grande diagonale. Il re deve muoversi e la torre in g3 cade, con un attacco decisivo sulla colonna g.",
     "t": "Dopo il sacrificio in g2 il Bianco ha preso con il re. Trova la risposta migliore del Nero."
    },
    {
     "l": 2,
     "s": "55…&nbsp;Cf6+ 56.&nbsp;Rf4 Te4+ 57.&nbsp;Rg3 Cxh7",
     "tito": "Un blocco con scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2R5/7R/8/1kpp1P2/p3nNK1/Pb2r3/1P6/8 w - -&quot;,&quot;prima&quot;:&quot;f4e6&quot;,&quot;linea&quot;:[&quot;e4f6&quot;,&quot;g4f4&quot;,&quot;e3e4&quot;,&quot;f4g3&quot;,&quot;f6h7&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Cerca uno scacco di cavallo che attacchi anche una torre.&quot;,&quot;id&quot;:&quot;sc49-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo si mette davanti al pedone f5 e dà scacco, attaccando anche la torre in h7. Lo scacco di torre successivo allontana il re, e il cavallo cattura.",
     "t": "Tocca al Nero. Il cavallo ha un salto che ferma un pedone e fa molto di più.",
     "tag": "Lichess J1roy"
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "1.&nbsp;d4 Cf6 2.&nbsp;c4 e6 3.&nbsp;Cc3 Ab4 4.&nbsp;a3 Axc3+ 5.&nbsp;bxc3 b6 6.&nbsp;Cf3 0-0 7.&nbsp;Dc2 d6 8.&nbsp;e3 c5",
     "tito": "Le mosse dell’apertura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;mosse&quot;:[&quot;d2d4&quot;,&quot;g8f6&quot;,&quot;c2c4&quot;,&quot;e7e6&quot;,&quot;b1c3&quot;,&quot;f8b4&quot;,&quot;a2a3&quot;,&quot;b4c3&quot;,&quot;b2c3&quot;,&quot;b7b6&quot;,&quot;g1f3&quot;,&quot;e8g8&quot;,&quot;d1c2&quot;,&quot;d7d6&quot;,&quot;e2e3&quot;,&quot;c7c5&quot;],&quot;note&quot;:{&quot;5&quot;:&quot;L’alfiere inchioda il cavallo.&quot;,&quot;8&quot;:&quot;I pedoni bianchi sono doppiati.&quot;,&quot;15&quot;:&quot;Il blocco del pedone c4.&quot;},&quot;si&quot;:&quot;Il pedone in c5 ha fermato quello in c4.&quot;,&quot;id&quot;:&quot;sc49-38&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero cede l’alfiere per il cavallo, raddoppia i pedoni bianchi e ferma quello in c4.",
     "t": "Gioca le mosse della variante vista nel paragrafo."
    },
    {
     "l": 2,
     "s": "Il cavallo da a5 e l’alfiere da a6.",
     "tito": "Chi attaccherà c4?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbq1rk1/p4ppp/1p1ppn2/2p5/2PP4/P1P1PN2/2Q2PPP/R1B1KB1R w KQ -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;a5&quot;,&quot;a6&quot;],&quot;si&quot;:&quot;Sono le due case indicate da Nimzowitsch per attaccare il pedone bloccato.&quot;,&quot;aiuto&quot;:&quot;Da quale casa della colonna a l’alfiere vede c4? E il cavallo?&quot;,&quot;id&quot;:&quot;sc49-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo di donna va in c6 e poi in a5, l’alfiere campochiaro esce in a6 sulla diagonale che porta a c4.",
     "t": "Il Nero vuole attaccare c4 con il cavallo b8 e con l’alfiere c8. Tocca le due case, sul bordo della scacchiera, in cui li porterà."
    },
    {
     "l": 1,
     "s": "c5",
     "tito": "Un bloccatore a buon mercato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbq1rk1/p1p2ppp/1p1ppn2/8/2PP4/P1P1PN2/2Q2PPP/R1B1KB1R b KQ -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c7c5&quot;],&quot;no&quot;:{&quot;d6d5&quot;:&quot;Il pedone si offre al cambio. Se il Bianco cattura, i suoi pedoni non sono più doppiati.&quot;,&quot;c7c6&quot;:&quot;Il pedone si ferma un passo prima, e quello bianco può ancora avanzare.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;c5&quot;],&quot;r&quot;:[&quot;c4&quot;]},&quot;si&quot;:&quot;Il blocco è fatto con un pedone, e i pezzi restano liberi di attaccare c4.&quot;,&quot;altro&quot;:&quot;Quale casa si trova davanti al pedone c4? Quale pedone nero può raggiungerla?&quot;,&quot;id&quot;:&quot;sc49-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in c5 ferma quello in c4. Un pedone vale meno di qualunque pezzo, quindi non teme i loro attacchi. In compenso resta fermo anche lui e controlla solo b4 e d4. Attaccare c4 toccherà ai pezzi.",
     "t": "Il pedone bianco in c4 è avanzato e ha un compagno doppiato alle spalle. Bloccalo con il pezzo che vale di meno."
    },
    {
     "l": 3,
     "s": "1…&nbsp;Cc4",
     "tito": "Doppiati no, deboli sì",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r4rk1/p4ppp/1p1ppn2/nPp5/3P3N/B1P3P1/P3PP1P/R2R2K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;a5c4&quot;],&quot;no&quot;:{&quot;f6d5&quot;:&quot;Il cavallo va al centro, ed è una buona mossa, ma la casa lasciata dal pedone bianco è un’altra.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;c4&quot;],&quot;fr&quot;:[[&quot;c4&quot;,&quot;a3&quot;,1]]},&quot;si&quot;:&quot;Da qui nessun pedone potrà mai scacciarlo.&quot;,&quot;altro&quot;:&quot;Da quale casa è partito il pedone che ora si trova in b5?&quot;,&quot;id&quot;:&quot;sc49-41&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera è stata catturata in b5 dal pedone c4, e quella casa è rimasta vuota. Nessun pedone bianco può più controllarla. In c4 il cavallo attacca l’alfiere in a3 e blocca il lato di donna bianco.",
     "t": "I pedoni bianchi non sono più doppiati, ma uno di loro ha lasciato una casa indifesa. Occupala con il cavallo."
    },
    {
     "l": 2,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nella Nimzo-Indiana il Nero cambia spesso l’alfiere per il cavallo in c3.&quot;,1,&quot;Così il Bianco resta con i pedoni doppiati.&quot;],[&quot;Un pedone bloccato è più facile da attaccare.&quot;,1,&quot;Non può sfuggire avanzando.&quot;],[&quot;Contro Mattison il Nero ha attaccato sempre lo stesso pedone.&quot;,0,&quot;Il bersaglio è passato da c4 a c3 e poi ad a2.&quot;],[&quot;Il pedone c5 dà scacco al re bianco.&quot;,0,&quot;Si limita a fermare c4 e a premere su d4.&quot;]],&quot;id&quot;:&quot;sc49-42&quot;}\"></div>",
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
     "s": "1.&nbsp;Rd3",
     "tito": "Il re o la torre?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r1rk1/p4ppp/8/8/3p4/1P5P/P3KPP1/2RR4 b - -&quot;,&quot;prima&quot;:&quot;f8e8&quot;,&quot;sol&quot;:[&quot;e2d3&quot;],&quot;no&quot;:{&quot;e2d2&quot;:&quot;Il re para lo scacco, ma lascia al pedone la casa d3.&quot;,&quot;e2f1&quot;:&quot;Il re torna indietro, e per bloccare il pedone servirà una torre.&quot;,&quot;e2f3&quot;:&quot;Il re si allontana dal pedone passato.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;d3&quot;],&quot;fr&quot;:[[&quot;d3&quot;,&quot;d4&quot;,1]]},&quot;si&quot;:&quot;Il re blocca e attacca, e le torri restano attive.&quot;,&quot;altro&quot;:&quot;Con una sola mossa si può parare lo scacco e occupare la casa davanti al pedone.&quot;,&quot;id&quot;:&quot;sc49-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re si mette davanti al pedone e lo attacca. Le torri bianche restano libere di attaccare d4 e di entrare sulla colonna c. Con una torre in d3 sarebbero loro a restare ferme.",
     "t": "Il re bianco è sotto scacco. Il pedone d4 va bloccato, e una torre di guardia resterebbe ferma. Affida la casa di blocco al pezzo giusto."
    },
    {
     "l": 2,
     "s": "1…&nbsp;a5",
     "tito": "Se la torre lascia la colonna a",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r7/r2k2pp/p7/1pPp4/1P1Pp3/4P3/R4KPP/R7 w - -&quot;,&quot;prima&quot;:&quot;a1f1&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;a6a5&quot;],&quot;no&quot;:{&quot;d7c6&quot;:&quot;Il re si avvicina, ma lascia al Bianco il tempo di bloccare in a5.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;a5&quot;,&quot;b4&quot;,1]]},&quot;si&quot;:&quot;Per questo la torre bianca in a5 era il bloccatore giusto. Fermava l’unica speranza di gioco del Nero.&quot;,&quot;altro&quot;:&quot;Quale pedone nero può ancora muoversi sul lato di donna?&quot;,&quot;id&quot;:&quot;sc49-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone si offre al cambio con b4, che sostiene c5. Il lato di donna si apre e le torri nere tornano a vivere. Con 1.&nbsp;Ta5 Nimzowitsch impedì proprio questa spinta, e costrinse il Nero a difendere a6.",
     "t": "Nimzowitsch–Nilsson, ma questa volta il Bianco porta la torre a1 sulla colonna aperta invece di bloccare in a5. Approfittane. Gioca la spinta che libera i tuoi pezzi."
    },
    {
     "l": 3,
     "s": "55.&nbsp;Re2 Re5 56.&nbsp;a7",
     "tito": "Togliersi dalla diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/P7/5p2/3kp1p1/6P1/1b4P1/5K2 b - -&quot;,&quot;prima&quot;:&quot;e4e3&quot;,&quot;linea&quot;:[&quot;f1e2&quot;,&quot;d4e5&quot;,&quot;a6a7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Occupa la casa davanti al pedone e3.&quot;,&quot;id&quot;:&quot;sc49-45&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta immediata in a7 permetterebbe lo scacco del pedone in e2, con complicazioni. Il re blocca il pedone e3 con calma. Il re nero lascia d4 per aprire la strada all’alfiere, ma allora il pedone a avanza e non si ferma più.",
     "t": "Tocca al Bianco. Prima di correre con il pedone a, metti al sicuro il lato di re.",
     "tag": "Lichess v6IkW"
    },
    {
     "l": 3,
     "s": "41…&nbsp;Rc6 42.&nbsp;Rd4 a6",
     "tito": "Due re di guardia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p2k4/8/2Pp1Kp1/8/P6P/8/8 w - -&quot;,&quot;prima&quot;:&quot;f5e5&quot;,&quot;linea&quot;:[&quot;d7c6&quot;,&quot;e5d4&quot;,&quot;a7a6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Blocca con il re e conserva le mosse dei pedoni laterali.&quot;,&quot;id&quot;:&quot;sc49-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero ferma il pedone c5 e protegge d5. Il re bianco deve fare lo stesso, in d4. I due blocchi sono uguali, ma il Nero ha una mossa di riserva sul lato di donna e il Bianco finisce in Zugzwang.",
     "t": "Tocca al Nero. Ogni giocatore ha un pedone passato. Chi dovrà lasciare il blocco per primo?",
     "tag": "Lichess 9MNcN"
    },
    {
     "l": 1,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nel finale il re è un buon bloccatore.&quot;,1,&quot;Rischia poco e attacca il pedone che ha davanti.&quot;],[&quot;Una torre che blocca un pedone perde mobilità.&quot;,1,&quot;Per questo si sceglie solo se ci sono altri pezzi attivi.&quot;],[&quot;La torre non deve mai fare da bloccatore.&quot;,0,&quot;La partita con Nilsson mostra un caso in cui è la scelta giusta.&quot;],[&quot;Il re in d3 lasciava libere le torri nere.&quot;,0,&quot;Erano legate alla difesa di d4.&quot;]],&quot;id&quot;:&quot;sc49-47&quot;}\"></div>",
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
     "s": "1.&nbsp;d6",
     "tito": "Via libera",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r2k1/p6p/r5p1/2qPQp2/2P2P2/8/6BP/5R1K w - -&quot;,&quot;sol&quot;:[&quot;d5d6&quot;],&quot;si&quot;:&quot;Il blocco è saltato in due mosse.&quot;,&quot;altro&quot;:&quot;La casa d6 è libera.&quot;,&quot;id&quot;:&quot;sc49-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone avanza e scopre la quinta traversa. La donna bianca, protetta dal pedone f4, attacca quella nera, e lo scacco in d5 è nell’aria.",
     "t": "La torre nera ha lasciato la casa di blocco. Continua come Panov."
    },
    {
     "l": 3,
     "s": "1.&nbsp;Tb7+",
     "tito": "Prima lo scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r4/p5kp/3PP1p1/3r1p2/2P5/8/7P/1R5K w - -&quot;,&quot;sol&quot;:[&quot;b1b7&quot;],&quot;no&quot;:{&quot;c4d5&quot;:&quot;Il Nero cattura in d6 ed elimina un pedone decisivo.&quot;,&quot;e6e7&quot;:&quot;Il pedone e resta solo e il Nero cattura in d6.&quot;},&quot;si&quot;:&quot;La torre in settima mette il re in difficoltà prima della cattura.&quot;,&quot;altro&quot;:&quot;C’è uno scacco che migliora la torre.&quot;,&quot;id&quot;:&quot;sc49-49&quot;}\"></div>",
     "nr": 1,
     "sv": "Se il Bianco riprende subito in d5, la torre nera cattura in d6 e la partita si riequilibra. Lo scacco porta il re in f6 e solo dopo si cattura in d5, con i pedoni protetti e la torre in settima.",
     "t": "È la variante in cui il Nero cattura l’alfiere in d5. Trova l’unica mossa che vince."
    },
    {
     "l": 1,
     "s": "50.&nbsp;Ah7+ Rxh7 51.&nbsp;g8=D#",
     "tito": "Un’esca per il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/5pP1/p6p/4q3/1p2B1RP/2p3PK/8/8 b - -&quot;,&quot;prima&quot;:&quot;e5e6&quot;,&quot;linea&quot;:[&quot;e4h7&quot;,&quot;g8h7&quot;,&quot;g7g8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Attira il re lontano da g8.&quot;,&quot;id&quot;:&quot;sc49-50&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero blocca il pedone g7. L’alfiere si offre in h7, il re deve catturarlo e lascia libera la casa di promozione.",
     "t": "Tocca al Bianco. Il re nero è l’unico bloccatore del pedone g7.",
     "tag": "Lichess jwlR6"
    },
    {
     "l": 2,
     "s": "37.&nbsp;Aa7+ Rxa7 38.&nbsp;b8=D+ Ra6 39.&nbsp;Db7#",
     "tito": "Il re fuori posto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k5/1P2b3/2p1b3/p3P1p1/r7/2p5/5B1P/1R4K1 b - -&quot;,&quot;prima&quot;:&quot;c8b8&quot;,&quot;linea&quot;:[&quot;f2a7&quot;,&quot;b8a7&quot;,&quot;b7b8q&quot;,&quot;a7a6&quot;,&quot;b8b7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Cerca uno scacco che il re debba accettare.&quot;,&quot;id&quot;:&quot;sc49-51&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si offre in a7. Il re deve lasciare b8, e il pedone b7 si promuove con un nuovo scacco. La torre in b1 completa il lavoro.",
     "t": "Tocca al Bianco. Il re nero in b8 ferma il pedone b7. Convincilo ad andarsene.",
     "tag": "Lichess DE91t"
    },
    {
     "l": 2,
     "s": "38…&nbsp;Re6 39.&nbsp;Rf4 d3 40.&nbsp;Re3 Rxe5",
     "tito": "Il bloccatore non può aspettare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3k3p/6p1/p1p1P1P1/P1PpK3/7P/8/8 w - -&quot;,&quot;prima&quot;:&quot;h3h4&quot;,&quot;linea&quot;:[&quot;d7e6&quot;,&quot;e4f4&quot;,&quot;d4d3&quot;,&quot;f4e3&quot;,&quot;e6e5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Attacca e5 con il re e lascia la mossa al Bianco.&quot;,&quot;id&quot;:&quot;sc49-52&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero attacca il pedone e5. Il re bianco sorveglia la casa d3, davanti al pedone d4, e difende e5, ma è il suo turno e deve muoversi. Qualunque casa scelga, lascia uno dei due compiti.",
     "t": "Tocca al Nero. Il re bianco in e4 fa la guardia a due pedoni. Aggiungi un problema.",
     "tag": "Lichess Y161N"
    },
    {
     "l": 3,
     "s": "38.&nbsp;De5+ Rg8 39.&nbsp;Dxd6 Dxd6 40.&nbsp;e7+ Rh8 41.&nbsp;e8=D+",
     "tito": "Eliminare la donna di guardia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7k/p5qp/3rP1p1/2Q2p2/4p3/1B4P1/P5KP/8 b - -&quot;,&quot;prima&quot;:&quot;g7e7&quot;,&quot;linea&quot;:[&quot;c5e5&quot;,&quot;h8g8&quot;,&quot;e5d6&quot;,&quot;e7d6&quot;,&quot;e6e7&quot;,&quot;g8h8&quot;,&quot;e7e8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Comincia con uno scacco di donna che attacca anche la torre.&quot;,&quot;id&quot;:&quot;sc49-53&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera in e7 blocca il pedone e6. Dopo il cambio in d6 è costretta a riprendere e lascia la casa. Il pedone avanza con scacco di scoperta dell’alfiere e si promuove.",
     "t": "Tocca al Bianco. La donna nera ferma il pedone e6. Costringila a muoversi.",
     "tag": "Lichess dFCdR"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Cambiare il bloccatore è un modo per rompere il blocco.&quot;,1,&quot;Se chi riprende non torna sulla stessa casa, il pedone è libero.&quot;],[&quot;La donna è un bloccatore difficile da scacciare.&quot;,0,&quot;Qualunque attacco di un pezzo minore la costringe a muoversi.&quot;],[&quot;Un re che blocca può essere costretto dallo Zugzwang ad andarsene.&quot;,1,&quot;Succede spesso nei finali di pedoni.&quot;],[&quot;Per rompere un blocco non si sacrifica mai materiale.&quot;,0,&quot;Panov ha dato una torre per un alfiere.&quot;]],&quot;id&quot;:&quot;sc49-54&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc49.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "In ogni posizione un pedone passato è fermato da un pezzo avversario. Trova il modo di togliere il bloccatore e di sfruttare il pedone.",
    "es": [
     {
      "l": 1,
      "s": "1.&nbsp;Dxf8+ Rh7 2.&nbsp;Dg8#",
      "tito": "La torre davanti a f7",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2r1k/4QP2/p6p/n2qb1p1/5p2/2P5/PPnN2PP/R1B1R1K1 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;e7f8&quot;,&quot;h8h7&quot;,&quot;f8g8&quot;],&quot;si&quot;:&quot;Il pedone f7 protegge la donna in g8.&quot;,&quot;altro&quot;:&quot;Elimina il bloccatore con scacco.&quot;,&quot;id&quot;:&quot;sc49-55&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna cattura la torre in f8 con scacco. Il re va in h7 e la donna entra in g8, protetta dal pedone f7. Il pedone non si è mosso, ma ha deciso.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess JyHxi"
     },
     {
      "l": 1,
      "s": "1.&nbsp;Dxe7+ Rg8 2.&nbsp;Df7#",
      "tito": "Il cavallo in e7",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r6r/1b2n1k1/4P1pp/pppP1p2/2P2qPQ/1P5P/P7/4R1K1 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;h4e7&quot;,&quot;g7g8&quot;,&quot;e7f7&quot;],&quot;si&quot;:&quot;Il pedone e6 protegge la casa f7.&quot;,&quot;altro&quot;:&quot;Il cavallo in e7 ha due compiti. Toglilo.&quot;,&quot;id&quot;:&quot;sc49-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in e7 fermava il pedone e difendeva il re. Dopo la cattura il re va in g8 e la donna dà matto in f7, sostenuta dal pedone e6.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess kXIHd"
     },
     {
      "l": 1,
      "s": "1.&nbsp;Txd8+ Re7 2.&nbsp;Te8#",
      "tito": "La torre in d8",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2Rr1k2/p2P1ppp/8/P5P1/3R4/1p5P/1r3PK1/2q5 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;c8d8&quot;,&quot;f8e7&quot;,&quot;d8e8&quot;],&quot;si&quot;:&quot;La torre in e8 è protetta dal pedone.&quot;,&quot;altro&quot;:&quot;Cattura il bloccatore, poi usa il sostegno del pedone.&quot;,&quot;id&quot;:&quot;sc49-57&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre cattura in d8 con scacco. Il re può soltanto salire in e7 e la torre torna a dare scacco in e8, protetta dal pedone d7. È matto.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess YkuVA"
     },
     {
      "l": 2,
      "s": "1.&nbsp;Dxe8+ Txe8 2.&nbsp;Tf8+ Txf8 3.&nbsp;exf8=D#",
      "tito": "Due guardiani, due sacrifici",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r2r2k/2p1P1pp/p1Q5/1p6/6q1/2P3B1/P1P4P/5RK1 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;c6e8&quot;,&quot;b8e8&quot;,&quot;f1f8&quot;,&quot;e8f8&quot;,&quot;e7f8q&quot;],&quot;si&quot;:&quot;Il secondo bloccatore è stato attirato via.&quot;,&quot;altro&quot;:&quot;Se un bloccatore ne sostituisce un altro, bisogna allontanare anche quello.&quot;,&quot;id&quot;:&quot;sc49-58&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna cattura la prima torre in e8 e la seconda la riprende, diventando il nuovo bloccatore. La torre bianca la attira in f8 e il pedone e cattura promuovendosi, con matto.",
      "t": "Tocca al Bianco. Matto in tre mosse.",
      "tag": "Lichess Btw4w"
     },
     {
      "l": 2,
      "s": "1.&nbsp;Axb7 Rxb7 2.&nbsp;Re6 Rxb6 3.&nbsp;Rxf6",
      "tito": "Il cambio in b7",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k6/1b6/1P1K1p1p/7P/8/5B2/8/8 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;f3b7&quot;,&quot;b8b7&quot;,&quot;d6e6&quot;,&quot;b7b6&quot;,&quot;e6f6&quot;],&quot;si&quot;:&quot;Il pedone b6 è servito da esca.&quot;,&quot;altro&quot;:&quot;Cambia gli alfieri e porta il re dalla parte dei pedoni neri.&quot;,&quot;id&quot;:&quot;sc49-59&quot;}\"></div>",
      "nr": 1,
      "sv": "Dopo il cambio degli alfieri il re nero deve perdere tempo per catturare b6. Il re bianco intanto prende i pedoni f6 e h6, e il pedone h si promuove. Si vince con la distanza dei re, come nel capitolo 35.",
      "t": "Tocca al Bianco. L’alfiere nero blocca b6. Cerca un finale di pedoni vinto.",
      "tag": "Lichess 5iNzi"
     },
     {
      "l": 2,
      "s": "1.&nbsp;Dxc8+ Dxc8 2.&nbsp;Ce7+ Rh7 3.&nbsp;Cxc8",
      "tito": "Un bloccatore attirato",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3k1/2P2pp1/Q2pq3/3N4/4p3/1r3nPp/2R2P2/K1R5 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;a6c8&quot;,&quot;e6c8&quot;,&quot;d5e7&quot;,&quot;g8h7&quot;,&quot;e7c8&quot;],&quot;si&quot;:&quot;La donna nera è stata attirata nel doppio di cavallo.&quot;,&quot;altro&quot;:&quot;Dopo la cattura in c8, cerca uno scacco di cavallo.&quot;,&quot;id&quot;:&quot;sc49-60&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna dà scacco catturando in c8. La donna nera riprende e finisce su una casa in cui il cavallo la attacca con scacco, da e7. Alla fine il Bianco ha guadagnato una torre e il pedone c7 è ancora vivo.",
      "t": "Tocca al Bianco. Una torre blocca c7.",
      "tag": "Lichess m08X2"
     },
     {
      "l": 3,
      "s": "1.&nbsp;Dxf8+ Axf8 2.&nbsp;Af6+ Ag7 3.&nbsp;f8=D#",
      "tito": "L’alfiere torna indietro",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2r1k/pp3Pbp/3Q2p1/6B1/2B1P3/2N5/Pq4PP/R6K w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;d6f8&quot;,&quot;g7f8&quot;,&quot;g5f6&quot;,&quot;f8g7&quot;,&quot;f7f8q&quot;],&quot;si&quot;:&quot;L’alfiere non poteva difendere il re e bloccare il pedone.&quot;,&quot;altro&quot;:&quot;L’alfiere che ha ripreso ha due compiti.&quot;,&quot;id&quot;:&quot;sc49-61&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna cattura la torre in f8 e l’alfiere riprende, diventando bloccatore. Lo scacco in f6 lo richiama in g7 a coprire il re, e la casa f8 si libera. Il pedone si promuove con matto.",
      "t": "Tocca al Bianco. Matto in tre mosse.",
      "tag": "Lichess TO7es"
     },
     {
      "l": 3,
      "s": "1…&nbsp;Axa1 2.&nbsp;Cxa3 Ac3+ 3.&nbsp;Rxc3 a1=D+",
      "tito": "Togliersi di mezzo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/5bk1/8/7P/r3P3/p1NK4/R7 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;f6a1&quot;,&quot;c2a3&quot;,&quot;a1c3&quot;,&quot;d2c3&quot;,&quot;a2a1q&quot;],&quot;si&quot;:&quot;Uno sgombero con scacco, come nel capitolo 16.&quot;,&quot;altro&quot;:&quot;Dopo la cattura il bloccatore è un tuo pezzo. Spostalo con uno scacco.&quot;,&quot;id&quot;:&quot;sc49-62&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere cattura la torre in a1, ma ora è lui a occupare la casa di promozione. Dopo che il cavallo ha preso in a3, l’alfiere si offre in c3 con scacco e libera a1.",
      "t": "Tocca al Nero. La torre bianca blocca il pedone a2.",
      "tag": "Lichess NnmLV"
     },
     {
      "l": 3,
      "s": "1.&nbsp;Txc6 Txc6 2.&nbsp;d7",
      "tito": "Due pedoni contro una torre",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r5/5p2/1RbP1p1p/p1P1k3/8/P3KP1P/8/8 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;b6c6&quot;,&quot;c8c6&quot;,&quot;d6d7&quot;],&quot;si&quot;:&quot;Il pedone c5 toglie alla torre la casa d6.&quot;,&quot;altro&quot;:&quot;Elimina l’alfiere anche a costo della torre.&quot;,&quot;id&quot;:&quot;sc49-63&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre cattura l’alfiere che blocca c5. La torre nera riprende, ma il pedone d avanza in d7 e non si può fermare. La casa d6 è controllata dal pedone c5, e in c8 la torre verrebbe catturata.",
      "t": "Tocca al Bianco. L’alfiere in c6 ferma i pedoni.",
      "tag": "Lichess 3f8UW"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: togliere il bloccatore",
  "gruppi": [
   {
    "istr": "Venti posizioni in cui un pedone passato è fermato da un pezzo, dalla più facile alla più difficile. Individua il bloccatore, poi chiediti se si può catturare, scacciare o attirare altrove.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1pp3k1/p2p4/4p2B/4PnPP/3P2K1/PP6/8 b - -&quot;,&quot;prima&quot;:&quot;f4h5&quot;,&quot;linea&quot;:[&quot;g4h5&quot;,&quot;g7h6&quot;,&quot;g3g4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in h5 fermava il pedone h4. Dopo la cattura il re bianco difende il pedone passato.&quot;,&quot;id&quot;:&quot;li-9KWdP&quot;,&quot;tit&quot;:&quot;Lichess 9KWdP · difficoltà 672&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k4r/5R2/pp6/8/P7/2P2pP1/1P3Pbp/6RK w - -&quot;,&quot;prima&quot;:&quot;g1g2&quot;,&quot;linea&quot;:[&quot;f3g2&quot;,&quot;h1g2&quot;,&quot;h2h1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re bianco in h1 bloccava il pedone h2. Attirato in g2, lascia la casa di promozione.&quot;,&quot;id&quot;:&quot;li-ODTIA&quot;,&quot;tit&quot;:&quot;Lichess ODTIA · difficoltà 719&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4Rr1k/1p3Ppp/p7/2qp4/8/8/P1P3PP/4R2K b - -&quot;,&quot;prima&quot;:&quot;h7h6&quot;,&quot;linea&quot;:[&quot;e8f8&quot;,&quot;c5f8&quot;,&quot;e1e8&quot;,&quot;h8h7&quot;,&quot;e8f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre in f8 bloccava f7. Eliminata quella, la donna nera finisce inchiodata.&quot;,&quot;id&quot;:&quot;li-4xQZj&quot;,&quot;tit&quot;:&quot;Lichess 4xQZj · difficoltà 733&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6Bk/2p2K1P/3r1PPb/8/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;c6c5&quot;,&quot;linea&quot;:[&quot;g5g6&quot;,&quot;h5g6&quot;,&quot;f5g6&quot;,&quot;h7g8&quot;,&quot;h6h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere in h7 bloccava il pedone h6. Costretto a catturare in g6, gli apre la strada.&quot;,&quot;id&quot;:&quot;li-W3zJ7&quot;,&quot;tit&quot;:&quot;Lichess W3zJ7 · difficoltà 754&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4P1N1/1p3Kb1/2p5/p1k5/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;g6e8&quot;,&quot;linea&quot;:[&quot;g7e8&quot;,&quot;a4a3&quot;,&quot;e8d6&quot;,&quot;c4b3&quot;,&quot;e7e8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Tolto l’alfiere in e8, il cavallo si sposta con scacco e lascia la casa al pedone.&quot;,&quot;id&quot;:&quot;li-AWWTV&quot;,&quot;tit&quot;:&quot;Lichess AWWTV · difficoltà 1099&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3k1/5ppp/4p3/3p4/1P1b1N1P/r3RPP1/p2Q4/K1R5 w - -&quot;,&quot;prima&quot;:&quot;d2d4&quot;,&quot;linea&quot;:[&quot;c8c1&quot;,&quot;a1b2&quot;,&quot;a2a1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re in a1 bloccava il pedone a2. Lo scacco di torre lo manda in b2 e il pedone si promuove.&quot;,&quot;id&quot;:&quot;li-cazZo&quot;,&quot;tit&quot;:&quot;Lichess cazZo · difficoltà 1169&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4k2/5p1p/8/2p3pN/8/1pPP2PP/qQ6/4R1K1 w - -&quot;,&quot;prima&quot;:&quot;e1b1&quot;,&quot;linea&quot;:[&quot;a2b2&quot;,&quot;b1b2&quot;,&quot;a8a1&quot;,&quot;g1g2&quot;,&quot;a1a2&quot;,&quot;b2a2&quot;,&quot;b3a2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Una torre bloccava b3. Dopo i sacrifici il pedone arriva in a2.&quot;,&quot;id&quot;:&quot;li-QyiYI&quot;,&quot;tit&quot;:&quot;Lichess QyiYI · difficoltà 1218&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/1p3pp1/5n2/7p/8/p6P/bpB2PP1/1R1Q2K1 w - -&quot;,&quot;prima&quot;:&quot;d1d6&quot;,&quot;linea&quot;:[&quot;a2b1&quot;,&quot;c2b1&quot;,&quot;a3a2&quot;,&quot;b1a2&quot;,&quot;a8a2&quot;,&quot;d6d8&quot;,&quot;g8h7&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Presa la torre che bloccava b2, il pedone a avanza e il Bianco deve cedere materiale.&quot;,&quot;id&quot;:&quot;li-iJlgm&quot;,&quot;tit&quot;:&quot;Lichess iJlgm · difficoltà 1324&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4k3/4P1pp/3P4/1r2P3/8/8/1p4KP/5R2 b - -&quot;,&quot;prima&quot;:&quot;b2b1q&quot;,&quot;linea&quot;:[&quot;f1f8&quot;,&quot;e8d7&quot;,&quot;e7e8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re in e8 bloccava il pedone. Lo scacco lo scaccia e il pedone si promuove con matto.&quot;,&quot;id&quot;:&quot;li-tTPEZ&quot;,&quot;tit&quot;:&quot;Lichess tTPEZ · difficoltà 1347&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;KQ6/3k1p2/3P4/4P3/8/8/1q6/8 b - -&quot;,&quot;prima&quot;:&quot;b2e5&quot;,&quot;linea&quot;:[&quot;b8c7&quot;,&quot;d7e6&quot;,&quot;c7e7&quot;,&quot;e6d5&quot;,&quot;e7e5&quot;,&quot;d5e5&quot;,&quot;d6d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re nero in d7 fermava il pedone d6. Gli scacchi lo allontanano fino al cambio delle donne.&quot;,&quot;id&quot;:&quot;li-FMoSb&quot;,&quot;tit&quot;:&quot;Lichess FMoSb · difficoltà 1387&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1nkr1b1r/Qq4p1/1Ppp1n2/4pP2/4P2p/2N1B3/6PP/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;h4h3&quot;,&quot;linea&quot;:[&quot;a7b7&quot;,&quot;c8b7&quot;,&quot;a1a7&quot;,&quot;b7c8&quot;,&quot;a7c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna in b7 bloccava b6. Dopo il sacrificio il pedone sostiene la torre in c7.&quot;,&quot;id&quot;:&quot;li-0TVXg&quot;,&quot;tit&quot;:&quot;Lichess 0TVXg · difficoltà 1391&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k6/1P6/2P5/1PKn1p2/5P2/7p/7P/8 b - -&quot;,&quot;prima&quot;:&quot;d5c7&quot;,&quot;linea&quot;:[&quot;b5b6&quot;,&quot;c7e6&quot;,&quot;c5d6&quot;,&quot;e6d4&quot;,&quot;c6c7&quot;,&quot;b8b7&quot;,&quot;d6d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re in b8 bloccava b7. Sacrificando quel pedone il Bianco lo attira fuori strada, e il pedone c passa.&quot;,&quot;id&quot;:&quot;li-cf2QW&quot;,&quot;tit&quot;:&quot;Lichess cf2QW · difficoltà 1421&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r2k/8/3p1PPb/2pP3P/pnPp4/5RK1/8/1B6 b - -&quot;,&quot;prima&quot;:&quot;e8f8&quot;,&quot;linea&quot;:[&quot;g6g7&quot;,&quot;h6g7&quot;,&quot;f6g7&quot;,&quot;h8g7&quot;,&quot;h5h6&quot;,&quot;g7h6&quot;,&quot;f3f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;I pedoni bianchi attirano il re nero, e la torre in f8 resta indifesa.&quot;,&quot;id&quot;:&quot;li-DclUw&quot;,&quot;tit&quot;:&quot;Lichess DclUw · difficoltà 1423&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7b/p3k2P/1p4p1/6N1/1P2K3/P3B2P/r7/8 b - -&quot;,&quot;prima&quot;:&quot;a2a3&quot;,&quot;linea&quot;:[&quot;e3d4&quot;,&quot;h8d4&quot;,&quot;e4d4&quot;,&quot;e7f6&quot;,&quot;h7h8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere in h8 bloccava il pedone h7. Attaccato con un sacrificio, deve andarsene.&quot;,&quot;id&quot;:&quot;li-2qjvz&quot;,&quot;tit&quot;:&quot;Lichess 2qjvz · difficoltà 1468&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k3/5P1R/8/3p1BB1/2p2P2/2n5/6K1/q7 b - -&quot;,&quot;prima&quot;:&quot;e8f8&quot;,&quot;linea&quot;:[&quot;g5h6&quot;,&quot;f8e7&quot;,&quot;f7f8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re in f8 bloccava f7. Lo scacco dell’alfiere lo costringe a spostarsi.&quot;,&quot;id&quot;:&quot;li-1MnjM&quot;,&quot;tit&quot;:&quot;Lichess 1MnjM · difficoltà 1616&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/k1q2r2/pb2QP1p/8/8/8/P5PP/4R2K b - -&quot;,&quot;prima&quot;:&quot;b6d4&quot;,&quot;linea&quot;:[&quot;e6f7&quot;,&quot;c7f7&quot;,&quot;e1e7&quot;,&quot;a7b6&quot;,&quot;e7f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre in f7 bloccava f6. Dopo il cambio la torre attacca insieme re e donna.&quot;,&quot;id&quot;:&quot;li-NJXpu&quot;,&quot;tit&quot;:&quot;Lichess NJXpu · difficoltà 1631&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3Q2pk/6rp/1R6/5q2/2P1nP1P/4R1p1/6K1 w - -&quot;,&quot;prima&quot;:&quot;d7d3&quot;,&quot;linea&quot;:[&quot;f4h2&quot;,&quot;g1h2&quot;,&quot;g2g1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re bianco in g1 bloccava g2. La donna si sacrifica per spostarlo.&quot;,&quot;id&quot;:&quot;li-UTD60&quot;,&quot;tit&quot;:&quot;Lichess UTD60 · difficoltà 1730&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1R2pk2/3p3p/3Pq3/P3r1r1/3Q4/1P3PpP/4R1K1 w - -&quot;,&quot;prima&quot;:&quot;e1e4&quot;,&quot;linea&quot;:[&quot;e5h2&quot;,&quot;g1h2&quot;,&quot;g2g1q&quot;,&quot;h2h3&quot;,&quot;g1g2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re bianco è attirato in h2 e il pedone g2 si promuove con scacco.&quot;,&quot;id&quot;:&quot;li-LD5iC&quot;,&quot;tit&quot;:&quot;Lichess LD5iC · difficoltà 1920&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6p1/5pkp/1b6/1Pq5/R2p1P1P/3Q2P1/5K2 w - -&quot;,&quot;prima&quot;:&quot;a3a5&quot;,&quot;linea&quot;:[&quot;c4c1&quot;,&quot;d2c1&quot;,&quot;d3d2&quot;,&quot;a5b5&quot;,&quot;d2c1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna bianca in d2 bloccava d3. Attirata in c1, lascia avanzare il pedone con scacco.&quot;,&quot;id&quot;:&quot;li-Yo7uC&quot;,&quot;tit&quot;:&quot;Lichess Yo7uC · difficoltà 2016&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/pq3ppn/1p2P2p/3N4/3P4/1Q4P1/P6P/5RK1 b - -&quot;,&quot;prima&quot;:&quot;b7d5&quot;,&quot;linea&quot;:[&quot;b3d5&quot;,&quot;d8d5&quot;,&quot;e6e7&quot;,&quot;h7f6&quot;,&quot;f1f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna in d5 bloccava d4 e guardava e6. Dopo il cambio il pedone e avanza e non si ferma.&quot;,&quot;id&quot;:&quot;li-bbasy&quot;,&quot;tit&quot;:&quot;Lichess bbasy · difficoltà 2201&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Quale pezzo sta davanti al pedone passato? Cerca prima gli scacchi e le catture che lo riguardano.&quot;},&quot;id&quot;:&quot;sc49-64&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
