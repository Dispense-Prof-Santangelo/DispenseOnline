/* =====================================================================
   ELENCO DEGLI ANNI E DEI CAPITOLI
   Per aggiungere un capitolo: inserisci una riga nell'elenco "capitoli"
   dell'anno giusto. "pronto: true" lo rende cliccabile.
   ===================================================================== */
window.LIBRO = {
  anni: [
    { n: 1, nome: "Primo anno",   colore: "#1f4fa3", simbolo: "ℕ", pronto: true },
    { n: 2, nome: "Secondo anno", colore: "#1f8a5b", simbolo: "√", pronto: true },
    { n: 3, nome: "Terzo anno",   colore: "#e8752a", simbolo: "π", pronto: false },
    { n: 4, nome: "Quarto anno",  colore: "#6b47b8", simbolo: "sin", pronto: false },
    { n: 5, nome: "Quinto anno",  colore: "#c8373b", simbolo: "∫", pronto: false }
  ],
  anno1: {
    parti: [
      { titolo: "Aritmetica e algebra", capitoli: [
        { n: 1,  id: "cap1", titolo: "I numeri naturali", pronto: true,
          paragrafi: "Numeri naturali · Le quattro operazioni · Potenze · Espressioni · Proprietà · Multipli e divisori · MCD e mcm" },
        { n: 2,  id: "cap2", titolo: "I numeri interi", pronto: true,
          paragrafi: "Che cosa sono i numeri interi · Addizione e sottrazione · Moltiplicazione e divisione · La potenza · Le leggi di monotonia" },
        { n: 3,  id: "cap3", titolo: "I numeri razionali e i numeri reali", pronto: true,
          paragrafi: "Frazioni e numeri razionali · Confronto · Operazioni in ℚ · Potenze con esponente negativo · Decimali · Numeri reali · Proporzioni · Percentuali · Calcolo approssimato · Notazione scientifica" },
        { n: 4,  id: "cap4", titolo: "Gli insiemi e la logica", pronto: true,
          paragrafi: "Insiemi · Sottoinsiemi e insieme delle parti · Operazioni · Prodotto cartesiano e partizioni · Contare con Venn · Proposizioni e connettivi · Implicazione · Ragionare correttamente · Quantificatori" },
        { n: 5,  id: "cap5", titolo: "Relazioni e funzioni", pronto: true,
          paragrafi: "Relazioni e rappresentazioni · Proprietà · Equivalenza · Ordine · Funzioni · Composizione e inversa · Grafico cartesiano · Funzioni fondamentali · Modelli" },
        { n: 6,  id: "cap6", titolo: "I monomi", pronto: true,
          paragrafi: "Dalle parole alle lettere · Che cos'è un monomio · Addizione e sottrazione · Moltiplicazione e potenza · Divisione · Espressioni · MCD e mcm · Modelli" },
        { n: 7,  id: "cap7", titolo: "I polinomi e i prodotti notevoli", pronto: true,
          paragrafi: "Che cos'è un polinomio · Addizione e sottrazione · Moltiplicazione e divisione per un monomio · Somma per differenza e quadrato di un binomio · Quadrato di un trinomio e cubo di un binomio · Triangolo di Tartaglia · Espressioni · Modelli" },
        { n: 8,  id: "cap8", titolo: "La scomposizione in fattori", pronto: true,
          paragrafi: "Divisione fra polinomi · Ruffini e teorema del resto · Raccoglimenti · Differenza di quadrati · Quadrati di binomio e trinomio · Cubi · Trinomi somma e prodotto · Scomposizione con Ruffini · Strategia · MCD e mcm · Applicazioni" },
        { n: 9,  id: "cap9", titolo: "Le frazioni algebriche", pronto: true,
          paragrafi: "Che cos'è una frazione algebrica · Condizioni di esistenza · Equivalenza e semplificazione · Addizione e sottrazione · Moltiplicazione e divisione · Potenze · Espressioni · Applicazioni" },
        { n: 10, id: "cap10", titolo: "Le equazioni lineari", pronto: true,
          paragrafi: "Identità ed equazioni · Princìpi di equivalenza · Equazioni numeriche intere · Equazioni di grado superiore scomponibili · Equazioni e problemi · Equazioni fratte · Equazioni letterali · Le equazioni al lavoro" },
        { n: 11, id: "cap11", titolo: "Le disequazioni lineari", pronto: true,
          paragrafi: "Disuguaglianze e intervalli · Disequazioni e princìpi di equivalenza · Disequazioni intere · Sistemi di disequazioni · Segno di un prodotto · Disequazioni fratte · Valori assoluti · Applicazioni" }
      ]},
      { titolo: "Dati e previsioni", capitoli: [
        { n: "S1", id: "s1", titolo: "Introduzione alla statistica", pronto: true,
          paragrafi: "L'indagine statistica · Frequenze · Rappresentazioni grafiche · Indici di posizione centrale · Indici di variabilità · Applicazioni" }
      ]},
      { titolo: "Geometria", capitoli: [
        { n: "G1", id: "g1", titolo: "Enti geometrici fondamentali", pronto: true,
          paragrafi: "Dalla realtà alla geometria · Postulati di appartenenza e d'ordine · Semirette, segmenti, poligonali · Angoli · Congruenza · Tipi di angoli e loro coppie · Angoli opposti al vertice · Misure · Poligoni" },
        { n: "G2", id: "g2", titolo: "I triangoli", pronto: true,
          paragrafi: "Classificazione ed elementi · Primo criterio · Secondo criterio · Triangolo isoscele ed equilatero · Terzo criterio · Angolo esterno, altezze e disuguaglianze · Come si costruisce una dimostrazione" },
        { n: "G3", id: "g3", titolo: "Perpendicolari e parallele", pronto: true,
          paragrafi: "Rette perpendicolari · Rette parallele · Angoli dei triangoli e dei poligoni · Triangoli rettangoli · Costruzioni con riga e compasso" },
        { n: "G4", id: "g4", titolo: "I parallelogrammi e i trapezi", pronto: true,
          paragrafi: "Parallelogramma · Rettangolo · Rombo · Quadrato · Trapezio · Fascio di parallele e punto medio" }
      ]}
    ]
  },
  capitoli: {} // riempito dai file dei singoli capitoli (es. capitolo1.js)
};
