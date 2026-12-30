/* SCACCHI, CAPITOLO 33 — testi originali. File generato da SCACCHI/generatori/cap33.py: non modificare a mano. */
LIBRO.capitoli.sc33.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "a6, b5, d5, e6, f5, g6",
     "tito": "Il colore sbagliato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4b3/4k3/p3p1p1/Pp1pNp2/1P1P1P2/2P1K1P1/8/8 w - -&quot;,&quot;sol&quot;:[&quot;a6&quot;,&quot;b5&quot;,&quot;d5&quot;,&quot;e6&quot;,&quot;f5&quot;,&quot;g6&quot;],&quot;si&quot;:&quot;Sono tutti e sei. Per questo l’alfiere è cattivo.&quot;,&quot;aiuto&quot;:&quot;La casa e8 è chiara. Controlla i pedoni uno alla volta.&quot;,&quot;id&quot;:&quot;sc33-1&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in e8 si muove sulle case chiare. Tutti e sei i pedoni neri si trovano su case chiare, quindi tutti possono ostacolarlo.",
     "t": "Tocca i pedoni neri che stanno su case dello stesso colore dell’alfiere nero."
    },
    {
     "l": 2,
     "s": "e5",
     "tito": "La spinta che libera",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r1bq1rk1/ppp2ppp/2nbpn2/3p4/3P4/2PBPN2/PP1N1PPP/R1BQ1RK1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;e6e5&quot;],&quot;si&quot;:&quot;Il pedone lascia e6 e la diagonale c8-h3 si apre. Il cavallo in c6 e l’alfiere in d6 sostengono la spinta.&quot;,&quot;no&quot;:{&quot;b7b6&quot;:&quot;Prepara lo sviluppo in b7, dove però l’alfiere guarda il proprio pedone d5.&quot;},&quot;altro&quot;:&quot;Quale pedone si trova sulla diagonale che va da c8 a h3?&quot;,&quot;id&quot;:&quot;sc33-2&quot;}\"></div>",
     "nr": 1,
     "sv": "In c8 l’alfiere è chiuso dal pedone e6. Quando il pedone avanza in e5 si apre la diagonale fino a h3, e l’alfiere entra in gioco senza muoversi. La spinta è possibile perché la casa e5 è controllata due volte, dal cavallo in c6 e dall’alfiere in d6. Dopo 1… e5 2. dxe5 Cxe5 il Nero riprende il pedone e ha i pezzi liberi. Senza il cavallo in c6 la stessa spinta sarebbe un grave errore, perché il pedone bianco arrivato in e5 attaccherebbe insieme l’alfiere e il cavallo in f6.",
     "t": "Trova la spinta di un solo passo che apre la diagonale all’alfiere in c8."
    },
    {
     "l": 1,
     "s": "Il pedone d5.",
     "tito": "Chi è fissato?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;6k1/p4ppp/8/3p4/3P4/8/P4PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;d5&quot;],&quot;per&quot;:{&quot;d4&quot;:&quot;È fissato anche lui, ma è bianco. Si chiede il pedone nero.&quot;,&quot;a7&quot;:&quot;La casa a6 è libera, il pedone può avanzare.&quot;,&quot;f7&quot;:&quot;La casa f6 è libera, il pedone può avanzare.&quot;,&quot;g7&quot;:&quot;La casa g6 è libera, il pedone può avanzare.&quot;,&quot;h7&quot;:&quot;La casa h6 è libera, il pedone può avanzare.&quot;},&quot;si&quot;:&quot;La casa d4 è occupata, quindi il pedone d5 non può avanzare.&quot;,&quot;aiuto&quot;:&quot;Controlla, per ogni pedone nero, se la casa davanti è libera.&quot;,&quot;dopo&quot;:{&quot;r&quot;:[&quot;d5&quot;],&quot;g&quot;:[&quot;d4&quot;]},&quot;id&quot;:&quot;sc33-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Davanti a d5 c’è il pedone bianco d4, quindi non può avanzare. Gli altri pedoni neri hanno la casa davanti libera.",
     "t": "Tocca il pedone nero fissato."
    },
    {
     "l": 2,
     "s": "Bastano 9 mosse.",
     "tito": "Un cavallo in mezzo ai pedoni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;caccia&quot;,&quot;fen&quot;:&quot;8/8/2p1p3/1p6/3N4/8/2p1p3/8 w - -&quot;,&quot;id&quot;:&quot;sc33-4&quot;,&quot;min&quot;:9}\"></div>",
     "nr": 1,
     "sv": "Il cavallo non viene fermato dai pedoni, perché li salta. Conviene cercare una catena di catture in cui ogni salto porta al pedone successivo.",
     "t": "Cattura tutti i pedoni con il minor numero di mosse. I pedoni restano fermi."
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Pedoni e pezzi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Se il materiale è pari, la posizione è pari.&quot;,0,&quot;I pedoni possono rendere un pezzo molto più forte di un altro.&quot;],[&quot;La disposizione dei pedoni cambia più lentamente di quella dei pezzi.&quot;,1,&quot;I pedoni avanzano di poco e non tornano indietro.&quot;],[&quot;Con un solo alfiere conviene di solito tenere i propri pedoni sulle case dell’altro colore.&quot;,1,&quot;Così le diagonali dell’alfiere restano libere.&quot;],[&quot;Un alfiere cattivo resta cattivo qualunque cosa facciano i pedoni.&quot;,0,&quot;Se i pedoni si spostano, le diagonali possono aprirsi.&quot;]],&quot;id&quot;:&quot;sc33-5&quot;}\"></div>",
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
     "s": "c5, d5, e5, f5",
     "tito": "Oltre la metà",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4k3/8/8/8/3PP3/8/8/4K3 w - -&quot;,&quot;sol&quot;:[&quot;c5&quot;,&quot;d5&quot;,&quot;e5&quot;,&quot;f5&quot;],&quot;si&quot;:&quot;Due pedoni affiancati in quarta traversa tolgono quattro case all’avversario.&quot;,&quot;aiuto&quot;:&quot;Un pedone controlla le due case in diagonale davanti a sé.&quot;,&quot;id&quot;:&quot;sc33-6&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone d4 controlla c5 ed e5, il pedone e4 controlla d5 e f5. Sono quattro case nel campo avversario.",
     "t": "Tocca le case della metà nera controllate dai due pedoni bianchi."
    },
    {
     "l": 2,
     "s": "1.&nbsp;f5 exf5 2.&nbsp;exf5",
     "tito": "Senza più case",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6k1/5ppp/4p1b1/8/4PPP1/8/PP5P/6K1 w - -&quot;,&quot;sol&quot;:[&quot;f4f5&quot;],&quot;si&quot;:&quot;L’alfiere non ha case sicure, e nemmeno catturare in f5 lo salva.&quot;,&quot;no&quot;:{&quot;e4e5&quot;:&quot;Il pedone apre la diagonale, e l’alfiere scappa verso c2 o b1.&quot;},&quot;altro&quot;:&quot;Guarda quali case restano all’alfiere dopo ciascuna spinta.&quot;,&quot;id&quot;:&quot;sc33-7&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in g6 ha dietro di sé i propri pedoni f7 e h7. La spinta in f5 gli chiude la diagonale verso e4, il pedone g4 controlla h5. Il Nero può soltanto dare l’alfiere per un paio di pedoni.",
     "t": "I pedoni bianchi hanno tolto spazio all’alfiere nero. Trova la spinta che lo intrappola."
    },
    {
     "l": 1,
     "s": "1…&nbsp;Cxd4",
     "tito": "Chi vuole cambiare i pezzi?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bq1rk1/ppp1bppp/2np1n2/8/3NP3/2N5/PPP1BPPP/R1BQ1RK1 b - -&quot;,&quot;sol&quot;:[&quot;c6d4&quot;],&quot;no&quot;:{&quot;f6e4&quot;:&quot;Il cavallo è perduto per un pedone. Non è un cambio alla pari.&quot;},&quot;si&quot;:&quot;Chi è stretto respira meglio con meno pezzi.&quot;,&quot;altro&quot;:&quot;Quale cavallo nero può catturare un cavallo bianco?&quot;,&quot;id&quot;:&quot;sc33-8&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in e4 dà più spazio al Bianco, e il Nero ha un pedone soltanto in d6. Con meno pezzi sulla scacchiera la mancanza di spazio si sente meno. Dopo la ripresa della donna i pezzi neri rimasti si muovono meglio.",
     "t": "Il Nero ha meno spazio e gli conviene cambiare qualche pezzo leggero. Gioca il cambio che ha a disposizione."
    },
    {
     "l": 2,
     "s": "a3, b4, d4, h4",
     "tito": "Il conto delle case",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkbnr/pp3ppp/2p1p3/8/2PPN3/8/PP3PPP/R1BQKBNR b KQkq -&quot;,&quot;sol&quot;:[&quot;a3&quot;,&quot;b4&quot;,&quot;d4&quot;,&quot;h4&quot;],&quot;si&quot;:&quot;Quattro contro nove. Il pedone nero più avanzato è in terza traversa, e si vede.&quot;,&quot;aiuto&quot;:&quot;I pedoni e i cavalli neri non arrivano oltre la metà. Guarda la donna e l’alfiere in f8.&quot;,&quot;id&quot;:&quot;sc33-9&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in f8 controlla b4 e a3, la donna in d8 controlla d4 e h4. In tutto quattro case. Il Bianco oltre la metà ne controlla nove, grazie ai pedoni in c4 e d4 e al cavallo al centro, quindi ha molto più spazio.",
     "t": "Il Bianco controlla nove case nella metà nera. Quante ne controlla il Nero nella metà bianca? Toccale tutte, compresa quella dove potrebbe catturare un pedone."
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Lo spazio dipende soprattutto da quanto sono avanzati i pedoni.&quot;,1,&quot;Sono loro a segnare il confine fra i due campi.&quot;],[&quot;Chi ha più spazio vince sempre.&quot;,0,&quot;È un vantaggio che va sfruttato, e molte posizioni strette sono solide.&quot;],[&quot;Un pedone avanzato non può più difendere le case che ha superato.&quot;,1,&quot;I pedoni non tornano indietro.&quot;],[&quot;Il numero delle case controllate misura con esattezza chi sta meglio.&quot;,0,&quot;È solo un’indicazione, perché le case non hanno tutte la stessa importanza.&quot;]],&quot;id&quot;:&quot;sc33-10&quot;}\"></div>",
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
     "s": "d5",
     "tito": "Sul posto più conteso",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;6k1/ppp2ppp/3p4/8/4P3/8/PPP2PPP/6K1 w - -&quot;,&quot;sol&quot;:[&quot;d5&quot;],&quot;si&quot;:&quot;Il Bianco vuole metterci un pezzo, il Nero un pedone.&quot;,&quot;aiuto&quot;:&quot;È la casa davanti al pedone nero centrale.&quot;,&quot;id&quot;:&quot;sc33-11&quot;}\"></div>",
     "nr": 1,
     "sv": "La controlla il pedone e4 e vi vuole arrivare il pedone d6. Chi la conquista realizza il proprio piano.",
     "t": "Tocca la casa chiave di questa struttura."
    },
    {
     "l": 2,
     "s": "d5",
     "tito": "Libertà immediata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/5P2/PPP3PP/RNBQKB1R b KQkq -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d6d5&quot;],&quot;si&quot;:&quot;Il pedone e4 deve cambiarsi o avanzare, e lo svantaggio di spazio scompare.&quot;,&quot;altro&quot;:&quot;Quale spinta attacca il pedone e4 e apre la strada all’alfiere in f8?&quot;,&quot;id&quot;:&quot;sc33-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Bianco ha speso un tempo per f3 e non controlla abbastanza la casa d5. Il pedone avanza subito e attacca e4. Dopo il cambio, il centro è aperto e il Nero non ha più problemi di spazio.",
     "t": "Il Bianco ha giocato con lentezza. Trova la spinta liberatrice."
    },
    {
     "l": 2,
     "s": "Il pedone d6.",
     "tito": "Il prezzo di c6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;r1bq1rk1/pp3ppp/2pp1n2/8/4P3/2N5/PPP2PPP/R2QRBK1 w - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;d6&quot;],&quot;per&quot;:{&quot;b7&quot;:&quot;Il pedone in b7 è difeso dall’alfiere, e quello in c7 non lo proteggeva.&quot;,&quot;c6&quot;:&quot;Il pedone in c6 è protetto da b7. Guarda che cosa proteggeva prima, da c7.&quot;},&quot;si&quot;:&quot;È la debolezza su cui il Bianco costruisce il suo piano.&quot;,&quot;aiuto&quot;:&quot;Un pedone non torna indietro. Che cosa proteggeva dalla casa c7?&quot;,&quot;dopo&quot;:{&quot;r&quot;:[&quot;d6&quot;],&quot;g&quot;:[&quot;c6&quot;],&quot;fr&quot;:[[&quot;d1&quot;,&quot;d6&quot;,1]]},&quot;id&quot;:&quot;sc33-13&quot;}\"></div>",
     "nr": 1,
     "sv": "Finché il pedone era in c7 proteggeva d6. Dopo c6 non può più farlo, e la colonna d è semiaperta per il Bianco, che può attaccarlo con le torri e la donna.",
     "t": "Il Nero ha scacciato il cavallo da d5 spingendo il pedone c da c7 a c6. Tocca il pedone nero che per questa spinta ha perso per sempre il suo sostegno."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Axd5 oppure 1.&nbsp;Dxd5",
     "tito": "Con il pezzo o con il pedone?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q1rk1/ppp1bppp/3p4/3n4/4P3/1B6/PPPQ1PPP/3R1RK1 w - -&quot;,&quot;sol&quot;:[&quot;b3d5&quot;,&quot;d2d5&quot;],&quot;no&quot;:{&quot;e4d5&quot;:&quot;Il pedone copre d6 e il Nero non ha più un punto debole sulla colonna d.&quot;},&quot;si&quot;:&quot;La struttura favorevole si mantiene il più a lungo possibile.&quot;,&quot;altro&quot;:&quot;Quale ripresa lascia il pedone in e4 e la colonna d semiaperta?&quot;,&quot;id&quot;:&quot;sc33-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Riprendendo con un pezzo il pedone resta in e4, la colonna d rimane semiaperta e d6 continua a essere un bersaglio. La ripresa con il pedone copre d6 e apre la colonna e per tutti e due.",
     "t": "Il Nero ha appena cambiato un cavallo in d5. Riprendi in modo da conservare il piccolo centro e la pressione su d6."
    },
    {
     "l": 2,
     "s": "c5 ed e5",
     "tito": "Le due liberatrici",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;r1bq1rk1/pp1nbppp/2p1pn2/8/3P4/2N2N2/PPQ1BPPP/R1B2RK1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c6c5&quot;,&quot;e6e5&quot;],&quot;si&quot;:&quot;Sono le spinte che il Bianco cercherà di frenare con un cavallo in c5 o in e5.&quot;,&quot;altro&quot;:&quot;Le case da cui un pedone nero attacca d4 sono c5 ed e5.&quot;,&quot;id&quot;:&quot;sc33-15&quot;}\"></div>",
     "nr": 1,
     "sv": "Entrambe attaccano il pedone d4. Quella in c5 si gioca con un pedone di fianco, quella in e5 con il pedone centrale e libera anche l’alfiere in c8.",
     "t": "Trova le due spinte di pedone con cui il Nero può attaccare d4."
    }
   ]
  }
 ],
 "p4": [
  {
   "es": [
    {
     "l": 1,
     "s": "c5 e f4",
     "tito": "Le rotture del Bianco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;6k1/2p2p2/3p2p1/3Pp3/2P1P3/8/5PP1/6K1 w - -&quot;,&quot;sol&quot;:[&quot;c4c5&quot;,&quot;f2f4&quot;],&quot;si&quot;:&quot;Sono le due rotture della struttura.&quot;,&quot;altro&quot;:&quot;Cerca le case da cui un pedone bianco attaccherebbe d6 o e5.&quot;,&quot;id&quot;:&quot;sc33-16&quot;}\"></div>",
     "nr": 1,
     "sv": "In c5 il pedone attacca d6, in f4 attacca e5. Le altre mosse di pedone non toccano nessun pedone nero.",
     "t": "Trova le due spinte con cui il Bianco attacca subito un pedone nero."
    },
    {
     "l": 2,
     "s": "c6 e f5",
     "tito": "Le rotture del Nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;trova&quot;,&quot;fen&quot;:&quot;6k1/2p2p2/3p2p1/3Pp3/2P1P3/8/5PP1/6K1 b - -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;c7c6&quot;,&quot;f7f5&quot;],&quot;si&quot;:&quot;Anche il Nero può scegliere se aprire la colonna c o la colonna f.&quot;,&quot;altro&quot;:&quot;I pedoni bianchi da colpire sono d5 ed e4.&quot;,&quot;id&quot;:&quot;sc33-17&quot;}\"></div>",
     "nr": 1,
     "sv": "In c6 il pedone attacca d5, in f5 attacca e4. Sono le basi avanzate del centro bianco.",
     "t": "Ora le due rotture del Nero. Quali spinte attaccano subito un pedone bianco?"
    },
    {
     "l": 1,
     "s": "14.&nbsp;Dxd7",
     "tito": "La cattura sbagliata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2qr1k1/pppb1ppp/3p1b2/4P3/3Q4/2N2N2/PPP2PPP/1K1RR3 b - -&quot;,&quot;prima&quot;:&quot;d6e5&quot;,&quot;sol&quot;:[&quot;d4d7&quot;],&quot;si&quot;:&quot;L’alfiere in d7 non era protetto abbastanza. La rottura ha aperto la colonna d.&quot;,&quot;altro&quot;:&quot;Quale linea si è aperta quando il pedone ha lasciato d6?&quot;,&quot;id&quot;:&quot;sc33-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Catturando in e5 il pedone nero ha lasciato la colonna d. La donna bianca, protetta dalla torre in d1, prende l’alfiere.",
     "t": "Il Nero ha catturato il pedone della rottura. Puniscilo."
    },
    {
     "l": 2,
     "s": "17.&nbsp;Cc7",
     "tito": "Riprendere con il pezzo giusto",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2qRbk1/pp1b1ppp/3p4/3N4/3Q4/5N2/PPP2PPP/1K1R4 b - -&quot;,&quot;prima&quot;:&quot;d8e8&quot;,&quot;sol&quot;:[&quot;d5c7&quot;],&quot;si&quot;:&quot;Doppio attacco a donna e torre dalla casa c7.&quot;,&quot;altro&quot;:&quot;Il cavallo in d5 può raggiungere una casa da cui attacca due pezzi pesanti.&quot;,&quot;id&quot;:&quot;sc33-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in d5 salta in c7 e attacca la donna in e8 e la torre in a8. Il Nero doveva riprendere con l’alfiere.",
     "t": "Il Nero ha ripreso in e8 con la donna. Trova la mossa che vince materiale."
    },
    {
     "l": 2,
     "s": "41.&nbsp;d6+ exd6 42.&nbsp;Dxc4+",
     "tito": "La spinta che scopre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r6r/2knp2P/4Qb2/3Pp3/Pp3P2/3R4/q1P1K1P1/8 b - -&quot;,&quot;prima&quot;:&quot;a2c4&quot;,&quot;linea&quot;:[&quot;d5d6&quot;,&quot;e7d6&quot;,&quot;e6c4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc33-20&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone dà scacco e si toglie dalla diagonale fra le due donne. Il Nero deve rispondere allo scacco, e la donna in c4 è perduta.",
     "t": "Tocca al Bianco. Trova la spinta di pedone che libera la donna e guadagna materiale.",
     "tag": "Lichess 3y38h"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Una rottura può essere anche un sacrificio di pedone.&quot;,1,&quot;Si dà un pedone per ottenere una linea o una casa.&quot;],[&quot;Una spinta di pedone è sempre una rottura.&quot;,0,&quot;Lo è quando va contro i pedoni avversari e ne cambia la disposizione.&quot;],[&quot;La rottura serve a chiudere la posizione.&quot;,0,&quot;Serve ad aprirla.&quot;],[&quot;Una stessa rottura può essere cattiva in generale e buona per un motivo tattico.&quot;,1,&quot;È il caso della spinta in e5 di Anderssen.&quot;]],&quot;id&quot;:&quot;sc33-21&quot;}\"></div>",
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
     "s": "e4 e c5",
     "tito": "Le due case liberate",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4k1r1/1b1r4/1np1Np2/1p2pPp1/1P4P1/2N3KR/2P5/7R w - -&quot;,&quot;sol&quot;:[&quot;e4&quot;,&quot;c5&quot;],&quot;si&quot;:&quot;Una casa per ciascun cavallo.&quot;,&quot;aiuto&quot;:&quot;Una era occupata dal pedone bianco, l’altra era controllata dal pedone nero in d6.&quot;,&quot;id&quot;:&quot;sc33-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone lascia e4. Il pedone nero, catturando in e5, lascia d6 e non controlla più c5.",
     "t": "Lasker ha sacrificato il pedone e il Nero lo ha catturato. Tocca le due case che i cavalli bianchi vogliono occupare."
    },
    {
     "l": 1,
     "s": "39.&nbsp;Cd6+",
     "tito": "La forchetta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4k1r1/1Nr5/2p2p2/1p1npPp1/1P2N1P1/6KR/2P5/7R b - -&quot;,&quot;prima&quot;:&quot;c7b7&quot;,&quot;sol&quot;:[&quot;e4d6&quot;],&quot;si&quot;:&quot;Re e torre sono attaccati insieme.&quot;,&quot;altro&quot;:&quot;Il cavallo in e4 ha una casa da cui dà scacco.&quot;,&quot;id&quot;:&quot;sc33-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la cattura in e5 nessun pedone controlla più d6. Il cavallo vi entra con scacco e attacca anche la torre in b7.",
     "t": "È la variante citata nel paragrafo. Concludi la combinazione."
    },
    {
     "l": 2,
     "s": "Il cavallo in c3.",
     "tito": "Per chi si sacrifica il pedone?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;4k1r1/1b1r4/1nppNp2/1p3Pp1/1P2P1P1/2N3KR/2P5/7R w - -&quot;,&quot;sol&quot;:[&quot;c3&quot;],&quot;per&quot;:{&quot;e6&quot;:&quot;Questo cavallo ha già una casa fortissima, e la spinta non lo tocca.&quot;,&quot;h1&quot;:&quot;La torre domina già la colonna h, con o senza la spinta.&quot;,&quot;h3&quot;:&quot;La torre domina già la colonna h, con o senza la spinta.&quot;,&quot;g3&quot;:&quot;Il re resta al riparo, ma non è lui a entrare in gioco.&quot;},&quot;si&quot;:&quot;Trova finalmente una casa al centro, da cui attacca f6 e d6.&quot;,&quot;aiuto&quot;:&quot;Cerca il pezzo che ha meno case utili, e chiediti che cosa lo ostacola.&quot;,&quot;dopo&quot;:{&quot;g&quot;:[&quot;e4&quot;],&quot;fr&quot;:[[&quot;e4&quot;,&quot;e5&quot;],[&quot;c3&quot;,&quot;e4&quot;]]},&quot;id&quot;:&quot;sc33-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo in c3 è il pezzo bianco meno attivo. La sua casa naturale è e4, occupata dal pedone. In cambio di un pedone entra nell’attacco.",
     "t": "Il Bianco sta per spingere il pedone in e5 e sacrificarlo. Tocca il pezzo bianco che ne ricava più vantaggio."
    },
    {
     "l": 3,
     "s": "36.&nbsp;Ce4",
     "tito": "Se cattura l’altro pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;4k1r1/1b1r4/1nppNp2/1p2PPp1/1P4P1/2N3KR/2P5/7R b - -&quot;,&quot;prima&quot;:&quot;f6e5&quot;,&quot;sol&quot;:[&quot;c3e4&quot;,&quot;h3h8&quot;],&quot;si&quot;:&quot;La casa e4 e la colonna h bastano a decidere la partita.&quot;,&quot;altro&quot;:&quot;La casa liberata dal pedone è ancora lì. Anche la colonna h è sempre tua.&quot;,&quot;id&quot;:&quot;sc33-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo occupa e4 anche in questo caso, attacca d6 e g5 e prepara il salto in f6. In alternativa la torre può entrare subito in h8, con lo stesso effetto. Il Nero ha un pedone in più, ma i suoi pezzi sono passivi.",
     "t": "Il Nero ha catturato con il pedone f. Trova una continuazione forte del Bianco."
    },
    {
     "l": 2,
     "s": "20…&nbsp;c4+ 21.&nbsp;Dd4 Ac5 22.&nbsp;Rh1 Axd4",
     "tito": "Una casa per l’alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3r1k1/6pp/1q1b4/1pppP3/p3bP2/P1P1Q3/BP4PP/RN3RK1 w - -&quot;,&quot;prima&quot;:&quot;e3e4&quot;,&quot;linea&quot;:[&quot;c5c4&quot;,&quot;e4d4&quot;,&quot;d6c5&quot;,&quot;g1h1&quot;,&quot;c5d4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc33-26&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta apre la diagonale alla donna in b6, che dà scacco, e lascia libera c5. L’alfiere vi entra e inchioda la donna davanti al re.",
     "t": "Tocca al Nero. Una spinta di pedone libera una linea e, subito dopo, una casa. Vinci la donna.",
     "tag": "Lichess ogXlI"
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 2,
     "s": "g5 ed e5",
     "tito": "Case proibite",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bq1rk1/1ppn1pp1/p2p1n1p/3P4/PPP2P1B/3B4/6PP/RN1Q1RK1 b - -&quot;,&quot;sol&quot;:[&quot;g5&quot;,&quot;e5&quot;],&quot;si&quot;:&quot;Una sola spinta ha tolto due possibilità di liberarsi.&quot;,&quot;aiuto&quot;:&quot;Un pedone controlla due case, in diagonale davanti a sé.&quot;,&quot;id&quot;:&quot;sc33-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in f4 controlla le due case davanti a sé in diagonale. In g5 il Nero voleva spingere il pedone per liberarsi dell’alfiere, in e5 voleva portare il cavallo.",
     "t": "Tocca le due case che il pedone in f4 toglie al Nero."
    },
    {
     "l": 2,
     "s": "24.&nbsp;Te6",
     "tito": "La torre in presa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2q1rk1/1bp2p2/1p1p1npp/3P4/PpP2P1B/3Q4/2B3PP/4RRK1 w - -&quot;,&quot;sol&quot;:[&quot;e1e6&quot;],&quot;si&quot;:&quot;La torre non si può catturare, perché il pedone f7 difende g6.&quot;,&quot;altro&quot;:&quot;Serve un secondo attaccante su f6. Non badare al pedone in f7.&quot;,&quot;id&quot;:&quot;sc33-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre attacca f6 insieme all’alfiere in h4. Se viene catturata, la donna entra in g6 e il matto arriva in tre mosse.",
     "t": "Trova la mossa di Čigorin, che attacca f6 una seconda volta."
    },
    {
     "l": 2,
     "s": "25.&nbsp;Dxg6+ Rh8 26.&nbsp;Axf6+ Txf6 27.&nbsp;Dh7#",
     "tito": "E se la cattura?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/1bp2p2/1p1pRnpp/3P4/PpP2P1B/3Q4/2B3PP/5RK1 b - -&quot;,&quot;prima&quot;:&quot;f7e6&quot;,&quot;linea&quot;:[&quot;d3g6&quot;,&quot;g8h8&quot;,&quot;h4f6&quot;,&quot;f8f6&quot;,&quot;g6h7&quot;],&quot;si&quot;:&quot;La donna e l’alfiere in c2 hanno deciso sulla diagonale b1-h7.&quot;,&quot;altro&quot;:&quot;Quale casa difendeva il pedone f7?&quot;,&quot;id&quot;:&quot;sc33-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone f7 ha abbandonato la difesa di g6. La donna entra con scacco, l’alfiere elimina il cavallo che proteggeva h7 e la donna dà matto, sostenuta dall’alfiere in c2.",
     "t": "Il Nero ha preso la torre. Matto in tre mosse."
    },
    {
     "l": 3,
     "s": "27.&nbsp;Txg6+ Rh7 28.&nbsp;Tg7+ Rh8 29.&nbsp;Dh7#",
     "tito": "L’altro alfiere intoccabile",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/1bpq1p2/1p1pR1pp/3P4/P1P2P2/1pBQ4/2B3PP/5RK1 b - -&quot;,&quot;prima&quot;:&quot;b3c2&quot;,&quot;linea&quot;:[&quot;e6g6&quot;,&quot;g8h7&quot;,&quot;g6g7&quot;,&quot;h7h8&quot;,&quot;d3h7&quot;],&quot;si&quot;:&quot;Il doppio scacco obbliga il re a tornare nell’angolo.&quot;,&quot;altro&quot;:&quot;Comincia dal pedone che copre il re.&quot;,&quot;id&quot;:&quot;sc33-30&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre cattura in g6 con scacco. Quando scende in g7 scopre la donna, e il re riceve due scacchi insieme. Tornato in h8, prende matto in h7.",
     "t": "In questa variante il Nero cattura l’alfiere in c2. Matto in tre mosse."
    },
    {
     "l": 2,
     "s": "1…&nbsp;d5",
     "tito": "Il punto debole della Ponziani",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2P2N2/PP1P1PPP/RNBQKB1R b KQkq -&quot;,&quot;sol&quot;:[&quot;d7d5&quot;],&quot;no&quot;:{&quot;f7f5&quot;:&quot;Attacca e4, ma il pedone f non è centrale e la spinta scopre il re.&quot;,&quot;g8f6&quot;:&quot;È una buona mossa, ma qui si chiede una spinta di pedone.&quot;,&quot;d7d6&quot;:&quot;Prudente, ma non attacca nulla.&quot;},&quot;si&quot;:&quot;Dopo il cambio la donna in d5 non può essere scacciata da un cavallo in c3.&quot;,&quot;altro&quot;:&quot;Di solito la donna in d5 perde un tempo. Qui no, quindi il centro si può aprire subito.&quot;,&quot;id&quot;:&quot;sc33-31&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attacca e4. Se il Bianco cambia in d5 la donna riprende e resta al centro, perché la casa c3, da cui un cavallo di solito la scaccia, è occupata dal pedone.",
     "t": "Nella Ponziani il pedone bianco in c3 toglie al cavallo la sua casa. Approfittane e colpisci e4 con un pedone centrale."
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 2,
     "s": "24.&nbsp;Txa4",
     "tito": "Il guardiano di e6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;r2qk2r/1p1bbp2/1P2p3/p2pPp2/n2N1N1p/3PB3/5QPP/R4RK1 w kq -&quot;,&quot;sol&quot;:[&quot;a1a4&quot;],&quot;si&quot;:&quot;È una deviazione, preparata dalla rottura in f5.&quot;,&quot;altro&quot;:&quot;Quale pezzo nero protegge e6 insieme al pedone f7? Come si può attirarlo altrove?&quot;,&quot;id&quot;:&quot;sc33-32&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in d7 difende e6. Catturando la torre in a4 deve abbandonare quella casa, e il cavallo in d4 può sacrificarsi in e6.",
     "t": "Trova la mossa di Pillsbury, che allontana il difensore di e6."
    },
    {
     "l": 2,
     "s": "f4",
     "tito": "Tutto ciò che un pedone libera",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r2qk2r/1p1b1p2/1P2p3/p2pPp1p/n2N4/b2PB3/4NQPP/1R3RK1 w kq -&quot;,&quot;sol&quot;:[&quot;f4&quot;],&quot;si&quot;:&quot;Da f4 il cavallo guarda e6, g6 e h5.&quot;,&quot;aiuto&quot;:&quot;È la casa da cui è partito il pedone.&quot;,&quot;id&quot;:&quot;sc33-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone lascia f4. Il cavallo in e2 può raggiungerla subito.",
     "t": "La rottura ha liberato una casa per il cavallo in e2. Toccala."
    },
    {
     "l": 2,
     "s": "a3 e a4",
     "tito": "Perché subito?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r2qk2r/1p1b1p2/1P2p1p1/p2pP2p/n2N1P2/b2PB3/4NQPP/1R3RK1 w kq -&quot;,&quot;sol&quot;:[&quot;a3&quot;,&quot;a4&quot;],&quot;si&quot;:&quot;Le linee aperte servono a chi ha i pezzi più pronti, e per ora è il Bianco.&quot;,&quot;aiuto&quot;:&quot;I pezzi leggeri sono gli alfieri e i cavalli. Confronta la loro posizione con quella del re in e8.&quot;,&quot;id&quot;:&quot;sc33-34&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere e il cavallo sono sul bordo del lato di donna, lontani dal re che è ancora al centro. Se il Bianco aspetta, il Nero riporta l’alfiere in e7, mette il cavallo in c5 e spinge il pedone a. Per questo Pillsbury rompe senza preparazione.",
     "t": "Il re nero è ancora al centro e Pillsbury vuole aprire il gioco subito. Tocca i due pezzi leggeri neri che sono troppo lontani per aiutare il re."
    },
    {
     "l": 2,
     "s": "36…&nbsp;g3+ 37.&nbsp;Rxg3 Txh4",
     "tito": "Due linee con un solo pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2k5/R3B3/2b5/1p5q/5rp1/3B2Q1/2P3PK/8 w - -&quot;,&quot;prima&quot;:&quot;g3h4&quot;,&quot;linea&quot;:[&quot;g4g3&quot;,&quot;h2g3&quot;,&quot;f4h4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc33-35&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta dà scacco e apre la quarta traversa alla torre e la diagonale alla donna. Il re deve occuparsi del pedone e la donna bianca in h4 è perduta.",
     "t": "Tocca al Nero. Una spinta di pedone apre insieme una traversa e una diagonale. Vinci la donna.",
     "tag": "Lichess 8H7Pn"
    },
    {
     "l": 1,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Una via di penetrazione è sempre una colonna.&quot;,0,&quot;Può essere anche una diagonale o una singola casa.&quot;],[&quot;Si può rompere anche sacrificando un pezzo.&quot;,1,&quot;Accade più di rado, ma lo mostra il sacrificio di Pillsbury in e6.&quot;],[&quot;Aprire il gioco conviene a chi ha i pezzi più attivi.&quot;,1,&quot;È chi può usare per primo le linee aperte.&quot;],[&quot;Un cuneo è un pedone rimasto sulla casa iniziale.&quot;,0,&quot;È un pedone avanzato e difeso nel campo avversario.&quot;]],&quot;id&quot;:&quot;sc33-36&quot;}\"></div>",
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
     "s": "17.&nbsp;Th8+ Rxh8 18.&nbsp;Dh7#",
     "tito": "La fine della pipa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2qr1k1/pbpn2b1/1p4Q1/3p2N1/3P4/2N1P3/PP3PP1/R3K2R b KQ -&quot;,&quot;prima&quot;:&quot;d8f6&quot;,&quot;linea&quot;:[&quot;h1h8&quot;,&quot;g8h8&quot;,&quot;g6h7&quot;],&quot;si&quot;:&quot;La colonna aperta dal pedone h ha deciso la partita.&quot;,&quot;altro&quot;:&quot;La colonna h è libera fino in fondo.&quot;,&quot;id&quot;:&quot;sc33-37&quot;}\"></div>",
     "nr": 1,
     "sv": "La torre attira il re in h8. La donna lo raggiunge in h7, protetta dal cavallo in g5.",
     "t": "Concludi come Marshall. Matto in due mosse."
    },
    {
     "l": 1,
     "s": "h2, h3, h4, h5, h6, h7, h8",
     "tito": "La colonna aperta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rn1qr1k1/pbp2p2/1p3bp1/3p4/3P4/2NBPN2/PP3PP1/R2QK2R w KQ -&quot;,&quot;sol&quot;:[&quot;h2&quot;,&quot;h3&quot;,&quot;h4&quot;,&quot;h5&quot;,&quot;h6&quot;,&quot;h7&quot;,&quot;h8&quot;],&quot;si&quot;:&quot;La torre è entrata in gioco senza muoversi.&quot;,&quot;aiuto&quot;:&quot;Sulla colonna non c’è più nessun pezzo.&quot;,&quot;id&quot;:&quot;sc33-38&quot;}\"></div>",
     "nr": 1,
     "sv": "I due pedoni h sono spariti con il cambio in g6. La torre controlla tutta la colonna.",
     "t": "Tocca tutte le case della colonna h che la torre in h1 può raggiungere."
    },
    {
     "l": 3,
     "s": "13…&nbsp;Rg7",
     "tito": "Come doveva difendersi il Nero",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rn1qr1k1/pbp2p2/1p3bp1/3p4/3P4/2NBPN2/PPQ2PP1/R3K2R b KQ -&quot;,&quot;gira&quot;:1,&quot;sol&quot;:[&quot;g8g7&quot;],&quot;no&quot;:{&quot;b8d7&quot;:&quot;È la mossa della partita. Il Bianco cattura in g6 e l’attacco è decisivo.&quot;,&quot;f6g7&quot;:&quot;Il Bianco cattura in g6 lo stesso, perché il pedone f7 non basta a difenderlo.&quot;,&quot;g6g5&quot;:&quot;Il pedone si salva, ma la diagonale verso h7 si apre.&quot;},&quot;si&quot;:&quot;Il re difende g6 e la torre potrà andare in h8.&quot;,&quot;altro&quot;:&quot;Serve una mossa che faccia due cose, difendere g6 e liberare h8.&quot;,&quot;id&quot;:&quot;sc33-39&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re protegge g6 una seconda volta e lascia h8 alla torre, che può contendere la colonna. Quasi tutte le altre mosse permettono il sacrificio in g6.",
     "t": "Il Bianco minaccia di catturare in g6. Trova la mossa che difende il pedone e libera h8 per la torre."
    },
    {
     "l": 1,
     "s": "25.&nbsp;gxh6+ Rh8 26.&nbsp;Dg7#",
     "tito": "Scacco dalla colonna g",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/pbp2p2/1p1p2pp/6PN/8/N1P1pPQ1/Pq4P1/R4R1K b - -&quot;,&quot;prima&quot;:&quot;g6h5&quot;,&quot;linea&quot;:[&quot;g5h6&quot;,&quot;g8h8&quot;,&quot;g3g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc33-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone cattura e scopre la donna sulla colonna g. Dopo la ritirata del re, il pedone in h6 sostiene il matto in g7.",
     "t": "Tocca al Bianco. Apri la colonna g. Matto in due mosse.",
     "tag": "Lichess ugw7c"
    },
    {
     "l": 2,
     "s": "20…&nbsp;hxg2+ 21.&nbsp;Rg1 Th1+ 22.&nbsp;Rxg2 Dh3#",
     "tito": "La colonna si spalanca",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/pp1q2p1/2pb1p2/4p3/4P3/2NQ1N1p/PPP2RP1/3R3K w kq -&quot;,&quot;prima&quot;:&quot;d3d6&quot;,&quot;linea&quot;:[&quot;h3g2&quot;,&quot;h1g1&quot;,&quot;h8h1&quot;,&quot;g1g2&quot;,&quot;d7h3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc33-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone cattura in g2 e apre la colonna h alla torre. Il doppio scacco costringe il re in g1, poi torre e donna lo rincorrono fino al matto.",
     "t": "Tocca al Nero. Matto in tre mosse.",
     "tag": "Lichess stkyh"
    },
    {
     "l": 3,
     "s": "25.&nbsp;hxg5+ Rg8 26.&nbsp;Th8+ Rxh8 27.&nbsp;Dh1+ Rg8 28.&nbsp;Dh7+ Rf8 29.&nbsp;Dh8#",
     "tito": "Donna, torre e colonna h",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7k/pp2q1p1/1n2p1Bp/1b3pN1/1n1P3P/8/PP1K1PP1/1Q5R b - -&quot;,&quot;prima&quot;:&quot;h6g5&quot;,&quot;linea&quot;:[&quot;h4g5&quot;,&quot;h8g8&quot;,&quot;h1h8&quot;,&quot;g8h8&quot;,&quot;b1h1&quot;,&quot;h8g8&quot;,&quot;h1h7&quot;,&quot;g8f8&quot;,&quot;h7h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc33-42&quot;}\"></div>",
     "nr": 1,
     "sv": "La cattura in g5 scopre la torre in h1. La torre si sacrifica in h8 perché la donna possa entrare in h1 con scacco, poi in h7 e in h8.",
     "t": "Tocca al Bianco. La cattura di un pedone apre la colonna h. Matto in cinque mosse.",
     "tag": "Lichess 051YJ"
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 1,
     "s": "3.&nbsp;Ae4",
     "tito": "L’alfiere respira",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5nk1/2p3q1/1p1P1p2/4pP1Q/2P3p1/5p2/PPB5/5K2 b - -&quot;,&quot;prima&quot;:&quot;c7c5&quot;,&quot;sol&quot;:[&quot;c2e4&quot;],&quot;si&quot;:&quot;La minaccia è lo scacco in d5, sostenuto dal pedone c4.&quot;,&quot;altro&quot;:&quot;Quale pezzo aspettava che i pedoni si togliessero?&quot;,&quot;id&quot;:&quot;sc33-43&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa e4 è stata liberata dalla prima rottura. Da lì l’alfiere guarda d5, liberata dalla seconda, e il re in g8.",
     "t": "Le due rotture hanno preparato la strada. Trova la mossa di Alekhine."
    },
    {
     "l": 2,
     "s": "e4 e d5",
     "tito": "Il percorso",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;5nk1/2p3q1/1p1p1p2/3P1P1Q/2P1P1p1/5p2/PPB5/5K2 w - -&quot;,&quot;sol&quot;:[&quot;e4&quot;,&quot;d5&quot;],&quot;si&quot;:&quot;Una rottura per ciascuna casa.&quot;,&quot;aiuto&quot;:&quot;Segui la diagonale da c2 e poi quella che porta in g8.&quot;,&quot;id&quot;:&quot;sc33-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Dalla casa c2 l’alfiere va in e4 passando per d3, poi in d5, dove dà scacco. Tutte e due le case erano occupate da pedoni bianchi.",
     "t": "Tocca le due case, occupate da pedoni bianchi, di cui l’alfiere ha bisogno per dare scacco al re."
    },
    {
     "l": 1,
     "s": "18.&nbsp;d6+ Ae6 19.&nbsp;Axe6#",
     "tito": "Un pedone si toglie di mezzo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5Qkr/pppb2pp/1q1b4/3P4/2BP4/2P5/PP4PP/RN3RK1 b - -&quot;,&quot;prima&quot;:&quot;d6f8&quot;,&quot;linea&quot;:[&quot;d5d6&quot;,&quot;d7e6&quot;,&quot;c4e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc33-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone lascia d5 e apre la diagonale all’alfiere in c4. Il Nero può solo interporsi in e6, dove l’alfiere cattura e dà matto.",
     "t": "Tocca al Bianco. Apri la diagonale all’alfiere. Matto in due mosse.",
     "tag": "Lichess QGBEj"
    },
    {
     "l": 2,
     "s": "18…&nbsp;e4 19.&nbsp;f4 exf3",
     "tito": "La diagonale verso h2",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rb2r1k1/2q2pp1/p1p2n1p/2Ppp3/1P6/P3P2b/1B2BPPN/R2Q1RK1 w - -&quot;,&quot;prima&quot;:&quot;g2h3&quot;,&quot;linea&quot;:[&quot;e5e4&quot;,&quot;f2f4&quot;,&quot;e4f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc33-46&quot;}\"></div>",
     "nr": 1,
     "sv": "La spinta apre la diagonale alla donna in c7, che minaccia il matto in h2. Se il pedone f avanza di due passi per chiudere la diagonale, viene catturato en passant e la minaccia ritorna.",
     "t": "Tocca al Nero. Una spinta tranquilla apre la diagonale verso l’arrocco.",
     "tag": "Lichess nsIo6"
    },
    {
     "l": 3,
     "s": "17.&nbsp;e5 f5 18.&nbsp;exf6 Txf6 19.&nbsp;Dh7+",
     "tito": "Verso h7",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/3bbpp1/p1n1p2B/8/1p1PP3/P2Q1N2/2B2PPP/R4RK1 b - -&quot;,&quot;prima&quot;:&quot;g7h6&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;f7f5&quot;,&quot;e5f6&quot;,&quot;f8f6&quot;,&quot;d3h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;&quot;,&quot;id&quot;:&quot;sc33-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone libera la diagonale d3-h7. Il Nero deve chiuderla con il pedone f, ma la cattura en passant la riapre e la donna entra con scacco.",
     "t": "Tocca al Bianco. La donna e l’alfiere sono in fila, ma un pedone li ostacola.",
     "tag": "Lichess fQPy1"
    },
    {
     "l": 2,
     "s": "33…&nbsp;exf2+ 34.&nbsp;Rf1 Te1+ 35.&nbsp;Rxf2 Dg3#",
     "tito": "Una colonna per la torre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;6rk/R4Rp1/4r1q1/2PQ3p/5p1P/4p3/2P2PP1/6K1 w - -&quot;,&quot;prima&quot;:&quot;f7f5&quot;,&quot;linea&quot;:[&quot;e3f2&quot;,&quot;g1f1&quot;,&quot;e6e1&quot;,&quot;f1f2&quot;,&quot;g6g3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;&quot;,&quot;altro&quot;:&quot;Quale pedone chiude la colonna alla torre in e6?&quot;,&quot;id&quot;:&quot;sc33-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Il Nero ha ancora le due torri e nessun alfiere, quindi gli serve una colonna e non una diagonale. La cattura in f2 toglie il pedone dalla colonna e, la torre in e6 entra in e1 con scacco e attira il re. La donna dà matto in g3, protetta dal pedone in f4.",
     "t": "Tocca al Nero, che ha due torri e nessun alfiere. Apri la linea che gli serve. Matto in tre mosse.",
     "tag": "Lichess QPxsM"
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 2,
     "s": "h5 e c4",
     "tito": "Due diagonali aperte",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;rnbqkbnr/ppp3pp/3p4/4pp2/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -&quot;,&quot;sol&quot;:[&quot;h5&quot;,&quot;c4&quot;],&quot;si&quot;:&quot;Il pedone f7 era il principale riparo del re non arroccato.&quot;,&quot;aiuto&quot;:&quot;La donna dà scacco da un’estremità della diagonale che finisce in e8. L’alfiere si mette sulla diagonale che passa per f7 e finisce in g8.&quot;,&quot;id&quot;:&quot;sc33-49&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in f7 copriva il re su due diagonali, quella da h5 a e8 e quella da c4 a g8. Spostandolo, il Nero le apre mentre il re è ancora al centro.",
     "t": "Il pedone f ha lasciato f7, la casa in cui si incrociano due diagonali. Tocca la casa da cui la donna bianca, appena il cavallo si sposta, darà scacco sulla prima, e la casa della seconda in cui l’alfiere f1 arriva con una mossa."
    },
    {
     "l": 3,
     "s": "6.&nbsp;Cxe5",
     "tito": "Il cavallo resta in presa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkbnr/ppp3pp/3p4/4p3/3PN3/5N2/PPP2PPP/R1BQKB1R b KQkq -&quot;,&quot;prima&quot;:&quot;d6d5&quot;,&quot;sol&quot;:[&quot;f3e5&quot;,&quot;e4g5&quot;],&quot;si&quot;:&quot;La diagonale verso e8 è aperta, e la donna è pronta a usarla.&quot;,&quot;no&quot;:{&quot;e4g3&quot;:&quot;Il cavallo si salva, ma il Nero spinge in e4 e respira.&quot;},&quot;altro&quot;:&quot;Non ritirarti. Quale linea si aprirebbe per la donna se il cavallo lasciasse f3?&quot;,&quot;id&quot;:&quot;sc33-50&quot;}\"></div>",
     "nr": 1,
     "sv": "Invece di salvare il cavallo in e4 il Bianco cattura in e5. Se il Nero prende, la donna arriva in h5 con scacco e il re è in pericolo. È molto forte anche portare in g5 il cavallo attaccato, con idee simili.",
     "t": "Il Nero attacca il cavallo in e4. Il Bianco può sacrificarlo e aprire il gioco. Trova una mossa forte."
    },
    {
     "l": 1,
     "s": "7.&nbsp;Dh5+",
     "tito": "Il castigo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;rnbqkbnr/ppp3pp/8/3pN3/3PN3/8/PPP2PPP/R1BQKB1R b KQkq -&quot;,&quot;prima&quot;:&quot;d5e4&quot;,&quot;sol&quot;:[&quot;d1h5&quot;],&quot;si&quot;:&quot;Dopo la chiusura in g6 il cavallo cattura proprio in g6.&quot;,&quot;altro&quot;:&quot;Cerca uno scacco sulla diagonale che il pedone f7 non chiude più.&quot;,&quot;id&quot;:&quot;sc33-51&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna usa la diagonale lasciata aperta dal pedone f. Il re non può arroccare e non ha case comode.",
     "t": "Il Nero ha preso il cavallo. Continua l’attacco."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Cd7 (anche 1…&nbsp;Ce8)",
     "tito": "Una mossa di preparazione",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;gira&quot;:1,&quot;fen&quot;:&quot;r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N5/PP2BPPP/R1BQNRK1 b - -&quot;,&quot;sol&quot;:[&quot;f6d7&quot;,&quot;f6e8&quot;],&quot;no&quot;:{&quot;f6g4&quot;:&quot;L’alfiere in e2 cattura in g4 e il Nero perde un pezzo.&quot;,&quot;f6h5&quot;:&quot;L’alfiere in e2 può catturarlo e rovinare i pedoni davanti al re.&quot;,&quot;f6e4&quot;:&quot;Il cavallo in c3 lo cattura.&quot;,&quot;f6d5&quot;:&quot;Il pedone è protetto e il cavallo è perduto.&quot;},&quot;si&quot;:&quot;Ora la spinta in f5 è pronta. Re al sicuro, centro chiuso e torre già sulla colonna.&quot;,&quot;altro&quot;:&quot;Quale pezzo sbarra la strada al pedone f7?&quot;,&quot;id&quot;:&quot;sc33-52&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re è arroccato, il centro è chiuso e la torre è già in f8. Manca solo la strada libera per il pedone f. In d7 il cavallo controlla anche c5, in e8 protegge d6.",
     "t": "Il re è al sicuro e il centro è chiuso, quindi il Nero vuole rompere in f5. Fai la mossa di preparazione che libera la strada al pedone f, mettendo il pezzo in una casa sicura e utile."
    },
    {
     "l": 2,
     "s": "a) F · b) V · c) V · d) F",
     "tito": "Vero o falso?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Una rottura favorisce sempre chi la gioca.&quot;,0,&quot;Le linee aperte servono a chi ha i pezzi più pronti.&quot;],[&quot;Un centro chiuso rende meno rischiose le rotture sul fianco.&quot;,1,&quot;L’avversario non può rispondere aprendo il gioco contro il re.&quot;],[&quot;A volte conviene una mossa di preparazione prima di rompere.&quot;,1,&quot;Il Nero dell’ultimo esempio sposta prima il cavallo da f6.&quot;],[&quot;Se una rottura è buona conviene rimandarla il più possibile.&quot;,0,&quot;L’avversario avrebbe il tempo di impedirla.&quot;]],&quot;id&quot;:&quot;sc33-53&quot;}\"></div>",
     "nr": 1,
     "tag": "VERO O FALSO?"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc33.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Posizioni di partite giocate su Lichess. In ciascuna la prima mossa è una spinta o una cattura di pedone che apre una linea.",
    "es": [
     {
      "l": 1,
      "s": "26.&nbsp;hxg6 fxg6 27.&nbsp;Txh6",
      "tito": "La torre guarda h6",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3r1k1/pb3p1p/1p4pb/2p1q2P/2PpP3/3Q1PN1/PP3B2/1K3R1R w - -&quot;,&quot;linea&quot;:[&quot;h5g6&quot;,&quot;f7g6&quot;,&quot;h1h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone h ha aperto la colonna alla torre.&quot;,&quot;id&quot;:&quot;sc33-54&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre in h1 è chiusa dal pedone h5. Catturando in g6 il pedone le apre la colonna, e l’alfiere in h6 resta senza difesa. Se il Nero non riprende, il pedone continua a catturare con scacco in f7 o in h7 e l’alfiere cade lo stesso.",
      "t": "Tocca al Bianco. Apri la colonna h e vinci l’alfiere.",
      "tag": "Lichess SvcxX"
     },
     {
      "l": 1,
      "s": "18.&nbsp;f6 Dxf6 19.&nbsp;Txf6",
      "tito": "La minaccia in g7",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1nqr1k1/ppp2pp1/1bbp4/4pPQ1/4P3/2PP2NP/PP4BK/RN3R2 w - -&quot;,&quot;linea&quot;:[&quot;f5f6&quot;,&quot;d8f6&quot;,&quot;f1f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre in f1 aspettava solo che il pedone si spostasse.&quot;,&quot;id&quot;:&quot;sc33-55&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone in f6 sostiene il matto in g7. Per evitarlo la donna nera deve catturarlo, ma ora la torre in f1 vede tutta la colonna e prende la donna.",
      "t": "Tocca al Bianco. Trova la spinta che minaccia matto e apre la colonna f.",
      "tag": "Lichess tk6q1"
     },
     {
      "l": 1,
      "s": "20…&nbsp;f3+ 21.&nbsp;Axf3 Dxd2",
      "tito": "Donne sulla stessa diagonale",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1b1k2r/6pp/p3p3/1p1pP1q1/3P1p2/6N1/PP1QBPK1/R4R2 b kq -&quot;,&quot;linea&quot;:[&quot;f4f3&quot;,&quot;e2f3&quot;,&quot;g5d2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo scacco del pedone ha scoperto la donna in g5.&quot;,&quot;id&quot;:&quot;sc33-56&quot;}\"></div>",
      "nr": 1,
      "sv": "Le due donne sono sulla stessa diagonale, separate dal pedone f4. La spinta in f3 dà scacco al re, quindi il Bianco non ha il tempo di salvare la donna in d2.",
      "t": "Tocca al Nero. Vinci la donna.",
      "tag": "Lichess o0EbN"
     },
     {
      "l": 2,
      "s": "23.&nbsp;gxf5+ Rf8 24.&nbsp;Dxh8+",
      "tito": "La colonna del re",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r6r/1p3pk1/p1q1b3/5p1Q/6P1/P2B3P/1PP2P2/2K3R1 w - -&quot;,&quot;linea&quot;:[&quot;g4f5&quot;,&quot;g7f8&quot;,&quot;h5h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re difendeva la torre in h8 e ha dovuto lasciarla.&quot;,&quot;id&quot;:&quot;sc33-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone cattura in f5 e lascia la colonna g alla torre, che dà scacco. Il re si allontana, la torre in h8 perde un difensore e la donna la cattura con un altro scacco.",
      "t": "Tocca al Bianco. Apri la colonna g e vinci materiale.",
      "tag": "Lichess CHFDg"
     },
     {
      "l": 2,
      "s": "40…&nbsp;f3+ 41.&nbsp;Dxd6 Dxg2#",
      "tito": "L’alfiere nascosto",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;R1b4k/6pp/2Qb4/8/3P1p2/2P4P/3N1qBK/8 b - -&quot;,&quot;linea&quot;:[&quot;f4f3&quot;,&quot;c6d6&quot;,&quot;f2g2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Un pedone ha aperto la diagonale e insieme ha sostenuto la donna.&quot;,&quot;id&quot;:&quot;sc33-58&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone lascia f4 e scopre l’alfiere in d6, che dà scacco al re in h2. Intanto il pedone in f3 protegge g2, dove la donna dà matto qualunque sia la risposta.",
      "t": "Tocca al Nero. Matto in due mosse.",
      "tag": "Lichess iphQY"
     },
     {
      "l": 2,
      "s": "46.&nbsp;h4+ Rxh4 47.&nbsp;Th2+ Rg5 48.&nbsp;Th5#",
      "tito": "Un pedone per una colonna",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1r5/5p2/p3bp1p/3p2k1/1P2nNP1/P1p1PK1P/2R5/B7 w - -&quot;,&quot;linea&quot;:[&quot;h3h4&quot;,&quot;g5h4&quot;,&quot;c2h2&quot;,&quot;h4g5&quot;,&quot;h2h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il sacrificio ha aperto la colonna h alla torre.&quot;,&quot;id&quot;:&quot;sc33-59&quot;}\"></div>",
      "nr": 1,
      "sv": "Il re nero deve catturare in h4, perché f4 è difesa. Il pedone h non c’è più, e la torre arriva in h2 con scacco. Il re torna in g5 e la torre dà matto in h5, protetta dal pedone g4.",
      "t": "Tocca al Bianco. Matto in tre mosse.",
      "tag": "Lichess nXzRQ"
     },
     {
      "l": 3,
      "s": "22.&nbsp;f6+ Rh8 23.&nbsp;Dh6 Tg8 24.&nbsp;Axe4",
      "tito": "Il cuneo in f6",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3rr3/1pq2pkp/p2p2p1/5P2/P3b3/3B4/2PQ2PP/1R3RK1 w - -&quot;,&quot;linea&quot;:[&quot;f5f6&quot;,&quot;g7h8&quot;,&quot;d2h6&quot;,&quot;e8g8&quot;,&quot;d3e4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La torre aveva due compiti e ne ha potuto svolgere uno solo.&quot;,&quot;id&quot;:&quot;sc33-60&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone in f6 controlla g7 e la donna in h6 minaccia di darvi matto. La torre deve difendere da g8, ma era l’unica a proteggere l’alfiere in e4, che viene catturato.",
      "t": "Tocca al Bianco. Vinci un pezzo.",
      "tag": "Lichess 2eqKd"
     },
     {
      "l": 3,
      "s": "24.&nbsp;f6+ Dxf6 25.&nbsp;Dxh8#",
      "tito": "La torre perde un guardiano",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1rbq3r/2n2pk1/p2p2p1/2pPpP2/4P1N1/P6Q/1pP1K3/1R3B1R w - -&quot;,&quot;linea&quot;:[&quot;f5f6&quot;,&quot;d8f6&quot;,&quot;h3h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Una spinta ha costretto un difensore a lasciare il suo posto.&quot;,&quot;id&quot;:&quot;sc33-61&quot;}\"></div>",
      "nr": 1,
      "sv": "La torre in h8 è difesa dal re e dalla donna. Lo scacco del pedone obbliga uno dei due ad abbandonarla. In ogni caso la donna cattura in h8 e dà matto.",
      "t": "Tocca al Bianco. Matto in due mosse.",
      "tag": "Lichess tLMaN"
     },
     {
      "l": 3,
      "s": "22.&nbsp;f6+ Rg8 23.&nbsp;Txh8+ Rxh8 24.&nbsp;Dh6+ Rg8 25.&nbsp;Dg7#",
      "tito": "La casa g7",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r6r/5pk1/1q1b2p1/p1p1pPQ1/3pP3/1P1P3R/P5PP/R5K1 w - -&quot;,&quot;linea&quot;:[&quot;f5f6&quot;,&quot;g7g8&quot;,&quot;h3h8&quot;,&quot;g8h8&quot;,&quot;g5h6&quot;,&quot;h8g8&quot;,&quot;h6g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Senza il cuneo in f6 la donna non avrebbe potuto dare matto in g7.&quot;,&quot;id&quot;:&quot;sc33-62&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone in f6 prende il controllo di g7. La torre si sacrifica in h8 per portare il re nell’angolo, poi la donna entra in h6 e conclude in g7. Se il re va subito in f8, la torre dà matto in h8.",
      "t": "Tocca al Bianco. Matto in quattro mosse.",
      "tag": "Lichess BQuaf"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: aprire le linee con i pedoni",
  "gruppi": [
   {
    "istr": "I problemi vanno dal più facile al più difficile. La prima mossa è sempre di pedone.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r6r/pp1k1pp1/4p3/2bpP3/5P1p/P1N3n1/1P4PP/R1B2R1K w - -&quot;,&quot;prima&quot;:&quot;h2g3&quot;,&quot;linea&quot;:[&quot;h4g3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone cattura in g3 e apre la colonna h alla torre.&quot;,&quot;id&quot;:&quot;li-ZSri3&quot;,&quot;tit&quot;:&quot;Lichess ZSri3 · difficoltà 760&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4r1k1/7p/pq2PBpb/1p6/4bN2/1Q6/P4PPP/5RK1 b - -&quot;,&quot;prima&quot;:&quot;h6f4&quot;,&quot;linea&quot;:[&quot;e6e7&quot;,&quot;e4d5&quot;,&quot;b3d5&quot;,&quot;b6e6&quot;,&quot;d5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La spinta in e7 apre alla donna la diagonale verso g8.&quot;,&quot;id&quot;:&quot;li-8ppsb&quot;,&quot;tit&quot;:&quot;Lichess 8ppsb · difficoltà 792&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/p5pp/b3p3/4B3/Pb1Pp3/1Np1P2P/5PP1/R3K2R w KQkq -&quot;,&quot;prima&quot;:&quot;b3c5&quot;,&quot;linea&quot;:[&quot;c3c2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La spinta in c2 apre la diagonale all’alfiere in b4.&quot;,&quot;id&quot;:&quot;li-qPJiQ&quot;,&quot;tit&quot;:&quot;Lichess qPJiQ · difficoltà 794&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/pb3p2/2p1p1p1/2bpP1q1/B4P1p/2N3P1/PP4P1/3R1Q1K w kq -&quot;,&quot;prima&quot;:&quot;f4g5&quot;,&quot;linea&quot;:[&quot;h4g3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone cattura in g3 e apre la colonna h alla torre.&quot;,&quot;id&quot;:&quot;li-l9e2u&quot;,&quot;tit&quot;:&quot;Lichess l9e2u · difficoltà 877&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/1b1pbpp1/pq2p3/1p5p/4PPn1/2P4P/PPBNQ1P1/R1B2R1K w kq -&quot;,&quot;prima&quot;:&quot;h3g4&quot;,&quot;linea&quot;:[&quot;h5g4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La cattura in g4 apre la colonna h e il re è sotto il tiro della torre.&quot;,&quot;id&quot;:&quot;li-DhuDL&quot;,&quot;tit&quot;:&quot;Lichess DhuDL · difficoltà 915&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r5k1/1p1b2q1/p5p1/2pPb3/2B1P3/8/PP2Q1P1/2K2R2 b - -&quot;,&quot;prima&quot;:&quot;a8f8&quot;,&quot;linea&quot;:[&quot;d5d6&quot;,&quot;g8h7&quot;,&quot;f1h1&quot;,&quot;g7h6&quot;,&quot;h1h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La spinta in d6 apre la diagonale all’alfiere in c4 e scaccia il re dalla sua casa.&quot;,&quot;id&quot;:&quot;li-bVdLI&quot;,&quot;tit&quot;:&quot;Lichess bVdLI · difficoltà 1286&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/p4pnp/2pp2PB/8/N3P1Q1/q6P/P5P1/R6K b - -&quot;,&quot;prima&quot;:&quot;a3a4&quot;,&quot;linea&quot;:[&quot;g6h7&quot;,&quot;g8h7&quot;,&quot;g4g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La cattura in h7 apre la colonna g alla donna, che dà matto in g7.&quot;,&quot;id&quot;:&quot;li-FBt69&quot;,&quot;tit&quot;:&quot;Lichess FBt69 · difficoltà 1371&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1rk1/2p2p2/1pq1nQpP/8/p1Pp2P1/P7/2P2K2/3R1R2 b - -&quot;,&quot;prima&quot;:&quot;d4d3&quot;,&quot;linea&quot;:[&quot;h6h7&quot;,&quot;g8h7&quot;,&quot;f1h1&quot;,&quot;c6h1&quot;,&quot;d1h1&quot;,&quot;h7g8&quot;,&quot;f6h8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone si sacrifica in h7 per attirare il re sulla colonna h, dove arriva la torre.&quot;,&quot;id&quot;:&quot;li-M9MRZ&quot;,&quot;tit&quot;:&quot;Lichess M9MRZ · difficoltà 1480&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r7/2q1pp2/3p2kb/6pp/1p1BP3/1P1Q4/1PrN1KPP/3R4 b - -&quot;,&quot;prima&quot;:&quot;g5g4&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;f7f5&quot;,&quot;e5f6&quot;,&quot;g6f7&quot;,&quot;d3h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La spinta in e5 apre alla donna la diagonale verso h7.&quot;,&quot;id&quot;:&quot;li-s5byL&quot;,&quot;tit&quot;:&quot;Lichess s5byL · difficoltà 1529&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1n4rr/1b6/pPkNp3/2PpP3/R2P4/6pp/3N2P1/R6K w - -&quot;,&quot;prima&quot;:&quot;a1g1&quot;,&quot;linea&quot;:[&quot;h3g2&quot;,&quot;h1g2&quot;,&quot;h8h2&quot;,&quot;g2f3&quot;,&quot;h2d2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La cattura in g2 apre la colonna h alla torre.&quot;,&quot;id&quot;:&quot;li-eTZYw&quot;,&quot;tit&quot;:&quot;Lichess eTZYw · difficoltà 1610&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r2q1rk1/pppbbp2/3p1n1Q/8/4P3/2NB3P/PPP2PP1/R3K2R b KQ -&quot;,&quot;prima&quot;:&quot;f6h7&quot;,&quot;linea&quot;:[&quot;e4e5&quot;,&quot;f7f5&quot;,&quot;e5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La spinta in e5 apre la diagonale all’alfiere, e la cattura en passant impedisce di richiuderla.&quot;,&quot;id&quot;:&quot;li-MeJBU&quot;,&quot;tit&quot;:&quot;Lichess MeJBU · difficoltà 1642&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1rb2rnk/1p1p1p1Q/4p1p1/qp2PP1P/8/2PB4/P1PB2P1/R3K2R b KQ -&quot;,&quot;prima&quot;:&quot;h8h7&quot;,&quot;linea&quot;:[&quot;h5g6&quot;,&quot;h7g7&quot;,&quot;h1h7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La cattura in g6 apre la colonna h alla torre.&quot;,&quot;id&quot;:&quot;li-SfGlw&quot;,&quot;tit&quot;:&quot;Lichess SfGlw · difficoltà 1732&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r4rk1/2q1bp2/4p1P1/2p1PP1p/p3P2P/Pn1Q3N/1PK5/6RR b - -&quot;,&quot;prima&quot;:&quot;f8d8&quot;,&quot;linea&quot;:[&quot;g6f7&quot;,&quot;g8f7&quot;,&quot;f5e6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La cattura in f7 apre la colonna g alle torri.&quot;,&quot;id&quot;:&quot;li-gClD9&quot;,&quot;tit&quot;:&quot;Lichess gClD9 · difficoltà 1774&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3r1rk1/ppp3pp/2nb4/4pp2/4P3/2P4q/PP2BP1N/R1B1QRK1 w - -&quot;,&quot;prima&quot;:&quot;e4f5&quot;,&quot;linea&quot;:[&quot;e5e4&quot;,&quot;f2f4&quot;,&quot;e4f3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La spinta in e4 apre all’alfiere la diagonale verso h2.&quot;,&quot;id&quot;:&quot;li-W67un&quot;,&quot;tit&quot;:&quot;Lichess W67un · difficoltà 1795&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;2rqr1k1/5ppp/2p3P1/p1b1pQ1P/np2P3/8/PPPBKP2/6RR b - -&quot;,&quot;prima&quot;:&quot;c8c7&quot;,&quot;linea&quot;:[&quot;g6h7&quot;,&quot;g8h8&quot;,&quot;g1g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La cattura in h7 apre la colonna g alla torre.&quot;,&quot;id&quot;:&quot;li-sji8e&quot;,&quot;tit&quot;:&quot;Lichess sji8e · difficoltà 1881&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5rk1/5p1p/3N2P1/2p1P1n1/3pB2q/1P2bQ2/rB4RP/1R5K b - -&quot;,&quot;prima&quot;:&quot;g5f3&quot;,&quot;linea&quot;:[&quot;g6h7&quot;,&quot;g8h8&quot;,&quot;d6f7&quot;,&quot;f8f7&quot;,&quot;g2g8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La cattura in h7 apre insieme la colonna g e la diagonale dell’alfiere.&quot;,&quot;id&quot;:&quot;li-r74lr&quot;,&quot;tit&quot;:&quot;Lichess r74lr · difficoltà 1900&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/r7/5npk/p1qr2p1/1p1p1P1P/1P1P2R1/2PQ2P1/5RK1 b - -&quot;,&quot;prima&quot;:&quot;g5h4&quot;,&quot;linea&quot;:[&quot;f4f5&quot;,&quot;h6h7&quot;,&quot;g3g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La spinta in f5 apre la diagonale alla donna e la colonna alla torre, e il Nero non può difendere tutto.&quot;,&quot;id&quot;:&quot;li-0Yba3&quot;,&quot;tit&quot;:&quot;Lichess 0Yba3 · difficoltà 2018&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k4r1/pp3B2/1bp2n1p/4p2r/P4n2/1P2N1P1/2P2PK1/2QR1R2 w - -&quot;,&quot;prima&quot;:&quot;g2f3&quot;,&quot;linea&quot;:[&quot;e5e4&quot;,&quot;f3f4&quot;,&quot;b6c7&quot;,&quot;d1d6&quot;,&quot;c7d6&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La spinta in e4 apre la quinta traversa alla torre, che controlla le case di fuga del re.&quot;,&quot;id&quot;:&quot;li-oBqyf&quot;,&quot;tit&quot;:&quot;Lichess oBqyf · difficoltà 2063&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r3k2r/p1pb1ppp/3b4/1Pp1p1n1/Q1P4q/3P1B2/P4PPP/RNB2RK1 w kq -&quot;,&quot;prima&quot;:&quot;f3a8&quot;,&quot;linea&quot;:[&quot;e5e4&quot;,&quot;f2f4&quot;,&quot;e4f3&quot;,&quot;g2g3&quot;,&quot;d6g3&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La spinta in e4 apre all’alfiere la diagonale verso h2.&quot;,&quot;id&quot;:&quot;li-fATOS&quot;,&quot;tit&quot;:&quot;Lichess fATOS · difficoltà 2175&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;7r/1b1q2k1/p3p1p1/1p1p3r/1PR5/P2B1NP1/Q4P2/b3R1K1 w - -&quot;,&quot;prima&quot;:&quot;a2a1&quot;,&quot;linea&quot;:[&quot;d5d4&quot;,&quot;a1d4&quot;,&quot;d7d4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La spinta in d4 apre la grande diagonale all’alfiere in b7.&quot;,&quot;id&quot;:&quot;li-Dk9VA&quot;,&quot;tit&quot;:&quot;Lichess Dk9VA · difficoltà 2300&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Cerca un tuo pezzo chiuso da un tuo pedone, poi chiediti come quel pedone può togliersi di mezzo con una minaccia.&quot;},&quot;id&quot;:&quot;sc33-63&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
