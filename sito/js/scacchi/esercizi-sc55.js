/* SCACCHI, CAPITOLO 55 — testi originali. File generato da SCACCHI/generatori/cap55.py: non modificare a mano. */
LIBRO.capitoli.sc55.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "a2, b2",
     "tito": "La minoranza",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4k3/pp3ppp/2p5/3p4/3P4/4P3/PP3PPP/4K3 w - -&quot;,&quot;sol&quot;:[&quot;a2&quot;,&quot;b2&quot;],&quot;si&quot;:&quot;Due contro i tre pedoni neri a7, b7 e c6.&quot;,&quot;aiuto&quot;:&quot;Guarda il lato in cui il Bianco ha meno pedoni.&quot;,&quot;id&quot;:&quot;sc55-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Sono i soli pedoni bianchi delle colonne a, b e c. Di fronte ne hanno tre.",
     "t": "Tocca i due pedoni che guidano l’attacco di minoranza del Bianco."
    },
    {
     "l": 1,
     "s": "c6",
     "tito": "Il bersaglio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4k3/pp3ppp/2p5/3p4/3P4/4P3/PP3PPP/4K3 w - -&quot;,&quot;sol&quot;:[&quot;c6&quot;],&quot;si&quot;:&quot;È il punto su cui si regge il muro.&quot;,&quot;aiuto&quot;:&quot;Un pedone in b5 controlla a6 e c6.&quot;,&quot;id&quot;:&quot;sc55-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone c6 sostiene d5 e sta sulla colonna semiaperta del Bianco. Un pedone bianco in b5 lo attaccherebbe.",
     "t": "Tocca il pedone nero che il Bianco vuole attaccare portando un pedone in b5."
    },
    {
     "l": 1,
     "s": "12.&nbsp;b4",
     "tito": "La partenza",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 b - -&quot;,&quot;prima&quot;:&quot;f8g6&quot;,&quot;sol&quot;:[&quot;b2b4&quot;],&quot;no&quot;:{&quot;a2a4&quot;:&quot;Aiuta la spinta, ma il pedone che deve arrivare in b5 è un altro.&quot;,&quot;b2b3&quot;:&quot;Il pedone deve arrivare in b5. Con la torre alle spalle può fare subito due passi.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;b4&quot;,&quot;b5&quot;],[&quot;b5&quot;,&quot;c6&quot;,1]],&quot;r&quot;:[&quot;c6&quot;]},&quot;si&quot;:&quot;Lo scopo è lasciare all’avversario un pedone debole. Il guadagno arriva dopo, quando i pezzi lo attaccano.&quot;,&quot;altro&quot;:&quot;Quale pedone ha la torre alle spalle?&quot;,&quot;id&quot;:&quot;sc55-3&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in b1 sostiene il pedone, che andrà poi in b5 ad attaccare c6. Con due pedoni contro tre non si può sperare in un pedone passato, ma dopo i cambi resterà al Nero un pedone debole.",
     "t": "Lo sviluppo è finito e la torre è in b1. Comincia l’attacco di minoranza."
    },
    {
     "l": 1,
     "s": "1.&nbsp;d4 d5 2.&nbsp;c4 e6 3.&nbsp;Cc3 Cf6 4.&nbsp;cxd5 exd5 5.&nbsp;Ag5 Ae7 6.&nbsp;e3 0-0 7.&nbsp;Ad3 Cbd7 8.&nbsp;Dc2 Te8 9.&nbsp;Cf3 c6 10.&nbsp;0-0 Cf8 11.&nbsp;Tab1",
     "tito": "Arrivare alla struttura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1&quot;,&quot;mosse&quot;:[&quot;d2d4&quot;,&quot;d7d5&quot;,&quot;c2c4&quot;,&quot;e7e6&quot;,&quot;b1c3&quot;,&quot;g8f6&quot;,&quot;c4d5&quot;,&quot;e6d5&quot;,&quot;c1g5&quot;,&quot;f8e7&quot;,&quot;e2e3&quot;,&quot;e8g8&quot;,&quot;f1d3&quot;,&quot;b8d7&quot;,&quot;d1c2&quot;,&quot;f8e8&quot;,&quot;g1f3&quot;,&quot;c7c6&quot;,&quot;e1g1&quot;,&quot;d7f8&quot;,&quot;a1b1&quot;],&quot;note&quot;:{&quot;8&quot;:&quot;La struttura è fissata.&quot;,&quot;21&quot;:&quot;La torre sostiene il pedone b.&quot;},&quot;si&quot;:&quot;Da qui comincia l’attacco di minoranza.&quot;,&quot;id&quot;:&quot;sc55-4&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cambio in d5 alla quarta mossa crea la struttura. Le altre mosse sviluppano i pezzi e preparano la spinta del pedone b.",
     "t": "Gioca le mosse scritte, per il Bianco e per il Nero."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nella struttura di partenza la colonna c è semiaperta per il Nero.&quot;,0,&quot;Il Nero ha un pedone in c6. È semiaperta per il Bianco.&quot;],[&quot;La colonna e può servire alle torri nere.&quot;,1,&quot;Il Nero non ha più il pedone e.&quot;],[&quot;Una maggioranza può essere difficile da far avanzare.&quot;,1,&quot;Qui ogni spinta indebolisce il pedone che resta indietro.&quot;],[&quot;L’attacco di minoranza riesce anche senza l’aiuto dei pezzi.&quot;,0,&quot;I pedoni aprono le linee, poi sono i pezzi a sfruttarle.&quot;]],&quot;id&quot;:&quot;sc55-5&quot;}\"></div>",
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
     "s": "2.&nbsp;Cxb5",
     "tito": "Riprendere con un attacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3r1k1/1p1n1ppp/2pq1n2/1P1p4/3P4/2N1PN2/2Q2PPP/1RR3K1 b - -&quot;,&quot;prima&quot;:&quot;c6b5&quot;,&quot;sol&quot;:[&quot;c3b5&quot;],&quot;no&quot;:{&quot;b1b5&quot;:&quot;La torre riprende il pedone e attacca b7, ma c’è un pezzo che riprende attaccando la donna.&quot;},&quot;si&quot;:&quot;Una cattura e un attacco nella stessa mossa.&quot;,&quot;altro&quot;:&quot;Quale pezzo bianco può andare in b5 e da lì attaccare la donna?&quot;,&quot;id&quot;:&quot;sc55-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo riprende il pedone e attacca la donna in d6. Il Nero deve spostarla e il Bianco guadagna un tempo.",
     "t": "Il Nero ha catturato in b5. Riprendi in modo da attaccare subito un pezzo importante."
    },
    {
     "l": 1,
     "s": "b7, d5",
     "tito": "Due pedoni soli",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rq2r1k1/1p1n1ppp/5n2/1N1p4/3P4/4PN2/2Q2PPP/1RR3K1 w - -&quot;,&quot;sol&quot;:[&quot;b7&quot;,&quot;d5&quot;],&quot;si&quot;:&quot;Potranno essere difesi soltanto dai pezzi.&quot;,&quot;aiuto&quot;:&quot;Cerca i pedoni neri senza compagni sulle colonne vicine.&quot;,&quot;id&quot;:&quot;sc55-7&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone c ha catturato in b5 ed è sparito. Il pedone b7 e il pedone d5 non hanno più pedoni sulle colonne accanto.",
     "t": "Tocca i due pedoni neri isolati del lato di donna e del centro."
    },
    {
     "l": 2,
     "s": "3.&nbsp;Ca4",
     "tito": "Dopo il cambio in c6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3r1k1/1p1n1pp1/2Pq1n1p/3p4/3P4/2N1PN2/2Q2PPP/1RR3K1 b - -&quot;,&quot;prima&quot;:&quot;b7c6&quot;,&quot;sol&quot;:[&quot;c3a4&quot;],&quot;no&quot;:{&quot;c3e4&quot;:&quot;Da e4 si può saltare in c5, ma il pedone d5 cattura il cavallo.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;a4&quot;,&quot;c5&quot;],[&quot;c2&quot;,&quot;c6&quot;,1]],&quot;r&quot;:[&quot;c6&quot;],&quot;g&quot;:[&quot;c5&quot;]},&quot;si&quot;:&quot;Il cavallo guarda c5 e ha liberato la colonna c verso il pedone debole.&quot;,&quot;altro&quot;:&quot;Da quali case un cavallo può arrivare in c5? Quale è sicura?&quot;,&quot;id&quot;:&quot;sc55-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone c6 non ha più pedoni che lo difendano. La casa davanti a lui è c5, e il cavallo da a4 può raggiungerla. Intanto si apre la colonna c per la donna e la torre.",
     "t": "Il pedone c6 è rimasto arretrato. Avvicina un cavallo alla casa che ha davanti, c5, in modo che ci possa saltare alla mossa successiva."
    },
    {
     "l": 1,
     "s": "31…&nbsp;Cxb3 32.&nbsp;Txa7+ Txa7",
     "tito": "Il cavallo cattura e si salva",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r7/r6k/2p2ppp/np1p4/3P4/1qN1P2P/2Q2PP1/R1R3K1 w - -&quot;,&quot;prima&quot;:&quot;c2b3&quot;,&quot;linea&quot;:[&quot;a5b3&quot;,&quot;a1a7&quot;,&quot;a8a7&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-9&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo prende la donna e scopre la colonna a. Il Bianco cattura la torre in a7, il Nero riprende e ha guadagnato la donna per una torre.",
     "t": "Tocca al Nero. I pedoni a e b sono spariti, il pedone c6 è rimasto solo, ma c’è di meglio che difenderlo.",
     "tag": "Lichess lCNWs"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Dopo la cattura in b5 il pedone d5 perde il suo difensore.&quot;,1,&quot;Lo difendeva il pedone c6.&quot;],[&quot;Dopo il cambio in c6 il Bianco ha un pedone passato.&quot;,0,&quot;Ha ottenuto un bersaglio, non un pedone passato.&quot;],[&quot;Dopo i cambi il Bianco non ha pedoni deboli sul lato di donna.&quot;,1,&quot;Non ne ha più nessuno.&quot;],[&quot;La spinta in b5 vince sempre un pedone.&quot;,0,&quot;Crea un punto debole, che poi bisogna saper attaccare.&quot;]],&quot;id&quot;:&quot;sc55-10&quot;}\"></div>",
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
     "s": "1…&nbsp;Txe5",
     "tito": "Il pezzo rimasto solo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1nk1/pp2rppp/5n2/1PppN3/3P4/2NBP3/P1Q2PPP/R4RK1 w - -&quot;,&quot;prima&quot;:&quot;d4c5&quot;,&quot;sol&quot;:[&quot;e7e5&quot;],&quot;si&quot;:&quot;Il Nero guadagna un cavallo.&quot;,&quot;altro&quot;:&quot;Quale pezzo bianco ha perso il suo difensore?&quot;,&quot;id&quot;:&quot;sc55-11&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone d4 difendeva il cavallo. Dopo la cattura in c5 nessuno lo protegge e la torre lo prende.",
     "t": "Il Bianco ha spinto troppo presto e ora ha catturato in c5. Approfittane."
    },
    {
     "l": 2,
     "s": "1…&nbsp;c5",
     "tito": "La reazione al centro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1nk1/pp2rppp/2p2n2/3pN3/1P1P4/2NBP3/P1Q2PPP/R4RK1 w - -&quot;,&quot;prima&quot;:&quot;b4b5&quot;,&quot;sol&quot;:[&quot;c6c5&quot;],&quot;si&quot;:&quot;Il pedone attaccato avanza e attacca a sua volta.&quot;,&quot;altro&quot;:&quot;Il pedone c6 è attaccato. Può avanzare?&quot;,&quot;id&quot;:&quot;sc55-12&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta evita di farsi rovinare i pedoni e attacca d4, da cui dipende il cavallo in e5. Anche la cattura in b5 è giocabile, ma lascia un pedone isolato.",
     "t": "Il Bianco ha appena spinto in b5. Trova la spinta di pedone con cui il Nero contrattacca al centro."
    },
    {
     "l": 2,
     "s": "1.&nbsp;a4",
     "tito": "La mossa che manca",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2qrnk1/1p3ppp/p1p1bn2/3p4/1P1P4/2NBPN2/P1Q2PPP/1RR3K1 w - -&quot;,&quot;sol&quot;:[&quot;a2a4&quot;],&quot;no&quot;:{&quot;b4b5&quot;:&quot;È presto. Il Nero cattura con il pedone a e il Bianco non ha un pedone per riprendere.&quot;,&quot;a2a3&quot;:&quot;Il pedone difende b4, che è già difeso dalla torre, ma non aiuta la spinta in b5.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;a4&quot;,&quot;b5&quot;],[&quot;b4&quot;,&quot;b5&quot;]],&quot;r&quot;:[&quot;a6&quot;,&quot;c6&quot;]},&quot;si&quot;:&quot;Il pedone a accompagna il pedone b.&quot;,&quot;altro&quot;:&quot;Chi può aiutare il pedone b a controllare b5?&quot;,&quot;id&quot;:&quot;sc55-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il pedone nero in a6 la casa b5 è controllata due volte, da a6 e da c6. Il pedone in a4 la sostiene e, dopo i cambi, un pedone bianco potrà restare in b5.",
     "t": "Le torri sono al loro posto, ma i pedoni in a6 e in c6 controllano b5. Trova la mossa di pedone che prepara la spinta."
    },
    {
     "l": 2,
     "s": "e4",
     "tito": "La casa da non dimenticare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r2qrnk1/1p3ppp/p1p1bn2/3p4/PP1P4/2NBPN2/2Q2PPP/1RR3K1 w - -&quot;,&quot;sol&quot;:[&quot;e4&quot;],&quot;si&quot;:&quot;Per ora la controllano l’alfiere, il cavallo in c3 e la donna dietro l’alfiere.&quot;,&quot;aiuto&quot;:&quot;Il pedone d5 controlla c4 ed e4. In quale delle due arriva il cavallo?&quot;,&quot;id&quot;:&quot;sc55-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Mentre i pezzi bianchi vanno verso il lato di donna, un cavallo nero può saltare in e4, al centro, sostenuto dal pedone d5.",
     "t": "Tocca la casa della quarta traversa bianca in cui il cavallo in f6 vorrebbe saltare, sostenuto dal pedone d5."
    },
    {
     "l": 2,
     "s": "a) V · b) V · c) F · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La torre in b1 sostiene il pedone b per tutta la sua corsa.&quot;,1,&quot;Sta dietro di lui sulla stessa colonna.&quot;],[&quot;Un cavallo bianco in e5 può essere un problema quando il Nero spinge in c5.&quot;,1,&quot;Se dipende solo dal pedone d4 rischia di cadere.&quot;],[&quot;Con il pedone nero in a6 l’attacco di minoranza è impossibile.&quot;,0,&quot;Basta aggiungere il pedone a4.&quot;],[&quot;Conviene spingere in b5 il prima possibile.&quot;,0,&quot;Prima bisogna controllare la reazione in c5 e la casa e4.&quot;]],&quot;id&quot;:&quot;sc55-15&quot;}\"></div>",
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
     "s": "1.&nbsp;Cc5",
     "tito": "La casa del cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4b3/r1q3kp/2p2pp1/3p4/3P4/1N2P1P1/2Q2P1P/2R3K1 b - -&quot;,&quot;prima&quot;:&quot;c7d6&quot;,&quot;sol&quot;:[&quot;b3c5&quot;],&quot;si&quot;:&quot;Il bloccatore è al suo posto.&quot;,&quot;altro&quot;:&quot;Quale casa si trova davanti al pedone c6?&quot;,&quot;id&quot;:&quot;sc55-16&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo si ferma davanti al pedone c6 e lo blocca. Nessun pedone nero può scacciarlo, perché i pedoni b e d non controllano c5.",
     "t": "Il pedone c6 è arretrato. Porta il cavallo nella casa ideale."
    },
    {
     "l": 2,
     "s": "1.&nbsp;dxc5",
     "tito": "E se il Nero spinge?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q1nk1/1p2rbpp/p1pn1p2/1P1p4/P2P4/2NBPN2/2Q2PPP/2R1R1K1 b - -&quot;,&quot;prima&quot;:&quot;c6c5&quot;,&quot;sol&quot;:[&quot;d4c5&quot;],&quot;si&quot;:&quot;La preparazione del Bianco è servita a questo.&quot;,&quot;altro&quot;:&quot;Il pedone in c5 può essere catturato? Che cosa viene attaccato dopo la cattura?&quot;,&quot;id&quot;:&quot;sc55-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone cattura e attacca il cavallo in d6. Qui il cavallo bianco non è in e5, quindi la reazione in c5 non funziona e il Nero perde un pedone.",
     "t": "Alla mossa 20 il Nero avrebbe potuto rispondere con la spinta in c5. Trova la replica migliore."
    },
    {
     "l": 1,
     "s": "b7, d5",
     "tito": "Le debolezze di Lundin",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r2q1nk1/1p2rbpp/3n1p2/1N1p4/3P4/3BPN2/2Q2PPP/2R1R1K1 b - -&quot;,&quot;sol&quot;:[&quot;b7&quot;,&quot;d5&quot;],&quot;si&quot;:&quot;Il Nero dovrà difenderli tutti e due.&quot;,&quot;aiuto&quot;:&quot;Uno è sulla colonna b, l’altro al centro.&quot;,&quot;id&quot;:&quot;sc55-18&quot;}\"></div>",
     "nr": 1,
     "sv": "La cattura in b5 ha tolto il pedone c6. I pedoni b7 e d5 sono rimasti senza vicini.",
     "t": "Dopo la cattura del cavallo in b5, tocca i due pedoni neri isolati."
    },
    {
     "l": 1,
     "s": "1.&nbsp;Dg7#",
     "tito": "La minaccia finale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4b1k1/RQ6/4r2p/3pNqp1/3P4/4P1P1/7P/6K1 b - -&quot;,&quot;prima&quot;:&quot;h6h5&quot;,&quot;sol&quot;:[&quot;b7g7&quot;],&quot;si&quot;:&quot;Donna e torre sulla settima traversa danno matto.&quot;,&quot;altro&quot;:&quot;Una sola mossa. Chi protegge la donna in g7?&quot;,&quot;id&quot;:&quot;sc55-19&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna entra in g7, dove il re non può catturarla perché la torre in a7 la protegge lungo la settima traversa.",
     "t": "Lundin abbandonò. Se avesse mosso un pedone, come si sarebbe conclusa la partita?"
    },
    {
     "l": 2,
     "s": "27.&nbsp;Dxc6+ Rh5 28.&nbsp;Tg5+ Dxg5+ 29.&nbsp;hxg5",
     "tito": "Quando cade c6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1Q3rkp/2p5/3pPq2/3P3P/8/1P3P2/rBK3R1 b - -&quot;,&quot;prima&quot;:&quot;g7h6&quot;,&quot;linea&quot;:[&quot;b7c6&quot;,&quot;h6h5&quot;,&quot;g1g5&quot;,&quot;f5g5&quot;,&quot;h4g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-20&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna prende il pedone debole con scacco. Il re esce in h5, la torre dà scacco in g5 e il Nero deve cedere la donna.",
     "t": "Tocca al Bianco. Il pedone in c6 non è difeso e il re nero è esposto.",
     "tag": "Lichess t5PCY"
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 2,
     "s": "12.&nbsp;Cdxe4 dxe4 13.&nbsp;Axe4",
     "tito": "L’errore di Najdorf",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1r3k1/pp1nqb1p/3n1pp1/1PNp4/1Q1P4/3BP2P/3N1PP1/1RR3K1 b - -&quot;,&quot;prima&quot;:&quot;d6e4&quot;,&quot;linea&quot;:[&quot;d2e4&quot;,&quot;d5e4&quot;,&quot;d3e4&quot;],&quot;si&quot;:&quot;Il pedone è vinto e la diagonale h1-a8 è aperta.&quot;,&quot;altro&quot;:&quot;Cambia i cavalli con il pezzo che non rovina la tua posizione.&quot;,&quot;id&quot;:&quot;sc55-21&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco cambia i cavalli e prende il pedone con l’alfiere, che ora attacca b7 e, dietro, la torre in a8. Il pedone arrivato in e4 non aveva difensori.",
     "t": "Il Nero ha giocato il cavallo in e4. Guadagna un pedone."
    },
    {
     "l": 2,
     "s": "16.&nbsp;Tc8+ Txc8 17.&nbsp;Dxe7",
     "tito": "La torre che scopre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;B1r3k1/p2nqb1p/5pp1/1PR5/1Q1P4/4P2P/5PP1/1R4K1 b - -&quot;,&quot;prima&quot;:&quot;c8a8&quot;,&quot;linea&quot;:[&quot;c5c8&quot;,&quot;a8c8&quot;,&quot;b4e7&quot;],&quot;si&quot;:&quot;Un attacco di scoperta con scacco.&quot;,&quot;altro&quot;:&quot;Le due donne si guardano. Quale pezzo può spostarsi dando scacco?&quot;,&quot;id&quot;:&quot;sc55-22&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre lascia la colonna c libera e dà scacco. La torre nera deve catturarla e la donna bianca prende quella in e7, che nessuno difendeva.",
     "t": "In questa variante il Nero ha preso l’alfiere in a8. Trova il colpo che Keres aveva preparato."
    },
    {
     "l": 2,
     "s": "Ca6 oppure Ca4",
     "tito": "Se il pedone scaccia il cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3rnk1/pp2qb1p/3n1pp1/1PNp4/3P4/3BP2P/2QN1PP1/1RR3K1 b - -&quot;,&quot;prima&quot;:&quot;b7b6&quot;,&quot;sol&quot;:[&quot;c5a6&quot;,&quot;c5a4&quot;],&quot;no&quot;:{&quot;c5b3&quot;:&quot;Il cavallo si salva, ma non attacca più nulla.&quot;,&quot;c5d7&quot;:&quot;Da qui il cavallo può essere catturato da quello in f8.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;c6&quot;],&quot;g&quot;:[&quot;b5&quot;]},&quot;si&quot;:&quot;Un pedone che avanza non può più tornare a difendere le case che ha lasciato, e in c6 potranno entrare i pezzi bianchi.&quot;,&quot;altro&quot;:&quot;Sulla colonna a ci sono due buone case per il cavallo.&quot;,&quot;id&quot;:&quot;sc55-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Da a6 il cavallo entra ancora di più nel campo nero e guarda c7, da a4 attacca il pedone b6. In tutti e due i casi il pedone b, avanzando, ha lasciato senza difesa la casa c6 e il Bianco sta meglio.",
     "t": "In questa variante il Nero scaccia il cavallo con la spinta in b6. Spostalo sul bordo, in una casa da cui dà ancora fastidio sul lato di donna."
    },
    {
     "l": 2,
     "s": "36.&nbsp;Da8+ Rc7 37.&nbsp;Dxb7+ Rd8 38.&nbsp;Dxd7#",
     "tito": "Il cavallo in c5 al lavoro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2kr3r/Qp3pn1/p1p2p2/2Np2qP/3P4/4PP2/5K2/7R b - -&quot;,&quot;prima&quot;:&quot;d8d7&quot;,&quot;linea&quot;:[&quot;a7a8&quot;,&quot;c8c7&quot;,&quot;a8b7&quot;,&quot;c7d8&quot;,&quot;b7d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c5 protegge b7 e d7. La donna dà scacco in a8, cattura in b7 e poi prende la torre in d7 con matto.",
     "t": "Tocca al Bianco. Il cavallo in c5 e la donna sono già vicini al re nero. Matto in tre mosse.",
     "tag": "Lichess oChxg"
    },
    {
     "l": 3,
     "s": "28.&nbsp;Ca6+ Rc8 29.&nbsp;Cxc7 Axe5+ 30.&nbsp;dxe5",
     "tito": "Il pedone b5 e il cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k1r4/p5b1/1qp4p/1PNpP1p1/Q2P4/4nr2/P6K/1R4R1 b - -&quot;,&quot;prima&quot;:&quot;b6c7&quot;,&quot;linea&quot;:[&quot;c5a6&quot;,&quot;b8c8&quot;,&quot;a6c7&quot;,&quot;g7e5&quot;,&quot;d4e5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-25&quot;}\"></div>",
     "nr": 1,
     "sv": "La forchetta in a6 attacca re e donna. Dopo la cattura della donna il Nero prende in e5 con scacco, ma il pedone d riprende e il guadagno resta.",
     "t": "Tocca al Bianco. Il pedone in b5 e il cavallo in c5 collaborano. Trova la forchetta.",
     "tag": "Lichess k6SHE"
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "c4",
     "tito": "La casa abbandonata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4k3/1p3ppp/p1p5/3p4/1P1P4/P3P3/5PPP/4K3 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c4&quot;],&quot;si&quot;:&quot;È la meta dei cavalli neri.&quot;,&quot;aiuto&quot;:&quot;Un pedone in b3 la controllerebbe.&quot;,&quot;id&quot;:&quot;sc55-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone b è passato oltre e il pedone d non può tornare indietro. Nessun pedone bianco può più controllare c4.",
     "t": "Il Bianco ha spinto in b4. Tocca la casa della colonna c che nessun pedone bianco può più difendere e che il pedone d5 controlla."
    },
    {
     "l": 1,
     "s": "d3",
     "tito": "Il guardiano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r1bq2k1/1p2rpnp/pnp3p1/2Np4/PP1P4/3BPN2/2Q2PPP/2R2RK1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d3&quot;],&quot;per&quot;:{&quot;c2&quot;:&quot;La donna guarda c4 lungo la colonna, ma il cambio che conviene è quello del pezzo leggero.&quot;,&quot;c1&quot;:&quot;Fra la torre e c4 c’è la donna in c2.&quot;,&quot;a4&quot;:&quot;Dal bordo il pedone a4 controlla soltanto b5.&quot;},&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;d3&quot;,&quot;c4&quot;]],&quot;r&quot;:[&quot;d3&quot;]},&quot;si&quot;:&quot;Senza l’alfiere campochiaro i cavalli neri arrivano in c4 più facilmente.&quot;,&quot;aiuto&quot;:&quot;Cerca un pezzo che si muove in diagonale sulle case chiare.&quot;,&quot;id&quot;:&quot;sc55-27&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere campochiaro sorveglia c4 e cattura un cavallo che vi arriva. Alle sue spalle c’è soltanto la donna, che vale troppo per cambiarsi con un cavallo. Per questo il Nero vuole cambiare l’alfiere.",
     "t": "Il Nero vuole portare un cavallo in c4. Tocca il pezzo bianco che controlla quella casa e che conviene cambiare."
    },
    {
     "l": 1,
     "s": "7…&nbsp;Af5",
     "tito": "Il cambio giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq2k1/1p2rpnp/pnp3p1/2Np4/1P1P4/P2BPN2/2Q2PPP/2R2RK1 w - -&quot;,&quot;prima&quot;:&quot;a3a4&quot;,&quot;sol&quot;:[&quot;c8f5&quot;],&quot;si&quot;:&quot;La manovra è riuscita.&quot;,&quot;altro&quot;:&quot;In quale casa l’alfiere in c8 incontra quello in d3?&quot;,&quot;id&quot;:&quot;sc55-28&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere nero, sostenuto dal pedone g6 e dal cavallo g7, offre il cambio con quello bianco in d3. Se il Bianco cattura, il cavallo riprende e va poi in d6.",
     "t": "Tutto è pronto. Proponi il cambio degli alfieri campochiari."
    },
    {
     "l": 1,
     "s": "1…&nbsp;g6 2.&nbsp;Ca4 Ce6 3.&nbsp;Ah4 Cg7",
     "tito": "La manovra di Pirc",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;r1bqrnk1/1p2bppp/p1p2n2/3p2B1/3P4/P1NBPN2/1PQ2PPP/2R2RK1 b - -&quot;,&quot;gira&quot;:1,&quot;mosse&quot;:[&quot;g7g6&quot;,&quot;c3a4&quot;,&quot;f8e6&quot;,&quot;g5h4&quot;,&quot;e6g7&quot;],&quot;note&quot;:{&quot;1&quot;:&quot;La casa g7 è libera e il pedone sostiene f5.&quot;,&quot;3&quot;:&quot;Il cavallo è a metà strada.&quot;},&quot;si&quot;:&quot;Pedone in g6 e cavallo in g7 sostengono f5, dove andrà l’alfiere.&quot;,&quot;id&quot;:&quot;sc55-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone muove per primo, perché libera g7 e sostiene f5. Il cavallo passa da e6 e arriva in g7. Ora l’alfiere può proporre il cambio in f5.",
     "t": "Gioca le mosse scritte, per il Nero e per il Bianco. Segui il cavallo che parte da f8."
    },
    {
     "l": 2,
     "s": "a) V · b) V · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un cavallo nero in c4 protegge il pedone c6 dagli attacchi delle torri.&quot;,1,&quot;Chiude la colonna c.&quot;],[&quot;La spinta in b4 indebolisce la casa c4.&quot;,1,&quot;Il pedone b non potrà più controllarla.&quot;],[&quot;La manovra di Pirc si fa in due mosse.&quot;,0,&quot;Ne richiede sei o sette.&quot;],[&quot;Se l’alfiere bianco viene cambiato, la casa c4 è più accessibile ai cavalli neri.&quot;,1,&quot;Era il suo difensore principale.&quot;]],&quot;id&quot;:&quot;sc55-30&quot;}\"></div>",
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
     "s": "1…&nbsp;b5",
     "tito": "Fermare il pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3r1k1/1p1n1pp1/2p2q1p/3p4/1P1P2b1/1QR1PN2/4BPPP/5RK1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b7b5&quot;],&quot;si&quot;:&quot;La minoranza è ferma.&quot;,&quot;altro&quot;:&quot;Quale pedone nero può fermarsi davanti a b4?&quot;,&quot;id&quot;:&quot;sc55-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in b5 blocca quello in b4. Il cavallo in d7 potrà passare da b6 e raggiungere c4.",
     "t": "Trova la spinta che impedisce al pedone b4 di avanzare."
    },
    {
     "l": 2,
     "s": "4…&nbsp;Cb6",
     "tito": "Il cavallo in viaggio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r5k1/3n1pp1/2p1rq1p/1p1p4/1P1P4/2R1Pb2/1Q2BPPP/2R3K1 w - -&quot;,&quot;prima&quot;:&quot;e2f3&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d7b6&quot;],&quot;si&quot;:&quot;La prossima meta è c4.&quot;,&quot;altro&quot;:&quot;Da d7, quale casa conduce a c4?&quot;,&quot;id&quot;:&quot;sc55-32&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo passa da b6 per arrivare in c4. Da lì chiuderà la colonna c davanti al pedone debole.",
     "t": "Il pedone c6 è debole. Porta il cavallo verso la casa da cui lo proteggerà."
    },
    {
     "l": 2,
     "s": "1.&nbsp;a4",
     "tito": "Un fronte in più",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1r2nk1/4qppp/p1p1b3/1p1p4/1P1P4/1Q1BPN2/P4PPP/1RR3K1 w - -&quot;,&quot;sol&quot;:[&quot;a2a4&quot;],&quot;no&quot;:{&quot;a2a3&quot;:&quot;Una mossa prudente, che però non attacca nulla.&quot;,&quot;e3e4&quot;:&quot;Il pedone si offre al centro, ma il bersaglio è sul lato di donna.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;b5&quot;,&quot;c6&quot;],&quot;fr&quot;:[[&quot;a4&quot;,&quot;b5&quot;,1]]},&quot;si&quot;:&quot;La spinta nera in b5 può essere buona o cattiva, dipende dal cavallo. Qui è lontano da c4, e il Bianco sta chiaramente meglio.&quot;,&quot;altro&quot;:&quot;Quale pedone bianco può attaccare b5?&quot;,&quot;id&quot;:&quot;sc55-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo nero è in f8, troppo lontano da c4, che è controllata anche dall’alfiere in d3. Il pedone c6 resta debole, e la spinta in a4 aggiunge un secondo bersaglio, b5. Il Bianco sta meglio.",
     "t": "Il Nero ha spinto in b5 con il cavallo ancora in f8, lontano da c4. Attacca il suo pedone avanzato con una mossa di pedone."
    },
    {
     "l": 3,
     "s": "28.&nbsp;Dd6+ Rc8 29.&nbsp;Txc6+ bxc6 30.&nbsp;Aa6#",
     "tito": "Quando c6 salta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r2r1/pp1k1p2/1np2P2/2QpP2n/3P3q/3B3b/PP2NRPP/2R3K1 b - -&quot;,&quot;prima&quot;:&quot;h3g4&quot;,&quot;linea&quot;:[&quot;c5d6&quot;,&quot;d7c8&quot;,&quot;c1c6&quot;,&quot;b7c6&quot;,&quot;d3a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-34&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna dà scacco in d6 e il re torna in c8. La torre si sacrifica in c6, il pedone b deve catturarla e l’alfiere dà matto in a6.",
     "t": "Tocca al Bianco. La pressione sul pedone c6 diventa un attacco al re. Matto in tre mosse.",
     "tag": "Lichess VCSI8"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;La spinta nera in b5 rende arretrato il pedone c6.&quot;,1,&quot;Il pedone b è passato davanti e non può più difenderlo.&quot;],[&quot;Dopo la spinta in b5 il Bianco non ha più modo di attaccare c6.&quot;,0,&quot;La colonna c resta sua, se un cavallo non la chiude.&quot;],[&quot;Un cavallo in c4 blocca la colonna c.&quot;,1,&quot;È il suo compito principale.&quot;],[&quot;La spinta in a5 rende impossibile l’attacco di minoranza.&quot;,0,&quot;Lo rallenta e apre la colonna a.&quot;]],&quot;id&quot;:&quot;sc55-35&quot;}\"></div>",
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
     "s": "d4",
     "tito": "La casa da controllare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4k3/pp3ppp/8/1Pbp4/8/3BP3/P4PPP/4K3 w - -&quot;,&quot;sol&quot;:[&quot;d4&quot;],&quot;si&quot;:&quot;È la casa davanti al pedone isolato.&quot;,&quot;aiuto&quot;:&quot;Quale casa si trova davanti al pedone d5?&quot;,&quot;id&quot;:&quot;sc55-36&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone d5 è isolato e nessun pedone nero può scacciare un pezzo da d4. Chi controlla quella casa controlla la partita.",
     "t": "Dopo la spinta in c5 il Nero ha un pedone isolato. Tocca la casa per cui si combatterà."
    },
    {
     "l": 2,
     "s": "2…&nbsp;a5",
     "tito": "L’idea di Horowitz",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q1rk1/1p3ppp/p2bb1n1/1p1p4/P2P4/2NBPNP1/2Q2PP1/1R3RK1 w - -&quot;,&quot;prima&quot;:&quot;a4b5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;a6a5&quot;],&quot;no&quot;:{&quot;a6b5&quot;:&quot;Il cavallo riprende, e al Nero restano due pedoni isolati, b7 e d5.&quot;},&quot;dopo&quot;:{&quot;g&quot;:[&quot;a5&quot;],&quot;v&quot;:[&quot;a4&quot;,&quot;a3&quot;,&quot;a2&quot;,&quot;a1&quot;]},&quot;si&quot;:&quot;Diventerà pericoloso quando i pezzi saranno pochi.&quot;,&quot;altro&quot;:&quot;Un pedone nero può passare oltre quelli bianchi. Quale?&quot;,&quot;id&quot;:&quot;sc55-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulle colonne a e b il Bianco non ha pedoni che possano fermare quello in a5. Il pedone b5 lo ha già superato di fianco. In cambio il Nero lascia debole d5.",
     "t": "Il Bianco ha ripreso in b5. Invece di cambiare ancora, crea un pedone passato."
    },
    {
     "l": 3,
     "s": "8.&nbsp;Cc7",
     "tito": "Il salto del cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3r1k1/1p1n1ppp/1q1bb3/pN1p4/3P4/3BPNP1/5PP1/1RRQ2K1 b - -&quot;,&quot;prima&quot;:&quot;d7f6&quot;,&quot;sol&quot;:[&quot;b5c7&quot;],&quot;si&quot;:&quot;Un attacco di scoperta contro la donna e un doppio attacco alle torri.&quot;,&quot;altro&quot;:&quot;Che cosa succede sulla colonna b se il cavallo si sposta?&quot;,&quot;id&quot;:&quot;sc55-38&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo scopre la torre in b1, che attacca la donna, e attacca le due torri nere. Se l’alfiere cattura il cavallo, la torre prende la donna.",
     "t": "Il Nero non si è accorto della minaccia. Trova la mossa di Geller."
    },
    {
     "l": 2,
     "s": "54.&nbsp;b5 axb5 55.&nbsp;a6 Rd3 56.&nbsp;a7 Rxc3 57.&nbsp;a8=D",
     "tito": "Il pedone di torre corre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/p3p1p1/P2p4/1P1P2b1/2P2k2/4p3/4K3 b - -&quot;,&quot;prima&quot;:&quot;f3e3&quot;,&quot;linea&quot;:[&quot;b4b5&quot;,&quot;a6b5&quot;,&quot;a5a6&quot;,&quot;e3d3&quot;,&quot;a6a7&quot;,&quot;d3c3&quot;,&quot;a7a8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone b si sacrifica in b5 e allontana il pedone a6. Il pedone a5 resta libero e arriva a promozione, mentre il re nero può solo raccogliere pedoni.",
     "t": "Tocca al Bianco. Il pedone in a5 è fermo davanti a quello in a6. Liberagli la strada.",
     "tag": "Lichess giJEJ"
    },
    {
     "l": 2,
     "s": "43…&nbsp;bxa4 44.&nbsp;bxa4 a5",
     "tito": "Aspettare il momento",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p7/8/1p1p1k2/3Pp3/1PP1K3/P7/8 w - -&quot;,&quot;prima&quot;:&quot;a2a4&quot;,&quot;linea&quot;:[&quot;b5a4&quot;,&quot;b3a4&quot;,&quot;a7a5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero cambia in a4 e blocca il pedone in a5. Il re bianco deve muovere e lascia e3, oppure la spinta in c4 regala un pedone. È uno Zugzwang.",
     "t": "Tocca al Nero. Anche in un finale di pedoni la colonna a può decidere. Trova le due mosse.",
     "tag": "Lichess bNFt5"
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 3,
     "s": "11.&nbsp;Dd2",
     "tito": "Difendersi attaccando",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;R1b2rk1/6np/2p4r/3p2p1/3P1q2/3B1N2/1Q3PPP/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;g5g4&quot;,&quot;sol&quot;:[&quot;b2d2&quot;],&quot;si&quot;:&quot;Non sempre bisogna spostare il pezzo attaccato.&quot;,&quot;altro&quot;:&quot;La donna nera in f4 è difesa? Che cosa succede in c8 se le donne si cambiano?&quot;,&quot;id&quot;:&quot;sc55-41&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna difende d4 e attacca quella nera. Se il Nero prende il cavallo, il Bianco cambia le donne e poi cattura l’alfiere in c8 con scacco, raggiungendo la parità.",
     "t": "Il cavallo in f3 è attaccato. Trova la mossa che tiene insieme la posizione."
    },
    {
     "l": 2,
     "s": "15.&nbsp;Db4+",
     "tito": "Il rovescio della medaglia",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5k2/6np/2p2q1r/3p1BN1/3P2p1/8/3Q1PPP/4R1K1 b - -&quot;,&quot;prima&quot;:&quot;f6f5&quot;,&quot;sol&quot;:[&quot;d2b4&quot;],&quot;dopo&quot;:{&quot;r&quot;:[&quot;f8&quot;],&quot;fr&quot;:[[&quot;b4&quot;,&quot;f8&quot;,1]]},&quot;si&quot;:&quot;È il prezzo di ogni avanzata dei pedoni dell’arrocco.&quot;,&quot;altro&quot;:&quot;Quale diagonale porta alla casa f8? Il pezzo che ti serve è la donna.&quot;,&quot;id&quot;:&quot;sc55-42&quot;}\"></div>",
     "nr": 1,
     "sv": "I pedoni f e g avanzati non proteggono più il re. La donna entra sulla diagonale da a3 a f8 e il Nero deve difendersi.",
     "t": "I pedoni f e g del Nero sono avanzati e il suo re è scoperto. Dai scacco lungo una diagonale."
    },
    {
     "l": 3,
     "s": "11.&nbsp;Cf2",
     "tito": "Una cattura troppo ingorda",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2qr1k1/1p4pp/p1p5/3bBpb1/3PN3/4P3/PPQ3PP/1BR2RK1 b - -&quot;,&quot;prima&quot;:&quot;g5e3&quot;,&quot;sol&quot;:[&quot;e4f2&quot;],&quot;no&quot;:{&quot;f1f2&quot;:&quot;La torre si interpone, ma il cavallo in e4 rimane attaccato.&quot;,&quot;g1h1&quot;:&quot;Il cavallo in e4 rimane attaccato dal pedone f5.&quot;},&quot;si&quot;:&quot;Il cavallo attaccato para lo scacco.&quot;,&quot;altro&quot;:&quot;Quale pezzo bianco è attaccato? Può essere lui a parare lo scacco?&quot;,&quot;id&quot;:&quot;sc55-43&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo si interpone e non è più attaccato. Il Bianco resta con un pezzo in più per un pedone.",
     "t": "Il Nero ha preso in e3 con scacco invece di riprendere il cavallo in e4. Trova la risposta che conserva il pezzo in più."
    },
    {
     "l": 1,
     "s": "29…&nbsp;Dxh4+ 30.&nbsp;gxh4 Txh4+ 31.&nbsp;Dh3 Txh3#",
     "tito": "Donna e torre sulla colonna h",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/pb4pp/1pp4r/3p3q/3P4/1P2PpP1/P4P1P/R4QRK w - -&quot;,&quot;prima&quot;:&quot;h2h4&quot;,&quot;linea&quot;:[&quot;h5h4&quot;,&quot;g3h4&quot;,&quot;h6h4&quot;,&quot;f1h3&quot;,&quot;h4h3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-44&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre in h6 e la donna in h5 sono schierate come nel contrattacco descritto. La donna si sacrifica in h4, la torre riprende con scacco e dà matto in h3.",
     "t": "Tocca al Nero. Donna e torre sono già sulla colonna h. Matto in tre mosse.",
     "tag": "Lichess IsbXo"
    },
    {
     "l": 2,
     "s": "24…&nbsp;Txf1+ 25.&nbsp;Cxf1 Df2+ 26.&nbsp;Rh1 Dxf1#",
     "tito": "Il re senza difensori",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/1p1Q2p1/p1p4p/3p4/3P4/4P1bP/PPqN2P1/R1B1R1K1 w - -&quot;,&quot;prima&quot;:&quot;e1f1&quot;,&quot;linea&quot;:[&quot;f8f1&quot;,&quot;d2f1&quot;,&quot;c2f2&quot;,&quot;g1h1&quot;,&quot;f2f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-45&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura in f1 con scacco. Il cavallo riprende e la donna entra in f2, poi in f1 dà matto.",
     "t": "Tocca al Nero. I pezzi bianchi sono lontani dal loro re. Matto in tre mosse.",
     "tag": "Lichess wqlxi"
    },
    {
     "l": 2,
     "s": "26…&nbsp;Dxb1+ 27.&nbsp;Df1 Ah2+ 28.&nbsp;Rxh2 Dxf1",
     "tito": "Un cambio che attira la donna",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/p1b2pp1/2p4p/3p1q2/P2P4/B3P2P/4QPP1/1r3RK1 w - -&quot;,&quot;prima&quot;:&quot;f1b1&quot;,&quot;linea&quot;:[&quot;f5b1&quot;,&quot;e2f1&quot;,&quot;c7h2&quot;,&quot;g1h2&quot;,&quot;b1f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-46&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera cattura la torre in b1 e, dopo l’interposizione in f1, l’alfiere dà scacco in h2. Il re deve prenderlo e la donna bianca resta senza difesa.",
     "t": "Tocca al Nero. La donna bianca dovrà difendere la prima traversa. Costringi il re ad abbandonarla.",
     "tag": "Lichess fA3T5"
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 1,
     "s": "a7, b7",
     "tito": "La minoranza nera",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4k3/pp3ppp/4p3/3p4/3P4/2P5/PP3PPP/4K3 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;a7&quot;,&quot;b7&quot;],&quot;si&quot;:&quot;Avanzeranno contro c3.&quot;,&quot;aiuto&quot;:&quot;Conta i pedoni sulle colonne a, b e c.&quot;,&quot;id&quot;:&quot;sc55-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Contro i pedoni bianchi a2, b2 e c3 il Nero ha soltanto a7 e b7.",
     "t": "Tocca i due pedoni neri che possono guidare l’attacco di minoranza."
    },
    {
     "l": 2,
     "s": "16…&nbsp;bxc3",
     "tito": "Lasciare un bersaglio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1r3rk1/p4ppp/2nqpn2/3p4/1p1P4/1QPBRN2/PP3PPP/4R1K1 w - -&quot;,&quot;prima&quot;:&quot;f3e5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;b4c3&quot;],&quot;no&quot;:{&quot;c6e5&quot;:&quot;Il Bianco riprende con il pedone d e attacca insieme la donna e il cavallo in f6.&quot;},&quot;dopo&quot;:{&quot;r&quot;:[&quot;c3&quot;],&quot;fr&quot;:[[&quot;b2&quot;,&quot;c3&quot;]]},&quot;si&quot;:&quot;Dopo la ripresa con il pedone b, nessun pedone bianco potrà difendere c3.&quot;,&quot;altro&quot;:&quot;Il pedone b4 è arrivato fin lì per attaccare c3.&quot;,&quot;id&quot;:&quot;sc55-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Se il Bianco riprende con il pedone b, il pedone c3 resta senza sostegno sulla colonna semiaperta del Nero. È lo stesso risultato visto in c6, a colori invertiti. Se prima muove la donna, il Nero difende il cavallo e il pedone c3 resta debole.",
     "t": "Il Bianco ha portato il cavallo in e5. Fai il cambio che lascia al Bianco un pedone debole sulla colonna c."
    },
    {
     "l": 1,
     "s": "16…&nbsp;Txc3+ 17.&nbsp;bxc3 Aa3#",
     "tito": "Un sacrificio in c3",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r1kb1r/pp1n1ppp/4p1b1/1B1p4/3P1BP1/7P/PPPN1P2/2KR3R w k -&quot;,&quot;prima&quot;:&quot;c2c3&quot;,&quot;linea&quot;:[&quot;c8c3&quot;,&quot;b2c3&quot;,&quot;f8a3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-49&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura in c3 con scacco, il pedone b deve riprendere e l’alfiere dà matto in a3. L’alfiere in g6 toglie al re le case b1 e c2.",
     "t": "Tocca al Nero. Il re bianco ha arroccato proprio dove il Nero attacca. Matto in due mosse.",
     "tag": "Lichess 4Kvzb"
    },
    {
     "l": 2,
     "s": "31…&nbsp;Txc3+ 32.&nbsp;Axc3 Txc3#",
     "tito": "Due torri contro c3",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r5/p4k2/P3p2p/Rp1p1p1P/1PrPn1p1/2PK2P1/3BRP2/8 w - -&quot;,&quot;prima&quot;:&quot;a5b5&quot;,&quot;linea&quot;:[&quot;c4c3&quot;,&quot;d2c3&quot;,&quot;c8c3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-50&quot;}\"></div>",
     "nr": 1,
     "sv": "La prima torre si sacrifica in c3. L’alfiere riprende e la seconda torre cattura ancora, dando matto. Il cavallo e i pedoni neri tolgono al re le case intorno.",
     "t": "Tocca al Nero. Le torri sono raddoppiate contro il pedone c3. Matto in due mosse.",
     "tag": "Lichess zHNv7"
    },
    {
     "l": 2,
     "s": "46…&nbsp;f6+ 47.&nbsp;Rxe6 Te8+ 48.&nbsp;Rxd5 Txe3",
     "tito": "Dopo i cambi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r4/5p2/1p2p1k1/3pKp2/1P1P4/2P1RP1P/8/8 w - -&quot;,&quot;prima&quot;:&quot;f3f4&quot;,&quot;linea&quot;:[&quot;f7f6&quot;,&quot;e5e6&quot;,&quot;d8e8&quot;,&quot;e6d5&quot;,&quot;e8e3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-51&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco di pedone attira il re in e6. La torre dà scacco in e8, il re si sposta e la torre in e3 è perduta.",
     "t": "Tocca al Nero. Nel finale il re bianco si è spinto troppo avanti. Trova l’infilata.",
     "tag": "Lichess TBldu"
    }
   ]
  }
 ],
 "p11": [
  {
   "es": [
    {
     "l": 2,
     "s": "19…&nbsp;f6",
     "tito": "La trappola della mossa 18",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r3r1k1/pp2qp1p/1np3p1/4N3/3Pp3/3QP2P/PP3PP1/R4RK1 w - -&quot;,&quot;prima&quot;:&quot;d3e4&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f7f6&quot;],&quot;si&quot;:&quot;Un pezzo inchiodato si attacca con un pedone.&quot;,&quot;altro&quot;:&quot;Quale pezzo bianco è inchiodato sulla colonna e?&quot;,&quot;id&quot;:&quot;sc55-52&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in e5 si trova fra la donna bianca e quella nera. Se si sposta, il Nero cattura la donna. Il pedone lo prenderà alla mossa successiva.",
     "t": "Il Bianco ha guadagnato un pedone in e4. Dimostra che è stato un errore."
    },
    {
     "l": 1,
     "s": "c4",
     "tito": "La casa contesa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r3r1k1/pp2qp1p/1npn2p1/3pN3/3P4/2N1P2P/PPQ2PP1/R4RK1 w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c4&quot;],&quot;si&quot;:&quot;È il punto debole dietro al pedone b4.&quot;,&quot;aiuto&quot;:&quot;Cerca una casa a salto di cavallo da b6 e da d6.&quot;,&quot;id&quot;:&quot;sc55-53&quot;}\"></div>",
     "nr": 1,
     "sv": "I cavalli in b6 e d6 arrivano tutti e due in c4. Il pedone b2, se avanzasse in b4, la lascerebbe senza difesa.",
     "t": "Petrosian ha i cavalli in b6 e d6. Tocca la casa che controllano entrambi e che ferma l’attacco di minoranza."
    },
    {
     "l": 2,
     "s": "9…&nbsp;Axd3",
     "tito": "Il cambio di Petrosian",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rn1qk2r/pp2bp1p/2p2np1/3p1bB1/3P4/2N1PN2/PPQ2PPP/R3KB1R w KQkq -&quot;,&quot;prima&quot;:&quot;f1d3&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f5d3&quot;],&quot;dopo&quot;:{&quot;g&quot;:[&quot;c4&quot;,&quot;e4&quot;]},&quot;si&quot;:&quot;Le due case diventeranno le basi dei cavalli neri.&quot;,&quot;altro&quot;:&quot;Quale pezzo bianco si muove sulle case chiare?&quot;,&quot;id&quot;:&quot;sc55-54&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere campochiaro controlla le case chiare c4 ed e4, le due che servono ai cavalli neri. Con il cambio il Bianco perde il loro miglior difensore.",
     "t": "I cavalli neri vorranno usare le case c4 ed e4. Elimina il pezzo bianco che le controlla meglio."
    },
    {
     "l": 2,
     "s": "41…&nbsp;Tf5",
     "tito": "L’ultima mossa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2q2rk1/pp5r/2p5/3p4/3PnQ2/4PN2/PP4P1/2R1R1K1 w - -&quot;,&quot;prima&quot;:&quot;f4e5&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;f8f5&quot;,&quot;f8e8&quot;],&quot;si&quot;:&quot;La donna è intrappolata al centro della scacchiera.&quot;,&quot;altro&quot;:&quot;Attaccala con una torre protetta.&quot;,&quot;id&quot;:&quot;sc55-55&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre attacca la donna e controlla la quinta traversa. Tutte le vie di fuga sono coperte. Anche la torre in e8 attacca la donna e la guadagna.",
     "t": "La donna bianca è appena tornata in e5. Attaccala con un pezzo che non le lasci scampo."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Petrosian ha attaccato soltanto dopo aver messo al sicuro il lato di donna.&quot;,1,&quot;È l’ordine giusto dei due piani.&quot;],[&quot;Il Bianco è riuscito a giocare la spinta in b5.&quot;,0,&quot;Il suo pedone non si è mai mosso da b2.&quot;],[&quot;Una donna può essere intrappolata anche al centro.&quot;,1,&quot;Basta che tutte le case raggiungibili siano controllate.&quot;],[&quot;I pedoni davanti al re non si possono mai muovere.&quot;,0,&quot;Si può, quando l’avversario non ha pezzi per approfittarne.&quot;]],&quot;id&quot;:&quot;sc55-56&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc55.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Dieci posizioni prese da partite giocate su Lichess. In tutte c’è la colonna c semiaperta per un giocatore e la colonna e per l’altro. Prima di muovere individua il pedone c e chiediti quali pezzi sono occupati a difenderlo.",
    "es": [
     {
      "l": 1,
      "s": "39…&nbsp;Dxf1+ 40.&nbsp;Txf1 Txf1#",
      "tito": "La prima traversa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6k1/3b4/4pr2/1p1pR2p/pP1P4/P1P2RpP/4Q1P1/2q4K w - -&quot;,&quot;prima&quot;:&quot;e2f1&quot;,&quot;linea&quot;:[&quot;c1f1&quot;,&quot;f3f1&quot;,&quot;f6f1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-57&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna cattura quella bianca in f1. La torre deve riprendere, e la torre nera cattura a sua volta e dà matto sulla prima traversa.",
      "t": "Tocca al Nero. Matto in due mosse.",
      "tag": "Lichess 8bw3e"
     },
     {
      "l": 2,
      "s": "15…&nbsp;Dxh3 16.&nbsp;Ag2 Dxh2+",
      "tito": "Un cavallo sul bordo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rn1k3r/1p1q1pp1/p1pb1n2/3p2N1/3PP3/P1N3Pb/1P5P/R1BQR1KB w - -&quot;,&quot;prima&quot;:&quot;g5h3&quot;,&quot;linea&quot;:[&quot;d7h3&quot;,&quot;h1g2&quot;,&quot;h3h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-58&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna prende il cavallo in h3. Il Bianco cerca di attaccarla con l’alfiere, ma lei scappa in h2 catturando un pedone con scacco.",
      "t": "Tocca al Nero. Un pezzo bianco si è messo in una casa mal difesa.",
      "tag": "Lichess FGOm8"
     },
     {
      "l": 2,
      "s": "17…&nbsp;Da5+ 18.&nbsp;Rf1 Cd2+ 19.&nbsp;Re2 Cxb3",
      "tito": "Lo scacco che sposta il re",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3r1k1/ppq2p1p/2p3p1/3pN3/3Pn3/1Q2P2B/PP3PPP/R3K2R w KQ -&quot;,&quot;prima&quot;:&quot;f2f3&quot;,&quot;linea&quot;:[&quot;c7a5&quot;,&quot;e1f1&quot;,&quot;e4d2&quot;,&quot;f1e2&quot;,&quot;d2b3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-59&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna dà scacco in a5. Il re va in f1 e il cavallo salta in d2 con una forchetta a re e donna.",
      "t": "Tocca al Nero. Il cavallo in e4 è attaccato. Usalo invece di salvarlo.",
      "tag": "Lichess xZBMz"
     },
     {
      "l": 2,
      "s": "16.&nbsp;Cxg6 fxg6 17.&nbsp;Dxc2",
      "tito": "Prima il difensore",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r2rk1/pp2bppp/1q2pnb1/3pN3/1n1P4/2P1B1NP/PP2BPP1/R1Q1R1K1 b - -&quot;,&quot;prima&quot;:&quot;b4c2&quot;,&quot;linea&quot;:[&quot;e5g6&quot;,&quot;f7g6&quot;,&quot;c1c2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-60&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere in g6 protegge il cavallo in c2 lungo la diagonale. Il Bianco elimina l’alfiere e poi la donna prende il cavallo.",
      "t": "Tocca al Bianco. Il cavallo nero in c2 è difeso da un solo pezzo.",
      "tag": "Lichess hPFO4"
     },
     {
      "l": 2,
      "s": "35…&nbsp;Dh1+ 36.&nbsp;Rg3 Dh4#",
      "tito": "Donna e torre d’accordo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r1k/4bpR1/4p2P/3pR2N/3P4/2P2Q2/5PPK/r4q2 w - -&quot;,&quot;prima&quot;:&quot;g7f7&quot;,&quot;linea&quot;:[&quot;f1h1&quot;,&quot;h2g3&quot;,&quot;h1h4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-61&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna dà scacco in h1. Il re deve salire in g3 e la donna lo raggiunge in h4 con il matto.",
      "t": "Tocca al Nero. Matto in due mosse.",
      "tag": "Lichess KhCHk"
     },
     {
      "l": 2,
      "s": "27.&nbsp;Txg6+ fxg6 28.&nbsp;Dxg6+ Ag7 29.&nbsp;Dh7#",
      "tito": "Il riparo che si apre",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/1p3p2/p3pRpb/3p4/3P3p/2PQ1R1P/P1B3PK/4q3 b - -&quot;,&quot;prima&quot;:&quot;e1d2&quot;,&quot;linea&quot;:[&quot;f6g6&quot;,&quot;f7g6&quot;,&quot;d3g6&quot;,&quot;h6g7&quot;,&quot;g6h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-62&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre si sacrifica in g6. Il pedone riprende e la donna entra con scacco, sostenuta dall’alfiere in c2, fino al matto in h7.",
      "t": "Tocca al Bianco. Donna e alfiere sono in fila verso h7. Matto in tre mosse.",
      "tag": "Lichess Q0xnt"
     },
     {
      "l": 3,
      "s": "40…&nbsp;dxe4 41.&nbsp;Rd2 g4 42.&nbsp;Re3 g3",
      "tito": "La corsa del pedone g",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3k4/4pp2/3p2p1/3Pr3/P1P5/1P6/2K1R3 w - -&quot;,&quot;prima&quot;:&quot;e1e4&quot;,&quot;linea&quot;:[&quot;d5e4&quot;,&quot;c1d2&quot;,&quot;g5g4&quot;,&quot;d2e3&quot;,&quot;g4g3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-63&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone d riprende in e4 e il nuovo pedone in e4 toglie f3 al re bianco. Il pedone g avanza fino in g3 e il re non riesce più a fermarlo.",
      "t": "Tocca al Nero. Il Bianco ha appena preso in e4 con la torre. Calcola il finale di pedoni.",
      "tag": "Lichess eMXYx"
     },
     {
      "l": 3,
      "s": "13.&nbsp;Axh7+ Cxh7 14.&nbsp;Df7+ Rh8 15.&nbsp;Cg6#",
      "tito": "Il matto del cavallo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bqr1k1/pp1n2pp/2nbpp2/3pN2Q/3P1P2/2PB2P1/PP1N3P/R1B1K2R b KQ -&quot;,&quot;prima&quot;:&quot;d7f8&quot;,&quot;linea&quot;:[&quot;d3h7&quot;,&quot;f8h7&quot;,&quot;h5f7&quot;,&quot;g8h8&quot;,&quot;e5g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-64&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere si sacrifica in h7. Dopo la cattura la donna dà scacco in f7 e il cavallo conclude in g6, dove nessun pedone può più catturarlo.",
      "t": "Tocca al Bianco. Il cavallo in e5 è attaccato, ma non importa. Matto in tre mosse.",
      "tag": "Lichess GN86V"
     },
     {
      "l": 3,
      "s": "18.&nbsp;Dxg7+ Rxg7 19.&nbsp;Tg3+ Rh8 20.&nbsp;Cf7#",
      "tito": "La torre dalla terza traversa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qr1k1/3bbppp/p3p3/1p1pN3/3P1B2/2P1R1Q1/PP3PPP/R5K1 b - -&quot;,&quot;prima&quot;:&quot;f7f6&quot;,&quot;linea&quot;:[&quot;g3g7&quot;,&quot;g8g7&quot;,&quot;e3g3&quot;,&quot;g7h8&quot;,&quot;e5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-65&quot;}\"></div>",
      "nr": 1,
      "sv": "La donna si sacrifica in g7. La torre dà scacco in g3 e il cavallo dà matto in f7, mentre la torre controlla la colonna g.",
      "t": "Tocca al Bianco. La torre in e3 può spostarsi sulla colonna g. Matto in tre mosse.",
      "tag": "Lichess StfjX"
     },
     {
      "l": 3,
      "s": "19…&nbsp;Cg4 20.&nbsp;Axe7 Dc7 21.&nbsp;g3 Cxh6",
      "tito": "Un guadagno a rate",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rqr1k1/1b2bp2/p3pnpQ/1p1p2B1/3P4/2P4P/PPB2PP1/RN3RK1 w - -&quot;,&quot;prima&quot;:&quot;h3h4&quot;,&quot;linea&quot;:[&quot;f6g4&quot;,&quot;g5e7&quot;,&quot;d8c7&quot;,&quot;g2g3&quot;,&quot;g4h6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc55-66&quot;}\"></div>",
      "nr": 1,
      "sv": "Il cavallo in g4 attacca la donna in h6. Il Bianco cerca di complicare prendendo in e7, ma la donna nera si sposta in c7 minacciando il matto in h2, e quella bianca è perduta.",
      "t": "Tocca al Nero. La donna bianca si è spinta fino in h6. Quante case le restano?",
      "tag": "Lichess a5fwh"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: colonne semiaperte e pedoni c",
  "gruppi": [
   {
    "istr": "Venti problemi, dal più facile al più difficile, nati dalle strutture di questo capitolo. L’attacco di minoranza è un piano lento, ma prepara colpi come questi.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qk2r/pp1nbp1p/2p5/3pNp1Q/3Pn3/1PN1P3/PB3PPP/R3K2R b KQkq -&quot;,&quot;prima&quot;:&quot;e7b4&quot;,&quot;linea&quot;:[&quot;h5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna e il cavallo attaccano f7 insieme.&quot;,&quot;id&quot;:&quot;li-5k74D&quot;,&quot;tit&quot;:&quot;Lichess 5k74D · difficoltà 479&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q2kr/pp1b2R1/2n1p2p/3p3B/3P4/1PP2Q2/P5PP/RN4K1 b - -&quot;,&quot;prima&quot;:&quot;g8g7&quot;,&quot;linea&quot;:[&quot;f3f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna dà matto in f7, protetta dall’alfiere in h5.&quot;,&quot;id&quot;:&quot;li-yPPsm&quot;,&quot;tit&quot;:&quot;Lichess yPPsm · difficoltà 810&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qk2r/3n1pp1/p2BRn1p/1p1p4/Q2P4/2PB4/PP3PPP/R5K1 b kq -&quot;,&quot;prima&quot;:&quot;f7e6&quot;,&quot;linea&quot;:[&quot;d3g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;I due alfieri tolgono al re ogni casa.&quot;,&quot;id&quot;:&quot;li-xpZCj&quot;,&quot;tit&quot;:&quot;Lichess xpZCj · difficoltà 822&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnbqk2r/pp4pp/2pb4/3pNp1Q/3Pn3/3BP3/PP3PPP/RNB1K2R b KQkq -&quot;,&quot;prima&quot;:&quot;e8e7&quot;,&quot;linea&quot;:[&quot;h5f7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Donna e cavallo collaborano ancora in f7.&quot;,&quot;id&quot;:&quot;li-H1vhf&quot;,&quot;tit&quot;:&quot;Lichess H1vhf · difficoltà 890&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;R4Q2/1p3p2/pk2p3/3p4/q2P1b2/P1PB4/1P1K1P2/r7 w - -&quot;,&quot;prima&quot;:&quot;d2e2&quot;,&quot;linea&quot;:[&quot;a4d1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna dà matto in d1, protetta dalla torre in a1.&quot;,&quot;id&quot;:&quot;li-zSh4J&quot;,&quot;tit&quot;:&quot;Lichess zSh4J · difficoltà 963&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1r2nk1/1p2ppbp/1p4p1/1B1p1b2/3P4/2P3B1/PP1N1PPP/R3R1K1 b - -&quot;,&quot;prima&quot;:&quot;f5d7&quot;,&quot;linea&quot;:[&quot;b5d7&quot;,&quot;f8d7&quot;,&quot;e1e7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cambio in d7 allontana i difensori e il pedone e7 cade.&quot;,&quot;id&quot;:&quot;li-uwA8N&quot;,&quot;tit&quot;:&quot;Lichess uwA8N · difficoltà 1005&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1r2k2/4npRB/4p3/1p1p1p2/p2P3B/2P2P2/PPKn1P1P/6R1 b - -&quot;,&quot;prima&quot;:&quot;d2f3&quot;,&quot;linea&quot;:[&quot;g7g8&quot;,&quot;e7g8&quot;,&quot;g1g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre si sacrifica in g8 e la compagna dà matto nella stessa casa.&quot;,&quot;id&quot;:&quot;li-Kwdcz&quot;,&quot;tit&quot;:&quot;Lichess Kwdcz · difficoltà 1016&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1q1r3/pp3pkp/2p3pQ/2npPb2/3P4/6P1/PP3PK1/R6R b - -&quot;,&quot;prima&quot;:&quot;g7g8&quot;,&quot;linea&quot;:[&quot;h6h7&quot;,&quot;g8f8&quot;,&quot;h7h8&quot;,&quot;f8e7&quot;,&quot;h8f6&quot;,&quot;e7d7&quot;,&quot;f6d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La donna insegue il re lungo le case scure. La torre in h1 sosteneva la prima cattura.&quot;,&quot;id&quot;:&quot;li-HYjQC&quot;,&quot;tit&quot;:&quot;Lichess HYjQC · difficoltà 1045&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r6k/8/1p1pp1RP/1P1p2N1/3P1P2/p1PK4/1r6/8 b - -&quot;,&quot;prima&quot;:&quot;a3a2&quot;,&quot;linea&quot;:[&quot;g5f7&quot;,&quot;h8h7&quot;,&quot;g6g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo costringe il re ad avvicinarsi alla torre, protetta dal pedone.&quot;,&quot;id&quot;:&quot;li-bOJlt&quot;,&quot;tit&quot;:&quot;Lichess bOJlt · difficoltà 1062&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4k2r/1p3pp1/p3pn2/3p1b1p/1b1P1B1P/2rB1P1N/1P1Q2P1/qNKR3R w k -&quot;,&quot;prima&quot;:&quot;b2c3&quot;,&quot;linea&quot;:[&quot;b4a3&quot;,&quot;c1c2&quot;,&quot;a1b2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere dà scacco in a3 e la donna conclude in b2.&quot;,&quot;id&quot;:&quot;li-fxSSW&quot;,&quot;tit&quot;:&quot;Lichess fxSSW · difficoltà 1080&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4r2/1p1q1P1k/p3pQ2/3p2p1/3P4/2P5/5KP1/5R2 b - -&quot;,&quot;prima&quot;:&quot;f8f7&quot;,&quot;linea&quot;:[&quot;f1h1&quot;,&quot;h7g8&quot;,&quot;h1h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre dà scacco sulla colonna h e la donna copre le case di fuga.&quot;,&quot;id&quot;:&quot;li-NZxQB&quot;,&quot;tit&quot;:&quot;Lichess NZxQB · difficoltà 1093&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rrk/pp2qpbp/2n1p3/3pN1BQ/3Pp3/2P4P/PP3PP1/R3R1K1 b - -&quot;,&quot;prima&quot;:&quot;f7f6&quot;,&quot;linea&quot;:[&quot;e5g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone h7 è inchiodato, e il cavallo può entrare in g6.&quot;,&quot;id&quot;:&quot;li-EN4Ww&quot;,&quot;tit&quot;:&quot;Lichess EN4Ww · difficoltà 1160&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1b6/p4R2/k1p5/2Bp4/3P4/3RP2p/P5q1/3K4 b - -&quot;,&quot;prima&quot;:&quot;h3h2&quot;,&quot;linea&quot;:[&quot;d3a3&quot;,&quot;a6b5&quot;,&quot;f7b7&quot;,&quot;b5c4&quot;,&quot;b7b4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Le due torri accompagnano il re fino in c4, dove l’alfiere completa la rete.&quot;,&quot;id&quot;:&quot;li-oDkXG&quot;,&quot;tit&quot;:&quot;Lichess oDkXG · difficoltà 1201&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;kr3b1r/P1Q5/1p2pq2/3p3p/1p1P4/2P5/5PP1/RN2K2R b KQ -&quot;,&quot;prima&quot;:&quot;f8h6&quot;,&quot;linea&quot;:[&quot;a7b8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone cattura in b8 e promuove. Lo scacco è doppio.&quot;,&quot;id&quot;:&quot;li-aPwpC&quot;,&quot;tit&quot;:&quot;Lichess aPwpC · difficoltà 1325&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p2/4p3/1p1p1pPk/2pP1P2/1PP5/P1K5/8 w - -&quot;,&quot;prima&quot;:&quot;b3c4&quot;,&quot;linea&quot;:[&quot;d5c4&quot;,&quot;c2b2&quot;,&quot;h5g4&quot;,&quot;d4d5&quot;,&quot;e6d5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il Nero libera la strada al re, che raccoglierà i pedoni bianchi.&quot;,&quot;id&quot;:&quot;li-PyrKi&quot;,&quot;tit&quot;:&quot;Lichess PyrKi · difficoltà 1709&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2r4r/1p2kp2/p3pbN1/3p1q2/3P1P2/2P1R1QP/PP5K/4R3 b - -&quot;,&quot;prima&quot;:&quot;f5g6&quot;,&quot;linea&quot;:[&quot;e3e6&quot;,&quot;e7d7&quot;,&quot;g3g6&quot;,&quot;f7g6&quot;,&quot;e6f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Prima lo scacco in e6, poi le catture nell’ordine giusto.&quot;,&quot;id&quot;:&quot;li-kW1fP&quot;,&quot;tit&quot;:&quot;Lichess kW1fP · difficoltà 1753&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5r1k/5r1Q/4pP2/3p4/3P3R/2P4R/q6P/6K1 b - -&quot;,&quot;prima&quot;:&quot;f7h7&quot;,&quot;linea&quot;:[&quot;h4h7&quot;,&quot;h8g8&quot;,&quot;h7g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre cattura in h7 e poi dà matto in g7, sostenuta dal pedone f6.&quot;,&quot;id&quot;:&quot;li-UCDwt&quot;,&quot;tit&quot;:&quot;Lichess UCDwt · difficoltà 1806&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r3/ppr5/3kp1p1/1b1pN3/3P1Q2/2P3P1/1P3PP1/q1KR3R w - -&quot;,&quot;prima&quot;:&quot;c1d2&quot;,&quot;linea&quot;:[&quot;a1b2&quot;,&quot;d2e3&quot;,&quot;b2e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La donna cattura in b2 con scacco e poi dà matto in e2.&quot;,&quot;id&quot;:&quot;li-jUGgn&quot;,&quot;tit&quot;:&quot;Lichess jUGgn · difficoltà 1868&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r2r/pp1bp1k1/2n2nqb/3p2Np/3P1B2/2P1QN1P/PP3PP1/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;d7f5&quot;,&quot;linea&quot;:[&quot;f3h4&quot;,&quot;h6g5&quot;,&quot;h4g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo in h4 attacca la donna, che non ha buone case.&quot;,&quot;id&quot;:&quot;li-aipCJ&quot;,&quot;tit&quot;:&quot;Lichess aipCJ · difficoltà 1923&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4rrk1/ppbq1pBp/2p5/3p4/1PnP4/P2QPPN1/6PP/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;g8g7&quot;,&quot;linea&quot;:[&quot;g3h5&quot;,&quot;g7h6&quot;,&quot;h5f6&quot;,&quot;d7d6&quot;,&quot;d3h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il cavallo dà scacco e poi va in f6, da dove attacca la donna e prepara la cattura in h7.&quot;,&quot;id&quot;:&quot;li-slbGS&quot;,&quot;tit&quot;:&quot;Lichess slbGS · difficoltà 1934&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Guarda prima gli scacchi e le catture. Poi chiediti quale pezzo avversario è rimasto senza difesa.&quot;},&quot;id&quot;:&quot;sc55-67&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
