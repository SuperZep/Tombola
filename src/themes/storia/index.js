// Tema "Storia": dalla Preistoria alla caduta del Muro di Berlino, in ordine
// cronologico (antichità, Medioevo, età moderna, Ottocento e Novecento, con
// attenzione alla storia d'Italia).
// Disegni originali in SVG.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C, times, text, star, rows, sun } from '../draw.js?v=32';

const { K, D, M, G, L, W, Y, P, R, B, SKY, LEAF, BROWN, ORANGE, PAPER, SAND, ROCK, SEA } = C;
const Q = (q, ...options) => ({ q, options, answer: 0 });
const GOLD = '#e0b040';
const STONE = '#cbb894';
const flag = (x, y, w = 18, h = 12) => `<rect x="${x}" y="${y}" width="${w / 3}" height="${h}" fill="${P}"/><rect x="${x + w / 3}" y="${y}" width="${w / 3}" height="${h}" fill="${W}"/><rect x="${x + (2 * w) / 3}" y="${y}" width="${w / 3}" height="${h}" fill="${R}"/>`;
// tempio greco con colonne e timpano
const temple = (cols = 5, roof = STONE, body = '#efe6d2') => `<path d="M6 22 L32 8 L58 22 Z" fill="${roof}"/><rect x="8" y="22" width="48" height="5" fill="${GOLD}"/>
  ${times(cols, (i) => `<rect x="${12 + i * (40 / (cols - 1)) - 2.5}" y="27" width="5" height="23" fill="${body}"/>`)}<rect x="6" y="50" width="52" height="4" fill="${roof}"/><rect x="3" y="54" width="58" height="4" fill="${ROCK}"/>`;
// cartello con una data grande
const dateCard = (top, big, color = R) => `<rect x="8" y="8" width="48" height="48" rx="5" fill="${W}" stroke="${G}" stroke-width="1.4"/><rect x="8" y="8" width="48" height="13" rx="5" fill="${color}"/><rect x="8" y="16" width="48" height="5" fill="${color}"/>
  ${text(32, 18, 7, W, top)}${text(32, 46, big.length > 4 ? 15 : 19, D, big)}`;
// alloro: due rami di foglie
const laurel = (cx = 32, cy = 34, r = 20, c = LEAF) => times(2, (s) => times(7, (i) => {
  const deg = s ? 80 - i * 22 : 100 + i * 22; const a = (deg * Math.PI) / 180;
  const x = cx + r * Math.cos(a); const y = cy + r * Math.sin(a);
  return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="5" ry="2.4" fill="${c}" transform="rotate(${(deg + 90 + (s ? -25 : 25)).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
}));

const items = [
  {
    name: 'Preistoria', label: 'Prei\u00ADsto\u00ADria',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${SAND}"/><path d="M8 50 Q20 40 30 48 T56 46 V58 H8 Z" fill="${ROCK}"/>
      <path d="M14 18 Q22 12 30 18 Q34 22 30 26 Q22 30 16 26 L12 30 L13 22 Z" fill="${BROWN}"/><path d="M17 26 V33 M27 26 V33" stroke="${BROWN}" stroke-width="2.2"/>
      <path d="M40 46 L44 30 L48 40 L52 28 L54 46 Z" fill="${ORANGE}"/><path d="M44 46 L47 36 L50 46 Z" fill="${Y}"/><rect x="38" y="45" width="18" height="3" rx="1.5" fill="${BROWN}"/>
      <path d="M36 14 L42 10 L46 18 L40 22 Z" fill="${M}"/>`,
    questions: [
      Q('Con quale invenzione, per convenzione, finisce la Preistoria e comincia la Storia?', 'La scrittura', 'La ruota', 'Il fuoco'),
      Q('In quale periodo l\'uomo diventa agricoltore e allevatore?', 'Nel Neolitico', 'Nel Paleolitico', 'Nell\'età del ferro'),
    ],
  },
  {
    name: 'Piramidi', label: 'Piramidi',
    art: `${sun(48, 14, 6)}<path d="M2 56 L22 20 L42 56 Z" fill="${SAND}"/><path d="M22 20 L42 56 H30 Z" fill="#c9a15a"/>
      <path d="M34 56 L48 32 L62 56 Z" fill="${SAND}"/><path d="M48 32 L62 56 H54 Z" fill="#c9a15a"/><rect x="0" y="55" width="64" height="5" fill="#d8b46a"/>`,
    questions: [
      Q('Lungo quale fiume nacque la civiltà egizia?', 'Il Nilo', 'Il Tigri', 'Il Gange'),
      Q('Come si chiamava il re dell\'antico Egitto?', 'Faraone', 'Console', 'Zar'),
    ],
  },
  {
    name: 'Codice di Hammurabi', label: 'Ham\u00ADmu\u00ADrabi',
    art: `<path d="M16 58 V16 C16 2 48 2 48 16 V58 Z" fill="${M}"/><path d="M20 22 C20 10 44 10 44 22 Z" fill="${G}"/><circle cx="32" cy="15" r="3" fill="${Y}"/>
      ${times(6, (r) => times(5, (c) => `<path d="M${21 + c * 5} ${28 + r * 5} l2 0 l-1 3 Z" fill="${L}"/>`))}`,
    questions: [
      Q('Il Codice di Hammurabi è una delle più antiche raccolte di…', 'Leggi scritte', 'Poesie d\'amore', 'Mappe delle stelle'),
      Q('In quale regione "tra i due fiumi", il Tigri e l\'Eufrate, regnò Hammurabi?', 'Mesopotamia', 'Egitto', 'Grecia'),
    ],
  },
  {
    name: 'Atene', label: 'Atene',
    art: `${temple(6)}`,
    questions: [
      Q('In quale città greca nacque la democrazia?', 'Atene', 'Sparta', 'Troia'),
      Q('Come si chiama la parte alta e fortificata di Atene dove sorge il Partenone?', 'Acropoli', 'Agorà', 'Foro'),
    ],
  },
  {
    name: 'Sparta', label: 'Sparta',
    art: `<path d="M10 22 C10 -2 54 -2 54 22 C54 12 10 12 10 22 Z" fill="${R}"/><path d="M14 22 C14 10 50 10 50 22 V50 C50 56 44 58 40 58 V40 L36 36 H28 L24 40 V58 C20 58 14 56 14 50 Z" fill="${GOLD}"/>
      <path d="M18 30 H46 V34 H36 L34 36 V56 H30 V36 L28 34 H18 Z" fill="${K}"/><rect x="30.5" y="33" width="3" height="22" fill="${GOLD}"/>`,
    questions: [
      Q('Per che cosa era famosa la società di Sparta?', 'Per la durissima educazione militare dei cittadini', 'Per il commercio sul mare', 'Per le scuole di filosofia'),
      Q('Alle Termopili (480 a.C.) il re spartano Leonida combatté contro…', 'I Persiani', 'I Romani', 'Gli Egizi'),
    ],
  },
  {
    name: 'Alessandro Magno', label: 'Ales\u00ADsandro',
    art: `<rect x="4" y="8" width="56" height="48" rx="4" fill="${SKY}"/><path d="M4 30 Q12 22 20 26 Q26 20 34 24 Q44 18 52 24 L60 22 V56 H4 Z" fill="${SAND}"/>
      <path d="M10 44 Q26 30 42 36 T56 28" stroke="${R}" stroke-width="2.6" fill="none" stroke-dasharray="4 3"/><path d="M50 22 L58 27 L50 32 Z" fill="${R}"/>
      <circle cx="10" cy="44" r="3.4" fill="${D}"/><polygon points="${star(32, 16, 6, 2.6, 8)}" fill="${GOLD}"/>`,
    questions: [
      Q('Chi fu il maestro di Alessandro Magno?', 'Aristotele', 'Socrate', 'Omero'),
      Q('Quale grande impero conquistò Alessandro Magno?', 'L\'impero persiano', 'L\'impero romano', 'L\'impero cinese'),
    ],
  },
  {
    name: 'Fondazione di Roma', label: 'Roma',
    art: `<rect x="30" y="4" width="4" height="56" fill="${BROWN}"/><path d="M32 6 L22 14 H42 Z" fill="${GOLD}"/><path d="M20 12 Q32 20 44 12 L40 18 Q32 22 24 18 Z" fill="${GOLD}"/>
      <rect x="14" y="22" width="36" height="26" rx="2" fill="${R}" stroke="${GOLD}" stroke-width="2"/>${text(32, 40, 11, GOLD, 'SPQR')}<path d="M14 48 L20 54 L26 48 L32 54 L38 48 L44 54 L50 48" stroke="${GOLD}" stroke-width="2" fill="none"/>`,
    questions: [
      Q('Secondo la tradizione, in che anno fu fondata Roma?', 'Nel 753 a.C.', 'Nel 476 d.C.', 'Nel 1000 a.C.'),
      Q('Chi fu, secondo la leggenda, il primo re di Roma?', 'Romolo', 'Remo', 'Giulio Cesare'),
    ],
  },
  {
    name: 'Giulio Cesare', label: 'Cesare',
    art: `${laurel(32, 32, 22)}${text(32, 26, 8, D, 'VENI')}${text(32, 36, 8, D, 'VIDI')}${text(32, 46, 8, D, 'VICI')}<path d="M26 56 L32 50 L38 56 L32 60 Z" fill="${R}"/>`,
    questions: [
      Q('Quando fu ucciso Giulio Cesare?', 'Alle idi di marzo del 44 a.C.', 'Il 25 dicembre dell\'anno 1', 'Il 1° gennaio del 27 a.C.'),
      Q('Quale fiume attraversò Cesare con l\'esercito dicendo "Il dado è tratto"?', 'Il Rubicone', 'Il Tevere', 'Il Po'),
    ],
  },
  {
    name: 'Augusto', label: 'Augusto',
    art: `<circle cx="32" cy="32" r="27" fill="${GOLD}"/><circle cx="32" cy="32" r="22" fill="none" stroke="#b88c2c" stroke-width="1.6"/>
      <path d="M24 46 C20 38 22 24 32 20 C40 18 44 24 42 30 L44 34 L41 35 L42 40 C42 44 38 46 34 44 L32 48 Z" fill="#b88c2c"/><path d="M24 22 Q32 14 42 22" stroke="${LEAF}" stroke-width="3" fill="none" stroke-dasharray="3 1.5"/>${text(32, 55, 5.5, '#8a6a1c', 'AVGVSTVS')}`,
    questions: [
      Q('Quale titolo ricevette Ottaviano nel 27 a.C., diventando il primo imperatore?', 'Augusto', 'Dittatore a vita', 'Faraone'),
      Q('Come si chiama il lungo periodo di pace nell\'Impero iniziato con Augusto?', 'Pax romana', 'Guerra dei cent\'anni', 'Età del ferro'),
    ],
  },
  {
    name: 'Colosseo', label: 'Colosseo',
    art: `<path d="M4 20 Q32 8 60 20 V54 H4 Z" fill="${STONE}"/><path d="M40 13 Q52 14 60 20 V54 H44 Z" fill="#a8946c"/>
      ${times(3, (r) => times(7, (c) => `<path d="M${7 + c * 7.2} ${30 + r * 9} v-4 a2.6 2.6 0 0 1 5.2 0 v4 Z" fill="${r === 0 && c > 4 ? K : '#6e5c3a'}"/>`))}
      <rect x="4" y="20" width="56" height="2" fill="#a8946c"/><rect x="0" y="54" width="64" height="4" fill="${ROCK}"/>`,
    questions: [
      Q('A che cosa serviva il Colosseo?', 'Agli spettacoli dei gladiatori', 'Alle riunioni del Senato', 'Alle corse dei carri'),
      Q('Quale dinastia di imperatori costruì il Colosseo?', 'I Flavi', 'I Severi', 'I Carolingi'),
    ],
  },
  {
    name: 'Caduta dell\'Impero d\'Occidente', label: '476',
    art: `<rect x="10" y="10" width="12" height="40" fill="#efe6d2"/><rect x="8" y="6" width="16" height="5" fill="${STONE}"/>
      <path d="M34 50 V34 L40 30 L44 36 L48 32 V50 Z" fill="#efe6d2"/><rect x="28" y="46" width="30" height="8" rx="1" fill="#efe6d2" transform="rotate(-8 43 50)"/>
      <path d="M38 22 L44 18 L52 22 L48 28 Z" fill="${STONE}"/><rect x="4" y="54" width="56" height="4" fill="${ROCK}"/>${text(16, 34, 7, M, '476')}`,
    questions: [
      Q('Nel 476 chi depose l\'ultimo imperatore d\'Occidente, Romolo Augustolo?', 'Odoacre', 'Attila', 'Carlo Magno'),
      Q('Con la caduta dell\'Impero romano d\'Occidente (476) inizia per convenzione…', 'Il Medioevo', 'L\'età moderna', 'L\'età del bronzo'),
    ],
  },
  {
    name: 'Carlo Magno', label: 'Carlo Magno',
    art: `<path d="M8 50 L8 18 L20 30 L32 10 L44 30 L56 18 L56 50 Z" fill="${GOLD}"/><rect x="6" y="46" width="52" height="10" rx="2" fill="#b88c2c"/>
      <circle cx="32" cy="10" r="3.4" fill="${R}"/><circle cx="8" cy="18" r="3" fill="${B}"/><circle cx="56" cy="18" r="3" fill="${B}"/>
      <circle cx="20" cy="51" r="2.6" fill="${R}"/><circle cx="32" cy="51" r="2.6" fill="${LEAF}"/><circle cx="44" cy="51" r="2.6" fill="${B}"/><path d="M30 34 H34 V26 H30 Z M27 29 H37 V31 H27 Z" fill="${W}"/>`,
    questions: [
      Q('In che anno Carlo Magno fu incoronato imperatore a Roma?', 'Nell\'800', 'Nel 476', 'Nel 1492'),
      Q('Di quale popolo era re Carlo Magno?', 'Dei Franchi', 'Dei Vichinghi', 'Degli Unni'),
    ],
  },
  {
    name: 'Feudalesimo', label: 'Feudo',
    art: `<path d="M0 58 Q20 46 40 52 T64 50 V64 H0 Z" fill="${LEAF}"/><rect x="14" y="20" width="36" height="34" fill="${G}"/>
      ${times(5, (i) => `<rect x="${14 + i * 8}" y="16" width="4" height="5" fill="${G}"/>`)}<rect x="8" y="12" width="12" height="42" fill="${M}"/><rect x="44" y="12" width="12" height="42" fill="${M}"/>
      ${times(3, (i) => `<rect x="${8 + i * 4.5}" y="8" width="3" height="5" fill="${M}"/><rect x="${44 + i * 4.5}" y="8" width="3" height="5" fill="${M}"/>`)}
      <path d="M26 54 V40 a6 6 0 0 1 12 0 V54 Z" fill="${BROWN}"/><rect x="12" y="22" width="4" height="6" fill="${K}"/><rect x="48" y="22" width="4" height="6" fill="${K}"/><path d="M50 8 V0 L58 3 L50 6" fill="${R}"/>`,
    questions: [
      Q('Nel sistema feudale, chi riceveva un feudo dal signore in cambio di fedeltà si chiamava…', 'Vassallo', 'Console', 'Tribuno'),
      Q('I contadini legati per tutta la vita alla terra del signore si chiamavano…', 'Servi della gleba', 'Patrizi', 'Cavalieri'),
    ],
  },
  {
    name: 'Crociate', label: 'Crociate',
    art: `<path d="M10 8 H54 V30 C54 46 42 54 32 60 C22 54 10 46 10 30 Z" fill="${W}" stroke="${G}" stroke-width="1.6"/>
      <rect x="28" y="12" width="8" height="42" fill="${R}"/><rect x="14" y="24" width="36" height="8" fill="${R}"/>`,
    questions: [
      Q('Qual era lo scopo dichiarato della prima crociata (1096)?', 'Conquistare Gerusalemme', 'Scoprire nuove terre a ovest', 'Conquistare Roma'),
      Q('Quale papa bandì la prima crociata?', 'Urbano II', 'Bonifacio VIII', 'Gregorio Magno'),
    ],
  },
  {
    name: 'Magna Charta', label: 'Magna Charta',
    art: `<rect x="10" y="10" width="44" height="44" fill="${PAPER}"/><rect x="6" y="6" width="52" height="8" rx="4" fill="#e3d3ad"/><rect x="6" y="50" width="52" height="8" rx="4" fill="#e3d3ad"/>
      ${text(32, 24, 6, BROWN, 'MAGNA CHARTA', 700)}${rows(16, 29, 32, 4, 4.5, '#b8a27a')}<circle cx="42" cy="48" r="6" fill="${R}"/><path d="M40 52 L37 60 M44 52 L47 60" stroke="${R}" stroke-width="2"/>`,
    questions: [
      Q('In che anno il re inglese Giovanni Senzaterra concesse la Magna Charta?', 'Nel 1215', 'Nel 1492', 'Nel 1789'),
      Q('La Magna Charta limitava per la prima volta il potere…', 'Del re', 'Del papa', 'Dei contadini'),
    ],
  },
  {
    name: 'Peste nera', label: 'Peste',
    art: `<circle cx="32" cy="22" r="16" fill="${K}"/><path d="M28 24 L6 44 L30 32 Z" fill="${D}"/><circle cx="34" cy="18" r="5" fill="${W}"/><circle cx="34" cy="18" r="2.6" fill="${K}"/>
      <path d="M16 36 H48 L54 60 H10 Z" fill="${K}"/><path d="M18 8 H46 L42 2 H22 Z" fill="${D}"/><rect x="12" y="8" width="40" height="3" fill="${D}"/>`,
    questions: [
      Q('In quali anni la peste nera arrivò in Italia e in Europa?', 'Nel 1347-1348', 'Nel 1096-1099', 'Nel 1914-1918'),
      Q('Quale opera di Boccaccio si apre con la peste di Firenze del 1348?', 'Il Decameron', 'La Divina Commedia', 'Il Principe'),
    ],
  },
  {
    name: 'Stampa a caratteri mobili', label: 'Stampa',
    art: `<rect x="8" y="4" width="6" height="52" fill="${BROWN}"/><rect x="50" y="4" width="6" height="52" fill="${BROWN}"/><rect x="8" y="4" width="48" height="6" fill="${BROWN}"/>
      <rect x="30" y="10" width="4" height="14" fill="${M}"/><rect x="18" y="24" width="28" height="6" fill="${G}"/><rect x="14" y="40" width="36" height="6" fill="${BROWN}"/>
      <rect x="18" y="33" width="28" height="7" fill="${PAPER}"/>${rows(20, 35, 24, 2, 2.6, K)}<path d="M34 14 H46" stroke="${M}" stroke-width="2.4"/><rect x="4" y="56" width="56" height="4" fill="${D}"/>`,
    questions: [
      Q('Chi inventò in Europa la stampa a caratteri mobili, verso il 1450?', 'Gutenberg', 'Leonardo da Vinci', 'Galileo Galilei'),
      Q('Qual è il primo grande libro stampato da Gutenberg?', 'La Bibbia', 'L\'Odissea', 'Il Decameron'),
    ],
  },
  {
    name: 'Cristoforo Colombo', label: 'Colombo',
    art: `<path d="M0 50 Q8 46 16 50 T32 50 T48 50 T64 50 V64 H0 Z" fill="${SEA}"/><path d="M8 40 H56 L50 52 H14 Z" fill="${BROWN}"/><path d="M6 36 H18 V42 H8 Z M46 34 H58 L56 42 H46 Z" fill="#6e4520"/>
      <rect x="31" y="6" width="2.4" height="34" fill="${BROWN}"/><rect x="19" y="14" width="2" height="26" fill="${BROWN}"/>
      <path d="M24 10 Q34 16 24 22 H42 Q50 16 42 10 Z" fill="${W}"/><path d="M24 24 Q32 30 24 36 H42 Q48 30 42 24 Z" fill="${W}"/><rect x="30" y="28" width="6" height="6" fill="${R}"/><path d="M12 18 L20 22 L12 30 Z" fill="${W}"/>`,
    questions: [
      Q('In che anno Cristoforo Colombo arrivò in America?', 'Nel 1492', 'Nel 1215', 'Nel 1789'),
      Q('Quale regno finanziò il viaggio di Colombo?', 'La Spagna', 'L\'Inghilterra', 'La Repubblica di Genova'),
    ],
  },
  {
    name: 'Leonardo da Vinci', label: 'Leonardo',
    art: `<rect x="4" y="4" width="56" height="56" fill="#e9dcb8"/><circle cx="32" cy="34" r="22" fill="none" stroke="${BROWN}" stroke-width="1.4"/><rect x="13" y="15" width="38" height="38" fill="none" stroke="${BROWN}" stroke-width="1.4"/>
      <circle cx="32" cy="20" r="4" fill="none" stroke="${BROWN}" stroke-width="1.4"/><path d="M32 24 V40 M12 30 H52 M16 24 L32 30 L48 24 M32 40 L22 52 M32 40 L42 52 M32 40 L16 50 M32 40 L48 50" stroke="${BROWN}" stroke-width="1.4" fill="none"/>`,
    questions: [
      Q('Chi dipinse la Gioconda?', 'Leonardo da Vinci', 'Michelangelo', 'Raffaello'),
      Q('In quale città nacque il Rinascimento, nel Quattrocento?', 'Firenze', 'Parigi', 'Londra'),
    ],
  },
  {
    name: 'Riforma protestante', label: 'Riforma',
    art: `<path d="M8 60 V20 C8 4 56 4 56 20 V60 Z" fill="${BROWN}"/><path d="M14 60 V22 C14 10 50 10 50 22 V60 Z" fill="#a06a35"/><path d="M32 12 V60" stroke="#6e4520" stroke-width="1.6"/>
      <rect x="18" y="20" width="28" height="30" fill="${PAPER}" transform="rotate(-4 32 35)"/>${text(32, 30, 8, D, '95')}${rows(22, 34, 20, 4, 3.4)}<circle cx="32" cy="21" r="1.8" fill="${M}"/>`,
    questions: [
      Q('In che anno Lutero rese pubbliche le sue 95 tesi?', 'Nel 1517', 'Nel 1492', 'Nel 1648'),
      Q('Contro quale pratica della Chiesa protestò soprattutto Lutero?', 'La vendita delle indulgenze', 'La costruzione delle cattedrali', 'Le processioni'),
    ],
  },
  {
    name: 'Galileo Galilei', label: 'Galileo',
    art: `<rect x="0" y="0" width="64" height="64" rx="6" fill="#1d2b4a"/>${times(7, (i) => `<polygon points="${star(8 + i * 8, 8 + ((i * 7) % 18), 2, 0.8)}" fill="${Y}"/>`)}
      <circle cx="50" cy="16" r="6" fill="${L}"/><rect x="10" y="30" width="40" height="8" rx="3" fill="${BROWN}" transform="rotate(-30 30 34)"/><rect x="36" y="18" width="10" height="11" rx="2" fill="${GOLD}" transform="rotate(-30 41 23)"/>
      <path d="M26 40 L16 60 M26 40 L36 60 M26 40 V60" stroke="${GOLD}" stroke-width="2.2"/>`,
    questions: [
      Q('Galileo sostenne la teoria eliocentrica, cioè che…', 'La Terra gira intorno al Sole', 'Il Sole gira intorno alla Terra', 'La Terra è piatta'),
      Q('Quale strumento perfezionò Galileo per osservare il cielo?', 'Il cannocchiale', 'Il microscopio', 'La bussola'),
    ],
  },
  {
    name: 'Re Sole', label: 'Re Sole',
    art: `${sun(32, 36, 16, GOLD)}<path d="M18 20 L18 6 L25 13 L32 4 L39 13 L46 6 L46 20 Z" fill="${Y}"/><rect x="16" y="18" width="32" height="5" rx="2" fill="#b88c2c"/>
      <circle cx="26" cy="34" r="2" fill="${BROWN}"/><circle cx="38" cy="34" r="2" fill="${BROWN}"/><path d="M25 42 Q32 47 39 42" stroke="${BROWN}" stroke-width="2" fill="none"/>`,
    questions: [
      Q('Il Re Sole, Luigi XIV di Francia, è il simbolo della monarchia…', 'Assoluta', 'Costituzionale', 'Parlamentare'),
      Q('Quale reggia fece costruire Luigi XIV?', 'Versailles', 'Buckingham Palace', 'La Reggia di Caserta'),
    ],
  },
  {
    name: 'Indipendenza americana', label: '1776',
    art: `<rect x="4" y="10" width="56" height="44" fill="${W}"/>${times(7, (i) => `<rect x="4" y="${10 + i * 6.3}" width="56" height="3.2" fill="${R}"/>`)}
      <rect x="4" y="10" width="26" height="22" fill="#2a4aa0"/>${times(3, (i) => times(3, (j) => `<polygon points="${star(9 + j * 8, 15 + i * 6.5, 2.2, 0.9)}" fill="${W}"/>`))}<rect x="4" y="10" width="56" height="44" fill="none" stroke="${G}" stroke-width="1"/>`,
    questions: [
      Q('In che anno fu firmata la Dichiarazione d\'indipendenza degli Stati Uniti?', 'Nel 1776', 'Nel 1789', 'Nel 1861'),
      Q('Da quale paese si resero indipendenti le tredici colonie americane?', 'Dalla Gran Bretagna', 'Dalla Spagna', 'Dal Portogallo'),
    ],
  },
  {
    name: 'Presa della Bastiglia', label: 'Ba\u00ADsti\u00ADglia',
    art: `<rect x="6" y="18" width="14" height="40" fill="${ROCK}"/><rect x="44" y="18" width="14" height="40" fill="${ROCK}"/><rect x="18" y="26" width="28" height="32" fill="${G}"/>
      ${times(3, (i) => `<rect x="${6 + i * 5}" y="13" width="3.4" height="6" fill="${ROCK}"/><rect x="${44 + i * 5}" y="13" width="3.4" height="6" fill="${ROCK}"/>`)}<path d="M26 58 V46 a6 6 0 0 1 12 0 V58 Z" fill="${K}"/>
      <rect x="31" y="4" width="2" height="22" fill="${BROWN}"/>${`<rect x="33" y="4" width="6" height="12" fill="#2a4aa0"/><rect x="39" y="4" width="6" height="12" fill="${W}"/><rect x="45" y="4" width="6" height="12" fill="${R}"/>`}`,
    questions: [
      Q('La presa della Bastiglia, inizio simbolico della Rivoluzione francese, avvenne il…', '14 luglio 1789', '4 luglio 1776', '2 giugno 1946'),
      Q('Qual era il motto della Rivoluzione francese?', 'Libertà, uguaglianza, fraternità', 'Dio, patria e re', 'Pane e lavoro'),
    ],
  },
  {
    name: 'Napoleone', label: 'Napoleone',
    art: `<path d="M2 40 C8 18 22 12 32 12 C42 12 56 18 62 40 C50 34 14 34 2 40 Z" fill="${K}"/><path d="M4 40 C16 34 48 34 60 40 L58 44 C46 38 18 38 6 44 Z" fill="${GOLD}"/>
      <circle cx="44" cy="24" r="5" fill="#2a4aa0"/><circle cx="44" cy="24" r="3.4" fill="${W}"/><circle cx="44" cy="24" r="1.8" fill="${R}"/>`,
    questions: [
      Q('Dove fu sconfitto definitivamente Napoleone nel 1815?', 'A Waterloo', 'Ad Austerlitz', 'A Marengo'),
      Q('Su quale isola morì Napoleone in esilio?', 'Sant\'Elena', 'L\'isola d\'Elba', 'La Corsica'),
    ],
  },
  {
    name: 'Macchina a vapore', label: 'Vapore',
    art: `<circle cx="14" cy="12" r="5" fill="${L}"/><circle cx="22" cy="8" r="4" fill="${L}"/><circle cx="8" cy="6" r="3" fill="${L}"/>
      <rect x="10" y="16" width="8" height="14" fill="${D}"/><rect x="6" y="28" width="36" height="16" rx="3" fill="${K}"/><rect x="40" y="20" width="18" height="24" fill="${R}"/><rect x="44" y="24" width="10" height="8" fill="${SKY}"/>
      <rect x="2" y="42" width="58" height="4" fill="${M}"/><circle cx="14" cy="50" r="7" fill="${D}"/><circle cx="14" cy="50" r="3" fill="${G}"/><circle cx="32" cy="50" r="7" fill="${D}"/><circle cx="32" cy="50" r="3" fill="${G}"/>
      <circle cx="50" cy="52" r="5" fill="${D}"/><rect x="12" y="49" width="22" height="2.4" fill="${G}"/><rect x="0" y="58" width="64" height="3" fill="${BROWN}"/>`,
    questions: [
      Q('In quale paese iniziò la Rivoluzione industriale, nel Settecento?', 'In Inghilterra', 'In Italia', 'In Russia'),
      Q('Chi perfezionò la macchina a vapore nella seconda metà del Settecento?', 'James Watt', 'Thomas Edison', 'Henry Ford'),
    ],
  },
  {
    name: 'Garibaldi', label: 'Garibaldi',
    art: `<path d="M8 60 C8 40 16 32 32 32 C48 32 56 40 56 60 Z" fill="${R}"/><path d="M26 32 L32 44 L38 32" fill="${W}"/><path d="M28 34 L32 44 L36 34" fill="${K}"/>
      <circle cx="32" cy="20" r="11" fill="${SAND}"/><path d="M22 22 C22 34 42 34 42 22 C40 30 24 30 22 22 Z" fill="${BROWN}"/>
      <path d="M20 14 C20 4 44 4 44 14 Z" fill="${K}"/><rect x="18" y="13" width="28" height="3" rx="1.5" fill="${K}"/><circle cx="28" cy="20" r="1.4" fill="${K}"/><circle cx="36" cy="20" r="1.4" fill="${K}"/>`,
    questions: [
      Q('Nel 1860 Garibaldi partì da Quarto, vicino a Genova, con…', 'I Mille', 'I Trecento', 'La Grande Armata'),
      Q('Dove si incontrarono nel 1860 Garibaldi e Vittorio Emanuele II?', 'A Teano', 'A Caprera', 'A Marsala'),
    ],
  },
  {
    name: 'Unità d\'Italia', label: 'Unità',
    art: `<rect x="10" y="4" width="3" height="56" fill="${BROWN}"/>${flag(13, 6, 42, 28)}<rect x="6" y="56" width="12" height="4" rx="1" fill="${M}"/>${text(36, 50, 13, D, '1861')}`,
    questions: [
      Q('In che anno fu proclamato il Regno d\'Italia?', 'Nel 1861', 'Nel 1848', 'Nel 1946'),
      Q('In che anno, con la breccia di Porta Pia, Roma fu unita all\'Italia?', 'Nel 1870', 'Nel 1861', 'Nel 1915'),
    ],
  },
  {
    name: 'Prima guerra mondiale', label: 'Trincea',
    art: `<rect x="0" y="0" width="64" height="40" fill="${SKY}"/><path d="M0 34 Q16 28 32 34 T64 32 V64 H0 Z" fill="${BROWN}"/><rect x="0" y="40" width="64" height="12" fill="#5c3b1c"/>
      ${times(6, (i) => `<rect x="${2 + i * 11}" y="36" width="8" height="5" rx="2" fill="${SAND}"/>`)}<path d="M4 30 L60 26" stroke="${M}" stroke-width="1.2"/>${times(6, (i) => `<path d="M${8 + i * 10} ${29 - i * 0.7} l3 -3 m-3 0 l3 3" stroke="${M}" stroke-width="1"/>`)}
      <path d="M20 40 C20 32 34 32 34 40 Z" fill="#5d6b3a"/><rect x="16" y="39" width="22" height="2.4" rx="1.2" fill="#5d6b3a"/>`,
    questions: [
      Q('Quale fatto fece scoppiare la Prima guerra mondiale nel 1914?', 'L\'uccisione dell\'arciduca Francesco Ferdinando a Sarajevo', 'L\'invasione tedesca della Polonia', 'La presa della Bastiglia'),
      Q('In che anno l\'Italia entrò nella Prima guerra mondiale?', 'Nel 1915', 'Nel 1914', 'Nel 1918'),
    ],
  },
  {
    name: 'Rivoluzione russa', label: 'Russia 1917',
    art: `<rect x="4" y="8" width="56" height="48" rx="3" fill="${R}"/><polygon points="${star(32, 30, 18, 7)}" fill="${Y}"/>${text(32, 52, 8, Y, '1917')}`,
    questions: [
      Q('Chi guidò i bolscevichi nella Rivoluzione d\'ottobre del 1917?', 'Lenin', 'Lo zar Nicola II', 'Gorbačëv'),
      Q('Quale Stato nacque nel 1922 dopo la Rivoluzione russa?', 'L\'Unione Sovietica (URSS)', 'La Repubblica di Weimar', 'Il Regno di Polonia'),
    ],
  },
  {
    name: 'Crisi del 1929', label: 'Crisi 1929',
    art: `<rect x="4" y="4" width="56" height="56" rx="4" fill="${W}" stroke="${G}" stroke-width="1.4"/>${times(4, (i) => `<rect x="8" y="${14 + i * 11}" width="48" height="1" fill="${L}"/>`)}
      <path d="M8 16 L20 14 L28 20 L34 18 L42 40 L48 38 L56 54" stroke="${R}" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M50 52 L57 56 L57 48 Z" fill="${R}"/>${text(20, 50, 8, D, '1929')}`,
    questions: [
      Q('Dove cominciò la grande crisi del 1929?', 'Alla Borsa di Wall Street, a New York', 'Alla Borsa di Londra', 'Alla Borsa di Milano'),
      Q('Come si chiamava il programma di Roosevelt contro la crisi?', 'New Deal', 'Piano Marshall', 'Patto Atlantico'),
    ],
  },
  {
    name: 'Fascismo', label: 'Fa\u00ADsci\u00ADsmo',
    art: `${dateCard('OTTOBRE', '1922', K)}`,
    questions: [
      Q('In che anno la Marcia su Roma portò Mussolini al governo?', 'Nel 1922', 'Nel 1915', 'Nel 1943'),
      Q('Come si chiamano le leggi del 1938 che perseguitarono gli ebrei italiani?', 'Leggi razziali', 'Statuto albertino', 'Patti lateranensi'),
    ],
  },
  {
    name: 'Seconda guerra mondiale', label: 'D-Day',
    art: `<rect x="0" y="0" width="64" height="30" fill="${SKY}"/><rect x="0" y="30" width="64" height="18" fill="${SEA}"/><path d="M0 48 Q32 42 64 48 V64 H0 Z" fill="${SAND}"/>
      <path d="M6 30 L10 22 L18 22 L20 18 L44 22 L50 30 Z" fill="${M}"/><path d="M14 44 H38 L34 50 H18 Z" fill="#5d6b3a"/><rect x="18" y="40" width="16" height="4" fill="#5d6b3a"/>
      ${times(4, (i) => `<path d="M${42 + i * 5} 56 l3 -6 l3 6 Z" fill="${D}"/>`)}${text(48, 14, 8, D, '6/6')}`,
    questions: [
      Q('Lo sbarco degli Alleati in Normandia (D-Day) avvenne il…', '6 giugno 1944', '25 aprile 1945', '8 settembre 1943'),
      Q('Con quale fatto iniziò la Seconda guerra mondiale nel 1939?', 'L\'invasione tedesca della Polonia', 'L\'attacco giapponese a Pearl Harbor', 'Lo sbarco in Sicilia'),
    ],
  },
  {
    name: 'Liberazione', label: '25 aprile',
    art: `${dateCard('APRILE', '25', P)}`,
    questions: [
      Q('Che cosa si festeggia in Italia il 25 aprile?', 'La Liberazione dal nazifascismo', 'La nascita della Repubblica', 'L\'Unità d\'Italia'),
      Q('Come si chiamavano i combattenti della Resistenza italiana?', 'Partigiani', 'Carbonari', 'Crociati'),
    ],
  },
  {
    name: 'Repubblica italiana', label: '2 giugno',
    art: `<rect x="10" y="28" width="44" height="30" rx="2" fill="${BROWN}"/><rect x="10" y="28" width="44" height="6" fill="#6e4520"/><rect x="22" y="30" width="20" height="2.4" fill="${K}"/>
      <rect x="22" y="6" width="20" height="26" fill="${PAPER}" stroke="${G}" stroke-width="1" transform="rotate(-6 32 19)"/>${text(32, 18, 3.6, D, 'REPUBBLICA')}<circle cx="32" cy="24" r="3" fill="none" stroke="${R}" stroke-width="1.4"/>
      ${flag(20, 42, 24, 10)}`,
    questions: [
      Q('Con il referendum del 2 giugno 1946 gli italiani scelsero…', 'La Repubblica', 'La monarchia', 'Il ritorno dello Statuto albertino'),
      Q('Il 2 giugno 1946 votarono per la prima volta in un voto nazionale…', 'Le donne', 'Gli uomini maggiorenni', 'I soldati'),
    ],
  },
  {
    name: 'Muro di Berlino', label: 'Muro',
    art: `<rect x="0" y="0" width="64" height="40" fill="${SKY}"/><rect x="0" y="52" width="64" height="12" fill="${G}"/>
      <path d="M2 20 H24 L28 30 L22 38 L26 54 H2 Z" fill="${L}"/><path d="M62 20 H40 L36 28 L42 36 L38 54 H62 Z" fill="${L}"/>
      <path d="M6 30 C10 24 16 34 20 28" stroke="${R}" stroke-width="2.4" fill="none"/><path d="M44 30 C48 24 52 36 58 28" stroke="${B}" stroke-width="2.4" fill="none"/><path d="M8 44 H18 M46 44 H56" stroke="${Y}" stroke-width="2.4"/>
      <path d="M28 48 L32 44 L35 49 Z M30 52 L34 50 L33 54 Z" fill="${L}"/>${text(32, 14, 8, D, '1989')}`,
    questions: [
      Q('In che anno cadde il Muro di Berlino?', 'Nel 1989', 'Nel 1961', 'Nel 1945'),
      Q('Il Muro di Berlino era il simbolo della…', 'Guerra fredda', 'Guerra dei trent\'anni', 'Prima guerra mondiale'),
    ],
  },
];

export default {
  id: 'storia',
  name: 'Storia',
  emoji: '🏛️',
  description: 'Dalla Preistoria alla caduta del Muro di Berlino',
  images: 'src/themes/storia/img',
  items,
};
