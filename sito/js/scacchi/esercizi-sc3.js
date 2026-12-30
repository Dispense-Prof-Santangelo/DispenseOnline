/* SCACCHI, CAPITOLO 3 — testi originali. File generato da SCACCHI/generatori/cap03.py: non modificare a mano. */
LIBRO.capitoli.sc3.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "1. Te8#",
     "tito": "Lo schema più semplice",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1k6/8/1K6/8/8/8/8/4R3 w - -&quot;,&quot;sol&quot;:[&quot;e1e8&quot;],&quot;si&quot;:&quot;Il re bianco controlla a7, b7 e c7, la torre tutta l’ottava traversa.&quot;,&quot;altro&quot;:&quot;Cerca uno scacco lungo il bordo su cui si trova il re nero.&quot;,&quot;id&quot;:&quot;sc3-1&quot;}\"></div>",
     "nr": 1,
     "sv": "I due re sono di fronte e quello nero è sul bordo. La torre dà scacco lungo l’ottava traversa e controlla anche a8 e c8.",
     "t": "Dai scaccomatto in una mossa."
    },
    {
     "l": 1,
     "s": "1. Ta6#",
     "tito": "Il bordo di lato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/5R2/8/k1K5/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;f6a6&quot;],&quot;si&quot;:&quot;La colonna a è un bordo come gli altri tre.&quot;,&quot;altro&quot;:&quot;Lungo quale linea si muove il re nero?&quot;,&quot;id&quot;:&quot;sc3-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo schema è lo stesso ruotato di un quarto di giro. Il re bianco in c4 controlla b3, b4 e b5, la torre controlla la colonna a.",
     "t": "Il bordo non è sempre in alto. Trova il matto in una mossa."
    },
    {
     "l": 1,
     "s": "h7",
     "tito": "Non ancora matto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;R5k1/8/5K2/8/8/8/8/8 b - -&quot;,&quot;sol&quot;:[&quot;h7&quot;],&quot;si&quot;:&quot;Con il re bianco in g6 sarebbe stato matto.&quot;,&quot;aiuto&quot;:&quot;Il re bianco controlla solo le case vicine a lui.&quot;,&quot;id&quot;:&quot;sc3-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco in f6 non è di fronte a quello nero. Controlla f7 e g7, ma non h7.",
     "t": "La torre ha appena dato scacco. Tocca l’unica casa in cui il re nero può salvarsi."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Per dare matto con una torre sola serve l’aiuto del re.&quot;,1,&quot;La torre controlla una sola traversa, le altre case le toglie il re.&quot;],[&quot;La torre deve dare scacco da una casa vicina al re avversario.&quot;,0,&quot;Va bene qualunque casa del bordo in cui il re non possa catturarla.&quot;],[&quot;Con la torre si può dare matto a un re solo anche al centro della scacchiera.&quot;,0,&quot;Lontano dal bordo il re ha troppe case.&quot;],[&quot;Nell’angolo i due re possono anche non essere di fronte.&quot;,1,&quot;È il secondo schema, con i re a salto di cavallo.&quot;]],&quot;id&quot;:&quot;sc3-4&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    },
    {
     "l": 2,
     "s": "65.&nbsp;Tb8+ Td8 66.&nbsp;Txd8#",
     "tito": "Una difesa inutile",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/8/5K2/3r4/8/8/1R6/8 b - -&quot;,&quot;prima&quot;:&quot;d5d1&quot;,&quot;linea&quot;:[&quot;b2b8&quot;,&quot;d1d8&quot;,&quot;b8d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Mettere un pezzo in mezzo ha solo ritardato la fine.&quot;,&quot;id&quot;:&quot;sc3-5&quot;}\"></div>",
     "nr": 1,
     "sv": "I re sono di fronte e lo scacco sull’ottava traversa sarebbe già matto, ma il Nero può mettere la torre in mezzo. La torre bianca la cattura e il matto arriva una mossa dopo.",
     "t": "Anche il Nero ha una torre, ma il suo re è già sul bordo. Dai matto in due mosse.",
     "tag": "Lichess Ckawg"
    }
   ]
  }
 ],
 "p2": [
  {
   "es": [
    {
     "l": 1,
     "s": "d5, d6, e6, f5, f6",
     "tito": "Dove può andare?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/4k3/7R/8/8/1K6 b - -&quot;,&quot;sol&quot;:[&quot;d5&quot;,&quot;d6&quot;,&quot;e6&quot;,&quot;f5&quot;,&quot;f6&quot;],&quot;si&quot;:&quot;Cinque case su otto. Le tre in basso sono oltre la barriera.&quot;,&quot;aiuto&quot;:&quot;La torre in h4 controlla un’intera traversa.&quot;,&quot;id&quot;:&quot;sc3-6&quot;}\"></div>",
     "nr": 1,
     "sv": "La quarta traversa è controllata dalla torre, quindi d4, e4 e f4 sono vietate.",
     "t": "Tocca tutte le case in cui può andare il re nero."
    },
    {
     "l": 1,
     "s": "1. Th3",
     "tito": "Costruisci il muro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/8/3k4/8/8/K6R w - -&quot;,&quot;sol&quot;:[&quot;h1h3&quot;],&quot;si&quot;:&quot;Al re nero restano le ultime cinque traverse.&quot;,&quot;no&quot;:{&quot;h1h2&quot;:&quot;È una barriera, ma lascia al Nero una traversa in più.&quot;,&quot;h1h4&quot;:&quot;Così il re può scendere in c3, d3 o e3.&quot;},&quot;altro&quot;:&quot;La barriera deve stare subito sotto il re nero.&quot;,&quot;id&quot;:&quot;sc3-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero è sulla quarta traversa. La barriera più vicina, dalla parte del re bianco, è sulla terza.",
     "t": "Il re nero è in d4 e quello bianco è in basso. Con una mossa di torre impedisci al re nero di scendere, lasciandogli meno spazio possibile."
    },
    {
     "l": 2,
     "s": "Una casa della sesta traversa diversa da e6",
     "tito": "Due traverse sole",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;4k3/8/8/8/8/8/8/4K3 b - -&quot;,&quot;pezzo&quot;:&quot;wR&quot;,&quot;sol&quot;:[&quot;a6&quot;,&quot;b6&quot;,&quot;c6&quot;,&quot;d6&quot;,&quot;f6&quot;,&quot;g6&quot;,&quot;h6&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;a6&quot;,&quot;b6&quot;,&quot;c6&quot;,&quot;d6&quot;,&quot;e6&quot;,&quot;f6&quot;,&quot;g6&quot;,&quot;h6&quot;]},&quot;si&quot;:&quot;Il re nero può muoversi solo sulla settima e sull’ottava traversa.&quot;,&quot;no&quot;:{&quot;e6&quot;:&quot;La traversa è quella giusta, ma da qui la torre dà scacco.&quot;,&quot;a7&quot;:&quot;La barriera è sulla settima traversa e al re ne resta una sola.&quot;,&quot;b7&quot;:&quot;La barriera è sulla settima traversa e al re ne resta una sola.&quot;,&quot;c7&quot;:&quot;La barriera è sulla settima traversa e al re ne resta una sola.&quot;,&quot;g7&quot;:&quot;La barriera è sulla settima traversa e al re ne resta una sola.&quot;,&quot;h7&quot;:&quot;La barriera è sulla settima traversa e al re ne resta una sola.&quot;,&quot;d7&quot;:&quot;La torre è accanto al re, che la cattura.&quot;,&quot;f7&quot;:&quot;La torre è accanto al re, che la cattura.&quot;,&quot;a5&quot;:&quot;La barriera è sulla quinta traversa e lascia al re tre traverse.&quot;,&quot;b5&quot;:&quot;La barriera è sulla quinta traversa e lascia al re tre traverse.&quot;,&quot;c5&quot;:&quot;La barriera è sulla quinta traversa e lascia al re tre traverse.&quot;,&quot;d5&quot;:&quot;La barriera è sulla quinta traversa e lascia al re tre traverse.&quot;,&quot;f5&quot;:&quot;La barriera è sulla quinta traversa e lascia al re tre traverse.&quot;,&quot;g5&quot;:&quot;La barriera è sulla quinta traversa e lascia al re tre traverse.&quot;,&quot;h5&quot;:&quot;La barriera è sulla quinta traversa e lascia al re tre traverse.&quot;},&quot;altro&quot;:&quot;Su quale traversa deve stare il muro perché sopra ne restino due?&quot;,&quot;id&quot;:&quot;sc3-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Una torre sulla sesta traversa controlla tutta la traversa e il re nero resta chiuso sopra di lei, cioè sulla settima e sull’ottava. Più in basso la barriera lascia troppo spazio. In e6 la torre sta sulla traversa giusta, ma dà scacco e apre al re la strada per muoversi di lato.",
     "t": "Metti la torre bianca in modo che la barriera lasci al re nero <b>soltanto le ultime due traverse</b>, senza dargli scacco."
    },
    {
     "l": 2,
     "s": "1. Ta5 (vanno bene anche Tb5, Tc5 e Td5)",
     "tito": "Torre sotto attacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/6k1/7R/8/4K3/8/8 w - -&quot;,&quot;sol&quot;:[&quot;h5a5&quot;,&quot;h5b5&quot;,&quot;h5c5&quot;,&quot;h5d5&quot;],&quot;si&quot;:&quot;La barriera è intatta e il re nero è lontano dalla torre.&quot;,&quot;no&quot;:{&quot;h5f5&quot;:&quot;In f5 il re nero la cattura.&quot;,&quot;h5e5&quot;:&quot;La barriera resta, ma con Rf6 il Nero attacca di nuovo la torre.&quot;,&quot;h5h1&quot;:&quot;La torre è salva, ma il re nero può superare la quinta traversa.&quot;},&quot;altro&quot;:&quot;La torre è salva, ma controlla ancora la quinta traversa?&quot;,&quot;id&quot;:&quot;sc3-9&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre deve restare sulla quinta traversa e allontanarsi il più possibile dal re nero.",
     "t": "Il re nero attacca la torre. Salvala senza rinunciare alla barriera."
    },
    {
     "l": 2,
     "s": "1. Te1",
     "tito": "Il muro in verticale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/8/5k2/8/2K5/R7 w - -&quot;,&quot;sol&quot;:[&quot;a1e1&quot;],&quot;si&quot;:&quot;La colonna e è chiusa, dalla prima all’ottava traversa.&quot;,&quot;no&quot;:{&quot;a1d1&quot;:&quot;È una barriera, ma lascia al Nero una colonna in più.&quot;,&quot;a1f1&quot;:&quot;È uno scacco, e il re nero può passare sulla colonna e.&quot;},&quot;altro&quot;:&quot;Quale colonna sta subito a sinistra del re nero?&quot;,&quot;id&quot;:&quot;sc3-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Una barriera può essere anche una colonna. Con la torre in e1 il re nero resta nelle ultime tre colonne.",
     "t": "Questa volta chiudi il re nero sul lato destro della scacchiera, lasciandogli meno spazio possibile."
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 1,
     "s": "1. Th5+",
     "tito": "Il momento dello scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/2k5/7R/2K5/8/8 w - -&quot;,&quot;sol&quot;:[&quot;h4h5&quot;],&quot;si&quot;:&quot;Il re nero può andare solo sulla sesta traversa.&quot;,&quot;altro&quot;:&quot;I re sono di fronte. Che cosa può fare la torre?&quot;,&quot;id&quot;:&quot;sc3-11&quot;}\"></div>",
     "nr": 1,
     "sv": "I re sono uno di fronte all’altro e tocca al Bianco. Le case b4, c4 e d4 sono controllate dal re bianco.",
     "t": "Fai arretrare il re nero di una traversa."
    },
    {
     "l": 1,
     "s": "d5, e5, f5",
     "tito": "Tre case comuni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/4k3/8/4K3/8/8/R7 w - -&quot;,&quot;sol&quot;:[&quot;d5&quot;,&quot;e5&quot;,&quot;f5&quot;],&quot;si&quot;:&quot;Nessuno dei due re può entrarci.&quot;,&quot;aiuto&quot;:&quot;Sono sulla traversa in mezzo ai due re.&quot;,&quot;id&quot;:&quot;sc3-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Ogni re controlla tutte le case vicine. Quelle vicine a entrambi sono le tre in mezzo.",
     "t": "I due re sono di fronte. Tocca tutte le case controllate da tutti e due."
    },
    {
     "l": 2,
     "s": "1. Re4",
     "tito": "Dove mettere il re?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/3k4/7R/8/4K3/8/8 w - -&quot;,&quot;sol&quot;:[&quot;e3e4&quot;],&quot;si&quot;:&quot;Se ora il re nero va in e6 si trova di fronte al tuo e riceve lo scacco.&quot;,&quot;no&quot;:{&quot;e3d4&quot;:&quot;I re sono di fronte, ma tocca al Nero, che si sposta in c6 o in e6 ed evita lo scacco.&quot;},&quot;altro&quot;:&quot;Immagina un cavallo sulla casa di arrivo. Attaccherebbe d6?&quot;,&quot;id&quot;:&quot;sc3-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Da e4 il re è a salto di cavallo da d6, dalla parte della torre. In d4 sarebbe di fronte, ma con il turno al Nero, che si sposterebbe di lato.",
     "t": "La barriera è pronta. Con il re mettiti a salto di cavallo dal re nero."
    },
    {
     "l": 2,
     "s": "1… Rc6 e 1… Re6",
     "tito": "A chi tocca?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/8/3k4/7R/3K4/8/8/8 b - -&quot;,&quot;sol&quot;:[&quot;d6c6&quot;,&quot;d6e6&quot;],&quot;si&quot;:&quot;In c6 e in e6 il re non è più di fronte a quello bianco e non ha perso terreno.&quot;,&quot;altro&quot;:&quot;Così il re lascia la sesta traversa e fa un favore al Bianco.&quot;,&quot;id&quot;:&quot;sc3-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco laterale funziona solo se i re sono di fronte e tocca a chi ha la torre. Qui tocca al Nero, che può spostarsi di lato in c6 oppure in e6. La torre controlla la quinta traversa, non la sesta.",
     "t": "I re sono di fronte, ma tocca al Nero, che non vuole lasciare la sesta traversa. Trova tutte le mosse che glielo permettono."
    },
    {
     "l": 2,
     "s": "1. Rd3 Rd1 2. Tf1#",
     "tito": "Il re prepara, la torre colpisce",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5R2/8/8/8/3K4/8/8/4k3 w - -&quot;,&quot;linea&quot;:[&quot;d4d3&quot;,&quot;e1d1&quot;,&quot;f8f1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre chiudeva la colonna f e il re nero poteva solo mettersi di fronte.&quot;,&quot;id&quot;:&quot;sc3-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco si mette in d3, a salto di cavallo da e1. La torre in f8 controlla la colonna f, quindi il re nero deve andare in d1, di fronte a quello bianco. Lo scacco sulla prima traversa è matto.",
     "t": "Dai matto in due mosse."
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 2,
     "s": "1. Ta5 (vanno bene anche Tc5, Td5, Tg5 e Th5)",
     "tito": "Passa il turno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/4k3/1R6/3K4/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;b5a5&quot;,&quot;b5c5&quot;,&quot;b5d5&quot;,&quot;b5g5&quot;,&quot;b5h5&quot;],&quot;si&quot;:&quot;La posizione è quasi uguale, ma adesso deve muovere il Nero.&quot;,&quot;no&quot;:{&quot;b5e5&quot;:&quot;Questo è uno scacco, non una mossa d’attesa.&quot;,&quot;b5f5&quot;:&quot;In f5 il re nero la cattura.&quot;},&quot;altro&quot;:&quot;Muovi la torre lungo la quinta traversa, senza dare scacco.&quot;,&quot;id&quot;:&quot;sc3-16&quot;}\"></div>",
     "nr": 1,
     "sv": "I re sono a salto di cavallo e tocca al Bianco. La torre si sposta restando sulla quinta traversa, in una casa in cui il re nero non può catturarla.",
     "t": "La barriera è sulla quinta traversa e i re sono a salto di cavallo. Fai una mossa d’attesa con la torre."
    },
    {
     "l": 2,
     "s": "1. Tg7 (va bene anche Tg1)",
     "tito": "L’attesa in verticale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6R1/8/8/5K2/7k/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;g8g7&quot;,&quot;g8g1&quot;],&quot;si&quot;:&quot;Il muro è ancora sulla colonna g, ma adesso deve muovere il Nero.&quot;,&quot;no&quot;:{&quot;g8g2&quot;:&quot;La barriera resta, ma con Rh3 il re nero attacca la torre.&quot;,&quot;g8g6&quot;:&quot;La torre è protetta, ma troppo vicina. Dopo Rh5 non potrebbe dare matto sulla colonna h.&quot;,&quot;g8g5&quot;:&quot;La torre è protetta, ma toglie al re nero proprio la casa h5, dove sarebbe finito di fronte al re bianco.&quot;,&quot;g8g4&quot;:&quot;Questo è uno scacco, non una mossa d’attesa.&quot;,&quot;g8g3&quot;:&quot;In g3 il re nero la cattura.&quot;},&quot;altro&quot;:&quot;Una mossa d’attesa non cambia la posizione. Muovi la torre lungo la colonna g.&quot;,&quot;id&quot;:&quot;sc3-17&quot;}\"></div>",
     "nr": 1,
     "sv": "I re sono a salto di cavallo e la barriera è sulla colonna g. Tutto deve restare com’è, tranne il giocatore che muove. Se ora il re nero va in h5 si trova di fronte a quello bianco, e la torre dà matto sulla colonna h.",
     "t": "Qui il bordo è la colonna h e la torre fa da muro sulla colonna g. Fai una mossa d’attesa, tenendo la torre lontana dal re nero."
    },
    {
     "l": 2,
     "s": "1. Tg1 Re8 2. Tg8#",
     "tito": "L’attesa sul bordo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/8/4K3/8/8/8/8/4R3 w - -&quot;,&quot;linea&quot;:[&quot;e1g1&quot;,&quot;f8e8&quot;,&quot;g1g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre toglie g7 e g8. Il re nero è costretto a mettersi di fronte.&quot;,&quot;id&quot;:&quot;sc3-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero in f8 è a salto di cavallo da quello bianco. La torre chiude la colonna g, e al Nero resta soltanto e8, di fronte al re bianco.",
     "t": "Dai matto in due mosse. La prima mossa non è uno scacco."
    },
    {
     "l": 3,
     "s": "1. Re3 Rf1 2. Tg5 Re1 3. Tg1#",
     "tito": "Tutto il metodo in tre mosse",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/3R4/3K4/8/8/4k3 w - -&quot;,&quot;linea&quot;:[&quot;d4e3&quot;,&quot;e1f1&quot;,&quot;d5g5&quot;,&quot;f1e1&quot;,&quot;g5g1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha chiuso prima una parte e poi l’altra, restando lontana.&quot;,&quot;id&quot;:&quot;sc3-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco si mette di fronte. La torre in d5 chiude la colonna d, quindi il re nero deve andare in f1. La torre passa in g5 e chiude la colonna g. Il re nero deve tornare di fronte a quello bianco e riceve matto.",
     "t": "Dai matto in tre mosse."
    },
    {
     "l": 2,
     "s": "1. Ta7 Rf8 2. Tb7 Rg8 3. Rf6 Rh8 4. Rg6 Rg8 5. Tb8#",
     "tito": "Il finale della partita",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;6k1/7R/4K3/8/8/8/8/8 w - -&quot;,&quot;mosse&quot;:[&quot;h7a7&quot;,&quot;g8f8&quot;,&quot;a7b7&quot;,&quot;f8g8&quot;,&quot;e6f6&quot;,&quot;g8h8&quot;,&quot;f6g6&quot;,&quot;h8g8&quot;,&quot;b7b8&quot;],&quot;note&quot;:{&quot;3&quot;:&quot;Questa è la mossa d’attesa.&quot;},&quot;si&quot;:&quot;Il re nero è arrivato all’angolo e poi, obbligato, di fronte al re bianco.&quot;,&quot;id&quot;:&quot;sc3-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Sono le ultime mosse della partita del paragrafo. La torre scappa, aspetta, il re si avvicina e la torre dà matto.",
     "t": "Gioca queste mosse per i due colori. <b>1. Ta7 Rf8 2. Tb7 Rg8 3. Rf6 Rh8 4. Rg6 Rg8 5. Tb8#</b>"
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 1,
     "s": "a1, a2, a3, b1, b2, b3, c1, c2, c3",
     "tito": "Le case della gabbia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/3K4/3R4/2k5/8/8 b - -&quot;,&quot;sol&quot;:[&quot;a1&quot;,&quot;a2&quot;,&quot;a3&quot;,&quot;b1&quot;,&quot;b2&quot;,&quot;b3&quot;,&quot;c1&quot;,&quot;c2&quot;,&quot;c3&quot;],&quot;si&quot;:&quot;Nove case, tre colonne per tre traverse.&quot;,&quot;aiuto&quot;:&quot;Le pareti sono la colonna d e la quarta traversa.&quot;,&quot;id&quot;:&quot;sc3-21&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in d4 controlla la colonna d e la quarta traversa. Restano le colonne a, b, c e le traverse 1, 2, 3, cioè 3 · 3 = 9 case.",
     "t": "Tocca tutte le case della gabbia in cui è chiuso il re nero, compresa quella in cui si trova."
    },
    {
     "l": 2,
     "s": "1. Te5",
     "tito": "Costruisci la gabbia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/5k2/R7/4K3/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;a5e5&quot;],&quot;si&quot;:&quot;Nove case in tutto, e la torre è protetta.&quot;,&quot;no&quot;:{&quot;a5f5&quot;:&quot;È protetta anche qui, ma il re nero esce verso sinistra.&quot;,&quot;a5a6&quot;:&quot;Lo scacco lascia al re nero la quinta traversa.&quot;},&quot;altro&quot;:&quot;La torre deve controllare due lati della gabbia. Mettila accanto al re nero, in diagonale, dove il tuo re la protegge.&quot;,&quot;id&quot;:&quot;sc3-22&quot;}\"></div>",
     "nr": 1,
     "sv": "In e5 la torre è protetta dal re e controlla insieme la colonna e e la quinta traversa. Il re nero resta in tre colonne per tre traverse.",
     "t": "Chiudi il re nero nella gabbia più piccola possibile."
    },
    {
     "l": 2,
     "s": "b2",
     "tito": "La mossa che rovina tutto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;8/8/8/8/8/8/3R4/k1K5 w - -&quot;,&quot;sol&quot;:[&quot;b2&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;a2&quot;,&quot;b1&quot;,&quot;b2&quot;]},&quot;si&quot;:&quot;Con la torre in b2 il re nero resta senza mosse e senza scacco. È stallo.&quot;,&quot;per&quot;:{&quot;a2&quot;:&quot;In a2 la torre dà scacco e il re la cattura. È un errore, ma restano due re, non uno stallo. C’è una casa in cui la patta arriva subito.&quot;,&quot;c2&quot;:&quot;Con la torre in c2 il re nero può ancora andare in b1 o in a2.&quot;,&quot;d1&quot;:&quot;Con la torre in d1 il re nero può ancora andare in a2.&quot;},&quot;aiuto&quot;:&quot;Con la torre qui il re nero può ancora muoversi. Quale casa gli toglierebbe sia a2 sia b1?&quot;,&quot;id&quot;:&quot;sc3-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Con la torre in b2, protetta dal re, il re nero non può andare in a2 né in b1 e non può catturare. Non è sotto scacco, quindi è stallo.",
     "t": "Il Bianco sta vincendo, ma una mossa di torre trasformerebbe la vittoria in patta. Tocca la casa in cui la torre <b>non</b> deve andare."
    },
    {
     "l": 3,
     "s": "1. Rc5 Ra4 2. Tg3 Ra5 3. Ta3#",
     "tito": "La gabbia si chiude",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/k2K2R1/8/8/8/8 w - -&quot;,&quot;linea&quot;:[&quot;d5c5&quot;,&quot;a5a4&quot;,&quot;g5g3&quot;,&quot;a4a5&quot;,&quot;g3a3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Tre colpi in un angolo di poche case, senza nessuno scacco fino all’ultimo.&quot;,&quot;id&quot;:&quot;sc3-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco toglie b4, b5 e b6. Il re nero può solo scendere in a4 e la torre in g3 gli toglie a3. Deve tornare di fronte al re bianco e riceve matto lungo la colonna a.",
     "t": "Dai matto in tre mosse."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La torre che forma la gabbia può stare accanto al re avversario, se è protetta.&quot;,1,&quot;Il re non può catturare un pezzo protetto.&quot;],[&quot;Più la gabbia è piccola, minore è il rischio di stallo.&quot;,0,&quot;È il contrario, perché al re restano poche mosse.&quot;],[&quot;Quando la torre non può avanzare si muove il re.&quot;,1,&quot;Il re prepara il passo successivo della torre.&quot;],[&quot;Nel metodo rapido la torre dà scacco a ogni mossa.&quot;,0,&quot;Quasi tutte le mosse restringono la gabbia senza dare scacco.&quot;]],&quot;id&quot;:&quot;sc3-25&quot;}\"></div>",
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
     "s": "d5, d6, e6, f6",
     "tito": "Che cosa lascia il muro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/4k3/8/3BB3/8/K7 b - -&quot;,&quot;sol&quot;:[&quot;d5&quot;,&quot;d6&quot;,&quot;e6&quot;,&quot;f6&quot;],&quot;si&quot;:&quot;Il re può andare solo verso l’alto o di lato, mai verso il basso.&quot;,&quot;aiuto&quot;:&quot;Segui le due diagonali di ciascun alfiere.&quot;,&quot;id&quot;:&quot;sc3-26&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in d3 toglie le case chiare e4 e f5, quello in e3 le case scure d4 e f4.",
     "t": "Tocca tutte le case in cui può andare il re nero."
    },
    {
     "l": 1,
     "s": "d4 e f4",
     "tito": "Il muro bucato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/4k3/8/3B4/8/K7 b - -&quot;,&quot;sol&quot;:[&quot;d4&quot;,&quot;f4&quot;],&quot;si&quot;:&quot;Un alfiere da solo non è una barriera, perché il re passa sulle case dell’altro colore.&quot;,&quot;aiuto&quot;:&quot;Il re si muove di una casa. Quali case della quarta traversa controlla l’alfiere in d3?&quot;,&quot;id&quot;:&quot;sc3-27&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in d3 controlla case di un solo colore. Sulla quarta traversa toglie al re e4, che è chiara, ma lascia libere d4 e f4, che sono scure. Il re nero scende da lì. Per chiudere il passaggio serve un secondo alfiere affiancato, sulle case scure.",
     "t": "È la posizione di prima, ma senza l’alfiere camposcuro. Il re nero vuole scendere. Tocca tutte le case della <b>quarta traversa</b> in cui può andare."
    },
    {
     "l": 1,
     "s": "1. Ac3#",
     "tito": "Matto nell’angolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/1K1B4/3B4/k7 w - -&quot;,&quot;sol&quot;:[&quot;d2c3&quot;],&quot;si&quot;:&quot;Un alfiere dà scacco, l’altro controlla la casa vicina.&quot;,&quot;altro&quot;:&quot;Su quale diagonale si trova il re nero?&quot;,&quot;id&quot;:&quot;sc3-28&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in d3 controlla già b1, il re bianco controlla a2 e b2. Manca solo lo scacco sulla diagonale maggiore.",
     "t": "Dai scaccomatto in una mossa."
    },
    {
     "l": 2,
     "s": "59…&nbsp;Axf3#",
     "tito": "Due alfieri in una partita vera",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/4b3/4B1bk/5p2/8/6BK w - -&quot;,&quot;prima&quot;:&quot;e4f3&quot;,&quot;linea&quot;:[&quot;g4f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere bianco in g1 toglie al suo re una casa di fuga.&quot;,&quot;id&quot;:&quot;sc3-29&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in f3 dà scacco. Il re in h1 non ha case, perché g2 è controllata dall’alfiere in f3, h2 è controllata dall’alfiere in e5, mentre g1 è occupata da un suo pezzo.",
     "t": "Il Nero ha due alfieri e il suo re non deve nemmeno aiutarli. Trova il matto in una mossa.",
     "tag": "Lichess Svssz"
    },
    {
     "l": 3,
     "s": "f8 e h8",
     "tito": "Due alfieri uguali",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;6k1/8/4B1K1/8/8/3B4/8/8 b - -&quot;,&quot;sol&quot;:[&quot;f8&quot;,&quot;h8&quot;],&quot;si&quot;:&quot;Sono due case scure, che nessun alfiere campochiaro può controllare.&quot;,&quot;aiuto&quot;:&quot;Il re bianco controlla f7, g7 e h7. Chi controlla le altre case?&quot;,&quot;id&quot;:&quot;sc3-30&quot;}\"></div>",
     "nr": 1,
     "sv": "Due alfieri campochiari controllano soltanto case chiare. Le due case scure f8 e h8 restano libere, e il re bianco in g6 non le controlla. Per questo con due alfieri dello stesso colore non si può dare matto a un re solo. Il re, se riceve scacco, trova sempre una casa vicina dell’altro colore.",
     "t": "Un pedone promosso è diventato un secondo alfiere campochiaro. L’alfiere in e6 dà scacco. Tocca tutte le case in cui il re nero può salvarsi."
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 1,
     "s": "4. Rc6",
     "tito": "Il compito del re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/4k1B1/8/2K5/2B5/8/8/8 w - - 6 4&quot;,&quot;sol&quot;:[&quot;c5c6&quot;],&quot;si&quot;:&quot;Il re chiude le case che gli alfieri hanno lasciato libere.&quot;,&quot;no&quot;:{&quot;c5d5&quot;:&quot;Così controlli d6, ma il re nero può andare in d7.&quot;},&quot;altro&quot;:&quot;Serve una mossa di re. Da quale casa si controllano insieme d6 e d7?&quot;,&quot;id&quot;:&quot;sc3-31&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere camposcuro ha lasciato la diagonale da g1 ad a7 e il re nero vorrebbe tornare verso il centro. Da c6 il re bianco controlla sia d6 sia d7, quindi la strada è chiusa.",
     "t": "È un momento della vittoria con i due alfieri. L’alfiere ha appena cambiato diagonale, e ora tocca al re. Con una sola mossa togli al re nero le case <b>d6</b> e <b>d7</b>."
    },
    {
     "l": 1,
     "s": "1. Ae5+ Ra8 2. Ac6#",
     "tito": "Due colpi in diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k6/3B4/1K6/8/8/8/8/B7 w - -&quot;,&quot;linea&quot;:[&quot;a1e5&quot;,&quot;b8a8&quot;,&quot;d7c6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;I due alfieri hanno dato scacco uno dopo l’altro, con il re fermo in b6.&quot;,&quot;id&quot;:&quot;sc3-32&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in d7 controlla c8, quello in e5 dà scacco e controlla b8. Il re nero va nell’angolo e l’altro alfiere lo raggiunge sulla diagonale.",
     "t": "Dai matto in due mosse."
    },
    {
     "l": 2,
     "s": "1. Ag5+ Rb1 2. Ae4+ Ra1 3. Af6#",
     "tito": "Verso l’angolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/5B2/8/8/1K3B2/8/2k5 w - -&quot;,&quot;linea&quot;:[&quot;f6g5&quot;,&quot;c1b1&quot;,&quot;f3e4&quot;,&quot;b1a1&quot;,&quot;g5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Ogni scacco ha spinto il re di una casa verso l’angolo.&quot;,&quot;id&quot;:&quot;sc3-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Il primo scacco chiude c1 e, con l’alfiere in f3 che controlla d1, manda il re in b1. Il secondo chiude b1 e manda il re in a1. Il terzo arriva sulla diagonale maggiore.",
     "t": "Dai matto in tre mosse. Sono tutti scacchi."
    },
    {
     "l": 2,
     "s": "b1, c2, d3, e4, f5, g6, g8",
     "tito": "Costruisci uno stallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;7k/5K2/8/6B1/8/8/8/8 b - -&quot;,&quot;pezzo&quot;:&quot;wB&quot;,&quot;sol&quot;:[&quot;b1&quot;,&quot;c2&quot;,&quot;d3&quot;,&quot;e4&quot;,&quot;f5&quot;,&quot;g6&quot;,&quot;g8&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;g7&quot;,&quot;g8&quot;,&quot;h7&quot;]},&quot;si&quot;:&quot;La casa h7 è controllata e il re nero non ha mosse. Una vittoria sicura è diventata patta.&quot;,&quot;altro&quot;:&quot;Con l’alfiere qui il re nero ha ancora una mossa, oppure è sotto scacco. L’unica casa che gli resta è h7.&quot;,&quot;id&quot;:&quot;sc3-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco controlla già g7 e g8. Al re nero resta solo h7, che è una casa chiara. Se l’alfiere campochiaro la controlla, il Nero non ha più mosse e non è sotto scacco. Quando si dà matto con due alfieri, l’alfiere deve quindi arrivare su quella diagonale al momento giusto, cioè dando scacco.",
     "t": "Tocca al Nero. Per capire l’errore da evitare, metti il secondo alfiere bianco in una casa in cui la partita finisca subito in <b>stallo</b>."
    },
    {
     "l": 3,
     "s": "1. Ah6 Rh8 2. Ag7+ Rg8 3. Ac4#",
     "tito": "Prima chiudere, poi colpire",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/8/B5K1/8/8/4B3/8/8 w - -&quot;,&quot;linea&quot;:[&quot;e3h6&quot;,&quot;g8h8&quot;,&quot;h6g7&quot;,&quot;h8g8&quot;,&quot;a6c4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il matto è arrivato in g8, la casa accanto all’angolo.&quot;,&quot;id&quot;:&quot;sc3-35&quot;}\"></div>",
     "nr": 1,
     "sv": "La prima mossa non è uno scacco. L’alfiere in h6 toglie f8 e lascia al Nero soltanto h8. Poi lo scacco in g7 riporta il re in g8, dove lo raggiunge l’altro alfiere.",
     "t": "Dai matto in tre mosse. Attenzione a non lasciar scappare il re verso sinistra."
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 2,
     "s": "12. Cxd8",
     "tito": "Se il re si ritira",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqr3/pppnbkpp/2npN3/8/4P3/2N4P/PPP2PP1/R1BQR1K1 b - - 1 11&quot;,&quot;prima&quot;:&quot;f7g8&quot;,&quot;sol&quot;:[&quot;e6d8&quot;],&quot;si&quot;:&quot;La donna era intrappolata fra i suoi pezzi. Il sacrificio dell’alfiere è ripagato con gli interessi.&quot;,&quot;altro&quot;:&quot;Quale pezzo nero attacca il cavallo in e6?&quot;,&quot;id&quot;:&quot;sc3-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero rifiuta il secondo sacrificio, ma la donna in d8 non aveva case. Il Bianco ha dato un alfiere, 3 punti, e ha preso un pedone e la donna, 11 punti. Anche se il Nero cattura il cavallo in d8, il vantaggio resta di 5 punti.",
     "t": "Nella partita del 1912 il Nero catturò il cavallo in e6. Qui invece ritira il re. Riscuoti il premio."
    },
    {
     "l": 2,
     "s": "10. Axf7+ Rxf7 11. Ce6 Rxe6 12. Dd5+ Rf6 13. Df5#",
     "tito": "Il matto del 1912",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqr1k1/pppnbppp/2np4/8/2BNP3/2N4P/PPP2PP1/R1BQR1K1 w - - 1 10&quot;,&quot;linea&quot;:[&quot;c4f7&quot;,&quot;g8f7&quot;,&quot;d4e6&quot;,&quot;f7e6&quot;,&quot;d1d5&quot;,&quot;e6f6&quot;,&quot;d5f5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Dopo la cattura del cavallo il re nero non aveva più scelta.&quot;,&quot;no&quot;:{&quot;d1h5&quot;:&quot;La donna attacca f7, ma il Nero ha il tempo di difendersi.&quot;},&quot;id&quot;:&quot;sc3-37&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere attira il re in f7, il cavallo in e6. La donna lo insegue fino a f6 e lo raggiunge in f5, difesa dal pedone in e4.",
     "t": "Il Nero ha appena giocato Cd7. Ritrova a memoria le quattro mosse del Bianco."
    },
    {
     "l": 2,
     "s": "19.&nbsp;Txd8+ Rxd8 20.&nbsp;De8#",
     "tito": "Un sacrificio di qualità",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2knR3/ppp2rpp/3b4/3q4/3p4/7P/PPP1QPP1/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;d5f5&quot;,&quot;linea&quot;:[&quot;e8d8&quot;,&quot;c8d8&quot;,&quot;e2e8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre ha attirato il re nella casa giusta.&quot;,&quot;id&quot;:&quot;sc3-38&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura un cavallo che è difeso. Si danno 5 punti per 3, ed è quindi un sacrificio di qualità. Il re deve riprendere, perché è l’unico pezzo che può farlo, e finisce in d8. La donna in e8 dà scacco da vicino, protetta dalla torre in e1. Il re in d8 non ha case, perché d7, e7 e c8 sono controllate dalla donna in e8, mentre c7 è occupata da un suo pezzo.",
     "t": "Cedi una torre per un cavallo e dai matto in due mosse.",
     "tag": "Lichess IfnJ6"
    },
    {
     "l": 2,
     "s": "30.&nbsp;Txh7+ Rxh7 31.&nbsp;Th4#",
     "tito": "Una torre per un cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4rnrk/p1q2p1Q/3p1Pp1/1p1P4/2p1PR1R/1P4NP/P5P1/6K1 b - -&quot;,&quot;prima&quot;:&quot;f8h7&quot;,&quot;linea&quot;:[&quot;h4h7&quot;,&quot;h8h7&quot;,&quot;f4h4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il sacrificio ha aperto la colonna h.&quot;,&quot;id&quot;:&quot;sc3-39&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura il cavallo in h7 e il re deve riprenderla. La colonna h ora è aperta e l’altra torre dà matto. La torre in h4 dà scacco. Il re in h7 non ha case, perché h6 e h8 sono controllate dalla torre in h4, g7 è controllata dal pedone in f6, mentre g6 e g8 sono occupate dai suoi pezzi.",
     "t": "Il re nero sembra ben protetto. Aprigli la porta con un sacrificio di qualità e dai matto in due mosse.",
     "tag": "Lichess 7wvxG"
    },
    {
     "l": 3,
     "s": "20.&nbsp;Ce7+ Rh8 21.&nbsp;Txh7+ Rxh7 22.&nbsp;Th1#",
     "tito": "Due sacrifici, un matto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/p4ppp/2N1p3/3p4/3P4/2P3P1/b1PK1PP1/R6R b - -&quot;,&quot;prima&quot;:&quot;a2c4&quot;,&quot;linea&quot;:[&quot;c6e7&quot;,&quot;g8h8&quot;,&quot;h1h7&quot;,&quot;h8h7&quot;,&quot;a1h1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in e7 controllava le case di fuga g6 e g8.&quot;,&quot;id&quot;:&quot;sc3-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco e si mette a controllare g6 e g8. La torre si sacrifica in h7 per portare il re sulla colonna h, dove arriva l’altra torre. La torre in h1 dà scacco. Il re in h7 non ha case, perché g6 e g8 sono controllate dal cavallo in e7, h6 e h8 sono controllate dalla torre in h1, mentre g7 è occupata da un suo pezzo.",
     "t": "Dai matto in tre mosse. Prima prepara la rete, poi attira il re sulla colonna h.",
     "tag": "Lichess G3jqf"
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "a1 e h8",
     "tito": "Gli angoli giusti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/5B2/8/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;a1&quot;,&quot;h8&quot;],&quot;si&quot;:&quot;Sono gli angoli del colore dell’alfiere.&quot;,&quot;aiuto&quot;:&quot;Di che colore è la casa f6?&quot;,&quot;id&quot;:&quot;sc3-41&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere è in f6, una casa scura. Gli angoli scuri sono a1 e h8.",
     "t": "Il Bianco ha re, cavallo e questo alfiere. Tocca gli angoli verso cui deve spingere il re nero."
    },
    {
     "l": 2,
     "s": "1. Aa3",
     "tito": "Chiudi la porta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/2B5/N7/1K6/8/1k6 w - -&quot;,&quot;sol&quot;:[&quot;c5a3&quot;],&quot;si&quot;:&quot;Ora il re nero può solo andare avanti e indietro fra b1 e a1.&quot;,&quot;no&quot;:{&quot;c5e3&quot;:&quot;Anche così c1 è controllata. Conviene però tenere l’alfiere accanto al proprio re, già pronto per lo scacco in b2.&quot;,&quot;c5d4&quot;:&quot;L’alfiere chiude a1, l’angolo in cui il re deve andare, e lascia aperta c1.&quot;},&quot;altro&quot;:&quot;Quale mossa di alfiere controlla la casa c1?&quot;,&quot;id&quot;:&quot;sc3-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco controlla a2, b2 e c2. In a3 l’alfiere toglie c1 e lascia al Nero solo le case a1 e b1. L’angolo a1 è scuro, come l’alfiere.",
     "t": "Il re nero è vicino all’angolo giusto, ma può scappare in c1. Impediscilo con l’alfiere, senza lasciare il re nero senza mosse."
    },
    {
     "l": 1,
     "s": "1. Ch3+ Rh1 2. Ac6#",
     "tito": "Cavallo e poi alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/1B6/8/6K1/5N2/6k1 w - -&quot;,&quot;linea&quot;:[&quot;f2h3&quot;,&quot;g1h1&quot;,&quot;b5c6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in h3 controlla g1, il re g2 e h2.&quot;,&quot;id&quot;:&quot;sc3-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco e da h3 controlla ancora g1. Il re nero va nell’angolo chiaro e l’alfiere lo raggiunge lungo la diagonale.",
     "t": "Dai matto in due mosse."
    },
    {
     "l": 2,
     "s": "26.&nbsp;Axf6#",
     "tito": "Fuori dai finali",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3Rr2k/pp2Np1p/5np1/6B1/2p5/8/P5PP/6K1 b - -&quot;,&quot;prima&quot;:&quot;e8d8&quot;,&quot;linea&quot;:[&quot;g5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in e7 toglie la casa g8, proprio come nei finali.&quot;,&quot;id&quot;:&quot;sc3-44&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere cattura il cavallo e dà scacco. L’alfiere in f6 dà scacco. Il re in h8 non ha case, perché g7 è controllata dall’alfiere in f6, g8 è controllata dal cavallo in e7, mentre h7 è occupata da un suo pezzo.",
     "t": "Alfiere e cavallo collaborano anche a partita in corso. Trova il matto in una mossa.",
     "tag": "Lichess KK4fY"
    },
    {
     "l": 3,
     "s": "1. Ah6 Rg8 2. Cf6+ Rh8 3. Ag7#",
     "tito": "La manovra completa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4N2k/8/6K1/8/8/8/3B4/8 w - -&quot;,&quot;linea&quot;:[&quot;d2h6&quot;,&quot;h8g8&quot;,&quot;e8f6&quot;,&quot;g8h8&quot;,&quot;h6g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Chiudere, dare scacco con il cavallo, concludere con l’alfiere.&quot;,&quot;id&quot;:&quot;sc3-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Prima l’alfiere in h6 chiude f8 e g7, e il cavallo resta libero. Quando il re nero va in g8 il cavallo dà scacco da f6, poi l’alfiere colpisce nell’angolo scuro.",
     "t": "Dai matto in tre mosse."
    },
    {
     "l": 3,
     "s": "1. Rg3 Rh1 2. Cf4 Rg1 3. Ce2+ Rh1 4. Ag2#",
     "tito": "Quattro mosse",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/7N/6K1/7B/8/6k1 w - -&quot;,&quot;linea&quot;:[&quot;g4g3&quot;,&quot;g1h1&quot;,&quot;h5f4&quot;,&quot;h1g1&quot;,&quot;f4e2&quot;,&quot;g1h1&quot;,&quot;h3g2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La gabbia era quella del paragrafo, con il cavallo arrivato in e2 anziché in f3.&quot;,&quot;id&quot;:&quot;sc3-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco completa la gabbia, il cavallo si avvicina senza dare scacco. Da e2 controlla g1 e l’alfiere può dare matto.",
     "t": "Dai matto in quattro mosse. Completa prima la gabbia di re e alfiere."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Con un alfiere campochiaro si può forzare il matto in a1.&quot;,0,&quot;La casa a1 è scura.&quot;],[&quot;Contro la difesa migliore possono servire più di trenta mosse.&quot;,1,&quot;Nel caso peggiore ne servono 33.&quot;],[&quot;Nella posizione di matto il cavallo può controllare la casa accanto all’angolo.&quot;,1,&quot;Per esempio da f3 controlla g1.&quot;],[&quot;Alfiere e cavallo danno matto senza l’aiuto del re.&quot;,0,&quot;Il re deve togliere una parte delle case.&quot;]],&quot;id&quot;:&quot;sc3-47&quot;}\"></div>",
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
     "s": "1… Rc8",
     "tito": "Salva la patta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;1k6/8/1KN5/3N4/8/8/8/8 b - -&quot;,&quot;sol&quot;:[&quot;b8c8&quot;],&quot;si&quot;:&quot;Lontano dall’angolo due cavalli non possono forzare il matto.&quot;,&quot;no&quot;:{&quot;b8a8&quot;:&quot;Il cavallo in d5 andrebbe in c7 e sarebbe matto.&quot;},&quot;altro&quot;:&quot;Prova un’altra casa.&quot;,&quot;id&quot;:&quot;sc3-48&quot;}\"></div>",
     "nr": 1,
     "sv": "In a8 il re riceverebbe matto con il cavallo in c7. Da c8 può invece uscire verso il centro.",
     "t": "Giochi con il Nero e sei sotto scacco. Scegli la mossa che salva la partita."
    },
    {
     "l": 1,
     "s": "1. Cf7#",
     "tito": "Il matto esiste",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;7k/8/5NK1/4N3/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;e5f7&quot;],&quot;si&quot;:&quot;Il Nero ha sbagliato, perché un matto così non si può forzare.&quot;,&quot;altro&quot;:&quot;Quale cavallo può dare scacco senza lasciare libera una casa?&quot;,&quot;id&quot;:&quot;sc3-49&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in f6 controlla g8 e h7, il re g7. L’altro cavallo dà scacco da f7.",
     "t": "Il re nero è finito nell’angolo e tocca a te. Dai scaccomatto."
    },
    {
     "l": 2,
     "s": "48.&nbsp;Cc7#",
     "tito": "Un cavallo e un pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k6/P7/1K6/3N2p1/5n1p/7P/8/8 b - -&quot;,&quot;prima&quot;:&quot;b8a8&quot;,&quot;linea&quot;:[&quot;d5c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il Nero aveva ancora dei pezzi da muovere, quindi prima del matto non era in stallo.&quot;,&quot;id&quot;:&quot;sc3-50&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c7 dà scacco. Il re in a8 non ha case, perché a7 e b7 sono controllate dal re in b6, b8 è controllata dal pedone in a7.",
     "t": "Qui di cavallo bianco ce n’è uno solo, ma il pedone e il re gli danno una mano. Matto in una mossa.",
     "tag": "Lichess F3GfO"
    },
    {
     "l": 2,
     "s": "1. Cc7#",
     "tito": "Un pedone di troppo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;k7/3N3p/K7/1N6/8/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;h7h5&quot;,&quot;sol&quot;:[&quot;b5c7&quot;],&quot;si&quot;:&quot;Il pedone ha tolto al Nero la salvezza dello stallo.&quot;,&quot;altro&quot;:&quot;Un cavallo controlla già b8. Serve lo scacco dell’altro.&quot;,&quot;id&quot;:&quot;sc3-51&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero era già senza case. Senza il pedone sarebbe stato stallo, invece ha dovuto muoverlo e il Bianco ha avuto il tempo di dare matto.",
     "t": "Il re nero non ha mosse e deve muovere il pedone. Approfittane."
    },
    {
     "l": 3,
     "s": "1… Axe7",
     "tito": "Uno scambio da calcolare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/4P2k/2N5/8/7b/3N4/4K3/8 b - -&quot;,&quot;sol&quot;:[&quot;h4e7&quot;],&quot;si&quot;:&quot;Il cavallo riprende, ma due cavalli da soli non bastano. A volte dare 3 punti per 1 salva la partita.&quot;,&quot;altro&quot;:&quot;Il pedone promuove e il Bianco vince. Che materiale deve rimanere perché sia patta?&quot;,&quot;id&quot;:&quot;sc3-52&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere vale 3 punti e il pedone 1, ma il pedone sta per diventare una donna. Dopo <b>1…&nbsp;Axe7 2.&nbsp;Cxe7</b> al Bianco restano il re e due cavalli, e il matto non si può forzare. La partita è patta.",
     "t": "Il Bianco ha due cavalli e un pedone a un passo dalla promozione. Il Nero ha soltanto l’alfiere. Trova la mossa che salva la partita."
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc3.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Le posizioni vengono da partite giocate su Lichess. Accanto a ogni esercizio c’è il codice del problema. Ogni volta torre, alfieri, cavalli e donna si dividono le case intorno al re, come nei finali di questo capitolo.",
    "es": [
     {
      "l": 1,
      "s": "1… Th8#",
      "tito": "1. La torre sul bordo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r7/ppp1k1p1/4pn2/2p1p1p1/4P3/2PP4/PP2nPPK/R1B2R2 b - -&quot;,&quot;linea&quot;:[&quot;a8h8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il bordo è la colonna h, e il cavallo fa il lavoro che nei finali fa il re.&quot;,&quot;id&quot;:&quot;sc3-53&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre in h8 dà scacco. Il re in h2 non ha case, perché g1 e g3 sono controllate dal cavallo in e2, h1 e h3 sono controllate dalla torre in h8, mentre g2 è occupata da un suo pezzo.",
      "t": "Tocca al Nero. Dai matto in una mossa.",
      "tag": "Lichess plnLl"
     },
     {
      "l": 1,
      "s": "1… Txh2#",
      "tito": "2. Torre e alfiere",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1R6/2p1k1p1/p1pb3p/5p2/P2Pn2P/4B3/r6P/6RK b - -&quot;,&quot;linea&quot;:[&quot;a2h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre è vicina al re, ma l’alfiere in d6 la protegge.&quot;,&quot;id&quot;:&quot;sc3-54&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre in h2 dà scacco da vicino, protetta dall’alfiere in d6. Il re in h1 non ha case, perché g2 è controllata dalla torre in h2, mentre g1 è occupata da un suo pezzo.",
      "t": "Tocca al Nero. Dai matto in una mossa.",
      "tag": "Lichess 5Om89"
     },
     {
      "l": 1,
      "s": "1… Ch3#",
      "tito": "3. Il cavallo decide",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/2p2ppp/3P4/4P3/5nR1/P7/1r3r1P/3R2KB b - -&quot;,&quot;linea&quot;:[&quot;f4h3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Contro uno scacco di cavallo non si può mettere nulla in mezzo.&quot;,&quot;id&quot;:&quot;sc3-55&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in h3 dà scacco. Il re in g1 non ha case, perché f1 e g2 sono controllate dalla torre in f2, f2 è controllata dal cavallo in h3, mentre h1 e h2 sono occupate dai suoi pezzi. La torre in f2 è a sua volta protetta da quella in b2.",
      "t": "Tocca al Nero. Dai matto in una mossa.",
      "tag": "Lichess x6zGH"
     },
     {
      "l": 2,
      "s": "1… Txh2+ 2. Rxh2 Th6#",
      "tito": "4. Aprire la colonna",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/P4ppp/2r5/8/7r/3p4/3NnPPP/R4R1K b - -&quot;,&quot;linea&quot;:[&quot;h4h2&quot;,&quot;h1h2&quot;,&quot;c6h6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La prima torre si è sacrificata per aprire la strada alla seconda.&quot;,&quot;id&quot;:&quot;sc3-56&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre cattura in h2 e il re è costretto a riprenderla. Sulla colonna h, ormai aperta, arriva l’altra torre. La torre in h6 dà scacco. Il re in h2 non ha case, perché g1 e g3 sono controllate dal cavallo in e2, h1 e h3 sono controllate dalla torre in h6, mentre g2 è occupata da un suo pezzo.",
      "t": "Tocca al Nero. Dai matto in due mosse.",
      "tag": "Lichess j70ii"
     },
     {
      "l": 2,
      "s": "1. Te7+ Rd6 2. Cxf7#",
      "tito": "5. Torre e cavallo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r5/p1rk1p2/1pp2P2/3p2N1/P2P4/7P/5PP1/4R1K1 w - -&quot;,&quot;linea&quot;:[&quot;e1e7&quot;,&quot;d7d6&quot;,&quot;g5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Con Rd8 il matto sarebbe stato lo stesso.&quot;,&quot;id&quot;:&quot;sc3-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Dopo lo scacco in e7 il re può andare in d6 o in d8, e in tutti e due i casi il cavallo dà matto catturando in f7. Il cavallo in f7 dà scacco. Il re in d6 non ha case, perché c5 è controllata dal pedone in d4, e5 è controllata dal cavallo in f7, e6 e d7 sono controllate dalla torre in e7, e7 è controllata dal pedone in f6, mentre d5, c6 e c7 sono occupate dai suoi pezzi.",
      "t": "Tocca al Bianco. Dai matto in due mosse.",
      "tag": "Lichess pdQ1p"
     },
     {
      "l": 2,
      "s": "1. Tg8+ Rh6 2. Axf4#",
      "tito": "6. Attaccare invece di difendersi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7R/2p2pk1/p3rNb1/2p1P3/5q2/1P1p4/P2B1PP1/6K1 w - -&quot;,&quot;linea&quot;:[&quot;h8g8&quot;,&quot;g7h6&quot;,&quot;d2f4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere ha preso la donna e dato matto con la stessa mossa.&quot;,&quot;id&quot;:&quot;sc3-58&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna bianca non c’è più e quella nera attacca l’alfiere in d2. Il Bianco non si difende e dà scacco. Il re nero può andare solo in h6 e l’alfiere cattura la donna dando matto. L’alfiere in f4 dà scacco. Il re in h6 non ha case, perché g5 è controllata dall’alfiere in f4, h5 e h7 sono controllate dal cavallo in f6, g7 è controllata dalla torre in g8, mentre g6 è occupata da un suo pezzo.",
      "t": "Tocca al Bianco. La donna nera sembra dominare la scacchiera. Dai matto in due mosse.",
      "tag": "Lichess 3Bz6d"
     },
     {
      "l": 3,
      "s": "1. Th6+ Rg8 2. Dh7#",
      "tito": "7. Torre e donna",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r1k/2Q5/6R1/p2p3n/P3pP1q/4P2P/7K/8 w - -&quot;,&quot;linea&quot;:[&quot;g6h6&quot;,&quot;h8g8&quot;,&quot;c7h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre in h6 protegge la donna.&quot;,&quot;id&quot;:&quot;sc3-59&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre dà scacco in h6 e il re deve andare in g8. La donna in h7 dà scacco da vicino, protetta dalla torre in h6. Il re in g8 non ha case, perché f7, g7 e h8 sono controllate dalla donna in h7, mentre f8 è occupata da un suo pezzo.",
      "t": "Tocca al Bianco. Dai matto in due mosse.",
      "tag": "Lichess xMVK9"
     },
     {
      "l": 3,
      "s": "1. Cc6+ Ra8 2. Dc8#",
      "tito": "8. Un salto per cominciare",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k6/p2Qb3/1p2P3/8/3N4/2P1K3/q4rP1/8 w - -&quot;,&quot;linea&quot;:[&quot;d4c6&quot;,&quot;b8a8&quot;,&quot;d7c8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo controllava b8 e la donna ha chiuso l’ottava traversa.&quot;,&quot;id&quot;:&quot;sc3-60&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo dà scacco in c6 e controlla b8. Al re resta solo a8. La donna in c8 dà scacco. Il re in a8 non ha case, perché b7 e b8 sono controllate dalla donna in c8, mentre a7 è occupata da un suo pezzo.",
      "t": "Tocca al Bianco. Dai matto in due mosse. Comincia dal pezzo che salta.",
      "tag": "Lichess 6TxSP"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: matti senza la donna",
  "gruppi": [
   {
    "istr": "Venti problemi dal database aperto di Lichess, dal più facile al più impegnativo. Chi dà matto usa torri, alfieri e cavalli, mai la donna. In alcuni il matto è in una mossa, in altri in due.",
    "es": [
     {
      "l": 2,
      "s": "In ogni posizione conviene prima contare le case libere intorno al re avversario, poi cercare lo scacco che le toglie tutte.",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/pR5p/6nk/8/2P5/5p2/P4P1P/3rRKr1 w - -&quot;,&quot;prima&quot;:&quot;f1g1&quot;,&quot;linea&quot;:[&quot;d1e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre in e1 dà scacco. Il re in g1 non ha case, perché f1 e h1 sono controllate dalla torre in e1, g2 è controllata dal pedone in f3, mentre f2 e h2 sono occupate dai suoi pezzi.&quot;,&quot;id&quot;:&quot;li-mh7mt&quot;,&quot;tit&quot;:&quot;Lichess mh7mt · difficoltà 399&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p6p/5pp1/4p3/3pP3/kP1n1P2/P2N2PP/1K6 b - -&quot;,&quot;prima&quot;:&quot;d3b4&quot;,&quot;linea&quot;:[&quot;d2c4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in c4 dà scacco. Il re in a3 non ha case, perché a2 è controllata dal re in b1, b2 è controllata dal cavallo in c4, b3 è controllata dal pedone in a2, a4 è controllata dal pedone in b3, mentre b4 è occupata da un suo pezzo.&quot;,&quot;id&quot;:&quot;li-iwLVC&quot;,&quot;tit&quot;:&quot;Lichess iwLVC · difficoltà 400&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/7p/p3p3/2bb4/2N3p1/P2B1p2/2P3PP/1R5K w - -&quot;,&quot;prima&quot;:&quot;g2f3&quot;,&quot;linea&quot;:[&quot;d5f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere in f3 dà scacco. Il re in h1 non ha case, perché g1 è controllata dall’alfiere in c5, g2 è controllata dall’alfiere in f3, mentre h2 è occupata da un suo pezzo.&quot;,&quot;id&quot;:&quot;li-kM6EB&quot;,&quot;tit&quot;:&quot;Lichess kM6EB · difficoltà 484&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/p1p2pp1/7p/1ppPr3/2P5/P7/1B2nPPq/1R1Q1R1K w - -&quot;,&quot;prima&quot;:&quot;h1h2&quot;,&quot;linea&quot;:[&quot;e5h5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre in h5 dà scacco. Il re in h2 non ha case, perché g1 e g3 sono controllate dal cavallo in e2, h1 e h3 sono controllate dalla torre in h5, mentre g2 è occupata da un suo pezzo.&quot;,&quot;id&quot;:&quot;li-9LrvX&quot;,&quot;tit&quot;:&quot;Lichess 9LrvX · difficoltà 525&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/2k5/2pN1n2/2K5/1P1P4/8/8 w - -&quot;,&quot;prima&quot;:&quot;d5c3&quot;,&quot;linea&quot;:[&quot;f5e3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo in e3 dà scacco. Il re in c4 non ha case, perché b4 e d4 sono controllate dal pedone in c5, b5 e c5 sono controllate dal re in c6, d5 è controllata dal cavallo in e3, mentre b3, c3 e d3 sono occupate dai suoi pezzi.&quot;,&quot;id&quot;:&quot;li-i6yQf&quot;,&quot;tit&quot;:&quot;Lichess i6yQf · difficoltà 594&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r2/6k1/3p4/3R2p1/1pB1PbP1/pP1K1P2/P1P4r/5R2 w - -&quot;,&quot;prima&quot;:&quot;d5b5&quot;,&quot;linea&quot;:[&quot;h2d2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre in d2 dà scacco da vicino, protetta dall’alfiere in f4. Il re in d3 non ha case, perché e2 e d4 sono controllate dalla torre in d2, c3 è controllata dal pedone in b4, e3 è controllata dall’alfiere in f4, mentre c2, c4 ed e4 sono occupate dai suoi pezzi.&quot;,&quot;id&quot;:&quot;li-p0XUn&quot;,&quot;tit&quot;:&quot;Lichess p0XUn · difficoltà 627&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3N2k1/ppp4p/6p1/6P1/4b2P/2Pp4/PP3r2/1K2R3 w - -&quot;,&quot;prima&quot;:&quot;e1e4&quot;,&quot;linea&quot;:[&quot;f2f1&quot;,&quot;e4e1&quot;,&quot;f1e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre in e1 dà scacco. Il re in b1 non ha case, perché a1 e c1 sono controllate dalla torre in e1, c2 è controllata dal pedone in d3, mentre a2 e b2 sono occupate dai suoi pezzi.&quot;,&quot;id&quot;:&quot;li-LC3pk&quot;,&quot;tit&quot;:&quot;Lichess LC3pk · difficoltà 648&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7k/1b5p/3K2p1/p4PB1/n6r/8/B2Nr3/8 b - -&quot;,&quot;prima&quot;:&quot;h4h5&quot;,&quot;linea&quot;:[&quot;g5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere in f6 dà scacco. Il re in h8 non ha case, perché g7 è controllata dall’alfiere in f6, g8 è controllata dall’alfiere in a2, mentre h7 è occupata da un suo pezzo.&quot;,&quot;id&quot;:&quot;li-UW6kd&quot;,&quot;tit&quot;:&quot;Lichess UW6kd · difficoltà 650&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/6k1/2B3pp/4Bp2/3K1P1P/8/2r5 b - -&quot;,&quot;prima&quot;:&quot;g6h6&quot;,&quot;linea&quot;:[&quot;c5f8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere in f8 dà scacco. Il re in h6 non ha case, perché g6 e h7 sono controllate dall’alfiere in e4, g7 è controllata dall’alfiere in f8, mentre g5 e h5 sono occupate dai suoi pezzi.&quot;,&quot;id&quot;:&quot;li-sxBAu&quot;,&quot;tit&quot;:&quot;Lichess sxBAu · difficoltà 670&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7k/7p/1r4p1/2nB4/1p6/p5B1/Pb3PPP/2R3K1 b - -&quot;,&quot;prima&quot;:&quot;b2c1&quot;,&quot;linea&quot;:[&quot;g3e5&quot;,&quot;b6f6&quot;,&quot;e5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere in f6 dà scacco. Il re in h8 non ha case, perché g7 è controllata dall’alfiere in f6, g8 è controllata dall’alfiere in d5, mentre h7 è occupata da un suo pezzo.&quot;,&quot;id&quot;:&quot;li-dHMfp&quot;,&quot;tit&quot;:&quot;Lichess dHMfp · difficoltà 697&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/pR6/3R4/P2Pp1k1/4Pn2/1P3P2/5K1r w - -&quot;,&quot;prima&quot;:&quot;f1e2&quot;,&quot;linea&quot;:[&quot;h1e1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre in e1 dà scacco da vicino, protetta dal cavallo in f3. Il re in e2 non ha case, perché d1 e f1 sono controllate dalla torre in e1, d2 è controllata dal cavallo in f3, d3 e f3 sono controllate dal pedone in e4, mentre f2 ed e3 sono occupate dai suoi pezzi.&quot;,&quot;id&quot;:&quot;li-TXDAl&quot;,&quot;tit&quot;:&quot;Lichess TXDAl · difficoltà 744&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6k1/1p6/6b1/2bP2PR/6PK/7P/8 w - -&quot;,&quot;prima&quot;:&quot;h4h5&quot;,&quot;linea&quot;:[&quot;c4f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere in f1 dà scacco. Il re in h3 non ha case, perché g2 è controllata dall’alfiere in f1, h4 è controllata dall’alfiere in g5, mentre h2, g3 e g4 sono occupate dai suoi pezzi.&quot;,&quot;id&quot;:&quot;li-uh56A&quot;,&quot;tit&quot;:&quot;Lichess uh56A · difficoltà 765&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3R4/pp2n3/3N2kp/8/2P2p2/1P2b3/P3B2P/1b5K w - -&quot;,&quot;prima&quot;:&quot;d6b7&quot;,&quot;linea&quot;:[&quot;b1e4&quot;,&quot;e2f3&quot;,&quot;e4f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere in f3 dà scacco. Il re in h1 non ha case, perché g1 è controllata dall’alfiere in e3, g2 è controllata dall’alfiere in f3, mentre h2 è occupata da un suo pezzo.&quot;,&quot;id&quot;:&quot;li-9KNKD&quot;,&quot;tit&quot;:&quot;Lichess 9KNKD · difficoltà 827&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/pppb2pp/2p5/2P2p2/5Pn1/3B1KB1/PPPN2PP/R7 w - -&quot;,&quot;prima&quot;:&quot;h2h3&quot;,&quot;linea&quot;:[&quot;e8e3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre in e3 dà scacco da vicino, protetta dal cavallo in g4. Il re in f3 non ha case, perché e2 ed e4 sono controllate dalla torre in e3, f2 è controllata dal cavallo in g4, g4 è controllata dal pedone in f5, mentre g2, g3 e f4 sono occupate dai suoi pezzi.&quot;,&quot;id&quot;:&quot;li-WnCJs&quot;,&quot;tit&quot;:&quot;Lichess WnCJs · difficoltà 880&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/P7/1R4kp/1P6/2r2pp1/7r/3R2K1 b - -&quot;,&quot;prima&quot;:&quot;g5g4&quot;,&quot;linea&quot;:[&quot;d1d4&quot;,&quot;g4h3&quot;,&quot;b5h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre in h5 dà scacco. Il re in h3 non ha case, perché g2 è controllata dal re in g1, g4 è controllata dalla torre in d4, h4 è controllata dalla torre in h5, mentre h2 e g3 sono occupate dai suoi pezzi.&quot;,&quot;id&quot;:&quot;li-hMxTl&quot;,&quot;tit&quot;:&quot;Lichess hMxTl · difficoltà 929&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5b1k/7p/p4B2/1pn1p3/3pB3/3P2P1/1P5P/6K1 b - -&quot;,&quot;prima&quot;:&quot;h8g8&quot;,&quot;linea&quot;:[&quot;e4d5&quot;,&quot;c5e6&quot;,&quot;d5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere in e6 dà scacco. Il re in g8 non ha case, perché f7 è controllata dall’alfiere in e6, g7 e h8 sono controllate dall’alfiere in f6, mentre h7 e f8 sono occupate dai suoi pezzi.&quot;,&quot;id&quot;:&quot;li-JidEi&quot;,&quot;tit&quot;:&quot;Lichess JidEi · difficoltà 935&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/R4p1p/6k1/1p4pN/1P4P1/P6P/r7/4n1K1 b - -&quot;,&quot;prima&quot;:&quot;e1c2&quot;,&quot;linea&quot;:[&quot;a7a6&quot;,&quot;f7f6&quot;,&quot;a6f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre in f6 dà scacco da vicino, protetta dal cavallo in h5. Il re in g6 non ha case, perché f5, h6 e f7 sono controllate dalla torre in f6, h5 è controllata dal pedone in g4, g7 è controllata dal cavallo in h5, mentre g5 e h7 sono occupate dai suoi pezzi.&quot;,&quot;id&quot;:&quot;li-PLq62&quot;,&quot;tit&quot;:&quot;Lichess PLq62 · difficoltà 1049&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6p1/7p/2Nn4/3n1kPP/5P2/5K2/8 b - -&quot;,&quot;prima&quot;:&quot;d5c3&quot;,&quot;linea&quot;:[&quot;c5d3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in d3 dà scacco. Il re in f4 non ha case, perché e3, f3 e g3 sono controllate dal re in f2, e4 e g4 sono controllate dal pedone in f3, e5 è controllata dal cavallo in d3, f5 è controllata dal pedone in g4, g5 è controllata dal pedone in h4.&quot;,&quot;id&quot;:&quot;li-C0gV1&quot;,&quot;tit&quot;:&quot;Lichess C0gV1 · difficoltà 1063&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3Rr2p/2P3pk/8/5n1P/6PK/5r2/2R5 w - -&quot;,&quot;prima&quot;:&quot;g3f4&quot;,&quot;linea&quot;:[&quot;e7e3&quot;,&quot;h3g4&quot;,&quot;f2g2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La torre in g2 dà scacco. Il re in g4 non ha case, perché f3 e h3 sono controllate dalla torre in e3, g3 e g5 sono controllate dalla torre in g2, f5 e h5 sono controllate dal pedone in g6, mentre f4 e h4 sono occupate dai suoi pezzi.&quot;,&quot;id&quot;:&quot;li-s7fWr&quot;,&quot;tit&quot;:&quot;Lichess s7fWr · difficoltà 1103&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r7/p4Rk1/1p1Nn1p1/2pN3p/2P5/1P4PP/q7/6K1 b - -&quot;,&quot;prima&quot;:&quot;g7g8&quot;,&quot;linea&quot;:[&quot;d5f6&quot;,&quot;g8h8&quot;,&quot;f7h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre in h7 dà scacco da vicino, protetta dal cavallo in f6. Il re in h8 non ha case, perché g7 è controllata dalla torre in h7, g8 è controllata dal cavallo in f6.&quot;,&quot;id&quot;:&quot;li-Y3GSc&quot;,&quot;tit&quot;:&quot;Lichess Y3GSc · difficoltà 1207&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Guarda quali case restano al re avversario e quale pezzo può toglierle.&quot;},&quot;id&quot;:&quot;sc3-61&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
