/* ==========================================================================
   DATI DEL GIOCO: paesi, domande di geografia e di chimica.
   Per aggiungere un paese o una domanda basta copiare un blocco esistente
   (vedi README.md). Nessuna modifica al codice è necessaria.

   Ogni domanda è una riga:
     [ 'tipo', 'domanda', 'risposta giusta', 'sbagliata 1', 'sbagliata 2', 'sbagliata 3', 'nota' ]
   Le domande di CHIMICA hanno un ottavo campo obbligatorio: il simbolo dell'elemento che si vince
   rispondendo giusto (es. 'Sr'). Quell'elemento diventa disponibile nella tavola periodica del passaporto.
   Le domande con 'Sr' (stronzio) lanciano anche i fuochi rossi.

   - le risposte vengono mescolate a ogni domanda dal gioco;
   - tieni le risposte sotto i ~28 caratteri e le domande sotto i ~95 per
     farle stare nel fumetto e sui pulsanti di uno schermo piccolo;
   - il campo "fl" è il codice ISO a 2 lettere: serve per la bandiera (assets/flags/xx.svg)
     e per l'emoji della bandiera.
   ========================================================================== */
(function () {
  'use strict';

  // Elenco dei paesi dell'avventura (50).
  var P = [
    /* ------------------------------ ITALIA ------------------------------ */
    {
      id: 'it', fl: 'it', nome: 'Italia', capitale: 'Roma', lat: 41.90, lon: 12.50,
      geo: [
        ['mari', 'Quale mare separa l\'Italia dalla penisola balcanica?', 'Mare Adriatico', 'Mar Tirreno', 'Mar Baltico', 'Mar Egeo', 'L\'Adriatico bagna la costa orientale italiana e quella dei Balcani.'],
        ['monumenti', 'In quale città italiana si trova il Colosseo?', 'Roma', 'Napoli', 'Firenze', 'Verona', 'Il Colosseo è l\'anfiteatro costruito dai Romani nel I secolo.'],
        ['confini', 'Quale di questi paesi confina con l\'Italia?', 'Svizzera', 'Germania', 'Ungheria', 'Spagna', 'Confina con Francia, Svizzera, Austria e Slovenia.'],
        ['curiosità', 'Quale vulcano attivo domina la Sicilia orientale?', 'Etna', 'Vesuvio', 'Monte Bianco', 'Cervino', 'L\'Etna è il vulcano attivo più alto d\'Europa.']
      ],
      chim: [
        ['chimica', 'Il tecnezio, primo elemento creato in laboratorio, fu individuato nel 1937 in quale città?', 'Palermo', 'Roma', 'Milano', 'Torino', 'Perrier e Segrè lo trovarono a Palermo in un campione di molibdeno irradiato a Berkeley.', 'Tc'],
        ['chimica', 'Che cosa significa "tecnezio" in greco antico?', 'Artificiale', 'Luminoso', 'Pesante', 'Freddo', 'Dal greco "technetos": è stato il primo elemento prodotto dall\'uomo.', 'Tc'],
        ['chimica', 'Il fermio onora Enrico Fermi: che cosa costruì a Chicago nel 1942?', 'Il primo reattore nucleare', 'Il primo laser', 'Il primo computer', 'La prima bomba H', 'Si chiamava Chicago Pile-1.', 'Fm'],
        ['chimica', 'Dove lavorava a Roma il gruppo di fisici di Fermi detto "ragazzi di via Panisperna"?', 'Roma', 'Torino', 'Pisa', 'Padova', 'Il gruppo studiò i neutroni negli anni Trenta.', 'Fm']
      ]
    },
    /* ------------------------------ FRANCIA ------------------------------ */
    {
      id: 'fr', fl: 'fr', nome: 'Francia', capitale: 'Parigi', lat: 48.86, lon: 2.35,
      geo: [
        ['monumenti', 'Quale torre di ferro è il simbolo di Parigi?', 'Torre Eiffel', 'Torre di Pisa', 'Tower Bridge', 'Space Needle', 'Fu inaugurata per l\'Esposizione universale del 1889.'],
        ['mari', 'Quale mare bagna la costa sud della Francia?', 'Mar Mediterraneo', 'Mar Baltico', 'Mar Nero', 'Mare del Nord', 'Sulla costa mediterranea si trovano Marsiglia e Nizza.'],
        ['moneta', 'Qual è la moneta della Francia?', 'Euro', 'Franco', 'Sterlina', 'Corona', 'Dal 2002 ha sostituito il franco francese.'],
        ['bandiera', 'Quali sono i colori della bandiera francese?', 'Blu, bianco, rosso', 'Rosso, bianco, verde', 'Blu, giallo, rosso', 'Nero, rosso, oro', 'Si chiama "tricolore" ed è a bande verticali.']
      ],
      chim: [
        ['chimica', 'Quale chimica francese scoprì il francio nel 1939?', 'Marguerite Perey', 'Marie Curie', 'Irène Joliot-Curie', 'Rosalind Franklin', 'Lavorava all\'Istituto del Radio di Parigi, e chiamò l\'elemento come la sua patria.', 'Fr'],
        ['chimica', 'A quale gruppo appartiene il francio?', 'Metalli alcalini', 'Gas nobili', 'Alogeni', 'Metalli di transizione', 'È il più pesante dei metalli alcalini ed è rarissimo e instabile.', 'Fr'],
        ['chimica', 'Il gallio prende il nome dalla Gallia, antico nome di quale paese?', 'Francia', 'Spagna', 'Italia', 'Svizzera', 'Lo scoprì Lecoq de Boisbaudran nel 1875.', 'Ga'],
        ['chimica', 'Il gallio si scioglie a circa 30 °C: che cosa succede se lo tieni in mano?', 'Si scioglie', 'Esplode', 'Diventa gas', 'Si colora di rosso', 'Fonde nel palmo della mano.', 'Ga'],
        ['chimica', 'Chi diede il nome "ossigeno" a questo elemento nel 1777?', 'Antoine Lavoisier', 'Joseph Priestley', 'Carl Scheele', 'Henry Cavendish', 'Priestley e Scheele l\'avevano già ottenuto.', 'O'],
        ['chimica', 'Che cosa significa "ossigeno" in greco antico?', 'Che genera acidi', 'Che genera acqua', 'Che fa respirare', 'Che brucia', 'Lavoisier credeva che fosse in tutti gli acidi: si sbagliava.', 'O'],
        ['chimica', 'Quale ingegnere francese creò nel 1910 le prime insegne luminose al neon?', 'Georges Claude', 'Gustave Eiffel', 'Louis Lumière', 'Thomas Edison', 'Il neon brilla di rosso-arancio.', 'Ne']
      ]
    },
    /* ------------------------------ GERMANIA ------------------------------ */
    {
      id: 'de', fl: 'de', nome: 'Germania', capitale: 'Berlino', lat: 52.52, lon: 13.40,
      geo: [
        ['capitale', 'Qual è la capitale della Germania?', 'Berlino', 'Monaco', 'Amburgo', 'Francoforte', 'Berlino è capitale anche della Germania riunificata dal 1990.'],
        ['monumenti', 'Come si chiama la porta monumentale simbolo di Berlino?', 'Porta di Brandeburgo', 'Porta Venezia', 'Porta di Alcalá', 'Porta Pia', 'Fu costruita alla fine del Settecento.'],
        ['fiumi', 'Quale grande fiume attraversa Colonia?', 'Reno', 'Danubio', 'Elba', 'Senna', 'Il Reno nasce in Svizzera e sfocia nel Mare del Nord.']
      ],
      chim: [
        ['chimica', 'Chi scoprì il germanio nel 1886 e lo chiamò come la sua patria?', 'Clemens Winkler', 'Robert Bunsen', 'Justus von Liebig', 'Fritz Haber', 'Winkler lo trovò in un minerale d\'argento a Freiberg, in Sassonia.', 'Ge'],
        ['chimica', 'Quale chimico russo aveva previsto il germanio con il nome "eka-silicio"?', 'Dmitrij Mendeleev', 'Michail Lomonosov', 'Ivan Pavlov', 'Igor Kurčatov', 'Mendeleev aveva lasciato un posto vuoto nella tavola periodica e ne aveva previsto le proprietà.', 'Ge'],
        ['chimica', 'Quali due scienziati scoprirono il cesio nel 1860 con lo spettroscopio, a Heidelberg?', 'Bunsen e Kirchhoff', 'Liebig e Wöhler', 'Hahn e Meitner', 'Planck e Einstein', 'Il nome viene dal latino "caesius", azzurro del cielo.', 'Cs'],
        ['chimica', 'Per misurare che cosa si usa il cesio negli orologi atomici?', 'Il tempo', 'La distanza', 'La temperatura', 'La velocità', 'Il secondo è definito dalle oscillazioni degli atomi di cesio.', 'Cs'],
        ['chimica', 'In quale istituto vicino a Darmstadt è stato scoperto il darmstadtio nel 1994?', 'GSI', 'CERN', 'RIKEN', 'JINR', 'Lì furono creati anche bohrio, hassio e meitnerio.', 'Ds'],
        ['chimica', 'Il darmstadtio è artificiale: quale numero atomico ha?', '110', '108', '112', '116', 'Dura una frazione di secondo.', 'Ds']
      ]
    },
    /* ------------------------------ POLONIA ------------------------------ */
    {
      id: 'pl', fl: 'pl', nome: 'Polonia', capitale: 'Varsavia', lat: 52.23, lon: 21.01,
      geo: [
        ['capitale', 'Qual è la capitale della Polonia?', 'Varsavia', 'Cracovia', 'Danzica', 'Breslavia', 'Cracovia è stata capitale in passato, ma oggi lo è Varsavia.'],
        ['mari', 'Quale mare bagna la costa nord della Polonia?', 'Mar Baltico', 'Mar Nero', 'Mare del Nord', 'Mar Adriatico', 'Sul Baltico si affaccia Danzica.'],
        ['curiosità', 'Vicino a quale città polacca si trova la miniera di sale di Wieliczka?', 'Cracovia', 'Danzica', 'Poznań', 'Lublino', 'È patrimonio UNESCO, con cappelle scavate nel sale.']
      ],
      chim: [
        ['chimica', 'Chi scoprì il polonio nel 1898 e lo chiamò come la Polonia?', 'Marie Curie', 'Irène Joliot-Curie', 'Lise Meitner', 'Dmitrij Mendeleev', 'Marie Skłodowska-Curie era nata a Varsavia e lo scoprì insieme al marito Pierre.', 'Po'],
        ['chimica', 'Da quale minerale radioattivo i Curie estrassero il polonio?', 'Pechblenda', 'Quarzo', 'Calcite', 'Bauxite', 'Dalla pechblenda (uraninite) ottennero anche il radio.', 'Po'],
        ['chimica', 'Il copernicio è dedicato a Copernico: quale idea ebbe nel Cinquecento?', 'La Terra gira attorno al Sole', 'La Terra è piatta', 'La Luna è cava', 'Il Sole è un pianeta', 'Pubblicò la teoria nel 1543.', 'Cn'],
        ['chimica', 'In quale anno fu ufficialmente chiamato copernicio l\'elemento 112?', '2010', '1996', '1969', '2016', 'Fu scoperto nel 1996 nel laboratorio GSI di Darmstadt.', 'Cn']
      ]
    },
    /* ------------------------------ RUSSIA ------------------------------ */
    {
      id: 'ru', fl: 'ru', nome: 'Russia', capitale: 'Mosca', lat: 55.76, lon: 37.62,
      geo: [
        ['capitale', 'Qual è la capitale della Russia?', 'Mosca', 'San Pietroburgo', 'Kazan', 'Novosibirsk', 'San Pietroburgo fu capitale dell\'impero russo fino al 1918.'],
        ['laghi', 'Quale lago russo è il più profondo del mondo?', 'Lago Bajkal', 'Lago Ladoga', 'Lago Onega', 'Lago Vättern', 'Il Bajkal supera i 1600 metri di profondità.'],
        ['monumenti', 'Su quale piazza di Mosca sorge la cattedrale di San Basilio?', 'Piazza Rossa', 'Piazza del Palazzo', 'Piazza Tienanmen', 'Piazza Taksim', 'Accanto c\'è il Cremlino.']
      ],
      chim: [
        ['chimica', 'In quale città russa Karl Claus scoprì il rutenio nel 1844?', 'Kazan', 'Mosca', 'San Pietroburgo', 'Omsk', 'Il nome viene da "Ruthenia", antico nome latino della Russia.', 'Ru'],
        ['chimica', 'Quale chimico russo pubblicò la tavola periodica nel 1869?', 'Dmitrij Mendeleev', 'Michail Lomonosov', 'Ivan Pavlov', 'Igor Kurčatov', 'La ordinò per massa atomica e lasciò caselle vuote per elementi ancora ignoti.', 'Md'],
        ['chimica', 'Da quale antico nome latino di una regione russa prende il nome il rutenio?', 'Ruthenia', 'Tartaria', 'Scizia', 'Boemia', 'Lo scoprì Karl Claus nel 1844, a Kazan.', 'Ru'],
        ['chimica', 'Il dubnio prende il nome da una città russa: quale?', 'Dubna', 'Tula', 'Suzdal', 'Tver', 'A Dubna c\'è un istituto internazionale di ricerca nucleare.', 'Db'],
        ['chimica', 'Quale numero atomico ha il dubnio?', '105', '101', '110', '115', 'È un elemento artificiale, molto instabile.', 'Db'],
        ['chimica', 'Quale elemento porta il nome del fisico russo Jurij Oganesjan?', 'Oganesson', 'Dubnio', 'Moscovio', 'Flerovio', 'È l\'elemento più pesante noto, il numero 118.', 'Og'],
        ['chimica', 'In quale gruppo della tavola periodica sta l\'oganesson?', 'Gas nobili', 'Alogeni', 'Alcalini', 'Metalli di transizione', 'Chiude la settima riga della tavola.', 'Og'],
        ['chimica', 'Quale elemento, il numero 101, è dedicato a Mendeleev?', 'Mendelevio', 'Moscovio', 'Meitnerio', 'Manganese', 'Lo ottenne Seaborg con il suo gruppo nel 1955.', 'Md']
      ]
    },
    /* ------------------------------ SVEZIA ------------------------------ */
    {
      id: 'se', fl: 'se', nome: 'Svezia', capitale: 'Stoccolma', lat: 59.33, lon: 18.07,
      geo: [
        ['capitale', 'Qual è la capitale della Svezia?', 'Stoccolma', 'Göteborg', 'Malmö', 'Uppsala', 'Stoccolma è costruita su 14 isole.'],
        ['moneta', 'Qual è la moneta della Svezia?', 'Corona svedese', 'Euro', 'Sterlina', 'Złoty', 'La Svezia è nell\'UE ma non ha adottato l\'euro.'],
        ['curiosità', 'Quale premio, creato da un chimico svedese, si consegna a Stoccolma?', 'Premio Nobel', 'Premio Oscar', 'Premio Pulitzer', 'Palma d\'oro', 'Alfred Nobel lo istituì con il suo testamento nel 1895.']
      ],
      chim: [
        ['chimica', 'Il villaggio svedese di Ytterby ha dato il nome a quanti elementi?', 'Quattro', 'Uno', 'Due', 'Sette', 'Ittrio, itterbio, terbio ed erbio: tutti scoperti nei minerali di una cava di Ytterby.', 'Y'],
        ['chimica', 'Quale chimico svedese inventò la dinamite nel 1867?', 'Alfred Nobel', 'Jöns Berzelius', 'Anders Celsius', 'Svante Arrhenius', 'Nobel rese maneggevole la nitroglicerina mescolandola a una terra porosa, la farina fossile.', 'No'],
        ['chimica', 'Quale di questi elementi prende il nome dal villaggio svedese di Ytterby?', 'Terbio', 'Torio', 'Tellurio', 'Titanio', 'Ytterby ha dato il nome a ittrio, itterbio, terbio ed erbio.', 'Y'],
        ['chimica', 'Quale chimico svedese scoprì il cloro nel 1774?', 'Carl Wilhelm Scheele', 'Jöns Berzelius', 'Anders Celsius', 'Alfred Nobel', 'Scheele scoprì anche l\'ossigeno, ma lo pubblicò dopo Priestley.', 'Cl'],
        ['chimica', 'Di quale colore è il gas cloro?', 'Giallo-verde', 'Incolore', 'Rosso', 'Blu', 'Il nome viene dal greco "chloros", verde pallido.', 'Cl'],
        ['chimica', 'Il nobelio è stato chiamato così in onore di chi?', 'Alfred Nobel', 'Niels Bohr', 'Marie Curie', 'Max Planck', 'Nobel istituì i premi con il suo testamento.', 'No']
      ]
    },
    /* ------------------------------ SPAGNA ------------------------------ */
    {
      id: 'es', fl: 'es', nome: 'Spagna', capitale: 'Madrid', lat: 40.42, lon: -3.70,
      geo: [
        ['capitale', 'Qual è la capitale della Spagna?', 'Madrid', 'Barcellona', 'Siviglia', 'Valencia', 'Madrid è al centro della penisola iberica.'],
        ['monumenti', 'Quale basilica di Barcellona, ancora in costruzione, è opera di Gaudí?', 'Sagrada Família', 'Alhambra', 'Museo del Prado', 'Mezquita', 'I lavori sono iniziati nel 1882.'],
        ['mari', 'Quale stretto separa la Spagna dal Marocco?', 'Stretto di Gibilterra', 'Bosforo', 'Dardanelli', 'Stretto di Messina', 'Collega il Mediterraneo all\'Atlantico.']
      ],
      chim: [
        ['chimica', 'Quale elemento isolarono nel 1783 i fratelli Elhuyar, in Spagna?', 'Tungsteno', 'Platino', 'Vanadio', 'Cobalto', 'Lo ottennero dal minerale wolframite, per questo il simbolo è W (da "wolframio").', 'W'],
        ['chimica', 'Qual è il simbolo chimico del tungsteno?', 'W', 'T', 'Tu', 'Tn', 'Viene da "wolframio", il nome usato in spagnolo e tedesco.', 'W'],
        ['chimica', 'Quale città spagnola ha ospitato la più grande miniera di mercurio del mondo?', 'Almadén', 'Bilbao', 'Toledo', 'Siviglia', 'Le miniere di Almadén hanno lavorato per oltre duemila anni.', 'Hg']
      ]
    },
    /* ------------------------------ NORVEGIA ------------------------------ */
    {
      id: 'no', fl: 'no', nome: 'Norvegia', capitale: 'Oslo', lat: 59.91, lon: 10.75,
      geo: [
        ['capitale', 'Qual è la capitale della Norvegia?', 'Oslo', 'Bergen', 'Trondheim', 'Stavanger', 'Oslo si affaccia su un lungo fiordo.'],
        ['curiosità', 'Come si chiamano i profondi bracci di mare tra le montagne norvegesi?', 'Fiordi', 'Atolli', 'Delta', 'Lagune', 'Si sono formati per l\'azione dei ghiacciai.'],
        ['curiosità', 'Quale premio Nobel viene assegnato a Oslo?', 'Nobel per la pace', 'Nobel per la chimica', 'Nobel per la fisica', 'Nobel per la medicina', 'Gli altri Nobel si consegnano a Stoccolma.']
      ],
      chim: [
        ['chimica', 'Il torio prende il nome da Thor: di quale mitologia fa parte?', 'Norrena', 'Greca', 'Egizia', 'Romana', 'Il minerale (torite) fu trovato in Norvegia, su un\'isola vicino a Brevik.', 'Th'],
        ['chimica', 'Quale chimico svedese chiamò "torio" l\'elemento nel 1829?', 'Jöns Berzelius', 'John Dalton', 'Antoine Lavoisier', 'Humphry Davy', 'Berzelius lo isolò dal minerale norvegese e gli diede il nome del dio del tuono.', 'Th']
      ]
    },
    /* ------------------------------ DANIMARCA ------------------------------ */
    {
      id: 'dk', fl: 'dk', nome: 'Danimarca', capitale: 'Copenaghen', lat: 55.68, lon: 12.57,
      geo: [
        ['capitale', 'Qual è la capitale della Danimarca?', 'Copenaghen', 'Aarhus', 'Odense', 'Oslo', 'Copenaghen sorge sull\'isola di Selandia.'],
        ['curiosità', 'Quale personaggio di Andersen ha una statua sul porto di Copenaghen?', 'La Sirenetta', 'Cenerentola', 'Pinocchio', 'Peter Pan', 'La statua è del 1913.'],
        ['bandiera', 'Come si chiama la bandiera rossa con croce bianca della Danimarca?', 'Dannebrog', 'Saltire', 'Tricolore', 'Jolly Roger', 'È una delle bandiere nazionali più antiche in uso.']
      ],
      chim: [
        ['chimica', 'L\'afnio prende il nome da Hafnia, antico nome latino di quale città?', 'Copenaghen', 'Amburgo', 'Oslo', 'Helsinki', 'Fu scoperto nel 1923 a Copenaghen da Coster e Hevesy.', 'Hf'],
        ['chimica', 'Quale fisico danese studiò la struttura dell\'atomo e ha un elemento che porta il suo nome?', 'Niels Bohr', 'Max Planck', 'Albert Einstein', 'Ernest Rutherford', 'Il bohrio (Bh, numero 107) è dedicato a lui.', 'Bh'],
        ['chimica', 'Perché l\'afnio si usa nelle barre di controllo dei reattori nucleari?', 'Assorbe i neutroni', 'Emette luce', 'È liquido', 'È un gas', 'Frena la reazione a catena.', 'Hf'],
        ['chimica', 'Nel modello di Bohr del 1913, come si muovono gli elettroni?', 'Su orbite a livelli precisi', 'A caso dentro l\'atomo', 'Dentro il nucleo', 'In linea retta', 'Salto dopo salto, emettono luce.', 'Bh']
      ]
    },
    /* ------------------------------ FINLANDIA ------------------------------ */
    {
      id: 'fi', fl: 'fi', nome: 'Finlandia', capitale: 'Helsinki', lat: 60.17, lon: 24.94,
      geo: [
        ['capitale', 'Qual è la capitale della Finlandia?', 'Helsinki', 'Turku', 'Tampere', 'Oulu', 'Helsinki si affaccia sul Golfo di Finlandia.'],
        ['curiosità', 'Quale soprannome ha la Finlandia?', 'Terra dei mille laghi', 'Terra dei fiordi', 'Terra dei vulcani', 'Terra dei tulipani', 'I laghi finlandesi sono oltre 180.000.'],
        ['lingua', 'Oltre al finlandese, quale lingua è ufficiale in Finlandia?', 'Svedese', 'Norvegese', 'Russo', 'Estone', 'Una parte della popolazione parla svedese.']
      ],
      chim: [
        ['chimica', 'A quale chimico finlandese è dedicato il gadolinio?', 'Johan Gadolin', 'Alvar Aalto', 'Jean Sibelius', 'Anders Celsius', 'Gadolin scoprì l\'ittrio nel 1794; il minerale gadolinite porta il suo nome, e da lì anche l\'elemento.', 'Gd'],
        ['chimica', 'Il gadolinio è usato come mezzo di contrasto in quale esame medico?', 'Risonanza magnetica', 'Radiografia', 'Ecografia', 'Elettrocardiogramma', 'I suoi composti rendono più nitide le immagini della risonanza magnetica.', 'Gd']
      ]
    },
    /* ------------------------------ GIAPPONE ------------------------------ */
    {
      id: 'jp', fl: 'jp', nome: 'Giappone', capitale: 'Tokyo', lat: 35.68, lon: 139.69,
      geo: [
        ['capitale', 'Qual è la capitale del Giappone?', 'Tokyo', 'Kyoto', 'Osaka', 'Hiroshima', 'Kyoto è stata capitale imperiale per oltre mille anni.'],
        ['curiosità', 'Come si chiama il celebre treno ad alta velocità giapponese?', 'Shinkansen', 'Eurostar', 'TGV', 'Frecciarossa', 'Il primo Shinkansen corse nel 1964.'],
        ['monumenti', 'Quale vulcano è la montagna più alta del Giappone?', 'Monte Fuji', 'Monte Kenya', 'Monte Olimpo', 'Monte Rushmore', 'Il Fuji è alto 3776 metri.']
      ],
      chim: [
        ['chimica', 'Quale istituto di ricerca giapponese ha scoperto il nihonio?', 'RIKEN', 'Sony', 'Toyota', 'Università di Tokyo', 'Lo scoprì il gruppo di Kosuke Morita; il nome fu approvato nel 2016.', 'Nh'],
        ['chimica', 'Il nihonio è il primo elemento scoperto in quale continente?', 'Asia', 'Europa', 'Africa', 'America', '"Nihon" è il modo in cui i giapponesi chiamano il loro paese.', 'Nh']
      ]
    },
    /* ------------------------------ CINA ------------------------------ */
    {
      id: 'cn', fl: 'cn', nome: 'Cina', capitale: 'Pechino', lat: 39.90, lon: 116.41,
      geo: [
        ['capitale', 'Qual è la capitale della Cina?', 'Pechino', 'Shanghai', 'Hong Kong', 'Nanchino', 'Pechino ospita la Città Proibita.'],
        ['monumenti', 'Quale grande opera difensiva attraversa il nord della Cina?', 'Grande Muraglia', 'Muro di Adriano', 'Muro di Berlino', 'Grande Barriera', 'Le sue parti più antiche risalgono a oltre 2000 anni fa.'],
        ['curiosità', 'Quale animale bianco e nero, simbolo della Cina, mangia bambù?', 'Panda gigante', 'Koala', 'Orso polare', 'Yak', 'Un panda mangia anche più di 10 kg di bambù al giorno.']
      ],
      chim: [
        ['chimica', 'Quale miscela inventata in Cina contiene salnitro (nitrato di potassio), zolfo e carbone?', 'Polvere da sparo', 'Inchiostro', 'Vernice', 'Cemento', 'Nacque attorno al IX secolo e fu usata anche per i primi fuochi d\'artificio.', 'K'],
        ['chimica', 'Quale colore dà il potassio alla fiamma?', 'Viola chiaro', 'Rosso carminio', 'Verde smeraldo', 'Giallo intenso', 'Il sodio dà il giallo, il litio il rosso, il rame il verde-azzurro.', 'K'],
        ['chimica', 'Quale elemento di simbolo Sb la Cina estrae più di qualsiasi altro paese?', 'Antimonio', 'Arsenico', 'Stagno', 'Cadmio', 'Si usa per rendere meno infiammabili plastiche e tessuti.', 'Sb'],
        ['chimica', 'Da quale parola latina deriva il simbolo Sb?', 'Stibium', 'Sabulum', 'Stannum', 'Sibilum', 'Gli Egizi lo usavano per il trucco degli occhi.', 'Sb']
      ]
    },
    /* ------------------------------ INDIA ------------------------------ */
    {
      id: 'in', fl: 'in', nome: 'India', capitale: 'Nuova Delhi', lat: 28.61, lon: 77.21,
      geo: [
        ['capitale', 'Qual è la capitale dell\'India?', 'Nuova Delhi', 'Mumbai', 'Calcutta', 'Bangalore', 'Mumbai è la città più popolosa, ma non è la capitale.'],
        ['monumenti', 'Quale mausoleo di marmo bianco sorge ad Agra?', 'Taj Mahal', 'Angkor Wat', 'Borobudur', 'Tempio d\'Oro', 'Fu costruito nel Seicento per la moglie di un imperatore.'],
        ['fiumi', 'Quale fiume sacro bagna la città di Varanasi?', 'Gange', 'Indo', 'Brahmaputra', 'Mekong', 'Il Gange sfocia nel Golfo del Bengala.']
      ],
      chim: [
        ['chimica', 'Quale metallo veniva distillato su vasta scala a Zawar, in India, già nel Medioevo?', 'Zinco', 'Piombo', 'Stagno', 'Alluminio', 'Gli indiani furono tra i primi a ottenere zinco metallico in grandi quantità.', 'Zn'],
        ['chimica', 'L\'acciaio indiano "wootz" è una lega di ferro con quale elemento?', 'Carbonio', 'Zinco', 'Rame', 'Cromo', 'Il carbonio rende l\'acciaio più duro del ferro puro.', 'C'],
        ['chimica', 'In quale paese gli astronomi osservarono nel 1868 una riga gialla nel Sole, indizio dell\'elio?', 'India', 'Cina', 'Egitto', 'Brasile', 'Fu durante un\'eclissi totale vista da Guntur.', 'He'],
        ['chimica', 'Da quale parola greca prende il nome l\'elio?', 'Helios, il Sole', 'Selene, la Luna', 'Gaia, la Terra', 'Eos, l\'Aurora', 'Fu trovato sul Sole prima che sulla Terra.', 'He']
      ]
    },
    /* ------------------------------ AUSTRALIA ------------------------------ */
    {
      id: 'au', fl: 'au', nome: 'Australia', capitale: 'Canberra', lat: -35.28, lon: 149.13,
      geo: [
        ['capitale', 'Qual è la capitale dell\'Australia?', 'Canberra', 'Sydney', 'Melbourne', 'Perth', 'Fu scelta per mettere d\'accordo Sydney e Melbourne.'],
        ['monumenti', 'Quale edificio "a vele" sorge nel porto di Sydney?', 'Opera House', 'Teatro alla Scala', 'Palazzo Reale', 'Burj Khalifa', 'Fu inaugurato nel 1973.'],
        ['curiosità', 'Quale animale con il marsupio è simbolo dell\'Australia?', 'Canguro', 'Alpaca', 'Lama', 'Orso bruno', 'I cuccioli crescono nel marsupio della madre.']
      ],
      chim: [
        ['chimica', 'Quale metallo, il più leggero, l\'Australia estrae dal minerale spodumene?', 'Litio', 'Sodio', 'Magnesio', 'Alluminio', 'L\'Australia è uno dei maggiori produttori mondiali di litio.', 'Li'],
        ['chimica', 'In quali oggetti si usa il litio estratto in Australia?', 'Batterie ricaricabili', 'Lenti degli occhiali', 'Palloncini', 'Lampadine a filamento', 'Le batterie agli ioni di litio alimentano telefoni e auto elettriche.', 'Li'],
        ['chimica', 'L\'Australia è tra i primi esportatori di quale minerale per fare l\'acciaio?', 'Minerale di ferro', 'Minerale di rame', 'Bauxite', 'Sale', 'La zona più ricca è il Pilbara, nell\'Australia Occidentale.', 'Fe'],
        ['chimica', 'Quale simbolo chimico ha il ferro?', 'Fe', 'Fr', 'F', 'Ir', 'Viene dal latino "ferrum".', 'Fe']
      ]
    },
    /* ------------------------------ CILE ------------------------------ */
    {
      id: 'cl', fl: 'cl', nome: 'Cile', capitale: 'Santiago', lat: -33.45, lon: -70.67,
      geo: [
        ['capitale', 'Qual è la capitale del Cile?', 'Santiago', 'Valparaíso', 'Lima', 'Buenos Aires', 'Valparaíso è un grande porto, ma non la capitale.'],
        ['monti', 'Quale catena montuosa corre lungo tutto il Cile?', 'Ande', 'Alpi', 'Urali', 'Montagne Rocciose', 'Il Cile è lungo e stretto, tra le Ande e il Pacifico.'],
        ['curiosità', 'Quale deserto, il più arido del mondo dopo i poli, si trova in Cile?', 'Deserto di Atacama', 'Sahara', 'Gobi', 'Kalahari', 'In alcune zone non piove per anni.']
      ],
      chim: [
        ['chimica', 'Il Cile è il primo produttore mondiale di quale metallo rossastro?', 'Rame', 'Stagno', 'Oro', 'Alluminio', 'Il rame conduce bene l\'elettricità: serve per cavi e motori.', 'Cu'],
        ['chimica', 'Quale lega si ottiene unendo rame e stagno?', 'Bronzo', 'Ottone', 'Acciaio', 'Amalgama', 'Il bronzo ha dato il nome a un\'intera epoca, l\'Età del Bronzo.', 'Cu'],
        ['chimica', 'Quale ghiandola ha bisogno di iodio per funzionare, di cui il Cile è grande produttore?', 'Tiroide', 'Pancreas', 'Fegato', 'Surrene', 'Per questo si vende il sale "iodato".', 'I'],
        ['chimica', 'Di quale colore è il vapore dello iodio?', 'Viola', 'Giallo', 'Verde', 'Rosso', 'Il nome viene dal greco "iodes", violetto.', 'I']
      ]
    },
    /* ------------------------------ BRASILE ------------------------------ */
    {
      id: 'br', fl: 'br', nome: 'Brasile', capitale: 'Brasília', lat: -15.79, lon: -47.88,
      geo: [
        ['capitale', 'Qual è la capitale del Brasile?', 'Brasília', 'Rio de Janeiro', 'San Paolo', 'Salvador', 'Brasília fu costruita da zero e inaugurata nel 1960.'],
        ['fiumi', 'Quale grande fiume attraversa la foresta amazzonica brasiliana?', 'Rio delle Amazzoni', 'Orinoco', 'Paraná', 'Mississippi', 'Ha la maggiore portata d\'acqua al mondo.'],
        ['lingua', 'Quale lingua si parla in Brasile?', 'Portoghese', 'Spagnolo', 'Inglese', 'Francese', 'È il paese con più parlanti portoghesi al mondo.']
      ],
      chim: [
        ['chimica', 'Quale metallo, di cui il Brasile fornisce la gran parte al mondo, rinforza l\'acciaio?', 'Niobio', 'Mercurio', 'Piombo', 'Zinco', 'Basta poco niobio per rendere l\'acciaio più leggero e resistente.', 'Nb'],
        ['chimica', 'Il niobio prende il nome da Niobe, figlia di quale re della mitologia?', 'Tantalo', 'Zeus', 'Priamo', 'Edipo', 'Niobio e tantalio sono "gemelli" chimici e si trovano negli stessi minerali.', 'Nb']
      ]
    },
    /* ------------------------------ EGITTO ------------------------------ */
    {
      id: 'eg', fl: 'eg', nome: 'Egitto', capitale: 'Il Cairo', lat: 30.04, lon: 31.24,
      geo: [
        ['capitale', 'Qual è la capitale dell\'Egitto?', 'Il Cairo', 'Alessandria', 'Luxor', 'Giza', 'Le piramidi di Giza sono quasi alla periferia del Cairo.'],
        ['monumenti', 'Quale faraone fece costruire la Grande Piramide di Giza?', 'Cheope', 'Tutankhamon', 'Ramses II', 'Akhenaton', 'Fu la più alta costruzione al mondo per circa 3800 anni.'],
        ['fiumi', 'Quale fiume attraversa l\'Egitto e sfocia nel Mediterraneo?', 'Nilo', 'Congo', 'Niger', 'Zambesi', 'Le sue piene fertilizzavano i campi.']
      ],
      chim: [
        ['chimica', 'Con quale sale gli antichi Egizi essiccavano le mummie?', 'Natron', 'Gesso', 'Zolfo', 'Cemento', 'Il natron è una miscela di sali di sodio e si raccoglieva nel Wadi el-Natrun.', 'Na'],
        ['chimica', 'Quale elemento è alla base della soda, ricavata dal natron?', 'Sodio', 'Potassio', 'Calcio', 'Litio', 'La soda è carbonato di sodio, usata per il vetro e per il sapone.', 'Na']
      ]
    },
    /* ------------------------------ MESSICO ------------------------------ */
    {
      id: 'mx', fl: 'mx', nome: 'Messico', capitale: 'Città del Messico', lat: 19.43, lon: -99.13,
      geo: [
        ['capitale', 'Qual è la capitale del Messico?', 'Città del Messico', 'Guadalajara', 'Cancún', 'Monterrey', 'Sorge dove c\'era la capitale azteca Tenochtitlan.'],
        ['monumenti', 'Quale popolo costruì la piramide di Chichén Itzá?', 'Maya', 'Inca', 'Aztechi', 'Romani', 'Il tempio di Kukulkán è alto circa 30 metri.'],
        ['curiosità', 'Quando si festeggia in Messico il Día de los Muertos?', '1 e 2 novembre', '5 maggio', '16 settembre', '25 dicembre', 'È una festa che ricorda i defunti con colori e fiori.']
      ],
      chim: [
        ['chimica', 'In quale città del Messico Andrés Manuel del Río scoprì il vanadio nel 1801?', 'Città del Messico', 'Guadalajara', 'Monterrey', 'Cancún', 'Lo chiamò "eritronio"; fu ribattezzato più tardi da Sefström.', 'V'],
        ['chimica', 'Da quale dea scandinava prende il nome il vanadio?', 'Freya (Vanadís)', 'Atena', 'Iside', 'Giunone', 'Sefström scelse "Vanadís", un nome della dea Freya, per i suoi bei colori.', 'V']
      ]
    },
    /* ------------------------------ CANADA ------------------------------ */
    {
      id: 'ca', fl: 'ca', nome: 'Canada', capitale: 'Ottawa', lat: 45.42, lon: -75.70,
      geo: [
        ['capitale', 'Qual è la capitale del Canada?', 'Ottawa', 'Toronto', 'Montréal', 'Vancouver', 'Toronto è la città più grande, ma non la capitale.'],
        ['curiosità', 'Quale foglia compare sulla bandiera canadese?', 'Foglia d\'acero', 'Foglia di quercia', 'Foglia di palma', 'Foglia di trifoglio', 'La bandiera attuale risale al 1965.'],
        ['monumenti', 'Quali celebri cascate segnano il confine tra Canada e Stati Uniti?', 'Cascate del Niagara', 'Cascate Vittoria', 'Cascate Iguazú', 'Cascate Angel', 'Fanno parte del fiume Niagara.']
      ],
      chim: [
        ['chimica', 'Il bacino di Sudbury, in Canada, è tra i maggiori giacimenti di quale metallo?', 'Nichel', 'Alluminio', 'Titanio', 'Mercurio', 'Si pensa che si sia formato dopo l\'impatto di un grande meteorite.', 'Ni'],
        ['chimica', 'Quale elemento ha numero atomico 28?', 'Nichel', 'Cobalto', 'Rame', 'Zinco', 'Cobalto è 27, rame 29, zinco 30.', 'Ni'],
        ['chimica', 'Il Canada è tra i maggiori produttori di quale elemento radioattivo?', 'Uranio', 'Piombo', 'Mercurio', 'Elio', 'Le miniere sono nel Saskatchewan.', 'U']
      ]
    },
    /* ------------------------------ STATI UNITI ------------------------------ */
    {
      id: 'us', fl: 'us', nome: 'Stati Uniti', capitale: 'Washington', lat: 38.91, lon: -77.04,
      geo: [
        ['capitale', 'Qual è la capitale degli Stati Uniti?', 'Washington D.C.', 'New York', 'Los Angeles', 'Chicago', 'New York è la città più grande, ma non la capitale.'],
        ['monumenti', 'Quale statua accoglie chi arriva al porto di New York?', 'Statua della Libertà', 'Cristo Redentore', 'Mount Rushmore', 'Sfinge', 'Fu un dono della Francia nel 1886.'],
        ['bandiera', 'Quante stelle ha oggi la bandiera degli Stati Uniti?', '50', '13', '48', '52', 'Una stella per ogni stato; le 13 strisce ricordano le colonie originarie.']
      ],
      chim: [
        ['chimica', 'In quale oggetto di casa si trova una piccola quantità di americio?', 'Rilevatore di fumo', 'Microonde', 'Frigorifero', 'Lampadina', 'L\'americio-241 ionizza l\'aria nel rilevatore e fa scattare l\'allarme col fumo.', 'Am'],
        ['chimica', 'Quale scienziato americano ha contribuito a scoprire americio e californio?', 'Glenn Seaborg', 'Thomas Edison', 'Linus Pauling', 'Albert Einstein', 'L\'americio fu prodotto nel 1944 a Chicago; il nome ricorda le Americhe.', 'Sg'],
        ['chimica', 'Quale radiazione emette l\'americio dei rilevatori di fumo?', 'Particelle alfa', 'Raggi X', 'Onde radio', 'Microonde', 'Ionizzano l\'aria: il fumo disturba il segnale e scatta l\'allarme.', 'Am'],
        ['chimica', 'Quale stato americano ha dato il nome al californio?', 'California', 'Texas', 'Nevada', 'Florida', 'Fu scoperto a Berkeley nel 1950.', 'Cf'],
        ['chimica', 'A che cosa serve il californio-252 nell\'industria?', 'Come fonte di neutroni', 'Come colorante', 'Come isolante', 'Come lubrificante', 'Si usa per esempio per avviare i reattori nucleari.', 'Cf'],
        ['chimica', 'Il berkelio prese il nome da una città della California: quale?', 'Berkeley', 'Los Angeles', 'San Diego', 'Sacramento', 'Fu prodotto nel 1949 all\'Università della California.', 'Bk'],
        ['chimica', 'Che cosa significa che il berkelio è "transuranico"?', 'Numero atomico oltre 92', 'È un gas', 'È molto leggero', 'È un metallo alcalino', 'Il confine è l\'uranio.', 'Bk'],
        ['chimica', 'Il seaborgio fu il primo elemento chiamato così quando la persona era ancora in vita: chi?', 'Glenn Seaborg', 'Albert Einstein', 'Marie Curie', 'Enrico Fermi', 'Seaborg era vivo quando nel 1997 si decise il nome.', 'Sg']
      ]
    },
    /* ------------------------------ MOZAMBICO ------------------------------ */
    {
      id: 'mz', fl: 'mz', nome: 'Mozambico', capitale: 'Maputo', lat: -25.97, lon: 32.57,
      geo: [
        ['capitale', 'Qual è la capitale del Mozambico?', 'Maputo', 'Beira', 'Nampula', 'Luanda', 'Maputo si affaccia sull\'Oceano Indiano.'],
        ['mari', 'Quale oceano bagna la costa del Mozambico?', 'Oceano Indiano', 'Oceano Atlantico', 'Oceano Pacifico', 'Oceano Artico', 'Il Canale di Mozambico lo separa dal Madagascar.'],
        ['lingua', 'Quale lingua è ufficiale in Mozambico?', 'Portoghese', 'Inglese', 'Francese', 'Swahili', 'Il Mozambico è stato una colonia portoghese fino al 1975.']
      ],
      chim: [
        ['chimica', 'A Balama, in Mozambico, si estrae grafite: di quale elemento è fatta?', 'Carbonio', 'Piombo', 'Silicio', 'Zolfo', 'La mina delle matite è grafite: carbonio puro, come il diamante.', 'C'],
        ['chimica', 'Il rosso dei rubini di Montepuez dipende da tracce di quale elemento?', 'Cromo', 'Ferro', 'Cobalto', 'Rame', 'Il rubino è corindone (ossido di alluminio) con un po\' di cromo.', 'Cr']
      ]
    },
    /* ------------------------------ SUDAFRICA ------------------------------ */
    {
      id: 'za', fl: 'za', nome: 'Sudafrica', capitale: 'Pretoria', lat: -25.75, lon: 28.19,
      geo: [
        ['capitale', 'Quale città è la capitale legislativa del Sudafrica?', 'Città del Capo', 'Johannesburg', 'Durban', 'Bloemfontein', 'Il Sudafrica ha tre capitali: Pretoria, Città del Capo e Bloemfontein.'],
        ['curiosità', 'Quale leader, premio Nobel per la pace nel 1993, fu presidente del Sudafrica dal 1994?', 'Nelson Mandela', 'Desmond Tutu', 'Kofi Annan', 'Thabo Mbeki', 'Era stato in carcere per 27 anni.'],
        ['mari', 'Quale capo del Sudafrica fu doppiato da Vasco da Gama?', 'Capo di Buona Speranza', 'Capo Horn', 'Capo Nord', 'Capo Verde', 'Aprì la rotta marittima verso l\'India.']
      ],
      chim: [
        ['chimica', 'Il Sudafrica è il primo produttore di quale prezioso metallo dei catalizzatori delle auto?', 'Platino', 'Argento', 'Alluminio', 'Stagno', 'Il platino aiuta a trasformare i gas di scarico in sostanze meno nocive.', 'Pt'],
        ['chimica', 'Qual è il simbolo chimico del platino?', 'Pt', 'Pl', 'Pa', 'Pn', 'Il nome viene dallo spagnolo "platina", cioè "piccolo argento".', 'Pt'],
        ['chimica', 'Il Sudafrica ha enormi riserve di quale metallo che rende l\'acciaio più resistente?', 'Manganese', 'Magnesio', 'Mercurio', 'Molibdeno', 'Il manganese si usa anche nelle pile.', 'Mn'],
        ['chimica', 'Quale simbolo chimico ha il manganese?', 'Mn', 'Mg', 'Ma', 'Mo', 'Non va confuso con il magnesio, Mg.', 'Mn'],
        ['chimica', 'Quale città sudafricana nacque nel 1886 con la corsa all\'oro del Witwatersrand?', 'Johannesburg', 'Città del Capo', 'Durban', 'Pretoria', 'Oggi è la città più grande del paese.', 'Au']
      ]
    },
    /* ------------------------------ TURCHIA ------------------------------ */
    {
      id: 'tr', fl: 'tr', nome: 'Turchia', capitale: 'Ankara', lat: 39.93, lon: 32.86,
      geo: [
        ['capitale', 'Qual è la capitale della Turchia?', 'Ankara', 'Istanbul', 'Smirne', 'Bursa', 'Istanbul è la città più grande, ma la capitale è Ankara.'],
        ['mari', 'Quale stretto attraversa Istanbul e divide Europa e Asia?', 'Bosforo', 'Gibilterra', 'Messina', 'Dardanelli', 'Il Bosforo collega il Mar Nero al Mar di Marmara.'],
        ['monumenti', 'Come si chiama la celebre basilica con cupola gigante di Istanbul?', 'Santa Sofia', 'San Marco', 'San Pietro', 'Sagrada Família', 'Fu costruita nel VI secolo.']
      ],
      chim: [
        ['chimica', 'La Turchia ha le maggiori riserve mondiali di quale elemento?', 'Boro', 'Bario', 'Bromo', 'Berillio', 'Il boro si trova soprattutto nei minerali come il borace.', 'B'],
        ['chimica', 'Quale vetro, resistente agli sbalzi di calore, contiene boro?', 'Vetro borosilicato', 'Vetro al piombo', 'Vetro sodico-calcico', 'Vetro colorato', 'Si usa per le provette e per le pirofile da forno.', 'B']
      ]
    },
    /* ------------------------------ MAROCCO ------------------------------ */
    {
      id: 'ma', fl: 'ma', nome: 'Marocco', capitale: 'Rabat', lat: 34.02, lon: -6.84,
      geo: [
        ['capitale', 'Qual è la capitale del Marocco?', 'Rabat', 'Casablanca', 'Marrakech', 'Fès', 'Casablanca è la città più grande, ma la capitale è Rabat.'],
        ['monumenti', 'Quale grande moschea si affaccia sull\'oceano a Casablanca?', 'Moschea Hassan II', 'Moschea Blu', 'Grande Moschea della Mecca', 'Mezquita', 'Il suo minareto supera i 200 metri.'],
        ['monti', 'Quale catena montuosa attraversa il Marocco?', 'Atlante', 'Ande', 'Pirenei', 'Urali', 'Il punto più alto è il Toubkal.']
      ],
      chim: [
        ['chimica', 'A cosa servono soprattutto i fosfati, di cui il Marocco ha enormi riserve?', 'Concimi', 'Carburanti', 'Cemento', 'Vetro', 'Il fosforo è un nutriente essenziale per le piante.', 'P'],
        ['chimica', 'Chi isolò il fosforo nel 1669 distillando l\'urina?', 'Hennig Brand', 'Antoine Lavoisier', 'John Dalton', 'Robert Bunsen', 'Il fosforo bianco brilla al buio: il nome significa "portatore di luce".', 'P']
      ]
    },
    /* ------------------------------ RD CONGO ------------------------------ */
    {
      id: 'cd', fl: 'cd', nome: 'RD Congo', capitale: 'Kinshasa', lat: -4.44, lon: 15.27,
      geo: [
        ['capitale', 'Qual è la capitale della Repubblica Democratica del Congo?', 'Kinshasa', 'Brazzaville', 'Lubumbashi', 'Goma', 'Brazzaville è la capitale dell\'altro Congo, di fronte a Kinshasa.'],
        ['natura', 'Quale grande foresta pluviale, seconda al mondo dopo l\'Amazzonia, copre gran parte del paese?', 'Bacino del Congo', 'Taiga siberiana', 'Foresta Nera', 'Mata Atlantica', 'È un enorme serbatoio di carbonio.'],
        ['curiosità', 'Quale primate, parente stretto dell\'uomo, vive solo nelle foreste congolesi?', 'Bonobo', 'Orango', 'Lemure', 'Macaco giapponese', 'Il bonobo vive solo a sud del fiume Congo.']
      ],
      chim: [
        ['chimica', 'La RD Congo produce la maggior parte di quale metallo delle batterie?', 'Cobalto', 'Magnesio', 'Argento', 'Piombo', 'Il cobalto serve per le batterie di telefoni e auto elettriche.', 'Co'],
        ['chimica', 'Di quale colore tingeva il cobalto il vetro e la ceramica?', 'Blu', 'Rosso', 'Verde', 'Giallo', 'Il "blu cobalto" si usa da secoli per vetri e porcellane.', 'Co']
      ]
    },
    /* ------------------------------ INDONESIA ------------------------------ */
    {
      id: 'id', fl: 'id', nome: 'Indonesia', capitale: 'Giacarta', lat: -6.21, lon: 106.85,
      geo: [
        ['curiosità', 'Quale isola indonesiana, famosa per templi e risaie, è meta di turisti?', 'Bali', 'Madagascar', 'Sri Lanka', 'Okinawa', 'Bali è chiamata "isola degli dei".'],
        ['lingua', 'Come si chiama la lingua ufficiale dell\'Indonesia?', 'Bahasa Indonesia', 'Giavanese', 'Hindi', 'Tagalog', 'È la lingua che unisce centinaia di gruppi etnici.'],
        ['natura', 'Quale vulcano indonesiano esplose nel 1883 con un boato udito a migliaia di km?', 'Krakatoa', 'Etna', 'Fuji', 'Vesuvio', 'Si trova tra Giava e Sumatra.']
      ],
      chim: [
        ['chimica', 'Quale elemento giallo estraggono i minatori nel cratere del vulcano Ijen, a Giava?', 'Zolfo', 'Oro', 'Rame', 'Piombo', 'Nel cratere lo zolfo si deposita e viene raccolto a mano.', 'S'],
        ['chimica', 'Di quale colore sono le fiamme dello zolfo che brucia nell\'Ijen?', 'Blu', 'Rosso', 'Verde', 'Viola', 'È il fenomeno delle "fiamme blu" dei gas sulfurei che bruciano di notte.', 'S']
      ]
    },
    /* ------------------------------ ARGENTINA ------------------------------ */
    {
      id: 'ar', fl: 'ar', nome: 'Argentina', capitale: 'Buenos Aires', lat: -34.60, lon: -58.38,
      geo: [
        ['capitale', 'Qual è la capitale dell\'Argentina?', 'Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'Buenos Aires sorge sul Río de la Plata.'],
        ['curiosità', 'Quale ballo, nato a Buenos Aires, è famoso in tutto il mondo?', 'Tango', 'Samba', 'Flamenco', 'Salsa', 'Il tango nacque alla fine dell\'Ottocento.'],
        ['monti', 'Quale montagna, la più alta delle Americhe, si trova in Argentina?', 'Aconcagua', 'Denali', 'Chimborazo', 'Huascarán', 'L\'Aconcagua supera i 6900 metri.']
      ],
      chim: [
        ['chimica', 'Qual è il simbolo chimico dell\'argento, da cui deriva il nome Argentina?', 'Ag', 'Ar', 'Au', 'Ap', 'Viene dal latino "argentum". L\'Argentina prende il nome dal Río de la Plata, il "fiume d\'argento".', 'Ag'],
        ['chimica', 'Quale composto dell\'argento annerisce le pellicole fotografiche?', 'Bromuro d\'argento', 'Cloruro di sodio', 'Solfato di rame', 'Ossido di ferro', 'I sali d\'argento sono sensibili alla luce: per questo servono per le pellicole.', 'Ag']
      ]
    },
    /* ------------------------------ REGNO UNITO ------------------------------ */
    {
      id: 'gb', fl: 'gb', nome: 'Regno Unito', capitale: 'Londra', lat: 51.51, lon: -0.13,
      geo: [
        ['fiumi', 'Quale fiume attraversa Londra?', 'Tamigi', 'Severn', 'Tweed', 'Senna', 'Il Tamigi sfocia nel Mare del Nord.'],
        ['monumenti', 'Quale enorme cerchio di pietre preistorico si trova in Inghilterra?', 'Stonehenge', 'Carnac', 'Newgrange', 'Teotihuacan', 'Le pietre sono state erette oltre 4000 anni fa.'],
        ['moneta', 'Qual è la moneta del Regno Unito?', 'Sterlina', 'Euro', 'Corona', 'Dollaro', 'La sterlina è una delle monete più antiche ancora in uso.']
      ],
      chim: [
        ['chimica', 'Da quale villaggio scozzese prende il nome lo stronzio?', 'Strontian', 'Stornoway', 'Stromness', 'Strathaven', 'Nel 1790 un minerale trovato vicino a Strontian rivelò un nuovo elemento.', 'Sr'],
        ['chimica', 'Chi isolò lo stronzio nel 1808 con l\'elettrolisi?', 'Humphry Davy', 'Marie Curie', 'Antoine Lavoisier', 'Robert Boyle', 'Davy isolò anche potassio, sodio, calcio, bario e magnesio.', 'Sr'],
        ['chimica', 'Quale scienziato inglese descrisse nel 1766 l\'"aria infiammabile", cioè l\'idrogeno?', 'Henry Cavendish', 'Joseph Priestley', 'Robert Boyle', 'Michael Faraday', 'Lavoisier la chiamò poi "idrogeno".', 'H'],
        ['chimica', 'Quali due scienziati britannici scoprirono l\'argon nel 1894?', 'Rayleigh e Ramsay', 'Davy e Faraday', 'Dalton e Boyle', 'Thomson e Rutherford', 'Ramsay ebbe il Nobel per la chimica nel 1904, Rayleigh quello per la fisica.', 'Ar'],
        ['chimica', 'Che cosa significa "argon" in greco antico?', 'Pigro', 'Splendente', 'Nascosto', 'Straniero', 'Non reagisce quasi con nulla.', 'Ar'],
        ['chimica', 'Che cosa significa "neon" in greco antico?', 'Nuovo', 'Pigro', 'Nascosto', 'Luminoso', 'Ramsay e Travers lo scoprirono nel 1898.', 'Ne'],
        ['chimica', 'In quale regione dell\'Inghilterra William Gregor scoprì il titanio nel 1791?', 'Cornovaglia', 'Galles', 'Yorkshire', 'Devon', 'Il nome fu scelto poi dal tedesco Klaproth.', 'Ti'],
        ['chimica', 'Il titanio prende il nome dai Titani della mitologia greca: che cosa erano?', 'Giganti figli di Terra e Cielo', 'Dee del mare', 'Eroi mortali', 'Mostri a tre teste', 'Il titanio è leggero e fortissimo.', 'Ti']
      ]
    },
    /* ------------------------------ UCRAINA ------------------------------ */
    {
      id: 'ua', fl: 'ua', nome: 'Ucraina', capitale: 'Kiev', lat: 50.45, lon: 30.52,
      geo: [
        ['capitale', 'Qual è la capitale dell\'Ucraina?', 'Kiev', 'Leopoli', 'Odessa', 'Charkiv', 'Si scrive anche "Kyiv" ed è sul fiume Dnipro.'],
        ['mari', 'Quale mare bagna la costa sud dell\'Ucraina?', 'Mar Nero', 'Mar Baltico', 'Mar Caspio', 'Mare del Nord', 'Sul Mar Nero si affaccia Odessa.'],
        ['bandiera', 'Quali colori ha la bandiera ucraina, a bande orizzontali?', 'Azzurro sopra, giallo sotto', 'Giallo sopra, azzurro sotto', 'Bianco, rosso, nero', 'Rosso sopra, verde sotto', 'Ricorda il cielo sopra i campi di grano.']
      ],
      chim: [
        ['chimica', 'Quale colore dà lo stronzio alla fiamma dei fuochi d\'artificio?', 'Rosso', 'Verde', 'Blu', 'Giallo', 'I sali di stronzio bruciano di rosso carminio; il verde è del bario, il blu del rame.', 'Sr'],
        ['chimica', 'Chernobyl ha liberato stronzio-90: in quale gruppo della tavola periodica sta lo stronzio?', 'Gruppo 2: alcalino-terrosi', 'Gruppo 1: alcalini', 'Gruppo 17: alogeni', 'Gruppo 18: gas nobili', 'Come il calcio, che sta nello stesso gruppo, lo stronzio si deposita nelle ossa: per questo lo stronzio-90 è pericoloso.', 'Sr']
      ]
    },
    /* ------------------------------ GRECIA ------------------------------ */
    {
      id: 'gr', fl: 'gr', nome: 'Grecia', capitale: 'Atene', lat: 37.98, lon: 23.73,
      geo: [
        ['mari', 'Quale mare bagna la costa orientale della Grecia?', 'Mar Egeo', 'Mar Nero', 'Mar Baltico', 'Mar Caspio', 'Nel mar Egeo ci sono le Cicladi e le Sporadi.'],
        ['monumenti', 'Quale tempio antico domina l\'Acropoli di Atene?', 'Partenone', 'Pantheon', 'Colosseo', 'Stonehenge', 'Il Partenone fu dedicato ad Atena nel V secolo a.C.'],
        ['moneta', 'Quale moneta usa oggi la Grecia?', 'Euro', 'Dracma', 'Lira', 'Sterlina', 'Prima dell\'euro si usava la dracma.'],
        ['curiosità', 'In quale località greca nacquero i Giochi olimpici antichi?', 'Olimpia', 'Sparta', 'Corinto', 'Micene', 'Si svolgevano ogni quattro anni, in onore di Zeus.']
      ],
      chim: [
        ['chimica', 'Il magnesio prende il nome da Magnesia: in quale paese si trova questa regione?', 'Grecia', 'Turchia', 'Italia', 'Egitto', 'Magnesia è una regione della Tessaglia: da lì il nome del minerale e poi del metallo.', 'Mg'],
        ['chimica', 'Quale elemento brucia con una luce bianca abbagliante, usata nei vecchi flash fotografici?', 'Magnesio', 'Sodio', 'Rame', 'Bario', 'Il magnesio brucia a temperature altissime e non si spegne con l\'acqua.', 'Mg'],
        ['chimica', 'Che cosa significa "idrogeno" in greco antico?', 'Che genera acqua', 'Aria leggera', 'Gas vitale', 'Fuoco invisibile', 'Lo chiamò così Lavoisier: bruciando, l\'idrogeno forma acqua.', 'H']
      ]
    },
    /* ------------------------------ ISLANDA ------------------------------ */
    {
      id: 'is', fl: 'is', nome: 'Islanda', capitale: 'Reykjavík', lat: 64.15, lon: -21.94,
      geo: [
        ['capitale', 'Qual è la capitale dell\'Islanda?', 'Reykjavík', 'Oslo', 'Helsinki', 'Tórshavn', 'È la capitale più settentrionale tra gli stati sovrani.'],
        ['natura', 'Come si chiama il getto d\'acqua bollente che esce a intervalli dal terreno?', 'Geyser', 'Fumarola', 'Delta', 'Cascata', 'La parola viene da Geysir, la sorgente islandese più famosa.'],
        ['curiosità', 'Quale luce verde danza nel cielo notturno islandese?', 'Aurora boreale', 'Arcobaleno lunare', 'Raggio verde', 'Luce zodiacale', 'Le particelle del Sole colpiscono l\'atmosfera e la fanno brillare.'],
        ['bandiera', 'Com\'è la bandiera islandese?', 'Croce rossa e bianca su blu', 'Croce blu su bianco', 'Croce gialla su blu', 'Croce bianca su rosso', 'È una croce nordica, come quelle scandinave.']
      ],
      chim: [
        ['chimica', 'In Islanda si produce alluminio con energia geotermica: da quale minerale si ricava?', 'Bauxite', 'Magnetite', 'Pirite', 'Galena', 'Dalla bauxite si ottiene l\'allumina e poi, con l\'elettricità, l\'alluminio.', 'Al'],
        ['chimica', 'Qual è il simbolo chimico dell\'alluminio?', 'Al', 'Au', 'Ag', 'Am', 'È il metallo più abbondante della crosta terrestre.', 'Al']
      ]
    },
    /* ------------------------------ COREA DEL SUD ------------------------------ */
    {
      id: 'kr', fl: 'kr', nome: 'Corea del Sud', capitale: 'Seul', lat: 37.57, lon: 126.98,
      geo: [
        ['capitale', 'Qual è la capitale della Corea del Sud?', 'Seul', 'Pusan', 'Pyongyang', 'Tokyo', 'Seul sorge sul fiume Han.'],
        ['confini', 'Con quale paese confina via terra la Corea del Sud?', 'Corea del Nord', 'Giappone', 'Cina', 'Russia', 'Il confine è la zona demilitarizzata.'],
        ['moneta', 'Qual è la moneta della Corea del Sud?', 'Won', 'Yen', 'Yuan', 'Baht', 'Il suo simbolo è ₩.'],
        ['lingua', 'Come si chiama l\'alfabeto coreano?', 'Hangul', 'Kanji', 'Cirillico', 'Devanagari', 'Fu ideato nel Quattrocento dal re Sejong.']
      ],
      chim: [
        ['chimica', 'Con quale elemento si fanno i chip dei processori e delle memorie?', 'Silicio', 'Carbonio', 'Rame', 'Zolfo', 'Il silicio è un semiconduttore: conduce l\'elettricità solo a certe condizioni.', 'Si'],
        ['chimica', 'Qual è il simbolo chimico del silicio?', 'Si', 'S', 'Se', 'Sn', 'La sabbia è fatta soprattutto di biossido di silicio.', 'Si']
      ]
    },
    /* ------------------------------ ISRAELE ------------------------------ */
    {
      id: 'il', fl: 'il', nome: 'Israele', capitale: 'Tel Aviv', lat: 32.08, lon: 34.78,
      geo: [
        ['mari', 'Quale mare, il più basso della Terra tra le acque emerse, tocca Israele?', 'Mar Morto', 'Mar Rosso', 'Mar Nero', 'Mar Caspio', 'La sua riva è a circa 430 metri sotto il livello del mare.'],
        ['mari', 'Su quale mare si affaccia Tel Aviv?', 'Mar Mediterraneo', 'Mar Rosso', 'Mar Nero', 'Oceano Indiano', 'Tel Aviv ha una lunga costa sabbiosa.'],
        ['fiumi', 'Quale fiume, importante per tre religioni, sfocia nel Mar Morto?', 'Giordano', 'Nilo', 'Eufrate', 'Tigri', 'Nel Giordano, secondo i Vangeli, fu battezzato Gesù.'],
        ['curiosità', 'Nel Mar Morto si galleggia con facilità: perché?', 'L\'acqua è molto salata', 'L\'acqua è molto calda', 'È pieno di alghe', 'Non ha onde', 'Il sale rende l\'acqua più densa del corpo umano.']
      ],
      chim: [
        ['chimica', 'Dal Mar Morto si estrae molto bromo: in quale stato fisico è a temperatura ambiente?', 'Liquido', 'Solido', 'Gassoso', 'Polvere', 'È uno dei due soli elementi liquidi a temperatura ambiente, con il mercurio.', 'Br'],
        ['chimica', 'Chi scoprì il bromo nel 1826 nelle saline di Montpellier?', 'Antoine Balard', 'Joseph Priestley', 'Humphry Davy', 'Carl Scheele', 'Il nome viene dal greco "bromos", cattivo odore.', 'Br']
      ]
    },
    /* ------------------------------ ROMANIA ------------------------------ */
    {
      id: 'ro', fl: 'ro', nome: 'Romania', capitale: 'Bucarest', lat: 44.43, lon: 26.10,
      geo: [
        ['capitale', 'Qual è la capitale della Romania?', 'Bucarest', 'Budapest', 'Sofia', 'Belgrado', 'Ospita uno dei palazzi più grandi del mondo, il Palazzo del Parlamento.'],
        ['monti', 'Quale catena montuosa forma un grande arco al centro della Romania?', 'Carpazi', 'Alpi', 'Urali', 'Pirenei', 'La Transilvania è circondata dai Carpazi.'],
        ['fiumi', 'Quale fiume forma un grande delta in Romania, prima di sfociare nel Mar Nero?', 'Danubio', 'Reno', 'Vistola', 'Dnipro', 'Il Delta del Danubio è una riserva naturale.'],
        ['curiosità', 'Quale personaggio di Bram Stoker è legato alla Transilvania?', 'Dracula', 'Frankenstein', 'Sherlock Holmes', 'Peter Pan', 'Il romanzo è del 1897.']
      ],
      chim: [
        ['chimica', 'In quale regione della Romania fu scoperto il tellurio nel 1782?', 'Transilvania', 'Valacchia', 'Moldavia', 'Dobrugia', 'Müller von Reichenstein lo trovò in minerali d\'oro della zona.', 'Te'],
        ['chimica', 'Da quale parola latina prende il nome il tellurio?', 'Tellus, la Terra', 'Luna', 'Sole', 'Stella', 'Il suo parente selenio prese invece il nome dalla Luna.', 'Te']
      ]
    },
    /* ------------------------------ BOLIVIA ------------------------------ */
    {
      id: 'bo', fl: 'bo', nome: 'Bolivia', capitale: 'La Paz', lat: -16.50, lon: -68.15,
      geo: [
        ['laghi', 'Quale lago navigabile, tra i più alti del mondo, dividono Bolivia e Perù?', 'Titicaca', 'Maracaibo', 'Vittoria', 'Baikal', 'Si trova a oltre 3.800 metri di altitudine.'],
        ['natura', 'Quale distesa di sale bianco, in Bolivia, diventa uno specchio dopo la pioggia?', 'Salar de Uyuni', 'Pantanal', 'Atacama', 'Patagonia', 'È il più grande deserto di sale del mondo.'],
        ['confini', 'Quale paese confina con la Bolivia a nord e a est?', 'Brasile', 'Colombia', 'Venezuela', 'Ecuador', 'La Bolivia non ha sbocco sul mare.'],
        ['curiosità', 'Quale città, a oltre 3.600 metri, è la sede del governo boliviano?', 'La Paz', 'Quito', 'Bogotá', 'Lima', 'La capitale costituzionale è però Sucre.']
      ],
      chim: [
        ['chimica', 'Quale metallo, usato per saldare e per le scatolette, la Bolivia estrae in quantità?', 'Stagno', 'Piombo', 'Alluminio', 'Zinco', 'Stagno e rame formano il bronzo.', 'Sn'],
        ['chimica', 'Qual è il simbolo chimico dello stagno?', 'Sn', 'St', 'Si', 'Sg', 'Viene dal latino "stannum".', 'Sn']
      ]
    },
    /* ------------------------------ PERÙ ------------------------------ */
    {
      id: 'pe', fl: 'pe', nome: 'Perù', capitale: 'Lima', lat: -12.05, lon: -77.04,
      geo: [
        ['monumenti', 'Quale città inca sulle Ande è una delle nuove sette meraviglie del mondo?', 'Machu Picchu', 'Chichén Itzá', 'Petra', 'Tikal', 'Fu costruita nel Quattrocento e resa famosa nel 1911.'],
        ['monti', 'Quale catena montuosa attraversa il Perù da nord a sud?', 'Ande', 'Alpi', 'Himalaya', 'Montagne Rocciose', 'Il Perù ha anche costa sul Pacifico e foresta amazzonica.'],
        ['curiosità', 'Quale animale andino dà una lana morbida e pregiata?', 'Alpaca', 'Yak', 'Capra mohair', 'Pecora merino', 'L\'alpaca è un parente del lama.'],
        ['fiumi', 'Quale immenso fiume nasce sulle Ande peruviane?', 'Rio delle Amazzoni', 'Orinoco', 'Paraná', 'Mississippi', 'La sorgente più lontana è sulle Ande del Perù.']
      ],
      chim: [
        ['chimica', 'Quale metallo liquido si estraeva a Huancavelica per separare l\'argento di Potosí?', 'Mercurio', 'Piombo', 'Stagno', 'Zinco', 'Il mercurio scioglie l\'argento e lo separa dalla roccia.', 'Hg'],
        ['chimica', 'Qual è il simbolo chimico del mercurio?', 'Hg', 'Me', 'Mg', 'Mr', 'Viene dal greco "hydrargyros", argento liquido.', 'Hg']
      ]
    },
    /* ------------------------------ COLOMBIA ------------------------------ */
    {
      id: 'co', fl: 'co', nome: 'Colombia', capitale: 'Bogotá', lat: 4.71, lon: -74.07,
      geo: [
        ['capitale', 'Qual è la capitale della Colombia?', 'Bogotá', 'Medellín', 'Cali', 'Quito', 'Bogotá sorge sull\'altopiano delle Ande.'],
        ['curiosità', 'Quale bevanda è tra i prodotti più famosi della Colombia?', 'Caffè', 'Tè', 'Cacao', 'Mate', 'Il caffè colombiano è esportato in tutto il mondo.'],
        ['mari', 'Quali oceani bagna la Colombia?', 'Atlantico e Pacifico', 'Atlantico e Indiano', 'Pacifico e Indiano', 'Solo l\'Atlantico', 'Ha coste sia sul Mar dei Caraibi sia sul Pacifico.'],
        ['lingua', 'Quale lingua si parla in Colombia?', 'Spagnolo', 'Portoghese', 'Inglese', 'Quechua', 'Il portoghese si parla invece nel vicino Brasile.']
      ],
      chim: [
        ['chimica', 'Lo smeraldo, per cui la Colombia è famosa, è una varietà di berillo: da quale elemento viene?', 'Berillio', 'Boro', 'Bario', 'Bismuto', 'Il verde dello smeraldo viene da tracce di cromo e vanadio.', 'Be'],
        ['chimica', 'Qual è il simbolo chimico del berillio?', 'Be', 'B', 'Br', 'Ba', 'È un metallo leggero e rigido, usato anche negli specchi dei telescopi spaziali.', 'Be']
      ]
    },
    /* ------------------------------ CECHIA ------------------------------ */
    {
      id: 'cz', fl: 'cz', nome: 'Cechia', capitale: 'Praga', lat: 50.08, lon: 14.44,
      geo: [
        ['capitale', 'Qual è la capitale della Cechia?', 'Praga', 'Brno', 'Bratislava', 'Vienna', 'È detta "la città dalle cento torri".'],
        ['fiumi', 'Quale fiume attraversa Praga e passa sotto il Ponte Carlo?', 'Moldava', 'Elba', 'Danubio', 'Oder', 'La Moldava confluisce poi nell\'Elba.'],
        ['confini', 'Quale di questi paesi confina con la Cechia?', 'Austria', 'Ungheria', 'Romania', 'Svizzera', 'Confina con Germania, Polonia, Slovacchia e Austria.'],
        ['curiosità', 'Quale parola, resa famosa dal ceco Karel Čapek nel 1920, indica una macchina che lavora?', 'Robot', 'Computer', 'Drone', 'Cyborg', 'Viene dal ceco "robota", lavoro forzato; la coniò il fratello Josef.']
      ],
      chim: [
        ['chimica', 'Da quale minerale ricavato a Jáchymov, in Boemia, i Curie estrassero il radio?', 'Pechblenda', 'Quarzo', 'Galena', 'Pirite', 'I residui della lavorazione dell\'uranio venivano proprio da Jáchymov.', 'Ra'],
        ['chimica', 'Da quale parola latina prende il nome il radio?', 'Radius, raggio', 'Radix, radice', 'Rosa', 'Rarus, raro', 'Il radio brilla al buio: si usava per le lancette luminose.', 'Ra']
      ]
    },
    /* ------------------------------ KAZAKISTAN ------------------------------ */
    {
      id: 'kz', fl: 'kz', nome: 'Kazakistan', capitale: 'Astana', lat: 51.17, lon: 71.43,
      geo: [
        ['capitale', 'Qual è la capitale del Kazakistan?', 'Astana', 'Almaty', 'Tashkent', 'Bishkek', 'Fino al 1997 la capitale era Almaty.'],
        ['natura', 'Quale grande pianura erbosa copre buona parte del Kazakistan?', 'Steppa', 'Taiga', 'Savana', 'Tundra', 'La steppa kazaka è tra le più vaste del mondo.'],
        ['curiosità', 'Da quale cosmodromo kazako partì Gagarin, il primo uomo nello spazio?', 'Bajkonur', 'Plesetsk', 'Kourou', 'Cape Canaveral', 'Bajkonur è ancora in uso.'],
        ['confini', 'Con quale paese ha il confine più lungo il Kazakistan?', 'Russia', 'Cina', 'Uzbekistan', 'Mongolia', 'È il confine terrestre continuo più lungo del mondo.']
      ],
      chim: [
        ['chimica', 'Il Kazakistan è il primo produttore mondiale di quale elemento che alimenta le centrali nucleari?', 'Uranio', 'Plutonio', 'Torio', 'Radio', 'Le sue miniere sono nelle steppe del sud.', 'U'],
        ['chimica', 'Da quale pianeta prende il nome l\'uranio?', 'Urano', 'Nettuno', 'Saturno', 'Plutone', 'Seguono nettunio e plutonio, dagli altri due pianeti.', 'U'],
        ['chimica', 'Quale elemento, di simbolo Cr, rende "inossidabile" l\'acciaio?', 'Cromo', 'Cobalto', 'Carbonio', 'Cesio', 'L\'acciaio inox contiene almeno il 10,5% di cromo.', 'Cr']
      ]
    },
    /* ------------------------------ AUSTRIA ------------------------------ */
    {
      id: 'at', fl: 'at', nome: 'Austria', capitale: 'Vienna', lat: 48.21, lon: 16.37,
      geo: [
        ['capitale', 'Qual è la capitale dell\'Austria?', 'Vienna', 'Salisburgo', 'Graz', 'Innsbruck', 'Vienna sorge sul Danubio.'],
        ['curiosità', 'Quale compositore nato a Salisburgo scrisse "Il flauto magico"?', 'Mozart', 'Beethoven', 'Bach', 'Verdi', 'Nacque a Salisburgo nel 1756.'],
        ['monti', 'Quale catena montuosa copre gran parte dell\'Austria?', 'Alpi', 'Carpazi', 'Pirenei', 'Urali', 'La vetta più alta è il Grossglockner.'],
        ['lingua', 'Quale lingua si parla in Austria?', 'Tedesco', 'Ungherese', 'Sloveno', 'Ceco', 'Il tedesco è la lingua ufficiale.']
      ],
      chim: [
        ['chimica', 'Quale fisica austriaca contribuì alla fissione nucleare e ha un elemento col suo nome?', 'Lise Meitner', 'Marie Curie', 'Rosalind Franklin', 'Irène Joliot-Curie', 'Il meitnerio è l\'elemento 109.', 'Mt'],
        ['chimica', 'Quale collega di Meitner ricevette da solo il Nobel per la fissione nel 1944?', 'Otto Hahn', 'Niels Bohr', 'Enrico Fermi', 'Max Planck', 'Meitner fu esclusa dal premio, un\'ingiustizia ricordata ancora oggi.', 'Mt'],
        ['chimica', 'Quale chimico austriaco separò neodimio e praseodimio nel 1885?', 'Carl Auer von Welsbach', 'Ludwig Boltzmann', 'Erwin Schrödinger', 'Gregor Mendel', 'Inventò anche le pietrine degli accendini.', 'Nd'],
        ['chimica', 'Per quali oggetti molto potenti si usa il neodimio?', 'Magneti', 'Lenti', 'Batterie', 'Specchi', 'I magneti al neodimio sono nelle cuffie e nei motori elettrici.', 'Nd']
      ]
    },
    /* ------------------------------ NUOVA ZELANDA ------------------------------ */
    {
      id: 'nz', fl: 'nz', nome: 'Nuova Zelanda', capitale: 'Wellington', lat: -41.29, lon: 174.78,
      geo: [
        ['capitale', 'Qual è la capitale della Nuova Zelanda?', 'Wellington', 'Auckland', 'Christchurch', 'Canberra', 'Auckland è invece la città più grande.'],
        ['natura', 'Quale uccello che non vola è il simbolo della Nuova Zelanda?', 'Kiwi', 'Pinguino', 'Emù', 'Dodo', 'Anche i neozelandesi sono chiamati "kiwi".'],
        ['curiosità', 'Come si chiama il popolo indigeno della Nuova Zelanda?', 'Maori', 'Aborigeni', 'Inuit', 'Samoani', 'Il canto di sfida haka è famoso grazie agli All Blacks.'],
        ['mari', 'In quale oceano si trova la Nuova Zelanda?', 'Pacifico', 'Atlantico', 'Indiano', 'Artico', 'È formata da due isole principali.']
      ],
      chim: [
        ['chimica', 'Quale fisico, nato in Nuova Zelanda, scoprì il nucleo dell\'atomo e ha un elemento col suo nome?', 'Ernest Rutherford', 'Niels Bohr', 'Marie Curie', 'Max Planck', 'Il rutherfordio è l\'elemento 104.', 'Rf'],
        ['chimica', 'Nel 1911 Rutherford scoprì al centro dell\'atomo una parte minuscola e carica: come si chiama?', 'Nucleo', 'Orbitale', 'Elettrone', 'Quark', 'L\'atomo è quasi tutto vuoto.', 'Rf']
      ]
    },
    /* ------------------------------ PORTOGALLO ------------------------------ */
    {
      id: 'pt', fl: 'pt', nome: 'Portogallo', capitale: 'Lisbona', lat: 38.72, lon: -9.14,
      geo: [
        ['capitale', 'Qual è la capitale del Portogallo?', 'Lisbona', 'Porto', 'Madrid', 'Coimbra', 'Lisbona sorge sul fiume Tago.'],
        ['confini', 'Con quale unico paese confina il Portogallo?', 'Spagna', 'Francia', 'Marocco', 'Andorra', 'Tutto il resto è costa oceanica.'],
        ['mari', 'Quale oceano bagna il Portogallo?', 'Atlantico', 'Pacifico', 'Indiano', 'Artico', 'Non ha coste sul Mediterraneo.'],
        ['curiosità', 'Quale esploratore portoghese giunse in India per mare nel 1498?', 'Vasco da Gama', 'Magellano', 'Colombo', 'Marco Polo', 'Aprì la rotta marittima tra Europa e India.']
      ],
      chim: [
        ['chimica', 'Quale metallo di simbolo W si estrae dalla miniera portoghese di Panasqueira?', 'Tungsteno', 'Titanio', 'Vanadio', 'Tantalio', 'Il tungsteno ha il punto di fusione più alto tra i metalli.', 'W'],
        ['chimica', 'Quale oggetto di casa aveva un filamento di tungsteno?', 'Lampadina a incandescenza', 'Frigorifero', 'Batteria', 'Forno a microonde', 'Il filamento arrivava a migliaia di gradi senza fondere.', 'W']
      ]
    },
    /* ------------------------------ BELGIO ------------------------------ */
    {
      id: 'be', fl: 'be', nome: 'Belgio', capitale: 'Bruxelles', lat: 50.85, lon: 4.35,
      geo: [
        ['capitale', 'Qual è la capitale del Belgio?', 'Bruxelles', 'Anversa', 'Bruges', 'Liegi', 'Ospita le principali istituzioni dell\'Unione europea.'],
        ['curiosità', 'Quale cibo croccante, servito con maionese, è un simbolo belga?', 'Patatine fritte', 'Pizza', 'Sushi', 'Couscous', 'I belgi sostengono di averle inventate.'],
        ['lingua', 'Quale di queste è una lingua ufficiale del Belgio?', 'Neerlandese', 'Portoghese', 'Spagnolo', 'Danese', 'Le lingue ufficiali sono neerlandese, francese e tedesco.'],
        ['monumenti', 'Quale famosa statua di Bruxelles raffigura un bambino che fa pipì?', 'Manneken Pis', 'La Sirenetta', 'Atomium', 'Il Pensatore', 'È alta soltanto una sessantina di centimetri.']
      ],
      chim: [
        ['chimica', 'Quale chimico belga mise a punto nel 1860 il processo per produrre la soda?', 'Ernest Solvay', 'Louis Pasteur', 'Alfred Nobel', 'Jean Stas', 'La soda serve per vetro, sapone e carta.', 'Na'],
        ['chimica', 'Qual è il simbolo chimico del sodio?', 'Na', 'So', 'S', 'N', 'Viene dal latino "natrium".', 'Na']
      ]
    },
    /* ------------------------------ SVIZZERA ------------------------------ */
    {
      id: 'ch', fl: 'ch', nome: 'Svizzera', capitale: 'Berna', lat: 46.95, lon: 7.45,
      geo: [
        ['capitale', 'Qual è la capitale della Svizzera?', 'Berna', 'Zurigo', 'Ginevra', 'Basilea', 'Zurigo è la città più grande.'],
        ['monti', 'Quale montagna a forma di piramide si trova tra Svizzera e Italia?', 'Cervino', 'Monte Bianco', 'Eiger', 'Monviso', 'È alto 4.478 metri.'],
        ['moneta', 'Qual è la moneta svizzera?', 'Franco svizzero', 'Euro', 'Corona', 'Marco', 'La Svizzera non fa parte dell\'Unione europea.'],
        ['laghi', 'Quale lago si affaccia sulla città di Ginevra?', 'Lago Lemano', 'Lago di Costanza', 'Lago Maggiore', 'Lago di Como', 'Si chiama anche lago di Ginevra.']
      ],
      chim: [
        ['chimica', 'Quale metallo fu chiamato "zincum" da Paracelso, medico e alchimista svizzero?', 'Zinco', 'Stagno', 'Piombo', 'Antimonio', 'Paracelso nacque a Einsiedeln, in Svizzera, nel 1493.', 'Zn'],
        ['chimica', 'Quale lega gialla si ottiene unendo zinco e rame?', 'Ottone', 'Bronzo', 'Acciaio', 'Peltro', 'L\'ottone si usa per strumenti musicali e rubinetti.', 'Zn']
      ]
    },
    /* ------------------------------ GIORDANIA ------------------------------ */
    {
      id: 'jo', fl: 'jo', nome: 'Giordania', capitale: 'Amman', lat: 31.95, lon: 35.93,
      geo: [
        ['capitale', 'Qual è la capitale della Giordania?', 'Amman', 'Petra', 'Aqaba', 'Beirut', 'Amman è costruita su molte colline.'],
        ['monumenti', 'Quale antica città scavata nella roccia rosa è una meraviglia della Giordania?', 'Petra', 'Palmira', 'Persepoli', 'Ebla', 'Fu la capitale dei Nabatei.'],
        ['mari', 'Quale mare molto salato bagna la Giordania a ovest?', 'Mar Morto', 'Mar Nero', 'Mar Caspio', 'Mar Baltico', 'Lo condivide con Israele.'],
        ['curiosità', 'In quale deserto giordano fu girato "Lawrence d\'Arabia"?', 'Wadi Rum', 'Sahara', 'Gobi', 'Atacama', 'È detto anche "Valle della Luna".']
      ],
      chim: [
        ['chimica', 'La potassa estratta dal Mar Morto contiene potassio: a cosa serve soprattutto?', 'Concimi', 'Vetri', 'Sapone', 'Carburanti', 'Il potassio è un nutriente essenziale per le piante.', 'K'],
        ['chimica', 'Qual è il simbolo chimico del potassio?', 'K', 'P', 'Po', 'Pt', 'Viene dal latino "kalium".', 'K']
      ]
    },
    /* ------------------------------ UNGHERIA ------------------------------ */
    {
      id: 'hu', fl: 'hu', nome: 'Ungheria', capitale: 'Budapest', lat: 47.50, lon: 19.04,
      geo: [
        ['capitale', 'Qual è la capitale dell\'Ungheria?', 'Budapest', 'Debrecen', 'Vienna', 'Bucarest', 'Nacque nel 1873 unendo Buda, Óbuda e Pest.'],
        ['fiumi', 'Quale grande fiume divide Buda da Pest?', 'Danubio', 'Tibisco', 'Vistola', 'Reno', 'Sul Danubio ci sono ponti come quello delle Catene.'],
        ['moneta', 'Qual è la moneta ungherese?', 'Fiorino', 'Euro', 'Corona', 'Zloty', 'Si chiama "forint".'],
        ['curiosità', 'Quale piatto di carne e paprika è famoso in Ungheria?', 'Goulash', 'Paella', 'Moussaka', 'Borsch', 'La paprika è una spezia amatissima in Ungheria.']
      ],
      chim: [
        ['chimica', 'Nel 2010 in Ungheria uscì fango rosso, scarto della bauxite: di quale metallo?', 'Alluminio', 'Ferro', 'Rame', 'Zinco', 'La bauxite è rossa per il ferro che contiene.', 'Al'],
        ['chimica', 'Perché l\'alluminio è usato per costruire aerei?', 'È leggero e resistente', 'È magnetico', 'È molto denso', 'È trasparente', 'Pesa circa un terzo dell\'acciaio.', 'Al']
      ]
    },
    /* ------------------------------ GHANA ------------------------------ */
    {
      id: 'gh', fl: 'gh', nome: 'Ghana', capitale: 'Accra', lat: 5.60, lon: -0.19,
      geo: [
        ['capitale', 'Qual è la capitale del Ghana?', 'Accra', 'Lagos', 'Nairobi', 'Dakar', 'Accra si affaccia sull\'oceano Atlantico.'],
        ['mari', 'Quale golfo bagna la costa del Ghana?', 'Golfo di Guinea', 'Golfo del Messico', 'Golfo Persico', 'Golfo di Aden', 'È la parte dell\'Atlantico a sud dell\'Africa occidentale.'],
        ['curiosità', 'Come si chiamava il Ghana prima dell\'indipendenza del 1957?', 'Costa d\'Oro', 'Costa d\'Avorio', 'Costa Azzurra', 'Costa del Sol', 'Fu il primo stato dell\'Africa subsahariana a rendersi indipendente.'],
        ['laghi', 'Quale enorme lago artificiale occupa parte del Ghana?', 'Lago Volta', 'Lago Vittoria', 'Lago Ciad', 'Lago Tanganica', 'Si formò con la diga di Akosombo.']
      ],
      chim: [
        ['chimica', 'Quale metallo prezioso, di simbolo Au, ha dato alla Costa d\'Oro il suo nome?', 'Oro', 'Argento', 'Rame', 'Platino', 'Il Ghana è tra i maggiori produttori d\'oro dell\'Africa.', 'Au'],
        ['chimica', 'Da quale parola latina deriva il simbolo Au?', 'Aurum', 'Aurora', 'Argentum', 'Auris', 'Aurum è la parola latina per "oro".', 'Au']
      ]
    },
    /* ------------------------------ CUBA ------------------------------ */
    {
      id: 'cu', fl: 'cu', nome: 'Cuba', capitale: 'L\'Avana', lat: 23.11, lon: -82.37,
      geo: [
        ['capitale', 'Qual è la capitale di Cuba?', 'L\'Avana', 'Santiago', 'Kingston', 'Port-au-Prince', 'È famosa per il lungomare chiamato Malecón.'],
        ['mari', 'Quale mare bagna Cuba a sud?', 'Mar dei Caraibi', 'Mar Nero', 'Mar Baltico', 'Mar Rosso', 'A nord c\'è invece l\'Atlantico.'],
        ['curiosità', 'Quale prodotto, arrotolato a mano, rende famosa Cuba?', 'Sigari', 'Salsicce', 'Kebab', 'Tortillas', 'Il tabacco cubano è molto pregiato.'],
        ['natura', 'In quale arcipelago si trova Cuba?', 'Grandi Antille', 'Piccole Antille', 'Bahamas', 'Galápagos', 'Cuba è la maggiore delle Grandi Antille.']
      ],
      chim: [
        ['chimica', 'Quale metallo, usato nelle monete e nell\'acciaio inox, Cuba estrae a Moa?', 'Nichel', 'Piombo', 'Titanio', 'Stagno', 'Cuba ha tra le maggiori riserve di nichel al mondo.', 'Ni'],
        ['chimica', 'Da quale creatura dei miti tedeschi prende il nome il nichel?', 'Un folletto dispettoso', 'Un drago', 'Un gigante', 'Una strega', 'I minatori credevano che un folletto avesse stregato il minerale.', 'Ni']
      ]
    },
    /* ------------------------------ MALESIA ------------------------------ */
    {
      id: 'my', fl: 'my', nome: 'Malesia', capitale: 'Kuala Lumpur', lat: 3.14, lon: 101.69,
      geo: [
        ['capitale', 'Qual è la capitale della Malesia?', 'Kuala Lumpur', 'Singapore', 'Giacarta', 'Bangkok', 'Il nome significa "foce fangosa".'],
        ['monumenti', 'Quali grattacieli gemelli di Kuala Lumpur sono stati i più alti del mondo?', 'Torri Petronas', 'Burj Khalifa', 'Taipei 101', 'Shanghai Tower', 'Lo furono dal 1998 al 2004.'],
        ['natura', 'Quale grande isola condividono Malesia, Indonesia e Brunei?', 'Borneo', 'Sumatra', 'Giava', 'Sulawesi', 'È la terza isola più grande del mondo.'],
        ['curiosità', 'Quale animale, il cui nome malese significa "uomo della foresta", vive nel Borneo?', 'Orango', 'Gorilla', 'Scimpanzé', 'Gibbone', '"Orang" è uomo e "utan" è foresta.']
      ],
      chim: [
        ['chimica', 'Per oltre un secolo la Malesia fu il primo produttore di quale metallo delle saldature?', 'Stagno', 'Piombo', 'Rame', 'Nichel', 'Kuala Lumpur nacque come campo di minatori di stagno.', 'Sn'],
        ['chimica', 'Che cosa protegge dalla ruggine l\'interno delle scatolette di latta?', 'Un sottile strato di stagno', 'Vernice al piombo', 'Argento', 'Alluminio', 'La "latta" è lamiera di ferro rivestita di stagno.', 'Sn']
      ]
    },
    /* ------------------------------ IRAN ------------------------------ */
    {
      id: 'ir', fl: 'ir', nome: 'Iran', capitale: 'Teheran', lat: 35.69, lon: 51.39,
      geo: [
        ['capitale', 'Qual è la capitale dell\'Iran?', 'Teheran', 'Isfahan', 'Baghdad', 'Shiraz', 'Teheran è ai piedi dei monti Elburz.'],
        ['monumenti', 'Quale antica capitale persiana ha le rovine di Dario e Serse?', 'Persepoli', 'Petra', 'Babilonia', 'Ninive', 'Fu la capitale dell\'impero achemenide.'],
        ['mari', 'Quale mare chiuso, il più grande lago salato del mondo, tocca l\'Iran a nord?', 'Mar Caspio', 'Mar Nero', 'Mar Morto', 'Lago d\'Aral', 'È condiviso con cinque paesi.'],
        ['lingua', 'Quale lingua si parla in Iran?', 'Persiano', 'Arabo', 'Turco', 'Urdu', 'Si chiama anche farsi.']
      ],
      chim: [
        ['chimica', 'Il turchese di Nishapur, pietra preziosa persiana, deve il suo colore azzurro a quale elemento?', 'Rame', 'Cobalto', 'Cromo', 'Ferro', 'Il turchese è un fosfato di rame e alluminio.', 'Cu'],
        ['chimica', 'Perché il rame è usato per i cavi elettrici?', 'Conduce bene l\'elettricità', 'È magnetico', 'È liquido', 'È trasparente', 'Dopo l\'argento è il metallo che conduce meglio.', 'Cu']
      ]
    }
  ];

  // ---- trasformazione delle righe compatte in oggetti (non toccare) ----
  function q(row) {
    return { tipo: row[0], q: row[1], a: row[2], w: [row[3], row[4], row[5]], nota: row[6] || '', el: row[7] || '' };
  }
  function flagEmoji(code) {
    return String.fromCodePoint.apply(null, code.toUpperCase().split('').map(function (c) { return 127397 + c.charCodeAt(0); }));
  }
  var countries = P.map(function (p) {
    return {
      id: p.id, nome: p.nome, capitale: p.capitale, lat: p.lat, lon: p.lon,
      flag: flagEmoji(p.fl), flagFile: 'assets/flags/' + p.fl + '.svg',
      geo: p.geo.map(q), chim: p.chim.map(q)
    };
  });

  window.GAME_DATA = { countries: countries };
})();
