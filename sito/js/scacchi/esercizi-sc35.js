/* SCACCHI, CAPITOLO 35 — testi originali. File generato da SCACCHI/generatori/cap35.py: non modificare a mano. */
LIBRO.capitoli.sc35.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "50.&nbsp;Txc6+ Rxc6 51.&nbsp;g6 a4 52.&nbsp;g7",
     "tito": "Cambiare e correre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2k5/2P1r3/p5Pp/8/6K1/2R3P1/8 b - -&quot;,&quot;prima&quot;:&quot;e6c6&quot;,&quot;linea&quot;:[&quot;c2c6&quot;,&quot;c7c6&quot;,&quot;g5g6&quot;,&quot;a5a4&quot;,&quot;g6g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc35-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo il cambio il re nero è in c6 e il pedone avanza in g6. Il suo quadrato va da g6 a e8, quindi il re resta fuori. Il pedone in a5 è troppo indietro per vincere la corsa.",
     "t": "Le torri sono di fronte. Vinci passando al finale di pedoni.",
     "tag": "Lichess fXv5h"
    },
    {
     "l": 2,
     "s": "43.&nbsp;Txf6+ Rxf6 44.&nbsp;Rf4 Re6 45.&nbsp;Rg5",
     "tito": "Un cambio e poi il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5r2/4k1R1/3p3p/3Pp2P/4P1K1/8/8 b - -&quot;,&quot;prima&quot;:&quot;f7f6&quot;,&quot;linea&quot;:[&quot;g6f6&quot;,&quot;e6f6&quot;,&quot;g3f4&quot;,&quot;f6e6&quot;,&quot;f4g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc35-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo il cambio il re bianco passa da f4 e g5. In g5 attacca il pedone h, che nessuno può difendere.",
     "t": "Il Bianco cambia le torri e poi entra con il re. Trova le sue mosse.",
     "tag": "Lichess eM0NQ"
    },
    {
     "l": 2,
     "s": "1…&nbsp;Re6",
     "tito": "Meglio non cambiare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/8/3k4/8/4P3/4K3/8/8 w - -&quot;,&quot;prima&quot;:&quot;e3d4&quot;,&quot;sol&quot;:[&quot;d6e6&quot;],&quot;no&quot;:{&quot;d6c6&quot;:&quot;Il re bianco va in e5 e scorta il pedone.&quot;,&quot;d6d7&quot;:&quot;Il re bianco va in d5 e conquista l’opposizione.&quot;,&quot;d6e7&quot;:&quot;Il re bianco va in e5 e conquista l’opposizione.&quot;,&quot;d6c7&quot;:&quot;Il re si allontana dal pedone, che viene scortato in fondo.&quot;},&quot;si&quot;:&quot;Un pedone in più non basta, perché il re nero resta davanti al pedone.&quot;,&quot;altro&quot;:&quot;Il re bianco vuole andare in e5. Come lo si ferma?&quot;,&quot;id&quot;:&quot;sc35-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha cambiato le torri con un pedone in più, ma il pedone è in e4 e il suo re è accanto, non davanti. In e6 il re nero si oppone al passaggio, e la patta è quella del capitolo 7.",
     "t": "Il Bianco aveva un pedone in più e ha cambiato le torri in d6. Dimostra che era meglio tenerle. Tocca al Nero, e una sola mossa salva la partita."
    },
    {
     "l": 2,
     "s": "61.&nbsp;Txe2+ Rxe2 62.&nbsp;e7 g2 63.&nbsp;e8=D+",
     "tito": "Tutto calcolato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3KP3/4R3/8/6p1/4r1k1/8 b - -&quot;,&quot;prima&quot;:&quot;g2f2&quot;,&quot;linea&quot;:[&quot;e5e2&quot;,&quot;f2e2&quot;,&quot;e6e7&quot;,&quot;g3g2&quot;,&quot;e7e8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc35-4&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cambio attira il re nero in e2, sulla colonna del pedone. Il Bianco si promuove in e8 con scacco, e il pedone nero in g2 resta fermo a un passo dalla meta.",
     "t": "Il pedone nero è già in g3. Trova il cambio e la corsa giusta.",
     "tag": "Lichess nbxGV"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Chi ha un pedone in più deve sempre cambiare gli ultimi pezzi.&quot;,0,&quot;Prima deve controllare se il finale di pedoni è vinto.&quot;],[&quot;Dopo il cambio delle torri conta anche dove finisce il re che ricattura.&quot;,1,&quot;La ricattura può portarlo dentro o fuori dal quadrato.&quot;],[&quot;I pedoni in b4 e in c6 sono uniti.&quot;,1,&quot;Contano le colonne, e la b e la c sono vicine.&quot;],[&quot;I pedoni in f3 e in f5 sono separati.&quot;,0,&quot;Sono sulla stessa colonna, quindi doppiati.&quot;]],&quot;id&quot;:&quot;sc35-5&quot;}\"></div>",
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
     "s": "2.&nbsp;f6",
     "tito": "Catturare o no?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/5P2/4Pk2/8/8/7K b - -&quot;,&quot;prima&quot;:&quot;f4e4&quot;,&quot;sol&quot;:[&quot;f5f6&quot;],&quot;si&quot;:&quot;Il re nero è in ritardo di un passo e il pedone f si promuove.&quot;,&quot;altro&quot;:&quot;Disegna il quadrato del pedone f dopo la spinta. Il re nero può entrarvi?&quot;,&quot;id&quot;:&quot;sc35-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la cattura in e4 il re nero è fuori dal quadrato del pedone f, che corre da f5 a f8.",
     "t": "Il re nero ha catturato il pedone in e4. Dimostra che era un errore."
    },
    {
     "l": 1,
     "s": "1.&nbsp;a8=D+ Rxa8 2.&nbsp;Rc6 Rb8 3.&nbsp;b7 Ra7 4.&nbsp;Rc7 Ra6 5.&nbsp;b8=D",
     "tito": "Regala un pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;8/Pk6/1P1K4/8/8/8/8/8 w - -&quot;,&quot;mosse&quot;:[&quot;a7a8q&quot;,&quot;b7a8&quot;,&quot;d6c6&quot;,&quot;a8b8&quot;,&quot;b6b7&quot;,&quot;b8a7&quot;,&quot;c6c7&quot;,&quot;a7a6&quot;,&quot;b7b8q&quot;],&quot;note&quot;:{&quot;3&quot;:&quot;In c7 sarebbe stallo. In c6 il re nero ha ancora la casa b8.&quot;},&quot;si&quot;:&quot;Un pedone è bastato.&quot;,&quot;id&quot;:&quot;sc35-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone a si sacrifica e attira il re nell’angolo. Il re bianco va in c6 e non in c7, dove darebbe stallo. Poi il pedone b arriva in settima senza scacco.",
     "t": "Gioca le mosse scritte e osserva dove va il re bianco."
    },
    {
     "l": 2,
     "s": "a6, c6, c7, c8",
     "tito": "Le case proibite",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;k7/P7/1P6/8/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;a6&quot;,&quot;c6&quot;,&quot;c7&quot;,&quot;c8&quot;],&quot;si&quot;:&quot;Sono le case da cui si controlla b7.&quot;,&quot;aiuto&quot;:&quot;Qual è l’unica casa in cui il re nero può andare?&quot;,&quot;id&quot;:&quot;sc35-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero può muoversi soltanto in b7, perché b8 è controllata dal pedone a e il pedone in a7 è protetto. Se il re bianco controlla b7, non resta nessuna mossa e non c’è scacco.",
     "t": "Il re bianco non è disegnato. Tocca tutte le case in cui il suo arrivo darebbe stallo."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Il pedone arretrato di una coppia di pedoni uniti può essere protetto anche solo dalla corsa del compagno.&quot;,1,&quot;Chi lo cattura esce dal quadrato dell’altro.&quot;],[&quot;Due pedoni uniti e sfalsati, ben protetti fra loro, devono correre subito, senza aspettare il re.&quot;,0,&quot;Da soli non passano, e una spinta affrettata li perde.&quot;],[&quot;Sulle colonne a e b il pericolo principale è l’opposizione.&quot;,0,&quot;Il pericolo è lo stallo nell’angolo.&quot;],[&quot;Restituire un pedone può essere il modo più semplice per vincere.&quot;,1,&quot;Si arriva a un finale già conosciuto.&quot;]],&quot;id&quot;:&quot;sc35-9&quot;}\"></div>",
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
     "s": "b4",
     "tito": "Fai la somma",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;8/4k3/8/8/6P1/8/8/7K w - -&quot;,&quot;pezzo&quot;:&quot;wP&quot;,&quot;sol&quot;:[&quot;b4&quot;],&quot;no&quot;:{&quot;c4&quot;:&quot;I passi sono quattro e la somma è 8. Non basta.&quot;,&quot;d4&quot;:&quot;I passi sono tre e la somma è 7. Non basta.&quot;,&quot;e4&quot;:&quot;I passi sono due e la somma è 6. Non basta.&quot;,&quot;f4&quot;:&quot;Così i pedoni sono uniti, non separati, e il re è troppo lontano per scortarli.&quot;,&quot;a4&quot;:&quot;La somma è 10 e basterebbe, ma si può mettere il pedone una colonna più vicino.&quot;,&quot;h4&quot;:&quot;Così i pedoni sono uniti, non separati, e il re è troppo lontano per scortarli.&quot;},&quot;si&quot;:&quot;Cinque passi più la quarta traversa fanno 9.&quot;,&quot;altro&quot;:&quot;Il pedone va sulla quarta traversa. Poi conta i passi fra le colonne e aggiungi 4.&quot;,&quot;dopo&quot;:{&quot;g&quot;:[&quot;b8&quot;,&quot;g8&quot;],&quot;fr&quot;:[[&quot;b4&quot;,&quot;b8&quot;],[&quot;g4&quot;,&quot;g8&quot;]]},&quot;id&quot;:&quot;sc35-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Da b a g i passi sono cinque, e con la quarta traversa la somma è 9. Con il pedone in c4 i passi sono quattro e la somma si ferma a 8.",
     "t": "Il re bianco è lontano e il pedone in g4 ha bisogno di un compagno sulla stessa traversa. Mettilo il più vicino possibile, ma in modo che i due arrivino in fondo da soli."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Rd5",
     "tito": "Salva la partita",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/4k3/2P5/5P2/8/8/K7 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e6d5&quot;],&quot;si&quot;:&quot;Il re cattura un pedone e fa in tempo a tornare sull’altro.&quot;,&quot;no&quot;:{&quot;e6f5&quot;:&quot;Dopo 2. c6 il re è troppo lontano dal pedone c.&quot;},&quot;altro&quot;:&quot;Quale pedone può essere catturato restando nel quadrato dell’altro?&quot;,&quot;id&quot;:&quot;sc35-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Da d5 il re attacca il pedone in c5 e resta vicino all’altro. Dopo 2. f5 Rxc5 3. f6 Rd6 il re è nel quadrato del pedone f. Con ogni altra mossa uno dei due passa.",
     "t": "Tocca al Nero. Una sola casa permette di fermare i due pedoni."
    },
    {
     "l": 2,
     "s": "1.&nbsp;b7",
     "tito": "Quale spingere?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/3k4/1P1P4/8/8/8/8/6K1 w - -&quot;,&quot;sol&quot;:[&quot;b6b7&quot;],&quot;no&quot;:{&quot;g1f2&quot;:&quot;Il Nero cattura in d6 e poi ferma anche il pedone b.&quot;},&quot;si&quot;:&quot;Il pedone b è imprendibile, perché l’altro controlla c7.&quot;,&quot;altro&quot;:&quot;Il pedone d è bloccato dal re. E l’altro?&quot;,&quot;id&quot;:&quot;sc35-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re blocca il pedone d, quindi si spinge il pedone b. In c7 il re nero non può andare, perché la casa è controllata dal pedone in d6. Se gioca 1… Rc6 il Bianco si promuove in b8, e dopo 1… Rxd6 succede lo stesso.",
     "t": "Il re nero sta davanti al pedone d. Vinci senza usare il tuo re."
    },
    {
     "l": 3,
     "s": "1…&nbsp;Rd6",
     "tito": "Due pedoni in meno",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/2k5/8/3P4/8/1P6/6K1/8 b - -&quot;,&quot;sol&quot;:[&quot;c7d6&quot;],&quot;no&quot;:{&quot;c7b6&quot;:&quot;Il re va verso il pedone b, ma quello in d5 resta vivo e il Bianco vince.&quot;,&quot;c7d7&quot;:&quot;Il re si mette davanti al pedone, ma non lo attacca. Il re bianco fa in tempo ad arrivare.&quot;},&quot;si&quot;:&quot;Il pedone d cade e il re torna in tempo sul pedone b.&quot;,&quot;altro&quot;:&quot;Quale pedone è senza difesa? Attaccalo subito.&quot;,&quot;id&quot;:&quot;sc35-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re attacca subito il pedone in d5, che non ha difensori, e poi raggiunge il pedone b. Il Bianco arriva a proteggerlo, ma non riesce a portare il re davanti al pedone. Con ogni altra mossa il re bianco si avvicina in tempo e vince.",
     "t": "Tocca al Nero, che ha due pedoni in meno. Una sola mossa di re porta alla patta. Trovala."
    },
    {
     "l": 2,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Se il re attacca uno dei due pedoni, di solito si spinge l’altro.&quot;,1,&quot;Chi cattura esce dal quadrato del pedone che corre.&quot;],[&quot;Due pedoni neri in c3 e in g3 hanno somma 10.&quot;,1,&quot;Per il Nero la traversa 3 è la sesta. Quattro più sei fa 10.&quot;],[&quot;Se la somma è 7 la partita è sempre patta.&quot;,0,&quot;Dipende dai re. Con l’aiuto del proprio re di solito si vince.&quot;],[&quot;Due pedoni separati vincono contro il re da qualunque posizione.&quot;,0,&quot;Abbiamo visto un caso in cui il re ne cattura uno e ferma l’altro.&quot;]],&quot;id&quot;:&quot;sc35-14&quot;}\"></div>",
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
     "l": 2,
     "s": "1.&nbsp;Rb2 Rd3 2.&nbsp;Rc1",
     "tito": "La stessa difesa, dall’altra parte",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/8/p3k3/8/K1p5/8 w - -&quot;,&quot;linea&quot;:[&quot;a2b2&quot;,&quot;e4d3&quot;,&quot;b2c1&quot;],&quot;si&quot;:&quot;Il re nero deve allontanarsi e il pedone in c2 cade.&quot;,&quot;id&quot;:&quot;sc35-15&quot;}\"></div>",
     "nr": 1,
     "sv": "È la posizione del paragrafo con i colori invertiti. Il re ferma il pedone c, poi entra in c1, la casa di promozione. Se il Nero gioca Rc3 o a3 è stallo.",
     "t": "Tocca al Bianco, che ha due pedoni in meno. Trova le due mosse che salvano la partita."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Rd5 Rxd7 2.&nbsp;f6",
     "tito": "Il pedone da lasciare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3k4/3P4/2K5/5P2/8/8/8/8 w - -&quot;,&quot;linea&quot;:[&quot;c6d5&quot;,&quot;d8d7&quot;,&quot;f5f6&quot;],&quot;no&quot;:{&quot;f5f6&quot;:&quot;Il re nero non ha più mosse. È stallo.&quot;,&quot;c6d6&quot;:&quot;Il re nero non ha più mosse. È stallo.&quot;},&quot;si&quot;:&quot;Dopo la cattura in d7 il re bianco scorta il pedone f da e5 o da e6.&quot;,&quot;id&quot;:&quot;sc35-16&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta immediata in f6 e la mossa Rd6 danno stallo. Il Bianco abbandona il pedone d, che ha già fatto il suo lavoro, e il re si avvicina all’altro. Dopo f6 il finale di re e pedone è vinto.",
     "t": "Il re nero è davanti al pedone d. Vinci evitando lo stallo."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Rf8",
     "tito": "Tieni chiusa la porta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;7K/5k2/5P1P/8/8/8/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f7f8&quot;],&quot;no&quot;:{&quot;f7f6&quot;:&quot;Dopo 2. Rg8 il re bianco è libero e il pedone h passa.&quot;},&quot;si&quot;:&quot;Il Bianco può solo spingere un pedone, e in nessun caso vince.&quot;,&quot;altro&quot;:&quot;Da quale casa il re nero controlla sia g7 sia g8?&quot;,&quot;id&quot;:&quot;sc35-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re deve controllare g8 e g7. Se cattura in f6, il re bianco esce in g8 e il pedone h si promuove.",
     "t": "Tocca al Nero. Il re bianco vuole uscire dall’angolo."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un re chiuso nell’angolo dai propri pedoni può costare la vittoria.&quot;,1,&quot;Senza il re i pedoni non avanzano e si rischia lo stallo.&quot;],[&quot;Con i pedoni in d7 e in b5 la difesa che va nella casa di promozione pareggia.&quot;,0,&quot;Il Bianco lascia il pedone d e vince con quello b.&quot;],[&quot;Con i pedoni in c7 e in a5 il Bianco non vince perché gli resterebbe un pedone di torre.&quot;,1,&quot;Il re nero raggiunge l’angolo.&quot;],[&quot;Se il re avversario non ha mosse legali e non è sotto scacco, si vince.&quot;,0,&quot;È stallo, quindi patta.&quot;]],&quot;id&quot;:&quot;sc35-18&quot;}\"></div>",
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
     "s": "1.&nbsp;f4",
     "tito": "Niente stallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5k2/5P2/6K1/8/8/5P2/8/8 w - -&quot;,&quot;sol&quot;:[&quot;f3f4&quot;],&quot;no&quot;:{&quot;g6f6&quot;:&quot;Il re nero non ha mosse e non è sotto scacco. È stallo.&quot;,&quot;g6h7&quot;:&quot;Il re abbandona il pedone, che viene catturato. Così è patta.&quot;,&quot;g6f5&quot;:&quot;Si può ancora vincere, ma il Nero cattura il pedone in f7. C’è una mossa che lo conserva.&quot;,&quot;g6g5&quot;:&quot;Si può ancora vincere, ma il Nero cattura il pedone in f7. C’è una mossa che lo conserva.&quot;,&quot;g6h5&quot;:&quot;Si può ancora vincere, ma il Nero cattura il pedone in f7. C’è una mossa che lo conserva.&quot;,&quot;g6h6&quot;:&quot;Si può ancora vincere, ma il Nero cattura il pedone in f7. C’è una mossa che lo conserva.&quot;},&quot;si&quot;:&quot;È una mossa di riserva. Il re nero deve lasciare f8 e il pedone f7 passa.&quot;,&quot;altro&quot;:&quot;Il re non deve muoversi. Chi altro può farlo?&quot;,&quot;id&quot;:&quot;sc35-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Con Rf6 sarebbe stallo. La spinta del pedone arretrato passa il turno al Nero, che deve lasciare f8 e permettere al re bianco di sostenere la promozione. Se il re bianco si allontana, il Nero cattura in f7 e il Bianco deve ricominciare con un pedone solo.",
     "t": "Il re nero blocca il pedone in f7. Trova la mossa che gli passa il turno senza dare stallo e senza perdere il pedone."
    },
    {
     "l": 1,
     "s": "d3, d4 e d5",
     "tito": "Quanti tempi?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4k3/8/3PK3/8/8/8/3P4/8 w - -&quot;,&quot;sol&quot;:[&quot;d3&quot;,&quot;d4&quot;,&quot;d5&quot;],&quot;si&quot;:&quot;Tre tempi di riserva. Con il passo doppio iniziale diventano due, quindi si può scegliere se farne un numero pari o dispari.&quot;,&quot;aiuto&quot;:&quot;Conta le case libere fra i due pedoni.&quot;,&quot;id&quot;:&quot;sc35-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d2 può fare tre passi da una casa, in d3, in d4 e in d5. Poi si ferma dietro al compagno in d6. Sono tre mosse di riserva.",
     "t": "Il pedone in d6 resta fermo. Tocca tutte le case su cui il pedone in d2 può ancora fermarsi, avanzando di un passo alla volta. Sono le sue mosse di riserva."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Rc8 (anche 1…&nbsp;Rc7 e 1…&nbsp;Rd8)",
     "tito": "Due pedoni di torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/3k4/8/PK6/P7/8/8/8 b - -&quot;,&quot;sol&quot;:[&quot;d7c8&quot;,&quot;d7c7&quot;,&quot;d7d8&quot;],&quot;no&quot;:{&quot;d7d6&quot;:&quot;Il re bianco va in b6 e chiude la strada verso l’angolo.&quot;,&quot;d7e7&quot;:&quot;Il re va dalla parte sbagliata e il pedone a corre.&quot;,&quot;d7e8&quot;:&quot;Il re va dalla parte sbagliata e il pedone a corre.&quot;,&quot;d7e6&quot;:&quot;Il re va dalla parte sbagliata e il pedone a corre.&quot;},&quot;si&quot;:&quot;Il re raggiunge l’angolo in tempo. Le mosse di riserva non servono, perché da lì nessuno lo può scacciare.&quot;,&quot;altro&quot;:&quot;Ripensa al pedone di torre del capitolo 7. Verso quale angolo deve correre il re?&quot;,&quot;id&quot;:&quot;sc35-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero arriva davanti ai pedoni, in b8 o in a8, e non può più essere scacciato. I pedoni doppiati di torre non bastano, e se il Bianco insiste ottiene uno stallo.",
     "t": "Il Bianco ha due pedoni in più, ma sono tutti e due sulla colonna a. Fai una mossa che salva la partita."
    },
    {
     "l": 3,
     "s": "1.&nbsp;Rd2 Rf7 2.&nbsp;Re3 Rg6 3.&nbsp;Rf4",
     "tito": "Appena in tempo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4k3/8/8/6P1/6P1/8/8/2K5 w - -&quot;,&quot;linea&quot;:[&quot;c1d2&quot;,&quot;e8f7&quot;,&quot;d2e3&quot;,&quot;f7g6&quot;,&quot;e3f4&quot;],&quot;no&quot;:{&quot;g5g6&quot;:&quot;Senza il re vicino il pedone avanzato è perduto.&quot;},&quot;si&quot;:&quot;Il re è arrivato a proteggere il pedone in g5.&quot;,&quot;id&quot;:&quot;sc35-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in g5 verrà attaccato da g6. Il re bianco deve arrivare in f4 proprio in quel momento, e l’unica strada è la diagonale c1, d2, e3, f4. Poi i pedoni doppiati vincono grazie ai tempi di riserva.",
     "t": "I pedoni sono in pericolo e il re è lontano. A ogni mossa c’è una sola casa giusta."
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "1…&nbsp;Rc7",
     "tito": "Perdere bene il pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/2k5/3pK3/3P4/8/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c6c7&quot;],&quot;no&quot;:{&quot;c6d7&quot;:&quot;Dopo la cattura in d5 l’opposizione è del Bianco.&quot;},&quot;si&quot;:&quot;Dopo 2. Rxd5 Rd7 la posizione è patta.&quot;,&quot;altro&quot;:&quot;Dove deve arrivare il re subito dopo la cattura?&quot;,&quot;id&quot;:&quot;sc35-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in d5 non si può più difendere. Da c7 il re risponderà alla cattura con Rd7, prendendo l’opposizione. Con Rd7 subito toccherebbe poi al Nero.",
     "t": "Tocca al Nero. Il pedone è perduto, la partita no."
    },
    {
     "l": 2,
     "s": "e4",
     "tito": "La casa del re nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/5pK1/5P2/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;e4&quot;],&quot;si&quot;:&quot;Con i re in g5 e in e4 chi deve muovere perde il pedone.&quot;,&quot;aiuto&quot;:&quot;Il re nero deve attaccare f4 e difendere f5 nello stesso tempo, senza stare accanto al re bianco.&quot;,&quot;id&quot;:&quot;sc35-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il re bianco in g5 e quello nero in e4 ciascuno attacca il pedone avversario e protegge il proprio. Chi muove deve lasciare uno dei due compiti.",
     "t": "Tocca la casa in cui deve trovarsi il re nero perché ci sia Zugzwang reciproco."
    },
    {
     "l": 2,
     "s": "63.&nbsp;Rf6 Rd4 64.&nbsp;Rf5 Rd3 65.&nbsp;Rxe5",
     "tito": "Il momento giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6K1/8/1k2p3/4P3/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;b5c4&quot;,&quot;linea&quot;:[&quot;g7f6&quot;,&quot;c4d4&quot;,&quot;f6f5&quot;,&quot;d4d3&quot;,&quot;f5e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc35-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco non va subito in f5, dove rischierebbe lo Zugzwang. Passa da f6, aspetta che il re nero vada in d4 e solo allora gioca Rf5.",
     "t": "Tutti e due i re puntano al pedone avversario. Arriva per secondo.",
     "tag": "Lichess gxvqe"
    },
    {
     "l": 2,
     "s": "55…&nbsp;Rc4 56.&nbsp;Rd2 Rd4",
     "tito": "Un giro più largo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/3k4/5p2/3K1P2/8/8 w - -&quot;,&quot;prima&quot;:&quot;d3e2&quot;,&quot;linea&quot;:[&quot;d5c4&quot;,&quot;e2d2&quot;,&quot;c4d4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc35-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Se il re nero andasse subito in d4, il Bianco avrebbe la risposta Rd2. Il Nero passa da c4 e toglie d3 all’avversario. Quando il re bianco va in d2, quello nero gli si mette di fronte e il pedone in f3 non si può più difendere.",
     "t": "Tocca al Nero. Il pedone in f3 è il bersaglio. Trova la strada.",
     "tag": "Lichess I2sIT"
    },
    {
     "l": 3,
     "s": "56.&nbsp;Rh6 Rd5 57.&nbsp;Rg7 Re5 58.&nbsp;Rg6",
     "tito": "Aggirare il pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/5p2/2k2P1K/8/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;c5d6&quot;,&quot;linea&quot;:[&quot;h5h6&quot;,&quot;d6d5&quot;,&quot;h6g7&quot;,&quot;d5e5&quot;,&quot;g7g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc35-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re entra in h6 e poi in g7, da dove controlla f7 e f6. Quando il re nero attacca f5, il Bianco va in g6. Il pedone nero cade in sesta traversa e la vittoria è sicura.",
     "t": "Il pedone nero è in f6. Attaccalo dalla parte giusta.",
     "tag": "Lichess v4h5v"
    },
    {
     "l": 1,
     "s": "1.&nbsp;Re6 oppure 1.&nbsp;Rc6",
     "tito": "Dove avviene la cattura?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3k4/8/3K4/3P4/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;d6e6&quot;,&quot;d6c6&quot;],&quot;no&quot;:{&quot;d6e5&quot;:&quot;Il re lascia la sesta traversa e la partita diventa patta.&quot;,&quot;d6c5&quot;:&quot;Il re lascia la sesta traversa e la partita diventa patta.&quot;},&quot;si&quot;:&quot;Con il re in sesta traversa l’opposizione non basta a fermare il pedone.&quot;,&quot;altro&quot;:&quot;Il re deve fare posto al pedone senza lasciare la sesta traversa.&quot;,&quot;id&quot;:&quot;sc35-28&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco è in sesta traversa davanti al suo pedone in d5. Anche se il Nero ha l’opposizione, il re passa di lato restando in sesta e il pedone arriva in fondo.",
     "t": "Il Bianco ha catturato un pedone in d6 e il Nero ha preso l’opposizione. Fai la mossa che vince lo stesso."
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 1,
     "s": "1…&nbsp;h5",
     "tito": "Nell’altro angolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;7k/8/6Kp/8/6P1/8/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;h6h5&quot;],&quot;no&quot;:{&quot;h8g8&quot;:&quot;Dopo Rxh6 il re bianco è in sesta traversa davanti al pedone.&quot;},&quot;si&quot;:&quot;Con 1… h5 il Nero pareggia contro tutte e due le catture.&quot;,&quot;altro&quot;:&quot;Il pedone va perso comunque. In quale casa conviene perderlo?&quot;,&quot;id&quot;:&quot;sc35-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Se il pedone g cattura in h5, resta un pedone di torre con il re nero nell’angolo. Se cattura il re, il Nero risponde Rh7 e ottiene l’opposizione.",
     "t": "Tocca al Nero. Il pedone in h6 è perduto. Salva la partita."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Rb8 2.&nbsp;a6 Ra8 3.&nbsp;a7",
     "tito": "Perché il pedone di torre?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;k7/8/1K6/P7/8/8/8/8 b - -&quot;,&quot;mosse&quot;:[&quot;a8b8&quot;,&quot;a5a6&quot;,&quot;b8a8&quot;,&quot;a6a7&quot;],&quot;note&quot;:{&quot;1&quot;:&quot;Il re nero si muove solo fra a8 e b8.&quot;,&quot;3&quot;:&quot;È tornato nell’angolo. Il re bianco non può scacciarlo.&quot;},&quot;si&quot;:&quot;È stallo, quindi patta. Contro un pedone di torre la difesa ha due risorse, l’angolo e lo stallo.&quot;,&quot;id&quot;:&quot;sc35-30&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero si muove fra a8 e b8 e nessuno può mandarlo via. Quando il pedone arriva in a7 il re non ha più mosse e non è sotto scacco.",
     "t": "Il Bianco ha appena catturato in a5 con il pedone b, e gli resta un pedone di torre. Gioca le mosse scritte e osserva come finisce."
    },
    {
     "l": 3,
     "s": "56.&nbsp;Rb5 a4 57.&nbsp;Rxa4 Rb6 58.&nbsp;Rb4",
     "tito": "Quando il regalo non basta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k5/2P5/8/p1K5/8/1P6/8/8 b - -&quot;,&quot;prima&quot;:&quot;c8c7&quot;,&quot;linea&quot;:[&quot;c5b5&quot;,&quot;a5a4&quot;,&quot;b5a4&quot;,&quot;c7b6&quot;,&quot;a4b4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc35-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero offre il pedone in a4 nel modo che abbiamo appena studiato. Il re bianco lo cattura, poi torna in b4 proprio di fronte al re nero e ha lui l’opposizione. Con la spinta in b4, invece, sarebbe patta.",
     "t": "Il Nero si difenderà offrendo il pedone. Tu devi arrivare in opposizione.",
     "tag": "Lichess KNIL5"
    },
    {
     "l": 3,
     "s": "59…&nbsp;Rxa4 60.&nbsp;Rd3 Rb3 61.&nbsp;Rd2 Rb2",
     "tito": "Tenere fuori il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/p7/Pk3K2/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;f4e4&quot;,&quot;linea&quot;:[&quot;b4a4&quot;,&quot;e4d3&quot;,&quot;a4b3&quot;,&quot;d3d2&quot;,&quot;b3b2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc35-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la cattura in a4 il re bianco corre verso l’angolo a1. Il Nero lo tiene lontano muovendosi in b3 e poi in b2, e il pedone di torre ha la strada libera.",
     "t": "Il Nero ha un pedone di torre. Prendi il pedone in a4 e poi impedisci al re bianco di arrivare nell’angolo.",
     "tag": "Lichess c5dBM"
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 2,
     "s": "14…&nbsp;Th1",
     "tito": "La mossa di Spassky",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2kr3r/ppp1qpp1/2p5/2b2b2/2P1pPP1/1P2P1p1/PBQPB3/RN2K1R1 b Q -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;h8h1&quot;],&quot;altro&quot;:&quot;Anche altre mosse lasciano il Nero in vantaggio. Cerca quella che attira la torre in g1.&quot;,&quot;si&quot;:&quot;Dopo 15. Txh1 g2 il pedone attacca la torre e minaccia la promozione.&quot;,&quot;id&quot;:&quot;sc35-33&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in g1 è l’unico pezzo che ferma il pedone. Il Nero la attira in h1 e il pedone avanza in g2 attaccandola. La torre nera viene persa, ma il pedone arriva in fondo.",
     "t": "Tocca al Nero. Il pedone in g3 vuole avanzare. Trova la mossa che toglie la torre dalla sua strada."
    },
    {
     "l": 2,
     "s": "16…&nbsp;Dh4+ 17.&nbsp;Rd1 gxf1=D+",
     "tito": "Il finale della partita",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr4/ppp1qpp1/2p5/2b2b2/2P1pPP1/1P2P3/PBQPB1p1/RN2KR2 b Q -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;e7h4&quot;,&quot;e1d1&quot;,&quot;g2f1q&quot;],&quot;si&quot;:&quot;In questa posizione Larsen abbandonò.&quot;,&quot;altro&quot;:&quot;Comincia con uno scacco.&quot;,&quot;id&quot;:&quot;sc35-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Prima la donna dà scacco e costringe il re in d1, poi il pedone cattura la torre e si promuove con un altro scacco. L’alfiere che riprende apre la strada all’altro alfiere.",
     "t": "Tocca al Nero. Il pedone è in g2. Trova le ultime due mosse di Spassky."
    },
    {
     "l": 1,
     "s": "19…&nbsp;Dh1#",
     "tito": "Se Larsen avesse continuato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2kr4/ppp2pp1/2p5/2b5/2P1pPbq/1P2P3/PBQPB3/RN1K4 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;h4h1&quot;],&quot;altro&quot;:&quot;Quale linea è rimasta senza difensori?&quot;,&quot;si&quot;:&quot;L’alfiere in g4 inchioda quello in e2, che non può tornare in f1.&quot;,&quot;id&quot;:&quot;sc35-35&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in e2 copre lo scacco sulla diagonale, ma ha lasciato la prima traversa. La donna entra in h1 e il re non ha case.",
     "t": "Il Bianco ha parato lo scacco in e2. Dai matto."
    },
    {
     "l": 2,
     "s": "10…&nbsp;Cg4",
     "tito": "La colpa di f4",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;2kr3r/ppp1qppp/2p2n2/2b2b2/2P1p3/1P2P3/PBQPBPPP/RN2K2R w KQ -&quot;,&quot;prima&quot;:&quot;f2f4&quot;,&quot;sol&quot;:[&quot;f6g4&quot;],&quot;si&quot;:&quot;Da quel momento la donna nera ha un ingresso in h4, e il Bianco deve indebolirsi ancora con g3.&quot;,&quot;no&quot;:{&quot;f6h5&quot;:&quot;Apre la strada alla donna, ma sul bordo il cavallo non attacca nulla. C’è una casa migliore.&quot;},&quot;altro&quot;:&quot;Quale pezzo chiude alla donna in e7 la strada verso h4?&quot;,&quot;id&quot;:&quot;sc35-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il pedone in f2 la casa g3 era protetta e la diagonale da h4 a e1 era chiusa. Dopo f4 il cavallo apre la strada alla donna, che minaccia lo scacco in h4, e attacca anche e3 e h2.",
     "t": "Il Bianco ha appena giocato 10. f4 e ha aperto la diagonale da h4 a e1. Trova la mossa di cavallo che prepara l’ingresso della donna."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Il pedone che si promuove in f1 era partito da h7.&quot;,1,&quot;Ha giocato h5, h4, hxg3, g2 e gxf1.&quot;],[&quot;Nell’apertura Larsen il Bianco comincia occupando il centro con due pedoni.&quot;,0,&quot;Comincia con b3 e controlla il centro da lontano.&quot;],[&quot;La torre in h1 viene sacrificata per attirare quella bianca.&quot;,1,&quot;La torre in g1 bloccava il pedone.&quot;],[&quot;Alla fine il Nero vince perché ha più materiale.&quot;,0,&quot;Dopo la ricattura in f1 ne avrebbe di meno. Vince perché il re bianco non può evitare il matto.&quot;]],&quot;id&quot;:&quot;sc35-37&quot;}\"></div>",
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
     "s": "h1 e h8",
     "tito": "Che cosa vede la donna?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;Q7/8/8/8/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;h1&quot;,&quot;h8&quot;],&quot;si&quot;:&quot;La casa h1 è proprio quella in cui si promuove un pedone nero della colonna h.&quot;,&quot;aiuto&quot;:&quot;Segui la traversa e la diagonale.&quot;,&quot;id&quot;:&quot;sc35-38&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna controlla l’ottava traversa fino ad h8 e la diagonale lunga da a8 a h1. Un pedone nero sulla colonna h non può quindi promuoversi in pace.",
     "t": "Un pedone bianco si è appena promosso in a8. Tocca le due case della colonna h che la donna controlla."
    },
    {
     "l": 1,
     "s": "1.&nbsp;Dh8#",
     "tito": "Due donne, tocca a te",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;Q7/8/8/5K1k/8/8/8/3q4 w - -&quot;,&quot;sol&quot;:[&quot;a8h8&quot;],&quot;altro&quot;:&quot;Quali case controlla già il re bianco?&quot;,&quot;si&quot;:&quot;Chi si promuove per primo può anche dare matto per primo.&quot;,&quot;id&quot;:&quot;sc35-39&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco sulla colonna h. Il re bianco controlla g4, g5 e g6, e la donna nera non può interporsi.",
     "t": "Le donne sono appena nate. Muove il Bianco. Dai matto."
    },
    {
     "l": 1,
     "s": "65.&nbsp;g5 d4 66.&nbsp;g6 d3 67.&nbsp;g7 d2 68.&nbsp;g8=D+",
     "tito": "Conta anche lo scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/3p1K2/3k2P1/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;d4c4&quot;,&quot;linea&quot;:[&quot;g4g5&quot;,&quot;d5d4&quot;,&quot;g5g6&quot;,&quot;d4d3&quot;,&quot;g6g7&quot;,&quot;d3d2&quot;,&quot;g7g8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc35-40&quot;}\"></div>",
     "nr": 1,
     "sv": "I pedoni hanno bisogno di quattro mosse ciascuno, ma il Bianco muove per primo. In più la donna in g8 dà scacco al re in c4 sulla diagonale, e il pedone nero resta fermo in d2.",
     "t": "Una corsa alla pari. Perché il Bianco può partire tranquillo?",
     "tag": "Lichess cVGOd"
    },
    {
     "l": 2,
     "s": "45…&nbsp;axb2 46.&nbsp;h7 b1=D 47.&nbsp;h8=D Dh1+ 48.&nbsp;Rg5 Dxh8",
     "tito": "La seconda donna cade",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/2p1k3/4P2P/1p1P2PK/p7/PP6/8 w - -&quot;,&quot;prima&quot;:&quot;h5h6&quot;,&quot;linea&quot;:[&quot;a3b2&quot;,&quot;h6h7&quot;,&quot;b2b1q&quot;,&quot;h7h8q&quot;,&quot;b1h1&quot;,&quot;h4g5&quot;,&quot;h1h8&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc35-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Nascono due donne, ma il Nero muove per primo e dà scacco in h1. Il re bianco è sulla colonna h insieme alla sua donna in h8. Quando si sposta, la donna è perduta.",
     "t": "Tocca al Nero. I due giocatori si promuoveranno. Trova la corsa e il colpo finale.",
     "tag": "Lichess jEqOl"
    },
    {
     "l": 3,
     "s": "50.&nbsp;Ra6 h5 51.&nbsp;gxh5 g4 52.&nbsp;h6 g3 53.&nbsp;h7 g2 54.&nbsp;h8=D#",
     "tito": "Il re chiuso nell’angolo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k6/P7/1K5p/6p1/5pP1/5P2/8/8 b - -&quot;,&quot;prima&quot;:&quot;b8a8&quot;,&quot;linea&quot;:[&quot;b6a6&quot;,&quot;h6h5&quot;,&quot;g4h5&quot;,&quot;g5g4&quot;,&quot;h5h6&quot;,&quot;g4g3&quot;,&quot;h6h7&quot;,&quot;g3g2&quot;,&quot;h7h8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc35-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco deve muovere senza abbandonare il pedone in a7, perciò va in a6. Il re nero resta chiuso nell’angolo e il Nero può solo spingere i suoi pedoni. Il pedone g cattura in h5 e corre in h8, dove la nuova donna dà matto.",
     "t": "Il re nero è chiuso in a8. Vinci la corsa e dai matto.",
     "tag": "Lichess mtDcS"
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 2,
     "s": "1.&nbsp;c5",
     "tito": "Chi va spinto?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/4k3/2P1P2p/7K/8/8 w - -&quot;,&quot;sol&quot;:[&quot;c4c5&quot;],&quot;no&quot;:{&quot;h3h4&quot;:&quot;Il Nero cattura in e4 e poi raggiunge il pedone c. Solo patta.&quot;},&quot;si&quot;:&quot;Prima si mettono al sicuro i pedoni, poi si prende quello in h4.&quot;,&quot;altro&quot;:&quot;Quando un pedone è attaccato, che cosa fa l’altro?&quot;,&quot;id&quot;:&quot;sc35-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero attacca il pedone in e4. Se lo cattura dopo c5, il pedone c scappa. Se il re bianco prende subito il pedone h, il Nero cattura in e4 e ferma anche l’altro.",
     "t": "Tocca al Bianco. Il pedone in e4 è attaccato e il tuo re vorrebbe catturare in h4."
    },
    {
     "l": 1,
     "s": "2.&nbsp;Rg2",
     "tito": "Il compito del re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/3k4/1P3P2/8/7p/5K2/8 b - -&quot;,&quot;prima&quot;:&quot;h3h2&quot;,&quot;sol&quot;:[&quot;f2g2&quot;],&quot;no&quot;:{&quot;f5f6&quot;:&quot;Il pedone nero si promuove per primo.&quot;,&quot;b5b6&quot;:&quot;Il pedone nero si promuove per primo.&quot;},&quot;si&quot;:&quot;I due pedoni passano da soli, il re pensa a quello avversario.&quot;,&quot;altro&quot;:&quot;Quale pedone può ancora creare problemi al Bianco?&quot;,&quot;id&quot;:&quot;sc35-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re deve restare vicino al pedone nero, altrimenti questo si promuove e il vantaggio svanisce. I pedoni in b5 e in f5 hanno somma 9 e non hanno bisogno di aiuto.",
     "t": "Il Bianco ha due pedoni passati, il Nero uno solo, che è arrivato in seconda traversa. Fai la mossa che vince."
    },
    {
     "l": 1,
     "s": "56.&nbsp;g5 Rc3 57.&nbsp;g6",
     "tito": "La nuova coppia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/p6K/3p4/3k2P1/7P/8/8 b - -&quot;,&quot;prima&quot;:&quot;a6a5&quot;,&quot;linea&quot;:[&quot;g4g5&quot;,&quot;d4c3&quot;,&quot;g5g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc35-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone g ha la strada libera e il re bianco, da h6, controlla le case g6 e g7. Il re nero arriva troppo tardi, e i suoi pedoni sono più indietro.",
     "t": "Tutti corrono. Trova la spinta che decide.",
     "tag": "Lichess iO9oS"
    },
    {
     "l": 2,
     "s": "45.&nbsp;d6 Rg6 46.&nbsp;d7",
     "tito": "Resistere alla tentazione",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7k/p7/3P4/7p/5P1K/8/8 b - -&quot;,&quot;prima&quot;:&quot;a6a5&quot;,&quot;linea&quot;:[&quot;d5d6&quot;,&quot;h7g6&quot;,&quot;d6d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc35-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la spinta in d6 il re nero è fuori dal quadrato del pedone d. Il Bianco si promuove quando il pedone a è appena partito. Catturare in h4 avrebbe dato al Nero il tempo di rientrare.",
     "t": "Il pedone in h4 è in presa. Conviene catturarlo?",
     "tag": "Lichess L7VV4"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Con due pedoni passati contro uno, la prima cosa da controllare è il pedone avversario.&quot;,1,&quot;Se si promuove, il pedone in più non serve.&quot;],[&quot;Un pedone attaccato va sempre protetto con il re.&quot;,0,&quot;Spesso basta spingere l’altro pedone.&quot;],[&quot;Pedoni distanti due passi possono difendersi a vicenda anche se non riescono a promuoversi da soli.&quot;,1,&quot;Tengono occupato il re avversario finché arriva il loro.&quot;],[&quot;Il re che cattura un pedone può uscire dal quadrato dell’altro.&quot;,1,&quot;È il motivo per cui la cattura spesso non conviene.&quot;]],&quot;id&quot;:&quot;sc35-47&quot;}\"></div>",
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
     "s": "Rd5, oppure Rd4, Rd3, Re3, Re5",
     "tito": "Da che parte?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/7k/p7/P3K2P/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;e4d5&quot;,&quot;e4d4&quot;,&quot;e4d3&quot;,&quot;e4e3&quot;,&quot;e4e5&quot;],&quot;no&quot;:{&quot;e4f4&quot;:&quot;Difendere il pedone h fa perdere tempo. Così è patta.&quot;,&quot;e4f3&quot;:&quot;Il re va dalla parte sbagliata. Così è patta.&quot;},&quot;si&quot;:&quot;La via più diretta è 1. Rd5, seguita da Rc6, Rb6 e dalla cattura in a5.&quot;,&quot;altro&quot;:&quot;Quale pedone può fare da esca?&quot;,&quot;id&quot;:&quot;sc35-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone h è l’esca. Il re bianco deve correre verso il pedone in a5 mentre il re nero va a catturare in h4. Restare vicino al pedone h con Rf3 o Rf4 dà al Nero il tempo di pareggiare.",
     "t": "Tocca al Bianco. Il pedone h è passato. Fai la prima mossa del piano giusto."
    },
    {
     "l": 1,
     "s": "69.&nbsp;Rd5 Rc7 70.&nbsp;Rc5",
     "tito": "Guadagnare una casa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/p1k5/Pp2K3/1P6/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;c6d7&quot;,&quot;linea&quot;:[&quot;e5d5&quot;,&quot;d7c7&quot;,&quot;d5c5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc35-49&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco va in d5 e il re nero deve cedere il passo. Con Rc5 il Bianco prepara l’entrata in b6, dove cade il pedone in a6.",
     "t": "Il re bianco è più attivo. Trova la strada verso il pedone in a6.",
     "tag": "Lichess Mx7kj"
    },
    {
     "l": 2,
     "s": "47.&nbsp;c5 h4 48.&nbsp;c6 h3 49.&nbsp;c7",
     "tito": "Lasciare un pedone indietro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/p6p/2P5/3K3k/P7/8 b - -&quot;,&quot;prima&quot;:&quot;h3g2&quot;,&quot;linea&quot;:[&quot;c4c5&quot;,&quot;h5h4&quot;,&quot;c5c6&quot;,&quot;h4h3&quot;,&quot;c6c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc35-50&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone c parte per primo e il re nero è lontano. Quello in a2 può restare dov’è, perché ferma da solo il pedone in a5. Quando il pedone nero arriva in h2, il Bianco è già a un passo dalla promozione.",
     "t": "Tocca al Bianco. Conta i tempi e scegli il pedone giusto.",
     "tag": "Lichess 1tMn5"
    },
    {
     "l": 1,
     "s": "2.&nbsp;e6",
     "tito": "Perché non cattura?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/3pP1k1/3P4/8/8/K7 b - -&quot;,&quot;prima&quot;:&quot;g5f4&quot;,&quot;sol&quot;:[&quot;e5e6&quot;],&quot;si&quot;:&quot;Il pedone non si ferma più.&quot;,&quot;altro&quot;:&quot;Disegna il quadrato del pedone in e5. Il re nero è ancora dentro?&quot;,&quot;id&quot;:&quot;sc35-51&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero, andando in f4 per attaccare la base in d4, è uscito dal quadrato del pedone in e5. Il pedone corre a promozione.",
     "t": "Il re nero vuole girare intorno e catturare il pedone in d4, passando da f4 ed e4. Dimostra subito che il piano fallisce."
    },
    {
     "l": 3,
     "s": "50.&nbsp;f5 Rxa2 51.&nbsp;f6 b4 52.&nbsp;f7 b3 53.&nbsp;f8=D",
     "tito": "Una corsa da calcolare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/pp6/1k3P2/4K3/P7/8 b - -&quot;,&quot;prima&quot;:&quot;b4a3&quot;,&quot;linea&quot;:[&quot;f4f5&quot;,&quot;a3a2&quot;,&quot;f5f6&quot;,&quot;b5b4&quot;,&quot;f6f7&quot;,&quot;b4b3&quot;,&quot;f7f8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc35-52&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero cattura in a2 e sostiene il pedone b, ma il pedone f ha bisogno di quattro mosse e parte per primo. La donna nasce in f8 quando il pedone nero è ancora in b3, e fa in tempo a fermarlo.",
     "t": "Il re nero attacca il pedone in a2. Difenderlo o correre?",
     "tag": "Lichess zNuxN"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc35.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Nove finali di re e pedoni giocati su Lichess. Prima di muovere conta i tempi e controlla i quadrati.",
    "es": [
     {
      "l": 1,
      "s": "51.&nbsp;f5 b4 52.&nbsp;f6 b3 53.&nbsp;f7 b2 54.&nbsp;f8=D+",
      "tito": "Il pedone attaccato corre",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/7p/1p4p1/5P2/k3K2P/8/8 w - -&quot;,&quot;linea&quot;:[&quot;f4f5&quot;,&quot;b5b4&quot;,&quot;f5f6&quot;,&quot;b4b3&quot;,&quot;f6f7&quot;,&quot;b3b2&quot;,&quot;f7f8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La promozione con scacco decide la corsa.&quot;,&quot;altro&quot;:&quot;Il pedone in f4 può essere catturato o cambiato. Può anche andarsene.&quot;,&quot;id&quot;:&quot;sc35-53&quot;}\"></div>",
      "nr": 1,
      "sv": "La spinta in f5 sottrae il pedone alla cattura e lo rende passato. I due pedoni hanno bisogno di quattro mosse ciascuno, ma il Bianco comincia. La donna in f8 dà scacco al re in a3 e il pedone nero si ferma in b2.",
      "t": "Muove il Bianco. Il pedone in f4 è attaccato. Vinci la corsa.",
      "tag": "Lichess Uqxkh"
     },
     {
      "l": 1,
      "s": "36…&nbsp;c4 37.&nbsp;Rxf6 c3",
      "tito": "Un pedone passato lontano dal re",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/5p1p/1ppk1K1P/6P1/1P6/P7/8 b - -&quot;,&quot;linea&quot;:[&quot;c5c4&quot;,&quot;f5f6&quot;,&quot;c4c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Al pedone c mancano due passi, al Bianco molti di più.&quot;,&quot;altro&quot;:&quot;Quale spinta crea un pedone passato lontano dal re bianco?&quot;,&quot;id&quot;:&quot;sc35-54&quot;}\"></div>",
      "nr": 1,
      "sv": "La spinta in c4 crea un pedone passato mentre il re bianco è occupato sull’altro lato. Se il Bianco cattura in f6, il pedone avanza in c3 e il re bianco è fuori dal suo quadrato.",
      "t": "Muove il Nero. Il pedone in f6 sta per cadere. Non difenderlo.",
      "tag": "Lichess TFQig"
     },
     {
      "l": 1,
      "s": "52.&nbsp;a5 Rc5 53.&nbsp;a6 Rxb5 54.&nbsp;a7",
      "tito": "Due contro uno sul lato di donna",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1p4p1/1P2p2p/P2k3P/8/4K3/8 w - -&quot;,&quot;linea&quot;:[&quot;a4a5&quot;,&quot;d4c5&quot;,&quot;a5a6&quot;,&quot;c5b5&quot;,&quot;a6a7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re nero ha preso un pedone, ma l’altro è imprendibile.&quot;,&quot;altro&quot;:&quot;Quale spinta attacca il pedone in b6?&quot;,&quot;id&quot;:&quot;sc35-55&quot;}\"></div>",
      "nr": 1,
      "sv": "La spinta in a5 minaccia di cambiare e di liberare il pedone b. Se il Nero non cattura, il pedone arriva in a6 e in a7 e il re nero resta fuori dal quadrato. Il re bianco basta a fermare il pedone e.",
      "t": "Muove il Bianco. Usa i due pedoni uniti per farne passare uno.",
      "tag": "Lichess stL0K"
     },
     {
      "l": 2,
      "s": "50.&nbsp;Rd3 Rg7 51.&nbsp;h5",
      "tito": "Prima il pedone avversario",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/pp6/6P1/8/4K2P/2p5/P7/8 w - -&quot;,&quot;linea&quot;:[&quot;e4d3&quot;,&quot;f8g7&quot;,&quot;h4h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re fa la guardia, i pedoni uniti si difendono da soli.&quot;,&quot;altro&quot;:&quot;Quale pedone può promuoversi se il tuo re si allontana?&quot;,&quot;id&quot;:&quot;sc35-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone nero in c3 è a due passi dalla promozione, quindi il re entra nel suo quadrato e lo catturerà. Il re nero resta legato ai pedoni g e h. Se il re andasse in f5 il pedone c si promuoverebbe.",
      "t": "Muove il Bianco. Hai due pedoni passati, ma anche il Nero ne ha uno pericoloso.",
      "tag": "Lichess fQgwq"
     },
     {
      "l": 2,
      "s": "49.&nbsp;b7 h2 50.&nbsp;Rg2",
      "tito": "Re o pedone?",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1Pp5/3k1pp1/p7/P4K1p/8/8 w - -&quot;,&quot;linea&quot;:[&quot;b6b7&quot;,&quot;h3h2&quot;,&quot;f3g2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Prima si guadagna il tempo, poi ci si difende.&quot;,&quot;altro&quot;:&quot;Il re bianco è già nel quadrato del pedone h?&quot;,&quot;id&quot;:&quot;sc35-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone b arriva in b7 e il re nero non può più raggiungerlo. Il pedone h si ferma dopo, con il re in g2. Se il Bianco cattura subito, il re nero entra nel quadrato del pedone b.",
      "t": "Muove il Bianco. Hai un pedone in sesta e uno avversario da fermare. Scegli l’ordine.",
      "tag": "Lichess HmAyB"
     },
     {
      "l": 2,
      "s": "61…&nbsp;Rf7 62.&nbsp;Re4 d2",
      "tito": "Una sola casa per il re",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/4P3/p4P2/1p3K2/2P5/3p4/1P6/8 b - -&quot;,&quot;linea&quot;:[&quot;f8f7&quot;,&quot;f5e4&quot;,&quot;d3d2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re ha fermato due pedoni e il pedone d non ha più ostacoli.&quot;,&quot;altro&quot;:&quot;Da quale casa il re controlla e8 e sbarra la strada al pedone f?&quot;,&quot;id&quot;:&quot;sc35-58&quot;}\"></div>",
      "nr": 1,
      "sv": "Da f7 il re controlla e8 e blocca il pedone in f6. In g8 o in e8 prenderebbe matto dopo l’avanzata del re bianco. Fermati i pedoni bianchi, quello nero in d3 corre a promozione.",
      "t": "Muove il Nero. I pedoni bianchi minacciano di promuoversi. Trova la casa giusta.",
      "tag": "Lichess PfFxN"
     },
     {
      "l": 3,
      "s": "49.&nbsp;Rd4 Re6 50.&nbsp;Rxe4",
      "tito": "Il pedone in Zugzwang",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/5k2/4p3/4K1Pp/7P/8 w - -&quot;,&quot;linea&quot;:[&quot;e3d4&quot;,&quot;f5e6&quot;,&quot;d4e4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il Nero non ha una mossa di riserva.&quot;,&quot;altro&quot;:&quot;Da quale casa il re bianco attacca e4 e controlla e5?&quot;,&quot;id&quot;:&quot;sc35-59&quot;}\"></div>",
      "nr": 1,
      "sv": "Con il re in d4 il Bianco attacca il pedone in e4 e toglie e5 al re avversario. In f4 il re nero non può andare per il pedone g3. Deve quindi abbandonare la difesa, e il Bianco cattura con il re in posizione dominante.",
      "t": "Muove il Bianco. Il pedone in e4 è difeso, ma il Nero deve muovere dopo di te.",
      "tag": "Lichess VFkiZ"
     },
     {
      "l": 3,
      "s": "45…&nbsp;a4 46.&nbsp;Re3 Rg5",
      "tito": "Il tempo che mancava",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6p1/5k2/p4p1P/5K2/P4P2/8/8 b - -&quot;,&quot;linea&quot;:[&quot;a5a4&quot;,&quot;f4e3&quot;,&quot;f6g5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Zugzwang. Il re bianco ha dovuto cedere g5.&quot;,&quot;altro&quot;:&quot;Chi dei due ha una mossa di pedone che non cambia nulla?&quot;,&quot;id&quot;:&quot;sc35-60&quot;}\"></div>",
      "nr": 1,
      "sv": "Il Nero ha una mossa di riserva, la spinta in a4, e il Bianco non ne ha. Il re bianco deve lasciare f4 e quello nero entra in g5, dove cattura il pedone h.",
      "t": "Muove il Nero. Se sposti il re, entra quello avversario. Trova un’altra mossa.",
      "tag": "Lichess 9MMEf"
     },
     {
      "l": 3,
      "s": "53.&nbsp;Rc3 Ra2 54.&nbsp;b4 axb4+ 55.&nbsp;Rxb4",
      "tito": "Prima la difesa, poi lo scambio",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6p1/7p/p6P/6P1/kP6/2K5/8 w - -&quot;,&quot;linea&quot;:[&quot;c2c3&quot;,&quot;a3a2&quot;,&quot;b3b4&quot;,&quot;a5b4&quot;,&quot;c3b4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Dopo il cambio conta solo quale re è più vicino all’altro lato.&quot;,&quot;altro&quot;:&quot;Una sola casa protegge b3 e lascia il Nero senza buone mosse.&quot;,&quot;id&quot;:&quot;sc35-61&quot;}\"></div>",
      "nr": 1,
      "sv": "Il re protegge b3 e il Nero deve allontanarsi. Poi la spinta in b4 cambia l’ultimo pedone del lato di donna. Il re bianco è molto più vicino ai pedoni g7 e h6 e li raggiunge per primo.",
      "t": "Muove il Bianco. Il pedone in b3 è attaccato. Difendilo e prepara il passaggio sull’altro lato.",
      "tag": "Lichess GivHF"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: i finali di pedoni",
  "gruppi": [
   {
    "istr": "Venti finali, dal più facile al più difficile. Ci sono corse, opposizioni, sacrifici e qualche Zugzwang. L’avversario fa la prima mossa, poi tocca a te.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/1k6/1P1Kp1pp/4P2P/8/8 w - -&quot;,&quot;prima&quot;:&quot;h3g4&quot;,&quot;linea&quot;:[&quot;h4h3&quot;,&quot;d4e4&quot;,&quot;h3h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re bianco cattura in e4 ed esce dal quadrato del pedone h, che si promuove.&quot;,&quot;id&quot;:&quot;li-99FZo&quot;,&quot;tit&quot;:&quot;Lichess 99FZo · difficoltà 860&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/2k3p1/p3K2p/5P2/P7/1P6/8 w - -&quot;,&quot;prima&quot;:&quot;e5f6&quot;,&quot;linea&quot;:[&quot;h5h4&quot;,&quot;f6g6&quot;,&quot;h4h3&quot;,&quot;f4f5&quot;,&quot;h3h2&quot;,&quot;f5f6&quot;,&quot;h2h1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone h parte per primo. Il re bianco si ferma a catturare in g6 e la corsa è vinta dal Nero.&quot;,&quot;id&quot;:&quot;li-N6lsx&quot;,&quot;tit&quot;:&quot;Lichess N6lsx · difficoltà 891&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/7p/p5p1/3KPkP1/1P6/8/8 b - -&quot;,&quot;prima&quot;:&quot;f4g4&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;g4f5&quot;,&quot;d4d5&quot;,&quot;g5g4&quot;,&quot;e5e6&quot;,&quot;f5f6&quot;,&quot;d5d6&quot;,&quot;g4g3&quot;,&quot;e6e7&quot;,&quot;f6f7&quot;,&quot;d6d7&quot;,&quot;g3g2&quot;,&quot;e7e8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone avanza e il re lo accompagna di fianco. La promozione in e8 arriva con scacco, un attimo prima di quella nera.&quot;,&quot;id&quot;:&quot;li-XUmLW&quot;,&quot;tit&quot;:&quot;Lichess XUmLW · difficoltà 989&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/1p6/p1p2P2/P1PpK3/1P6/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;e5d6&quot;,&quot;linea&quot;:[&quot;d5d4&quot;,&quot;d6c7&quot;,&quot;d4d3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Con d4 il pedone nero diventa passato. Il re bianco va a caccia di pedoni ed è troppo lontano per fermarlo.&quot;,&quot;id&quot;:&quot;li-byyzq&quot;,&quot;tit&quot;:&quot;Lichess byyzq · difficoltà 999&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p6p/P1K2pp1/8/4k3/8/7P/8 b - -&quot;,&quot;prima&quot;:&quot;f6f5&quot;,&quot;linea&quot;:[&quot;c6b7&quot;,&quot;f5f4&quot;,&quot;b7a7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re bianco cattura in a7 e il pedone in a6 ha la strada libera. Il pedone h2 rimasto indietro controlla ancora g3.&quot;,&quot;id&quot;:&quot;li-ae8en&quot;,&quot;tit&quot;:&quot;Lichess ae8en · difficoltà 1014&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/4Kppp/8/6PP/2k5/8 b - -&quot;,&quot;prima&quot;:&quot;c2d3&quot;,&quot;linea&quot;:[&quot;e5f5&quot;,&quot;g5g4&quot;,&quot;h3g4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re cattura in f5. Alla spinta in g4 risponde il pedone h, e il re bianco domina la scacchiera.&quot;,&quot;id&quot;:&quot;li-2Qi2Y&quot;,&quot;tit&quot;:&quot;Lichess 2Qi2Y · difficoltà 1076&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/pkp2p1p/P4P1P/1PK5/8/8 b - -&quot;,&quot;prima&quot;:&quot;b5c6&quot;,&quot;linea&quot;:[&quot;c3c4&quot;,&quot;c6d6&quot;,&quot;c4b5&quot;,&quot;d6d5&quot;,&quot;b5a5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re bianco va in c4 e poi in b5. Il re nero non può difendere insieme c5 e a5.&quot;,&quot;id&quot;:&quot;li-RJirF&quot;,&quot;tit&quot;:&quot;Lichess RJirF · difficoltà 1106&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7p/5k2/p1p4P/P1P3K1/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;h7h6&quot;,&quot;linea&quot;:[&quot;g4f4&quot;,&quot;f6e6&quot;,&quot;f4e4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re bianco prende l’opposizione in e4. Il re nero deve cedere e un pedone cade.&quot;,&quot;id&quot;:&quot;li-LoeTg&quot;,&quot;tit&quot;:&quot;Lichess LoeTg · difficoltà 1220&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6pp/4KP2/6P1/p7/8/8/1k6 b - -&quot;,&quot;prima&quot;:&quot;a4a3&quot;,&quot;linea&quot;:[&quot;f6g7&quot;,&quot;a3a2&quot;,&quot;g7g8q&quot;,&quot;a2a1q&quot;,&quot;g8h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Nascono due donne, ma quella bianca cattura in h7 con scacco e guadagna un tempo.&quot;,&quot;id&quot;:&quot;li-t5mEN&quot;,&quot;tit&quot;:&quot;Lichess t5mEN · difficoltà 1224&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/p6k/Kp5P/2p3P1/2P5/P7/8 w - -&quot;,&quot;prima&quot;:&quot;a5a6&quot;,&quot;linea&quot;:[&quot;b5b4&quot;,&quot;c3b4&quot;,&quot;c4c3&quot;,&quot;b4b5&quot;,&quot;c3c2&quot;,&quot;b5b6&quot;,&quot;c2c1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone b si sacrifica e apre la strada al pedone c. Il re bianco è dall’altra parte della scacchiera.&quot;,&quot;id&quot;:&quot;li-9TRHP&quot;,&quot;tit&quot;:&quot;Lichess 9TRHP · difficoltà 1232&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p7/1p5p/3K1k2/1PP5/8/1P6/8 b - -&quot;,&quot;prima&quot;:&quot;f5f4&quot;,&quot;linea&quot;:[&quot;c4c5&quot;,&quot;b6c5&quot;,&quot;b4c5&quot;,&quot;h6h5&quot;,&quot;c5c6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cambio in c5 crea un pedone passato. Il re bianco in d5 lo sostiene e il pedone nero è in ritardo.&quot;,&quot;id&quot;:&quot;li-Jlt8o&quot;,&quot;tit&quot;:&quot;Lichess Jlt8o · difficoltà 1269&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/P3kp2/1pPp3p/3K3P/8/8 b - -&quot;,&quot;prima&quot;:&quot;b4b3&quot;,&quot;linea&quot;:[&quot;a5a6&quot;,&quot;f5f4&quot;,&quot;a6a7&quot;,&quot;b3b2&quot;,&quot;d3c2&quot;,&quot;b2b1q&quot;,&quot;c2b1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone a corre. Il re va in c2 per fermare il pedone b, che si promuove soltanto per essere catturato.&quot;,&quot;id&quot;:&quot;li-SrMYR&quot;,&quot;tit&quot;:&quot;Lichess SrMYR · difficoltà 1433&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3k4/8/2P5/p2K1p2/P3p1p1/4P1P1/8/8 w - -&quot;,&quot;prima&quot;:&quot;d5d6&quot;,&quot;linea&quot;:[&quot;f5f4&quot;,&quot;e3f4&quot;,&quot;e4e3&quot;,&quot;c6c7&quot;,&quot;d8c8&quot;,&quot;f4f5&quot;,&quot;e3e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La spinta in f4 toglie al pedone in e4 il suo ostacolo. Il pedone e arriva in e2 e nessuno lo ferma.&quot;,&quot;id&quot;:&quot;li-Peqy2&quot;,&quot;tit&quot;:&quot;Lichess Peqy2 · difficoltà 1503&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5k2/1p2p3/p1p3K1/P1Pp1P2/1P1P4/8/8 w - -&quot;,&quot;prima&quot;:&quot;f4f5&quot;,&quot;linea&quot;:[&quot;e6e5&quot;,&quot;f5f6&quot;,&quot;e5e4&quot;,&quot;d3e4&quot;,&quot;d4d3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La spinta in e5 e poi in e4 libera il pedone d. Dopo la cattura in e4 il pedone in d3 è a due passi dalla promozione.&quot;,&quot;id&quot;:&quot;li-h8Y64&quot;,&quot;tit&quot;:&quot;Lichess h8Y64 · difficoltà 1514&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/6k1/3p4/3PpKP1/1p6/1P6/8 w - -&quot;,&quot;prima&quot;:&quot;f4g3&quot;,&quot;linea&quot;:[&quot;g6g5&quot;,&quot;g3h3&quot;,&quot;g5f4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re nero va in g5 e aspetta la mossa del Bianco. Il re bianco è costretto a spostarsi e quello nero entra in f4.&quot;,&quot;id&quot;:&quot;li-GI7iG&quot;,&quot;tit&quot;:&quot;Lichess GI7iG · difficoltà 1584&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/pp6/2p1p2p/2P1P1p1/3P4/P5P1/5K1P/8 b - -&quot;,&quot;prima&quot;:&quot;g5g4&quot;,&quot;linea&quot;:[&quot;f2e3&quot;,&quot;f8g7&quot;,&quot;e3f4&quot;,&quot;g7g6&quot;,&quot;f4g4&quot;,&quot;b7b5&quot;,&quot;c5b6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re bianco va a catturare in g4. La presa en passant evita che il Nero liberi i suoi pedoni.&quot;,&quot;id&quot;:&quot;li-mqj38&quot;,&quot;tit&quot;:&quot;Lichess mqj38 · difficoltà 1623&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3k4/pppP4/2P5/2PK4/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;a6a5&quot;,&quot;linea&quot;:[&quot;c5b6&quot;,&quot;d7d6&quot;,&quot;c4c5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Dopo la cattura in b6 il re nero deve riprendere in d6. La spinta in c5 con scacco salva e unisce i pedoni.&quot;,&quot;id&quot;:&quot;li-U6hgE&quot;,&quot;tit&quot;:&quot;Lichess U6hgE · difficoltà 1761&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/p2K1k1p/P2P2p1/2P5/7P/8 w - -&quot;,&quot;prima&quot;:&quot;c3c4&quot;,&quot;linea&quot;:[&quot;h5h4&quot;,&quot;c4c5&quot;,&quot;g4g3&quot;,&quot;h2g3&quot;,&quot;h4h3&quot;,&quot;c5c6&quot;,&quot;h3h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il Nero sacrifica il pedone g per liberare quello h. Il re bianco è troppo lontano e il pedone c arriva dopo.&quot;,&quot;id&quot;:&quot;li-5pT5g&quot;,&quot;tit&quot;:&quot;Lichess 5pT5g · difficoltà 1883&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/6p1/2k1p3/4P1pP/2K3P1/8/8 b - -&quot;,&quot;prima&quot;:&quot;c5d6&quot;,&quot;linea&quot;:[&quot;c3b4&quot;,&quot;d6c6&quot;,&quot;b4c4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il Bianco gira largo con Rb4 e prende l’opposizione in c4. Il re nero deve lasciare passare quello bianco.&quot;,&quot;id&quot;:&quot;li-gSstX&quot;,&quot;tit&quot;:&quot;Lichess gSstX · difficoltà 2040&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/5pp1/5k1p/7P/5KP1/5P2/8 w - -&quot;,&quot;prima&quot;:&quot;f3g2&quot;,&quot;linea&quot;:[&quot;f5e4&quot;,&quot;f2f4&quot;,&quot;e4e3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re nero entra in e4 e poi in e3. Il Bianco non può difendere tutti i suoi pedoni.&quot;,&quot;id&quot;:&quot;li-fhXdy&quot;,&quot;tit&quot;:&quot;Lichess fhXdy · difficoltà 2127&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Conta i tempi, controlla i quadrati e chiediti chi ha una mossa di riserva.&quot;},&quot;id&quot;:&quot;sc35-62&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
