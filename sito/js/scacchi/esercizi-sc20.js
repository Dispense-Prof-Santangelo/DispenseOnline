/* SCACCHI, CAPITOLO 20 — testi originali. File generato da SCACCHI/generatori/cap20.py: non modificare a mano. */
LIBRO.capitoli.sc20.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "Cf3+",
     "tito": "Perché proprio in e1 no",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;3r2k1/pp5p/5pp1/4p3/3n4/1P4P1/PBP1RP1P/6K1 w - - 0 1&quot;,&quot;prima&quot;:&quot;e2e1&quot;,&quot;sol&quot;:[&quot;d4f3&quot;],&quot;si&quot;:&quot;Il cavallo attacca insieme il re e la torre.&quot;,&quot;no&quot;:{&quot;d4c2&quot;:&quot;Il pedone è un piccolo guadagno. Il cavallo può ottenere molto di più.&quot;},&quot;altro&quot;:&quot;Cerca le case in cui il cavallo in d4 può dare scacco.&quot;,&quot;id&quot;:&quot;sc20-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Da f3 il cavallo controlla g1, dove sta il re, ed e1, dove si è rifugiata la torre. Il re deve muoversi e il Nero prende la torre. È il doppio attacco del capitolo 13, e per questo il cambio in d4 era obbligato.",
     "t": "Il Bianco non ha voluto cambiare i pezzi e ha spostato la torre in e1. Trova la risposta del Nero."
    },
    {
     "l": 1,
     "s": "41.&nbsp;Axe4 fxe4 42.&nbsp;Rxe4",
     "tito": "Un pedone in regalo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p3k2/p2p1B1p/2pP1p2/P1P1nP2/1P1BK2P/8/8 b - -&quot;,&quot;prima&quot;:&quot;f7f6&quot;,&quot;linea&quot;:[&quot;d3e4&quot;,&quot;f5e4&quot;,&quot;e3e4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone arrivato in e4 non ha difensori.&quot;,&quot;id&quot;:&quot;sc20-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo 41. Axe4 il Nero riprende con il pedone f, ma il nuovo pedone in e4 è solo e il re bianco lo cattura. Il cambio alla pari ha fatto guadagnare un pedone.",
     "t": "Alfiere contro cavallo. Trova il cambio che guadagna un pedone.",
     "tag": "Lichess 4yVT9"
    },
    {
     "l": 2,
     "s": "Cc5",
     "tito": "Rifiutare il cambio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/4k3/p3p1p1/1p2Pp1p/1P1K1P1P/P2N2P1/8/5b2 w - -&quot;,&quot;sol&quot;:[&quot;d3c5&quot;],&quot;si&quot;:&quot;I punti sono uguali, ma la struttura favorisce il cavallo, che ora attacca due pedoni.&quot;,&quot;altro&quot;:&quot;Il cambio è evitato, se il cavallo si è mosso, ma c’è una casa da cui attaccherebbe due pedoni insieme.&quot;,&quot;id&quot;:&quot;sc20-3&quot;}\"></div>",
     "nr": 1,
     "sv": "In punti il cambio sarebbe alla pari, ma tutti i pedoni neri sono su case chiare e il cavallo vale più dell’alfiere. In c5 attacca a6 ed e6, e nessun pedone lo può scacciare. Se il Bianco lasciasse catturare in d3, resterebbe un finale di soli pedoni in equilibrio.",
     "t": "L’alfiere nero attacca il cavallo e vuole cambiarsi con lui. La posizione è chiusa e il cavallo vale di più. Evita il cambio portandolo sulla casa migliore."
    },
    {
     "l": 2,
     "s": "37…&nbsp;Axe2 38.&nbsp;Rxe2 Rd4",
     "tito": "Contare fino al finale di pedoni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/ppp5/8/2kPp2b/2P5/8/PP1KN3/8 w - -&quot;,&quot;prima&quot;:&quot;b2b3&quot;,&quot;linea&quot;:[&quot;h5e2&quot;,&quot;d2e2&quot;,&quot;c5d4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re nero in d4 domina la scacchiera.&quot;,&quot;id&quot;:&quot;sc20-4&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero cambia l’alfiere con il cavallo, l’unico pezzo che teneva lontano il suo re. Poi il re entra in d4 e attacca il pedone in e4 e quello in c4. Il finale di pedoni è vinto, perché il re nero è più attivo.",
     "t": "Muove il Nero. Un cambio porta a un finale di soli pedoni in cui il suo re è il più attivo.",
     "tag": "Lichess OxYhv"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un cambio alla pari non cambia mai la valutazione della posizione.&quot;,0,&quot;I punti restano uguali, ma può cambiare molto l’attività dei pezzi rimasti.&quot;],[&quot;Si dice forzato un cambio che non si può rifiutare senza perdere materiale.&quot;,1,&quot;È il caso della torre e del cavallo all’inizio del paragrafo.&quot;],[&quot;Dopo 4. Axc6 dxc6 il Nero sta molto peggio, perché ha due pedoni sulla stessa colonna.&quot;,0,&quot;I pedoni sono un po’ meno ordinati, ma gli alfieri neri hanno le diagonali aperte. La posizione è in equilibrio.&quot;],[&quot;Prima di un cambio si guarda quale dei due pezzi lavora di più in quel momento.&quot;,1,&quot;È la prima delle tre domande.&quot;]],&quot;id&quot;:&quot;sc20-5&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    },
    {
     "l": 3,
     "s": "38.&nbsp;Axc4 Rxc4 39.&nbsp;e5 Rc5 40.&nbsp;Rf5 h5 41.&nbsp;e6",
     "tito": "Il re davanti al pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1p1n3p/p1kB4/P3PK2/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;d6c4&quot;,&quot;linea&quot;:[&quot;d5c4&quot;,&quot;c5c4&quot;,&quot;e4e5&quot;,&quot;c4c5&quot;,&quot;f4f5&quot;,&quot;h6h5&quot;,&quot;e5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re bianco scorta il pedone fino alla promozione.&quot;,&quot;id&quot;:&quot;sc20-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cambio elimina il cavallo, che avrebbe potuto fermare il pedone e, e porta il re nero ancora più lontano. Dopo 39. e5 il re nero prova a tornare indietro, e il re bianco va in f5 per accompagnare il pedone fino in fondo.",
     "t": "Il Bianco cambia i pezzi e vince la corsa del pedone. Trova tutta la sequenza.",
     "tag": "Lichess QLW9O"
    }
   ]
  }
 ],
 "p2": [
  {
   "es": [
    {
     "l": 1,
     "s": "a1, a8, h1, h8",
     "tito": "Dal centro all’angolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;pezzo&quot;:&quot;wN&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;a1&quot;,&quot;a8&quot;,&quot;h1&quot;,&quot;h8&quot;],&quot;si&quot;:&quot;Nell’angolo il cavallo ha due mosse sole. L’alfiere, nella stessa casa, ne avrebbe ancora sette.&quot;,&quot;no&quot;:{&quot;b1&quot;:&quot;Da qui il cavallo ha tre mosse.&quot;,&quot;g1&quot;:&quot;Da qui il cavallo ha tre mosse.&quot;,&quot;b8&quot;:&quot;Da qui il cavallo ha tre mosse.&quot;,&quot;g8&quot;:&quot;Da qui il cavallo ha tre mosse.&quot;,&quot;d4&quot;:&quot;Al centro il cavallo ha tutte e otto le mosse.&quot;,&quot;e4&quot;:&quot;Al centro il cavallo ha tutte e otto le mosse.&quot;,&quot;d5&quot;:&quot;Al centro il cavallo ha tutte e otto le mosse.&quot;,&quot;e5&quot;:&quot;Al centro il cavallo ha tutte e otto le mosse.&quot;},&quot;altro&quot;:&quot;Da questa casa le mosse sono più di due. Allontanati ancora dal centro.&quot;,&quot;id&quot;:&quot;sc20-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Al centro il cavallo ha 8 mosse, in un angolo solo 2, quindi ne conserva un quarto. L’alfiere, che al centro raggiunge 13 case, ne perde anche lui 6 nell’angolo, ma gliene restano 7.",
     "t": "Sulla scacchiera vuota metti il cavallo in una delle case da cui ha soltanto due mosse."
    },
    {
     "l": 1,
     "s": "Bastano 5 mosse.",
     "tito": "L’alfiere cacciatore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;caccia&quot;,&quot;fen&quot;:&quot;7p/8/1p6/8/3p4/8/5p2/6B1 w - -&quot;,&quot;id&quot;:&quot;sc20-8&quot;,&quot;min&quot;:5}\"></div>",
     "nr": 1,
     "t": "Cattura tutti i pedoni con l’alfiere, nel minor numero di mosse. I pedoni restano fermi."
    },
    {
     "l": 2,
     "s": "Bastano 6 mosse.",
     "tito": "Lo stesso compito, più vicino",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;caccia&quot;,&quot;fen&quot;:&quot;8/8/3p4/8/8/2p2p2/8/3N4 w - -&quot;,&quot;id&quot;:&quot;sc20-9&quot;,&quot;min&quot;:6}\"></div>",
     "nr": 1,
     "t": "Al cavallo diamo tre pedoni soltanto, e molto più vicini. Catturali con il minor numero di mosse."
    },
    {
     "l": 1,
     "s": "f1, e2, d3, b5, d5, a6, e6",
     "tito": "Le diagonali libere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/5p2/1p1k1np1/p6p/P1BK3P/1P3PP1/8/8 w - -&quot;,&quot;sol&quot;:[&quot;f1&quot;,&quot;e2&quot;,&quot;d3&quot;,&quot;b5&quot;,&quot;d5&quot;,&quot;a6&quot;,&quot;e6&quot;],&quot;si&quot;:&quot;Da qui l’alfiere tocca tutti e due i lati della scacchiera.&quot;,&quot;aiuto&quot;:&quot;Percorri le quattro direzioni e fermati prima del primo pezzo.&quot;,&quot;id&quot;:&quot;sc20-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Le diagonali che partono da c4 sono due. Verso b3 c’è un pedone bianco, verso f7 uno nero.",
     "t": "Tocca tutte le case <b>libere</b> in cui può andare l’alfiere bianco. Non contare le catture."
    },
    {
     "l": 2,
     "s": "59.&nbsp;Axa2 g3 60.&nbsp;Ad5 g2 61.&nbsp;Axg2",
     "tito": "Fermare un pedone da lontano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4k3/8/2KB3p/1P4P1/8/n7/8 b - -&quot;,&quot;prima&quot;:&quot;h5g4&quot;,&quot;linea&quot;:[&quot;d5a2&quot;,&quot;g4g3&quot;,&quot;a2d5&quot;,&quot;g3g2&quot;,&quot;d5g2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;In due mosse l’alfiere ha attraversato la scacchiera.&quot;,&quot;id&quot;:&quot;sc20-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone nero sembra irraggiungibile, perché è a tre passi dalla promozione. Dopo 59. Axa2 g3 l’alfiere torna in d5 e controlla la diagonale fino a g2. Un cavallo in a2 non sarebbe mai arrivato in tempo.",
     "t": "Il pedone nero sta per correre. Si può catturare il cavallo e fermare lo stesso il pedone?",
     "tag": "Lichess jNLjJ"
    },
    {
     "l": 2,
     "s": "49.&nbsp;Ag7+ Rd6 50.&nbsp;Axc3",
     "tito": "Attraverso il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7p/6pB/2ppk3/2r1n1P1/2P4P/2R4K/8 b - -&quot;,&quot;prima&quot;:&quot;c4c3&quot;,&quot;linea&quot;:[&quot;h6g7&quot;,&quot;e5d6&quot;,&quot;g7c3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere ha agito da un angolo all’altro della diagonale lunga.&quot;,&quot;id&quot;:&quot;sc20-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in g7 è un’infilata. Il re deve spostarsi e alle sue spalle, sulla stessa diagonale, c’è la torre in c3.",
     "t": "Il Nero ha appena catturato in c3 con la torre. Trova una risposta migliore della ripresa immediata.",
     "tag": "Lichess 2mpOZ"
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 1,
     "s": "d4",
     "tito": "La casa della gabbia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/8/3n4 w - -&quot;,&quot;sol&quot;:[&quot;d4&quot;],&quot;si&quot;:&quot;Tre case di distanza, sulla stessa colonna.&quot;,&quot;aiuto&quot;:&quot;Segna le quattro case del cavallo, poi cerca dove si incrociano due diagonali.&quot;,&quot;id&quot;:&quot;sc20-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in d1 può andare in b2, c3, e3 e f2. L’alfiere in d4 controlla b2 e c3 su una diagonale, e3 e f2 sull’altra. È tre traverse sopra il cavallo.",
     "t": "Il cavallo nero è fermo in d1. Tocca la casa dalla quale un alfiere bianco gli toglierebbe tutte le mosse."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Ad5",
     "tito": "Chiudi la gabbia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;b7/4k1p1/4p2p/N7/8/7P/6P1/6K1 b - -&quot;,&quot;sol&quot;:[&quot;a8d5&quot;],&quot;si&quot;:&quot;Il cavallo non ha più case e il re nero lo raggiungerà.&quot;,&quot;no&quot;:{&quot;e7d6&quot;:&quot;Il cavallo scappa in c4, con scacco.&quot;},&quot;altro&quot;:&quot;Il cavallo ha ancora almeno una casa sicura. Conta le sue quattro mosse.&quot;,&quot;id&quot;:&quot;sc20-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in a5 può andare in b3, b7, c4 e c6. L’alfiere in d5 le controlla tutte ed è difeso dal pedone in e6. Poi il re nero va a prenderlo, passando da d6, c5 e b6.",
     "t": "Muove il Nero. Una sola mossa vince. Quale?"
    },
    {
     "l": 1,
     "s": "b3",
     "tito": "Quale pedone chiude la porta?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/5ppp/4p3/8/8/2K5/bPP2PPP/8 w - -&quot;,&quot;sol&quot;:[&quot;b2b3&quot;],&quot;si&quot;:&quot;La diagonale da a2 a g8 è chiusa e l’alfiere non ha più una via d’uscita.&quot;,&quot;no&quot;:{&quot;c3b4&quot;:&quot;Il re si avvicina, ma l’alfiere ha ancora la diagonale libera e scappa.&quot;,&quot;b2b4&quot;:&quot;Il pedone è avanzato troppo. La casa b3 resta libera e l’alfiere torna indietro.&quot;},&quot;altro&quot;:&quot;Guarda la diagonale che va da a2 verso g8. Dove si può interromperla?&quot;,&quot;id&quot;:&quot;sc20-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il pedone in b3, difeso da quello in c2, l’alfiere in a2 può andare solo in b1. Il re bianco è vicino e lo raggiungerà. È la trappola in cui cadde Fischer, dall’altro lato della scacchiera.",
     "t": "L’alfiere nero ha appena catturato un pedone in a2. Trova la mossa di pedone che gli chiude la strada di casa."
    },
    {
     "l": 1,
     "s": "54.&nbsp;g3 Axg3 55.&nbsp;Rxg3",
     "tito": "Il pedone fa da portone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3p1k1p/4p1pP/4P1K1/4pP2/6P1/4bB2 b - -&quot;,&quot;prima&quot;:&quot;e1h4&quot;,&quot;linea&quot;:[&quot;g2g3&quot;,&quot;h4g3&quot;,&quot;g4g3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un pedone per un alfiere è un ottimo affare.&quot;,&quot;id&quot;:&quot;sc20-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone avanza in g3 e attacca l’alfiere in h4, che non ha case, perché g5 è occupata da un suo pedone e la strada verso f2 è chiusa da g3. Può solo catturare il pedone, ma il re bianco lo riprende.",
     "t": "L’alfiere nero si è avvicinato troppo. Trova la mossa che lo cattura.",
     "tag": "Lichess y9iZM"
    },
    {
     "l": 2,
     "s": "20.&nbsp;Cc3 Axb3 21.&nbsp;cxb3",
     "tito": "Nell’angolo sbagliato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3k4/ppp2ppp/2p5/4P3/8/1P6/b1P2PPP/3N2K1 b - -&quot;,&quot;prima&quot;:&quot;b7b5&quot;,&quot;linea&quot;:[&quot;d1c3&quot;,&quot;a2b3&quot;,&quot;c2b3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo attacca l’alfiere e gli toglie anche b1.&quot;,&quot;id&quot;:&quot;sc20-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c3 attacca l’alfiere in a2. La diagonale verso g8 è chiusa dal pedone in b3, difeso da quello in c2, e la casa b1 è controllata dal cavallo. Il Nero può ottenere al massimo un pedone.",
     "t": "Questa volta è il cavallo a dare il colpo finale, con l’aiuto dei pedoni. Muove il Bianco.",
     "tag": "Lichess pvNvJ"
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "Af5",
     "tito": "L’ostacolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;2r1r1k1/p3ppbp/3pb1p1/1p1n2B1/q3P3/2PQ2P1/PP3PBP/R3R1K1 w - - 0 17&quot;,&quot;prima&quot;:&quot;e4d5&quot;,&quot;sol&quot;:[&quot;e6f5&quot;],&quot;si&quot;:&quot;Dalla casa f5 l’alfiere guarda fino a b1 e attacca la donna in d3.&quot;,&quot;no&quot;:{&quot;e6d7&quot;:&quot;L’alfiere è salvo, ma resta passivo.&quot;,&quot;e6g4&quot;:&quot;Da qui l’alfiere non usa la diagonale appena aperta, e la torre bianca può entrare in e4 attaccando la donna.&quot;},&quot;altro&quot;:&quot;Quale diagonale passa per la casa e4, lasciata libera dal pedone?&quot;,&quot;id&quot;:&quot;sc20-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Con la presa in d5 il pedone bianco ha lasciato la casa e4 e la diagonale b1–h7 si è aperta. L’alfiere attaccato in e6 la occupa subito.",
     "t": "Teschner–Tal. Il pedone bianco ha ripreso in d5 e attacca l’alfiere in e6. Porta l’alfiere sulla diagonale che si è appena aperta."
    },
    {
     "l": 3,
     "s": "Tc2",
     "tito": "Il pedone in b4 si può prendere?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;2r1r1k1/p3ppbp/3p2p1/3P1bB1/qp6/2P3P1/PP1Q1PBP/R3R1K1 w - - 0 19&quot;,&quot;prima&quot;:&quot;c3b4&quot;,&quot;sol&quot;:[&quot;c8c2&quot;],&quot;si&quot;:&quot;Una sola cattura ha aperto la colonna c alla torre e la diagonale lunga all’alfiere in g7.&quot;,&quot;no&quot;:{&quot;a4b4&quot;:&quot;Così il Nero perde la donna, perché quella bianca in d2 la cattura lungo la diagonale appena aperta.&quot;,&quot;g7b2&quot;:&quot;La donna bianca in d2 riprende l’alfiere. Prima bisogna attaccarla.&quot;},&quot;altro&quot;:&quot;Il pedone non è più in c3. Quale colonna si è aperta?&quot;,&quot;id&quot;:&quot;sc20-19&quot;}\"></div>",
     "nr": 1,
     "sv": "La cattura ha tolto il pedone da c3 e ha aperto due linee. La torre entra in c2 e attacca la donna, poi cade il pedone in b2, attaccato anche dall’alfiere in g7.",
     "t": "Teschner–Tal, una variante non giocata. Il Bianco ha catturato in b4. Trova la risposta più forte del Nero."
    },
    {
     "l": 2,
     "s": "33…&nbsp;Tg1+ 34.&nbsp;Rxg1 a1=D+",
     "tito": "A che cosa serve la torre in g1?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;1r4k1/4pp1p/3p2p1/3P4/8/1P2B1P1/p1R1BPKP/r7 b - - 1 33&quot;,&quot;linea&quot;:[&quot;a1g1&quot;,&quot;g2g1&quot;,&quot;a2a1q&quot;],&quot;si&quot;:&quot;È uno sgombero di casa fatto con uno scacco.&quot;,&quot;id&quot;:&quot;sc20-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in a2 non può avanzare perché la casa di promozione è occupata dalla sua torre. Lo scacco la libera e obbliga il Bianco a rispondere subito, così non ha il tempo di fermare il pedone.",
     "t": "Teschner–Tal, tocca al Nero. La torre occupa la casa che serve al pedone in a2. Liberala guadagnando tempo e promuovi."
    },
    {
     "l": 1,
     "s": "30…&nbsp;d3+ 31.&nbsp;Rxd3 Axb2",
     "tito": "Il pedone apre la diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6bp/2p1k1p1/p1P2p2/2Pp4/P5P1/1B3P1P/5K2 w - -&quot;,&quot;prima&quot;:&quot;f1e2&quot;,&quot;linea&quot;:[&quot;d4d3&quot;,&quot;e2d3&quot;,&quot;g7b2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Attacco di scoperta. La diagonale si è aperta con uno scacco.&quot;,&quot;id&quot;:&quot;sc20-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone avanza in d3 con scacco e scopre l’alfiere in g7. Il re bianco deve occuparsi dello scacco e l’alfiere in b2 resta indifeso.",
     "t": "Il pedone nero in d4 chiude la strada al proprio alfiere. Come si apre, guadagnando un pezzo?",
     "tag": "Lichess JnN48"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Chi ha due alfieri di solito guadagna dal cambio di alcuni pedoni.&quot;,1,&quot;Ogni pedone che sparisce libera case e linee.&quot;],[&quot;Per aprire una diagonale bisogna sempre spingere un pedone.&quot;,0,&quot;Si può anche cambiare il pezzo che la chiude, come il cavallo in d5 nella partita di Tal.&quot;],[&quot;Le semplificazioni di solito rendono la posizione più aperta.&quot;,1,&quot;Insieme ai pezzi spariscono spesso dei pedoni.&quot;],[&quot;Chi ha due cavalli contro due alfieri deve aprire il gioco il prima possibile.&quot;,0,&quot;Gli conviene il contrario.&quot;]],&quot;id&quot;:&quot;sc20-22&quot;}\"></div>",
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
     "s": "L’alfiere in d7",
     "tito": "Trova l’alfiere cattivo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/3bbppp/4p3/1p1pP3/1P1P4/5N2/3N1PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;d7&quot;],&quot;si&quot;:&quot;Tutti i pedoni bloccati del Nero sono su case chiare.&quot;,&quot;aiuto&quot;:&quot;Di che colore sono le case dei pedoni neri bloccati?&quot;,&quot;id&quot;:&quot;sc20-23&quot;}\"></div>",
     "nr": 1,
     "sv": "I pedoni neri bloccati in e6, d5 e b5 sono su case chiare, come d7. L’alfiere in e7, camposcuro, ha invece le diagonali libere.",
     "t": "Il Nero ha due alfieri. Tocca quello cattivo."
    },
    {
     "l": 2,
     "s": "d5",
     "tito": "Scegli la spinta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/1p3ppp/p1np4/4p3/P1PPP3/4B3/5PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;d4d5&quot;],&quot;si&quot;:&quot;I pedoni sono su case chiare e l’alfiere ha libera la diagonale fino ad a7. Intanto il cavallo in c6 deve spostarsi.&quot;,&quot;no&quot;:{&quot;c4c5&quot;:&quot;In c5 il pedone sta su una casa scura e il Nero cattura in d4.&quot;,&quot;d4e5&quot;:&quot;Così il centro si apre. Qui si chiede di chiuderlo.&quot;},&quot;altro&quot;:&quot;Su quale colore si muove l’alfiere in e3? I suoi pedoni dovrebbero stare sull’altro.&quot;,&quot;id&quot;:&quot;sc20-24&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere bianco è camposcuro, quindi i pedoni bloccati stanno meglio su case chiare, come c4, d5 ed e4. Quando il pedone lascia d4 si apre la diagonale da e3 verso a7, e il cavallo in c6 è attaccato.",
     "t": "Il Bianco ha un alfiere camposcuro. Chiudi il centro con la spinta di pedone che lascia più spazio all’alfiere."
    },
    {
     "l": 2,
     "s": "2.&nbsp;Rd6",
     "tito": "Il passo del re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4b3/1k6/p1p1p1p1/1pK1P2p/1P2BP1P/P5P1/8/8 w - - 2 2&quot;,&quot;sol&quot;:[&quot;c5d6&quot;],&quot;si&quot;:&quot;Il re entra nella posizione nera e attacca e6.&quot;,&quot;no&quot;:{&quot;e4c6&quot;:&quot;Con questa cattura il Bianco perde l’alfiere per un solo pedone.&quot;},&quot;altro&quot;:&quot;Si può giocare anche così, ma il re ha una mossa più forte su una casa scura.&quot;,&quot;id&quot;:&quot;sc20-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re continua sulle case scure, dove né i pedoni né l’alfiere lo possono fermare. In d6 attacca il pedone in e6, che l’alfiere in e8 non può difendere.",
     "t": "Alfiere buono contro alfiere cattivo. Trova la mossa più energica del Bianco."
    },
    {
     "l": 3,
     "s": "42.&nbsp;Axd7 Rxd7 43.&nbsp;Rd5 Re7 44.&nbsp;Rc6",
     "tito": "Il cambio che apre la porta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/3b2p1/1p2Bp2/p1p2Pp1/P1PpK1P1/1P1P3P/8/8 b - -&quot;,&quot;prima&quot;:&quot;f8e7&quot;,&quot;linea&quot;:[&quot;e6d7&quot;,&quot;e7d7&quot;,&quot;e4d5&quot;,&quot;d7e7&quot;,&quot;d5c6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re bianco arriva in c6 e raccoglie i pedoni.&quot;,&quot;id&quot;:&quot;sc20-26&quot;}\"></div>",
     "nr": 1,
     "sv": "I pedoni neri in b6 e f6 sono deboli, ma l’alfiere in d7 controlla c6. Dopo il cambio il re bianco entra in d5 e il re nero deve cedere il passo. È opposizione, come nel capitolo 7. Senza il cambio la posizione sarebbe patta.",
     "t": "I due alfieri si toccano. Trova il cambio e la mossa di re che lo giustifica.",
     "tag": "Lichess XcFYJ"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nella difesa Francese l’alfiere in c8 è spesso un alfiere cattivo.&quot;,1,&quot;I pedoni in e6 e d5 stanno su case chiare come lui.&quot;],[&quot;Un alfiere cattivo vale sempre un solo punto.&quot;,0,&quot;Il conto resta 3. L’alfiere può tornare utile se riesce a uscire o se la posizione si apre.&quot;],[&quot;Un alfiere fuori dalla catena dei suoi pedoni può essere attivo anche se i pedoni sono del suo colore.&quot;,1,&quot;È l’idea dell’alfiere in f5 nella Caro-Kann.&quot;],[&quot;A chi ha l’alfiere cattivo conviene spesso cambiarlo.&quot;,1,&quot;Cede un pezzo che lavora poco in cambio di uno che di solito lavora di più.&quot;]],&quot;id&quot;:&quot;sc20-27&quot;}\"></div>",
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
     "s": "e5",
     "tito": "Aperta o chiusa?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/1p1b2pp/p3p3/3p1p2/3PPP2/P4N2/1P4PP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;e4e5&quot;],&quot;si&quot;:&quot;Ora l’alfiere in d7 è dietro la sua catena di pedoni, e il cavallo ha tutto il tempo di manovrare.&quot;,&quot;no&quot;:{&quot;e4d5&quot;:&quot;Il cambio apre il centro, e le linee aperte piacciono all’alfiere.&quot;,&quot;e4f5&quot;:&quot;Il cambio toglie un pedone dal centro. Chi ha il cavallo preferisce tenerlo chiuso.&quot;},&quot;altro&quot;:&quot;Il pedone in e4 può catturare in due modi oppure passare oltre. Quale scelta blocca i pedoni neri?&quot;,&quot;id&quot;:&quot;sc20-28&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha un cavallo, il Nero un alfiere campochiaro. Con il pedone in e5 i pedoni in d5, e6 e f5 restano fermi su case chiare e chiudono la strada al loro alfiere. Un cambio di pedoni gli avrebbe aperto le diagonali.",
     "t": "Il Bianco ha un cavallo contro un alfiere campochiaro. Gioca la mossa di pedone che chiude il centro."
    },
    {
     "l": 1,
     "s": "c6, c8, e8",
     "tito": "Quanto può muoversi?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/3bk3/p3p1p1/1p2Pp1p/1P1K1P1P/P2N2P1/8/8 w - - 0 1&quot;,&quot;sol&quot;:[&quot;c6&quot;,&quot;c8&quot;,&quot;e8&quot;],&quot;si&quot;:&quot;In mezzo ai suoi pedoni l’alfiere quasi non si muove.&quot;,&quot;aiuto&quot;:&quot;Fermati prima dei pedoni neri.&quot;,&quot;id&quot;:&quot;sc20-29&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in d7 è fermato da b5 e da e6. Gli restano poche case, quasi tutte dietro la catena.",
     "t": "Tocca tutte le case libere in cui può andare l’alfiere nero."
    },
    {
     "l": 2,
     "s": "Rc5",
     "tito": "Prima il re o prima il cavallo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/3bk3/p3p1p1/1p2Pp1p/1P1K1P1P/P2N2P1/8/8 w - - 0 1&quot;,&quot;sol&quot;:[&quot;d4c5&quot;],&quot;si&quot;:&quot;Il re attraversa c5 e poi la lascia libera per il cavallo.&quot;,&quot;no&quot;:{&quot;d3c5&quot;:&quot;Il cavallo attacca a6 ed e6, ma il re bianco non ha più una casa per entrare.&quot;},&quot;altro&quot;:&quot;Che cosa succede al re bianco se la casa c5 è occupata dal cavallo?&quot;,&quot;id&quot;:&quot;sc20-30&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re passa da c5 e prosegue in b6, dove attacca a6. Solo dopo il cavallo occupa c5. Se il cavallo ci andasse subito, chiuderebbe la strada al proprio re.",
     "t": "Il re e il cavallo vorrebbero usare tutti e due la casa c5. Gioca il pezzo che deve passare per primo."
    },
    {
     "l": 1,
     "s": "42.&nbsp;Ce5+ Re6 43.&nbsp;Cxc4",
     "tito": "Il salto fra re e alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/6pp/p1N5/8/2b5/2p3KP/2P2PP1/8 b - -&quot;,&quot;prima&quot;:&quot;g8f7&quot;,&quot;linea&quot;:[&quot;c6e5&quot;,&quot;f7e6&quot;,&quot;e5c4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere campochiaro non controllava la casa scura e5.&quot;,&quot;id&quot;:&quot;sc20-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco da e5 e attacca l’alfiere in c4. Il cavallo può attaccare case di tutti e due i colori, l’alfiere non ha potuto controllare e5, che è scura.",
     "t": "Il cavallo approfitta del fatto che l’alfiere vede un solo colore. Muove il Bianco.",
     "tag": "Lichess CbJpc"
    },
    {
     "l": 2,
     "s": "b5, e6, f5, h5",
     "tito": "Conta i pedoni fermi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/3bk3/p3p1p1/1p2Pp1p/1P1K1P1P/P2N2P1/8/8 w - - 0 1&quot;,&quot;sol&quot;:[&quot;b5&quot;,&quot;e6&quot;,&quot;f5&quot;,&quot;h5&quot;],&quot;si&quot;:&quot;Quattro coppie di pedoni bloccati. Le diagonali resteranno chiuse a lungo.&quot;,&quot;aiuto&quot;:&quot;Per ogni pedone nero guarda la casa subito sotto. C’è un pedone bianco o è vuota?&quot;,&quot;id&quot;:&quot;sc20-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in b5 è fermo contro b4, quello in e6 contro e5, quello in f5 contro f4 e quello in h5 contro h4. I pedoni in a6 e in g6 hanno davanti una casa vuota. Con quattro coppie bloccate su sei la posizione è chiusa, e il cavallo ha tempo.",
     "t": "Una posizione è chiusa quando i pedoni sono fermi uno di fronte all’altro. Tocca i pedoni neri che hanno un pedone bianco subito davanti."
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 1,
     "s": "L’alfiere in b7",
     "tito": "Il buffone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r4rk1/1b1n1ppp/pp6/2qp4/8/2N1PN2/PP3PPP/2RQ1RK1 w - - 0 15&quot;,&quot;sol&quot;:[&quot;b7&quot;],&quot;si&quot;:&quot;La sua diagonale si ferma in d5.&quot;,&quot;aiuto&quot;:&quot;Cerca un pezzo che ha davanti un proprio pedone.&quot;,&quot;id&quot;:&quot;sc20-33&quot;}\"></div>",
     "nr": 1,
     "sv": "La diagonale di b7 finisce subito in d5, contro un pedone nero che non può avanzare facilmente. Il cavallo in d7, la donna in c5 e le torri hanno tutti più scelta.",
     "t": "È la posizione dopo la quattordicesima mossa. Tocca il pezzo nero che lavora meno."
    },
    {
     "l": 2,
     "s": "Cd4",
     "tito": "Il blocco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r4rk1/1b1n1ppp/pp6/2qp4/8/2N1PN2/PP3PPP/2RQ1RK1 w - - 0 15&quot;,&quot;sol&quot;:[&quot;f3d4&quot;],&quot;si&quot;:&quot;Il pedone in d5 non può più muoversi e l’alfiere in b7 resta chiuso.&quot;,&quot;no&quot;:{&quot;c3d5&quot;:&quot;La mossa attacca la donna con la torre in c1, ma la donna stessa cattura il cavallo in d5.&quot;},&quot;altro&quot;:&quot;Qual è la casa subito davanti al pedone nero in d5?&quot;,&quot;id&quot;:&quot;sc20-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Un pedone con un pezzo davanti non può avanzare. Finché resta in d5, la diagonale dell’alfiere in b7 è chiusa. Un solo cavallo ferma due pezzi neri.",
     "t": "È la posizione dopo la quattordicesima mossa. Gioca la mossa di cavallo con cui Alekhine bloccò il pedone in d5 e, con lui, l’alfiere in b7."
    },
    {
     "l": 3,
     "s": "17…&nbsp;Dxc1 18.&nbsp;Dxc1 Txc1 19.&nbsp;Txc1 Axd5",
     "tito": "La cattura affrettata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;2r2r1k/1b1n1ppp/pp6/2qp1N2/8/2N1P3/PP3PPP/2RQ1RK1 w - -&quot;,&quot;prima&quot;:&quot;c3d5&quot;,&quot;linea&quot;:[&quot;c5c1&quot;,&quot;d1c1&quot;,&quot;c8c1&quot;,&quot;f1c1&quot;,&quot;b7d5&quot;],&quot;si&quot;:&quot;Il Nero resta con un pezzo in più.&quot;,&quot;altro&quot;:&quot;La donna è attaccata, ma può catturare.&quot;,&quot;id&quot;:&quot;sc20-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha catturato in d5 scoprendo la torre in c1 contro la donna. Il Nero dà la donna, ma la riprende subito. Alla fine l’alfiere cattura il cavallo in d5 e il Nero ha un pezzo in più per un pedone. Con il re ancora in g8 il Bianco avrebbe avuto lo scacco in e7 e questa difesa non avrebbe funzionato.",
     "t": "Immaginiamo che, dopo 16… Rh8, il Bianco giochi subito 17. Cxd5, attaccando la donna. Trova la risposta che punisce l’errore."
    },
    {
     "l": 2,
     "s": "25.&nbsp;Tc8+ Tf8 26.&nbsp;Txf8#",
     "tito": "Se il re fosse rimasto in h8",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;b4r1k/2R2Npp/1p6/p2p4/1P1N4/3nP3/P4PPP/6K1 b - -&quot;,&quot;prima&quot;:&quot;f8f7&quot;,&quot;linea&quot;:[&quot;c7c8&quot;,&quot;f7f8&quot;,&quot;c8f8&quot;],&quot;si&quot;:&quot;Matto del corridoio.&quot;,&quot;altro&quot;:&quot;L’ottava traversa è rimasta senza difensori.&quot;,&quot;id&quot;:&quot;sc20-36&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre nera in f8 doveva difendere l’ottava traversa. Catturando in f7 l’ha abbandonata, e il re in h8 è chiuso dai suoi pedoni. Alla mossa 23 il Nero aveva quindi un buon motivo per giocare Rg8.",
     "t": "Una variante non giocata. Alla mossa 23 il Nero muove il pedone in a5, il cavallo cattura in f7 e la torre riprende. Dai scaccomatto in due mosse."
    },
    {
     "l": 2,
     "s": "30.&nbsp;Cb6",
     "tito": "Una mossa per finire",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;b1r3k1/R2N1ppp/p7/3p4/3N4/P2nP3/5PPP/5K2 b - -&quot;,&quot;prima&quot;:&quot;d3b2&quot;,&quot;sol&quot;:[&quot;d7b6&quot;],&quot;si&quot;:&quot;Doppio attacco, e l’alfiere in gabbia non può scappare.&quot;,&quot;altro&quot;:&quot;Il Bianco sta comunque meglio, ma c’è una mossa che attacca due pezzi insieme.&quot;,&quot;id&quot;:&quot;sc20-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Da b6 il cavallo attacca la torre in c8 e l’alfiere in a8, già attaccato dalla torre in a7. Il Nero non può salvarli tutti e due.",
     "t": "Se il Nero avesse continuato con 29… Cb2, quale mossa avrebbe vinto un pezzo?"
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 2,
     "s": "a5 e d5",
     "tito": "Trova i buchi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/5p1p/p2p2p1/1p2p3/4P3/8/5PPP/8 w - -&quot;,&quot;sol&quot;:[&quot;a5&quot;,&quot;d5&quot;],&quot;si&quot;:&quot;In d5 un cavallo bianco sarebbe magnifico.&quot;,&quot;aiuto&quot;:&quot;Per ogni casa guarda le due colonne vicine. C’è ancora un pedone nero più indietro?&quot;,&quot;id&quot;:&quot;sc20-38&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa a5 potrebbe essere controllata solo da un pedone in b6, ma il pedone b è già in b5. La casa d5 potrebbe esserlo dai pedoni c ed e. Il primo non c’è più e il secondo è in e5. Le altre case libere, c5, f5, g5 e h5, sono controllate o si possono controllare.",
     "t": "Tocca le <b>due</b> case libere della quinta traversa che nessun pedone nero potrà mai più controllare."
    },
    {
     "l": 1,
     "s": "Cd2, Cb3, Cc5",
     "tito": "La strada del cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;6k1/1b3ppp/p3p3/1p1pP3/1P1P4/P4N2/5PPP/6K1 w - -&quot;,&quot;mosse&quot;:[&quot;f3d2&quot;,&quot;g8f8&quot;,&quot;d2b3&quot;,&quot;f8e7&quot;,&quot;b3c5&quot;],&quot;si&quot;:&quot;Il cavallo attacca b7, a6 ed e6, e nessun pedone lo può cacciare.&quot;,&quot;id&quot;:&quot;sc20-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Da f3 il cavallo non può andare subito verso c5. Passando da d2 e b3 ci arriva in tre mosse, e in b3 non disturba la donna in d3.",
     "t": "Porta il cavallo nel buco giocando 1. Cd2 Rf8 2. Cb3 Re7 3. Cc5."
    },
    {
     "l": 2,
     "s": "d5",
     "tito": "Come nasce un buco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1r3k1/1p1qbppp/p2ppn2/6B1/4P3/2NQ4/PPP2PPP/R2R2K1 b - -&quot;,&quot;prima&quot;:&quot;e6e5&quot;,&quot;sol&quot;:[&quot;d5&quot;],&quot;si&quot;:&quot;Nessun pedone nero potrà più controllare d5.&quot;,&quot;per&quot;:{&quot;f5&quot;:&quot;Il pedone in g7 può ancora avanzare in g6 e controllare f5.&quot;,&quot;c5&quot;:&quot;La controlla il pedone in d6.&quot;,&quot;e6&quot;:&quot;La controlla il pedone in f7.&quot;,&quot;d4&quot;:&quot;Questa casa è controllata dal pedone in e5.&quot;},&quot;aiuto&quot;:&quot;Quali case controllava il pedone in e6? E ora, in e5?&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;c3&quot;,&quot;d5&quot;]],&quot;g&quot;:[&quot;d5&quot;]},&quot;id&quot;:&quot;sc20-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Finché il pedone era in e6 poteva controllare d5. Dopo la spinta in e5 non può più farlo, perché i pedoni non tornano indietro. Il pedone c non c’è, quindi nessun altro lo può sostituire.",
     "t": "Il Nero, che non ha più il pedone c, ha spinto il pedone da e6 a e5. Tocca la casa del centro che è appena diventata un buco."
    },
    {
     "l": 2,
     "s": "Il cavallo in f6",
     "tito": "Chi sorveglia d5?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1r3k1/1p1qbppp/p2p1n2/4p1B1/4P3/2NQ4/PPP2PPP/R2R2K1 w - - 0 1&quot;,&quot;sol&quot;:[&quot;f6&quot;],&quot;si&quot;:&quot;Con Axf6 il guardiano sparisce.&quot;,&quot;aiuto&quot;:&quot;Escludi i pezzi che non possono vedere una casa chiara e quelli che hanno la strada chiusa.&quot;,&quot;id&quot;:&quot;sc20-41&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in e7 è camposcuro e non vede d5. La donna in d7 ha la strada chiusa dal suo pedone in d6. Rimane il cavallo in f6, che il Bianco elimina con Axf6.",
     "t": "Il Bianco vuole installare un cavallo in d5. Tocca l’unico pezzo nero che controlla questa casa."
    },
    {
     "l": 2,
     "s": "37.&nbsp;Cf6+ Rh8 38.&nbsp;Cg6#",
     "tito": "Nel cuore della difesa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p1NR1k1/p2p3p/r2P1p2/3p1P1N/6Pb/3r4/6K1 b - -&quot;,&quot;prima&quot;:&quot;g7g8&quot;,&quot;linea&quot;:[&quot;d7f6&quot;,&quot;g8h8&quot;,&quot;h4g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Le case f6 e g6 erano due buchi vicino al re.&quot;,&quot;id&quot;:&quot;sc20-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo entra in f6, una casa che nessun pedone nero può difendere, e dà scacco. Il re deve andare in h8, dove il secondo cavallo dà matto da g6. La torre in e7 toglie al re la settima traversa.",
     "t": "Due cavalli e una torre contro il re. Dai scaccomatto in due mosse.",
     "tag": "Lichess HL8zh"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un buco non si può più riparare con una mossa di pedone.&quot;,1,&quot;I pedoni non tornano indietro.&quot;],[&quot;Un buco è sempre una casa vuota al centro.&quot;,0,&quot;Può trovarsi ovunque, anche vicino al re o su un lato.&quot;],[&quot;Un alfiere camposcuro non può cacciare un cavallo da una casa chiara.&quot;,1,&quot;Non vedrà mai quella casa.&quot;],[&quot;Un cavallo in un buco si può ancora scacciare con un pedone.&quot;,0,&quot;Per definizione nessun pedone avversario può più controllare quella casa.&quot;]],&quot;id&quot;:&quot;sc20-43&quot;}\"></div>",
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
     "s": "f3",
     "tito": "Di che colore?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5rk1/pbp2ppp/1p2p3/8/2P1P3/1P2N3/P4PPP/5RK1 w - -&quot;,&quot;sol&quot;:[&quot;f2f3&quot;],&quot;si&quot;:&quot;I pedoni in e4 e f3 sono su case chiare e si difendono. L’alfiere si trova davanti una barriera.&quot;,&quot;no&quot;:{&quot;e4e5&quot;:&quot;Il pedone si salva su una casa scura, ma la diagonale dell’alfiere si apre fino a g2.&quot;},&quot;altro&quot;:&quot;Quale pedone può controllare la casa e4?&quot;,&quot;id&quot;:&quot;sc20-44&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere avversario è campochiaro. Il pedone in e4, su una casa chiara e difeso, gli chiude la diagonale come un muro. Il cavallo non ne soffre, perché salta.",
     "t": "L’alfiere nero attacca il pedone in e4. Difendilo con un altro pedone, così che la diagonale resti chiusa."
    },
    {
     "l": 2,
     "s": "c4",
     "tito": "La casa dell’alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2q2rk1/ppp2pp1/4b2p/8/1P1P1P1P/P1N3P1/3Q4/5RK1 b - - 0 1&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c4&quot;],&quot;si&quot;:&quot;In c4 l’alfiere attacca anche la torre in f1.&quot;,&quot;aiuto&quot;:&quot;Cerca una casa chiara fra due pedoni bianchi già avanzati.&quot;,&quot;id&quot;:&quot;sc20-45&quot;}\"></div>",
     "nr": 1,
     "sv": "I pedoni in b4 e d4 hanno già superato la terza traversa e non possono più controllare c4. Il cavallo in c3 e la donna in d2 non la vedono.",
     "t": "Il Nero vuole mettere l’alfiere nel campo bianco, su una casa libera vicina al centro che nessun pedone bianco può più controllare. Tocca la casa."
    },
    {
     "l": 2,
     "s": "d5, d7, f5",
     "tito": "Il conto delle case",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2q2rk1/ppp2pp1/4b2p/8/2P3P1/1PN2P1P/P2Q4/5RK1 b - - 0 1&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d5&quot;,&quot;f5&quot;,&quot;d7&quot;],&quot;si&quot;:&quot;Solo 3 case. Prima, con i pedoni su case scure, erano 8.&quot;,&quot;aiuto&quot;:&quot;Percorri le quattro direzioni e fermati prima del primo pezzo, bianco o nero.&quot;,&quot;id&quot;:&quot;sc20-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Nella struttura dell’esercizio precedente l’alfiere in e6 aveva 8 case libere, qui ne ha 3. I pedoni in c4 e g4, difesi, fermano le sue diagonali.",
     "t": "Ora i pedoni bianchi sono su case chiare. Tocca le case <b>libere</b> in cui può andare l’alfiere in e6, senza contare le catture."
    },
    {
     "l": 2,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone sul colore dell’alfiere avversario può diventare un bersaglio.&quot;,1,&quot;Per questo deve essere difeso.&quot;],[&quot;Con un solo alfiere camposcuro conviene di solito bloccare i propri pedoni su case chiare.&quot;,1,&quot;Le diagonali scure restano libere.&quot;],[&quot;I pedoni si mettono sempre sullo stesso colore, qualunque pezzo si abbia.&quot;,0,&quot;La scelta dipende dai pezzi leggeri rimasti, propri e avversari.&quot;],[&quot;Un cavallo è ostacolato dai propri pedoni come un alfiere.&quot;,0,&quot;Il cavallo li salta. Perde soltanto le case che i pedoni occupano.&quot;]],&quot;id&quot;:&quot;sc20-47&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    },
    {
     "l": 3,
     "s": "78…&nbsp;Cxf5 79.&nbsp;d6 Rxd6 80.&nbsp;Rb4 Rc6",
     "tito": "Un sacrificio per i pedoni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3n4/1pkP1BP1/8/1K6/8/8 w - -&quot;,&quot;prima&quot;:&quot;g5g6&quot;,&quot;linea&quot;:[&quot;d6f5&quot;,&quot;d5d6&quot;,&quot;c5d6&quot;,&quot;b3b4&quot;,&quot;d6c6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo in f5 controlla g7. Il pedone in g6 non passa.&quot;,&quot;id&quot;:&quot;sc20-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero cattura l’alfiere e per un attimo il pedone bianco in d6 sembra correre verso la promozione. Ma il re nero lo cattura, il cavallo ferma il pedone g e il pedone b5 resta in vita.",
     "t": "Il Nero può catturare l’alfiere, ma i pedoni bianchi sono avanzati. Conta con attenzione e trova la sequenza.",
     "tag": "Lichess H5sWI"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc20.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "In quasi tutte queste posizioni un giocatore ha un alfiere e l’altro un cavallo. Trova la continuazione migliore.",
    "es": [
     {
      "l": 1,
      "s": "1.&nbsp;Txh5#",
      "tito": "Il cavallo chiude le case",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r5/1p6/p7/4P1kp/1P1R1Np1/1b1KP1P1/2r5/7R w - -&quot;,&quot;linea&quot;:[&quot;h1h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo difende la torre e toglie una casa al re.&quot;,&quot;id&quot;:&quot;sc20-49&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre cattura in h5 con scacco. Il re non può riprenderla, perché il cavallo in f4 difende h5. Lo stesso cavallo controlla g6, il pedone in e5 controlla f6, la torre controlla h4 e h6 e, attraverso g5, anche f5.",
      "t": "Dai scaccomatto in una mossa.",
      "tag": "Lichess 8ISis"
     },
     {
      "l": 1,
      "s": "1.&nbsp;Axd8 Txf1+ 2.&nbsp;Rxf1",
      "tito": "Prendere per primo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/1p3pp1/1p3B1p/pP5P/n7/5B2/6P1/2r2RK1 w - -&quot;,&quot;linea&quot;:[&quot;f6d8&quot;,&quot;c1f1&quot;,&quot;g1f1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Restano due alfieri contro un cavallo.&quot;,&quot;id&quot;:&quot;sc20-50&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre in c1 e l’alfiere in f6 sono tutti e due sotto attacco, uno per parte. Se il Bianco riprende in c1, il Nero cattura l’alfiere. Conviene invece catturare subito la torre in d8. Dopo il cambio in f1 il Bianco ha due alfieri contro un cavallo sul bordo.",
      "t": "Il Nero ha appena catturato una torre in c1. Trova la risposta migliore.",
      "tag": "Lichess olFqx"
     },
     {
      "l": 1,
      "s": "1.&nbsp;Cf6+ Rh8 2.&nbsp;Tg8#",
      "tito": "Una coppia affiatata",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3rb2/p6k/1p5p/3p1p1N/3Pp1RP/4P1P1/5PK1/3q4 w - -&quot;,&quot;linea&quot;:[&quot;h5f6&quot;,&quot;h7h8&quot;,&quot;g4g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo dà scacco, difende la torre e chiude h7.&quot;,&quot;id&quot;:&quot;sc20-51&quot;}\"></div>",
      "nr": 1,
      "sv": "Lo scacco in f6 obbliga il re ad andare in h8, perché la torre controlla la colonna g. Poi la torre dà matto in g8, difesa dal cavallo, che controlla anche h7. La torre in e8 non può catturare perché l’alfiere in f8 le chiude la strada.",
      "t": "Il Nero ha molto più materiale. Dai scaccomatto in due mosse.",
      "tag": "Lichess DZSzJ"
     },
     {
      "l": 2,
      "s": "1.&nbsp;Cd6+ Txd6 2.&nbsp;Dxa5",
      "tito": "In mezzo a due donne",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r3r/pp3kbp/2b1p1p1/qNQ2p2/8/8/PPPP2PP/R1B2RK1 w - -&quot;,&quot;linea&quot;:[&quot;b5d6&quot;,&quot;d8d6&quot;,&quot;c5a5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Scacco e attacco di scoperta nella stessa mossa.&quot;,&quot;id&quot;:&quot;sc20-52&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in b5 si trova fra le due donne. Salta in d6 con scacco e scopre l’attacco alla donna in a5. Il Nero può parare lo scacco, ma non salvare la donna.",
      "t": "Il cavallo in b5 separa le due donne. Sfruttalo.",
      "tag": "Lichess VphpZ"
     },
     {
      "l": 2,
      "s": "1.&nbsp;Dxg8+ Rxg8 2.&nbsp;Tf8#",
      "tito": "L’alfiere guarda f8",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6rk/p3BQpp/1p6/8/1P1qn3/8/P5PP/5R1K w - -&quot;,&quot;linea&quot;:[&quot;f7g8&quot;,&quot;h8g8&quot;,&quot;f1f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere difende la torre in f8.&quot;,&quot;id&quot;:&quot;sc20-53&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna si sacrifica in g8 e il re deve catturarla. La torre scende in f8 e dà matto, difesa dall’alfiere in e7. Le case g7 e h7 sono occupate dai pedoni neri.",
      "t": "L’alfiere controlla la casa decisiva. Dai scaccomatto in due mosse.",
      "tag": "Lichess MJpiD"
     },
     {
      "l": 2,
      "s": "1…&nbsp;Cf4 2.&nbsp;gxf5 Cxg6",
      "tito": "Un salto e la donna non ha più case",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/1pq1r1p1/p1p1p1QP/2PnPr2/1P1P2P1/P4p2/1B3P2/R4RK1 b - -&quot;,&quot;linea&quot;:[&quot;d5f4&quot;,&quot;g4f5&quot;,&quot;f4g6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna bianca è in trappola.&quot;,&quot;id&quot;:&quot;sc20-54&quot;}\"></div>",
      "nr": 1,
      "sv": "Da f4 il cavallo attacca la donna in g6. Le torri nere controllano la quinta traversa, f7 e g7, quindi la donna non trova una casa sicura. Il Bianco può solo farsela pagare con una torre.",
      "t": "Il cavallo in d5 è al centro della scacchiera. Usalo per guadagnare la donna bianca.",
      "tag": "Lichess LObNE"
     },
     {
      "l": 3,
      "s": "1…&nbsp;Dxe5 2.&nbsp;Dxe5 Axe5",
      "tito": "La difesa da lontano",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/1pq2pp1/p4b1p/3NR3/2B5/6P1/PP2QP1P/2R3K1 b - -&quot;,&quot;linea&quot;:[&quot;c7e5&quot;,&quot;e2e5&quot;,&quot;f6e5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere riprende in e5 e la torre è guadagnata.&quot;,&quot;id&quot;:&quot;sc20-55&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna nera è attaccata dal cavallo, ma non deve scappare. Cattura la torre in e5, perché l’alfiere in f6 difende quella casa. Dopo il cambio delle donne il Nero ha guadagnato una torre.",
      "t": "Il cavallo bianco in d5 attacca donna e alfiere. Trova la mossa che guadagna materiale.",
      "tag": "Lichess pDxrj"
     },
     {
      "l": 3,
      "s": "1.&nbsp;Tg8+ Txg8 2.&nbsp;Cf7#",
      "tito": "Due alfieri spettatori",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1r1k/1b5p/1p1bppR1/p3N3/3P4/2N1P1Q1/1P4PP/5RK1 w - -&quot;,&quot;linea&quot;:[&quot;g6g8&quot;,&quot;f8g8&quot;,&quot;e5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Matto affogato. Gli alfieri neri non hanno potuto intervenire.&quot;,&quot;id&quot;:&quot;sc20-56&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre dà scacco in g8, difesa dalla donna lungo la colonna g. La torre nera deve catturarla e si mette accanto al suo re. A quel punto il cavallo dà matto affogato in f7.",
      "t": "Il Nero ha due alfieri, ma il suo re ha poche case. Dai scaccomatto in due mosse.",
      "tag": "Lichess 7OCow"
     },
     {
      "l": 3,
      "s": "1.&nbsp;Cxe6+ fxe6 2.&nbsp;Tc8#",
      "tito": "Lasciare libera la colonna",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/R1N2p1p/4p1p1/8/1p6/b5P1/1r3r1P/2R3K1 w - -&quot;,&quot;linea&quot;:[&quot;c7e6&quot;,&quot;f7e6&quot;,&quot;c1c8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo ha sgomberato la colonna c con uno scacco.&quot;,&quot;id&quot;:&quot;sc20-57&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre in c1 vorrebbe dare matto in c8, ma il cavallo in c7 le chiude la strada. Il cavallo si sposta con scacco in e6. Se il pedone lo cattura la torre dà matto in c8, perché la torre in a7 controlla tutta la settima traversa. Se il re si sposta, il matto in c8 arriva lo stesso.",
      "t": "Il cavallo occupa la colonna sbagliata. Dai scaccomatto in due mosse.",
      "tag": "Lichess SUKyI"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: alfieri contro cavalli",
  "gruppi": [
   {
    "istr": "Venti problemi in cui l’alfiere o il cavallo fa la prima mossa. Dal più facile al più difficile.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k2r3/p1p3pp/1p3n2/4B3/3P4/1PP3P1/7P/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;f6d7&quot;,&quot;linea&quot;:[&quot;e5c7&quot;,&quot;b8c7&quot;,&quot;e1e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere cattura in c7 con scacco e scopre la torre in e1, che poi cattura in e8.&quot;,&quot;id&quot;:&quot;li-BnFjD&quot;,&quot;tit&quot;:&quot;Lichess BnFjD · difficoltà 542&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p7/p1Bk1pp1/8/1Pn5/6P1/5P1P/5K2 w - -&quot;,&quot;prima&quot;:&quot;c6e4&quot;,&quot;linea&quot;:[&quot;c4d2&quot;,&quot;f1e2&quot;,&quot;d2e4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo scacco in d2 è un doppio attacco. Il cavallo colpisce anche l’alfiere in e4.&quot;,&quot;id&quot;:&quot;li-XJc6s&quot;,&quot;tit&quot;:&quot;Lichess XJc6s · difficoltà 592&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3b2k1/1p4p1/p4p1p/3P4/1p3P2/1P1P1N1P/P7/6K1 w - -&quot;,&quot;prima&quot;:&quot;f3d4&quot;,&quot;linea&quot;:[&quot;d8b6&quot;,&quot;g1g2&quot;,&quot;b6d4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere inchioda il cavallo in d4 al re, lungo una diagonale libera.&quot;,&quot;id&quot;:&quot;li-IlLoH&quot;,&quot;tit&quot;:&quot;Lichess IlLoH · difficoltà 651&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3n4/p2kp3/5pBp/2PK1P2/7P/P7/8 b - -&quot;,&quot;prima&quot;:&quot;d7c5&quot;,&quot;linea&quot;:[&quot;g5e7&quot;,&quot;d6e7&quot;,&quot;d4c5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere si sacrifica e porta via il re dalla difesa di c5. È una deviazione.&quot;,&quot;id&quot;:&quot;li-9zd5D&quot;,&quot;tit&quot;:&quot;Lichess 9zd5D · difficoltà 661&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/2b2p2/4k2p/6pP/4K3/4NP2/8 b - -&quot;,&quot;prima&quot;:&quot;e5f5&quot;,&quot;linea&quot;:[&quot;e2d4&quot;,&quot;f5g6&quot;,&quot;d4c6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo attacca insieme il re e l’alfiere, che non può mai controllare una casa dell’altro colore.&quot;,&quot;id&quot;:&quot;li-apSzj&quot;,&quot;tit&quot;:&quot;Lichess apSzj · difficoltà 664&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3n4/4k1p1/4b1Bp/3KB2P/4P3/6P1/8/8 w - -&quot;,&quot;prima&quot;:&quot;d5d4&quot;,&quot;linea&quot;:[&quot;d8c6&quot;,&quot;d4e3&quot;,&quot;c6e5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo scacco del cavallo allontana il re, che era l’unico difensore dell’alfiere in e5.&quot;,&quot;id&quot;:&quot;li-xYoVh&quot;,&quot;tit&quot;:&quot;Lichess xYoVh · difficoltà 676&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2k5/B1p1n3/2P4p/8/4K3/7P/8 w - -&quot;,&quot;prima&quot;:&quot;e3e4&quot;,&quot;linea&quot;:[&quot;e6c5&quot;,&quot;e4e3&quot;,&quot;c5a6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo cattura con scacco e attacca anche l’alfiere in a6.&quot;,&quot;id&quot;:&quot;li-FMLpK&quot;,&quot;tit&quot;:&quot;Lichess FMLpK · difficoltà 680&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2b5/b7/p3p3/1p1pP1k1/1P1P2Pp/P3K2B/4N3/8 w - -&quot;,&quot;prima&quot;:&quot;e2f4&quot;,&quot;linea&quot;:[&quot;a7d4&quot;,&quot;e3d4&quot;,&quot;g5f4&quot;,&quot;g4g5&quot;,&quot;f4g5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere attira il re in d4. Il cavallo in f4 resta senza difensore.&quot;,&quot;id&quot;:&quot;li-q9AMv&quot;,&quot;tit&quot;:&quot;Lichess q9AMv · difficoltà 737&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5b2/7p/1N2k1p1/p1pp4/6P1/2PK2P1/P6P/8 b - -&quot;,&quot;prima&quot;:&quot;e6e5&quot;,&quot;linea&quot;:[&quot;b6d7&quot;,&quot;e5d6&quot;,&quot;d7f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco in d7 attacca anche l’alfiere in f8.&quot;,&quot;id&quot;:&quot;li-jJ9lU&quot;,&quot;tit&quot;:&quot;Lichess jJ9lU · difficoltà 757&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5N2/8/p6P/p7/5P2/1k6/2bP4/6K1 w - -&quot;,&quot;prima&quot;:&quot;h6h7&quot;,&quot;linea&quot;:[&quot;c2h7&quot;,&quot;f8h7&quot;,&quot;a5a4&quot;,&quot;h7g5&quot;,&quot;a4a3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Dopo il cambio il cavallo è finito in un angolo, troppo lontano dal pedone a.&quot;,&quot;id&quot;:&quot;li-ERxfM&quot;,&quot;tit&quot;:&quot;Lichess ERxfM · difficoltà 885&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1p3kp1/1P1N4/2P3K1/p3bP2/8/8 b - -&quot;,&quot;prima&quot;:&quot;f6g7&quot;,&quot;linea&quot;:[&quot;d5e3&quot;,&quot;a3a2&quot;,&quot;e3c2&quot;,&quot;a2a1q&quot;,&quot;c2a1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo cattura l’alfiere e fa in tempo a tornare sulla casa di promozione.&quot;,&quot;id&quot;:&quot;li-1120T&quot;,&quot;tit&quot;:&quot;Lichess 1120T · difficoltà 887&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p1b4/7p/4k1p1/1N2pp2/8/r5PP/4R2K b - -&quot;,&quot;prima&quot;:&quot;a2b2&quot;,&quot;linea&quot;:[&quot;b4d3&quot;,&quot;e5d4&quot;,&quot;d3b2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco del cavallo attacca anche la torre in b2.&quot;,&quot;id&quot;:&quot;li-8KpEb&quot;,&quot;tit&quot;:&quot;Lichess 8KpEb · difficoltà 1065&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6b1/3k2p1/1pp1N1p1/p3KP1P/P1P5/1P6/8 w - -&quot;,&quot;prima&quot;:&quot;h4g5&quot;,&quot;linea&quot;:[&quot;g7e5&quot;,&quot;f4e5&quot;,&quot;d6e6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cambio porta a un finale di pedoni in cui il Bianco, che deve muovere, è costretto a cedere. È uno Zugzwang.&quot;,&quot;id&quot;:&quot;li-CZgHD&quot;,&quot;tit&quot;:&quot;Lichess CZgHD · difficoltà 1152&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4b3/8/4N1n1/4K2p/5Nk1/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;f4g6&quot;,&quot;linea&quot;:[&quot;e8g6&quot;,&quot;e6f4&quot;,&quot;h5h4&quot;,&quot;f4g6&quot;,&quot;h4h3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere si cambia con un cavallo. L’altro è troppo lento per fermare il pedone h.&quot;,&quot;id&quot;:&quot;li-v2uq4&quot;,&quot;tit&quot;:&quot;Lichess v2uq4 · difficoltà 1177&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1k2b3/5p1p/Pp3P2/6P1/2KN4/8/8 w - -&quot;,&quot;prima&quot;:&quot;d3b4&quot;,&quot;linea&quot;:[&quot;e7b4&quot;,&quot;c3b4&quot;,&quot;b7a6&quot;,&quot;b4a3&quot;,&quot;a6a5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cambio lascia un finale di pedoni vinto, perché il Bianco è in Zugzwang.&quot;,&quot;id&quot;:&quot;li-Dirgd&quot;,&quot;tit&quot;:&quot;Lichess Dirgd · difficoltà 1278&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p1k/R2Np2p/3pP3/1P3P2/2P1Pb2/3K2rP/8 w - -&quot;,&quot;prima&quot;:&quot;d2d3&quot;,&quot;linea&quot;:[&quot;f3e2&quot;,&quot;d3d4&quot;,&quot;e2a6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Infilata sulla diagonale. Il re si sposta e l’alfiere cattura in a6.&quot;,&quot;id&quot;:&quot;li-xfyO0&quot;,&quot;tit&quot;:&quot;Lichess xfyO0 · difficoltà 1292&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r2/pp3r1k/4R3/P2R2p1/3P4/3P1np1/1P3P2/4BK2 w - -&quot;,&quot;prima&quot;:&quot;f2g3&quot;,&quot;linea&quot;:[&quot;f3d4&quot;,&quot;f1g2&quot;,&quot;d4e6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo cattura in d4 e scopre lo scacco della torre in f8. Poi prende la torre in e6.&quot;,&quot;id&quot;:&quot;li-C7e56&quot;,&quot;tit&quot;:&quot;Lichess C7e56 · difficoltà 1453&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7R/pp5p/2n1k3/4P1B1/4P2P/4K3/7r/8 b - -&quot;,&quot;prima&quot;:&quot;e6e5&quot;,&quot;linea&quot;:[&quot;g5f4&quot;,&quot;e5f6&quot;,&quot;f4h2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Da f4 l’alfiere attacca il re e, molto più lontano, la torre in h2.&quot;,&quot;id&quot;:&quot;li-DtLfl&quot;,&quot;tit&quot;:&quot;Lichess DtLfl · difficoltà 1521&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r4/r5kp/3p2p1/4p3/4N2P/b2R2P1/R4PK1/8 b - -&quot;,&quot;prima&quot;:&quot;a3c5&quot;,&quot;linea&quot;:[&quot;e4c5&quot;,&quot;a7a2&quot;,&quot;c5e6&quot;,&quot;g7g8&quot;,&quot;e6d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo cattura l’alfiere. Se il Nero prende la torre, lo scacco in e6 guadagna l’altra.&quot;,&quot;id&quot;:&quot;li-7jc2x&quot;,&quot;tit&quot;:&quot;Lichess 7jc2x · difficoltà 1530&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p7/2pk4/1pp2p1b/2P2P1p/1P1PK2P/P3N3/8 w - -&quot;,&quot;prima&quot;:&quot;d3d4&quot;,&quot;linea&quot;:[&quot;h5e2&quot;,&quot;d4c5&quot;,&quot;d6c5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il Nero cambia l’alfiere con il cavallo prima di riprendere in c5, e ottiene un finale favorevole.&quot;,&quot;id&quot;:&quot;li-V9oGA&quot;,&quot;tit&quot;:&quot;Lichess V9oGA · difficoltà 1824&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Guarda di che colore sono le case importanti e quale pezzo le può controllare.&quot;},&quot;id&quot;:&quot;sc20-58&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
