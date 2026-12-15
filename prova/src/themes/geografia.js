// Tema "Geografia" per il biennio dell'ITES: strumenti, paesaggi, clima,
// popolazione, economia ed energia. Disegni originali in SVG.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C, times, text, star, sun } from './draw.js?v=13';

const { K, D, M, G, L, W, Y, R, B, SEA, SKY, LEAF, DLEAF, SAND, BROWN, ORANGE, PINK, PAPER, SNOW, ROCK } = C;
const Q = (q, ...options) => ({ q, options, answer: 0 });
const tree = (x, y, s = 1, c = LEAF) => `<rect x="${x - 1.2 * s}" y="${y}" width="${2.4 * s}" height="${7 * s}" fill="${BROWN}"/><circle cx="${x}" cy="${y - 2 * s}" r="${6 * s}" fill="${c}"/>`;
const pine = (x, y, s = 1) => `<rect x="${x - 1.2 * s}" y="${y + 12 * s}" width="${2.4 * s}" height="${4 * s}" fill="${BROWN}"/><path d="M${x} ${y} L${x + 7 * s} ${y + 13 * s} H${x - 7 * s} Z" fill="${DLEAF}"/><path d="M${x} ${y + 3 * s} L${x + 4 * s} ${y + 8 * s} H${x - 4 * s} Z" fill="${SNOW}"/>`;

const items = [
  {
    name: 'Mappamondo', label: 'Mappa­mondo',
    art: `<rect x="30" y="49" width="4" height="7" fill="${M}"/><rect x="19" y="55" width="26" height="5" rx="2.5" fill="${D}"/>
      <circle cx="32" cy="28" r="20" fill="${SEA}"/>
      <path d="M21 13 C28 11 31 18 27 22 C23 26 27 31 22 35 C17 31 13 21 21 13 Z" fill="${LEAF}"/>
      <path d="M36 21 C44 17 50 24 47 30 C45 37 38 41 36 35 C34 30 32 26 36 21 Z" fill="${LEAF}"/>
      <path d="M10 22 A24 24 0 0 0 46 48" stroke="${Y}" stroke-width="3" fill="none"/>`,
    questions: [
      Q('Cosa rappresenta un mappamondo?', 'La Terra in forma di sfera, ridotta in scala', 'Solo l\'Europa', 'Il sistema solare'),
      Q('Perché l\'asse del mappamondo è inclinato?', 'Riproduce l\'inclinazione dell\'asse terrestre (circa 23,5°)', 'Per stare in equilibrio', 'Per mostrare meglio l\'Italia'),
    ],
  },
  {
    name: 'Bussola', label: 'Bussola',
    art: `<circle cx="32" cy="33" r="27" fill="${Y}"/><circle cx="32" cy="33" r="21" fill="${W}" stroke="${G}" stroke-width="1.5"/>
      ${times(8, (i) => `<rect x="31.3" y="13" width="1.4" height="${i % 2 ? 3 : 5}" fill="${M}" transform="rotate(${i * 45} 32 33)"/>`)}
      <path d="M32 15 L37 33 H27 Z" fill="${R}"/><path d="M32 51 L37 33 H27 Z" fill="${G}"/><circle cx="32" cy="33" r="3" fill="${D}"/>
      ${text(32, 10.5, 7, D, 'N')}`,
    questions: [
      Q('Verso dove punta l\'ago della bussola?', 'Verso il Nord magnetico', 'Verso il Sole', 'Verso l\'Equatore'),
      Q('Su cosa si basa il funzionamento della bussola?', 'Sul campo magnetico terrestre', 'Sulla forza di gravità', 'Sul segnale GPS'),
    ],
  },
  {
    name: 'Rosa dei venti', label: 'Rosa dei venti',
    art: `<polygon points="${star(32, 32, 20, 6, 4, -45)}" fill="${G}"/>
      <polygon points="${star(32, 32, 28, 6, 4, -90)}" fill="${B}"/>
      <path d="M32 4 L36 32 H28 Z" fill="${R}"/><circle cx="32" cy="32" r="3.5" fill="${Y}"/>
      ${text(46, 12, 8, D, 'N')}`,
    questions: [
      Q('Quanti sono i punti cardinali?', '4', '8', '16'),
      Q('Come si chiama il vento caldo che soffia da sud-est?', 'Scirocco', 'Tramontana', 'Maestrale'),
    ],
  },
  {
    name: 'Carta geografica', label: 'Carta geogr.',
    art: `<path d="M5 14 L22 8 L42 14 L59 8 V50 L42 56 L22 50 L5 56 Z" fill="${SAND}"/>
      <path d="M22 8 V50 M42 14 V56" stroke="#c9a35a" stroke-width="1.5"/>
      <path d="M8 42 C17 31 26 45 34 31 S50 22 56 30" stroke="${SEA}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M10 20 C15 15 21 22 18 27 C14 30 9 25 10 20 Z" fill="${LEAF}"/>
      <path d="M43 23 C43 16 53 16 53 23 C53 27 48 31 48 34 C48 31 43 27 43 23 Z" fill="${R}"/><circle cx="48" cy="23" r="2" fill="${W}"/>`,
    questions: [
      Q('Su una carta in scala 1:100.000, 1 cm corrisponde nella realtà a…', '1 km', '100 km', '100 m'),
      Q('Una carta in scala 1:10.000.000 è una carta…', 'A piccola scala: mostra territori molto vasti', 'A grande scala: mostra molti dettagli', 'Senza scala'),
    ],
  },
  {
    name: 'Meridiani e paralleli', label: 'Meridiani',
    art: `<circle cx="32" cy="32" r="25" fill="${SEA}"/>
      <ellipse cx="32" cy="32" rx="9" ry="25" fill="none" stroke="${W}" stroke-width="1.3"/><ellipse cx="32" cy="32" rx="18" ry="25" fill="none" stroke="${W}" stroke-width="1.3"/>
      <path d="M32 7 V57 M11.3 18 H52.7 M11.3 46 H52.7" stroke="${W}" stroke-width="1.3"/>
      <path d="M7 32 H57" stroke="${R}" stroke-width="2.5"/>`,
    questions: [
      Q('Come si chiama il meridiano fondamentale (0°)?', 'Meridiano di Greenwich', 'Equatore', 'Tropico del Cancro'),
      Q('Come si misura la latitudine?', 'In gradi a nord o a sud dell\'Equatore', 'In gradi a est o a ovest di Greenwich', 'In metri sul livello del mare'),
    ],
  },
  {
    name: 'Fusi orari', label: 'Fusi orari',
    art: `<circle cx="32" cy="33" r="25" fill="${B}"/><circle cx="32" cy="33" r="20" fill="${W}"/>
      ${times(12, (i) => `<rect x="31.2" y="14.5" width="1.6" height="${i % 3 ? 2.5 : 4.5}" fill="${D}" transform="rotate(${i * 30} 32 33)"/>`)}
      <path d="M32 33 V20" stroke="${D}" stroke-width="2.8" stroke-linecap="round"/><path d="M32 33 L42 38" stroke="${D}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="32" cy="33" r="2.4" fill="${R}"/>${text(32, 47, 6, M, 'UTC+1')}`,
    questions: [
      Q('Quanti sono i fusi orari principali della Terra?', '24', '12', '36'),
      Q('Se a Roma è mezzogiorno, a Londra (in inverno) sono…', 'Le 11', 'Le 13', 'Le 12'),
    ],
  },
  {
    name: 'Vulcano', label: 'Vulcano',
    art: `<circle cx="30" cy="10" r="6" fill="${G}"/><circle cx="38" cy="7" r="5" fill="${L}"/><circle cx="24" cy="6" r="4" fill="${L}"/>
      <path d="M4 58 L24 20 H40 L60 58 Z" fill="${BROWN}"/>
      <path d="M24 20 H40 L37 27 L34 24 L32 34 L29 25 L26 30 Z" fill="${ORANGE}"/><path d="M26 20 H38 L35 24 L32 22 L29 24 Z" fill="${R}"/>`,
    questions: [
      Q('Come si chiama la roccia fusa quando esce da un vulcano?', 'Lava', 'Magma', 'Granito'),
      Q('In quale regione si trova il Vesuvio?', 'Campania', 'Sicilia', 'Lazio'),
    ],
  },
  {
    name: 'Montagna', label: 'Montagna',
    art: `<path d="M2 56 L24 14 L46 56 Z" fill="${ROCK}"/><path d="M24 14 L31 27 L27 25 L24 29 L21 25 L17 27 Z" fill="${SNOW}"/>
      <path d="M22 56 L42 22 L62 56 Z" fill="${M}"/><path d="M42 22 L48 32 L45 31 L42 34 L39 31 L36 32 Z" fill="${SNOW}"/>
      <path d="M2 56 C14 48 24 52 32 50 S52 48 62 56 Z" fill="${LEAF}"/>`,
    questions: [
      Q('Qual è la montagna più alta del mondo?', 'Everest', 'Monte Bianco', 'Kilimangiaro'),
      Q('Quale catena montuosa attraversa l\'Italia da nord a sud?', 'Appennini', 'Alpi', 'Pirenei'),
    ],
  },
  {
    name: 'Fiume', label: 'Fiume',
    art: `<rect x="4" y="4" width="56" height="56" rx="8" fill="${LEAF}"/>
      <path d="M28 4 C20 16 40 22 30 34 S22 50 34 60" stroke="${SEA}" stroke-width="9" fill="none"/>
      ${tree(13, 18, 0.8, DLEAF)}${tree(48, 40, 0.9, DLEAF)}${tree(50, 14, 0.7, DLEAF)}`,
    questions: [
      Q('Qual è il fiume più lungo d\'Italia?', 'Po', 'Tevere', 'Adige'),
      Q('Come si chiama il punto in cui nasce un fiume?', 'Sorgente', 'Foce', 'Affluente'),
    ],
  },
  {
    name: 'Delta', label: 'Delta',
    art: `<rect x="4" y="4" width="56" height="56" rx="8" fill="${SEA}"/><path d="M4 12 Q4 4 12 4 H52 Q60 4 60 12 V30 C48 44 16 44 4 30 Z" fill="${SAND}"/>
      <path d="M32 4 V22 M32 22 L18 40 M32 22 L32 42 M32 22 L46 40 M25 31 L12 34 M39 31 L52 34" stroke="${SEA}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    questions: [
      Q('Cos\'è un delta?', 'Una foce divisa in più rami che avanza verso il mare', 'Una foce a forma di imbuto', 'Un lago di montagna'),
      Q('Quale fiume forma un grande delta in Egitto?', 'Nilo', 'Danubio', 'Tevere'),
    ],
  },
  {
    name: 'Lago', label: 'Lago',
    art: `<path d="M2 40 L18 14 L32 34 L44 18 L62 40 Z" fill="${M}"/><path d="M18 14 L23 22 L18 20 L14 22 Z M44 18 L49 25 L44 23 L40 25 Z" fill="${SNOW}"/>
      <rect x="2" y="36" width="60" height="24" rx="6" fill="${LEAF}"/><ellipse cx="32" cy="48" rx="24" ry="8" fill="${SEA}"/>`,
    questions: [
      Q('Qual è il lago più grande d\'Italia?', 'Lago di Garda', 'Lago Maggiore', 'Lago Trasimeno'),
      Q('I grandi laghi del Nord Italia hanno origine soprattutto…', 'Glaciale', 'Vulcanica', 'Artificiale'),
    ],
  },
  {
    name: 'Isola', label: 'Isola',
    art: `<rect x="2" y="30" width="60" height="30" rx="6" fill="${SEA}"/><ellipse cx="32" cy="46" rx="22" ry="8" fill="${SAND}"/>
      <path d="M33 44 C34 34 30 26 32 18" stroke="${BROWN}" stroke-width="3" fill="none"/>
      <path d="M32 18 C24 12 16 16 14 22 C22 18 28 20 32 18 C36 10 46 10 50 16 C42 15 36 16 32 18 C40 20 46 26 46 30 C40 24 34 21 32 18 C26 22 22 28 22 32 C24 24 30 20 32 18 Z" fill="${LEAF}"/>`,
    questions: [
      Q('Qual è l\'isola più grande del Mediterraneo?', 'Sicilia', 'Sardegna', 'Cipro'),
      Q('Come si chiama un gruppo di isole vicine?', 'Arcipelago', 'Penisola', 'Istmo'),
    ],
  },
  {
    name: 'Penisola', label: 'Penisola',
    art: `<rect x="2" y="2" width="60" height="60" rx="8" fill="${SEA}"/>
      <path d="M2 10 Q2 2 10 2 H54 Q62 2 62 10 V16 H42 C40 26 44 34 38 44 C34 52 26 56 24 50 C22 42 28 34 24 26 C22 20 14 18 2 18 Z" fill="${LEAF}"/>`,
    questions: [
      Q('Cos\'è una penisola?', 'Una terra circondata dal mare su tre lati', 'Una terra circondata dal mare su tutti i lati', 'Un tratto di mare tra due terre'),
      Q('Quale Stato occupa gran parte della Penisola Iberica?', 'Spagna', 'Grecia', 'Danimarca'),
    ],
  },
  {
    name: 'Deserto', label: 'Deserto',
    art: `${sun(46, 16, 7)}<path d="M2 42 C14 30 26 32 36 42 C44 34 54 32 62 38 V60 H2 Z" fill="${SAND}"/>
      <path d="M2 52 C16 42 30 44 40 52 C48 46 56 46 62 50 V60 H2 Z" fill="#d9a85a"/>`,
    questions: [
      Q('Qual è il deserto caldo più grande del mondo?', 'Sahara', 'Gobi', 'Atacama'),
      Q('Come si chiama un luogo con acqua e piante in mezzo al deserto?', 'Oasi', 'Steppa', 'Savana'),
    ],
  },
  {
    name: 'Ghiacciaio', label: 'Ghiac­ciaio',
    art: `<path d="M2 50 L22 10 L36 30 L44 18 L62 50 Z" fill="${M}"/>
      <path d="M22 10 L36 30 L44 18 L52 32 C44 34 40 44 34 56 L26 56 C26 44 20 36 12 30 Z" fill="${SNOW}"/>
      <path d="M26 56 C26 46 22 40 16 34 M34 56 C36 46 40 40 48 34" stroke="#b9d7f2" stroke-width="2" fill="none"/>
      <rect x="2" y="54" width="60" height="6" rx="3" fill="${SEA}"/>`,
    questions: [
      Q('Cosa sta succedendo a molti ghiacciai delle Alpi?', 'Si ritirano a causa del riscaldamento globale', 'Crescono molto in fretta', 'Si spostano verso sud'),
      Q('Dove si trova la maggior parte del ghiaccio della Terra?', 'In Antartide', 'Sulle Alpi', 'In Islanda'),
    ],
  },
  {
    name: 'Foresta pluviale', label: 'Foresta pluviale',
    art: `<rect x="4" y="30" width="56" height="28" rx="4" fill="${DLEAF}"/>
      ${tree(14, 30, 1.6, DLEAF)}${tree(50, 28, 1.7, DLEAF)}${tree(32, 22, 2, LEAF)}${tree(20, 44, 1.2, LEAF)}${tree(44, 46, 1.2, LEAF)}
      ${times(5, (i) => `<rect x="${10 + i * 11}" y="${4 + (i % 2) * 4}" width="2" height="6" rx="1" fill="${SEA}"/>`)}`,
    questions: [
      Q('In quale fascia climatica si trova la foresta pluviale?', 'Equatoriale', 'Polare', 'Mediterranea'),
      Q('Qual è la foresta pluviale più estesa del mondo?', 'Amazzonia', 'Foresta Nera', 'Taiga siberiana'),
    ],
  },
  {
    name: 'Savana', label: 'Savana',
    art: `${sun(50, 14, 7, ORANGE)}<rect x="2" y="40" width="60" height="20" rx="5" fill="${SAND}"/>
      <rect x="22" y="22" width="4" height="22" fill="${BROWN}"/><path d="M24 30 L16 24 M24 28 L32 22" stroke="${BROWN}" stroke-width="2.5"/>
      <ellipse cx="24" cy="20" rx="18" ry="5" fill="${LEAF}"/>
      ${times(6, (i) => `<path d="M${8 + i * 9} 52 l2 -7 l2 7" stroke="#c99a3c" stroke-width="1.5" fill="none"/>`)}`,
    questions: [
      Q('La savana è tipica del clima…', 'Tropicale, con una stagione secca e una piovosa', 'Polare', 'Oceanico'),
      Q('In quale continente la savana è più estesa?', 'Africa', 'Europa', 'Antartide'),
    ],
  },
  {
    name: 'Taiga', label: 'Taiga',
    art: `<rect x="2" y="48" width="60" height="12" rx="4" fill="${SNOW}"/>${pine(14, 14, 1.5)}${pine(34, 6, 2)}${pine(52, 18, 1.4)}`,
    questions: [
      Q('Quali alberi sono tipici della taiga?', 'Conifere come abeti e pini', 'Palme', 'Baobab'),
      Q('Dove si trova la taiga?', 'Nelle regioni fredde dell\'emisfero nord, come Russia e Canada', 'All\'Equatore', 'Nel Mediterraneo'),
    ],
  },
  {
    name: 'Ulivo', label: 'Ulivo',
    art: `<path d="M30 58 C28 48 34 42 30 34 M30 40 C36 36 40 32 42 26" stroke="${BROWN}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="24" cy="24" rx="16" ry="12" fill="#7d9b5a"/><ellipse cx="42" cy="20" rx="14" ry="11" fill="#8fae6a"/>
      ${[[18, 24], [28, 30], [40, 18], [46, 26], [24, 16]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.2" ry="2.8" fill="${K}"/>`).join('')}`,
    questions: [
      Q('Com\'è l\'estate nel clima mediterraneo?', 'Calda e secca', 'Fredda e piovosa', 'Sempre nevosa'),
      Q('Quale coltivazione è tipica del clima mediterraneo?', 'Olivo', 'Caffè', 'Cacao'),
    ],
  },
  {
    name: 'Termometro', label: 'Termo­metro',
    art: `<rect x="25" y="4" width="14" height="44" rx="7" fill="${W}" stroke="${G}" stroke-width="2"/><circle cx="32" cy="50" r="10" fill="${R}"/>
      <rect x="29.5" y="18" width="5" height="32" rx="2.5" fill="${R}"/>
      ${times(6, (i) => `<rect x="41" y="${10 + i * 6}" width="${i % 2 ? 4 : 7}" height="1.6" fill="${M}"/>`)}`,
    questions: [
      Q('Per descrivere il clima di un luogo si usano dati raccolti per almeno…', '30 anni', 'Una settimana', 'Un mese'),
      Q('Che differenza c\'è tra tempo atmosferico e clima?', 'Il tempo è la situazione del momento, il clima la media di molti anni', 'Sono la stessa cosa', 'Il clima riguarda solo la temperatura'),
    ],
  },
  {
    name: 'Precipitazioni', label: 'Pioggia',
    art: `<circle cx="22" cy="24" r="11" fill="${G}"/><circle cx="36" cy="19" r="14" fill="${L}"/><circle cx="47" cy="27" r="9" fill="${G}"/><rect x="14" y="24" width="40" height="12" rx="6" fill="${L}"/>
      ${[[18, 44], [28, 48], [38, 44], [48, 48], [23, 56], [43, 56]].map(([x, y]) => `<path d="M${x} ${y - 5} C${x + 3} ${y - 1} ${x + 3} ${y + 2} ${x} ${y + 2} C${x - 3} ${y + 2} ${x - 3} ${y - 1} ${x} ${y - 5} Z" fill="${SEA}"/>`).join('')}`,
    questions: [
      Q('Con quale strumento si misura la pioggia caduta?', 'Pluviometro', 'Barometro', 'Anemometro'),
      Q('In che unità si misura la pioggia caduta?', 'Millimetri (mm)', 'Gradi (°C)', 'Ettopascal (hPa)'),
    ],
  },
  {
    name: 'Terremoto', label: 'Terre­moto',
    art: `<rect x="4" y="6" width="56" height="30" rx="3" fill="${PAPER}" stroke="${G}" stroke-width="1.5"/>
      <path d="M6 21 H18 L21 14 L24 30 L27 9 L31 33 L34 15 L37 26 L40 19 L43 23 H58" stroke="${R}" stroke-width="2" fill="none" stroke-linejoin="round"/>
      <path d="M2 44 H62 V60 H2 Z" fill="${BROWN}"/><path d="M30 44 L34 50 L28 54 L33 60 H37 L32 54 L38 50 L34 44 Z" fill="${K}"/>`,
    questions: [
      Q('Quale scala misura la magnitudo (l\'energia) di un terremoto?', 'Richter', 'Mercalli', 'Beaufort'),
      Q('Come si chiama il punto in superficie sopra l\'ipocentro?', 'Epicentro', 'Cratere', 'Faglia'),
    ],
  },
  {
    name: 'Tsunami', label: 'Tsunami',
    art: `<path d="M2 60 V40 C6 24 20 8 38 8 C52 8 60 18 56 28 C52 20 42 18 36 24 C32 28 34 36 42 36 C36 42 28 40 26 34 C22 44 12 50 2 60 Z" fill="${SEA}"/>
      <path d="M38 8 C52 8 60 18 56 28 C52 20 42 18 36 24" stroke="${SNOW}" stroke-width="3" fill="none"/>
      <rect x="2" y="52" width="60" height="8" fill="${SEA}"/>`,
    questions: [
      Q('Cosa provoca di solito uno tsunami?', 'Un terremoto sottomarino', 'Un vento molto forte', 'La luna piena'),
      Q('Come si chiama lo tsunami in italiano?', 'Maremoto', 'Uragano', 'Mareggiata'),
    ],
  },
  {
    name: 'Città', label: 'Città',
    art: `${[[4, 30, 12, 30], [16, 16, 12, 44], [28, 24, 10, 36], [38, 8, 12, 52], [50, 26, 10, 34]].map(([x, y, w, h], k) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${[M, D, G, B, M][k]}"/>${times(Math.floor(h / 7), (r) => `<rect x="${x + 2.5}" y="${y + 3 + r * 7}" width="${w - 5}" height="3" fill="${Y}"/>`)}`).join('')}
      <rect x="2" y="58" width="60" height="3" fill="${K}"/>`,
    questions: [
      Q('Come si chiama una città con più di 10 milioni di abitanti?', 'Megacittà', 'Borgo', 'Frazione'),
      Q('Dove vive oggi la maggior parte della popolazione mondiale?', 'In città', 'In campagna', 'In montagna'),
    ],
  },
  {
    name: 'Piramide delle età', label: 'Piramide età',
    art: `${times(7, (i) => { const w = 26 - i * 3.3 + (i === 0 ? -6 : 0); const y = 52 - i * 7; return `<rect x="${32 - w}" y="${y}" width="${w}" height="6" fill="${B}"/><rect x="32" y="${y}" width="${w + (i > 4 ? 1.5 : 0)}" height="6" fill="${PINK}"/>`; })}
      <rect x="31.5" y="8" width="1" height="50" fill="${D}"/>`,
    questions: [
      Q('Cosa mostra la piramide delle età?', 'La popolazione divisa per età e sesso', 'L\'altezza degli edifici', 'La crescita delle città'),
      Q('Perché in Italia la piramide delle età ha la base stretta?', 'Nascono pochi bambini', 'Ci sono pochi anziani', 'Gli abitanti sono pochissimi'),
    ],
  },
  {
    name: 'Migrazioni', label: 'Migra­zioni',
    art: `<path d="M10 22 C20 6 44 6 54 22" stroke="${ORANGE}" stroke-width="3.5" fill="none" stroke-dasharray="5 3"/><path d="M50 14 L56 24 L45 24 Z" fill="${ORANGE}"/>
      <rect x="24" y="26" width="16" height="6" rx="3" fill="none" stroke="${BROWN}" stroke-width="3"/>
      <rect x="12" y="30" width="40" height="28" rx="4" fill="${BROWN}"/><rect x="12" y="40" width="40" height="3" fill="#6b4421"/>
      <rect x="20" y="30" width="3" height="28" fill="#6b4421"/><rect x="41" y="30" width="3" height="28" fill="#6b4421"/>`,
    questions: [
      Q('Chi lascia il proprio Paese per andare a vivere altrove, per il Paese che lascia è…', 'Un emigrante', 'Un immigrato', 'Un turista'),
      Q('Chi fugge da guerre o persecuzioni e chiede protezione è…', 'Un rifugiato (richiedente asilo)', 'Un pendolare', 'Un turista'),
    ],
  },
  {
    name: 'Agricoltura', label: 'Agricol­tura',
    art: `${times(5, (i) => { const x = 12 + i * 10; return `<path d="M${x} 60 C${x} 44 ${x + 2} 30 ${x + 1} 20" stroke="#c99a3c" stroke-width="2" fill="none"/>${times(5, (k) => `<ellipse cx="${x + 1 + (k % 2 ? 2.5 : -2.5)}" cy="${12 + k * 4}" rx="2" ry="3.4" fill="${Y}" transform="rotate(${k % 2 ? 25 : -25} ${x + 1 + (k % 2 ? 2.5 : -2.5)} ${12 + k * 4})"/>`)}`; })}`,
    questions: [
      Q('A quale settore economico appartiene l\'agricoltura?', 'Primario', 'Secondario', 'Terziario'),
      Q('Quale cereale è alla base dell\'alimentazione in gran parte dell\'Asia?', 'Riso', 'Orzo', 'Avena'),
    ],
  },
  {
    name: 'Industria', label: 'Industria',
    art: `<circle cx="46" cy="10" r="5" fill="${L}"/><circle cx="52" cy="6" r="4" fill="${L}"/>
      <rect x="42" y="12" width="8" height="30" fill="${R}"/><rect x="42" y="18" width="8" height="3" fill="${W}"/>
      <path d="M4 58 V30 L18 38 V30 L32 38 V30 L46 38 V30 H60 V58 Z" fill="${M}"/>
      ${times(4, (i) => `<rect x="${9 + i * 12}" y="44" width="7" height="6" fill="${Y}"/>`)}`,
    questions: [
      Q('A quale settore economico appartiene l\'industria?', 'Secondario', 'Primario', 'Terziario'),
      Q('In quale Paese iniziò la Rivoluzione industriale nel Settecento?', 'Inghilterra', 'Italia', 'Giappone'),
    ],
  },
  {
    name: 'Turismo', label: 'Turismo',
    art: `${sun(50, 12, 6)}<rect x="2" y="46" width="60" height="14" rx="4" fill="${SAND}"/><path d="M2 44 C14 40 24 46 34 42 S54 40 62 44 V48 H2 Z" fill="${SEA}"/>
      <rect x="25" y="24" width="2.5" height="30" fill="${M}" transform="rotate(10 26 24)"/>
      <path d="M8 26 C12 12 40 8 46 22 C40 18 34 20 30 24 C26 18 16 18 8 26 Z" fill="${R}"/><path d="M30 24 C26 18 22 14 27 12" stroke="${W}" stroke-width="2" fill="none"/>`,
    questions: [
      Q('A quale settore economico appartiene il turismo?', 'Terziario', 'Primario', 'Secondario'),
      Q('Cosa cerca di fare il turismo sostenibile?', 'Rispettare l\'ambiente e le comunità locali', 'Portare più turisti possibile', 'Costruire grandi alberghi ovunque'),
    ],
  },
  {
    name: 'Nave portacontainer', label: 'Nave contai­ner',
    art: `<rect x="44" y="14" width="10" height="16" fill="${W}"/><rect x="46" y="17" width="6" height="3" fill="${B}"/>
      ${[[8, 22, R], [18, 22, B], [28, 22, Y], [8, 14, LEAF], [18, 14, ORANGE], [28, 14, B], [34, 22, LEAF]].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="9" height="7" fill="${c}"/>`).join('')}
      <path d="M2 30 H62 L56 44 H8 Z" fill="${D}"/><rect x="2" y="30" width="60" height="3" fill="${R}"/>
      <path d="M2 50 C10 46 16 54 24 50 S38 46 46 50 S56 54 62 50 V60 H2 Z" fill="${SEA}"/>`,
    questions: [
      Q('Cosa hanno reso più facile i container?', 'Il commercio internazionale delle merci', 'La pesca', 'L\'agricoltura'),
      Q('Cosa si intende per globalizzazione?', 'La crescente integrazione tra le economie e le culture del mondo', 'La costruzione di mappamondi', 'L\'aumento delle temperature'),
    ],
  },
  {
    name: 'Pala eolica', label: 'Pala eolica',
    art: `<path d="M30 24 L34 24 L36 60 H28 Z" fill="${L}"/><rect x="22" y="58" width="20" height="3" fill="${LEAF}"/>
      ${times(3, (i) => `<path d="M32 22 C30 14 31 6 32 2 C34 8 35 16 32 22 Z" fill="${W}" stroke="${G}" stroke-width="1" transform="rotate(${i * 120 + 15} 32 22)"/>`)}
      <circle cx="32" cy="22" r="3.2" fill="${G}"/>`,
    questions: [
      Q('Quale energia sfrutta una pala eolica?', 'Il vento', 'Il sole', 'Il calore della Terra'),
      Q('L\'energia eolica è una fonte…', 'Rinnovabile', 'Fossile', 'Nucleare'),
    ],
  },
  {
    name: 'Pannelli solari', label: 'Pannelli solari',
    art: `${sun(50, 12, 7)}<path d="M4 50 L14 24 H46 L38 50 Z" fill="${B}"/>
      ${times(3, (i) => `<path d="M${14 - i * 3.3 + 0} ${24 + i * 8.7} H${46 - i * 2.7}" stroke="${SKY}" stroke-width="1"/>`)}
      ${times(3, (i) => `<path d="M${22 + i * 8} 24 L${15 + i * 8} 50" stroke="${SKY}" stroke-width="1"/>`)}
      <rect x="20" y="50" width="4" height="10" fill="${M}"/><rect x="32" y="50" width="4" height="10" fill="${M}"/>`,
    questions: [
      Q('Come si chiama l\'energia del sole trasformata in elettricità dai pannelli?', 'Fotovoltaica', 'Geotermica', 'Idroelettrica'),
      Q('Quale di queste è una fonte non rinnovabile?', 'Petrolio', 'Sole', 'Vento'),
    ],
  },
  {
    name: 'Diga', label: 'Diga',
    art: `<path d="M2 14 H30 V56 H2 Z" fill="${SEA}"/><path d="M26 10 H40 L48 58 H26 Z" fill="${L}"/>
      ${times(4, (i) => `<rect x="${28 + i * 0.2}" y="${16 + i * 10}" width="${13 + i * 1.6}" height="1.4" fill="${G}"/>`)}
      <path d="M44 40 C50 44 54 48 62 48 V60 H46 Z" fill="${SEA}"/><rect x="40" y="36" width="5" height="5" fill="${M}"/>`,
    questions: [
      Q('Che energia si produce con l\'acqua di una diga?', 'Idroelettrica', 'Eolica', 'Solare'),
      Q('Come si chiama il lago creato da una diga?', 'Bacino artificiale', 'Laguna', 'Estuario'),
    ],
  },
  {
    name: 'Piattaforma petrolifera', label: 'Petrolio',
    art: `<path d="M38 6 C42 10 40 14 38 16 C36 13 34 10 38 6 Z" fill="${ORANGE}"/>
      <path d="M22 30 L28 8 H32 L38 30" stroke="${R}" stroke-width="2.5" fill="none"/><path d="M24 22 H36 M26 15 H34" stroke="${R}" stroke-width="1.8"/>
      <rect x="36" y="16" width="3" height="14" fill="${M}"/>
      <rect x="10" y="30" width="44" height="7" fill="${D}"/><path d="M16 37 V58 M28 37 V58 M36 37 V58 M48 37 V58" stroke="${Y}" stroke-width="3"/>
      <path d="M2 46 C10 42 16 50 24 46 S38 42 46 46 S56 50 62 46 V60 H2 Z" fill="${SEA}" opacity=".9"/>`,
    questions: [
      Q('Petrolio, carbone e gas naturale sono combustibili…', 'Fossili', 'Rinnovabili', 'Nucleari'),
      Q('Bruciando i combustibili fossili si libera soprattutto…', 'Anidride carbonica (CO₂)', 'Ossigeno', 'Vapore di ghiaccio'),
    ],
  },
  {
    name: 'Unione Europea', label: 'Unione Europea',
    art: `<rect x="3" y="12" width="58" height="40" rx="3" fill="#2a4bb5"/>
      ${times(12, (i) => { const a = (i * 30 * Math.PI) / 180; return `<polygon points="${star(32 + 13 * Math.sin(a), 32 - 13 * Math.cos(a), 3, 1.25)}" fill="${Y}"/>`; })}`,
    questions: [
      Q('Quanti Stati fanno parte dell\'Unione Europea dal 2020?', '27', '28', '15'),
      Q('Qual è la moneta comune di molti Paesi dell\'Unione Europea?', 'L\'euro', 'La sterlina', 'Il franco svizzero'),
    ],
  },
  {
    name: 'Satellite', label: 'Satellite',
    art: `<rect x="2" y="22" width="18" height="14" fill="${B}" transform="rotate(-30 32 32)"/><rect x="44" y="22" width="18" height="14" fill="${B}" transform="rotate(-30 32 32)"/>
      <path d="M20 29 H44" stroke="${G}" stroke-width="2" transform="rotate(-30 32 32)"/>
      <rect x="25" y="23" width="14" height="18" rx="2" fill="${Y}" transform="rotate(-30 32 32)"/>
      <path d="M38 48 A10 10 0 0 0 48 58 M38 42 A16 16 0 0 0 54 58" stroke="${R}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    questions: [
      Q('A cosa serve il sistema GPS?', 'A conoscere la propria posizione sulla Terra', 'A misurare la temperatura', 'A prevedere i terremoti'),
      Q('A cosa servono anche le immagini della Terra riprese dai satelliti?', 'A studiare il territorio, il clima e l\'ambiente', 'A misurare l\'età delle persone', 'A sostituire le bussole'),
    ],
  },
];

export default {
  id: 'geografia',
  name: 'Geografia',
  emoji: '🌍',
  description: 'Paesaggi, clima, popolazione ed energia, con domande da biennio ITES',
  images: 'assets/themes/geografia',
  items,
};
