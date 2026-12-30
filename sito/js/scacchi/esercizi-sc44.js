/* SCACCHI, CAPITOLO 44 — testi originali. File generato da SCACCHI/generatori/cap44.py: non modificare a mano. */
LIBRO.capitoli.sc44.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "a8, c8, e8, g8",
     "tito": "Case fuori portata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/3b4/8/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;a8&quot;,&quot;c8&quot;,&quot;e8&quot;,&quot;g8&quot;],&quot;si&quot;:&quot;Sono le case chiare. L’alfiere resta per sempre sulle scure.&quot;,&quot;aiuto&quot;:&quot;Di che colore è la casa d6?&quot;,&quot;id&quot;:&quot;sc44-1&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in d6 è camposcuro. Le case chiare dell’ottava traversa sono a8, c8, e8 e g8. Un pedone che arriva in una di queste quattro case non teme questo alfiere.",
     "t": "Tocca tutte le case dell’ottava traversa che questo alfiere nero non potrà mai controllare."
    },
    {
     "l": 1,
     "s": "1.&nbsp;Ag2#",
     "tito": "Chiudere l’angolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;kb6/8/1K6/8/8/8/8/5B2 w - -&quot;,&quot;sol&quot;:[&quot;f1g2&quot;],&quot;si&quot;:&quot;È la posizione della figura, con l’alfiere in g2 invece che in h1.&quot;,&quot;altro&quot;:&quot;Il re nero è in a8, una casa chiara. Da quale diagonale lo si raggiunge?&quot;,&quot;id&quot;:&quot;sc44-2&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere entra nella diagonale maggiore. Il re bianco toglie a7 e b7 e l’alfiere nero occupa b8. Il Nero non può interporre niente su una diagonale chiara.",
     "t": "Trova il matto in una mossa."
    },
    {
     "l": 1,
     "s": "45…&nbsp;Ad3#",
     "tito": "Matto con due alfieri in gioco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4k3/5p2/5P1p/1b1PP1p1/1P2K1P1/7P/8/2B5 w - -&quot;,&quot;prima&quot;:&quot;e4f5&quot;,&quot;linea&quot;:[&quot;b5d3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re bianco non ha case e l’alfiere bianco non può aiutarlo.&quot;,&quot;id&quot;:&quot;sc44-3&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in d3 dà scacco e controlla e4. I pedoni neri in f7, g5 e h6 tolgono al re e6, g6, f4 e la cattura in g5, le altre case sono occupate dai pedoni bianchi. L’alfiere bianco è camposcuro e non può mettersi in mezzo.",
     "t": "Il re bianco è circondato dai suoi pedoni. Tocca al Nero. Trova il matto.",
     "tag": "Lichess rdACD"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Due alfieri di colore diverso non possono essere cambiati fra loro.&quot;,1,&quot;Non si trovano mai su case dello stesso colore, quindi nessuno dei due può catturare l’altro.&quot;],[&quot;Gli alfieri di colore diverso favoriscono sempre chi si difende.&quot;,0,&quot;Vale nei finali puri. Con donne o torri in gioco favoriscono chi attacca.&quot;],[&quot;Un pedone fermo davanti al re avversario su una casa scura non può essere aiutato da un alfiere campochiaro.&quot;,1,&quot;L’alfiere non può attaccare il re che sta sulla casa scura.&quot;],[&quot;Con re e alfiere contro re e alfiere, senza pedoni, si può forzare il matto.&quot;,0,&quot;Il matto esiste, ma solo se l’avversario collabora.&quot;]],&quot;id&quot;:&quot;sc44-4&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    },
    {
     "l": 3,
     "s": "40…&nbsp;b3 41.&nbsp;c6 b2 42.&nbsp;c7 Ab7",
     "tito": "Ognuno guarda il suo pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6k1/3Bp1p1/P1PbPp2/1p1P2p1/6P1/7P/6K1 w - -&quot;,&quot;prima&quot;:&quot;g1f2&quot;,&quot;linea&quot;:[&quot;b4b3&quot;,&quot;c5c6&quot;,&quot;b3b2&quot;,&quot;c6c7&quot;,&quot;d5b7&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere nero ferma il pedone bianco, quello bianco non può fermare il nero.&quot;,&quot;id&quot;:&quot;sc44-5&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone nero va a promuoversi in b1, una casa chiara, e l’alfiere bianco in d6 è camposcuro. Anche il pedone bianco corre verso una casa chiara, c8, ma l’alfiere nero è campochiaro e da b7 la controlla. La stessa corsa ha due esiti opposti.",
     "t": "Due pedoni pronti a correre, uno per parte. Tocca al Nero. Chi arriva in tempo?",
     "tag": "Lichess paP0k"
    }
   ]
  }
 ],
 "p2": [
  {
   "es": [
    {
     "l": 1,
     "s": "1…&nbsp;Ac7",
     "tito": "Scegliere il bersaglio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3b4/3k3B/8/3PP3/6K1/8/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d8c7&quot;],&quot;si&quot;:&quot;L’alfiere ha trovato il suo bersaglio.&quot;,&quot;altro&quot;:&quot;L’alfiere camposcuro può attaccare solo un pedone che sta su una casa scura.&quot;,&quot;id&quot;:&quot;sc44-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Da c7 l’alfiere attacca il pedone in e5 e controlla d6. Il re bianco deve correre a difenderlo e il blocco è pronto. Con qualsiasi altra mossa il Bianco vince.",
     "t": "Tocca al Nero. Una sola mossa salva la partita."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Re7",
     "tito": "Il re davanti ai pedoni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1b6/5k2/8/3PPB2/5K2/8/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f7e7&quot;],&quot;si&quot;:&quot;Il re controlla d6 insieme all’alfiere.&quot;,&quot;altro&quot;:&quot;Qual è la casa scura che i pedoni vogliono attraversare?&quot;,&quot;id&quot;:&quot;sc44-7&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere attacca già e5, ma il Bianco minaccia di spingere in d6, chiudendo la diagonale con il pedone difeso da e5. Con il re in e7 il pedone in d6 si può catturare. L’alfiere prende, il pedone e riprende e il re nero elimina anche quello.",
     "t": "L’alfiere nero attacca già il pedone in e5. Dove deve andare il re per pareggiare?"
    },
    {
     "l": 2,
     "s": "1…&nbsp;Re6",
     "tito": "Il blocco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;6b1/3k4/8/3PP3/1B2K3/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;d5d6&quot;,&quot;sol&quot;:[&quot;d7e6&quot;],&quot;si&quot;:&quot;Il re blocca il pedone in e5 e controlla d7. È un blocco su case che l’attaccante non vede.&quot;,&quot;no&quot;:{&quot;d7c6&quot;:&quot;Il re si allontana dal pedone in e5, che è il più pericoloso.&quot;},&quot;altro&quot;:&quot;Il re deve stare davanti al pedone in e5 e controllare d7.&quot;,&quot;id&quot;:&quot;sc44-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero in e6 ferma il pedone e, e da lì sorveglia d7. Le case d7 ed e6 sono chiare e l’alfiere bianco è camposcuro, quindi non può scacciare il re né aiutare il pedone d. Con due pedoni in più il Bianco non può vincere.",
     "t": "Il Bianco ha spinto il pedone sbagliato. Giochi con il Nero. Metti il re dove ferma da solo tutti e due i pedoni."
    },
    {
     "l": 2,
     "s": "1.&nbsp;d6",
     "tito": "Due bersagli in un colpo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4k3/2b5/4B3/3PP3/1K6/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;d5d6&quot;],&quot;si&quot;:&quot;L’alfiere nero è attaccato e la sua diagonale è chiusa.&quot;,&quot;altro&quot;:&quot;Non serve tornare a difendere e5 con il re. C’è un modo per chiudere la diagonale.&quot;,&quot;id&quot;:&quot;sc44-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca l’alfiere in c7, chiude la sua diagonale e non si può catturare con profitto, perché il pedone e riprende. L’alfiere bianco in e6 controlla d7, la prossima casa. Con ogni altra mossa il Nero cattura in e5 oppure organizza il blocco.",
     "t": "L’alfiere nero attacca il pedone in e5. Una sola mossa vince."
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 1,
     "s": "1…&nbsp;Ab2",
     "tito": "La diagonale maggiore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5k2/8/4K1PP/8/8/b7/B7/8 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;a3b2&quot;],&quot;si&quot;:&quot;L’alfiere sorveglia g7 da lontano.&quot;,&quot;altro&quot;:&quot;Quale casa scura deve attraversare il pedone g?&quot;,&quot;id&quot;:&quot;sc44-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone g deve passare da g7. Da b2 l’alfiere controlla quella casa a distanza e il re può restare in f8. Se il re va in e8 o in g8, il Bianco conquista g7.",
     "t": "Tocca al Nero. Trova l’unica mossa che pareggia."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Re5",
     "tito": "Proteggere prima di girare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1b4k1/8/3PP3/8/5K2/7B/8/8 w - -&quot;,&quot;sol&quot;:[&quot;f4e5&quot;],&quot;si&quot;:&quot;Il re difende d6 e resta al centro, pronto a passare da un lato o dall’altro.&quot;,&quot;altro&quot;:&quot;Il pedone d ha bisogno di un difensore. Chi può arrivare?&quot;,&quot;id&quot;:&quot;sc44-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone d è attaccato dall’alfiere in b8. Il re lo difende da e5 e resta al centro, pronto a passare da una parte o dall’altra. La spinta in e7 darebbe al re nero il tempo di andare in f7 e i pedoni resterebbero fermi.",
     "t": "I pedoni sono in sesta traversa, ma l’alfiere nero ne attacca uno. Trova l’unica mossa che vince."
    },
    {
     "l": 1,
     "s": "2.&nbsp;Rd5 (anche Rd4)",
     "tito": "Da che parte si passa?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4k3/8/3PP3/Bb2K3/8/8/8/8 w - - 2 2&quot;,&quot;sol&quot;:[&quot;e5d5&quot;,&quot;e5d4&quot;],&quot;si&quot;:&quot;Si entra sempre dal lato opposto a quello scelto dal re avversario.&quot;,&quot;no&quot;:{&quot;e5f6&quot;:&quot;Il re nero è proprio da questa parte e sorveglia f7.&quot;,&quot;e5f5&quot;:&quot;Il re nero è proprio da questa parte e sorveglia f7.&quot;,&quot;e5f4&quot;:&quot;Il re nero è proprio da questa parte e sorveglia f7.&quot;,&quot;e6e7&quot;:&quot;È troppo presto. I due pedoni restano bloccati sulle case chiare e il Nero pareggia. Prima deve arrivare il re.&quot;},&quot;altro&quot;:&quot;Dov’è il re nero? Conviene andargli incontro o girare al largo?&quot;,&quot;id&quot;:&quot;sc44-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero è andato in e8 e difende il lato destro. A sinistra non c’è nessuno, e l’alfiere in a5 controlla già c7 e d8. Il re bianco passa da c5 e c6 e arriva in c7.",
     "t": "Dopo lo scacco il re nero è andato in e8. Comincia il giro del re bianco dalla parte lasciata libera."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Con due pedoni uniti sul bordo la difesa ha buone possibilità di patta.&quot;,1,&quot;Il re che attacca può passare soltanto da un lato.&quot;],[&quot;Con pedoni in sesta conviene spingerne subito uno in settima.&quot;,0,&quot;Nella posizione con d6 ed e6 tutte e due le spinte immediate pareggiano.&quot;],[&quot;Lo scacco d’alfiere serve a sapere da che parte passerà il re.&quot;,1,&quot;Il re che difende deve scegliere un lato, e quello che attacca prende l’altro.&quot;],[&quot;Chi difende non deve mai catturare un alfiere offerto.&quot;,0,&quot;Nell’esempio del sacrificio catturare è l’unica mossa che pareggia.&quot;]],&quot;id&quot;:&quot;sc44-13&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    },
    {
     "l": 3,
     "s": "44…&nbsp;e3 45.&nbsp;fxe3 dxe3 46.&nbsp;Axg7 e2",
     "tito": "Una porta si apre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6p1/2p4p/P1P5/2bppKP1/3k3P/1B3P2/8 w - -&quot;,&quot;prima&quot;:&quot;b2a1&quot;,&quot;linea&quot;:[&quot;e4e3&quot;,&quot;f2e3&quot;,&quot;d4e3&quot;,&quot;a1g7&quot;,&quot;e3e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re nero in d3 chiude le strade all’alfiere bianco.&quot;,&quot;id&quot;:&quot;sc44-14&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in e3 offre un pedone per farne avanzare un altro. Dopo il cambio la diagonale maggiore si apre e l’alfiere bianco può prendere in g7, ma il pedone nero è già in e2. La casa e1 è scura, però le vie che ci portano passano da c3 e d2, controllate dal re nero.",
     "t": "Tre pedoni neri al centro. Trova la spinta che ne manda uno a promozione.",
     "tag": "Lichess HKEC3"
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "a6, a8, c6 e d5",
     "tito": "Un alfiere senza case",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2k5/Kb6/8/3P4/2P5/6B1/8/8 b - - 16 9&quot;,&quot;sol&quot;:[&quot;a6&quot;,&quot;a8&quot;,&quot;c6&quot;,&quot;d5&quot;],&quot;si&quot;:&quot;Quattro case, e in tutte e quattro l’alfiere viene catturato.&quot;,&quot;aiuto&quot;:&quot;L’alfiere si muove in quattro direzioni. Conta anche la casa occupata da un pedone bianco.&quot;,&quot;id&quot;:&quot;sc44-15&quot;}\"></div>",
     "nr": 1,
     "sv": "In a6 e in a8 l’alfiere viene catturato dal re, in c6 dal pedone d5, in d5 dal pedone c4. Se a muoversi è il re, l’alfiere resta senza difesa e il re bianco lo prende in b7. È uno Zugzwang, e il Nero perde soltanto perché deve muovere.",
     "t": "Tocca al Nero. Tocca tutte le case in cui l’alfiere nero può andare e chiediti, per ognuna, chi lo cattura."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Axb6 2.&nbsp;cxb6 Rxb6",
     "tito": "La fretta costa cara",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/bk6/8/1PP5/2K3B1/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;b5b6&quot;,&quot;linea&quot;:[&quot;a7b6&quot;,&quot;c5b6&quot;,&quot;b7b6&quot;],&quot;si&quot;:&quot;Non ci sono più pedoni. Alfiere e re controllavano insieme b6.&quot;,&quot;altro&quot;:&quot;Conta quante volte è controllata la casa b6.&quot;,&quot;id&quot;:&quot;sc44-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero dà l’alfiere per i due pedoni, e senza pedoni non si vince. Il Bianco doveva prima costringere il re nero ad abbandonare b6.",
     "t": "Il Bianco ha spinto troppo presto in b6. Giochi con il Nero. Raggiungi la patta."
    },
    {
     "l": 2,
     "s": "1.&nbsp;f5+",
     "tito": "Avanti sul colore proibito",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/2B5/4K1k1/4P3/5P2/8/8/3b4 w - -&quot;,&quot;sol&quot;:[&quot;f4f5&quot;],&quot;si&quot;:&quot;Il pedone è passato con scacco dalla casa che il Nero voleva occupare.&quot;,&quot;altro&quot;:&quot;In quale casa andrebbe il re nero se toccasse a lui?&quot;,&quot;id&quot;:&quot;sc44-17&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa f5 è chiara, il colore che l’alfiere bianco non controlla. Il re in e6 sostiene il pedone, e dopo questa spinta anche il pedone e è libero di avanzare. Se il Bianco aspetta, il re nero va in f5 e tutto si ferma.",
     "t": "Il re nero sta per bloccare i pedoni. Una sola mossa vince."
    },
    {
     "l": 2,
     "s": "46…&nbsp;g4 47.&nbsp;fxg4 hxg4 48.&nbsp;Axg4 Rxg4",
     "tito": "Un alfiere contro la sponda",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/4K3/4p1pp/4Pb2/5PkB/6P1/8 w - -&quot;,&quot;prima&quot;:&quot;e6f6&quot;,&quot;linea&quot;:[&quot;g5g4&quot;,&quot;f3g4&quot;,&quot;h5g4&quot;,&quot;h3g4&quot;,&quot;g3g4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere bianco non aveva altre case.&quot;,&quot;id&quot;:&quot;sc44-18&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere bianco in h3 ha una sola diagonale, e il pedone in g4 la chiude. Il Bianco può catturare due volte in g4, ma il re nero riprende per ultimo e resta con un alfiere in più.",
     "t": "L’alfiere bianco in h3 ha pochissimo spazio. Tocca al Nero.",
     "tag": "Lichess fO7LR"
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 2,
     "s": "a5, b5 oppure c5",
     "tito": "Il secondo pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;8/5k2/8/5PK1/8/2B5/8/3b4 b - -&quot;,&quot;pezzo&quot;:&quot;wP&quot;,&quot;sol&quot;:[&quot;a5&quot;,&quot;b5&quot;,&quot;c5&quot;],&quot;si&quot;:&quot;Più i pedoni sono lontani, più è difficile fermarli entrambi.&quot;,&quot;no&quot;:{&quot;d5&quot;:&quot;Fra i due pedoni c’è una sola colonna. Il re nero li ferma tutti e due e la partita è patta.&quot;,&quot;h5&quot;:&quot;Fra i due pedoni c’è una sola colonna, e il re nero è vicino. È patta.&quot;,&quot;e5&quot;:&quot;Così i pedoni sono uniti. Qui cerchiamo due pedoni separati.&quot;},&quot;altro&quot;:&quot;Il pedone va sulla quinta traversa, con almeno due colonne vuote fra lui e quello in f5.&quot;,&quot;id&quot;:&quot;sc44-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Con due o più colonne in mezzo il re e l’alfiere neri devono dividersi e il Bianco vince. In d5 il pedone è troppo vicino, perché fra i due resta solo la colonna e. In h5 c’è lo stesso difetto, dall’altra parte. In e5 i pedoni sarebbero uniti.",
     "t": "Tocca al Nero. Metti un secondo pedone bianco sulla <b>quinta traversa</b>, separato da quello in f5, in modo che il Bianco possa vincere."
    },
    {
     "l": 2,
     "s": "1.&nbsp;c7",
     "tito": "Il pedone dalla parte giusta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/4b2B/2P5/3k1P2/8/7K/8/8 w - -&quot;,&quot;sol&quot;:[&quot;c6c7&quot;],&quot;si&quot;:&quot;La casa c8 è fuori dalla portata dell’alfiere nero.&quot;,&quot;altro&quot;:&quot;Di che colore è la casa c8? E l’alfiere nero?&quot;,&quot;id&quot;:&quot;sc44-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone va a promuoversi in c8, una casa chiara, e l’alfiere nero in e7 è camposcuro. Il re nero è troppo lontano. La spinta in f6 regalerebbe un pedone all’alfiere e lascerebbe al re nero il tempo di prendere in c6.",
     "t": "Quale pedone si spinge? Trova l’unica mossa che vince."
    },
    {
     "l": 3,
     "s": "1.&nbsp;c7",
     "tito": "L’altro pedone fa la guardia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6b1/8/1KP5/4kP2/8/8/8/4B3 w - -&quot;,&quot;sol&quot;:[&quot;c6c7&quot;],&quot;si&quot;:&quot;Il pedone f controlla e6 e tiene lontano l’alfiere.&quot;,&quot;altro&quot;:&quot;Da quale casa l’alfiere nero vorrebbe controllare c8? Chi la sorveglia?&quot;,&quot;id&quot;:&quot;sc44-21&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere nero è campochiaro e potrebbe fermare il pedone da e6, ma quella casa è controllata dal pedone f. Se il re nero prende in f5 perde il tempo decisivo e il pedone c si promuove. Il pedone in f5 serve qui, non a promuoversi.",
     "t": "Il re nero attacca il pedone in f5. Una sola mossa vince."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Rf5",
     "tito": "Contro due pedoni vicini",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3b4/K7/2P5/4P1k1/8/8/4B3/8 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g5f5&quot;],&quot;si&quot;:&quot;Il re si prende cura del pedone e, l’alfiere del pedone c.&quot;,&quot;altro&quot;:&quot;L’alfiere sorveglia già c7. A chi tocca il pedone e?&quot;,&quot;id&quot;:&quot;sc44-22&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere controlla c7 e basta da solo a fermare il pedone c. Il re può quindi occuparsi del pedone e, attaccandolo subito. È la divisione dei compiti di chi difende, un pezzo per ogni pedone.",
     "t": "Fra i pedoni c’è una sola colonna e il Nero si può salvare. Trova l’unica mossa."
    },
    {
     "l": 2,
     "s": "d7, f7",
     "tito": "Un re per due case",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4k3/2K5/3P1P2/8/b7/2B5/8/8 w - - 1 5&quot;,&quot;sol&quot;:[&quot;d7&quot;,&quot;f7&quot;],&quot;si&quot;:&quot;Con una colonna in più fra i pedoni il re non ci riuscirebbe.&quot;,&quot;aiuto&quot;:&quot;Sono le case davanti ai due pedoni bianchi.&quot;,&quot;id&quot;:&quot;sc44-23&quot;}\"></div>",
     "nr": 1,
     "sv": "I pedoni in d6 e f6 devono passare da d7 e f7. Il re in e8 è vicino a tutte e due, e l’alfiere bianco in c3 è camposcuro.",
     "t": "Tocca le due case chiare che il re nero deve sorvegliare per fermare i pedoni."
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "1…&nbsp;Ad8",
     "tito": "Fermare il primo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4k3/4b3/2P1B3/1KP5/8/8/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e7d8&quot;],&quot;si&quot;:&quot;L’alfiere controlla c7, e il secondo pedone non può aiutare il primo.&quot;,&quot;altro&quot;:&quot;La casa c8 è chiara. In quale casa scura si può fermare il pedone?&quot;,&quot;id&quot;:&quot;sc44-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in c6 minaccia di andare in c7 e poi in c8, che è una casa chiara. L’alfiere camposcuro deve fermarlo prima, in c7. Prendere in c5 non basta, perché il re bianco riprende e il pedone in c6 corre.",
     "t": "Tocca al Nero. Trova l’unica mossa che pareggia."
    },
    {
     "l": 2,
     "s": "4…&nbsp;Af8",
     "tito": "Lasciare libera la strada",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/2k2P2/4KP2/1B6/1b6/8/8/8 w - - 1 4&quot;,&quot;prima&quot;:&quot;e6f5&quot;,&quot;sol&quot;:[&quot;b4f8&quot;],&quot;si&quot;:&quot;Ora il re può passare da d6, e il pedone in f7 resta fermo.&quot;,&quot;no&quot;:{&quot;c7d6&quot;:&quot;Il re chiude la diagonale da b4 a f8 e il pedone si promuove.&quot;,&quot;b4d6&quot;:&quot;L’alfiere occupa proprio la casa da cui deve passare il re.&quot;},&quot;altro&quot;:&quot;Da quale casa l’alfiere ferma il pedone senza avere bisogno della diagonale?&quot;,&quot;id&quot;:&quot;sc44-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero deve passare da d6 per raggiungere e5 e attaccare i pedoni. Se l’alfiere restasse in b4, il re in d6 gli chiuderebbe la diagonale e il pedone in f7 si promuoverebbe. È l’ostruzione del capitolo 17. Da f8 l’alfiere ferma il pedone anche quando il re è in d6.",
     "t": "Il tuo re vuole andare in e5 passando da d6, ma lì chiuderebbe la diagonale dell’alfiere. Trova l’unica mossa che pareggia."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Due pedoni raddoppiati sono più forti di due pedoni uniti.&quot;,0,&quot;Per fermarli basta una sola casa.&quot;],[&quot;Se il re che difende occupa la casa davanti ai pedoni e l’alfiere avversario non la vede, è patta.&quot;,1,&quot;Nessuno può mandarlo via.&quot;],[&quot;Un re può difendersi anche attaccando un pedone da dietro.&quot;,1,&quot;È quello che fa il re nero passando da d6 ed e5.&quot;],[&quot;Nella posizione studiata il re nero si salva restando fermo in d8.&quot;,0,&quot;Se aspetta, il re bianco completa il giro e vince.&quot;]],&quot;id&quot;:&quot;sc44-26&quot;}\"></div>",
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
     "s": "1.&nbsp;a6",
     "tito": "Chi chiude la diagonale?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/1K6/8/P1k5/8/b2B4/8/8 w - -&quot;,&quot;sol&quot;:[&quot;a5a6&quot;],&quot;si&quot;:&quot;Il re nero ostacola il suo stesso alfiere.&quot;,&quot;altro&quot;:&quot;In quale casa scura l’alfiere nero potrebbe fermare il pedone?&quot;,&quot;id&quot;:&quot;sc44-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone si promuove in a8, casa chiara. L’alfiere camposcuro deve fermarlo in a7, e la diagonale da g1 ad a7 passa da c5, dove c’è il re nero. Se il Bianco perde tempo, il re si sposta e la apre.",
     "t": "Trova l’unica mossa che vince."
    },
    {
     "l": 3,
     "s": "1.&nbsp;Rd5",
     "tito": "Il re come sbarramento",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/2K5/P7/8/k7/4B3/b7 w - -&quot;,&quot;sol&quot;:[&quot;c6d5&quot;],&quot;no&quot;:{&quot;a5a6&quot;:&quot;L’alfiere va in d4 e controlla a7. È patta.&quot;},&quot;si&quot;:&quot;Il re toglie all’alfiere d4 ed e5, le sue due case di passaggio.&quot;,&quot;altro&quot;:&quot;Da quali case della diagonale maggiore l’alfiere potrebbe raggiungere a7 o b8?&quot;,&quot;id&quot;:&quot;sc44-28&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere nero deve raggiungere a7 oppure b8, passando da d4 o da e5. Il re bianco in d5 controlla tutte e due. Se il pedone avanza subito, l’alfiere va in d4 e arriva in tempo.",
     "t": "La spinta immediata in a6 pareggia. Trova l’unica mossa che vince."
    },
    {
     "l": 2,
     "s": "7.&nbsp;b6 cxb6 8.&nbsp;Rxb6#",
     "tito": "Il finale del matto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;kb6/2p5/2K5/1P6/8/5B2/8/8 w - - 5 7&quot;,&quot;linea&quot;:[&quot;b5b6&quot;,&quot;c7b6&quot;,&quot;c6b6&quot;],&quot;si&quot;:&quot;Il re cattura e scopre lo scacco dell’alfiere.&quot;,&quot;id&quot;:&quot;sc44-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone si sacrifica per portare il pedone nero in b6. Il re lo cattura, apre la diagonale maggiore e controlla a7 e b7.",
     "t": "Matto in due mosse."
    },
    {
     "l": 1,
     "s": "49.&nbsp;c7 Rxd5 50.&nbsp;c8=D",
     "tito": "Un alfiere da lasciare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p7/2P2k2/3B3K/3b4/6p1/P7/8 b - -&quot;,&quot;prima&quot;:&quot;f6e5&quot;,&quot;linea&quot;:[&quot;c6c7&quot;,&quot;e5d5&quot;,&quot;c7c8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un alfiere in cambio di una donna.&quot;,&quot;id&quot;:&quot;sc44-30&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in c7 è a un passo da c8, una casa chiara. L’alfiere nero in d4 è camposcuro e il re nero è lontano due colonne. L’alfiere bianco si può perdere senza rimpianti.",
     "t": "Il re nero attacca il tuo alfiere. Conviene salvarlo?",
     "tag": "Lichess afyG5"
    },
    {
     "l": 3,
     "s": "48.&nbsp;Rb8 h3 49.&nbsp;Ae5 c5 50.&nbsp;Rxa8 h2 51.&nbsp;Axh2",
     "tito": "Tre compiti per il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;b7/P1K3B1/2p5/8/7p/8/7k/8 b - -&quot;,&quot;prima&quot;:&quot;h2g2&quot;,&quot;linea&quot;:[&quot;c7b8&quot;,&quot;h4h3&quot;,&quot;g7e5&quot;,&quot;c6c5&quot;,&quot;b8a8&quot;,&quot;h3h2&quot;,&quot;e5h2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re ha preso l’alfiere e l’alfiere ha fermato il pedone.&quot;,&quot;id&quot;:&quot;sc44-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re va in b8 e attacca l’alfiere in a8, che non può muoversi senza lasciar passare il pedone a. Quando il pedone h corre, l’alfiere bianco in e5 controlla h2. Il Bianco cattura prima l’alfiere e poi anche il pedone.",
     "t": "Il pedone in a7 è fermato dall’alfiere in a8. Trova il piano che vince.",
     "tag": "Lichess H8n0l"
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 1,
     "s": "1…&nbsp;Axc6",
     "tito": "L’unica risorsa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;k7/P7/1PPK4/8/4b3/4B3/8/8 b - - 0 1&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e4c6&quot;],&quot;si&quot;:&quot;Se il Bianco riprende, il re nero resta senza mosse.&quot;,&quot;altro&quot;:&quot;Il tuo re non ha mosse. Che cosa succede se non ne ha nemmeno l’alfiere?&quot;,&quot;id&quot;:&quot;sc44-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la cattura il Bianco può solo riprendere, ed è stallo, oppure lasciare all’alfiere il pedone. Con ogni altra mossa il pedone c raggiunge c7 e il Bianco vince.",
     "t": "Tocca al Nero. Come si salva?"
    },
    {
     "l": 2,
     "s": "a7",
     "tito": "Che cosa cambia di una colonna?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;1k6/1P6/2PK4/8/8/5B2/8/8 b - - 0 2&quot;,&quot;sol&quot;:[&quot;a7&quot;],&quot;si&quot;:&quot;Il re ha una mossa, quindi non è stallo. Avere una mossa in più, a volte, è una sfortuna.&quot;,&quot;per&quot;:{&quot;a8&quot;:&quot;La controlla il pedone in b7.&quot;,&quot;c8&quot;:&quot;La controlla il pedone in b7.&quot;,&quot;c7&quot;:&quot;La controlla il re bianco in d6.&quot;,&quot;b7&quot;:&quot;Il pedone in b7 è protetto da quello in c6.&quot;},&quot;aiuto&quot;:&quot;Cerca una casa accanto al re nero che nessun pezzo bianco controlla.&quot;,&quot;id&quot;:&quot;sc44-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Con i pedoni in a7, b6 e c5 il re è nell’angolo e la spinta in c6 gli toglie l’ultima casa, b7. Con i pedoni in b7, c6 e d5 il re è in b8 e può andare in a7. Il sacrificio dell’alfiere non serve più, e il Nero è perduto.",
     "t": "Il Nero ha sacrificato l’alfiere sperando nello stallo. Tocca la casa che rovina il suo piano, perché il re nero può ancora andarci."
    },
    {
     "l": 3,
     "s": "1.&nbsp;Ag2 b1=D 2.&nbsp;f8=D+ Axf8 3.&nbsp;Axe4+ Dxe4",
     "tito": "Il Bianco si salva",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;k7/5P2/7p/2b4K/4p3/8/1p6/5B2 w - -&quot;,&quot;mosse&quot;:[&quot;f1g2&quot;,&quot;b2b1q&quot;,&quot;f7f8q&quot;,&quot;c5f8&quot;,&quot;g2e4&quot;,&quot;b1e4&quot;],&quot;note&quot;:{&quot;2&quot;:&quot;La nuova donna protegge e4.&quot;,&quot;6&quot;:&quot;Il re bianco non ha più mosse.&quot;},&quot;si&quot;:&quot;Stallo. Il Nero ha una donna e un alfiere in più e non può vincere.&quot;,&quot;id&quot;:&quot;sc44-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco si libera della donna e dell’alfiere, sempre con scacco, finché il suo re resta solo e senza case.",
     "t": "Rigioca sulla scacchiera la difesa del Bianco, con le mosse dei due colori."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Con tre pedoni uniti in più di solito si vince.&quot;,1,&quot;La posizione con il re nell’angolo è un’eccezione.&quot;],[&quot;In stallo perde chi non può muovere.&quot;,0,&quot;Lo stallo è patta.&quot;],[&quot;Il Nero può salvarsi per stallo anche se il suo alfiere ha ancora mosse.&quot;,0,&quot;Per questo l’alfiere si deve sacrificare. Finché può muoversi non è stallo.&quot;],[&quot;Nella posizione con i pedoni in a7, b6 e c5 l’alfiere nero deve poter raggiungere b7 o c6.&quot;,1,&quot;Sono le case da cui ferma i pedoni o si sacrifica.&quot;]],&quot;id&quot;:&quot;sc44-35&quot;}\"></div>",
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
     "s": "f6, f7, g7",
     "tito": "Le case della barriera",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;5k1b/7P/1p4K1/p5P1/2B5/1P6/P7/8 w - - 1 4&quot;,&quot;sol&quot;:[&quot;f6&quot;,&quot;f7&quot;,&quot;g7&quot;],&quot;si&quot;:&quot;Tre case chiudono tutta la strada.&quot;,&quot;aiuto&quot;:&quot;Una è controllata dal re, una dall’alfiere, una da entrambi.&quot;,&quot;id&quot;:&quot;sc44-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero in f8 controlla f7 e g7. L’alfiere in h8 controlla g7 e, attraverso di essa, f6. Al re bianco restano solo passi indietro.",
     "t": "Tocca le tre case vicine al re bianco in cui non può entrare perché sono controllate dal Nero."
    },
    {
     "l": 1,
     "s": "1…&nbsp;Ae7",
     "tito": "La casa che fa tutto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3k4/8/1p2P1K1/pBb3p1/P5Pp/1P5P/8/8 b - - 1 1&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c5e7&quot;],&quot;no&quot;:{&quot;c5e3&quot;:&quot;Difende g5, ma dopo Rf6 il pedone minaccia di avanzare in e7.&quot;},&quot;si&quot;:&quot;Una casa sola per tre compiti.&quot;,&quot;altro&quot;:&quot;L’alfiere deve difendere g5 e insieme sorvegliare la strada del pedone e.&quot;,&quot;id&quot;:&quot;sc44-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Da e7 l’alfiere difende g5, blocca il pedone passato e controlla f6. Da d4 oppure da e3 riuscirebbe a svolgere solo una parte del lavoro.",
     "t": "Il re bianco attacca g5. Trova l’unica mossa che pareggia."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Ae3",
     "tito": "Un compito per l’alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/4k3/1p2P3/p2K2p1/P1B2bPp/1P5P/8/8 w - -&quot;,&quot;prima&quot;:&quot;d5c6&quot;,&quot;sol&quot;:[&quot;f4e3&quot;],&quot;si&quot;:&quot;Il pedone è difeso, il re resta in e7 e la barriera regge.&quot;,&quot;no&quot;:{&quot;f4c7&quot;:&quot;Il re bianco cattura l’alfiere.&quot;,&quot;f4d6&quot;:&quot;Da qui l’alfiere non difende b6.&quot;},&quot;altro&quot;:&quot;Da quale casa di una lunga diagonale l’alfiere vede b6?&quot;,&quot;id&quot;:&quot;sc44-38&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere difende b6 e il re non deve muoversi da e7. Lì sta su una casa scura, quindi l’alfiere bianco, che è campochiaro, non può dargli scacco. Sulla sua diagonale l’alfiere nero trova sempre una mossa d’attesa, e lo Zugzwang non arriva.",
     "t": "Il re bianco attacca il pedone in b6. Difendilo con l’alfiere, senza spostare il re che blocca il pedone in e6."
    },
    {
     "l": 3,
     "s": "45…&nbsp;e4+ 46.&nbsp;Rxg5 e3",
     "tito": "Lo scacco che apre la strada",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1B6/5p2/p1k1pKp1/P1Pb2P1/5P2/8/8 w - -&quot;,&quot;prima&quot;:&quot;f5f6&quot;,&quot;linea&quot;:[&quot;e5e4&quot;,&quot;f6g5&quot;,&quot;e4e3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone corre su una casa che l’alfiere bianco non può sorvegliare.&quot;,&quot;id&quot;:&quot;sc44-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone va in e4 e scopre lo scacco dell’alfiere. Il re bianco può prendere in g5, ma il pedone nero avanza ancora in e3. La casa e1 è scura, e l’alfiere bianco in b7 è campochiaro.",
     "t": "Il re bianco è sulla diagonale dell’alfiere nero, che però è chiusa. Tocca al Nero.",
     "tag": "Lichess VpTnR"
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 2,
     "s": "2…&nbsp;d4+",
     "tito": "Salvare il pedone lontano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/4b3/2Bp2Pp/7P/1pK1Pk2/8/8 b - - 0 2&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d5d4&quot;],&quot;si&quot;:&quot;L’alfiere difende b3 e il re bianco non ha avuto il tempo di catturare.&quot;,&quot;altro&quot;:&quot;Chi potrebbe difendere b3 se la diagonale fosse libera?&quot;,&quot;id&quot;:&quot;sc44-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco sta per prendere in b3. Lo scacco guadagna un tempo e apre la diagonale da e6 a b3. Senza questa mossa il pedone b cade e il Nero non ha più due fronti.",
     "t": "Il re bianco attacca il pedone in b3. Trova l’unica mossa che mantiene la vittoria."
    },
    {
     "l": 1,
     "s": "2…&nbsp;h4",
     "tito": "Se cattura l’altro pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/4b3/2Bp2pp/5P1P/1pK1Pk2/8/8 w - - 0 2&quot;,&quot;prima&quot;:&quot;h4g5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;h5h4&quot;],&quot;si&quot;:&quot;Il pedone h è passato e nessuno lo ferma.&quot;,&quot;no&quot;:{&quot;b3b2&quot;:&quot;Il re bianco è vicino e cattura il pedone.&quot;,&quot;d5d4&quot;:&quot;Non serve sacrificare un pedone. Uno dei tuoi ha già la strada libera.&quot;},&quot;altro&quot;:&quot;Il pedone bianco non è più in h4. Quale pedone nero ne approfitta?&quot;,&quot;id&quot;:&quot;sc44-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco è lontanissimo, e l’alfiere camposcuro non può controllare h1, che è una casa chiara. Il pedone h avanza e si promuove.",
     "t": "Il Bianco ha catturato con il pedone h invece che con il pedone f. Spingi il pedone nero che ora ha la strada libera."
    },
    {
     "l": 2,
     "s": "45.&nbsp;Ad4+ Re1 46.&nbsp;Axa7",
     "tito": "Scacco su due lati",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p2p4/6P1/4B3/1Pb2K2/8/6k1/8 b - -&quot;,&quot;prima&quot;:&quot;g2f2&quot;,&quot;linea&quot;:[&quot;e5d4&quot;,&quot;f2e1&quot;,&quot;d4a7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Due pedoni passati, uno per lato.&quot;,&quot;id&quot;:&quot;sc44-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in d4 attacca anche il pedone in a7. Dopo la cattura il pedone b è passato, e insieme al pedone g crea due minacce troppo lontane fra loro per un solo alfiere.",
     "t": "Il Bianco ha un pedone passato in g6. Trova il modo di crearne un altro.",
     "tag": "Lichess 1ieb3"
    },
    {
     "l": 3,
     "s": "41.&nbsp;h7 Rxh7 42.&nbsp;Rxf5 c3 43.&nbsp;bxc3",
     "tito": "Una difesa troppo lontana",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p7/6kP/1p3b2/2p2K2/3p4/PP4P1/2B5 b - -&quot;,&quot;prima&quot;:&quot;a7a5&quot;,&quot;linea&quot;:[&quot;h6h7&quot;,&quot;g6h7&quot;,&quot;f4f5&quot;,&quot;c4c3&quot;,&quot;b2c3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re nero non poteva fare due cose insieme.&quot;,&quot;id&quot;:&quot;sc44-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero difende l’alfiere in f5. Il pedone in h7 lo costringe ad allontanarsi, perché minaccia di promuoversi in h8. Quando il re cattura, il re bianco prende l’alfiere.",
     "t": "Il re nero difende il suo alfiere e insieme ferma il pedone h. Sfrutta il doppio compito.",
     "tag": "Lichess O8K62"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Botvinnik ha dato due pedoni per creare un pedone passato sul lato di re.&quot;,1,&quot;Prima il pedone g, poi il pedone d.&quot;],[&quot;Dopo la cattura bianca in d4 Botvinnik aveva ancora un pedone in più.&quot;,0,&quot;Ne aveva uno in meno, due contro tre.&quot;],[&quot;Una barriera è efficace soprattutto se tutto il gioco si svolge su un lato.&quot;,1,&quot;Su due lati re e alfiere devono separarsi.&quot;],[&quot;Lo scacco in d4 è servito anche ad aprire una diagonale.&quot;,1,&quot;L’alfiere in e6 ha potuto difendere b3.&quot;]],&quot;id&quot;:&quot;sc44-44&quot;}\"></div>",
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
     "s": "25.&nbsp;Dxe6",
     "tito": "Il colpo di Geller",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4qknr/r1b2pp1/2Q1p3/2PpP1Bp/3P1N1N/8/P4PPP/5RK1 w - - 5 25&quot;,&quot;sol&quot;:[&quot;c6e6&quot;],&quot;no&quot;:{&quot;c6e8&quot;:&quot;Dopo il cambio delle donne l’attacco finisce e il vantaggio del Bianco svanisce.&quot;},&quot;si&quot;:&quot;Due cavalli pronti a entrare in g6 valgono più della donna.&quot;,&quot;altro&quot;:&quot;Che cosa succede se un cavallo arriva in g6 con scacco? Chi difende quella casa?&quot;,&quot;id&quot;:&quot;sc44-45&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna si offre, e in ogni variante un cavallo arriva in g6 con scacco e guadagna la torre in h8. Il cambio delle donne in e8 lascerebbe invece al Nero una posizione difendibile.",
     "t": "La donna nera ha appena offerto il cambio. Trova la mossa di Geller."
    },
    {
     "l": 2,
     "s": "26.&nbsp;Cxe6+ fxe6 27.&nbsp;Cg6+",
     "tito": "Se il Nero prende con la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5knr/r1b2pp1/4q3/2PpP1Bp/3P1N1N/8/P4PPP/5RK1 w - - 0 26&quot;,&quot;linea&quot;:[&quot;f4e6&quot;,&quot;f7e6&quot;,&quot;h4g6&quot;],&quot;si&quot;:&quot;Il re deve muoversi e il Bianco cattura in h8.&quot;,&quot;id&quot;:&quot;sc44-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Il primo cavallo riprende la donna con scacco. Quando il pedone cattura, l’altro cavallo va in g6 e attacca il re e la torre. È un doppio attacco di cavallo.",
     "t": "Il Nero ha catturato con la donna. Trova la continuazione che vince la torre."
    },
    {
     "l": 1,
     "s": "16. a3",
     "tito": "Una casa per l’alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rn2k1nr/3q1pp1/2p1p3/ppPpP2p/1b1P1N2/1P3N2/P4PPP/1RBQ1RK1 w kq - 2 16&quot;,&quot;sol&quot;:[&quot;a2a3&quot;],&quot;si&quot;:&quot;L’alfiere nero non ha una buona casa in cui ritirarsi.&quot;,&quot;altro&quot;:&quot;Quale pedone può attaccare la casa b4?&quot;,&quot;id&quot;:&quot;sc44-47&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in b4 è chiuso fra il pedone bianco in c5 e i propri pedoni in a5 e b5. Dopo la spinta in a3 può ritirarsi soltanto in c3, in mezzo ai pezzi bianchi, dove la donna e il cavallo lo attaccano subito. Per evitarlo Karpov spinse in a4, aprendo il lato di donna.",
     "t": "Il Bianco ha appena giocato l’alfiere in c1. Se toccasse ancora a lui, con quale mossa attaccherebbe l’alfiere nero?"
    },
    {
     "l": 1,
     "s": "a8, b8, e8, g8, h8",
     "tito": "Chi non ha ancora giocato?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rn2k1nr/p1pqbppp/1p2p3/3pP3/3P4/5N2/PPPBNPPP/2RQ1RK1 b kq - 5 10&quot;,&quot;sol&quot;:[&quot;a8&quot;,&quot;b8&quot;,&quot;e8&quot;,&quot;g8&quot;,&quot;h8&quot;],&quot;si&quot;:&quot;Cinque pezzi su sette sono ancora in ottava traversa.&quot;,&quot;aiuto&quot;:&quot;Guarda la prima fila del Nero.&quot;,&quot;id&quot;:&quot;sc44-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo dieci mosse il Nero ha in gioco soltanto la donna e un alfiere. Il cavallo in b8 si è mosso due volte ed è tornato indietro. Per questo il Bianco vuole aprire la posizione.",
     "t": "Dopo la decima mossa del Bianco, tocca le cinque case dell’ottava traversa in cui ci sono ancora pezzi neri."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Con la quindicesima mossa il Bianco ha chiuso la strada di ritorno all’alfiere nero.&quot;,1,&quot;Il pedone in c5 occupa la diagonale da a3 a f8.&quot;],[&quot;Karpov ha arroccato alla decima mossa.&quot;,0,&quot;Non ha mai arroccato. Il suo re è rimasto al centro.&quot;],[&quot;Il sacrificio in b8 ha tolto di mezzo un difensore di c6.&quot;,1,&quot;Dopo la cattura la donna bianca prende in c6 con scacco.&quot;],[&quot;Alla fine del combattimento il Bianco era in svantaggio di materiale.&quot;,0,&quot;Dopo la cattura in h8 aveva tre pedoni in più.&quot;]],&quot;id&quot;:&quot;sc44-49&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc44.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Nove finali di alfieri di colore diverso giocati davvero. In ognuno una mossa vince.",
    "es": [
     {
      "l": 1,
      "s": "1.&nbsp;Ae4+ Rc7 2.&nbsp;a7",
      "tito": "Il colore di a8",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/Ppk5/7p/8/b3p3/2Bp3P/3K4 w - -&quot;,&quot;linea&quot;:[&quot;c2e4&quot;,&quot;c6c7&quot;,&quot;a6a7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere bianco controlla a8 e il pedone non si ferma più.&quot;,&quot;id&quot;:&quot;sc44-50&quot;}\"></div>",
      "nr": 1,
      "sv": "La casa a8 è chiara come l’alfiere bianco, mentre l’alfiere nero è camposcuro e può fermare il pedone solo in a7. Lo scacco in e4 allontana il re nero da b7 e mette l’alfiere sulla diagonale maggiore. Dopo la spinta in a7 il pedone si promuove.",
      "t": "Il pedone in a6 è vicino alla promozione, ma il re nero gli sta accanto. Tocca al Bianco.",
      "tag": "Lichess Et0i2"
     },
     {
      "l": 1,
      "s": "1…&nbsp;b6 2.&nbsp;d5+ Axd5 3.&nbsp;Axb6 Rxb6",
      "tito": "Un alfiere in gabbia",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p6/2k1b3/Bp6/1P1P4/4K3/8/8 b - -&quot;,&quot;linea&quot;:[&quot;b7b6&quot;,&quot;d4d5&quot;,&quot;e6d5&quot;,&quot;a5b6&quot;,&quot;c6b6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere non aveva più case e il Nero ha un pezzo in più.&quot;,&quot;id&quot;:&quot;sc44-51&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere in a5 è chiuso dal suo pedone in b4 e dalla spinta nera in b6. Il Bianco prova lo scacco in d5, ma dopo la cattura non ha guadagnato niente e l’alfiere è perduto.",
      "t": "L’alfiere bianco in a5 ha pochissimo spazio. Tocca al Nero.",
      "tag": "Lichess 4cabX"
     },
     {
      "l": 1,
      "s": "1…&nbsp;Ac3#",
      "tito": "Circondato dai suoi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4k3/6pp/b2PKpP1/5P2/3B4/6P1/8 b - -&quot;,&quot;linea&quot;:[&quot;a5c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re bianco non ha case.&quot;,&quot;id&quot;:&quot;sc44-52&quot;}\"></div>",
      "nr": 1,
      "sv": "Da c3 l’alfiere dà scacco e controlla d4. Il re nero toglie d6, e6 e f6, il pedone in f5 controlla e4 ed è protetto. Le altre case sono occupate dai pezzi bianchi. L’alfiere bianco è campochiaro e non può interporsi in d4.",
      "t": "Il re bianco è al centro, circondato dai suoi pedoni. Tocca al Nero. Matto in una mossa.",
      "tag": "Lichess LmjsK"
     },
     {
      "l": 2,
      "s": "1.&nbsp;h6 g5 2.&nbsp;h7",
      "tito": "Verso una casa scura",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4b3/8/6p1/1p3k1P/p6B/P3Kp2/1P6/8 w - -&quot;,&quot;linea&quot;:[&quot;h5h6&quot;,&quot;g6g5&quot;,&quot;h6h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere nero non può controllare h8.&quot;,&quot;id&quot;:&quot;sc44-53&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone h va in h8, una casa scura, e l’alfiere nero è campochiaro. Il Nero attacca l’alfiere bianco con la spinta in g5, ma il Bianco lo ignora e avanza ancora. Una donna vale più di un alfiere.",
      "t": "Il pedone in h5 ha tre passi da fare. Tocca al Bianco.",
      "tag": "Lichess IMzXt"
     },
     {
      "l": 2,
      "s": "1…&nbsp;b3 2.&nbsp;Af6 b2",
      "tito": "Un pedone dimenticato",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3kBp1p/3P2b1/5p2/1p6/2P2P1P/5KP1/8 b - -&quot;,&quot;linea&quot;:[&quot;b4b3&quot;,&quot;e7f6&quot;,&quot;b3b2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Nessun pezzo bianco può fermare il pedone in b1.&quot;,&quot;id&quot;:&quot;sc44-54&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone b va in b1, una casa chiara. L’alfiere bianco è camposcuro, il re bianco è lontano e il pedone in c3 non può catturare in b3. Il pedone passato bianco in d6 è invece fermo davanti al re nero.",
      "t": "Il pedone in b4 sembra lontano da tutto. Tocca al Nero.",
      "tag": "Lichess EorId"
     },
     {
      "l": 2,
      "s": "1.&nbsp;Rh2 Af1 2.&nbsp;g3#",
      "tito": "La rete sul bordo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/7p/p1b4k/P6P/2p3P1/2B3K1 w - -&quot;,&quot;linea&quot;:[&quot;g1h2&quot;,&quot;c4f1&quot;,&quot;g2g3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re bianco difende il pedone che dà matto.&quot;,&quot;id&quot;:&quot;sc44-55&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere in c1 controlla g5, il pedone in h3 controlla g4. Il re va in h2 e protegge g3, così il pedone può dare matto da quella casa. Qualunque sia la risposta nera, la spinta in g3 arriva.",
      "t": "Il re nero in h4 ha quasi finito le case. Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess 02kCY"
     },
     {
      "l": 3,
      "s": "1.&nbsp;h5 Axc2 2.&nbsp;h6 Axb3 3.&nbsp;h7",
      "tito": "Il muro in f5",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k5/p5B1/1pp5/4pp2/7P/1P1P4/2P3P1/1b5K w - -&quot;,&quot;linea&quot;:[&quot;h4h5&quot;,&quot;b1c2&quot;,&quot;h5h6&quot;,&quot;c2b3&quot;,&quot;h6h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;I pedoni neri hanno tolto la strada al loro alfiere.&quot;,&quot;id&quot;:&quot;sc44-56&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere nero in b1 vorrebbe fermare il pedone h lungo la diagonale da b1 a h7, ma il suo pedone in f5 gliela chiude. Il pedone bianco avanza, e mentre l’alfiere cattura in c2 e in b3 arriva in h7. L’alfiere bianco in g7 controlla già h8.",
      "t": "Il pedone in h4 è lontano dalla promozione. Riuscirà l’alfiere nero a fermarlo? Tocca al Bianco.",
      "tag": "Lichess blzYD"
     },
     {
      "l": 3,
      "s": "1.&nbsp;g6 Rxe5 2.&nbsp;g7",
      "tito": "Lasciare l’alfiere",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p6/4p3/p2kB1P1/2b5/4KP2/8/8 w - -&quot;,&quot;linea&quot;:[&quot;g5g6&quot;,&quot;d5e5&quot;,&quot;g6g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone in e6 ha chiuso la diagonale all’alfiere nero.&quot;,&quot;id&quot;:&quot;sc44-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone g va in g8, una casa chiara che l’alfiere in c4 potrebbe controllare. La diagonale è però chiusa dal pedone nero in e6. Il Bianco lascia prendere il suo alfiere e il pedone arriva in g7.",
      "t": "Il re nero attacca l’alfiere in e5. Tocca al Bianco.",
      "tag": "Lichess OTEpS"
     },
     {
      "l": 3,
      "s": "1…&nbsp;b4 2.&nbsp;cxb4 c3",
      "tito": "La rottura che libera",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6b1/5kB1/p1K4P/Pp1p4/2pPp3/2P1P3/8/8 b - -&quot;,&quot;linea&quot;:[&quot;b5b4&quot;,&quot;c3b4&quot;,&quot;c4c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone c è libero e l’alfiere bianco non arriva.&quot;,&quot;id&quot;:&quot;sc44-58&quot;}\"></div>",
      "nr": 1,
      "sv": "I pedoni sembrano bloccati. La spinta in b4 offre un pedone per portare via il difensore in c3. Dopo la cattura il pedone c è passato. L’alfiere bianco in g7 è chiuso dal pedone in d4 e non può raggiungere c3.",
      "t": "Tutti i pedoni sono fermi, e uno solo può muoversi. Tocca al Nero.",
      "tag": "Lichess K1CQx"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: alfieri di colore diverso",
  "gruppi": [
   {
    "istr": "Venti posizioni con soli re, pedoni e due alfieri di colore diverso, dalla più facile alla più difficile.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p6/1PbPK1k1/5pp1/7p/8/7P/4B3 b - -&quot;,&quot;prima&quot;:&quot;h4h3&quot;,&quot;linea&quot;:[&quot;d6d7&quot;,&quot;c6d7&quot;,&quot;e6d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone in d7 non si può lasciare lì. L’alfiere nero deve catturarlo e il re bianco riprende.&quot;,&quot;id&quot;:&quot;li-raMlX&quot;,&quot;tit&quot;:&quot;Lichess raMlX · difficoltà 715&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2k5/2Pb1p2/6p1/2K1P1Pp/5B1P/8/8 b - -&quot;,&quot;prima&quot;:&quot;c7c6&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;c6d7&quot;,&quot;e5d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La spinta in e5 scopre lo scacco dell’alfiere e attacca quello nero in d6.&quot;,&quot;id&quot;:&quot;li-xPPPr&quot;,&quot;tit&quot;:&quot;Lichess xPPPr · difficoltà 739&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1p2p1kp/1Pb2p2/2B4K/1P3P1P/8/8 w - -&quot;,&quot;prima&quot;:&quot;c4e6&quot;,&quot;linea&quot;:[&quot;c5f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere dà matto da f2. Il re nero e i suoi pedoni tolgono al re bianco tutte le case.&quot;,&quot;id&quot;:&quot;li-ITEbF&quot;,&quot;tit&quot;:&quot;Lichess ITEbF · difficoltà 783&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3p4/3Pb3/8/7p/4kp1P/7K/4B3 w - -&quot;,&quot;prima&quot;:&quot;e1h4&quot;,&quot;linea&quot;:[&quot;f3f2&quot;,&quot;h4f2&quot;,&quot;e3f2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone minaccia di promuoversi in f1, una casa chiara. L’alfiere bianco deve sacrificarsi.&quot;,&quot;id&quot;:&quot;li-AyqCb&quot;,&quot;tit&quot;:&quot;Lichess AyqCb · difficoltà 791&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3k4/PK1P2p1/8/2b5/5PBp/8/8 b - -&quot;,&quot;prima&quot;:&quot;c4a6&quot;,&quot;linea&quot;:[&quot;b6a6&quot;,&quot;h3h2&quot;,&quot;g3h2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re cattura l’alfiere, e quello bianco arriva in tempo a prendere il pedone h.&quot;,&quot;id&quot;:&quot;li-qwDyg&quot;,&quot;tit&quot;:&quot;Lichess qwDyg · difficoltà 811&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/p4pp1/7p/1b6/1Pp5/7P/P2B1PP1/6K1 w - -&quot;,&quot;prima&quot;:&quot;g1f1&quot;,&quot;linea&quot;:[&quot;c4c3&quot;,&quot;f1e1&quot;,&quot;c3d2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La spinta in c3 scopre lo scacco e attacca l’alfiere in d2.&quot;,&quot;id&quot;:&quot;li-QtAw5&quot;,&quot;tit&quot;:&quot;Lichess QtAw5 · difficoltà 819&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/5p2/4p2p/4b1p1/2P1B3/5PKP/5P2/8 w - -&quot;,&quot;prima&quot;:&quot;g3g4&quot;,&quot;linea&quot;:[&quot;f7f5&quot;,&quot;e4f5&quot;,&quot;e6f5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone in f5 attacca insieme il re e l’alfiere.&quot;,&quot;id&quot;:&quot;li-9cjpd&quot;,&quot;tit&quot;:&quot;Lichess 9cjpd · difficoltà 835&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/4b1pB/2p5/2p1kP2/2K5/8/8 b - -&quot;,&quot;prima&quot;:&quot;e4e3&quot;,&quot;linea&quot;:[&quot;f4f5&quot;,&quot;e3e4&quot;,&quot;f5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La spinta in f5 scopre lo scacco e attacca l’alfiere in e6.&quot;,&quot;id&quot;:&quot;li-ngItz&quot;,&quot;tit&quot;:&quot;Lichess ngItz · difficoltà 861&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p5p1/5pK1/8/Pk1bB3/1P3P2/8/8 w - -&quot;,&quot;prima&quot;:&quot;g6g7&quot;,&quot;linea&quot;:[&quot;f6f5&quot;,&quot;g7f7&quot;,&quot;f5e4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La spinta in f5 scopre lo scacco e attacca l’alfiere in e4.&quot;,&quot;id&quot;:&quot;li-I2UND&quot;,&quot;tit&quot;:&quot;Lichess I2UND · difficoltà 956&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2Bk1p2/3Pp1p1/P1KpP1Pp/2b2P1P/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;c5b6&quot;,&quot;linea&quot;:[&quot;d5d4&quot;,&quot;b6c5&quot;,&quot;d4d3&quot;,&quot;c5c4&quot;,&quot;d3d2&quot;,&quot;c4d3&quot;,&quot;d2d1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone d corre verso d1, una casa chiara, e l’alfiere bianco è camposcuro. Quello nero si può perdere.&quot;,&quot;id&quot;:&quot;li-DdwJI&quot;,&quot;tit&quot;:&quot;Lichess DdwJI · difficoltà 974&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p7/1p1p3p/1P1Bkpp1/2Pb4/3K1PP1/7P/8 b - -&quot;,&quot;prima&quot;:&quot;h6h5&quot;,&quot;linea&quot;:[&quot;f3f4&quot;,&quot;g5f4&quot;,&quot;g3f4&quot;,&quot;e5f4&quot;,&quot;d3d4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco attira il re nero in f4, lontano dall’alfiere in d4 che stava difendendo.&quot;,&quot;id&quot;:&quot;li-uOszy&quot;,&quot;tit&quot;:&quot;Lichess uOszy · difficoltà 1018&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1b2B3/6p1/3k2P1/1P6/4Kp2/8 w - -&quot;,&quot;prima&quot;:&quot;e2f2&quot;,&quot;linea&quot;:[&quot;d4e5&quot;,&quot;f2e2&quot;,&quot;e5e6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re si sposta e scopre lo scacco, attaccando nello stesso tempo l’alfiere in e6.&quot;,&quot;id&quot;:&quot;li-FFvs3&quot;,&quot;tit&quot;:&quot;Lichess FFvs3 · difficoltà 1143&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/pB4pp/3k1p2/PPb5/4KP2/6PP/8 w - -&quot;,&quot;prima&quot;:&quot;b6d4&quot;,&quot;linea&quot;:[&quot;f5f4&quot;,&quot;e3f4&quot;,&quot;d5d4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo scacco in f4 allontana il re bianco dall’alfiere in d4.&quot;,&quot;id&quot;:&quot;li-BHvp8&quot;,&quot;tit&quot;:&quot;Lichess BHvp8 · difficoltà 1184&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7p/6p1/1p2B1P1/1P1K1P2/8/6kP/5b2 b - -&quot;,&quot;prima&quot;:&quot;g2h2&quot;,&quot;linea&quot;:[&quot;f4f5&quot;,&quot;h2h3&quot;,&quot;f5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco di scoperta guadagna un tempo. Il pedone f va in f8, una casa scura.&quot;,&quot;id&quot;:&quot;li-D19uI&quot;,&quot;tit&quot;:&quot;Lichess D19uI · difficoltà 1255&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p2/4bB2/4P1Pp/2pK3P/2P4k/8/8 b - -&quot;,&quot;prima&quot;:&quot;h3h4&quot;,&quot;linea&quot;:[&quot;g5g6&quot;,&quot;h4g3&quot;,&quot;g6g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco di scoperta fa avanzare il pedone. Il pedone in f7 chiude all’alfiere nero la strada per g8.&quot;,&quot;id&quot;:&quot;li-clkA7&quot;,&quot;tit&quot;:&quot;Lichess clkA7 · difficoltà 1332&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p2/3b1k2/1p6/4PPP1/pB4K1/8/8 b - -&quot;,&quot;prima&quot;:&quot;b5b4&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;d6e5&quot;,&quot;f4e5&quot;,&quot;f6e5&quot;,&quot;b3f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone attacca il re e l’alfiere. Dopo i cambi il Bianco cattura anche in f7.&quot;,&quot;id&quot;:&quot;li-3KyLo&quot;,&quot;tit&quot;:&quot;Lichess 3KyLo · difficoltà 1390&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7b/8/6p1/p2B1pkp/1p6/1P2K1PP/P4P2/8 b - -&quot;,&quot;prima&quot;:&quot;h8e5&quot;,&quot;linea&quot;:[&quot;f2f4&quot;,&quot;e5f4&quot;,&quot;g3f4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone in f4 attacca il re e l’alfiere in e5.&quot;,&quot;id&quot;:&quot;li-3e7gJ&quot;,&quot;tit&quot;:&quot;Lichess 3e7gJ · difficoltà 1424&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7B/1b1p4/1P1P2kp/3pK3/6P1/8/8 w - -&quot;,&quot;prima&quot;:&quot;h7f5&quot;,&quot;linea&quot;:[&quot;d4d3&quot;,&quot;e4d3&quot;,&quot;g5f5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone d obbliga il re bianco ad abbandonare l’alfiere in f5.&quot;,&quot;id&quot;:&quot;li-9wLDJ&quot;,&quot;tit&quot;:&quot;Lichess 9wLDJ · difficoltà 1495&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4kpp1/1p6/2pKPP1P/1p1b4/1P1B4/P7/8 b - -&quot;,&quot;prima&quot;:&quot;e7d7&quot;,&quot;linea&quot;:[&quot;f5f6&quot;,&quot;g7f6&quot;,&quot;h5h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La spinta in f6 fa catturare il pedone g e chiude la diagonale all’alfiere nero. Il pedone h è libero.&quot;,&quot;id&quot;:&quot;li-DTLvv&quot;,&quot;tit&quot;:&quot;Lichess DTLvv · difficoltà 2050&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/4p1p1/4P1Bp/p4P1P/1p2k3/1Kb5/8 b - -&quot;,&quot;prima&quot;:&quot;e3d2&quot;,&quot;linea&quot;:[&quot;f4f5&quot;,&quot;d2d3&quot;,&quot;f5f6&quot;,&quot;a4a3&quot;,&quot;b2a3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco di scoperta permette al pedone f di correre verso f8, una casa scura che l’alfiere nero non vede.&quot;,&quot;id&quot;:&quot;li-AEX6v&quot;,&quot;tit&quot;:&quot;Lichess AEX6v · difficoltà 2094&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Chiediti di che colore è la casa di promozione e quale alfiere può controllarla.&quot;},&quot;id&quot;:&quot;sc44-59&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
