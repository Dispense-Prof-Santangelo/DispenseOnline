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
      ] },
    /* simbolo con @ = icona di temi.js; simboliAnni = segno grande nelle schede degli anni; sigla = inizio degli id dei capitoli */
    { id: "fisica", nome: "Fisica", simbolo: "@atomo", tema: "fisica", sigla: "f", simboliAnni: ["F", "v", "E", "λ", "ħ"],
      gruppi: [
        { nome: "Liceo Scientifico e Scienze applicate", percorsi: ["scientifico", "scienze-applicate"] },
        { nome: "Liceo TRED (Transizione Ecologica e Digitale)", percorsi: ["tred"] },
        { nome: "Liceo Linguistico, Classico e Artistico", percorsi: ["linguistico", "classico", "artistico"], anni: [3, 4, 5] },
        { nome: "Trasporti e Logistica – primo biennio", percorsi: ["trasporti"], anni: [1, 2] }
      ] },
    /* ----- PROGETTI PON: sempre in fondo, separati dalle discipline curricolari (pon: true, corso unico senza indirizzi né anni) ----- */
    { id: "scacchi", nome: "Scacchi", simbolo: "@cavallo", tema: "scacchi", sigla: "sc", pon: true, gruppi: [], sotto: "Progetto PON, corso in 100 capitoli", palestra: "SCACCHI_PALESTRA",
      crediti: "<p>Le scacchiere e le serie di pezzi Scientifico, TRED, Linguistico, Classico, Artistico e Trasporti sono disegni originali di queste dispense (nel Linguistico le lettere vengono da Noto Sans CJK, licenza SIL OFL, e da DejaVu Sans). Le altre serie sono di autori diversi, con licenze libere, e sono riprodotte senza modifiche dal progetto Lichess.</p><ul class='crediti-lista'><li><b>Celtica</b> (Celtic), <b>Castello</b> (Fantasy) e <b>Slanciata</b> (Spatial), Maurizio Monge, licenza MIT</li><li><b>Torneo</b>, Colin M.L. Burnett, <a href='js/scacchi/pezzi/GPL-2.txt'>GPL 2 o successive</a>; su Wikimedia Commons anche CC BY-SA 3.0</li><li><b>Colorata</b>, RhosGFX, CC0</li><li><b>Carta</b> (Papercut), Nikolay Anzarov, CC BY 4.0</li><li><b>Stampa</b> (Chessnut), Alexis Luengas, Apache 2.0</li><li><b>Geometrica</b> (Totoy), Kosal Sen, CC BY 4.0</li><li><b>Merida</b>, Armando Hernandez Marroquin, <a href='js/scacchi/pezzi/GPL-2.txt'>GPL 2 o successive</a></li><li><b>Tonda</b> (MPChess), Maxime Chupin, <a href='js/scacchi/pezzi/GPL-3.txt'>GPL 3 o successive</a></li><li><b>Pirouetti</b>, pirouetti, e <b>Pixel</b>, therealqtpi, <a href='js/scacchi/pezzi/AGPL-3.txt'>AGPL 3 o successive</a></li></ul><p>Il computer contro cui si gioca è Stockfish 19, nella versione per browser <a href='https://github.com/nmrugg/stockfish.js' target='_blank' rel='noopener'>Stockfish.js 19.0.2</a>, licenza <a href='js/scacchi/motore/GPL-3.txt'>GPL 3</a>. I problemi dell'Esercitazione generale e quelli con il codice Lichess vengono dal database aperto di <a href='https://database.lichess.org' target='_blank' rel='noopener'>Lichess</a>, pubblicato con licenza CC0. L'ordine degli argomenti segue quello del corso di scacchi di Garry Kasparov; testi, esempi e spiegazioni sono scritti per queste dispense.</p>" }
  ],

  /* ---------- NOTE SULLE DISPENSE (pagina "Note sulle dispense" e fondo dei PDF) ----------
     autori e scuola: si lasciano vuoti finché il gruppo di docenti non decide come firmare.
     segnalazioni: indirizzo di un modulo anonimo (es. Google Moduli) per segnalare un errore; vuoto = si avvisa il docente. */
  note: {
    autori: "",
    supervisore: "prof. Rocco Santangelo",   /* docente supervisore (art. 15, c. 2-bis, DL 112/2008) */
    titolare: "prof. Rocco Santangelo",      /* chi gestisce il sito (informativa privacy); diventerà la scuola dopo l'autorizzazione */
    contatto: "",                            /* email pubblica del titolare: finché è vuota il sito scrive «da inserire» */
    privacyAggiornata: "30/12/2026",
    scuola: "",
    aggiornamento: "21/12/2026",
    licenza: "CC BY-SA 4.0",
    licenzaLink: "https://creativecommons.org/licenses/by-sa/4.0/deed.it",
    segnalazioni: "",
    verificaAccessibilita: "30/11/2026"
  },

  /* ---------- STATO DI OGNI CAPITOLO ---------- */
  stato: {
    sc1: "in revisione",
    sc2: "in revisione",
    sc3: "in revisione",
    sc4: "in revisione",
    sc5: "in revisione",
    sc6: "in revisione",
    sc7: "in revisione",
    sc8: "in revisione",
    sc9: "in revisione",
    sc10: "in revisione",
    sc11: "in revisione",
    sc12: "in revisione",
    sc13: "in revisione",
    sc14: "in revisione",
    sc15: "in revisione",
    sc16: "in revisione",
    sc17: "in revisione",
    sc18: "in revisione",
    sc19: "in revisione",
    sc20: "in revisione",
    sc21: "in revisione",
    sc22: "in revisione",
    sc23: "in revisione",
    sc24: "in revisione",
    sc26: "in revisione",
    sc25: "in revisione",
    sc27: "in revisione",
    sc28: "in revisione",
    sc29: "in revisione",
    sc30: "in revisione",
    sc31: "in revisione",
    sc32: "in revisione",
    sc33: "in revisione",
    sc36: "in revisione",
    sc34: "in revisione",
    sc35: "in revisione",
    sc37: "in revisione",
    sc38: "in revisione",
    sc39: "in revisione",
    sc40: "in revisione",
    sc41: "in revisione",
    sc42: "in revisione",
    sc43: "in revisione",
    sc44: "in revisione",
    sc45: "in revisione",
    sc46: "in revisione",
    sc47: "in revisione",
    sc48: "in revisione",
    sc49: "in revisione",
    sc50: "in revisione",
    sc51: "in revisione",
    sc52: "in revisione",
    sc53: "in revisione",
    sc54: "in revisione",
    sc55: "in revisione",
    sc56: "in revisione",
    sc57: "in revisione",
    sc58: "in revisione",
    sc59: "in revisione",
    sc60: "in revisione",
    sc61: "in revisione",
    sc62: "in revisione",
    sc63: "in revisione",
    sc64: "in revisione",
    sc65: "in revisione",
    sc66: "in revisione",
    sc67: "in revisione",
    sc68: "in revisione",
    sc69: "in revisione",
    sc70: "in revisione",
    sc71: "in revisione",
    sc72: "in revisione",
    sc73: "in revisione",
    sc74: "in revisione",
    sc75: "in revisione",
    sc76: "in revisione",
    sc77: "in revisione",
    sc78: "in revisione",
    sc79: "in revisione",
    sc80: "in revisione",
    sc81: "in revisione",
    sc82: "in revisione",
    sc83: "in revisione",
    sc84: "in revisione",
    sc85: "in revisione",
    sc86: "in revisione",
    sc87: "in revisione",
    sc88: "in revisione",
    sc89: "in revisione",
    sc91: "in revisione",
    sc92: "in revisione",
    sc93: "in revisione",
    sc94: "in revisione",
    sc95: "in revisione",
    sc96: "in revisione",
    sc97: "in revisione",
    sc90: "in revisione",
    sc98: "in revisione",
    sc99: "in revisione",
    sc100: "in revisione",
    "scacchi-esercitazione": "in revisione",   /* Esercitazione generale: computer e problemi */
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
    s6: "in revisione",
    f1: "in revisione",
    f2: "in revisione",
    f3: "in revisione",
    f4: "in revisione",
    f5: "in revisione",
    f6: "in revisione",
    f7: "in revisione",
    f8: "in revisione",
    f9: "in revisione",
    f10: "in revisione",
    f11: "in revisione",
    f12: "in revisione",
    f13: "in revisione",
    f14: "in revisione",
    f15: "in revisione",
    f16: "in revisione",
    f17: "in revisione",
    f18: "in revisione",
    f19: "in revisione",
    f20: "in revisione",
    f21: "in revisione",
    f22: "in revisione",
    f23: "in revisione",
    f24: "in revisione",
    f25: "in revisione",
    f26: "in revisione",
    f27: "in revisione",
    f28: "in revisione",
    f29: "in revisione",
    f30: "in revisione",
    f31: "in revisione",
    f32: "in revisione",
    f33: "in revisione",
    f34: "in revisione",
    f35: "in revisione",
    f36: "in revisione",
    f37: "in revisione",
    f38: "in revisione",
    f39: "in revisione",
    f40: "in revisione",
    f41: "in revisione",
    f42: "in revisione"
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

  /* ---------- CAPITOLI PREVISTI (non ancora scritti) ----------
     Titolo e argomenti, usati nell'indice con «in preparazione». Quando esiste il file del capitolo con lo stesso id, vale il file.
     Fisica: f1… scientifico, scienze applicate e TRED; fl1… linguistico, classico e artistico; ft1… trasporti (biennio).
     Scaletta PROPOSTA (22/12/2026), da confrontare con il testo ufficiale delle Indicazioni nazionali e da approvare. */
  previsti: {
    /* Scacchi (progetto PON): l'ordine segue le dispense di Kasparov e i capitoli del docente */
    sc1: { titolo: "La scacchiera, i pezzi e le mosse" },
    sc2: { titolo: "Lo scacco, il matto e la patta" },
    sc3: { titolo: "Altri matti fondamentali" },
    sc4: { titolo: "L'apertura (I): sviluppo e centro" },
    sc5: { titolo: "L'apertura (II): tempi e case giuste" },
    sc6: { titolo: "L'apertura (III): il centro e l'arrocco" },
    sc7: { titolo: "Re e pedone contro re" },
    sc8: { titolo: "Dopo l'apertura: il piano" },
    sc9: { titolo: "Il bilancio del materiale" },
    sc10: { titolo: "L'inchiodatura" },
    sc11: { titolo: "L'attacco di scoperta" },
    sc12: { titolo: "Il doppio attacco" },
    sc13: { titolo: "I doppi attacchi di cavallo e di pedone" },
    sc14: { titolo: "La deviazione" },
    sc15: { titolo: "Le combinazioni di doppio attacco" },
    sc16: { titolo: "L'inchiodatura e lo sgombero di linee" },
    sc17: { titolo: "Ostruzione, blocco, adescamento e raggi X" },
    sc18: { titolo: "Promozione, stallo e difesa" },
    sc19: { titolo: "Il materiale" },
    sc20: { titolo: "Alfiere e cavallo" },
    sc21: { titolo: "Gli alfieri" },
    sc22: { titolo: "La donna" },
    sc23: { titolo: "Le colonne aperte" },
    sc24: { titolo: "La torre in settima" },
    sc25: { titolo: "Le coppie di pezzi" },
    sc26: { titolo: "Torre e pezzo minore" },
    sc27: { titolo: "Gli attacchi all'arrocco (I)" },
    sc28: { titolo: "Gli attacchi all'arrocco (II)" },
    sc29: { titolo: "Gli attacchi all'arrocco (III)" },
    sc30: { titolo: "Gli attacchi all'arrocco (IV)" },
    sc31: { titolo: "I sacrifici autentici" },
    sc32: { titolo: "Strategia dei pedoni centrali" },
    sc33: { titolo: "Valore strategico dei pedoni" },
    sc34: { titolo: "Il pedone passato" },
    sc35: { titolo: "I finali di re e pedoni" },
    sc36: { titolo: "Alfiere o cavallo contro pedoni" },
    sc37: { titolo: "Finali di torre con pochi pedoni (I)" },
    sc38: { titolo: "Finali di torre con pochi pedoni (II)" },
    sc39: { titolo: "Finali di torre con pochi pedoni (III)" },
    sc40: { titolo: "Tecniche di manovra nei finali" },
    sc41: { titolo: "La donna nei finali" },
    sc42: { titolo: "Il cavallo nei finali" },
    sc43: { titolo: "Finali di alfiere contro cavallo" },
    sc44: { titolo: "Finali di alfieri di colore diverso" },
    sc45: { titolo: "Finali con alfieri dello stesso colore" },
    sc46: { titolo: "Finali con materiale diverso" },
    sc47: { titolo: "Il gioco d'attacco: i gambetti" },
    sc48: { titolo: "Il gioco posizionale e la partita chiusa" },
    sc49: { titolo: "Strategia: il blocco" },
    sc50: { titolo: "Il pedone arretrato" },
    sc51: { titolo: "I pedoni doppiati" },
    sc52: { titolo: "Il pedone isolato" },
    sc53: { titolo: "I pedoni sospesi" },
    sc54: { titolo: "La maggioranza di pedoni su un lato" },
    sc55: { titolo: "L'attacco di minoranza" },
    sc56: { titolo: "Il piccolo centro e il fianchetto" },
    sc57: { titolo: "Come si studiano le aperture" },
    sc58: { titolo: "La difesa Ungherese e la difesa dei due cavalli" },
    sc59: { titolo: "Il gambetto di re" },
    sc60: { titolo: "L'apertura Ponziani e la partita Viennese" },
    sc61: { titolo: "La difesa Petrov e l'apertura dei tre cavalli" },
    sc62: { titolo: "La partita Italiana" },
    sc63: { titolo: "La partita Spagnola (I)" },
    sc64: { titolo: "La partita Spagnola (II)" },
    sc65: { titolo: "La partita Spagnola (III)" },
    sc66: { titolo: "La difesa Alekhine e la difesa Pirc" },
    sc67: { titolo: "La difesa Caro-Kann" },
    sc68: { titolo: "La difesa Francese" },
    sc69: { titolo: "La difesa Siciliana (I)" },
    sc70: { titolo: "La difesa Siciliana (II)" },
    sc71: { titolo: "La difesa Siciliana (III)" },
    sc72: { titolo: "Il gioco di donna senza c4" },
    sc73: { titolo: "Il gambetto di donna (I)" },
    sc74: { titolo: "Il gambetto di donna (II)" },
    sc75: { titolo: "La difesa Ovest-Indiana e la Bogo-Indiana" },
    sc76: { titolo: "La Nimzo-Indiana e la Grünfeld" },
    sc77: { titolo: "Benoni, Blumenfeld e gambetto Volga" },
    sc78: { titolo: "L'Est-Indiana e la difesa Olandese" },
    sc79: { titolo: "L'apertura Inglese e altre aperture" },
    sc80: { titolo: "Le origini degli scacchi" },
    sc81: { titolo: "Philidor e il secolo dei Lumi" },
    sc82: { titolo: "La scuola romantica e Paul Morphy" },
    sc83: { titolo: "Wilhelm Steinitz" },
    sc84: { titolo: "Emanuel Lasker" },
    sc85: { titolo: "La scuola classica" },
    sc86: { titolo: "I maestri del primo Novecento" },
    sc87: { titolo: "José Raúl Capablanca" },
    sc88: { titolo: "La scuola ipermoderna" },
    sc89: { titolo: "Alexander Alekhine" },
    sc90: { titolo: "Michail Botvinnik" },
    sc91: { titolo: "Vasilij Smyslov e Michail Tal" },
    sc92: { titolo: "Keres, Reshevsky e Bronstein" },
    sc93: { titolo: "Tigran Petrosian e Boris Spassky" },
    sc94: { titolo: "Bobby Fischer" },
    sc95: { titolo: "Anatolij Karpov" },
    sc96: { titolo: "Garry Kasparov" },
    sc97: { titolo: "Karpov–Kasparov (I)" },
    sc98: { titolo: "Karpov–Kasparov (II)" },
    sc99: { titolo: "Verso il XXI secolo" },
    sc100: { titolo: "Gli scacchi per corrispondenza" },
    f1: { titolo: "Le grandezze fisiche e la misura", paragrafi: "Che cosa studia la fisica · Le grandezze e il Sistema Internazionale · Numeri grandi e numeri piccoli · Il tempo · La lunghezza e l'area · Il volume · La massa e la densità · Gli strumenti di misura · Le dimensioni delle grandezze" },
    f2: { titolo: "Gli errori di misura e i dati sperimentali", paragrafi: "Perché nessuna misura è esatta · La classificazione degli errori · Il risultato di una misura · L'analisi statistica dei dati · Errore assoluto, relativo e percentuale · Le cifre significative · Gli errori nelle misure indirette · Tabelle, grafici e verifica di una legge · La relazione di laboratorio" },
    f3: { titolo: "Le relazioni fra grandezze", paragrafi: "Rapporti, proporzioni, percentuali · Leggere una formula · Formule inverse · Proporzionalità diretta e inversa · Dipendenza lineare · Proporzionalità quadratica · Dai dati alla legge" },
    f4: { titolo: "I vettori e le forze", paragrafi: "Grandezze scalari e vettoriali · Le operazioni con i vettori · La scomposizione di un vettore · Le forze · La forza peso e la massa · La forza elastica · Le forze di attrito" },
    f5: { titolo: "L'equilibrio dei solidi", paragrafi: "Punto materiale e corpo rigido · Equilibrio e vincoli · Piano inclinato · Momento di una forza e coppie · Leve e macchine semplici · Baricentro" },
    f6: { titolo: "L'equilibrio dei fluidi", paragrafi: "La pressione · Legge di Pascal · Legge di Stevino · Vasi comunicanti · Spinta di Archimede e galleggiamento · Pressione atmosferica" },
    f7: { titolo: "La velocità e il moto uniforme", paragrafi: "Sistema di riferimento e traiettoria · Posizione, spostamento e distanza percorsa · Velocità media · Calcolare la distanza e il tempo · Velocità istantanea · Grafico spazio-tempo · Moto rettilineo uniforme e legge oraria · Incontro e inseguimento · Grafico velocità-tempo" },
    f8: { titolo: "L'accelerazione e il moto uniformemente accelerato", paragrafi: "L'accelerazione · Il grafico velocità-tempo · Il moto uniformemente accelerato da fermo · Il moto accelerato con velocità iniziale · La frenata e lo spazio di arresto · La caduta libera · Il lancio verticale · Leggere i grafici del moto" },
    f9: { titolo: "I moti nel piano", paragrafi: "Posizione e spostamento come vettori · Vettori velocità e accelerazione · Composizione dei moti · Lancio orizzontale · Moto circolare uniforme · Accelerazione centripeta · Moto armonico" },
    f10: { titolo: "I princìpi della dinamica", paragrafi: "Da Aristotele a Galileo · Il primo principio della dinamica · I sistemi di riferimento inerziali · Forza, accelerazione e massa · Il secondo principio della dinamica · Il peso e l'accelerazione di gravità · Il terzo principio della dinamica · Applicare i princìpi della dinamica" },
    f11: { titolo: "Le forze e il movimento", paragrafi: "Impostare un problema di dinamica · Caduta nell'aria e velocità limite · Piano inclinato senza attrito · Moto con attrito e frenata · Corpi collegati da una fune · Forza centripeta · Oscillazioni di una molla · Pendolo" },
    f12: { titolo: "Il lavoro e l'energia", paragrafi: "Il lavoro di una forza · La potenza e il rendimento · L'energia cinetica · L'energia potenziale gravitazionale · L'energia potenziale elastica · La conservazione dell'energia meccanica · L'energia totale e l'attrito" },
    f13: { titolo: "La temperatura", paragrafi: "La sensazione termica e il termometro · Le scale termometriche · L'equilibrio termico · La temperatura e le molecole · La dilatazione lineare dei solidi · La dilatazione volumica dei solidi e dei liquidi · Il comportamento anomalo dell'acqua · Le applicazioni della dilatazione" },
    f14: { titolo: "Il calore e gli stati della materia", paragrafi: "Che cos'è il calore · Calore e lavoro · Capacità termica e calore specifico · Temperatura di equilibrio e calorimetro · Conduzione · Convezione e irraggiamento · Passaggi di stato · Evaporazione ed ebollizione · Energia dei combustibili e degli alimenti" },
    f15: { titolo: "La luce, gli specchi e le lenti", paragrafi: "La luce si propaga in linea retta · La riflessione e lo specchio piano · Gli specchi sferici · La rifrazione · La riflessione totale · Le lenti sottili · L'occhio e i difetti della vista · Gli strumenti ottici" },
    f16: { titolo: "Le leggi del moto con i vettori", paragrafi: "Seno, coseno e tangente · Le componenti di un vettore · Prodotto scalare e prodotto vettoriale · Secondo principio per componenti · Moto dei proiettili · Moto circolare e forza centripeta · Leggi del moto armonico · Relatività galileiana · Sistemi non inerziali e forze apparenti" },
    f17: { titolo: "La conservazione dell'energia", paragrafi: "Il lavoro come prodotto scalare · Lavoro di una forza variabile · Potenza istantanea · Teorema dell'energia cinetica · Forze conservative e non conservative · Energia potenziale · Conservazione dell'energia meccanica · Grafici dell'energia ed equilibrio · Bilanci con l'attrito ed energia totale" },
    f18: { titolo: "La quantità di moto e gli urti", paragrafi: "La quantità di moto · L'impulso di una forza · La forza media e la sicurezza · La conservazione della quantità di moto · Gli urti e il pendolo balistico · Gli urti elastici in una dimensione · Gli urti in due dimensioni · Il centro di massa" },
    f19: { titolo: "La dinamica dei corpi in rotazione", paragrafi: "Le grandezze angolari · Il momento di una forza · Il momento d'inerzia · La legge fondamentale della dinamica rotazionale · L'energia cinetica di rotazione · Il rotolamento · Il momento angolare · La conservazione del momento angolare" },
    f20: { titolo: "La gravitazione", paragrafi: "Le leggi di Keplero · La legge di gravitazione universale · La massa e l'accelerazione di gravità · Il moto dei satelliti · Dalla gravitazione alle leggi di Keplero · Il campo gravitazionale · L'energia potenziale gravitazionale · Energia dei satelliti e velocità di fuga" },
    f21: { titolo: "I fluidi in movimento", paragrafi: "Le correnti di fluido · La portata e l'equazione di continuità · L'equazione di Bernoulli · Misurare la velocità di un fluido · Il tetto nel vento e la portanza · La viscosità e la legge di Poiseuille · I corpi in un fluido viscoso · La circolazione del sangue" },
    f22: { titolo: "I gas e la teoria cinetica", paragrafi: "Lo stato di un gas · La legge di Boyle · Le leggi di Gay-Lussac e la temperatura assoluta · La mole e il numero di Avogadro · L'equazione di stato del gas perfetto · La pressione e gli urti delle molecole · La temperatura e la velocità delle molecole · L'energia interna del gas perfetto · I gas reali" },
    f23: { titolo: "Il primo principio della termodinamica", paragrafi: "Il sistema termodinamico e il suo stato · Le trasformazioni · Il lavoro di un gas · L'energia interna · Il primo principio · Il primo principio nelle trasformazioni · I calori specifici del gas perfetto · Le trasformazioni adiabatiche · Il vapore e l'umidità dell'aria" },
    f24: { titolo: "Il secondo principio e l'entropia", paragrafi: "Le macchine termiche · Il secondo principio della termodinamica · Trasformazioni reversibili e irreversibili · Il ciclo e il teorema di Carnot · Il motore a scoppio e il motore Diesel · I frigoriferi e le pompe di calore · L'entropia · L'entropia dell'universo e il verso dei fenomeni · L'entropia e le molecole" },
    f25: { titolo: "Le onde meccaniche", paragrafi: "Moto armonico e pendolo · Che cos'è un'onda, fronti d'onda e raggi · Lunghezza d'onda, frequenza, velocità · Equazione dell'onda armonica · Sovrapposizione e interferenza · Interferenza nel piano · Riflessione, rifrazione, diffrazione e principio di Huygens · Onde stazionarie e modi normali · Onde sismiche" },
    f26: { titolo: "Il suono", paragrafi: "La natura e la velocità del suono · Altezza, intensità e timbro · L'intensità sonora · Il livello di intensità sonora · Eco, rimbombo e ultrasuoni · La risonanza e gli strumenti musicali · Interferenza e battimenti · L'effetto Doppler · L'onda d'urto" },
    f27: { titolo: "La luce come onda", paragrafi: "Riflessione e rifrazione · Corpuscoli e onde · Colori e dispersione · Energia della luce · Esperimento di Young · Lamine sottili · Diffrazione e potere risolutivo · Reticolo di diffrazione · Polarizzazione" },
    f28: { titolo: "La carica e il campo elettrico", paragrafi: "L'elettrizzazione e la carica elettrica · Conduttori, isolanti e polarizzazione · La legge di Coulomb · Il campo elettrico · Le linee di campo e il dipolo elettrico · Il moto di una carica in un campo uniforme · Il flusso del campo elettrico · Il teorema di Gauss · I campi di distribuzioni simmetriche" },
    f29: { titolo: "Il potenziale elettrico e i condensatori", paragrafi: "L'energia potenziale elettrica · Il potenziale elettrico · Superfici equipotenziali e campo elettrico · La circuitazione del campo elettrostatico · I conduttori in equilibrio elettrostatico · Le sfere collegate e il potere delle punte · La capacità e il condensatore piano · I condensatori in serie e in parallelo · L'energia di un condensatore" },
    f30: { titolo: "La corrente e i circuiti elettrici", paragrafi: "L'intensità di corrente · La prima legge di Ohm · La seconda legge di Ohm · Resistori in serie e in parallelo · I generatori reali · Le leggi di Kirchhoff · La potenza elettrica e l'effetto Joule · La carica e la scarica di un condensatore · La conduzione nella materia" },
    f31: { titolo: "Il campo magnetico", paragrafi: "I magneti e le linee di campo · Le correnti e i magneti · La forza su un filo e il campo magnetico · Le forze tra i fili e il campo di un filo · Il campo di una spira e di un solenoide · Il flusso e il teorema di Gauss · La circuitazione e il teorema di Ampère · La spira, il motore e l'amperometro" },
    f32: { titolo: "Le cariche nei campi e la materia magnetica", paragrafi: "La forza di Lorentz · Il moto circolare in un campo magnetico · Il moto elicoidale e il campo della Terra · Le cariche nel campo elettrico e il selettore di velocità · L'esperimento di Thomson e lo spettrometro di massa · Il ciclotrone e l'effetto Hall · Le proprietà magnetiche dei materiali · Il ferromagnetismo · Le leggi dei campi costanti nel tempo" },
    f33: { titolo: "L'induzione elettromagnetica", paragrafi: "La corrente indotta · La forza elettromotrice indotta · Un conduttore in moto nel campo magnetico · La legge di Lenz · Le correnti parassite · Autoinduzione e mutua induzione · Il circuito RL · L'energia del campo magnetico · Alcune applicazioni dell'induzione" },
    f34: { titolo: "La corrente alternata", paragrafi: "L'alternatore · I valori massimi e i valori efficaci · Resistori, bobine e condensatori in corrente alternata · Il circuito RLC in serie e la risonanza · La potenza e il fattore di potenza · Il circuito LC e le oscillazioni · Il trasformatore · La rete elettrica e la sicurezza" },
    f35: { titolo: "Le equazioni di Maxwell e le onde elettromagnetiche", paragrafi: "Il campo elettrico indotto · La corrente di spostamento · Le equazioni di Maxwell · Le onde elettromagnetiche · L'onda piana armonica · L'energia, l'intensità e la pressione · La polarizzazione · Lo spettro elettromagnetico · I segnali e l'esposizione ai campi" },
    f36: { titolo: "La relatività ristretta: lo spazio e il tempo", paragrafi: "La luce e il principio di relatività · L'etere e l'esperimento di Michelson e Morley · I postulati di Einstein · La relatività della simultaneità · La dilatazione dei tempi · I muoni e il paradosso dei gemelli · La contrazione delle lunghezze · Le trasformazioni di Lorentz · L'effetto Doppler relativistico" },
    f37: { titolo: "La relatività: massa, energia e gravità", paragrafi: "L'intervallo invariante · Lo spazio-tempo e la causalità · La composizione relativistica delle velocità · La quantità di moto e la forza · L'energia totale, a riposo e cinetica · L'equivalenza tra massa ed energia · L'energia e la quantità di moto · Il campo elettromagnetico e i sistemi di riferimento · Le idee della relatività generale" },
    f38: { titolo: "La crisi della fisica classica", paragrafi: "La radiazione del corpo nero · L'ipotesi di Planck · L'effetto fotoelettrico · I fotoni e la spiegazione di Einstein · L'effetto Compton · La carica elementare e i modelli dell'atomo · Gli spettri atomici · Il modello di Bohr · L'esperimento di Franck e Hertz" },
    f39: { titolo: "La fisica quantistica", paragrafi: "L'ipotesi di de Broglie · La diffrazione degli elettroni e il microscopio elettronico · La dualità onda-particella · La funzione d'onda e la probabilità · Il principio di indeterminazione · La sovrapposizione degli stati e la misura · La buca di potenziale e l'effetto tunnel · L'atomo di idrogeno e i numeri quantici · Gli atomi con molti elettroni" },
    f40: { titolo: "I solidi, i semiconduttori e i laser", paragrafi: "I legami e la struttura dei solidi · Dai livelli alle bande di energia · Elettroni e lacune nei semiconduttori · Il drogaggio · La giunzione p-n e il diodo · Il transistor e i circuiti integrati · LED, fotodiodi e celle fotovoltaiche · Il laser · Superconduttori e nanotecnologie" },
    f41: { titolo: "La fisica nucleare", paragrafi: "Il nucleo atomico · La forza nucleare e l'energia di legame · La radioattività · La legge del decadimento radioattivo · La datazione con gli isotopi · Gli effetti delle radiazioni e la radioprotezione · Le radiazioni in medicina · La fissione e le centrali nucleari · La fusione nucleare" },
    f42: { titolo: "Le particelle e l'universo", paragrafi: "I raggi cosmici e l'antimateria · I quark e i leptoni · Le interazioni e il modello standard · Le leggi di conservazione nelle reazioni · Gli acceleratori e i rivelatori · Le distanze e la luminosità delle stelle · La vita delle stelle · Le galassie e l'espansione dell'universo · Il Big Bang e i problemi aperti" },
    fl1: { titolo: "Le grandezze fisiche e la misura", paragrafi: "Il metodo sperimentale · Grandezze e unità · Strumenti ed errori · Relazioni fra grandezze e grafici" },
    fl2: { titolo: "Le forze e l'equilibrio", paragrafi: "Vettori · Forza peso, elastica, di attrito · Equilibrio di un corpo · Momento di una forza e leve" },
    fl3: { titolo: "L'equilibrio dei fluidi", paragrafi: "Pressione · Leggi di Pascal e Stevino · Spinta di Archimede · Pressione atmosferica" },
    fl4: { titolo: "Il moto", paragrafi: "Velocità e accelerazione · Moto uniforme e uniformemente accelerato · Caduta dei corpi · Moto circolare e composizione dei moti" },
    fl5: { titolo: "I princìpi della dinamica", paragrafi: "Inerzia e sistemi di riferimento · Secondo e terzo principio · Applicazioni · Da Aristotele a Galileo e Newton" },
    fl6: { titolo: "L'energia e la quantità di moto", paragrafi: "Lavoro e potenza · Energia cinetica e potenziale · Conservazione dell'energia · Quantità di moto e urti" },
    fl7: { titolo: "La gravitazione", paragrafi: "I sistemi del mondo · Leggi di Keplero · Gravitazione universale · Satelliti" },
    fl8: { titolo: "La temperatura e i gas", paragrafi: "Termometri e dilatazione · Leggi dei gas · Il modello microscopico della materia" },
    fl9: { titolo: "Il calore", paragrafi: "Calore e calore specifico · Propagazione del calore · Cambiamenti di stato · Clima ed effetto serra" },
    fl10: { titolo: "La termodinamica", paragrafi: "Primo principio · Macchine termiche · Secondo principio · Entropia e disordine" },
    fl11: { titolo: "Le onde e il suono", paragrafi: "Caratteristiche delle onde · Suono, altezza e timbro · Eco e risonanza · Effetto Doppler" },
    fl12: { titolo: "La luce", paragrafi: "Riflessione e specchi · Rifrazione e lenti · Occhio e strumenti · Colori · Interferenza e diffrazione" },
    fl13: { titolo: "Le cariche e il campo elettrico", paragrafi: "Elettrizzazione · Legge di Coulomb · Campo elettrico · Potenziale · Condensatori" },
    fl14: { titolo: "La corrente elettrica", paragrafi: "Leggi di Ohm · Circuiti semplici · Effetto Joule · Sicurezza elettrica in casa" },
    fl15: { titolo: "Il campo magnetico", paragrafi: "Magneti e correnti · Forza magnetica · Motore elettrico · Magneti e materia" },
    fl16: { titolo: "L'induzione e le onde elettromagnetiche", paragrafi: "Corrente indotta · Alternatore e trasformatore · Idee di Maxwell · Spettro elettromagnetico" },
    fl17: { titolo: "La relatività", paragrafi: "Spazio e tempo secondo Einstein · Massa ed energia · Gravità e curvatura dello spazio-tempo" },
    fl18: { titolo: "La fisica dei quanti", paragrafi: "Quanti di luce · Modelli dell'atomo · Onde e particelle · Indeterminazione" },
    fl19: { titolo: "I nuclei, le particelle e l'universo", paragrafi: "Radioattività · Fissione e fusione · Particelle elementari · Stelle ed evoluzione dell'universo" },
    ft1: { titolo: "Le grandezze fisiche e la misura", paragrafi: "Unità del Sistema Internazionale · Strumenti ed errori · Relazioni fra grandezze e grafici · La relazione di laboratorio" },
    ft2: { titolo: "Le forze e i vettori", paragrafi: "Vettori · Peso e massa · Forza elastica · Attrito fra ruota e strada" },
    ft3: { titolo: "L'equilibrio dei solidi", paragrafi: "Equilibrio su un piano inclinato · Momento di una forza · Macchine semplici · Baricentro e stabilità di un carico" },
    ft4: { titolo: "L'equilibrio dei fluidi e il galleggiamento", paragrafi: "Pressione · Leggi di Pascal e Stevino · Spinta di Archimede · Perché una nave galleggia" },
    ft5: { titolo: "Il moto", paragrafi: "Velocità e accelerazione · Moto uniforme e accelerato · Spazio di frenata · Moto circolare · Composizione dei moti" },
    ft6: { titolo: "I princìpi della dinamica", paragrafi: "I tre princìpi · Moto con attrito · Forza centripeta in curva · Sistemi inerziali e non inerziali" },
    ft7: { titolo: "Il lavoro e l'energia", paragrafi: "Lavoro e potenza · Energia cinetica e potenziale · Conservazione dell'energia · Rendimento" },
    ft8: { titolo: "La quantità di moto e le rotazioni", paragrafi: "Impulso e urti · Conservazione della quantità di moto · Momento d'inerzia e momento angolare" },
    ft9: { titolo: "La temperatura e il calore", paragrafi: "Termometri e dilatazione · Calore specifico · Propagazione del calore · Cambiamenti di stato" },
    ft10: { titolo: "I gas e la termodinamica", paragrafi: "Leggi dei gas · Primo e secondo principio · Motori termici e rendimento · Frigoriferi" },
    ft11: { titolo: "Le cariche e il campo elettrico", paragrafi: "Legge di Coulomb · Campo elettrico e potenziale · Condensatori" },
    ft12: { titolo: "La corrente elettrica", paragrafi: "Leggi di Ohm · Circuiti in serie e in parallelo · Effetto Joule · Batterie · Sicurezza elettrica" },
    ft13: { titolo: "Il magnetismo e l'induzione", paragrafi: "Campo magnetico terrestre e bussola · Forze sulle correnti · Motore · Induzione, alternatore, trasformatore" },
    ft14: { titolo: "Le onde e il suono", paragrafi: "Caratteristiche delle onde · Suono · Eco e sonar · Effetto Doppler" },
    ft15: { titolo: "La luce e le onde elettromagnetiche", paragrafi: "Riflessione e rifrazione · Specchi e lenti · Spettro elettromagnetico · Radio e radar" }
  },

  /* ---------- PIANI: capitoli di ogni disciplina per percorso e anno ----------
     Chiave: "<percorso>-<anno>" (percorso = indirizzo, oppure articolazione dal 3° anno).
     Un capitolo pronto si indica con il suo id ("cap1"); uno in preparazione con { titolo }.
     Più percorsi possono puntare allo stesso piano (vedi "usa").
     Ordine in ogni anno: prima i capitoli con il numero, poi quelli S, poi quelli G (decisione del docente, 22/12/2026). */
  piani: {
    scacchi: {
      corso: {
        parti: [
          { titolo: "Le regole e i primi passi", capitoli: ["sc1", "sc2", "sc3", "sc4", "sc5", "sc6", "sc7", "sc8", "sc9"] },
          { titolo: "La tattica", capitoli: ["sc10", "sc11", "sc12", "sc13", "sc14", "sc15", "sc16", "sc17", "sc18"] },
          { titolo: "Il valore dei pezzi", capitoli: ["sc19", "sc20", "sc21", "sc22", "sc23", "sc24", "sc25", "sc26"] },
          { titolo: "L'attacco al re", capitoli: ["sc27", "sc28", "sc29", "sc30", "sc31"] },
          { titolo: "I pedoni", capitoli: ["sc32", "sc33", "sc34"] },
          { titolo: "I finali", capitoli: ["sc35", "sc36", "sc37", "sc38", "sc39", "sc40", "sc41", "sc42", "sc43", "sc44", "sc45", "sc46"] },
          { titolo: "Il gioco d'attacco e il gioco di posizione", capitoli: ["sc47", "sc48", "sc49", "sc50", "sc51", "sc52", "sc53", "sc54", "sc55", "sc56"] },
          { titolo: "Le aperture", capitoli: ["sc57", "sc58", "sc59", "sc60", "sc61", "sc62", "sc63", "sc64", "sc65", "sc66", "sc67", "sc68", "sc69", "sc70", "sc71", "sc72", "sc73", "sc74", "sc75", "sc76", "sc77", "sc78", "sc79"] },
          { titolo: "La storia e i campioni", capitoli: ["sc80", "sc81", "sc82", "sc83", "sc84", "sc85", "sc86", "sc87", "sc88", "sc89", "sc90", "sc91", "sc92", "sc93", "sc94", "sc95", "sc96", "sc97", "sc98", "sc99", "sc100"] }
        ] }
    },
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
    },
    fisica: {
      "scientifico-1": {
        parti: [
          { titolo: "Misure e strumenti della fisica", capitoli: ["f1", "f2", "f3"] },
          { titolo: "Forze ed equilibrio", capitoli: ["f4", "f5", "f6"] },
          { titolo: "Il moto", capitoli: ["f7"] }
        ] },
      "scientifico-2": {
        parti: [
          { titolo: "Il moto e le forze", capitoli: ["f8", "f9", "f10", "f11"] },
          { titolo: "L'energia", capitoli: ["f12"] },
          { titolo: "Temperatura e calore", capitoli: ["f13", "f14"] },
          { titolo: "La luce", capitoli: ["f15"] }
        ] },
      "scientifico-3": {
        parti: [
          { titolo: "Meccanica", capitoli: ["f16", "f17", "f18", "f19", "f20", "f21"] },
          { titolo: "Termodinamica", capitoli: ["f22", "f23", "f24"] }
        ] },
      "scientifico-4": {
        parti: [
          { titolo: "Onde", capitoli: ["f25", "f26", "f27"] },
          { titolo: "Elettricità e magnetismo", capitoli: ["f28", "f29", "f30", "f31", "f32"] }
        ] },
      "scientifico-5": {
        parti: [
          { titolo: "Elettromagnetismo", capitoli: ["f33", "f34", "f35"] },
          { titolo: "Relatività", capitoli: ["f36", "f37"] },
          { titolo: "Fisica moderna", capitoli: ["f38", "f39", "f40", "f41", "f42"] }
        ] },
      "scienze-applicate-1": { usa: "scientifico-1" },
      "scienze-applicate-2": { usa: "scientifico-2" },
      "scienze-applicate-3": { usa: "scientifico-3" },
      "scienze-applicate-4": { usa: "scientifico-4" },
      "scienze-applicate-5": { usa: "scientifico-5" },
      /* TRED: gli stessi capitoli dello scientifico in 4 anni, con numerazione propria (proposta da rivedere) */
      "tred-1": {
        parti: [
          { titolo: "Misure e strumenti della fisica", capitoli: ["f1", "f2", "f3"] },
          { titolo: "Forze ed equilibrio", capitoli: ["f4", "f5", "f6"] },
          { titolo: "Il moto", capitoli: ["f7"] },
          { titolo: "Temperatura e calore", capitoli: ["f13", "f14"] }
        ] },
      "tred-2": {
        parti: [
          { titolo: "Il moto e le forze", capitoli: ["f8", "f9", "f10", "f11"] },
          { titolo: "L'energia", capitoli: ["f12"] },
          { titolo: "La luce", capitoli: ["f15"] },
          { titolo: "Meccanica", capitoli: ["f16", "f17", "f18", "f19", "f20"] }
        ] },
      "tred-3": {
        parti: [
          { titolo: "Fluidi e termodinamica", capitoli: ["f21", "f22", "f23", "f24"] },
          { titolo: "Onde", capitoli: ["f25", "f26", "f27"] },
          { titolo: "Elettricità e magnetismo", capitoli: ["f28", "f29", "f30", "f31", "f32"] }
        ] },
      "tred-4": {
        parti: [
          { titolo: "Elettromagnetismo", capitoli: ["f33", "f34", "f35"] },
          { titolo: "Relatività", capitoli: ["f36", "f37"] },
          { titolo: "Fisica moderna", capitoli: ["f38", "f39", "f40", "f41", "f42"] }
        ] },
      /* Linguistico, Classico, Artistico: la fisica comincia al 3° anno; dispense proprie (proposta da rivedere) */
      "linguistico-3": {
        parti: [
          { titolo: "Misure, forze ed equilibrio", capitoli: ["fl1", "fl2", "fl3"] },
          { titolo: "Moto ed energia", capitoli: ["fl4", "fl5", "fl6", "fl7"] }
        ] },
      "linguistico-4": {
        parti: [
          { titolo: "Temperatura e calore", capitoli: ["fl8", "fl9", "fl10"] },
          { titolo: "Onde e luce", capitoli: ["fl11", "fl12"] }
        ] },
      "linguistico-5": {
        parti: [
          { titolo: "Elettricità e magnetismo", capitoli: ["fl13", "fl14", "fl15", "fl16"] },
          { titolo: "La fisica del Novecento", capitoli: ["fl17", "fl18", "fl19"] }
        ] },
      "classico-3": { usa: "linguistico-3" },
      "classico-4": { usa: "linguistico-4" },
      "classico-5": { usa: "linguistico-5" },
      "artistico-3": { usa: "linguistico-3" },
      "artistico-4": { usa: "linguistico-4" },
      "artistico-5": { usa: "linguistico-5" },
      /* Trasporti e Logistica: fisica solo nel primo biennio, dispense proprie (proposta da rivedere) */
      "trasporti-1": {
        parti: [
          { titolo: "Misure, forze ed equilibrio", capitoli: ["ft1", "ft2", "ft3", "ft4"] },
          { titolo: "Moto ed energia", capitoli: ["ft5", "ft6", "ft7"] }
        ] },
      "trasporti-2": {
        parti: [
          { titolo: "Moto e rotazioni", capitoli: ["ft8"] },
          { titolo: "Temperatura e calore", capitoli: ["ft9", "ft10"] },
          { titolo: "Elettricità e magnetismo", capitoli: ["ft11", "ft12", "ft13"] },
          { titolo: "Onde e luce", capitoli: ["ft14", "ft15"] }
        ] }
    }
  }
};
