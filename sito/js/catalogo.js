/* =====================================================================
   CATALOGO DELLE DISPENSE (unico per tutto il sito)
   - Ogni dispensa (capitolo) esiste UNA volta sola: qui ci sono solo i
     "puntatori" che dicono in quali indirizzi e anni si usa.
   - STATO: "in revisione" → visibile solo ai docenti;
            "revisionata"  → visibile anche agli studenti.
   Per pubblicare un capitolo agli studenti basta cambiarne lo stato.
   ===================================================================== */
window.SCUOLA = {

  /* ---------- INDIRIZZI ----------
     anni: quanti anni dura il percorso.
     articolazioni: dal terzo anno il percorso si divide (es. Trasporti e logistica). */
  indirizzi: [
    { id: "scientifico",       nome: "Liceo Scientifico",                       breve: "Scientifico",          anni: 5, tema: "scientifico" },
    { id: "scienze-applicate", nome: "Liceo Scientifico – Scienze applicate",   breve: "Scienze applicate",    anni: 5, tema: "scienze-applicate" },
    { id: "tred",              nome: "Liceo TRED (quadriennale)",               breve: "TRED",                 anni: 4, tema: "tred" },
    { id: "linguistico",       nome: "Liceo Linguistico",                       breve: "Linguistico",          anni: 5, tema: "linguistico" },
    { id: "classico",          nome: "Liceo Classico",                          breve: "Classico",             anni: 5, tema: "classico" },
    { id: "artistico",         nome: "Liceo Artistico",                         breve: "Artistico",            anni: 5, tema: "artistico" },
    { id: "trasporti",         nome: "Istituto Trasporti e Logistica",          breve: "Trasporti e Logistica", anni: 5, tema: "trasporti",
      articolazioni: { da: 3, scelte: [
        { id: "logistica", nome: "Logistica",                    tema: "logistica" },
        { id: "navale",    nome: "Conduzione del mezzo navale",  tema: "navale" } ] } }
  ],

  /* ---------- DISCIPLINE ----------
     gruppi: come il docente vede gli indirizzi per questa disciplina
     (indirizzi che usano le stesse dispense stanno nello stesso gruppo). */
  discipline: [
    { id: "matematica", nome: "Matematica", simbolo: "∑", tema: "matematica",
      gruppi: [
        { nome: "Liceo Scientifico e Scienze applicate", percorsi: ["scientifico", "scienze-applicate"] },
        { nome: "Liceo TRED (quadriennale)",              percorsi: ["tred"] },
        { nome: "Liceo Linguistico, Classico e Artistico", percorsi: ["linguistico", "classico", "artistico"] },
        { nome: "Trasporti e Logistica – primo biennio",  percorsi: ["trasporti"], anni: [1, 2] },
        { nome: "Trasporti e Logistica – Logistica",      percorsi: ["logistica"], anni: [3, 4, 5] },
        { nome: "Trasporti e Logistica – Conduzione del mezzo navale", percorsi: ["navale"], anni: [3, 4, 5] }
      ] }
  ],

  /* ---------- NOTE SULLE DISPENSE (pagina "Note sulle dispense" e fondo dei PDF) ----------
     autori e scuola: si lasciano vuoti finché il gruppo di docenti non decide come firmare.
     segnalazioni: indirizzo di un modulo anonimo (es. Google Moduli) per segnalare un errore; vuoto = si avvisa il docente. */
  note: {
    autori: "",
    supervisore: "prof. Rocco Santangelo",   /* docente supervisore (art. 15, c. 2-bis, DL 112/2008) */
    scuola: "",
    aggiornamento: "07/12/2026",
    licenza: "CC BY-SA 4.0",
    licenzaLink: "https://creativecommons.org/licenses/by-sa/4.0/deed.it",
    segnalazioni: "",
    verificaAccessibilita: "30/11/2026"
  },

  /* ---------- STATO DI OGNI CAPITOLO ---------- */
  stato: {
    cap1: "in revisione",
    cap2: "in revisione",
    cap3: "in revisione",
    cap4: "in revisione",
    cap5: "in revisione",
    cap6: "in revisione",
    cap7: "in revisione",
    cap8: "in revisione",
    cap9: "in revisione",
    cap10: "in revisione",
    cap11: "in revisione",
    s1: "in revisione",
    g1: "in revisione",
    g2: "in revisione",
    g3: "in revisione",
    g4: "in revisione",
    cap12: "in revisione",
    cap13: "in revisione",
    cap14: "in revisione",
    cap15: "in revisione"
  },

  /* ---------- PIANI: capitoli di ogni disciplina per percorso e anno ----------
     Chiave: "<percorso>-<anno>" (percorso = indirizzo, oppure articolazione dal 3° anno).
     Un capitolo pronto si indica con il suo id ("cap1"); uno in preparazione con { titolo }.
     Più percorsi possono puntare allo stesso piano (vedi "usa"). */
  piani: {
    matematica: {
      "scientifico-1": {
        pdf: "pdf/matematica-primo-anno.pdf", pdfNome: "Matematica - Primo anno.pdf",
        parti: [
          { titolo: "Aritmetica e algebra", capitoli: ["cap1", "cap2", "cap3", "cap4", "cap5", "cap6", "cap7", "cap8", "cap9",
            "cap10", "cap11"] },
          { titolo: "Dati e previsioni", capitoli: ["s1"] },
          { titolo: "Geometria", capitoli: ["g1", "g2", "g3", "g4"] }
        ] },
      "scienze-applicate-1": { usa: "scientifico-1" },
      /* 2° anno: la numerazione continua dal 1° anno (algebra da 12, statistica da S2, geometria da G5) */
      "scientifico-2": {
        parti: [
          { titolo: "Aritmetica e algebra", capitoli: [
            "cap12",
            "cap13",
            "cap14",
            "cap15",
            { n: 16, titolo: "Le equazioni di grado superiore e i sistemi non lineari" },
            { n: 17, titolo: "Le disequazioni di secondo grado e di grado superiore" },
            { n: 18, titolo: "Equazioni e disequazioni irrazionali e con valori assoluti" }] },
          { titolo: "Dati e previsioni", capitoli: [
            { n: "S2", titolo: "Introduzione alla probabilità" }] },
          { titolo: "Geometria", capitoli: [
            { n: "G5", titolo: "La circonferenza e i poligoni inscritti e circoscritti" },
            { n: "G6", titolo: "L'equivalenza, i teoremi di Euclide e di Pitagora" },
            { n: "G7", titolo: "La proporzionalità e la similitudine" },
            { n: "G8", titolo: "Le trasformazioni geometriche" }] }
        ] },
      "scienze-applicate-2": { usa: "scientifico-2" },
      "scientifico-3": {
        parti: [
          { titolo: "Relazioni e funzioni", capitoli: [
            { n: 19, titolo: "Le funzioni e le loro proprietà" },
            { n: 20, titolo: "Successioni, progressioni e principio di induzione" },
            { n: 21, titolo: "La parabola" },
            { n: 22, titolo: "La circonferenza nel piano cartesiano" },
            { n: 23, titolo: "L'ellisse" },
            { n: 24, titolo: "L'iperbole" },
            { n: 25, titolo: "Le coniche e i luoghi geometrici" },
            { n: 26, titolo: "La funzione esponenziale" },
            { n: 27, titolo: "La funzione logaritmica" }] },
          { titolo: "Dati e previsioni", capitoli: [
            { n: "S3", titolo: "Statistica bivariata: regressione e correlazione" }] },
          { titolo: "Geometria", capitoli: [
            { n: "G9", titolo: "Lunghezza della circonferenza e area del cerchio" }] }
        ] },
      "scienze-applicate-3": { usa: "scientifico-3" },
      "scientifico-4": {
        parti: [
          { titolo: "Relazioni e funzioni", capitoli: [
            { n: 28, titolo: "Le funzioni goniometriche" },
            { n: 29, titolo: "Le formule goniometriche" },
            { n: 30, titolo: "Equazioni e disequazioni goniometriche" },
            { n: 31, titolo: "La trigonometria" },
            { n: 32, titolo: "I numeri complessi" }] },
          { titolo: "Dati e previsioni", capitoli: [
            { n: "S4", titolo: "Il calcolo combinatorio" },
            { n: "S5", titolo: "La probabilità condizionata e il teorema di Bayes" }] },
          { titolo: "Geometria", capitoli: [
            { n: "G10", titolo: "La geometria euclidea dello spazio" },
            { n: "G11", titolo: "Le trasformazioni geometriche nel piano cartesiano" }] }
        ] },
      "scienze-applicate-4": { usa: "scientifico-4" },
      "scientifico-5": {
        parti: [
          { titolo: "Analisi", capitoli: [
            { n: 33, titolo: "I limiti delle funzioni" },
            { n: 34, titolo: "Il calcolo dei limiti e la continuità" },
            { n: 35, titolo: "Le successioni e le serie" },
            { n: 36, titolo: "La derivata di una funzione" },
            { n: 37, titolo: "I teoremi del calcolo differenziale" },
            { n: 38, titolo: "Lo studio di una funzione" },
            { n: 39, titolo: "L'integrale indefinito" },
            { n: 40, titolo: "L'integrale definito" },
            { n: 41, titolo: "Le equazioni differenziali" }] },
          { titolo: "Geometria", capitoli: [
            { n: "G12", titolo: "La geometria analitica dello spazio" }] },
          { titolo: "Dati e previsioni", capitoli: [
            { n: "S6", titolo: "Le distribuzioni di probabilità" }] }
        ] },
      "scienze-applicate-5": { usa: "scientifico-5" },
      /* Linguistico, Classico, Artistico: dispense proprie, numerazione propria del gruppo (proposta da rivedere con il docente) */
      "linguistico-1": {
        parti: [
          { titolo: "Aritmetica e algebra", capitoli: [
            { n: 1, titolo: "I numeri naturali" },
            { n: 2, titolo: "I numeri interi" },
            { n: 3, titolo: "I numeri razionali e i numeri reali" },
            { n: 4, titolo: "Gli insiemi e la logica" },
            { n: 5, titolo: "Relazioni e funzioni" },
            { n: 6, titolo: "I monomi" },
            { n: 7, titolo: "I polinomi e i prodotti notevoli" },
            { n: 8, titolo: "Le equazioni lineari" }] },
          { titolo: "Dati e previsioni", capitoli: [
            { n: "S1", titolo: "Introduzione alla statistica" }] },
          { titolo: "Geometria", capitoli: [
            { n: "G1", titolo: "Gli enti geometrici fondamentali" },
            { n: "G2", titolo: "I triangoli" }] }
        ] },
      "classico-1": { usa: "linguistico-1" },
      "artistico-1": { usa: "linguistico-1" },
      "linguistico-2": {
        parti: [
          { titolo: "Aritmetica e algebra", capitoli: [
            { n: 9, titolo: "La scomposizione in fattori" },
            { n: 10, titolo: "Le frazioni algebriche e le equazioni fratte" },
            { n: 11, titolo: "Le disequazioni lineari" },
            { n: 12, titolo: "I sistemi lineari" },
            { n: 13, titolo: "Il piano cartesiano e la retta" },
            { n: 14, titolo: "I radicali" }] },
          { titolo: "Dati e previsioni", capitoli: [
            { n: "S2", titolo: "Introduzione alla probabilità" }] },
          { titolo: "Geometria", capitoli: [
            { n: "G3", titolo: "Perpendicolari e parallele" },
            { n: "G4", titolo: "I parallelogrammi e i trapezi" },
            { n: "G5", titolo: "La circonferenza" },
            { n: "G6", titolo: "L'equivalenza, i teoremi di Euclide e di Pitagora" }] }
        ] },
      "classico-2": { usa: "linguistico-2" },
      "artistico-2": { usa: "linguistico-2" },
      "linguistico-3": {
        parti: [
          { titolo: "Aritmetica e algebra", capitoli: [
            { n: 15, titolo: "Le equazioni di secondo grado" },
            { n: 16, titolo: "Le disequazioni di secondo grado" },
            { n: 17, titolo: "Equazioni di grado superiore e sistemi non lineari" }] },
          { titolo: "Relazioni e funzioni", capitoli: [
            { n: 18, titolo: "Le funzioni e le successioni" },
            { n: 19, titolo: "La parabola" },
            { n: 20, titolo: "La circonferenza nel piano cartesiano" },
            { n: 21, titolo: "L'ellisse e l'iperbole" }] },
          { titolo: "Geometria", capitoli: [
            { n: "G7", titolo: "La proporzionalità e la similitudine" }] }
        ] },
      "classico-3": { usa: "linguistico-3" },
      "artistico-3": { usa: "linguistico-3" },
      "linguistico-4": {
        parti: [
          { titolo: "Relazioni e funzioni", capitoli: [
            { n: 22, titolo: "Le funzioni esponenziali e logaritmiche" },
            { n: 23, titolo: "Le funzioni goniometriche" },
            { n: 24, titolo: "Equazioni goniometriche e trigonometria" }] },
          { titolo: "Dati e previsioni", capitoli: [
            { n: "S3", titolo: "Calcolo combinatorio e probabilità" }] },
          { titolo: "Geometria", capitoli: [
            { n: "G8", titolo: "La geometria dello spazio" }] }
        ] },
      "classico-4": { usa: "linguistico-4" },
      "artistico-4": { usa: "linguistico-4" },
      "linguistico-5": {
        parti: [
          { titolo: "Analisi", capitoli: [
            { n: 25, titolo: "Le funzioni reali e le loro proprietà" },
            { n: 26, titolo: "I limiti e la continuità" },
            { n: 27, titolo: "La derivata" },
            { n: 28, titolo: "Lo studio di una funzione" },
            { n: 29, titolo: "Cenni sugli integrali" }] },
          { titolo: "Dati e previsioni", capitoli: [
            { n: "S4", titolo: "Statistica e probabilità per leggere i dati" }] }
        ] },
      "classico-5": { usa: "linguistico-5" },
      "artistico-5": { usa: "linguistico-5" },
      /* Trasporti e Logistica: Linee guida degli istituti tecnici; biennio comune, poi articolazioni (proposta da rivedere) */
      "trasporti-1": {
        parti: [
          { titolo: "Aritmetica e algebra", capitoli: [
            { n: 1, titolo: "I numeri naturali e interi" },
            { n: 2, titolo: "I numeri razionali e reali, il calcolo approssimato" },
            { n: 3, titolo: "Gli insiemi e la logica" },
            { n: 4, titolo: "Relazioni e funzioni" },
            { n: 5, titolo: "Monomi e polinomi" },
            { n: 6, titolo: "Le equazioni e le disequazioni lineari" }] },
          { titolo: "Dati e previsioni", capitoli: [
            { n: "S1", titolo: "Statistica descrittiva" }] },
          { titolo: "Geometria", capitoli: [
            { n: "G1", titolo: "Gli enti geometrici e i triangoli" },
            { n: "G2", titolo: "Parallelismo, perpendicolarità e quadrilateri" }] }
        ] },
      "trasporti-2": {
        parti: [
          { titolo: "Aritmetica e algebra", capitoli: [
            { n: 7, titolo: "La scomposizione e le frazioni algebriche" },
            { n: 8, titolo: "I sistemi lineari" },
            { n: 9, titolo: "I radicali" },
            { n: 10, titolo: "Il piano cartesiano e la retta" },
            { n: 11, titolo: "Le equazioni di secondo grado" }] },
          { titolo: "Dati e previsioni", capitoli: [
            { n: "S2", titolo: "Introduzione alla probabilità" }] },
          { titolo: "Geometria", capitoli: [
            { n: "G3", titolo: "La circonferenza, Euclide e Pitagora" },
            { n: "G4", titolo: "Similitudine e trasformazioni" }] }
        ] },
      "logistica-3": {
        parti: [
          { titolo: "Aritmetica e algebra", capitoli: [
            { n: 12, titolo: "Equazioni e disequazioni di secondo grado e di grado superiore" },
            { n: 13, titolo: "Le funzioni e le loro proprietà" }] },
          { titolo: "Relazioni e funzioni", capitoli: [
            { n: 14, titolo: "Le coniche" },
            { n: 15, titolo: "Esponenziali e logaritmi" },
            { n: 16, titolo: "Le funzioni goniometriche" }] },
          { titolo: "Complementi di matematica", capitoli: [
            { n: "C1", titolo: "Complementi: grafi e reti di trasporto" }] }
        ] },
      "logistica-4": {
        parti: [
          { titolo: "Relazioni e funzioni", capitoli: [
            { n: 17, titolo: "Trigonometria e applicazioni" },
            { n: 18, titolo: "I limiti e la continuità" },
            { n: 19, titolo: "La derivata e lo studio di funzione" }] },
          { titolo: "Dati e previsioni", capitoli: [
            { n: "S3", titolo: "Calcolo combinatorio e probabilità" }] },
          { titolo: "Complementi di matematica", capitoli: [
            { n: "C2", titolo: "Complementi: ricerca operativa e programmazione lineare" }] }
        ] },
      "logistica-5": {
        parti: [
          { titolo: "Analisi", capitoli: [
            { n: 20, titolo: "Gli integrali" },
            { n: 21, titolo: "Le equazioni differenziali" }] },
          { titolo: "Dati e previsioni", capitoli: [
            { n: "S4", titolo: "Statistica inferenziale e distribuzioni di probabilità" }] }
        ] },
      "navale-3": {
        parti: [
          { titolo: "Aritmetica e algebra", capitoli: [
            { n: 12, titolo: "Equazioni e disequazioni di secondo grado e di grado superiore" },
            { n: 13, titolo: "Le funzioni e le loro proprietà" }] },
          { titolo: "Relazioni e funzioni", capitoli: [
            { n: 14, titolo: "Le coniche" },
            { n: 15, titolo: "Esponenziali e logaritmi" },
            { n: 16, titolo: "Le funzioni goniometriche" }] },
          { titolo: "Complementi di matematica", capitoli: [
            { n: "C1", titolo: "Complementi: vettori e trigonometria piana per la navigazione" }] }
        ] },
      "navale-4": {
        parti: [
          { titolo: "Relazioni e funzioni", capitoli: [
            { n: 17, titolo: "Trigonometria e applicazioni" },
            { n: 18, titolo: "I limiti e la continuità" },
            { n: 19, titolo: "La derivata e lo studio di funzione" }] },
          { titolo: "Dati e previsioni", capitoli: [
            { n: "S3", titolo: "Calcolo combinatorio e probabilità" }] },
          { titolo: "Complementi di matematica", capitoli: [
            { n: "C2", titolo: "Complementi: trigonometria sferica e navigazione" }] }
        ] },
      "navale-5": {
        parti: [
          { titolo: "Analisi", capitoli: [
            { n: 20, titolo: "Gli integrali" },
            { n: 21, titolo: "Le equazioni differenziali" }] },
          { titolo: "Dati e previsioni", capitoli: [
            { n: "S4", titolo: "Statistica inferenziale e distribuzioni di probabilità" }] }
        ] },
      "tred-1": { usa: "scientifico-1" }   // da verificare con la scansione del TRED
    }
  }
};
