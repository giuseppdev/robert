/* ==========================================================================
   TESTI DI ROBERT: tutte le frasi del gioco, da modificare a piacere.
   Segnaposto disponibili:  {paese}  {bandiera}  {domanda}  {risposta}
                            {punti}  {carburante}
   Dove ci sono più varianti (array) il gioco ne sceglie una a caso.
   ========================================================================== */
window.TESTI = {
  menu: 'Ehi! Sono Robert 🐧 Ho un aereo, un cappellino di Natale e domande a raffica. Si vola?',
  primaTappa: 'Ehi, sono Robert! Siamo al Polo Sud e fa un freddo assurdo. Dove andiamo? Più è lontano, più punti… ma il carburante finisce!',
  tappaSuccessiva: 'Dove andiamo ora? Occhio al serbatoio!',

  geoDomanda: 'Decollati! Siamo sopra {paese} {bandiera}. {domanda}',
  chimDomanda: 'Siamo atterrati a {paese}! Per il pieno rispondi a questa: {domanda}',

  giusta: 'Boom, ci hai preso! 🐧',
  geoSbagliata: ['Nooo, non era quella!', 'Ahia, carbone sotto l\'albero!'],
  geoSbagliataRisposta: 'La risposta giusta è {risposta}.',
  chimGiusta: 'Pieno fatto: +{carburante} ⛽ e +{punti} punti!',
  chimSbagliata: 'Niente pieno, serbatoio a secco… la risposta era: {risposta}.',

  radarGeo: 'Radar attivato, skippiamo e atterriamo.',
  radarChim: 'Radar attivato: niente pieno stavolta, ma siamo a terra.',

  tempoScaduto: 'Tempo scaduto!',

  vittoria: 'Che viaggio! 🐧',
  sconfitta: 'Dai, capita. Rifacciamo il giro e ci prendiamo la rivincita!',

  /* Frasi extra non presenti nel tuo elenco (le ho aggiunte per le situazioni che
     altrimenti non avrebbero testo: aiuti e fine carburante). Modificale o cancellale. */
  emergenza: 'Serbatoio a secco, atterraggio d\'emergenza! Ahia, ci costa un cuore…',
  nuovoGiro: 'Giro finito, nuovo giro! Tutte le mete sono di nuovo libere.',
  cuoreRecuperato: 'Che serie! Hai recuperato un cuore ❤',
  turbolenza: 'Turbolenza! Ho perso {carburante} ⛽',
  aurora: 'Un\'aurora boreale! Vento a favore: +{carburante} ⛽',
  cuoriFiniti: 'Cuori finiti! Ma non è finita: corsa al tempo! Trovami più paesi che puoi!',
  rushGiusta: ['Esatto! 🐧', 'Centro!', 'Che occhio!', 'Bravissimo!'],
  rushSbagliata: 'Quello è {paese}, a {km} km.',
  rushFine: 'Tempo scaduto! {trovati} paesi trovati.',
  rushSuggerimento: 'Pizzica per zoomare, trascina per spostarti. O usa + e −.',
  nuovoLook: 'Nuovo look sbloccato: {nome}!',
  aiutoCinquanta:'50/50! Ho tolto due risposte sbagliate.',
  aiutoVento: 'Vento in coda! +{carburante} ⛽ gratis!',
  comboAiuto: 'Combo! Hai guadagnato un aiuto: {aiuto}.'
};
