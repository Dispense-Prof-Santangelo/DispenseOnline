/* SCACCHI, CAPITOLO 45 — testi originali. File generato da SCACCHI/generatori/cap45.py: non modificare a mano. */
LIBRO.capitoli.sc45.esercizi = {
 "p1": [
  {
   "es": [
    {
     "l": 1,
     "s": "f6 e f8",
     "tito": "Le case sicure",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/5P2/4K3/8/2B5/8 w - -&quot;,&quot;sol&quot;:[&quot;f6&quot;,&quot;f8&quot;],&quot;si&quot;:&quot;Sono le due case scure sulla strada del pedone.&quot;,&quot;aiuto&quot;:&quot;L’alfiere bianco in c2 è su una casa chiara. Quali case non raggiungerà mai?&quot;,&quot;id&quot;:&quot;sc45-1&quot;}\"></div>",
     "nr": 1,
     "sv": "Gli alfieri si muovono sulle case chiare. Il re che si ferma davanti al pedone su una casa scura non può ricevere scacco dall’alfiere. In f7, casa chiara, può essere cacciato.",
     "t": "Il pedone bianco è in f5 e gli alfieri sono campochiari. Tocca le case della colonna f, davanti al pedone, da cui nessuno può scacciare il re nero."
    },
    {
     "l": 1,
     "s": "1…&nbsp;Rf7",
     "tito": "In tempo per la patta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/6k1/3P4/5B2/3K4/8/4b3/8 b - -&quot;,&quot;sol&quot;:[&quot;g7f7&quot;],&quot;si&quot;:&quot;Il re arriverà in d8 e non si muoverà più.&quot;,&quot;altro&quot;:&quot;In quale casa il re nero sarebbe al sicuro davanti al pedone?&quot;,&quot;gira&quot;:1,&quot;id&quot;:&quot;sc45-2&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re va in e8 e poi in d8, davanti al pedone. La casa d8 è scura e gli alfieri sono campochiari, quindi nessuno potrà scacciarlo. Con qualsiasi altra mossa il Bianco vince.",
     "t": "Muove il Nero. Una sola mossa pareggia."
    },
    {
     "l": 1,
     "s": "53…&nbsp;Ag5+ 54.&nbsp;Re2 Axc1",
     "tito": "Sulla stessa diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3b4/8/8/8/p1k2K2/8/P7/2B5 w - -&quot;,&quot;prima&quot;:&quot;f4e3&quot;,&quot;linea&quot;:[&quot;d8g5&quot;,&quot;e3e2&quot;,&quot;g5c1&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re si sposta e l’alfiere bianco cade.&quot;,&quot;altro&quot;:&quot;Re e alfiere bianchi sono sulla stessa diagonale.&quot;,&quot;id&quot;:&quot;sc45-3&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in g5 colpisce il re e, dietro di lui, l’alfiere in c1. È un’infilata, possibile soltanto perché i due alfieri si muovono sulle case dello stesso colore.",
     "t": "Muove il Nero. Sfrutta la posizione del re e dell’alfiere bianchi.",
     "tag": "Lichess CDV4p"
    },
    {
     "l": 2,
     "s": "48.&nbsp;Ah6 Rf6 49.&nbsp;Axg7+ Rxg7 50.&nbsp;Rg5 e4 51.&nbsp;Rf4 Rxg6 52.&nbsp;Rxe4",
     "tito": "Il cambio che semplifica",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5b2/8/6P1/4pk1K/2p5/2P5/3B4/8 b - -&quot;,&quot;prima&quot;:&quot;f8g7&quot;,&quot;linea&quot;:[&quot;d2h6&quot;,&quot;f5f6&quot;,&quot;h6g7&quot;,&quot;f6g7&quot;,&quot;h5g5&quot;,&quot;e5e4&quot;,&quot;g5f4&quot;,&quot;g7g6&quot;,&quot;f4e4&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il finale di pedoni è vinto.&quot;,&quot;altro&quot;:&quot;Pensa a un cambio di alfieri e al finale di pedoni che resta.&quot;,&quot;id&quot;:&quot;sc45-4&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si offre in h6 e il Nero non può evitare il cambio. Resta un finale di re e pedoni in cui il re bianco è più attivo, conquista il pedone in e5 e poi vince con il pedone c.",
     "t": "Muove il Bianco. Il pedone in g6 è avanzato, ma l’alfiere nero lo tiene fermo.",
     "tag": "Lichess 3rdag"
    },
    {
     "l": 1,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Stesso colore, altre regole",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Un alfiere camposcuro bianco e uno camposcuro nero si possono cambiare.&quot;,1,&quot;Percorrono le stesse case, quindi possono catturarsi.&quot;],[&quot;Il re che difende sta meglio su una casa del colore degli alfieri.&quot;,0,&quot;È il contrario. Su quelle case può ricevere scacco.&quot;],[&quot;Con alfieri dello stesso colore chi difende ha una zona della scacchiera tutta sua.&quot;,0,&quot;Accade con gli alfieri di colore diverso. Qui ogni casa di un alfiere è raggiungibile dall’altro.&quot;],[&quot;Il re nero in c8, con gli alfieri camposcuri e il pedone bianco in c6, non può essere scacciato.&quot;,1,&quot;La casa c8 è chiara. È la prima posizione di patta.&quot;]],&quot;id&quot;:&quot;sc45-5&quot;}\"></div>",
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
     "s": "1.&nbsp;Af5",
     "tito": "Una casa protetta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/3P4/6K1/8/4k2b/2B5/8 w - -&quot;,&quot;sol&quot;:[&quot;c2f5&quot;],&quot;si&quot;:&quot;La diagonale è chiusa e il pedone passa.&quot;,&quot;altro&quot;:&quot;Da quale diagonale l’alfiere nero controlla d7?&quot;,&quot;no&quot;:{&quot;d6d7&quot;:&quot;L’alfiere nero cattura il pedone e la partita è patta.&quot;},&quot;id&quot;:&quot;sc45-6&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere nero controlla d7 dalla diagonale h3–c8. In f5 l’alfiere bianco, protetto dal re, gliela chiude. Dopo il cambio il re nero è troppo lontano dal pedone.",
     "t": "Muove il Bianco. Una sola mossa vince."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Ad1",
     "tito": "Attaccare e inchiodare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/3P4/7k/6b1/1B2K3/8/8 w - -&quot;,&quot;sol&quot;:[&quot;b3d1&quot;],&quot;si&quot;:&quot;L’inchiodatura toglie al Nero l’unico difensore.&quot;,&quot;altro&quot;:&quot;Dietro l’alfiere nero, su una diagonale, c’è il suo re.&quot;,&quot;no&quot;:{&quot;d6d7&quot;:&quot;L’alfiere cattura in d7.&quot;},&quot;id&quot;:&quot;sc45-7&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in g4 è inchiodato al re in h5. Non può lasciare la diagonale d1–h5 e quindi non sorveglia più d7. Se cattura in d1, il pedone avanza e promuove.",
     "t": "Muove il Bianco. Una sola mossa vince."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Ae6",
     "tito": "Una barriera in e6",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;6b1/2k5/5K2/3P4/6B1/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;g4e6&quot;],&quot;si&quot;:&quot;L’alfiere nero è cacciato dalla diagonale g8–a2.&quot;,&quot;altro&quot;:&quot;Il pedone d5 è attaccato. Quale casa lo difende e intanto toglie la diagonale all’alfiere nero?&quot;,&quot;id&quot;:&quot;sc45-8&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere bianco si offre in e6, protetto dal re e dal pedone. Se il Nero cambia, il pedone riprende in e6 e promuove. Se si ritira, il re bianco va in e7 e il pedone avanza.",
     "t": "Muove il Bianco. Una sola mossa vince."
    },
    {
     "l": 2,
     "s": "53…&nbsp;Ag7 54.&nbsp;Af4 b2",
     "tito": "Sulla grande diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5b2/7k/8/4BK2/6P1/1p6/8/8 w - -&quot;,&quot;prima&quot;:&quot;g4g5&quot;,&quot;linea&quot;:[&quot;f8g7&quot;,&quot;e5f4&quot;,&quot;b3b2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Nessuno controlla più b2.&quot;,&quot;altro&quot;:&quot;Quale mossa di alfiere contende la grande diagonale?&quot;,&quot;id&quot;:&quot;sc45-9&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere bianco controlla b2 dalla grande diagonale. Il Nero gli offre il cambio in g7. Se il Bianco cattura, il re riprende e il pedone promuove. Se si ritira, il pedone arriva in b2.",
     "t": "Muove il Nero. Il pedone b3 ha bisogno della casa b2.",
     "tag": "Lichess mOg8b"
    },
    {
     "l": 3,
     "s": "57.&nbsp;Rc6 Af6 58.&nbsp;Rd7 Rc4 59.&nbsp;Ad8",
     "tito": "Il re apre, l’alfiere chiude",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3b4/2B5/p3P3/3K4/8/1k6/8/8 b - -&quot;,&quot;prima&quot;:&quot;d8e7&quot;,&quot;linea&quot;:[&quot;d5c6&quot;,&quot;e7f6&quot;,&quot;c6d7&quot;,&quot;b3c4&quot;,&quot;c7d8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Prima il re, poi l’intercettazione.&quot;,&quot;altro&quot;:&quot;Il re deve arrivare in d7. Per quale strada?&quot;,&quot;id&quot;:&quot;sc45-10&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco passa per c6 e arriva in d7, dove sostiene il pedone. Infine l’alfiere si mette in d8, sulla seconda diagonale di quello nero, e il pedone passa per e7.",
     "t": "Muove il Bianco. Il pedone e6 è fermato dall’alfiere in e7.",
     "tag": "Lichess KLRzF"
    },
    {
     "l": 2,
     "s": "d8, g5 oppure h4",
     "tito": "La seconda strada",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;metti&quot;,&quot;fen&quot;:&quot;8/5K2/4P3/2B5/8/8/8/k7 w - -&quot;,&quot;pezzo&quot;:&quot;bB&quot;,&quot;sol&quot;:[&quot;d8&quot;,&quot;g5&quot;,&quot;h4&quot;],&quot;si&quot;:&quot;L’alfiere sorveglia e7 dalla diagonale d8–h4, che il Bianco non ha ancora chiuso.&quot;,&quot;no&quot;:{&quot;d6&quot;:&quot;La diagonale è quella già occupata dall’alfiere bianco, che cattura in d6.&quot;,&quot;b4&quot;:&quot;L’alfiere bianco in c5 chiude la strada verso e7, e può anche catturare.&quot;,&quot;a3&quot;:&quot;L’alfiere bianco in c5 chiude la strada verso e7.&quot;,&quot;f8&quot;:&quot;Il re bianco in f7 cattura l’alfiere.&quot;,&quot;f6&quot;:&quot;Il re bianco in f7 cattura l’alfiere.&quot;,&quot;e7&quot;:&quot;L’alfiere si mette sulla strada del pedone, ma il re bianco lo cattura.&quot;},&quot;altro&quot;:&quot;Per la casa e7 passano due diagonali. Una è già in mano al Bianco.&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;h4&quot;,&quot;d8&quot;]],&quot;g&quot;:[&quot;e7&quot;]},&quot;id&quot;:&quot;sc45-11&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa e7 si trova su due diagonali abbastanza lunghe, a3–f8 e d8–h4. L’alfiere bianco in c5 chiude la prima, il Nero usa la seconda. Per questo un pedone in e6 è difficile da promuovere contro un alfiere solo. Con un pedone in g6 la seconda diagonale, f8–h6, avrebbe soltanto tre case.",
     "t": "Il pedone bianco vuole passare da e7. Metti l’alfiere nero in una casa da cui controlla e7, senza che un pezzo bianco possa catturarlo."
    }
   ]
  }
 ],
 "p3": [
  {
   "es": [
    {
     "l": 2,
     "s": "1…&nbsp;Rg7",
     "tito": "Il momento di partire",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;5k2/3b4/3P4/4K2B/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;f8g7&quot;],&quot;si&quot;:&quot;Il re nero va dall’altra parte.&quot;,&quot;altro&quot;:&quot;L’alfiere da solo non basta. Da che parte deve passare il re?&quot;,&quot;prima&quot;:&quot;e5d5&quot;,&quot;no&quot;:{&quot;d7a4&quot;:&quot;È la mossa che nel paragrafo fa perdere il Nero.&quot;},&quot;gira&quot;:1,&quot;id&quot;:&quot;sc45-12&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero parte per f6 ed e5 e arriva alle spalle di quello bianco. Con tutte le altre mosse il Bianco vince.",
     "t": "Il re bianco è appena arrivato in d5. Trova l’unica mossa che pareggia."
    },
    {
     "l": 1,
     "s": "c6",
     "tito": "La casa contesa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;4B3/2K5/3P4/2k5/8/7b/8/8 w - -&quot;,&quot;sol&quot;:[&quot;c6&quot;],&quot;si&quot;:&quot;Per questo il re nero sta proprio in c5.&quot;,&quot;aiuto&quot;:&quot;Cerca una casa chiara vicina a tutti e due i re.&quot;,&quot;id&quot;:&quot;sc45-13&quot;}\"></div>",
     "nr": 1,
     "sv": "In c6 l’alfiere bianco chiuderebbe la diagonale a4–e8. Ma il re in c5 controlla quella casa. Se gli alfieri si cambiano in c6, il re bianco non può riprendere e la partita è patta.",
     "t": "L’alfiere bianco vorrebbe intercettare da una casa accanto al suo re, ma il re nero la controlla. Quale?"
    },
    {
     "l": 2,
     "s": "1…&nbsp;Rc3",
     "tito": "Il re gira alle spalle",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/1K1P4/1B6/6b1/8/1k6/8 b - -&quot;,&quot;sol&quot;:[&quot;b2c3&quot;],&quot;si&quot;:&quot;Fra due mosse il re sarà in c5.&quot;,&quot;altro&quot;:&quot;Il re nero è lontano dal pedone, ma non deve arrivarci davanti.&quot;,&quot;gira&quot;:1,&quot;id&quot;:&quot;sc45-14&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero segue quello bianco. Se il Bianco va in c7, il Nero risponde in d4 e poi in c5, alle spalle del re avversario. È la seconda posizione di patta.",
     "t": "Muove il Nero. Una sola mossa pareggia."
    },
    {
     "l": 3,
     "s": "1.&nbsp;Ae2",
     "tito": "L’offerta da lontano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/2K5/3P4/1b5B/5k2/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;h5e2&quot;],&quot;si&quot;:&quot;L’alfiere nero perde la sua diagonale migliore.&quot;,&quot;altro&quot;:&quot;L’alfiere nero ha due diagonali. Attaccalo in modo che non possa scegliere.&quot;,&quot;id&quot;:&quot;sc45-15&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si offre sulla diagonale f1–a6. Se il Nero cattura, il pedone promuove. Se l’alfiere va in d7, il re lo prende e il pedone di resto vince, perché il re nero è troppo indietro. Sulla diagonale a4–e8 il Nero perde ancora, ma più lentamente.",
     "t": "Muove il Bianco. Il re nero è alle spalle, ma in f4 è troppo lontano. Una sola mossa vince."
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Due posizioni di patta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Nella prima posizione di patta il re sta davanti al pedone.&quot;,1,&quot;E su una casa di colore diverso da quelle degli alfieri.&quot;],[&quot;Nella seconda posizione il re ferma il pedone da vicino.&quot;,0,&quot;Sta alle spalle del re avversario. A sorvegliare il pedone è l’alfiere.&quot;],[&quot;Nella seconda posizione l’alfiere che difende può allontanarsi quando vuole.&quot;,0,&quot;Deve continuare a controllare la strada del pedone.&quot;],[&quot;Restare fermi con il re, muovendo soltanto l’alfiere, può far perdere una posizione patta.&quot;,1,&quot;È quello che succede nel primo esempio del paragrafo.&quot;]],&quot;id&quot;:&quot;sc45-16&quot;}\"></div>",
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
     "s": "1.&nbsp;Axc8",
     "tito": "Nessuna casa buona",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/K7/bP6/k7/8/7B/8/8 b - -&quot;,&quot;sol&quot;:[&quot;h3c8&quot;],&quot;si&quot;:&quot;L’alfiere bianco controllava l’unica altra casa della diagonale.&quot;,&quot;altro&quot;:&quot;Quale pezzo bianco vede la casa c8?&quot;,&quot;prima&quot;:&quot;a6c8&quot;,&quot;no&quot;:{&quot;b6b7&quot;:&quot;L’alfiere nero cattura il pedone e non resta più niente da promuovere.&quot;},&quot;id&quot;:&quot;sc45-17&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulla diagonale a6–c8 l’alfiere nero ha soltanto tre case. In b7 lo prende il re bianco, in c8 lo prende l’alfiere da h3. In a6 può restare solo se il Nero muove il re e lo abbandona. È uno Zugzwang.",
     "t": "Il Nero non aveva mosse buone e ha portato l’alfiere in c8. Mostra a che cosa serviva l’alfiere bianco in h3."
    },
    {
     "l": 1,
     "s": "a7",
     "tito": "La casa obbligata",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2K5/1P6/2k5/8/8/6B1/8/6b1 b - -&quot;,&quot;sol&quot;:[&quot;a7&quot;],&quot;si&quot;:&quot;Una sola casa, e l’alfiere bianco potrà attaccarla da f2.&quot;,&quot;aiuto&quot;:&quot;La diagonale lunga che finisce in b8 è occupata dall’alfiere bianco. Qual è l’altra?&quot;,&quot;id&quot;:&quot;sc45-18&quot;}\"></div>",
     "nr": 1,
     "sv": "Sulla diagonale di due case b8 è quella di promozione. All’alfiere resta soltanto a7, ed è facile attaccarlo.",
     "t": "L’alfiere bianco minaccia di lasciar avanzare il pedone. Da quale casa l’alfiere nero può ancora controllare b8?"
    },
    {
     "l": 2,
     "s": "1.&nbsp;Rc7",
     "tito": "Accanto al pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3K4/5b2/kP6/5B2/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;d8c7&quot;],&quot;si&quot;:&quot;Il re difende il pedone e controlla la sua strada.&quot;,&quot;altro&quot;:&quot;Quale casa protegge b6 e insieme b7?&quot;,&quot;id&quot;:&quot;sc45-19&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re protegge b6 e b7 e apre la strada al pedone. L’alfiere nero andrà sulla grande diagonale, ma quello bianco lo caccerà, prima con uno scacco in c8 e poi mettendosi in b7.",
     "t": "Muove il Bianco. Il pedone b6 è attaccato. Una sola mossa vince."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Ag2",
     "tito": "Tenere la diagonale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/2K5/2P1k3/8/8/7b/4B3/8 b - -&quot;,&quot;sol&quot;:[&quot;h3g2&quot;],&quot;si&quot;:&quot;Con il pedone c c’è ancora spazio per difendersi.&quot;,&quot;altro&quot;:&quot;L’alfiere deve attaccare il pedone prima che si muova.&quot;,&quot;gira&quot;:1,&quot;id&quot;:&quot;sc45-20&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si mette sulla grande diagonale e attacca c6. Il Bianco dovrà difendere il pedone, e il re nero avrà il tempo di avvicinarsi. Con ogni altra mossa il Nero perde.",
     "t": "Muove il Nero contro un pedone di alfiere. Una sola mossa pareggia."
    },
    {
     "l": 3,
     "s": "1.&nbsp;Ah4 Rb5 2.&nbsp;Af2 Ra6 3.&nbsp;Ac5 Ag3 4.&nbsp;Ae7 Rb6 5.&nbsp;Ad8+ Rc6 6.&nbsp;Ah4 Ah2 7.&nbsp;Af2",
     "tito": "La manovra di Centurini",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;2KB4/1P6/2k5/8/8/8/7b/8 w - -&quot;,&quot;mosse&quot;:[&quot;d8h4&quot;,&quot;c6b5&quot;,&quot;h4f2&quot;,&quot;b5a6&quot;,&quot;f2c5&quot;,&quot;h2g3&quot;,&quot;c5e7&quot;,&quot;a6b6&quot;,&quot;e7d8&quot;,&quot;b6c6&quot;,&quot;d8h4&quot;,&quot;g3h2&quot;,&quot;h4f2&quot;],&quot;note&quot;:{&quot;5&quot;:&quot;La mossa di attesa.&quot;,&quot;11&quot;:&quot;Il tempo guadagnato, perché l’alfiere nero è attaccato.&quot;},&quot;si&quot;:&quot;Il re nero è di nuovo in c6 e a7 non è più difesa.&quot;,&quot;id&quot;:&quot;sc45-21&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere minaccia prima a7 e poi c7. Il re nero può difendere tutte e due le case, ma non quando l’alfiere guadagna un tempo attaccando quello avversario in g3.",
     "t": "Rigioca la manovra con cui il Bianco arriva in a7."
    },
    {
     "l": 2,
     "s": "Il pedone in h6",
     "tito": "Leggere la tabella",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;8/8/4PP1P/3P4/8/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;h6&quot;],&quot;si&quot;:&quot;Vicino al bordo l’alfiere che difende ha meno strade.&quot;,&quot;per&quot;:{&quot;e6&quot;:&quot;La colonna e è fra le più difficili, 18 posizioni su cento.&quot;,&quot;f6&quot;:&quot;Con 27 posizioni su cento è secondo.&quot;,&quot;d5&quot;:&quot;È ancora troppo lontano dalla promozione, 4 posizioni su cento.&quot;},&quot;aiuto&quot;:&quot;Tocca uno dei quattro pedoni.&quot;,&quot;id&quot;:&quot;sc45-22&quot;}\"></div>",
     "nr": 1,
     "sv": "Nella riga della sesta traversa le colonne a e h hanno il numero più alto, 43. Per la colonna f è 27, per la colonna e è 18. Un pedone in d5 arriva soltanto a 4.",
     "t": "Immagina che ciascuno di questi pedoni sia l’unico sulla scacchiera, in un finale di alfiere e pedone contro alfiere con il tratto a chi difende. Usa la tabella del paragrafo e tocca quello che vince nel maggior numero di posizioni."
    }
   ]
  }
 ],
 "p5": [
  {
   "es": [
    {
     "l": 2,
     "s": "1…&nbsp;Axa5",
     "tito": "Quale pedone resta?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;1k6/8/1b6/P7/1P6/2K5/8/4B3 b - -&quot;,&quot;sol&quot;:[&quot;b6a5&quot;],&quot;si&quot;:&quot;Resta un pedone di torre con l’alfiere del colore sbagliato. È patta.&quot;,&quot;altro&quot;:&quot;Di che colore è a8? E di che colore è l’alfiere bianco?&quot;,&quot;no&quot;:{&quot;b6c7&quot;:&quot;L’alfiere attacca ancora a5, ma conviene catturare subito.&quot;,&quot;b6d8&quot;:&quot;L’alfiere attacca ancora a5, ma conviene catturare subito.&quot;},&quot;gira&quot;:1,&quot;id&quot;:&quot;sc45-23&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone b deve riprendere in a5 e diventa anche lui un pedone di torre. Promuove in a8, che è una casa chiara, mentre l’alfiere bianco è camposcuro. Il re nero raggiunge l’angolo e nessuno può scacciarlo.",
     "t": "Il Nero ha due pedoni in meno. Dai l’alfiere per un pedone, in modo che al Bianco resti soltanto quello sbagliato."
    },
    {
     "l": 2,
     "s": "1…&nbsp;Axg4",
     "tito": "Un pezzo per la patta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/3b2k1/8/8/5KPP/8/2B5/8 b - -&quot;,&quot;sol&quot;:[&quot;d7g4&quot;],&quot;si&quot;:&quot;L’alfiere è del colore sbagliato per il pedone h.&quot;,&quot;altro&quot;:&quot;Quale pedone conviene eliminare, anche a costo dell’alfiere?&quot;,&quot;gira&quot;:1,&quot;id&quot;:&quot;sc45-24&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo la ripresa del re resta un pedone di torre che promuove in h8. È una casa scura e l’alfiere bianco è campochiaro. Il re nero è già vicino all’angolo.",
     "t": "Muove il Nero. Trova la mossa che pareggia."
    },
    {
     "l": 2,
     "s": "b5 e d5",
     "tito": "Come non bloccarsi",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/8/8/8/1PP5/2K5/3B4/8 w - -&quot;,&quot;sol&quot;:[&quot;b5&quot;,&quot;d5&quot;],&quot;si&quot;:&quot;I pedoni su colori diversi e l’alfiere coprono insieme tutte le case davanti a loro.&quot;,&quot;aiuto&quot;:&quot;Cerca le case chiare. Quale dei due pedoni cattura su case chiare?&quot;,&quot;id&quot;:&quot;sc45-25&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in c4 è su una casa chiara e controlla b5 e d5, due case chiare che l’alfiere camposcuro non vedrà mai. Il pedone b4 e l’alfiere pensano alle case scure. Così il re avversario non trova una casa di blocco sicura.",
     "t": "L’alfiere bianco è camposcuro. Tocca le due case della quinta traversa che l’alfiere non può controllare e che un pedone controlla al suo posto."
    },
    {
     "l": 2,
     "s": "65.&nbsp;a6 Rxc4 66.&nbsp;a7",
     "tito": "Un alfiere per il pedone a",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1pk2p2/PP3b2/2B2p2/5P1p/7K/8 b - -&quot;,&quot;prima&quot;:&quot;c6c5&quot;,&quot;linea&quot;:[&quot;a5a6&quot;,&quot;c5c4&quot;,&quot;a6a7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone a non si ferma più.&quot;,&quot;altro&quot;:&quot;Quale pedone può correre senza badare all’alfiere?&quot;,&quot;id&quot;:&quot;sc45-26&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone va in a6 e lascia in presa l’alfiere in c4. Se il re nero cattura, si allontana dai pedoni e il pedone arriva in a7. L’alfiere nero vorrebbe controllare a8 da e4, ma lì lo cattura il pedone f3.",
     "t": "Muove il Bianco. Il re nero attacca il pedone b5 e l’alfiere in c4.",
     "tag": "Lichess JA4sc"
    },
    {
     "l": 3,
     "s": "49.&nbsp;g7 Axg7 50.&nbsp;Axg7 Rf7 51.&nbsp;Ah6",
     "tito": "Pedone e trappola",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;4kb2/8/5pPB/1p2pP1K/1P1pP3/8/8/8 b - -&quot;,&quot;prima&quot;:&quot;e8e7&quot;,&quot;linea&quot;:[&quot;g6g7&quot;,&quot;f8g7&quot;,&quot;h6g7&quot;,&quot;e7f7&quot;,&quot;g7h6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone è stato pagato con un alfiere.&quot;,&quot;altro&quot;:&quot;Il pedone g attacca un pezzo a ogni passo.&quot;,&quot;id&quot;:&quot;sc45-27&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone in g7 attira l’alfiere nero. Dopo il cambio in g7 il re nero attacca l’alfiere bianco, che però torna in h6. Il Bianco ha un pezzo in più.",
     "t": "Muove il Bianco. I pedoni e l’alfiere sono pronti per un ultimo passo.",
     "tag": "Lichess dbShn"
    }
   ]
  }
 ],
 "p6": [
  {
   "es": [
    {
     "l": 1,
     "s": "1.&nbsp;f8=D+",
     "tito": "Un alfiere, due pedoni",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3k4/3P1P2/4B3/1b6/3K4/8/8/8 b - -&quot;,&quot;sol&quot;:[&quot;f7f8q&quot;],&quot;si&quot;:&quot;La casa di promozione è del colore che l’alfiere nero non vede.&quot;,&quot;altro&quot;:&quot;Guarda il colore della casa f8.&quot;,&quot;prima&quot;:&quot;b5d7&quot;,&quot;no&quot;:{&quot;e6d7&quot;:&quot;Il Bianco resta in vantaggio, ma il re nero va in e7 e attacca il pedone f7. C’è una mossa molto più forte.&quot;},&quot;id&quot;:&quot;sc45-28&quot;}\"></div>",
     "nr": 1,
     "sv": "La casa f8 è scura e l’alfiere nero, che è campochiaro, non può controllarla. Catturando in d7 si è occupato di un pedone, ma l’altro passa.",
     "t": "Il Nero ha appena eliminato il pedone in d7. Trova la mossa che vince."
    },
    {
     "l": 2,
     "s": "8.&nbsp;Rd5",
     "tito": "L’ingresso del re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/3B4/5k2/5P2/3PK3/1b6/8/8 b - -&quot;,&quot;prima&quot;:&quot;b3c2&quot;,&quot;sol&quot;:[&quot;e4d5&quot;],&quot;si&quot;:&quot;Il re avanza e i pedoni lo seguono.&quot;,&quot;no&quot;:{&quot;e4f4&quot;:&quot;La posizione resta vinta, ma il re torna indietro.&quot;},&quot;altro&quot;:&quot;Il pedone f5 è già difeso. Il re può andare avanti.&quot;,&quot;id&quot;:&quot;sc45-29&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in c2 lascia libera la diagonale da g8 e il re bianco entra in d5, davanti ai propri pedoni. Il pedone f5 resta difeso dall’alfiere in d7.",
     "t": "Il Nero dà scacco in c2 invece di giocare in c4. Porta il re nella posizione avversaria."
    },
    {
     "l": 2,
     "s": "56.&nbsp;Af5 Axf5 57.&nbsp;b7 Rd6 58.&nbsp;b8=D+",
     "tito": "Un pedone lontano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4k3/1P2b3/3p4/5Pp1/2PB2Kp/8/8 b - -&quot;,&quot;prima&quot;:&quot;e6c8&quot;,&quot;linea&quot;:[&quot;d3f5&quot;,&quot;c8f5&quot;,&quot;b6b7&quot;,&quot;e7d6&quot;,&quot;b7b8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere nero non può essere in due posti.&quot;,&quot;altro&quot;:&quot;Chi controlla b7? Allontanalo.&quot;,&quot;id&quot;:&quot;sc45-30&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si offre in f5. L’alfiere nero, se cattura, abbandona la casa b7 e il pedone b avanza. Il re nero arriva un passo troppo tardi.",
     "t": "Muove il Bianco. I pedoni b6 e f4 sono lontani fra loro.",
     "tag": "Lichess Pa6HR"
    },
    {
     "l": 3,
     "s": "63.&nbsp;Ae6 Aa4 64.&nbsp;d6+ Rc5 65.&nbsp;d7 Axd7 66.&nbsp;Axd7",
     "tito": "Avanti con lo scacco",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3b1B2/7p/2kP1p1P/4pP2/4K3/8/8 b - -&quot;,&quot;prima&quot;:&quot;c5c4&quot;,&quot;linea&quot;:[&quot;f7e6&quot;,&quot;d7a4&quot;,&quot;d5d6&quot;,&quot;c4c5&quot;,&quot;d6d7&quot;,&quot;a4d7&quot;,&quot;e6d7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il pedone è costato un alfiere.&quot;,&quot;altro&quot;:&quot;Metti l’alfiere dietro al pedone, sulla diagonale del re nero.&quot;,&quot;id&quot;:&quot;sc45-31&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere in e6 attacca quello nero, che va in a4 per continuare a sorvegliare d7. Il pedone avanza in d6 scoprendo uno scacco dell’alfiere. Quando arriva in d7 il Nero deve cedere l’alfiere.",
     "t": "Muove il Bianco. Il pedone d5 è la sua grande risorsa.",
     "tag": "Lichess GmQVX"
    },
    {
     "l": 3,
     "s": "74.&nbsp;Ag6 Rxb5 75.&nbsp;Axh5",
     "tito": "Tutti da una parte",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/1Pkbp2p/6pP/3BK1P1/8/8 b - -&quot;,&quot;prima&quot;:&quot;d5b7&quot;,&quot;linea&quot;:[&quot;d3g6&quot;,&quot;c5b5&quot;,&quot;g6h5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re nero è lontanissimo dal lato in cui si decide la partita.&quot;,&quot;altro&quot;:&quot;Il re nero è occupato con il pedone b. Che cosa può attaccare l’alfiere dall’altra parte?&quot;,&quot;id&quot;:&quot;sc45-32&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere va in g6 e attacca h5. Il pedone b5 sembra perduto, ed è proprio la sua funzione. Per catturarlo il re nero resta sul lato di donna, mentre il Bianco prende i pedoni sul lato di re. Più i pedoni sono lontani fra loro, più strada devono fare i difensori.",
     "t": "Muove il Bianco. Il pedone b5 è attaccato dal re nero. Conviene difenderlo?",
     "tag": "Lichess Z1VnP"
    }
   ]
  }
 ],
 "p7": [
  {
   "es": [
    {
     "l": 2,
     "s": "19.&nbsp;Cxd6+ Rd8 20.&nbsp;Cxf7+ Re8 21.&nbsp;Cd6+ Rd8 22.&nbsp;Df8#",
     "tito": "Se il Nero accetta l’alfiere",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;rnb1k1nr/p2p1ppp/3B4/1pbN1N1P/4P1P1/3P1Q2/PqP5/R4KR1 b kq -&quot;,&quot;prima&quot;:&quot;c5d6&quot;,&quot;linea&quot;:[&quot;f5d6&quot;,&quot;e8d8&quot;,&quot;d6f7&quot;,&quot;d8e8&quot;,&quot;f7d6&quot;,&quot;e8d8&quot;,&quot;f3f8&quot;],&quot;si&quot;:&quot;Il pedone f7 era l’ultimo ostacolo della donna.&quot;,&quot;altro&quot;:&quot;Il cavallo può dare più scacchi di seguito. Quale colonna serve alla donna?&quot;,&quot;id&quot;:&quot;sc45-33&quot;}\"></div>",
     "nr": 1,
     "sv": "Il cavallo dà scacco in d6, cattura in f7 con scacco e torna in d6. La colonna f si è aperta e la donna dà matto in f8.",
     "t": "Il Nero ha preso l’alfiere in d6 invece della torre. Trova il matto in quattro mosse."
    },
    {
     "l": 1,
     "s": "22.&nbsp;Df6+ Cxf6 23.&nbsp;Ae7#",
     "tito": "Il gran finale",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;r1bk2nr/p2p1pNp/n2B4/1p1NP2P/6P1/3P1Q2/P1P1K3/q5b1 w - -&quot;,&quot;linea&quot;:[&quot;f3f6&quot;,&quot;g8f6&quot;,&quot;d6e7&quot;],&quot;si&quot;:&quot;Alfiere e due cavalli contro quasi tutti i pezzi neri.&quot;,&quot;altro&quot;:&quot;Il cavallo in g8 difende due case. Costringilo ad abbandonarne una.&quot;,&quot;id&quot;:&quot;sc45-34&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna devia il cavallo da g8. La casa e7 resta libera per l’alfiere. I cavalli in d5 e in g7 controllano c7 ed e8.",
     "t": "Muove il Bianco. Concludi come Anderssen."
    },
    {
     "l": 1,
     "s": "e7 e f6",
     "tito": "Due case, un cavallo",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;r1bk2nr/p2p1pNp/n2B4/1p1NP2P/6P1/3P1Q2/P1P1K3/q5b1 w - -&quot;,&quot;sol&quot;:[&quot;e7&quot;,&quot;f6&quot;],&quot;si&quot;:&quot;Difendere due case contemporaneamente non è possibile.&quot;,&quot;aiuto&quot;:&quot;Dove salta il cavallo da g8?&quot;,&quot;id&quot;:&quot;sc45-35&quot;}\"></div>",
     "nr": 1,
     "sv": "Se l’alfiere va subito in e7, il cavallo lo cattura. Il Bianco deve prima attirarlo in f6.",
     "t": "Tocca le due case da cui il Bianco vorrebbe dare scacco e che il cavallo nero in g8 difende."
    },
    {
     "l": 2,
     "s": "g7",
     "tito": "Il compito del pedone e5",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;una&quot;:1,&quot;fen&quot;:&quot;rnb1k1nr/p2p1ppp/3B4/1p1N1N1P/4P1P1/3P1Q2/PqP5/R4Kb1 w kq -&quot;,&quot;prima&quot;:&quot;e4e5&quot;,&quot;sol&quot;:[&quot;g7&quot;],&quot;si&quot;:&quot;Il pedone in e5 ha chiuso la diagonale. Fra poco il cavallo bianco catturerà proprio in g7.&quot;,&quot;per&quot;:{&quot;f7&quot;:&quot;Lo difende il re, non la donna.&quot;,&quot;e5&quot;:&quot;Questo è il pedone bianco che ha chiuso la strada.&quot;,&quot;b5&quot;:&quot;La donna in b2 vede ancora il pedone b5, lungo la colonna.&quot;},&quot;aiuto&quot;:&quot;Segui la diagonale della donna nera, da b2 verso l’angolo h8.&quot;,&quot;dopo&quot;:{&quot;fr&quot;:[[&quot;b2&quot;,&quot;g7&quot;,1]]},&quot;id&quot;:&quot;sc45-36&quot;}\"></div>",
     "nr": 1,
     "sv": "La donna nera in b2 difendeva g7 lungo la grande diagonale. Con il pedone in e5 non può più farlo, nemmeno da a1. È un’intercettazione, come nei finali di questo capitolo.",
     "t": "Il Bianco ha appena spinto in e5, mentre due torri sono in pericolo. Tocca il pedone nero che la donna in b2 non può più difendere."
    }
   ]
  }
 ],
 "p8": [
  {
   "es": [
    {
     "l": 2,
     "s": "1.&nbsp;Rf7",
     "tito": "Prima di catturare",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;3k4/8/4Kp2/5P2/1B1b4/8/8/8 w - -&quot;,&quot;sol&quot;:[&quot;e6f7&quot;],&quot;si&quot;:&quot;Il pedone può aspettare, il re nero no.&quot;,&quot;altro&quot;:&quot;Dove vuole andare il re nero?&quot;,&quot;id&quot;:&quot;sc45-37&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re nero non deve arrivare in f8. Dopo <b>1.&nbsp;Ad6 Re8 2.&nbsp;Ae7</b> il Bianco vince il pedone, ma il re nero si ferma davanti a quello rimasto.",
     "t": "Muove il Bianco. Il pedone f6 cadrà comunque. Trova la mossa che vince."
    },
    {
     "l": 2,
     "s": "53…&nbsp;Ac3 54.&nbsp;Axc3 Rxc3 55.&nbsp;h6 b2 56.&nbsp;Rg6 b1=D+",
     "tito": "Un cambio sulla strada",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/5B2/5K1P/8/1p6/2kb4/8 w - -&quot;,&quot;prima&quot;:&quot;f6a1&quot;,&quot;linea&quot;:[&quot;d2c3&quot;,&quot;a1c3&quot;,&quot;c2c3&quot;,&quot;h5h6&quot;,&quot;b3b2&quot;,&quot;f5g6&quot;,&quot;b2b1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Chi promuove per primo, e con scacco, vince.&quot;,&quot;altro&quot;:&quot;Quale casa della grande diagonale è protetta dal re?&quot;,&quot;id&quot;:&quot;sc45-38&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere bianco controlla b2 da a1. Il Nero si offre in c3, protetto dal re. Dopo il cambio il pedone b promuove prima di quello bianco, e lo fa con scacco.",
     "t": "Muove il Nero. I due pedoni passati corrono in direzioni opposte.",
     "tag": "Lichess Q0qjC"
    },
    {
     "l": 3,
     "s": "53.&nbsp;Af2 Ad6 54.&nbsp;a5",
     "tito": "Fermare e correre",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7k/8/1KB5/P7/5p2/1b6/8 b - -&quot;,&quot;prima&quot;:&quot;b2a3&quot;,&quot;linea&quot;:[&quot;c5f2&quot;,&quot;a3d6&quot;,&quot;a4a5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Prima si toglie ogni speranza al pedone avversario.&quot;,&quot;altro&quot;:&quot;Con un pedone per parte si guarda anche quello dell’altro.&quot;,&quot;id&quot;:&quot;sc45-39&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere va in f2 e ferma il pedone nero. Quello nero va in d6 per sorvegliare la strada del pedone a, che però avanza sostenuto dal re e promuove.",
     "t": "Muove il Bianco. Il pedone f3 minaccia di avanzare.",
     "tag": "Lichess RTZsh"
    },
    {
     "l": 3,
     "s": "50…&nbsp;Ae2+ 51.&nbsp;Axe2 c2",
     "tito": "Via dalla prima traversa",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4k3/8/6P1/P6K/2pb4/8/3B4 w - -&quot;,&quot;prima&quot;:&quot;h4h5&quot;,&quot;linea&quot;:[&quot;d3e2&quot;,&quot;d1e2&quot;,&quot;c3c2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Un alfiere per una donna.&quot;,&quot;altro&quot;:&quot;Allontana l’alfiere che ferma il pedone c.&quot;,&quot;id&quot;:&quot;sc45-40&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in e2 attira l’alfiere bianco lontano dalla casa c2. Il pedone avanza e l’alfiere in e2 non può più controllare c1, che è scura.",
     "t": "Muove il Nero. L’alfiere in d1 controlla c2.",
     "tag": "Lichess 7VHMs"
    },
    {
     "l": 1,
     "s": "53…&nbsp;Axd5 54.&nbsp;Rxd5 b3 55.&nbsp;g6 b2 56.&nbsp;Re5 b1=D",
     "tito": "Una corsa vinta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/4K1P1/1p6/1b3B2/3k4/8 w - -&quot;,&quot;prima&quot;:&quot;f3d5&quot;,&quot;linea&quot;:[&quot;b3d5&quot;,&quot;e5d5&quot;,&quot;b4b3&quot;,&quot;g5g6&quot;,&quot;b3b2&quot;,&quot;d5e5&quot;,&quot;b2b1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone nero promuove per primo, e la nuova donna ferma quello bianco.&quot;,&quot;altro&quot;:&quot;Senza alfieri, quale pedone arriva prima?&quot;,&quot;id&quot;:&quot;sc45-41&quot;}\"></div>",
     "nr": 1,
     "sv": "Con un pedone per parte il risultato normale è la patta, ma non quando uno dei due arriva prima. Il Nero cambia gli alfieri, e il re bianco, che riprende in d5, resta lontano da b1. Il pedone b ha tre mosse da fare, quello bianco in g5 pure, ma il Nero è partito per primo.",
     "t": "Muove il Nero, con un pedone per parte. Conta le mosse e trova la corsa che vince.",
     "tag": "Lichess uBaTe"
    }
   ]
  }
 ],
 "p9": [
  {
   "es": [
    {
     "l": 2,
     "s": "2.&nbsp;h7 e4 3.&nbsp;h8=D+",
     "tito": "Accettare subito?",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/B7/7P/4p3/3b3k/8/8/2K5 b - -&quot;,&quot;prima&quot;:&quot;d4a7&quot;,&quot;linea&quot;:[&quot;h6h7&quot;,&quot;e5e4&quot;,&quot;h7h8q&quot;],&quot;si&quot;:&quot;Nessuno controlla più h8.&quot;,&quot;altro&quot;:&quot;Che cosa sorvegliava l’alfiere nero prima di catturare?&quot;,&quot;id&quot;:&quot;sc45-42&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere ha lasciato la grande diagonale. Il pedone arriva in h8 e la nuova donna dà anche scacco.",
     "t": "Il Nero ha preso l’alfiere in a7. Promuovi il pedone nel modo più rapido."
    },
    {
     "l": 3,
     "s": "1.&nbsp;Ad4",
     "tito": "La seconda offerta",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/B7/7P/4p3/7k/2b5/2K5/8 b - -&quot;,&quot;sol&quot;:[&quot;a7d4&quot;],&quot;si&quot;:&quot;L’alfiere nero torna sotto l’attacco del re.&quot;,&quot;altro&quot;:&quot;Al re serve un tempo. Quale pezzo può regalarlo?&quot;,&quot;prima&quot;:&quot;c3a1&quot;,&quot;no&quot;:{&quot;c2d3&quot;:&quot;Il Nero spinge in e4 con scacco, il re deve catturare e il pedone h7 non passa più.&quot;},&quot;id&quot;:&quot;sc45-43&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere nero deve catturare in d4 e il re guadagna una mossa attaccandolo. Se cattura il pedone, la grande diagonale resta chiusa dal pedone in d4.",
     "t": "L’alfiere nero è tornato in a1. Trova la mossa che permette al re di arrivare in e4."
    },
    {
     "l": 2,
     "s": "1.&nbsp;Rd3",
     "tito": "Se cattura il pedone",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/8/7P/4p3/3B3k/8/2K5/b7 b - -&quot;,&quot;sol&quot;:[&quot;c2d3&quot;],&quot;si&quot;:&quot;Prima si blocca il pedone d4, poi si corre.&quot;,&quot;altro&quot;:&quot;Che cosa succede se il pedone d4 può avanzare?&quot;,&quot;prima&quot;:&quot;e5d4&quot;,&quot;no&quot;:{&quot;h6h7&quot;:&quot;Il Nero spinge in d3 con scacco e apre la diagonale. L’alfiere controlla di nuovo h8.&quot;},&quot;id&quot;:&quot;sc45-44&quot;}\"></div>",
     "nr": 1,
     "sv": "Con il re in d3 il pedone in d4 non può muoversi e la grande diagonale resta chiusa. Il re nero da solo non arriva in tempo a fermare il pedone h.",
     "t": "Il Nero ha preso in d4 con il pedone. Trova l’unica mossa che vince."
    },
    {
     "l": 1,
     "s": "1.&nbsp;Aa7 Aa1 2.&nbsp;Rb1 Ac3 3.&nbsp;Rc2 Aa1 4.&nbsp;Ad4 Axd4 5.&nbsp;Rd3 Aa1 6.&nbsp;Re4",
     "tito": "Rigioca lo studio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;segui&quot;,&quot;fen&quot;:&quot;1B6/8/7P/4p3/3b3k/8/8/2K5 w - -&quot;,&quot;mosse&quot;:[&quot;b8a7&quot;,&quot;d4a1&quot;,&quot;c1b1&quot;,&quot;a1c3&quot;,&quot;b1c2&quot;,&quot;c3a1&quot;,&quot;a7d4&quot;,&quot;a1d4&quot;,&quot;c2d3&quot;,&quot;d4a1&quot;,&quot;d3e4&quot;],&quot;note&quot;:{&quot;1&quot;:&quot;L’alfiere si offre per la prima volta.&quot;,&quot;3&quot;:&quot;Il re avanza attaccando l’alfiere.&quot;,&quot;7&quot;:&quot;La seconda offerta.&quot;,&quot;9&quot;:&quot;Un altro attacco all’alfiere.&quot;},&quot;si&quot;:&quot;Il pedone in e5 è bloccato, la diagonale resta chiusa e il pedone h promuove.&quot;,&quot;id&quot;:&quot;sc45-45&quot;}\"></div>",
     "nr": 1,
     "sv": "Da c1 a e4 il re ha bisogno di tre passi oltre alla mossa in b1. Il Bianco ottiene questi tempi attaccando ogni volta l’alfiere nero, che non può lasciare la grande diagonale.",
     "t": "Rigioca la soluzione dello studio con le mosse dei due colori, e osserva come il re bianco arriva in e4."
    }
   ]
  }
 ],
 "p10": [
  {
   "es": [
    {
     "l": 2,
     "s": "1.&nbsp;b5+",
     "tito": "Il momento della rottura",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;8/2b2p2/p1k3pp/8/PPKB4/5P1P/6P1/8 w - -&quot;,&quot;sol&quot;:[&quot;b4b5&quot;],&quot;si&quot;:&quot;Il cambio dei pedoni a lascia al Bianco un pedone passato sulla colonna b.&quot;,&quot;altro&quot;:&quot;Quale spinta offre il cambio con il pedone in a6?&quot;,&quot;no&quot;:{&quot;a4a5&quot;:&quot;Così i pedoni si bloccano. In b5 il Nero ha sempre il controllo.&quot;},&quot;id&quot;:&quot;sc45-46&quot;}\"></div>",
     "nr": 1,
     "sv": "Le prime due fasi sono concluse. Il re in c4 e l’alfiere in d4 occupano le case migliori, i pedoni a4 e b4 sono affiancati. Dopo il cambio in b5 nasce il pedone passato. Una rottura anticipata avrebbe trovato il re troppo lontano per sostenerla.",
     "t": "Nell’esempio del paragrafo re, alfiere e pedoni del Bianco sono al loro posto. Gioca la rottura che crea il pedone passato."
    },
    {
     "l": 2,
     "s": "f7 e g6",
     "tito": "Il re cambia lato",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;8/1kb2p2/6pp/1P1K4/3B4/5P1P/6P1/8 b - -&quot;,&quot;sol&quot;:[&quot;f7&quot;,&quot;g6&quot;],&quot;si&quot;:&quot;Il re nero è troppo lontano per difenderli.&quot;,&quot;aiuto&quot;:&quot;Sono i due pedoni neri sulle case chiare.&quot;,&quot;id&quot;:&quot;sc45-47&quot;}\"></div>",
     "nr": 1,
     "sv": "Dopo <b>12.&nbsp;Rd5</b> il re nero deve badare al pedone b5, e il re bianco va verso f7.",
     "t": "Il re bianco lascia il pedone passato e va sul lato di re. Tocca i due pedoni neri che nell’esempio riesce a catturare."
    },
    {
     "l": 2,
     "s": "59…&nbsp;Aa5+ 60.&nbsp;Rd3 Axd2 61.&nbsp;Rxd2 Ra5",
     "tito": "Un finale di pedoni con un piano",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/kb2p1p1/3p1pPp/PK1P1P1P/8/3B4/8 w - -&quot;,&quot;prima&quot;:&quot;b4c3&quot;,&quot;linea&quot;:[&quot;b6a5&quot;,&quot;c3d3&quot;,&quot;a5d2&quot;,&quot;d3d2&quot;,&quot;a6a5&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cambio degli alfieri porta il re nero fra i pedoni bianchi.&quot;,&quot;altro&quot;:&quot;Uno scacco può obbligare al cambio.&quot;,&quot;id&quot;:&quot;sc45-48&quot;}\"></div>",
     "nr": 1,
     "sv": "Lo scacco in a5 costringe il re a difendere l’alfiere e il Nero cambia. Nel finale di pedoni il re nero cattura a4 e poi attacca da dietro gli altri pedoni bianchi.",
     "t": "Muove il Nero. Il pedone a4 è debole.",
     "tag": "Lichess C8JWQ"
    },
    {
     "l": 3,
     "s": "37.&nbsp;Axc5+ Axc5 38.&nbsp;a5+ Rc7 39.&nbsp;Rxc5 cxd5 40.&nbsp;Rxd5",
     "tito": "Sfondare il muro",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2k1b3/p1p3p1/2pPp2p/P1K1P2P/4B1P1/8/8 b - -&quot;,&quot;prima&quot;:&quot;c7b6&quot;,&quot;linea&quot;:[&quot;e3c5&quot;,&quot;e7c5&quot;,&quot;a4a5&quot;,&quot;b6c7&quot;,&quot;c4c5&quot;,&quot;c6d5&quot;,&quot;c5d5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il sacrificio è solo un prestito.&quot;,&quot;altro&quot;:&quot;Quale cattura apre la strada al re?&quot;,&quot;id&quot;:&quot;sc45-49&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si sacrifica in c5. Dopo la ripresa il pedone avanza in a5 con scacco, il re bianco riprende il pezzo e poi cattura in d5. Il re è entrato e il Bianco ha un pedone passato.",
     "t": "Muove il Bianco. La posizione sembra chiusa, ma il pedone c5 è il sostegno di tutto.",
     "tag": "Lichess jt5PP"
    },
    {
     "l": 2,
     "s": "a) V · b) F · c) F · d) V",
     "tito": "Il pedone passato e i due re",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;vf&quot;,&quot;v&quot;:[[&quot;Il pedone passato può essere utile anche se non arriva a promozione.&quot;,1,&quot;Può tenere lontano il re avversario, come il pedone b nell’esempio.&quot;],[&quot;Se il re avversario blocca il pedone, il piano è fallito.&quot;,0,&quot;Il proprio re può andare sull’altro lato.&quot;],[&quot;Il re di chi attacca deve restare sempre accanto al pedone passato.&quot;,0,&quot;Nella quinta fase se ne allontana di proposito.&quot;],[&quot;Una rottura è una spinta che apre la posizione, spesso per creare un pedone passato.&quot;,1,&quot;Nell’esempio è la spinta in b5.&quot;]],&quot;id&quot;:&quot;sc45-50&quot;}\"></div>",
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
     "s": "7.&nbsp;c6+ Rxc6 8.&nbsp;Aa4+",
     "tito": "Il pedone apre la strada",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/2kb2p1/4p2p/p1P1P3/3K4/PB4P1/7P/8 b - -&quot;,&quot;prima&quot;:&quot;c7b7&quot;,&quot;linea&quot;:[&quot;c5c6&quot;,&quot;b7c6&quot;,&quot;b3a4&quot;],&quot;si&quot;:&quot;Il re si deve spostare e l’alfiere in d7 viene cambiato.&quot;,&quot;altro&quot;:&quot;Il re e l’alfiere neri possono finire sulla stessa diagonale.&quot;,&quot;id&quot;:&quot;sc45-51&quot;}\"></div>",
     "nr": 1,
     "sv": "Il pedone attira il re in c6. Lo scacco in a4 colpisce il re e dietro di lui l’alfiere in d7. Dopo il cambio il re bianco entra in c5 e il finale di pedoni è vinto.",
     "t": "Il Nero ha portato il re in b7. Sfrutta il pedone passato."
    },
    {
     "l": 1,
     "s": "a5",
     "tito": "Il bersaglio",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;tocca&quot;,&quot;fen&quot;:&quot;2b1B3/2k3p1/4p2p/p1K1P3/8/P5P1/7P/8 b - -&quot;,&quot;sol&quot;:[&quot;a5&quot;],&quot;si&quot;:&quot;È il punto debole della posizione nera.&quot;,&quot;aiuto&quot;:&quot;Quale pedone nero non ha altri pedoni che possano proteggerlo?&quot;,&quot;id&quot;:&quot;sc45-52&quot;}\"></div>",
     "nr": 1,
     "sv": "Il re bianco, entrato in c5, passerà da b5 e prenderà il pedone. Nascerà un pedone passato sulla colonna a.",
     "t": "Il Bianco ha dato il pedone passato per far entrare il re. Tocca il pedone nero che ora vuole catturare."
    },
    {
     "l": 2,
     "s": "1.&nbsp;g4 oppure 1.&nbsp;h3 oppure 1.&nbsp;h4",
     "tito": "La mossa di riserva",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;muovi&quot;,&quot;fen&quot;:&quot;2b5/2k5/P3p2p/1BK1P1p1/8/6P1/7P/8 w - -&quot;,&quot;sol&quot;:[&quot;g3g4&quot;,&quot;h2h3&quot;,&quot;h2h4&quot;],&quot;si&quot;:&quot;Il Nero è obbligato a muovere, e ogni sua mossa peggiora la posizione.&quot;,&quot;altro&quot;:&quot;Quali pedoni bianchi hanno ancora una mossa tranquilla?&quot;,&quot;no&quot;:{&quot;a6a7&quot;:&quot;Vince anche questa, ma qui cerchiamo la mossa che passa il turno.&quot;},&quot;id&quot;:&quot;sc45-53&quot;}\"></div>",
     "nr": 1,
     "sv": "In c8 e in c7 i pezzi neri difendono tutto. Se però tocca a loro muoversi, uno dei due deve abbandonare il suo posto. La spinta passa il turno senza toccare il re e l’alfiere bianchi, che sono già sulle case migliori.",
     "t": "Muove il Bianco. Passa il turno al Nero con una spinta di pedone sul lato di re, senza spostare i pezzi e il pedone a."
    },
    {
     "l": 3,
     "s": "38.&nbsp;Axg6 fxg6 39.&nbsp;h5 gxh5 40.&nbsp;g6",
     "tito": "Due pedoni per un corridore",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p2/1pk1p1p1/3pP1P1/1P1P3P/3B4/3K4/3b4 b - -&quot;,&quot;prima&quot;:&quot;d1a4&quot;,&quot;linea&quot;:[&quot;d3g6&quot;,&quot;f7g6&quot;,&quot;h4h5&quot;,&quot;g6h5&quot;,&quot;g5g6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Un alfiere in cambio di un pedone che nessuno ferma.&quot;,&quot;altro&quot;:&quot;Quale cattura rompe la catena dei pedoni neri?&quot;,&quot;id&quot;:&quot;sc45-54&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere cattura in g6 e viene ripreso. La spinta in h5 allontana anche il secondo pedone e il pedone g arriva in sesta. L’alfiere nero in a4 e il re sono troppo lontani.",
     "t": "Muove il Bianco. I pedoni neri f7 e g6 sembrano un muro.",
     "tag": "Lichess Ead21"
    },
    {
     "l": 3,
     "s": "33.&nbsp;Axa6 bxa6 34.&nbsp;b5 axb5 35.&nbsp;a6",
     "tito": "Un pezzo per il pedone a",
     "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p6/p2p1k1p/P2P2p1/bP1K2P1/7P/8/5B2 b - -&quot;,&quot;prima&quot;:&quot;a4d1&quot;,&quot;linea&quot;:[&quot;f1a6&quot;,&quot;b7a6&quot;,&quot;b4b5&quot;,&quot;a6b5&quot;,&quot;a5a6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Tre mosse forzate e il pedone a è libero.&quot;,&quot;altro&quot;:&quot;L’alfiere bianco può catturare un pedone protetto.&quot;,&quot;id&quot;:&quot;sc45-55&quot;}\"></div>",
     "nr": 1,
     "sv": "L’alfiere si sacrifica in a6. Dopo la ripresa la spinta in b5 toglie di mezzo l’ultimo ostacolo e il pedone a corre. L’alfiere nero non può controllare a8, perché il pedone bianco in d5 gli chiude la diagonale, e il re è lontano.",
     "t": "Muove il Bianco. Cerca un pedone passato sul lato di donna.",
     "tag": "Lichess Zsjpf"
    }
   ]
  }
 ]
};
LIBRO.capitoli.sc45.finali = [
 {
  "id": "partite",
  "titolo": "Posizioni da partite vere",
  "gruppi": [
   {
    "istr": "Nove finali giocati su Lichess, tutti con due alfieri dello stesso colore. In ognuno bisogna trovare la strada che vince.",
    "es": [
     {
      "l": 1,
      "s": "1.&nbsp;Ac5+ Rxc5 2.&nbsp;c7 Ad6 3.&nbsp;c8=D+",
      "tito": "Il re di guardia",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4b3/2Pk4/3p2p1/6P1/4BK2/8/8 w - -&quot;,&quot;linea&quot;:[&quot;e3c5&quot;,&quot;d6c5&quot;,&quot;c6c7&quot;,&quot;e7d6&quot;,&quot;c7c8q&quot;],&quot;si&quot;:&quot;Il re è stato allontanato dalla strada del pedone.&quot;,&quot;altro&quot;:&quot;Quale scacco costringe il re a scegliere?&quot;,&quot;id&quot;:&quot;sc45-56&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere si offre in c5 con scacco. Se il re cattura, lascia la casa c7 e il pedone promuove in c8, una casa chiara che l’alfiere nero non controlla. Se il re non cattura, cade l’alfiere in e7.",
      "t": "Muove il Bianco. Il re nero sorveglia c7.",
      "tag": "Lichess dI3vm"
     },
     {
      "l": 1,
      "s": "1.&nbsp;Aa5+ Rxa5 2.&nbsp;a7",
      "tito": "Un passo di troppo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3b4/8/Pk1p4/1Pp1p1pp/2P1P3/3P1K2/3B4/8 w - -&quot;,&quot;linea&quot;:[&quot;d2a5&quot;,&quot;b6a5&quot;,&quot;a6a7&quot;],&quot;si&quot;:&quot;Il re nero non può fermare il pedone e difendere l’alfiere.&quot;,&quot;altro&quot;:&quot;L’alfiere bianco attacca due pezzi con una sola mossa.&quot;,&quot;id&quot;:&quot;sc45-57&quot;}\"></div>",
      "nr": 1,
      "sv": "Lo scacco in a5 attira il re nero. Se cattura, non controlla più a7 e il pedone promuove in a8, casa chiara. Se si ritira, il Bianco prende l’alfiere in d8.",
      "t": "Muove il Bianco. Il pedone a6 è a due passi dalla promozione, il re nero lo ferma da b6.",
      "tag": "Lichess C7FLD"
     },
     {
      "l": 1,
      "s": "1.&nbsp;Ag3 Re6 2.&nbsp;Axb8",
      "tito": "La diagonale contesa",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1b6/8/1P6/5k2/6p1/8/5BK1/8 w - -&quot;,&quot;linea&quot;:[&quot;f2g3&quot;,&quot;f5e6&quot;,&quot;g3b8&quot;],&quot;si&quot;:&quot;La diagonale b8–h2 non è più del Nero.&quot;,&quot;altro&quot;:&quot;Su quale casa l’alfiere bianco attacca quello nero ed è protetto dal re?&quot;,&quot;id&quot;:&quot;sc45-58&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere si offre in g3, sulla stessa diagonale di quello nero. Se il Nero cambia, il pedone avanza e il re nero in f5 è lontano. Se il Nero aspetta, il Bianco cattura in b8.",
      "t": "Muove il Bianco. L’alfiere nero ferma il pedone b6 da b8.",
      "tag": "Lichess ieR1T"
     },
     {
      "l": 2,
      "s": "1…&nbsp;Af2+ 2.&nbsp;Axf2 h2",
      "tito": "Via dalla diagonale",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/2KP1k2/8/6bp/8/6B1 b - -&quot;,&quot;linea&quot;:[&quot;g3f2&quot;,&quot;g1f2&quot;,&quot;h3h2&quot;],&quot;si&quot;:&quot;L’alfiere bianco non controlla più h2.&quot;,&quot;altro&quot;:&quot;Uno scacco può anche attaccare l’alfiere.&quot;,&quot;gira&quot;:1,&quot;id&quot;:&quot;sc45-59&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere nero si offre in f2 con scacco. Se il Bianco cattura, il suo alfiere lascia la diagonale g1–h2 e il pedone h promuove in h1, casa chiara. Se il re si sposta, il Nero prende l’alfiere.",
      "t": "Muove il Nero. Il pedone h3 è fermato dall’alfiere in g1.",
      "tag": "Lichess jDCOp"
     },
     {
      "l": 2,
      "s": "1…&nbsp;e3 2.&nbsp;fxe3 c1=D",
      "tito": "Un pedone sulla strada",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6pk/P5p1/8/3bpB2/6P1/2p2PKP/8 b - -&quot;,&quot;linea&quot;:[&quot;e4e3&quot;,&quot;f2e3&quot;,&quot;c2c1q&quot;],&quot;si&quot;:&quot;Anche un pedone può intercettare una diagonale.&quot;,&quot;altro&quot;:&quot;Quali case ci sono fra f4 e c1?&quot;,&quot;gira&quot;:1,&quot;id&quot;:&quot;sc45-60&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone in e3 taglia la diagonale fra f4 e c1. Il Bianco può catturarlo, ma il pedone c promuove lo stesso. Da d4 l’alfiere nero controlla anche a7 e ferma il pedone a.",
      "t": "Muove il Nero. L’alfiere in f4 sorveglia c1.",
      "tag": "Lichess mUqCT"
     },
     {
      "l": 3,
      "s": "1…&nbsp;Rd6 2.&nbsp;b5 Ad5",
      "tito": "L’alfiere nell’angolo",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/4k3/4b3/K7/1P6/8/7p/7B b - -&quot;,&quot;linea&quot;:[&quot;e7d6&quot;,&quot;b4b5&quot;,&quot;e6d5&quot;],&quot;si&quot;:&quot;Il re ha preparato la casa per l’alfiere.&quot;,&quot;altro&quot;:&quot;L’alfiere nero vuole andare in d5. Chi deve proteggerlo?&quot;,&quot;gira&quot;:1,&quot;id&quot;:&quot;sc45-61&quot;}\"></div>",
      "nr": 1,
      "sv": "Il re va prima in d6, dove ferma il pedone b e protegge la casa d5. Poi l’alfiere si offre in d5. Se il Nero avesse offerto subito il cambio, il Bianco avrebbe catturato restando sulla diagonale, a guardia di h1.",
      "t": "Muove il Nero. L’alfiere in h1 blocca il pedone h2.",
      "tag": "Lichess hl4DG"
     },
     {
      "l": 2,
      "s": "1.&nbsp;h6 Af5 2.&nbsp;d6",
      "tito": "Due pedoni lontani",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p2/5p2/3Pp2P/1k4bp/p7/B2K4/8 w - -&quot;,&quot;linea&quot;:[&quot;h5h6&quot;,&quot;g4f5&quot;,&quot;d5d6&quot;],&quot;si&quot;:&quot;L’alfiere nero non può seguire due pedoni.&quot;,&quot;altro&quot;:&quot;Quale pedone è più vicino a perdersi? Comincia da quello.&quot;,&quot;id&quot;:&quot;sc45-62&quot;}\"></div>",
      "nr": 1,
      "sv": "Il pedone h avanza e l’alfiere deve controllare h7 da f5. A questo punto parte il pedone d. Le case d7 e h7 sono su diagonali diverse di quell’alfiere, che può fermarne solo uno.",
      "t": "Muove il Bianco. I pedoni passati sono in d5 e in h5.",
      "tag": "Lichess 87VcW"
     },
     {
      "l": 3,
      "s": "1…&nbsp;Axf5 2.&nbsp;gxf5 c5 3.&nbsp;b4 c4",
      "tito": "Il cambio giusto",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3b4/p1p2k1p/1p3B1P/5KP1/P7/1P6/8 b - -&quot;,&quot;linea&quot;:[&quot;d7f5&quot;,&quot;g4f5&quot;,&quot;c6c5&quot;,&quot;b2b4&quot;,&quot;c5c4&quot;],&quot;si&quot;:&quot;La maggioranza sul lato di donna decide.&quot;,&quot;altro&quot;:&quot;Valuta il finale di pedoni dopo il cambio.&quot;,&quot;gira&quot;:1,&quot;id&quot;:&quot;sc45-63&quot;}\"></div>",
      "nr": 1,
      "sv": "Dopo il cambio il pedone in f5 è fermato dal re nero. Sul lato di donna il Nero ha tre pedoni contro due e con le spinte in c5 e c4 si crea un pedone passato. Il re bianco non può difendere entrambi i lati.",
      "t": "Muove il Nero. Gli alfieri sono uno di fronte all’altro.",
      "tag": "Lichess 9oaIg"
     },
     {
      "l": 2,
      "s": "1…&nbsp;Ad2 2.&nbsp;Axd2 b2 3.&nbsp;d6 b1=D+",
      "tito": "Il custode di b2",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/6pp/8/bK1P1p2/3P4/1p3P1P/k5P1/2B5 b - -&quot;,&quot;linea&quot;:[&quot;a5d2&quot;,&quot;c1d2&quot;,&quot;b3b2&quot;,&quot;d5d6&quot;,&quot;b2b1q&quot;],&quot;si&quot;:&quot;Il custode è stato cacciato.&quot;,&quot;altro&quot;:&quot;Su quale casa puoi attaccare l’alfiere in c1?&quot;,&quot;gira&quot;:1,&quot;id&quot;:&quot;sc45-64&quot;}\"></div>",
      "nr": 1,
      "sv": "L’alfiere nero attacca quello bianco da d2. Se il Bianco cattura, la diagonale c1–a3 resta senza guardia e il pedone b promuove in b1, casa chiara. Se non cattura, perde l’alfiere.",
      "t": "Muove il Nero. L’alfiere in c1 controlla b2.",
      "tag": "Lichess U8bWS"
     }
    ]
   }
  ]
 },
 {
  "id": "palestra",
  "titolo": "Palestra: alfieri dello stesso colore",
  "gruppi": [
   {
    "istr": "Venti finali, dal più facile al più difficile. Cerca scacchi che colpiscono re e alfiere, offerte di cambio e pedoni che nessuno può fermare.",
    "es": [
     {
      "l": 2,
      "s": "Ogni problema mostra la soluzione con il pulsante «Soluzione».",
      "tito": "20 problemi",
      "sx": "<div class=\"sx\" data-sx=\"{&quot;m&quot;:&quot;serie&quot;,&quot;q&quot;:[{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p6/pBp2kp1/4p3/P1P1P1Pb/1P6/4K3/8 b - -&quot;,&quot;prima&quot;:&quot;h4g5&quot;,&quot;linea&quot;:[&quot;b6d8&quot;,&quot;f6e6&quot;,&quot;d8g5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco in d8 colpisce il re e, dietro di lui, l’alfiere in g5.&quot;,&quot;id&quot;:&quot;li-F7gwv&quot;,&quot;tit&quot;:&quot;Lichess F7gwv · difficoltà 663&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5B2/8/pb6/4kpp1/1P6/5P1P/4K3/8 b - -&quot;,&quot;prima&quot;:&quot;e5f4&quot;,&quot;linea&quot;:[&quot;f8d6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere dà matto in d6. Il re bianco e i pedoni chiudono tutte le case intorno al re nero.&quot;,&quot;id&quot;:&quot;li-2LFTU&quot;,&quot;tit&quot;:&quot;Lichess 2LFTU · difficoltà 735&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;b7/1k6/1p5p/5Bp1/2p5/6P1/P4KPP/8 b - -&quot;,&quot;prima&quot;:&quot;b7c6&quot;,&quot;linea&quot;:[&quot;f5e4&quot;,&quot;c6c5&quot;,&quot;e4a8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re e l’alfiere neri erano sulla grande diagonale. L’infilata vale un pezzo.&quot;,&quot;id&quot;:&quot;li-umzPC&quot;,&quot;tit&quot;:&quot;Lichess umzPC · difficoltà 795&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5pbp/2P5/1p1k1K2/3P4/8/1B5P/8 b - -&quot;,&quot;prima&quot;:&quot;d5c6&quot;,&quot;linea&quot;:[&quot;d4d5&quot;,&quot;c6d7&quot;,&quot;b2g7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La spinta in d5 dà scacco e scopre la diagonale verso l’alfiere in g7.&quot;,&quot;id&quot;:&quot;li-RV9zb&quot;,&quot;tit&quot;:&quot;Lichess RV9zb · difficoltà 824&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1p2b3/8/5Kp1/2k3P1/8/3B4 w - -&quot;,&quot;prima&quot;:&quot;d1g4&quot;,&quot;linea&quot;:[&quot;e6g4&quot;,&quot;f4g4&quot;,&quot;b6b5&quot;,&quot;g4h5&quot;,&quot;b5b4&quot;,&quot;g3g4&quot;,&quot;b4b3&quot;,&quot;g4g5&quot;,&quot;b3b2&quot;,&quot;g5g6&quot;,&quot;b2b1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Dopo il cambio il re bianco è in g4, fuori dal quadrato del pedone b.&quot;,&quot;id&quot;:&quot;li-d3MpA&quot;,&quot;tit&quot;:&quot;Lichess d3MpA · difficoltà 829&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1b6/8/p1k2B2/1p3p1p/1P1K1PpP/P5P1/8/8 b - -&quot;,&quot;prima&quot;:&quot;c6d6&quot;,&quot;linea&quot;:[&quot;f6e5&quot;,&quot;d6d7&quot;,&quot;e5b8&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco in e5 allontana il re e fa cadere l’alfiere in b8.&quot;,&quot;id&quot;:&quot;li-1JQm4&quot;,&quot;tit&quot;:&quot;Lichess 1JQm4 · difficoltà 843&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/7p/2B3p1/1b6/4p3/2K5/5kPP/8 w - -&quot;,&quot;prima&quot;:&quot;c6b5&quot;,&quot;linea&quot;:[&quot;e4e3&quot;,&quot;c3d4&quot;,&quot;e3e2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il pedone e arriva in e2 e il Bianco deve cedere l’alfiere per fermarlo.&quot;,&quot;id&quot;:&quot;li-oyIRb&quot;,&quot;tit&quot;:&quot;Lichess oyIRb · difficoltà 851&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/p7/1p6/1B1k2p1/P7/2PP2K1/4b3/8 b - -&quot;,&quot;prima&quot;:&quot;d5c5&quot;,&quot;linea&quot;:[&quot;d3d4&quot;,&quot;c5d6&quot;,&quot;b5e2&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;La spinta in d4 dà scacco e apre all’alfiere la strada verso e2.&quot;,&quot;id&quot;:&quot;li-deAGv&quot;,&quot;tit&quot;:&quot;Lichess deAGv · difficoltà 853&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/1B6/p2k1p1p/Pb3P2/3K3P/8/8 w - -&quot;,&quot;prima&quot;:&quot;d3e3&quot;,&quot;linea&quot;:[&quot;b4c5&quot;,&quot;b6c5&quot;,&quot;d5c5&quot;,&quot;e3d3&quot;,&quot;c5b4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il cambio è forzato e il re nero entra fra i pedoni bianchi del lato di donna.&quot;,&quot;id&quot;:&quot;li-HqNxR&quot;,&quot;tit&quot;:&quot;Lichess HqNxR · difficoltà 991&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1b3B1p/1P1k2p1/2p2p2/1pK2P1P/1P6/8/8 b - -&quot;,&quot;prima&quot;:&quot;d6c6&quot;,&quot;linea&quot;:[&quot;f7d5&quot;,&quot;c6b6&quot;,&quot;d5b7&quot;,&quot;b6b7&quot;,&quot;c4c5&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Lo scacco in d5 porta al cambio degli alfieri. Poi il re bianco conquista il pedone in c5.&quot;,&quot;id&quot;:&quot;li-b0IUy&quot;,&quot;tit&quot;:&quot;Lichess b0IUy · difficoltà 1049&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/3k1p2/3B4/2pK2P1/8/b7/8 w - -&quot;,&quot;prima&quot;:&quot;d5c4&quot;,&quot;linea&quot;:[&quot;a2c4&quot;,&quot;d4c4&quot;,&quot;d6e5&quot;,&quot;c4d3&quot;,&quot;e5f4&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Dopo il cambio il re nero arriva per primo al pedone in g4.&quot;,&quot;id&quot;:&quot;li-GXutg&quot;,&quot;tit&quot;:&quot;Lichess GXutg · difficoltà 1067&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/BP6/3b4/1K6/4p3/3k4 w - -&quot;,&quot;prima&quot;:&quot;b5b6&quot;,&quot;linea&quot;:[&quot;d4b6&quot;,&quot;a5b6&quot;,&quot;e2e1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;La cattura in b6 attira l’alfiere bianco lontano da e1.&quot;,&quot;id&quot;:&quot;li-z1zus&quot;,&quot;tit&quot;:&quot;Lichess z1zus · difficoltà 1290&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/1p1k4/3P4/2B2K1p/1p6/b7/8/8 b - -&quot;,&quot;prima&quot;:&quot;d7c6&quot;,&quot;linea&quot;:[&quot;f5e6&quot;,&quot;c6c5&quot;,&quot;d6d7&quot;,&quot;b4b3&quot;,&quot;d7d8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Il re bianco lascia l’alfiere e accompagna il pedone d fino in fondo.&quot;,&quot;id&quot;:&quot;li-Og1JZ&quot;,&quot;tit&quot;:&quot;Lichess Og1JZ · difficoltà 1295&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/3K4/2P5/8/5b2/6kp/8/6B1 w - -&quot;,&quot;prima&quot;:&quot;c6c7&quot;,&quot;linea&quot;:[&quot;f4c7&quot;,&quot;d7c7&quot;,&quot;g3g2&quot;,&quot;g1d4&quot;,&quot;h3h2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il Nero elimina il pedone in settima e poi il pedone h avanza sostenuto dal re.&quot;,&quot;id&quot;:&quot;li-x6Cq3&quot;,&quot;tit&quot;:&quot;Lichess x6Cq3 · difficoltà 1296&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;5B2/1p6/p7/4b2P/2k2p2/4pP2/4K3/8 b - -&quot;,&quot;prima&quot;:&quot;b7b5&quot;,&quot;linea&quot;:[&quot;h5h6&quot;,&quot;b5b4&quot;,&quot;f8g7&quot;,&quot;e5c3&quot;,&quot;g7c3&quot;,&quot;b4c3&quot;,&quot;h6h7&quot;,&quot;c3c2&quot;,&quot;h7h8q&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere in g7 contende la grande diagonale. Dopo i cambi il pedone h promuove.&quot;,&quot;id&quot;:&quot;li-Hc1oh&quot;,&quot;tit&quot;:&quot;Lichess Hc1oh · difficoltà 1637&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;3B4/1K6/P6p/1k4p1/8/4b2P/8/8 b - -&quot;,&quot;prima&quot;:&quot;h6h5&quot;,&quot;linea&quot;:[&quot;d8g5&quot;,&quot;e3g5&quot;,&quot;a6a7&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;L’alfiere nero deve riprendere in g5 e non controlla più a7.&quot;,&quot;id&quot;:&quot;li-InS0Q&quot;,&quot;tit&quot;:&quot;Lichess InS0Q · difficoltà 1727&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;1k6/7K/8/3B4/p3P2P/1p6/P7/1b6 w - -&quot;,&quot;prima&quot;:&quot;a2b3&quot;,&quot;linea&quot;:[&quot;a4a3&quot;,&quot;b3b4&quot;,&quot;b1e4&quot;,&quot;d5e4&quot;,&quot;a3a2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Lo scacco in e4 attira l’alfiere bianco, che non riesce più a fermare il pedone a.&quot;,&quot;id&quot;:&quot;li-xYzEK&quot;,&quot;tit&quot;:&quot;Lichess xYzEK · difficoltà 1786&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/5p1p/p1k5/1pB1PP2/1P4P1/3K4/8/4b3 b - -&quot;,&quot;prima&quot;:&quot;a6a5&quot;,&quot;linea&quot;:[&quot;e5e6&quot;,&quot;f7e6&quot;,&quot;f5f6&quot;],&quot;gira&quot;:0,&quot;si&quot;:&quot;Due spinte e il pedone f è libero. Il re nero in c6 è troppo lontano.&quot;,&quot;id&quot;:&quot;li-rEYta&quot;,&quot;tit&quot;:&quot;Lichess rEYta · difficoltà 1822&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/p3k3/1pPp4/1P1Bp1p1/P1P5/5KP1/2b5 w - -&quot;,&quot;prima&quot;:&quot;f2g3&quot;,&quot;linea&quot;:[&quot;e4e3&quot;,&quot;g3g4&quot;,&quot;e3e2&quot;,&quot;d4f2&quot;,&quot;c1d2&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;L’alfiere nero si mette in d2 e chiude a quello bianco la strada verso e1.&quot;,&quot;id&quot;:&quot;li-IqBQf&quot;,&quot;tit&quot;:&quot;Lichess IqBQf · difficoltà 2076&quot;},{&quot;m&quot;:&quot;problema&quot;,&quot;fen&quot;:&quot;8/8/8/4p3/5p1B/4kPPP/1b5K/8 w - -&quot;,&quot;prima&quot;:&quot;g3g4&quot;,&quot;linea&quot;:[&quot;e3f3&quot;,&quot;h4f6&quot;,&quot;f3e2&quot;,&quot;g4g5&quot;,&quot;f4f3&quot;,&quot;g5g6&quot;,&quot;f3f2&quot;,&quot;g6g7&quot;,&quot;f2f1q&quot;],&quot;gira&quot;:1,&quot;si&quot;:&quot;Il re nero apre la strada al pedone f, che promuove prima di quello bianco.&quot;,&quot;id&quot;:&quot;li-j0uYs&quot;,&quot;tit&quot;:&quot;Lichess j0uYs · difficoltà 2128&quot;}],&quot;comune&quot;:{&quot;altro&quot;:&quot;Quale diagonale controlla l’alfiere avversario? Prova a chiuderla o ad allontanarlo.&quot;},&quot;id&quot;:&quot;sc45-65&quot;}\"></div>",
      "nr": 1,
      "tag": "ALLENAMENTO"
     }
    ]
   }
  ]
 }
];
