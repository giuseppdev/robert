/* ==========================================================================
   BILANCIAMENTO: tutti i numeri del gioco in un posto solo.
   (la spiegazione dei valori scelti è nel README)
   ========================================================================== */
window.CONFIG = {
  cuori: 2,                    // una risposta sbagliata di geografia (o il tempo scaduto) toglie 1 cuore
  carburanteMax: 100,
  carburanteIniziale: 100,
  kmPerCarburante: 280,        // consumo = distanza / 280  (es. 7.000 km = 25 ⛽, 16.000 km = 57 ⛽)
  consumoMinimo: 8,
  pienoChimica: 35,            // carburante recuperato con una chimica giusta
  ventoInCoda: 25,             // carburante dell'aiuto "Vento in coda"
  tempoDomanda: 20,            // secondi, sempre attivo

  puntiGeo: 100,
  puntiChimica: 150,
  km: { perPunto: 100 },       // bonus distanza: 1 punto ogni 100 km volati
  bonusTempoPerSecondo: 3,     // punti per ogni secondo rimasto quando rispondi
  moltiplicatore: { ogniGiuste: 2, incremento: 0.5, max: 3 },   // x1 -> x1.5 (2 di fila) -> x2 (4) -> x3 (8)
  aiutoOgniGiuste: 3,          // un aiuto casuale ogni 3 risposte giuste di fila

  cuoreOgniGiuste: 5,          // 5 risposte giuste di fila restituiscono un cuore (mai oltre il massimo)
  carburanteEmergenza: 40,     // serbatoio dopo un atterraggio d'emergenza (che costa un cuore)
  tempoMinimo: 12,             // il timer delle domande cala di 1 s a ogni meta fino a questo minimo
  eventiVolo: { probabilita: 0.3, turbolenza: 8, aurora: 10 },   // carburante perso/guadagnato

  // Corsa al tempo (parte quando finiscono i cuori)
  rush: { tempo: 60, bonus: 2, penalita: 4, tempoMax: 99, punti: 50, livelli: [1, 1.5, 2] },

  // Soglie dei gradi (punteggio minimo, avventura + corsa al tempo). Il punteggio non ha tetto: più si resta in volo, più sale.
  // Tarate con una simulazione Monte Carlo (README, "Bilanciamento"): giocatore medio ~2.000-4.000, bravo ~10.000, fuoriclasse 30.000+.
  gradi: [
    { nome: 'Allievo pilota', min: 0 },
    { nome: 'Pilota', min: 1500 },
    { nome: 'Capitano', min: 4000 },
    { nome: 'Comandante', min: 10000 },
    { nome: 'Leggenda del Polo', min: 30000 }
  ]
};
