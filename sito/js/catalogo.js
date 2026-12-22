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
     numerazione: true → i capitoli prendono i numeri dall'ordine dei suoi piani (vedi app.js); nei piani e nelle note si
       scrivono sempre gli id e i numeri dello scientifico, che il sito traduce da solo.
     articolazioni: dal terzo anno il percorso si divide (es. Trasporti e logistica). */
  indirizzi: [
    { id: "scientifico",       nome: "Liceo Scientifico",                       breve: "Scientifico",          anni: 5, tema: "scientifico" },
    { id: "scienze-applicate", nome: "Liceo Scientifico – Scienze applicate",   breve: "Scienze applicate",    anni: 5, tema: "scienze-applicate" },
    { id: "tred",              nome: "Liceo TRED (Transizione Ecologica e Digitale)", breve: "TRED", anni: 4, numerazione: true, tema: "tred" },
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
        { nome: "Liceo TRED (Transizione Ecologica e Digitale)", percorsi: ["tred"] },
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
    titolare: "prof. Rocco Santangelo",      /* chi gestisce il sito (informativa privacy); diventerà la scuola dopo l'autorizzazione */
    contatto: "",                            /* email pubblica del titolare: finché è vuota il sito scrive «da inserire» */
    privacyAggiornata: "21/12/2026",
    scuola: "",
    aggiornamento: "21/12/2026",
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
    cap15: "in revisione",
    cap16: "in revisione",
    cap17: "in revisione",
    cap18: "in revisione",
    s2: "in revisione",
    g5: "in revisione",
    g6: "in revisione",
    g7: "in revisione",
    g8: "in revisione",
    cap19: "in revisione",
    cap20: "in revisione",
    cap21: "in revisione",
    cap22: "in revisione",
    cap23: "in revisione",
    cap24: "in revisione",
    cap25: "in revisione",
    cap26: "in revisione",
    cap27: "in revisione",
    s3: "in revisione",
    cap28: "in revisione",
    cap29: "in revisione",
    cap30: "in revisione",
    cap31: "in revisione",
    cap32: "in revisione",
    s4: "in revisione",
    s5: "in revisione",
    g10: "in revisione",
    g11: "in revisione",
    cap33: "in revisione",
    cap34: "in revisione",
    cap35: "in revisione",
    cap36: "in revisione",
    cap37: "in revisione",
    cap38: "in revisione",
    cap39: "in revisione",
    cap40: "in revisione",
    cap41: "in revisione",
    cap42: "in revisione",
    g12: "in revisione",
    s6: "in revisione"
  },

  /* ---------- ESAMI DI STATO ----------
     Le prove si vedono nell'elenco dalla più recente; una prova è pronta quando esiste js/esami-<id>.js (incluso in index.html). */
  esami: {
    titolo: "Esami di Stato",
    sottotitolo: "In questa pagina trovi le seconde prove di matematica assegnate negli ultimi anni agli studenti del liceo scientifico e dell'opzione scienze applicate. Prova prima a risolverle per conto tuo, poi confronta il tuo lavoro con gli svolgimenti.",
    sommario: "Le seconde prove degli ultimi anni · Sessioni ordinaria, suppletiva e straordinaria · Svolgimenti nel dettaglio, con grafici interattivi",
    prove: [
      { id: "2026-ordinaria", anno: 2026, sessione: "Ordinaria", stato: "in revisione", data: "19 giugno 2026" },
      { id: "2025-ordinaria", anno: 2025, sessione: "Ordinaria", stato: "in revisione", data: "19 giugno 2025" },
      { id: "2025-suppletiva", anno: 2025, sessione: "Suppletiva", stato: "in revisione" },
      { id: "2025-straordinaria", anno: 2025, sessione: "Straordinaria", stato: "in revisione" },
      { id: "2024-ordinaria", anno: 2024, sessione: "Ordinaria", stato: "in revisione" },
      { id: "2024-suppletiva", anno: 2024, sessione: "Suppletiva", stato: "in revisione" },
      { id: "2024-straordinaria", anno: 2024, sessione: "Straordinaria", stato: "in revisione" },
      { id: "2023-ordinaria", anno: 2023, sessione: "Ordinaria", stato: "in revisione" },
      { id: "2023-suppletiva", anno: 2023, sessione: "Suppletiva", stato: "in revisione" },
      { id: "2023-straordinaria", anno: 2023, sessione: "Straordinaria", stato: "in revisione" }
    ]
  },

  /* ---------- PIANI: capitoli di ogni disciplina per percorso e anno ----------
     Chiave: "<percorso>-<anno>" (percorso = indirizzo, oppure articolazione dal 3° anno).
     Un capitolo pronto si indica con il suo id ("cap1"); uno in preparazione con { titolo }.
     Più percorsi possono puntare allo stesso piano (vedi "usa").
     Ordine in ogni anno: prima i capitoli con il numero, poi quelli S, poi quelli G (decisione del docente, 22/12/2026). */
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
            "cap16",
            "cap17",
            "cap18"] },
          { titolo: "Dati e previsioni", capitoli: [
            "s2"] },
          { titolo: "Geometria", capitoli: [
            "g5",
            "g6",
            "g7",
            "g8"] }
        ] },
      "scienze-applicate-2": { usa: "scientifico-2" },
      "scientifico-3": {
        parti: [
          { titolo: "Relazioni e funzioni", capitoli: [
            "cap19",
            "cap20",
            "cap21",
            "cap22",
            "cap23",
            "cap24",
            "cap25",
            "cap26",
            "cap27"] },
          { titolo: "Dati e previsioni", capitoli: [
            "s3"] }
        ] },
      "scienze-applicate-3": { usa: "scientifico-3" },
      "scientifico-4": {
        parti: [
          { titolo: "Relazioni e funzioni", capitoli: [
            "cap28",
            "cap29",
            "cap30",
            "cap31",
            "cap32"] },
          { titolo: "Dati e previsioni", capitoli: [
            "s4",
            "s5"] },
          { titolo: "Geometria", capitoli: [
            "g10",
            "g11"] }
        ] },
      "scienze-applicate-4": { usa: "scientifico-4" },
      "scientifico-5": {
        esami: true,   /* in fondo all'indice la voce «Esami di Stato» (elenco in SCUOLA.esami) */
        parti: [
          { titolo: "Analisi", capitoli: [
            "cap33",
            "cap34",
            "cap35",
            "cap36",
            "cap37",
            "cap38",
            "cap39",
            "cap40",
            "cap41",
            "cap42"] },
          { titolo: "Dati e previsioni", capitoli: [
            "s6"] },
          { titolo: "Geometria", capitoli: [
            "g12"] }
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
            "s2"] },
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
            "s2"] },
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
      /* TRED (Transizione Ecologica e Digitale): i capitoli dello scientifico in 4 anni, secondo lo schema degli argomenti
         dato dal docente (22/12/2026). «note»: avvertenza facoltativa sotto un capitolo nell'indice. */
      "tred-1": {
        note: {
          cap10: "Comprende le equazioni di secondo grado e di grado superiore che si scompongono in fattori (paragrafo 4).",
          cap11: "Comprende le disequazioni di secondo grado e di grado superiore che si scompongono in fattori (paragrafo 5)." },
        parti: [
          { titolo: "Numeri, insiemi e relazioni", capitoli: ["cap1", "cap2", "cap3", "cap4", "cap5"] },
          { titolo: "Calcolo letterale", capitoli: ["cap6", "cap7", "cap8", "cap9"] },
          { titolo: "Equazioni, disequazioni e sistemi lineari", capitoli: ["cap10", "cap11", "cap12"] },
          { titolo: "Dati e previsioni", capitoli: ["s1"] },
          { titolo: "Geometria", capitoli: ["g1", "g2", "g3", "g4"] }
        ] },
      "tred-2": {
        note: {
          cap12: "Ripresa dal 1° anno.",
          cap21: "Prima delle coniche si svolgono i capitoli G5, G7 e G8 di geometria.",
          cap23: "Nei paragrafi 5 e 6 serve un breve richiamo alle trasformazioni dei grafici (capitolo 19, paragrafo 7).",
          cap24: "Nel paragrafo 5 serve un breve richiamo alle trasformazioni dei grafici (capitolo 19, paragrafo 7)." },
        parti: [
          { titolo: "Sistemi lineari e radicali", capitoli: ["cap12", "cap13"] },
          { titolo: "Piano cartesiano e retta", capitoli: ["cap14"] },
          { titolo: "Secondo grado e grado superiore", capitoli: ["cap15", "cap16", "cap17", "cap18"] },
          { titolo: "Geometria analitica: le coniche", capitoli: ["cap21", "cap22", "cap23", "cap24", "cap25"] },
          { titolo: "Geometria", capitoli: ["g5", "g6", "g7", "g8"] }
        ] },
      "tred-3": {
        note: {
          g10: "Approfondimento." },
        parti: [
          { titolo: "Funzioni e successioni", capitoli: ["cap19", "cap20"] },
          { titolo: "Esponenziali e logaritmi", capitoli: ["cap26", "cap27"] },
          { titolo: "Goniometria e trigonometria", capitoli: ["cap28", "cap29", "cap30", "cap31"] },
          { titolo: "Numeri complessi", capitoli: ["cap32"] },
          { titolo: "Limiti", capitoli: ["cap33", "cap34"] },
          { titolo: "Dati e previsioni", capitoli: ["s4"] },
          { titolo: "Geometria", capitoli: ["g10", "g11"] }
        ] },
      "tred-4": {
        esami: true,   /* la stessa voce «Esami di Stato», nell'ultimo anno del quadriennale */
        note: {
          s3: "Approfondimento.",
          g12: "Approfondimento." },
        parti: [
          { titolo: "Limiti e continuità", capitoli: ["cap35"] },
          { titolo: "Derivate e studio di funzione", capitoli: ["cap36", "cap37", "cap38", "cap39"] },
          { titolo: "Integrali ed equazioni differenziali", capitoli: ["cap40", "cap41", "cap42"] },
          { titolo: "Dati e previsioni", capitoli: ["s2", "s3", "s5", "s6"] },
          { titolo: "Geometria", capitoli: ["g12"] }
        ] }
    }
  }
};
