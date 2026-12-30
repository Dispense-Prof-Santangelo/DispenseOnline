/* SCACCHI, CAPITOLO 12 — testi originali. File generato da SCACCHI/generatori/cap12.py: non modificare a mano. */
LIBRO.capitoli.sc12.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "b8, f8, g8",
     "tito": "I bersagli veri",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;1r3nk1/2p2ppp/8/8/1b2Q3/8/5PPP/6K1 b - -&quot;,&quot;sol&quot;:[&quot;b8&quot;,&quot;f8&quot;,&quot;g8&quot;],&quot;si&quot;:&quot;Un pezzo difeso che vale meno di quello che attacca non è un bersaglio.&quot;,&quot;aiuto&quot;:&quot;Per ognuno dei due chiediti chi riprenderebbe dopo la cattura. Conta anche il re.&quot;,&quot;id&quot;:&quot;sc12-1&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in e4 vede l’alfiere in b4 lungo la traversa e il pedone in h7 lungo la diagonale. L’alfiere è difeso dalla torre in b8, il pedone dal cavallo in f8 e dal re. Catturarne uno costerebbe la donna, quindi non è un vero doppio attacco.",
     "t": "La donna bianca attacca l’alfiere in b4 e il pedone in h7, ma sono tutti e due difesi. Tocca tutti i pezzi neri che ne difendono almeno uno."
    },
    {
     "l": 1,
     "s": "1.&nbsp;De4",
     "tito": "Torre e cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r5k1/p4pp1/1p5p/8/1n6/7P/1P2QPP1/6K1 w - -&quot;,&quot;sol&quot;:[&quot;e2e4&quot;],&quot;si&quot;:&quot;La casa e4 è l’incrocio fra la grande diagonale e la quarta traversa.&quot;,&quot;altro&quot;:&quot;Segui le linee che partono dai due pezzi neri e cerca dove si incontrano.&quot;,&quot;id&quot;:&quot;sc12-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Da e4 la donna attacca la torre in a8 lungo la diagonale e il cavallo in b4 lungo la traversa. Il Nero può salvarne uno solo.",
     "t": "La torre in a8 e il cavallo in b4 sono indifesi. Trova la mossa che li attacca insieme."
    },
    {
     "l": 2,
     "s": "29.&nbsp;Dd5 Te8 30.&nbsp;Dxa2",
     "tito": "Due torri scoperte",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/2p2ppp/p7/2Q5/P7/7P/1r3PPK/8 b - -&quot;,&quot;prima&quot;:&quot;b2a2&quot;,&quot;linea&quot;:[&quot;c5d5&quot;,&quot;a8e8&quot;,&quot;d5a2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Una torre indifesa è un bersaglio, due sono un invito.&quot;,&quot;id&quot;:&quot;sc12-3&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in d5 attacca la torre in a8 e quella in a2, su due diagonali diverse. Una si mette in salvo e la donna cattura l’altra.",
     "t": "Le due torri nere non si proteggono, perché fra loro c’è un pedone. Attaccale tutte e due.",
     "tag": "Lichess YSrY9"
    },
    {
     "l": 2,
     "s": "e1",
     "tito": "Doppio attacco o scoperta?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;4k3/1q3ppp/8/8/4N3/8/5PPP/4R1K1 w - -&quot;,&quot;prima&quot;:&quot;e4c5&quot;,&quot;sol&quot;:[&quot;e1&quot;],&quot;per&quot;:{&quot;c5&quot;:&quot;Il cavallo attacca la donna in b7, ma non il re.&quot;},&quot;aiuto&quot;:&quot;Segui le linee che arrivano al re in e8.&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;e1&quot;,&quot;e8&quot;,1],[&quot;c5&quot;,&quot;b7&quot;]]},&quot;si&quot;:&quot;Due minacce da due pezzi diversi. Non è un doppio attacco di cavallo, ma una scoperta.&quot;,&quot;id&quot;:&quot;sc12-4&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo si è spostato e attacca la donna. La torre in e1, rimasta ferma, dà scacco. Le minacce vengono da due pezzi diversi, quindi è un attacco di scoperta.",
     "t": "Il cavallo bianco va in c5. Adesso il re nero è sotto scacco e la donna in b7 è attaccata. Tocca il pezzo bianco che dà scacco."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un doppio attacco può essere fatto da qualunque pezzo.&quot;,1,&quot;Cambiano solo le direzioni e le distanze.&quot;],[&quot;Un pezzo difeso non è mai un bersaglio.&quot;,0,&quot;Lo è se vale più del pezzo che lo attacca.&quot;],[&quot;Il re è sempre un bersaglio valido.&quot;,1,&quot;Lo scacco va parato subito.&quot;],[&quot;Nel doppio attacco le due minacce vengono da due pezzi diversi.&quot;,0,&quot;Quello è l’attacco di scoperta.&quot;]],&quot;id&quot;:&quot;sc12-5&quot;}\"></div>",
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
     "s": "h2, g3, f4, d8",
     "tito": "Le case chiave",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/2r3k1/8/8/7n/8/8/K7 w - -&quot;,&quot;sol&quot;:[&quot;h2&quot;,&quot;g3&quot;,&quot;f4&quot;,&quot;d8&quot;],&quot;si&quot;:&quot;Le case controllate dal Nero vanno scartate.&quot;,&quot;aiuto&quot;:&quot;Segui le linee della torre e quelle del cavallo, come se fossero due donne. Poi escludi le case che il Nero controlla.&quot;,&quot;id&quot;:&quot;sc12-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla torre in c7 partono una colonna, una traversa e due diagonali, dal cavallo in h4 altrettante linee. Queste sono le case in cui si incontrano e in cui la donna non verrebbe catturata.",
     "t": "Una donna bianca sta per entrare in gioco. Tocca tutte le case sicure da cui attaccherebbe insieme la torre in c7 e il cavallo in h4."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Txe1+",
     "tito": "Perché prima il cambio?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r3r1k1/ppp2p2/3q2pp/n1pP4/8/2P2N1P/P1Q2PP1/R3R1K1 w - -&quot;,&quot;prima&quot;:&quot;c2a4&quot;,&quot;sol&quot;:[&quot;e8e1&quot;],&quot;si&quot;:&quot;Il Nero ha cambiato con scacco e poi difenderà il cavallo. L’ordine delle mosse era decisivo.&quot;,&quot;no&quot;:{&quot;a5c6&quot;:&quot;Il cavallo si salva, ma il pedone in d5 lo cattura.&quot;,&quot;b7b6&quot;:&quot;Difende il cavallo, ma il Bianco cambia le torri in e8 e poi la donna cattura quella che ha ripreso. Prima serve uno scacco.&quot;},&quot;altro&quot;:&quot;Il Nero ha due pezzi attaccati. Cerca una cattura che dia scacco.&quot;,&quot;id&quot;:&quot;sc12-7&quot;}\"></div>",
     "nr": 1,
     "sv": "In e8 la torre nera è ancora difesa dall’altra e può cambiarsi con scacco. Dopo Txe1 il Nero ha il tempo di difendere il cavallo con b6. Il Bianco doveva cambiare per primo, così in e8 restava una torre indifesa.",
     "t": "Nell’esempio del paragrafo il Bianco cambia le torri e poi gioca Da4. Questa volta ha fretta e porta subito la donna in a4. Trova la mossa che salva il Nero."
    },
    {
     "l": 2,
     "s": "29.&nbsp;Txc7 Rxc7 30.&nbsp;Dg7+ Rd6 31.&nbsp;Dxh8",
     "tito": "Il re sulla settima",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k5r/1pR1q3/p7/P3p3/6Q1/1P2P2n/3P1r2/2R1K3 b - -&quot;,&quot;prima&quot;:&quot;e7c7&quot;,&quot;linea&quot;:[&quot;c1c7&quot;,&quot;b8c7&quot;,&quot;g4g7&quot;,&quot;c7d6&quot;,&quot;g7h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cambio ha attirato il re sulla linea giusta.&quot;,&quot;id&quot;:&quot;sc12-8&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura la donna in c7 e il re deve riprendere. Ora il re si trova sulla settima traversa. La donna dà scacco in g7 e attacca la torre in h8.",
     "t": "Dopo un cambio in c7 il re nero cambia traversa. Trova la casa chiave.",
     "tag": "Lichess SUW6I"
    },
    {
     "l": 3,
     "s": "37.&nbsp;De4 g6 38.&nbsp;Dxa8",
     "tito": "La torre che non può difendersi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r7/p3Qppk/1p1p1r2/2p2P2/2P5/7K/P4P2/8 b - -&quot;,&quot;prima&quot;:&quot;f6f5&quot;,&quot;linea&quot;:[&quot;e7e4&quot;,&quot;g7g6&quot;,&quot;e4a8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un’inchiodatura e un doppio attacco nella stessa mossa.&quot;,&quot;id&quot;:&quot;sc12-9&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in e4 attacca la torre in f5 e quella in a8. La prima è inchiodata al re in h7, quindi non può andare a difendere l’altra. Il Nero protegge f5 e perde la torre in a8.",
     "t": "Trova una casa da cui attaccare insieme le due torri nere.",
     "tag": "Lichess ySgeJ"
    },
    {
     "l": 1,
     "s": "c4, f7",
     "tito": "Le case chiave della torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;7k/2n5/8/8/5b2/8/8/K7 w - -&quot;,&quot;sol&quot;:[&quot;c4&quot;,&quot;f7&quot;],&quot;si&quot;:&quot;Soltanto due. Una donna, sulla scacchiera vuota, ne ha sempre almeno quattro.&quot;,&quot;aiuto&quot;:&quot;La torre vede solo colonne e traverse. Cerca dove la linea di un pezzo incrocia quella dell’altro.&quot;,&quot;id&quot;:&quot;sc12-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c7 si attacca lungo la colonna c e la settima traversa, l’alfiere in f4 lungo la colonna f e la quarta traversa. Le linee si incrociano in c4 e in f7.",
     "t": "Adesso entra in gioco una torre bianca. Tocca tutte le case da cui attaccherebbe insieme il cavallo in c7 e l’alfiere in f4."
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 2,
     "s": "1…&nbsp;Dd6",
     "tito": "Una batteria nera",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r2q1rk1/ppb2ppp/2p2n2/8/8/NP2P3/P1PBQPPP/R4RK1 b - -&quot;,&quot;sol&quot;:[&quot;d8d6&quot;],&quot;si&quot;:&quot;Dalla stessa casa la donna guarda h2 e a3.&quot;,&quot;altro&quot;:&quot;La donna deve mettersi davanti all’alfiere, in una casa da cui veda anche a3.&quot;,&quot;id&quot;:&quot;sc12-11&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna va davanti all’alfiere in c7. Minaccia matto in h2 e attacca il cavallo in a3 dall’altra parte della diagonale. Dopo g3 o f4 il Nero cattura il cavallo.",
     "t": "Tocca al Nero. L’alfiere in c7 punta su h2 e il cavallo in a3 è indifeso. Trova la mossa che sfrutta le due cose."
    },
    {
     "l": 1,
     "s": "h2",
     "tito": "La casa del matto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r4rk1/ppb2ppp/2pq1n2/8/8/NP2P3/P1PBQPPP/R4RK1 w - - 1 2&quot;,&quot;sol&quot;:[&quot;h2&quot;],&quot;si&quot;:&quot;Il re non ha case di fuga, perché h1 è controllata dalla donna in h2.&quot;,&quot;aiuto&quot;:&quot;Segui la diagonale della donna verso il re bianco.&quot;,&quot;id&quot;:&quot;sc12-12&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in d6 è protetta dall’alfiere in c7 lungo la diagonale. In h2 il re non potrebbe catturarla.",
     "t": "Il Nero ha appena giocato Dd6. Tocca la casa in cui minaccia di dare matto."
    },
    {
     "l": 1,
     "s": "2.&nbsp;Dxa6",
     "tito": "Chi resta indietro?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r4rk1/p1q1bppp/np2p3/8/8/2PQ1N2/PPB2PPP/R4RK1 b - - 1 1&quot;,&quot;prima&quot;:&quot;g7g6&quot;,&quot;sol&quot;:[&quot;d3a6&quot;],&quot;si&quot;:&quot;Una mossa sola non poteva parare il matto e salvare il cavallo.&quot;,&quot;altro&quot;:&quot;Guarda la diagonale della donna che va verso sinistra.&quot;,&quot;id&quot;:&quot;sc12-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in g6 chiude la diagonale verso h7, ma quella verso a6 è ancora aperta e il cavallo è indifeso.",
     "t": "Il Nero ha risposto a Dd3 parando il matto in h7. Raccogli il secondo bersaglio."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Una casa vuota può essere uno dei due bersagli.&quot;,1,&quot;Se da lì si dà matto, l’avversario deve difenderla.&quot;],[&quot;Una minaccia di matto si può ignorare per salvare un pezzo.&quot;,0,&quot;Alla mossa seguente la partita finirebbe.&quot;],[&quot;Nella batteria di donna e alfiere, per dare matto conviene avere la donna davanti.&quot;,1,&quot;L’alfiere la protegge da dietro.&quot;],[&quot;Se una mossa para il matto e difende anche il pezzo, il doppio attacco fallisce.&quot;,1,&quot;È proprio la risposta da cercare.&quot;]],&quot;id&quot;:&quot;sc12-14&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    },
    {
     "l": 3,
     "s": "34…&nbsp;Txh4+ 35.&nbsp;gxh4 Dg4 36.&nbsp;Tg3 Dxe2",
     "tito": "Con le torri raddoppiate",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2q5/1p2kpr1/1b1p1p2/p2Bp2p/4P1rP/P1P2RP1/1P3P1K/3Q1R2 w - -&quot;,&quot;prima&quot;:&quot;d1e2&quot;,&quot;linea&quot;:[&quot;g4h4&quot;,&quot;g3h4&quot;,&quot;c8g4&quot;,&quot;f3g3&quot;,&quot;g4e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La minaccia di matto non ha lasciato il tempo di salvare la donna.&quot;,&quot;id&quot;:&quot;sc12-15&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si sacrifica in h4 e il pedone g deve riprendere. La donna entra allora in g4, dove minaccia matto in g2 e attacca la donna bianca in e2. Il Bianco difende con la torre in g3 e perde la donna.",
     "t": "Il pedone in g3 protegge il re bianco. Allontanalo e poi crea una minaccia di matto.",
     "tag": "Lichess ZrfI5"
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "7…&nbsp;Da5+ 8.&nbsp;Ad2 Dxf5",
     "tito": "Una Caro-Kann sbrigativa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1qkbnr/pp2p1pp/2p5/5p2/3PB3/8/PPP2PPP/R1BQK1NR w KQkq -&quot;,&quot;prima&quot;:&quot;e4f5&quot;,&quot;linea&quot;:[&quot;d8a5&quot;,&quot;c1d2&quot;,&quot;a5f5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;È lo schema con la donna in a5.&quot;,&quot;id&quot;:&quot;sc12-16&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco in a5 e attacca l’alfiere in f5 lungo la quinta traversa. L’alfiere bianco in d2 para lo scacco, ma non protegge f5.",
     "t": "Il Bianco ha appena catturato in f5. Riprenditi il pezzo.",
     "tag": "Lichess 1lWoW"
    },
    {
     "l": 1,
     "s": "12.&nbsp;Da4+ b5 13.&nbsp;Dxa2",
     "tito": "Il cavallo entrato in a2",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k1nr/ppqpp2p/6p1/8/4P3/2PP4/n2BNPP1/bN1QKB1R b Kkq -&quot;,&quot;prima&quot;:&quot;d7d6&quot;,&quot;linea&quot;:[&quot;d1a4&quot;,&quot;b7b5&quot;,&quot;a4a2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Re e cavallo erano su due linee diverse della stessa donna.&quot;,&quot;id&quot;:&quot;sc12-17&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco in a4 e attacca il cavallo in a2 lungo la colonna a. Dopo la risposta del Nero il cavallo è perduto.",
     "t": "Il cavallo nero in a2 è molto lontano dai suoi compagni.",
     "tag": "Lichess 9db7f"
    },
    {
     "l": 2,
     "s": "7.&nbsp;Da4+ Cc6 8.&nbsp;Dxf4",
     "tito": "Lontano, sulla quarta traversa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pp3ppp/4p1n1/2ppP3/5P2/2P2N2/PP1PB1PP/RNBQK2R b KQkq -&quot;,&quot;prima&quot;:&quot;g6f4&quot;,&quot;linea&quot;:[&quot;d1a4&quot;,&quot;b8c6&quot;,&quot;a4f4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Da un lato all’altro della scacchiera con una mossa sola.&quot;,&quot;id&quot;:&quot;sc12-18&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco in a4. Dalla stessa casa vede il cavallo in f4, perché la quarta traversa è completamente libera.",
     "t": "Il cavallo nero in f4 non è difeso. Trova la mossa che lo vince.",
     "tag": "Lichess Yg0wS"
    },
    {
     "l": 3,
     "s": "9…&nbsp;Dxf6 10.&nbsp;Cxe6 fxe6 11.&nbsp;Dh5+ g6 12.&nbsp;Dxc5",
     "tito": "La cattura naturale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/ppp2ppp/2n1bq2/2b3N1/2pp4/8/PPP2PPP/RNBQR1K1 w kq - 0 10&quot;,&quot;linea&quot;:[&quot;g5e6&quot;,&quot;f7e6&quot;,&quot;d1h5&quot;,&quot;g7g6&quot;,&quot;h5c5&quot;],&quot;si&quot;:&quot;Per questo gli esperti consigliano al Nero di portare la donna in d5.&quot;,&quot;id&quot;:&quot;sc12-19&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera non può riprendere in e6, perché la torre in e1 la catturerebbe. Riprende il pedone, ma si apre la diagonale h5–e8. La donna bianca dà scacco e attacca l’alfiere in c5, che nessuno difende.",
     "t": "Nell’attacco Max Lange, una variante molto studiata, il Nero ha appena preso in f6 con la donna. Dimostra che è un errore."
    },
    {
     "l": 2,
     "s": "d6",
     "tito": "Il pedone che ha aperto la porta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3&quot;,&quot;sol&quot;:[&quot;d6&quot;],&quot;per&quot;:{&quot;c5&quot;:&quot;Il pedone era in c7, che non si trova sulla diagonale da a4 a e8.&quot;},&quot;aiuto&quot;:&quot;Cerca quale pedone nero stava sulla diagonale da a4 a e8.&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;a4&quot;,&quot;e8&quot;,1]]},&quot;si&quot;:&quot;Ogni mossa di pedone apre qualche linea.&quot;,&quot;id&quot;:&quot;sc12-20&quot;}\"></div>",
     "nr": 1,
     "sv": "La diagonale va da a4 a e8 passando per b5, c6 e d7. Il pedone che stava in d7 è avanzato in d6 e fra a4 ed e8 non c’è più nessun pezzo.",
     "t": "Nella Siciliana dell’esempio la donna bianca potrà dare scacco da a4. Tocca il pedone nero che, muovendosi, ha aperto quella diagonale."
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 1,
     "s": "4.&nbsp;Ad2",
     "tito": "Lo stesso pezzo risponde",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnb1kb1r/pp1ppppp/2p2n2/q5B1/2PP4/8/PP2PPPP/RN1QKBNR w KQkq - 2 4&quot;,&quot;sol&quot;:[&quot;g5d2&quot;,&quot;d1d2&quot;],&quot;si&quot;:&quot;Con l’alfiere in d2 un pezzo solo risolve i due problemi. Anche la donna in d2 va bene, perché para lo scacco e difende g5.&quot;,&quot;altro&quot;:&quot;Cerca una mossa che pari lo scacco e metta al sicuro l’alfiere.&quot;,&quot;id&quot;:&quot;sc12-21&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere attaccato si ritira proprio sulla diagonale dello scacco. Para lo scacco, si salva e attacca la donna. Anche 4. Dd2 non perde nulla, perché la donna protegge l’alfiere in g5.",
     "t": "La donna nera dà scacco e attacca l’alfiere in g5. Para lo scacco senza perdere niente."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Ta1+ 2.&nbsp;Dd1 Txd1#",
     "tito": "Un doppio attacco affrettato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r5k1/5ppp/8/2bQ4/8/8/5PPP/6K1 b - - 1 1&quot;,&quot;linea&quot;:[&quot;a8a1&quot;,&quot;d5d1&quot;,&quot;a1d1&quot;],&quot;si&quot;:&quot;Prima di fare un doppio attacco il Bianco doveva pensare al suo re.&quot;,&quot;id&quot;:&quot;sc12-22&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre attaccata si salva dando scacco in a1. La donna deve tornare in d1 e viene catturata con matto, perché il re è chiuso dai suoi pedoni. Il Bianco aveva abbandonato la prima traversa.",
     "t": "La donna bianca è appena andata in d5 e attacca la torre in a8 e l’alfiere in c5. Il Bianco però ha dimenticato qualcosa. Rispondi."
    },
    {
     "l": 2,
     "s": "2.&nbsp;Dxb5",
     "tito": "La risposta che non basta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1r4k1/p4pp1/7p/4Q2n/8/1P5P/P4PP1/6K1 b - - 1 1&quot;,&quot;prima&quot;:&quot;b8b5&quot;,&quot;sol&quot;:[&quot;e5b5&quot;,&quot;e5e8&quot;],&quot;si&quot;:&quot;La torre in b5 è indifesa. Serviva un pedone in a6 a proteggerla.&quot;,&quot;altro&quot;:&quot;Guarda chi difende la casa b5.&quot;,&quot;id&quot;:&quot;sc12-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il pedone in a7 la casa b5 non è protetta e la donna cattura la torre. Va bene anche dare prima scacco in e8 e poi prenderla.",
     "t": "È la posizione del primo paragrafo, con il pedone nero in a7. Il Nero prova a chiudere la traversa con la torre. Dimostra che qui non funziona."
    },
    {
     "l": 2,
     "s": "4…&nbsp;Cc6",
     "tito": "Parare e difendere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rnbqk1nr/ppp2ppp/4p3/3p4/QbPP4/2N5/PP2PPPP/R1B1KBNR b KQkq - 3 4&quot;,&quot;sol&quot;:[&quot;b8c6&quot;],&quot;no&quot;:{&quot;c8d7&quot;:&quot;Lo scacco è parato, ma la donna cattura l’alfiere in b4.&quot;,&quot;c7c6&quot;:&quot;Lo scacco è parato, ma la donna cattura l’alfiere in b4.&quot;,&quot;d8d7&quot;:&quot;Lo scacco è parato, ma la donna cattura l’alfiere in b4.&quot;,&quot;b8d7&quot;:&quot;Lo scacco è parato, ma da d7 il cavallo non difende b4.&quot;},&quot;si&quot;:&quot;Il cavallo difende l’alfiere dalla casa c6.&quot;,&quot;altro&quot;:&quot;Con questa mossa chi difende b4?&quot;,&quot;id&quot;:&quot;sc12-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c6 chiude la diagonale e protegge l’alfiere in b4. Con Ad7, Dd7 o c6 il Nero parerebbe lo scacco ma perderebbe l’alfiere.",
     "t": "Il Nero è sotto scacco e l’alfiere in b4 è attaccato. Gioca la mossa che risolve i due problemi."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Contro un doppio attacco si perde sempre materiale.&quot;,0,&quot;Esistono difese che risolvono i due problemi.&quot;],[&quot;Uno scacco può servire a guadagnare il tempo per salvare due pezzi.&quot;,1,&quot;L’avversario deve prima pararlo.&quot;],[&quot;Prima di fare un doppio attacco conviene controllare gli scacchi dell’avversario.&quot;,1,&quot;Sono le risposte più pericolose.&quot;],[&quot;Se sono sotto scacco posso rispondere con una minaccia di matto e lasciare il re dov’è.&quot;,0,&quot;Lo scacco va parato subito.&quot;]],&quot;id&quot;:&quot;sc12-25&quot;}\"></div>",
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
     "l": 2,
     "s": "22.&nbsp;Cxe7+ Cxe7 23.&nbsp;De8+ Tf8 24.&nbsp;Dxe7",
     "tito": "Un difensore di troppo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2b2rk1/4b2p/pq2p1N1/1prn3Q/8/P3P1B1/1P3PPP/2R1R1K1 b - -&quot;,&quot;prima&quot;:&quot;f8f5&quot;,&quot;linea&quot;:[&quot;g6e7&quot;,&quot;d5e7&quot;,&quot;h5e8&quot;,&quot;f5f8&quot;,&quot;e8e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Dopo il cambio in e7 c’era un pezzo indifeso.&quot;,&quot;id&quot;:&quot;sc12-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo cattura in e7 con scacco e quello in d5 deve riprendere. Il cavallo in e7 rimane indifeso. La donna dà scacco in e8 e lo attacca.",
     "t": "Elimina l’alfiere in e7, poi cerca la casa chiave.",
     "tag": "Lichess umGiZ"
    },
    {
     "l": 2,
     "s": "36…&nbsp;Txf1+ 37.&nbsp;Rxf1 Df7+ 38.&nbsp;Df4 Dxd5",
     "tito": "La torre in fondo alla diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4qrk1/6bp/p5p1/1pRbP3/1P1P4/6P1/3Q3P/5RK1 w - -&quot;,&quot;prima&quot;:&quot;c5d5&quot;,&quot;linea&quot;:[&quot;f8f1&quot;,&quot;g1f1&quot;,&quot;e8f7&quot;,&quot;d2f4&quot;,&quot;f7d5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cambio ha portato il re su una linea della donna.&quot;,&quot;id&quot;:&quot;sc12-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cambio in f1 attira il re sulla colonna f. La donna dà scacco in f7 e attacca la torre in d5 lungo la diagonale.",
     "t": "La torre bianca in d5 è indifesa. Fai in modo di attaccarla con uno scacco.",
     "tag": "Lichess himOA"
    },
    {
     "l": 2,
     "s": "21…&nbsp;Txb7 22.&nbsp;Txb7 De4+ 23.&nbsp;Rg1 Dxb7",
     "tito": "Prima dare, poi prendere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1rn2rk1/1B3ppp/6q1/2Q5/8/P5P1/P4P1P/1R1R2K1 w - -&quot;,&quot;prima&quot;:&quot;g1g2&quot;,&quot;linea&quot;:[&quot;b8b7&quot;,&quot;b1b7&quot;,&quot;g6e4&quot;,&quot;g2g1&quot;,&quot;e4b7&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La casa e4 era sulla grande diagonale, fra il re in g2 e la torre in b7.&quot;,&quot;id&quot;:&quot;sc12-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura l’alfiere in b7 e la torre bianca riprende. In b7 è indifesa e si trova sulla stessa diagonale del re. Lo scacco in e4 la vince. Il Nero dà una torre per un alfiere, poi riprende una torre.",
     "t": "L’alfiere in b7 si può catturare, anche se è difeso. Calcola fino alla terza mossa.",
     "tag": "Lichess JPoUR"
    },
    {
     "l": 2,
     "s": "d7 è l’incrocio di due diagonali.",
     "tito": "Perché proprio d7?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4r1k1/1b3pbp/pP4p1/3p4/r2p1BB1/8/5PPP/1R3RK1 w - - 0 2&quot;,&quot;sol&quot;:[&quot;d7&quot;],&quot;si&quot;:&quot;Le due torri si trovano su case chiare, come l’alfiere.&quot;,&quot;aiuto&quot;:&quot;Traccia le diagonali che partono dalle due torri. L’alfiere deve poterci arrivare in una mossa.&quot;,&quot;id&quot;:&quot;sc12-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa d7 l’alfiere vede a4, passando per c6 e b5, ed e8, che è la casa vicina in diagonale.",
     "t": "Dopo il cambio delle donne le torri nere sono in a4 e in e8. Tocca la casa da cui l’alfiere in g4 può attaccarle tutte e due."
    },
    {
     "l": 3,
     "s": "30.&nbsp;Txh7+ Dxh7 31.&nbsp;Txh7+ Rxh7 32.&nbsp;Dh3+ Rg7 33.&nbsp;Dxe6",
     "tito": "Due torri per una casa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5qr/4n1kN/p3n1pR/1p1pP3/3P4/2PQ4/PP6/1K5R b - -&quot;,&quot;prima&quot;:&quot;h8h7&quot;,&quot;linea&quot;:[&quot;h6h7&quot;,&quot;g8h7&quot;,&quot;h1h7&quot;,&quot;g7h7&quot;,&quot;d3h3&quot;,&quot;h7g7&quot;,&quot;h3e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La casa chiave era h3, sulla diagonale di e6 e sulla colonna del re.&quot;,&quot;id&quot;:&quot;sc12-30&quot;}\"></div>",
     "nr": 1,
     "sv": "Le due torri si sacrificano in h7 e portano il re su quella casa. Lo scacco in h3 attacca il re e il cavallo in e6. Il Bianco dà due torri e riceve una torre, la donna e il cavallo.",
     "t": "Il cavallo in e6 è indifeso e il re nero non è lontano dalla colonna h. Fai i conti con attenzione.",
     "tag": "Lichess kYhsW"
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 1,
     "s": "29.&nbsp;Th8+ Rxg7 30.&nbsp;Txa8",
     "tito": "Il re davanti alla torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/pp3pPp/6R1/8/8/5P2/1PP4R/2K5 b - -&quot;,&quot;prima&quot;:&quot;h7g6&quot;,&quot;linea&quot;:[&quot;h2h8&quot;,&quot;g8g7&quot;,&quot;h8a8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un’infilata lungo l’ottava traversa.&quot;,&quot;id&quot;:&quot;sc12-31&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre dà scacco in h8. Il re può anche catturare il pedone in g7, ma lascia comunque l’ottava traversa e la torre in a8 cade.",
     "t": "Re e torre neri sono sulla stessa traversa. Approfittane.",
     "tag": "Lichess bd2N8"
    },
    {
     "l": 1,
     "s": "g5",
     "tito": "Inchiodatura o infilata?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;3rk2r/ppp1q1pp/1bn3n1/1B3pB1/8/2P2N2/PPQ2PPP/R4RK1 b - -&quot;,&quot;sol&quot;:[&quot;g5&quot;],&quot;per&quot;:{&quot;b5&quot;:&quot;Davanti c’è il cavallo e dietro il re. Il pezzo più importante è dietro, quindi è un’inchiodatura.&quot;},&quot;aiuto&quot;:&quot;Tocca uno dei due alfieri bianchi. Guarda se il pezzo più importante sta davanti o dietro.&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;g5&quot;,&quot;d8&quot;,1]],&quot;r&quot;:[&quot;e7&quot;,&quot;d8&quot;]},&quot;si&quot;:&quot;La donna deve spostarsi e la torre resta scoperta.&quot;,&quot;id&quot;:&quot;sc12-32&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in g5 attacca la donna, che vale più della torre in d8 che le sta dietro. Il pezzo più importante è davanti, quindi è un’infilata. L’alfiere in b5 attacca un cavallo che ha dietro il re, quindi è un’inchiodatura.",
     "t": "I due alfieri bianchi attaccano ciascuno due pezzi neri in fila. Uno fa un’inchiodatura, l’altro un’infilata. Tocca quello che fa l’infilata."
    },
    {
     "l": 2,
     "s": "21…&nbsp;Aa4 22.&nbsp;Dc4 Axd1",
     "tito": "Chi c’è dietro la donna?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2krq2r/1ppb4/1b1p1p1p/p2PpP1P/4P3/PQ1P1N1B/1P1B4/1K1R3R w - -&quot;,&quot;prima&quot;:&quot;h3f1&quot;,&quot;linea&quot;:[&quot;d7a4&quot;,&quot;b3c4&quot;,&quot;a4d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;È un’infilata senza scacco, e funziona perché la donna non ha una risposta migliore.&quot;,&quot;id&quot;:&quot;sc12-33&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in a4 attacca la donna in b3. Dietro di lei, sulla stessa diagonale, c’è la torre in d1. La donna si sposta e la torre viene catturata.",
     "t": "La donna bianca in b3 e la torre in d1 sono allineate.",
     "tag": "Lichess xwY3I"
    },
    {
     "l": 2,
     "s": "32.&nbsp;Txe6+ Rxe6 33.&nbsp;Ad5+ Re7 34.&nbsp;Axg8",
     "tito": "Preparare l’infilata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/ppr1k3/3Rnp1p/4p1r1/1P5P/5BP1/P4P2/3R2K1 b - -&quot;,&quot;prima&quot;:&quot;g5g8&quot;,&quot;linea&quot;:[&quot;d6e6&quot;,&quot;e7e6&quot;,&quot;f3d5&quot;,&quot;e6e7&quot;,&quot;d5g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re è stato attirato davanti alla sua torre.&quot;,&quot;id&quot;:&quot;sc12-34&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si sacrifica in e6 e il re deve riprendere. L’alfiere dà scacco in d5 e dietro il re, sulla stessa diagonale, c’è la torre in g8.",
     "t": "Il cavallo in e6 chiude una diagonale importante. Toglilo di mezzo.",
     "tag": "Lichess MxsmG"
    },
    {
     "l": 3,
     "s": "71.&nbsp;Ta8+ Re7 72.&nbsp;Ta7+ Rd6 73.&nbsp;Txf7",
     "tito": "Fermare un pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/5r2/6K1/8/5p2/8/8/R7 b - -&quot;,&quot;prima&quot;:&quot;f4f3&quot;,&quot;linea&quot;:[&quot;a1a8&quot;,&quot;f8e7&quot;,&quot;a8a7&quot;,&quot;e7d6&quot;,&quot;a7f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il secondo scacco era un’infilata attraverso il re.&quot;,&quot;id&quot;:&quot;sc12-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in f3 vuole avanzare e la torre in f7 lo sostiene. Il primo scacco porta il re in e7, il secondo lo infila sulla settima traversa. Dopo la ritirata del re cade la torre.",
     "t": "Il Nero ha un pedone pericoloso in f3. Trova due scacchi consecutivi che vincono la torre.",
     "tag": "Lichess AO1eb"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un cavallo può fare un’infilata.&quot;,0,&quot;Non agisce lungo le linee.&quot;],[&quot;Nell’infilata il pezzo più importante sta davanti.&quot;,1,&quot;Nell’inchiodatura sta dietro.&quot;],[&quot;L’infilata attraverso il re obbliga sempre l’avversario a rispondere.&quot;,1,&quot;È uno scacco.&quot;],[&quot;L’infilata è possibile solo sulle diagonali.&quot;,0,&quot;Anche sulle colonne e sulle traverse.&quot;]],&quot;id&quot;:&quot;sc12-36&quot;}\"></div>",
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
     "s": "3…&nbsp;Dh4+ 4.&nbsp;g3 Dxe4+ 5.&nbsp;De2 Dxh1",
     "tito": "Se il Nero avesse aperto le ostilità",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;rnbqk1nr/pppp1ppp/8/2b1P3/4P3/8/PPPP2PP/RNBQKBNR b KQkq - 0 3&quot;,&quot;linea&quot;:[&quot;d8h4&quot;,&quot;g2g3&quot;,&quot;h4e4&quot;,&quot;d1e2&quot;,&quot;e4h1&quot;],&quot;si&quot;:&quot;Per questo Rubinstein sviluppò subito il cavallo in f3.&quot;,&quot;id&quot;:&quot;sc12-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in h4 attacca anche il pedone in e4. Dopo g3 la donna prende in e4 con un nuovo scacco e attacca la torre in h1, che la spinta del pedone ha lasciato scoperta.",
     "t": "Al posto di 3. Cf3 il Bianco ha preso in e5 con il pedone. Punisci l’errore con due doppi attacchi consecutivi."
    },
    {
     "l": 2,
     "s": "25. Txe7",
     "tito": "Due donne attaccate",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;kb1r2r1/pp2qRp1/2p4p/P3p3/2B1P3/2PP2Pn/1PK2Q2/R5B1 b - - 0 24&quot;,&quot;prima&quot;:&quot;h3f2&quot;,&quot;sol&quot;:[&quot;f7e7&quot;],&quot;no&quot;:{&quot;g1f2&quot;:&quot;Riprendi il cavallo, ma la donna nera si salva e tu hai perso la tua.&quot;},&quot;si&quot;:&quot;Una donna per una donna, e il Bianco resta in vantaggio.&quot;,&quot;altro&quot;:&quot;Anche la donna nera è attaccata. Da chi?&quot;,&quot;id&quot;:&quot;sc12-38&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco riprende la donna. Contando tutto ha un pedone in più e la torre è già sulla settima traversa.",
     "t": "Alla mossa 24 il Nero avrebbe potuto catturare la donna in f2 con il cavallo. Rispondi come avrebbe fatto Rubinstein."
    },
    {
     "l": 2,
     "s": "26.&nbsp;axb6+",
     "tito": "Lo scacco nascosto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;kb1r2r1/1p3Rp1/1ppq3p/P3p3/2B1P3/2PP2Pn/1PK5/R5B1 w - - 0 26&quot;,&quot;sol&quot;:[&quot;a5b6&quot;],&quot;si&quot;:&quot;La torre in a1, mai mossa fino a quel momento, partecipa all’attacco.&quot;,&quot;no&quot;:{&quot;g1b6&quot;:&quot;Riprendi un pedone, ma il Nero ha il tempo di difendersi e conserva la donna in più.&quot;},&quot;altro&quot;:&quot;Cerca una mossa che dia scacco.&quot;,&quot;id&quot;:&quot;sc12-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone cattura in b6 e lascia la colonna a. La torre in a1 dà scacco di scoperta al re in a8. Ogni altra mossa lascerebbe il Bianco senza la donna e senza attacco.",
     "t": "Il Nero ha accettato il sacrificio di donna in b6. Trova la continuazione."
    },
    {
     "l": 1,
     "s": "f2 e f8",
     "tito": "Il pezzo e la casa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;kb4r1/pp4p1/2p4p/P1B1p3/2B1P3/2PP2P1/1PK2n2/R7 b - - 1 29&quot;,&quot;sol&quot;:[&quot;f2&quot;,&quot;f8&quot;],&quot;si&quot;:&quot;L’alfiere le controlla entrambe dalla stessa casa.&quot;,&quot;aiuto&quot;:&quot;La torre dovrebbe mettersi sulla colonna del cavallo.&quot;,&quot;id&quot;:&quot;sc12-40&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in c5 attacca il cavallo in f2 e controlla f8, la casa da cui la torre avrebbe potuto difenderlo.",
     "t": "È la posizione finale. Tocca il cavallo nero attaccato e la casa in cui la torre in g8 vorrebbe andare per difenderlo."
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "40.&nbsp;Te6+ Rg7 41.&nbsp;Txd6",
     "tito": "L’alfiere fuori posto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p5p/3b2k1/1P1p4/3P4/2PK1PP1/1r6/4R3 b - -&quot;,&quot;prima&quot;:&quot;b2b5&quot;,&quot;linea&quot;:[&quot;e1e6&quot;,&quot;g6g7&quot;,&quot;e6d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre si è messa fra il re e l’alfiere.&quot;,&quot;id&quot;:&quot;sc12-41&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre dà scacco in e6 e attacca l’alfiere in d6 lungo la stessa traversa. Re e alfiere si trovano da parti opposte della torre.",
     "t": "Usa la torre per attaccare due pezzi insieme.",
     "tag": "Lichess mmJgM"
    },
    {
     "l": 1,
     "s": "30.&nbsp;Ac5 Tb5 31.&nbsp;Axe7",
     "tito": "Le due torri vicine",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/Bp2r1k1/5p1p/5Pp1/2r1p3/7P/P4PP1/R5K1 b - -&quot;,&quot;prima&quot;:&quot;c4b4&quot;,&quot;linea&quot;:[&quot;a7c5&quot;,&quot;b4b5&quot;,&quot;c5e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere ha trovato l’incrocio delle due diagonali.&quot;,&quot;id&quot;:&quot;sc12-42&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in c5 attacca la torre in b4 e quella in e7. Le torri valgono più dell’alfiere, quindi non importa se sono difese.",
     "t": "Tutte e due le torri nere sono su case scure.",
     "tag": "Lichess 6MjB1"
    },
    {
     "l": 1,
     "s": "d6, e3, g7",
     "tito": "Possibile o impossibile?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r7/6k1/3q4/1r6/8/4n3/8/5BK1 w - -&quot;,&quot;sol&quot;:[&quot;d6&quot;,&quot;e3&quot;,&quot;g7&quot;],&quot;si&quot;:&quot;La condizione del colore permette di escluderli senza cercare.&quot;,&quot;aiuto&quot;:&quot;Di che colore è la casa f1? L’alfiere attacca solo case di quel colore.&quot;,&quot;id&quot;:&quot;sc12-43&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in f1 sta su una casa chiara e resterà sempre sulle case chiare. La donna in d6, il cavallo in e3 e il re in g7 sono su case scure. Con un doppio attacco potrà colpire soltanto le due torri, in a8 e in b5.",
     "t": "Applica la condizione del colore. Tocca tutti i pezzi neri che l’alfiere bianco in f1 non potrà mai attaccare, dovunque vada."
    },
    {
     "l": 2,
     "s": "18…&nbsp;Tb4 19.&nbsp;Ab3 Txf4",
     "tito": "Una torre, due alfieri",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r4k1/p1p2ppp/2B2n2/7b/5B2/5P2/P1P1r1PP/R4R1K w - -&quot;,&quot;prima&quot;:&quot;c6a4&quot;,&quot;linea&quot;:[&quot;b8b4&quot;,&quot;a4b3&quot;,&quot;b4f4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Anche una mossa tranquilla può essere un doppio attacco.&quot;,&quot;id&quot;:&quot;sc12-44&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in b4 attacca l’alfiere in a4 da una parte e quello in f4 dall’altra. Sono tutti e due indifesi e il Bianco ne salva uno solo.",
     "t": "I due alfieri bianchi sono sulla stessa traversa.",
     "tag": "Lichess b5kR4"
    },
    {
     "l": 2,
     "s": "42.&nbsp;Txc6+ Rxc6 43.&nbsp;Ae4+ Rb6 44.&nbsp;Axg2",
     "tito": "Attirare il re sulla diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p5p1/Pkb2p1p/4pB2/1K3P1P/2R1P1P1/3r4/8 b - -&quot;,&quot;prima&quot;:&quot;d2g2&quot;,&quot;linea&quot;:[&quot;c3c6&quot;,&quot;b6c6&quot;,&quot;f5e4&quot;,&quot;c6b6&quot;,&quot;e4g2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re è stato portato su una casa del colore giusto.&quot;,&quot;id&quot;:&quot;sc12-45&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura l’alfiere in c6 e il re deve riprendere. L’alfiere dà scacco in e4 e attacca la torre in g2 dall’altra parte. Il Bianco dà una torre per un alfiere, poi guadagna una torre.",
     "t": "La torre nera in g2 è su una casa chiara. Trova il modo di attaccarla con uno scacco.",
     "tag": "Lichess DN6VV"
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 1,
     "s": "d5, d6",
     "tito": "Fra due pedoni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/2p1p3/8/8/8/k7 w - -&quot;,&quot;sol&quot;:[&quot;d5&quot;,&quot;d6&quot;],&quot;si&quot;:&quot;Contro i pedoni il re attacca di fianco o alle spalle.&quot;,&quot;aiuto&quot;:&quot;Sono case della colonna d. Una è controllata dai pedoni.&quot;,&quot;id&quot;:&quot;sc12-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re deve essere vicino a entrambi i pedoni. La casa d4 è controllata da tutti e due, quindi restano le case di fianco e alle spalle.",
     "t": "Tocca tutte le case in cui un re bianco può stare e attaccare insieme i pedoni in c5 e in e5."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Rg5",
     "tito": "Il re si fa avanti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/1pk5/5n2/p4b2/P6K/1BP5/1P6/4N3 w - -&quot;,&quot;sol&quot;:[&quot;h4g5&quot;],&quot;si&quot;:&quot;Il re nero è troppo lontano per difenderli.&quot;,&quot;altro&quot;:&quot;Cerca una casa vicina al cavallo e all’alfiere, che nessuno dei due controlli.&quot;,&quot;id&quot;:&quot;sc12-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re attacca il cavallo in f6 e l’alfiere in f5, che non si difendono a vicenda. Se il cavallo dà scacco in e4 o in h7, il re cattura l’alfiere.",
     "t": "Un cavallo e un alfiere neri sono vicini al tuo re. Attaccali insieme."
    },
    {
     "l": 2,
     "s": "e4",
     "tito": "Un posto per il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;pezzo&quot;:&quot;wK&quot;,&quot;fen&quot;:&quot;8/4k3/8/3r1n2/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;e4&quot;],&quot;no&quot;:{&quot;e5&quot;:&quot;Attacca tutti e due, ma è sulla traversa della torre, quindi sotto scacco.&quot;,&quot;e6&quot;:&quot;Attacca tutti e due, ma è accanto al re nero, e due re non possono toccarsi.&quot;,&quot;c4&quot;:&quot;Da qui attacca soltanto la torre.&quot;,&quot;f4&quot;:&quot;Da qui attacca soltanto il cavallo.&quot;},&quot;altro&quot;:&quot;Il re deve toccare sia d5 sia f5, e la casa non dev’essere controllata dal Nero.&quot;,&quot;si&quot;:&quot;La torre non controlla le case in diagonale e il cavallo non controlla mai quelle che lo toccano.&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;e4&quot;,&quot;d5&quot;,1],[&quot;e4&quot;,&quot;f5&quot;,1]]},&quot;id&quot;:&quot;sc12-48&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in d5 si attacca in diagonale, il cavallo in f5 da ogni lato. Le case e4 ed e6 toccano tutti e due in diagonale, ma e6 è controllata dal re nero in e7. Accanto a una donna, invece, il re non avrebbe nessuna casa, perché la donna controlla tutte quelle che la circondano.",
     "t": "Metti il re bianco nella casa da cui attacca insieme la torre e il cavallo, senza trovarsi sotto scacco."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Il re può attaccare una torre stando su una casa vicina in diagonale.&quot;,1,&quot;La torre non controlla le case in diagonale.&quot;],[&quot;Il re può attaccare un alfiere da una casa vicina in diagonale.&quot;,0,&quot;Sarebbe sotto scacco.&quot;],[&quot;Il doppio attacco di re è più facile nei finali.&quot;,1,&quot;Con pochi pezzi il re corre meno pericoli.&quot;],[&quot;Un re può attaccare due pezzi solo se sono sulla stessa traversa.&quot;,0,&quot;Basta che siano entrambi vicini alla casa in cui arriva.&quot;]],&quot;id&quot;:&quot;sc12-49&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc12.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Posizioni di partite giocate su Lichess. In ognuna c’è un doppio attacco o un’infilata, qualche volta da preparare. Prima di muovere fai l’elenco dei pezzi avversari indifesi.",
    "es": [
     {
      "l": 1,
      "s": "6.&nbsp;Da4+ Cc6 7.&nbsp;Dxg4",
      "tito": "1. Il cavallo in g4",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnbqkb1r/pp3ppp/3pp3/2p5/6n1/2PP1N2/PP1NPP1P/R1BQKB1R w KQkq -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;d1a4&quot;,&quot;b8c6&quot;,&quot;a4g4&quot;],&quot;si&quot;:&quot;Un’altra volta la casa a4.&quot;,&quot;id&quot;:&quot;sc12-50&quot;}\"></div>",
      "nr": 1,
      "sv": "Lo scacco in a4 attacca insieme il re in e8 e il cavallo in g4, lungo la quarta traversa. Il Nero para lo scacco con il cavallo in c6 e la donna attraversa la scacchiera per catturare.",
      "t": "Il cavallo nero in g4 ha appena preso un pedone, ma nessuno lo difende. Vincilo.",
      "tag": "Lichess Gzh9K"
     },
     {
      "l": 1,
      "s": "5…&nbsp;De4+ 6.&nbsp;De2 Dxh1",
      "tito": "2. La torre nell’angolo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb1k1nr/ppp2ppp/8/2bPN3/7q/6P1/PPPP1P1P/RNBQKB1R b KQkq -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;h4e4&quot;,&quot;d1e2&quot;,&quot;e4h1&quot;],&quot;si&quot;:&quot;La spinta g3 aveva lasciato la torre senza riparo.&quot;,&quot;id&quot;:&quot;sc12-51&quot;}\"></div>",
      "nr": 1,
      "sv": "La spinta in g3 ha aperto la diagonale che va da e4 a h1. La donna dà scacco sulla colonna e e attacca la torre. Il Bianco copre lo scacco in e2 e perde la torre.",
      "t": "Il Bianco ha spinto il pedone in g3 per cacciare la tua donna. Trova la casa in cui andare.",
      "tag": "Lichess ynSOL"
     },
     {
      "l": 1,
      "s": "18.&nbsp;Axf7+ Rh8 19.&nbsp;Axe8",
      "tito": "3. L’alfiere in f7",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4rrk1/pp2Qpbp/3p2p1/6P1/2B5/8/Pq4PP/3R1R1K w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;c4f7&quot;,&quot;g8h8&quot;,&quot;f7e8&quot;],&quot;si&quot;:&quot;L’alfiere vale meno della torre, quindi il bersaglio era valido anche se difeso.&quot;,&quot;id&quot;:&quot;sc12-52&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere cattura il pedone, dà scacco e attacca la torre in e8. Se la torre in f8 riprende, la donna bianca prende in e8 con scacco. Il re va in h8 e l’alfiere prende la torre.",
      "t": "La torre in f8 difende f7, ma ha anche un altro compito. Guadagna materiale.",
      "tag": "Lichess N2pWs"
     },
     {
      "l": 2,
      "s": "13…&nbsp;Ag4+ 14.&nbsp;Rd2 Axd1",
      "tito": "4. Il re al centro",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb2rk1/p4ppp/3p4/2pPp3/2p1P2q/2P5/PN2K1PP/R1BQ1B1R b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;c8g4&quot;,&quot;e2d2&quot;,&quot;g4d1&quot;],&quot;si&quot;:&quot;È un’infilata attraverso il re.&quot;,&quot;id&quot;:&quot;sc12-53&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere dà scacco in g4. Dietro il re, sulla stessa diagonale, c’è la donna in d1. Nessun pezzo bianco può mettersi in f3 e il re deve spostarsi.",
      "t": "Il re bianco è rimasto in e2, davanti alla sua donna. Approfittane.",
      "tag": "Lichess gPajx"
     },
     {
      "l": 2,
      "s": "18.&nbsp;Tb1 Dxa2 19.&nbsp;Txb7",
      "tito": "5. La colonna b",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/1b2bppp/p3p3/3pP3/8/4BN1P/Pq3PP1/3RQRK1 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;d1b1&quot;,&quot;b2a2&quot;,&quot;b1b7&quot;],&quot;si&quot;:&quot;La donna era davanti, l’alfiere dietro.&quot;,&quot;id&quot;:&quot;sc12-54&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre in b1 attacca la donna in b2. Dietro di lei c’è l’alfiere in b7, che nessuno difende. La donna si salva prendendo un pedone e la torre cattura l’alfiere.",
      "t": "La donna nera ha preso in b2. Trova che cosa c’è dietro di lei.",
      "tag": "Lichess htWcU"
     },
     {
      "l": 2,
      "s": "17.&nbsp;Ae4 Dd6 18.&nbsp;Axa8",
      "tito": "6. La grande diagonale",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/5pp1/p6p/1ppqn3/3p4/3B3P/PPP2PPN/R2QR1K1 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;d3e4&quot;,&quot;d5d6&quot;,&quot;e4a8&quot;],&quot;si&quot;:&quot;Un’infilata lungo la grande diagonale.&quot;,&quot;id&quot;:&quot;sc12-55&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere in e4, protetto dalla torre in e1, attacca la donna in d5. Quando la donna si sposta resta scoperta la torre in a8. Il Bianco vince la qualità.",
      "t": "La donna nera è al centro e la torre in a8 non si è mai mossa. Sono sulla stessa diagonale.",
      "tag": "Lichess kecLV"
     },
     {
      "l": 3,
      "s": "10.&nbsp;Axc6+ bxc6 11.&nbsp;De5+ De7 12.&nbsp;Dxh8",
      "tito": "7. Il difensore di e5",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqkbnr/pp3p1p/2n3p1/2pB4/4P3/6Q1/PPP2PPP/R1B1K1NR w KQkq -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;d5c6&quot;,&quot;b7c6&quot;,&quot;g3e5&quot;,&quot;d8e7&quot;,&quot;e5h8&quot;],&quot;si&quot;:&quot;Prima il difensore, poi il doppio attacco.&quot;,&quot;id&quot;:&quot;sc12-56&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna vorrebbe andare in e5, ma il cavallo in c6 controlla quella casa. L’alfiere lo elimina con scacco. Poi la donna attacca il re in e8 e la torre in h8. La spinta g6 aveva aperto la diagonale verso h8.",
      "t": "Trova la casa chiave per la donna, poi elimina il pezzo che la difende.",
      "tag": "Lichess lWid6"
     },
     {
      "l": 3,
      "s": "19.&nbsp;Txc6 bxc6 20.&nbsp;Axc6+ Rd8 21.&nbsp;Axa8",
      "tito": "8. Un sacrificio di qualità",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/pp2bppp/2n1p3/3p4/B7/4B3/PP3PPP/2R2RK1 w kq -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;c1c6&quot;,&quot;b7c6&quot;,&quot;a4c6&quot;,&quot;e8d8&quot;,&quot;c6a8&quot;],&quot;si&quot;:&quot;L’ordine delle catture era decisivo.&quot;,&quot;id&quot;:&quot;sc12-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Se catturasse per primo l’alfiere, il pedone in b7 riprenderebbe e il guadagno finirebbe lì. Cattura invece la torre. Dopo la ripresa l’alfiere prende in c6 con scacco e attacca la torre in a8. Il Bianco dà una torre e riceve un cavallo, un pedone e una torre.",
      "t": "Il cavallo in c6 è attaccato due volte. Scegli con quale pezzo prenderlo.",
      "tag": "Lichess kt9t0"
     },
     {
      "l": 3,
      "s": "15.&nbsp;De8+ Dxe8 16.&nbsp;Txe8+ Rf7 17.&nbsp;Txh8",
      "tito": "9. Attraverso il re",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bq2kr/pp4pp/5b2/4Q3/5p2/2NP4/PPP2PPP/R3R1K1 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;e5e8&quot;,&quot;d8e8&quot;,&quot;e1e8&quot;,&quot;g8f7&quot;,&quot;e8h8&quot;],&quot;si&quot;:&quot;Il cambio delle donne ha portato la torre sull’ottava traversa.&quot;,&quot;id&quot;:&quot;sc12-58&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna si offre in e8 e quella nera deve prenderla. La torre riprende con scacco. Dietro il re in g8 c’è la torre in h8, che cade appena il re si sposta.",
      "t": "Il re nero è in g8 e chiude in un angolo la sua torre. Trova la combinazione.",
      "tag": "Lichess 7TpeB"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: il doppio attacco",
  "gruppi": [
   {
    "istr": "Venti problemi, dal più facile al più difficile. A colpire sono donna, torre, alfiere o re, con un doppio attacco o con un’infilata.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/2p2ppp/1pB5/8/8/1p2PN2/1P1K1PPP/7r w - -&quot;,&quot;prima&quot;:&quot;d2c3&quot;,&quot;linea&quot;:[&quot;h1c1&quot;,&quot;c3b3&quot;,&quot;c1c6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;In c1 la torre attacca il re in c3. Dietro, sulla stessa linea, c’è l’alfiere in c6. È un’infilata.&quot;,&quot;id&quot;:&quot;li-z0zQO&quot;,&quot;tit&quot;:&quot;Lichess z0zQO · difficoltà 510&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1r3/5p1k/1N4pp/p1p1p1q1/PpQ1P3/8/1PP2PPP/5RK1 b - -&quot;,&quot;prima&quot;:&quot;c8c6&quot;,&quot;linea&quot;:[&quot;c4f7&quot;,&quot;h7h8&quot;,&quot;f7e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In f7 la donna attacca insieme il re in h7 e la torre in e8.&quot;,&quot;id&quot;:&quot;li-EHcSY&quot;,&quot;tit&quot;:&quot;Lichess EHcSY · difficoltà 547&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4k2r/ppR2p2/5p1p/4p3/4P3/P3K3/3r2PP/7R b k -&quot;,&quot;prima&quot;:&quot;d2b2&quot;,&quot;linea&quot;:[&quot;c7c8&quot;,&quot;e8e7&quot;,&quot;c8h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In c8 la torre attacca il re in e8. Dietro, sulla stessa linea, c’è la torre in h8. È un’infilata.&quot;,&quot;id&quot;:&quot;li-BcKv6&quot;,&quot;tit&quot;:&quot;Lichess BcKv6 · difficoltà 723&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6p1/5p1k/R6p/3qP3/1P3P2/P1R2KPP/8 w - -&quot;,&quot;prima&quot;:&quot;f2f1&quot;,&quot;linea&quot;:[&quot;d4d1&quot;,&quot;f1f2&quot;,&quot;d1c2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;In d1 la donna attacca insieme il re in f1 e la torre in c2.&quot;,&quot;id&quot;:&quot;li-w2Eo5&quot;,&quot;tit&quot;:&quot;Lichess w2Eo5 · difficoltà 770&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6k1/6p1/8/1B3P2/8/r3pKPP/8 b - -&quot;,&quot;prima&quot;:&quot;a2b2&quot;,&quot;linea&quot;:[&quot;b4c3&quot;,&quot;g7h6&quot;,&quot;c3b2&quot;,&quot;e2e1q&quot;,&quot;f2e1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In c3 l’alfiere attacca insieme il re in g7 e la torre in b2.&quot;,&quot;id&quot;:&quot;li-XrGbQ&quot;,&quot;tit&quot;:&quot;Lichess XrGbQ · difficoltà 831&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7R/2pk3p/3p2b1/4p2P/2P1Pp2/3P4/2rN2P1/4K3 b - -&quot;,&quot;prima&quot;:&quot;g6h5&quot;,&quot;linea&quot;:[&quot;h8h7&quot;,&quot;d7c6&quot;,&quot;h7h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In h7 la torre attacca insieme il re in d7 e l’alfiere in h5.&quot;,&quot;id&quot;:&quot;li-hI27P&quot;,&quot;tit&quot;:&quot;Lichess hI27P · difficoltà 908&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/kp6/8/5p2/r3p3/1Q4P1/1P3r2/1K6 b - -&quot;,&quot;prima&quot;:&quot;a4a6&quot;,&quot;linea&quot;:[&quot;b3e3&quot;,&quot;b7b6&quot;,&quot;e3f2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In e3 la donna attacca insieme il re in a7 e la torre in f2.&quot;,&quot;id&quot;:&quot;li-gulsm&quot;,&quot;tit&quot;:&quot;Lichess gulsm · difficoltà 947&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4b3/p1k2p2/1p1bpBp1/1P6/P3B1P1/5K1P/8 b - -&quot;,&quot;prima&quot;:&quot;c6d6&quot;,&quot;linea&quot;:[&quot;e3c5&quot;,&quot;d6c6&quot;,&quot;c5e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In c5 l’alfiere attacca il re in d6. Dietro, sulla stessa linea, c’è l’alfiere in e7. È un’infilata.&quot;,&quot;id&quot;:&quot;li-Noyfn&quot;,&quot;tit&quot;:&quot;Lichess Noyfn · difficoltà 949&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/p3pp2/3p2p1/3Q3p/5P1N/1P5P/4q1P1/2R3K1 w - -&quot;,&quot;prima&quot;:&quot;h4f3&quot;,&quot;linea&quot;:[&quot;e2e3&quot;,&quot;g1h1&quot;,&quot;e3c1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;In e3 la donna attacca insieme il re in g1 e la torre in c1.&quot;,&quot;id&quot;:&quot;li-Ye6zV&quot;,&quot;tit&quot;:&quot;Lichess Ye6zV · difficoltà 1039&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6pk/6q1/p2R3p/P1P2P2/1P2PK2/5P2/3R4 w - -&quot;,&quot;prima&quot;:&quot;d1h1&quot;,&quot;linea&quot;:[&quot;g6g4&quot;,&quot;f3e4&quot;,&quot;g4g2&quot;,&quot;e4e5&quot;,&quot;g2h1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;In g2 la donna attacca insieme il re in e4 e la torre in h1.&quot;,&quot;id&quot;:&quot;li-CSct9&quot;,&quot;tit&quot;:&quot;Lichess CSct9 · difficoltà 1149&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/R1p2R2/3p4/1k4r1/2r5/7K/8 b - -&quot;,&quot;prima&quot;:&quot;c6c5&quot;,&quot;linea&quot;:[&quot;f6b6&quot;,&quot;b4c4&quot;,&quot;a6a4&quot;,&quot;c4d3&quot;,&quot;a4g4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In a4 la torre attacca il re in c4. Dietro, sulla stessa linea, c’è la torre in g4. È un’infilata.&quot;,&quot;id&quot;:&quot;li-PbWt3&quot;,&quot;tit&quot;:&quot;Lichess PbWt3 · difficoltà 1155&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3R4/kp3R2/p7/8/8/1Pq5/8/1K6 w - -&quot;,&quot;prima&quot;:&quot;b1a2&quot;,&quot;linea&quot;:[&quot;c3a5&quot;,&quot;a2b1&quot;,&quot;a5d8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;In a5 la donna attacca insieme il re in a2 e la torre in d8.&quot;,&quot;id&quot;:&quot;li-jylFC&quot;,&quot;tit&quot;:&quot;Lichess jylFC · difficoltà 1209&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r2/ppp3k1/2p5/2b1prp1/5P2/3P2P1/PPP1N1K1/R4R2 w - -&quot;,&quot;prima&quot;:&quot;f4g5&quot;,&quot;linea&quot;:[&quot;f5f2&quot;,&quot;f1f2&quot;,&quot;f8f2&quot;,&quot;g2h3&quot;,&quot;f2e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;In f2 la torre attacca insieme il re in g2 e il cavallo in e2.&quot;,&quot;id&quot;:&quot;li-V4qER&quot;,&quot;tit&quot;:&quot;Lichess V4qER · difficoltà 1259&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3rk2r/R4p2/2p1p1p1/2BpP1Np/3P1P1P/1P2q3/1KP5/8 b k -&quot;,&quot;prima&quot;:&quot;e3f4&quot;,&quot;linea&quot;:[&quot;a7e7&quot;,&quot;e8f8&quot;,&quot;e7f7&quot;,&quot;f8g8&quot;,&quot;f7f4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In f7 la torre attacca insieme il re in f8 e la donna in f4.&quot;,&quot;id&quot;:&quot;li-k4Qq1&quot;,&quot;tit&quot;:&quot;Lichess k4Qq1 · difficoltà 1357&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1B3p2/4k3/4P1pp/3K2b1/8/7P/8 b - -&quot;,&quot;prima&quot;:&quot;h5h4&quot;,&quot;linea&quot;:[&quot;b7c8&quot;,&quot;e6e7&quot;,&quot;c8g4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In c8 l’alfiere attacca il re in e6. Dietro, sulla stessa linea, c’è l’alfiere in g4. È un’infilata.&quot;,&quot;id&quot;:&quot;li-fyvRc&quot;,&quot;tit&quot;:&quot;Lichess fyvRc · difficoltà 1364&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/p4pbp/4p1p1/8/r2PPP2/6P1/7P/B3R1K1 w - -&quot;,&quot;prima&quot;:&quot;e1d1&quot;,&quot;linea&quot;:[&quot;a4a1&quot;,&quot;d1a1&quot;,&quot;g7d4&quot;,&quot;g1f1&quot;,&quot;d4a1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;In d4 l’alfiere attacca insieme il re in g1 e la torre in a1.&quot;,&quot;id&quot;:&quot;li-im5Xk&quot;,&quot;tit&quot;:&quot;Lichess im5Xk · difficoltà 1409&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2b4r/3p2k1/2p1q1p1/1p6/3P4/1P3Q1P/P1P5/R4R1K w - -&quot;,&quot;prima&quot;:&quot;a1e1&quot;,&quot;linea&quot;:[&quot;h8h3&quot;,&quot;h1g2&quot;,&quot;h3f3&quot;,&quot;e1e6&quot;,&quot;f3f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;In h3 la torre attacca insieme il re in h1 e la donna in f3.&quot;,&quot;id&quot;:&quot;li-Cprk4&quot;,&quot;tit&quot;:&quot;Lichess Cprk4 · difficoltà 1454&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/5ppp/3r4/1Qp1p1q1/4P3/P4P2/5P1P/2RR1K2 w - -&quot;,&quot;prima&quot;:&quot;f1e2&quot;,&quot;linea&quot;:[&quot;d6d2&quot;,&quot;d1d2&quot;,&quot;g5d2&quot;,&quot;e2f1&quot;,&quot;d2c1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;In d2 la donna attacca insieme il re in e2 e la torre in c1.&quot;,&quot;id&quot;:&quot;li-ivxYn&quot;,&quot;tit&quot;:&quot;Lichess ivxYn · difficoltà 1557&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqk2r/pp3ppp/8/3Pp3/1b1p4/3B4/PP3PPP/R1BQ1RK1 b kq -&quot;,&quot;prima&quot;:&quot;d8d5&quot;,&quot;linea&quot;:[&quot;d1a4&quot;,&quot;c8d7&quot;,&quot;a4b4&quot;,&quot;d7c6&quot;,&quot;f2f3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In a4 la donna attacca insieme il re in e8 e l’alfiere in b4.&quot;,&quot;id&quot;:&quot;li-bA08i&quot;,&quot;tit&quot;:&quot;Lichess bA08i · difficoltà 1632&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b4r/2k3p1/p1n1p1Bp/1pR1p3/8/4PN2/PP4PP/5RK1 b - -&quot;,&quot;prima&quot;:&quot;c7b6&quot;,&quot;linea&quot;:[&quot;c5c6&quot;,&quot;b6c6&quot;,&quot;g6e4&quot;,&quot;c6b6&quot;,&quot;e4a8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In e4 l’alfiere attacca il re in c6. Dietro, sulla stessa linea, c’è la torre in a8. È un’infilata.&quot;,&quot;id&quot;:&quot;li-z8fdR&quot;,&quot;tit&quot;:&quot;Lichess z8fdR · difficoltà 1635&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Fai l’elenco dei pezzi indifesi e guarda se il re avversario è su una linea aperta.&quot;},&quot;id&quot;:&quot;sc12-59&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
