/* ==========================================================================
   DATI DEL GIOCO: paesi, domande di geografia e di chimica.
   Per aggiungere un paese o una domanda basta copiare un blocco esistente
   (vedi README.md). Nessuna modifica al codice è necessaria.

   Ogni domanda è una riga:
     [ 'tipo', 'domanda', 'risposta giusta', 'sbagliata 1', 'sbagliata 2', 'sbagliata 3', 'nota (facoltativa)' ]

   - le risposte vengono mescolate a ogni domanda dal gioco;
   - tieni le risposte sotto i ~28 caratteri e le domande sotto i ~95 per
     farle stare nel fumetto e sui pulsanti di uno schermo piccolo;
   - il campo "fl" è il codice ISO a 2 lettere: serve per la bandiera (assets/flags/xx.svg)
     e per l'emoji della bandiera.
   ========================================================================== */
(function () {
  'use strict';

  // Elenco dei paesi. "finale: true" = paese del gran finale (tema stronzio).
  var P = [
    /* ------------------------------ ITALIA ------------------------------ */
    {
      id: 'it', fl: 'it', nome: 'Italia', capitale: 'Roma', lat: 41.90, lon: 12.50,
      el: { s: 'Tc', nome: 'Tecnezio', z: 43 },
      geo: [
        ['mari', 'Quale mare separa l\'Italia dalla penisola balcanica?', 'Mare Adriatico', 'Mar Tirreno', 'Mar Baltico', 'Mar Egeo', 'L\'Adriatico bagna la costa orientale italiana e quella dei Balcani.'],
        ['monumenti', 'In quale città italiana si trova il Colosseo?', 'Roma', 'Napoli', 'Firenze', 'Verona', 'Il Colosseo è l\'anfiteatro costruito dai Romani nel I secolo.'],
        ['confini', 'Quale di questi paesi confina con l\'Italia?', 'Svizzera', 'Germania', 'Ungheria', 'Spagna', 'Confina con Francia, Svizzera, Austria e Slovenia.'],
        ['curiosità', 'Quale vulcano attivo domina la Sicilia orientale?', 'Etna', 'Vesuvio', 'Monte Bianco', 'Cervino', 'L\'Etna è il vulcano attivo più alto d\'Europa.']
      ],
      chim: [
        ['chimica', 'Il tecnezio, primo elemento creato in laboratorio, fu individuato nel 1937 in quale città?', 'Palermo', 'Roma', 'Milano', 'Torino',
          'Perrier e Segrè lo trovarono a Palermo in un campione di molibdeno irradiato a Berkeley.'],
        ['chimica', 'Che cosa significa "tecnezio" in greco antico?', 'Artificiale', 'Luminoso', 'Pesante', 'Freddo',
          'Dal greco "technetos": è stato il primo elemento prodotto dall\'uomo.']
      ]
    },
    /* ------------------------------ FRANCIA ------------------------------ */
    {
      id: 'fr', fl: 'fr', nome: 'Francia', capitale: 'Parigi', lat: 48.86, lon: 2.35,
      el: { s: 'Fr', nome: 'Francio', z: 87 },
      geo: [
        ['monumenti', 'Quale torre di ferro è il simbolo di Parigi?', 'Torre Eiffel', 'Torre di Pisa', 'Tower Bridge', 'Space Needle', 'Fu inaugurata per l\'Esposizione universale del 1889.'],
        ['mari', 'Quale mare bagna la costa sud della Francia?', 'Mar Mediterraneo', 'Mar Baltico', 'Mar Nero', 'Mare del Nord', 'Sulla costa mediterranea si trovano Marsiglia e Nizza.'],
        ['moneta', 'Qual è la moneta della Francia?', 'Euro', 'Franco', 'Sterlina', 'Corona', 'Dal 2002 ha sostituito il franco francese.'],
        ['bandiera', 'Quali sono i colori della bandiera francese?', 'Blu, bianco, rosso', 'Rosso, bianco, verde', 'Blu, giallo, rosso', 'Nero, rosso, oro', 'Si chiama "tricolore" ed è a bande verticali.']
      ],
      chim: [
        ['chimica', 'Quale chimica francese scoprì il francio nel 1939?', 'Marguerite Perey', 'Marie Curie', 'Irène Joliot-Curie', 'Rosalind Franklin',
          'Lavorava all\'Istituto del Radio di Parigi, e chiamò l\'elemento come la sua patria.'],
        ['chimica', 'A quale gruppo appartiene il francio?', 'Metalli alcalini', 'Gas nobili', 'Alogeni', 'Metalli di transizione',
          'È il più pesante dei metalli alcalini ed è rarissimo e instabile.']
      ]
    },
    /* ------------------------------ GERMANIA ------------------------------ */
    {
      id: 'de', fl: 'de', nome: 'Germania', capitale: 'Berlino', lat: 52.52, lon: 13.40,
      el: { s: 'Ge', nome: 'Germanio', z: 32 },
      geo: [
        ['capitale', 'Qual è la capitale della Germania?', 'Berlino', 'Monaco', 'Amburgo', 'Francoforte', 'Berlino è capitale anche della Germania riunificata dal 1990.'],
        ['monumenti', 'Come si chiama la porta monumentale simbolo di Berlino?', 'Porta di Brandeburgo', 'Porta Venezia', 'Porta di Alcalá', 'Porta Pia', 'Fu costruita alla fine del Settecento.'],
        ['fiumi', 'Quale grande fiume attraversa Colonia?', 'Reno', 'Danubio', 'Elba', 'Senna', 'Il Reno nasce in Svizzera e sfocia nel Mare del Nord.']
      ],
      chim: [
        ['chimica', 'Chi scoprì il germanio nel 1886 e lo chiamò come la sua patria?', 'Clemens Winkler', 'Robert Bunsen', 'Justus von Liebig', 'Fritz Haber',
          'Winkler lo trovò in un minerale d\'argento a Freiberg, in Sassonia.'],
        ['chimica', 'Quale chimico russo aveva previsto il germanio con il nome "eka-silicio"?', 'Dmitrij Mendeleev', 'Michail Lomonosov', 'Ivan Pavlov', 'Igor Kurčatov',
          'Mendeleev aveva lasciato un posto vuoto nella tavola periodica e ne aveva previsto le proprietà.']
      ]
    },
    /* ------------------------------ POLONIA ------------------------------ */
    {
      id: 'pl', fl: 'pl', nome: 'Polonia', capitale: 'Varsavia', lat: 52.23, lon: 21.01,
      el: { s: 'Po', nome: 'Polonio', z: 84 },
      geo: [
        ['capitale', 'Qual è la capitale della Polonia?', 'Varsavia', 'Cracovia', 'Danzica', 'Breslavia', 'Cracovia è stata capitale in passato, ma oggi lo è Varsavia.'],
        ['mari', 'Quale mare bagna la costa nord della Polonia?', 'Mar Baltico', 'Mar Nero', 'Mare del Nord', 'Mar Adriatico', 'Sul Baltico si affaccia Danzica.'],
        ['curiosità', 'Vicino a quale città polacca si trova la miniera di sale di Wieliczka?', 'Cracovia', 'Danzica', 'Poznań', 'Lublino', 'È patrimonio UNESCO, con cappelle scavate nel sale.']
      ],
      chim: [
        ['chimica', 'Chi scoprì il polonio nel 1898 e lo chiamò come la Polonia?', 'Marie Curie', 'Irène Joliot-Curie', 'Lise Meitner', 'Dmitrij Mendeleev',
          'Marie Skłodowska-Curie era nata a Varsavia e lo scoprì insieme al marito Pierre.'],
        ['chimica', 'Da quale minerale radioattivo i Curie estrassero il polonio?', 'Pechblenda', 'Quarzo', 'Calcite', 'Bauxite',
          'Dalla pechblenda (uraninite) ottennero anche il radio.']
      ]
    },
    /* ------------------------------ RUSSIA ------------------------------ */
    {
      id: 'ru', fl: 'ru', nome: 'Russia', capitale: 'Mosca', lat: 55.76, lon: 37.62,
      el: { s: 'Ru', nome: 'Rutenio', z: 44 },
      geo: [
        ['capitale', 'Qual è la capitale della Russia?', 'Mosca', 'San Pietroburgo', 'Kazan', 'Novosibirsk', 'San Pietroburgo fu capitale dell\'impero russo fino al 1918.'],
        ['laghi', 'Quale lago russo è il più profondo del mondo?', 'Lago Bajkal', 'Lago Ladoga', 'Lago Onega', 'Lago Vättern', 'Il Bajkal supera i 1600 metri di profondità.'],
        ['monumenti', 'Su quale piazza di Mosca sorge la cattedrale di San Basilio?', 'Piazza Rossa', 'Piazza del Palazzo', 'Piazza Tienanmen', 'Piazza Taksim', 'Accanto c\'è il Cremlino.']
      ],
      chim: [
        ['chimica', 'In quale città russa Karl Claus scoprì il rutenio nel 1844?', 'Kazan', 'Mosca', 'San Pietroburgo', 'Omsk',
          'Il nome viene da "Ruthenia", antico nome latino della Russia.'],
        ['chimica', 'Quale chimico russo pubblicò la tavola periodica nel 1869?', 'Dmitrij Mendeleev', 'Michail Lomonosov', 'Ivan Pavlov', 'Igor Kurčatov',
          'La ordinò per massa atomica e lasciò caselle vuote per elementi ancora ignoti.']
      ]
    },
    /* ------------------------------ SVEZIA ------------------------------ */
    {
      id: 'se', fl: 'se', nome: 'Svezia', capitale: 'Stoccolma', lat: 59.33, lon: 18.07,
      el: { s: 'Y', nome: 'Ittrio', z: 39 },
      geo: [
        ['capitale', 'Qual è la capitale della Svezia?', 'Stoccolma', 'Göteborg', 'Malmö', 'Uppsala', 'Stoccolma è costruita su 14 isole.'],
        ['moneta', 'Qual è la moneta della Svezia?', 'Corona svedese', 'Euro', 'Sterlina', 'Złoty', 'La Svezia è nell\'UE ma non ha adottato l\'euro.'],
        ['curiosità', 'Quale premio, creato da un chimico svedese, si consegna a Stoccolma?', 'Premio Nobel', 'Premio Oscar', 'Premio Pulitzer', 'Palma d\'oro', 'Alfred Nobel lo istituì con il suo testamento nel 1895.']
      ],
      chim: [
        ['chimica', 'Il villaggio svedese di Ytterby ha dato il nome a quanti elementi?', 'Quattro', 'Uno', 'Due', 'Sette',
          'Ittrio, itterbio, terbio ed erbio: tutti scoperti nei minerali di una cava di Ytterby.'],
        ['chimica', 'Quale chimico svedese inventò la dinamite nel 1867?', 'Alfred Nobel', 'Jöns Berzelius', 'Anders Celsius', 'Svante Arrhenius',
          'Nobel rese maneggevole la nitroglicerina mescolandola a una terra porosa, la farina fossile.']
      ]
    },
    /* ------------------------------ SPAGNA ------------------------------ */
    {
      id: 'es', fl: 'es', nome: 'Spagna', capitale: 'Madrid', lat: 40.42, lon: -3.70,
      el: { s: 'W', nome: 'Tungsteno', z: 74 },
      geo: [
        ['capitale', 'Qual è la capitale della Spagna?', 'Madrid', 'Barcellona', 'Siviglia', 'Valencia', 'Madrid è al centro della penisola iberica.'],
        ['monumenti', 'Quale basilica di Barcellona, ancora in costruzione, è opera di Gaudí?', 'Sagrada Família', 'Alhambra', 'Museo del Prado', 'Mezquita', 'I lavori sono iniziati nel 1882.'],
        ['mari', 'Quale stretto separa la Spagna dal Marocco?', 'Stretto di Gibilterra', 'Bosforo', 'Dardanelli', 'Stretto di Messina', 'Collega il Mediterraneo all\'Atlantico.']
      ],
      chim: [
        ['chimica', 'Quale elemento isolarono nel 1783 i fratelli Elhuyar, in Spagna?', 'Tungsteno', 'Platino', 'Vanadio', 'Cobalto',
          'Lo ottennero dal minerale wolframite, per questo il simbolo è W (da "wolframio").'],
        ['chimica', 'Qual è il simbolo chimico del tungsteno?', 'W', 'T', 'Tu', 'Tn',
          'Viene da "wolframio", il nome usato in spagnolo e tedesco.']
      ]
    },
    /* ------------------------------ NORVEGIA ------------------------------ */
    {
      id: 'no', fl: 'no', nome: 'Norvegia', capitale: 'Oslo', lat: 59.91, lon: 10.75,
      el: { s: 'Th', nome: 'Torio', z: 90 },
      geo: [
        ['capitale', 'Qual è la capitale della Norvegia?', 'Oslo', 'Bergen', 'Trondheim', 'Stavanger', 'Oslo si affaccia su un lungo fiordo.'],
        ['curiosità', 'Come si chiamano i profondi bracci di mare tra le montagne norvegesi?', 'Fiordi', 'Atolli', 'Delta', 'Lagune', 'Si sono formati per l\'azione dei ghiacciai.'],
        ['curiosità', 'Quale premio Nobel viene assegnato a Oslo?', 'Nobel per la pace', 'Nobel per la chimica', 'Nobel per la fisica', 'Nobel per la medicina', 'Gli altri Nobel si consegnano a Stoccolma.']
      ],
      chim: [
        ['chimica', 'Il torio prende il nome da Thor: di quale mitologia fa parte?', 'Norrena', 'Greca', 'Egizia', 'Romana',
          'Il minerale (torite) fu trovato in Norvegia, su un\'isola vicino a Brevik.'],
        ['chimica', 'Quale chimico svedese chiamò "torio" l\'elemento nel 1829?', 'Jöns Berzelius', 'John Dalton', 'Antoine Lavoisier', 'Humphry Davy',
          'Berzelius lo isolò dal minerale norvegese e gli diede il nome del dio del tuono.']
      ]
    },
    /* ------------------------------ DANIMARCA ------------------------------ */
    {
      id: 'dk', fl: 'dk', nome: 'Danimarca', capitale: 'Copenaghen', lat: 55.68, lon: 12.57,
      el: { s: 'Hf', nome: 'Afnio', z: 72 },
      geo: [
        ['capitale', 'Qual è la capitale della Danimarca?', 'Copenaghen', 'Aarhus', 'Odense', 'Oslo', 'Copenaghen sorge sull\'isola di Selandia.'],
        ['curiosità', 'Quale personaggio di Andersen ha una statua sul porto di Copenaghen?', 'La Sirenetta', 'Cenerentola', 'Pinocchio', 'Peter Pan', 'La statua è del 1913.'],
        ['bandiera', 'Come si chiama la bandiera rossa con croce bianca della Danimarca?', 'Dannebrog', 'Saltire', 'Tricolore', 'Jolly Roger', 'È una delle bandiere nazionali più antiche in uso.']
      ],
      chim: [
        ['chimica', 'L\'afnio prende il nome da Hafnia, antico nome latino di quale città?', 'Copenaghen', 'Amburgo', 'Oslo', 'Helsinki',
          'Fu scoperto nel 1923 a Copenaghen da Coster e Hevesy.'],
        ['chimica', 'Quale fisico danese studiò la struttura dell\'atomo e ha un elemento che porta il suo nome?', 'Niels Bohr', 'Max Planck', 'Albert Einstein', 'Ernest Rutherford',
          'Il bohrio (Bh, numero 107) è dedicato a lui.']
      ]
    },
    /* ------------------------------ FINLANDIA ------------------------------ */
    {
      id: 'fi', fl: 'fi', nome: 'Finlandia', capitale: 'Helsinki', lat: 60.17, lon: 24.94,
      el: { s: 'Gd', nome: 'Gadolinio', z: 64 },
      geo: [
        ['capitale', 'Qual è la capitale della Finlandia?', 'Helsinki', 'Turku', 'Tampere', 'Oulu', 'Helsinki si affaccia sul Golfo di Finlandia.'],
        ['curiosità', 'Quale soprannome ha la Finlandia?', 'Terra dei mille laghi', 'Terra dei fiordi', 'Terra dei vulcani', 'Terra dei tulipani', 'I laghi finlandesi sono oltre 180.000.'],
        ['lingua', 'Oltre al finlandese, quale lingua è ufficiale in Finlandia?', 'Svedese', 'Norvegese', 'Russo', 'Estone', 'Una parte della popolazione parla svedese.']
      ],
      chim: [
        ['chimica', 'A quale chimico finlandese è dedicato il gadolinio?', 'Johan Gadolin', 'Alvar Aalto', 'Jean Sibelius', 'Anders Celsius',
          'Gadolin scoprì l\'ittrio nel 1794; il minerale gadolinite porta il suo nome, e da lì anche l\'elemento.'],
        ['chimica', 'Il gadolinio è usato come mezzo di contrasto in quale esame medico?', 'Risonanza magnetica', 'Radiografia', 'Ecografia', 'Elettrocardiogramma',
          'I suoi composti rendono più nitide le immagini della risonanza magnetica.']
      ]
    },
    /* ------------------------------ GIAPPONE ------------------------------ */
    {
      id: 'jp', fl: 'jp', nome: 'Giappone', capitale: 'Tokyo', lat: 35.68, lon: 139.69,
      el: { s: 'Nh', nome: 'Nihonio', z: 113 },
      geo: [
        ['capitale', 'Qual è la capitale del Giappone?', 'Tokyo', 'Kyoto', 'Osaka', 'Hiroshima', 'Kyoto è stata capitale imperiale per oltre mille anni.'],
        ['curiosità', 'Come si chiama il celebre treno ad alta velocità giapponese?', 'Shinkansen', 'Eurostar', 'TGV', 'Frecciarossa', 'Il primo Shinkansen corse nel 1964.'],
        ['monumenti', 'Quale vulcano è la montagna più alta del Giappone?', 'Monte Fuji', 'Monte Kenya', 'Monte Olimpo', 'Monte Rushmore', 'Il Fuji è alto 3776 metri.']
      ],
      chim: [
        ['chimica', 'Quale istituto di ricerca giapponese ha scoperto il nihonio?', 'RIKEN', 'Sony', 'Toyota', 'Università di Tokyo',
          'Lo scoprì il gruppo di Kosuke Morita; il nome fu approvato nel 2016.'],
        ['chimica', 'Il nihonio è il primo elemento scoperto in quale continente?', 'Asia', 'Europa', 'Africa', 'America',
          '"Nihon" è il modo in cui i giapponesi chiamano il loro paese.']
      ]
    },
    /* ------------------------------ CINA ------------------------------ */
    {
      id: 'cn', fl: 'cn', nome: 'Cina', capitale: 'Pechino', lat: 39.90, lon: 116.41,
      el: { s: 'K', nome: 'Potassio', z: 19 },
      geo: [
        ['capitale', 'Qual è la capitale della Cina?', 'Pechino', 'Shanghai', 'Hong Kong', 'Nanchino', 'Pechino ospita la Città Proibita.'],
        ['monumenti', 'Quale grande opera difensiva attraversa il nord della Cina?', 'Grande Muraglia', 'Muro di Adriano', 'Muro di Berlino', 'Grande Barriera', 'Le sue parti più antiche risalgono a oltre 2000 anni fa.'],
        ['curiosità', 'Quale animale bianco e nero, simbolo della Cina, mangia bambù?', 'Panda gigante', 'Koala', 'Orso polare', 'Yak', 'Un panda mangia anche più di 10 kg di bambù al giorno.']
      ],
      chim: [
        ['chimica', 'Quale miscela inventata in Cina contiene salnitro (nitrato di potassio), zolfo e carbone?', 'Polvere da sparo', 'Inchiostro', 'Vernice', 'Cemento',
          'Nacque attorno al IX secolo e fu usata anche per i primi fuochi d\'artificio.'],
        ['chimica', 'Quale colore dà il potassio alla fiamma?', 'Viola chiaro', 'Rosso carminio', 'Verde smeraldo', 'Giallo intenso',
          'Il sodio dà il giallo, il litio il rosso, il rame il verde-azzurro.']
      ]
    },
    /* ------------------------------ INDIA ------------------------------ */
    {
      id: 'in', fl: 'in', nome: 'India', capitale: 'Nuova Delhi', lat: 28.61, lon: 77.21,
      el: { s: 'Zn', nome: 'Zinco', z: 30 },
      geo: [
        ['capitale', 'Qual è la capitale dell\'India?', 'Nuova Delhi', 'Mumbai', 'Calcutta', 'Bangalore', 'Mumbai è la città più popolosa, ma non è la capitale.'],
        ['monumenti', 'Quale mausoleo di marmo bianco sorge ad Agra?', 'Taj Mahal', 'Angkor Wat', 'Borobudur', 'Tempio d\'Oro', 'Fu costruito nel Seicento per la moglie di un imperatore.'],
        ['fiumi', 'Quale fiume sacro bagna la città di Varanasi?', 'Gange', 'Indo', 'Brahmaputra', 'Mekong', 'Il Gange sfocia nel Golfo del Bengala.']
      ],
      chim: [
        ['chimica', 'Quale metallo veniva distillato su vasta scala a Zawar, in India, già nel Medioevo?', 'Zinco', 'Piombo', 'Stagno', 'Alluminio',
          'Gli indiani furono tra i primi a ottenere zinco metallico in grandi quantità.'],
        ['chimica', 'L\'acciaio indiano "wootz" è una lega di ferro con quale elemento?', 'Carbonio', 'Zinco', 'Rame', 'Cromo',
          'Il carbonio rende l\'acciaio più duro del ferro puro.']
      ]
    },
    /* ------------------------------ AUSTRALIA ------------------------------ */
    {
      id: 'au', fl: 'au', nome: 'Australia', capitale: 'Canberra', lat: -35.28, lon: 149.13,
      el: { s: 'Li', nome: 'Litio', z: 3 },
      geo: [
        ['capitale', 'Qual è la capitale dell\'Australia?', 'Canberra', 'Sydney', 'Melbourne', 'Perth', 'Fu scelta per mettere d\'accordo Sydney e Melbourne.'],
        ['monumenti', 'Quale edificio "a vele" sorge nel porto di Sydney?', 'Opera House', 'Teatro alla Scala', 'Palazzo Reale', 'Burj Khalifa', 'Fu inaugurato nel 1973.'],
        ['curiosità', 'Quale animale con il marsupio è simbolo dell\'Australia?', 'Canguro', 'Alpaca', 'Lama', 'Orso bruno', 'I cuccioli crescono nel marsupio della madre.']
      ],
      chim: [
        ['chimica', 'Quale metallo, il più leggero, l\'Australia estrae dal minerale spodumene?', 'Litio', 'Sodio', 'Magnesio', 'Alluminio',
          'L\'Australia è uno dei maggiori produttori mondiali di litio.'],
        ['chimica', 'In quali oggetti si usa il litio estratto in Australia?', 'Batterie ricaricabili', 'Lenti degli occhiali', 'Palloncini', 'Lampadine a filamento',
          'Le batterie agli ioni di litio alimentano telefoni e auto elettriche.']
      ]
    },
    /* ------------------------------ CILE ------------------------------ */
    {
      id: 'cl', fl: 'cl', nome: 'Cile', capitale: 'Santiago', lat: -33.45, lon: -70.67,
      el: { s: 'Cu', nome: 'Rame', z: 29 },
      geo: [
        ['capitale', 'Qual è la capitale del Cile?', 'Santiago', 'Valparaíso', 'Lima', 'Buenos Aires', 'Valparaíso è un grande porto, ma non la capitale.'],
        ['monti', 'Quale catena montuosa corre lungo tutto il Cile?', 'Ande', 'Alpi', 'Urali', 'Montagne Rocciose', 'Il Cile è lungo e stretto, tra le Ande e il Pacifico.'],
        ['curiosità', 'Quale deserto, il più arido del mondo dopo i poli, si trova in Cile?', 'Deserto di Atacama', 'Sahara', 'Gobi', 'Kalahari', 'In alcune zone non piove per anni.']
      ],
      chim: [
        ['chimica', 'Il Cile è il primo produttore mondiale di quale metallo rossastro?', 'Rame', 'Stagno', 'Oro', 'Alluminio',
          'Il rame conduce bene l\'elettricità: serve per cavi e motori.'],
        ['chimica', 'Quale lega si ottiene unendo rame e stagno?', 'Bronzo', 'Ottone', 'Acciaio', 'Amalgama',
          'Il bronzo ha dato il nome a un\'intera epoca, l\'Età del Bronzo.']
      ]
    },
    /* ------------------------------ BRASILE ------------------------------ */
    {
      id: 'br', fl: 'br', nome: 'Brasile', capitale: 'Brasília', lat: -15.79, lon: -47.88,
      el: { s: 'Nb', nome: 'Niobio', z: 41 },
      geo: [
        ['capitale', 'Qual è la capitale del Brasile?', 'Brasília', 'Rio de Janeiro', 'San Paolo', 'Salvador', 'Brasília fu costruita da zero e inaugurata nel 1960.'],
        ['fiumi', 'Quale grande fiume attraversa la foresta amazzonica brasiliana?', 'Rio delle Amazzoni', 'Orinoco', 'Paraná', 'Mississippi', 'Ha la maggiore portata d\'acqua al mondo.'],
        ['lingua', 'Quale lingua si parla in Brasile?', 'Portoghese', 'Spagnolo', 'Inglese', 'Francese', 'È il paese con più parlanti portoghesi al mondo.']
      ],
      chim: [
        ['chimica', 'Quale metallo, di cui il Brasile fornisce la gran parte al mondo, rinforza l\'acciaio?', 'Niobio', 'Mercurio', 'Piombo', 'Zinco',
          'Basta poco niobio per rendere l\'acciaio più leggero e resistente.'],
        ['chimica', 'Il niobio prende il nome da Niobe, figlia di quale re della mitologia?', 'Tantalo', 'Zeus', 'Priamo', 'Edipo',
          'Niobio e tantalio sono "gemelli" chimici e si trovano negli stessi minerali.']
      ]
    },
    /* ------------------------------ EGITTO ------------------------------ */
    {
      id: 'eg', fl: 'eg', nome: 'Egitto', capitale: 'Il Cairo', lat: 30.04, lon: 31.24,
      el: { s: 'Na', nome: 'Sodio', z: 11 },
      geo: [
        ['capitale', 'Qual è la capitale dell\'Egitto?', 'Il Cairo', 'Alessandria', 'Luxor', 'Giza', 'Le piramidi di Giza sono quasi alla periferia del Cairo.'],
        ['monumenti', 'Quale faraone fece costruire la Grande Piramide di Giza?', 'Cheope', 'Tutankhamon', 'Ramses II', 'Akhenaton', 'Fu la più alta costruzione al mondo per circa 3800 anni.'],
        ['fiumi', 'Quale fiume attraversa l\'Egitto e sfocia nel Mediterraneo?', 'Nilo', 'Congo', 'Niger', 'Zambesi', 'Le sue piene fertilizzavano i campi.']
      ],
      chim: [
        ['chimica', 'Con quale sale gli antichi Egizi essiccavano le mummie?', 'Natron', 'Gesso', 'Zolfo', 'Cemento',
          'Il natron è una miscela di sali di sodio e si raccoglieva nel Wadi el-Natrun.'],
        ['chimica', 'Quale elemento è alla base della soda, ricavata dal natron?', 'Sodio', 'Potassio', 'Calcio', 'Litio',
          'La soda è carbonato di sodio, usata per il vetro e per il sapone.']
      ]
    },
    /* ------------------------------ MESSICO ------------------------------ */
    {
      id: 'mx', fl: 'mx', nome: 'Messico', capitale: 'Città del Messico', lat: 19.43, lon: -99.13,
      el: { s: 'V', nome: 'Vanadio', z: 23 },
      geo: [
        ['capitale', 'Qual è la capitale del Messico?', 'Città del Messico', 'Guadalajara', 'Cancún', 'Monterrey', 'Sorge dove c\'era la capitale azteca Tenochtitlan.'],
        ['monumenti', 'Quale popolo costruì la piramide di Chichén Itzá?', 'Maya', 'Inca', 'Aztechi', 'Romani', 'Il tempio di Kukulkán è alto circa 30 metri.'],
        ['curiosità', 'Quando si festeggia in Messico il Día de los Muertos?', '1 e 2 novembre', '5 maggio', '16 settembre', '25 dicembre', 'È una festa che ricorda i defunti con colori e fiori.']
      ],
      chim: [
        ['chimica', 'In quale città del Messico Andrés Manuel del Río scoprì il vanadio nel 1801?', 'Città del Messico', 'Guadalajara', 'Monterrey', 'Cancún',
          'Lo chiamò "eritronio"; fu ribattezzato più tardi da Sefström.'],
        ['chimica', 'Da quale dea scandinava prende il nome il vanadio?', 'Freya (Vanadís)', 'Atena', 'Iside', 'Giunone',
          'Sefström scelse "Vanadís", un nome della dea Freya, per i suoi bei colori.']
      ]
    },
    /* ------------------------------ CANADA ------------------------------ */
    {
      id: 'ca', fl: 'ca', nome: 'Canada', capitale: 'Ottawa', lat: 45.42, lon: -75.70,
      el: { s: 'Ni', nome: 'Nichel', z: 28 },
      geo: [
        ['capitale', 'Qual è la capitale del Canada?', 'Ottawa', 'Toronto', 'Montréal', 'Vancouver', 'Toronto è la città più grande, ma non la capitale.'],
        ['curiosità', 'Quale foglia compare sulla bandiera canadese?', 'Foglia d\'acero', 'Foglia di quercia', 'Foglia di palma', 'Foglia di trifoglio', 'La bandiera attuale risale al 1965.'],
        ['monumenti', 'Quali celebri cascate segnano il confine tra Canada e Stati Uniti?', 'Cascate del Niagara', 'Cascate Vittoria', 'Cascate Iguazú', 'Cascate Angel', 'Fanno parte del fiume Niagara.']
      ],
      chim: [
        ['chimica', 'Il bacino di Sudbury, in Canada, è tra i maggiori giacimenti di quale metallo?', 'Nichel', 'Alluminio', 'Titanio', 'Mercurio',
          'Si pensa che si sia formato dopo l\'impatto di un grande meteorite.'],
        ['chimica', 'Quale elemento ha numero atomico 28?', 'Nichel', 'Cobalto', 'Rame', 'Zinco',
          'Cobalto è 27, rame 29, zinco 30.']
      ]
    },
    /* ------------------------------ STATI UNITI ------------------------------ */
    {
      id: 'us', fl: 'us', nome: 'Stati Uniti', capitale: 'Washington', lat: 38.91, lon: -77.04,
      el: { s: 'Am', nome: 'Americio', z: 95 },
      geo: [
        ['capitale', 'Qual è la capitale degli Stati Uniti?', 'Washington D.C.', 'New York', 'Los Angeles', 'Chicago', 'New York è la città più grande, ma non la capitale.'],
        ['monumenti', 'Quale statua accoglie chi arriva al porto di New York?', 'Statua della Libertà', 'Cristo Redentore', 'Mount Rushmore', 'Sfinge', 'Fu un dono della Francia nel 1886.'],
        ['bandiera', 'Quante stelle ha oggi la bandiera degli Stati Uniti?', '50', '13', '48', '52', 'Una stella per ogni stato; le 13 strisce ricordano le colonie originarie.']
      ],
      chim: [
        ['chimica', 'In quale oggetto di casa si trova una piccola quantità di americio?', 'Rilevatore di fumo', 'Microonde', 'Frigorifero', 'Lampadina',
          'L\'americio-241 ionizza l\'aria nel rilevatore e fa scattare l\'allarme col fumo.'],
        ['chimica', 'Quale scienziato americano ha contribuito a scoprire americio e californio?', 'Glenn Seaborg', 'Thomas Edison', 'Linus Pauling', 'Albert Einstein',
          'L\'americio fu prodotto nel 1944 a Chicago; il nome ricorda le Americhe.']
      ]
    },
    /* ------------------------------ MOZAMBICO ------------------------------ */
    {
      id: 'mz', fl: 'mz', nome: 'Mozambico', capitale: 'Maputo', lat: -25.97, lon: 32.57,
      el: { s: 'C', nome: 'Carbonio', z: 6 },
      geo: [
        ['capitale', 'Qual è la capitale del Mozambico?', 'Maputo', 'Beira', 'Nampula', 'Luanda', 'Maputo si affaccia sull\'Oceano Indiano.'],
        ['mari', 'Quale oceano bagna la costa del Mozambico?', 'Oceano Indiano', 'Oceano Atlantico', 'Oceano Pacifico', 'Oceano Artico', 'Il Canale di Mozambico lo separa dal Madagascar.'],
        ['lingua', 'Quale lingua è ufficiale in Mozambico?', 'Portoghese', 'Inglese', 'Francese', 'Swahili', 'Il Mozambico è stato una colonia portoghese fino al 1975.']
      ],
      chim: [
        ['chimica', 'A Balama, in Mozambico, si estrae grafite: di quale elemento è fatta?', 'Carbonio', 'Piombo', 'Silicio', 'Zolfo',
          'La mina delle matite è grafite: carbonio puro, come il diamante.'],
        ['chimica', 'Il rosso dei rubini di Montepuez dipende da tracce di quale elemento?', 'Cromo', 'Ferro', 'Cobalto', 'Rame',
          'Il rubino è corindone (ossido di alluminio) con un po\' di cromo.']
      ]
    },
    /* ------------------------------ SUDAFRICA ------------------------------ */
    {
      id: 'za', fl: 'za', nome: 'Sudafrica', capitale: 'Pretoria', lat: -25.75, lon: 28.19,
      el: { s: 'Pt', nome: 'Platino', z: 78 },
      geo: [
        ['capitale', 'Quale città è la capitale legislativa del Sudafrica?', 'Città del Capo', 'Johannesburg', 'Durban', 'Bloemfontein', 'Il Sudafrica ha tre capitali: Pretoria, Città del Capo e Bloemfontein.'],
        ['curiosità', 'Quale leader, premio Nobel per la pace nel 1993, fu presidente del Sudafrica dal 1994?', 'Nelson Mandela', 'Desmond Tutu', 'Kofi Annan', 'Thabo Mbeki', 'Era stato in carcere per 27 anni.'],
        ['mari', 'Quale capo del Sudafrica fu doppiato da Vasco da Gama?', 'Capo di Buona Speranza', 'Capo Horn', 'Capo Nord', 'Capo Verde', 'Aprì la rotta marittima verso l\'India.']
      ],
      chim: [
        ['chimica', 'Il Sudafrica è il primo produttore di quale prezioso metallo dei catalizzatori delle auto?', 'Platino', 'Argento', 'Alluminio', 'Stagno',
          'Il platino aiuta a trasformare i gas di scarico in sostanze meno nocive.'],
        ['chimica', 'Qual è il simbolo chimico del platino?', 'Pt', 'Pl', 'Pa', 'Pn',
          'Il nome viene dallo spagnolo "platina", cioè "piccolo argento".']
      ]
    },
    /* ------------------------------ TURCHIA ------------------------------ */
    {
      id: 'tr', fl: 'tr', nome: 'Turchia', capitale: 'Ankara', lat: 39.93, lon: 32.86,
      el: { s: 'B', nome: 'Boro', z: 5 },
      geo: [
        ['capitale', 'Qual è la capitale della Turchia?', 'Ankara', 'Istanbul', 'Smirne', 'Bursa', 'Istanbul è la città più grande, ma la capitale è Ankara.'],
        ['mari', 'Quale stretto attraversa Istanbul e divide Europa e Asia?', 'Bosforo', 'Gibilterra', 'Messina', 'Dardanelli', 'Il Bosforo collega il Mar Nero al Mar di Marmara.'],
        ['monumenti', 'Come si chiama la celebre basilica con cupola gigante di Istanbul?', 'Santa Sofia', 'San Marco', 'San Pietro', 'Sagrada Família', 'Fu costruita nel VI secolo.']
      ],
      chim: [
        ['chimica', 'La Turchia ha le maggiori riserve mondiali di quale elemento?', 'Boro', 'Bario', 'Bromo', 'Berillio',
          'Il boro si trova soprattutto nei minerali come il borace.'],
        ['chimica', 'Quale vetro, resistente agli sbalzi di calore, contiene boro?', 'Vetro borosilicato', 'Vetro al piombo', 'Vetro sodico-calcico', 'Vetro colorato',
          'Si usa per le provette e per le pirofile da forno.']
      ]
    },
    /* ------------------------------ MAROCCO ------------------------------ */
    {
      id: 'ma', fl: 'ma', nome: 'Marocco', capitale: 'Rabat', lat: 34.02, lon: -6.84,
      el: { s: 'P', nome: 'Fosforo', z: 15 },
      geo: [
        ['capitale', 'Qual è la capitale del Marocco?', 'Rabat', 'Casablanca', 'Marrakech', 'Fès', 'Casablanca è la città più grande, ma la capitale è Rabat.'],
        ['monumenti', 'Quale grande moschea si affaccia sull\'oceano a Casablanca?', 'Moschea Hassan II', 'Moschea Blu', 'Grande Moschea della Mecca', 'Mezquita', 'Il suo minareto supera i 200 metri.'],
        ['monti', 'Quale catena montuosa attraversa il Marocco?', 'Atlante', 'Ande', 'Pirenei', 'Urali', 'Il punto più alto è il Toubkal.']
      ],
      chim: [
        ['chimica', 'A cosa servono soprattutto i fosfati, di cui il Marocco ha enormi riserve?', 'Concimi', 'Carburanti', 'Cemento', 'Vetro',
          'Il fosforo è un nutriente essenziale per le piante.'],
        ['chimica', 'Chi isolò il fosforo nel 1669 distillando l\'urina?', 'Hennig Brand', 'Antoine Lavoisier', 'John Dalton', 'Robert Bunsen',
          'Il fosforo bianco brilla al buio: il nome significa "portatore di luce".']
      ]
    },
    /* ------------------------------ RD CONGO ------------------------------ */
    {
      id: 'cd', fl: 'cd', nome: 'RD Congo', capitale: 'Kinshasa', lat: -4.44, lon: 15.27,
      el: { s: 'Co', nome: 'Cobalto', z: 27 },
      geo: [
        ['capitale', 'Qual è la capitale della Repubblica Democratica del Congo?', 'Kinshasa', 'Brazzaville', 'Lubumbashi', 'Goma', 'Brazzaville è la capitale dell\'altro Congo, di fronte a Kinshasa.'],
        ['natura', 'Quale grande foresta pluviale, seconda al mondo dopo l\'Amazzonia, copre gran parte del paese?', 'Bacino del Congo', 'Taiga siberiana', 'Foresta Nera', 'Mata Atlantica', 'È un enorme serbatoio di carbonio.'],
        ['curiosità', 'Quale primate, parente stretto dell\'uomo, vive solo nelle foreste congolesi?', 'Bonobo', 'Orango', 'Lemure', 'Macaco giapponese', 'Il bonobo vive solo a sud del fiume Congo.']
      ],
      chim: [
        ['chimica', 'La RD Congo produce la maggior parte di quale metallo delle batterie?', 'Cobalto', 'Magnesio', 'Argento', 'Piombo',
          'Il cobalto serve per le batterie di telefoni e auto elettriche.'],
        ['chimica', 'Di quale colore tingeva il cobalto il vetro e la ceramica?', 'Blu', 'Rosso', 'Verde', 'Giallo',
          'Il "blu cobalto" si usa da secoli per vetri e porcellane.']
      ]
    },
    /* ------------------------------ INDONESIA ------------------------------ */
    {
      id: 'id', fl: 'id', nome: 'Indonesia', capitale: 'Giacarta', lat: -6.21, lon: 106.85,
      el: { s: 'S', nome: 'Zolfo', z: 16 },
      geo: [
        ['curiosità', 'Quale isola indonesiana, famosa per templi e risaie, è meta di turisti?', 'Bali', 'Madagascar', 'Sri Lanka', 'Okinawa', 'Bali è chiamata "isola degli dei".'],
        ['lingua', 'Come si chiama la lingua ufficiale dell\'Indonesia?', 'Bahasa Indonesia', 'Giavanese', 'Hindi', 'Tagalog', 'È la lingua che unisce centinaia di gruppi etnici.'],
        ['natura', 'Quale vulcano indonesiano esplose nel 1883 con un boato udito a migliaia di km?', 'Krakatoa', 'Etna', 'Fuji', 'Vesuvio', 'Si trova tra Giava e Sumatra.']
      ],
      chim: [
        ['chimica', 'Quale elemento giallo estraggono i minatori nel cratere del vulcano Ijen, a Giava?', 'Zolfo', 'Oro', 'Rame', 'Piombo',
          'Nel cratere lo zolfo si deposita e viene raccolto a mano.'],
        ['chimica', 'Di quale colore sono le fiamme dello zolfo che brucia nell\'Ijen?', 'Blu', 'Rosso', 'Verde', 'Viola',
          'È il fenomeno delle "fiamme blu" dei gas sulfurei che bruciano di notte.']
      ]
    },
    /* ------------------------------ ARGENTINA ------------------------------ */
    {
      id: 'ar', fl: 'ar', nome: 'Argentina', capitale: 'Buenos Aires', lat: -34.60, lon: -58.38,
      el: { s: 'Ag', nome: 'Argento', z: 47 },
      geo: [
        ['capitale', 'Qual è la capitale dell\'Argentina?', 'Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'Buenos Aires sorge sul Río de la Plata.'],
        ['curiosità', 'Quale ballo, nato a Buenos Aires, è famoso in tutto il mondo?', 'Tango', 'Samba', 'Flamenco', 'Salsa', 'Il tango nacque alla fine dell\'Ottocento.'],
        ['monti', 'Quale montagna, la più alta delle Americhe, si trova in Argentina?', 'Aconcagua', 'Denali', 'Chimborazo', 'Huascarán', 'L\'Aconcagua supera i 6900 metri.']
      ],
      chim: [
        ['chimica', 'Qual è il simbolo chimico dell\'argento, da cui deriva il nome Argentina?', 'Ag', 'Ar', 'Au', 'Ap',
          'Viene dal latino "argentum". L\'Argentina prende il nome dal Río de la Plata, il "fiume d\'argento".'],
        ['chimica', 'Quale composto dell\'argento annerisce le pellicole fotografiche?', 'Bromuro d\'argento', 'Cloruro di sodio', 'Solfato di rame', 'Ossido di ferro',
          'I sali d\'argento sono sensibili alla luce: per questo servono per le pellicole.']
      ]
    },
    /* ------------------------------ REGNO UNITO (finale) ------------------------------ */
    {
      id: 'gb', fl: 'gb', nome: 'Regno Unito', capitale: 'Londra', lat: 51.51, lon: -0.13, finale: true,
      el: { s: 'Sr', nome: 'Stronzio', z: 38 },
      geo: [
        ['fiumi', 'Quale fiume attraversa Londra?', 'Tamigi', 'Severn', 'Tweed', 'Senna', 'Il Tamigi sfocia nel Mare del Nord.'],
        ['monumenti', 'Quale enorme cerchio di pietre preistorico si trova in Inghilterra?', 'Stonehenge', 'Carnac', 'Newgrange', 'Teotihuacan', 'Le pietre sono state erette oltre 4000 anni fa.'],
        ['moneta', 'Qual è la moneta del Regno Unito?', 'Sterlina', 'Euro', 'Corona', 'Dollaro', 'La sterlina è una delle monete più antiche ancora in uso.']
      ],
      chim: []
    },
    /* ------------------------------ UCRAINA (finale) ------------------------------ */
    {
      id: 'ua', fl: 'ua', nome: 'Ucraina', capitale: 'Kiev', lat: 50.45, lon: 30.52, finale: true,
      el: { s: 'Sr', nome: 'Stronzio', z: 38 },
      geo: [
        ['capitale', 'Qual è la capitale dell\'Ucraina?', 'Kiev', 'Leopoli', 'Odessa', 'Charkiv', 'Si scrive anche "Kyiv" ed è sul fiume Dnipro.'],
        ['mari', 'Quale mare bagna la costa sud dell\'Ucraina?', 'Mar Nero', 'Mar Baltico', 'Mar Caspio', 'Mare del Nord', 'Sul Mar Nero si affaccia Odessa.'],
        ['bandiera', 'Quali colori ha la bandiera ucraina, a bande orizzontali?', 'Azzurro sopra, giallo sotto', 'Giallo sopra, azzurro sotto', 'Bianco, rosso, nero', 'Rosso sopra, verde sotto', 'Ricorda il cielo sopra i campi di grano.']
      ],
      chim: []
    }
  ];

  // Domande di chimica del gran finale: sempre sullo stronzio (Sr).
  // Le prime due (colore della fiamma e gruppo della tavola periodica) sono obbligatorie.
  var STRONZIO = [
    ['chimica', 'Quale colore dà lo stronzio alla fiamma dei fuochi d\'artificio?', 'Rosso', 'Verde', 'Blu', 'Giallo',
      'I sali di stronzio bruciano di rosso carminio; il verde è del bario, il blu del rame.'],
    ['chimica', 'Chernobyl ha liberato stronzio-90: in quale gruppo della tavola periodica sta lo stronzio?', 'Gruppo 2: alcalino-terrosi', 'Gruppo 1: alcalini', 'Gruppo 17: alogeni', 'Gruppo 18: gas nobili',
      'Come il calcio, che sta nello stesso gruppo, lo stronzio si deposita nelle ossa: per questo lo stronzio-90 è pericoloso.'],
    ['chimica', 'Da quale villaggio scozzese prende il nome lo stronzio?', 'Strontian', 'Stornoway', 'Stromness', 'Strathaven',
      'Nel 1790 un minerale trovato vicino a Strontian rivelò un nuovo elemento.'],
    ['chimica', 'Chi isolò lo stronzio nel 1808 con l\'elettrolisi?', 'Humphry Davy', 'Marie Curie', 'Antoine Lavoisier', 'Robert Boyle',
      'Davy isolò anche potassio, sodio, calcio, bario e magnesio.']
  ];

  // ---- trasformazione delle righe compatte in oggetti (non toccare) ----
  function q(row) {
    return { tipo: row[0], q: row[1], a: row[2], w: [row[3], row[4], row[5]], nota: row[6] || '' };
  }
  function flagEmoji(code) {
    return String.fromCodePoint.apply(null, code.toUpperCase().split('').map(function (c) { return 127397 + c.charCodeAt(0); }));
  }
  var countries = P.map(function (p) {
    return {
      id: p.id, nome: p.nome, capitale: p.capitale, lat: p.lat, lon: p.lon,
      flag: flagEmoji(p.fl), flagFile: 'assets/flags/' + p.fl + '.svg',
      elemento: p.el, finale: !!p.finale,
      geo: p.geo.map(q), chim: p.chim.map(q)
    };
  });

  window.GAME_DATA = { countries: countries, stronzio: STRONZIO.map(q) };
})();
