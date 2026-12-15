// Tema "Economia aziendale" per il biennio dell'ITES: azienda, fattori produttivi,
// documenti della compravendita, IVA, calcoli percentuali, strumenti di pagamento,
// mercato e marketing. Disegni originali in SVG.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C, times, text, rows } from './draw.js?v=12';

const { K, D, M, G, L, W, Y, P, R, B, B2, V, LEAF, SAND, BROWN, ORANGE, PINK, PAPER } = C;
const Q = (q, ...options) => ({ q, options, answer: 0 });
const doc = (title, extra = '') => `<rect x="12" y="4" width="40" height="56" rx="3" fill="${PAPER}" stroke="${G}" stroke-width="1.5"/>
  <rect x="12" y="4" width="40" height="12" rx="3" fill="${B}"/>${text(32, 13.5, 7, W, title)}${rows(17, 22, 30, 5, 5.5)}${extra}`;
const coin = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${Y}" stroke="#c99a2e" stroke-width="1.2"/>${text(x, y + r * 0.42, r * 1.15, '#a8781c', '€')}`;

const items = [
  {
    name: 'Azienda', label: 'Azienda',
    art: `<rect x="10" y="12" width="44" height="46" fill="${B}"/><rect x="14" y="4" width="36" height="10" rx="2" fill="${Y}"/>${text(32, 11.6, 6.5, D, 'S.p.A.')}
      ${times(3, (r) => times(4, (c) => `<rect x="${14 + c * 9.5}" y="${18 + r * 10}" width="6" height="6" fill="${L}"/>`))}
      <rect x="27" y="46" width="10" height="12" fill="${D}"/><rect x="4" y="57" width="56" height="3" fill="${K}"/>`,
    questions: [
      Q('Cos\'è un\'azienda?', 'Un insieme di beni organizzati per svolgere un\'attività economica', 'Un ufficio del Comune', 'Una persona che compra beni'),
      Q('Come si chiamano le aziende che producono beni o servizi per venderli e ottenere un profitto?', 'Imprese (aziende di produzione)', 'Aziende di erogazione', 'Famiglie'),
    ],
  },
  {
    name: 'Bisogni', label: 'Bisogni',
    art: `<circle cx="10" cy="56" r="3" fill="${L}"/><circle cx="16" cy="48" r="4.5" fill="${L}"/>
      <ellipse cx="36" cy="26" rx="25" ry="21" fill="${L}"/>
      <path d="M36 20 C30 12 18 16 20 28 C22 38 30 44 36 40 C42 44 50 38 52 28 C54 16 42 12 36 20 Z" fill="${R}"/>
      <path d="M36 20 C36 14 38 10 42 8" stroke="${BROWN}" stroke-width="2" fill="none"/><path d="M38 14 C42 8 48 10 48 12 C44 14 40 14 38 14 Z" fill="${LEAF}"/>`,
    questions: [
      Q('Mangiare, bere e vestirsi sono bisogni…', 'Primari', 'Secondari', 'Collettivi'),
      Q('Quando un bene si dice "economico"?', 'Quando è utile, scarso e si può ottenere', 'Quando è disponibile in quantità illimitata', 'Quando non serve a nessuno'),
    ],
  },
  {
    name: 'Fattura', label: 'Fattura',
    art: `${doc('FATTURA', `<rect x="30" y="49" width="18" height="7" rx="1" fill="${Y}"/>${text(39, 54.5, 5, D, '€ 122')}`)}`,
    questions: [
      Q('Chi emette la fattura?', 'Il venditore', 'Il compratore', 'La banca'),
      Q('Com\'è, di norma, la fattura tra aziende italiane dal 2019?', 'Elettronica', 'Solo cartacea', 'Scritta a mano'),
    ],
  },
  {
    name: 'Documento di trasporto (DDT)', label: 'DDT',
    art: `${doc('DDT', `<rect x="18" y="46" width="16" height="9" rx="1" fill="${ORANGE}"/><rect x="34" y="49" width="8" height="6" rx="1" fill="${ORANGE}"/><circle cx="22" cy="56" r="2.4" fill="${D}"/><circle cx="38" cy="56" r="2.4" fill="${D}"/>`)}`,
    questions: [
      Q('Quale documento accompagna la merce durante il trasporto?', 'Il documento di trasporto (DDT)', 'La busta paga', 'L\'assegno'),
      Q('Con la fattura differita, entro quando si emette la fattura?', 'Entro il 15 del mese successivo alla consegna', 'Entro la fine dell\'anno', 'Entro un\'ora dalla consegna'),
    ],
  },
  {
    name: 'Scontrino', label: 'Scontrino',
    art: `<path d="M16 2 H48 V56 L44 60 L40 56 L36 60 L32 56 L28 60 L24 56 L20 60 L16 56 Z" fill="${PAPER}" stroke="${G}" stroke-width="1.5"/>
      ${text(32, 11, 6, D, 'NEGOZIO')}${times(5, (i) => `<rect x="20" y="${17 + i * 5}" width="14" height="1.6" fill="${G}"/><rect x="38" y="${17 + i * 5}" width="6" height="1.6" fill="${G}"/>`)}
      <rect x="20" y="43" width="24" height="1.2" fill="${D}"/>${text(26, 51, 5.5, D, 'TOT')}${text(39, 51, 5.5, D, '9,90')}`,
    questions: [
      Q('A chi si rilascia di solito lo scontrino (documento commerciale)?', 'Al consumatore finale che compra in negozio', 'A un\'azienda che compra all\'ingrosso', 'Solo a chi spedisce merci'),
      Q('A chi vengono trasmessi in via telematica i dati degli scontrini?', 'All\'Agenzia delle Entrate', 'Al Comune', 'Alla Banca d\'Italia'),
    ],
  },
  {
    name: 'IVA', label: 'IVA',
    art: `<circle cx="32" cy="32" r="27" fill="${R}"/><circle cx="32" cy="32" r="22" fill="none" stroke="${W}" stroke-width="1.5" stroke-dasharray="3 2"/>
      ${text(32, 30, 14, W, 'IVA')}${text(32, 45, 11, Y, '22%')}`,
    questions: [
      Q('Qual è l\'aliquota IVA ordinaria in Italia?', '22%', '10%', '4%'),
      Q('Chi sopporta alla fine il peso dell\'IVA?', 'Il consumatore finale', 'Il produttore', 'Il trasportatore'),
    ],
  },
  {
    name: 'Sconto', label: 'Sconto',
    art: `<path d="M6 30 L30 6 H56 V32 L32 56 Z" fill="${Y}"/><circle cx="47" cy="15" r="4" fill="${W}"/>
      <g transform="rotate(-45 31 31)">${text(31, 36, 14, R, '-10%')}</g>`,
    questions: [
      Q('Un prodotto da 200 € scontato del 10% costa…', '180 €', '190 €', '20 €'),
      Q('Uno sconto incondizionato indicato in fattura riduce…', 'La base imponibile su cui si calcola l\'IVA', 'Solo l\'IVA', 'Il peso della merce'),
    ],
  },
  {
    name: 'Calcolatrice', label: 'Calcola­trice',
    art: `<rect x="12" y="4" width="40" height="56" rx="5" fill="${D}"/><rect x="17" y="9" width="30" height="12" rx="2" fill="#bfe3c2"/>${text(32, 18.5, 8, K, '25%')}
      ${times(4, (r) => times(4, (c) => `<rect x="${17 + c * 8}" y="${26 + r * 8}" width="6" height="6" rx="1.5" fill="${c === 3 ? ORANGE : L}"/>`))}`,
    questions: [
      Q('Quanto è il 25% di 80?', '20', '25', '32'),
      Q('Se un prezzo passa da 50 € a 60 €, di quanto è aumentato in percentuale?', '20%', '10%', '16,7%'),
    ],
  },
  {
    name: 'Interesse', label: 'Interesse',
    art: `${coin(14, 52, 7)}${coin(14, 44, 7)}${coin(30, 52, 7)}${coin(30, 44, 7)}${coin(30, 36, 7)}${coin(46, 52, 7)}${coin(46, 44, 7)}${coin(46, 36, 7)}${coin(46, 28, 7)}
      <path d="M8 26 L24 18 L32 22 L52 6" stroke="${LEAF}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M45 5 L55 3 L53 13 Z" fill="${LEAF}"/>`,
    questions: [
      Q('Nella formula dell\'interesse semplice I = C × r × t, cosa indica C?', 'Il capitale', 'Il costo', 'Il cambio'),
      Q('1.000 € al 3% annuo per un anno producono un interesse di…', '30 €', '300 €', '3 €'),
    ],
  },
  {
    name: 'Salvadanaio', label: 'Salvada­naio',
    art: `${coin(36, 9, 6)}<ellipse cx="32" cy="38" rx="24" ry="17" fill="${PINK}"/><circle cx="54" cy="36" r="6" fill="${PINK}"/><circle cx="54" cy="36" r="3" fill="#e07c9c"/>
      <path d="M20 23 L18 14 L27 21 Z" fill="${PINK}"/><rect x="28" y="21.5" width="12" height="2.5" rx="1.2" fill="#c45a7c"/><circle cx="45" cy="31" r="1.8" fill="${K}"/>
      <rect x="16" y="50" width="6" height="8" rx="2" fill="#e07c9c"/><rect x="38" y="50" width="6" height="8" rx="2" fill="#e07c9c"/>`,
    questions: [
      Q('Cos\'è il risparmio?', 'La parte del reddito che non si spende per i consumi', 'Un debito verso la banca', 'Il prezzo di un bene'),
      Q('Chi presta il proprio denaro riceve in cambio…', 'Un interesse', 'Uno sconto', 'Una fattura'),
    ],
  },
  {
    name: 'Banca', label: 'Banca',
    art: `<path d="M4 20 L32 4 L60 20 Z" fill="${L}"/>${text(32, 17.5, 9, B, '€')}<rect x="6" y="20" width="52" height="5" fill="${G}"/>
      ${times(5, (i) => `<rect x="${10 + i * 10}" y="27" width="5" height="24" fill="${L}"/>`)}
      <rect x="4" y="51" width="56" height="5" fill="${G}"/><rect x="2" y="56" width="60" height="4" fill="${M}"/>`,
    questions: [
      Q('Qual è l\'attività principale di una banca?', 'Raccogliere il risparmio e concedere prestiti', 'Stampare le banconote', 'Riscuotere le tasse'),
      Q('Chi emette le banconote in euro?', 'La Banca Centrale Europea con le banche centrali nazionali', 'Le banche commerciali', 'I Comuni'),
    ],
  },
  {
    name: 'Assegno bancario', label: 'Assegno',
    art: `<rect x="2" y="16" width="60" height="32" rx="3" fill="#e6f1ff" stroke="${B2}" stroke-width="1.5"/>${text(14, 25, 5.5, B, 'BANCA')}
      <rect x="40" y="20" width="18" height="7" rx="1" fill="${W}" stroke="${G}"/>${text(49, 25.6, 5, D, '€ 50')}
      ${rows(7, 32, 34, 2, 5)}<path d="M36 44 C40 38 42 46 46 40 S52 42 56 38" stroke="${D}" stroke-width="1.5" fill="none"/>`,
    questions: [
      Q('Chi firma l\'assegno bancario per pagare?', 'Il traente', 'Il beneficiario', 'Il notaio'),
      Q('Un assegno "non trasferibile" può essere incassato…', 'Solo dal beneficiario indicato', 'Da chiunque lo abbia in mano', 'Solo all\'estero'),
    ],
  },
  {
    name: 'Bonifico', label: 'Bonifico',
    art: `<rect x="2" y="18" width="20" height="28" rx="3" fill="${B}"/>${text(12, 36, 10, W, 'A')}<rect x="42" y="18" width="20" height="28" rx="3" fill="${LEAF}"/>${text(52, 36, 10, W, 'B')}
      <path d="M24 32 H38" stroke="${ORANGE}" stroke-width="4"/><path d="M36 25 L44 32 L36 39 Z" fill="${ORANGE}"/>${coin(31, 14, 6)}
      `,
    questions: [
      Q('Cosa serve per fare un bonifico?', 'L\'IBAN del beneficiario', 'Il codice fiscale del sindaco', 'Il numero di telefono della banca'),
      Q('Da quanti caratteri è formato un IBAN italiano?', '27', '16', '11'),
    ],
  },
  {
    name: 'Carta di credito', label: 'Carta credito',
    art: `<rect x="3" y="14" width="58" height="38" rx="5" fill="${B}"/><rect x="3" y="20" width="58" height="6" fill="${D}"/>
      <rect x="9" y="30" width="11" height="8" rx="1.5" fill="${Y}"/><path d="M9 34 H20 M14.5 30 V38" stroke="#c99a2e" stroke-width=".8"/>
      ${text(24, 47, 6, W, '•••• 3456')}<circle cx="49" cy="34" r="4" fill="${R}"/><circle cx="54" cy="34" r="4" fill="${Y}" opacity=".9"/>`,
    questions: [
      Q('Con la carta di credito, quando viene addebitata la spesa sul conto?', 'Di solito il mese successivo', 'Nello stesso istante', 'Mai'),
      Q('Con la carta di debito (bancomat), quando avviene l\'addebito?', 'Subito o quasi subito', 'Dopo un anno', 'Mai'),
    ],
  },
  {
    name: 'POS', label: 'POS',
    art: `<rect x="20" y="4" width="26" height="18" rx="3" fill="${B2}" transform="rotate(-12 33 13)"/>
      <rect x="14" y="14" width="36" height="46" rx="6" fill="${D}"/><rect x="19" y="19" width="26" height="12" rx="2" fill="#bfe3c2"/>${text(32, 28, 7, K, '€ 25')}
      ${times(3, (r) => times(3, (c) => `<rect x="${20 + c * 9}" y="${35 + r * 7}" width="6" height="4.5" rx="1" fill="${L}"/>`))}`,
    questions: [
      Q('A cosa serve il POS nei negozi?', 'Ad accettare pagamenti con carta', 'A stampare le fatture all\'ingrosso', 'A pesare la merce'),
      Q('Cosa significa pagare "contactless"?', 'Avvicinare carta o telefono al POS senza inserire la carta', 'Pagare in contanti', 'Pagare con un assegno'),
    ],
  },
  {
    name: 'Cambiale', label: 'Cambiale',
    art: `<rect x="2" y="14" width="60" height="36" rx="2" fill="#fff4dc" stroke="${SAND}" stroke-width="1.5"/>${text(26, 24, 6.5, BROWN, 'CAMBIALE')}
      <rect x="46" y="18" width="12" height="14" fill="${R}" stroke="${W}" stroke-width="1.5" stroke-dasharray="2 1"/>${text(52, 27, 5, W, '€')}
      ${rows(7, 31, 34, 3, 5, SAND)}<path d="M40 46 C44 40 46 48 50 42 S56 44 58 40" stroke="${D}" stroke-width="1.4" fill="none"/>`,
    questions: [
      Q('Nel pagherò cambiario, chi promette di pagare?', 'L\'emittente', 'Il prenditore', 'La banca'),
      Q('Come si chiama la data in cui la cambiale va pagata?', 'Scadenza', 'Emissione', 'Girata'),
    ],
  },
  {
    name: 'Banconote', label: 'Banco­note',
    art: `${[0, 1, 2].map((i) => `<rect x="${6 + i * 4}" y="${12 + i * 8}" width="46" height="26" rx="3" fill="${['#7ab37a', '#6c9bd2', '#d8a24a'][i]}" stroke="${W}" stroke-width="1.2"/>`).join('')}
      <circle cx="37" cy="41" r="8" fill="${W}" opacity=".85"/>${text(37, 45, 11, '#9a6a1a', '€')}${text(22, 33, 7, W, '50')}`,
    questions: [
      Q('Cosa comprende il denaro contante?', 'Banconote e monete', 'Assegni e cambiali', 'Bonifici'),
      Q('Da quale anno l\'euro circola come contante in Italia?', '2002', '1992', '2012'),
    ],
  },
  {
    name: 'Busta paga', label: 'Busta paga',
    art: `<rect x="14" y="4" width="36" height="34" rx="2" fill="${PAPER}" stroke="${G}" stroke-width="1.2"/>${text(32, 13, 5.5, D, 'CEDOLINO')}${rows(18, 17, 28, 3, 5)}
      <path d="M4 26 H60 V58 H4 Z" fill="${SAND}"/><path d="M4 26 L32 44 L60 26" stroke="#c9a35a" stroke-width="2" fill="none"/>${text(32, 55, 8, BROWN, '€')}`,
    questions: [
      Q('Cosa riporta la busta paga?', 'La retribuzione del lavoratore e le trattenute', 'Gli acquisti del mese', 'Le tasse del Comune'),
      Q('Come si chiama la retribuzione al netto delle trattenute?', 'Netto in busta', 'Lordo', 'Imponibile'),
    ],
  },
  {
    name: 'Lavoro', label: 'Lavoro',
    art: `<path d="M8 40 C8 22 20 12 32 12 C44 12 56 22 56 40 Z" fill="${Y}"/><rect x="28" y="10" width="8" height="30" rx="3" fill="#e0ac2c"/>
      <rect x="2" y="38" width="60" height="7" rx="3.5" fill="#e0ac2c"/>
      <path d="M14 58 L30 48" stroke="${M}" stroke-width="5" stroke-linecap="round"/><circle cx="34" cy="46" r="6" fill="none" stroke="${M}" stroke-width="4"/>`,
    questions: [
      Q('Il lavoro è un fattore della produzione insieme a…', 'Natura e capitale', 'Tasse e prezzi', 'Bisogni e beni'),
      Q('Come si chiama il compenso del lavoratore dipendente?', 'Salario o stipendio', 'Interesse', 'Rendita'),
    ],
  },
  {
    name: 'Capitale', label: 'Capitale',
    art: `<path d="M24 14 L20 6 H44 L40 14 Z" fill="#c9a35a"/><rect x="22" y="13" width="20" height="4" rx="2" fill="${BROWN}"/>
      <path d="M24 17 C6 26 4 58 32 58 C60 58 58 26 40 17 Z" fill="${SAND}"/>${text(32, 47, 20, BROWN, '€')}`,
    questions: [
      Q('Come si chiama il compenso di chi presta il proprio capitale?', 'Interesse', 'Salario', 'Rendita'),
      Q('Chi fornisce il capitale proprio di un\'azienda?', 'L\'imprenditore o i soci', 'I fornitori', 'I clienti'),
    ],
  },
  {
    name: 'Imprenditore', label: 'Imprendi­tore',
    art: `<rect x="22" y="10" width="20" height="10" rx="3" fill="none" stroke="${BROWN}" stroke-width="3.5"/>
      <rect x="4" y="18" width="56" height="40" rx="5" fill="${BROWN}"/><rect x="4" y="32" width="56" height="3" fill="#6b4421"/>
      <rect x="27" y="29" width="10" height="9" rx="2" fill="${Y}"/>`,
    questions: [
      Q('Come si chiama il compenso dell\'imprenditore?', 'Profitto', 'Stipendio', 'Interesse'),
      Q('Che cosa si assume l\'imprenditore?', 'Il rischio d\'impresa', 'Solo i diritti', 'Nessuna responsabilità'),
    ],
  },
  {
    name: 'Magazzino', label: 'Magaz­zino',
    art: `<rect x="4" y="4" width="4" height="56" fill="${M}"/><rect x="56" y="4" width="4" height="56" fill="${M}"/>
      ${[20, 38, 56].map((y) => `<rect x="4" y="${y}" width="56" height="3" fill="${M}"/>`).join('')}
      ${[[10, 8, 14, 12], [26, 10, 12, 10], [40, 6, 14, 14], [10, 26, 18, 12], [30, 28, 10, 10], [42, 24, 12, 14], [12, 44, 12, 12], [26, 46, 14, 10], [42, 42, 12, 14]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${SAND}"/><rect x="${x + w / 2 - 1.5}" y="${y}" width="3" height="${h}" fill="#c9a35a"/>`).join('')}`,
    questions: [
      Q('A cosa servono le scorte di magazzino?', 'Ad avere merci pronte per la produzione e la vendita', 'A pagare le tasse', 'A calcolare l\'IVA'),
      Q('Con il metodo FIFO, quali merci escono per prime dal magazzino?', 'Quelle entrate per prime', 'Quelle entrate per ultime', 'Quelle più costose'),
    ],
  },
  {
    name: 'Peso lordo, netto e tara', label: 'Lordo e tara',
    art: `<rect x="14" y="6" width="36" height="28" fill="${SAND}"/><rect x="30" y="6" width="4" height="28" fill="#c9a35a"/><path d="M18 14 L24 10" stroke="${BROWN}" stroke-width="1.5"/>
      <rect x="8" y="34" width="48" height="5" rx="2" fill="${G}"/><path d="M14 39 H50 L54 58 H10 Z" fill="${M}"/>
      <rect x="22" y="44" width="20" height="9" rx="1.5" fill="#bfe3c2"/>${text(32, 51, 6.5, K, '50 kg')}`,
    questions: [
      Q('Peso lordo = peso netto + …', 'Tara', 'Sconto', 'IVA'),
      Q('Una merce pesa 50 kg lordi e la tara è 5 kg: quanto pesa netto?', '45 kg', '55 kg', '10 kg'),
    ],
  },
  {
    name: 'Camion', label: 'Camion',
    art: `<rect x="2" y="16" width="38" height="30" rx="2" fill="${ORANGE}"/><path d="M40 24 H52 L60 34 V46 H40 Z" fill="${R}"/><path d="M43 27 H51 L56 34 H43 Z" fill="#cfe3ff"/>
      <rect x="2" y="44" width="58" height="4" fill="${D}"/>${[13, 30, 50].map((x) => `<circle cx="${x}" cy="50" r="6" fill="${K}"/><circle cx="${x}" cy="50" r="2.4" fill="${G}"/>`).join('')}`,
    questions: [
      Q('Con la clausola "franco destino", chi paga il trasporto?', 'Il venditore', 'Il compratore', 'Nessuno'),
      Q('Con la clausola "franco partenza", chi paga il trasporto?', 'Il compratore', 'Il venditore', 'Lo Stato'),
    ],
  },
  {
    name: 'Negozio', label: 'Negozio',
    art: `<rect x="6" y="22" width="52" height="36" fill="${PAPER}" stroke="${G}" stroke-width="1.5"/>
      ${times(6, (i) => `<path d="M${4 + i * 9.3} 10 H${13.3 + i * 9.3} V22 C${13.3 + i * 9.3} 27 ${4 + i * 9.3} 27 ${4 + i * 9.3} 22 Z" fill="${i % 2 ? W : R}"/>`)}
      <rect x="4" y="6" width="56" height="5" rx="2" fill="${D}"/>
      <rect x="12" y="32" width="18" height="14" fill="#cfe3ff"/><rect x="36" y="32" width="14" height="26" fill="${B}"/><circle cx="46" cy="46" r="1.2" fill="${Y}"/>`,
    questions: [
      Q('Chi vende direttamente al consumatore finale fa commercio…', 'Al dettaglio', 'All\'ingrosso', 'Con l\'estero'),
      Q('A quale settore economico appartiene il commercio?', 'Terziario', 'Primario', 'Secondario'),
    ],
  },
  {
    name: 'Fabbrica', label: 'Fabbrica',
    art: `<path d="M4 58 V28 L18 36 V28 L32 36 V12 H42 V58 Z" fill="${M}"/><rect x="34" y="6" width="6" height="8" fill="${D}"/>
      <rect x="10" y="44" width="6" height="6" fill="${Y}"/><rect x="22" y="44" width="6" height="6" fill="${Y}"/>
      <circle cx="50" cy="46" r="10" fill="${B}"/>${`<circle cx="50" cy="46" r="4" fill="${W}"/>`}${times(8, (i) => `<rect x="48" y="33" width="4" height="5" fill="${B}" transform="rotate(${i * 45} 50 46)"/>`)}`,
    questions: [
      Q('Cosa fa un\'impresa industriale?', 'Trasforma materie prime in prodotti finiti', 'Vende solo servizi', 'Coltiva la terra'),
      Q('Come si chiamano i costi che non cambiano con la quantità prodotta, come l\'affitto?', 'Costi fissi', 'Costi variabili', 'Ricavi'),
    ],
  },
  {
    name: 'Codice a barre', label: 'Codice a barre',
    art: `<rect x="4" y="10" width="56" height="44" rx="3" fill="${W}" stroke="${G}" stroke-width="1.5"/>
      ${[2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2].reduce((acc, w, i) => { acc.x += i ? 1.2 : 0; const s = i % 2 ? '' : `<rect x="${acc.x}" y="15" width="${w}" height="28" fill="${K}"/>`; acc.out += s; acc.x += w; return acc; }, { x: 10, out: '' }).out}
      ${text(32, 50, 6, K, '8 012345 678905')}`,
    questions: [
      Q('A cosa serve il codice a barre sui prodotti?', 'A riconoscere il prodotto in modo automatico', 'A indicare la data di scadenza', 'A calcolare lo sconto'),
      Q('Come si chiama il codice a barre più diffuso sui prodotti di consumo in Europa?', 'EAN', 'IBAN', 'PIN'),
    ],
  },
  {
    name: 'Carrello', label: 'Carrello',
    art: `<path d="M4 10 H12 L20 42 H50" stroke="${D}" stroke-width="3.5" fill="none" stroke-linejoin="round"/><path d="M14 18 H58 L52 36 H18 Z" fill="${B2}"/>
      ${times(4, (i) => `<path d="M${24 + i * 8} 18 V36" stroke="${W}" stroke-width="1.2"/>`)}<rect x="22" y="10" width="10" height="9" fill="${ORANGE}"/><rect x="34" y="12" width="8" height="7" fill="${LEAF}"/>
      <circle cx="24" cy="50" r="4.5" fill="${D}"/><circle cx="46" cy="50" r="4.5" fill="${D}"/>`,
    questions: [
      Q('Chi è il consumatore?', 'Chi acquista beni per soddisfare i propri bisogni', 'Chi produce i beni', 'Chi trasporta le merci'),
      Q('Entro quanti giorni si può esercitare il diritto di recesso negli acquisti online?', '14 giorni', '2 giorni', '6 mesi'),
    ],
  },
  {
    name: 'Mercato (domanda e offerta)', label: 'Mercato',
    art: `<rect x="4" y="4" width="56" height="56" rx="4" fill="${W}" stroke="${G}" stroke-width="1.5"/>
      <path d="M12 10 V52 H56" stroke="${D}" stroke-width="2" fill="none"/>
      <path d="M16 14 L52 48" stroke="${B}" stroke-width="3" stroke-linecap="round"/><path d="M16 48 L52 14" stroke="${R}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="34" cy="31" r="3.5" fill="${Y}" stroke="${D}" stroke-width="1"/>${text(50, 58, 5.5, M, 'q')}${text(8, 14, 5.5, M, 'p')}`,
    questions: [
      Q('Se la domanda di un bene aumenta e l\'offerta resta uguale, il prezzo tende a…', 'Salire', 'Scendere', 'Diventare zero'),
      Q('Come si chiama il mercato in cui c\'è un solo venditore?', 'Monopolio', 'Concorrenza perfetta', 'Oligopolio'),
    ],
  },
  {
    name: 'Marketing', label: 'Marketing',
    art: `<path d="M8 26 H18 L46 10 V54 L18 38 H8 Z" fill="${R}"/><rect x="4" y="24" width="8" height="16" rx="2" fill="${D}"/>
      <path d="M18 38 L22 54 H30 L26 42" fill="${D}"/>
      <path d="M52 22 C56 26 56 38 52 42 M56 16 C62 24 62 40 56 48" stroke="${Y}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    questions: [
      Q('Le "4 P" del marketing mix sono prodotto, prezzo, distribuzione (place) e…', 'Promozione', 'Personale', 'Pagamento'),
      Q('A cosa serve una ricerca di mercato?', 'A conoscere bisogni e gusti dei clienti', 'A pagare i fornitori', 'A calcolare l\'IVA'),
    ],
  },
  {
    name: 'Marchio registrato', label: 'Marchio',
    art: `<circle cx="32" cy="32" r="26" fill="${B}"/><circle cx="32" cy="32" r="20" fill="none" stroke="${W}" stroke-width="3"/>${text(32, 41, 26, W, 'R')}`,
    questions: [
      Q('Cosa indica il simbolo ®?', 'Un marchio registrato', 'Un prodotto riciclato', 'Un prezzo ridotto'),
      Q('A cosa serve il marchio?', 'A distinguere i prodotti di un\'azienda da quelli delle altre', 'A indicare il peso', 'A pagare con carta'),
    ],
  },
  {
    name: 'Contratto', label: 'Contratto',
    art: `<rect x="8" y="4" width="40" height="54" rx="3" fill="${PAPER}" stroke="${G}" stroke-width="1.5"/>${text(28, 13, 6, D, 'CONTRATTO')}${rows(13, 18, 30, 5, 5)}
      <path d="M14 50 C18 44 20 52 24 46 S30 48 34 44" stroke="${B}" stroke-width="1.6" fill="none"/>
      <g transform="rotate(35 48 38)"><rect x="45" y="14" width="6" height="34" rx="2" fill="${D}"/><path d="M45 48 L48 56 L51 48 Z" fill="${Y}"/><rect x="45" y="14" width="6" height="6" fill="${Y}"/></g>`,
    questions: [
      Q('Quando si conclude, di regola, il contratto di compravendita?', 'Con l\'accordo tra venditore e compratore', 'Solo con il pagamento', 'Con la consegna della fattura'),
      Q('Come si chiama il documento con cui il compratore chiede la merce al fornitore?', 'Ordine', 'Fattura', 'Ricevuta'),
    ],
  },
  {
    name: 'Partita IVA', label: 'Partita IVA',
    art: `<rect x="22" y="4" width="20" height="14" rx="6" fill="${BROWN}"/><rect x="28" y="16" width="8" height="12" fill="${BROWN}"/>
      <rect x="10" y="28" width="44" height="10" rx="2" fill="${D}"/>
      <rect x="6" y="42" width="52" height="16" rx="2" fill="${PAPER}" stroke="${R}" stroke-width="2"/>${text(32, 53.5, 8, R, 'P. IVA')}`,
    questions: [
      Q('Da quante cifre è composta la partita IVA italiana?', '11', '16', '27'),
      Q('Dove si iscrivono le imprese?', 'Nel Registro delle imprese della Camera di Commercio', 'All\'anagrafe del Comune', 'In banca'),
    ],
  },
  {
    name: 'Organigramma', label: 'Organi­gramma',
    art: `<path d="M32 18 V28 M12 28 H52 M12 28 V38 M32 28 V38 M52 28 V38" stroke="${M}" stroke-width="2" fill="none"/>
      <rect x="20" y="4" width="24" height="14" rx="2.5" fill="${B}"/>
      ${[4, 24, 44].map((x) => `<rect x="${x}" y="38" width="16" height="12" rx="2.5" fill="${B2}"/>`).join('')}
      <path d="M12 50 V54 M6 54 H18 M6 54 V56 M18 54 V56" stroke="${M}" stroke-width="1.5" fill="none"/><rect x="2" y="56" width="8" height="6" rx="1.5" fill="${L}"/><rect x="14" y="56" width="8" height="6" rx="1.5" fill="${L}"/>`,
    questions: [
      Q('Cosa rappresenta l\'organigramma?', 'La struttura organizzativa dell\'azienda', 'I conti in banca', 'Le merci in magazzino'),
      Q('In una S.p.A. il capitale sociale è diviso in…', 'Azioni', 'Cambiali', 'Fatture'),
    ],
  },
  {
    name: 'Borsa valori', label: 'Borsa',
    art: `<rect x="4" y="4" width="56" height="56" rx="4" fill="${D}"/>
      ${[[12, 38, 10, 1], [20, 32, 12, 1], [28, 36, 8, 0], [36, 24, 14, 1], [44, 18, 10, 1], [52, 12, 10, 1]].map(([x, y, h, up]) => `<rect x="${x - 0.5}" y="${y - 3}" width="1" height="${h + 6}" fill="${G}"/><rect x="${x - 2.5}" y="${y}" width="5" height="${h}" fill="${up ? V : R}"/>`).join('')}
      <path d="M8 48 L20 40 L28 44 L44 26 L56 18" stroke="${Y}" stroke-width="2" fill="none"/>`,
    questions: [
      Q('Cosa si compra e si vende soprattutto in Borsa?', 'Azioni e obbligazioni', 'Frutta e verdura', 'Automobili usate'),
      Q('Chi compra un\'obbligazione…', 'Presta denaro a chi l\'ha emessa', 'Diventa socio dell\'azienda', 'Paga una tassa'),
    ],
  },
  {
    name: 'Bilancio', label: 'Bilancio',
    art: `<rect x="30" y="8" width="4" height="44" fill="${M}"/><rect x="20" y="52" width="24" height="6" rx="2" fill="${D}"/><circle cx="32" cy="8" r="3.5" fill="${Y}"/>
      <rect x="6" y="13" width="52" height="3" rx="1.5" fill="${M}"/>
      <path d="M10 16 L4 34 M10 16 L16 34 M54 16 L48 34 M54 16 L60 34" stroke="${G}" stroke-width="1"/>
      <path d="M2 34 H18 C18 40 2 40 2 34 Z M46 34 H62 C62 40 46 40 46 34 Z" fill="${Y}"/>`,
    questions: [
      Q('Quanto dura di solito l\'esercizio amministrativo di un\'azienda?', 'Un anno', 'Un mese', 'Cinque anni'),
      Q('Cosa si trova nello Stato patrimoniale?', 'Le attività e le passività', 'Solo le vendite del giorno', 'Solo gli stipendi'),
    ],
  },
];

export default {
  id: 'economia',
  name: 'Economia aziendale',
  emoji: '💶',
  description: 'Documenti, pagamenti, IVA e mercato, con domande da biennio ITES',
  images: 'assets/themes/economia',
  items,
};
