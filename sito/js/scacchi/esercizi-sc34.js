/* SCACCHI, CAPITOLO 34 — testi originali. File generato da SCACCHI/generatori/cap34.py: non modificare a mano. */
LIBRO.capitoli.sc34.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "c3 e d5",
     "tito": "A caccia di pedoni passati",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/p4p2/1p5p/3Pp3/1P2P3/2p3P1/P6P/6K1 w - -&quot;,&quot;sol&quot;:[&quot;c3&quot;,&quot;d5&quot;],&quot;si&quot;:&quot;Uno per parte. Il pedone in e5 non ferma quello in d5, perché i pedoni non tornano indietro.&quot;,&quot;aiuto&quot;:&quot;Per ogni pedone guarda soltanto le case davanti a lui, su tre colonne.&quot;,&quot;id&quot;:&quot;sc34-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Davanti al pedone d5 non ci sono pedoni neri sulle colonne c, d ed e, perché quello in e5 gli sta accanto e non davanti. Il pedone nero in c3 ha davanti a sé soltanto case senza pedoni bianchi sulle colonne b, c e d. Tutti gli altri trovano un avversario sulla propria colonna o su una vicina.",
     "t": "Tocca tutti i pedoni passati, bianchi e neri."
    },
    {
     "l": 1,
     "s": "e6, e7, f6, f7, g6, g7",
     "tito": "Le case che contano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/8/8/5P2/8/8/8/6K1 w - -&quot;,&quot;sol&quot;:[&quot;e6&quot;,&quot;e7&quot;,&quot;f6&quot;,&quot;f7&quot;,&quot;g6&quot;,&quot;g7&quot;],&quot;si&quot;:&quot;Sono le case davanti a lui, sulla sua colonna e sulle due vicine, fino alla settima traversa.&quot;,&quot;aiuto&quot;:&quot;Un pedone nero non può stare sull’ottava traversa.&quot;,&quot;id&quot;:&quot;sc34-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Un pedone nero sulla colonna f lo bloccherebbe, uno sulla e o sulla g potrebbe catturarlo quando passa. Sull’ottava traversa un pedone nero non può trovarsi.",
     "t": "Il pedone in f5 è passato. In quali case un pedone nero gli toglierebbe questo titolo? Toccale tutte."
    },
    {
     "l": 2,
     "s": "1.&nbsp;c5 bxc5 2.&nbsp;b5",
     "tito": "Chi parte per primo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/p4ppp/1p6/8/PPP5/8/5PPP/6K1 w - -&quot;,&quot;linea&quot;:[&quot;c4c5&quot;,&quot;b6c5&quot;,&quot;b4b5&quot;],&quot;si&quot;:&quot;Prima il candidato, poi il compagno. I pedoni a e b arriveranno in fondo, e il re bianco ferma quello nero.&quot;,&quot;no&quot;:{&quot;a4a5&quot;:&quot;Il candidato è un altro. Cerca la colonna su cui il Nero non ha pedoni.&quot;,&quot;b4b5&quot;:&quot;Il candidato è un altro. Cerca la colonna su cui il Nero non ha pedoni.&quot;},&quot;altro&quot;:&quot;Prima la colonna senza pedoni neri. Poi non riprendere, avanza.&quot;,&quot;id&quot;:&quot;sc34-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulla colonna c non ci sono pedoni neri, quindi il candidato è quello in c4 e parte per primo. Dopo la cattura il Bianco non riprende, perché con bxc5 i pedoni resterebbero isolati e il re nero farebbe in tempo a fermarli. Con b5 nasce una coppia di pedoni che avanza unita, mentre il re bianco è vicino al pedone nero in c5.",
     "t": "Il Bianco ha tre pedoni contro due sul lato di donna. Fai partire il candidato e poi trova il modo di tenere uniti gli altri due."
    },
    {
     "l": 1,
     "s": "46…&nbsp;d3 47.&nbsp;cxd3+ cxd3 48.&nbsp;g5 d2 49.&nbsp;g6 d1=D",
     "tito": "Un cambio e via",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6K1/7p/7P/2ppk1P1/8/2P5/8 w - -&quot;,&quot;prima&quot;:&quot;g7h6&quot;,&quot;linea&quot;:[&quot;d4d3&quot;,&quot;c2d3&quot;,&quot;c4d3&quot;,&quot;g4g5&quot;,&quot;d3d2&quot;,&quot;g5g6&quot;,&quot;d2d1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Offri un cambio di pedoni.&quot;,&quot;id&quot;:&quot;sc34-4&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone d avanza e costringe quello bianco in c2 a decidere. Dopo il cambio il pedone in d3 è passato e il re lo appoggia. Il Nero si promuove con due mosse di anticipo.",
     "t": "Tocca al Nero. Il pedone bianco in c2 è l’ultimo ostacolo.",
     "tag": "Lichess iQYiJ"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un pedone passato può essere fermato dai pezzi.&quot;,1,&quot;La definizione riguarda soltanto i pedoni avversari.&quot;],[&quot;Un pedone è passato solo se ha superato la metà della scacchiera.&quot;,0,&quot;Conta che cosa ha davanti, non quanto è avanzato.&quot;],[&quot;Con tre pedoni contro due si può sperare in un pedone passato.&quot;,1,&quot;Cambiando i pedoni uno contro uno, alla fine ne resta uno.&quot;],[&quot;Un pedone passato che verrà catturato è sempre inutile.&quot;,0,&quot;Può allontanare il re avversario mentre si vince altrove.&quot;]],&quot;id&quot;:&quot;sc34-5&quot;}\"></div>",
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
     "s": "Le sedici case da c5 a f8",
     "tito": "Il quadrato di c5",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/2P5/1P6/8/8/6K1 w - -&quot;,&quot;sol&quot;:[&quot;c5&quot;,&quot;c6&quot;,&quot;c7&quot;,&quot;c8&quot;,&quot;d5&quot;,&quot;d6&quot;,&quot;d7&quot;,&quot;d8&quot;,&quot;e5&quot;,&quot;e6&quot;,&quot;e7&quot;,&quot;e8&quot;,&quot;f5&quot;,&quot;f6&quot;,&quot;f7&quot;,&quot;f8&quot;],&quot;si&quot;:&quot;Un re nero che esce da queste case, con la mossa al Bianco, non lo ferma più.&quot;,&quot;aiuto&quot;:&quot;Il lato va da c5 fino a c8.&quot;,&quot;id&quot;:&quot;sc34-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Dal pedone alla casa di promozione ci sono quattro case, quindi il quadrato ha il lato di quattro case. I vertici sono c5, c8, f8 e f5.",
     "t": "Tocca tutte le case del quadrato del pedone c5, dalla parte del lato di re. Conta anche la casa del pedone."
    },
    {
     "l": 2,
     "s": "1…&nbsp;c3",
     "tito": "Dalla parte del Nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/6k1/1p6/1PpK4/8/7P/8 w - -&quot;,&quot;prima&quot;:&quot;d4c5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c4c3&quot;],&quot;si&quot;:&quot;Il pedone arriva in fondo. Il re bianco doveva restare nel quadrato di c4.&quot;,&quot;altro&quot;:&quot;Il re bianco è ancora nel quadrato del pedone passato?&quot;,&quot;id&quot;:&quot;sc34-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone nero in c4 è passato ed è protetto da quello in b5. Il re bianco è andato ad attaccare la base, ma in c5 è uscito dal quadrato del pedone c. La spinta in c3 non si può più fermare.",
     "t": "Il re bianco è andato in c5 per catturare la base in b5. Dimostra che è un errore."
    },
    {
     "l": 2,
     "s": "3…&nbsp;Rd6",
     "tito": "Perché non subito?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/4k2p/8/1pP3K1/1P6/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;c5c6&quot;,&quot;sol&quot;:[&quot;e7d6&quot;],&quot;si&quot;:&quot;In c6 il pedone ha perso la sua base e verrà catturato.&quot;,&quot;no&quot;:{&quot;e7d8&quot;:&quot;Il re si avvicina, ma c’è una casa da cui attacca subito il pedone.&quot;,&quot;e7e6&quot;:&quot;Vai verso il pedone, ma c’è una casa da cui lo attacchi subito.&quot;},&quot;altro&quot;:&quot;Da quale casa il re attacca c6?&quot;,&quot;id&quot;:&quot;sc34-8&quot;}\"></div>",
     "nr": 1,
     "sv": "In c5 il pedone era difeso da quello in b4. In c6 non lo difende più nessuno e il re nero lo raggiunge. Perso il pedone passato, è in pericolo anche la base.",
     "t": "Il Bianco ha spinto troppo presto il pedone passato. Gioca la mossa di re che lo attacca subito."
    },
    {
     "l": 1,
     "s": "70.&nbsp;e5 Rf4 71.&nbsp;e6",
     "tito": "Il re fuori dal quadrato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/6p1/1p5p/p3Pk2/2K2P1P/6P1/8 b - -&quot;,&quot;prima&quot;:&quot;f4g3&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;g3f4&quot;,&quot;e5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Quale tuo pedone è passato, o può diventarlo in una mossa?&quot;,&quot;id&quot;:&quot;sc34-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone e avanza e il re nero è occupato sul lato di re. Dopo un passo ancora è fuori portata.",
     "t": "Il Nero ha appena mosso. Scegli il pedone giusto.",
     "tag": "Lichess ea4P6"
    },
    {
     "l": 3,
     "s": "39…&nbsp;c4 40.&nbsp;g3 c3 41.&nbsp;Rd3 c2 42.&nbsp;Rxc2 Rxe4",
     "tito": "Un pedone per esca",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p7/1p6/1Pp1k1p1/P3P1P1/3K4/6P1/8 w - -&quot;,&quot;prima&quot;:&quot;d3e3&quot;,&quot;linea&quot;:[&quot;c5c4&quot;,&quot;g2g3&quot;,&quot;c4c3&quot;,&quot;e3d3&quot;,&quot;c3c2&quot;,&quot;d3c2&quot;,&quot;e5e4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Dove vorresti che andasse il re bianco?&quot;,&quot;id&quot;:&quot;sc34-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone c, sostenuto da quello in b6, corre e attira il re bianco. Quando il re lo cattura in c2 è troppo lontano dal pedone e4, che cade. Il Nero vince sul lato di re.",
     "t": "Tocca al Nero. Il pedone passato non deve per forza arrivare in fondo.",
     "tag": "Lichess BkklV"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La base è il pedone che protegge il pedone passato.&quot;,1,&quot;Nell’esempio del paragrafo era il pedone b4.&quot;],[&quot;Un pedone passato protetto va spinto appena possibile.&quot;,0,&quot;Avanzando perde la protezione della base.&quot;],[&quot;Un pedone passato isolato può essere difeso soltanto dai pezzi.&quot;,1,&quot;Sulle colonne vicine non ci sono pedoni del suo colore.&quot;],[&quot;Il re che sorveglia un pedone passato protetto può catturarne la base senza rischi.&quot;,0,&quot;Di solito uscirebbe dal quadrato.&quot;]],&quot;id&quot;:&quot;sc34-11&quot;}\"></div>",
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
     "l": 2,
     "s": "1.&nbsp;g6 fxg6 2.&nbsp;h6 gxh6 3.&nbsp;f6",
     "tito": "Allo specchio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5ppp/8/1k3PPP/8/K7/8/8 w - -&quot;,&quot;linea&quot;:[&quot;g5g6&quot;,&quot;f7g6&quot;,&quot;h5h6&quot;,&quot;g7h6&quot;,&quot;f5f6&quot;],&quot;si&quot;:&quot;Il re nero è fuori dal quadrato del pedone f.&quot;,&quot;altro&quot;:&quot;Prima il pedone centrale, poi quello che ha un avversario davanti.&quot;,&quot;id&quot;:&quot;sc34-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone centrale è quello in g5 e parte per primo. Il Nero cattura con il pedone f, quindi il pedone bianco che ha ancora un avversario davanti è quello in h5. Dopo h6 e la cattura, il pedone f è libero.",
     "t": "Tocca al Bianco. Fai passare un pedone."
    },
    {
     "l": 2,
     "s": "1…&nbsp;g3 2.&nbsp;hxg3 f3 3.&nbsp;gxf3 h3",
     "tito": "Con i pedoni neri",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/8/k7/8/1K3ppp/8/5PPP/8 b - -&quot;,&quot;linea&quot;:[&quot;g4g3&quot;,&quot;h2g3&quot;,&quot;f4f3&quot;,&quot;g2f3&quot;,&quot;h4h3&quot;],&quot;si&quot;:&quot;Il pedone h arriverà in h1.&quot;,&quot;altro&quot;:&quot;Dopo la prima cattura guarda quale tuo pedone ha ancora un avversario di fronte.&quot;,&quot;id&quot;:&quot;sc34-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco cattura con il pedone h, e allora si spinge il pedone f, che ha davanti quello in f2. Il pedone h resta senza avversari. Catturare in g3, invece, porterebbe solo a cambi.",
     "t": "Tocca al Nero. La rottura riesce anche verso il basso."
    },
    {
     "l": 2,
     "s": "1…&nbsp;b6",
     "tito": "La rottura si può prevenire",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/ppp5/7k/PPP5/7K/8/8/8 b - -&quot;,&quot;sol&quot;:[&quot;b7b6&quot;],&quot;si&quot;:&quot;La casa b6 è occupata e la rottura non c’è più.&quot;,&quot;altro&quot;:&quot;Quale casa serve al Bianco per cominciare?&quot;,&quot;no&quot;:{&quot;h6g6&quot;:&quot;Troppo lento. Il Bianco gioca b6 e un pedone passa.&quot;},&quot;id&quot;:&quot;sc34-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Avanzando il pedone centrale il Nero toglie al Bianco la casa b6. Dopo i cambi resta al massimo un pedone per parte, bloccato, e il re nero arriva in tempo. Con qualsiasi altra mossa il Bianco gioca b6 e vince.",
     "t": "Questa volta tocca al Nero, e il Bianco minaccia la rottura. Trova l’unica difesa."
    },
    {
     "l": 1,
     "s": "46.&nbsp;a5 bxa5 47.&nbsp;b6",
     "tito": "Due passi, un pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1p6/1P2k2p/P5p1/4K1P1/8/8 b - -&quot;,&quot;prima&quot;:&quot;e5f5&quot;,&quot;linea&quot;:[&quot;a4a5&quot;,&quot;b6a5&quot;,&quot;b5b6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Quale pedone nero impedisce a quello in b5 di avanzare?&quot;,&quot;id&quot;:&quot;sc34-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone a si offre. Se il Nero lo cattura, quello in b5 può avanzare e il re nero è lontano.",
     "t": "Muove il Bianco. Bastano due pedoni per una rottura.",
     "tag": "Lichess 1O88J"
    },
    {
     "l": 2,
     "s": "44…&nbsp;a3 45.&nbsp;bxa3 c3",
     "tito": "Il pedone che apre la porta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4k3/1K6/8/p1p3P1/8/PP6/8 w - -&quot;,&quot;prima&quot;:&quot;b6b5&quot;,&quot;linea&quot;:[&quot;a4a3&quot;,&quot;b2a3&quot;,&quot;c4c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Costringi il pedone b2 a spostarsi.&quot;,&quot;id&quot;:&quot;sc34-16&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in a3 costringe il pedone b2 a catturare. La colonna c è libera e il pedone passa.",
     "t": "Tocca al Nero. Il pedone b2 difende tutto il lato di donna.",
     "tag": "Lichess LW0P5"
    },
    {
     "l": 3,
     "s": "45…&nbsp;a4 46.&nbsp;bxa4 c4 47.&nbsp;Rf6 c3",
     "tito": "Una rottura nascosta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/4p3/p1p1P3/5K2/PP6/5k2/8 w - -&quot;,&quot;prima&quot;:&quot;f4g5&quot;,&quot;linea&quot;:[&quot;a5a4&quot;,&quot;b3a4&quot;,&quot;c5c4&quot;,&quot;g5f6&quot;,&quot;c4c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Offri un pedone al pedone b3.&quot;,&quot;id&quot;:&quot;sc34-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Il primo pedone si sacrifica in a4 e porta il pedone b fuori dalla sua colonna. Poi il pedone c corre, e il re bianco non può più raggiungerlo.",
     "t": "Tocca al Nero. Il re bianco è lontano dal lato di donna.",
     "tag": "Lichess nO7rB"
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 2,
     "s": "1…&nbsp;f6",
     "tito": "La mossa naturale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/5pp1/k6p/p4P1P/K5P1/8/5P2/8 w - -&quot;,&quot;prima&quot;:&quot;f2f4&quot;,&quot;sol&quot;:[&quot;f7f6&quot;],&quot;no&quot;:{&quot;g7g6&quot;:&quot;Così il Bianco cattura in g6 e apre un passaggio.&quot;,&quot;a6b6&quot;:&quot;Il Bianco risponde f6 e la rottura riesce.&quot;},&quot;si&quot;:&quot;La casa f6 è la chiave. Chi la occupa per primo decide il lato di re.&quot;,&quot;altro&quot;:&quot;Quale casa vuole occupare il pedone bianco in f5?&quot;,&quot;id&quot;:&quot;sc34-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Con i pedoni neri in f6, g7 e h6 il Bianco non riesce più ad aprire un passaggio. Il Nero intanto ha un pedone passato in a5, e il re bianco non può lasciarlo andare.",
     "t": "Il Bianco ha giocato la mossa più naturale, f4. Trova la risposta che chiude il lato di re."
    },
    {
     "l": 1,
     "s": "1.&nbsp;fxg7",
     "tito": "Se il Nero non cattura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/5pp1/k4P1p/p6P/K5P1/8/5P2/8 b - -&quot;,&quot;prima&quot;:&quot;a6b6&quot;,&quot;sol&quot;:[&quot;f6g7&quot;],&quot;no&quot;:{&quot;g4g5&quot;:&quot;Vince anche questa, ma c’è una cattura che porta subito alla promozione.&quot;,&quot;f2f4&quot;:&quot;Vince anche questa, ma c’è una cattura che porta subito alla promozione.&quot;},&quot;si&quot;:&quot;Alla prossima mossa il pedone si promuove in g8.&quot;,&quot;altro&quot;:&quot;Quanto manca al pedone f6 per arrivare in fondo?&quot;,&quot;id&quot;:&quot;sc34-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone cattura in g7 e la casa g8 non è difesa. Il re nero è lontanissimo e la promozione è inevitabile.",
     "t": "Dopo 1. f6 il Nero ha ignorato il pedone e ha mosso il re. Trova la strada più breve per vincere."
    },
    {
     "l": 3,
     "s": "1…&nbsp;c3 2.&nbsp;bxc3 c5",
     "tito": "Un pedone doppiato da spendere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/2p5/8/1p5k/p1p4P/P6K/1PP5/8 b - -&quot;,&quot;linea&quot;:[&quot;c4c3&quot;,&quot;b2c3&quot;,&quot;c7c5&quot;],&quot;si&quot;:&quot;Ora b4 non si può impedire, e un pedone nero arriverà in fondo.&quot;,&quot;altro&quot;:&quot;Quale pedone doppiato puoi cedere?&quot;,&quot;no&quot;:{&quot;c7c5&quot;:&quot;Il Bianco risponde c3 e il lato di donna si chiude.&quot;},&quot;id&quot;:&quot;sc34-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in c4 si sacrifica in c3. Il Bianco deve catturare, altrimenti il pedone prende in b2. Poi l’altro pedone c sostiene la spinta in b4, che libererà un pedone. È la combinazione del paragrafo a colori invertiti.",
     "t": "Tocca al Nero. Il Bianco ha un pedone passato in h4 e la mossa c7–c5 sembra spontanea. Trovane una migliore."
    },
    {
     "l": 2,
     "s": "54.&nbsp;g6 hxg6 55.&nbsp;h6 f3 56.&nbsp;h7 f2 57.&nbsp;h8=D",
     "tito": "Prima della corsa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4K2p/8/6PP/4kp2/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;e4f5&quot;,&quot;linea&quot;:[&quot;g5g6&quot;,&quot;h7g6&quot;,&quot;h5h6&quot;,&quot;f4f3&quot;,&quot;h6h7&quot;,&quot;f3f2&quot;,&quot;h7h8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Quale pedone nero ferma il tuo pedone h?&quot;,&quot;id&quot;:&quot;sc34-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco cede il pedone g per portare via quello in h7. Poi il pedone h arriva in fondo prima di quello nero.",
     "t": "Muove il Bianco. Anche il Nero ha un pedone passato, quindi conta le mosse.",
     "tag": "Lichess j9EXT"
    },
    {
     "l": 2,
     "s": "36.&nbsp;h6 gxh6 37.&nbsp;f6 b2 38.&nbsp;Rc2 b1=D+ 39.&nbsp;Rxb1",
     "tito": "Lascia pure che si promuova",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2p3pp/1p3p2/4pPPP/P1k1P3/1pP5/3K4/8 b - -&quot;,&quot;prima&quot;:&quot;f6g5&quot;,&quot;linea&quot;:[&quot;h5h6&quot;,&quot;g7h6&quot;,&quot;f5f6&quot;,&quot;b3b2&quot;,&quot;d2c2&quot;,&quot;b2b1q&quot;,&quot;c2b1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Apri la strada al pedone f.&quot;,&quot;id&quot;:&quot;sc34-22&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in h6 allontana il pedone g e quello in f5 avanza. Il Nero si promuove in b1, ma il re cattura la nuova donna e il pedone f passa.",
     "t": "Muove il Bianco. Il pedone nero in b3 fa paura, ma il re lo controlla.",
     "tag": "Lichess jHM3v"
    },
    {
     "l": 2,
     "s": "50…&nbsp;g4 51.&nbsp;hxg4 h3 52.&nbsp;g5 h2",
     "tito": "Una pedina dopo l’altra",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2k5/2P1p3/1K2Ppp1/7p/4P1PP/5P2/8 w - -&quot;,&quot;prima&quot;:&quot;b5c5&quot;,&quot;linea&quot;:[&quot;g5g4&quot;,&quot;h3g4&quot;,&quot;h4h3&quot;,&quot;g4g5&quot;,&quot;h3h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Chi blocca il pedone h4? Costringilo a catturare.&quot;,&quot;id&quot;:&quot;sc34-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone g si offre e porta via il pedone h3. Il pedone h4 resta senza avversari e corre.",
     "t": "Tocca al Nero. Il pedone h4 ha un solo ostacolo.",
     "tag": "Lichess CQhI1"
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 2,
     "s": "1.&nbsp;c5",
     "tito": "Liberare la casa b6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1n2rr2/R1p1q2k/1pPp3p/1P1Bbp2/2P2B1P/6P1/2Q3K1/4R3 w - -&quot;,&quot;sol&quot;:[&quot;c4c5&quot;],&quot;no&quot;:{&quot;d5e4&quot;:&quot;L’alfiere sostiene i pezzi, ma il muro in b6 resta in piedi.&quot;,&quot;f4e5&quot;:&quot;Il cambio apre la posizione, ma il pedone b6 resta al suo posto.&quot;},&quot;si&quot;:&quot;Quando il pedone nero lascia b6, quello bianco lo sostituisce e colpisce c7.&quot;,&quot;altro&quot;:&quot;Quale pedone bianco può attaccare b6?&quot;,&quot;id&quot;:&quot;sc34-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in b6 blocca quello in b5. Se cattura in c5 lascia la casa libera, e il pedone bianco avanza in b6 attaccando c7.",
     "t": "Il pedone bianco in b5 è fermato da quello in b6. Trova il sacrificio di pedone con cui Alekhine invita il pedone nero ad andarsene."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Txe7+",
     "tito": "La donna in presa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1nr2r2/R1p1q2k/1PPp3p/2pBbp2/5B1P/2Q3P1/6K1/4R3 b - -&quot;,&quot;prima&quot;:&quot;e5c3&quot;,&quot;sol&quot;:[&quot;e1e7&quot;],&quot;si&quot;:&quot;Il Bianco riprende la donna con scacco e ha un attacco vincente su c7.&quot;,&quot;altro&quot;:&quot;Quale linea ha lasciato l’alfiere?&quot;,&quot;id&quot;:&quot;sc34-25&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in e5 era inchiodato alla donna. Catturando in c3 ha aperto la colonna e. La torre prende la donna con scacco, e subito dopo cade anche c7.",
     "t": "Il Nero ha catturato la donna in c3. Dimostra che è stato un errore."
    },
    {
     "l": 2,
     "s": "10.&nbsp;Ae6",
     "tito": "L’ultima mossa precisa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1r6/7k/2P4p/2pB1p2/7P/6P1/6K1/8 w - -&quot;,&quot;sol&quot;:[&quot;d5e6&quot;],&quot;si&quot;:&quot;La torre nera non può più mettersi in c8.&quot;,&quot;altro&quot;:&quot;Quale casa userebbe la torre per fermare il pedone?&quot;,&quot;no&quot;:{&quot;c6c7&quot;:&quot;La torre va in c8 e ferma il pedone.&quot;},&quot;id&quot;:&quot;sc34-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone deve passare da c7 e arrivare in c8. L’alfiere controlla c8 e toglie alla torre la casa da cui potrebbe fermarlo. Con altre mosse la torre arriva in tempo.",
     "t": "Muove il Bianco. Assicura la promozione del pedone c6."
    },
    {
     "l": 2,
     "s": "34…&nbsp;Txf1+ 35.&nbsp;Dxf1 Dxf1+ 36.&nbsp;Cxf1 e2",
     "tito": "Torre e donna per un passo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k2r2/1p6/2p3p1/2b1P1Pp/7P/4pN1q/1BP1Q3/3N1R1K w - -&quot;,&quot;prima&quot;:&quot;f3h2&quot;,&quot;linea&quot;:[&quot;f8f1&quot;,&quot;e2f1&quot;,&quot;h3f1&quot;,&quot;h2f1&quot;,&quot;e3e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Comincia dalla cattura in f1.&quot;,&quot;id&quot;:&quot;sc34-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero cambia tutti i pezzi pesanti in f1. Alla fine il pedone avanza in e2 e attacca i due cavalli, in d1 e in f1. Una promozione è inevitabile.",
     "t": "Tocca al Nero. Il pedone in e3 aspetta solo che spariscano i difensori.",
     "tag": "Lichess f7M9S"
    },
    {
     "l": 2,
     "s": "28.&nbsp;Tf1 De7 29.&nbsp;Tf7+ Dxf7 30.&nbsp;exf7",
     "tito": "Il pedone come sostegno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7r/1b5k/p3Pqp1/3p4/1bpP2Q1/2N3P1/1PP4P/R5K1 b - -&quot;,&quot;prima&quot;:&quot;h7g7&quot;,&quot;linea&quot;:[&quot;a1f1&quot;,&quot;f6e7&quot;,&quot;f1f7&quot;,&quot;e7f7&quot;,&quot;e6f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Quali case difende il pedone e6?&quot;,&quot;id&quot;:&quot;sc34-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre attacca sulla colonna f. Quando la donna si sposta, la torre entra in f7 protetta dal pedone e6, e la donna deve catturarla. Il pedone passato riprende.",
     "t": "Muove il Bianco. Il pedone in e6 controlla una casa importante.",
     "tag": "Lichess pq5Tp"
    },
    {
     "l": 3,
     "s": "29…&nbsp;d3 30.&nbsp;Axd3 e2+",
     "tito": "Il pedone si scopre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/1p3pp1/pq6/5Q2/3pP3/4p2P/PPR1B3/3R2K1 w - -&quot;,&quot;prima&quot;:&quot;d1f1&quot;,&quot;linea&quot;:[&quot;d4d3&quot;,&quot;e2d3&quot;,&quot;e3e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Quale pedone chiude la diagonale verso g1?&quot;,&quot;id&quot;:&quot;sc34-29&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in d3 apre la diagonale della donna in b6. Quando l’alfiere cattura, il pedone e avanza con scacco di scoperta e attacca la torre in f1.",
     "t": "Tocca al Nero. I due pedoni centrali nascondono la donna.",
     "tag": "Lichess Ei7Nu"
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "44.&nbsp;g8=D Txg8 45.&nbsp;Txg8",
     "tito": "Il conto della settima",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1R6/6P1/4p3/1p6/6r1/pk6/8/2K5 b - -&quot;,&quot;prima&quot;:&quot;b5b4&quot;,&quot;linea&quot;:[&quot;g7g8q&quot;,&quot;g4g8&quot;,&quot;b8g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Che cosa deve dare il Nero per eliminare la nuova donna?&quot;,&quot;id&quot;:&quot;sc34-30&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone vale 1 punto, la donna che lo sostituisce 10. La minaccia è così grande che il Nero deve dare la torre per la nuova donna. Il Bianco ha speso un pedone e ha guadagnato 5 punti.",
     "t": "Muove il Bianco. Il pedone in g7 è a un passo dalla fine e la torre nera lo sorveglia. Guadagna la torre.",
     "tag": "Lichess GxLLe"
    },
    {
     "l": 3,
     "s": "1.&nbsp;bxa7",
     "tito": "Lasciare la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1nr1b1k1/r4p2/1P4p1/pP1pq3/8/P1RBP3/2Q2PP1/2R3K1 b - -&quot;,&quot;prima&quot;:&quot;c8c3&quot;,&quot;sol&quot;:[&quot;b6a7&quot;],&quot;si&quot;:&quot;Una donna in meno per una mossa, poi il pedone la restituisce.&quot;,&quot;altro&quot;:&quot;Non pensare a salvare la donna. Che cosa attacca il pedone in b6?&quot;,&quot;no&quot;:{&quot;c2c3&quot;:&quot;Dopo i cambi il Nero ferma il pedone e sta meglio.&quot;},&quot;id&quot;:&quot;sc34-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone cattura la torre e arriva in settima. Il Nero può prendere la donna, ma non può controllare insieme a8 e b8, dove il pedone potrebbe catturare il cavallo. Riprendere in c3 con la donna porterebbe invece a una posizione inferiore.",
     "t": "La tua donna è attaccata. Trova la mossa che vince."
    },
    {
     "l": 3,
     "s": "40…&nbsp;Dxe7 41.&nbsp;c7 Dxc7 42.&nbsp;Txc7 d2 43.&nbsp;Af1 d1=D",
     "tito": "La donna per la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/2q1rp2/2P3p1/3R2Qp/1r1bp3/1P1p2P1/5PBP/2R3K1 w - -&quot;,&quot;prima&quot;:&quot;g5e7&quot;,&quot;linea&quot;:[&quot;c7e7&quot;,&quot;c6c7&quot;,&quot;e7c7&quot;,&quot;c1c7&quot;,&quot;d3d2&quot;,&quot;g2f1&quot;,&quot;d2d1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Dopo il primo cambio elimina il pedone più pericoloso, a qualunque prezzo.&quot;,&quot;id&quot;:&quot;sc34-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero cattura la donna, poi dà la propria per eliminare il pedone c7. Restano i suoi due pedoni, in d3 e in e3, e la torre bianca è lontana. Il pedone d si promuove.",
     "t": "Tocca al Nero. Tutti e due i giocatori hanno pedoni passati.",
     "tag": "Lichess Vk4Ny"
    },
    {
     "l": 3,
     "s": "26.&nbsp;g7 f5 27.&nbsp;exf6 Dxg7 28.&nbsp;fxg7",
     "tito": "Un passo che minaccia il matto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1rk1/3q1p2/p3p1Pp/1p2P1b1/2nPQ3/P4N2/1PB3P1/2RR2K1 b - -&quot;,&quot;prima&quot;:&quot;g5c1&quot;,&quot;linea&quot;:[&quot;g6g7&quot;,&quot;f7f5&quot;,&quot;e5f6&quot;,&quot;d7g7&quot;,&quot;f6g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Togli il pedone dalla diagonale senza cederlo.&quot;,&quot;id&quot;:&quot;sc34-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone avanza in g7 e apre alla donna e all’alfiere la strada verso h7. Il Nero si difende con la spinta in f5, ma la presa en passant tiene in vita l’attacco e la donna nera è perduta.",
     "t": "Muove il Bianco. Il pedone in g6 chiude la diagonale verso h7.",
     "tag": "Lichess sPA5G"
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 2,
     "s": "2.&nbsp;Td3 (vincono anche gli scacchi in c8 e in g3)",
     "tito": "La mossa conta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/8/8/8/8/2Rp4/8/6K1 b - -&quot;,&quot;prima&quot;:&quot;d3d2&quot;,&quot;sol&quot;:[&quot;c3d3&quot;,&quot;c3c8&quot;,&quot;c3g3&quot;],&quot;no&quot;:{&quot;g1f2&quot;:&quot;Il pedone si promuove in d1 e il re non può catturare la donna.&quot;,&quot;c3c1&quot;:&quot;Il pedone cattura la torre e si promuove.&quot;},&quot;si&quot;:&quot;La torre va dietro al pedone, che non arriverà più in fondo. Una mossa in più ha cambiato il risultato.&quot;,&quot;altro&quot;:&quot;Quale casa permette alla torre di sorvegliare il pedone da dietro?&quot;,&quot;id&quot;:&quot;sc34-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Toccava al Bianco e la torre ha catturato in c3. I due pedoni affiancati non si difendono, e ora la torre ha il tempo di mettersi dietro a quello rimasto. In d3 lo ferma e poi lo cattura con l’aiuto del re.",
     "t": "È la posizione del paragrafo, ma questa volta toccava al Bianco, che ha già catturato in c3. Il Nero ha risposto con la spinta in d2. Ferma il pedone."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Txb2",
     "tito": "Il colpo di Sanz",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/pR4pk/1b6/2p5/2p5/2N5/PP1r2PP/6K1 w - -&quot;,&quot;prima&quot;:&quot;c3a4&quot;,&quot;sol&quot;:[&quot;d2b2&quot;],&quot;si&quot;:&quot;Una torre per dare via libera ai pedoni.&quot;,&quot;altro&quot;:&quot;Quale pedone bianco trattiene quelli della colonna c?&quot;,&quot;id&quot;:&quot;sc34-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone b2 è l’unico che può fermare i pedoni della colonna c. La torre lo elimina, e quando il cavallo riprende il pedone avanza in c3 attaccandolo.",
     "t": "Il cavallo è andato in a4, dove difende b2 e attacca l’alfiere. Trova la risposta di Sanz."
    },
    {
     "l": 3,
     "s": "1…&nbsp;c4",
     "tito": "Riprendere o no?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/pR4pk/1b6/2p5/8/2p5/PN4PP/6K1 w - -&quot;,&quot;prima&quot;:&quot;b7b6&quot;,&quot;sol&quot;:[&quot;c5c4&quot;],&quot;si&quot;:&quot;La casa d3 è controllata dal pedone c4. Il cavallo non arriva più.&quot;,&quot;altro&quot;:&quot;Dove vorrebbe andare il cavallo per fermare il pedone?&quot;,&quot;no&quot;:{&quot;a7b6&quot;:&quot;Il cavallo va in d3, ferma il pedone e il Bianco vince.&quot;,&quot;c3b2&quot;:&quot;La torre cattura in b2 e il pedone non c’è più.&quot;},&quot;id&quot;:&quot;sc34-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Catturando in b6 il Nero permette al cavallo di andare in d3, dove ferma il pedone. La spinta in c4 gli toglie quella casa, e la minaccia c2 ritorna più forte.",
     "t": "La torre bianca ha appena catturato l’alfiere. Come continua il Nero?"
    },
    {
     "l": 1,
     "s": "53…&nbsp;c2 54.&nbsp;Tc1 b3",
     "tito": "La torre fra due pedoni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5pk1/7p/6p1/1p6/2p2PP1/8/2R3K1 w - -&quot;,&quot;prima&quot;:&quot;c1b1&quot;,&quot;linea&quot;:[&quot;c3c2&quot;,&quot;b1c1&quot;,&quot;b4b3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Avanza con guadagno di tempo.&quot;,&quot;id&quot;:&quot;sc34-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone c avanza e attacca la torre. Quando questa si mette in c1 arriva il compagno, e la torre non può fermarli tutti e due.",
     "t": "Tocca al Nero. I pedoni passati si sostengono a vicenda.",
     "tag": "Lichess tr7Kh"
    },
    {
     "l": 2,
     "s": "51…&nbsp;f3 52.&nbsp;Td3 g2 53.&nbsp;Txf3 g1=D",
     "tito": "Tre pedoni in corsa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1K4k1/8/3p4/P4p2/6p1/2PR4/8 w - -&quot;,&quot;prima&quot;:&quot;b7c6&quot;,&quot;linea&quot;:[&quot;f4f3&quot;,&quot;d2d3&quot;,&quot;g3g2&quot;,&quot;d3f3&quot;,&quot;g2g1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Se la torre prende un pedone, l’altro deve essere a un passo dalla fine.&quot;,&quot;id&quot;:&quot;sc34-38&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone f sostiene l’avanzata del pedone g. Quando la torre cattura il primo, il secondo si promuove.",
     "t": "Tocca al Nero. La torre deve scegliere quale pedone fermare.",
     "tag": "Lichess kyLnZ"
    },
    {
     "l": 3,
     "s": "31…&nbsp;Txb2+ 32.&nbsp;Cxb2 a2+ 33.&nbsp;Ra1 Dxc2",
     "tito": "Una torre in b2",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/2q2pp1/4p3/4PP2/2NP2Pp/pr1n3P/1PQ5/1K1R3R w - -&quot;,&quot;prima&quot;:&quot;d1d3&quot;,&quot;linea&quot;:[&quot;b3b2&quot;,&quot;c4b2&quot;,&quot;a3a2&quot;,&quot;b1a1&quot;,&quot;c7c2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Chi difende la donna in c2? Allontanalo.&quot;,&quot;id&quot;:&quot;sc34-39&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si sacrifica come nella partita di Sanz. Poi il pedone a attira il re nell’angolo e la donna bianca in c2 resta senza difesa.",
     "t": "Tocca al Nero. Il pedone in a3 può decidere la partita.",
     "tag": "Lichess xo900"
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 1,
     "s": "a6, b5, c5",
     "tito": "Le due maggioranze",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;1rbqk2r/3nbppp/p3p3/1pp1P3/5B2/1QN3P1/PP2PPBP/R3K2R w KQk -&quot;,&quot;sol&quot;:[&quot;a6&quot;,&quot;b5&quot;,&quot;c5&quot;],&quot;si&quot;:&quot;Tre contro due. Da qui nascerà il pedone passato.&quot;,&quot;aiuto&quot;:&quot;Conta i pedoni sulle colonne a, b e c.&quot;,&quot;id&quot;:&quot;sc34-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Sul lato di donna i pedoni neri sono tre, contro quelli bianchi in a2 e b2. Sul lato di re il Bianco ne ha di più, ma due sono sulla stessa colonna.",
     "t": "La partita dopo 12… c5. Tocca i pedoni che formano la maggioranza del Nero."
    },
    {
     "l": 2,
     "s": "18…&nbsp;Ta8",
     "tito": "Cambiare le torri",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;1r3rk1/Rb1nbppp/1q2p3/1pp1P3/4NB2/1Q4P1/1P2PPBP/R5K1 b - -&quot;,&quot;sol&quot;:[&quot;b8a8&quot;],&quot;no&quot;:{&quot;b7a8&quot;:&quot;L’alfiere toglie alla torre la casa da cui proporre il cambio.&quot;},&quot;si&quot;:&quot;Meno pezzi significa meno guardiani per il futuro pedone passato.&quot;,&quot;altro&quot;:&quot;Quale torre nera può opporsi a quella in a7?&quot;,&quot;id&quot;:&quot;sc34-41&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre si mette di fronte a quella bianca in settima e propone il cambio. Nel finale restano pochi difensori, e la maggioranza del Nero sul lato di donna pesa di più. Fine non aveva fretta di spingere, prima ha tolto le torri.",
     "t": "Il Bianco ha raddoppiato le torri sulla colonna a. Con meno pezzi la maggioranza del Nero conterà di più. Trova la mossa con cui Fine offre il cambio delle torri."
    },
    {
     "l": 2,
     "s": "32…&nbsp;b3",
     "tito": "L’altro pedone è pronto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;6k1/1q3pp1/2b4p/4Q3/1p6/2p2PP1/1P2P1BP/6K1 w - -&quot;,&quot;prima&quot;:&quot;b2c3&quot;,&quot;sol&quot;:[&quot;b4b3&quot;],&quot;si&quot;:&quot;Un pedone si è sacrificato, l’altro corre.&quot;,&quot;altro&quot;:&quot;Quale pedone nero non ha più avversari davanti?&quot;,&quot;no&quot;:{&quot;b4c3&quot;:&quot;La donna bianca cattura in c3 e il pedone passato non c’è più.&quot;},&quot;id&quot;:&quot;sc34-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha eliminato il pedone c, ma ha portato via il proprio dalla colonna b. Il pedone nero in b3 è passato e la donna bianca non riesce a tornare in tempo a fermarlo.",
     "t": "Se il Bianco avesse catturato in c3, che cosa avrebbe giocato Fine?"
    },
    {
     "l": 2,
     "s": "1…&nbsp;Dd1",
     "tito": "Il finale di Fine",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;6k1/5pp1/7p/3q4/1p3P2/1P4P1/2p1PK1P/2Q5 b - -&quot;,&quot;sol&quot;:[&quot;d5d1&quot;],&quot;no&quot;:{&quot;d5b3&quot;:&quot;Guadagna un pedone, ma la donna bianca resta a guardia di c1. C’è di molto meglio.&quot;,&quot;d5c5&quot;:&quot;È uno scacco, ma il re si sposta e la donna bianca resta in c1.&quot;},&quot;si&quot;:&quot;La donna bianca non può né catturare né allontanarsi.&quot;,&quot;altro&quot;:&quot;Attacca il guardiano con una mossa che il pedone sostiene.&quot;,&quot;id&quot;:&quot;sc34-43&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera attacca quella bianca, che deve restare davanti al pedone. Se la donna bianca cattura in d1, il pedone riprende e si promuove. Se si allontana, il pedone arriva in c1. Il Bianco abbandonò.",
     "t": "Il re bianco è appena andato in f2. La donna in c1 è l’ultimo guardiano del pedone c2. Trova la mossa con cui Fine chiude la partita."
    },
    {
     "l": 3,
     "s": "26…&nbsp;Dd3+ 27.&nbsp;Dxd3 exd3 28.&nbsp;Tg1 d2",
     "tito": "Il cambio crea il pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r4k/1b3Bp1/p2q3p/4pR2/1n2p1PP/1Q2P3/PP6/1K5R w - -&quot;,&quot;prima&quot;:&quot;g4g5&quot;,&quot;linea&quot;:[&quot;d6d3&quot;,&quot;b3d3&quot;,&quot;e4d3&quot;,&quot;h1g1&quot;,&quot;d3d2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Cambia le donne sulla casa giusta.&quot;,&quot;id&quot;:&quot;sc34-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco costringe al cambio delle donne. Il pedone riprende in d3, è passato e protetto, e dopo un altro passo la torre in g1 non riesce a fermarlo.",
     "t": "Tocca al Nero. A volte il pedone passato nasce da un cambio di pezzi.",
     "tag": "Lichess hCf14"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Sulla partita",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Il Bianco aveva pedoni doppiati sulla colonna e.&quot;,1,&quot;In e2 e in e5.&quot;],[&quot;Fine ha vinto con un attacco di matto.&quot;,0,&quot;Ha vinto grazie al pedone passato c.&quot;],[&quot;La spinta in e5 cedeva un pedone per guadagnare tempo.&quot;,1,&quot;Dopo la cattura il pedone b è avanzato attaccando la donna.&quot;],[&quot;Alla fine la donna bianca era costretta a bloccare il pedone in c1.&quot;,1,&quot;Per questo non poteva difendere nient’altro.&quot;]],&quot;id&quot;:&quot;sc34-45&quot;}\"></div>",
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
     "s": "d6",
     "tito": "Quale casa occupare?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2r1n1k1/pp3ppp/8/3P4/8/8/PP3PPP/2R3K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d6&quot;],&quot;si&quot;:&quot;Un pezzo nero in d6 ferma il pedone.&quot;,&quot;aiuto&quot;:&quot;È la casa in cui il pedone vorrebbe andare.&quot;,&quot;id&quot;:&quot;sc34-46&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa di blocco è quella immediatamente davanti al pedone.",
     "t": "Il pedone bianco in d5 è passato. Tocca la casa di blocco."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Ce8",
     "tito": "Il miglior carceriere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;3q1rk1/pp3ppp/5n2/2pPp3/2P1P3/3B4/PP4PP/3Q1RK1 b - -&quot;,&quot;sol&quot;:[&quot;f6e8&quot;],&quot;no&quot;:{&quot;d8d6&quot;:&quot;La donna vale troppo per fare la guardia. Qualsiasi attacco la costringe ad andarsene.&quot;,&quot;f6d7&quot;:&quot;Da d7 il cavallo non raggiunge d6.&quot;,&quot;f6e4&quot;:&quot;Il cavallo viene catturato dall’alfiere.&quot;},&quot;si&quot;:&quot;Dalla casa e8 il cavallo entrerà in d6 e bloccherà il pedone.&quot;,&quot;altro&quot;:&quot;Chi perde meno, stando fermo davanti a un pedone? Cerca la strada per d6.&quot;,&quot;id&quot;:&quot;sc34-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo passa da e8 e arriva in d6. Lì non perde forza, perché continua ad attaccare le case intorno, compresi i pedoni in c4 e in e4. Una torre o la donna diventerebbero passive, e la donna sarebbe scacciata da qualunque attacco.",
     "t": "Il pedone in d5 è passato e protetto. Porta verso la casa di blocco il pezzo più adatto, in modo che vi arrivi alla mossa successiva."
    },
    {
     "l": 2,
     "s": "c4 ed e4",
     "tito": "Che cosa vede il cavallo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2b1r1k1/p5pp/1p1n1p2/2pPr3/2P1P3/3B4/1P3NPP/4RRK1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c4&quot;,&quot;e4&quot;],&quot;si&quot;:&quot;Sono proprio le basi del pedone d5.&quot;,&quot;aiuto&quot;:&quot;Segui le L del cavallo.&quot;,&quot;id&quot;:&quot;sc34-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa di blocco il cavallo attacca i due pedoni che sostengono d5. Se uno cade, anche il pedone passato perde la sua base.",
     "t": "Il cavallo in d6 non si limita a fermare il pedone. Tocca i pedoni bianchi che attacca."
    },
    {
     "l": 2,
     "s": "60…&nbsp;Rd3 61.&nbsp;Cd1 Rc2 62.&nbsp;Re2 f3+ 63.&nbsp;Re3 Rxd1",
     "tito": "Scacciare il guardiano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/1N6/4kp2/8/3p1K2/8 w - -&quot;,&quot;prima&quot;:&quot;b5c3&quot;,&quot;linea&quot;:[&quot;e4d3&quot;,&quot;c3d1&quot;,&quot;d3c2&quot;,&quot;f2e2&quot;,&quot;f4f3&quot;,&quot;e2e3&quot;,&quot;c2d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Avvicina il re alla casa di promozione.&quot;,&quot;id&quot;:&quot;sc34-49&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo bianco si mette in d1 e blocca il pedone. Il re nero gli va incontro, e con lo scacco del pedone f il re bianco deve abbandonarlo.",
     "t": "Tocca al Nero. Il pedone in d2 verrà bloccato. Allontana chi lo ferma.",
     "tag": "Lichess P0kaf"
    },
    {
     "l": 2,
     "s": "a) F · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Due pedoni passati uniti sono sempre un vantaggio.&quot;,0,&quot;Se sono bloccati possono chiudere i pezzi del loro stesso colore.&quot;],[&quot;La donna è il pezzo migliore per bloccare un pedone.&quot;,0,&quot;È il peggiore, perché deve fuggire da ogni attacco.&quot;],[&quot;Un cavallo in casa di blocco può attaccare i pedoni vicini.&quot;,1,&quot;È uno dei motivi per cui è il bloccatore ideale.&quot;],[&quot;Nel finale il re può essere un buon bloccatore.&quot;,1,&quot;Con pochi pezzi in gioco corre pochi pericoli.&quot;]],&quot;id&quot;:&quot;sc34-50&quot;}\"></div>",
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
     "s": "d4",
     "tito": "La base",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;3r1rk1/1p2n1qp/p1p4n/3pPpp1/1QPP4/1P3BP1/P3N2P/R4RK1 b - -&quot;,&quot;sol&quot;:[&quot;d4&quot;],&quot;si&quot;:&quot;È il vero bersaglio di Nimzowitsch.&quot;,&quot;aiuto&quot;:&quot;Un pedone difende in diagonale.&quot;,&quot;id&quot;:&quot;sc34-51&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone e5 è protetto da quello in d4. Se la base cade, il pedone passato diventa debole.",
     "t": "Il pedone in e5 è passato e protetto. Tocca la sua base."
    },
    {
     "l": 2,
     "s": "La casa f5.",
     "tito": "Un pedone per una casa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;3r1rk1/1p2n1qp/p1p4n/3pP1p1/1QPP1p2/1P3BP1/P3N2P/R4RK1 w - -&quot;,&quot;sol&quot;:[&quot;f5&quot;],&quot;si&quot;:&quot;Dalla casa f5 il cavallo attacca d4 e nessun pedone bianco lo può scacciare.&quot;,&quot;aiuto&quot;:&quot;Da dove è partito il pedone?&quot;,&quot;id&quot;:&quot;sc34-52&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone f avanza e lascia libera f5. Con g4 il Nero toglie poi al Bianco la possibilità di cacciare il cavallo con un pedone.",
     "t": "Il Nero ha appena giocato f4. Quale casa ha liberato per un cavallo? Toccala."
    },
    {
     "l": 2,
     "s": "1.&nbsp;bxc4",
     "tito": "Con quale pezzo riprendere?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3r1rk1/1p2n1qp/p1p5/4Pn2/2pP1Pp1/1PQ5/P3N1BP/R4RK1 w - -&quot;,&quot;sol&quot;:[&quot;b3c4&quot;],&quot;no&quot;:{&quot;c3c4&quot;:&quot;È scacco, ma il re si sposta e la casa d5 resta libera per il cavallo.&quot;},&quot;si&quot;:&quot;Uno scacco in sé non vale nulla. La casa d5 invece vale molto.&quot;,&quot;altro&quot;:&quot;Quale ripresa controlla d5 con un pedone?&quot;,&quot;id&quot;:&quot;sc34-53&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo bxc4 il pedone in c4 controlla d5, e il secondo cavallo nero non vi si può installare. Catturando con la donna il Bianco dà uno scacco, ma lascia al Nero la casa migliore. Nella partita te Kolsté riprese con la donna.",
     "t": "Mettiti dalla parte del Bianco. Riprendi in c4 in modo da togliere al cavallo nero in e7 la casa d5."
    },
    {
     "l": 2,
     "s": "c3, d3, e2",
     "tito": "Tre pezzi per una base",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;3r1r1k/1p4q1/p1p5/3nPn2/3P1Ppp/1PQR4/P3N1BP/5RK1 w - -&quot;,&quot;sol&quot;:[&quot;c3&quot;,&quot;d3&quot;,&quot;e2&quot;],&quot;si&quot;:&quot;Un solo cavallo ne tiene occupati tre. Per questo qui vale più del pedone passato.&quot;,&quot;aiuto&quot;:&quot;Cerca chi guarda d4 lungo la diagonale, lungo la colonna e con un salto di cavallo.&quot;,&quot;id&quot;:&quot;sc34-54&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in f5 attacca d4 e non può essere scacciato da un pedone. La donna, la torre e il cavallo del Bianco devono restare a difendere la base, mentre il pedone passato in e5 è fermo.",
     "t": "Il cavallo nero in f5 attacca d4, la base del pedone passato. Tocca tutti i pezzi bianchi che la difendono."
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc34.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Nove posizioni tratte da partite giocate su Lichess. In ognuna c’è un pedone passato, ma quasi sempre bisogna prima occuparsi di chi lo sorveglia.",
    "es": [
     {
      "l": 1,
      "s": "1.&nbsp;Dxb5 Txb5 2.&nbsp;c7",
      "tito": "Il cambio che distrae",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3R4/5pk1/1pP4p/1q2r1p1/5p2/5P2/1Q4KP/8 w - -&quot;,&quot;linea&quot;:[&quot;b2b5&quot;,&quot;e5b5&quot;,&quot;c6c7&quot;],&quot;si&quot;:&quot;La torre nera è finita in b5 e non torna in tempo.&quot;,&quot;altro&quot;:&quot;Dove finirà la torre nera se cambi le donne?&quot;,&quot;id&quot;:&quot;sc34-55&quot;}\"></div>",
      "nr": 1,
      "sv": "Il Bianco cattura la donna in b5. Il Nero deve riprendere con la torre, che era l’unico pezzo in grado di raggiungere il pedone. Il pedone avanza in c7 e la torre in d8 controlla già la casa c8.",
      "t": "Tocca al Bianco. La torre in d8 aspetta il pedone c6.",
      "tag": "Lichess oH0BW"
     },
     {
      "l": 1,
      "s": "1…&nbsp;e2 2.&nbsp;Txd2 e1=D",
      "tito": "Due pedoni, una torre",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3R4/8/p1p5/8/1P3K2/Pk2p3/3p4/8 b - -&quot;,&quot;linea&quot;:[&quot;e3e2&quot;,&quot;d8d2&quot;,&quot;e2e1q&quot;],&quot;si&quot;:&quot;La torre ha preso in d2 e l’altro pedone è diventato donna.&quot;,&quot;altro&quot;:&quot;Porta anche il secondo pedone in seconda traversa.&quot;,&quot;gira&quot;:1,&quot;id&quot;:&quot;sc34-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone avanza in e2 e le minacce di promozione diventano due, in d1 e in e1. La torre può eliminare un pedone solo.",
      "t": "Tocca al Nero. La torre bianca può catturare un pedone, non due.",
      "tag": "Lichess sB8S3"
     },
     {
      "l": 2,
      "s": "1…&nbsp;b2 2.&nbsp;Tb1 a3",
      "tito": "Uniti sul bordo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r7/2k3pp/2P2p2/3Pp3/pK2P3/1p3P2/6PP/2R5 b - -&quot;,&quot;linea&quot;:[&quot;b3b2&quot;,&quot;c1b1&quot;,&quot;a4a3&quot;],&quot;si&quot;:&quot;La torre è inchiodata al suo compito e il secondo pedone arriva.&quot;,&quot;altro&quot;:&quot;Guadagna un tempo sulla torre, poi chiama il compagno.&quot;,&quot;gira&quot;:1,&quot;id&quot;:&quot;sc34-57&quot;}\"></div>",
      "nr": 1,
      "sv": "La spinta in b2 attacca la torre, che deve bloccare il pedone in b1. Poi il pedone a arriva in a3, sostenuto dalla torre in a8. La minaccia è a2, e se la torre cattura in b2 il pedone la riprende.",
      "t": "Tocca al Nero. I pedoni a4 e b3 sono passati e uniti.",
      "tag": "Lichess X2hQO"
     },
     {
      "l": 2,
      "s": "1…&nbsp;Txe3+ 2.&nbsp;fxe3 d2",
      "tito": "Via l’alfiere",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/7R/1p6/3brp2/8/P1PpB1KP/1P3P2/8 b - -&quot;,&quot;linea&quot;:[&quot;e5e3&quot;,&quot;f2e3&quot;,&quot;d3d2&quot;],&quot;si&quot;:&quot;Il guardiano è sparito e il pedone è a un passo dalla fine.&quot;,&quot;altro&quot;:&quot;Quale pezzo controlla la casa d2?&quot;,&quot;gira&quot;:1,&quot;id&quot;:&quot;sc34-58&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere in e3 controlla d2, la casa che serve al pedone. La torre lo cattura con scacco e il pedone f deve riprendere. Il pedone nero avanza, e la torre bianca non può intervenire perché l’alfiere in d5 le chiude la colonna.",
      "t": "Tocca al Nero. L’alfiere in e3 sorveglia il pedone d3.",
      "tag": "Lichess rJkOK"
     },
     {
      "l": 2,
      "s": "1.&nbsp;Te5 Tc3 2.&nbsp;e7",
      "tito": "Una torre in mezzo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7p/4P1p1/pR3p2/3k1P1P/4r3/5K2/8 w - -&quot;,&quot;linea&quot;:[&quot;b5e5&quot;,&quot;e3c3&quot;,&quot;e6e7&quot;],&quot;si&quot;:&quot;È un’ostruzione. La torre nera non vede più il pedone.&quot;,&quot;altro&quot;:&quot;Chiudi la colonna e con un pezzo protetto.&quot;,&quot;id&quot;:&quot;sc34-59&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre si mette in e5, fra il pedone e la torre nera che lo sorveglia da dietro. È protetta dal pedone f4. Se il Nero cambia, il pedone f riprende e i due pedoni sono imprendibili. Se non cambia, il pedone avanza in e7.",
      "t": "Tocca al Bianco. La torre nera controlla il pedone e6 dalla casa e3.",
      "tag": "Lichess WQXg8"
     },
     {
      "l": 2,
      "s": "1.&nbsp;Tg7+ Rxg7 2.&nbsp;e8=D",
      "tito": "Il re deviato",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/q3Pk2/8/5PRK/8/7P/P7/8 w - -&quot;,&quot;linea&quot;:[&quot;g5g7&quot;,&quot;f7g7&quot;,&quot;e7e8q&quot;],&quot;si&quot;:&quot;Una torre per una donna, e restano altri pedoni.&quot;,&quot;altro&quot;:&quot;Costringi il re ad allontanarsi da e8.&quot;,&quot;id&quot;:&quot;sc34-60&quot;}\"></div>",
      "nr": 1,
      "sv": "Lo scacco in g7 pone il re davanti a una scelta senza uscita. Se cattura la torre, lascia la casa e8 e il pedone si promuove. Se scappa, la torre attacca la donna in a7 lungo la settima traversa.",
      "t": "Tocca al Bianco. Il re nero è l’unico guardiano della casa e8.",
      "tag": "Lichess s1kZC"
     },
     {
      "l": 2,
      "s": "1…&nbsp;Af3+ 2.&nbsp;Rxf3 e2",
      "tito": "Un alfiere per esca",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/8/p4p2/3b1B1R/1P6/P3p2P/4K3/8 b - -&quot;,&quot;linea&quot;:[&quot;d5f3&quot;,&quot;e2f3&quot;,&quot;e3e2&quot;],&quot;si&quot;:&quot;Il re ha lasciato la casa di blocco e non può tornare.&quot;,&quot;altro&quot;:&quot;Attira il re fuori dalla colonna e.&quot;,&quot;gira&quot;:1,&quot;id&quot;:&quot;sc34-61&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere dà scacco in f3 e attacca anche la torre in h5. Il re deve catturarlo, ma così non è più davanti al pedone, che avanza in e2 sostenuto dalla torre.",
      "t": "Tocca al Nero. Il re bianco blocca il pedone e3.",
      "tag": "Lichess borTr"
     },
     {
      "l": 3,
      "s": "1.&nbsp;Txh3 Txh3 2.&nbsp;c7 Th8 3.&nbsp;Td8",
      "tito": "Deviare e poi chiudere",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7r/8/p1P5/5p2/3Rpk2/1P4Rr/P4K2/8 w - -&quot;,&quot;linea&quot;:[&quot;g3h3&quot;,&quot;h8h3&quot;,&quot;c6c7&quot;,&quot;h3h8&quot;,&quot;d4d8&quot;],&quot;si&quot;:&quot;Prima una deviazione, poi un’ostruzione.&quot;,&quot;altro&quot;:&quot;Togli la torre nera dall’ottava traversa, e quando torna sbarrale la strada.&quot;,&quot;id&quot;:&quot;sc34-62&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cambio in h3 porta la torre nera lontano dall’ottava traversa. Il pedone avanza in c7. La torre torna in h8, ma quella bianca si interpone in d8. Se viene catturata, il pedone riprende e si promuove.",
      "t": "Tocca al Bianco. La torre in h8 difende la casa c8.",
      "tag": "Lichess McWGo"
     },
     {
      "l": 3,
      "s": "1.&nbsp;d7 Cxd7 2.&nbsp;Tc8+ Dxc8 3.&nbsp;Txc8+",
      "tito": "Il pedone si sacrifica",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1q4k1/2R2pp1/1nRP3p/p7/6P1/7P/P4P2/6K1 w - -&quot;,&quot;linea&quot;:[&quot;d6d7&quot;,&quot;b6d7&quot;,&quot;c7c8&quot;,&quot;b8c8&quot;,&quot;c6c8&quot;],&quot;si&quot;:&quot;Il pedone passato ha allontanato il cavallo dalla casa c8.&quot;,&quot;altro&quot;:&quot;Chi difende la casa c8? Dagli qualcosa da catturare.&quot;,&quot;id&quot;:&quot;sc34-63&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone avanza in d7 e controlla c8. Se il cavallo lo cattura, abbandona la difesa di quella casa. La torre dà scacco in c8, la donna deve prenderla e l’altra torre riprende con scacco. Il Bianco resta con una torre contro un cavallo.",
      "t": "Tocca al Bianco. Il pedone d6 non arriverà in fondo, ma può servire lo stesso.",
      "tag": "Lichess E1tnK"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: il pedone passato",
  "gruppi": [
   {
    "istr": "Venti problemi, dal più facile al più difficile. In ognuno un pedone passato arriva in fondo o costa all’avversario un pezzo.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/3p3p/p2N2p1/6P1/1k5P/3K4 w - -&quot;,&quot;prima&quot;:&quot;d1d2&quot;,&quot;linea&quot;:[&quot;a4a3&quot;,&quot;d2d3&quot;,&quot;a3a2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re nero controlla b3 e c2, le case da cui il cavallo avrebbe potuto fermare il pedone.&quot;,&quot;id&quot;:&quot;li-zbjpj&quot;,&quot;tit&quot;:&quot;Lichess zbjpj · difficoltà 505&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2p2N2/k7/7K/1p6/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;h5g4&quot;,&quot;linea&quot;:[&quot;b4b3&quot;,&quot;f7g5&quot;,&quot;b3b2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo parte troppo tardi e non fa in tempo a controllare b1.&quot;,&quot;id&quot;:&quot;li-whGdx&quot;,&quot;tit&quot;:&quot;Lichess whGdx · difficoltà 585&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1b6/8/1PP3p1/4kp1p/1K5P/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;f5f4&quot;,&quot;linea&quot;:[&quot;c6c7&quot;,&quot;b8c7&quot;,&quot;b6c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;I due pedoni uniti costringono l’alfiere a sacrificarsi, e quello che riprende arriva in fondo.&quot;,&quot;id&quot;:&quot;li-bep7b&quot;,&quot;tit&quot;:&quot;Lichess bep7b · difficoltà 676&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p7/2P2k2/3B3K/3b4/6p1/P7/8 b - -&quot;,&quot;prima&quot;:&quot;f6e5&quot;,&quot;linea&quot;:[&quot;c6c7&quot;,&quot;e5d5&quot;,&quot;c7c8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il Bianco lascia il proprio alfiere al re nero e usa quel tempo per promuovere.&quot;,&quot;id&quot;:&quot;li-afyG5&quot;,&quot;tit&quot;:&quot;Lichess afyG5 · difficoltà 773&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6K1/8/1p2n2P/1k4P1/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;b4c4&quot;,&quot;linea&quot;:[&quot;h5h6&quot;,&quot;e5g4&quot;,&quot;h6h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo cattura un pedone e perde la mossa che gli serviva per fermare l’altro.&quot;,&quot;id&quot;:&quot;li-VvF6V&quot;,&quot;tit&quot;:&quot;Lichess VvF6V · difficoltà 938&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/pp6/2n2k1P/5P2/4K3/8/1P6/8 b - -&quot;,&quot;prima&quot;:&quot;c6e7&quot;,&quot;linea&quot;:[&quot;h6h7&quot;,&quot;f6g7&quot;,&quot;f5f6&quot;,&quot;g7f6&quot;,&quot;h7h8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il secondo pedone si sacrifica con scacco e porta via il re da g7. Il pedone h si promuove.&quot;,&quot;id&quot;:&quot;li-wKJys&quot;,&quot;tit&quot;:&quot;Lichess wKJys · difficoltà 1032&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p3P3/6R1/k4K1p/1p6/8/7r/8 b - -&quot;,&quot;prima&quot;:&quot;h2e2&quot;,&quot;linea&quot;:[&quot;g6e6&quot;,&quot;e2e6&quot;,&quot;f5e6&quot;,&quot;b4b3&quot;,&quot;e7e8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre si offre a quella che sorveglia il pedone da dietro. Dopo il cambio nessuno lo ferma.&quot;,&quot;id&quot;:&quot;li-iuqev&quot;,&quot;tit&quot;:&quot;Lichess iuqev · difficoltà 1212&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2k2p2/3p3N/pp1Pp3/1P2P1PP/n3PK2/8/8 w - -&quot;,&quot;prima&quot;:&quot;b4a5&quot;,&quot;linea&quot;:[&quot;b5b4&quot;,&quot;h4h5&quot;,&quot;b4b3&quot;,&quot;h6f7&quot;,&quot;b3b2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo bianco è dall’altra parte della scacchiera. Il pedone b corre indisturbato.&quot;,&quot;id&quot;:&quot;li-fSeFl&quot;,&quot;tit&quot;:&quot;Lichess fSeFl · difficoltà 1341&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/6p1/1Q4P1/4PP2/6NK/2pq4/2k5 w - -&quot;,&quot;prima&quot;:&quot;g3e2&quot;,&quot;linea&quot;:[&quot;c1d1&quot;,&quot;e2g3&quot;,&quot;c2c1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re nero occupava la casa di promozione. Si toglie e il pedone passa.&quot;,&quot;id&quot;:&quot;li-BNT0b&quot;,&quot;tit&quot;:&quot;Lichess BNT0b · difficoltà 1409&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6R1/1P1k1P2/7p/2b5/3pp3/8/4K3 w - -&quot;,&quot;prima&quot;:&quot;b6b7&quot;,&quot;linea&quot;:[&quot;d3d2&quot;,&quot;e1d1&quot;,&quot;c4b3&quot;,&quot;d1e2&quot;,&quot;d2d1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re bianco blocca il pedone in d1. Lo scacco dell’alfiere lo scaccia e il pedone si promuove.&quot;,&quot;id&quot;:&quot;li-13i3l&quot;,&quot;tit&quot;:&quot;Lichess 13i3l · difficoltà 1460&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/kpN5/7R/1P2p3/P1Pr1p1p/2K4P/8 w - -&quot;,&quot;prima&quot;:&quot;h5h3&quot;,&quot;linea&quot;:[&quot;f3f2&quot;,&quot;h3d3&quot;,&quot;e4d3&quot;,&quot;c2d3&quot;,&quot;f2f1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone avanza e scopre la torre nera contro quella bianca in h3. Dopo i cambi il re è in d3 e la promozione dà scacco.&quot;,&quot;id&quot;:&quot;li-GWCve&quot;,&quot;tit&quot;:&quot;Lichess GWCve · difficoltà 1516&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1N6/6P1/2p1n3/P5kP/8/6K1 w - -&quot;,&quot;prima&quot;:&quot;g5g6&quot;,&quot;linea&quot;:[&quot;c4c3&quot;,&quot;g6g7&quot;,&quot;e4f6&quot;,&quot;g1f1&quot;,&quot;c3c2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo nero ferma il pedone g dalla casa f6, e intanto il pedone c non ha più ostacoli.&quot;,&quot;id&quot;:&quot;li-C8djs&quot;,&quot;tit&quot;:&quot;Lichess C8djs · difficoltà 1581&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2b5/1P6/2Pp4/5k2/6p1/2P3K1/8 b - -&quot;,&quot;prima&quot;:&quot;c7e5&quot;,&quot;linea&quot;:[&quot;c5c6&quot;,&quot;e5d4&quot;,&quot;c6c7&quot;,&quot;d4b6&quot;,&quot;c7c8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere non può sorvegliare due pedoni. Quando cattura in b6, l’altro si promuove.&quot;,&quot;id&quot;:&quot;li-R4RIA&quot;,&quot;tit&quot;:&quot;Lichess R4RIA · difficoltà 1630&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3b4/pp1k2PP/2p3p1/P1P2p2/1P2pK2/2P5/8 b - -&quot;,&quot;prima&quot;:&quot;d7c6&quot;,&quot;linea&quot;:[&quot;f3e2&quot;,&quot;c6e4&quot;,&quot;h6h7&quot;,&quot;e4g6&quot;,&quot;h7h8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Prima il re si mette davanti al pedone e3. Poi l’alfiere nero non riesce a fermare i due pedoni uniti.&quot;,&quot;id&quot;:&quot;li-kHtAJ&quot;,&quot;tit&quot;:&quot;Lichess kHtAJ · difficoltà 1740&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p2P2r/2pB4/2P2k2/2KPr3/7p/5R2/8 b - -&quot;,&quot;prima&quot;:&quot;f5g4&quot;,&quot;linea&quot;:[&quot;f2f4&quot;,&quot;e4f4&quot;,&quot;e7e8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco in f4 devia la torre dalla colonna e. Il pedone si promuove.&quot;,&quot;id&quot;:&quot;li-tvx3w&quot;,&quot;tit&quot;:&quot;Lichess tvx3w · difficoltà 1826&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5N1p/6pb/8/1k1pP3/2p2PP1/2K4P/8 w - -&quot;,&quot;prima&quot;:&quot;f7h6&quot;,&quot;linea&quot;:[&quot;d4d3&quot;,&quot;c2d3&quot;,&quot;b4b3&quot;,&quot;h6f7&quot;,&quot;c3c2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Un pedone si sacrifica con scacco e allontana il re da c2. Il re nero prende il controllo di quella casa.&quot;,&quot;id&quot;:&quot;li-431XT&quot;,&quot;tit&quot;:&quot;Lichess 431XT · difficoltà 1915&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/P1n2p1k/2N5/8/8/5K2/8/8 b - -&quot;,&quot;prima&quot;:&quot;h7g6&quot;,&quot;linea&quot;:[&quot;c6e7&quot;,&quot;g6f6&quot;,&quot;e7d5&quot;,&quot;c7d5&quot;,&quot;a7a8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo nero difendeva la casa a8. Due scacchi del cavallo bianco lo costringono a lasciarla.&quot;,&quot;id&quot;:&quot;li-GqBvt&quot;,&quot;tit&quot;:&quot;Lichess GqBvt · difficoltà 1966&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3q2r1/3P1pk1/p3b3/1p2Q3/P1pR4/2P5/1P4P1/6K1 b - -&quot;,&quot;prima&quot;:&quot;g7g6&quot;,&quot;linea&quot;:[&quot;e5g3&quot;,&quot;g6f6&quot;,&quot;g3g8&quot;,&quot;d8g8&quot;,&quot;d7d8q&quot;,&quot;g8d8&quot;,&quot;d4d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna cattura in g8 e attira quella nera lontano da d8. Il pedone si promuove con scacco e alla fine resta una torre in più.&quot;,&quot;id&quot;:&quot;li-N5Axl&quot;,&quot;tit&quot;:&quot;Lichess N5Axl · difficoltà 2059&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5R2/4K3/1p6/3P4/8/2r5/P3kp2/8 w - -&quot;,&quot;prima&quot;:&quot;d5d6&quot;,&quot;linea&quot;:[&quot;c3e3&quot;,&quot;e7d7&quot;,&quot;e3f3&quot;,&quot;f8f3&quot;,&quot;e2f3&quot;,&quot;d7e7&quot;,&quot;f2f1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre nera si offre in f3. Dopo il cambio la colonna f è libera e il pedone arriva in f1.&quot;,&quot;id&quot;:&quot;li-gyJLZ&quot;,&quot;tit&quot;:&quot;Lichess gyJLZ · difficoltà 2138&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/b7/P3k2p/4p1p1/4KpP1/2B4P/8/8 w - -&quot;,&quot;prima&quot;:&quot;c3e5&quot;,&quot;linea&quot;:[&quot;f4f3&quot;,&quot;e5d4&quot;,&quot;f3f2&quot;,&quot;d4f2&quot;,&quot;a7f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone f obbliga l’alfiere bianco a sacrificarsi. Quello nero riprende e continua a controllare a7.&quot;,&quot;id&quot;:&quot;li-XtFYe&quot;,&quot;tit&quot;:&quot;Lichess XtFYe · difficoltà 2197&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Individua il pedone passato, poi chiediti quale pezzo avversario può ancora fermarlo.&quot;},&quot;id&quot;:&quot;sc34-64&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
