/* ==========================================================================
   PAESI DELLA CORSA AL TEMPO: nome e bandiera da indovinare sulla mappa.
   Ogni riga:  [ id ISO-2, 'nome italiano', livello 1-3, continente, 'nome in Natural Earth' ]

   livello 1 = grandi e famosi, 2 = medi, 3 = piccoli o meno noti (valgono di più)
   continente: eu, as, af, na (America del Nord e Centrale), sa (America del Sud), oc

   NON sono inclusi i territori contesi o non riconosciuti da tutti (Kosovo, Taiwan, Palestina,
   Sahara Occidentale, Cipro del Nord, Somaliland…): sulla mappa sono disegnati, ma non sono mai
   una domanda e toccarli non fa nulla.
   Per aggiungere un paese: aggiungi la riga qui, la bandiera in assets/flags/xx.svg e rigenera
   la mappa (vedi README).
   ========================================================================== */
(function () {
  'use strict';
  var R = [
    // ---------------- Europa ----------------
    ['it', 'Italia', 1, 'eu', 'Italy'], ['fr', 'Francia', 1, 'eu', 'France'], ['de', 'Germania', 1, 'eu', 'Germany'],
    ['es', 'Spagna', 1, 'eu', 'Spain'], ['pt', 'Portogallo', 1, 'eu', 'Portugal'], ['gb', 'Regno Unito', 1, 'eu', 'United Kingdom'],
    ['ie', 'Irlanda', 1, 'eu', 'Ireland'], ['no', 'Norvegia', 1, 'eu', 'Norway'], ['se', 'Svezia', 1, 'eu', 'Sweden'],
    ['fi', 'Finlandia', 1, 'eu', 'Finland'], ['dk', 'Danimarca', 2, 'eu', 'Denmark'], ['is', 'Islanda', 1, 'eu', 'Iceland'],
    ['nl', 'Paesi Bassi', 1, 'eu', 'Netherlands'], ['be', 'Belgio', 2, 'eu', 'Belgium'], ['ch', 'Svizzera', 1, 'eu', 'Switzerland'],
    ['at', 'Austria', 1, 'eu', 'Austria'], ['pl', 'Polonia', 1, 'eu', 'Poland'], ['cz', 'Cechia', 2, 'eu', 'Czechia'],
    ['sk', 'Slovacchia', 2, 'eu', 'Slovakia'], ['hu', 'Ungheria', 2, 'eu', 'Hungary'], ['ro', 'Romania', 2, 'eu', 'Romania'],
    ['bg', 'Bulgaria', 2, 'eu', 'Bulgaria'], ['gr', 'Grecia', 1, 'eu', 'Greece'], ['hr', 'Croazia', 2, 'eu', 'Croatia'],
    ['si', 'Slovenia', 3, 'eu', 'Slovenia'], ['rs', 'Serbia', 2, 'eu', 'Serbia'], ['ba', 'Bosnia ed Erzegovina', 3, 'eu', 'Bosnia and Herz.'],
    ['me', 'Montenegro', 3, 'eu', 'Montenegro'], ['mk', 'Macedonia del Nord', 3, 'eu', 'Macedonia'], ['al', 'Albania', 3, 'eu', 'Albania'],
    ['ua', 'Ucraina', 1, 'eu', 'Ukraine'], ['by', 'Bielorussia', 2, 'eu', 'Belarus'], ['md', 'Moldavia', 3, 'eu', 'Moldova'],
    ['lt', 'Lituania', 3, 'eu', 'Lithuania'], ['lv', 'Lettonia', 3, 'eu', 'Latvia'], ['ee', 'Estonia', 3, 'eu', 'Estonia'],
    ['ru', 'Russia', 1, 'eu', 'Russia'], ['tr', 'Turchia', 1, 'as', 'Turkey'], ['lu', 'Lussemburgo', 3, 'eu', 'Luxembourg'],
    ['mt', 'Malta', 3, 'eu', 'Malta'], ['ad', 'Andorra', 3, 'eu', 'Andorra'], ['li', 'Liechtenstein', 3, 'eu', 'Liechtenstein'],
    ['sm', 'San Marino', 3, 'eu', 'San Marino'], ['mc', 'Monaco', 3, 'eu', 'Monaco'],
    // ---------------- Asia ----------------
    ['cn', 'Cina', 1, 'as', 'China'], ['jp', 'Giappone', 1, 'as', 'Japan'], ['in', 'India', 1, 'as', 'India'],
    ['kr', 'Corea del Sud', 2, 'as', 'South Korea'], ['kp', 'Corea del Nord', 2, 'as', 'North Korea'], ['mn', 'Mongolia', 2, 'as', 'Mongolia'],
    ['kz', 'Kazakistan', 2, 'as', 'Kazakhstan'], ['uz', 'Uzbekistan', 3, 'as', 'Uzbekistan'], ['tm', 'Turkmenistan', 3, 'as', 'Turkmenistan'],
    ['kg', 'Kirghizistan', 3, 'as', 'Kyrgyzstan'], ['tj', 'Tagikistan', 3, 'as', 'Tajikistan'], ['af', 'Afghanistan', 2, 'as', 'Afghanistan'],
    ['pk', 'Pakistan', 2, 'as', 'Pakistan'], ['bd', 'Bangladesh', 2, 'as', 'Bangladesh'], ['lk', 'Sri Lanka', 2, 'as', 'Sri Lanka'],
    ['np', 'Nepal', 2, 'as', 'Nepal'], ['bt', 'Bhutan', 3, 'as', 'Bhutan'], ['mm', 'Birmania', 3, 'as', 'Myanmar'],
    ['th', 'Thailandia', 2, 'as', 'Thailand'], ['vn', 'Vietnam', 2, 'as', 'Vietnam'], ['la', 'Laos', 3, 'as', 'Laos'],
    ['kh', 'Cambogia', 3, 'as', 'Cambodia'], ['my', 'Malaysia', 2, 'as', 'Malaysia'], ['sg', 'Singapore', 3, 'as', 'Singapore'],
    ['id', 'Indonesia', 1, 'as', 'Indonesia'], ['ph', 'Filippine', 2, 'as', 'Philippines'], ['ir', 'Iran', 1, 'as', 'Iran'],
    ['iq', 'Iraq', 2, 'as', 'Iraq'], ['sa', 'Arabia Saudita', 1, 'as', 'Saudi Arabia'], ['ye', 'Yemen', 3, 'as', 'Yemen'],
    ['om', 'Oman', 3, 'as', 'Oman'], ['ae', 'Emirati Arabi Uniti', 2, 'as', 'United Arab Emirates'], ['qa', 'Qatar', 3, 'as', 'Qatar'],
    ['kw', 'Kuwait', 3, 'as', 'Kuwait'], ['bh', 'Bahrein', 3, 'as', 'Bahrain'], ['jo', 'Giordania', 3, 'as', 'Jordan'],
    ['lb', 'Libano', 3, 'as', 'Lebanon'], ['sy', 'Siria', 3, 'as', 'Syria'], ['il', 'Israele', 2, 'as', 'Israel'],
    ['ge', 'Georgia', 3, 'as', 'Georgia'], ['am', 'Armenia', 3, 'as', 'Armenia'], ['az', 'Azerbaigian', 3, 'as', 'Azerbaijan'],
    ['mv', 'Maldive', 3, 'as', 'Maldives'], ['bn', 'Brunei', 3, 'as', 'Brunei'], ['tl', 'Timor Est', 3, 'as', 'Timor-Leste'],
    // ---------------- Africa ----------------
    ['eg', 'Egitto', 1, 'af', 'Egypt'], ['ly', 'Libia', 2, 'af', 'Libya'], ['tn', 'Tunisia', 2, 'af', 'Tunisia'],
    ['dz', 'Algeria', 2, 'af', 'Algeria'], ['ma', 'Marocco', 1, 'af', 'Morocco'], ['mr', 'Mauritania', 3, 'af', 'Mauritania'],
    ['ml', 'Mali', 2, 'af', 'Mali'], ['ne', 'Niger', 3, 'af', 'Niger'], ['td', 'Ciad', 3, 'af', 'Chad'],
    ['sd', 'Sudan', 2, 'af', 'Sudan'], ['ss', 'Sud Sudan', 3, 'af', 'S. Sudan'], ['et', 'Etiopia', 2, 'af', 'Ethiopia'],
    ['er', 'Eritrea', 3, 'af', 'Eritrea'], ['so', 'Somalia', 2, 'af', 'Somalia'], ['dj', 'Gibuti', 3, 'af', 'Djibouti'],
    ['ke', 'Kenya', 1, 'af', 'Kenya'], ['ug', 'Uganda', 2, 'af', 'Uganda'], ['tz', 'Tanzania', 2, 'af', 'Tanzania'],
    ['rw', 'Ruanda', 3, 'af', 'Rwanda'], ['bi', 'Burundi', 3, 'af', 'Burundi'], ['cd', 'RD Congo', 2, 'af', 'Dem. Rep. Congo'],
    ['cg', 'Repubblica del Congo', 3, 'af', 'Congo'], ['ga', 'Gabon', 3, 'af', 'Gabon'], ['gq', 'Guinea Equatoriale', 3, 'af', 'Eq. Guinea'],
    ['cm', 'Camerun', 2, 'af', 'Cameroon'], ['cf', 'Rep. Centrafricana', 3, 'af', 'Central African Rep.'], ['ng', 'Nigeria', 1, 'af', 'Nigeria'],
    ['gh', 'Ghana', 2, 'af', 'Ghana'], ['ci', 'Costa d\'Avorio', 2, 'af', 'Côte d\'Ivoire'], ['sn', 'Senegal', 2, 'af', 'Senegal'],
    ['gm', 'Gambia', 3, 'af', 'Gambia'], ['gw', 'Guinea-Bissau', 3, 'af', 'Guinea-Bissau'], ['gn', 'Guinea', 3, 'af', 'Guinea'],
    ['sl', 'Sierra Leone', 3, 'af', 'Sierra Leone'], ['lr', 'Liberia', 3, 'af', 'Liberia'], ['bf', 'Burkina Faso', 3, 'af', 'Burkina Faso'],
    ['bj', 'Benin', 3, 'af', 'Benin'], ['tg', 'Togo', 3, 'af', 'Togo'], ['ao', 'Angola', 2, 'af', 'Angola'],
    ['zm', 'Zambia', 3, 'af', 'Zambia'], ['zw', 'Zimbabwe', 3, 'af', 'Zimbabwe'], ['mw', 'Malawi', 3, 'af', 'Malawi'],
    ['mz', 'Mozambico', 2, 'af', 'Mozambique'], ['na', 'Namibia', 2, 'af', 'Namibia'], ['bw', 'Botswana', 3, 'af', 'Botswana'],
    ['za', 'Sudafrica', 1, 'af', 'South Africa'], ['mg', 'Madagascar', 1, 'af', 'Madagascar'], ['sz', 'Eswatini', 3, 'af', 'eSwatini'],
    ['ls', 'Lesotho', 3, 'af', 'Lesotho'], ['cv', 'Capo Verde', 3, 'af', 'Cabo Verde'], ['mu', 'Mauritius', 3, 'af', 'Mauritius'],
    ['sc', 'Seychelles', 3, 'af', 'Seychelles'], ['km', 'Comore', 3, 'af', 'Comoros'], ['st', 'São Tomé e Príncipe', 3, 'af', 'São Tomé and Principe'],
    // ---------------- America del Nord e Centrale ----------------
    ['us', 'Stati Uniti', 1, 'na', 'United States of America'], ['ca', 'Canada', 1, 'na', 'Canada'], ['mx', 'Messico', 1, 'na', 'Mexico'],
    ['cu', 'Cuba', 2, 'na', 'Cuba'], ['jm', 'Giamaica', 3, 'na', 'Jamaica'], ['ht', 'Haiti', 3, 'na', 'Haiti'],
    ['do', 'Rep. Dominicana', 3, 'na', 'Dominican Rep.'], ['gt', 'Guatemala', 3, 'na', 'Guatemala'], ['hn', 'Honduras', 3, 'na', 'Honduras'],
    ['ni', 'Nicaragua', 3, 'na', 'Nicaragua'], ['cr', 'Costa Rica', 2, 'na', 'Costa Rica'], ['pa', 'Panama', 2, 'na', 'Panama'],
    ['sv', 'El Salvador', 3, 'na', 'El Salvador'], ['bz', 'Belize', 3, 'na', 'Belize'], ['bs', 'Bahamas', 3, 'na', 'Bahamas'],
    ['bb', 'Barbados', 3, 'na', 'Barbados'], ['tt', 'Trinidad e Tobago', 3, 'na', 'Trinidad and Tobago'],
    // ---------------- America del Sud ----------------
    ['br', 'Brasile', 1, 'sa', 'Brazil'], ['ar', 'Argentina', 1, 'sa', 'Argentina'], ['cl', 'Cile', 1, 'sa', 'Chile'],
    ['co', 'Colombia', 1, 'sa', 'Colombia'], ['ve', 'Venezuela', 2, 'sa', 'Venezuela'], ['ec', 'Ecuador', 2, 'sa', 'Ecuador'],
    ['pe', 'Perù', 1, 'sa', 'Peru'], ['bo', 'Bolivia', 2, 'sa', 'Bolivia'], ['py', 'Paraguay', 2, 'sa', 'Paraguay'],
    ['uy', 'Uruguay', 2, 'sa', 'Uruguay'], ['gy', 'Guyana', 3, 'sa', 'Guyana'], ['sr', 'Suriname', 3, 'sa', 'Suriname'],
    // ---------------- Oceania ----------------
    ['au', 'Australia', 1, 'oc', 'Australia'], ['nz', 'Nuova Zelanda', 1, 'oc', 'New Zealand'], ['pg', 'Papua Nuova Guinea', 2, 'oc', 'Papua New Guinea'],
    ['fj', 'Figi', 3, 'oc', 'Fiji'], ['sb', 'Isole Salomone', 3, 'oc', 'Solomon Is.'], ['vu', 'Vanuatu', 3, 'oc', 'Vanuatu'],
    ['ws', 'Samoa', 3, 'oc', 'Samoa'], ['to', 'Tonga', 3, 'oc', 'Tonga']
  ];

  window.WORLD = R.map(function (r) { return { id: r[0], nome: r[1], lv: r[2], cont: r[3], ne: r[4] }; });
})();
