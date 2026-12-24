/* =====================================================================
   CAPITOLO 2 – I NUMERI INTERI &emsp; (testi originali)
   Stessa struttura del capitolo 1: storia (apertura), paragrafi, sintesi (chiusura).
   ===================================================================== */
LIBRO.capitoli.cap2 = {
  id: "cap2", anno: 1, numero: 2,
  titolo: "I numeri interi",
  sottotitolo: "Sopra e sotto lo zero, con debiti e crediti, temperature, quote e anni con il segno.",
  pdf: "pdf/capitolo-2-numeri-interi.pdf",

  /* --------------------- STORIA DELLA MATEMATICA (apertura) --------------------- */
  storia: `
<p>Perché studiare i numeri interi, cioè anche i numeri «minori di niente»? Perché servono molto più spesso di quanto pensi. D'inverno il termometro scende sotto lo zero, l'ascensore porta al piano −1 del garage, il saldo di un conto può andare «in rosso», una classifica conta la differenza fra i gol fatti e quelli subiti, il Mar Morto si trova sotto il livello del mare. In tutti questi casi c'è un livello di riferimento, lo zero, e bisogna dire quanto si sta sopra o sotto. Con i soli numeri naturali, poi, una sottrazione come 3 − 5 non si può fare. Con i numeri interi si può fare sempre.</p>
<p>I primi a usare i numeri negativi furono i calcolatori cinesi. Nei <i>Nove capitoli sull'arte matematica</i> ci sono le regole per sommare e sottrarre quantità positive e negative, e il commentatore Liu Hui le rappresentava con bacchette di due colori, rosse per le positive e nere per le negative. In India, nel 628, l'astronomo Brahmagupta parlava di «beni» e di «debiti» e scriveva già la regola del prodotto dei segni in questa forma, «il prodotto di due debiti è un bene».</p>
<p>In Europa, invece, quei numeri misero a disagio anche i più grandi matematici. Nel Cinquecento Gerolamo Cardano accettava le soluzioni negative delle equazioni ma le chiamava «numeri finti», e un secolo dopo Cartesio le chiamava ancora «radici false». Intanto i mercanti li usavano tranquillamente per registrare i debiti. Nel 1770 Eulero scrisse un libro di algebra per principianti in cui spiegava proprio con i debiti perché «meno per meno fa più». Se all'inizio i numeri negativi ti sembrano strani, sei in ottima compagnia. Alla fine di questo capitolo ti sembreranno naturali come lo sono sembrati, dopo secoli, a tutti.</p>
<p class="storia-capitolo"><b>In questo capitolo</b> costruiamo l'insieme dei numeri interi aggiungendo ai naturali i numeri negativi. Impareremo a rappresentarli su una retta e a confrontarli, a eseguire con loro le operazioni e le potenze e a calcolare espressioni, e scopriremo che in ℤ la sottrazione è sempre possibile, come serviva ai mercanti che dovevano registrare un debito. Infine studieremo le leggi di monotonia, cioè che cosa succede a uguaglianze e disuguaglianze quando si somma o si moltiplica per uno stesso numero.</p>
`,

  /* ------------------------- TEORIA IN SINTESI (chiusura) ------------------------- */
  sintesi: `
<div class="sint-blocco"><h3><span>1</span>I numeri con il segno</h3>
<p class="formula">ℤ = {…, −3, −2, −1, 0, +1, +2, +3, …}</p>
<ul class="sint-lista">
<li><span class="mat">ℤ<sup>+</sup></span><span class="nota">interi <b>positivi</b></span></li>
<li><span class="mat">ℤ<sup>−</sup></span><span class="nota">interi <b>negativi</b></span></li>
<li><span class="mat">ℤ<span class="pot"><sub>0</sub><sup>+</sup></span></span><span class="nota">interi <b>non negativi</b> (positivi e zero), che corrispondono a ℕ</span></li>
</ul>
<p>Due interi sono <b>opposti</b> se hanno segno diverso e lo stesso valore assoluto, come +7 e −7 (l'opposto di 0 è 0). L'opposto di <i>a</i> si indica con −<i>a</i>. Due interi diversi da 0 sono <b>concordi</b> se hanno lo stesso segno, <b>discordi</b> se hanno segno diverso.</p>
<p><b>Valore assoluto</b>. <span class="mat">|<i>a</i>| = <i>a</i></span> se <span class="mat"><i>a</i> ≥ 0</span> e <span class="mat">|<i>a</i>| = −<i>a</i></span> se <span class="mat"><i>a</i> &lt; 0</span>. Per esempio |−9| = 9 e |+4| = 4.</p>
<p><b>Confronto</b>. Sulla retta orientata è maggiore il numero più a destra.</p>
<ul class="sint-lista">
<li><span class="mat">+8 &gt; +3</span><span class="nota">fra due positivi è maggiore quello con valore assoluto maggiore</span></li>
<li><span class="mat">−3 &gt; −8</span><span class="nota">fra due negativi è maggiore quello con valore assoluto <b>minore</b></span></li>
<li><span class="mat">−8 &lt; 0 &lt; +3</span><span class="nota">lo 0 è maggiore di ogni negativo e minore di ogni positivo</span></li>
</ul>
<p>ℤ è ordinato, discreto e infinito; ogni intero <span class="mat"><i>x</i></span> ha il precedente <span class="mat"><i>x</i> − 1</span> e il successivo <span class="mat"><i>x</i> + 1</span>.</p>
</div>

<div class="sint-blocco"><h3><span>2</span>L'addizione e la sottrazione</h3>
<table class="tab"><tr><th>Addendi</th><th>Valore assoluto della somma</th><th>Segno della somma</th><th>Esempio</th></tr>
<tr><td>concordi</td><td>somma dei valori assoluti</td><td>quello comune</td><td>(−6) + (−5) = −11</td></tr>
<tr><td>discordi</td><td>differenza dei valori assoluti (maggiore meno minore)</td><td>quello dell'addendo con valore assoluto maggiore</td><td>(−9) + (+4) = −5</td></tr></table>
<p>La somma di due numeri opposti è 0.</p>
<p class="formula"><i>a</i> − <i>b</i> = <i>a</i> + (−<i>b</i>) &emsp; −(<i>a</i> + <i>b</i>) = −<i>a</i> − <i>b</i></p>
<p>La differenza è la somma del minuendo con l'opposto del sottraendo, per esempio (+3) − (−7) = +3 + 7 = +10. In ℤ la sottrazione è sempre possibile. Addizione e sottrazione diventano un'unica operazione, l'<b>addizione algebrica</b>.</p>
<p><b>Confronto</b>. <span class="mat"><i>a</i> &lt; <i>b</i></span> se e solo se <i>b</i> − <i>a</i> è positivo.</p>
<p><b>Parentesi</b>. Con il segno + davanti si eliminano lasciando i segni invariati; con il segno − davanti si eliminano cambiando tutti i segni interni.</p>
</div>

<div class="sint-blocco"><h3><span>3</span>La moltiplicazione e la divisione</h3>
<table class="tab-segni"><tr><th class="angolo">·&ensp;:</th><th>+</th><th>−</th></tr><tr><th>+</th><td>+</td><td>−</td></tr><tr><th>−</th><td>−</td><td>+</td></tr></table>
<p><b>Regola del prodotto dei segni</b>. Il prodotto (o il quoziente, quando esiste) di due interi diversi da 0 ha per valore assoluto il prodotto (o il quoziente) dei valori assoluti, segno + se i numeri sono concordi, segno − se sono discordi. Con più fattori diversi da 0 il prodotto è negativo se i fattori negativi sono in numero dispari, positivo se sono in numero pari.</p>
<div class="esempio"><b>Esempio</b>(−4) · (−6) = +24<br>
(+30) : (−5) = −6<br>
(−1)(−2)(−3) = −6</div>
<p>La divisione <span class="mat"><i>a</i> : <i>b</i></span> esiste in ℤ se e solo se <span class="mat"><i>b</i> ≠ 0</span> e <span class="mat">|<i>a</i>|</span> è multiplo di <span class="mat">|<i>b</i>|</span>. ℤ è un <b>ampliamento</b> di ℕ in cui valgono tutte le proprietà delle operazioni già note (principio di permanenza).</p>
</div>

<div class="sint-blocco"><h3><span>4</span>Le potenze in ℤ e le loro proprietà</h3>
<p>Il valore assoluto di <span class="mat"><span class="pot"><i>a</i><sup><i>n</i></sup></span></span> è la potenza del valore assoluto della base. Il segno è <b>negativo solo se la base è negativa e l'esponente è dispari</b>.</p>
<ul class="sint-lista">
<li><span class="mat"><span class="pot">(−2)<sup>4</sup></span> = +16</span><span class="nota">base negativa, esponente pari</span></li>
<li><span class="mat"><span class="pot">(−2)<sup>3</sup></span> = −8</span><span class="nota">base negativa, esponente dispari</span></li>
<li><span class="mat">−<span class="pot">2<sup>4</sup></span> = −16</span><span class="nota">la potenza si calcola prima del segno</span></li>
<li><span class="mat"><span class="pot"><i>a</i><sup>0</sup></span> = 1</span><span class="nota">con <i>a</i> ≠ 0; <span class="pot">0<sup>0</sup></span> non ha significato</span></li>
</ul>
<p>Valgono, con le stesse condizioni, le cinque proprietà delle potenze di ℕ, cioè <span class="mat"><span class="pot"><i>a</i><sup><i>m</i></sup></span> · <span class="pot"><i>a</i><sup><i>n</i></sup></span> = <span class="pot"><i>a</i><sup><i>m</i>+<i>n</i></sup></span></span>, <span class="mat"><span class="pot"><i>a</i><sup><i>m</i></sup></span> : <span class="pot"><i>a</i><sup><i>n</i></sup></span> = <span class="pot"><i>a</i><sup><i>m</i>−<i>n</i></sup></span></span>, <span class="mat"><span class="pot">(<span class="pot"><i>a</i><sup><i>m</i></sup></span>)<sup><i>n</i></sup></span> = <span class="pot"><i>a</i><sup><i>m</i>·<i>n</i></sup></span></span>, <span class="mat"><span class="pot"><i>a</i><sup><i>n</i></sup></span> · <span class="pot"><i>b</i><sup><i>n</i></sup></span> = <span class="pot">(<i>a</i> · <i>b</i>)<sup><i>n</i></sup></span></span>, <span class="mat"><span class="pot"><i>a</i><sup><i>n</i></sup></span> : <span class="pot"><i>b</i><sup><i>n</i></sup></span> = <span class="pot">(<i>a</i> : <i>b</i>)<sup><i>n</i></sup></span></span>.</p>
</div>

<div class="sint-blocco"><h3><span>5</span>Le espressioni con i numeri interi</h3>
<p>Si seguono le regole delle espressioni in ℕ (parentesi, poi potenze, poi moltiplicazioni e divisioni, infine addizioni algebriche), applicando a ogni passaggio la regola del prodotto dei segni.</p>
<p class="formula">[<span class="pot">(−2)<sup>3</sup></span> + 5] · (−4) − <span class="pot">(−6)<sup>2</sup></span> : 9 = (−3) · (−4) − 36 : 9 = +12 − 4 = +8</p>
<ul class="sint-lista">
<li><span class="mat">−<span class="pot">2<sup>4</sup></span> = −16, <span class="pot">(−2)<sup>4</sup></span> = +16</span><span class="nota">il meno fuori dalla parentesi non fa parte della base</span></li>
<li><span class="mat"><i>a</i> = −5 → <span class="pot"><i>a</i><sup>2</sup></span> = <span class="pot">(−5)<sup>2</sup></span> = +25</span><span class="nota">nelle espressioni letterali i numeri negativi si sostituiscono tra parentesi</span></li>
</ul>
</div>

<div class="sint-blocco"><h3><span>6</span>Uguaglianze, disuguaglianze e leggi di monotonia</h3>
<table class="tab"><tr><th>Se</th><th>Prima legge</th><th>Seconda legge</th></tr>
<tr><td><i>a</i> = <i>b</i></td><td><i>a</i> + <i>c</i> = <i>b</i> + <i>c</i></td><td><i>a</i> · <i>c</i> = <i>b</i> · <i>c</i></td></tr>
<tr><td><i>a</i> &lt; <i>b</i></td><td><i>a</i> + <i>c</i> &lt; <i>b</i> + <i>c</i></td><td><i>a</i> · <i>c</i> &lt; <i>b</i> · <i>c</i> se <i>c</i> &gt; 0<br><i>a</i> · <i>c</i> &gt; <i>b</i> · <i>c</i> se <i>c</i> &lt; 0</td></tr>
<tr><td><i>a</i> &gt; <i>b</i></td><td><i>a</i> + <i>c</i> &gt; <i>b</i> + <i>c</i></td><td><i>a</i> · <i>c</i> &gt; <i>b</i> · <i>c</i> se <i>c</i> &gt; 0<br><i>a</i> · <i>c</i> &lt; <i>b</i> · <i>c</i> se <i>c</i> &lt; 0</td></tr></table>
<p>Moltiplicando i due membri di una disuguaglianza per un numero <b>negativo</b> si deve <b>cambiare il verso</b>. Le leggi inverse si chiamano <b>leggi di cancellazione</b> e permettono di eliminare un addendo uguale nei due membri, o un fattore uguale e <b>diverso da 0</b> (se è negativo il verso della disuguaglianza cambia).</p>
</div>
`,

  /* ------------------------------ TEORIA ------------------------------ */
  paragrafi: [
  { n: 1, id: "p1", titolo: "I numeri con il segno", html: `
<figure class="fig-testo" data-img="termometro"><figcaption>Sul termometro i numeri hanno un segno, a seconda che siano sopra o sotto lo zero.</figcaption></figure><p>Molte grandezze si misurano rispetto a un <b>livello di riferimento</b>, e per descriverle non basta dire quanto se ne è lontani, bisogna anche precisare da quale parte ci si trova. Sul termometro il riferimento è 0 °C, la temperatura a cui il ghiaccio fonde. Una temperatura di 12 gradi sopra lo zero si scrive <span class="mat">+12 °C</span>, una di 4 gradi sotto lo zero si scrive <span class="mat">−4 °C</span>. Allo stesso modo, se il riferimento è il livello del mare, un sub che si trova a 20 metri di profondità è a quota −20 m, mentre la vetta di un monte alto 1500 metri è a quota +1500 m.</p>
<p>Per esprimere queste situazioni si associano a ogni numero naturale diverso da zero due nuovi numeri, che si ottengono scrivendo davanti a esso il segno + oppure il segno −. Dal numero 7, per esempio, si ottengono <span class="mat">+7</span> e <span class="mat">−7</span>. I numeri con il segno + si chiamano <b>interi positivi</b>, quelli con il segno − si chiamano <b>interi negativi</b>. Lo <b>0</b>, che rappresenta il livello di riferimento, non ha segno e non è né positivo né negativo.</p>
<div class="anim" data-anim="termometro" data-titolo="Il termometro, sopra e sotto lo zero"></div>

<h3>L'insieme ℤ</h3>
<p>Riunendo i nuovi numeri e lo zero si ottiene un insieme più ampio di quello dei numeri naturali, nel quale è possibile descrivere tutte le situazioni precedenti.</p>
<div class="definizione"><b>Definizione</b>
I numeri positivi, i numeri negativi e lo zero formano l'insieme dei <b>numeri interi</b>, che si indica con <span class="mat">ℤ</span>.
<p class="formula">ℤ = {…, −4, −3, −2, −1, 0, +1, +2, +3, +4, …}</p></div>
<p>In molti casi interessa soltanto una parte dell'insieme ℤ, per esempio quella formata dai soli numeri positivi. Per indicare queste parti si usano i simboli raccolti nella tabella.</p>
<table class="tab"><tr><th>Simbolo</th><th>Che cosa contiene</th><th>Esempi</th></tr>
<tr><td>ℤ<sup>+</sup></td><td>gli interi positivi</td><td>+1, +2, +3, …</td></tr>
<tr><td>ℤ<sup>−</sup></td><td>gli interi negativi</td><td>−1, −2, −3, …</td></tr>
<tr><td>ℤ<span class="pot"><sub>0</sub><sup>+</sup></span></td><td>gli interi non negativi, cioè i positivi e lo zero</td><td>0, +1, +2, +3, …</td></tr></table>
<p>Tra i numeri naturali e gli interi non negativi esiste una corrispondenza molto semplice. A 0 corrisponde 0, a 1 corrisponde +1, a 2 corrisponde +2 e così via, in modo che a ogni numero naturale corrisponda uno e un solo intero non negativo, e viceversa. Per questo motivo si considerano uguali il numero naturale 15 e il numero intero +15, e un intero positivo si può scrivere anche <b>senza il segno +</b>. Con questa convenzione ogni numero naturale è anche un numero intero.</p>

<h3>Opposti, concordi, discordi</h3>
<p>Una temperatura di +13 °C e una di −13 °C si trovano da parti diverse rispetto allo zero, ma alla stessa distanza da esso. Coppie di numeri come questa compaiono spesso nei calcoli, e per descriverle si usano alcuni termini specifici.</p>
<div class="definizione"><b>Definizione</b>
Due numeri interi diversi da 0 si dicono <b>opposti</b> se si ottengono dallo stesso numero naturale, uno positivo e l'altro negativo, come +13 e −13. L'opposto di 0 è 0. L'opposto di un numero intero <i>a</i> si indica con <span class="mat">−<i>a</i></span>.<br>
Due numeri interi diversi da 0 si dicono <b>concordi</b> se hanno lo stesso segno, <b>discordi</b> se hanno segno diverso.</div>
<div class="esempio"><b>Esempio</b>+4 e +11 sono concordi.<br>
−2 e −30 sono concordi.<br>
+6 e −1 sono discordi, ma non sono opposti.<br>
+9 e −9 sono discordi e opposti.</div>
<div class="attenzione"><b>Attenzione</b>La scrittura <span class="mat">−<i>a</i></span> si legge “l'opposto di <i>a</i>” e <b>non</b> indica sempre un numero negativo. Se <i>a</i> = +5, allora −<i>a</i> = −5; se invece <i>a</i> = −5, allora −<i>a</i> = −(−5) = +5. L'opposto dell'opposto di un numero è il numero stesso.</div>

<h3>Il valore assoluto</h3>
<p>Quando si chiede di quanti gradi una temperatura di −15 °C è lontana dallo zero, la risposta è 15, senza alcun segno. In molte situazioni interessa infatti soltanto quanto un numero è distante dallo zero, e non da quale parte si trova. Questa informazione è espressa dal valore assoluto.</p>
<div class="definizione"><b>Definizione</b>
Il <b>valore assoluto</b> (o <b>modulo</b>) di un numero intero <i>a</i>, che si indica con <span class="mat">|<i>a</i>|</span>, è
<ul><li>il numero stesso, se <i>a</i> è positivo o è 0, cioè <span class="mat">|<i>a</i>| = <i>a</i> se <i>a</i> ≥ 0</span>;</li>
<li>l'opposto del numero, se <i>a</i> è negativo, cioè <span class="mat">|<i>a</i>| = −<i>a</i> se <i>a</i> &lt; 0</span>.</li></ul></div>
<p>Il valore assoluto si ottiene quindi trascurando il segno del numero, e di solito si scrive senza il segno +. Dalla definizione segue che il valore assoluto non è mai negativo e che è uguale a 0 soltanto se il numero è 0.</p>
<div class="esempio"><b>Esempio</b>|+8| = 8, perché +8 è positivo.<br>
|−15| = −(−15) = 15, perché −15 è negativo e il suo opposto è +15.<br>
|0| = 0</div>
<p>Due numeri opposti hanno sempre lo stesso valore assoluto. I numeri +6 e −6, per esempio, hanno entrambi valore assoluto 6.</p>

<h3>I numeri interi sulla retta</h3>
<p>Per rappresentare i numeri naturali è sufficiente una semiretta, perché nessun numero naturale precede lo 0. I numeri interi, invece, proseguono da entrambe le parti dello zero, e per rappresentarli serve una <b>retta orientata</b>. Si fissa sulla retta un punto, l'<b>origine</b>, a cui si associa lo 0, e si sceglie un segmento come unità di misura. Gli altri numeri si associano ai punti della retta nel modo seguente.</p>
<ul>
<li>Ai punti che si trovano <b>a destra</b> dell'origine, alla distanza di 1, 2, 3, … unità, si associano nell'ordine i numeri <b>positivi</b> +1, +2, +3, …</li>
<li>Ai punti che si trovano <b>a sinistra</b> dell'origine, alla distanza di 1, 2, 3, … unità, si associano nell'ordine i numeri <b>negativi</b> −1, −2, −3, …</li>
</ul>
<p>Questa rappresentazione dà un significato geometrico alle definizioni precedenti. Il valore assoluto di un numero è la <b>distanza dall'origine</b> del punto che gli corrisponde. Due numeri opposti diversi da 0 corrispondono a due punti che hanno la stessa distanza dall'origine, ma si trovano uno a destra e uno a sinistra, cioè a due punti <b>simmetrici</b> rispetto all'origine.</p>
<div class="anim" data-anim="rettaz" data-titolo="Sulla retta, opposto e valore assoluto"></div>

<h3>Il confronto fra numeri interi</h3>
<p>In una notte in cui la temperatura è di −9 °C fa più freddo che in una notte in cui è di −4 °C. Con i numeri negativi il confronto va quindi eseguito con attenzione, perché il numero con il valore assoluto maggiore non è necessariamente il più grande. La rappresentazione sulla retta suggerisce una definizione che vale per tutti i numeri interi.</p>
<div class="definizione"><b>Definizione</b>
Dati due numeri interi <i>a</i> e <i>b</i>, si dice che <i>a</i> è <b>minore</b> di <i>b</i>, e si scrive <span class="mat"><i>a</i> &lt; <i>b</i></span>, se sulla retta orientata il punto che corrisponde ad <i>a</i> si trova a sinistra del punto che corrisponde a <i>b</i>. In questo caso si dice anche che <i>b</i> è <b>maggiore</b> di <i>a</i>, e si scrive <span class="mat"><i>b</i> &gt; <i>a</i></span>.</div>
<p>Non è necessario disegnare la retta ogni volta che si devono confrontare due numeri. Dalla definizione, e dal fatto che il valore assoluto è la distanza dall'origine, si ricavano le regole seguenti, che riguardano soltanto il segno e il valore assoluto.</p>
<div class="regola"><b>Regola · Confronto di due numeri interi</b>
<ul>
<li>Fra due numeri positivi è maggiore quello con valore assoluto maggiore, per esempio +9 &gt; +4.</li>
<li>Fra due numeri negativi è maggiore quello con valore assoluto <b>minore</b>, per esempio −4 &gt; −9.</li>
<li>Ogni numero positivo è maggiore di ogni numero negativo, per esempio +1 &gt; −100.</li>
<li>Lo 0 è maggiore di ogni negativo e minore di ogni positivo.</li>
</ul></div>
<div class="attenzione"><b>Attenzione</b>Fra due numeri negativi il maggiore è quello <b>più vicino</b> a 0. Per esempio −20 °C è una temperatura più bassa di −2 °C, quindi −20 &lt; −2, anche se 20 &gt; 2.</div>
<p>Dati due numeri interi <span class="mat"><i>a</i></span> e <span class="mat"><i>b</i></span>, vale sempre una e una sola delle relazioni <span class="mat"><i>a</i> &lt; <i>b</i></span>, <span class="mat"><i>a</i> = <i>b</i></span>, <span class="mat"><i>a</i> &gt; <i>b</i></span>. Due numeri interi sono quindi sempre confrontabili, e per questo si dice che ℤ è un insieme <b>ordinato</b>.</p>
<p>Ogni numero intero <span class="mat"><i>x</i></span> ha un <b>successivo</b>, <span class="mat"><i>x</i> + 1</span>, e un <b>precedente</b>, <span class="mat"><i>x</i> − 1</span>. Il successivo di −6, per esempio, è −5, mentre il suo precedente è −7. A differenza di quanto accade in ℕ, <b>anche lo 0 ha un precedente</b>, che è −1.</p>
<p>Da questa proprietà segue che in ℤ non esistono né un numero più grande di tutti gli altri né un numero più piccolo di tutti gli altri, cioè che ℤ è <b>infinito</b> in entrambe le direzioni. Tra un numero intero e il suo successivo, inoltre, non ci sono altri numeri interi, quindi anche ℤ, come ℕ, è un insieme <b>discreto</b>.</p>

<div class="curiosita" data-img="marmorto" data-titolo="Sotto il livello del mare">
<p>Le quote si misurano a partire dal livello medio del mare, che vale 0 metri. La vetta dell'Everest è a circa +8849 m, ma esistono luoghi asciutti con quota negativa! La riva del <b>Mar Morto</b>, fra Giordania, Israele e Cisgiordania, si trova a circa −430 m ed è il punto di terraferma più basso del pianeta. Le sue acque sono così salate che si galleggia senza alcuno sforzo.</p>
<p>In Italia la zona più bassa è vicino a Jolanda di Savoia, nel Ferrarese, a circa −3 m. Sotto il mare si scende molto di più. Il punto più profondo conosciuto degli oceani, nella <b>Fossa delle Marianne</b>, è a circa −10 900 m.</p>
<p>Fra la cima dell'Everest e il fondo della Fossa delle Marianne ci sono quindi quasi 20 km di dislivello, cioè 8849 − (−10 900) = 19 749 metri. Per calcolarlo serve proprio la sottrazione fra numeri interi che si studierà nel prossimo paragrafo.</p>
</div>
`},

  { n: 2, id: "p2", titolo: "L'addizione e la sottrazione", html: `
<p>Sul conto di una società sportiva, che inizialmente è a zero, vengono registrati un versamento di 40 € e poi un prelievo di 25 €. Il versamento si può indicare con il numero positivo +40, il prelievo con il numero negativo −25. Per conoscere il saldo bisogna riunire le due variazioni in una sola, cioè calcolare la <b>somma</b> di due numeri interi. L'addizione deve quindi essere definita in modo da tenere conto anche dei segni.</p>

<h3>L'addizione</h3>
<p>Per definire la somma conviene distinguere due situazioni. Due versamenti, o due prelievi, si accumulano, mentre un versamento e un prelievo si compensano almeno in parte. Il primo caso corrisponde a due numeri concordi, il secondo a due numeri discordi.</p>
<div class="definizione"><b>Definizione</b>
La <b>somma di due numeri concordi</b> è un numero che ha
<ul><li>per valore assoluto la <b>somma</b> dei valori assoluti;</li>
<li>per segno lo stesso segno dei due numeri.</li></ul></div>
<div class="esempio"><b>Esempio</b>(+6) + (+9) = +(6 + 9) = +15<br>
(−8) + (−5) = −(8 + 5) = −13</div>
<div class="definizione"><b>Definizione</b>
La <b>somma di due numeri discordi</b> che non sono opposti è un numero che ha
<ul><li>per valore assoluto la <b>differenza</b> fra il maggiore e il minore dei valori assoluti;</li>
<li>per segno quello del numero che ha valore assoluto maggiore.</li></ul>
La somma di due numeri opposti è 0. La somma di un numero e di 0 è il numero stesso.</div>
<div class="esempio"><b>Esempio</b>(+40) + (−25) = +(40 − 25) = +15<br>
(−18) + (+7) = −(18 − 7) = −11<br>
(−12) + (+12) = 0<br>
(−9) + 0 = −9</div>
<p>Il saldo del conto, nel problema iniziale, è quindi di +15 €. Nella pratica le addizioni si scrivono in forma più breve, omettendo le parentesi e il segno dell'addizione. Al posto di (−18) + (+7) = −11 si scrive −18 + 7 = −11, e al posto di (−8) + (−5) = −13 si scrive −8 − 5 = −13.</p>
<p>La somma di due numeri interi è sempre un numero intero, quindi l'addizione è un'<b>operazione interna</b> in ℤ. Continuano a valere le proprietà già note in ℕ, cioè la <b>commutativa</b> e l'<b>associativa</b>, che ammettiamo anche per i numeri interi, e lo 0 è ancora l'<b>elemento neutro</b>. A queste si aggiunge una proprietà che in ℕ non vale. Per ogni numero intero <span class="mat"><i>a</i></span> <b>esiste</b> un numero intero, il suo opposto, che sommato ad <span class="mat"><i>a</i></span> dà l'elemento neutro.</p>
<p class="formula"><i>a</i> + (−<i>a</i>) = 0</p>
<p>L'opposto di <span class="mat"><i>a</i></span> è inoltre l'<b>unico</b> numero che, sommato ad <span class="mat"><i>a</i></span>, dà 0. Questo fatto ci servirà più volte nelle dimostrazioni, perché per riconoscere che un numero è l'opposto di un altro sarà sufficiente verificare che la loro somma è 0.</p>
<div class="approfondimento"><b>Un passo in più · Perché l'opposto è unico</b>
<p><b>Teorema.</b> Se la somma di due numeri interi <i>a</i> e <i>b</i> è 0, allora <i>b</i> è l'opposto di <i>a</i>, cioè <i>b</i> = −<i>a</i>.</p>
<p>L'idea è scrivere <span class="mat"><i>b</i></span> come <span class="mat">0 + <i>b</i></span> e sostituire lo 0 con la somma di <span class="mat">−<i>a</i></span> e <span class="mat"><i>a</i></span>, in modo da far comparire <span class="mat"><i>a</i> + <i>b</i></span>, che per ipotesi vale 0.</p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span><i>b</i> = 0 + <i>b</i> = [(−<i>a</i>) + <i>a</i>] + <i>b</i> <span class="perche">Lo 0 è l'elemento neutro e la somma di due numeri opposti è 0.</span></li><li value="2">[(−<i>a</i>) + <i>a</i>] + <i>b</i> = (−<i>a</i>) + (<i>a</i> + <i>b</i>) <span class="perche">Proprietà associativa.</span></li><li value="3" class="g8-fine">(−<i>a</i>) + (<i>a</i> + <i>b</i>) = (−<i>a</i>) + 0 = −<i>a</i>. Quindi <i>b</i> = −<i>a</i>. <span class="perche">Per ipotesi <i>a</i> + <i>b</i> = 0.</span><span class="fine-dim">□</span></li></ol></div></div>

<h3>Le somme sulla retta</h3>
<p>L'addizione ha un'interpretazione geometrica che permette di controllare il segno del risultato. Per rappresentare <span class="mat"><i>a</i> + <i>b</i></span> sulla retta si parte dal punto che corrisponde ad <span class="mat"><i>a</i></span> e ci si sposta di <span class="mat">|<i>b</i>|</span> unità, <b>verso destra se <span class="mat"><i>b</i></span> è positivo</b> e <b>verso sinistra se <span class="mat"><i>b</i></span> è negativo</b>. Il punto di arrivo corrisponde alla somma. Se <span class="mat"><i>b</i></span> è 0 non si effettua nessuno spostamento.</p>
<div class="anim" data-anim="somma" data-titolo="Addizione con i salti sulla retta"></div>

<h3>La sottrazione</h3>
<p>Se la temperatura passa da −3 °C a +5 °C, la variazione si calcola sottraendo la temperatura iniziale da quella finale, cioè (+5) − (−3). Il termometro mostra che la temperatura è salita di 8 gradi, lo stesso risultato dell'addizione (+5) + (+3). Togliere un numero equivale dunque ad aggiungere il suo opposto, e questa osservazione conduce alla definizione.</p>
<div class="definizione"><b>Definizione</b>
La <b>differenza</b> di due numeri interi <i>a</i> (minuendo) e <i>b</i> (sottraendo) è la somma del minuendo con l'<b>opposto del sottraendo</b>.
<p class="formula"><i>a</i> − <i>b</i> = <i>a</i> + (−<i>b</i>)</p></div>
<div class="esempio"><b>Esempio</b>(+10) − (+4) = (+10) + (−4) = +6<br>
(−3) − (−11) = (−3) + (+11) = +8<br>
(+5) − (−2) = (+5) + (+2) = +7</div>
<p>Nella pratica si eliminano direttamente le parentesi del sottraendo <b>cambiandogli il segno</b>. Si scrive quindi subito (+5) − (−2) = 5 + 2 = 7.</p>
<div class="regola osservazione"><b>Osservazione</b> Questa definizione va d'accordo con quella data in ℕ, dove <i>a</i> − <i>b</i> è il numero che sommato a <i>b</i> dà <i>a</i>. Infatti [<i>a</i> + (−<i>b</i>)] + <i>b</i> = <i>a</i> + [(−<i>b</i>) + <i>b</i>] = <i>a</i> + 0 = <i>a</i>.</div>
<p>Poiché ogni numero intero ha un opposto e la somma di due numeri interi è sempre un numero intero, anche la sottrazione è un'<b>operazione interna</b> in ℤ. La condizione che il minuendo sia maggiore o uguale al sottraendo, indispensabile in ℕ, non è più necessaria.</p>
<div class="esempio"><b>Esempio</b>In ℕ la sottrazione 3 − 8 non si può eseguire. In ℤ invece 3 − 8 = (+3) + (−8) = −5.</div>
<p>Può accadere che il sottraendo sia a sua volta una somma, come in 20 − (8 + 5). Per la definizione di differenza bisogna allora conoscere l'opposto di una somma, che si trova con il teorema seguente.</p>
<div class="regola"><b>Teorema · L'opposto di una somma</b>L'opposto di una somma è la somma degli opposti degli addendi. Per tutti i numeri interi <i>a</i> e <i>b</i> si ha
<p class="formula">−(<i>a</i> + <i>b</i>) = −<i>a</i> − <i>b</i></p></div>
<p>Per dimostrare che un numero è l'opposto di un altro basta verificare che la loro somma è 0. Sommiamo quindi <span class="mat"><i>a</i> + <i>b</i></span> con <span class="mat">(−<i>a</i>) + (−<i>b</i>)</span>.</p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>(<i>a</i> + <i>b</i>) + [(−<i>a</i>) + (−<i>b</i>)] = [<i>a</i> + (−<i>a</i>)] + [<i>b</i> + (−<i>b</i>)] <span class="perche">Proprietà commutativa e associativa.</span></li><li value="2">[<i>a</i> + (−<i>a</i>)] + [<i>b</i> + (−<i>b</i>)] = 0 + 0 = 0 <span class="perche">La somma di due numeri opposti è 0.</span></li><li value="3" class="g8-fine">Il numero <span class="mat">(−<i>a</i>) + (−<i>b</i>)</span>, cioè <span class="mat">−<i>a</i> − <i>b</i></span>, sommato ad <span class="mat"><i>a</i> + <i>b</i></span> dà 0, quindi è l'opposto di <span class="mat"><i>a</i> + <i>b</i></span>. <span class="perche">L'opposto di un numero è unico.</span><span class="fine-dim">□</span></li></ol></div>
<p>In ℕ la differenza tra due numeri non cambia se si aumentano entrambi della stessa quantità. La proprietà invariantiva vale anche in ℤ, e qui non richiede nessuna condizione sui numeri, perché la sottrazione è sempre possibile.</p>
<div class="regola"><b>Teorema · Invariantiva della sottrazione</b>Se si aggiunge o si toglie uno stesso numero intero al minuendo e al sottraendo, la differenza non cambia. Per tutti i numeri interi <i>a</i>, <i>b</i> e <i>c</i> si ha
<p class="formula"><i>a</i> − <i>b</i> = (<i>a</i> + <i>c</i>) − (<i>b</i> + <i>c</i>) &emsp; <i>a</i> − <i>b</i> = (<i>a</i> − <i>c</i>) − (<i>b</i> − <i>c</i>)</p></div>
<div class="esempio"><b>Esempio</b>(−7) − (−4) = (−7 + 4) − (−4 + 4) = −3 − 0 = −3</div>
<div class="regola"><b>Teorema · Il confronto con la differenza</b>Dati due numeri interi <i>a</i> e <i>b</i>, si ha <i>a</i> &lt; <i>b</i> se e solo se la differenza <i>b</i> − <i>a</i> è positiva.</div>
<div class="esempio"><b>Esempio</b>−9 &lt; −4, e infatti −4 − (−9) = −4 + 9 = +5 è positivo.</div>
<div class="attenzione"><b>Attenzione</b>La sottrazione non è commutativa nemmeno in ℤ. Infatti 5 − 9 = −4, mentre 9 − 5 = +4. Scambiando i due termini si ottiene l'opposto della differenza, cioè <i>b</i> − <i>a</i> = −(<i>a</i> − <i>b</i>).</div>
<div class="approfondimento"><b>Un passo in più · Le dimostrazioni dell'invariantiva e del confronto</b>
<p><b>Invariantiva della sottrazione</b></p>
<p>Si parte dal secondo membro della prima uguaglianza e lo si trasforma fino a ottenere il primo.</p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>(<i>a</i> + <i>c</i>) − (<i>b</i> + <i>c</i>) = <i>a</i> + <i>c</i> − <i>b</i> − <i>c</i> <span class="perche">L'opposto di una somma è la somma degli opposti.</span></li><li value="2"><i>a</i> + <i>c</i> − <i>b</i> − <i>c</i> = (<i>a</i> − <i>b</i>) + (<i>c</i> − <i>c</i>) = (<i>a</i> − <i>b</i>) + 0 = <i>a</i> − <i>b</i> <span class="perche">Proprietà commutativa e associativa; la somma di due numeri opposti è 0.</span></li><li value="3" class="g8-fine">La seconda uguaglianza si ottiene dalla prima mettendo −<i>c</i> al posto di <i>c</i>. <span class="perche">La prima vale per ogni intero, quindi anche per −<i>c</i>.</span><span class="fine-dim">□</span></li></ol></div>
<p><b>Confronto con la differenza</b></p>
<p>Si interpreta la differenza come lo spostamento che, sulla retta, porta da un punto all'altro.</p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span><span class="mat"><i>a</i> + (<i>b</i> − <i>a</i>) = <i>b</i></span>. Sulla retta, quindi, lo spostamento <span class="mat"><i>b</i> − <i>a</i></span> porta dal punto che corrisponde ad <span class="mat"><i>a</i></span> al punto che corrisponde a <span class="mat"><i>b</i></span>. <span class="perche">La differenza <span class="mat"><i>b</i> − <i>a</i></span> è il numero che sommato ad <span class="mat"><i>a</i></span> dà <span class="mat"><i>b</i></span>; rappresentazione della somma sulla retta.</span></li><li value="2" class="g8-fine">Lo spostamento avviene verso destra se e solo se <span class="mat"><i>b</i> − <i>a</i></span> è positivo. In questo caso, e solo in questo, il punto che corrisponde ad <span class="mat"><i>a</i></span> si trova a sinistra di quello che corrisponde a <span class="mat"><i>b</i></span>, cioè <span class="mat"><i>a</i> &lt; <i>b</i></span>. <span class="perche">Definizione di minore in ℤ.</span><span class="fine-dim">□</span></li></ol></div></div>

<h3>L'addizione algebrica</h3>
<p>Ogni sottrazione si può trasformare in un'addizione. In ℤ, quindi, non è più necessario distinguere le due operazioni, che si considerano come un'unica operazione detta <b>addizione algebrica</b>. Il suo risultato si chiama <b>somma algebrica</b>.</p>
<p>Quando una somma algebrica contiene delle parentesi si può procedere in due modi. Si può calcolare prima il contenuto delle parentesi, oppure si possono prima eliminare le parentesi e poi eseguire i calcoli. Il secondo procedimento richiede la regola seguente.</p>
<div class="regola"><b>Regola · Eliminare le parentesi</b>
<ul><li>Se davanti a una parentesi c'è il segno <b>+</b>, si toglie la parentesi e i segni interni <b>restano uguali</b>.</li>
<li>Se davanti a una parentesi c'è il segno <b>−</b>, si toglie la parentesi e i segni interni <b>si cambiano tutti</b>.</li></ul></div>
<p>La prima parte della regola è una conseguenza della proprietà associativa, la seconda del teorema sull'opposto di una somma.</p>
<div class="esempio"><b>Esempio</b> Calcolare in due modi 12 − (5 − 9 + 1).
<ol class="passaggi">
<li><b>1° modo.</b> Si calcola prima il contenuto della parentesi. <span class="perche">5 − 9 + 1 = −4 + 1 = −3.</span> &emsp; <span class="nw">12 − (5 − 9 + 1) = 12 − (−3) = 12 + 3 = 15</span></li>
<li><b>2° modo.</b> Si elimina prima la parentesi, cambiando tutti i segni interni. <span class="perche">Davanti alla parentesi c'è il segno −.</span> &emsp; <span class="nw">12 − (5 − 9 + 1) = 12 − 5 + 9 − 1 = 15</span></li>
</ol></div>

<div class="approfondimento"><b>Per approfondire · Anni avanti Cristo e dopo Cristo</b>
<p>Nel nostro calendario si possono indicare gli anni avanti Cristo con numeri negativi e quelli dopo Cristo con numeri positivi. C'è però una particolarità, cioè <b>l'anno 0 non esiste</b>, perché all'anno 1 a.C. segue direttamente l'anno 1 d.C. Per questo, se un periodo comincia in un anno a.C. e finisce in un anno d.C., alla differenza fra i due numeri bisogna togliere 1.</p>
<p>Secondo la tradizione Roma fu fondata nel 753 a.C. Quanti anni sono trascorsi fino al 2026? Si ha 2026 − (−753) − 1 = 2026 + 753 − 1 = 2778 anni.</p>
<p>Gli antichi Greci contavano gli anni in <b>Olimpiadi</b>, periodi di 4 anni a partire dai primi giochi del 776 a.C. Dal 776 a.C. al 2026 sono trascorsi 2026 + 776 − 1 = 2801 anni. Poiché 2801 = 4 · 700 + 1, sono passate 700 Olimpiadi complete e il 2026 sarebbe il secondo anno della 701ª Olimpiade.</p></div>

<div class="curiosita" data-img="registro" data-titolo="Essere “in rosso”">
<p>Si dice che un conto è “in rosso” quando il saldo è negativo, cioè quando si deve del denaro alla banca. L'espressione viene dall'abitudine dei contabili di scrivere i debiti e le perdite con l'inchiostro rosso e i crediti con quello nero.</p>
<p>Curiosamente nell'antica Cina valeva il contrario. Nel commento di Liu Hui ai <i>Nove capitoli</i> le bacchette da calcolo rosse indicavano le quantità positive e quelle nere le negative!</p>
<p>Anche oggi, nei fogli di calcolo, i numeri negativi si possono far comparire in rosso con un clic. Il colore cambia, ma l'idea resta la stessa. Un segno, o un colore, distingue ciò che si ha da ciò che si deve.</p>
</div>
`},

  { n: 3, id: "p3", titolo: "La moltiplicazione e la divisione", html: `
<h3>La moltiplicazione</h3>
<p>Se la temperatura scende di 3 gradi ogni ora, dopo 4 ore la variazione complessiva è (−3) + (−3) + (−3) + (−3) = −12 gradi. È naturale quindi scrivere (−3) · (+4) = −12, in modo che la moltiplicazione resti un'addizione ripetuta. La definizione seguente si accorda con questo risultato e stabilisce il segno del prodotto in tutti i casi.</p>
<div class="definizione"><b>Definizione</b>
Il <b>prodotto</b> di due numeri interi diversi da 0 è il numero intero che ha
<ul><li>per valore assoluto il prodotto dei valori assoluti;</li>
<li>per segno il segno <b>+</b> se i fattori sono <b>concordi</b>, il segno <b>−</b> se i fattori sono <b>discordi</b> (<b>regola del prodotto dei segni</b>).</li></ul>
Se almeno uno dei due fattori è 0, il prodotto è 0.</div>
<table class="tab-segni"><tr><th class="angolo">·</th><th>+</th><th>−</th></tr><tr><th>+</th><td>+</td><td>−</td></tr><tr><th>−</th><td>−</td><td>+</td></tr></table>
<div class="esempio"><b>Esempio</b>(+4) · (+7) = +28 (fattori concordi)<br>
(−6) · (−3) = +18 (fattori concordi)<br>
(−5) · (+8) = −40 (fattori discordi)<br>
(+9) · (−2) = −18 (fattori discordi)<br>
(−7) · 0 = 0</div>
<p>Che il prodotto di due numeri negativi sia positivo può sembrare sorprendente. Non si tratta di una scelta arbitraria, e il motivo sarà spiegato nell'ultima parte del paragrafo.</p>
<p>Il punto della moltiplicazione si omette spesso tra due parentesi, e si scrive (−6)(−3) al posto di (−6) · (−3). In questo caso le parentesi sono indispensabili, perché senza di esse la scrittura indicherebbe un'altra operazione.</p>
<div class="attenzione"><b>Attenzione</b>(+4)(−7), che si può scrivere anche 4(−7), è una moltiplicazione e vale −28. Invece 4 − 7 è un'addizione algebrica e vale −3.</div>
<div class="regola"><b>Teorema · Segno di un prodotto di più fattori</b>Il prodotto di più numeri interi diversi da 0 è <b>positivo</b> se i fattori negativi sono in numero <b>pari</b> (anche nessuno), è <b>negativo</b> se i fattori negativi sono in numero <b>dispari</b>.</div>
<p>Si può costruire il prodotto un fattore alla volta e osservare che cosa accade al segno a ogni passaggio.</p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Si parte da +1, che è positivo, e si moltiplica successivamente per ciascuno dei fattori. Alla fine si ottiene il prodotto cercato. <span class="perche">Moltiplicare per +1 non cambia un numero.</span></li><li value="2">A ogni moltiplicazione per un fattore positivo il segno resta uguale, a ogni moltiplicazione per un fattore negativo il segno cambia. Il numero dei cambi di segno è quindi uguale al numero dei fattori negativi. <span class="perche">Regola del prodotto dei segni.</span></li><li value="3" class="g8-fine">Se i cambi di segno sono in numero pari si compensano a due a due, e il prodotto è positivo come il numero di partenza. Se sono in numero dispari ne resta uno non compensato, e il prodotto è negativo. <span class="perche">Due cambi di segno riportano al segno di partenza.</span><span class="fine-dim">□</span></li></ol></div>
<div class="esempio"><b>Esempio</b>(−2)(+3)(−5) = +30, perché i fattori negativi sono 2, un numero pari.<br>
(−1)(−2)(−3) = −6, perché i fattori negativi sono 3, un numero dispari.</div>
<p>Un caso particolare è la moltiplicazione per −1, che <b>cambia il segno</b> di un numero e ne lascia invariato il valore assoluto. Il risultato è quindi l'opposto del numero, cioè per ogni numero intero <span class="mat"><i>a</i></span> si ha <span class="mat">(−1) · <i>a</i> = −<i>a</i></span>.</p>
<p>La moltiplicazione è un'operazione <b>interna</b> in ℤ. Valgono le proprietà già note in ℕ, cioè la commutativa, l'associativa e la <b>distributiva</b> rispetto all'addizione algebrica, che ammettiamo senza dimostrazione. L'elemento neutro è +1 e lo 0 è l'elemento assorbente.</p>
<p>Anche in ℤ vale la <b>legge di annullamento del prodotto</b>, secondo la quale il prodotto di due numeri interi è 0 se e solo se almeno uno dei fattori è 0. Il valore assoluto del prodotto, infatti, è il prodotto dei valori assoluti, che sono numeri naturali, e per i numeri naturali la legge è già nota.</p>
<div class="esempio"><b>Esempio</b> Anche il segno − davanti a una parentesi equivale a moltiplicare per −1. Calcolare −(4 − 9).
<ol class="passaggi">
<li>Si scrive il fattore −1. &emsp; <span class="nw">−(4 − 9) = (−1) · (4 − 9)</span></li>
<li>Si applica la proprietà distributiva. &emsp; <span class="nw">= (−1) · 4 − (−1) · 9 = −4 + 9</span></li>
<li>Si calcola. <span class="perche">Controllo. 4 − 9 = −5, e l'opposto di −5 è +5.</span> &emsp; <span class="nw">= +5</span></li>
</ol></div>
<div class="anim" data-anim="segni" data-titolo="Perché meno per meno fa più? Una regolarità"></div>

<h3>La divisione</h3>
<p>Se in 4 ore la temperatura varia di −12 gradi in modo uniforme, per trovare la variazione in un'ora bisogna cercare il numero che, moltiplicato per 4, dà −12. Questo numero è −3. Come in ℕ, la divisione è quindi l'operazione inversa della moltiplicazione.</p>
<div class="definizione"><b>Definizione</b>
Siano <i>a</i> e <i>b</i> due numeri interi, con <i>b</i> ≠ 0. Il <b>quoziente</b> <span class="mat"><i>a</i> : <i>b</i></span> è il numero intero, se esiste, che moltiplicato per <i>b</i> dà <i>a</i>.</div>
<p>Se il quoziente <span class="mat"><i>q</i></span> esiste, si ha <span class="mat"><i>q</i> · <i>b</i> = <i>a</i></span>, quindi il prodotto dei valori assoluti di <span class="mat"><i>q</i></span> e di <span class="mat"><i>b</i></span> è il valore assoluto di <span class="mat"><i>a</i></span>. Il quoziente esiste perciò in ℤ se e solo se <span class="mat">|<i>a</i>|</span> è multiplo di <span class="mat">|<i>b</i>|</span>. In questo caso il suo valore assoluto è il quoziente dei valori assoluti, e il segno si ricava dalla regola del prodotto dei segni.</p>
<div class="regola"><b>Regola · Calcolo del quoziente</b>Il quoziente di due numeri interi diversi da 0, quando esiste, ha
<ul><li>per valore assoluto il quoziente dei valori assoluti;</li>
<li>per segno il segno <b>+</b> se i due numeri sono concordi, il segno <b>−</b> se sono discordi.</li></ul></div>
<p>Per giustificare la regola basta controllare che il numero trovato, moltiplicato per il divisore, dia il dividendo. Il valore assoluto è quello corretto per la definizione di quoziente in ℕ. Per il segno si distinguono due casi. Se dividendo e divisore sono concordi, il quoziente è positivo e il prodotto ha il segno del divisore, che è anche quello del dividendo. Se sono discordi, il quoziente è negativo e il prodotto ha il segno opposto a quello del divisore, che è ancora quello del dividendo. L'esempio mostra i quattro casi possibili.</p>
<div class="esempio"><b>Esempio</b>(+56) : (+8) = +7, perché (+7) · (+8) = +56<br>
(−36) : (−4) = +9, perché (+9) · (−4) = −36<br>
(+42) : (−6) = −7, perché (−7) · (−6) = +42<br>
(−20) : (+5) = −4, perché (−4) · (+5) = −20</div>
<p>Per la divisione valgono la <b>proprietà invariantiva</b> e, quando le divisioni sono esatte, la <b>distributiva a destra</b> rispetto all'addizione algebrica. Le dimostrazioni del capitolo 1 usano soltanto la definizione di quoziente e le proprietà della moltiplicazione, e per questo restano valide anche in ℤ.</p>
<div class="esempio"><b>Esempio</b>(−48) : 12 = (−48 : 4) : (12 : 4) = −12 : 3 = −4 (invariantiva)<br>
(18 − 30) : (−6) = 18 : (−6) − 30 : (−6) = −3 + 5 = +2 (distributiva a destra)</div>
<div class="attenzione"><b>Attenzione</b>La distributiva <b>a sinistra</b>, invece, non vale. Per esempio 24 : (6 − 2) = 24 : 4 = 6, mentre 24 : 6 − 24 : 2 = 4 − 12 = −8.</div>
<p>La divisione, come in ℕ, <b>non</b> è un'operazione interna. La divisione (−17) : (+5), per esempio, non ha risultato in ℤ, perché 17 non è multiplo di 5. Alcune divisioni si presentano spesso nei calcoli e conviene riconoscerle subito. Sono raccolte nella tabella.</p>
<table class="tab"><tr><th>Caso</th><th>Risultato</th></tr>
<tr><td><i>a</i> : (+1)</td><td><i>a</i></td></tr>
<tr><td><i>a</i> : (−1)</td><td>−<i>a</i>, cioè l'opposto di <i>a</i></td></tr>
<tr><td><i>a</i> : <i>a</i>, con <i>a</i> ≠ 0</td><td>+1</td></tr>
<tr><td>0 : <i>a</i>, con <i>a</i> ≠ 0</td><td>0</td></tr>
<tr><td><i>a</i> : 0, con <i>a</i> ≠ 0</td><td>non è definita (impossibile)</td></tr>
<tr><td>0 : 0</td><td>non è definita (indeterminata)</td></tr></table>

<h3>ℤ è un ampliamento di ℕ</h3>
<p>Con i soli numeri naturali la sottrazione 3 − 8 non ha risultato, mentre con i numeri interi si ottiene −5. L'introduzione dei numeri negativi ha quindi eliminato una limitazione, e il modo in cui ciò è avvenuto si ripeterà ogni volta che costruiremo un nuovo insieme di numeri.</p>
<p><b>Ampliare</b> un insieme numerico significa aggiungere a esso nuovi numeri, in modo da risolvere problemi che prima non avevano soluzione. L'insieme ℤ contiene gli interi non negativi, che corrispondono ai numeri di ℕ, e in più i numeri negativi. È quindi un ampliamento di ℕ, nel quale la sottrazione è sempre possibile.</p>
<p>Un ampliamento è utile soltanto se non fa perdere le proprietà su cui si basano i calcoli già noti. Si segue perciò il <b>principio di permanenza delle proprietà formali</b>, secondo il quale le operazioni nel nuovo insieme si definiscono in modo che continuino a valere le proprietà che valevano nel vecchio.</p>
<p>La regola del prodotto dei segni è l'applicazione più nota di questo principio. Trattandosi di una definizione non si dimostra, ma si può dimostrare che è <b>l'unica possibile</b> se si vogliono conservare le proprietà delle operazioni. Esaminiamo i quattro casi.</p>
<ul>
<li><b>(+) · (+) = +</b>, perché sugli interi positivi si devono ritrovare i risultati di ℕ. Il prodotto (+3)(+5) deve quindi essere uguale a 3 · 5 = 15.</li>
<li><b>(−) · (+) = −</b>, perché moltiplicare per un numero positivo deve restare un'addizione ripetuta. Si ha quindi (−6)(+4) = (−6) + (−6) + (−6) + (−6) = −24.</li>
<li><b>(+) · (−) = −</b>, perché deve continuare a valere la proprietà commutativa. Dal caso precedente si ricava (+4)(−6) = (−6)(+4) = −24.</li>
<li><b>(−) · (−) = +</b>, perché deve continuare a valere la proprietà distributiva. Il ragionamento è svolto nell'esempio che segue.</li>
</ul>
<div class="esempio"><b>Esempio</b> Vedere perché deve essere (−3) · (−2) = +6.
<ol class="passaggi">
<li>Si parte da un prodotto che deve essere 0. &emsp; <span class="nw">(−3) · [(+2) + (−2)] = (−3) · 0 = 0</span></li>
<li>Si applica la proprietà distributiva. &emsp; <span class="nw">(−3) · (+2) + (−3) · (−2) = 0</span></li>
<li>Il primo prodotto vale −6. <span class="perche">(−3) · (+2) = (+2) · (−3) = (−3) + (−3) = −6.</span> &emsp; <span class="nw">−6 + (−3) · (−2) = 0</span></li>
<li>L'unico numero che sommato a −6 dà 0 è il suo opposto. &emsp; <span class="nw">(−3) · (−2) = +6</span></li>
</ol></div>
<div class="approfondimento"><b>Un passo in più · Il prodotto dei segni con le lettere</b>
<p><b>Teorema.</b> Se in ℤ devono valere la proprietà commutativa e la distributiva, e se lo 0 deve restare l'elemento assorbente, allora per tutti i numeri interi <i>a</i> e <i>b</i> deve essere</p><p class="formula">(−<i>a</i>) · <i>b</i> = −(<i>a</i> · <i>b</i>) &emsp; <i>a</i> · (−<i>b</i>) = −(<i>a</i> · <i>b</i>) &emsp; (−<i>a</i>) · (−<i>b</i>) = <i>a</i> · <i>b</i></p>
<p>Anche in questo caso si riconosce che due numeri sono opposti verificando che la loro somma è 0.</p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>(−<i>a</i>) · <i>b</i> + <i>a</i> · <i>b</i> = [(−<i>a</i>) + <i>a</i>] · <i>b</i> = 0 · <i>b</i> = 0 <span class="perche">Proprietà distributiva; la somma di due numeri opposti è 0; lo 0 è l'elemento assorbente.</span></li><li value="2">Quindi (−<i>a</i>) · <i>b</i> è l'opposto di <i>a</i> · <i>b</i>, cioè (−<i>a</i>) · <i>b</i> = −(<i>a</i> · <i>b</i>). <span class="perche">L'opposto è unico.</span></li><li value="3"><i>a</i> · (−<i>b</i>) = (−<i>b</i>) · <i>a</i> = −(<i>b</i> · <i>a</i>) = −(<i>a</i> · <i>b</i>) <span class="perche">Proprietà commutativa e passaggio 2.</span></li><li value="4" class="g8-fine">(−<i>a</i>) · (−<i>b</i>) = −[<i>a</i> · (−<i>b</i>)] = −[−(<i>a</i> · <i>b</i>)] = <i>a</i> · <i>b</i> <span class="perche">Passaggio 2 con −<i>b</i> al posto di <i>b</i>, poi passaggio 3; l'opposto dell'opposto di un numero è il numero stesso.</span><span class="fine-dim">□</span></li></ol></div>
<p>Se <span class="mat"><i>a</i></span> e <span class="mat"><i>b</i></span> sono positivi, le tre uguaglianze esprimono le formulazioni tradizionali della regola, cioè «meno per più fa meno», «più per meno fa meno» e «meno per meno fa più».</p></div>

<div class="curiosita" data-img="libri" data-titolo="Lo scrittore che non credeva al “meno per meno”">
<p>Lo scrittore francese <b>Stendhal</b> (1783 – 1842), autore di romanzi famosi come <i>Il rosso e il nero</i>, da ragazzo era bravissimo in matematica. Nella sua autobiografia racconta però di essere rimasto deluso perché nessuno dei suoi insegnanti sapeva spiegargli <b>perché</b> “meno per meno fa più”. Gli rispondevano soltanto che era la regola.</p>
<p>La spiegazione è quella data sopra. La regola del prodotto dei segni non è un capriccio, ma l'unica scelta che permette alla proprietà distributiva di continuare a valere anche con i numeri negativi.</p>
<p>Si può anche ragionare con il tempo. Se una vasca si svuota di 3 litri al minuto (−3) e si guarda come era 2 minuti fa (−2), la vasca conteneva 6 litri in più (+6). Infatti (−3)(−2) = +6.</p>
</div>
`},

  { n: 4, id: "p4", titolo: "Le potenze in ℤ e le loro proprietà", html: `
<p>Per moltiplicare più volte per sé stesso il numero −2 si può scrivere (−2) · (−2) · (−2) · (−2), ma questa scrittura diventa scomoda quando i fattori sono molti. Come in ℕ, un prodotto di fattori uguali si indica in forma breve con una potenza. La base ora può essere negativa, e quindi bisogna stabilire anche il segno del risultato.</p>
<div class="definizione"><b>Definizione</b>
Dati un numero intero <i>a</i> e un numero naturale <i>n</i>, con <i>n</i> ≥ 2, la <b>potenza</b> <span class="mat"><span class="pot"><i>a</i><sup><i>n</i></sup></span></span> è il prodotto di <i>n</i> fattori tutti uguali ad <i>a</i>. Inoltre
<ul><li><span class="mat"><span class="pot"><i>a</i><sup>1</sup></span> = <i>a</i></span> per ogni intero <i>a</i>;</li>
<li><span class="mat"><span class="pot"><i>a</i><sup>0</sup></span> = 1</span> per ogni intero <i>a</i> ≠ 0, mentre <span class="pot">0<sup>0</sup></span> non ha significato.</li></ul></div>
<div class="regola"><b>Teorema · Il segno di una potenza</b>Sia <i>a</i> un numero intero diverso da 0 e sia <i>n</i> un numero naturale. La potenza <span class="mat"><span class="pot"><i>a</i><sup><i>n</i></sup></span></span> è <b>negativa</b> se <i>a</i> è negativo e <i>n</i> è <b>dispari</b>, è <b>positiva</b> in tutti gli altri casi. Il suo valore assoluto è la potenza del valore assoluto di <i>a</i>, cioè <span class="mat">|<i>a</i>|<sup><i>n</i></sup></span>.</div>
<p>Si esaminano separatamente i casi in cui l'esponente è 0 o 1, per i quali la definizione di potenza è diversa, e poi quelli in cui l'esponente è almeno 2.</p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Se <i>n</i> = 0 la potenza vale +1, che è positivo. Se <i>n</i> = 1 la potenza è <i>a</i> stesso. <span class="perche">Definizione di potenza; 0 è pari e 1 è dispari, quindi l'enunciato è vero.</span></li><li value="2">Se <i>n</i> ≥ 2 e <i>a</i> è positivo, non ci sono fattori negativi e la potenza è positiva. <span class="perche">Regola del prodotto dei segni.</span></li><li value="3">Se <i>n</i> ≥ 2 e <i>a</i> è negativo, i fattori negativi sono <i>n</i>. La potenza è positiva se <i>n</i> è pari, negativa se <i>n</i> è dispari. <span class="perche">Segno di un prodotto con più fattori.</span></li><li value="4" class="g8-fine">Per <i>n</i> ≥ 2 il valore assoluto della potenza è il prodotto di <i>n</i> fattori uguali a |<i>a</i>|, cioè <span class="mat">|<i>a</i>|<sup><i>n</i></sup></span>. <span class="perche">Il valore assoluto di un prodotto è il prodotto dei valori assoluti. Per <i>n</i> = 0 e <i>n</i> = 1 si controlla subito.</span><span class="fine-dim">□</span></li></ol></div>
<table class="tab"><tr><th>Base</th><th>Esponente pari</th><th>Esponente dispari</th></tr>
<tr><td>positiva</td><td><span class="pot">(+3)<sup>2</sup></span> = +9</td><td><span class="pot">(+3)<sup>3</sup></span> = +27</td></tr>
<tr><td>negativa</td><td><span class="pot">(−3)<sup>2</sup></span> = +9</td><td><span class="pot">(−3)<sup>3</sup></span> = −27</td></tr></table>
<div class="esempio"><b>Esempio</b><span class="pot">(−2)<sup>4</sup></span> = (−2)(−2)(−2)(−2) = +16, perché i fattori negativi sono 4, un numero pari.<br>
<span class="pot">(−2)<sup>5</sup></span> = (−2)(−2)(−2)(−2)(−2) = −32, perché i fattori negativi sono 5, un numero dispari.</div>
<p>Poiché 2 è un esponente pari, dal teorema segue in particolare che <b>il quadrato di un numero intero non è mai negativo</b>.</p>
<div class="anim" data-anim="potenza" data-titolo="Il segno di una potenza"></div>

<div class="attenzione"><b>Attenzione</b>L'esponente si riferisce solo a ciò che lo precede immediatamente. Se il segno − non è fra parentesi, non fa parte della base. Si calcola prima la potenza e poi il suo opposto.
<p class="formula">−<span class="pot">3<sup>2</sup></span> = −(3 · 3) = −9 &emsp; mentre &emsp; <span class="pot">(−3)<sup>2</sup></span> = (−3)(−3) = +9</p></div>
<p>Alcune potenze si incontrano spesso nei calcoli, e il loro valore si ricava direttamente dalla definizione e dal teorema sul segno.</p>
<ul>
<li><b>Esponente 1 oppure 0.</b> La potenza con esponente 1 è la base stessa, quindi conserva il segno, come <span class="pot">(−7)<sup>1</sup></span> = −7. La potenza con esponente 0 vale sempre 1, anche se la base è negativa, come <span class="pot">(−7)<sup>0</sup></span> = +1.</li>
<li><b>Base 0.</b> Per ogni <span class="mat"><i>n</i></span> ≥ 1 si ha <span class="pot">0<sup><span class="mat"><i>n</i></span></sup></span> = 0, perché tutti i fattori sono uguali a 0.</li>
<li><b>Base −1.</b> Il valore assoluto è sempre 1 e cambia soltanto il segno, quindi <span class="pot">(−1)<sup><span class="mat"><i>n</i></span></sup></span> = +1 se <span class="mat"><i>n</i></span> è pari e <span class="pot">(−1)<sup><span class="mat"><i>n</i></span></sup></span> = −1 se <span class="mat"><i>n</i></span> è dispari.</li>
</ul>

<h3>Le proprietà delle potenze</h3>
<p>Anche con le basi negative è possibile calcolare prodotti e quozienti di potenze senza sviluppare le singole potenze. In ℤ valgono infatti le cinque proprietà studiate in ℕ. Le dimostrazioni sono quelle del capitolo 1, perché usano soltanto la definizione di potenza e di quoziente e le proprietà commutativa e associativa della moltiplicazione, che valgono anche in ℤ. Come in ℕ, quando un esponente è 0 la sua base deve essere diversa da 0.</p>
<table class="tab"><tr><th>Proprietà</th><th>Esempio in ℤ</th></tr>
<tr><td><span class="pot"><i>a</i><sup><i>m</i></sup></span> · <span class="pot"><i>a</i><sup><i>n</i></sup></span> = <span class="pot"><i>a</i><sup><i>m</i>+<i>n</i></sup></span></td><td><span class="pot">(−2)<sup>3</sup></span> · <span class="pot">(−2)<sup>4</sup></span> = <span class="pot">(−2)<sup>7</sup></span></td></tr>
<tr><td><span class="pot"><i>a</i><sup><i>m</i></sup></span> : <span class="pot"><i>a</i><sup><i>n</i></sup></span> = <span class="pot"><i>a</i><sup><i>m</i>−<i>n</i></sup></span>, con <i>m</i> ≥ <i>n</i> e <i>a</i> ≠ 0</td><td><span class="pot">(−5)<sup>9</sup></span> : <span class="pot">(−5)<sup>6</sup></span> = <span class="pot">(−5)<sup>3</sup></span></td></tr>
<tr><td><span class="pot">(<span class="pot"><i>a</i><sup><i>m</i></sup></span>)<sup><i>n</i></sup></span> = <span class="pot"><i>a</i><sup><i>m</i>·<i>n</i></sup></span></td><td><span class="pot">[<span class="pot">(−3)<sup>2</sup></span>]<sup>4</sup></span> = <span class="pot">(−3)<sup>8</sup></span></td></tr>
<tr><td><span class="pot"><i>a</i><sup><i>n</i></sup></span> · <span class="pot"><i>b</i><sup><i>n</i></sup></span> = <span class="pot">(<i>a</i> · <i>b</i>)<sup><i>n</i></sup></span></td><td><span class="pot">(−4)<sup>3</sup></span> · <span class="pot">(+2)<sup>3</sup></span> = <span class="pot">(−8)<sup>3</sup></span></td></tr>
<tr><td><span class="pot"><i>a</i><sup><i>n</i></sup></span> : <span class="pot"><i>b</i><sup><i>n</i></sup></span> = <span class="pot">(<i>a</i> : <i>b</i>)<sup><i>n</i></sup></span>, con <i>b</i> ≠ 0 e |<i>a</i>| multiplo di |<i>b</i>|</td><td><span class="pot">(−18)<sup>5</sup></span> : <span class="pot">(+6)<sup>5</sup></span> = <span class="pot">(−3)<sup>5</sup></span></td></tr></table>
<p>Le proprietà precedenti richiedono che siano uguali le basi oppure gli esponenti. In un prodotto come <span class="pot">(−6)<sup>4</sup></span> · <span class="pot">6<sup>3</sup></span> non è uguale nessuno dei due, ma le basi sono <b>opposte</b>. In questo caso conviene prima renderle uguali, per mezzo del teorema seguente.</p>
<div class="regola"><b>Teorema · Potenze di numeri opposti</b>Siano <i>a</i> un numero intero diverso da 0 e <i>n</i> un numero naturale. Se <i>n</i> è <b>pari</b> <span class="mat"><span class="pot">(−<i>a</i>)<sup><i>n</i></sup></span> = <span class="pot"><i>a</i><sup><i>n</i></sup></span></span>, se <i>n</i> è <b>dispari</b> <span class="mat"><span class="pot">(−<i>a</i>)<sup><i>n</i></sup></span> = −<span class="pot"><i>a</i><sup><i>n</i></sup></span></span>.</div>
<p>Si scrive l'opposto di <span class="mat"><i>a</i></span> come prodotto di −1 per <span class="mat"><i>a</i></span>, in modo da separare il segno dalla base.</p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span><span class="mat"><span class="pot">(−<i>a</i>)<sup><i>n</i></sup></span> = <span class="pot">[(−1) · <i>a</i>]<sup><i>n</i></sup></span> = <span class="pot">(−1)<sup><i>n</i></sup></span> · <span class="pot"><i>a</i><sup><i>n</i></sup></span></span> <span class="perche">−<i>a</i> = (−1) · <i>a</i>; prodotto di potenze con lo stesso esponente.</span></li><li value="2" class="g8-fine">Se <i>n</i> è pari <span class="mat"><span class="pot">(−1)<sup><i>n</i></sup></span> = +1</span> e si ottiene <span class="mat"><span class="pot"><i>a</i><sup><i>n</i></sup></span></span>; se <i>n</i> è dispari <span class="mat"><span class="pot">(−1)<sup><i>n</i></sup></span> = −1</span> e si ottiene <span class="mat">−<span class="pot"><i>a</i><sup><i>n</i></sup></span></span>. <span class="perche">Segno di una potenza.</span><span class="fine-dim">□</span></li></ol></div>
<div class="esempio"><b>Esempio</b> Calcolare <span class="pot">(−6)<sup>4</sup></span> · <span class="pot">6<sup>3</sup></span>.
<ol class="passaggi">
<li>L'esponente 4 è pari, quindi si può cambiare il segno della base. &emsp; <span class="nw"><span class="pot">(−6)<sup>4</sup></span> = <span class="pot">6<sup>4</sup></span></span></li>
<li>Ora le basi sono uguali e si sommano gli esponenti. &emsp; <span class="nw"><span class="pot">6<sup>4</sup></span> · <span class="pot">6<sup>3</sup></span> = <span class="pot">6<sup>7</sup></span></span></li>
</ol></div>
<div class="esempio"><b>Esempio</b> Calcolare <span class="pot">(−6)<sup>5</sup></span> : <span class="pot">6<sup>2</sup></span>.
<ol class="passaggi">
<li>L'esponente 5 è dispari, quindi il segno − si “porta fuori” dalla potenza. &emsp; <span class="nw"><span class="pot">(−6)<sup>5</sup></span> = −<span class="pot">6<sup>5</sup></span></span></li>
<li>Il quoziente è negativo e si sottraggono gli esponenti. &emsp; <span class="nw">−<span class="pot">6<sup>5</sup></span> : <span class="pot">6<sup>2</sup></span> = −<span class="pot">6<sup>3</sup></span></span></li>
</ol></div>

<div class="curiosita" data-img="lampadina" data-titolo="Acceso, spento, acceso… le potenze di −1">
<p>Si immagini una lampadina comandata da un interruttore. Ogni volta che premi il pulsante, lo stato si inverte. Se +1 vuol dire “accesa” e −1 “spenta”, premere il pulsante equivale a moltiplicare per −1.</p>
<p>Partendo da accesa (+1), dopo <span class="mat"><i>n</i></span> pressioni la lampadina è nello stato <span class="mat"><span class="pot">(−1)<sup><i>n</i></sup></span></span>. Dopo 2, 4, 6, … pressioni è di nuovo accesa (+1), dopo 1, 3, 5, … pressioni è spenta (−1). Quindi, per sapere come sarà dopo 2027 pressioni, non serve contarle una per una. Basta osservare che 2027 è dispari, perciò <span class="pot">(−1)<sup>2027</sup></span> = −1 e la lampadina sarà spenta.</p>
<p>Questa “altalena” dei segni si usa spesso in matematica e in informatica per indicare qualcosa che si alterna, come i turni di due giocatori.</p>
</div>
`},

  { n: 5, id: "p5", titolo: "Le espressioni con i numeri interi", html: `
<p>Un'espressione con i numeri interi si calcola seguendo le stesse precedenze stabilite in ℕ. A ogni passaggio, però, bisogna determinare anche il <b>segno</b> del risultato, applicando le regole studiate nei paragrafi precedenti per l'addizione algebrica, per il prodotto e il quoziente e per le potenze. La maggior parte degli errori nasce proprio dai segni, e per questo conviene eseguire pochi calcoli alla volta.</p>
<div class="regola"><b>Regola</b>Si calcolano prima le espressioni nelle parentesi tonde, poi nelle quadre, poi nelle graffe. All'interno di ogni parentesi si calcolano prima le potenze, poi moltiplicazioni e divisioni nell'ordine in cui compaiono, infine le addizioni algebriche.</div>

<h3>Un esempio passo passo</h3>
<div class="esempio"><b>Esempio</b> Calcolare [<span class="pot">(−2)<sup>3</sup></span> + 5] · (−4) − <span class="pot">(−6)<sup>2</sup></span> : 9.
<ol class="passaggi">
<li>Nella parentesi quadra c'è una potenza con base negativa ed esponente dispari, quindi il risultato è negativo. &emsp; <span class="nw"><span class="pot">(−2)<sup>3</sup></span> = <span class="c1">−8</span></span></li>
<li>Si fa l'addizione algebrica nella parentesi. &emsp; <span class="nw">[<span class="c1">−8</span> + 5] = <span class="c2">−3</span></span></li>
<li>Fuori dalle parentesi resta una potenza con base negativa ed esponente pari, che è positiva. &emsp; <span class="nw"><span class="pot">(−6)<sup>2</sup></span> = <span class="c3">+36</span></span></li>
<li>Si fanno moltiplicazione e divisione con la regola del prodotto dei segni. <span class="perche">Meno per meno dà più, più diviso più dà più.</span> &emsp; <span class="nw">(<span class="c2">−3</span>) · (−4) = +12 &emsp; <span class="c3">36</span> : 9 = 4</span></li>
<li>Resta l'addizione algebrica finale. &emsp; <span class="nw">+12 − 4 = +8</span></li>
</ol></div>

<div class="attenzione"><b>Attenzione</b>Un segno meno davanti a una potenza senza parentesi non fa parte della base. Per esempio −<span class="pot">2<sup>4</sup></span> = −16, mentre <span class="pot">(−2)<sup>4</sup></span> = +16. Allo stesso modo −<span class="pot">(−3)<sup>2</sup></span> = −9, perché prima si calcola la potenza (+9) e poi si cambia il segno.</div>

<h3>Le espressioni letterali con i numeri interi</h3>
<p>Per calcolare il valore di un'espressione letterale si sostituisce a ogni lettera il numero assegnato. Se il numero è negativo va <b>sempre scritto tra parentesi</b>, perché il segno − fa parte del numero e deve essere coinvolto in tutte le operazioni che riguardano la lettera, in particolare nelle potenze.</p>
<div class="esempio"><b>Esempio</b> Calcolare <span class="mat"><span class="pot"><i>a</i><sup>2</sup></span> − 3<i>b</i></span> per <span class="mat"><i>a</i> = −5</span> e <span class="mat"><i>b</i> = −2</span>.
<ol class="passaggi">
<li>Si sostituiscono i valori, ciascuno tra parentesi. &emsp; <span class="nw"><span class="pot">(<span class="c1">−5</span>)<sup>2</sup></span> − 3 · (<span class="c2">−2</span>)</span></li>
<li>Si calcola la potenza. <span class="perche">Base negativa ed esponente pari, quindi risultato positivo.</span> &emsp; <span class="nw">= +25 − 3 · (−2)</span></li>
<li>Si fa la moltiplicazione. &emsp; <span class="nw">= +25 + 6</span></li>
<li>Si somma. &emsp; <span class="nw">= +31</span></li>
</ol></div>
<div class="attenzione"><b>Attenzione</b>Senza parentesi si scriverebbe −<span class="pot">5<sup>2</sup></span> al posto di <span class="pot">(−5)<sup>2</sup></span>. Ma −<span class="pot">5<sup>2</sup></span> vale −25, e il risultato sarebbe sbagliato.</div>

<h3>Dalle parole alle espressioni</h3>
<p>Le espressioni con i numeri interi descrivono in modo naturale le situazioni in cui una grandezza aumenta e diminuisce, come il saldo di un conto, una temperatura o una quota. Un aumento si traduce con un'addizione, una diminuzione con una sottrazione, e l'ordine delle operazioni è quello in cui avvengono le variazioni.</p>
<div class="esempio"><b>Esempio</b> La temperatura è di −3 °C, sale di 7 gradi e poi scende di 9 gradi. Qual è la temperatura finale?
<ol class="passaggi">
<li>Si traduce il testo in un'espressione. <span class="perche">“Sale di 7” si traduce con + 7, “scende di 9” con − 9.</span> &emsp; <span class="nw">−3 + 7 − 9</span></li>
<li>Si calcola da sinistra a destra. &emsp; <span class="nw">= +4 − 9 = −5</span></li>
</ol>La temperatura finale è di −5 °C.</div>
`},

  { n: 6, id: "p6", titolo: "Uguaglianze, disuguaglianze e leggi di monotonia", html: `
<p>Una scrittura come <span class="mat"><i>a</i> = <i>b</i></span> è un'<b>uguaglianza</b>, una scrittura come <span class="mat"><i>a</i> &lt; <i>b</i></span> o <span class="mat"><i>a</i> &gt; <i>b</i></span> è una <b>disuguaglianza</b>. In entrambi i casi ciò che è scritto a sinistra del simbolo si chiama <b>primo membro</b>, ciò che è scritto a destra <b>secondo membro</b>.</p>
<p>Se due bambini hanno 8 e 11 anni, il primo è più giovane del secondo e lo sarà anche tra cinque anni, quando le età saranno 13 e 16. La relazione tra due numeri si conserva, quindi, se si aggiunge a entrambi la stessa quantità. Ci si può chiedere se accada lo stesso quando i due numeri si moltiplicano per uno stesso fattore, che può essere anche negativo. Rispondono a queste domande le <b>leggi di monotonia</b>, una per l'addizione e una per la moltiplicazione. In tutto il paragrafo <span class="mat"><i>a</i></span>, <span class="mat"><i>b</i></span> e <span class="mat"><i>c</i></span> indicano numeri interi.</p>
<figure class="fig-testo" data-img="bilancia"><figcaption>Una bilancia in equilibrio resta in equilibrio se si aggiunge lo stesso peso sui due piatti.</figcaption></figure>
<h3>Prima legge di monotonia</h3>
<div class="regola"><b>Teorema · Prima legge di monotonia</b>Un'uguaglianza o una disuguaglianza vera resta vera, con lo stesso verso, se ai due membri si <b>aggiunge uno stesso numero</b>.
<ol><li>Se <span class="mat"><i>a</i> = <i>b</i></span>, allora <span class="mat"><i>a</i> + <i>c</i> = <i>b</i> + <i>c</i></span>.</li>
<li>Se <span class="mat"><i>a</i> &lt; <i>b</i></span>, allora <span class="mat"><i>a</i> + <i>c</i> &lt; <i>b</i> + <i>c</i></span>.</li></ol></div>
<p>Il caso dell'uguaglianza è immediato. Per la disuguaglianza si confrontano i due membri per mezzo della loro differenza, come nel paragrafo 2.</p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Se <span class="mat"><i>a</i> = <i>b</i></span>, le scritture <span class="mat"><i>a</i> + <i>c</i></span> e <span class="mat"><i>b</i> + <i>c</i></span> indicano la somma degli stessi due numeri, quindi <span class="mat"><i>a</i> + <i>c</i> = <i>b</i> + <i>c</i></span>. <span class="perche">La somma di due numeri è unica.</span></li><li value="2">Se <i>a</i> &lt; <i>b</i>, la differenza <i>b</i> − <i>a</i> è positiva. <span class="perche">Confronto con la differenza (paragrafo 2).</span></li><li value="3">(<i>b</i> + <i>c</i>) − (<i>a</i> + <i>c</i>) = <i>b</i> − <i>a</i>, quindi anche questa differenza è positiva. <span class="perche">Proprietà invariantiva della sottrazione.</span></li><li value="4" class="g8-fine">Perciò <i>a</i> + <i>c</i> &lt; <i>b</i> + <i>c</i>. <span class="perche">Confronto con la differenza.</span><span class="fine-dim">□</span></li></ol></div>
<div class="esempio"><b>Esempio</b>Da −4 &lt; +6, aggiungendo −9 ai due membri, si ottiene −4 + (−9) &lt; +6 + (−9), cioè −13 &lt; −3, che è vera.</div>
<p>La legge si può interpretare anche sulla retta. Aggiungere <span class="mat"><i>c</i></span> ai due membri significa spostare i due punti dello stesso numero di unità e nello stesso verso, quindi il punto che si trovava a sinistra resta a sinistra.</p>

<h3>Seconda legge di monotonia per le uguaglianze</h3>
<div class="regola"><b>Teorema · Seconda legge per le uguaglianze</b>Un'uguaglianza vera resta vera se i due membri si <b>moltiplicano per uno stesso numero</b>.
<p class="formula">se &ensp;<i>a</i> = <i>b</i>, &ensp;allora &ensp;<i>a</i> · <i>c</i> = <i>b</i> · <i>c</i></p></div>
<p>Se <span class="mat"><i>a</i> = <i>b</i></span>, infatti, le scritture <span class="mat"><i>a</i> · <i>c</i></span> e <span class="mat"><i>b</i> · <i>c</i></span> indicano il prodotto degli stessi due numeri. Nelle applicazioni si sceglie <span class="mat"><i>c</i></span> <b>diverso da 0</b>, perché moltiplicando per 0 si ottiene sempre 0 = 0, un'uguaglianza vera che non contiene più alcuna informazione su <span class="mat"><i>a</i></span> e <span class="mat"><i>b</i></span>.</p>
<div class="esempio"><b>Esempio</b>Da 15 = 9 + 6, moltiplicando per −3, si ottiene 15 · (−3) = (9 + 6) · (−3). Entrambi i membri valgono −45.</div>

<h3>Seconda legge di monotonia per le disuguaglianze</h3>
<p>Con le disuguaglianze la situazione è diversa, perché il risultato dipende dal segno del fattore. Se si parte da 3 &lt; 7 e si moltiplica per 2 si ottengono 6 e 14, che sono nello stesso ordine. Se invece si moltiplica per −2 si ottengono −6 e −14, e ora è il primo numero a essere maggiore.</p>
<div class="regola et-lunga"><b>Teorema · Seconda legge per le disuguaglianze</b>Se si moltiplicano i due membri di una disuguaglianza vera per uno stesso numero <b>positivo</b>, si ottiene una disuguaglianza vera con lo <b>stesso verso</b>. Se si moltiplicano per uno stesso numero <b>negativo</b>, si ottiene una disuguaglianza vera con il <b>verso cambiato</b>.
<ol><li>Se <span class="mat"><i>a</i> &lt; <i>b</i></span> e <span class="mat"><i>c</i> &gt; 0</span>, allora <span class="mat"><i>a</i> · <i>c</i> &lt; <i>b</i> · <i>c</i></span>.</li>
<li>Se <span class="mat"><i>a</i> &lt; <i>b</i></span> e <span class="mat"><i>c</i> &lt; 0</span>, allora <span class="mat"><i>a</i> · <i>c</i> &gt; <i>b</i> · <i>c</i></span>.</li></ol></div>
<div class="esempio"><b>Esempio</b>Da +3 &lt; +7, moltiplicando per +2, si ottiene +6 &lt; +14. Il verso resta lo stesso.<br>
Da +3 &lt; +7, moltiplicando per −2, si ottiene −6 &gt; −14. Il verso cambia da &lt; a &gt;.</div>
<p>Il cambio di verso si può osservare anche sulla retta. Moltiplicare per −1 significa sostituire ogni numero con il suo opposto, cioè ogni punto con il suo simmetrico rispetto all'origine. Dei due punti, quello che prima si trovava più a destra si trova ora più a sinistra, e l'ordine risulta invertito.</p>
<div class="attenzione"><b>Attenzione</b>Nella seconda legge per le disuguaglianze il numero <i>c</i> non può essere 0. Da 2 &lt; 5, moltiplicando per 0, si ottiene 0 = 0, che non è una disuguaglianza.</div>
<div class="anim" data-anim="monotonia" data-titolo="Moltiplicare una disuguaglianza — quando cambia il verso?"></div>
<div class="approfondimento"><b>Un passo in più · Perché il verso cambia con i numeri negativi</b>
<p>Per confrontare <span class="mat"><i>a</i> · <i>c</i></span> e <span class="mat"><i>b</i> · <i>c</i></span> si studia il segno della loro differenza, che dipende dal segno di <span class="mat"><i>c</i></span>.</p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Se <i>a</i> &lt; <i>b</i>, la differenza <i>b</i> − <i>a</i> è positiva. <span class="perche">Confronto con la differenza (paragrafo 2).</span></li><li value="2"><i>b</i> · <i>c</i> − <i>a</i> · <i>c</i> = (<i>b</i> − <i>a</i>) · <i>c</i> <span class="perche">Proprietà distributiva.</span></li><li value="3">Se <i>c</i> è positivo, il prodotto (<i>b</i> − <i>a</i>) · <i>c</i> è positivo, quindi <i>a</i> · <i>c</i> &lt; <i>b</i> · <i>c</i>. <span class="perche">I due fattori sono concordi; confronto con la differenza.</span></li><li value="4" class="g8-fine">Se <i>c</i> è negativo, il prodotto (<i>b</i> − <i>a</i>) · <i>c</i> è negativo e il suo opposto <i>a</i> · <i>c</i> − <i>b</i> · <i>c</i> è positivo, quindi <i>b</i> · <i>c</i> &lt; <i>a</i> · <i>c</i>, cioè <i>a</i> · <i>c</i> &gt; <i>b</i> · <i>c</i>. <span class="perche">I due fattori sono discordi; confronto con la differenza.</span><span class="fine-dim">□</span></li></ol></div></div>

<h3>Le leggi di cancellazione</h3>
<p>Le leggi di monotonia permettono di aggiungere un addendo o un fattore ai due membri. Spesso serve il procedimento contrario, cioè eliminare un addendo o un fattore che compare in entrambi. Lo consentono le leggi inverse, chiamate <b>leggi di cancellazione</b>, che si possono considerare come leggi di monotonia per la sottrazione e per la divisione.</p>
<div class="regola"><b>Teorema · Prima legge di cancellazione</b>Un addendo uguale nei due membri si può eliminare.
<ol><li>Se <span class="mat"><i>a</i> + <i>c</i> = <i>b</i> + <i>c</i></span>, allora <span class="mat"><i>a</i> = <i>b</i></span>.</li>
<li>Se <span class="mat"><i>a</i> + <i>c</i> &lt; <i>b</i> + <i>c</i></span>, allora <span class="mat"><i>a</i> &lt; <i>b</i></span>.</li></ol></div>
<div class="esempio"><b>Esempio</b>Da 9 + 4 = 7 + 2 + 4 si ottiene 9 = 7 + 2.<br>
Da 3 − 8 &lt; 5 − 8 si ottiene 3 &lt; 5.</div>
<div class="regola"><b>Teorema · Seconda legge di cancellazione</b>Un fattore uguale nei due membri e <b>diverso da 0</b> si può eliminare. In una disuguaglianza, se il fattore è negativo, il verso cambia.
<ol><li>Se <span class="mat"><i>a</i> · <i>c</i> = <i>b</i> · <i>c</i></span> e <span class="mat"><i>c</i> ≠ 0</span>, allora <span class="mat"><i>a</i> = <i>b</i></span>.</li>
<li>Se <span class="mat"><i>a</i> · <i>c</i> &lt; <i>b</i> · <i>c</i></span> e <span class="mat"><i>c</i> &gt; 0</span>, allora <span class="mat"><i>a</i> &lt; <i>b</i></span>.</li>
<li>Se <span class="mat"><i>a</i> · <i>c</i> &lt; <i>b</i> · <i>c</i></span> e <span class="mat"><i>c</i> &lt; 0</span>, allora <span class="mat"><i>a</i> &gt; <i>b</i></span>.</li></ol></div>
<div class="esempio"><b>Esempio</b>Da 12 · 5 = (8 + 4) · 5 si ottiene 12 = 8 + 4.<br>
Da (−2) · 6 &lt; (−2) · 1 si ottiene 6 &gt; 1. Il fattore −2 è negativo, quindi il verso cambia.</div>
<div class="attenzione"><b>Attenzione</b>Un fattore 0 non si può “cancellare”. Infatti 0 · 3 = 0 · 7 è vera, ma 3 = 7 è falsa.</div>
<div class="approfondimento"><b>Un passo in più · Le dimostrazioni delle leggi di cancellazione</b>
<p><b>Prima legge di cancellazione</b></p>
<p>Per eliminare l'addendo <span class="mat"><i>c</i></span> si aggiunge a entrambi i membri il suo opposto.</p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Si aggiunge −<i>c</i> ai due membri. L'uguaglianza, o la disuguaglianza, resta vera. <span class="perche">Prima legge di monotonia.</span></li><li value="2" class="g8-fine"><i>a</i> + <i>c</i> + (−<i>c</i>) = <i>a</i> e <i>b</i> + <i>c</i> + (−<i>c</i>) = <i>b</i>. Quindi <i>a</i> = <i>b</i> nel primo caso e <i>a</i> &lt; <i>b</i> nel secondo. <span class="perche">La somma di due numeri opposti è 0.</span><span class="fine-dim">□</span></li></ol></div>
<p><b>Seconda legge di cancellazione</b></p>
<p>Come per la seconda legge di monotonia, si trasporta il confronto sulla differenza tra i due membri e si raccoglie il fattore <span class="mat"><i>c</i></span>.</p>
<div class="g8-dim"><ol class="passaggi g8-dl"><li value="1" class="g8-dimprima"><span class="g8-dimq">Dim.</span><span class="g8-dn">1.</span>Se <i>a</i> · <i>c</i> = <i>b</i> · <i>c</i>, allora (<i>a</i> − <i>b</i>) · <i>c</i> = <i>a</i> · <i>c</i> − <i>b</i> · <i>c</i> = 0. Poiché <i>c</i> ≠ 0, deve essere <i>a</i> − <i>b</i> = 0, cioè <i>a</i> = <i>b</i>. <span class="perche">Proprietà distributiva e legge di annullamento del prodotto.</span></li><li value="2">Se <i>a</i> · <i>c</i> &lt; <i>b</i> · <i>c</i>, allora (<i>b</i> − <i>a</i>) · <i>c</i> = <i>b</i> · <i>c</i> − <i>a</i> · <i>c</i> è positivo, quindi <i>b</i> − <i>a</i> e <i>c</i> sono concordi. <span class="perche">Confronto con la differenza; un prodotto è positivo solo se i due fattori sono concordi.</span></li><li value="3" class="g8-fine">Se <i>c</i> è positivo, anche <i>b</i> − <i>a</i> è positivo, cioè <i>a</i> &lt; <i>b</i>. Se <i>c</i> è negativo, anche <i>b</i> − <i>a</i> è negativo, quindi il suo opposto <i>a</i> − <i>b</i> è positivo, cioè <i>a</i> &gt; <i>b</i>. <span class="perche">Confronto con la differenza.</span><span class="fine-dim">□</span></li></ol></div></div>

<div class="attenzione"><b>Attenzione</b>Elevare al quadrato i due membri <b>non</b> è una legge di monotonia. Per esempio −5 &lt; 2, ma <span class="pot">(−5)<sup>2</sup></span> = 25 è maggiore di <span class="pot">2<sup>2</sup></span> = 4.</div>
<p>L'applicazione più importante delle leggi di monotonia e di cancellazione è la ricerca di un numero sconosciuto. A partire da un'uguaglianza è possibile ricavarne il valore, a partire da una disuguaglianza si può stabilire in quale parte della retta si trova.</p>
<div class="esempio"><b>Esempio</b> Quale numero intero <i>x</i> verifica l'uguaglianza <i>x</i> + 7 = 3?
<ol class="passaggi">
<li>Si aggiunge −7 ai due membri. <span class="perche">Prima legge di monotonia.</span> &emsp; <span class="nw"><i>x</i> + 7 − 7 = 3 − 7</span></li>
<li>Si calcola. <span class="perche">Controllo. −4 + 7 = 3.</span> &emsp; <span class="nw"><i>x</i> = −4</span></li>
</ol></div>
<div class="esempio"><b>Esempio</b> Quali numeri interi <i>x</i> verificano la disuguaglianza −3<i>x</i> &lt; 12?
<ol class="passaggi">
<li>Si scrive 12 come prodotto con il fattore −3. &emsp; <span class="nw">(−3) · <i>x</i> &lt; (−3) · (−4)</span></li>
<li>Si elimina il fattore −3, che è negativo, quindi il verso cambia. <span class="perche">Seconda legge di cancellazione.</span> &emsp; <span class="nw"><i>x</i> &gt; −4</span></li>
</ol>I numeri cercati sono tutti gli interi maggiori di −4, cioè −3, −2, −1, 0, 1, …</div>

<div class="curiosita" data-img="specchio" data-titolo="Lo specchio dei numeri">
<p>Si immagini uno specchio verticale appoggiato sullo 0 della retta dei numeri. Il riflesso di +5 è −5, quello di −2 è +2. Ogni numero si riflette nel suo opposto.</p>
<p>Ora guarda due numeri, per esempio 2 &lt; 5. Il numero 5 è più lontano dallo 0 di quanto lo sia 2, quindi il suo riflesso −5 finisce più a sinistra di −2, che è il riflesso di 2. Si ha −5 &lt; −2, cioè l'ordine si è <b>rovesciato</b>.</p>
<p>Anche negli specchi veri accade qualcosa di simile, perché la destra e la sinistra si scambiano. Per questo sul cofano delle ambulanze la scritta è stampata al contrario, così chi la vede nello specchietto retrovisore la legge nel verso giusto.</p>
</div>
`}
  ]
};
