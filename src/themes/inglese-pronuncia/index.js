// Tema "Inglese: pronuncia": 36 parole inglesi; per ognuna il giocatore sceglie tra tre
// trascrizioni fonetiche (alfabeto IPA, inglese britannico standard, come nei dizionari).
// La prima domanda è sulla parola della casella, la seconda su un'altra parola con una
// difficoltà simile. Le risposte sbagliate sono gli errori tipici degli italiani; non si
// usano pronunce accettate altrove (es. /læf/ e /hæf/, giuste in americano).
// `speech` = lingua della pronuncia: la parola si può ascoltare solo DOPO la risposta
// (per questo il tema non ha `lang`, che renderebbe la parola subito cliccabile) e il
// master, all'estrazione, legge il significato in italiano (`it`). La parola da ascoltare
// è quella tra «virgolette» nella domanda.
// Ogni domanda ha la risposta giusta come prima opzione (vengono mescolate nel gioco).
import { C, times } from '../draw.js?v=35';
import { A } from '../lingue-art.js?v=35';

const { K, D, M, G, L, W, Y, B, R, SEA, SKY, LEAF, DLEAF, SAND, BROWN, ORANGE, SNOW, PINK } = C;
const SKIN = '#f3c9a0';

const ART = {
  knife: `<g transform="rotate(45 32 32)"><path d="M27 38 V-2 C36 2 39 16 38 38 Z" fill="${L}"/>
    <rect x="26" y="38" width="13" height="4" rx="1" fill="${M}"/><rect x="27" y="42" width="11" height="25" rx="4" fill="${BROWN}"/>
    <circle cx="32.500" cy="48" r="1.500" fill="${Y}"/><circle cx="32.500" cy="59" r="1.500" fill="${Y}"/></g>`,
  island: `<rect x="2" y="2" width="60" height="60" rx="10" fill="${SKY}"/><circle cx="50" cy="14" r="6" fill="${Y}"/>
    <path d="M2 44 H62 V52 C62 58 58 62 52 62 H12 C6 62 2 58 2 52 Z" fill="${SEA}"/>
    <path d="M10 48 C16 36 48 36 54 48 C44 53 20 53 10 48 Z" fill="${SAND}"/>
    <path d="M30 41 C32 32 31 26 27 19" stroke="${BROWN}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M27 19 C20 12 13 15 10 22 C16 19 21 19 27 19 Z" fill="${LEAF}"/><path d="M27 19 C34 11 41 15 44 23 C38 19 33 19 27 19 Z" fill="${LEAF}"/>
    <path d="M27 19 C20 21 17 27 18 33 C21 27 24 23 27 19 Z" fill="${DLEAF}"/><path d="M27 19 C35 21 37 27 36 33 C33 27 30 23 27 19 Z" fill="${DLEAF}"/>
    <path d="M8 57 H20 M42 57 H56" stroke="${W}" stroke-width="2" stroke-linecap="round"/>`,
  castle: `<path d="M12 16 V4 L20 7 L12 10 M52 16 V4 L60 7 L52 10" stroke="${K}" stroke-width="1.500" fill="${R}"/>
    <rect x="16" y="28" width="32" height="32" fill="${G}"/>
    <path d="M16 28 V22 H21 V26 H26 V22 H31 V26 H36 V22 H41 V26 H46 V22 H48 V28 Z" fill="${G}"/>
    <path d="M4 60 V14 H8 V18 H11 V14 H14 V18 H17 V14 H20 V60 Z" fill="${L}"/><path d="M44 60 V14 H47 V18 H50 V14 H53 V18 H56 V14 H60 V60 Z" fill="${L}"/>
    <path d="M25 60 V46 C25 36 39 36 39 46 V60 Z" fill="${BROWN}"/><path d="M32 39 V60 M25 50 H39" stroke="${K}" stroke-width="1.200"/>
    <rect x="10" y="26" width="4" height="8" rx="2" fill="${D}"/><rect x="50" y="26" width="4" height="8" rx="2" fill="${D}"/>`,
  sheep: `<path d="M20 46 V60 M28 48 V60 M40 48 V60 M48 46 V60" stroke="${K}" stroke-width="4.500" stroke-linecap="round"/>
    ${[[18, 32, 9], [26, 25, 10], [38, 24, 10], [49, 30, 9], [50, 40, 9], [40, 44, 10], [28, 44, 10], [18, 41, 9], [34, 34, 14]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${SNOW}"/>`).join('')}
    <ellipse cx="5" cy="25" rx="5" ry="2.500" fill="${D}" transform="rotate(20 5 25)"/><ellipse cx="23" cy="24" rx="5" ry="2.500" fill="${D}" transform="rotate(-20 23 24)"/>
    <ellipse cx="14" cy="30" rx="8" ry="11" fill="${D}"/><circle cx="14" cy="19" r="6" fill="${SNOW}"/>
    <circle cx="11" cy="28" r="2" fill="${W}"/><circle cx="17" cy="28" r="2" fill="${W}"/><circle cx="11" cy="28.500" r="1" fill="${K}"/><circle cx="17" cy="28.500" r="1" fill="${K}"/>`,
  ghost: `<rect x="2" y="2" width="60" height="60" rx="10" fill="${D}"/><circle cx="52" cy="13" r="5" fill="${Y}"/>
    <path d="M14 56 V28 C14 4 50 4 50 28 V56 L44 50 L38 56 L32 50 L26 56 L20 50 Z" fill="${SNOW}"/>
    <ellipse cx="25" cy="27" rx="3.500" ry="5" fill="${K}"/><ellipse cx="39" cy="27" rx="3.500" ry="5" fill="${K}"/><ellipse cx="32" cy="39" rx="4" ry="5" fill="${K}"/>`,
  chocolate: `<g transform="rotate(12 32 32)"><rect x="14" y="2" width="36" height="58" rx="3" fill="#6b3f1f"/>
    ${times(6, (i) => `<rect x="${17 + (i % 2) * 16}" y="${5 + Math.floor(i / 2) * 12}" width="14" height="10" rx="1.500" fill="#8a5a2b"/>`)}
    <path d="M12 36 L18 33 L24 37 L30 33 L36 37 L42 33 L48 37 L52 34 V60 C52 62 50 63 48 63 H16 C14 63 12 62 12 60 Z" fill="${R}"/><rect x="12" y="45" width="40" height="8" fill="${Y}"/></g>`,
  thumb: `<rect x="4" y="30" width="13" height="30" rx="2" fill="${B}"/>
    <path d="M17 32 C24 28 27 20 27 10 C27 3 37 3 38 12 C38 18 37 22 36 26 H53 C60 26 60 34 55 35 C60 37 59 43 54 43 C58 45 56 51 51 51 C54 54 52 59 47 59 H28 C23 59 21 57 17 57 Z" fill="${SKIN}"/>
    <path d="M40 35 H54 M40 43 H54 M40 51 H51" stroke="${BROWN}" stroke-width="1.500" stroke-linecap="round"/><path d="M29 9 C30 5 35 6 35.500 11 L35 14 H29 Z" fill="${PINK}"/>`,
  clock: `<circle cx="32" cy="32" r="28" fill="${B}"/><circle cx="32" cy="32" r="22" fill="${W}"/>
    ${times(12, (i) => `<rect x="31" y="12" width="2" height="${i % 3 ? 3 : 6}" fill="${K}" transform="rotate(${i * 30} 32 32)"/>`)}
    <path d="M32 32 V18 M32 32 L42 38" stroke="${K}" stroke-width="3.500" stroke-linecap="round"/><circle cx="32" cy="32" r="3" fill="${R}"/>`,
  glove: `<path d="M18 46 V32 L8 24 C4 20 9 15 14 18 L20 23 V12 C20 7 27 7 27 12 V8 C27 3 34 3 34 8 V11 C34 6 41 6 41 11 V17 C41 12 48 12 48 17 V46 Z" fill="${R}"/>
    <path d="M27 12 V28 M34 11 V28 M41 17 V28" stroke="#8f2f2b" stroke-width="1.500" stroke-linecap="round"/>
    <rect x="15" y="46" width="36" height="14" rx="4" fill="${Y}"/>${times(6, (i) => `<rect x="${19 + i * 5}" y="48" width="1.500" height="10" fill="${BROWN}"/>`)}`,
  bear: `<circle cx="14" cy="16" r="9" fill="${BROWN}"/><circle cx="50" cy="16" r="9" fill="${BROWN}"/><circle cx="14" cy="16" r="4.500" fill="${SAND}"/><circle cx="50" cy="16" r="4.500" fill="${SAND}"/>
    <ellipse cx="32" cy="35" rx="26" ry="25" fill="${BROWN}"/><ellipse cx="32" cy="45" rx="13" ry="11" fill="${SAND}"/>
    <circle cx="22" cy="29" r="3" fill="${K}"/><circle cx="42" cy="29" r="3" fill="${K}"/><circle cx="23" cy="28" r="1" fill="${W}"/><circle cx="43" cy="28" r="1" fill="${W}"/>
    <ellipse cx="32" cy="40" rx="5" ry="3.500" fill="${K}"/><path d="M32 43 V48 M26 49 Q32 53 38 49" stroke="${K}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  key: `<g transform="rotate(-45 32 32)"><path fill-rule="evenodd" d="M14 18 A14 14 0 1 0 14 46 A14 14 0 1 0 14 18 Z M12 26 A6 6 0 1 1 12 38 A6 6 0 1 1 12 26 Z" fill="${Y}"/>
    <path d="M27 28 H66 V46 H60 V38 H56 V43 H50 V36 H27 Z" fill="${Y}"/></g>`,
  bus: `<rect x="4" y="8" width="56" height="46" rx="5" fill="${R}"/>
    ${times(4, (i) => `<rect x="${8 + i * 12.5}" y="13" width="10" height="11" rx="1.500" fill="${SKY}"/>`)}${times(3, (i) => `<rect x="${8 + i * 12.5}" y="32" width="10" height="11" rx="1.500" fill="${SKY}"/>`)}
    <rect x="45.500" y="32" width="10" height="22" rx="1.500" fill="${D}"/><rect x="4" y="26.500" width="56" height="3" fill="${W}"/>
    <circle cx="17" cy="55" r="7" fill="${K}"/><circle cx="17" cy="55" r="3" fill="${L}"/><circle cx="38" cy="55" r="7" fill="${K}"/><circle cx="38" cy="55" r="3" fill="${L}"/>`,
  sign: `<rect x="29" y="30" width="6" height="33" rx="1" fill="${G}"/><path d="M32 2 L60 48 H4 Z" fill="${R}" stroke="${R}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M32 12 L51 43 H13 Z" fill="${W}"/><rect x="29.500" y="20" width="5" height="13" rx="2" fill="${K}"/><circle cx="32" cy="38" r="2.800" fill="${K}"/>`,
  laugh: `<circle cx="32" cy="32" r="28" fill="${Y}"/><path d="M14 26 L20 22 L26 26 M38 26 L44 22 L50 26" stroke="${K}" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M15 34 H49 C49 58 15 58 15 34 Z" fill="${K}"/><path d="M17 35 H47 V40 H17 Z" fill="${W}"/><path d="M22 49 C27 43 37 43 42 49 C36 53 28 53 22 49 Z" fill="${R}"/>
    <path d="M8 30 C3 36 4 42 8 42 C12 42 12 36 8 30 Z M56 30 C51 36 52 42 56 42 C60 42 61 36 56 30 Z" fill="${SEA}"/>`,
};

// [parola, significato, pronuncia giusta, sbagliata, sbagliata]
const ask = ([word, it, ...ipa]) => ({ q: `Come si pronuncia «${word}» (${it})?`, options: ipa.map((s) => `/${s}/`), answer: 0 });
// label = parola con i trattini morbidi (sillabe inglesi) per le caselle strette
const w = (label, art, first, second) => ({ name: first[0], label, it: first[1], art, questions: [ask(first), ask(second)] });

const items = [
  // lettere che si scrivono ma non si sentono
  w('knife', ART.knife, ['knife', 'coltello', 'naɪf', 'knaɪf', 'niːf'], ['knee', 'ginocchio', 'niː', 'kniː', 'neɪ']),
  w('write', A.pen(), ['write', 'scrivere', 'raɪt', 'wraɪt', 'rɪt'], ['wrong', 'sbagliato', 'rɒŋ', 'wrɒŋ', 'rəʊŋ']),
  w('island', ART.island, ['island', 'isola', 'ˈaɪlənd', 'ˈɪslənd', 'ˈaɪzlənd'], ['aisle', 'corridoio tra i sedili', 'aɪl', 'ˈaɪsəl', 'eɪl']),
  w('cas\u00ADtle', ART.castle, ['castle', 'castello', 'ˈkɑːsəl', 'ˈkɑːstəl', 'ˈkeɪsəl'], ['listen', 'ascoltare', 'ˈlɪsən', 'ˈlɪstən', 'ˈlaɪsən']),
  w('thumb', ART.thumb, ['thumb', 'pollice', 'θʌm', 'θʌmb', 'tʌm'], ['comb', 'pettine', 'kəʊm', 'kɒmb', 'kʌm']),
  w('hour', ART.clock, ['hour', 'ora', 'ˈaʊə', 'ˈhaʊə', 'ɔː'], ['honest', 'onesto', 'ˈɒnɪst', 'ˈhɒnɪst', 'ˈəʊnɪst']),
  w('sal\u00ADmon', A.fish(), ['salmon', 'salmone', 'ˈsæmən', 'ˈsælmən', 'ˈseɪmən'], ['half', 'metà', 'hɑːf', 'hɑːlf', 'heɪf']),
  w('sign', ART.sign, ['sign', 'cartello', 'saɪn', 'sɪɡn', 'siːn'], ['foreign', 'straniero', 'ˈfɒrən', 'ˈfɒreɪn', 'fəˈriːɡn']),
  w('night', A.moon(), ['night', 'notte', 'naɪt', 'naɪɡt', 'nɪɡt'], ['eight', 'otto', 'eɪt', 'eɪɡt', 'aɪt']),
  w('laugh', ART.laugh, ['laugh', 'ridere', 'lɑːf', 'laʊɡ', 'lɔː'], ['enough', 'abbastanza', 'ɪˈnʌf', 'ɪˈnəʊ', 'ɪˈnɔːt']),
  w('ghost', ART.ghost, ['ghost', 'fantasma', 'ɡəʊst', 'ɡɒst', 'dʒəʊst'], ['guest', 'ospite', 'ɡest', 'ɡwest', 'dʒest']),
  w('build\u00ADing', A.city(), ['building', 'edificio', 'ˈbɪldɪŋ', 'ˈbaɪldɪŋ', 'ˈbjuːldɪŋ'], ['biscuit', 'biscotto', 'ˈbɪskɪt', 'ˈbɪskwɪt', 'ˈbaɪskɪt']),
  // consonanti
  w('mouth', A.mouth(), ['mouth', 'bocca', 'maʊθ', 'maʊt', 'muːθ'], ['tooth', 'dente', 'tuːθ', 'tuːt', 'təʊθ']),
  w('tree', A.tree(), ['tree', 'albero', 'triː', 'θriː', 'treɪ'], ['three', 'tre', 'θriː', 'triː', 'friː']),
  w('school', A.school(), ['school', 'scuola', 'skuːl', 'ʃuːl', 'skɒl'], ['chemistry', 'chimica', 'ˈkemɪstri', 'ˈtʃemɪstri', 'ˈʃemɪstri']),
  w('teach\u00ADer', A.teacher(), ['teacher', 'insegnante', 'ˈtiːtʃə', 'ˈteɪtʃə', 'ˈtiːkə'], ['peach', 'pesca, il frutto', 'piːtʃ', 'petʃ', 'piːk']),
  w('phone', A.phone(), ['phone', 'telefono', 'fəʊn', 'fɒn', 'pəʊn'], ['photographer', 'fotografo', 'fəˈtɒɡrəfə', 'ˈfəʊtəɡrɑːfə', 'fəʊtəˈɡræfə']),
  w('choc\u00ADolate', ART.chocolate, ['chocolate', 'cioccolato', 'ˈtʃɒklət', 'ˈtʃɒkəʊleɪt', 'ˈʃɒklət'], ['vegetable', 'verdura', 'ˈvedʒtəbəl', 'ˌvedʒəˈteɪbəl', 'ˈveɡɪteɪbəl']),
  w('house', A.house(), ['house', 'casa', 'haʊs', 'aʊs', 'hɔːs'], ['mouse', 'topo', 'maʊs', 'muːs', 'mɔːs']),
  w('cup', A.teacup(), ['cup', 'tazza', 'kʌp', 'kæp', 'kjuːp'], ['sugar', 'zucchero', 'ˈʃʊɡə', 'ˈsʌɡə', 'ˈsuːɡə']),
  // vocali
  w('sheep', ART.sheep, ['sheep', 'pecora', 'ʃiːp', 'ʃɪp', 'siːp'], ['ship', 'nave', 'ʃɪp', 'ʃiːp', 'skɪp']),
  w('bird', A.bird(), ['bird', 'uccello', 'bɜːd', 'bɪəd', 'baɪd'], ['shirt', 'camicia', 'ʃɜːt', 'ʃɔːt', 'ʃɪət']),
  w('bread', A.bread(), ['bread', 'pane', 'bred', 'briːd', 'breɪd'], ['head', 'testa', 'hed', 'hiːd', 'heɪd']),
  w('bear', ART.bear, ['bear', 'orso', 'beə', 'bɪə', 'biː'], ['pear', 'pera', 'peə', 'pɪə', 'piː']),
  w('heart', A.heart(), ['heart', 'cuore', 'hɑːt', 'hɜːt', 'hɪət'], ['hear', 'sentire', 'hɪə', 'heə', 'hɑː']),
  w('friend', A.friends(), ['friend', 'amico', 'frend', 'friːnd', 'fraɪnd'], ['said', 'detto, passato di say', 'sed', 'seɪd', 'saɪd']),
  w('key', ART.key, ['key', 'chiave', 'kiː', 'keɪ', 'kaɪ'], ['people', 'persone', 'ˈpiːpəl', 'ˈpeɪpəl', 'ˈpiːəʊpəl']),
  w('ap\u00ADple', A.apple(), ['apple', 'mela', 'ˈæpəl', 'ˈeɪpəl', 'ˈʌpəl'], ['orange', 'arancia', 'ˈɒrɪndʒ', 'ɒˈrændʒ', 'ˈɒrɪŋɡ']),
  w('water', A.water(), ['water', 'acqua', 'ˈwɔːtə', 'ˈwætə', 'ˈweɪtə'], ['daughter', 'figlia', 'ˈdɔːtə', 'ˈdɔːɡtə', 'ˈdaʊtə']),
  w('door', A.door(), ['door', 'porta', 'dɔː', 'duː', 'daʊə'], ['floor', 'pavimento', 'flɔː', 'fluː', 'flaʊə']),
  w('win\u00ADdow', A.window(), ['window', 'finestra', 'ˈwɪndəʊ', 'ˈwɪndaʊ', 'ˈwaɪndəʊ'], ['show', 'mostrare', 'ʃəʊ', 'ʃaʊ', 'ʃuː']),
  w('flow\u00ADer', A.flower(), ['flower', 'fiore', 'ˈflaʊə', 'ˈfləʊə', 'flɔː'], ['flour', 'farina', 'ˈflaʊə', 'flʊə', 'flɔː']),
  w('glove', ART.glove, ['glove', 'guanto', 'ɡlʌv', 'ɡləʊv', 'ɡluːv'], ['move', 'muovere', 'muːv', 'məʊv', 'mʌv']),
  w('bus', ART.bus, ['bus', 'autobus', 'bʌs', 'buːs', 'bæs'], ['busy', 'occupato', 'ˈbɪzi', 'ˈbʌzi', 'ˈbjuːzi']),
  w('woman', A.woman(), ['woman', 'donna', 'ˈwʊmən', 'ˈwəʊmən', 'ˈwɒmæn'], ['women', 'donne', 'ˈwɪmɪn', 'ˈwʊmen', 'ˈwəʊmən']),
  w('moun\u00ADtain', A.mountain(), ['mountain', 'montagna', 'ˈmaʊntɪn', 'ˈmaʊnteɪn', 'ˈmʊntən'], ['captain', 'capitano', 'ˈkæptɪn', 'ˈkæpteɪn', 'ˈkeɪptən']),
];

export default {
  id: 'inglese-pronuncia',
  name: 'Inglese: pronuncia',
  emoji: '💂',
  description: 'Parole inglesi: scegli la pronuncia giusta tra tre trascrizioni fonetiche',
  speech: 'en-GB',
  images: 'src/themes/inglese-pronuncia/img',
  items,
};
