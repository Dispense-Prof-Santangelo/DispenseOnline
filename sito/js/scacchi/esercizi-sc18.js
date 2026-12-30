/* SCACCHI, CAPITOLO 18 — testi originali. File generato da SCACCHI/generatori/cap18.py: non modificare a mano. */
LIBRO.capitoli.sc18.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "Il cavallo in c6 e l’alfiere in g5.",
     "tito": "Chi sorveglia d8?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/3P2pp/2n5/6b1/5q2/8/r7/3R2K1 w - -&quot;,&quot;sol&quot;:[&quot;c6&quot;,&quot;g5&quot;],&quot;si&quot;:&quot;Due difensori. Per promuovere bisogna occuparsi di tutti e due.&quot;,&quot;aiuto&quot;:&quot;Controlla un pezzo alla volta e segui le sue linee fino a d8.&quot;,&quot;id&quot;:&quot;sc18-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo raggiunge d8 con un salto e l’alfiere lo vede lungo la diagonale h4-d8. La donna in f4 e la torre in a2 non arrivano a d8.",
     "t": "Il pedone in d7 vuole promuovere. Tocca le case di tutti i pezzi neri che controllano d8."
    },
    {
     "l": 1,
     "s": "64.&nbsp;h6 Rxd3 65.&nbsp;h7 Rc2 66.&nbsp;h8=D",
     "tito": "L’alfiere non conta più",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/6K1/7P/3p1k2/3B4/1b6/8 b - -&quot;,&quot;prima&quot;:&quot;f4e3&quot;,&quot;linea&quot;:[&quot;h5h6&quot;,&quot;e3d3&quot;,&quot;h6h7&quot;,&quot;d3c2&quot;,&quot;h7h8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone vale più dell’alfiere, perché nessuno può fermarlo.&quot;,&quot;altro&quot;:&quot;Conta le mosse che servono al pedone h.&quot;,&quot;id&quot;:&quot;sc18-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero attacca l’alfiere, ma il Bianco non perde tempo a salvarlo. Dopo aver catturato, il re nero è troppo lontano dal pedone, e il suo alfiere in b2 ha la diagonale chiusa dal proprio pedone in d4.",
     "t": "Il re nero attacca il tuo alfiere. Trova il modo più semplice di vincere.",
     "tag": "Lichess 1ZBB9"
    },
    {
     "l": 1,
     "s": "Cxc8",
     "tito": "Perché non subito?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/2P1kppp/1n6/8/8/6P1/P3BPKP/8 w - -&quot;,&quot;prima&quot;:&quot;c7c8q&quot;,&quot;sol&quot;:[&quot;b6c8&quot;],&quot;si&quot;:&quot;La donna è sparita e nessuno riprende. Con l’alfiere già in g4 il Nero avrebbe perso il cavallo.&quot;,&quot;altro&quot;:&quot;Quale pezzo nero controlla la casa di promozione?&quot;,&quot;id&quot;:&quot;sc18-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo cattura la nuova donna senza perdere nulla, perché nessun pezzo bianco può riprendere in c8. Prima bisognava portare l’alfiere sulla diagonale di quella casa.",
     "t": "Torniamo alla prima posizione del paragrafo. Questa volta il Bianco ha fretta e promuove subito. Trova la risposta del Nero."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pezzo avversario sulla casa di promozione ferma il pedone.&quot;,1,&quot;Il pedone non cattura in avanti, quindi resta bloccato.&quot;],[&quot;Se la nuova donna viene subito catturata, la combinazione è sempre sbagliata.&quot;,0,&quot;Può essere riuscita, se l’avversario ha dovuto dare un pezzo per il pedone.&quot;],[&quot;Un pedone in settima può promuovere anche catturando su una colonna vicina.&quot;,1,&quot;Così le case di promozione possibili diventano tre.&quot;],[&quot;Le combinazioni di promozione esistono solo nel finale.&quot;,0,&quot;Possono presentarsi anche nel mediogioco e in apertura.&quot;]],&quot;id&quot;:&quot;sc18-4&quot;}\"></div>",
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
     "s": "35.&nbsp;Tb8+ Txb8 36.&nbsp;axb8=D#",
     "tito": "La torre e il pedone a",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r6k/P5pp/8/2p2p2/8/5r2/4nP1P/1R5K b - -&quot;,&quot;prima&quot;:&quot;f3f2&quot;,&quot;linea&quot;:[&quot;b1b8&quot;,&quot;a8b8&quot;,&quot;a7b8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Torre protetta dal pedone, cattura obbligata, promozione con matto.&quot;,&quot;altro&quot;:&quot;Il pedone in a7 protegge b8.&quot;,&quot;id&quot;:&quot;sc18-5&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre entra in b8 con scacco, protetta dal pedone a7. La torre nera deve catturare e il pedone riprende promuovendo. È matto perché i pedoni g7 e h7 chiudono il re.",
     "t": "Il Nero ha appena catturato in f2. Dai matto in due mosse.",
     "tag": "Lichess y319P"
    },
    {
     "l": 1,
     "s": "43.&nbsp;Ta8+ Rg7 44.&nbsp;b8=D Dxb8+ 45.&nbsp;Txb8",
     "tito": "Prima lo scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/1P3p1p/R7/8/6p1/3p4/3q2PK/8 b - -&quot;,&quot;prima&quot;:&quot;d2b2&quot;,&quot;linea&quot;:[&quot;a6a8&quot;,&quot;g8g7&quot;,&quot;b7b8q&quot;,&quot;b2b8&quot;,&quot;a8b8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre arriva in a8 con scacco e protegge la casa di promozione.&quot;,&quot;altro&quot;:&quot;Porta la torre sull’ottava traversa.&quot;,&quot;id&quot;:&quot;sc18-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Se il pedone promuove subito, la donna nera cattura in b8. Lo scacco in a8 porta la torre a proteggere b8, e il Nero deve usare la mossa per spostare il re. Poi, se la donna nera cattura quella appena nata, la torre la riprende.",
     "t": "La donna nera controlla b8. Trova il modo di vincere.",
     "tag": "Lichess KVwYY"
    },
    {
     "l": 2,
     "s": "Txa8",
     "tito": "La torre nera ha tre strade",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rR6/2P2pkp/6p1/p3n3/8/8/5PPP/6K1 b - - 1 1&quot;,&quot;prima&quot;:&quot;e5d7&quot;,&quot;sol&quot;:[&quot;b8a8&quot;],&quot;si&quot;:&quot;Dopo &lt;b&gt;1.&amp;nbsp;Tb8 Cd7 2.&amp;nbsp;Txa8&lt;/b&gt; il Bianco ha vinto una torre e minaccia ancora di promuovere.&quot;,&quot;no&quot;:{&quot;c7c8q&quot;:&quot;La torre nera cattura in b8 e il vantaggio sparisce.&quot;},&quot;altro&quot;:&quot;Guarda quale pezzo nero è attaccato dalla torre in b8.&quot;,&quot;id&quot;:&quot;sc18-7&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in b8 attacca quella in a8. Il cavallo in d7 attacca b8 e lascia che il pedone sia fermato solo per poco, ma non salva la torre.",
     "t": "Il Bianco ha giocato Tb8. Il Nero non cattura e non scappa, ma attacca la torre con il cavallo. Trova la mossa migliore."
    },
    {
     "l": 2,
     "s": "39…&nbsp;Tc1+ 40.&nbsp;Rh2 d1=D 41.&nbsp;Da3+ Rb8",
     "tito": "Il Nero in prima traversa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;k1r5/1p6/6p1/7p/4Q3/4P2P/3p1PP1/6K1 w - -&quot;,&quot;prima&quot;:&quot;e4d3&quot;,&quot;linea&quot;:[&quot;c8c1&quot;,&quot;g1h2&quot;,&quot;d2d1q&quot;,&quot;d3a3&quot;,&quot;a8b8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre dà scacco e poi protegge la nuova donna.&quot;,&quot;altro&quot;:&quot;Per il Nero la casa di promozione è d1. Quale casa accanto è protetta dal pedone?&quot;,&quot;id&quot;:&quot;sc18-8&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre entra in c1 con scacco, protetta dal pedone d2. Il re si sposta e il pedone promuove in d1, dove la nuova donna è protetta dalla torre.",
     "t": "La donna bianca attacca il pedone in d2. Trova la mossa migliore.",
     "tag": "Lichess rPUPE"
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 1,
     "s": "30.&nbsp;Tf8+ Txf8 31.&nbsp;Txf8+ Rxf8 32.&nbsp;d8=D+",
     "tito": "Due torri in fila",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/pp1P2pp/2p5/3n4/8/2P2R1P/PP2r1P1/5RK1 b - -&quot;,&quot;prima&quot;:&quot;a8d8&quot;,&quot;linea&quot;:[&quot;f3f8&quot;,&quot;d8f8&quot;,&quot;f1f8&quot;,&quot;g8f8&quot;,&quot;d7d8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Due torri sacrificate, una torre catturata e una donna nuova.&quot;,&quot;altro&quot;:&quot;Tutte le mosse del Bianco devono essere scacchi.&quot;,&quot;id&quot;:&quot;sc18-9&quot;}\"></div>",
     "nr": 1,
     "sv": "La prima torre si sacrifica in f8 e attira la torre nera, la seconda attira il re. A quel punto d8 non è più difesa e il pedone promuove con scacco.",
     "t": "Il pedone in d7 è bloccato dalla torre in d8. Apri la strada.",
     "tag": "Lichess Fn1n1"
    },
    {
     "l": 2,
     "s": "1.&nbsp;b7+ Rb8 2.&nbsp;c7+ Rxc7 3.&nbsp;b8=D+",
     "tito": "Quale pedone per primo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k5/8/1PP3p1/P3p2p/4p3/8/3rqrPP/1R4RK w - -&quot;,&quot;linea&quot;:[&quot;b6b7&quot;,&quot;c8b8&quot;,&quot;c6c7&quot;,&quot;b8c7&quot;,&quot;b7b8q&quot;],&quot;no&quot;:{&quot;c6c7&quot;:&quot;Senza scacco il Nero ha il tempo di reagire.&quot;},&quot;si&quot;:&quot;Prima lo scacco che lascia una sola risposta, poi il sacrificio del secondo pedone.&quot;,&quot;id&quot;:&quot;sc18-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in b7 obbliga il re ad andare in b8. Il secondo pedone dà scacco in c7 e attira il re, che lascia libera la casa b8. Se si comincia da c7 il re non è sotto scacco e il Nero ha il tempo di reagire.",
     "t": "Il Bianco ha due pedoni in sesta traversa. Scegli l’ordine giusto e promuovi.",
     "tag": "Lichess zqae7"
    },
    {
     "l": 2,
     "s": "45.&nbsp;Tg8+ Rxg8 46.&nbsp;d8=D+ Rg7 47.&nbsp;Dd4+",
     "tito": "Il re attirato in g8",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3R4/3P1pkp/6p1/2n5/6P1/p6P/1r3PK1/8 b - -&quot;,&quot;prima&quot;:&quot;a3a2&quot;,&quot;linea&quot;:[&quot;d8g8&quot;,&quot;g7g8&quot;,&quot;d7d8q&quot;,&quot;g8g7&quot;,&quot;d8d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Due scacchi di fila, e il Nero non ha mai il tempo di promuovere il suo pedone.&quot;,&quot;altro&quot;:&quot;Sposta la torre con scacco.&quot;,&quot;id&quot;:&quot;sc18-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone d7 è bloccato dalla sua stessa torre. Lo scacco in g8 la toglie di mezzo e attira il re sull’ottava traversa, così la promozione avviene con scacco. Poi un doppio attacco in d4 raccoglie altro materiale.",
     "t": "Il pedone d7 ha davanti la propria torre. Liberagli la strada senza perdere tempo.",
     "tag": "Lichess aLNwb"
    },
    {
     "l": 3,
     "s": "43.&nbsp;Tf8+ Rd7 44.&nbsp;Td8+ Txd8 45.&nbsp;exd8=D+",
     "tito": "Scacco, scacco, promozione",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r5/4Pk1p/8/6Bp/2r5/1p1K2P1/2p5/5R2 b - -&quot;,&quot;prima&quot;:&quot;f7e8&quot;,&quot;linea&quot;:[&quot;f1f8&quot;,&quot;e8d7&quot;,&quot;f8d8&quot;,&quot;c8d8&quot;,&quot;e7d8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Ogni mossa era uno scacco, quindi il Nero non ha potuto usare il suo pedone in c2.&quot;,&quot;altro&quot;:&quot;Comincia con lo scacco in f8.&quot;,&quot;id&quot;:&quot;sc18-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Il primo scacco porta il re in d7. Il secondo si gioca nella casa protetta dal pedone, così il Nero deve catturare con la torre e il pedone riprende promuovendo con scacco.",
     "t": "Il re nero blocca il pedone. Trova la sequenza forzata.",
     "tag": "Lichess 1E5ON"
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "47.&nbsp;Cb4+ Cxb4 48.&nbsp;b8=D",
     "tito": "Un cavallo in regalo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1P6/2n2p2/2pk2pp/3p3P/3N1KP1/5P2/8 b - -&quot;,&quot;prima&quot;:&quot;c5c4&quot;,&quot;linea&quot;:[&quot;d3b4&quot;,&quot;c6b4&quot;,&quot;b7b8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un cavallo in cambio di una donna.&quot;,&quot;altro&quot;:&quot;Cerca uno scacco che obblighi il cavallo a spostarsi.&quot;,&quot;id&quot;:&quot;sc18-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo nero in c6 controlla b8. Lo scacco in b4 lo costringe a catturare, e da b4 il cavallo non vede più la casa di promozione.",
     "t": "Da una partita fra grandi maestri. Devia il cavallo che controlla b8.",
     "tag": "Lichess 8OO7E"
    },
    {
     "l": 2,
     "s": "49.&nbsp;Ac4 Axc4 50.&nbsp;a8=D",
     "tito": "Alfiere contro alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/P7/1B2k3/1B1b3p/4p1p1/2P1K1b1/8/8 b - -&quot;,&quot;prima&quot;:&quot;g3e5&quot;,&quot;linea&quot;:[&quot;b5c4&quot;,&quot;d5c4&quot;,&quot;a7a8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Come la torre dell’esempio, l’alfiere si offre sulla linea che porta al re.&quot;,&quot;altro&quot;:&quot;Un alfiere può inchiodarne un altro.&quot;,&quot;id&quot;:&quot;sc18-14&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere nero in d5 controlla a8 lungo la diagonale. L’alfiere bianco lo inchioda al re da c4. Se il Nero cattura, lascia la diagonale e il pedone promuove.",
     "t": "Il Nero controlla a8 con l’alfiere in d5. Togliglielo.",
     "tag": "Lichess JQZzG"
    },
    {
     "l": 2,
     "s": "41…&nbsp;Tb3 42.&nbsp;Txb3 d1=D+",
     "tito": "La torre incollata al re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4k3/8/4p3/7P/5P2/3R1K2/1r1p2P1/8 w - -&quot;,&quot;prima&quot;:&quot;g2g4&quot;,&quot;linea&quot;:[&quot;b2b3&quot;,&quot;d3b3&quot;,&quot;d2d1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Inchiodatura e deviazione con una sola mossa.&quot;,&quot;altro&quot;:&quot;La torre bianca e il re stanno sulla stessa traversa.&quot;,&quot;id&quot;:&quot;sc18-15&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in b3 inchioda quella bianca in d3 al re in f3. Se il Bianco cattura in b3, la torre lascia la colonna d e il pedone promuove con scacco.",
     "t": "La torre bianca tiene d’occhio il pedone in d2. Che cosa puoi fare?",
     "tag": "Lichess It1w3"
    },
    {
     "l": 2,
     "s": "53…&nbsp;Txf2+ 54.&nbsp;Rxf2 d1=D",
     "tito": "Il re e la torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p1p/5k2/b6p/P1R5/4P2P/3pKPr1/1R6 w - -&quot;,&quot;prima&quot;:&quot;b1b5&quot;,&quot;linea&quot;:[&quot;g2f2&quot;,&quot;e2f2&quot;,&quot;d2d1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re ha lasciato d1 e il pedone è passato.&quot;,&quot;altro&quot;:&quot;Solo uno scacco può obbligare il re a spostarsi.&quot;,&quot;id&quot;:&quot;sc18-16&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si sacrifica in f2 con scacco. Il re, che sorvegliava d1, deve catturare e il pedone promuove.",
     "t": "Il difensore del Bianco è il re. Allontanalo.",
     "tag": "Lichess R1Bny"
    },
    {
     "l": 3,
     "s": "39.&nbsp;e7 Te5 40.&nbsp;Td5 Txd5 41.&nbsp;e8=D+",
     "tito": "Una torre sulla strada",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6p1/3RP3/2r4k/4p2P/3p2K1/8/8 b - -&quot;,&quot;prima&quot;:&quot;e4e3&quot;,&quot;linea&quot;:[&quot;e6e7&quot;,&quot;c5e5&quot;,&quot;d6d5&quot;,&quot;e5d5&quot;,&quot;e7e8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre nera non poteva restare in e5 né lasciare la quinta traversa.&quot;,&quot;altro&quot;:&quot;Dopo la risposta del Nero guarda la quinta traversa.&quot;,&quot;id&quot;:&quot;sc18-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ferma il pedone portando la torre dietro di lui, in e5. La torre bianca la inchioda al re da d5. Se il Nero cattura, la colonna e resta libera.",
     "t": "Spingi il pedone e rispondi alla difesa del Nero.",
     "tag": "Lichess HHuxk"
    },
    {
     "l": 3,
     "s": "52…&nbsp;Txd5+ 53.&nbsp;Rf6 a2 54.&nbsp;Ta6 Td6+ 55.&nbsp;Txd6 a1=D+",
     "tito": "Due deviazioni di fila",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/4R3/1r1r1K1k/5P1p/p3P1pP/3R2P1/8 w - -&quot;,&quot;prima&quot;:&quot;d2d5&quot;,&quot;linea&quot;:[&quot;b5d5&quot;,&quot;f5f6&quot;,&quot;a3a2&quot;,&quot;e6a6&quot;,&quot;d5d6&quot;,&quot;a6d6&quot;,&quot;a2a1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre bianca aveva un solo compito e non ha potuto svolgerlo.&quot;,&quot;altro&quot;:&quot;Quando la torre bianca controlla la colonna a, attirala altrove con uno scacco.&quot;,&quot;id&quot;:&quot;sc18-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo il cambio in d5 il pedone a corre. La torre bianca si mette in a6 per fermarlo, ma lo scacco in d6 la porta via, e il pedone promuove con scacco al re in f6.",
     "t": "Il Bianco ha appena catturato una torre. Riprendila, poi pensa al pedone in a3.",
     "tag": "Lichess Z3N3v"
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 1,
     "s": "1.&nbsp;Dxc8+ Cxc8 2.&nbsp;d7",
     "tito": "Un prezzo da pagare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3k1/pp3pp1/1n1P3p/4p3/6Q1/6P1/1q3PBP/5RK1 w - -&quot;,&quot;linea&quot;:[&quot;g4c8&quot;,&quot;b6c8&quot;,&quot;d6d7&quot;],&quot;si&quot;:&quot;Il pedone ha due case per promuovere, d8 e c8.&quot;,&quot;altro&quot;:&quot;La donna può catturare in c8.&quot;,&quot;id&quot;:&quot;sc18-19&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in c8 è l’unico pezzo che controlla d8. Il Bianco la elimina con la donna. Dopo la ripresa il pedone in d7 minaccia sia d8=D+ sia dxc8=D+, e il Nero non può parare tutte e due le minacce.",
     "t": "La torre in c8 sorveglia d8. Eliminala, poi avanza."
    },
    {
     "l": 2,
     "s": "26.&nbsp;dxc6 Txd2 27.&nbsp;c7 h5 28.&nbsp;c8=D+",
     "tito": "La donna può aspettare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/1p2qppp/p1b1p3/3P4/8/1P2N3/P2Q1PPP/2R3K1 b - -&quot;,&quot;prima&quot;:&quot;f8d8&quot;,&quot;linea&quot;:[&quot;d5c6&quot;,&quot;d8d2&quot;,&quot;c6c7&quot;,&quot;h7h5&quot;,&quot;c7c8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Una donna persa, una donna nuova e un alfiere guadagnato.&quot;,&quot;altro&quot;:&quot;Che cosa succede se il pedone cattura e la donna viene presa?&quot;,&quot;id&quot;:&quot;sc18-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco lascia la donna in presa. Il pedone cattura l’alfiere in c6 e poi arriva in c7, dove nessuno può più fermarlo, perché la torre nera è scesa in d2 e la torre bianca in c1 lo sostiene.",
     "t": "La torre nera in d8 guarda la tua donna attraverso il pedone in d5. Trova la mossa più forte.",
     "tag": "Lichess 5YtsK"
    },
    {
     "l": 2,
     "s": "68.&nbsp;Txe5 fxe5 69.&nbsp;f6 e4 70.&nbsp;f7 e3 71.&nbsp;f8=D",
     "tito": "Il finale di pedoni vinto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/5p2/R3bPp1/4k1Kp/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;e4d3&quot;,&quot;linea&quot;:[&quot;a5e5&quot;,&quot;f6e5&quot;,&quot;f5f6&quot;,&quot;e5e4&quot;,&quot;f6f7&quot;,&quot;e4e3&quot;,&quot;f7f8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il Bianco promuove per primo.&quot;,&quot;altro&quot;:&quot;Conta le mosse dei due pedoni dopo la cattura in e5.&quot;,&quot;id&quot;:&quot;sc18-21&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si dà per l’alfiere, che era l’unico pezzo capace di fermare il pedone. Il pedone nero corre anche lui, ma arriva dopo.",
     "t": "Il pedone in f5 è bloccato da quello in f6, sostenuto dall’alfiere. Trova il modo di vincere.",
     "tag": "Lichess kigK0"
    },
    {
     "l": 1,
     "s": "1.&nbsp;g6 Rd6 2.&nbsp;g7 Re7 3.&nbsp;g8=D",
     "tito": "Contare prima di sacrificare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/6P1/1k6/8/8/K7 b - -&quot;,&quot;prima&quot;:&quot;b4c5&quot;,&quot;linea&quot;:[&quot;g5g6&quot;,&quot;c5d6&quot;,&quot;g6g7&quot;,&quot;d6e7&quot;,&quot;g7g8q&quot;],&quot;no&quot;:{&quot;a1b1&quot;:&quot;Il re bianco è troppo lontano, e così il re nero entra nel quadrato del pedone.&quot;,&quot;a1b2&quot;:&quot;Il re bianco è troppo lontano, e così il re nero entra nel quadrato del pedone.&quot;,&quot;a1a2&quot;:&quot;Il re bianco è troppo lontano, e così il re nero entra nel quadrato del pedone.&quot;},&quot;si&quot;:&quot;Il re nero non è mai entrato nel quadrato.&quot;,&quot;id&quot;:&quot;sc18-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa g5 il pedone arriva in g8 in tre mosse. Il suo quadrato va dalla traversa 5 alla traversa 8 e dalla colonna d alla colonna g. Il re nero, partito da b4, arriva in c5 e resta fuori. Con la regola del capitolo 7 lo si sa prima ancora di sacrificare.",
     "t": "Dopo un sacrificio si arriva a questa posizione. Il re nero prova a inseguire il pedone. Dimostra che non lo raggiunge."
    },
    {
     "l": 3,
     "s": "54…&nbsp;Txe3 55.&nbsp;Txe3 d2 56.&nbsp;Txe4 d1=D",
     "tito": "La torre per l’alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/p5kp/1p6/2p1p1p1/P2pBrP1/1P4K1/1B2R3 w - -&quot;,&quot;prima&quot;:&quot;b1a2&quot;,&quot;linea&quot;:[&quot;f3e3&quot;,&quot;e1e3&quot;,&quot;d3d2&quot;,&quot;e3e4&quot;,&quot;d2d1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre bianca è stata attirata in e3, e il pedone passa.&quot;,&quot;altro&quot;:&quot;Chi controlla d2?&quot;,&quot;id&quot;:&quot;sc18-23&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura l’alfiere, che era il pezzo capace di fermare il pedone d. Dopo la ripresa la torre bianca non fa più in tempo a tornare in prima traversa.",
     "t": "Il pedone in d3 è molto avanzato. Elimina il pezzo che lo tiene fermo.",
     "tag": "Lichess lP6q5"
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "b8=D",
     "tito": "Perché la torre non vede più b8?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3Rr1k1/1P3npp/5p2/B7/p7/8/5PPP/6K1 b - - 1 1&quot;,&quot;prima&quot;:&quot;f7d8&quot;,&quot;sol&quot;:[&quot;b7b8q&quot;],&quot;si&quot;:&quot;La torre in e8 non arriva più in b8, perché il cavallo le chiude la traversa.&quot;,&quot;no&quot;:{&quot;a5d8&quot;:&quot;La torre riprende in d8, torna a vedere b8 e ferma il pedone.&quot;,&quot;b7b8r&quot;:&quot;La casa è giusta, ma la donna vale di più.&quot;},&quot;altro&quot;:&quot;Segui l’ottava traversa dalla torre nera verso sinistra. Fin dove arriva?&quot;,&quot;id&quot;:&quot;sc18-24&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in e8 controllava b8 passando per d8 e c8. Il cavallo, catturando, si è messo sulla linea. È un’ostruzione, e il Nero se l’è procurata da solo.",
     "t": "Il cavallo nero ha appena catturato la tua torre in d8. Trova la mossa che vince."
    },
    {
     "l": 1,
     "s": "33…&nbsp;e2+ 34.&nbsp;Rh1 e1=D#",
     "tito": "Un pedone, due compiti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/4R3/4p2p/2p5/2Pb4/P3pP2/2q1Q1PP/6K1 w - -&quot;,&quot;prima&quot;:&quot;e2c2&quot;,&quot;linea&quot;:[&quot;e3e2&quot;,&quot;g1h1&quot;,&quot;e2e1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna persa non conta, perché arriva prima il matto.&quot;,&quot;altro&quot;:&quot;L’alfiere in d4 guarda g1 attraverso il pedone.&quot;,&quot;id&quot;:&quot;sc18-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone avanza in e2 e scopre lo scacco dell’alfiere in d4. Il re va in h1 e la promozione in e1 è matto.",
     "t": "Il Bianco ha appena catturato la tua donna. Non serve riprenderla.",
     "tag": "Lichess 8W7dn"
    },
    {
     "l": 2,
     "s": "12.&nbsp;c7+ axb5 13.&nbsp;c8=D#",
     "tito": "Una trappola in apertura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4kbnr/1p2pppp/p1P5/1B5q/6b1/5N2/PP3PPP/R1BNK2R b KQk -&quot;,&quot;prima&quot;:&quot;g4f3&quot;,&quot;linea&quot;:[&quot;c6c7&quot;,&quot;a6b5&quot;,&quot;c7c8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Una promozione con matto quando quasi tutti i pezzi neri sono ancora sulla casa di partenza.&quot;,&quot;altro&quot;:&quot;Quale pezzo bianco sta dietro il pedone in c6?&quot;,&quot;id&quot;:&quot;sc18-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone avanza in c7 e scopre lo scacco dell’alfiere in b5. Il Nero cattura l’alfiere e la promozione in c8 è matto, perché il re è chiuso dai suoi stessi pezzi.",
     "t": "Siamo solo alla mossa 12 di una difesa Siciliana. Il Nero ha catturato in f3. Come rispondi?",
     "tag": "Lichess RJBAy"
    },
    {
     "l": 3,
     "s": "39…&nbsp;dxc2 40.&nbsp;Txd5 Txe3 41.&nbsp;fxe3 c1=D+",
     "tito": "Una scoperta senza scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6pk/7p/3q4/P3p2P/1r1pB1P1/Q1p2P2/3R2K1 w - -&quot;,&quot;prima&quot;:&quot;a2c2&quot;,&quot;linea&quot;:[&quot;d3c2&quot;,&quot;d1d5&quot;,&quot;b3e3&quot;,&quot;f2e3&quot;,&quot;c2c1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Scoperta, eliminazione del difensore e promozione in tre mosse.&quot;,&quot;altro&quot;:&quot;Dopo la prima cattura, chiediti quale pezzo bianco controlla c1.&quot;,&quot;id&quot;:&quot;sc18-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone cattura la donna in c2 e intanto apre la colonna d, su cui la donna nera guarda la torre in d1. Il Bianco prende la donna, e il Nero elimina l’alfiere che controllava c1. Poi promuove con scacco.",
     "t": "La donna bianca ha appena catturato in c2. Trova la risposta e il seguito.",
     "tag": "Lichess 4lOTK"
    },
    {
     "l": 3,
     "s": "21…&nbsp;e2+ 22.&nbsp;Tf2 Dd1+ 23.&nbsp;Txd1 exd1=D+",
     "tito": "Il re non ha tregua",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2r1k/ppp2Bp1/6QN/8/3q4/4pP1P/PP4P1/2R1K2R w K -&quot;,&quot;prima&quot;:&quot;e1g1&quot;,&quot;linea&quot;:[&quot;e3e2&quot;,&quot;f1f2&quot;,&quot;d4d1&quot;,&quot;c1d1&quot;,&quot;e2d1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone ha dato una scoperta e poi ha catturato promuovendo.&quot;,&quot;altro&quot;:&quot;La donna in d4 e il re in g1 sono sulla stessa diagonale.&quot;,&quot;id&quot;:&quot;sc18-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in e2 scopre lo scacco della donna in d4. La torre si interpone in f2 e il Nero sacrifica la donna in d1 per eliminare i difensori della prima traversa. Il pedone riprende e promuove con scacco.",
     "t": "Il Bianco ha appena arroccato. Fa’ avanzare il pedone nel modo giusto.",
     "tag": "Lichess vecxd"
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 1,
     "s": "Th1, Th3, Teh1",
     "tito": "Che cosa voleva il Bianco?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;r3r1k1/ppqn1ppp/2pb4/3p4/3P4/3BBP2/PPP2PK1/2Q1RR2 w - - 2 17&quot;,&quot;mosse&quot;:[&quot;f1h1&quot;,&quot;d7f8&quot;,&quot;h1h3&quot;,&quot;g7g6&quot;,&quot;e1h1&quot;],&quot;note&quot;:{&quot;1&quot;:&quot;La colonna h non ha più il pedone bianco.&quot;,&quot;3&quot;:&quot;La prima torre fa posto alla seconda.&quot;},&quot;si&quot;:&quot;Due torri sulla colonna h, verso il re nero. Questo è il compenso per il pedone.&quot;,&quot;id&quot;:&quot;sc18-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Blackburne ha lasciato un pedone, ma dopo i cambi in f3 e in g3 le colonne g e h sono libere dai pedoni bianchi. Le torri si raddoppiano contro h7. È un sacrificio di pedone per l’iniziativa.",
     "t": "Blackburne lasciò che il Nero guadagnasse un pedone. Per vedere che cosa ottenne in cambio, gioca per tutti e due Th1 Cf8 Th3 g6 Teh1."
    },
    {
     "l": 2,
     "s": "26.&nbsp;Dxf4",
     "tito": "La mossa di Blackburne",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4r1k1/p1qr1p2/2pb1Bp1/1p5p/3P1n1R/1B3P2/PP3PK1/2Q4R w - - 4 26&quot;,&quot;sol&quot;:[&quot;c1f4&quot;],&quot;no&quot;:{&quot;h4f4&quot;:&quot;Così una torre lascia la colonna h, e l’attacco perde forza.&quot;},&quot;si&quot;:&quot;La donna serve meno delle due torri sulla colonna h.&quot;,&quot;altro&quot;:&quot;Il re può spostarsi, ma il Nero avrebbe il tempo di difendersi.&quot;,&quot;id&quot;:&quot;sc18-30&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco e il Bianco può semplicemente catturarlo con la donna. Se il Nero riprende, le torri sfondano sulla colonna h. Se non riprende, il Bianco ha un pezzo in più. La cattura con la torre, 26. Txf4, permette al Nero di resistere.",
     "t": "Il cavallo nero dà scacco in f4. Trova la risposta di Blackburne."
    },
    {
     "l": 2,
     "s": "27.&nbsp;Txh5 gxh5 28.&nbsp;Txh5",
     "tito": "Sfondare in h5",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/p1qr1p2/2p2Bp1/1p5p/3P1b1R/1B3P2/PP3PK1/7R w - - 0 27&quot;,&quot;linea&quot;:[&quot;h4h5&quot;,&quot;g6h5&quot;,&quot;h1h5&quot;],&quot;si&quot;:&quot;Il matto in h8 si può solo ritardare.&quot;,&quot;altro&quot;:&quot;Le torri devono arrivare in h8.&quot;,&quot;id&quot;:&quot;sc18-31&quot;}\"></div>",
     "nr": 1,
     "sv": "La prima torre elimina il pedone h5, la seconda riprende e minaccia matto in h8. L’alfiere in f6 controlla g7 e protegge la torre che arriverà in h8.",
     "t": "Il Nero ha catturato la donna. Completa la combinazione."
    },
    {
     "l": 2,
     "s": "Th8#",
     "tito": "Una fuga impossibile",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4r1k1/p1qr1p2/2p2B2/1p5R/3P1b2/1B3P2/PP3PK1/8 b - - 0 28&quot;,&quot;prima&quot;:&quot;g8f8&quot;,&quot;sol&quot;:[&quot;h5h8&quot;],&quot;si&quot;:&quot;Per questo il Nero smise di giocare.&quot;,&quot;altro&quot;:&quot;C’è un matto in una mossa.&quot;,&quot;id&quot;:&quot;sc18-32&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in f6 protegge la torre in h8 e controlla g7 ed e7. Il re non ha case.",
     "t": "Schwarz abbandonò. Se avesse provato a fuggire con il re in f8, come avrebbe vinto subito il Bianco?"
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 1,
     "s": "1… Tc2+",
     "tito": "La torre salvatrice",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;k7/2Q5/6p1/6P1/8/2K5/3r4/8 b - -&quot;,&quot;sol&quot;:[&quot;d2c2&quot;],&quot;si&quot;:&quot;Il Bianco può scegliere solo fra lo stallo e la perdita della donna.&quot;,&quot;altro&quot;:&quot;Il re nero non ha mosse. Quale pezzo ti impedisce di essere in stallo?&quot;,&quot;id&quot;:&quot;sc18-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero in a8 non ha case e il pedone g6 è bloccato. La torre si offre in c2 con uno scacco che attacca anche la donna in c7. Se il re cattura è stallo, se si allontana il Nero prende la donna.",
     "t": "Tocca al Nero, che ha una torre contro la donna. Salva la partita."
    },
    {
     "l": 2,
     "s": "1… Dc5+",
     "tito": "Offrire la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;k1K5/q7/8/1Q6/4p3/4P3/8/8 b - -&quot;,&quot;sol&quot;:[&quot;a7c5&quot;],&quot;si&quot;:&quot;Dopo Dxc5 è stallo.&quot;,&quot;altro&quot;:&quot;Serve uno scacco che attacchi anche la donna bianca.&quot;,&quot;id&quot;:&quot;sc18-34&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco in c5 e la donna bianca deve catturarla, oppure il Nero prende in b5. Dopo la cattura il re in a8 non ha case e il pedone e4 è bloccato.",
     "t": "Tocca al Nero, che rischia il matto. Trova l’unica mossa che pareggia."
    },
    {
     "l": 2,
     "s": "g6, g7, h5, h7",
     "tito": "Le case proibite",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2K3Q1/8/7k/6p1/6P1/8/8/8 b - - 0 2&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g6&quot;,&quot;g7&quot;,&quot;h5&quot;,&quot;h7&quot;],&quot;si&quot;:&quot;Quattro case tolte da due soli pezzi, la donna e il pedone.&quot;,&quot;aiuto&quot;:&quot;Il re in h6 ha intorno cinque case. Una è occupata.&quot;,&quot;id&quot;:&quot;sc18-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la cattura la donna in g8 controlla g6, g7 e h7. Il pedone in g4 controlla h5. La casa g5 è occupata da un pedone nero, che è bloccato.",
     "t": "Il Nero ha appena sacrificato la torre ed è in stallo. Tocca tutte le case vuote vicino al suo re che il Bianco gli ha tolto."
    },
    {
     "l": 2,
     "s": "1… Tg6+",
     "tito": "Scacco all’altezza giusta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;k7/6r1/1Q3K2/4p3/4P3/8/8/8 b - -&quot;,&quot;sol&quot;:[&quot;g7g6&quot;],&quot;no&quot;:{&quot;g7f7&quot;:&quot;Se il re catturasse sarebbe stallo, ma il Bianco gioca Rxe5. La torre non attacca la donna e il Bianco vince.&quot;},&quot;si&quot;:&quot;Il Bianco non può salvare la donna senza catturare la torre.&quot;,&quot;altro&quot;:&quot;Cerca uno scacco sulla sesta traversa.&quot;,&quot;id&quot;:&quot;sc18-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero non ha case, perché la donna in b6 gli toglie a7, b7 e b8, e il pedone in e5 è bloccato. Lo scacco in g6 attacca il re e, dietro di lui, la donna. Se il re cattura è stallo.",
     "t": "Tocca al Nero. Trova la mossa che salva la partita."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Per arrivare allo stallo può essere utile farsi bloccare un pedone.&quot;,1,&quot;Un pedone che può muoversi impedisce lo stallo.&quot;],[&quot;Se il re è sotto scacco e non ha mosse legali è stallo.&quot;,0,&quot;È scaccomatto.&quot;],[&quot;Nelle combinazioni di stallo il sacrificio è più efficace se dà scacco.&quot;,1,&quot;L’avversario non può ignorarlo.&quot;],[&quot;Chi va in stallo perde mezzo punto rispetto all’avversario.&quot;,0,&quot;La partita è patta e i due giocatori ottengono lo stesso risultato.&quot;]],&quot;id&quot;:&quot;sc18-37&quot;}\"></div>",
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
     "s": "2. Tf8+ oppure 2. Te6+",
     "tito": "Tocca alla torre bianca",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4R3/8/5k2/8/p7/7p/1r6/7K b - -&quot;,&quot;prima&quot;:&quot;h3h2&quot;,&quot;sol&quot;:[&quot;e8f8&quot;,&quot;e8e6&quot;],&quot;si&quot;:&quot;La torre continuerà a dare scacco e la partita è patta.&quot;,&quot;altro&quot;:&quot;Il tuo re non ha mosse. La torre deve dare scacco, e non importa se può essere catturata.&quot;,&quot;id&quot;:&quot;sc18-38&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in h2 toglie g1 al re bianco e la torre in b2 gli toglie g2 e protegge il pedone. Il Bianco può muovere solo la torre, che non può essere catturata senza provocare lo stallo.",
     "t": "Il Nero ha appena spinto il pedone in h2, credendo di vincere. Puniscilo."
    },
    {
     "l": 2,
     "s": "1… a3",
     "tito": "Che cosa doveva giocare?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;4R3/8/5k2/8/p7/7p/1r6/7K b - -&quot;,&quot;sol&quot;:[&quot;a4a3&quot;],&quot;no&quot;:{&quot;h3h2&quot;:&quot;Il re bianco non ha più mosse. La torre comincia a dare scacco e non si può catturare senza stallo.&quot;},&quot;si&quot;:&quot;Il re bianco conserva la casa g1, e lo stallo non è più un pericolo.&quot;,&quot;altro&quot;:&quot;Scegli fra le due spinte di pedone. Conta le mosse legali del re bianco dopo ciascuna.&quot;,&quot;id&quot;:&quot;sc18-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Con 1… a3 il re bianco può ancora andare in g1, quindi non c’è pericolo di stallo e il Nero ha due pedoni che avanzano. Con 1… h2 il re bianco resta senza mosse e la torre bianca diventa impazzita.",
     "t": "La stessa posizione, una mossa prima. Il Nero può spingere il pedone a oppure il pedone h. Gioca la spinta che conserva la vittoria."
    },
    {
     "l": 1,
     "s": "a6",
     "tito": "Prima del regalo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;7k/1R6/7P/P7/8/5K2/8/4r3 w - -&quot;,&quot;sol&quot;:[&quot;a5a6&quot;],&quot;no&quot;:{&quot;h6h7&quot;:&quot;Il re nero resta senza mosse e la torre in e1 diventa impazzita. Se la catturi è stallo.&quot;},&quot;si&quot;:&quot;Il re nero conserva la casa g8, e il pedone a prosegue la corsa.&quot;,&quot;altro&quot;:&quot;Scegli fra le due spinte di pedone. Quale lascia una casa al re nero?&quot;,&quot;id&quot;:&quot;sc18-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in h6 toglie g7 al re nero, ma gli lascia g8. Finché il re può muoversi, catturare la torre non è stallo. Dopo h7, invece, la torre nera potrebbe offrirsi a ogni mossa.",
     "t": "Torniamo a prima dell’errore. Il Bianco può spingere il pedone a oppure il pedone h. Gioca la spinta che vince senza rischiare lo stallo."
    },
    {
     "l": 2,
     "s": "f7 oppure g6",
     "tito": "Riconoscere il pericolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;pezzo&quot;:&quot;wQ&quot;,&quot;fen&quot;:&quot;7k/8/8/p7/P7/8/8/K7 b - -&quot;,&quot;sol&quot;:[&quot;f7&quot;,&quot;g6&quot;],&quot;si&quot;:&quot;Il re non è sotto scacco e non può muoversi. È la situazione da evitare quando si sta vincendo.&quot;,&quot;no&quot;:{&quot;g7&quot;:&quot;Qui la donna dà scacco e il re la cattura.&quot;,&quot;h7&quot;:&quot;Qui la donna dà scacco e il re la cattura.&quot;,&quot;g8&quot;:&quot;Qui la donna dà scacco e il re la cattura.&quot;,&quot;f6&quot;:&quot;Qui la donna dà scacco, e lo stallo richiede un re non attaccato.&quot;},&quot;altro&quot;:&quot;La donna deve controllare g8, g7 e h7 insieme, senza dare scacco e senza farsi catturare.&quot;,&quot;id&quot;:&quot;sc18-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Da f7 la donna controlla g8, g7 e h7, e da g6 fa lo stesso. Il re non è sotto scacco ma non ha case, e il pedone in a5 è bloccato. Se il Nero avesse ancora una torre, sarebbe una torre impazzita.",
     "t": "Tocca al Nero, che ha il pedone bloccato. Metti la donna bianca su una casa in cui il Nero è in stallo."
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 1,
     "s": "47…&nbsp;h1=C#",
     "tito": "Matto con un pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2Q5/6pk/4p3/5p2/1P1PpP2/4P3/2R2KPp/3q4 w - -&quot;,&quot;prima&quot;:&quot;c2c1&quot;,&quot;linea&quot;:[&quot;h2h1n&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Un cavallo nell’angolo, che di solito vale poco, qui dà matto.&quot;,&quot;altro&quot;:&quot;Quale pezzo, da h1, attaccherebbe f2?&quot;,&quot;id&quot;:&quot;sc18-42&quot;}\"></div>",
     "nr": 1,
     "sv": "La promozione a donna non darebbe scacco. Il cavallo in h1 invece attacca il re in f2. La donna in d1 controlla e1, e2, f1 e g1, il pedone in e4 controlla f3 e il cavallo stesso controlla g3.",
     "t": "Il Bianco ha appena attaccato la tua donna. Dai matto in una mossa.",
     "tag": "Lichess bhYwD"
    },
    {
     "l": 2,
     "s": "6… Tc4+",
     "tito": "Perché non la donna?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/2P5/8/8/3r4/8/2K5/k7 w - - 9 6&quot;,&quot;prima&quot;:&quot;c7c8q&quot;,&quot;sol&quot;:[&quot;d4c4&quot;],&quot;si&quot;:&quot;Se la donna cattura è stallo, se il re si sposta la torre prende la donna. Con una torre in c8 il trucco non funziona, perché dopo la cattura il re avrebbe la casa a2.&quot;,&quot;altro&quot;:&quot;Cerca uno scacco che costringa la donna a catturare.&quot;,&quot;id&quot;:&quot;sc18-43&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna deve catturare la torre, altrimenti il Nero la prende. Da c4 però controlla a2, il re bianco controlla b1 e b2, e il re nero non ha mosse. È stallo.",
     "t": "La posizione di Saavedra. Questa volta il Bianco ha promosso a donna. Trova la mossa che salva il Nero."
    },
    {
     "l": 2,
     "s": "44.&nbsp;c8=C+ Re6 45.&nbsp;Txd1",
     "tito": "Il pedone attacca due pezzi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2P1k3/5p1p/3R4/4PK2/6P1/3p3r/8 b - -&quot;,&quot;prima&quot;:&quot;d2d1q&quot;,&quot;linea&quot;:[&quot;c7c8n&quot;,&quot;e7e6&quot;,&quot;d5d1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco guadagna il tempo per catturare la donna.&quot;,&quot;altro&quot;:&quot;Hai bisogno di una mossa con scacco.&quot;,&quot;id&quot;:&quot;sc18-44&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera in d1 attacca la torre in d5. Promuovendo a donna il Bianco la perderebbe. Il cavallo dà scacco da c8 al re in e7, e alla mossa seguente la torre cattura la donna.",
     "t": "Il Nero ha appena promosso una donna in d1. Rispondi con una promozione.",
     "tag": "Lichess bDRPn"
    },
    {
     "l": 2,
     "s": "50…&nbsp;b1=C+ 51.&nbsp;Rd4 Txh2",
     "tito": "Una scoperta con il cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/8/5pP1/5N2/2P1P3/2K5/rp5p/7R w - -&quot;,&quot;prima&quot;:&quot;h1h2&quot;,&quot;linea&quot;:[&quot;b2b1n&quot;,&quot;c3d4&quot;,&quot;a2h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Scacco del cavallo e attacco di scoperta della torre.&quot;,&quot;altro&quot;:&quot;Spostando il pedone, la torre in a2 vede tutta la seconda traversa.&quot;,&quot;id&quot;:&quot;sc18-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone promuove a cavallo con scacco al re in c3 e intanto apre la seconda traversa alla torre in a2, che cattura in h2.",
     "t": "Il Bianco ha catturato in h2. Trova la mossa che vince una torre.",
     "tag": "Lichess qMup1"
    },
    {
     "l": 3,
     "s": "41.&nbsp;Dxg7+ Rxg7 42.&nbsp;e8=C+ Rf7 43.&nbsp;Cxd6+",
     "tito": "La donna per un cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5Q2/4P1rp/2q3pk/5p2/1p2pP2/1P2P3/P6P/3B1K2 b - -&quot;,&quot;prima&quot;:&quot;c6d6&quot;,&quot;linea&quot;:[&quot;f8g7&quot;,&quot;h6g7&quot;,&quot;e7e8n&quot;,&quot;g7f7&quot;,&quot;e8d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Una donna data, una donna presa e una torre in più.&quot;,&quot;altro&quot;:&quot;Dopo il sacrificio, quale promozione attacca insieme il re in g7 e la donna in d6?&quot;,&quot;id&quot;:&quot;sc18-46&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si sacrifica in g7 e attira il re. Il pedone promuove a cavallo con scacco, e poi il cavallo cattura la donna in d6 con un altro scacco.",
     "t": "La donna nera controlla il pedone in e7. Trova la combinazione.",
     "tag": "Lichess kXPch"
    }
   ]
  }
 ],
 "p11": [
  {
   "es": [
    {
     "l": 1,
     "s": "13…&nbsp;Dxe7+ 14.&nbsp;Rd2 0-0 15.&nbsp;Ac4+ Rh8",
     "tito": "Coprirsi e guadagnare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k2r/ppppn1pp/5q2/8/3P1B2/2N3P1/PPP1Q2P/R3KB1R w KQkq -&quot;,&quot;prima&quot;:&quot;e2e7&quot;,&quot;linea&quot;:[&quot;f6e7&quot;,&quot;e1d2&quot;,&quot;e8g8&quot;,&quot;f1c4&quot;,&quot;g8h8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Materiale guadagnato e re al sicuro.&quot;,&quot;altro&quot;:&quot;Dopo la cattura il re nero è ancora al centro.&quot;,&quot;id&quot;:&quot;sc18-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero cattura la donna con scacco e poi arrocca. Così toglie il re dalla colonna e, su cui la torre bianca potrebbe entrare in gioco.",
     "t": "La donna bianca ha appena catturato in e7. Rispondi e metti al sicuro il re.",
     "tag": "Lichess eYiEr"
    },
    {
     "l": 2,
     "s": "24.&nbsp;Txb4 Txa1+ 25.&nbsp;Cg1",
     "tito": "Uno scacco che si para due volte",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/1bn1q1p1/1p2p2p/4P3/RP2pPQ1/6PN/6BP/R6K b - -&quot;,&quot;prima&quot;:&quot;e7b4&quot;,&quot;linea&quot;:[&quot;a4b4&quot;,&quot;a8a1&quot;,&quot;h3g1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La minaccia sembrava grave, ma il cavallo in g1 la chiude.&quot;,&quot;altro&quot;:&quot;Controlla come si para lo scacco sulla prima traversa.&quot;,&quot;id&quot;:&quot;sc18-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco cattura la donna, anche se così la torre lascia la colonna a. Il Nero dà scacco in a1 e il cavallo si interpone in g1, protetto dal re.",
     "t": "Il Nero ha catturato in b4 con la donna. Puoi riprendere senza cadere sotto matto?",
     "tag": "Lichess 3I2kM"
    },
    {
     "l": 2,
     "s": "19…&nbsp;Dxf4+ 20.&nbsp;Rb1 0-0",
     "tito": "Arrocco con attacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/p1p2p1n/p5p1/3bP1qp/4PN2/7P/PPPQ2P1/2KR3R w kq -&quot;,&quot;prima&quot;:&quot;d2d5&quot;,&quot;linea&quot;:[&quot;g5f4&quot;,&quot;c1b1&quot;,&quot;e8g8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’arrocco ha salvato la torre e il re con una mossa sola.&quot;,&quot;altro&quot;:&quot;Prima uno scacco, poi una mossa che sposti insieme re e torre.&quot;,&quot;id&quot;:&quot;sc18-49&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera cattura in f4 con scacco. Poi il Nero arrocca, salva la torre in a8 attaccata dalla donna bianca e mette il re al riparo.",
     "t": "La donna bianca in d5 attacca la torre in a8. Trova la difesa migliore.",
     "tag": "Lichess v2v6b"
    },
    {
     "l": 3,
     "s": "39…&nbsp;Te8 40.&nbsp;Dxe8+ Rxe8 41.&nbsp;Txg2 Dxa1+",
     "tito": "Chiudere l’ottava traversa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/3Q4/3P2pp/6p1/8/1P3P1P/Pq2r1r1/R5RK w - -&quot;,&quot;prima&quot;:&quot;d7c8&quot;,&quot;linea&quot;:[&quot;e2e8&quot;,&quot;c8e8&quot;,&quot;f8e8&quot;,&quot;g1g2&quot;,&quot;b2a1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il Nero ha ceduto le due torri per la donna e una torre.&quot;,&quot;altro&quot;:&quot;Una torre può interporsi.&quot;,&quot;id&quot;:&quot;sc18-50&quot;}\"></div>",
     "nr": 1,
     "sv": "Se il re si allontana il Bianco cattura in g2. La torre invece si interpone in e8, il Bianco deve cambiare la donna con la torre, e alla fine la donna nera prende la torre in a1 con scacco.",
     "t": "La donna bianca dà scacco in c8. Quale parata conserva il vantaggio?",
     "tag": "Lichess y5Z8X"
    },
    {
     "l": 3,
     "s": "17…&nbsp;Dxd4+ 18.&nbsp;Rh2 0-0-0",
     "tito": "Il re nella tempesta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qk2r/ppp1bppp/8/2n1P3/3Nn3/1B4Q1/PPPN4/R1B2RK1 w kq -&quot;,&quot;prima&quot;:&quot;g3g7&quot;,&quot;linea&quot;:[&quot;d8d4&quot;,&quot;g1h2&quot;,&quot;e8c8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo stesso schema dell’esempio, scacco e arrocco lungo.&quot;,&quot;altro&quot;:&quot;C’è un cavallo che si può catturare con scacco.&quot;,&quot;id&quot;:&quot;sc18-51&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera cattura il cavallo in d4 con scacco. Il re si sposta e il Nero arrocca lungo, così la torre in d8 protegge quella in h8.",
     "t": "La donna bianca è entrata in g7 e attacca la torre. Difenditi attaccando.",
     "tag": "Lichess 2ehML"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Chi si difende deve evitare gli scacchi e le catture.&quot;,0,&quot;Le mosse forzanti fanno guadagnare tempo e spesso sono la difesa migliore.&quot;],[&quot;L’arrocco può essere una mossa difensiva.&quot;,1,&quot;Allontana il re dal centro e può proteggere una torre.&quot;],[&quot;Restituire materiale può servire a spegnere un attacco.&quot;,1,&quot;Meglio cedere qualcosa che perdere il re.&quot;],[&quot;Se si è sotto scacco si può sempre catturare il pezzo che lo dà.&quot;,0,&quot;A volte non è possibile, e bisogna interporre un pezzo o muovere il re.&quot;]],&quot;id&quot;:&quot;sc18-52&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc18.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Nove posizioni prese da partite giocate in rete. In ognuna c’è un pedone da promuovere oppure una minaccia da respingere.",
    "es": [
     {
      "l": 1,
      "s": "26.&nbsp;Dg8+ Txg8 27.&nbsp;hxg8=D#",
      "tito": "Il pedone in h7",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r6k/1p2br1P/2n2p2/4p3/p1P1PPQ1/P2p2R1/q2B2PK/8 w - -&quot;,&quot;linea&quot;:[&quot;g4g8&quot;,&quot;a8g8&quot;,&quot;h7g8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna ha attirato la torre sulla casa in cui il pedone poteva catturarla.&quot;,&quot;altro&quot;:&quot;Quale casa accanto a h8 è protetta dal pedone?&quot;,&quot;id&quot;:&quot;sc18-53&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre in a8 controlla g8. La donna si offre proprio in g8, protetta dal pedone, e il re non può catturarla. La torre deve farlo e il pedone riprende promuovendo. La nuova donna è protetta dalla torre in g3.",
      "t": "Tocca al Bianco. Dai matto in due mosse.",
      "tag": "Lichess kSNiR"
     },
     {
      "l": 1,
      "s": "29.&nbsp;Dd8+ Txd8 30.&nbsp;cxd8=D#",
      "tito": "Accanto al re",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k3r1/1pP2pp1/6r1/4qb2/8/P2QBPp1/8/1R1R2K1 w - -&quot;,&quot;linea&quot;:[&quot;d3d8&quot;,&quot;g8d8&quot;,&quot;c7d8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone ha cambiato colonna con una cattura e ha evitato il re che lo bloccava.&quot;,&quot;altro&quot;:&quot;Il pedone in c7 protegge b8 e d8.&quot;,&quot;id&quot;:&quot;sc18-54&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna dà scacco in d8, dove la proteggono la torre in d1 e il pedone in c7. Il re non può catturarla, quindi deve farlo la torre. Il pedone riprende e promuove con matto.",
      "t": "Tocca al Bianco. Il pedone in c7 è fermo davanti al re nero. Dai matto in due mosse.",
      "tag": "Lichess snL9q"
     },
     {
      "l": 1,
      "s": "29.&nbsp;Tf8+ Cxf8 30.&nbsp;gxf8=D#",
      "tito": "La casa f8",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1r1n1k1/6Pp/1p2p1nB/p2p3N/3P4/8/PP4PP/5RK1 w - -&quot;,&quot;linea&quot;:[&quot;f1f8&quot;,&quot;g6f8&quot;,&quot;g7f8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Tutti i pezzi bianchi hanno collaborato intorno a g7.&quot;,&quot;altro&quot;:&quot;Il pedone può promuovere anche catturando in f8.&quot;,&quot;id&quot;:&quot;sc18-55&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre si sacrifica in f8, protetta dal pedone g7. Il re non può catturare né la torre né il pedone, difeso dall’alfiere in h6 e dal cavallo in h5. Il cavallo nero deve prendere, e il pedone riprende con matto.",
      "t": "Tocca al Bianco. Dai matto in due mosse.",
      "tag": "Lichess NPZvo"
     },
     {
      "l": 2,
      "s": "8…&nbsp;g6 9.&nbsp;Axg6+ Cxg6",
      "tito": "Uno scacco da parare",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqkb1r/ppp1p1pp/8/3pnB1Q/8/4P3/PPP2PPP/RNB1K2R b KQkq -&quot;,&quot;linea&quot;:[&quot;g7g6&quot;,&quot;f5g6&quot;,&quot;e5g6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Una parata che è anche un doppio attacco.&quot;,&quot;altro&quot;:&quot;Interponi un pedone, poi scegli bene con che cosa riprendere.&quot;,&quot;id&quot;:&quot;sc18-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone si interpone in g6 e attacca insieme la donna in h5 e l’alfiere in f5. Il Bianco può catturare in g6 con scacco, ma il cavallo riprende. Riprendere con il pedone h sarebbe un errore, perché la donna catturerebbe la torre in h8.",
      "t": "Tocca al Nero. La donna bianca dà scacco in h5. Trova la difesa che guadagna un pezzo.",
      "tag": "Lichess q5Sao"
     },
     {
      "l": 2,
      "s": "24…&nbsp;Txf1+ 25.&nbsp;Rxf1 b1=D+",
      "tito": "Il pedone in b2",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r1k/p4p1p/4pp2/3p1P2/3P2QB/4P3/Pp4PP/2r2RK1 b - -&quot;,&quot;linea&quot;:[&quot;c1f1&quot;,&quot;g1f1&quot;,&quot;b2b1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo stesso pedone, una mossa dopo, promuove con scacco.&quot;,&quot;altro&quot;:&quot;Fa’ in modo che la promozione dia scacco.&quot;,&quot;id&quot;:&quot;sc18-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Se il pedone promuove subito in b1 non dà scacco, perché la torre in c1 è in mezzo, e il Bianco prosegue l’attacco con Axf6+. Cambiando prima le torri in f1 il re bianco finisce sulla prima traversa e la promozione arriva con scacco.",
      "t": "Tocca al Nero. Il Bianco minaccia Axf6+ e poi matto in g7. Non perdere tempo.",
      "tag": "Lichess jJmt3"
     },
     {
      "l": 2,
      "s": "33…&nbsp;Dxc3 34.&nbsp;Txc3 b2 35.&nbsp;Cb3 b1=D+",
      "tito": "Chi controlla b1?",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/2qb2pp/8/5p2/4p3/1pR1P3/5PPP/N1R4K b - -&quot;,&quot;linea&quot;:[&quot;c7c3&quot;,&quot;c1c3&quot;,&quot;b3b2&quot;,&quot;a1b3&quot;,&quot;b2b1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Una donna per una torre, e subito dopo una donna nuova.&quot;,&quot;altro&quot;:&quot;La torre in c1 protegge quella in c3.&quot;,&quot;id&quot;:&quot;sc18-58&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre in c1 sorveglia b1. La donna nera cattura in c3 e la obbliga a riprendere, lasciando la prima traversa. Il pedone scende in b2 e nessun pezzo bianco può più fermarlo.",
      "t": "Tocca al Nero. Il pedone in b3 vuole arrivare in b1. Devia il difensore.",
      "tag": "Lichess T0Hbh"
     },
     {
      "l": 3,
      "s": "34…&nbsp;Txb8 35.&nbsp;Txb8 h2 36.&nbsp;Cxf3 h1=D",
      "tito": "Prima la torre",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1R1R1bk1/8/2p2p2/2Pp1b2/1r1P1P2/1PN1Pp1p/3N1K2/8 b - -&quot;,&quot;linea&quot;:[&quot;b4b8&quot;,&quot;d8b8&quot;,&quot;h3h2&quot;,&quot;d2f3&quot;,&quot;h2h1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Prima si para la minaccia, poi si avanza.&quot;,&quot;altro&quot;:&quot;Quale cattura toglie al Bianco una delle due torri?&quot;,&quot;id&quot;:&quot;sc18-59&quot;}\"></div>",
      "nr": 1,
      "sv": "Con 34… h2 il Nero avrebbe fretta, e dopo 35. Txf8+ il Bianco guadagnerebbe la torre in b4. Bisogna prima cambiare una coppia di torri. Poi il cavallo cattura in f3 per controllare h2, ma il pedone è già passato.",
      "t": "Tocca al Nero. Il Bianco attacca la torre in b4 e l’alfiere in f8. Sistema la difesa, poi pensa al pedone in h3.",
      "tag": "Lichess 4qagg"
     },
     {
      "l": 3,
      "s": "40.&nbsp;f8=C+ Rh6 41.&nbsp;Th7#",
      "tito": "Non sempre la donna",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/pp2RP2/4K1k1/2r3p1/6P1/7P/P1p5/2r5 w - -&quot;,&quot;linea&quot;:[&quot;f7f8n&quot;,&quot;g6h6&quot;,&quot;e7h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo ha dato scacco e poi ha protetto la torre.&quot;,&quot;altro&quot;:&quot;Serve uno scacco immediato.&quot;,&quot;id&quot;:&quot;sc18-60&quot;}\"></div>",
      "nr": 1,
      "sv": "La promozione a donna lascerebbe al Nero una serie di scacchi. Il cavallo dà scacco al re in g6 e gli lascia solo h6. Poi la torre dà matto in h7, protetta dal cavallo, che controlla anche g6.",
      "t": "Tocca al Bianco. Il Nero sta per promuovere in c2. Dai matto in due mosse.",
      "tag": "Lichess ydwbz"
     },
     {
      "l": 3,
      "s": "33…&nbsp;g1=C+ 34.&nbsp;Txg1 Cxg1+ 35.&nbsp;Rg3 Ah4#",
      "tito": "Il re in h3",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p2R4/1p1p1b2/3Pp2k/4P3/1P2Bp1K/P3nPpP/1R6 b - -&quot;,&quot;linea&quot;:[&quot;g2g1n&quot;,&quot;b1g1&quot;,&quot;e2g1&quot;,&quot;h3g3&quot;,&quot;f6h4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Tre scacchi di fila, due dei quali di cavallo.&quot;,&quot;altro&quot;:&quot;Da g1, quale pezzo attaccherebbe h3?&quot;,&quot;id&quot;:&quot;sc18-61&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone promuove a cavallo con scacco. La torre deve catturare, l’altro cavallo riprende dando ancora scacco e il re va in g3. L’alfiere dà matto in h4, protetto dal re nero.",
      "t": "Tocca al Nero. Il pedone in g2 sta per promuovere. Dai matto in tre mosse.",
      "tag": "Lichess mCOUy"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: promozione e difesa",
  "gruppi": [
   {
    "istr": "Venti problemi in ordine di difficoltà. Nella maggior parte c’è un pedone da promuovere, negli altri una minaccia da respingere.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/1p1K3p/1P1P4/6k1/8/8 w - -&quot;,&quot;prima&quot;:&quot;d5c6&quot;,&quot;linea&quot;:[&quot;h5h4&quot;,&quot;d4d5&quot;,&quot;h4h3&quot;,&quot;d5d6&quot;,&quot;h3h2&quot;,&quot;c6c7&quot;,&quot;h2h1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone ha promosso perché nessuno ha potuto più controllare la casa di arrivo.&quot;,&quot;id&quot;:&quot;li-P2npV&quot;,&quot;tit&quot;:&quot;Lichess P2npV · difficoltà 600&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/6p1/4Pk2/3K4/8/8 w - -&quot;,&quot;prima&quot;:&quot;d3d4&quot;,&quot;linea&quot;:[&quot;g5g4&quot;,&quot;e4e5&quot;,&quot;g4g3&quot;,&quot;e5e6&quot;,&quot;g3g2&quot;,&quot;e6e7&quot;,&quot;g2g1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone ha promosso perché nessuno ha potuto più controllare la casa di arrivo.&quot;,&quot;id&quot;:&quot;li-TyDhe&quot;,&quot;tit&quot;:&quot;Lichess TyDhe · difficoltà 672&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/R1p2rkp/P1K5/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;a5c5&quot;,&quot;linea&quot;:[&quot;f5c5&quot;,&quot;c4c5&quot;,&quot;h5h4&quot;,&quot;a4a5&quot;,&quot;h4h3&quot;,&quot;a5a6&quot;,&quot;h3h2&quot;,&quot;a6a7&quot;,&quot;h2h1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone ha promosso perché nessuno ha potuto più controllare la casa di arrivo.&quot;,&quot;id&quot;:&quot;li-3ef1K&quot;,&quot;tit&quot;:&quot;Lichess 3ef1K · difficoltà 763&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3k4/KP6/7r/8/4B3/6p1/8 b - -&quot;,&quot;prima&quot;:&quot;d7c8&quot;,&quot;linea&quot;:[&quot;b6b7&quot;,&quot;c8d7&quot;,&quot;b7b8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il difensore è stato deviato e il pedone è passato.&quot;,&quot;id&quot;:&quot;li-3JVbw&quot;,&quot;tit&quot;:&quot;Lichess 3JVbw · difficoltà 852&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3rr1k1/ppp5/2p3pB/5q2/6n1/2PP2PK/P1PQ4/5R1R b - -&quot;,&quot;prima&quot;:&quot;g4f2&quot;,&quot;linea&quot;:[&quot;h3g2&quot;,&quot;f5d5&quot;,&quot;g2f2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Prima di tutto bisognava parare la minaccia, con una mossa che facesse anche altro.&quot;,&quot;id&quot;:&quot;li-B1RkT&quot;,&quot;tit&quot;:&quot;Lichess B1RkT · difficoltà 874&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7P/4kBK1/4P3/p7/8/8/7r w - -&quot;,&quot;prima&quot;:&quot;h7h8q&quot;,&quot;linea&quot;:[&quot;h1h8&quot;,&quot;f6h8&quot;,&quot;a4a3&quot;,&quot;g6g5&quot;,&quot;a3a2&quot;,&quot;g5f4&quot;,&quot;a2a1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone ha promosso perché nessuno ha potuto più controllare la casa di arrivo.&quot;,&quot;id&quot;:&quot;li-JW1zL&quot;,&quot;tit&quot;:&quot;Lichess JW1zL · difficoltà 932&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5b1N/kbp3p1/pp2p1Q1/4P1N1/7q/P2B4/1P3Pp1/2R1R1K1 w - -&quot;,&quot;prima&quot;:&quot;g6h7&quot;,&quot;linea&quot;:[&quot;h4h1&quot;,&quot;h7h1&quot;,&quot;g2h1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La promozione è arrivata insieme al matto.&quot;,&quot;id&quot;:&quot;li-YztV7&quot;,&quot;tit&quot;:&quot;Lichess YztV7 · difficoltà 977&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r2k/pp2P1pp/1qp1n3/5Q2/5R2/8/P1P3PP/7K b - -&quot;,&quot;prima&quot;:&quot;e6f4&quot;,&quot;linea&quot;:[&quot;f5f8&quot;,&quot;e8f8&quot;,&quot;e7f8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La promozione è arrivata insieme al matto.&quot;,&quot;id&quot;:&quot;li-jEglp&quot;,&quot;tit&quot;:&quot;Lichess jEglp · difficoltà 1045&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1k2p2P/1pQpP3/3P1PK1/1rq5/8/8 b - -&quot;,&quot;prima&quot;:&quot;c3c5&quot;,&quot;linea&quot;:[&quot;d4c5&quot;,&quot;b6c5&quot;,&quot;h6h7&quot;,&quot;b3a3&quot;,&quot;h7h8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone ha promosso perché nessuno ha potuto più controllare la casa di arrivo.&quot;,&quot;id&quot;:&quot;li-1XvjW&quot;,&quot;tit&quot;:&quot;Lichess 1XvjW · difficoltà 1150&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4R2/1pp3Pk/p4Bqp/2p5/3P4/2P2bP1/P6P/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;f3d5&quot;,&quot;linea&quot;:[&quot;f8h8&quot;,&quot;a8h8&quot;,&quot;g7h8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La promozione è arrivata insieme al matto.&quot;,&quot;id&quot;:&quot;li-9IeB3&quot;,&quot;tit&quot;:&quot;Lichess 9IeB3 · difficoltà 1234&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2b3rb/4q1k1/4p1p1/p5N1/PpP5/1P3PQ1/2B3PK/3R4 w - -&quot;,&quot;prima&quot;:&quot;g3e5&quot;,&quot;linea&quot;:[&quot;g7h6&quot;,&quot;e5a5&quot;,&quot;e7g5&quot;,&quot;a5g5&quot;,&quot;h6g5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Prima di tutto bisognava parare la minaccia, con una mossa che facesse anche altro.&quot;,&quot;id&quot;:&quot;li-XEjwt&quot;,&quot;tit&quot;:&quot;Lichess XEjwt · difficoltà 1323&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/1b1n2p1/p3p2B/1p2P3/3P3P/4Q1R1/PP4p1/2R2rK1 w - -&quot;,&quot;prima&quot;:&quot;g1h2&quot;,&quot;linea&quot;:[&quot;f1h1&quot;,&quot;c1h1&quot;,&quot;g2h1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La promozione è arrivata insieme al matto.&quot;,&quot;id&quot;:&quot;li-fwE8z&quot;,&quot;tit&quot;:&quot;Lichess fwE8z · difficoltà 1334&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k1rbnr/1p4pp/1QN5/5q2/5p2/PB3P2/1PPp1P1P/R4K1R w - -&quot;,&quot;prima&quot;:&quot;c6d4&quot;,&quot;linea&quot;:[&quot;f5h3&quot;,&quot;f1g1&quot;,&quot;e8e1&quot;,&quot;a1e1&quot;,&quot;d2e1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La promozione è arrivata insieme al matto.&quot;,&quot;id&quot;:&quot;li-Y9tRh&quot;,&quot;tit&quot;:&quot;Lichess Y9tRh · difficoltà 1399&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p7/1p2p1p1/4P3/5P2/P3K3/6kp/4R3 w - -&quot;,&quot;prima&quot;:&quot;e3e4&quot;,&quot;linea&quot;:[&quot;h2h1q&quot;,&quot;e1h1&quot;,&quot;g2h1&quot;,&quot;f4f5&quot;,&quot;g6f5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone ha promosso perché nessuno ha potuto più controllare la casa di arrivo.&quot;,&quot;id&quot;:&quot;li-PuwMK&quot;,&quot;tit&quot;:&quot;Lichess PuwMK · difficoltà 1507&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/2p5/8/1k3PP1/8/4K3 w - -&quot;,&quot;prima&quot;:&quot;e1d1&quot;,&quot;linea&quot;:[&quot;b3b2&quot;,&quot;d1e2&quot;,&quot;c5c4&quot;,&quot;g3g4&quot;,&quot;c4c3&quot;,&quot;g4g5&quot;,&quot;c3c2&quot;,&quot;g5g6&quot;,&quot;c2c1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone ha promosso perché nessuno ha potuto più controllare la casa di arrivo.&quot;,&quot;id&quot;:&quot;li-1AEzg&quot;,&quot;tit&quot;:&quot;Lichess 1AEzg · difficoltà 1565&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1qr2/pp4bk/2p4p/2n1p3/2P1p3/4P1B1/PPQN1PPP/2R1R1K1 b - -&quot;,&quot;prima&quot;:&quot;c5d3&quot;,&quot;linea&quot;:[&quot;d2e4&quot;,&quot;e8g6&quot;,&quot;c2d3&quot;,&quot;c8f5&quot;,&quot;f2f3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Prima di tutto bisognava parare la minaccia, con una mossa che facesse anche altro.&quot;,&quot;id&quot;:&quot;li-fi3yw&quot;,&quot;tit&quot;:&quot;Lichess fi3yw · difficoltà 1633&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/ppp5/5NPP/3P2K1/8/8/PP2pr2/8 b - -&quot;,&quot;prima&quot;:&quot;g8f8&quot;,&quot;linea&quot;:[&quot;g6g7&quot;,&quot;f8e7&quot;,&quot;g7g8q&quot;,&quot;f2g2&quot;,&quot;f6g4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il difensore è stato deviato e il pedone è passato.&quot;,&quot;id&quot;:&quot;li-w3qEB&quot;,&quot;tit&quot;:&quot;Lichess w3qEB · difficoltà 1659&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4bk1/pp3p1p/1qp2PB1/6N1/3P1Q2/6P1/4r2P/5RK1 b - -&quot;,&quot;prima&quot;:&quot;h7g6&quot;,&quot;linea&quot;:[&quot;f4h4&quot;,&quot;f8h6&quot;,&quot;h4h6&quot;,&quot;b6d4&quot;,&quot;g1h1&quot;,&quot;d4d5&quot;,&quot;g5f3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Prima di tutto bisognava parare la minaccia, con una mossa che facesse anche altro.&quot;,&quot;id&quot;:&quot;li-MU4y5&quot;,&quot;tit&quot;:&quot;Lichess MU4y5 · difficoltà 1708&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/1kr1K3/1p1Q4/8/5P2/8 w - -&quot;,&quot;prima&quot;:&quot;e5e4&quot;,&quot;linea&quot;:[&quot;c5c4&quot;,&quot;e4e5&quot;,&quot;c4d4&quot;,&quot;e5d4&quot;,&quot;b5a4&quot;,&quot;f2f4&quot;,&quot;b4b3&quot;,&quot;f4f5&quot;,&quot;b3b2&quot;,&quot;f5f6&quot;,&quot;b2b1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone ha promosso perché nessuno ha potuto più controllare la casa di arrivo.&quot;,&quot;id&quot;:&quot;li-hFgHm&quot;,&quot;tit&quot;:&quot;Lichess hFgHm · difficoltà 1746&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3kb1r/pQp1pppp/1n6/2P5/8/7P/Pq3PP1/RN2KB1R b KQkq -&quot;,&quot;prima&quot;:&quot;b2a1&quot;,&quot;linea&quot;:[&quot;f1b5&quot;,&quot;e8d8&quot;,&quot;e1g1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Prima di tutto bisognava parare la minaccia, con una mossa che facesse anche altro.&quot;,&quot;id&quot;:&quot;li-5LBZq&quot;,&quot;tit&quot;:&quot;Lichess 5LBZq · difficoltà 1794&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Chiediti chi controlla la casa di promozione, oppure quale minaccia bisogna parare.&quot;},&quot;id&quot;:&quot;sc18-62&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
