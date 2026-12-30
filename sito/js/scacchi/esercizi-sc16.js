/* SCACCHI, CAPITOLO 16 — testi originali. File generato da SCACCHI/generatori/cap16.py: non modificare a mano. */
LIBRO.capitoli.sc16.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "41…&nbsp;Te1 42.&nbsp;Rh2 Txf1",
     "tito": "Tre pezzi in fila",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/6p1/8/8/8/1PP4P/P4pP1/4R2K w - -&quot;,&quot;prima&quot;:&quot;e1f1&quot;,&quot;linea&quot;:[&quot;e8e1&quot;,&quot;h1h2&quot;,&quot;e1f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-1&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in e1 inchioda quella in f1 al re in h1. Il pedone in f2 impedisce al re di andare in g1 a difenderla, perciò il Bianco non può evitare la perdita della torre. Se la torre cattura in e1, il pedone riprende e si promuove.",
     "t": "L’avversario ha appena mosso. Il re e la torre del Bianco sono sulla prima traversa. Trova la mossa che vince.",
     "tag": "Lichess QI576"
    },
    {
     "l": 1,
     "s": "27.&nbsp;Ac4 Df7 28.&nbsp;Axf7+",
     "tito": "Una donna in linea con il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/2p2p2/1p1p2Rp/p1nq4/4p3/PP2P3/2Q1BPPP/6K1 b - -&quot;,&quot;prima&quot;:&quot;f7g6&quot;,&quot;linea&quot;:[&quot;e2c4&quot;,&quot;d5f7&quot;,&quot;c4f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-2&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in d5 e il re in g8 sono sulla stessa diagonale. L’alfiere in c4 inchioda la donna ed è protetto dal pedone in b3 e dalla donna in c2. Il Nero può solo limitare i danni.",
     "t": "L’avversario ha appena mosso. Trova la mossa che vince la donna.",
     "tag": "Lichess frThp"
    },
    {
     "l": 1,
     "s": "Cxd8",
     "tito": "Se il Nero rifiuta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;q2r2k1/p2n2pp/2N1p3/2Pp1p2/P1bP1P2/4P1P1/2Q3BP/1R4K1 b - - 0 1&quot;,&quot;prima&quot;:&quot;h7h6&quot;,&quot;sol&quot;:[&quot;c6d8&quot;],&quot;si&quot;:&quot;Il cavallo aveva una seconda minaccia, la torre. Chi rifiuta il sacrificio deve occuparsi di quella.&quot;,&quot;no&quot;:{&quot;c2c4&quot;:&quot;Buona idea, ma adesso c’è un guadagno più grande e più semplice.&quot;,&quot;c6e7&quot;:&quot;Lo scacco lascia scappare il pezzo che era in presa.&quot;},&quot;altro&quot;:&quot;Guarda quali case controlla il cavallo in c6.&quot;,&quot;id&quot;:&quot;sc16-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c6 ha già guadagnato un pedone e attacca la torre in d8. Se il Nero la ignora, la torre è persa. Se la sposta, il cavallo si ritira al sicuro e il Bianco resta in vantaggio. Per questo il sacrificio funziona anche se non viene accettato.",
     "t": "Nel primo esempio del capitolo il Nero non riprende in c6 e gioca una mossa di attesa con il pedone h. Trova la mossa che punisce la distrazione."
    },
    {
     "l": 2,
     "s": "27.&nbsp;Td8+ Tf8 28.&nbsp;Dxf3",
     "tito": "Prima lo scacco, poi la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7k/1p4p1/p4r1p/8/4Q3/2q3P1/P4P1P/3R2K1 b - -&quot;,&quot;prima&quot;:&quot;c3f3&quot;,&quot;linea&quot;:[&quot;d1d8&quot;,&quot;f6f8&quot;,&quot;e4f3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-4&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in f3 è difesa dalla torre in f6. Lo scacco in d8 obbliga la torre a mettersi in f8, perché la donna bianca controlla h7. In f8 la torre guarda ancora la donna in f3 lungo la colonna, ma è inchiodata al re e non può riprendere.",
     "t": "L’avversario ha appena mosso. Le due donne si attaccano, ma quella nera è difesa. Trova la sequenza che la vince.",
     "tag": "Lichess RPieD"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un’inchiodatura si può costruire con un sacrificio.&quot;,1,&quot;È il tema di questo capitolo.&quot;],[&quot;In un sacrificio apparente il materiale è perso per sempre.&quot;,0,&quot;Si recupera dopo poche mosse forzate.&quot;],[&quot;Per inchiodare serve un pezzo a lungo raggio.&quot;,1,&quot;Solo donna, torre e alfiere agiscono lungo una linea.&quot;],[&quot;Se fra la donna e l’alfiere avversario ci sono due pedoni, sono tutti e due inchiodati.&quot;,0,&quot;Se uno si sposta, l’altro chiude ancora la diagonale.&quot;]],&quot;id&quot;:&quot;sc16-5&quot;}\"></div>",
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
     "s": "b7, d7",
     "tito": "Chi difende il cavallo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r5r1/1qpk2p1/1bn1p2p/pQ2P3/3P4/P7/1P1BBPPP/1KR5 w - - 3 5&quot;,&quot;sol&quot;:[&quot;b7&quot;,&quot;d7&quot;],&quot;si&quot;:&quot;Due difensori. Gli attaccanti sono la donna in b5 e la torre in c1, e l’alfiere può aggiungersi in f3.&quot;,&quot;aiuto&quot;:&quot;Un difensore è un pezzo che potrebbe riprendere in c6.&quot;,&quot;id&quot;:&quot;sc16-6&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in b7 è accanto al cavallo in diagonale, il re in d7 lo tocca. Gli altri pezzi neri guardano altrove.",
     "t": "Tocca i pezzi neri che difendono il cavallo in c6."
    },
    {
     "l": 1,
     "s": "30…&nbsp;Txc1+ 31.&nbsp;Axc1 Tb1",
     "tito": "Un alfiere legato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r4k1/5pp1/5n1p/R7/2pP4/2r1B1P1/5P1P/5RK1 w - -&quot;,&quot;prima&quot;:&quot;f1c1&quot;,&quot;linea&quot;:[&quot;c3c1&quot;,&quot;e3c1&quot;,&quot;b8b1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cambio delle torri porta l’alfiere in c1. La seconda torre arriva in b1 e lo inchioda al re. La torre bianca in a5 è troppo lontana, il Bianco non ha modo di difenderlo e perde un pezzo.",
     "t": "L’avversario ha appena mosso. Trova la sequenza che vince l’alfiere.",
     "tag": "Lichess 4YdAZ"
    },
    {
     "l": 1,
     "s": "35…&nbsp;Txd1+ 36.&nbsp;Axd1 Tc1 37.&nbsp;Rf2 Txd1",
     "tito": "Il cambio che prepara l’inchiodatura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r5/1R1bk2p/5ppb/P7/5P2/1B4B1/1P1p2PP/2rR2K1 w - -&quot;,&quot;prima&quot;:&quot;a5a6&quot;,&quot;linea&quot;:[&quot;c1d1&quot;,&quot;b3d1&quot;,&quot;c8c1&quot;,&quot;g1f2&quot;,&quot;c1d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-8&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in d1 è cambiata con quella bianca e l’alfiere deve riprendere. L’altra torre entra in c1 e lo inchioda. Il re si avvicina, ma da f2 non arriva ancora a difendere d1, e il pezzo è perso.",
     "t": "L’avversario ha appena mosso. Il pedone in d2 è a un passo dalla promozione. Come si sfrutta?",
     "tag": "Lichess kSXEw"
    },
    {
     "l": 2,
     "s": "22.&nbsp;Dxc8+ Axc8 23.&nbsp;Tb8 Cxc3 24.&nbsp;Txc8+",
     "tito": "Anche l’alfiere resta indietro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1Qq3k1/2pb1p1p/3p1np1/2pPr3/p1P1PN2/2PB3P/P5P1/1R4K1 b - -&quot;,&quot;prima&quot;:&quot;f6e4&quot;,&quot;linea&quot;:[&quot;b8c8&quot;,&quot;d7c8&quot;,&quot;b1b8&quot;,&quot;e4c3&quot;,&quot;b8c8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo il cambio delle donne l’alfiere è in c8. La torre in b8 lo inchioda al re e lo attacca, e nessun pezzo nero può difenderlo. Il Nero prende un pedone, il Bianco prende l’alfiere con scacco.",
     "t": "L’avversario ha appena mosso. Le donne sono una accanto all’altra. Cambiarle conviene?",
     "tag": "Lichess DBU3L"
    },
    {
     "l": 2,
     "s": "Re7",
     "tito": "Restituire o difendere?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r3k1r1/q1p3p1/1bn1p2p/pQ2P3/3P4/P7/1P1BBPPP/1K5R b - - 0 3&quot;,&quot;sol&quot;:[&quot;e8e7&quot;],&quot;si&quot;:&quot;Il Nero restituisce un pezzo e guadagna il tempo per prendere in d4.&quot;,&quot;no&quot;:{&quot;e8d7&quot;:&quot;Il re difende il cavallo, ma resta sulla diagonale della donna. L’inchiodatura rimane e gli attaccanti aumentano.&quot;,&quot;e8f7&quot;:&quot;Il re esce dalla diagonale, ma dopo Dxc6 la donna bianca attacca anche il pedone in e6 e il Bianco sta molto meglio.&quot;,&quot;e8f8&quot;:&quot;Il re esce dalla diagonale, ma si allontana dal centro e lascia indifeso il pedone in e6.&quot;},&quot;altro&quot;:&quot;Segui la diagonale della donna in b5 e porta il re fuori da quella linea, senza lasciare e6.&quot;,&quot;id&quot;:&quot;sc16-10&quot;}\"></div>",
     "nr": 1,
     "sv": "In e7 il re esce dalla diagonale della donna e il cavallo non è più inchiodato. Il Bianco riprende un pezzo in c6, ma il Nero cattura il pedone in d4 e la posizione è in equilibrio.",
     "t": "Il cavallo in c6 è inchiodato e attaccato. Trova la mossa di re che mantiene l’equilibrio."
    },
    {
     "l": 3,
     "s": "36…&nbsp;Tc6 37.&nbsp;b4 axb3+",
     "tito": "Un attaccante per volta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4R1pk/3r1n1p/1pp5/p7/P2N1P2/1PK3PP/8 w - -&quot;,&quot;prima&quot;:&quot;d3c5&quot;,&quot;linea&quot;:[&quot;d6c6&quot;,&quot;b2b4&quot;,&quot;a4b3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-11&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in c6 inchioda il cavallo al re in c3. Il Bianco lo difende con il pedone in b4, ma il pedone in a4 lo cattura en passant, e il cavallo resta senza difensore.",
     "t": "L’avversario ha appena mosso. Il cavallo in c5 e il re bianco sono sulla stessa colonna. Trova il seguito migliore.",
     "tag": "Lichess HFlyA"
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 2,
     "s": "13.&nbsp;Cxf7 Dxf7 14.&nbsp;Ag6 0-0 15.&nbsp;Axf7+",
     "tito": "Attirata in f7",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn2k2r/pbppqpp1/1p2pb1p/4N2Q/3P1P2/2PB4/PP3PP1/RN2R1K1 b kq -&quot;,&quot;prima&quot;:&quot;d7d6&quot;,&quot;linea&quot;:[&quot;e5f7&quot;,&quot;e7f7&quot;,&quot;d3g6&quot;,&quot;e8g8&quot;,&quot;g6f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo cattura in f7 e attira la donna nera sulla diagonale h5–e8, davanti al re. L’alfiere in g6 la inchioda ed è protetto dalla donna. Il Nero può arroccare, ma perde comunque la donna.",
     "t": "L’avversario ha appena mosso. Il re nero è ancora in e8. Trova la combinazione.",
     "tag": "Lichess VAScI"
    },
    {
     "l": 2,
     "s": "26…&nbsp;Dxe1+ 27.&nbsp;Dxe1 Td1 28.&nbsp;Rg1 Txe1+",
     "tito": "Una donna per una donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2k1/p5pp/1p3p2/2p2P1R/8/6Q1/PPP1p1PP/3qR2K w - -&quot;,&quot;prima&quot;:&quot;h2h3&quot;,&quot;linea&quot;:[&quot;d1e1&quot;,&quot;g3e1&quot;,&quot;d8d1&quot;,&quot;h1g1&quot;,&quot;d1e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-13&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera si sacrifica in e1 e costringe quella bianca a riprendere. Ora la donna bianca è in linea con il re, e la torre in d1 la inchioda, sostenuta dal pedone in e2. Il Bianco non può salvarla e il pedone è vicino alla promozione.",
     "t": "L’avversario ha appena mosso. Il pedone in e2 è il più prezioso del Nero. Trova la combinazione.",
     "tag": "Lichess Lyz10"
    },
    {
     "l": 2,
     "s": "Cxd5",
     "tito": "Se il re si sposta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r5k1/p3Nppn/3qb2p/1p1r4/8/1PP4P/1P3BP1/R2QR1K1 b - - 1 1&quot;,&quot;prima&quot;:&quot;g8h8&quot;,&quot;sol&quot;:[&quot;e7d5&quot;],&quot;si&quot;:&quot;Il cavallo aveva due bersagli, il re in g8 e la torre in d5.&quot;,&quot;no&quot;:{&quot;d1d5&quot;:&quot;L’alfiere in e6 riprende la donna, perché il cavallo in e7 chiude la colonna e l’alfiere non è inchiodato.&quot;},&quot;altro&quot;:&quot;Guarda che cosa attacca il cavallo da e7, oltre alla casa g8.&quot;,&quot;id&quot;:&quot;sc16-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco del cavallo attaccava insieme il re e la torre. Il Nero ha salvato il re e ha perso la torre. Per questo catturare in e7 con la donna era la scelta meno cattiva.",
     "t": "Il cavallo ha dato scacco in e7 e il Nero, invece di catturarlo con la donna, ha spostato il re. Trova la mossa migliore del Bianco."
    },
    {
     "l": 2,
     "s": "40.&nbsp;Tc8 Dxc8 41.&nbsp;Ce7+ Rf7 42.&nbsp;Cxc8",
     "tito": "La torre che non si può lasciare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/p2q2p1/5pNp/6n1/4p1P1/3pP3/P4P2/K1RR4 b - -&quot;,&quot;prima&quot;:&quot;d7e8&quot;,&quot;linea&quot;:[&quot;c1c8&quot;,&quot;e8c8&quot;,&quot;g6e7&quot;,&quot;g8f7&quot;,&quot;e7c8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-15&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in c8 inchioda la donna al re. La donna deve catturarla, ma in c8 finisce sotto la forchetta del cavallo, che dà scacco in e7 e la prende alla mossa successiva.",
     "t": "L’avversario ha appena mosso. La donna nera e il re sono sull’ottava traversa. Trova la combinazione.",
     "tag": "Lichess 5KrkM"
    },
    {
     "l": 2,
     "s": "La torre in a8",
     "tito": "Che cosa manca?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r1q1b1k1/p3bppp/N1p1pn2/1r6/4P3/P3B1P1/4QPBP/R1R3K1 w - -&quot;,&quot;sol&quot;:[&quot;a8&quot;],&quot;si&quot;:&quot;La torre riprende in c8 e il guadagno svanisce. In c7, invece, la donna sarebbe indifesa.&quot;,&quot;per&quot;:{&quot;e8&quot;:&quot;L’alfiere si muove in diagonale, quindi non difende c8.&quot;,&quot;c6&quot;:&quot;Il pedone chiude la colonna c, ma non difende la donna.&quot;,&quot;b5&quot;:&quot;La torre in b5 viene catturata per prima.&quot;},&quot;aiuto&quot;:&quot;Chi potrebbe riprendere in c8?&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;a8&quot;,&quot;c8&quot;,1],[&quot;c1&quot;,&quot;c8&quot;]],&quot;g&quot;:[&quot;c7&quot;]},&quot;id&quot;:&quot;sc16-16&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in c1 guarda il pedone in c6 e, dietro di lui, la donna in c8. Se però il Bianco catturasse subito in b5, dopo cxb5 e Txc8 la torre in a8 riprenderebbe e il conto sarebbe pari. Il cavallo in c7 serve ad attirare la donna su una casa in cui nessuno la difende.",
     "t": "Se il Bianco giocasse subito Dxb5, il pedone in c6 riprenderebbe e la torre in c1 catturerebbe la donna in c8. Tocca il pezzo nero che rovina questo piano, perché difende la donna."
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "La torre in f7",
     "tito": "L’inchiodatura nascosta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;3r3k/pp3rp1/2p4p/4q3/4P1P1/2PP1N2/P4KP1/R3R3 w - - 0 3&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f7&quot;],&quot;si&quot;:&quot;La torre guarda il re in f2 attraverso il cavallo, che è inchiodato.&quot;,&quot;per&quot;:{&quot;e5&quot;:&quot;La donna è il pezzo da catturare. Chi impedisce al cavallo di muoversi?&quot;,&quot;d8&quot;:&quot;Questa torre controlla la colonna d, che non passa né dal cavallo né dal re.&quot;},&quot;aiuto&quot;:&quot;Il cavallo e il re bianco sono sulla stessa linea. Quale pezzo nero la occupa?&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;f7&quot;,&quot;f2&quot;,1]],&quot;r&quot;:[&quot;f3&quot;]},&quot;id&quot;:&quot;sc16-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Quando la donna nera era in f4 chiudeva la colonna f. Catturando in e5 l’ha liberata, e ora tra la torre in f7 e il re in f2 c’è soltanto il cavallo.",
     "t": "La donna nera ha appena catturato in e5, ma il cavallo in f3 non può riprenderla. Tocca il pezzo nero che glielo impedisce."
    },
    {
     "l": 2,
     "s": "27.&nbsp;Txh7+ Rxh7 28.&nbsp;Dh3+ Rg6 29.&nbsp;Dxg2+",
     "tito": "Il re esce dal guscio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6rk/1p3R1p/p2p4/3P4/4q3/2Q5/PP4rP/5R1K b - -&quot;,&quot;prima&quot;:&quot;e4e5&quot;,&quot;linea&quot;:[&quot;f7h7&quot;,&quot;h8h7&quot;,&quot;c3h3&quot;,&quot;h7g6&quot;,&quot;h3g2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-18&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si sacrifica in h7 e il re deve prenderla. Lo scacco della donna in h3 colpisce insieme il re e la torre in g2, che cade alla mossa successiva.",
     "t": "L’avversario ha appena mosso. La torre nera in g2 è entrata nella posizione bianca. Trova la combinazione che la vince.",
     "tag": "Lichess XecGa"
    },
    {
     "l": 2,
     "s": "22…&nbsp;Txf3 23.&nbsp;Rxf3 Dh5+ 24.&nbsp;Rg3 Dxd1",
     "tito": "Attirato sulla diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/p5pp/2p1b3/n7/4N3/3P1B2/PPP3Pq/RN1Q1K2 w - -&quot;,&quot;prima&quot;:&quot;f1e2&quot;,&quot;linea&quot;:[&quot;f8f3&quot;,&quot;e2f3&quot;,&quot;h2h5&quot;,&quot;f3g3&quot;,&quot;h5d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-19&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura in f3 e attira il re su quella casa. Lo scacco in h5 è un’infilata, perché dietro il re, sulla stessa diagonale, c’è la donna in d1. Quando il re si sposta, la donna è persa.",
     "t": "L’avversario ha appena mosso. Trova il modo di allineare il re e la donna del Bianco.",
     "tag": "Lichess GJgmE"
    },
    {
     "l": 2,
     "s": "Dxb5",
     "tito": "Il pedone rimasto solo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;1kr5/pp6/1r6/1QP2q1p/2P5/5pP1/P6P/2KR1R2 w - - 1 2&quot;,&quot;prima&quot;:&quot;c5b6&quot;,&quot;sol&quot;:[&quot;f5b5&quot;],&quot;si&quot;:&quot;Il pedone in c4 è inchiodato e la donna bianca non aveva altri difensori.&quot;,&quot;altro&quot;:&quot;Chi difende la donna in b5? E può davvero riprendere?&quot;,&quot;id&quot;:&quot;sc16-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in c5 ha catturato in b6 e ha aperto la colonna c. Il pedone in c4, che difendeva la donna, è inchiodato dalla torre in c8 al re in c1.",
     "t": "Il Bianco ha appena accettato la torre in b6. Trova la risposta del Nero."
    },
    {
     "l": 3,
     "s": "22…&nbsp;Dxf1+ 23.&nbsp;Rxf1 Cxe3+ 24.&nbsp;Re2 Cxg4",
     "tito": "Un pedone che non può catturare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/p5pp/3bpr2/1p1nN3/3Pp3/PP2P1Pq/1B3P1P/3Q1RK1 w - -&quot;,&quot;prima&quot;:&quot;d1g4&quot;,&quot;linea&quot;:[&quot;h3f1&quot;,&quot;g1f1&quot;,&quot;d5e3&quot;,&quot;f1e2&quot;,&quot;e3g4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-21&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si sacrifica in f1 e porta il re sulla colonna f. Il cavallo dà scacco in e3 e attacca anche la donna in g4. Il pedone in f2 non può catturarlo, perché è inchiodato dalla torre in f6.",
     "t": "L’avversario ha appena mosso. La donna nera è attaccata da quella bianca, e il cavallo in d5 è pronto a saltare. Trova la combinazione.",
     "tag": "Lichess JYytB"
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 1,
     "s": "21.&nbsp;c4+ e5 22.&nbsp;cxb5",
     "tito": "Una spinta e due bersagli",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2br4/p3ppkp/6p1/1B6/2q5/2P5/5PPP/Q4RK1 b - -&quot;,&quot;prima&quot;:&quot;c4b5&quot;,&quot;linea&quot;:[&quot;c3c4&quot;,&quot;e7e5&quot;,&quot;c4b5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in c4 attacca la donna in b5 e apre la grande diagonale alla donna in a1, che dà scacco. Il Nero deve parare lo scacco e perde la donna.",
     "t": "L’avversario ha appena mosso. Il re nero è in g7 e la donna bianca in a1. Che cosa c’è in mezzo?",
     "tag": "Lichess aTxZi"
    },
    {
     "l": 2,
     "s": "La torre in d8 e l’alfiere in c8",
     "tito": "Il lavoro del pedone in d3",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1br2k1/1pp2ppp/8/n7/8/2qPP3/1R1N1PPP/1Q2KB1R b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d8&quot;,&quot;c8&quot;],&quot;si&quot;:&quot;Si aprono insieme la colonna d per la torre e la diagonale f5–b1 per l’alfiere.&quot;,&quot;aiuto&quot;:&quot;Immagina la scacchiera senza il pedone in d3. Quale pezzo usa la colonna d e quale la diagonale che arriva in b1?&quot;,&quot;id&quot;:&quot;sc16-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Quando il pedone cattura in c4, la torre in d8 vede il cavallo in d2 e l’alfiere può attaccare la donna da f5. Il sacrificio del cavallo aveva questo scopo.",
     "t": "Il Nero sacrifica il cavallo in c4 perché il pedone in d3 lo catturi. Tocca i due pezzi neri che si svegliano quando il pedone lascia d3."
    },
    {
     "l": 2,
     "s": "33.&nbsp;Txg4+ Rh7 34.&nbsp;Dxh3#",
     "tito": "Scacco dalla terza traversa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r5/1p1q1p2/p3b1k1/3pPp2/3P1Pp1/1P1Q2Rr/P3N2P/3R2K1 b - -&quot;,&quot;prima&quot;:&quot;c8h8&quot;,&quot;linea&quot;:[&quot;g3g4&quot;,&quot;g6h7&quot;,&quot;d3h3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-24&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura in g4 con scacco. Il pedone in f5 non può riprendere, perché è inchiodato dalla donna in d3. Intanto la torre ha lasciato libera la terza traversa e la donna dà matto in h3.",
     "t": "L’avversario ha appena mosso. La torre in g3 è attaccata. Trova il matto in due mosse.",
     "tag": "Lichess WGeT5"
    },
    {
     "l": 2,
     "s": "22.&nbsp;Axh7+ Rxh7 23.&nbsp;Dxg7#",
     "tito": "L’alfiere si toglie di mezzo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3q1rk1/pp3pbp/4p1BB/3b4/3P2Q1/2r4R/P4PPP/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;c3h3&quot;,&quot;linea&quot;:[&quot;g6h7&quot;,&quot;g8h7&quot;,&quot;g4g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-25&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere cattura in h7 con scacco e scopre la donna lungo la colonna g. L’alfiere in g7 è inchiodato al re e il matto in g7, protetto dall’alfiere in h6, non si può più evitare.",
     "t": "L’avversario ha appena mosso. La donna bianca guarda verso g7, ma la strada è chiusa. Trova il matto in due mosse.",
     "tag": "Lichess YlR2C"
    },
    {
     "l": 3,
     "s": "25…&nbsp;dxe3+ 26.&nbsp;Rc3 Txd3+",
     "tito": "Il pedone dà scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr4/1p3p2/p1p4p/8/PP1p4/2NQPq2/2PK4/1R6 w - -&quot;,&quot;prima&quot;:&quot;c3e2&quot;,&quot;linea&quot;:[&quot;d4e3&quot;,&quot;d2c3&quot;,&quot;d8d3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone cattura in e3 con scacco e scopre la torre in d8. La donna in d3 potrebbe prendere il pedone, ma è inchiodata al re. Quando il re si sposta, la torre prende la donna con scacco.",
     "t": "L’avversario ha appena mosso. La donna e il re del Bianco sono sulla colonna d, ma fra loro e la torre c’è un pedone. Trova la combinazione.",
     "tag": "Lichess ZGXHs"
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "g8",
     "tito": "La casa critica",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r2r1k2/pb2q3/1n2p2p/1p3R2/3p3P/1B1P2Q1/PPP3P1/4R1K1 b - - 0 2&quot;,&quot;sol&quot;:[&quot;g8&quot;],&quot;si&quot;:&quot;In g8 la donna sarebbe protetta dall’alfiere in b3.&quot;,&quot;aiuto&quot;:&quot;La donna si muove sulla colonna g. Dove potrebbe essere protetta?&quot;,&quot;id&quot;:&quot;sc16-27&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in g3 arriverebbe in g8 lungo la colonna g, protetta dall’alfiere in b3. Il pedone in e6 chiude la diagonale dell’alfiere.",
     "t": "La torre bianca ha appena dato scacco in f5. Tocca la casa in cui la donna darebbe matto se il pedone in e6 si spostasse."
    },
    {
     "l": 1,
     "s": "19.&nbsp;Te8#",
     "tito": "La torre che non può interporsi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/2p2Qpp/p7/1p6/3P2nq/1BP3bP/PP2R3/RNB3K1 b - -&quot;,&quot;prima&quot;:&quot;f8f7&quot;,&quot;linea&quot;:[&quot;e2e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre dà scacco in e8. L’unica difesa sarebbe mettere la torre nera in f8, ma l’alfiere in b3 la inchioda al re lungo la diagonale. È matto.",
     "t": "L’avversario ha appena mosso. Trova il matto in una mossa.",
     "tag": "Lichess KVdG6"
    },
    {
     "l": 2,
     "s": "La torre in e1 e l’alfiere in b3",
     "tito": "Due motivi per stare fermo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r2r1k2/pb2q3/1n2p2p/1p3R2/3p3P/1B1P2Q1/PPP3P1/4R1K1 b - - 0 2&quot;,&quot;sol&quot;:[&quot;e1&quot;,&quot;b3&quot;],&quot;si&quot;:&quot;Il pedone chiude insieme una colonna e una diagonale. Spostandosi perderebbe la donna oppure la partita.&quot;,&quot;aiuto&quot;:&quot;Cerca i pezzi bianchi che guardano la casa e6 lungo una colonna e lungo una diagonale.&quot;,&quot;id&quot;:&quot;sc16-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulla colonna e la torre in e1 prenderebbe la donna in e7. Sulla diagonale l’alfiere in b3 proteggerebbe g8, e la donna bianca vi darebbe matto.",
     "t": "Il pedone nero in e6 può catturare la torre in f5, ma sarebbe un errore. Tocca i due pezzi bianchi la cui linea si aprirebbe."
    },
    {
     "l": 2,
     "s": "24…&nbsp;Dxh3+ 25.&nbsp;Rg1 Dxg2#",
     "tito": "Un alfiere che non difende",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2b2bk1/p2q2p1/1p1p3p/3P3Q/4N3/6PP/PPr3BK/5R2 w - -&quot;,&quot;prima&quot;:&quot;h5g6&quot;,&quot;linea&quot;:[&quot;d7h3&quot;,&quot;h2g1&quot;,&quot;h3g2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-30&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in g2 sembra proteggere h3, ma la torre in c2 lo inchioda al re. La donna cattura il pedone con scacco e poi dà matto in g2.",
     "t": "L’avversario ha appena mosso. Trova il matto in due mosse.",
     "tag": "Lichess lK3VV"
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 1,
     "s": "c4, d4, f7",
     "tito": "Gli ostacoli",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;1r1r4/1b3pk1/5qp1/pP1p3p/2pN3P/3nP1P1/PQR2PB1/3R2K1 w - -&quot;,&quot;sol&quot;:[&quot;c4&quot;,&quot;d4&quot;,&quot;f7&quot;],&quot;si&quot;:&quot;Un pezzo per ogni linea. La combinazione li elimina tutti e tre.&quot;,&quot;aiuto&quot;:&quot;Percorri le tre linee una alla volta, partendo dalla donna in b2.&quot;,&quot;id&quot;:&quot;sc16-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in d4 chiude la diagonale b2–g7, il pedone in c4 la colonna c e il pedone in f7 la settima traversa.",
     "t": "Il Bianco vuole usare la diagonale b2–g7, la colonna c fino a c7 e la settima traversa da c7 a g7. Tocca i pezzi che chiudono queste tre linee, senza contare la donna nera e l’alfiere in b7."
    },
    {
     "l": 1,
     "s": "15.&nbsp;Cc7+ Txc7 16.&nbsp;Td8#",
     "tito": "La colonna d",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1kbnr/p4pp1/2bpp2p/2QN4/1p2P2B/5N2/PPP2PPP/1K1RR3 b k -&quot;,&quot;prima&quot;:&quot;d6c5&quot;,&quot;linea&quot;:[&quot;d5c7&quot;,&quot;c8c7&quot;,&quot;d1d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in d5 chiude la colonna alla torre. Si sposta con scacco in c7, e qualunque sia la risposta la torre arriva in d8. L’alfiere in h4 la protegge.",
     "t": "L’avversario ha appena mosso. La torre in d1 è dietro il cavallo. Trova il matto in due mosse.",
     "tag": "Lichess 8KaNx"
    },
    {
     "l": 1,
     "s": "29…&nbsp;Cb2+ 30.&nbsp;Txb2 Tc1#",
     "tito": "Una colonna per la torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/3p2pp/2r5/1N6/P1n5/4p1P1/3bP3/R2K1R2 w - -&quot;,&quot;prima&quot;:&quot;a1a2&quot;,&quot;linea&quot;:[&quot;c4b2&quot;,&quot;a2b2&quot;,&quot;c6c1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo lascia c4 con scacco e apre la colonna c. La torre bianca deve prenderlo, e la torre nera dà matto in c1, protetta dall’alfiere in d2.",
     "t": "L’avversario ha appena mosso. La torre in c6 guarda la prima traversa, ma non ci arriva. Trova il matto in due mosse.",
     "tag": "Lichess VAwYk"
    },
    {
     "l": 2,
     "s": "19.&nbsp;Ce7+ Dxe7 20.&nbsp;Dh7#",
     "tito": "Una diagonale per la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/1b3pp1/pp2p1Np/3n2q1/P2P4/2NQ4/1PB2PPP/R3R1K1 b - -&quot;,&quot;prima&quot;:&quot;d5c3&quot;,&quot;linea&quot;:[&quot;g6e7&quot;,&quot;g5e7&quot;,&quot;d3h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in g6 chiude la diagonale d3–h7. Dà scacco in e7 e la libera. Dopo la cattura la donna arriva in h7, protetta dall’alfiere in c2.",
     "t": "L’avversario ha appena mosso. La donna in d3 e l’alfiere in c2 sono sulla stessa diagonale. Trova il matto in due mosse.",
     "tag": "Lichess wjOZz"
    },
    {
     "l": 2,
     "s": "21…&nbsp;Cf1+ 22.&nbsp;Txf1 Dg2#",
     "tito": "Togliersi dalla colonna g",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr1b1r/Q1p3q1/2pp4/8/3P4/2P1BNnp/PP3P2/R3R1K1 w - -&quot;,&quot;prima&quot;:&quot;g1h2&quot;,&quot;linea&quot;:[&quot;g3f1&quot;,&quot;e1f1&quot;,&quot;g7g2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo nero dà scacco in f1 e libera la colonna g. La torre lo cattura, la donna scende in g2 protetta dal pedone in h3 ed è matto.",
     "t": "L’avversario ha appena mosso. La donna nera è in g7, lontana dal re bianco. Trova il matto in due mosse.",
     "tag": "Lichess yV2bG"
    },
    {
     "l": 2,
     "s": "27.&nbsp;Dc6+ Dc7 28.&nbsp;Ta8#",
     "tito": "Il posto occupato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;Q1kr2r1/2q2p1p/1p1p1p1b/3P4/2P3n1/5N2/1P3RPP/R5K1 b - -&quot;,&quot;prima&quot;:&quot;c7b8&quot;,&quot;linea&quot;:[&quot;a8c6&quot;,&quot;b8c7&quot;,&quot;a1a8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-36&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in a8 sta sulla casa che serve alla torre. Si sposta in c6 con scacco, e il Nero deve coprirsi con la donna. La colonna a e la casa a8 ora sono libere per la torre.",
     "t": "L’avversario ha appena mosso. Donna e torre bianche sono sulla colonna a. Trova il matto in due mosse.",
     "tag": "Lichess W6sbz"
    },
    {
     "l": 3,
     "s": "29.&nbsp;Cxh6+ gxh6 30.&nbsp;Ae6",
     "tito": "Sgomberare per inchiodare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r4k1/pr3qp1/7p/4Q3/2pP2N1/P1P3PB/1P3P1P/6K1 b - -&quot;,&quot;prima&quot;:&quot;b7b2&quot;,&quot;linea&quot;:[&quot;g4h6&quot;,&quot;g7h6&quot;,&quot;h3e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in g4 chiude la diagonale all’alfiere in h3. Cattura un pedone con scacco e la apre. Dopo la presa l’alfiere va in e6, protetto dalla donna, e inchioda la donna nera al re.",
     "t": "L’avversario ha appena mosso. La donna nera e il re sono sulla stessa diagonale. Trova la combinazione.",
     "tag": "Lichess zjYMz"
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Si può sgombrare una linea solo spostando un proprio pezzo.&quot;,0,&quot;Si può anche costringere un pezzo avversario a catturare e a lasciare la linea.&quot;],[&quot;Lo sgombero riesce meglio se il pezzo si sposta con scacco.&quot;,1,&quot;L’avversario non ha tempo per organizzare la difesa.&quot;],[&quot;Un pezzo può essere d’intralcio anche se occupa la casa di arrivo.&quot;,1,&quot;In quel caso si parla di sgomberare una casa.&quot;],[&quot;Un cavallo che chiude una linea non può mai liberarla con guadagno di tempo.&quot;,0,&quot;Il cavallo cambia sempre linea, quindi spesso la libera dando scacco.&quot;]],&quot;id&quot;:&quot;sc16-38&quot;}\"></div>",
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
     "s": "17…&nbsp;Cf3+ 18.&nbsp;gxf3 Dh2#",
     "tito": "Il cavallo salta in f3",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1r1k1/1pq2pbp/p5p1/3Pn3/P2BP1n1/2NB4/1P2NPPP/2RQ1RK1 w - -&quot;,&quot;prima&quot;:&quot;h2h3&quot;,&quot;linea&quot;:[&quot;e5f3&quot;,&quot;g2f3&quot;,&quot;c7h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco in f3 e libera la diagonale c7–h2. Il pedone deve riprenderlo, e la donna dà matto in h2, protetta dal cavallo in g4.",
     "t": "L’avversario ha appena mosso. La donna in c7 guarda h2, ma qualcosa la ferma. Trova il matto in due mosse.",
     "tag": "Lichess HE9u3"
    },
    {
     "l": 1,
     "s": "16.&nbsp;dxc6#",
     "tito": "Una diagonale che si libera passando",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q2nr/pppbk3/4ppB1/3Pp2p/1Q1n2pB/P7/1PP2PPP/RN3RK1 b - -&quot;,&quot;prima&quot;:&quot;c7c5&quot;,&quot;linea&quot;:[&quot;d5c6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone cattura en passant e il pedone nero in c5 esce dalla scacchiera. Era l’ostacolo fra la donna in b4 e il re in e7, sulla stessa diagonale. Lo scacco che si scopre è matto.",
     "t": "Il Nero ha appena spinto il pedone di due case, accanto a quello bianco. Trova il matto in una mossa.",
     "tag": "Lichess ApspH"
    },
    {
     "l": 2,
     "s": "Ac4#",
     "tito": "La cattura che fa perdere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r4/1p1r4/p2Pkpp1/2p1np2/4pP2/1P5P/P1PRB1P1/2K1R3 b - f3 0 1&quot;,&quot;prima&quot;:&quot;e4f3&quot;,&quot;sol&quot;:[&quot;e2c4&quot;],&quot;si&quot;:&quot;La colonna e è aperta. Il cavallo in e5 è inchiodato e il re non ha case.&quot;,&quot;no&quot;:{&quot;e2f3&quot;:&quot;Riprendere il pedone è regolare, ma il Nero ha il tempo di salvarsi.&quot;,&quot;g2f3&quot;:&quot;Riprendere il pedone è regolare, ma il Nero ha il tempo di salvarsi.&quot;},&quot;altro&quot;:&quot;Fra la torre in e1 e il re è rimasto un solo pezzo bianco. Spostalo dando scacco.&quot;,&quot;id&quot;:&quot;sc16-41&quot;}\"></div>",
     "nr": 1,
     "sv": "La presa en passant ha tolto il pedone dalla colonna e. L’alfiere si sposta dando scacco, e il cavallo in e5 non può catturarlo perché ora è inchiodato dalla torre in e1.",
     "t": "Il Nero ha appena catturato en passant. Dai matto in una mossa."
    },
    {
     "l": 2,
     "s": "21…&nbsp;Ag1+ 22.&nbsp;Axh3 Dh2#",
     "tito": "Un alfiere, due linee",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r7/ppq1k3/2p1pn2/6p1/2B5/1QN1P2r/PP3P1b/3R1R1K w - -&quot;,&quot;prima&quot;:&quot;c4e6&quot;,&quot;linea&quot;:[&quot;h2g1&quot;,&quot;e6h3&quot;,&quot;c7h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-42&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere va in g1 e apre due linee, la colonna h per la torre e la diagonale c7–h2 per la donna. Lo scacco è della torre. Comunque il Bianco lo pari, la donna dà matto in h2.",
     "t": "L’avversario ha appena mosso. Tocca al Nero, e la torre in h3 è attaccata. Trova il matto in due mosse.",
     "tag": "Lichess 0xzkY"
    },
    {
     "l": 2,
     "s": "26.&nbsp;Txg6+ fxg6 27.&nbsp;Tf8#",
     "tito": "Il pedone guardiano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1r2b1k1/5p1p/4pRBQ/p2p4/8/2q5/Pr4PP/5RK1 b - -&quot;,&quot;prima&quot;:&quot;h7g6&quot;,&quot;linea&quot;:[&quot;f6g6&quot;,&quot;f7g6&quot;,&quot;f1f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-43&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura in g6 con scacco. Se il pedone in f7 riprende, lascia la colonna f e la torre in f1 dà matto in f8.",
     "t": "L’avversario ha appena mosso. Il pedone in f7 chiude la colonna alle torri. Trova il matto in due mosse.",
     "tag": "Lichess Kgtxf"
    },
    {
     "l": 3,
     "s": "22…&nbsp;Dxg2+ 23.&nbsp;Txg2 Te1+ 24.&nbsp;Tf1 Txf1#",
     "tito": "La donna in mezzo a due strade",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;k3r2r/pp3R1p/2bQ2p1/8/4q3/1BP5/PP4PP/6RK w - -&quot;,&quot;prima&quot;:&quot;c3c4&quot;,&quot;linea&quot;:[&quot;e4g2&quot;,&quot;g1g2&quot;,&quot;e8e1&quot;,&quot;f7f1&quot;,&quot;e1f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc16-44&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna in e4 chiude sia la diagonale dell’alfiere in c6 sia la colonna della torre in e8. Si sacrifica in g2 e le apre tutte e due. La torre bianca che la cattura è inchiodata al re dall’alfiere e non può tornare in g1 a difendere.",
     "t": "L’avversario ha appena mosso. La donna nera è al centro, davanti a due suoi pezzi. Trova il matto in tre mosse.",
     "tag": "Lichess MBsJJ"
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 2,
     "s": "d3, e2, e4, f2, f3, f4, g5, h6",
     "tito": "Le case della donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/3q2p1/p2bp2p/3p1r2/1p1Pp3/3bQ1PP/PP1B1rB1/1N2R1RK w - - 0 26&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d3&quot;,&quot;e2&quot;,&quot;e4&quot;,&quot;f2&quot;,&quot;f3&quot;,&quot;f4&quot;,&quot;g5&quot;,&quot;h6&quot;],&quot;si&quot;:&quot;Otto case e nessuna sicura. L’ultima libera era g5, tolta dal pedone in h6.&quot;,&quot;aiuto&quot;:&quot;Sono otto. Segui le otto direzioni della donna e conta anche i pezzi neri che può catturare.&quot;,&quot;id&quot;:&quot;sc16-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Le case sono otto, contando le catture, ma ognuna è controllata da un pezzo nero. Finché resta in e3 la donna è difesa, ma non può più muoversi senza essere catturata.",
     "t": "È la posizione in cui il Bianco abbandonò. Tocca tutte le case in cui la donna in e3 può andare, catture comprese, e controlla per ognuna quale pezzo nero la catturerebbe."
    },
    {
     "l": 2,
     "s": "Txf2",
     "tito": "Che cosa ha comprato il cavallo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r4rk1/3q2pp/p2bp3/1b1p3n/1p1Pp3/6PP/PP1B1PBK/1NRQ2R1 w - - 0 21&quot;,&quot;prima&quot;:&quot;d1h5&quot;,&quot;sol&quot;:[&quot;f8f2&quot;],&quot;si&quot;:&quot;La torre nella seconda traversa vale più del cavallo perduto, perché i pezzi bianchi non riescono a muoversi.&quot;,&quot;altro&quot;:&quot;Quale colonna si è aperta quando il pedone nero ha lasciato f5? Fin dove può arrivare la torre?&quot;,&quot;id&quot;:&quot;sc16-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha dato un cavallo per aprire la colonna f. La torre entra nella seconda traversa, prende un secondo pedone, attacca l’alfiere in g2 e lega i pezzi bianchi.",
     "t": "Il Bianco ha preso il cavallo in h5. Gioca la mossa che sfrutta la linea appena aperta."
    },
    {
     "l": 2,
     "s": "Th2#",
     "tito": "L’ultima linea",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;6k1/5q2/p2bp2p/3p2pP/1p1Pp1P1/3bQr2/PP1B1rB1/1N2R1RK w - - 1 29&quot;,&quot;prima&quot;:&quot;g2f3&quot;,&quot;sol&quot;:[&quot;f2h2&quot;],&quot;si&quot;:&quot;La torre arriva in h2 lungo la seconda traversa ed è protetta dall’alfiere in d6.&quot;,&quot;altro&quot;:&quot;Quale linea si è aperta quando l’alfiere ha lasciato g2?&quot;,&quot;id&quot;:&quot;sc16-47&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere bianco ha lasciato g2 e la seconda traversa è aperta. In h2 la torre è protetta dall’alfiere in d6, perché anche i pedoni bianchi hanno lasciato la diagonale.",
     "t": "Il Bianco ha appena catturato in f3. Dai matto in una mossa."
    },
    {
     "l": 3,
     "s": "T5f3",
     "tito": "L’alfiere inchiodato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;6k1/3q2p1/p2bp2p/3p1r2/1p1Pp3/3bQ1PP/PP1B1rB1/1N2R1RK w - - 0 26&quot;,&quot;prima&quot;:&quot;h1h2&quot;,&quot;sol&quot;:[&quot;f5f3&quot;],&quot;si&quot;:&quot;La donna è attaccata e l’alfiere in g2 è inchiodato dall’altra torre.&quot;,&quot;altro&quot;:&quot;Cerca una mossa che attacchi la donna su una casa che il Bianco crede di difendere.&quot;,&quot;id&quot;:&quot;sc16-48&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre attacca la donna. L’alfiere in g2 non può catturarla, perché dietro di lui, sulla seconda traversa, il re in h2 è nel mirino della torre in f2. La donna non ha case sicure.",
     "t": "Il Bianco ha provato a spostare il re in h2. Trova la mossa che vince la donna."
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 1,
     "s": "f7, g7, h7",
     "tito": "Le crepe dell’arrocco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r2q1rk1/pp6/2ppppp1/4p3/1b2PP2/2NP4/PPP3PP/R2Q1RK1 w - - 0 15&quot;,&quot;sol&quot;:[&quot;f7&quot;,&quot;g7&quot;,&quot;h7&quot;],&quot;si&quot;:&quot;Lo scudo di pedoni non c’è più. È la debolezza che guida il piano del Bianco.&quot;,&quot;aiuto&quot;:&quot;Confronta i due arrocchi. Quali case della settima traversa sono vicine al re nero?&quot;,&quot;id&quot;:&quot;sc16-49&quot;}\"></div>",
     "nr": 1,
     "sv": "I pedoni sono finiti in e6, f6 e g6. Il re dovrà difendersi da solo, e il Bianco aprirà la colonna f per attaccare proprio lì.",
     "t": "È la posizione dopo quattordici mosse. Tocca le tre case vuote davanti al re nero, da cui sono spariti i pedoni dell’arrocco."
    },
    {
     "l": 2,
     "s": "Dxf8+",
     "tito": "Il momento giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5r1r/pp2q1k1/2p3P1/3ppQpP/8/2PP1R2/P1P2R2/6K1 w - - 0 28&quot;,&quot;sol&quot;:[&quot;f5f8&quot;],&quot;si&quot;:&quot;La donna viene ripresa, ma le due torri bianche entrano nell’ottava traversa.&quot;,&quot;altro&quot;:&quot;Conta i pezzi sulla colonna f, da una parte e dall’altra.&quot;,&quot;id&quot;:&quot;sc16-50&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la presa in f8 le torri ricatturano una dopo l’altra. Il Bianco cambia la donna per le due torri e prepara la spinta in h6.",
     "t": "Il Nero ha appena catturato in g5 e la colonna f è aperta. Trova la mossa con cui Tarrasch cominciò la combinazione finale."
    },
    {
     "l": 2,
     "s": "h6+",
     "tito": "La spinta decisiva",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5q2/pp4k1/2p3P1/3pp1pP/8/2PP4/P1P2R2/6K1 w - - 0 30&quot;,&quot;sol&quot;:[&quot;h5h6&quot;],&quot;si&quot;:&quot;Il re non può difendere la donna e fermare i pedoni nello stesso tempo.&quot;,&quot;no&quot;:{&quot;f2f8&quot;:&quot;Dopo la presa del re il Bianco ha solo pedoni, e il Nero può ancora difendersi.&quot;},&quot;altro&quot;:&quot;Cerca uno scacco che costringa il re ad abbandonare la donna.&quot;,&quot;id&quot;:&quot;sc16-51&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re è il solo difensore della donna in f8. Se cattura in h6 o in g6, la torre prende la donna. Se si sposta in g8 segue un altro scacco in h7.",
     "t": "Il Nero ha una donna contro una torre. Trova la mossa che lo fece abbandonare."
    },
    {
     "l": 1,
     "s": "30. h6+ Rg8 31. h7+ Rg7 32. Txf8 Rxf8 33. h8=D+",
     "tito": "Il finale mai giocato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;5q2/pp4k1/2p3P1/3pp1pP/8/2PP4/P1P2R2/6K1 w - - 0 30&quot;,&quot;mosse&quot;:[&quot;h5h6&quot;,&quot;g7g8&quot;,&quot;h6h7&quot;,&quot;g8g7&quot;,&quot;f2f8&quot;,&quot;g7f8&quot;,&quot;h7h8q&quot;],&quot;si&quot;:&quot;Il Bianco ha una donna nuova contro un re e pochi pedoni.&quot;,&quot;id&quot;:&quot;sc16-52&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in h7 è protetto da quello in g6, quindi il re non può fermarlo.",
     "t": "Janowski abbandonò prima di giocare queste mosse. Eseguile sulla scacchiera per vedere la promozione. 30. h6+ Rg8 31. h7+ Rg7 32. Txf8 Rxf8 33. h8=D+"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc16.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Nove posizioni giocate su Lichess, dalla più facile alla più difficile. In ognuna c’è un’inchiodatura da creare o una linea da aprire.",
    "es": [
     {
      "l": 1,
      "s": "15…&nbsp;Cg3#",
      "tito": "Un pedone che non può catturare",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/pp3ppp/8/3p4/1Q2nP1q/4bN2/PPP1B1PP/RN3R1K b - -&quot;,&quot;linea&quot;:[&quot;e4g3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo dà scacco in g3. Il pedone in h2 potrebbe prenderlo, ma è inchiodato al re dalla donna in h4. La casa g1 è controllata dall’alfiere in e3 e il re non ha dove andare.&quot;,&quot;id&quot;:&quot;sc16-53&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo dà scacco in g3. Il pedone in h2 potrebbe prenderlo, ma è inchiodato al re dalla donna in h4. La casa g1 è controllata dall’alfiere in e3 e il re non ha dove andare.",
      "t": "Tocca al Nero. Il re bianco è chiuso nell’angolo. Dai matto in una mossa.",
      "tag": "Lichess C74J4"
     },
     {
      "l": 1,
      "s": "16…&nbsp;Dxh3#",
      "tito": "La lunga diagonale",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/pb3ppp/8/4N3/7q/2NPb2P/PPP3P1/R2Q1R1K b - -&quot;,&quot;linea&quot;:[&quot;h4h3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna cattura in h3. Il pedone in g2 non può riprendere, perché l’alfiere in b7 lo inchioda al re in h1. L’alfiere in e3 toglie al re la casa g1.&quot;,&quot;id&quot;:&quot;sc16-54&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna cattura in h3. Il pedone in g2 non può riprendere, perché l’alfiere in b7 lo inchioda al re in h1. L’alfiere in e3 toglie al re la casa g1.",
      "t": "Tocca al Nero. Dai matto in una mossa.",
      "tag": "Lichess Otm4F"
     },
     {
      "l": 1,
      "s": "12…&nbsp;Ah6 13.&nbsp;Dxh6 Cxh6",
      "tito": "Donna e re sulla stessa diagonale",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/ppqpppbp/6p1/4P3/3N2n1/2N5/PPPQ2PP/2KR1BBR b - -&quot;,&quot;linea&quot;:[&quot;g7h6&quot;,&quot;d2h6&quot;,&quot;g4h6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere inchioda la donna in d2 al re in c1. La donna può muoversi solo sulla diagonale, e ogni casa è controllata dal Nero. Il meno peggio è prendere l’alfiere, ma il cavallo riprende.&quot;,&quot;id&quot;:&quot;sc16-55&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere inchioda la donna in d2 al re in c1. La donna può muoversi solo sulla diagonale, e ogni casa è controllata dal Nero. Il meno peggio è prendere l’alfiere, ma il cavallo riprende.",
      "t": "Tocca al Nero. Trova la mossa che vince la donna bianca.",
      "tag": "Lichess W79uK"
     },
     {
      "l": 2,
      "s": "24…&nbsp;Tg6 25.&nbsp;Dxg6 hxg6",
      "tito": "La colonna g",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;b2n2k1/4q1pp/r7/p1p1p1Q1/2PpN3/P2P1P1P/5P2/1R2R1K1 b - -&quot;,&quot;linea&quot;:[&quot;a6g6&quot;,&quot;g5g6&quot;,&quot;h7g6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre inchioda la donna al re lungo la colonna g. La donna non può nemmeno catturare quella nera in e7, perché dovrebbe lasciare la colonna. Può solo prendere la torre, e il pedone in h7 riprende.&quot;,&quot;id&quot;:&quot;sc16-56&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre inchioda la donna al re lungo la colonna g. La donna non può nemmeno catturare quella nera in e7, perché dovrebbe lasciare la colonna. Può solo prendere la torre, e il pedone in h7 riprende.",
      "t": "Tocca al Nero. La donna bianca e il suo re sono sulla stessa colonna. Trova la mossa che vince la donna.",
      "tag": "Lichess KTHcc"
     },
     {
      "l": 2,
      "s": "21.&nbsp;cxd5+ Txd5 22.&nbsp;Ac4",
      "tito": "La torre attirata in d5",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1ppr1pbp/p1n1k1p1/3np3/2P5/1P2P2P/PB2BPP1/3R2K1 w - -&quot;,&quot;linea&quot;:[&quot;c4d5&quot;,&quot;d7d5&quot;,&quot;e2c4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone cattura il cavallo con scacco e attira la torre in d5. Adesso torre e re sono sulla stessa diagonale e l’alfiere in c4 inchioda la torre, che è attaccata anche dalla torre in d1.&quot;,&quot;id&quot;:&quot;sc16-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone cattura il cavallo con scacco e attira la torre in d5. Adesso torre e re sono sulla stessa diagonale e l’alfiere in c4 inchioda la torre, che è attaccata anche dalla torre in d1.",
      "t": "Tocca al Bianco. Il re nero è al centro della scacchiera. Trova la sequenza che guadagna materiale.",
      "tag": "Lichess yzznW"
     },
     {
      "l": 2,
      "s": "19.&nbsp;Txc7+ Dxc7 20.&nbsp;Tc1",
      "tito": "La donna attirata in c7",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k4r/ppr2pp1/1q3n1p/3p4/3P1QPP/3P1P2/PP6/1KR4R w - -&quot;,&quot;linea&quot;:[&quot;c1c7&quot;,&quot;b6c7&quot;,&quot;h1c1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre cattura in c7 con scacco. È protetta dalla donna in f4, quindi il re non può riprendere. La donna nera sì, ma finisce davanti al suo re sulla colonna c, e la seconda torre la inchioda.&quot;,&quot;id&quot;:&quot;sc16-58&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre cattura in c7 con scacco. È protetta dalla donna in f4, quindi il re non può riprendere. La donna nera sì, ma finisce davanti al suo re sulla colonna c, e la seconda torre la inchioda.",
      "t": "Tocca al Bianco. Il re nero è in c8. Trova la sequenza che vince la donna.",
      "tag": "Lichess d2TjR"
     },
     {
      "l": 3,
      "s": "11.&nbsp;Cf6+ gxf6 12.&nbsp;Dd8#",
      "tito": "La colonna d",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1kbnr/p1B2ppp/p3p3/2qN4/4P3/2P5/P4PPP/R2QK1NR w KQkq -&quot;,&quot;linea&quot;:[&quot;d5f6&quot;,&quot;g7f6&quot;,&quot;d1d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna vorrebbe andare in d8, dove sarebbe protetta dall’alfiere in c7, ma il cavallo in d5 le chiude la strada. Il cavallo si sposta in f6 con scacco, e qualunque risposta permette il matto.&quot;,&quot;id&quot;:&quot;sc16-59&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna vorrebbe andare in d8, dove sarebbe protetta dall’alfiere in c7, ma il cavallo in d5 le chiude la strada. Il cavallo si sposta in f6 con scacco, e qualunque risposta permette il matto.",
      "t": "Tocca al Bianco. Il re nero non ha ancora arroccato. Trova il matto in due mosse.",
      "tag": "Lichess X6oT4"
     },
     {
      "l": 3,
      "s": "27…&nbsp;Th1+ 28.&nbsp;Cxh1 Dh2#",
      "tito": "La casa h2",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b4q/4k3/pp1pP1p1/2pP1p2/P1P2Pn1/2Q3N1/1P4Br/R4RK1 b - -&quot;,&quot;linea&quot;:[&quot;h2h1&quot;,&quot;g3h1&quot;,&quot;h8h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;In h2 c’è la torre, proprio dove la donna darebbe matto. La torre si sacrifica in h1 con scacco e il Bianco deve prenderla. La donna scende lungo la colonna h, protetta dal cavallo in g4.&quot;,&quot;id&quot;:&quot;sc16-60&quot;}\"></div>",
      "nr": 1,
      "sv": "In h2 c’è la torre, proprio dove la donna darebbe matto. La torre si sacrifica in h1 con scacco e il Bianco deve prenderla. La donna scende lungo la colonna h, protetta dal cavallo in g4.",
      "t": "Tocca al Nero. La donna è in h8, la torre in h2. Trova il matto in due mosse.",
      "tag": "Lichess zkf5S"
     },
     {
      "l": 3,
      "s": "14.&nbsp;Th8+ Cxh8 15.&nbsp;Dh7#",
      "tito": "La casa h7",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b2rk1/ppp3bR/1n2pqn1/6NQ/3P1p2/8/PPP3P1/RNB1K3 w Q -&quot;,&quot;linea&quot;:[&quot;h7h8&quot;,&quot;g6h8&quot;,&quot;h5h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre lascia libera la casa h7 andando in h8 con scacco. Il Nero deve catturarla, e la donna arriva in h7 protetta dal cavallo in g5.&quot;,&quot;id&quot;:&quot;sc16-61&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre lascia libera la casa h7 andando in h8 con scacco. Il Nero deve catturarla, e la donna arriva in h7 protetta dal cavallo in g5.",
      "t": "Tocca al Bianco. Torre e donna sono sulla colonna h, ma nell’ordine sbagliato. Trova il matto in due mosse.",
      "tag": "Lichess PgSNX"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: inchiodature e linee aperte",
  "gruppi": [
   {
    "istr": "Venti problemi di Lichess, dal più facile al più difficile. L’avversario muove, poi tocca a te. Chiediti quale pezzo è inchiodato, quale potrebbe diventarlo e quale linea conviene aprire.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r3/r3p1kp/pp2Bn2/2pP2Np/2P2P2/5K2/PP6/6R1 b - -&quot;,&quot;prima&quot;:&quot;g7f8&quot;,&quot;linea&quot;:[&quot;g5h7&quot;,&quot;f6h7&quot;,&quot;g1g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo lascia la colonna g e attira quello nero, che difendeva g8. La torre dà matto protetta dall’alfiere.&quot;,&quot;id&quot;:&quot;li-cWICx&quot;,&quot;tit&quot;:&quot;Lichess cWICx · difficoltà 645&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/pp3ppk/2q4p/3r1r2/1Q6/2B1P1Pb/PP2BP1P/R2R2K1 w - -&quot;,&quot;prima&quot;:&quot;b4f8&quot;,&quot;linea&quot;:[&quot;d5d1&quot;,&quot;e2d1&quot;,&quot;c6g2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre in d5 chiudeva la grande diagonale alla donna. Cambiandosi con scacco l’ha aperta fino a g2.&quot;,&quot;id&quot;:&quot;li-2oFtm&quot;,&quot;tit&quot;:&quot;Lichess 2oFtm · difficoltà 790&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2brqk1/1pp2pp1/p1b1p1np/4P3/3PN3/3Q1N2/PPB2PPP/3RR1K1 b - -&quot;,&quot;prima&quot;:&quot;g6f4&quot;,&quot;linea&quot;:[&quot;e4f6&quot;,&quot;g7f6&quot;,&quot;d3h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in e4 chiudeva la diagonale d3–h7. Lo scacco in f6 la libera con guadagno di tempo.&quot;,&quot;id&quot;:&quot;li-Rcwfh&quot;,&quot;tit&quot;:&quot;Lichess Rcwfh · difficoltà 879&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3k1/5pp1/4p2p/3P4/1pB1P3/2r2PP1/4Q2P/6K1 w - -&quot;,&quot;prima&quot;:&quot;c4a6&quot;,&quot;linea&quot;:[&quot;c3c1&quot;,&quot;g1f2&quot;,&quot;c8c2&quot;,&quot;e2c2&quot;,&quot;c1c2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La prima torre lascia la terza traversa con scacco, la seconda entra in c2 e inchioda la donna al re.&quot;,&quot;id&quot;:&quot;li-ssxT4&quot;,&quot;tit&quot;:&quot;Lichess ssxT4 · difficoltà 1052&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5b1k/ppq1r1p1/2r2p1p/3Q4/3p1PPP/P1P3B1/1P2R3/4R1K1 w - -&quot;,&quot;prima&quot;:&quot;d5d4&quot;,&quot;linea&quot;:[&quot;e7e2&quot;,&quot;e1e2&quot;,&quot;f8c5&quot;,&quot;d4c5&quot;,&quot;c6c5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre in e7 chiudeva la diagonale all’alfiere in f8. Dopo il cambio l’alfiere va in c5 e inchioda la donna al re.&quot;,&quot;id&quot;:&quot;li-a4L0q&quot;,&quot;tit&quot;:&quot;Lichess a4L0q · difficoltà 1190&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7r/5kpp/p2r1pn1/1p5Q/4R3/1N6/2q2PPP/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;c2b3&quot;,&quot;linea&quot;:[&quot;e4e7&quot;,&quot;f7g8&quot;,&quot;e7e8&quot;,&quot;g6f8&quot;,&quot;e8f8&quot;,&quot;g8f8&quot;,&quot;h5e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in g6 è legato alla difesa del re. Le torri attirano il re in f8 e la donna dà matto in e8.&quot;,&quot;id&quot;:&quot;li-xUoDH&quot;,&quot;tit&quot;:&quot;Lichess xUoDH · difficoltà 1220&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r3r1/1pp2Qpk/2qp1pRp/5P2/4P3/2P4P/6P1/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;c6c3&quot;,&quot;linea&quot;:[&quot;g6h6&quot;,&quot;h7h6&quot;,&quot;f7g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone in g7 è inchiodato dalla donna in f7. Il re deve catturare in h6 e la donna dà matto.&quot;,&quot;id&quot;:&quot;li-cku8M&quot;,&quot;tit&quot;:&quot;Lichess cku8M · difficoltà 1231&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6rk/pbq3rQ/1p3B2/4PP2/1p1pP3/P2R1N2/5K1P/8 b - -&quot;,&quot;prima&quot;:&quot;h8h7&quot;,&quot;linea&quot;:[&quot;f3g5&quot;,&quot;g7g5&quot;,&quot;d3h3&quot;,&quot;g5h5&quot;,&quot;h3h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in f3 chiudeva la terza traversa. Lo scacco in g5 la apre e la torre arriva sulla colonna h.&quot;,&quot;id&quot;:&quot;li-0s3vJ&quot;,&quot;tit&quot;:&quot;Lichess 0s3vJ · difficoltà 1314&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;Rnkr3r/8/2Q2p2/2P1qp2/7p/1Pp2PP1/4P1K1/R7 b - -&quot;,&quot;prima&quot;:&quot;e5c7&quot;,&quot;linea&quot;:[&quot;a8b8&quot;,&quot;c8b8&quot;,&quot;a1a8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre in a8 si sacrifica e libera la colonna per la seconda torre, mentre il re è attirato in b8.&quot;,&quot;id&quot;:&quot;li-7axEK&quot;,&quot;tit&quot;:&quot;Lichess 7axEK · difficoltà 1341&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r7/1p4kp/2p3p1/q7/3Pp3/8/7P/1QKR2R1 w - -&quot;,&quot;prima&quot;:&quot;b1e4&quot;,&quot;linea&quot;:[&quot;a5c3&quot;,&quot;e4c2&quot;,&quot;a8a1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna lascia la colonna a con scacco. La donna bianca che si interpone è inchiodata e la torre dà matto in a1.&quot;,&quot;id&quot;:&quot;li-KqPZ0&quot;,&quot;tit&quot;:&quot;Lichess KqPZ0 · difficoltà 1402&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2R5/5pkp/P5p1/6n1/8/2P3rP/1r4P1/R4BK1 w - -&quot;,&quot;prima&quot;:&quot;a6a7&quot;,&quot;linea&quot;:[&quot;g5f3&quot;,&quot;g1h1&quot;,&quot;g3h3&quot;,&quot;g2h3&quot;,&quot;b2h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone in g2 è inchiodato dalla torre in g3, quindi il cavallo può entrare in f3. Poi si apre la strada verso h2.&quot;,&quot;id&quot;:&quot;li-t03WJ&quot;,&quot;tit&quot;:&quot;Lichess t03WJ · difficoltà 1686&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/4pr1p/p3Q1pB/1p5n/8/PBN3qP/1PP4b/3R3K b - -&quot;,&quot;prima&quot;:&quot;h5f4&quot;,&quot;linea&quot;:[&quot;e6f7&quot;,&quot;f8f7&quot;,&quot;d1d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Dopo la presa in f7 la torre nera è inchiodata dall’alfiere e non può tornare in f8. La torre bianca dà matto.&quot;,&quot;id&quot;:&quot;li-NGGXX&quot;,&quot;tit&quot;:&quot;Lichess NGGXX · difficoltà 1552&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qkb1r/1b1n1pp1/p1n1p2p/1p1pP1NQ/3P4/N1PB4/5PPP/R1B1K2R b KQkq -&quot;,&quot;prima&quot;:&quot;d8e7&quot;,&quot;linea&quot;:[&quot;g5f7&quot;,&quot;e7f7&quot;,&quot;d3g6&quot;,&quot;f7g6&quot;,&quot;h5g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo attira la donna in f7. L’alfiere in g6 la inchioda al re, sostenuto dalla donna in h5.&quot;,&quot;id&quot;:&quot;li-VWo5m&quot;,&quot;tit&quot;:&quot;Lichess VWo5m · difficoltà 1636&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/ppp3R1/2kp4/4pq2/2Pn3p/1P1r3P/PK1Q1P2/5R2 w - -&quot;,&quot;prima&quot;:&quot;d2a5&quot;,&quot;linea&quot;:[&quot;d3b3&quot;,&quot;a2b3&quot;,&quot;f5c2&quot;,&quot;b2a1&quot;,&quot;d4b3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre in d3 chiudeva la diagonale alla donna. Si sacrifica in b3 e la donna arriva in c2.&quot;,&quot;id&quot;:&quot;li-79l28&quot;,&quot;tit&quot;:&quot;Lichess 79l28 · difficoltà 1632&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1r1k/p3bppB/1p6/6P1/3p2P1/2P5/PPQN4/2K4R b - -&quot;,&quot;prima&quot;:&quot;e7g5&quot;,&quot;linea&quot;:[&quot;h7g8&quot;,&quot;g5h4&quot;,&quot;c2h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere si sposta in g8 e libera insieme la colonna h e la diagonale c2–h7. In h7 protegge anche la donna.&quot;,&quot;id&quot;:&quot;li-WfZKR&quot;,&quot;tit&quot;:&quot;Lichess WfZKR · difficoltà 1741&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/6pp/p3N3/8/1Ppbnq2/P7/6PP/3QR2K w - -&quot;,&quot;prima&quot;:&quot;d1d4&quot;,&quot;linea&quot;:[&quot;f4f1&quot;,&quot;e1f1&quot;,&quot;f8f1&quot;,&quot;d4g1&quot;,&quot;e4f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre dà scacco in f1 e la donna bianca, interponendosi in g1, resta inchiodata. Il cavallo dà matto in f2.&quot;,&quot;id&quot;:&quot;li-0WwmS&quot;,&quot;tit&quot;:&quot;Lichess 0WwmS · difficoltà 1777&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rkn/5Rpp/7r/pR1Bp3/P1P1P1qP/6P1/5QK1/8 b - -&quot;,&quot;prima&quot;:&quot;h8f7&quot;,&quot;linea&quot;:[&quot;f2f7&quot;,&quot;f8f7&quot;,&quot;b5b8&quot;,&quot;g4c8&quot;,&quot;b8c8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre attirata in f7 è inchiodata dall’alfiere in d5 e non può difendere l’ottava traversa.&quot;,&quot;id&quot;:&quot;li-ugIc6&quot;,&quot;tit&quot;:&quot;Lichess ugIc6 · difficoltà 1791&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;N1b2kr1/pp3p2/2np3b/7B/3PPp1P/5Q2/PPP3P1/R1B1q1KR w - -&quot;,&quot;prima&quot;:&quot;f3f1&quot;,&quot;linea&quot;:[&quot;g8g2&quot;,&quot;g1g2&quot;,&quot;e1g3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre si sacrifica in g2 per attirare il re. La donna dà matto in g3, protetta dal pedone in f4.&quot;,&quot;id&quot;:&quot;li-gtgvL&quot;,&quot;tit&quot;:&quot;Lichess gtgvL · difficoltà 1810&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;k4r2/pp5p/8/3p2B1/3Q4/2Pn4/Pq1N2PP/R6K w - -&quot;,&quot;prima&quot;:&quot;d2b3&quot;,&quot;linea&quot;:[&quot;b2a1&quot;,&quot;b3a1&quot;,&quot;f8f1&quot;,&quot;d4g1&quot;,&quot;d3f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo in b3 è attirato lontano da d2. La donna bianca, costretta in g1, è inchiodata e il cavallo dà matto in f2.&quot;,&quot;id&quot;:&quot;li-r8sHc&quot;,&quot;tit&quot;:&quot;Lichess r8sHc · difficoltà 1861&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4rk2/p1R2p1p/5Q2/1p2P3/3p4/6P1/P4PPK/1q6 b - -&quot;,&quot;prima&quot;:&quot;b1g6&quot;,&quot;linea&quot;:[&quot;f6h8&quot;,&quot;g6g8&quot;,&quot;c7f7&quot;,&quot;f8f7&quot;,&quot;h8f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco in h8 costringe la donna nera in g8, dove è inchiodata. Così non può riprendere in f7.&quot;,&quot;id&quot;:&quot;li-GKoov&quot;,&quot;tit&quot;:&quot;Lichess GKoov · difficoltà 1892&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Cerca prima gli scacchi e le catture, poi guarda quale linea si apre.&quot;},&quot;id&quot;:&quot;sc16-62&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
