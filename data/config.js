/* ==========================================================================
   BILANCIAMENTO: tutti i numeri del gioco in un posto solo.
   (la spiegazione dei valori scelti è nel README)
   ========================================================================== */
window.CONFIG = {
  tappe: 4,                    // 3 a scelta + il gran finale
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
  finalePunti: 2,              // punti doppi nel gran finale

  // Soglie dei gradi (punteggio minimo). Un punteggio perfetto vale circa 4.500.
  gradi: [
    { nome: 'Allievo pilota', min: 0 },
    { nome: 'Pilota', min: 1200 },
    { nome: 'Capitano', min: 2200 },
    { nome: 'Comandante', min: 3200 }
  ]
};
