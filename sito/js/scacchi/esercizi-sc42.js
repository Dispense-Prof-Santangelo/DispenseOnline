/* SCACCHI, CAPITOLO 42 — testi originali. File generato da SCACCHI/generatori/cap42.py: non modificare a mano. */
LIBRO.capitoli.sc42.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "a3, a5, b2, b6, d2, d6, e3, e5",
     "tito": "I posti di guardia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/8/2P5/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;a3&quot;,&quot;a5&quot;,&quot;b2&quot;,&quot;b6&quot;,&quot;d2&quot;,&quot;d6&quot;,&quot;e3&quot;,&quot;e5&quot;],&quot;si&quot;:&quot;Otto case. Quattro sono davanti al pedone e quattro dietro.&quot;,&quot;aiuto&quot;:&quot;Immagina un cavallo in c4 e conta i suoi salti.&quot;,&quot;id&quot;:&quot;sc42-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Le case da cui un cavallo protegge c4 sono le stesse che un cavallo in c4 raggiungerebbe.",
     "t": "Il pedone bianco è in c4. Tocca tutte le case da cui un cavallo bianco lo proteggerebbe."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Re5",
     "tito": "Una catena di protezioni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/3N4/1Pk5/4K3/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;e4e5&quot;],&quot;si&quot;:&quot;Il re difende il cavallo, il cavallo difende il pedone.&quot;,&quot;no&quot;:{&quot;b5b6&quot;:&quot;Il re nero prende il cavallo e poi raggiunge il pedone.&quot;,&quot;d6c4&quot;:&quot;Il pedone resta senza difesa.&quot;},&quot;altro&quot;:&quot;Il cavallo sta già difendendo il pedone. Chi può difendere il cavallo?&quot;,&quot;id&quot;:&quot;sc42-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo protegge il pedone e il re, da e5, protegge il cavallo. Il Nero non può catturare nulla. È il primo dei due casi in cui il cavallo davanti va bene. Se invece il cavallo si allontana, il re nero prende il pedone.",
     "t": "Il re nero attacca il cavallo e il pedone. Trova l’unica mossa che vince."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Re6",
     "tito": "Un regalo calcolato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/7N/6k1/4K1P1/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;e5e6&quot;],&quot;si&quot;:&quot;Se il Nero prende in h7, il re bianco va in f7 e il pedone passa.&quot;,&quot;altro&quot;:&quot;Il cavallo si può anche lasciare. Pensa a dove deve stare il re nel finale di re e pedone.&quot;,&quot;id&quot;:&quot;sc42-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo <b>1.&nbsp;Re6 Rxh7 2.&nbsp;Rf7</b> il re nero è chiuso nell’angolo e il re bianco accompagna il pedone. Se il Nero non prende il cavallo, il Bianco resta con un pezzo in più.",
     "t": "Il re nero attacca il cavallo e il pedone. Una sola mossa vince."
    },
    {
     "l": 1,
     "s": "2.&nbsp;b6 Rd5 3.&nbsp;b7 Rc6 4.&nbsp;b8=D",
     "tito": "Il cavallo avvelenato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/1Pk4K/3N4/8/8/8 b - - 1 1&quot;,&quot;prima&quot;:&quot;c5d4&quot;,&quot;linea&quot;:[&quot;b5b6&quot;,&quot;d4d5&quot;,&quot;b6b7&quot;,&quot;d5c6&quot;,&quot;b7b8q&quot;],&quot;si&quot;:&quot;Il re in d4 era troppo lontano dalla casa b8.&quot;,&quot;altro&quot;:&quot;Il re bianco è in h5 e non può riprendere. Guarda il pedone.&quot;,&quot;id&quot;:&quot;sc42-4&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in b5 ha bisogno di tre mosse per promuoversi. Catturando in d4 il re nero è uscito dal quadrato del pedone e non lo raggiunge più. Quando arriva in c6 è tardi.",
     "t": "Il cavallo in d4 non era protetto e il re nero lo ha catturato. Dimostra che è stato un errore."
    },
    {
     "l": 3,
     "s": "1.&nbsp;Ra2",
     "tito": "Un passo di lato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/8/3N4/1Pk5/8/K7 w - -&quot;,&quot;sol&quot;:[&quot;a1a2&quot;],&quot;si&quot;:&quot;Il cavallo si può perdere, il pedone no.&quot;,&quot;altro&quot;:&quot;Conta di più il pedone o il cavallo? Quale dei due può difendere il re?&quot;,&quot;id&quot;:&quot;sc42-5&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re protegge b3 e abbandona il cavallo. Dopo <b>1.&nbsp;Ra2 Rxd4 2.&nbsp;Ra3 Rc5 3.&nbsp;Ra4</b> il re bianco è davanti al proprio pedone e in opposizione, come nel capitolo 7. Se il cavallo si muove, invece, il re nero prende in b3 oppure il pedone resta debole.",
     "t": "Il re nero attacca il cavallo e il pedone. Trova l’unica mossa che vince."
    }
   ]
  }
 ],
 "p2": [
  {
   "es": [
    {
     "l": 1,
     "s": "c3, d2, f2, g3",
     "tito": "Davanti o dietro?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/8/4P3/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;c3&quot;,&quot;d2&quot;,&quot;f2&quot;,&quot;g3&quot;],&quot;si&quot;:&quot;Sono le quattro case più vicine al lato del Bianco.&quot;,&quot;aiuto&quot;:&quot;Il pedone bianco avanza verso l’ottava traversa. Dietro significa su una traversa con un numero più basso.&quot;,&quot;id&quot;:&quot;sc42-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Un cavallo protegge e4 da otto case. Quattro si trovano sulle traverse 2 e 3, cioè dietro il pedone.",
     "t": "Il pedone bianco è in e4. Tocca le case da cui un cavallo lo protegge <b>da dietro</b>."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Cb4",
     "tito": "Offerto e intoccabile",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/2N5/2kP4/8/8/8/K7 w - -&quot;,&quot;sol&quot;:[&quot;c6b4&quot;],&quot;si&quot;:&quot;Il cavallo è attaccato, ma chi lo prende lascia scappare il pedone.&quot;,&quot;no&quot;:{&quot;c6e7&quot;:&quot;Il cavallo è davanti al pedone. Dopo Rd6 il re nero li attacca tutti e due.&quot;,&quot;d5d6&quot;:&quot;Il re nero cattura subito il pedone o il cavallo.&quot;},&quot;altro&quot;:&quot;Il cavallo deve difendere d5. Da quale parte?&quot;,&quot;id&quot;:&quot;sc42-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Da b4 il cavallo protegge d5 da dietro. Se il re nero lo cattura, il pedone va in d6 e non si raggiunge più. Con Ce7 il cavallo starebbe davanti, e dopo Rd6 il re nero attaccherebbe tutti e due.",
     "t": "Il re nero attacca il cavallo e il pedone. Trova l’unica mossa che vince."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Cd2",
     "tito": "Il pedone in terza",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/8/4N3/kP6/7K/8 w - -&quot;,&quot;sol&quot;:[&quot;e4d2&quot;],&quot;si&quot;:&quot;Cavallo e pedone si difendono a vicenda.&quot;,&quot;no&quot;:{&quot;e4c5&quot;:&quot;Dopo Rb4 il re nero attacca cavallo e pedone.&quot;,&quot;b3b4&quot;:&quot;Il re nero cattura il pedone.&quot;},&quot;altro&quot;:&quot;Cerca una casa dietro il pedone.&quot;,&quot;id&quot;:&quot;sc42-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo difende b3 da dietro. Se il re nero va in b2 e attacca il cavallo, il pedone avanza in b4 e il re nero è rimasto indietro. Con Cc5 il cavallo starebbe davanti, e dopo Rb4 il pedone andrebbe perduto.",
     "t": "Il pedone in b3 è attaccato. Trova l’unica mossa che vince."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Cf2",
     "tito": "Meglio in f2 che in f4",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;K7/8/8/8/3k4/3P3N/8/8 w - -&quot;,&quot;sol&quot;:[&quot;h3f2&quot;],&quot;si&quot;:&quot;Ora il re bianco può attraversare la scacchiera con calma.&quot;,&quot;no&quot;:{&quot;h3f4&quot;:&quot;Dopo Re3 il re nero attacca insieme cavallo e pedone.&quot;},&quot;altro&quot;:&quot;Fra le due case, una è davanti al pedone e una dietro.&quot;,&quot;id&quot;:&quot;sc42-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Tutte e due le case difendono d3. Da f2 il cavallo sta dietro il pedone e il re nero non può prendere né l’uno né l’altro. Da f4 il re nero lo attaccherebbe con Re3, e il Bianco perderebbe uno dei due.",
     "t": "Il cavallo può difendere d3 da due case. Scegli quella che vince."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un cavallo in un angolo o sul bordo è sempre messo male.&quot;,0,&quot;Se da lì protegge il pedone da dietro può essere al posto migliore.&quot;],[&quot;Il pedone difende il cavallo anche senza controllare la sua casa.&quot;,1,&quot;Chi cattura il cavallo lascia correre il pedone. È una difesa indiretta.&quot;],[&quot;Con il pedone in a7, il cavallo in c6 e il re nero in a8, il Bianco non riesce a vincere.&quot;,1,&quot;Se il re bianco va in b6 per liberare il cavallo è stallo.&quot;],[&quot;Con il cavallo dietro al pedone, il re bianco deve arrivare in poche mosse.&quot;,0,&quot;La formazione regge da sola e il re ha tutto il tempo.&quot;]],&quot;id&quot;:&quot;sc42-10&quot;}\"></div>",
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
     "s": "a8, e4 e h1",
     "tito": "Undici salti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/8/8/8/8/N7 w - -&quot;,&quot;g&quot;:[&quot;a8&quot;,&quot;c3&quot;,&quot;e4&quot;,&quot;f6&quot;,&quot;h1&quot;,&quot;h8&quot;],&quot;sol&quot;:[&quot;a8&quot;,&quot;e4&quot;,&quot;h1&quot;],&quot;si&quot;:&quot;Dopo un numero dispari di salti il colore è cambiato.&quot;,&quot;aiuto&quot;:&quot;Il colore cambia a ogni salto. Undici è pari o dispari?&quot;,&quot;id&quot;:&quot;sc42-11&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa a1 è scura. Undici è dispari, quindi il cavallo finisce sul colore opposto, cioè su una casa chiara. Fra le sei segnate le chiare sono a8, e4 e h1.",
     "t": "Il cavallo parte da a1, che è scura, e fa 11 salti. Fra le sei case segnate, tocca quelle in cui può trovarsi alla fine."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Rc7",
     "tito": "Re, scegli la casa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;K7/P7/2k5/8/8/8/8/4N3 b - -&quot;,&quot;sol&quot;:[&quot;c6c7&quot;],&quot;si&quot;:&quot;Re e cavallo sono sullo stesso colore. Il Bianco non può vincere.&quot;,&quot;altro&quot;:&quot;Il re bianco sta per uscire in b8 o in b7.&quot;,&quot;id&quot;:&quot;sc42-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in e1 è su una casa scura, e anche c7 è scura. Da ora il re nero andrà avanti e indietro fra c7 e c8, sempre sullo stesso colore del cavallo.",
     "t": "Tocca al Nero, che deve chiudere il re bianco nell’angolo. Una sola mossa pareggia."
    },
    {
     "l": 3,
     "s": "b1, d1, f1, h1",
     "tito": "La prima traversa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;K7/P1k5/8/8/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;b1&quot;,&quot;d1&quot;,&quot;f1&quot;,&quot;h1&quot;],&quot;si&quot;:&quot;Sono le case chiare. Dalle altre quattro la partita è patta.&quot;,&quot;aiuto&quot;:&quot;Dopo la mossa del Nero, re e cavallo non devono essere sullo stesso colore. Di che colore è c7?&quot;,&quot;id&quot;:&quot;sc42-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Muove il Bianco e il re nero è su c7, scura. Al Bianco serve che il cavallo si trovi sul colore opposto, cioè su una casa chiara. Allora dopo il salto andrà su una scura mentre il re nero passerà su c8, chiara, e l’accordo dei colori sarà a favore del Bianco.",
     "t": "Tocca al Bianco, che ha anche un cavallo su una casa della prima traversa. Tocca tutte le case della prima traversa da cui il Bianco vince."
    },
    {
     "l": 2,
     "s": "Tutti gli otto salti vincono.",
     "tito": "Dove va il cavallo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;K7/P1k5/8/8/2N5/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;c4a3&quot;,&quot;c4a5&quot;,&quot;c4b2&quot;,&quot;c4b6&quot;,&quot;c4d2&quot;,&quot;c4d6&quot;,&quot;c4e3&quot;,&quot;c4e5&quot;],&quot;si&quot;:&quot;Vanno bene tutti e otto. Conta soltanto il colore, e il colore è quello giusto.&quot;,&quot;altro&quot;:&quot;Prova con un salto del cavallo.&quot;,&quot;id&quot;:&quot;sc42-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero è in c7, scura, e il cavallo in c4, chiara. I colori sono già quelli giusti, e nessun salto può rovinarli. Prima o poi il cavallo toglierà al re nero la casa di cui ha bisogno.",
     "t": "Tocca al Bianco, e il suo re non può muoversi. Confronta il colore della casa del cavallo con quello della casa del re nero, poi gioca tutti i salti che conservano la vittoria."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un cavallo su una casa chiara controlla solo case scure.&quot;,1,&quot;Ogni suo salto cambia colore.&quot;],[&quot;Un cavallo può tornare sulla stessa casa in tre mosse.&quot;,0,&quot;Servono sempre mosse in numero pari.&quot;],[&quot;Anche l’alfiere non può perdere un tempo.&quot;,0,&quot;Può raggiungere una casa della sua diagonale in una mossa oppure in due.&quot;],[&quot;Se serve un tempo in più, in un finale di cavallo lo cerca il re.&quot;,1,&quot;Il re può arrivare su una casa per strade di lunghezza diversa.&quot;]],&quot;id&quot;:&quot;sc42-15&quot;}\"></div>",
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
     "s": "1.&nbsp;Rf3",
     "tito": "Il re di guardia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/6p1/6Pk/8/6K1/5N2 w - -&quot;,&quot;sol&quot;:[&quot;g2f3&quot;],&quot;si&quot;:&quot;Il re difende, il cavallo attaccherà.&quot;,&quot;altro&quot;:&quot;Quale pezzo bianco può proteggere g4 in modo stabile?&quot;,&quot;id&quot;:&quot;sc42-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re protegge g4 e non lascia passare il re nero. Con il pedone al sicuro il cavallo è libero di andare ad attaccare g5.",
     "t": "Il re nero attacca il pedone in g4. Come lo si difende senza perdere la vittoria?"
    },
    {
     "l": 2,
     "s": "1.&nbsp;Re2 (anche Rg2)",
     "tito": "Passare la mossa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/3p4/8/3Pk3/5N2/5K2/8 w - -&quot;,&quot;sol&quot;:[&quot;f2e2&quot;,&quot;f2g2&quot;],&quot;si&quot;:&quot;Il cavallo è ancora difeso e tocca al Nero, che deve cedere qualcosa.&quot;,&quot;no&quot;:{&quot;f2g3&quot;:&quot;Il cavallo resta difeso, ma il re nero entra in e3 e la vittoria sfuma.&quot;,&quot;f2g1&quot;:&quot;Il cavallo resta senza difesa e il re nero lo cattura.&quot;,&quot;f2f1&quot;:&quot;Il cavallo resta senza difesa e il re nero lo cattura.&quot;,&quot;f2e1&quot;:&quot;Il cavallo resta senza difesa e il re nero lo cattura.&quot;,&quot;d4d5&quot;:&quot;Il re nero cattura il pedone e la vittoria sfuma.&quot;},&quot;altro&quot;:&quot;È il re che deve muovere, restando accanto al cavallo.&quot;,&quot;id&quot;:&quot;sc42-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Da e2 e da g2 il re protegge ancora il cavallo e non cambia niente nella posizione. Il Nero, invece, deve muovere e ogni sua mossa peggiora qualcosa.",
     "t": "Il cavallo non può perdere un tempo, il re sì. Trova una mossa che lasci tutto com’è e obblighi il Nero a muovere."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Cf6",
     "tito": "Il cavallo ben piantato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4N3/5k1p/8/4K1P1/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;e8f6&quot;],&quot;si&quot;:&quot;Il cavallo è al sicuro e il pedone in h7 è sotto attacco.&quot;,&quot;altro&quot;:&quot;Cerca una casa protetta da cui il cavallo dia fastidio al pedone nero.&quot;,&quot;id&quot;:&quot;sc42-18&quot;}\"></div>",
     "nr": 1,
     "sv": "In f6 il cavallo è protetto due volte, dal re e dal pedone, e attacca h7. Il Nero non può difendere il suo ultimo pedone senza perdere terreno.",
     "t": "Il cavallo in e8 è attaccato. Trova l’unica casa giusta."
    },
    {
     "l": 1,
     "s": "1.&nbsp;Rxb7 Rxc2 2.&nbsp;a4",
     "tito": "Prendi e lascia prendere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p6/2K5/8/8/P7/2N5/3k4 w - -&quot;,&quot;linea&quot;:[&quot;c6b7&quot;,&quot;d1c2&quot;,&quot;a3a4&quot;],&quot;si&quot;:&quot;Il pedone a arriva in a8 senza che nessuno lo fermi.&quot;,&quot;altro&quot;:&quot;Conta le case fra il re nero e il pedone in a3.&quot;,&quot;id&quot;:&quot;sc42-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco dà il cavallo per il pedone. Dopo la cattura in c2 il re nero è fuori dal quadrato del pedone a.",
     "t": "Il cavallo in c2 è attaccato. Trova le due mosse che vincono."
    },
    {
     "l": 3,
     "s": "1.&nbsp;Cd4",
     "tito": "Un cavallo in cambio della corsa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3K4/1p6/2N5/1Pk5/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;c6d4&quot;],&quot;si&quot;:&quot;Se il Nero cattura, b6 blocca il pedone in b7 e il re bianco lo va a prendere.&quot;,&quot;altro&quot;:&quot;Il cavallo può difendere b5 da dietro.&quot;,&quot;id&quot;:&quot;sc42-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo protegge b5 da dietro. Se il re nero lo cattura, il pedone va in b6 e fissa quello nero in b7. Il re bianco arriva in c7, prende in b7 e promuove. Se dopo la cattura il Bianco si avvicinasse in d7, il Nero giocherebbe b6 e vincerebbe lui.",
     "t": "Il cavallo e il pedone in b5 sono attaccati. Trova l’unica mossa che vince."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Rd7 Rxg5 2.&nbsp;Rxd6",
     "tito": "Il pedone vale di più",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4K3/8/3p4/6N1/4Pk2/8/8/8 w - -&quot;,&quot;linea&quot;:[&quot;e8d7&quot;,&quot;f4g5&quot;,&quot;d7d6&quot;],&quot;si&quot;:&quot;Resta un finale di re e pedone vinto, con il re bianco davanti al pedone.&quot;,&quot;altro&quot;:&quot;Se cade il pedone nero, il tuo pedone in e4 diventa passato.&quot;,&quot;id&quot;:&quot;sc42-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re va a prendere il pedone in d6 e lascia il cavallo. Dopo la cattura in g5 il re nero è troppo lontano, e il pedone e avanza sostenuto dal re.",
     "t": "Il re nero attacca il cavallo e il pedone. Quale pezzo si lascia?"
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 1,
     "s": "1…&nbsp;Cg4",
     "tito": "Il sacrificio che salva",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;4k3/8/8/7P/8/8/3N2Kn/8 b - -&quot;,&quot;sol&quot;:[&quot;h2g4&quot;],&quot;si&quot;:&quot;Il pedone non può passare da h6.&quot;,&quot;altro&quot;:&quot;Il cavallo deve controllare la prossima casa del pedone.&quot;,&quot;id&quot;:&quot;sc42-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Da g4 il cavallo controlla h6. Se il pedone avanza il cavallo lo cattura, e il Bianco resta con re e cavallo, che non bastano per vincere. Anche se il Bianco riprendesse sarebbe patta.",
     "t": "Il cavallo nero è attaccato e il pedone h vuole correre. Trova l’unica mossa che pareggia."
    },
    {
     "l": 1,
     "s": "1.&nbsp;Ce2 (anche Ce6)",
     "tito": "Cambiare i cavalli",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;k7/8/8/5K2/3N2P1/7n/8/8 w - -&quot;,&quot;sol&quot;:[&quot;d4e2&quot;,&quot;d4e6&quot;],&quot;si&quot;:&quot;Alla prossima mossa il cavallo va in f4. Senza cavalli il pedone si promuove facilmente.&quot;,&quot;no&quot;:{&quot;g4g5&quot;:&quot;Il cavallo nero cattura il pedone, e la partita è patta.&quot;,&quot;d4f3&quot;:&quot;Da qui il cavallo sorveglia g5, ma non scaccia quello nero da h3.&quot;},&quot;altro&quot;:&quot;Da quale casa, vicina al tuo re, il cavallo attaccherebbe quello in h3?&quot;,&quot;id&quot;:&quot;sc42-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo vuole andare in f4 e offrire il cambio. Con il re nero lontano, il pedone accompagnato dal re arriva sempre in ottava traversa, quindi il Nero non può accettare e il suo cavallo deve lasciare h3. La stessa casa f4 si raggiunge anche da e6.",
     "t": "Il cavallo nero in h3 controlla g5 e ferma il pedone. Prepara con il tuo cavallo un’offerta di cambio."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Cc6",
     "tito": "Chiudere due porte",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/NPK5/k7/8/2n5/8 w - -&quot;,&quot;sol&quot;:[&quot;a5c6&quot;],&quot;si&quot;:&quot;Il cavallo nero non riesce più a fermare il pedone.&quot;,&quot;no&quot;:{&quot;b5b6&quot;:&quot;Il re nero cattura il cavallo in a5 e la partita è patta.&quot;},&quot;altro&quot;:&quot;Il cavallo nero vorrebbe passare da b4 o da d4.&quot;,&quot;id&quot;:&quot;sc42-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Da c6 il cavallo controlla b4 e d4, le case da cui il cavallo nero tornerebbe a sorvegliare il pedone. Adesso il pedone avanza. Con b6 immediato il re nero prenderebbe il cavallo in a5.",
     "t": "Il tuo cavallo è attaccato. Trova la mossa che toglie anche le case migliori a quello nero."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Cf3+",
     "tito": "Scacco e pedone al sicuro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/8/6P1/7k/8/3N2nK/8 w - -&quot;,&quot;sol&quot;:[&quot;d2f3&quot;],&quot;si&quot;:&quot;Il pedone è difeso e il cavallo nero resta attaccato.&quot;,&quot;no&quot;:{&quot;h2g2&quot;:&quot;Il re nero cattura in g5 e resta un cavallo solo, che non basta.&quot;},&quot;altro&quot;:&quot;Prima di prendere il cavallo, metti al sicuro il pedone.&quot;,&quot;id&quot;:&quot;sc42-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco difende g5 da dietro e allontana il re nero. Se il Bianco catturasse subito in g2, il re nero prenderebbe il pedone.",
     "t": "Il re nero attacca g5 e il cavallo nero è attaccato dal re bianco. Trova l’unica mossa che vince."
    },
    {
     "l": 3,
     "s": "1…&nbsp;Cf8 2.&nbsp;g7 Ce6+",
     "tito": "Una casa che non sembra buona",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/3n4/6P1/6K1/3k4/2N5/8/8 b - -&quot;,&quot;linea&quot;:[&quot;d7f8&quot;,&quot;g6g7&quot;,&quot;f8e6&quot;],&quot;si&quot;:&quot;Il cavallo catturerà il pedone in g7 e la partita sarà patta.&quot;,&quot;altro&quot;:&quot;Da quale casa il cavallo attacca g6 e prepara uno scacco?&quot;,&quot;id&quot;:&quot;sc42-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo attacca g6. Se il pedone avanza in g7, il cavallo salta in e6 con scacco e poi lo cattura. È un doppio attacco al re e al pedone.",
     "t": "Il pedone in g6 sta per passare. Il Nero ha una sola difesa. Trovala, insieme alla mossa che la completa."
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "d6",
     "tito": "Dove vuole andare?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqk2r/p4ppp/2p1p3/1p1nP1N1/P1pP4/2P5/3B1PPP/R2QKB1R b KQkq - 1 10&quot;,&quot;sol&quot;:[&quot;d6&quot;],&quot;si&quot;:&quot;La casa d6 è rimasta senza difensori.&quot;,&quot;aiuto&quot;:&quot;È una casa scura, vicina al re nero, che il cavallo raggiunge da e4.&quot;,&quot;id&quot;:&quot;sc42-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo passa da e4 e arriva in d6. Dopo il cambio in c3 il Nero non ha più l’alfiere camposcuro, e nessun pezzo può scacciare facilmente il cavallo da quella casa.",
     "t": "Dopo 10. Cg5 il cavallo minaccia di passare da e4. Quale casa debole vuole raggiungere? Toccala."
    },
    {
     "l": 2,
     "s": "11.&nbsp;Df3",
     "tito": "Una cattura avvelenata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqk2r/p4ppp/2p1p3/1p2P1N1/P1pP4/2n5/3B1PPP/R2QKB1R w KQkq - 0 11&quot;,&quot;sol&quot;:[&quot;d1f3&quot;],&quot;si&quot;:&quot;Due minacce in una sola mossa.&quot;,&quot;no&quot;:{&quot;d1h5&quot;:&quot;Minaccia matto in f7, ma il Nero si difende con De7. Cerca una mossa che attacchi anche il cavallo in c3.&quot;},&quot;altro&quot;:&quot;Quale mossa di donna attacca due punti insieme?&quot;,&quot;id&quot;:&quot;sc42-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna attacca il cavallo in c3 e minaccia matto in f7, dove agisce anche il cavallo da g5. Il Nero non può parare tutto.",
     "t": "Supponiamo che alla decima mossa il Nero catturi in c3. Trova la risposta più forte."
    },
    {
     "l": 2,
     "s": "Difende f7 e attacca e6, g7 e h6.",
     "tito": "Una donna, molti compiti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnb1q2r/3k1Np1/p1p1p1Qp/1p6/P1pP4/2P5/3B1PPP/R3K2R b KQ - 4 17&quot;,&quot;sol&quot;:[&quot;f7&quot;,&quot;e6&quot;,&quot;g7&quot;,&quot;h6&quot;],&quot;si&quot;:&quot;Un solo pezzo svolge quattro compiti.&quot;,&quot;aiuto&quot;:&quot;Segui le linee che partono da g6. Una casa è del Bianco, tre sono del Nero.&quot;,&quot;id&quot;:&quot;sc42-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in f7 è entrato molto in profondità e ha bisogno di un difensore. Dalla casa g6 la donna lo protegge e insieme attacca i pedoni e6, g7 e h6, cioè lavora per tutti.",
     "t": "Alekhine ha portato la donna in g6. Tocca il pezzo bianco che difende nel campo nero e i tre pedoni neri che attacca."
    },
    {
     "l": 2,
     "s": "27.&nbsp;Ta7+ Rc6 28.&nbsp;De4#",
     "tito": "Il finale mancato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;b3q1r1/3k2p1/3Bp1Qp/1pP1n3/2p5/2P5/5PPP/R5K1 w - - 0 27&quot;,&quot;linea&quot;:[&quot;a1a7&quot;,&quot;d7c6&quot;,&quot;g6e4&quot;],&quot;si&quot;:&quot;Torre, donna, alfiere e pedone lavorano insieme.&quot;,&quot;altro&quot;:&quot;Comincia dalla torre.&quot;,&quot;id&quot;:&quot;sc42-30&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre dà scacco sulla settima traversa. Il re nero va in c6 e la donna dà matto da e4. L’alfiere in d6 e il pedone in c5 gli tolgono le ultime case.",
     "t": "Bogoljubov abbandonò. Se avesse catturato in e5, come avrebbe vinto Alekhine?"
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 1,
     "s": "1.&nbsp;Ce7+",
     "tito": "Il re deve spostarsi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/6P1/6NK/8/4n3/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;g6e7&quot;],&quot;si&quot;:&quot;Il re lascia g8 e il pedone si promuove, protetto dal cavallo.&quot;,&quot;altro&quot;:&quot;Quale salto del cavallo dà scacco al re in g8?&quot;,&quot;id&quot;:&quot;sc42-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco costringe il re nero ad andare in f7, l’unica casa libera. A quel punto il pedone si promuove in g8, una casa che il cavallo controlla da e7.",
     "t": "Il re nero blocca il pedone. Come lo si caccia?"
    },
    {
     "l": 2,
     "s": "1.&nbsp;Rh8",
     "tito": "Quale casa per il re?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/6PK/5k1N/6n1/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;h7h8&quot;],&quot;si&quot;:&quot;La casa g8 è libera e controllata dal cavallo.&quot;,&quot;no&quot;:{&quot;h7g8&quot;:&quot;Il re occupa proprio la casa di promozione.&quot;},&quot;altro&quot;:&quot;Dove deve arrivare il pedone?&quot;,&quot;id&quot;:&quot;sc42-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re deve rispondere allo scacco. In g8 bloccherebbe il proprio pedone e il re nero lo chiuderebbe. In h8 lascia libera g8, che il cavallo in h6 controlla.",
     "t": "Il cavallo nero dà scacco. Dove va il re per vincere?"
    },
    {
     "l": 1,
     "s": "1…&nbsp;Cd7",
     "tito": "Guardia alla casa b8",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/1P6/5k2/1N2n3/K7/8/8/8 b - -&quot;,&quot;sol&quot;:[&quot;e5d7&quot;],&quot;si&quot;:&quot;Il re nero è abbastanza vicino per proteggere il cavallo.&quot;,&quot;no&quot;:{&quot;e5c6&quot;:&quot;Il cavallo controlla b8, ma è lontano dal re nero e il Bianco riesce a scacciarlo.&quot;},&quot;altro&quot;:&quot;Due case del cavallo controllano b8. Quale è più vicina al tuo re?&quot;,&quot;id&quot;:&quot;sc42-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Da d7 il cavallo controlla b8. Se il pedone si promuove subito, il cavallo cattura la nuova donna, e con re e cavallo il Bianco non può vincere.",
     "t": "Tocca al Nero. Trova l’unica mossa che pareggia."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Ce6+",
     "tito": "Scacco e doppio attacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/6PN/8/6n1/3K4/5k2/8/8 b - -&quot;,&quot;sol&quot;:[&quot;g5e6&quot;],&quot;si&quot;:&quot;Scacco e attacco al pedone con la stessa mossa.&quot;,&quot;no&quot;:{&quot;g5h7&quot;:&quot;Il pedone si promuove subito.&quot;},&quot;altro&quot;:&quot;Serve una mossa che guadagni un tempo.&quot;,&quot;id&quot;:&quot;sc42-34&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco al re in d4 e attacca il pedone in g7. Alla mossa successiva lo cattura. Se il Nero prendesse prima il cavallo in h7, il pedone si promuoverebbe.",
     "t": "Il pedone in g7 sta per promuoversi. Trova la mossa che salva il Nero."
    },
    {
     "l": 2,
     "s": "59.&nbsp;Rb7 Ce3 60.&nbsp;c7+",
     "tito": "Il re apre la strada",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4k3/1KP5/8/6P1/8/6n1/8 b - -&quot;,&quot;prima&quot;:&quot;e7d8&quot;,&quot;linea&quot;:[&quot;b6b7&quot;,&quot;g2e3&quot;,&quot;c6c7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re controlla c8 e il pedone non si ferma più.&quot;,&quot;id&quot;:&quot;sc42-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re in b7 controlla c8 e c7, le case che il pedone deve attraversare. Il cavallo nero è troppo lontano, e la spinta in c7 con scacco obbliga il re nero ad allontanarsi.",
     "t": "Il pedone in c6 è a due passi dalla promozione. Dove va il re?",
     "tag": "Lichess 5GZUg"
    },
    {
     "l": 3,
     "s": "53.&nbsp;Cc6+ Re6 54.&nbsp;Cb8 Cxb8 55.&nbsp;f8=D",
     "tito": "Un salto in fondo alla scacchiera",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3nkPKp/8/p7/3N4/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;a5a4&quot;,&quot;linea&quot;:[&quot;d4c6&quot;,&quot;e7e6&quot;,&quot;c6b8&quot;,&quot;d7b8&quot;,&quot;f7f8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo nero è stato attirato in b8 e il pedone è diventato donna.&quot;,&quot;id&quot;:&quot;sc42-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in c6 manda il re nero in e6. Poi il cavallo si offre in b8, una deviazione. Il cavallo nero in d7 è l’unico pezzo che sorveglia f8, e se cattura il pedone si promuove.",
     "t": "Il cavallo in d7 sorveglia la casa f8. Trova il modo di allontanarlo.",
     "tag": "Lichess fl0S3"
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 2,
     "s": "3…&nbsp;Cxb5+ 4.&nbsp;Cxb5+ Rxc6",
     "tito": "Una spinta da punire",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/2k5/8/1PP5/3K4/n1N5/8/8 w - - 1 3&quot;,&quot;prima&quot;:&quot;c5c6&quot;,&quot;linea&quot;:[&quot;a3b5&quot;,&quot;c3b5&quot;,&quot;c7c6&quot;],&quot;si&quot;:&quot;Un cavallo in cambio di due pedoni, e il Bianco non può più vincere.&quot;,&quot;altro&quot;:&quot;Il cavallo può prendere un pedone e il re l’altro.&quot;,&quot;id&quot;:&quot;sc42-37&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in c6 perde tutti e due i pedoni per il cavallo. Al Bianco resta un cavallo solo, che non basta per vincere. Doveva giocare prima il re in d5.",
     "t": "Il Bianco ha avuto fretta e ha spinto in c6. Giochi con il Nero. Trova le due mosse che danno la patta."
    },
    {
     "l": 2,
     "s": "65.&nbsp;Rh7 Cd6 66.&nbsp;g7+",
     "tito": "Fianco a fianco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5k2/8/5PPK/8/8/6n1/8/8 b - -&quot;,&quot;prima&quot;:&quot;g3f5&quot;,&quot;linea&quot;:[&quot;h6h7&quot;,&quot;f5d6&quot;,&quot;g6g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re sostiene il pedone fino in ottava traversa.&quot;,&quot;id&quot;:&quot;sc42-38&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re va in h7 e controlla g7 e g8. Dopo la risposta del cavallo il pedone avanza in g7 con scacco e il re nero non può più bloccarlo.",
     "t": "I pedoni sono uniti in sesta traversa. Trova la mossa che prepara la spinta decisiva.",
     "tag": "Lichess UHWHB"
    },
    {
     "l": 2,
     "s": "36.&nbsp;h5 gxh5 37.&nbsp;gxh5",
     "tito": "Un colpo di pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p2/kp4p1/4P1P1/6PP/8/n5K1/8 b - -&quot;,&quot;prima&quot;:&quot;a2c3&quot;,&quot;linea&quot;:[&quot;h4h5&quot;,&quot;g6h5&quot;,&quot;g4h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone h è passato e il cavallo è dall’altra parte della scacchiera.&quot;,&quot;id&quot;:&quot;sc42-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Con h5 il Bianco cambia un pedone e ottiene un passato sulla colonna h. Il cavallo nero in c3 è lontano dal lato di re.",
     "t": "Il cavallo nero è lontano. Come si crea un pedone passato?",
     "tag": "Lichess l0ywt"
    },
    {
     "l": 3,
     "s": "49.&nbsp;a7+ Ra8 50.&nbsp;b7+ Rxa7 51.&nbsp;Rc7 h2 52.&nbsp;b8=D+",
     "tito": "Il pedone che sale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k6/8/PPK5/8/8/4n2p/8/8 b - -&quot;,&quot;prima&quot;:&quot;e3c4&quot;,&quot;linea&quot;:[&quot;a6a7&quot;,&quot;b8a8&quot;,&quot;b6b7&quot;,&quot;a8a7&quot;,&quot;c6c7&quot;,&quot;h3h2&quot;,&quot;b7b8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un pedone si è sacrificato per far passare l’altro.&quot;,&quot;id&quot;:&quot;sc42-40&quot;}\"></div>",
     "nr": 1,
     "sv": "I due pedoni danno scacco uno dopo l’altro. Il re nero prende in a7, ma il re bianco va in c7 e il pedone b si promuove. Il pedone nero arriva tardi.",
     "t": "I pedoni a e b sono in sesta traversa. Quale parte per primo?",
     "tag": "Lichess 4lfqM"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Con due pedoni in più, di solito si vince.&quot;,1,&quot;Il cavallo può sacrificarsi per uno solo.&quot;],[&quot;Due pedoni uniti vanno spinti il più in fretta possibile.&quot;,0,&quot;Una spinta affrettata può farli cadere tutti e due.&quot;],[&quot;Re e cavallo contro re è patta.&quot;,1,&quot;Per questo chi difende cerca di eliminare l’ultimo pedone.&quot;],[&quot;I pedoni uniti sono più facili da bloccare di quelli isolati.&quot;,0,&quot;Si proteggono a vicenda e possono avanzare insieme.&quot;]],&quot;id&quot;:&quot;sc42-41&quot;}\"></div>",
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
     "s": "c3",
     "tito": "Il punto da colpire",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/8/2p5/1p1p4/1P1P4/p1P1k3/1nK5/2N5 b - -&quot;,&quot;sol&quot;:[&quot;c3&quot;],&quot;si&quot;:&quot;Il pedone in c3 protegge gli altri due.&quot;,&quot;aiuto&quot;:&quot;La base della catena è il pedone che protegge gli altri e non è protetto da un pedone.&quot;,&quot;id&quot;:&quot;sc42-42&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco protegge soltanto c3, che a sua volta protegge b4 e d4. Se cade c3 cadono anche gli altri.",
     "t": "I pedoni bianchi formano una catena. Tocca il pedone che ne è la base."
    },
    {
     "l": 2,
     "s": "10…&nbsp;c5 (anche d2+)",
     "tito": "Un regalo da rifiutare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/8/2p5/1p6/1P6/2kp4/p1N5/2K5 b - - 1 10&quot;,&quot;sol&quot;:[&quot;c6c5&quot;,&quot;d3d2&quot;],&quot;si&quot;:&quot;Niente stallo, e i pedoni neri non si fermano più.&quot;,&quot;no&quot;:{&quot;d3c2&quot;:&quot;È stallo. Il re bianco non ha case e il pedone b4 è bloccato.&quot;},&quot;altro&quot;:&quot;Conta le mosse che resterebbero al Bianco, poi cerca una spinta di pedone.&quot;,&quot;id&quot;:&quot;sc42-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Se il Nero cattura in c2 il re bianco in c1 non ha case, il pedone b4 è fermo davanti a b5 ed è stallo. La spinta in c5, scelta da Maróczy, attacca b4 e apre la strada agli altri pedoni. Anche lo scacco in d2 evita la trappola.",
     "t": "Il cavallo bianco si è appena offerto in c2. Giochi con il Nero. Evita la trappola e avanza verso la vittoria."
    },
    {
     "l": 2,
     "s": "5…&nbsp;Rxd4 (anche Rxb4)",
     "tito": "Pedoni o cavallo?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;8/8/2p5/1p1p4/1P1P4/p1k5/8/N3K3 b - - 1 5&quot;,&quot;sol&quot;:[&quot;c3d4&quot;,&quot;c3b4&quot;],&quot;si&quot;:&quot;Il re attivo e i pedoni valgono più del cavallo.&quot;,&quot;no&quot;:{&quot;c3b2&quot;:&quot;Il cavallo in a1 cadrebbe, ma il re bianco arriverebbe in c1 e in c2 e chiuderebbe il tuo nell’angolo.&quot;,&quot;a3a2&quot;:&quot;Il pedone non scappa. Prima conviene catturare un altro pedone bianco.&quot;},&quot;altro&quot;:&quot;Il re può catturare un altro pedone.&quot;,&quot;id&quot;:&quot;sc42-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha già dato il cavallo, e ora il suo re raccoglie i pedoni. In d4 cade il secondo, e i pedoni neri avanzano insieme con l’appoggio del re. Il cavallo bianco da solo non li ferma. Con Rb2 il Nero riprenderebbe il pezzo, ma il re bianco lo chiuderebbe nell’angolo.",
     "t": "Il re nero è entrato fra i pedoni bianchi. Il cavallo in a1 sembra una preda facile, ma è una trappola. Trova la cattura giusta."
    },
    {
     "l": 3,
     "s": "34.&nbsp;h5 Rd5 35.&nbsp;h6 gxh6 36.&nbsp;gxh6",
     "tito": "Due spinte silenziose",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1k3pp1/3p4/p5P1/1p5P/3N1P2/5K2/1n6 b - -&quot;,&quot;prima&quot;:&quot;b7c6&quot;,&quot;linea&quot;:[&quot;h4h5&quot;,&quot;c6d5&quot;,&quot;h5h6&quot;,&quot;g7h6&quot;,&quot;g5h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un pedone bianco è diventato passato, lontano da tutti i pezzi neri.&quot;,&quot;id&quot;:&quot;sc42-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Le spinte in h5 e in h6 aprono la strada a un pedone passato. Il cavallo nero in b1 è lontanissimo e il re non arriva in tempo.",
     "t": "Il cavallo nero è in fondo alla scacchiera. Dove si apre la strada?",
     "tag": "Lichess awE83"
    },
    {
     "l": 3,
     "s": "48.&nbsp;a6 Rc6 49.&nbsp;b5+ Rxc5 50.&nbsp;a7",
     "tito": "Tre passi avanti",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/6p1/P1Pk1p1p/1P3P1P/2n2K2/5P2/8 b - -&quot;,&quot;prima&quot;:&quot;c3a2&quot;,&quot;linea&quot;:[&quot;a5a6&quot;,&quot;d5c6&quot;,&quot;b4b5&quot;,&quot;c6c5&quot;,&quot;a6a7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un pedone si è sacrificato e il re nero ha perso la corsa.&quot;,&quot;id&quot;:&quot;sc42-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone a parte da lontano. Lo scacco in b5 attira il re nero in c5, fuori dal cammino del pedone, che va in a7 e si promuove.",
     "t": "Il pedone a è passato. Trova le spinte che lo fanno arrivare.",
     "tag": "Lichess mavOY"
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 2,
     "s": "48.&nbsp;Cd1+ Rb3 49.&nbsp;Cxc3",
     "tito": "Uno scacco utile",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3n4/5p1p/6pP/3P2P1/1kpKNP2/8/8 b - -&quot;,&quot;prima&quot;:&quot;b3b2&quot;,&quot;linea&quot;:[&quot;e3d1&quot;,&quot;b2b3&quot;,&quot;d1c3&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone pericoloso è sparito.&quot;,&quot;id&quot;:&quot;sc42-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco al re in b2 e nello stesso tempo attacca il pedone in c3. Il re nero si sposta e il pedone cade. Senza quel pedone il Nero non ha più controgioco.",
     "t": "Il pedone nero in c3 è vicino alla promozione. Come si elimina?",
     "tag": "Lichess hHiW6"
    },
    {
     "l": 2,
     "s": "33.&nbsp;e5+ Rc7 34.&nbsp;Rxc5",
     "tito": "Il pedone che scaccia il re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p1p/2pkp1p1/2np4/3KPP2/2P2P2/3N3P/8 b - -&quot;,&quot;prima&quot;:&quot;f7f6&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;d6c7&quot;,&quot;d4c5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un pezzo intero guadagnato con una mossa di pedone.&quot;,&quot;id&quot;:&quot;sc42-48&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta in e5 dà scacco e manda il re nero lontano dal cavallo in c5, che resta senza difesa. Il re bianco lo cattura.",
     "t": "Il cavallo in c5 è protetto soltanto dal re nero. Trova la mossa che vince.",
     "tag": "Lichess kBbP3"
    },
    {
     "l": 3,
     "s": "36.&nbsp;b5 axb5 37.&nbsp;axb5 Cxb5 38.&nbsp;Rxb5",
     "tito": "Un cavallo costretto a darsi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2n1k2p/p1P3p1/2K2p2/PP5P/6P1/5P2/8 b - -&quot;,&quot;prima&quot;:&quot;e7e6&quot;,&quot;linea&quot;:[&quot;b4b5&quot;,&quot;a6b5&quot;,&quot;a4b5&quot;,&quot;c7b5&quot;,&quot;c5b5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo nero è sparito e il re bianco sostiene il pedone passato.&quot;,&quot;id&quot;:&quot;sc42-49&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco spinge in b5 e minaccia di creare altri pedoni passati. Il cavallo nero deve sacrificarsi e il re lo cattura. Resta un finale di pedoni in cui il re bianco sostiene il pedone in c6 e il Nero non riesce più a fermarlo.",
     "t": "Il pedone in c6 è forte, ma da solo non basta. Come si apre la strada al re?",
     "tag": "Lichess j6RU7"
    },
    {
     "l": 3,
     "s": "44…&nbsp;gxf4 45.&nbsp;Cc3 Rxc3",
     "tito": "Tutto in cambio di un passo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7p/8/1N4p1/5p2/3kp1P1/7P/4K3 w - -&quot;,&quot;prima&quot;:&quot;g3f4&quot;,&quot;linea&quot;:[&quot;g5f4&quot;,&quot;b5c3&quot;,&quot;d3c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;I pedoni neri uniti valgono più del cavallo.&quot;,&quot;id&quot;:&quot;sc42-50&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la cattura in f4 il Nero ha due pedoni passati uniti accanto al suo re. Il cavallo bianco si offre in c3, ma il Nero lo può prendere, perché il re bianco da solo non ferma i pedoni.",
     "t": "Il cavallo bianco è lontano dai pedoni. Trova la mossa semplice che vince.",
     "tag": "Lichess Otldm"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;In un finale di cavalli il re deve essere attivo.&quot;,1,&quot;Come nei finali di pedoni, spesso è lui a decidere.&quot;],[&quot;Cambiare i cavalli conviene sempre a chi è in vantaggio.&quot;,0,&quot;Bisogna prima calcolare il finale di pedoni che resta.&quot;],[&quot;Il cavallo soffre i pedoni passati lontani.&quot;,1,&quot;Gli servono molte mosse per attraversare la scacchiera.&quot;],[&quot;Il cavallo si può sacrificare per vincere un finale di pedoni.&quot;,1,&quot;È successo in molti esempi del capitolo.&quot;]],&quot;id&quot;:&quot;sc42-51&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc42.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Nove finali di cavallo giocati davvero. In ognuno c’è una sola mossa che vince.",
    "es": [
     {
      "l": 1,
      "s": "1.&nbsp;Cb5+ Cxb5 2.&nbsp;a8=D",
      "tito": "L’ultimo guardiano",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/P1n3pp/3N4/8/2pk4/3p4/5PPP/4K3 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;d6b5&quot;,&quot;c7b5&quot;,&quot;a7a8q&quot;],&quot;si&quot;:&quot;Un cavallo per una donna.&quot;,&quot;id&quot;:&quot;sc42-52&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in c7 è il solo pezzo che controlla a8. Lo scacco in b5 lo mette davanti a una scelta senza uscita. Se cattura, il pedone si promuove. Se il re si sposta, il Bianco prende in c7 e il pedone si promuove lo stesso.",
      "t": "Il cavallo nero controlla a8. Tocca al Bianco.",
      "tag": "Lichess Ck6yo"
     },
     {
      "l": 1,
      "s": "1…&nbsp;Cf6+ 2.&nbsp;Rf3 Rxf5",
      "tito": "Senza più difesa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/p6p/3nkN1P/P5K1/6P1/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;d5f6&quot;,&quot;g4f3&quot;,&quot;e5f5&quot;],&quot;si&quot;:&quot;Il re bianco ha dovuto abbandonare il cavallo.&quot;,&quot;id&quot;:&quot;sc42-53&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in f5 è difeso soltanto dal re in g4. Lo scacco in f6 lo costringe ad andarsene, e da nessuna delle case che gli restano può continuare a proteggere f5.",
      "t": "Il cavallo bianco in f5 è protetto solo dal suo re. Tocca al Nero.",
      "tag": "Lichess EAJZA"
     },
     {
      "l": 1,
      "s": "1…&nbsp;Ce4+ 2.&nbsp;Rg2 Cxg3",
      "tito": "Due bersagli",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5k2/p5p1/6n1/PP6/2P3N1/5K1p/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;g5e4&quot;,&quot;f2g2&quot;,&quot;e4g3&quot;],&quot;si&quot;:&quot;Il cavallo che sorvegliava h1 è stato catturato.&quot;,&quot;id&quot;:&quot;sc42-54&quot;}\"></div>",
      "nr": 1,
      "sv": "Dalla casa e4 il cavallo attacca il re in f2 e il cavallo in g3. La promozione immediata in h1 sarebbe un errore, perché il cavallo bianco catturerebbe la nuova donna.",
      "t": "Il pedone in h2 è vicino alla promozione, ma il cavallo in g3 controlla h1. Tocca al Nero.",
      "tag": "Lichess 4xum2"
     },
     {
      "l": 2,
      "s": "1.&nbsp;Cd7 Cxd7 2.&nbsp;h7",
      "tito": "La casa h7",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5n2/8/5N1P/p4K2/8/1k6/8/8 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;f6d7&quot;,&quot;f8d7&quot;,&quot;h6h7&quot;],&quot;si&quot;:&quot;Il cavallo nero ha perso di vista il pedone.&quot;,&quot;id&quot;:&quot;sc42-55&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo nero deve controllare h7. Il Bianco gli offre il proprio in d7. Se il Nero cattura, da d7 non vede più né h7 né h8. Se il cavallo si sposta in e6 o in g6, il re bianco lo prende.",
      "t": "Il pedone in h6 è fermato dal cavallo in f8. Tocca al Bianco.",
      "tag": "Lichess cgiq6"
     },
     {
      "l": 2,
      "s": "1…&nbsp;Ce5+ 2.&nbsp;Cxe5 c1=D+",
      "tito": "La casa c1",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1PK5/5pk1/2n5/3N2P1/2p5/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;c4e5&quot;,&quot;d3e5&quot;,&quot;c2c1q&quot;],&quot;si&quot;:&quot;Il pedone si promuove con scacco.&quot;,&quot;id&quot;:&quot;sc42-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Lo scacco in e5 attacca il re in c6 e il cavallo in d3. Se il cavallo bianco cattura lascia la guardia di c1. Se il re si sposta il cavallo in d3 è perduto.",
      "t": "Il cavallo bianco in d3 controlla c1. Tocca al Nero.",
      "tag": "Lichess pm1Np"
     },
     {
      "l": 2,
      "s": "1.&nbsp;Ce4+ Cxe4 2.&nbsp;b7",
      "tito": "Due passi per il pedone b",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1P1n4/2N3kp/6p1/6P1/6K1/8 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;c5e4&quot;,&quot;d6e4&quot;,&quot;b6b7&quot;],&quot;si&quot;:&quot;Il pedone non ha più ostacoli.&quot;,&quot;id&quot;:&quot;sc42-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in d6 sorveglia b7. Dopo lo scacco in e4 deve catturare o essere catturato. Da e4 non riesce più a raggiungere b8 in tempo, e il re nero è sull’altro lato della scacchiera.",
      "t": "Il pedone in b6 è sorvegliato dal cavallo in d6. Tocca al Bianco.",
      "tag": "Lichess tHB25"
     },
     {
      "l": 3,
      "s": "1.&nbsp;Cc8+ Rd8 2.&nbsp;a7 Rxc8 3.&nbsp;a8=D",
      "tito": "Togliersi di mezzo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1n6/N3k1pp/Pp2p3/3p4/1P6/8/6PP/5K2 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;a7c8&quot;,&quot;e7d8&quot;,&quot;a6a7&quot;,&quot;d8c8&quot;,&quot;a7a8q&quot;],&quot;si&quot;:&quot;Il cavallo si è spostato con scacco e il pedone è passato.&quot;,&quot;id&quot;:&quot;sc42-58&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in a7 è davanti al proprio pedone. Lo scacco in c8 libera la casa a7 senza perdere un tempo. Il re nero attacca il cavallo, ma intanto il pedone è già in a7, e il cavallo in b8 non controlla a8.",
      "t": "Il cavallo bianco ostacola il suo stesso pedone. Tocca al Bianco.",
      "tag": "Lichess BUUSS"
     },
     {
      "l": 3,
      "s": "1.&nbsp;Cc7 Cf7 2.&nbsp;Ca6+ Rc8 3.&nbsp;b7+",
      "tito": "Il re murato",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k6/8/1PK3p1/1N4np/8/8/8/8 w - -&quot;,&quot;gira&quot;:0,&quot;linea&quot;:[&quot;b5c7&quot;,&quot;g5f7&quot;,&quot;c7a6&quot;,&quot;b8c8&quot;,&quot;b6b7&quot;],&quot;si&quot;:&quot;Il re nero ha dovuto lasciare b8.&quot;,&quot;id&quot;:&quot;sc42-59&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo va in c7 e prepara lo scacco in a6. Il re bianco in c6 controlla b7 e c7, quindi il re nero ha pochissime case. La spinta immediata in b7 lascerebbe scappare la vittoria.",
      "t": "Il re nero blocca il pedone. Trova la manovra di cavallo che lo caccia.",
      "tag": "Lichess tCF95"
     },
     {
      "l": 3,
      "s": "1…&nbsp;b2 2.&nbsp;Cxb2 a3 3.&nbsp;Cc4 a2",
      "tito": "Un pedone per l’altro",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/4n1k1/4K3/p1N3PP/1p6/8/8 b - -&quot;,&quot;gira&quot;:1,&quot;linea&quot;:[&quot;b3b2&quot;,&quot;c4b2&quot;,&quot;a4a3&quot;,&quot;b2c4&quot;,&quot;a3a2&quot;],&quot;si&quot;:&quot;Il cavallo ne ha fermato uno e l’altro è arrivato in fondo.&quot;,&quot;id&quot;:&quot;sc42-60&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in c4 sorveglia sia b2 sia a3. Il Nero gli offre il pedone b. Dopo la cattura il pedone a avanza guadagnando un tempo sul cavallo, e raggiunge a2 prima che la casa a1 sia controllata.",
      "t": "Il cavallo bianco sorveglia due pedoni. Tocca al Nero. Quale si offre?",
      "tag": "Lichess fYdUd"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: finali di cavallo",
  "gruppi": [
   {
    "istr": "Venti problemi con soli re, cavalli e pedoni, dal più facile al più difficile.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1n6/1P6/8/8/1k4P1/5K2/8/8 b - -&quot;,&quot;prima&quot;:&quot;b4b5&quot;,&quot;linea&quot;:[&quot;g4g5&quot;,&quot;b5b6&quot;,&quot;g5g6&quot;,&quot;b6b7&quot;,&quot;g6g7&quot;,&quot;b8d7&quot;,&quot;g7g8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re nero va a prendere il pedone b, e intanto il pedone g attraversa la scacchiera.&quot;,&quot;id&quot;:&quot;li-FIl3n&quot;,&quot;tit&quot;:&quot;Lichess FIl3n · difficoltà 498&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2n5/8/8/1PK3k1/8/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;c8a7&quot;,&quot;linea&quot;:[&quot;b5b6&quot;,&quot;a7c8&quot;,&quot;b6b7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone avanza e il re bianco controlla le case da cui il cavallo potrebbe fermarlo.&quot;,&quot;id&quot;:&quot;li-0ym99&quot;,&quot;tit&quot;:&quot;Lichess 0ym99 · difficoltà 567&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/1P1k4/5p1p/n1PK1P1P/5P2/8 b - -&quot;,&quot;prima&quot;:&quot;a3b5&quot;,&quot;linea&quot;:[&quot;c3c4&quot;,&quot;d5c6&quot;,&quot;c4b5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La spinta in c4 dà scacco e attacca il cavallo in b5. È un doppio attacco di pedone.&quot;,&quot;id&quot;:&quot;li-86Ql5&quot;,&quot;tit&quot;:&quot;Lichess 86Ql5 · difficoltà 634&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1N4K1/8/1P1kp3/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;b6a4&quot;,&quot;linea&quot;:[&quot;e4e3&quot;,&quot;a4c5&quot;,&quot;e3e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone e avanza accanto al suo re, e il cavallo bianco arriva tardi.&quot;,&quot;id&quot;:&quot;li-gqDHB&quot;,&quot;tit&quot;:&quot;Lichess gqDHB · difficoltà 644&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/pp6/3N2k1/3p1p2/PP1Pn3/2PK4/8/8 b - -&quot;,&quot;prima&quot;:&quot;f5f4&quot;,&quot;linea&quot;:[&quot;d6e4&quot;,&quot;d5e4&quot;,&quot;d3e4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il Bianco cambia i cavalli e il re cattura il pedone in e4. Resta un finale di pedoni vinto.&quot;,&quot;id&quot;:&quot;li-Bo2LO&quot;,&quot;tit&quot;:&quot;Lichess Bo2LO · difficoltà 691&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/p2k4/Ppp3p1/2K3P1/3N1P2/8/8 w - -&quot;,&quot;prima&quot;:&quot;c4b3&quot;,&quot;linea&quot;:[&quot;c5c4&quot;,&quot;b3c2&quot;,&quot;c4d3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La spinta in c4 attacca insieme il re e il cavallo.&quot;,&quot;id&quot;:&quot;li-kdGka&quot;,&quot;tit&quot;:&quot;Lichess kdGka · difficoltà 691&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/p1k3p1/P3Kp1p/1P2pP1P/2n1N1P1/8/8 w - -&quot;,&quot;prima&quot;:&quot;e5f6&quot;,&quot;linea&quot;:[&quot;c3d5&quot;,&quot;e3d5&quot;,&quot;c6d5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo scacco costringe al cambio dei cavalli. Dopo la ripresa il re nero è al centro, vicino ai pedoni.&quot;,&quot;id&quot;:&quot;li-leNy6&quot;,&quot;tit&quot;:&quot;Lichess leNy6 · difficoltà 718&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1P2kp2/2n5/3p1p2/P4P2/5N2/1K6/8 b - -&quot;,&quot;prima&quot;:&quot;e7d7&quot;,&quot;linea&quot;:[&quot;f3e5&quot;,&quot;d7c7&quot;,&quot;e5c6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco in e5 attacca anche il cavallo in c6, l’unico pezzo che controlla la casa b8.&quot;,&quot;id&quot;:&quot;li-igxHp&quot;,&quot;tit&quot;:&quot;Lichess igxHp · difficoltà 775&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4k3/1PKn3p/8/6P1/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;d6c8&quot;,&quot;linea&quot;:[&quot;b6b7&quot;,&quot;c8d6&quot;,&quot;b7b8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone in b7 attacca anche il cavallo, e ovunque vada il cavallo non riesce più a fermarlo.&quot;,&quot;id&quot;:&quot;li-MjVhm&quot;,&quot;tit&quot;:&quot;Lichess MjVhm · difficoltà 790&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/pp6/2p2k2/4Np2/Pn1KpP1p/4P2P/2P3P1/8 w - -&quot;,&quot;prima&quot;:&quot;c2c4&quot;,&quot;linea&quot;:[&quot;b4c2&quot;,&quot;d4c3&quot;,&quot;c2e3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo scacco in c2 allontana il re bianco dal cavallo in e3, che resta senza difesa.&quot;,&quot;id&quot;:&quot;li-Un9zb&quot;,&quot;tit&quot;:&quot;Lichess Un9zb · difficoltà 917&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/P5pp/Nn1kpp2/8/3K4/5PPP/8 w - -&quot;,&quot;prima&quot;:&quot;a5c4&quot;,&quot;linea&quot;:[&quot;e5e4&quot;,&quot;d3e3&quot;,&quot;d5c4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo scacco del pedone toglie al cavallo in c4 il suo unico difensore.&quot;,&quot;id&quot;:&quot;li-CYrnR&quot;,&quot;tit&quot;:&quot;Lichess CYrnR · difficoltà 972&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4k3/7p/2N1ppp1/1P6/2n1PK2/6P1/4P2P/8 w - -&quot;,&quot;prima&quot;:&quot;c6d4&quot;,&quot;linea&quot;:[&quot;e6e5&quot;,&quot;f4f3&quot;,&quot;e5d4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone in e5 dà scacco e attacca il cavallo in d4.&quot;,&quot;id&quot;:&quot;li-sfwm9&quot;,&quot;tit&quot;:&quot;Lichess sfwm9 · difficoltà 990&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/2N2k2/3p4/3Pp3/PK6/2n5/8 b - -&quot;,&quot;prima&quot;:&quot;e4e3&quot;,&quot;linea&quot;:[&quot;b3c2&quot;,&quot;e3e2&quot;,&quot;c2d2&quot;,&quot;e2e1r&quot;,&quot;d2e1&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il Bianco cattura il cavallo e arriva in tempo per controllare il pedone nero.&quot;,&quot;id&quot;:&quot;li-xzAmV&quot;,&quot;tit&quot;:&quot;Lichess xzAmV · difficoltà 1002&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/P7/1n6/1P2K3/7k/4N1p1/8 w - -&quot;,&quot;prima&quot;:&quot;e4f3&quot;,&quot;linea&quot;:[&quot;b5d4&quot;,&quot;e2d4&quot;,&quot;g2g1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo scacco in d4 allontana il cavallo dalla casa g1.&quot;,&quot;id&quot;:&quot;li-S7QFq&quot;,&quot;tit&quot;:&quot;Lichess S7QFq · difficoltà 1060&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/5p2/1P1np3/P2n2N1/6P1/3N4/2p2PK1/8 w - -&quot;,&quot;prima&quot;:&quot;g5f3&quot;,&quot;linea&quot;:[&quot;d5f4&quot;,&quot;d3f4&quot;,&quot;c2c1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cavallo in d3 sorveglia c1. Lo scacco in f4 lo costringe a scegliere, e il pedone si promuove.&quot;,&quot;id&quot;:&quot;li-I0VaN&quot;,&quot;tit&quot;:&quot;Lichess I0VaN · difficoltà 1269&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2k5/Pn2K3/8/4P3/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;c7d8&quot;,&quot;linea&quot;:[&quot;e6d6&quot;,&quot;b6c8&quot;,&quot;d6c6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re bianco risponde allo scacco restando vicino al cavallo, che non trova più una buona casa.&quot;,&quot;id&quot;:&quot;li-BNr7c&quot;,&quot;tit&quot;:&quot;Lichess BNr7c · difficoltà 1406&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7p/6p1/3k1pP1/1pp5/4KN1P/1P6/8 w - -&quot;,&quot;prima&quot;:&quot;f3d4&quot;,&quot;linea&quot;:[&quot;f5f4&quot;,&quot;e3f4&quot;,&quot;d5d4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La spinta in f4 attira il re bianco lontano dal cavallo in d4.&quot;,&quot;id&quot;:&quot;li-FAFlE&quot;,&quot;tit&quot;:&quot;Lichess FAFlE · difficoltà 1681&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/5k2/1p6/pPnNKP2/8/8/8 w - -&quot;,&quot;prima&quot;:&quot;d4b5&quot;,&quot;linea&quot;:[&quot;c4d6&quot;,&quot;b5d6&quot;,&quot;a4a3&quot;,&quot;e4d5&quot;,&quot;a3a2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo scacco obbliga il cavallo in b5 ad allontanarsi dal pedone a, che corre.&quot;,&quot;id&quot;:&quot;li-T2oFa&quot;,&quot;tit&quot;:&quot;Lichess T2oFa · difficoltà 1686&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p6/2p1k2p/p1PnPp2/P2P3P/5K2/4N3/8 b - -&quot;,&quot;prima&quot;:&quot;b7b6&quot;,&quot;linea&quot;:[&quot;e2f4&quot;,&quot;d5f4&quot;,&quot;c5b6&quot;,&quot;f4g6&quot;,&quot;b6b7&quot;,&quot;g6e5&quot;,&quot;d4e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo bianco si sacrifica per portare via quello nero da d5, la casa da cui sorvegliava b6.&quot;,&quot;id&quot;:&quot;li-QOo9h&quot;,&quot;tit&quot;:&quot;Lichess QOo9h · difficoltà 2041&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/p7/3P1p2/5P2/4Pk2/2K5/2n5 b - -&quot;,&quot;prima&quot;:&quot;c1a2&quot;,&quot;linea&quot;:[&quot;c2b3&quot;,&quot;a2c1&quot;,&quot;b3c4&quot;,&quot;f3e4&quot;,&quot;d5d6&quot;,&quot;c1d3&quot;,&quot;d6d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re bianco scansa gli scacchi del cavallo senza mai perdere di vista il pedone d.&quot;,&quot;id&quot;:&quot;li-RI9P2&quot;,&quot;tit&quot;:&quot;Lichess RI9P2 · difficoltà 2079&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Chiediti quale casa sorveglia il cavallo avversario e come allontanarlo.&quot;},&quot;id&quot;:&quot;sc42-61&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
