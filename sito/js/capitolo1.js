/* =====================================================================
   CAPITOLO 1 – I NUMERI NATURALI &emsp; (testi originali)
   ---------------------------------------------------------------------
   Come si scrive:
   • <div class="curiosita" data-titolo="...">testo</div>
       → diventa un riquadro "Curiosità" con la lente, che si apre al clic
   • <div class="anim" data-anim="NOME" data-titolo="..."></div>
       → inserisce un'animazione interattiva (vedi animazioni.js)
   • <div class="definizione"><b>Definizione</b>...</div>, "regola",
     "attenzione", "esempio" → riquadri colorati
   ===================================================================== */
LIBRO.capitoli.cap1 = {
  id: "cap1", anno: 1, numero: 1,
  titolo: "I numeri naturali",
  sottotitolo: "Contare, ordinare, calcolare. I numeri da cui nasce tutta l'aritmetica.",
  pdf: "pdf/capitolo-1-numeri-naturali.pdf",

  /* --------------------- STORIA DELLA MATEMATICA (apertura) --------------------- */
  storia: `
<p>Perché studiare i numeri naturali, se sappiamo già contare? Perché contare è solo il primo passo. Quando il telefono ti dice fra quanti giorni c'è il tuo compleanno, quando un orario indica che due autobus ripartiranno insieme dalla stessa fermata, quando dividi la classe in squadre con lo stesso numero di giocatori, stai usando operazioni, multipli e divisori. I computer «pensano» in base 2, cioè con due sole cifre, e i messaggi che mandi ogni giorno sono protetti da codici costruiti con i <b>numeri primi</b>. Chi conosce bene i numeri naturali non si limita a fare i conti, sa <b>prevedere</b> e trovare scorciatoie.</p>
<p>Questa storia è cominciata molto prima della scrittura. Nell'Africa centrale è stato ritrovato un osso di circa ventimila anni fa, l'osso di Ishango, segnato da file di tacche, forse una per ogni oggetto o per ogni giorno contato. Migliaia di anni dopo, in Mesopotamia, i mercanti tenevano il conto di pecore e orci d'olio con piccoli gettoni di argilla, e dai segni impressi sulle tavolette nacque una delle prime forme di scrittura. Anche la parola «calcolo» ricorda quei tempi, perché in latino <i>calculus</i> era il sassolino usato per contare.</p>
<p>All'inizio del Duecento un ragazzo pisano, Leonardo, figlio di un mercante, accompagnò il padre in Nord Africa. Lì vide i mercanti arabi fare i conti con dieci cifre, zero compreso, nate in India, e capì che erano molto più comode dei numeri romani. Tornato a Pisa scrisse il <i>Liber abaci</i> (1202), uno dei libri che più contribuirono a farle conoscere in Europa. Non tutti furono contenti: nel 1299 a Firenze uno statuto dei cambiavalute vietò di usarle nei libri dei conti, forse perché si temeva che una cifra si potesse falsificare troppo facilmente. Ci vollero secoli perché le nuove cifre vincessero, e oggi le usiamo senza nemmeno accorgercene.</p>
<p class="storia-capitolo"><b>In questo capitolo</b> ripercorriamo lo stesso cammino. Impareremo a contare e confrontare, a usare le quattro operazioni e le loro proprietà, a scrivere in breve numeri enormi con le potenze, a capire come funziona la scrittura posizionale in base 10 e in base 2 (quella dei computer), e a lavorare con multipli e divisori, utili per dividere in parti uguali o per capire quando due eventi che si ripetono capiteranno di nuovo insieme.</p>
`,

  /* ------------------------- TEORIA IN SINTESI (chiusura) ------------------------- */
  sintesi: `
<div class="sint-blocco"><h3><span>1</span>Che cosa sono i numeri naturali</h3>
<p>I numeri naturali sono <span class="mat">ℕ = {0, 1, 2, 3, …}</span>. Ogni numero <span class="mat"><i>n</i></span> ha un <b>successivo</b> <span class="mat"><i>n</i> + 1</span>; ogni numero diverso da 0 ha un <b>precedente</b> <span class="mat"><i>n</i> − 1</span>. Lo 0 è il più piccolo numero naturale e non esiste un numero naturale più grande di tutti. <span class="mat"><i>a</i> &lt; <i>b</i></span> vuol dire che esiste un numero naturale <i>c</i> ≠ 0 tale che <span class="mat"><i>a</i> + <i>c</i> = <i>b</i></span>.</p>
<p>Due numeri si confrontano con i simboli <span class="mat">=</span> &ensp;<span class="mat">≠</span> &ensp;<span class="mat">&lt;</span> &ensp;<span class="mat">&gt;</span> &ensp;<span class="mat">≤</span> &ensp;<span class="mat">≥</span></p>
<ul class="sint-lista">
<li><span class="mat">2<i>k</i></span><span class="nota">numeri <b>pari</b> (0, 2, 4, 6, …)</span></li>
<li><span class="mat">2<i>k</i> + 1</span><span class="nota">numeri <b>dispari</b> (1, 3, 5, 7, …)</span></li>
</ul>
</div>

<div class="sint-blocco"><h3><span>2</span>Le quattro operazioni</h3>
<table class="tab"><tr><th>Operazione</th><th>Termini</th><th>Risultato</th><th>Si può sempre fare in ℕ?</th></tr>
<tr><td>addizione</td><td>addendi</td><td>somma</td><td>sì</td></tr>
<tr><td>moltiplicazione</td><td>fattori</td><td>prodotto</td><td>sì</td></tr>
<tr><td>sottrazione</td><td>minuendo, sottraendo</td><td>differenza</td><td>solo se il minuendo è maggiore o uguale al sottraendo</td></tr>
<tr><td>divisione</td><td>dividendo, divisore</td><td>quoziente</td><td>solo se il divisore è diverso da 0 e il dividendo è multiplo del divisore</td></tr></table>
<p><b>Divisione con resto.</b> Dati <i>a</i> e <i>b</i> ≠ 0, esistono un solo quoziente <i>q</i> e un solo resto <i>r</i> tali che <span class="mat"><i>a</i> = <i>b</i> · <i>q</i> + <i>r</i></span> con <span class="mat">0 ≤ <i>r</i> &lt; <i>b</i></span>. Per esempio 23 = 5 · 4 + 3.</p>
<p><b>Legge di annullamento del prodotto.</b> <span class="mat"><i>a</i> · <i>b</i> = 0</span> se e solo se <span class="mat"><i>a</i> = 0</span> oppure <span class="mat"><i>b</i> = 0</span>.</p>
<p><b>Lo 0 e l'1</b></p>
<ul class="sint-lista">
<li><span class="mat"><i>a</i> + 0 = <i>a</i></span><span class="nota">lo 0 è l'elemento neutro dell'addizione</span></li>
<li><span class="mat"><i>a</i> · 1 = <i>a</i></span><span class="nota">l'1 è l'elemento neutro della moltiplicazione</span></li>
<li><span class="mat"><i>a</i> · 0 = 0</span><span class="nota">lo 0 è l'elemento assorbente della moltiplicazione</span></li>
<li><span class="mat">0 : <i>a</i> = 0</span><span class="nota">con <i>a</i> ≠ 0</span></li>
<li><span class="mat"><i>a</i> : 0</span><span class="nota"><b>impossibile</b> se <i>a</i> ≠ 0</span></li>
<li><span class="mat">0 : 0</span><span class="nota"><b>indeterminata</b></span></li>
</ul>
</div>

<div class="sint-blocco"><h3><span>3</span>Le proprietà delle operazioni</h3>
<table class="tab"><tr><th>Proprietà</th><th>Vale per</th><th>Espressione</th></tr>
<tr><td>commutativa</td><td>addizione, moltiplicazione</td><td><i>a</i> + <i>b</i> = <i>b</i> + <i>a</i><br><i>a</i> · <i>b</i> = <i>b</i> · <i>a</i></td></tr>
<tr><td>associativa</td><td>addizione, moltiplicazione</td><td>(<i>a</i> + <i>b</i>) + <i>c</i> = <i>a</i> + (<i>b</i> + <i>c</i>)<br>(<i>a</i> · <i>b</i>) · <i>c</i> = <i>a</i> · (<i>b</i> · <i>c</i>)</td></tr>
<tr><td>dissociativa</td><td>addizione, moltiplicazione</td><td><i>a</i> + <i>b</i> = <i>a</i> + <i>c</i> + <i>d</i> se <i>b</i> = <i>c</i> + <i>d</i><br><i>a</i> · <i>b</i> = <i>a</i> · <i>c</i> · <i>d</i> se <i>b</i> = <i>c</i> · <i>d</i></td></tr>
<tr><td>distributiva</td><td>moltiplicazione rispetto ad addizione e sottrazione</td><td><i>a</i> · (<i>b</i> + <i>c</i>) = <i>a</i> · <i>b</i> + <i>a</i> · <i>c</i><br><i>a</i> · (<i>b</i> − <i>c</i>) = <i>a</i> · <i>b</i> − <i>a</i> · <i>c</i><br><small>nella seconda <i>b</i> ≥ <i>c</i></small></td></tr>
<tr><td>distributiva a destra</td><td>divisione rispetto ad addizione e sottrazione</td><td>(<i>a</i> + <i>b</i>) : <i>c</i> = <i>a</i> : <i>c</i> + <i>b</i> : <i>c</i><br>(<i>a</i> − <i>b</i>) : <i>c</i> = <i>a</i> : <i>c</i> − <i>b</i> : <i>c</i><br><small><i>c</i> ≠ 0, divisioni esatte</small></td></tr>
<tr><td>invariantiva</td><td>sottrazione</td><td><i>a</i> − <i>b</i> = (<i>a</i> + <i>c</i>) − (<i>b</i> + <i>c</i>)<br><small><i>a</i> ≥ <i>b</i></small></td></tr>
<tr><td>invariantiva</td><td>divisione</td><td><i>a</i> : <i>b</i> = (<i>a</i> · <i>c</i>) : (<i>b</i> · <i>c</i>)<br><small><i>b</i> ≠ 0, <i>c</i> ≠ 0, divisione esatta</small></td></tr></table>
</div>

<div class="sint-blocco"><h3><span>4</span>Le potenze e le loro proprietà</h3>
<p>La potenza <span class="mat"><span class="pot"><i>a</i><sup><i>n</i></sup></span></span>, con <i>n</i> ≥ 2, è il prodotto di <i>n</i> fattori uguali ad <i>a</i>. La <b>base</b> è <span class="mat"><i>a</i></span>, l'<b>esponente</b> è <span class="mat"><i>n</i></span>. Per esempio <span class="pot">2<sup>5</sup></span> = 2 · 2 · 2 · 2 · 2 = 32.</p>
<ul class="sint-lista">
<li><span class="mat"><span class="pot"><i>a</i><sup>1</sup></span> = <i>a</i></span><span class="nota">esponente 1</span></li>
<li><span class="mat"><span class="pot"><i>a</i><sup>0</sup></span> = 1</span><span class="nota">esponente 0, con <i>a</i> ≠ 0</span></li>
<li><span class="mat"><span class="pot">1<sup><i>n</i></sup></span> = 1</span><span class="nota">base 1</span></li>
<li><span class="mat"><span class="pot">0<sup><i>n</i></sup></span> = 0</span><span class="nota">base 0, con <i>n</i> ≠ 0</span></li>
<li><span class="mat"><span class="pot">0<sup>0</sup></span></span><span class="nota">non ha significato</span></li>
</ul>
<table class="tab"><tr><th>Proprietà</th><th>Espressione</th><th>Esempio</th></tr>
<tr><td>prodotto di potenze con la stessa base</td><td><span class="pot"><i>a</i><sup><i>m</i></sup></span> · <span class="pot"><i>a</i><sup><i>n</i></sup></span> = <span class="pot"><i>a</i><sup><i>m</i> + <i>n</i></sup></span></td><td><span class="pot">3<sup>2</sup></span> · <span class="pot">3<sup>4</sup></span> = <span class="pot">3<sup>6</sup></span></td></tr>
<tr><td>quoziente di potenze con la stessa base</td><td><span class="pot"><i>a</i><sup><i>m</i></sup></span> : <span class="pot"><i>a</i><sup><i>n</i></sup></span> = <span class="pot"><i>a</i><sup><i>m</i> − <i>n</i></sup></span><br><small><i>a</i> ≠ 0, <i>m</i> ≥ <i>n</i></small></td><td><span class="pot">7<sup>5</sup></span> : <span class="pot">7<sup>2</sup></span> = <span class="pot">7<sup>3</sup></span></td></tr>
<tr><td>potenza di una potenza</td><td><span class="pot">(<span class="pot"><i>a</i><sup><i>m</i></sup></span>)<sup><i>n</i></sup></span> = <span class="pot"><i>a</i><sup><i>m</i> · <i>n</i></sup></span></td><td><span class="pot">(<span class="pot">2<sup>3</sup></span>)<sup>4</sup></span> = <span class="pot">2<sup>12</sup></span></td></tr>
<tr><td>prodotto di potenze con lo stesso esponente</td><td><span class="pot"><i>a</i><sup><i>n</i></sup></span> · <span class="pot"><i>b</i><sup><i>n</i></sup></span> = <span class="pot">(<i>a</i> · <i>b</i>)<sup><i>n</i></sup></span></td><td><span class="pot">4<sup>3</sup></span> · <span class="pot">5<sup>3</sup></span> = <span class="pot">20<sup>3</sup></span></td></tr>
<tr><td>quoziente di potenze con lo stesso esponente</td><td><span class="pot"><i>a</i><sup><i>n</i></sup></span> : <span class="pot"><i>b</i><sup><i>n</i></sup></span> = <span class="pot">(<i>a</i> : <i>b</i>)<sup><i>n</i></sup></span><br><small><i>b</i> ≠ 0, <i>a</i> multiplo di <i>b</i></small></td><td><span class="pot">18<sup>2</sup></span> : <span class="pot">6<sup>2</sup></span> = <span class="pot">3<sup>2</sup></span></td></tr></table>
<p>Attenzione, queste proprietà non valgono per le somme e le differenze. In generale <span class="mat"><span class="pot">(<i>a</i> + <i>b</i>)<sup>2</sup></span> ≠ <span class="pot"><i>a</i><sup>2</sup></span> + <span class="pot"><i>b</i><sup>2</sup></span></span>.</p>
</div>

<div class="sint-blocco"><h3><span>5</span>Base 10 e base 2</h3>
<p>Il nostro sistema di numerazione è <b>posizionale</b> e in <b>base 10</b>, cioè ogni posizione vale 10 volte quella alla sua destra. 3507 = 3 · <span class="pot">10<sup>3</sup></span> + 5 · <span class="pot">10<sup>2</sup></span> + 0 · <span class="pot">10<sup>1</sup></span> + 7 · <span class="pot">10<sup>0</sup></span>.</p>
<p>In <b>base 2</b> si usano solo le cifre 0 e 1 e ogni posizione vale il doppio di quella alla sua destra (1, 2, 4, 8, 16, …).</p>
<ul class="sint-lista">
<li><span class="mat">1101<sub>2</sub> = 8 + 4 + 0 + 1 = 13</span><span class="nota">da base 2 a base 10, si sommano i valori delle posizioni con l'1</span></li>
<li><span class="mat">13 → resti 1, 0, 1, 1 → 1101<sub>2</sub></span><span class="nota">da base 10 a base 2, divisioni successive per 2 e resti letti dall'ultimo al primo</span></li>
</ul>
</div>

<div class="sint-blocco"><h3><span>6</span>Le espressioni</h3>
<p><b>Ordine di calcolo.</b> Prima le parentesi, dalle tonde alle quadre alle graffe. Dentro ogni parentesi si calcolano prima le potenze, poi moltiplicazioni e divisioni nell'ordine in cui compaiono, infine addizioni e sottrazioni nell'ordine in cui compaiono.</p>
<p class="formula">[<span class="pot">(2 + 3)<sup>2</sup></span> − 5 · 3] : 2 = [25 − 15] : 2 = 10 : 2 = 5</p>
<p>In un'<b>espressione letterale</b> le lettere (variabili) stanno al posto dei numeri. Per calcolarne il valore si sostituiscono i numeri alle lettere.</p>
<table class="tab"><tr><th>A parole</th><th>Con i simboli</th><th>Con <i>a</i> = 3 e <i>b</i> = 4</th></tr>
<tr><td>il quadrato della somma di <i>a</i> e <i>b</i></td><td><span class="pot">(<i>a</i> + <i>b</i>)<sup>2</sup></span></td><td><span class="pot">7<sup>2</sup></span> = 49</td></tr>
<tr><td>la somma dei quadrati di <i>a</i> e <i>b</i></td><td><span class="pot"><i>a</i><sup>2</sup></span> + <span class="pot"><i>b</i><sup>2</sup></span></td><td>9 + 16 = 25</td></tr>
<tr><td>il doppio del successivo di <i>a</i></td><td>2(<i>a</i> + 1)</td><td>2 · 4 = 8</td></tr></table>
</div>

<div class="sint-blocco"><h3><span>7</span>Multipli e divisori</h3>
<p><span class="mat"><i>a</i></span> è <b>multiplo</b> di <span class="mat"><i>b</i></span> se esiste un numero naturale <i>k</i> tale che <span class="mat"><i>a</i> = <i>b</i> · <i>k</i></span>. Se <i>b</i> ≠ 0, si dice anche che <span class="mat"><i>b</i></span> è <b>divisore</b> di <span class="mat"><i>a</i></span>. Per esempio 42 = 6 · 7, quindi 42 è multiplo di 6 e di 7, mentre 6 e 7 sono divisori di 42.</p>
<p>Un numero maggiore di 1 è <b>primo</b> se ha come divisori solo 1 e se stesso, altrimenti è <b>composto</b>. I numeri primi sono infiniti. Ogni numero maggiore di 1 si scrive in un solo modo (a parte l'ordine) come prodotto di fattori primi, per esempio 90 = 2 · <span class="pot">3<sup>2</sup></span> · 5.</p>
<p>Per contare i divisori si aggiunge 1 a ogni esponente della scomposizione e si moltiplicano i risultati. Per esempio 90 = 2 · <span class="pot">3<sup>2</sup></span> · 5 ha (1 + 1) · (2 + 1) · (1 + 1) = 12 divisori.</p>
<p><b>Criteri di divisibilità</b></p>
<table class="tab"><tr><th>Divisibile per</th><th>se e solo se…</th></tr>
<tr><td>2</td><td>l'ultima cifra è pari</td></tr>
<tr><td>3</td><td>la somma delle cifre è divisibile per 3</td></tr>
<tr><td>4</td><td>le ultime due cifre formano un multiplo di 4 (o sono 00)</td></tr>
<tr><td>5</td><td>l'ultima cifra è 0 o 5</td></tr>
<tr><td>9</td><td>la somma delle cifre è divisibile per 9</td></tr>
<tr><td>10, 100, …</td><td>termina con almeno uno, due, … zeri</td></tr>
<tr><td>11</td><td>la differenza tra la somma delle cifre di posto dispari e quella delle cifre di posto pari (contando da destra) è 0 o un multiplo di 11</td></tr>
<tr><td>25</td><td>le ultime due cifre sono 00, 25, 50 o 75</td></tr></table>
</div>

<div class="sint-blocco"><h3><span>8</span>MCD e mcm</h3>
<p>Il <b>MCD</b> di due o più numeri è il prodotto dei soli fattori primi <b>comuni</b>, ciascuno preso una volta con l'esponente <b>minore</b>. Il <b>mcm</b> è il prodotto dei fattori primi <b>comuni e non comuni</b>, ciascuno preso una volta con l'esponente <b>maggiore</b>.</p>
<div class="esempio"><b>Esempio</b>
<ul class="sint-lista">
<li><span class="mat">36 = <span class="pot">2<sup>2</sup></span> · <span class="pot">3<sup>2</sup></span></span></li>
<li><span class="mat">60 = <span class="pot">2<sup>2</sup></span> · 3 · 5</span></li>
<li><span class="mat">MCD(36; 60) = <span class="pot">2<sup>2</sup></span> · 3 = 12</span><span class="nota">fattori comuni, esponente minore</span></li>
<li><span class="mat">mcm(36; 60) = <span class="pot">2<sup>2</sup></span> · <span class="pot">3<sup>2</sup></span> · 5 = 180</span><span class="nota">tutti i fattori, esponente maggiore</span></li>
</ul></div>
<p>Due numeri con MCD = 1 si dicono <b>primi fra loro</b>.</p>
<p class="formula">MCD(<i>a</i>; <i>b</i>) · mcm(<i>a</i>; <i>b</i>) = <i>a</i> · <i>b</i></p>
</div>
`,

  /* ------------------------------ TEORIA ------------------------------ */
  paragrafi: [
  { n: 1, id: "p1", titolo: "Che cosa sono i numeri naturali", html: `
<figure class="fig-testo" data-img="mele"><figcaption>Quante mele? Contare è il primo uso dei numeri naturali.</figcaption></figure><p>I primi numeri che impariamo servono a <b>contare</b> (tre mele, venti studenti) e a <b>mettere in ordine</b> (il primo, il secondo, il terzo arrivato). Sono i <b>numeri naturali</b>, e l'insieme che li contiene tutti si indica con la lettera <span class="mat">ℕ</span>.</p>
<p class="formula">ℕ = {0, 1, 2, 3, 4, 5, 6, …}</p>
<p>I puntini dicono che l'elenco non finisce mai, perché dopo ogni numero ne viene sempre un altro.</p>

<h3>Successivo e precedente</h3>
<div class="definizione"><b>Definizione</b>
Il <b>successivo</b> di un numero naturale <i>n</i> è il numero naturale <i>n</i> + 1. Il <b>precedente</b> di un numero naturale <i>n</i> diverso da 0 è il numero naturale <i>n</i> − 1. Due numeri naturali si dicono <b>consecutivi</b> se uno dei due è il successivo dell'altro, come 7 e 8.</div>
<p>Contando ci accorgiamo di tre proprietà dei numeri naturali, che ammettiamo senza dimostrazione.</p>
<ul>
<li>Ogni numero naturale ha uno e un solo successivo, che è maggiore di lui.</li>
<li>Lo <b>0</b> è l'unico numero naturale che <b>non ha un precedente</b>, ed è il più piccolo di tutti i numeri naturali.</li>
<li>Fra un numero naturale e il suo successivo non c'è nessun altro numero naturale. Per questo si dice che ℕ è un insieme <b>discreto</b>.</li>
</ul>
<p>Dalla prima proprietà segue che <b>non esiste un numero naturale più grande di tutti gli altri</b>. Infatti, se un numero naturale <i>n</i> fosse il più grande di tutti, il suo successivo <i>n</i> + 1 sarebbe un numero naturale ancora più grande, e questo è impossibile. Quindi ℕ è un insieme <b>infinito</b>.</p>

<h3>I numeri naturali su una semiretta</h3>
<p>I numeri naturali si possono rappresentare con i punti di una semiretta orientata. Al punto di partenza della semiretta, l'<b>origine</b>, associamo lo 0. Scegliamo poi un segmento come <b>unità di misura</b> e, a partire dall'origine, lo riportiamo più volte sulla semiretta, ogni volta dalla fine del precedente. Agli estremi dei segmenti che si ottengono associamo, nell'ordine, i numeri 1, 2, 3, … A ogni numero naturale corrisponde così un punto, e due numeri consecutivi corrispondono a due punti che distano un'unità. Passare da un numero al suo successivo significa fare <b>un salto in avanti</b> di un'unità.</p>
<div class="anim" data-anim="semiretta" data-titolo="Salti sulla semiretta: successivo e precedente"></div>

<h3>Confrontare due numeri</h3>
<p>Quando diciamo che 5 è minore di 8 intendiamo che a 5 bisogna aggiungere qualcosa (cioè 3) per arrivare a 8.</p>
<div class="definizione"><b>Definizione</b>
Dati due numeri naturali <i>a</i> e <i>b</i>, si dice che <i>a</i> è <b>minore</b> di <i>b</i>, e si scrive <i>a</i> &lt; <i>b</i>, se esiste un numero naturale <i>c</i> diverso da 0 tale che <i>a</i> + <i>c</i> = <i>b</i>. In questo caso si dice anche che <i>b</i> è <b>maggiore</b> di <i>a</i>, e si scrive <i>b</i> &gt; <i>a</i>.</div>
<p>Dati due numeri naturali <i>a</i> e <i>b</i>, vale sempre <b>una e una sola</b> delle tre relazioni <i>a</i> &lt; <i>b</i>, <i>a</i> = <i>b</i>, <i>a</i> &gt; <i>b</i>. Sulla semiretta il punto che corrisponde al numero maggiore si trova più a destra. Per scrivere i confronti si usano questi simboli.</p>
<table class="tab"><tr><th>Simbolo</th><th>Si legge</th><th>Esempio</th></tr>
<tr><td>=</td><td>uguale a</td><td>4 + 3 = 7</td></tr>
<tr><td>≠</td><td>diverso da</td><td>5 ≠ 8</td></tr>
<tr><td>&lt;</td><td>minore di</td><td>3 &lt; 9</td></tr>
<tr><td>&gt;</td><td>maggiore di</td><td>12 &gt; 10</td></tr>
<tr><td>≤</td><td>minore o uguale a</td><td><i>n</i> ≤ 5 è vera per <i>n</i> = 0, 1, 2, 3, 4, 5</td></tr>
<tr><td>≥</td><td>maggiore o uguale a</td><td><i>n</i> ≥ 1 è vera per tutti i numeri naturali tranne lo 0</td></tr></table>
<div class="regola osservazione"><b>Osservazione</b> La “bocca” del simbolo &lt; o &gt; è sempre aperta verso il numero maggiore. Le scritture 3 &lt; 9 e 9 &gt; 3 hanno lo stesso significato. La scrittura <i>a</i> ≤ <i>b</i> vuol dire che <i>a</i> è minore di <i>b</i> oppure è uguale a <i>b</i>, quindi sono vere sia 4 ≤ 7 sia 7 ≤ 7.</div>

<h3>Numeri pari e dispari</h3>
<div class="definizione"><b>Definizione</b>
Un numero naturale è <b>pari</b> se è il doppio di un numero naturale <i>k</i>, cioè se si può scrivere nella forma 2<i>k</i>. Un numero naturale è <b>dispari</b> se è il successivo di un numero pari, cioè se si può scrivere nella forma 2<i>k</i> + 1, con <i>k</i> numero naturale.</div>
<div class="esempio"><b>Esempio</b>14 è pari, perché 14 = 2 · 7 (<i>k</i> = 7).<br>
0 è pari, perché 0 = 2 · 0 (<i>k</i> = 0).<br>
15 è dispari, perché 15 = 2 · 7 + 1 (<i>k</i> = 7).</div>
<p>I numeri pari sono 0, 2, 4, 6, …, i numeri dispari sono 1, 3, 5, 7, … Ogni numero naturale è pari oppure è dispari, e nessun numero naturale è sia pari sia dispari. Il motivo è spiegato nel prossimo paragrafo, con la divisione con resto.</p>

<div class="curiosita" data-img="hotel" data-titolo="L'albergo di Hilbert: sempre una stanza libera">
<p>Il matematico tedesco David Hilbert inventò un esperimento mentale per far capire quanto è strano l'infinito. Immagina un albergo con <b>infinite stanze</b>, numerate 1, 2, 3, …, e <b>tutte occupate</b>. Arriva un nuovo ospite. Il portiere non si scompone e chiede a ogni cliente di spostarsi dalla stanza <span class="mat"><i>n</i></span> alla stanza <span class="mat"><i>n</i> + 1</span>. Nessuno resta senza camera e la stanza 1 si libera!</p>
<p>E se arrivasse un pullman con infiniti nuovi ospiti? Basta spostare ogni cliente dalla stanza <span class="mat"><i>n</i></span> alla stanza <span class="mat">2<i>n</i></span>. Gli ospiti già presenti finiscono tutti nelle stanze pari e restano libere infinite stanze dispari.</p>
<p>Con un numero finito di stanze tutto questo sarebbe impossibile. È proprio il fatto che ogni numero naturale ha un successivo a rendere possibile il “trucco”.</p>
</div>
`},

  { n: 2, id: "p2", titolo: "Le quattro operazioni", html: `
<p>Con i numeri naturali possiamo eseguire le quattro operazioni. Ognuna lavora su due numeri, gli <b>operandi</b>, e restituisce un <b>risultato</b>. Operandi e risultato hanno un nome diverso a seconda dell'operazione.</p>
<table class="tab"><tr><th>Operazione</th><th>Esempio</th><th>Primo termine</th><th>Secondo termine</th><th>Risultato</th></tr>
<tr><td>addizione</td><td>9 + 4 = 13</td><td>addendo</td><td>addendo</td><td>somma</td></tr>
<tr><td>sottrazione</td><td>9 − 4 = 5</td><td>minuendo</td><td>sottraendo</td><td>differenza</td></tr>
<tr><td>moltiplicazione</td><td>9 · 4 = 36</td><td>fattore</td><td>fattore</td><td>prodotto</td></tr>
<tr><td>divisione</td><td>36 : 4 = 9</td><td>dividendo</td><td>divisore</td><td>quoziente</td></tr></table>

<p>Ricordiamo che cosa significano queste operazioni.</p>
<div class="definizione"><b>Definizione</b><ul>
<li>La <b>somma</b> <i>a</i> + <i>b</i> è il numero che si ottiene partendo da <i>a</i> e contando in avanti di <i>b</i> unità.</li>
<li>Il <b>prodotto</b> <i>a</i> · <i>b</i> è la somma di <i>b</i> addendi tutti uguali ad <i>a</i>, se <i>b</i> ≥ 2. Inoltre <i>a</i> · 1 = <i>a</i> e <i>a</i> · 0 = 0.</li>
<li>La <b>differenza</b> <i>a</i> − <i>b</i> è il numero naturale che, sommato a <i>b</i>, dà <i>a</i>.</li>
<li>Il <b>quoziente</b> <i>a</i> : <i>b</i>, con <i>b</i> ≠ 0, è il numero naturale che, moltiplicato per <i>b</i>, dà <i>a</i>.</li>
</ul>
</div>
<p>Le definizioni di differenza e di quoziente dicono che la sottrazione è l'<b>operazione inversa</b> dell'addizione e la divisione è l'operazione inversa della moltiplicazione.</p>
<div class="esempio"><b>Esempio</b>4 · 3 = 4 + 4 + 4 = 12 (3 addendi uguali a 4)<br>
13 − 4 = 9, perché 9 + 4 = 13<br>
36 : 4 = 9, perché 9 · 4 = 36</div>

<h3>Quando un'operazione “funziona sempre”</h3>
<div class="definizione"><b>Definizione</b>
Un'operazione si dice <b>interna</b> in un insieme di numeri se, comunque si scelgano due numeri dell'insieme, il risultato esiste e appartiene ancora all'insieme.</div>
<p>La somma e il prodotto di due numeri naturali sono sempre numeri naturali, quindi addizione e moltiplicazione sono operazioni interne in ℕ. Sottrazione e divisione invece <b>non</b> sono interne in ℕ.</p>
<ul>
<li>La differenza <i>a</i> − <i>b</i> esiste in ℕ se e solo se <i>a</i> ≥ <i>b</i>.</li>
<li>Il quoziente <i>a</i> : <i>b</i> esiste in ℕ se e solo se <i>b</i> ≠ 0 e c'è un numero naturale che, moltiplicato per <i>b</i>, dà <i>a</i>. In questo caso si dice che la divisione è <b>esatta</b>.</li>
</ul>
<div class="esempio"><b>Esempio</b>9 − 4 = 5, mentre 4 − 9 non esiste in ℕ, perché nessun numero naturale sommato a 9 dà 4.<br>
36 : 4 = 9, mentre 37 : 4 non esiste in ℕ, perché 4 · 9 = 36 e 4 · 10 = 40, e fra 9 e 10 non ci sono altri numeri naturali.</div>

<h3>La divisione con resto</h3>
<figure class="fig-testo" data-img="caramelle"><figcaption>Quante caramelle per ciascuno? E quante ne avanzano?</figcaption></figure><p>Quando la divisione non è esatta possiamo comunque dividere “il più possibile” e vedere quanto avanza. Se distribuiamo 23 caramelle in sacchetti da 5, riempiamo 4 sacchetti e avanzano 3 caramelle. In simboli scriviamo</p>
<p class="formula">23 = 5 · 4 + 3</p>
<div class="definizione"><b>Definizione</b>
Dati due numeri naturali <i>a</i> e <i>b</i>, con <i>b</i> ≠ 0, eseguire la <b>divisione con resto</b> di <i>a</i> per <i>b</i> significa trovare due numeri naturali <i>q</i>, detto <b>quoziente</b>, e <i>r</i>, detto <b>resto</b>, tali che
<p class="formula"><i>a</i> = <i>b</i> · <i>q</i> + <i>r</i> &emsp; con &emsp; 0 ≤ <i>r</i> &lt; <i>b</i></p>
La seconda condizione dice che il resto è sempre minore del divisore. La divisione è esatta se e solo se <i>r</i> = 0.</div>
<div class="esempio"><b>Esempio</b>47 diviso 6 dà quoziente 7 e resto 5, perché 47 = 6 · 7 + 5 e 5 &lt; 6.<br>
42 diviso 6 dà quoziente 7 e resto 0, perché 42 = 6 · 7 + 0. La divisione è esatta.<br>
3 diviso 5 dà quoziente 0 e resto 3, perché 3 = 5 · 0 + 3 e 3 &lt; 5.</div>
<div class="attenzione"><b>Attenzione</b>L'uguaglianza da sola non basta. È vero che 47 = 6 · 6 + 11, ma 6 e 11 non sono il quoziente e il resto della divisione di 47 per 6, perché 11 non è minore di 6.</div>
<p>Il quoziente e il resto si possono trovare sempre, e in un solo modo.</p>
<div class="regola osservazione"><b>Osservazione</b> Dividendo un numero naturale per 2 il resto può essere solo 0 oppure 1. Se il resto è 0 il numero ha la forma 2<i>q</i>, cioè è pari; se il resto è 1 ha la forma 2<i>q</i> + 1, cioè è dispari. Poiché il resto esiste ed è uno solo, ogni numero naturale è pari oppure dispari, e mai tutte e due le cose.</div>
<div class="anim" data-anim="divisione" data-titolo="Caramelle nei sacchetti: quoziente e resto"></div>
<div class="approfondimento"><b>Un passo in più · Perché il quoziente e il resto esistono e sono unici</b>
<p><b>Teorema.</b> Per ogni coppia di numeri naturali <i>a</i> e <i>b</i>, con <i>b</i> ≠ 0, esistono un solo quoziente <i>q</i> e un solo resto <i>r</i> tali che <i>a</i> = <i>b</i> · <i>q</i> + <i>r</i> e 0 ≤ <i>r</i> &lt; <i>b</i>.</p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li class="g8-frase g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-fr">Il quoziente e il resto esistono.</span></li><li value="1">I prodotti <i>b</i> · 0, <i>b</i> · 1, <i>b</i> · 2, <i>b</i> · 3, … formano un elenco di numeri che parte da 0 e in cui ogni numero supera di <i>b</i> quello che lo precede. <span class="perche">Passando da <i>b</i> · <i>q</i> a <i>b</i> · (<i>q</i> + 1) si aggiunge un addendo uguale a <i>b</i>.</span></li><li value="2">In questo elenco c'è un ultimo numero <i>b</i> · <i>q</i> che non supera <i>a</i>. Quindi <i>b</i> · <i>q</i> ≤ <i>a</i> &lt; <i>b</i> · <i>q</i> + <i>b</i>. <span class="perche">L'elenco comincia da 0, che non supera <i>a</i>, e cresce senza fine, quindi prima o poi supera <i>a</i>.</span></li><li value="3">Poniamo <i>r</i> = <i>a</i> − <i>b</i> · <i>q</i>. Allora <i>a</i> = <i>b</i> · <i>q</i> + <i>r</i> e 0 ≤ <i>r</i> &lt; <i>b</i>. <span class="perche">La differenza esiste perché <i>b</i> · <i>q</i> ≤ <i>a</i>; è minore di <i>b</i> perché <i>a</i> &lt; <i>b</i> · <i>q</i> + <i>b</i>.</span></li><li class="g8-frase"><span class="g8-fr">Il quoziente e il resto sono unici.</span></li><li value="4">Se <i>q</i> e <i>r</i> sono un quoziente e un resto, allora <i>b</i> · <i>q</i> ≤ <i>a</i> &lt; <i>b</i> · <i>q</i> + <i>b</i>, quindi <i>b</i> · <i>q</i> è proprio l'ultimo numero dell'elenco che non supera <i>a</i>. Il quoziente <i>q</i> è dunque uno solo. <span class="perche"><i>a</i> = <i>b</i> · <i>q</i> + <i>r</i>, con <i>r</i> ≥ 0 e <i>r</i> &lt; <i>b</i>.</span></li><li value="5" class="g8-fine">Anche il resto è uno solo, perché <i>r</i> = <i>a</i> − <i>b</i> · <i>q</i>. <span class="perche">Definizione di differenza.</span><span class="fine-dim">□</span></li></ol></div></div>

<h3>Due numeri speciali, lo 0 e l'1</h3>
<p>Per ogni numero naturale <i>a</i> valgono queste uguaglianze.</p>
<ul>
<li>Sommare 0 non cambia un numero, cioè <span class="mat"><i>a</i> + 0 = 0 + <i>a</i> = <i>a</i></span>. Lo 0 è l'<b>elemento neutro</b> dell'addizione.</li>
<li>Moltiplicare per 1 non cambia un numero, cioè <span class="mat"><i>a</i> · 1 = 1 · <i>a</i> = <i>a</i></span>. L'1 è l'<b>elemento neutro</b> della moltiplicazione.</li>
<li>Moltiplicare per 0 dà sempre 0, cioè <span class="mat"><i>a</i> · 0 = 0 · <i>a</i> = 0</span>. Lo 0 è l'<b>elemento assorbente</b> della moltiplicazione.</li>
</ul>
<div class="regola et-lunga"><b>Teorema · Legge di annullamento del prodotto</b>Il prodotto di due numeri naturali <i>a</i> e <i>b</i> è uguale a 0 se e solo se almeno uno dei due fattori è uguale a 0.</div>
<div class="approfondimento"><b>Un passo in più · Perché vale la legge di annullamento</b>
<div class="g8-dim"><ol class="passaggi g8-dl"><li class="g8-frase g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-fr">Se almeno uno dei fattori è 0, il prodotto è 0.</span></li><li value="1"><i>a</i> · 0 = 0 e 0 · <i>b</i> = 0. <span class="perche">Lo 0 è l'elemento assorbente della moltiplicazione.</span></li><li class="g8-frase"><span class="g8-fr">Se il prodotto è 0, almeno uno dei fattori è 0.</span></li><li value="2">Supponiamo che nessuno dei due fattori sia 0, cioè che <i>a</i> ≥ 1 e <i>b</i> ≥ 1. <span class="perche">Facciamo vedere che in questo caso il prodotto non può essere 0.</span></li><li value="3">Il prodotto <i>a</i> · <i>b</i> è la somma di <i>b</i> addendi uguali ad <i>a</i> (o è <i>a</i>, se <i>b</i> = 1), quindi è maggiore o uguale ad <i>a</i>, che è almeno 1. Perciò <i>a</i> · <i>b</i> ≠ 0. <span class="perche">Definizione di prodotto.</span></li><li value="4" class="g8-fine">Quindi, se il prodotto è 0, non può accadere che i due fattori siano tutti e due diversi da 0, cioè almeno uno dei due è 0.<span class="fine-dim">□</span></li></ol></div></div>

<h3>Le divisioni con lo zero</h3>
<table class="tab"><tr><th>Caso</th><th>Risultato</th><th>Perché</th></tr>
<tr><td>0 : 7</td><td>0</td><td>infatti 0 · 7 = 0</td></tr>
<tr><td>7 : 0</td><td><b>impossibile</b></td><td>nessun numero moltiplicato per 0 dà 7, perché il prodotto è sempre 0</td></tr>
<tr><td>0 : 0</td><td><b>indeterminata</b></td><td>ogni numero moltiplicato per 0 dà 0, quindi non c'è un'unica risposta</td></tr></table>
<p>In generale, se <i>a</i> ≠ 0 si ha 0 : <i>a</i> = 0, mentre <i>a</i> : 0 è impossibile. In ogni caso <b>non si può dividere per 0</b>.</p>

<div class="curiosita" data-img="calcolatrice" data-titolo="Perché la calcolatrice dice “Errore” se dividi per zero?">
<p>Prova a fare 7 : 0 su una calcolatrice e comparirà “Error” o “E”. Non è un difetto della macchina, è la matematica che non sa dare una risposta.</p>
<p>Pensa alla divisione come a una domanda, <i>“quante volte lo 0 sta nel 7?”</i>. Puoi aggiungere zeri all'infinito, ma non arriverai mai a 7. Oppure ragiona con la verifica. Il risultato di 7 : 0 dovrebbe essere un numero che, moltiplicato per 0, dà 7. Ma qualsiasi numero per 0 fa 0!</p>
<p>Nel 1997 una nave da guerra americana, la USS Yorktown, rimase ferma in mare per quasi tre ore perché un operatore aveva inserito per errore uno 0 in un campo del computer di bordo e il programma, tentando una divisione per zero, mandò in tilt l'intero sistema di propulsione.</p>
</div>
`},

  { n: 3, id: "p3", titolo: "Le proprietà delle operazioni", html: `
<p>Le operazioni hanno delle <b>proprietà</b>, cioè uguaglianze che sono vere qualunque siano i numeri naturali che si mettono al posto delle lettere. Conoscerle permette di calcolare più velocemente, anche a mente.</p>
<p>Le proprietà commutativa e associativa dell'addizione e della moltiplicazione e la proprietà distributiva della moltiplicazione rispetto all'addizione si ricavano dal modo in cui contiamo. Le <b>ammettiamo senza dimostrazione</b>, e le useremo per dimostrare tutte le altre.</p>

<h3>Proprietà commutativa</h3>
<div class="regola"><b>Proprietà commutativa</b>Per tutti i numeri naturali <i>a</i> e <i>b</i>, cambiando l'ordine degli addendi la somma non cambia, e cambiando l'ordine dei fattori il prodotto non cambia.
<p class="formula"><i>a</i> + <i>b</i> = <i>b</i> + <i>a</i> &emsp; <i>a</i> · <i>b</i> = <i>b</i> · <i>a</i></p></div>
<div class="attenzione"><b>Attenzione</b>La sottrazione e la divisione non sono commutative. Per esempio 9 − 4 = 5, mentre 4 − 9 in ℕ non esiste; 8 : 2 = 4, mentre 2 : 8 in ℕ non esiste.</div>

<h3>Proprietà associativa</h3>
<div class="regola"><b>Proprietà associativa</b>Per tutti i numeri naturali <i>a</i>, <i>b</i> e <i>c</i>, sommando (o moltiplicando) tre numeri il risultato non cambia se al posto di due termini vicini si mette il loro risultato.
<p class="formula">(<i>a</i> + <i>b</i>) + <i>c</i> = <i>a</i> + (<i>b</i> + <i>c</i>) &emsp; (<i>a</i> · <i>b</i>) · <i>c</i> = <i>a</i> · (<i>b</i> · <i>c</i>)</p></div>
<p>Per questo le somme e i prodotti di tre o più termini si possono scrivere senza parentesi, <i>a</i> + <i>b</i> + <i>c</i> e <i>a</i> · <i>b</i> · <i>c</i>. Usando insieme la commutativa e l'associativa si possono scambiare e raggruppare i termini come conviene.</p>
<div class="esempio"><b>Esempio</b> Calcoliamo a mente 37 + 26 + 4.
<ol class="passaggi">
<li>Si raggruppano gli ultimi due addendi. <span class="perche">Proprietà associativa. La somma 26 + 4 è un numero tondo.</span> &emsp; <span class="nw">37 + 26 + 4 = 37 + (26 + 4)</span></li>
<li>Si calcola. &emsp; <span class="nw">= 37 + 30 = 67</span></li>
</ol></div>
<div class="esempio"><b>Esempio</b> Calcoliamo a mente 4 · 13 · 25.
<ol class="passaggi">
<li>Si scambiano i primi due fattori. <span class="perche">Proprietà commutativa.</span> &emsp; <span class="nw">4 · 13 · 25 = 13 · 4 · 25</span></li>
<li>Si raggruppano gli ultimi due fattori. <span class="perche">Proprietà associativa.</span> &emsp; <span class="nw">= 13 · (4 · 25)</span></li>
<li>Si calcola. &emsp; <span class="nw">= 13 · 100 = 1300</span></li>
</ol></div>
<div class="attenzione"><b>Attenzione</b>L'associativa non vale per la sottrazione e per la divisione. Basta un esempio per vederlo.
<ul style="margin:4px 0 0">
<li>(20 − 8) − 2 = 12 − 2 = 10, mentre 20 − (8 − 2) = 20 − 6 = 14.</li>
<li>(48 : 4) : 2 = 12 : 2 = 6, mentre 48 : (4 : 2) = 48 : 2 = 24.</li>
</ul></div>

<h3>Proprietà dissociativa</h3>
<p>L'associativa raggruppa due termini e li sostituisce con il loro risultato. La dissociativa è la stessa proprietà usata al contrario, cioè “smonta” un termine in pezzi più comodi.</p>
<div class="regola"><b>Proprietà dissociativa</b>In una somma si può sostituire un addendo con due o più addendi che, sommati, lo danno. In un prodotto si può sostituire un fattore con due o più fattori che, moltiplicati, lo danno. Il risultato non cambia.
<p class="formula"><i>a</i> + <i>b</i> = <i>a</i> + <i>c</i> + <i>d</i> &emsp; se <i>b</i> = <i>c</i> + <i>d</i></p>
<p class="formula"><i>a</i> · <i>b</i> = <i>a</i> · <i>c</i> · <i>d</i> &emsp; se <i>b</i> = <i>c</i> · <i>d</i></p></div>
<div class="esempio"><b>Esempio</b> Calcoliamo a mente 47 + 26.
<ol class="passaggi">
<li>Si cerca quanto manca a 47 per arrivare a un numero tondo. <span class="perche">47 + 3 = 50.</span> &emsp; <span class="nw">26 = <span class="c1">3</span> + <span class="c2">23</span></span></li>
<li>Si sostituisce l'addendo 26 con la somma 3 + 23 (dissociativa). &emsp; <span class="nw">47 + 26 = 47 + <span class="c1">3</span> + <span class="c2">23</span></span></li>
<li>Si raggruppano i primi due addendi (associativa) e si calcola. &emsp; <span class="nw">= 50 + <span class="c2">23</span> = 73</span></li>
</ol></div>
<div class="esempio"><b>Esempio</b> Calcoliamo a mente 25 · 12.
<ol class="passaggi">
<li>Si sceglie un fattore di 12 che con 25 dà un numero tondo. <span class="perche">25 · 4 = 100.</span> &emsp; <span class="nw">12 = <span class="c1">4</span> · <span class="c2">3</span></span></li>
<li>Si sostituisce il fattore 12 con il prodotto 4 · 3 (dissociativa). &emsp; <span class="nw">25 · 12 = 25 · <span class="c1">4</span> · <span class="c2">3</span></span></li>
<li>Si raggruppano i primi due fattori (associativa) e si calcola. &emsp; <span class="nw">= 100 · <span class="c2">3</span> = 300</span></li>
</ol></div>
<div class="attenzione"><b>Attenzione</b>In una somma un addendo si smonta in una <b>somma</b>, in un prodotto un fattore si smonta in un <b>prodotto</b>. Scrivere 25 · 12 = 25 · 10 + 2 è sbagliato (dà 252, non 300). Se si vuole spezzare 12 in 10 + 2 serve la proprietà distributiva, che vediamo subito, 25 · (10 + 2) = 250 + 50 = 300.</div>

<h3>Proprietà distributiva</h3>
<figure class="fig-testo" data-img="pizza"><figcaption>Ogni pizza ha 6 fette, quindi 3 pizze e poi altre 2 danno (3 + 2) · 6 = 3 · 6 + 2 · 6 fette.</figcaption></figure><div class="regola"><b>Proprietà distributiva</b>Per tutti i numeri naturali <i>a</i>, <i>b</i> e <i>c</i>, il prodotto di un numero per una somma è uguale alla somma dei prodotti di quel numero per ciascun addendo.
<p class="formula"><i>a</i> · (<i>b</i> + <i>c</i>) = <i>a</i> · <i>b</i> + <i>a</i> · <i>c</i></p></div>
<p>L'animazione illustra la proprietà con le aree. L'area di un rettangolo di base <span class="mat"><i>b</i> + <i>c</i></span> e altezza <i>a</i> è uguale alla somma delle aree dei due rettangoli in cui è diviso.</p>
<div class="anim" data-anim="area" data-titolo="La proprietà distributiva vista con le aree"></div>
<p>Per la commutativa vale anche (<i>b</i> + <i>c</i>) · <i>a</i> = <i>b</i> · <i>a</i> + <i>c</i> · <i>a</i>. La proprietà si usa anche letta da destra a sinistra. Si dice allora che si <b>raccoglie</b> il fattore comune <i>a</i>.</p>
<div class="esempio"><b>Esempio</b> Calcoliamo a mente 12 · 14 + 12 · 6.
<ol class="passaggi">
<li>Nei due prodotti compare lo stesso fattore 12, che si raccoglie. <span class="perche">Proprietà distributiva letta da destra a sinistra.</span> &emsp; <span class="nw">12 · 14 + 12 · 6 = 12 · (14 + 6)</span></li>
<li>Si calcola. &emsp; <span class="nw">= 12 · 20 = 240</span></li>
</ol></div>
<p>La distributiva vale anche con la sottrazione.</p>
<div class="regola"><b>Teorema · Distributiva con la sottrazione</b>Se <i>a</i>, <i>b</i> e <i>c</i> sono numeri naturali e <i>b</i> ≥ <i>c</i>, allora
<p class="formula"><i>a</i> · (<i>b</i> − <i>c</i>) = <i>a</i> · <i>b</i> − <i>a</i> · <i>c</i></p></div>
<p>Anche la divisione è distributiva, ma solo quando la somma (o la differenza) è il <b>dividendo</b>.</p>
<div class="regola"><b>Teorema · La distributiva della divisione</b>Siano <i>a</i>, <i>b</i> e <i>c</i> numeri naturali, con <i>c</i> ≠ 0, tali che le divisioni <i>a</i> : <i>c</i> e <i>b</i> : <i>c</i> siano esatte. Allora
<p class="formula">(<i>a</i> + <i>b</i>) : <i>c</i> = <i>a</i> : <i>c</i> + <i>b</i> : <i>c</i></p>
e, se <i>a</i> ≥ <i>b</i>,
<p class="formula">(<i>a</i> − <i>b</i>) : <i>c</i> = <i>a</i> : <i>c</i> − <i>b</i> : <i>c</i></p></div>
<div class="esempio"><b>Esempio</b>(12 + 8) : 4 = 12 : 4 + 8 : 4 = 3 + 2 = 5</div>
<div class="attenzione"><b>Attenzione</b>Se la somma è il <b>divisore</b> la proprietà non vale. Per esempio 24 : (4 + 2) = 24 : 6 = 4, mentre 24 : 4 + 24 : 2 = 6 + 12 = 18. Per questo si dice che la divisione è distributiva solo <b>a destra</b>, cioè quando il divisore si trova a destra della parentesi.</div>
<div class="approfondimento"><b>Un passo in più · Le dimostrazioni della distributiva</b>
<p><b>Distributiva con la sottrazione</b></p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span><i>a</i> · (<i>b</i> − <i>c</i>) + <i>a</i> · <i>c</i> = <i>a</i> · [(<i>b</i> − <i>c</i>) + <i>c</i>] <span class="perche">Proprietà distributiva rispetto all'addizione, letta da destra a sinistra.</span></li><li value="2"><i>a</i> · [(<i>b</i> − <i>c</i>) + <i>c</i>] = <i>a</i> · <i>b</i> <span class="perche">Per definizione, <i>b</i> − <i>c</i> è il numero che sommato a <i>c</i> dà <i>b</i>.</span></li><li value="3" class="g8-fine">Quindi <i>a</i> · (<i>b</i> − <i>c</i>) è il numero che sommato ad <i>a</i> · <i>c</i> dà <i>a</i> · <i>b</i>, cioè è la differenza <i>a</i> · <i>b</i> − <i>a</i> · <i>c</i>. <span class="perche">Definizione di differenza.</span><span class="fine-dim">□</span></li></ol></div>
<p><b>Distributiva della divisione</b></p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Chiamiamo <i>h</i> e <i>k</i> i due quozienti, cioè <i>a</i> : <i>c</i> = <i>h</i> e <i>b</i> : <i>c</i> = <i>k</i>. Allora <i>a</i> = <i>c</i> · <i>h</i> e <i>b</i> = <i>c</i> · <i>k</i>. <span class="perche">Definizione di quoziente.</span></li><li value="2"><i>a</i> + <i>b</i> = <i>c</i> · <i>h</i> + <i>c</i> · <i>k</i> = <i>c</i> · (<i>h</i> + <i>k</i>) <span class="perche">Proprietà distributiva della moltiplicazione.</span></li><li value="3">Quindi (<i>a</i> + <i>b</i>) : <i>c</i> = <i>h</i> + <i>k</i> = <i>a</i> : <i>c</i> + <i>b</i> : <i>c</i>. <span class="perche">Definizione di quoziente, perché <i>h</i> + <i>k</i> moltiplicato per <i>c</i> dà <i>a</i> + <i>b</i>.</span></li><li value="4" class="g8-fine">Per la differenza si ragiona nello stesso modo, con <i>a</i> − <i>b</i> = <i>c</i> · (<i>h</i> − <i>k</i>). <span class="perche">Distributiva rispetto alla sottrazione.</span><span class="fine-dim">□</span></li></ol></div></div>

<h3>Proprietà invariantiva</h3>
<div class="regola"><b>Teorema · Invariantiva della sottrazione</b>Se si aggiunge uno stesso numero al minuendo e al sottraendo, o si toglie da tutti e due uno stesso numero (non maggiore del sottraendo), la differenza non cambia. Se <i>a</i> ≥ <i>b</i>, per ogni numero naturale <i>c</i> si ha
<p class="formula"><i>a</i> − <i>b</i> = (<i>a</i> + <i>c</i>) − (<i>b</i> + <i>c</i>)</p></div>
<div class="regola"><b>Teorema · Invariantiva della divisione</b>Se si moltiplicano il dividendo e il divisore per uno stesso numero diverso da 0, o si dividono tutti e due per un loro divisore comune, il quoziente non cambia. Se <i>b</i> ≠ 0, <i>c</i> ≠ 0 e la divisione <i>a</i> : <i>b</i> è esatta, si ha
<p class="formula"><i>a</i> : <i>b</i> = (<i>a</i> · <i>c</i>) : (<i>b</i> · <i>c</i>)</p></div>
<div class="esempio"><b>Esempio</b>83 − 28 = (83 + 2) − (28 + 2) = 85 − 30 = 55<br>
4200 : 600 = (4200 : 100) : (600 : 100) = 42 : 6 = 7</div>
<div class="approfondimento"><b>Un passo in più · Le dimostrazioni dell'invariantiva</b>
<p><b>Invariantiva della sottrazione</b></p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Chiamiamo <i>d</i> la differenza <i>a</i> − <i>b</i>. Allora <i>b</i> + <i>d</i> = <i>a</i>. <span class="perche">Definizione di differenza.</span></li><li value="2">(<i>b</i> + <i>c</i>) + <i>d</i> = (<i>b</i> + <i>d</i>) + <i>c</i> = <i>a</i> + <i>c</i> <span class="perche">Proprietà commutativa e associativa dell'addizione.</span></li><li value="3">Quindi <i>d</i> è anche la differenza (<i>a</i> + <i>c</i>) − (<i>b</i> + <i>c</i>). <span class="perche">Definizione di differenza.</span></li><li value="4" class="g8-fine">L'uguaglianza letta da destra a sinistra dice che anche togliendo <i>c</i> dai due termini la differenza non cambia.<span class="fine-dim">□</span></li></ol></div>
<p><b>Invariantiva della divisione</b></p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Chiamiamo <i>q</i> il quoziente <i>a</i> : <i>b</i>. Allora <i>b</i> · <i>q</i> = <i>a</i>. <span class="perche">Definizione di quoziente.</span></li><li value="2">(<i>b</i> · <i>c</i>) · <i>q</i> = (<i>b</i> · <i>q</i>) · <i>c</i> = <i>a</i> · <i>c</i> <span class="perche">Proprietà commutativa e associativa della moltiplicazione.</span></li><li value="3">Il divisore <i>b</i> · <i>c</i> è diverso da 0, quindi <i>q</i> è anche il quoziente (<i>a</i> · <i>c</i>) : (<i>b</i> · <i>c</i>). <span class="perche">Legge di annullamento del prodotto e definizione di quoziente.</span></li><li value="4" class="g8-fine">Se invece <i>c</i> è un divisore comune di <i>a</i> e di <i>b</i>, da <i>a</i> = <i>b</i> · <i>q</i> segue <i>a</i> : <i>c</i> = (<i>b</i> : <i>c</i>) · <i>q</i>, quindi <i>q</i> è anche il quoziente (<i>a</i> : <i>c</i>) : (<i>b</i> : <i>c</i>). <span class="perche">(<i>b</i> : <i>c</i>) · <i>q</i>, moltiplicato per <i>c</i>, dà <i>b</i> · <i>q</i>, cioè <i>a</i>; definizione di quoziente.</span><span class="fine-dim">□</span></li></ol></div></div>

<div class="curiosita" data-img="cronometro" data-titolo="Calcolo mentale da campioni">
<p>Chi fa i calcoli a mente velocissimo non ha una memoria speciale, usa le proprietà!</p>
<ul>
<li><b>99 · 7</b> → 99 = 100 − 1, quindi (100 − 1) · 7 = 700 − 7 = <b>693</b> (distributiva).</li>
<li><b>25 · 36</b> → 36 = 4 · 9, quindi 25 · 4 · 9 = 100 · 9 = <b>900</b> (dissociativa e associativa).</li>
<li><b>1000 − 637</b> → togli 1 a entrambi e ottieni 999 − 636 = <b>363</b>, senza nessun prestito (invariantiva).</li>
<li><b>15 · 14</b> → 15 · 14 = 15 · 2 · 7 = 30 · 7 = <b>210</b> (dissociativa e associativa).</li>
</ul>
<p>Si racconta che il giovane Carl Friedrich Gauss, a 9 anni, sommò in pochi secondi tutti i numeri da 1 a 100 accoppiandoli. Le coppie 1 + 100, 2 + 99, 3 + 98, … sono 50 e valgono 101 ciascuna, quindi 50 · 101 = 5050.</p>
</div>
`},

  { n: 4, id: "p4", titolo: "Le potenze e le loro proprietà", html: `
<p>Quando moltiplichiamo un numero per se stesso più volte, la scrittura diventa lunga, come in <span class="mat">2 · 2 · 2 · 2 · 2</span>. Per abbreviarla si usa una <b>potenza</b>.</p>
<p class="formula">2 · 2 · 2 · 2 · 2 = <span class="pot">2<sup>5</sup></span> = 32</p>
<div class="definizione"><b>Definizione</b>
Dati due numeri naturali <i>a</i> e <i>n</i>, con <i>n</i> ≥ 2, la <b>potenza</b> <span class="mat"><span class="pot"><i>a</i><sup><i>n</i></sup></span></span> è il prodotto di <i>n</i> fattori tutti uguali ad <i>a</i>. Il numero <i>a</i> si chiama <b>base</b>, il numero <i>n</i> <b>esponente</b>.</div>
<p>Si legge “<i>a</i> elevato alla <i>n</i>”. Alcune potenze hanno nomi speciali, <span class="mat"><span class="pot"><i>a</i><sup>2</sup></span></span> si legge “<i>a</i> al quadrato” e <span class="mat"><span class="pot"><i>a</i><sup>3</sup></span></span> si legge “<i>a</i> al cubo”.</p>
<div class="attenzione"><b>Attenzione</b><span class="pot">2<sup>5</sup></span> non è 2 · 5 = 10. L'esponente dice <b>quanti</b> sono i fattori uguali alla base, quindi <span class="pot">2<sup>5</sup></span> = 2 · 2 · 2 · 2 · 2 = 32.</div>

<h3>Esponente 1 ed esponente 0</h3>
<p>Un prodotto ha almeno due fattori, perciò la definizione vale solo per <span class="mat"><i>n</i> ≥ 2</span>. Per gli esponenti 1 e 0 serve una definizione a parte.</p>
<div class="definizione"><b>Definizione</b>
Per ogni numero naturale <i>a</i> si pone <span class="mat"><span class="pot"><i>a</i><sup>1</sup></span> = <i>a</i></span>. Per ogni numero naturale <i>a</i> <b>diverso da 0</b> si pone <span class="mat"><span class="pot"><i>a</i><sup>0</sup></span> = 1</span>. La scrittura <span class="pot">0<sup>0</sup></span> <b>non ha significato</b>.</div>
<p>La scelta di porre <span class="mat"><span class="pot"><i>a</i><sup>0</sup></span> = 1</span> non si dimostra, perché è una definizione, ma ha un buon motivo. Osserviamo le potenze di 2 quando l'esponente diminuisce di 1.</p>
<p class="formula"><span class="pot">2<sup>4</sup></span> = 16 &emsp; <span class="pot">2<sup>3</sup></span> = 8 &emsp; <span class="pot">2<sup>2</sup></span> = 4 &emsp; <span class="pot">2<sup>1</sup></span> = 2 &emsp; <span class="pot">2<sup>0</sup></span> = ?</p><p>A ogni passo il risultato si divide per la base 2. Per continuare con la stessa regolarità, dopo 2 deve venire 2 : 2 = 1. Vedremo fra poco che è anche l'unica scelta che va d'accordo con le proprietà delle potenze.</p>
<ul>
<li><span class="mat"><span class="pot">1<sup><i>n</i></sup></span> = 1</span> per ogni <i>n</i>, perché il prodotto di fattori uguali a 1 è 1 (e <span class="pot">1<sup>0</sup></span> = 1 per definizione).</li>
<li><span class="mat"><span class="pot">0<sup><i>n</i></sup></span> = 0</span> per ogni <span class="mat"><i>n</i> ≥ 1</span>, perché il prodotto di fattori uguali a 0 è 0.</li>
</ul>

<h3>Le potenze crescono in fretta</h3>
<p>Ogni volta che l'esponente aumenta di 1, il risultato viene moltiplicato per la base. Con la base 2 il risultato raddoppia a ogni passo, con la base 3 triplica. Nell'albero ogni ramo si divide in tanti rami quante sono le unità della base.</p>
<div class="anim" data-anim="albero" data-titolo="L'albero delle potenze"></div>

<div class="curiosita" data-img="scacchiera" data-titolo="La leggenda della scacchiera e del riso">
<p>Una leggenda indiana racconta che l'inventore degli scacchi, invitato dal re a scegliere una ricompensa, chiese solo del riso. Voleva <b>1 chicco</b> sulla prima casella della scacchiera, <b>2</b> sulla seconda, <b>4</b> sulla terza, e così via raddoppiando fino alla sessantaquattresima.</p>
<p>Il re rise per la richiesta così modesta. Ma sull'ultima casella ci sarebbero dovuti essere <span class="mat"><span class="pot">2<sup>63</sup></span></span> chicchi, cioè più di <b>9 miliardi di miliardi</b>. Tutto il riso prodotto oggi nel mondo in un anno non basterebbe nemmeno lontanamente. Per riempire la scacchiera servirebbero diverse centinaia di anni di raccolti mondiali.</p>
<p>Un esperimento simile puoi farlo con un foglio. Piegandolo a metà lo spessore raddoppia. Dopo 42 piegature (se fosse possibile farle!) lo spessore supererebbe la distanza tra la Terra e la Luna.</p>
</div>

<h3>Le proprietà delle potenze</h3>
<p>Le potenze con la stessa base, o con lo stesso esponente, si possono moltiplicare e dividere con cinque proprietà. Tutte si dimostrano con la definizione, “contando i fattori”. In questa parte <i>a</i> e <i>b</i> sono le basi, <i>m</i> e <i>n</i> gli esponenti, e sono tutti numeri naturali. Quando un esponente è 0 la sua base deve essere diversa da 0, perché <span class="pot">0<sup>0</sup></span> non ha significato.</p>

<h4>1. Prodotto di potenze con la stessa base</h4>
<div class="regola"><b>Teorema · Prodotto, stessa base</b>Il prodotto di due potenze con la stessa base è la potenza che ha la stessa base e per esponente la <b>somma</b> degli esponenti.
<p class="formula"><span class="pot"><i>a</i><sup><i>m</i></sup></span> · <span class="pot"><i>a</i><sup><i>n</i></sup></span> = <span class="pot"><i>a</i><sup><i>m</i> + <i>n</i></sup></span></p></div>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Se <i>m</i> e <i>n</i> sono diversi da 0, <span class="mat"><span class="pot"><i>a</i><sup><i>m</i></sup></span></span> è il prodotto di <i>m</i> fattori uguali ad <i>a</i> e <span class="mat"><span class="pot"><i>a</i><sup><i>n</i></sup></span></span> è il prodotto di <i>n</i> fattori uguali ad <i>a</i>. <span class="perche">Definizione di potenza (con esponente 1 il fattore è uno solo).</span></li><li value="2">Moltiplicandoli si ottiene un prodotto di <i>m</i> + <i>n</i> fattori uguali ad <i>a</i>, cioè <span class="mat"><span class="pot"><i>a</i><sup><i>m</i> + <i>n</i></sup></span></span>. <span class="perche">Proprietà associativa della moltiplicazione e definizione di potenza.</span></li><li value="3" class="g8-fine">Se uno dei due esponenti è 0, per esempio <i>n</i> = 0, si ha <span class="mat"><span class="pot"><i>a</i><sup><i>m</i></sup></span> · <span class="pot"><i>a</i><sup>0</sup></span> = <span class="pot"><i>a</i><sup><i>m</i></sup></span> · 1 = <span class="pot"><i>a</i><sup><i>m</i></sup></span> = <span class="pot"><i>a</i><sup><i>m</i> + 0</sup></span></span>. <span class="perche"><span class="mat"><span class="pot"><i>a</i><sup>0</sup></span> = 1</span> e l'1 è l'elemento neutro della moltiplicazione.</span><span class="fine-dim">□</span></li></ol></div>
<div class="esempio"><b>Esempio</b><span class="pot">2<sup>3</sup></span> · <span class="pot">2<sup>2</sup></span> = <span class="pot">2<sup>3 + 2</sup></span> = <span class="pot">2<sup>5</sup></span>, e infatti (2 · 2 · 2) · (2 · 2) ha 5 fattori uguali a 2.</div>
<div class="anim" data-anim="gettoni" data-titolo="Contiamo i fattori: prodotto di potenze con la stessa base"></div>

<h4>2. Quoziente di potenze con la stessa base</h4>
<div class="regola"><b>Teorema · Quoziente, stessa base</b>Se <i>a</i> ≠ 0 e <i>m</i> ≥ <i>n</i>, il quoziente di due potenze con la stessa base è la potenza che ha la stessa base e per esponente la <b>differenza</b> degli esponenti.
<p class="formula"><span class="pot"><i>a</i><sup><i>m</i></sup></span> : <span class="pot"><i>a</i><sup><i>n</i></sup></span> = <span class="pot"><i>a</i><sup><i>m</i> − <i>n</i></sup></span></p></div>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span><span class="mat"><span class="pot"><i>a</i><sup><i>n</i></sup></span></span> ≠ 0, quindi si può dividere per <span class="mat"><span class="pot"><i>a</i><sup><i>n</i></sup></span></span>. <span class="perche">La base <i>a</i> è diversa da 0, e un prodotto di fattori diversi da 0 è diverso da 0 (legge di annullamento del prodotto).</span></li><li value="2"><span class="mat"><span class="pot"><i>a</i><sup><i>m</i> − <i>n</i></sup></span> · <span class="pot"><i>a</i><sup><i>n</i></sup></span> = <span class="pot"><i>a</i><sup>(<i>m</i> − <i>n</i>) + <i>n</i></sup></span> = <span class="pot"><i>a</i><sup><i>m</i></sup></span></span> <span class="perche">Prodotto di potenze con la stessa base.</span></li><li value="3" class="g8-fine">Quindi <span class="mat"><span class="pot"><i>a</i><sup><i>m</i> − <i>n</i></sup></span></span> è il numero che, moltiplicato per <span class="mat"><span class="pot"><i>a</i><sup><i>n</i></sup></span></span>, dà <span class="mat"><span class="pot"><i>a</i><sup><i>m</i></sup></span></span>, cioè è il quoziente. <span class="perche">Definizione di quoziente.</span><span class="fine-dim">□</span></li></ol></div>
<div class="esempio"><b>Esempio</b><span class="pot">5<sup>6</sup></span> : <span class="pot">5<sup>4</sup></span> = <span class="pot">5<sup>6 − 4</sup></span> = <span class="pot">5<sup>2</sup></span> = 25</div>
<div class="regola osservazione"><b>Osservazione</b> Se <i>m</i> = <i>n</i> la proprietà diventa <span class="mat"><span class="pot"><i>a</i><sup><i>n</i></sup></span> : <span class="pot"><i>a</i><sup><i>n</i></sup></span> = <span class="pot"><i>a</i><sup>0</sup></span></span>. Ma un numero diverso da 0 diviso per se stesso dà 1. Quindi porre <span class="mat"><span class="pot"><i>a</i><sup>0</sup></span> = 1</span> è l'unica scelta che permette alla proprietà di valere anche in questo caso.</div>

<h4>3. Potenza di una potenza</h4>
<div class="regola"><b>Teorema · Potenza di una potenza</b>La potenza di una potenza è la potenza che ha la stessa base e per esponente il <b>prodotto</b> degli esponenti.
<p class="formula"><span class="pot">(<span class="pot"><i>a</i><sup><i>m</i></sup></span>)<sup><i>n</i></sup></span> = <span class="pot"><i>a</i><sup><i>m</i> · <i>n</i></sup></span></p></div>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Se <i>n</i> è diverso da 0, <span class="mat"><span class="pot">(<span class="pot"><i>a</i><sup><i>m</i></sup></span>)<sup><i>n</i></sup></span></span> è il prodotto di <i>n</i> fattori uguali ad <span class="mat"><span class="pot"><i>a</i><sup><i>m</i></sup></span></span>. <span class="perche">Definizione di potenza.</span></li><li value="2">Questo prodotto è la potenza di base <i>a</i> che ha per esponente la somma di <i>n</i> addendi uguali a <i>m</i>. <span class="perche">Prodotto di potenze con la stessa base.</span></li><li value="3" class="g8-fine">La somma di <i>n</i> addendi uguali a <i>m</i> è <i>m</i> · <i>n</i>, quindi il risultato è <span class="mat"><span class="pot"><i>a</i><sup><i>m</i> · <i>n</i></sup></span></span>. <span class="perche">Definizione di prodotto.</span><span class="fine-dim">□</span></li></ol></div>
<div class="esempio"><b>Esempio</b><span class="pot">(<span class="pot">3<sup>2</sup></span>)<sup>3</sup></span> = <span class="pot">3<sup>2</sup></span> · <span class="pot">3<sup>2</sup></span> · <span class="pot">3<sup>2</sup></span> = <span class="pot">3<sup>2 + 2 + 2</sup></span> = <span class="pot">3<sup>2 · 3</sup></span> = <span class="pot">3<sup>6</sup></span></div>

<h4>4. Prodotto di potenze con lo stesso esponente</h4>
<div class="regola"><b>Teorema · Prodotto, stesso esponente</b>Il prodotto di due potenze con lo stesso esponente è la potenza che ha per base il <b>prodotto delle basi</b> e lo stesso esponente.
<p class="formula"><span class="pot"><i>a</i><sup><i>n</i></sup></span> · <span class="pot"><i>b</i><sup><i>n</i></sup></span> = <span class="pot">(<i>a</i> · <i>b</i>)<sup><i>n</i></sup></span></p></div>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Se <i>n</i> è diverso da 0, nel prodotto <span class="mat"><span class="pot"><i>a</i><sup><i>n</i></sup></span> · <span class="pot"><i>b</i><sup><i>n</i></sup></span></span> ci sono <i>n</i> fattori uguali ad <i>a</i> e <i>n</i> fattori uguali a <i>b</i>. <span class="perche">Definizione di potenza.</span></li><li value="2">Cambiando l'ordine dei fattori si formano <i>n</i> coppie, ciascuna uguale ad <i>a</i> · <i>b</i>. <span class="perche">Proprietà commutativa e associativa della moltiplicazione.</span></li><li value="3" class="g8-fine">Il prodotto di <i>n</i> fattori uguali ad <i>a</i> · <i>b</i> è <span class="mat"><span class="pot">(<i>a</i> · <i>b</i>)<sup><i>n</i></sup></span></span>. <span class="perche">Definizione di potenza.</span><span class="fine-dim">□</span></li></ol></div>
<div class="esempio"><b>Esempio</b><span class="pot">2<sup>3</sup></span> · <span class="pot">5<sup>3</sup></span> = <span class="pot">(2 · 5)<sup>3</sup></span> = <span class="pot">10<sup>3</sup></span> = 1000</div>

<h4>5. Quoziente di potenze con lo stesso esponente</h4>
<div class="regola"><b>Teorema · Quoziente, stesso esponente</b>Se <i>b</i> ≠ 0 e la divisione <i>a</i> : <i>b</i> è esatta, il quoziente di due potenze con lo stesso esponente è la potenza che ha per base il <b>quoziente delle basi</b> e lo stesso esponente.
<p class="formula"><span class="pot"><i>a</i><sup><i>n</i></sup></span> : <span class="pot"><i>b</i><sup><i>n</i></sup></span> = <span class="pot">(<i>a</i> : <i>b</i>)<sup><i>n</i></sup></span></p></div>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Chiamiamo <i>q</i> il quoziente <i>a</i> : <i>b</i>. Allora <i>a</i> = <i>q</i> · <i>b</i>. <span class="perche">Definizione di quoziente.</span></li><li value="2"><span class="mat"><span class="pot"><i>q</i><sup><i>n</i></sup></span> · <span class="pot"><i>b</i><sup><i>n</i></sup></span> = <span class="pot">(<i>q</i> · <i>b</i>)<sup><i>n</i></sup></span> = <span class="pot"><i>a</i><sup><i>n</i></sup></span></span> <span class="perche">Prodotto di potenze con lo stesso esponente.</span></li><li value="3" class="g8-fine">Quindi <span class="mat"><span class="pot"><i>q</i><sup><i>n</i></sup></span></span>, cioè <span class="mat"><span class="pot">(<i>a</i> : <i>b</i>)<sup><i>n</i></sup></span></span>, è il quoziente <span class="mat"><span class="pot"><i>a</i><sup><i>n</i></sup></span> : <span class="pot"><i>b</i><sup><i>n</i></sup></span></span>. <span class="perche">Definizione di quoziente. Il divisore <span class="mat"><span class="pot"><i>b</i><sup><i>n</i></sup></span></span> è diverso da 0 perché <i>b</i> ≠ 0.</span><span class="fine-dim">□</span></li></ol></div>
<div class="esempio"><b>Esempio</b><span class="pot">12<sup>4</sup></span> : <span class="pot">4<sup>4</sup></span> = <span class="pot">(12 : 4)<sup>4</sup></span> = <span class="pot">3<sup>4</sup></span> = 81</div>

<div class="regola osservazione"><b>Osservazione</b> Nelle dimostrazioni della terza e della quarta proprietà l'esponente <i>n</i> è diverso da 0. Se <i>n</i> = 0 le due uguaglianze sono ancora vere, perché ogni potenza con esponente 0 e base diversa da 0 vale 1.
<p class="formula"><span class="pot">(<span class="pot"><i>a</i><sup><i>m</i></sup></span>)<sup>0</sup></span> = 1 = <span class="pot"><i>a</i><sup><i>m</i> · 0</sup></span> &emsp; <span class="pot"><i>a</i><sup>0</sup></span> · <span class="pot"><i>b</i><sup>0</sup></span> = 1 · 1 = 1 = <span class="pot">(<i>a</i> · <i>b</i>)<sup>0</sup></span></p></div>

<div class="attenzione"><b>Errori da evitare</b>
<ul style="margin:4px 0 0">
<li><span class="pot">2<sup>3</sup></span> · <span class="pot">3<sup>2</sup></span> <b>non</b> si può scrivere come un'unica potenza con queste proprietà, perché le basi sono diverse e anche gli esponenti sono diversi. Si calcola 8 · 9 = 72.</li>
<li>In generale <span class="pot">(<i>a</i> + <i>b</i>)<sup>2</sup></span> <b>non</b> è uguale a <span class="pot"><i>a</i><sup>2</sup></span> + <span class="pot"><i>b</i><sup>2</sup></span>. Per esempio <span class="pot">(2 + 3)<sup>2</sup></span> = <span class="pot">5<sup>2</sup></span> = 25, mentre <span class="pot">2<sup>2</sup></span> + <span class="pot">3<sup>2</sup></span> = 4 + 9 = 13. Le proprietà valgono per prodotti e quozienti, <b>non</b> per somme e differenze.</li>
<li><span class="pot">(<span class="pot">2<sup>3</sup></span>)<sup>2</sup></span> = <span class="pot">2<sup>6</sup></span>, mentre <span class="pot">2<sup>3</sup></span> · <span class="pot">2<sup>2</sup></span> = <span class="pot">2<sup>5</sup></span>. Non confondere la terza proprietà con la prima.</li>
</ul></div>
`},

  { n: 5, id: "p5", titolo: "Scrivere i numeri in base 10 e in base 2", html: `
<p>Per scrivere i numeri usiamo solo dieci simboli, le <b>cifre</b> 0, 1, 2, …, 9. Eppure con queste dieci cifre riusciamo a scrivere numeri grandi quanto vogliamo. Il segreto è la <b>posizione</b>. La stessa cifra ha un valore diverso a seconda del posto che occupa. In questo paragrafo vediamo come funziona il nostro sistema, che si basa sulle potenze di 10, e un sistema che si basa sulle potenze di 2, quello che usano i computer.</p>
<div class="attenzione"><b>Attenzione</b>Numero e cifra non sono la stessa cosa. Le cifre sono i simboli con cui si scrivono i numeri, come le lettere sono i simboli con cui si scrivono le parole. Per esempio 47 è un numero, scritto con le cifre 4 e 7; 5 è un numero scritto con una sola cifra.</div>

<h3>Il sistema decimale</h3>
<figure class="fig-testo" data-img="monete"><figcaption>Unità, decine, centinaia. Ogni posizione vale 10 volte la precedente.</figcaption></figure><p>Il nostro sistema di numerazione è <b>decimale</b> (si basa sul 10) e <b>posizionale</b>. Partendo da destra, la prima cifra conta le unità, la seconda le decine, la terza le centinaia, e così via. Ogni posizione vale 10 volte quella alla sua destra, quindi le posizioni corrispondono alle potenze di 10.</p>
<table class="tab"><tr><th>Posizione</th><th>migliaia</th><th>centinaia</th><th>decine</th><th>unità</th></tr>
<tr><td>Valore</td><td><span class="pot">10<sup>3</sup></span> = 1000</td><td><span class="pot">10<sup>2</sup></span> = 100</td><td><span class="pot">10<sup>1</sup></span> = 10</td><td><span class="pot">10<sup>0</sup></span> = 1</td></tr>
<tr><td>Cifre di 3507</td><td>3</td><td>5</td><td>0</td><td>7</td></tr></table>
<p>Ogni cifra si moltiplica per il valore della sua posizione e poi si sommano i risultati.</p>
<p class="formula">3507 = 3 · <span class="pot">10<sup>3</sup></span> + 5 · <span class="pot">10<sup>2</sup></span> + 0 · <span class="pot">10<sup>1</sup></span> + 7 · <span class="pot">10<sup>0</sup></span></p>
<p>La cifra 3 vale tremila perché occupa la posizione delle migliaia. Lo 0 è indispensabile, perché segna che le decine mancano. Senza lo 0, 3507 e 357 si scriverebbero allo stesso modo. In generale, un numero che ha <i>a</i> migliaia, <i>b</i> centinaia, <i>c</i> decine e <i>d</i> unità è uguale a <span class="mat"><i>a</i> · 1000 + <i>b</i> · 100 + <i>c</i> · 10 + <i>d</i></span>.</p>
<div class="definizione"><b>Definizione</b>
Un sistema di numerazione è <b>posizionale</b> se il valore di una cifra dipende dalla posizione che occupa nel numero. La <b>base</b> è il numero per cui si moltiplica il valore di una posizione per ottenere quello della posizione alla sua sinistra; è anche il numero di cifre diverse che il sistema usa.</div>

<h3>Il sistema binario</h3>
<p>Nulla ci obbliga a usare proprio il 10. Con la base 2 bastano due cifre, lo <b>0</b> e l'<b>1</b>, e ogni posizione vale il doppio di quella alla sua destra.</p>
<table class="tab"><tr><th>Posizione</th><th>5ª</th><th>4ª</th><th>3ª</th><th>2ª</th><th>1ª</th></tr>
<tr><td>Valore</td><td><span class="pot">2<sup>4</sup></span> = 16</td><td><span class="pot">2<sup>3</sup></span> = 8</td><td><span class="pot">2<sup>2</sup></span> = 4</td><td><span class="pot">2<sup>1</sup></span> = 2</td><td><span class="pot">2<sup>0</sup></span> = 1</td></tr></table>
<p>Per non confondere un numero scritto in base 2 con uno scritto in base 10, si scrive la base in piccolo, in basso a destra. Per esempio 1101<sub>2</sub> si legge “uno uno zero uno in base due”.</p>

<h3>Dalla base 2 alla base 10</h3>
<div class="regola"><b>Regola</b>Per trovare il valore di un numero scritto in base 2 si moltiplica ogni cifra per la potenza di 2 della sua posizione e si sommano i risultati. In pratica basta sommare i valori delle posizioni in cui c'è un 1.</div>
<div class="esempio"><b>Esempio</b> Quanto vale 1101<sub>2</sub> in base 10?
<ol class="passaggi">
<li>Si scrivono le cifre con il valore della loro posizione, partendo da destra. &emsp; <span class="nw">1101<sub>2</sub> = <span class="c1">1</span> · <span class="pot">2<sup>3</sup></span> + <span class="c2">1</span> · <span class="pot">2<sup>2</sup></span> + <span class="c3">0</span> · <span class="pot">2<sup>1</sup></span> + <span class="c4">1</span> · <span class="pot">2<sup>0</sup></span></span></li>
<li>Si calcolano le potenze di 2. &emsp; <span class="nw">= <span class="c1">1</span> · 8 + <span class="c2">1</span> · 4 + <span class="c3">0</span> · 2 + <span class="c4">1</span> · 1</span></li>
<li>Si fanno le moltiplicazioni e si somma. <span class="perche">La cifra 0 non porta niente, quindi si possono sommare solo i valori delle posizioni con l'1.</span> &emsp; <span class="nw">= 8 + 4 + 0 + 1 = 13</span></li>
</ol></div>

<h3>Dalla base 10 alla base 2</h3>
<p>Per fare il cammino inverso si usano le <b>divisioni successive per 2</b>. Il resto di ogni divisione è 0 oppure 1, e questi resti sono proprio le cifre del numero in base 2.</p>
<div class="regola"><b>Regola</b>Si divide il numero per 2 e si scrive il resto. Si divide per 2 il quoziente ottenuto e si scrive il nuovo resto, e così via fino ad arrivare a quoziente 0. Il numero in base 2 si ottiene leggendo i resti <b>dall'ultimo al primo</b>.</div>
<div class="esempio"><b>Esempio</b> Scriviamo 13 in base 2.
<table class="tab"><tr><th>Divisione</th><th>Quoziente</th><th>Resto</th></tr>
<tr><td>13 : 2</td><td>6</td><td><span class="c1">1</span></td></tr>
<tr><td>6 : 2</td><td>3</td><td><span class="c2">0</span></td></tr>
<tr><td>3 : 2</td><td>1</td><td><span class="c3">1</span></td></tr>
<tr><td>1 : 2</td><td>0</td><td><span class="c4">1</span></td></tr></table>
Leggendo i resti dal basso verso l'alto si ottiene 13 = <span class="c4">1</span><span class="c3">1</span><span class="c2">0</span><span class="c1">1</span><sub>2</sub>. Nell'esempio precedente abbiamo già visto che 1101<sub>2</sub> = 13.</div>
<p>Perché il procedimento funziona? Ogni divisione con resto si può scrivere come un'uguaglianza. Sostituendo ogni quoziente con l'uguaglianza della divisione successiva compaiono le potenze di 2, e i resti sono proprio le cifre che le moltiplicano. Vediamolo con il numero 13.</p>
<div class="esempio"><b>Esempio</b>
<ol class="passaggi">
<li>Si scrivono le divisioni come uguaglianze. &emsp; <span class="nw">13 = 6 · 2 + <span class="c1">1</span></span> &emsp; <span class="nw">6 = 3 · 2 + <span class="c2">0</span></span> &emsp; <span class="nw">3 = <span class="c4">1</span> · 2 + <span class="c3">1</span></span></li>
<li>Al posto di 6 si scrive 3 · 2 + 0. &emsp; <span class="nw">13 = (3 · 2 + <span class="c2">0</span>) · 2 + <span class="c1">1</span></span></li>
<li>Si applica la proprietà distributiva. &emsp; <span class="nw">13 = 3 · <span class="pot">2<sup>2</sup></span> + <span class="c2">0</span> · 2 + <span class="c1">1</span></span></li>
<li>Al posto di 3 si scrive 1 · 2 + 1 e si applica ancora la distributiva. &emsp; <span class="nw">13 = <span class="c4">1</span> · <span class="pot">2<sup>3</sup></span> + <span class="c3">1</span> · <span class="pot">2<sup>2</sup></span> + <span class="c2">0</span> · 2 + <span class="c1">1</span></span></li>
</ol>Il primo resto è la cifra delle unità, l'ultimo è la cifra della posizione più a sinistra.</div>
<div class="attenzione"><b>Attenzione</b>10<sub>2</sub> non è “dieci”, ma vale 1 · 2 + 0 · 1 = 2. Allo stesso modo 100<sub>2</sub> = 4 e 1000<sub>2</sub> = 8. In base 2, scrivere uno 0 a destra di un numero diverso da 0 lo <b>raddoppia</b>, come in base 10 scrivere uno 0 a destra lo moltiplica per 10.</div>

<div class="curiosita" data-img="chip" data-titolo="Perché 1 kilobyte non è 1000 byte?">
<p>I computer lavorano con circuiti che hanno solo due stati, acceso e spento, ed è per questo che “pensano” in base 2. Ogni informazione è una sequenza di 0 e 1, i <b>bit</b>, e un gruppo di 8 bit (<span class="pot">2<sup>3</sup></span>) forma un <b>byte</b>.</p>
<p>La potenza di 2 più vicina a 1000 è <b><span class="pot">2<sup>10</sup></span> = 1024</b>. Per decenni i programmatori hanno chiamato “kilobyte” 1024 byte, “megabyte” 1024 · 1024 = <span class="pot">2<sup>20</sup></span> byte, e così via. Oggi per questi multipli si usano nomi diversi (kibibyte, mebibyte), ma molti programmi continuano a contare in potenze di 2. Ecco perché una chiavetta da “64 GB” sul computer risulta un po' più piccola di quanto ti aspetti!</p>
<p>Con un byte si possono scrivere <span class="pot">2<sup>8</sup></span> = 256 numeri diversi, da 00000000<sub>2</sub> = 0 a 11111111<sub>2</sub> = 255. Per questo i livelli di colore di un'immagine digitale vanno spesso da 0 a 255.</p>
</div>
`},

  { n: 6, id: "p6", titolo: "Le espressioni", html: `
<p>Un'<b>espressione</b> è una scrittura formata da numeri, segni di operazione ed eventuali parentesi, ad esempio <span class="mat">20 − 3 · 4 + <span class="pot">2<sup>3</sup></span></span>. Il numero che si ottiene eseguendo tutte le operazioni si chiama <b>valore</b> dell'espressione. Perché tutti ottengano lo stesso valore, si è stabilito di eseguire le operazioni in un ordine preciso.</p>
<div class="regola"><b>Regola · Ordine delle operazioni</b>
<ol>
<li>si calcolano le <b>potenze</b>;</li>
<li>si eseguono <b>moltiplicazioni e divisioni</b>, nell'ordine in cui compaiono da sinistra a destra;</li>
<li>si eseguono <b>addizioni e sottrazioni</b>, nell'ordine in cui compaiono da sinistra a destra.</li>
</ol></div>
<div class="esempio"><b>Esempio</b> Calcoliamo 20 − 3 · 4 + <span class="pot">2<sup>3</sup></span>.
<ol class="passaggi">
<li>Prima la potenza. &emsp; <span class="nw">20 − 3 · 4 + <span class="pot">2<sup>3</sup></span> = 20 − 3 · 4 + 8</span></li>
<li>Poi la moltiplicazione. &emsp; <span class="nw">= 20 − 12 + 8</span></li>
<li>Infine la sottrazione e l'addizione, da sinistra a destra. &emsp; <span class="nw">= 8 + 8 = 16</span></li>
</ol></div>
<div class="attenzione"><b>Attenzione</b>“Da sinistra a destra” conta davvero. Per esempio 24 : 4 · 2 = 6 · 2 = 12, e non 24 : 8 = 3.</div>

<h3>Le parentesi</h3>
<p>Le parentesi servono a cambiare l'ordine, perché le operazioni scritte dentro le parentesi si eseguono <b>prima</b> delle altre. Quando ci sono più livelli si usano le parentesi <b>tonde</b> ( ), poi le <b>quadre</b> [ ] e infine le <b>graffe</b> { }, e si procede dall'interno verso l'esterno. Dentro ogni parentesi vale l'ordine delle operazioni visto sopra.</p>
<div class="anim" data-anim="espressione" data-titolo="Un'espressione risolta passo dopo passo"></div>

<h3>Le espressioni con le lettere</h3>
<p>In un'espressione possiamo usare delle lettere al posto dei numeri, come in <span class="mat">2<i>a</i> + <i>b</i></span>. Un'espressione di questo tipo si chiama <b>espressione letterale</b>, e le lettere si chiamano <b>variabili</b>, perché al loro posto si possono mettere numeri diversi. Il valore dell'espressione dipende dai numeri che sostituiamo alle lettere.</p>
<p>Il segno di moltiplicazione tra un numero e una lettera, o tra due lettere, di solito non si scrive. La scrittura 2<i>a</i> significa <span class="mat">2 · <i>a</i></span>.</p>
<div class="esempio"><b>Esempio</b> Calcoliamo il valore di 2<i>a</i> + <i>b</i> per <i>a</i> = 5 e <i>b</i> = 3.
<ol class="passaggi">
<li>Si sostituisce 5 al posto di <i>a</i> e 3 al posto di <i>b</i>. <span class="perche">Fra due numeri il segno · va scritto, altrimenti si leggerebbe 25.</span> &emsp; <span class="nw">2 · 5 + 3</span></li>
<li>Si calcola. &emsp; <span class="nw">= 10 + 3 = 13</span></li>
</ol></div>
<p>Le lettere servono anche a <b>tradurre le frasi</b> in simboli, come nella tabella.</p>
<table class="tab"><tr><th>A parole</th><th>Con i simboli</th></tr>
<tr><td>il doppio di <i>a</i></td><td>2<i>a</i></td></tr>
<tr><td>la metà di <i>a</i></td><td><i>a</i> : 2</td></tr>
<tr><td>il successivo di <i>n</i></td><td><i>n</i> + 1</td></tr>
<tr><td>la somma dei quadrati di <i>a</i> e <i>b</i></td><td><span class="pot"><i>a</i><sup>2</sup></span> + <span class="pot"><i>b</i><sup>2</sup></span></td></tr>
<tr><td>il quadrato della somma di <i>a</i> e <i>b</i></td><td><span class="pot">(<i>a</i> + <i>b</i>)<sup>2</sup></span></td></tr></table>
<p>Le ultime due righe si somigliano, ma indicano espressioni diverse.</p>
<div class="esempio"><b>Esempio</b>Per <i>a</i> = 3 e <i>b</i> = 4 la somma dei quadrati è <span class="pot">3<sup>2</sup></span> + <span class="pot">4<sup>2</sup></span> = 9 + 16 = 25.<br>
Per <i>a</i> = 3 e <i>b</i> = 4 il quadrato della somma è <span class="pot">(3 + 4)<sup>2</sup></span> = <span class="pot">7<sup>2</sup></span> = 49.</div>

<div class="curiosita" data-img="telefono" data-titolo="Il problema che ha diviso Internet">
<p>Qualche anno fa sui social è diventata virale questa espressione, <b>6 : 2(1 + 2)</b>. Metà delle persone rispondeva 9, l'altra metà 1. E perfino le calcolatrici non erano d'accordo tra loro!</p>
<p>Seguendo le regole che usiamo in queste dispense si calcola prima la parentesi (3), poi divisione e moltiplicazione da sinistra a destra, cioè prima 6 : 2 = 3 e poi 3 · 3 = <b>9</b>. Chi risponde 1 considera invece la moltiplicazione “nascosta” 2(1 + 2) come un blocco unico, da calcolare prima.</p>
<p>La morale? Le regole servono proprio a evitare ambiguità. Chi scrive bene un'espressione usa le parentesi per non lasciare dubbi, scrivendo (6 : 2) · (1 + 2) oppure 6 : [2 · (1 + 2)].</p>
</div>
`},

  { n: 7, id: "p7", titolo: "Multipli e divisori", html: `
<div class="definizione"><b>Definizione</b>
Dati due numeri naturali <i>a</i> e <i>b</i>, si dice che <i>a</i> è <b>multiplo</b> di <i>b</i> se esiste un numero naturale <i>k</i> tale che <span class="mat"><i>a</i> = <i>b</i> · <i>k</i></span>. Se inoltre <i>b</i> ≠ 0, si dice anche che <i>b</i> è un <b>divisore</b> di <i>a</i>, o che <i>a</i> è <b>divisibile</b> per <i>b</i>.</div>
<p>In altre parole, <i>a</i> è divisibile per <i>b</i> se e solo se la divisione di <i>a</i> per <i>b</i> ha resto 0.</p>
<div class="esempio"><b>Esempio</b>35 = 7 · 5, quindi 35 è multiplo di 7 e di 5, e i numeri 7 e 5 sono divisori di 35.<br>
35 non è multiplo di 6, perché 35 = 6 · 5 + 5, cioè la divisione per 6 ha resto 5.</div>
<ul>
<li>Ogni numero naturale <i>a</i> è multiplo di 1 e di se stesso, perché <i>a</i> = 1 · <i>a</i> e <i>a</i> = <i>a</i> · 1.</li>
<li>Lo 0 è multiplo di ogni numero <i>b</i>, perché 0 = <i>b</i> · 0. L'unico multiplo di 0 è 0.</li>
<li>I multipli di un numero <b>diverso da 0</b> sono <b>infiniti</b>. I multipli di 6, per esempio, sono 0, 6, 12, 18, 24, …</li>
<li>I divisori di un numero <b>diverso da 0</b> sono in numero <b>finito</b>, perché nessun divisore supera il numero. Infatti, se <i>a</i> = <i>b</i> · <i>k</i> e <i>a</i> ≠ 0, allora <i>k</i> ≥ 1 e quindi <i>a</i> ≥ <i>b</i>. I divisori di 12, per esempio, sono 1, 2, 3, 4, 6, 12.</li>
</ul>
<p>Il teorema che segue è semplice ma molto utile. Permette di dimostrare i criteri di divisibilità e altre proprietà dei numeri primi.</p>
<div class="regola"><b>Teorema · Multipli, somme e differenze</b>Siano <i>a</i>, <i>b</i> e <i>c</i> numeri naturali.
<ol>
<li>Se <i>a</i> e <i>b</i> sono multipli di <i>c</i>, anche <i>a</i> + <i>b</i> è multiplo di <i>c</i> e, se <i>a</i> ≥ <i>b</i>, anche <i>a</i> − <i>b</i> è multiplo di <i>c</i>.</li>
<li>Se <i>a</i> è multiplo di <i>b</i> e <i>b</i> è multiplo di <i>c</i>, allora <i>a</i> è multiplo di <i>c</i>.</li>
</ol></div>
<div class="esempio"><b>Esempio</b>63 e 28 sono multipli di 7, quindi anche 63 + 28 = 91 e 63 − 28 = 35 sono multipli di 7.<br>
60 è multiplo di 12 e 12 è multiplo di 4, quindi 60 è multiplo di 4.</div>
<div class="approfondimento"><b>Un passo in più · Perché somme e differenze di multipli sono multipli</b>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Se <i>a</i> e <i>b</i> sono multipli di <i>c</i>, esistono due numeri naturali <i>h</i> e <i>k</i> tali che <i>a</i> = <i>c</i> · <i>h</i> e <i>b</i> = <i>c</i> · <i>k</i>. <span class="perche">Definizione di multiplo.</span></li><li value="2"><i>a</i> + <i>b</i> = <i>c</i> · (<i>h</i> + <i>k</i>) e, se <i>a</i> ≥ <i>b</i>, <i>a</i> − <i>b</i> = <i>c</i> · (<i>h</i> − <i>k</i>). Quindi <i>a</i> + <i>b</i> e <i>a</i> − <i>b</i> sono multipli di <i>c</i>. <span class="perche">Proprietà distributiva.</span></li><li value="3" class="g8-fine">Se <i>a</i> = <i>b</i> · <i>h</i> e <i>b</i> = <i>c</i> · <i>k</i>, allora <i>a</i> = (<i>c</i> · <i>k</i>) · <i>h</i> = <i>c</i> · (<i>k</i> · <i>h</i>), quindi <i>a</i> è multiplo di <i>c</i>. <span class="perche">Proprietà associativa.</span><span class="fine-dim">□</span></li></ol></div></div>

<h3>I criteri di divisibilità</h3>
<p>Per sapere se un numero è divisibile per un altro, a volte basta guardare le sue cifre. Per ogni riga della tabella, il numero è divisibile <b>se e solo se</b> vale la condizione indicata.</p>
<table class="tab"><tr><th>Divisibile per</th><th>se e solo se…</th><th>Esempio</th></tr>
<tr><td>2</td><td>l'ultima cifra è pari</td><td>1 358</td></tr>
<tr><td>3</td><td>la somma delle cifre è divisibile per 3</td><td>741 (7 + 4 + 1 = 12)</td></tr>
<tr><td>4</td><td>le ultime due cifre formano un multiplo di 4 (oppure sono 00)</td><td>2 316 (16)</td></tr>
<tr><td>5</td><td>l'ultima cifra è 0 o 5</td><td>4 085</td></tr>
<tr><td>9</td><td>la somma delle cifre è divisibile per 9</td><td>5 382 (5 + 3 + 8 + 2 = 18)</td></tr>
<tr><td>10, 100, …</td><td>termina con almeno uno, due, … zeri</td><td>7 300 (divisibile per 10 e per 100)</td></tr>
<tr><td>11</td><td>la differenza tra la somma delle cifre di posto dispari e quella delle cifre di posto pari (contando da destra) è 0 o un multiplo di 11</td><td>2 486 (6 + 4 = 10, 8 + 2 = 10, 10 − 10 = 0)</td></tr>
<tr><td>25</td><td>le ultime due cifre sono 00, 25, 50 o 75</td><td>3 175</td></tr></table>
<p>Perché questi criteri funzionano? Il motivo è nella scrittura in base 10.</p>
<div class="regola"><b>Teorema · Criteri per 2, 5, 10, 4, 25 e 100</b>Un numero naturale è divisibile per 2, per 5 o per 10 se e solo se lo è il numero formato dalla sua <b>ultima cifra</b>. È divisibile per 4, per 25 o per 100 se e solo se lo è il numero formato dalle sue <b>ultime due cifre</b>.</div>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Sia <i>u</i> l'ultima cifra del numero <i>n</i> e sia <i>h</i> il numero delle sue decine. Allora <i>n</i> = 10 · <i>h</i> + <i>u</i>. <span class="perche">Scrittura in base 10. Per esempio 4085 = 10 · 408 + 5.</span></li><li value="2">10 · <i>h</i> è multiplo di 10, quindi anche di 2 e di 5. <span class="perche">10 è multiplo di 2 e di 5, e un multiplo di un multiplo è un multiplo.</span></li><li value="3">Se <i>u</i> è divisibile per 2 (o per 5, o per 10), lo è anche <i>n</i>, perché <i>n</i> = 10 · <i>h</i> + <i>u</i>. Viceversa, se <i>n</i> è divisibile per 2 (o per 5, o per 10), lo è anche <i>u</i>, perché <i>u</i> = <i>n</i> − 10 · <i>h</i>. <span class="perche">Somma e differenza di multipli.</span></li><li value="4" class="g8-fine">Per 4, 25 e 100 si ragiona nello stesso modo, scrivendo <i>n</i> = 100 · <i>h</i> + <i>u</i>, dove <i>u</i> è il numero formato dalle ultime due cifre e <i>h</i> è il numero delle centinaia. <span class="perche">100 = 4 · 25, quindi 100 · <i>h</i> è multiplo di 4, di 25 e di 100.</span><span class="fine-dim">□</span></li></ol></div>
<p>Le cifre divisibili per 2 sono 0, 2, 4, 6, 8, quelle divisibili per 5 sono 0 e 5, l'unica divisibile per 10 è 0. In questo modo si ritrovano le righe della tabella.</p>
<div class="regola"><b>Teorema · Criteri per 3 e per 9</b>Un numero naturale è divisibile per 3 (o per 9) se e solo se la <b>somma delle sue cifre</b> è divisibile per 3 (o per 9).</div>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Consideriamo un numero <i>n</i> di quattro cifre, con <i>a</i> migliaia, <i>b</i> centinaia, <i>c</i> decine e <i>d</i> unità. Allora <i>n</i> = 1000 · <i>a</i> + 100 · <i>b</i> + 10 · <i>c</i> + <i>d</i>. <span class="perche">Scrittura in base 10.</span></li><li value="2">1000 = 999 + 1, &ensp;100 = 99 + 1, &ensp;10 = 9 + 1. Quindi <i>n</i> = (999 · <i>a</i> + 99 · <i>b</i> + 9 · <i>c</i>) + (<i>a</i> + <i>b</i> + <i>c</i> + <i>d</i>). <span class="perche">Proprietà distributiva, commutativa e associativa.</span></li><li value="3">Il numero 999 · <i>a</i> + 99 · <i>b</i> + 9 · <i>c</i> è multiplo di 9, quindi anche di 3. <span class="perche">999 = 9 · 111 e 99 = 9 · 11; una somma di multipli di 9 è un multiplo di 9.</span></li><li value="4">Il numero <i>n</i> è quindi la somma di un multiplo di 9 e della somma delle sue cifre. Perciò <i>n</i> è divisibile per 9 (o per 3) se e solo se lo è la somma delle cifre. <span class="perche">Somma e differenza di multipli, come nella dimostrazione precedente.</span></li><li value="5" class="g8-fine">Con un numero diverso di cifre il ragionamento è lo stesso. <span class="perche">10, 100, 1000, 10 000, … sono tutti uguali a 1 più un numero scritto solo con cifre 9, che è multiplo di 9.</span><span class="fine-dim">□</span></li></ol></div>
<div class="esempio"><b>Esempio</b> Scriviamo i passaggi della dimostrazione per il numero 741.
<ol class="passaggi">
<li>Si scrive il numero in base 10. &emsp; <span class="nw">741 = 7 · 100 + 4 · 10 + 1</span></li>
<li>Si separano i multipli di 9 dalla somma delle cifre. <span class="perche">100 = 99 + 1 e 10 = 9 + 1.</span> &emsp; <span class="nw">= (7 · 99 + 4 · 9) + (7 + 4 + 1)</span></li>
<li>Si calcola la somma delle cifre. &emsp; <span class="nw">7 + 4 + 1 = 12</span></li>
</ol>12 è divisibile per 3 ma non per 9, quindi 741 è divisibile per 3 ma non per 9.</div>
<div class="regola osservazione"><b>Osservazione</b> Il criterio per 11 si dimostra in modo simile, perché 10 = 11 − 1, 100 = 99 + 1, 1000 = 1001 − 1, …, e i numeri 11, 99, 1001, … sono tutti multipli di 11. Lo ammettiamo senza svolgere tutti i passaggi.</div>

<h3>Numeri primi e numeri composti</h3>
<figure class="fig-testo" data-img="piastrelle"><figcaption>24 piastrelle disposte in un rettangolo di 6 per 4, quindi 6 e 4 sono divisori di 24.</figcaption></figure><div class="definizione"><b>Definizione</b>
Un numero naturale maggiore di 1 è <b>primo</b> se i suoi unici divisori sono 1 e se stesso. Un numero maggiore di 1 che non è primo si dice <b>composto</b>.</div>
<p>I primi numeri primi sono 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, … I numeri 0 e 1 non sono né primi né composti, perché la definizione riguarda solo i numeri maggiori di 1. Il numero <b>2 è l'unico primo pari</b>, perché ogni altro numero pari maggiore di 0 ha, oltre a 1 e a se stesso, anche il divisore 2.</p>
<p>Ecco un modo per “vedere” i divisori. Prendi <i>n</i> piastrelle quadrate uguali e prova a disporle in modo da formare un rettangolo pieno. Se le file sono <i>b</i> e in ogni fila ci sono <i>k</i> piastrelle, allora <i>n</i> = <i>b</i> · <i>k</i>, quindi <i>b</i> e <i>k</i> sono divisori di <i>n</i>. Se <i>n</i> è un numero primo, le piastrelle si possono disporre <b>solo in una fila</b>.</p>
<div class="anim" data-anim="rettangoli" data-titolo="Piastrelle e rettangoli: trova i divisori"></div>

<div class="regola"><b>Teorema · Il più piccolo divisore</b>Sia <i>n</i> un numero naturale maggiore di 1 e sia <i>p</i> il suo <b>più piccolo divisore maggiore di 1</b>. Allora <i>p</i> è un numero primo. Se inoltre <i>n</i> è composto, <span class="mat"><span class="pot"><i>p</i><sup>2</sup></span> ≤ <i>n</i></span>.</div>
<div class="regola"><b>Regola · Riconoscere un numero primo</b>Per stabilire se un numero <i>n</i> maggiore di 1 è primo, si controlla se è divisibile per i numeri primi 2, 3, 5, 7, 11, …, fermandosi al più grande primo <i>p</i> per cui <span class="mat"><span class="pot"><i>p</i><sup>2</sup></span> ≤ <i>n</i></span>. Se <i>n</i> non è divisibile per nessuno di questi primi, allora <i>n</i> è primo.</div>
<div class="esempio"><b>Esempio</b> Il numero 97 è primo?
<ol class="passaggi">
<li>Si cercano i primi da provare. <span class="perche">Bastano 2, 3, 5 e 7.</span> &emsp; <span class="nw"><span class="pot">7<sup>2</sup></span> = 49 ≤ 97, &ensp;<span class="pot">11<sup>2</sup></span> = 121 &gt; 97</span></li>
<li>97 non è divisibile per 2, né per 5, né per 3. <span class="perche">L'ultima cifra è 7; la somma delle cifre è 9 + 7 = 16, che non è divisibile per 3.</span></li>
<li>97 non è divisibile per 7. &emsp; <span class="nw">97 = 7 · 13 + 6</span></li>
</ol>Quindi 97 è un numero primo.</div>
<div class="approfondimento"><b>Un passo in più · Perché il più piccolo divisore è primo</b>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Il divisore <i>p</i> esiste. <span class="perche"><i>n</i> ha almeno un divisore maggiore di 1, che è <i>n</i> stesso, e i suoi divisori sono in numero finito.</span></li><li value="2">Se <i>p</i> avesse un divisore <i>d</i> maggiore di 1 e minore di <i>p</i>, anche <i>d</i> sarebbe un divisore di <i>n</i>. <span class="perche"><i>n</i> è multiplo di <i>p</i> e <i>p</i> è multiplo di <i>d</i>, quindi <i>n</i> è multiplo di <i>d</i>.</span></li><li value="3">Questo è impossibile, perché <i>p</i> è il più piccolo divisore di <i>n</i> maggiore di 1. Quindi gli unici divisori di <i>p</i> sono 1 e <i>p</i>, cioè <i>p</i> è primo. <span class="perche">Definizione di numero primo.</span></li><li value="4">Se <i>n</i> è composto, scriviamo <i>n</i> = <i>p</i> · <i>k</i>. Allora <i>k</i> è maggiore di 1, quindi <i>k</i> ≥ <i>p</i>. <span class="perche">Se <i>k</i> fosse 1 si avrebbe <i>n</i> = <i>p</i>, che è primo. Il numero <i>k</i> è un divisore di <i>n</i> maggiore di 1, e <i>p</i> è il più piccolo.</span></li><li value="5" class="g8-fine">Quindi <span class="mat"><i>n</i> = <i>p</i> · <i>k</i> ≥ <i>p</i> · <i>p</i> = <span class="pot"><i>p</i><sup>2</sup></span></span>. <span class="perche">Nel prodotto si è sostituito <i>k</i> con un numero minore o uguale.</span><span class="fine-dim">□</span></li></ol></div></div>

<h3>Il crivello di Eratostene</h3>
<p>Il matematico greco Eratostene (III secolo a.C.) inventò un metodo per trovare tutti i numeri primi fino a un certo numero. Si scrivono i numeri a partire da 2. Il primo numero dell'elenco, 2, è primo; si cancellano tutti i suoi multipli maggiori di 2. Il primo numero rimasto dopo 2 è 3, che è primo; si cancellano tutti i suoi multipli maggiori di 3, e così via. I numeri che alla fine non sono cancellati sono i numeri primi. Per arrivare fino a 100 basta usare 2, 3, 5 e 7. Infatti, per il teorema precedente, ogni numero composto <i>n</i> ≤ 100 ha un divisore primo <i>p</i> con <span class="mat"><span class="pot"><i>p</i><sup>2</sup></span> ≤ 100</span>, cioè <i>p</i> ≤ 10, quindi viene cancellato.</p>
<div class="anim" data-anim="crivello" data-titolo="Il crivello di Eratostene fino a 100"></div>

<h3>I numeri primi sono infiniti</h3>
<p>Andando avanti nell'elenco dei numeri naturali, i numeri primi diventano sempre più rari. Eppure non finiscono mai.</p>
<div class="regola"><b>Teorema · Infinità dei numeri primi</b>I numeri primi sono infiniti, cioè nessun elenco finito può contenerli tutti.</div>
<div class="approfondimento"><b>Un passo in più · Perché i numeri primi sono infiniti</b>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Consideriamo un elenco finito qualsiasi di numeri primi, chiamiamo <i>P</i> il loro prodotto e poniamo <i>N</i> = <i>P</i> + 1. <span class="perche">Facciamo vedere che esiste un numero primo che non è nell'elenco.</span></li><li value="2"><i>N</i> è maggiore di 1, quindi ha un divisore primo <i>p</i>. <span class="perche">Teorema sul più piccolo divisore.</span></li><li value="3">Se <i>p</i> fosse nell'elenco, sarebbe un divisore anche di <i>P</i>. <span class="perche"><i>P</i> è il prodotto dei numeri dell'elenco, quindi è multiplo di ciascuno di loro.</span></li><li value="4">Allora <i>p</i> sarebbe un divisore di <i>N</i> − <i>P</i> = 1, e questo è impossibile. <span class="perche">La differenza di due multipli di <i>p</i> è un multiplo di <i>p</i>, ma l'unico divisore di 1 è 1, che non è primo.</span></li><li value="5" class="g8-fine">Quindi <i>p</i> è un numero primo che non è nell'elenco. Nessun elenco finito, perciò, contiene tutti i numeri primi. <span class="perche">Il ragionamento vale per qualsiasi elenco finito.</span><span class="fine-dim">□</span></li></ol></div></div>

<div class="curiosita" data-img="pergamena" data-titolo="I numeri primi finiscono mai?">
<p>No, e lo sapeva già Euclide, circa 2300 anni fa. La dimostrazione del riquadro «Un passo in più» riprende l'idea che si trova nei suoi <i>Elementi</i>.</p>
<p>Proviamola con qualche elenco. Con 2, 3 e 5 si ha 2 · 3 · 5 + 1 = 31, che è un numero primo e non era nell'elenco. Attenzione, però, il numero che si ottiene non è sempre primo. Con 2, 3, 5, 7, 11 e 13 si ha 2 · 3 · 5 · 7 · 11 · 13 + 1 = 30 031 = 59 · 509. Il numero 30 031 è composto, ma i suoi divisori primi 59 e 509 non erano nell'elenco, proprio come dice la dimostrazione.</p>
<p>Il più grande numero primo trovato fino al 2024 ha più di 41 milioni di cifre. Per il teorema di Euclide sappiamo che ne esistono di ancora più grandi.</p>
</div>
`},

  { n: 8, id: "p8", titolo: "Il massimo comune divisore e il minimo comune multiplo", html: `
<h3>La scomposizione in fattori primi</h3>
<p><b>Scomporre in fattori primi</b> un numero maggiore di 1 significa scriverlo come prodotto di numeri primi. Se il numero è già primo, la sua scomposizione è formata da un solo fattore, il numero stesso.</p>
<div class="regola"><b>Teorema fondamentale dell'aritmetica</b>Ogni numero naturale maggiore di 1 si può scrivere come prodotto di fattori primi, e in un solo modo (a parte l'ordine dei fattori).</div>
<p>Grazie a questo teorema i numeri primi si possono considerare i “mattoni” con cui si costruiscono, moltiplicando, tutti i numeri maggiori di 1.</p>
<p>In pratica, per scomporre un numero lo si divide per il suo più piccolo divisore primo, poi si ripete con il quoziente, finché si arriva a 1. A sinistra della riga si scrivono i quozienti, a destra i divisori primi.</p>
<div class="esempio"><b>Esempio</b>
<table style="font-family:var(--titoli);font-size:1.1rem;margin:6px 0;border-collapse:collapse">
<tr><td style="text-align:right;padding:0 10px;border-right:2px solid #333">180</td><td style="padding:0 10px">2</td></tr>
<tr><td style="text-align:right;padding:0 10px;border-right:2px solid #333">90</td><td style="padding:0 10px">2</td></tr>
<tr><td style="text-align:right;padding:0 10px;border-right:2px solid #333">45</td><td style="padding:0 10px">3</td></tr>
<tr><td style="text-align:right;padding:0 10px;border-right:2px solid #333">15</td><td style="padding:0 10px">3</td></tr>
<tr><td style="text-align:right;padding:0 10px;border-right:2px solid #333">5</td><td style="padding:0 10px">5</td></tr>
<tr><td style="text-align:right;padding:0 10px;border-right:2px solid #333">1</td><td></td></tr></table>
quindi 180 = 2 · 2 · 3 · 3 · 5 = <span class="pot">2<sup>2</sup></span> · <span class="pot">3<sup>2</sup></span> · 5</div>
<div class="approfondimento"><b>Un passo in più · Perché la scomposizione esiste sempre</b>
<div class="g8-dim"><ol class="passaggi g8-dl"><li class="g8-frase g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-fr">La scomposizione esiste.</span></li><li value="1">Sia <i>n</i> un numero maggiore di 1. Se <i>n</i> è primo non c'è niente da fare. Se <i>n</i> è composto, <i>n</i> = <i>p</i> · <i>k</i>, dove <i>p</i> è primo e <i>k</i> è maggiore di 1 e minore di <i>n</i>. <span class="perche">Teorema sul più piccolo divisore (paragrafo 7).</span></li><li value="2">Si ripete il ragionamento con <i>k</i>. Se <i>k</i> è primo si è finito, altrimenti si scrive <i>k</i> come prodotto di un primo e di un numero più piccolo, e così via.</li><li value="3" class="g8-fine">Il procedimento finisce sempre, e alla fine <i>n</i> è scritto come prodotto di numeri primi. <span class="perche">I quozienti sono numeri naturali sempre più piccoli e maggiori di 1, quindi non possono continuare a diminuire all'infinito.</span><span class="fine-dim">□</span></li></ol></div>
<p>La dimostrazione che la scomposizione è <b>unica</b> è più difficile, e la omettiamo.</p></div>
<p>La scomposizione permette anche di <b>contare</b> i divisori di un numero senza elencarli.</p>
<div class="regola"><b>Regola · Contare i divisori</b>Per trovare <b>quanti divisori</b> ha un numero, si scompone il numero in fattori primi, si aggiunge 1 a ogni esponente e si moltiplicano i risultati.</div>
<div class="esempio"><b>Esempio</b> Quanti divisori ha 180?
<ol class="passaggi">
<li>Si scompone il numero. &emsp; <span class="nw">180 = <span class="pot">2<sup>2</sup></span> · <span class="pot">3<sup>2</sup></span> · <span class="pot">5<sup>1</sup></span></span></li>
<li>Un divisore di 180 può contenere il fattore 2 con esponente 0, 1 o 2. <span class="perche">L'esponente 0 vuol dire che il fattore 2 non c'è.</span> &emsp; <span class="nw">2 + 1 = 3 scelte</span></li>
<li>Allo stesso modo si sceglie l'esponente di 3, che può essere 0, 1 o 2, e quello di 5, che può essere 0 o 1. &emsp; <span class="nw">2 + 1 = 3 scelte &emsp; 1 + 1 = 2 scelte</span></li>
<li>Per ognuna delle 3 scelte dell'esponente di 2 ci sono 3 scelte per quello di 3, e per ognuna di queste ci sono 2 scelte per quello di 5. <span class="perche">Scelte diverse danno divisori diversi, perché la scomposizione è unica. Se tutti gli esponenti sono 0 si ottiene il divisore 1.</span> &emsp; <span class="nw">3 · 3 · 2 = 18</span></li>
</ol>Quindi 180 ha 18 divisori.</div>
<div class="approfondimento"><b>Un passo in più · I divisori di un numero scomposto</b>
<p><b>Teorema.</b> Siano <i>n</i> e <i>d</i> due numeri maggiori di 1. Il numero <i>d</i> è un divisore di <i>n</i> se e solo se ogni fattore primo di <i>d</i> è anche un fattore primo di <i>n</i>, e compare nella scomposizione di <i>d</i> con un esponente minore o uguale a quello che ha nella scomposizione di <i>n</i>.</p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Se <i>d</i> è un divisore di <i>n</i>, allora <i>n</i> = <i>d</i> · <i>k</i>. Mettendo insieme i fattori primi di <i>d</i> e quelli di <i>k</i> si ottiene la scomposizione di <i>n</i>, quindi tutti i fattori primi di <i>d</i> compaiono in quella di <i>n</i>, almeno altrettante volte. <span class="perche">La scomposizione di <i>n</i> è una sola (teorema fondamentale dell'aritmetica).</span></li><li value="2" class="g8-fine">Viceversa, se i fattori primi di <i>d</i> compaiono tutti nella scomposizione di <i>n</i>, almeno altrettante volte, chiamiamo <i>k</i> il prodotto dei fattori primi di <i>n</i> che restano (oppure 1, se non ne resta nessuno). Allora <i>n</i> = <i>d</i> · <i>k</i>, quindi <i>d</i> è un divisore di <i>n</i>. <span class="perche">Proprietà commutativa e associativa della moltiplicazione.</span><span class="fine-dim">□</span></li></ol></div></div>

<h3>Il massimo comune divisore (MCD)</h3>
<div class="definizione"><b>Definizione</b>
Il <b>massimo comune divisore</b> di due o più numeri naturali diversi da 0 è il più grande fra i loro divisori comuni. Si indica con MCD(<i>a</i>; <i>b</i>).</div>
<p>Il massimo comune divisore esiste sempre, perché 1 è un divisore di tutti i numeri e i divisori comuni sono in numero finito.</p>
<div class="regola"><b>Teorema · Calcolo del MCD</b>Il MCD di due o più numeri maggiori di 1, scomposti in fattori primi, è il prodotto dei soli fattori primi <b>comuni</b>, ciascuno preso una sola volta con l'esponente <b>minore</b>. Se non ci sono fattori primi comuni, il MCD è 1.</div>
<div class="esempio"><b>Esempio</b> Calcoliamo MCD(60; 90).
<ol class="passaggi">
<li>Si scompongono i numeri. &emsp; <span class="nw">60 = <span class="pot">2<sup>2</sup></span> · 3 · 5 &emsp; 90 = 2 · <span class="pot">3<sup>2</sup></span> · 5</span></li>
<li>I fattori comuni sono 2, 3 e 5. Per ognuno si sceglie l'esponente minore. &emsp; <span class="nw"><span class="pot">2<sup>1</sup></span>, &ensp;<span class="pot">3<sup>1</sup></span>, &ensp;<span class="pot">5<sup>1</sup></span></span></li>
<li>Si moltiplicano. &emsp; <span class="nw">MCD(60; 90) = 2 · 3 · 5 = 30</span></li>
</ol></div>
<div class="definizione"><b>Definizione</b>
Due numeri naturali diversi da 0 si dicono <b>primi fra loro</b> se il loro MCD è 1, cioè se il loro unico divisore comune è 1.</div>
<div class="esempio"><b>Esempio</b>8 = <span class="pot">2<sup>3</sup></span> e 15 = 3 · 5 non hanno fattori primi comuni, quindi MCD(8; 15) = 1. I numeri 8 e 15 sono primi fra loro, anche se nessuno dei due è un numero primo.</div>
<p>Il MCD risponde a domande come questa. <i>Qual è la piastrella quadrata più grande con cui posso ricoprire esattamente un pavimento rettangolare?</i></p>
<div class="anim" data-anim="piastrelle" data-titolo="La piastrella più grande: il MCD"></div>

<h3>Il minimo comune multiplo (mcm)</h3>
<p>Il mcm risponde a domande come questa. <i>Due eventi si ripetono ogni certo numero di giorni; quando capiteranno di nuovo insieme?</i></p>
<figure class="fig-testo" data-img="ingranaggi"><figcaption>Due ruote dentate da 12 e 18 denti tornano nella posizione iniziale dopo mcm(12; 18) = 36 denti.</figcaption></figure><div class="definizione"><b>Definizione</b>
Il <b>minimo comune multiplo</b> di due o più numeri naturali diversi da 0 è il più piccolo fra i loro multipli comuni diversi da 0. Si indica con mcm(<i>a</i>; <i>b</i>).</div>
<p>Il minimo comune multiplo esiste sempre, perché almeno un multiplo comune diverso da 0 c'è, ed è il prodotto dei numeri dati.</p>
<div class="regola"><b>Teorema · Calcolo del mcm</b>Il mcm di due o più numeri maggiori di 1, scomposti in fattori primi, è il prodotto di tutti i fattori primi, <b>comuni e non comuni</b>, ciascuno preso una sola volta con l'esponente <b>maggiore</b>.</div>
<div class="esempio"><b>Esempio</b> Calcoliamo mcm(60; 90).
<ol class="passaggi">
<li>Si scompongono i numeri. &emsp; <span class="nw">60 = <span class="pot">2<sup>2</sup></span> · 3 · 5 &emsp; 90 = 2 · <span class="pot">3<sup>2</sup></span> · 5</span></li>
<li>I fattori primi che compaiono sono 2, 3 e 5. Per ognuno si sceglie l'esponente maggiore. &emsp; <span class="nw"><span class="pot">2<sup>2</sup></span>, &ensp;<span class="pot">3<sup>2</sup></span>, &ensp;<span class="pot">5<sup>1</sup></span></span></li>
<li>Si moltiplicano. &emsp; <span class="nw">mcm(60; 90) = <span class="pot">2<sup>2</sup></span> · <span class="pot">3<sup>2</sup></span> · 5 = 180</span></li>
</ol></div>
<div class="regola"><b>Teorema · Il prodotto di MCD e mcm</b>Per tutti i numeri naturali <i>a</i> e <i>b</i> diversi da 0 si ha
<p class="formula">MCD(<i>a</i>; <i>b</i>) · mcm(<i>a</i>; <i>b</i>) = <i>a</i> · <i>b</i></p></div>
<div class="esempio"><b>Esempio</b>MCD(60; 90) · mcm(60; 90) = 30 · 180 = 5400 e 60 · 90 = 5400.</div>
<p>Il teorema vale per due numeri. Con tre o più numeri, in generale, non vale.</p>
<div class="approfondimento"><b>Un passo in più · Perché MCD e mcm si calcolano così</b>
<p><b>Calcolo del MCD</b></p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Un divisore comune può contenere solo fattori primi comuni a tutti i numeri, ciascuno con un esponente che non supera nessuno degli esponenti con cui compare nei numeri dati, cioè non supera il <b>minore</b>. <span class="perche">Teorema sui divisori di un numero scomposto.</span></li><li value="2" class="g8-fine">Il più grande divisore comune si ottiene prendendo tutti i fattori primi comuni, ciascuno con l'esponente più grande possibile, cioè proprio con il minore degli esponenti. <span class="perche">Aggiungendo un fattore primo il prodotto aumenta.</span><span class="fine-dim">□</span></li></ol></div>
<p><b>Calcolo del mcm</b></p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Un multiplo comune diverso da 0 deve contenere tutti i fattori primi di ciascuno dei numeri, ognuno con un esponente che non è minore di nessuno degli esponenti con cui compare nei numeri dati, cioè non è minore del <b>maggiore</b>. <span class="perche">Ciascuno dei numeri dati è un divisore del multiplo comune; teorema sui divisori di un numero scomposto.</span></li><li value="2" class="g8-fine">Il più piccolo multiplo comune si ottiene prendendo solo questi fattori primi, ciascuno con l'esponente più piccolo possibile, cioè proprio con il maggiore degli esponenti. <span class="perche">Un fattore in più farebbe aumentare il prodotto.</span><span class="fine-dim">□</span></li></ol></div>
<p><b>Il prodotto di MCD e mcm</b></p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Consideriamo un fattore primo <i>p</i> che compare in <i>a</i> con esponente <i>h</i> e in <i>b</i> con esponente <i>k</i>. Se <i>p</i> non compare in uno dei due numeri, il suo esponente in quel numero è 0. <span class="perche">I due numeri sono maggiori di 1. Se uno dei due è 1, il MCD è 1 e il mcm è l'altro numero, quindi l'uguaglianza è vera.</span></li><li value="2">Nel MCD il fattore <i>p</i> ha per esponente il minore fra <i>h</i> e <i>k</i>, nel mcm il maggiore. Nel prodotto MCD · mcm il suo esponente è quindi <i>h</i> + <i>k</i>. <span class="perche">La somma del minore e del maggiore di due numeri è la somma dei due numeri; prodotto di potenze con la stessa base.</span></li><li value="3" class="g8-fine">Anche in <i>a</i> · <i>b</i> il fattore <i>p</i> ha esponente <i>h</i> + <i>k</i>. I due prodotti hanno gli stessi fattori primi con gli stessi esponenti, quindi sono uguali. <span class="perche">Il ragionamento vale per ogni fattore primo.</span><span class="fine-dim">□</span></li></ol></div></div>
<div class="regola osservazione"><b>MCD o mcm? Come riconoscerli nei problemi</b>
<ul><li>Si usa il <b>MCD</b> quando bisogna <b>dividere</b> più quantità in parti uguali, le più grandi possibili, senza avanzi (per esempio tagliare due nastri da 60 cm e 90 cm in pezzi uguali e più lunghi possibile, cioè da 30 cm).</li>
<li>Si usa il <b>mcm</b> quando si cerca <b>quando</b> due o più fatti che si ripetono capiteranno di nuovo insieme (per esempio due autobus che partono ogni 60 e ogni 90 minuti ripartono insieme dopo 180 minuti).</li></ul>
Il MCD non supera mai il più piccolo dei numeri, il mcm non è mai minore del più grande.</div>

<div class="curiosita" data-img="cicala" data-titolo="Le cicale che contano con i numeri primi">
<p>In Nord America vivono delle cicale (del genere <i>Magicicada</i>) che passano quasi tutta la vita sottoterra e poi escono tutte insieme, a milioni, ogni <b>13</b> o ogni <b>17</b> anni. Due numeri primi. È un caso?</p>
<p>Secondo alcuni biologi no. Supponiamo che un predatore abbia un ciclo di 4 anni. Una cicala con ciclo di 12 anni lo incontrerebbe a ogni uscita (mcm(12; 4) = 12). Una cicala con ciclo di 13 anni lo incontra solo ogni mcm(13; 4) = 52 anni! Con un ciclo primo, le coincidenze con i predatori diventano rarissime.</p>
<p>Prova tu con l'animazione qui sotto. Scegli i due cicli e osserva ogni quanto si incontrano.</p>
<div class="anim" data-anim="cicale" data-titolo="Cicale e predatori: ogni quanto si incontrano?"></div>
</div>

<div class="curiosita" data-img="lucchetto" data-titolo="I numeri primi che proteggono i tuoi messaggi">
<p>Moltiplicare due numeri primi è facile, anche se sono enormi. L'operazione inversa, cioè dato il prodotto ritrovare i due fattori, è invece difficilissima. Con numeri di centinaia di cifre, anche i computer più potenti di oggi impiegherebbero un tempo enorme.</p>
<p>Su questa asimmetria si basa la crittografia <b>RSA</b>, inventata nel 1977, che ancora oggi protegge pagamenti online, messaggi e siti web. Quando vedi il lucchetto accanto all'indirizzo di un sito, i dati viaggiano protetti da codici in cui i numeri primi hanno un ruolo fondamentale.</p>
</div>
`}
  ]
  /* gli esercizi sono nel file esercizi-cap1.js */
};
