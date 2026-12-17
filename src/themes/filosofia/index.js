// Tema "Filosofia": 36 grandi filosofi, da Talete a Hannah Arendt, in ordine
// cronologico. Per ognuno una domanda sulla sua citazione più famosa e una
// sul suo pensiero o sulle sue opere.
// Disegni originali in SVG: un oggetto-simbolo per ogni filosofo.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C, times, text, star, rows, sun } from '../draw.js?v=30';

const { K, D, M, G, L, W, Y, P, R, B, V, SKY, LEAF, DLEAF, BROWN, ORANGE, PINK, PAPER, SAND, ROCK, SEA } = C;
const Q = (q, ...options) => ({ q, options, answer: 0 });
const GOLD = '#e0b040';
const NIGHT = '#1f2a4a';
const SKIN = '#f1c9a0';
const STONE = '#cbb894';
// sfondo notturno con qualche stella
const night = (n = 7) => `<rect x="4" y="4" width="56" height="56" rx="6" fill="${NIGHT}"/>${times(n, (i) => `<polygon points="${star(10 + ((i * 29) % 44), 10 + ((i * 13) % 30), 2.4, 1, 5)}" fill="${Y}"/>`)}`;
// rotolo di papiro aperto
const scroll = (fill = PAPER) => `<rect x="12" y="10" width="40" height="44" fill="${fill}" stroke="${G}" stroke-width="1"/><rect x="8" y="6" width="48" height="7" rx="3.5" fill="${STONE}"/><rect x="8" y="51" width="48" height="7" rx="3.5" fill="${STONE}"/>`;
// libro aperto
const book = (y = 36, c = R) => `<path d="M6 ${y} Q19 ${y - 5} 32 ${y} V${y + 20} Q19 ${y + 15} 6 ${y + 20} Z" fill="${W}" stroke="${c}" stroke-width="1.6"/><path d="M58 ${y} Q45 ${y - 5} 32 ${y} V${y + 20} Q45 ${y + 15} 58 ${y + 20} Z" fill="${W}" stroke="${c}" stroke-width="1.6"/>
  ${times(3, (i) => `<path d="M10 ${y + 5 + i * 4} Q19 ${y + 2 + i * 4} 28 ${y + 5 + i * 4} M36 ${y + 5 + i * 4} Q45 ${y + 2 + i * 4} 54 ${y + 5 + i * 4}" stroke="${G}" stroke-width="1" fill="none"/>`)}`;
// omino stilizzato
const person = (x, y, c = B, s = 1) => `<circle cx="${x}" cy="${y}" r="${3.4 * s}" fill="${SKIN}"/><path d="M${x - 5 * s} ${y + 16 * s} Q${x - 5 * s} ${y + 4 * s} ${x} ${y + 4 * s} Q${x + 5 * s} ${y + 4 * s} ${x + 5 * s} ${y + 16 * s} Z" fill="${c}"/>`;

const items = [
  {
    name: 'Talete', label: 'Talete',
    art: `<rect x="4" y="40" width="56" height="20" rx="4" fill="${SEA}"/><path d="M6 46 Q12 42 18 46 T30 46 T42 46 T54 46" stroke="${SKY}" stroke-width="2" fill="none"/>
      <path d="M32 6 C22 22 18 28 18 34 A14 14 0 0 0 46 34 C46 28 42 22 32 6 Z" fill="${B}"/><ellipse cx="26" cy="32" rx="3" ry="6" fill="${SKY}" transform="rotate(20 26 32)"/>`,
    questions: [
      Q('Secondo Talete il principio (archè) di tutte le cose è…', 'L\'acqua', 'Il fuoco', 'Il numero'),
      Q('Talete è considerato il primo filosofo e veniva da…', 'Mileto', 'Atene', 'Roma'),
    ],
  },
  {
    name: 'Pitagora', label: 'Pitagora',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${PAPER}"/><path d="M14 50 H44 V18 Z" fill="${SKY}" stroke="${B}" stroke-width="2"/><rect x="38" y="44" width="6" height="6" fill="none" stroke="${B}" stroke-width="1.4"/>
      ${text(28, 58, 7, D, 'a²+b²=c²')}${text(18, 18, 10, R, '1 2 3')}`,
    questions: [
      Q('Per i pitagorici il principio di tutte le cose è…', 'Il numero', 'L\'acqua', 'L\'aria'),
      Q('Il celebre teorema di Pitagora riguarda…', 'I triangoli rettangoli', 'I cerchi', 'Le piramidi'),
    ],
  },
  {
    name: 'Confucio', label: 'Confucio',
    art: `${scroll()}${times(4, (i) => `<rect x="${18 + i * 8}" y="17" width="3" height="${i % 2 ? 22 : 30}" rx="1.5" fill="${D}"/>`)}<rect x="40" y="40" width="9" height="9" fill="${R}"/>`,
    questions: [
      Q('Completa la regola di Confucio: «Non fare agli altri…»', '…ciò che non vorresti fosse fatto a te', '…più di quanto ti chiedono', '…promesse che non puoi mantenere'),
      Q('Confucio fu un grande maestro di quale paese?', 'Cina', 'India', 'Giappone'),
    ],
  },
  {
    name: 'Eraclito', label: 'Eraclito',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${LEAF}"/><path d="M20 4 C10 20 40 28 26 42 C18 50 24 56 26 60 H44 C40 54 36 48 44 40 C56 28 30 18 38 4 Z" fill="${SEA}"/>
      <path d="M28 10 Q32 14 30 18 M34 26 Q38 30 34 34 M32 44 Q28 48 32 52" stroke="${SKY}" stroke-width="2" fill="none"/><path d="M48 50 L52 40 L56 50 Z" fill="${ORANGE}"/><path d="M50 50 L52 45 L54 50 Z" fill="${Y}"/>`,
    questions: [
      Q('Secondo Eraclito non ci si può bagnare due volte nello stesso…', 'Fiume', 'Mare', 'Lago'),
      Q('Quale espressione riassume il pensiero di Eraclito?', '«Tutto scorre» (panta rei)', '«So di non sapere»', '«Tutto è numero»'),
    ],
  },
  {
    name: 'Parmenide', label: 'Parmenide',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${D}"/><circle cx="32" cy="32" r="22" fill="${GOLD}"/><ellipse cx="25" cy="24" rx="8" ry="5" fill="${Y}" transform="rotate(-30 25 24)"/>`,
    questions: [
      Q('Completa la frase di Parmenide: «L\'essere è e non può…»', '…non essere', '…cambiare idea', '…essere pensato'),
      Q('Per Parmenide il cambiamento e il movimento sono…', 'Solo apparenza', 'L\'essenza di tutto', 'Opera degli dèi'),
    ],
  },
  {
    name: 'Zenone', label: 'Zenone',
    art: `<rect x="4" y="44" width="56" height="16" rx="4" fill="${SAND}"/><path d="M20 46 Q20 30 36 30 Q52 30 52 46 Z" fill="${P}"/><path d="M26 46 Q28 36 36 36 Q44 36 46 46" stroke="${DLEAF}" stroke-width="1.6" fill="none"/><path d="M36 30 V46" stroke="${DLEAF}" stroke-width="1.6"/>
      <circle cx="56" cy="40" r="5" fill="${V}"/><circle cx="57.5" cy="39" r="1" fill="${K}"/><rect x="22" y="44" width="5" height="6" rx="2" fill="${V}"/><rect x="44" y="44" width="5" height="6" rx="2" fill="${V}"/>
      <path d="M6 22 H18 M10 16 H20 M8 28 H16" stroke="${G}" stroke-width="2" stroke-linecap="round"/>`,
    questions: [
      Q('Nel paradosso di Zenone, Achille non riesce mai a raggiungere…', 'La tartaruga', 'La lepre', 'Il cavallo'),
      Q('Con i suoi paradossi Zenone voleva dimostrare che il movimento è…', 'Impossibile', 'Infinitamente veloce', 'Una legge della natura'),
    ],
  },
  {
    name: 'Protagora', label: 'Protagora',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${PAPER}"/>${person(24, 14, R, 1.9)}
      <rect x="42" y="8" width="10" height="48" fill="${Y}" stroke="${BROWN}" stroke-width="1"/>${times(9, (i) => `<rect x="42" y="${11 + i * 5}" width="${i % 2 ? 3 : 5}" height="1.2" fill="${BROWN}"/>`)}`,
    questions: [
      Q('Completa la frase di Protagora: «L\'uomo è misura…»', '…di tutte le cose', '…della propria fortuna', '…del tempo che passa'),
      Q('Protagora era il più famoso dei…', 'Sofisti', 'Stoici', 'Scolastici'),
    ],
  },
  {
    name: 'Democrito', label: 'Democrito',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${NIGHT}"/>${times(3, (i) => `<ellipse cx="32" cy="32" rx="24" ry="8" fill="none" stroke="${SKY}" stroke-width="2" transform="rotate(${i * 60} 32 32)"/>`)}
      <circle cx="32" cy="32" r="6" fill="${R}"/><circle cx="56" cy="32" r="3" fill="${Y}"/><circle cx="20" cy="11" r="3" fill="${Y}"/><circle cx="20" cy="53" r="3" fill="${Y}"/>`,
    questions: [
      Q('Secondo Democrito tutto ciò che esiste è fatto di atomi e…', 'Vuoto', 'Acqua', 'Spirito'),
      Q('Che cosa significa in greco la parola "atomo"?', 'Indivisibile', 'Piccolissimo', 'Eterno'),
    ],
  },
  {
    name: 'Socrate', label: 'Socrate',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${STONE}"/><path d="M16 14 H48 Q48 36 32 38 Q16 36 16 14 Z" fill="${GOLD}"/><ellipse cx="32" cy="14" rx="16" ry="4" fill="${DLEAF}"/>
      <rect x="29" y="37" width="6" height="11" fill="${GOLD}"/><ellipse cx="32" cy="52" rx="12" ry="4" fill="${GOLD}"/><path d="M20 20 Q22 30 28 33" stroke="${Y}" stroke-width="2" fill="none"/>`,
    questions: [
      Q('Qual è la frase più famosa di Socrate?', '«So di non sapere»', '«Penso, dunque sono»', '«Dio è morto»'),
      Q('Socrate fu condannato a morte e dovette bere…', 'La cicuta', 'Il vino avvelenato', 'L\'acqua del Lete'),
    ],
  },
  {
    name: 'Platone', label: 'Platone',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${BROWN}"/><path d="M4 60 V30 Q4 10 30 10 Q60 10 60 30 V60 Z" fill="${SAND}"/>
      <path d="M44 56 L48 44 L52 56 Z" fill="${ORANGE}"/><path d="M46 56 L48 50 L50 56 Z" fill="${Y}"/>${times(3, (i) => `<circle cx="${12 + i * 9}" cy="${48}" r="3" fill="${K}"/><rect x="${9 + i * 9}" y="50" width="6" height="10" fill="${K}"/>`)}
      <path d="M12 22 Q14 18 18 20 L20 32 H10 Z" fill="${M}"/><path d="M24 24 Q27 20 30 24 L31 34 H23 Z" fill="${M}"/>`,
    questions: [
      Q('Nel celebre mito di Platone, i prigionieri vedono solo ombre dentro…', 'Una caverna', 'Un labirinto', 'Un tempio'),
      Q('Come si chiama la scuola fondata da Platone ad Atene?', 'Accademia', 'Liceo', 'Portico'),
    ],
  },
  {
    name: 'Diogene', label: 'Diogene',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${NIGHT}"/><rect x="30" y="6" width="4" height="8" fill="${M}"/><path d="M22 14 H42 L40 18 H24 Z" fill="${M}"/>
      <rect x="24" y="18" width="16" height="26" rx="3" fill="${Y}" stroke="${M}" stroke-width="2"/><path d="M32 24 C28 30 28 34 32 38 C36 34 36 30 32 24 Z" fill="${ORANGE}"/><path d="M22 44 H42 L40 50 H24 Z" fill="${M}"/>`,
    questions: [
      Q('Diogene girava di giorno con una lanterna accesa dicendo…', '«Cerco l\'uomo»', '«Cerco la verità»', '«Cerco la strada»'),
      Q('Ad Alessandro Magno che gli offriva un dono, Diogene rispose…', '«Spostati, mi fai ombra»', '«Dammi un regno»', '«Insegnami a combattere»'),
    ],
  },
  {
    name: 'Aristotele', label: 'Aristotele',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${SKY}"/><path d="M8 34 L32 20 L56 34 Z" fill="${STONE}"/><rect x="10" y="34" width="44" height="22" fill="#efe6d2"/>
      ${person(20, 38, R, 0.9)}${person(32, 37, B, 0.9)}${person(44, 38, P, 0.9)}<rect x="6" y="54" width="52" height="4" fill="${ROCK}"/>`,
    questions: [
      Q('Completa la frase di Aristotele: «L\'uomo è per natura un animale…»', '…politico', '…solitario', '…razionale e basta'),
      Q('Di chi fu allievo Aristotele?', 'Di Platone', 'Di Socrate', 'Di Pitagora'),
    ],
  },
  {
    name: 'Epicuro', label: 'Epicuro',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${SKY}"/><rect x="4" y="42" width="56" height="18" fill="${LEAF}"/><rect x="18" y="26" width="5" height="20" fill="${BROWN}"/><circle cx="20" cy="20" r="12" fill="${DLEAF}"/>
      ${times(4, (i) => `<circle cx="${14 + (i % 2) * 10}" cy="${16 + Math.floor(i / 2) * 8}" r="2.2" fill="${R}"/>`)}${times(5, (i) => `<circle cx="${34 + i * 5}" cy="${50 + (i % 2) * 3}" r="2.4" fill="${i % 2 ? Y : W}"/>`)}${sun(48, 16, 5)}`,
    questions: [
      Q('Completa la frase di Epicuro: «Quando ci siamo noi la morte non c\'è, quando c\'è la morte…»', '…non ci siamo noi', '…tutto finisce', '…arriva la paura'),
      Q('Come si chiamava la scuola di Epicuro ad Atene?', 'Il Giardino', 'Il Portico', 'L\'Accademia'),
    ],
  },
  {
    name: 'Seneca', label: 'Seneca',
    art: `<rect x="16" y="6" width="32" height="5" rx="2" fill="${BROWN}"/><rect x="16" y="53" width="32" height="5" rx="2" fill="${BROWN}"/><path d="M20 11 H44 Q44 24 34 31 V33 Q44 40 44 53 H20 Q20 40 30 33 V31 Q20 24 20 11 Z" fill="${SKY}" stroke="${M}" stroke-width="1.4"/>
      <path d="M24 18 H40 Q38 26 32 29 Q26 26 24 18 Z" fill="${SAND}"/><path d="M23 53 Q32 42 41 53 Z" fill="${SAND}"/><rect x="31.3" y="30" width="1.4" height="16" fill="${SAND}"/>`,
    questions: [
      Q('Completa la frase di Seneca: «Non è che abbiamo poco tempo, è che…»', '…ne perdiamo molto', '…corre troppo veloce', '…non ci appartiene'),
      Q('Seneca, filosofo romano, fu il precettore dell\'imperatore…', 'Nerone', 'Augusto', 'Traiano'),
    ],
  },
  {
    name: 'Marco Aurelio', label: 'Marco Aurelio',
    art: `${book(36, P)}<path d="M14 30 C10 14 24 8 32 8 C40 8 54 14 50 30" stroke="${LEAF}" stroke-width="3" fill="none"/>
      ${times(5, (i) => `<ellipse cx="${15 + i * 4}" cy="${26 - i * 3.6}" rx="3.6" ry="1.8" fill="${LEAF}" transform="rotate(${-60 + i * 12} ${15 + i * 4} ${26 - i * 3.6})"/><ellipse cx="${49 - i * 4}" cy="${26 - i * 3.6}" rx="3.6" ry="1.8" fill="${LEAF}" transform="rotate(${60 - i * 12} ${49 - i * 4} ${26 - i * 3.6})"/>`)}`,
    questions: [
      Q('L\'imperatore Marco Aurelio scrisse i suoi pensieri in un libro intitolato…', 'A se stesso', 'Le Confessioni', 'Il Principe'),
      Q('A quale scuola filosofica apparteneva Marco Aurelio?', 'Lo stoicismo', 'L\'epicureismo', 'Lo scetticismo'),
    ],
  },
  {
    name: 'Agostino d\'Ippona', label: 'Agostino',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${PAPER}"/><path d="M32 54 C14 42 8 32 12 24 C16 16 26 16 32 24 C38 16 48 16 52 24 C56 32 50 42 32 54 Z" fill="${R}"/>
      <path d="M32 6 C26 14 28 18 32 22 C36 18 38 14 32 6 Z" fill="${ORANGE}"/><path d="M32 12 C30 16 30 18 32 20 C34 18 34 16 32 12 Z" fill="${Y}"/><ellipse cx="22" cy="28" rx="4" ry="2.6" fill="${PINK}" transform="rotate(-30 22 28)"/>`,
    questions: [
      Q('Completa la frase di Agostino: «Il nostro cuore è inquieto finché non…»', '…riposa in te', '…trova l\'amore', '…conosce la verità'),
      Q('Qual è l\'opera in cui Agostino racconta la sua vita e la sua conversione?', 'Le Confessioni', 'La Repubblica', 'L\'Etica'),
    ],
  },
  {
    name: 'Tommaso d\'Aquino', label: 'Tommaso',
    art: `${sun(32, 18, 9, GOLD)}${book(36, B)}<path d="M32 36 V56" stroke="${B}" stroke-width="1.4"/>`,
    questions: [
      Q('Secondo Tommaso d\'Aquino fede e ragione…', 'Non si contraddicono, ma si aiutano', 'Sono nemiche', 'Sono la stessa cosa'),
      Q('Qual è la grande opera di Tommaso d\'Aquino?', 'La Summa Theologiae', 'Il Discorso sul metodo', 'La Divina Commedia'),
    ],
  },
  {
    name: 'Machiavelli', label: 'Machiavelli',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${LEAF}"/><path d="M10 10 L22 26 L42 26 L54 10 L50 34 Q46 50 32 56 Q18 50 14 34 Z" fill="${ORANGE}"/>
      <path d="M22 40 Q32 34 42 40 Q40 52 32 56 Q24 52 22 40 Z" fill="${W}"/><circle cx="32" cy="50" r="3" fill="${K}"/><path d="M20 32 L28 34 M44 32 L36 34" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M13 14 L20 24 M51 14 L44 24" stroke="${D}" stroke-width="2"/>`,
    questions: [
      Q('Nel Principe, Machiavelli dice che il principe deve saper essere come la volpe e…', 'Il leone', 'L\'aquila', 'Il lupo'),
      Q('Come si intitola l\'opera più famosa di Machiavelli?', 'Il Principe', 'Il Cortegiano', 'Il Leviatano'),
    ],
  },
  {
    name: 'Francesco Bacone', label: 'Bacone',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${D}"/><circle cx="20" cy="22" r="12" fill="${GOLD}"/><circle cx="20" cy="22" r="5" fill="${D}"/>
      <rect x="28" y="19" width="28" height="6" rx="2" fill="${GOLD}"/><rect x="44" y="25" width="4" height="9" fill="${GOLD}"/><rect x="51" y="25" width="4" height="6" fill="${GOLD}"/>${text(32, 52, 10, Y, 'SAPERE')}`,
    questions: [
      Q('Qual è il celebre motto di Francesco Bacone?', '«Sapere è potere»', '«Conosci te stesso»', '«Sapere aude»'),
      Q('Bacone è considerato uno dei padri del…', 'Metodo scientifico sperimentale', 'Romanticismo', 'Pensiero medievale'),
    ],
  },
  {
    name: 'Cartesio', label: 'Cartesio',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${SKY}"/><circle cx="32" cy="22" r="17" fill="${W}"/><circle cx="16" cy="44" r="4" fill="${W}"/><circle cx="10" cy="53" r="2.4" fill="${W}"/>
      ${text(32, 20, 8, D, 'COGITO')}${text(32, 30, 6.4, M, 'ERGO SUM')}`,
    questions: [
      Q('Qual è la frase più famosa di Cartesio?', '«Penso, dunque sono»', '«Tutto scorre»', '«Sapere è potere»'),
      Q('Per arrivare a una verità certa, Cartesio parte dal…', 'Dubbio metodico', 'Mito della caverna', 'Principio di autorità'),
    ],
  },
  {
    name: 'Hobbes', label: 'Hobbes',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${NIGHT}"/><circle cx="48" cy="16" r="7" fill="${Y}"/>
      <path d="M14 18 L20 30 L44 30 L50 18 L48 38 Q42 54 32 56 Q22 54 16 38 Z" fill="${G}"/><path d="M24 44 Q32 40 40 44 Q38 54 32 56 Q26 54 24 44 Z" fill="${L}"/><circle cx="32" cy="50" r="2.6" fill="${K}"/>
      <path d="M22 36 L28 38 M42 36 L36 38" stroke="${Y}" stroke-width="2.4" stroke-linecap="round"/>`,
    questions: [
      Q('Quale frase latina usa Hobbes per descrivere l\'uomo nello stato di natura?', '«Homo homini lupus»', '«Carpe diem»', '«Cogito ergo sum»'),
      Q('Come si intitola l\'opera politica più famosa di Hobbes?', 'Il Leviatano', 'Il Contratto sociale', 'Lo spirito delle leggi'),
    ],
  },
  {
    name: 'Pascal', label: 'Pascal',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${SKY}"/><rect x="4" y="46" width="56" height="14" fill="${SEA}"/>
      <path d="M30 58 Q28 34 34 10" stroke="${DLEAF}" stroke-width="3" fill="none"/><ellipse cx="35" cy="12" rx="3" ry="8" fill="${BROWN}"/><path d="M30 40 Q20 30 16 32 M31 32 Q42 24 46 26" stroke="${LEAF}" stroke-width="2.4" fill="none"/>
      <path d="M8 50 Q14 46 20 50 T32 50 T44 50 T56 50" stroke="${SKY}" stroke-width="1.6" fill="none"/>`,
    questions: [
      Q('Per Pascal l\'uomo è debole come una canna, ma è una canna…', 'Pensante', 'Che non si spezza', 'Al vento'),
      Q('Completa la frase di Pascal: «Il cuore ha le sue ragioni che…»', '…la ragione non conosce', '…tutti capiscono', '…il tempo cancella'),
    ],
  },
  {
    name: 'Spinoza', label: 'Spinoza',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${LEAF}"/><circle cx="26" cy="28" r="18" fill="${SKY}" stroke="${GOLD}" stroke-width="4"/><path d="M16 22 Q20 14 28 14" stroke="${W}" stroke-width="2.4" fill="none"/>
      <rect x="38" y="42" width="8" height="18" rx="3" fill="${BROWN}" transform="rotate(-45 42 51)"/>`,
    questions: [
      Q('Quale formula latina riassume il pensiero di Spinoza?', '«Deus sive Natura» (Dio, ovvero la Natura)', '«Homo homini lupus»', '«Ora et labora»'),
      Q('Per vivere, Spinoza faceva un lavoro manuale: quale?', 'Puliva le lenti per gli occhiali', 'Faceva il fabbro', 'Coltivava la vite'),
    ],
  },
  {
    name: 'Locke', label: 'Locke',
    art: `<rect x="10" y="8" width="44" height="48" rx="3" fill="${BROWN}"/><rect x="15" y="13" width="34" height="38" rx="2" fill="${PAPER}"/><path d="M40 20 L46 14" stroke="${L}" stroke-width="1.4"/>`,
    questions: [
      Q('Per Locke, alla nascita la mente umana è come una «tabula…»', '…rasa', '…piena', '…dipinta'),
      Q('Secondo Locke tutte le nostre idee derivano…', 'Dall\'esperienza', 'Dalla nascita', 'Dai sogni'),
    ],
  },
  {
    name: 'Leibniz', label: 'Leibniz',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${NIGHT}"/><circle cx="32" cy="32" r="22" fill="${SEA}"/><path d="M18 22 Q26 18 30 26 Q26 34 20 32 Z M36 36 Q44 30 48 38 Q44 48 38 46 Z" fill="${LEAF}"/>
      ${text(32, 34, 9, W, '1 0 1')}`,
    questions: [
      Q('Secondo Leibniz il nostro mondo è…', 'Il migliore dei mondi possibili', 'Il peggiore dei mondi possibili', 'Solo un sogno'),
      Q('Leibniz studiò un sistema di numerazione oggi usato dai computer: quale?', 'Il sistema binario', 'I numeri romani', 'Il sistema esadecimale'),
    ],
  },
  {
    name: 'Hume', label: 'Hume',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${P}"/><circle cx="18" cy="38" r="8" fill="${W}"/><circle cx="44" cy="32" r="8" fill="${R}"/><circle cx="16" cy="35" r="2" fill="${W}"/>
      <path d="M4 44 L10 42" stroke="${BROWN}" stroke-width="3"/><path d="M28 36 H34" stroke="${L}" stroke-width="2" stroke-dasharray="2 2"/>${text(44, 20, 10, Y, '?')}`,
    questions: [
      Q('Secondo Hume, che una causa produca un effetto lo crediamo per…', 'Abitudine', 'Ragionamento logico', 'Rivelazione divina'),
      Q('Completa la frase di Hume: «La ragione è, e deve solo essere, schiava…»', '…delle passioni', '…della fede', '…della legge'),
    ],
  },
  {
    name: 'Rousseau', label: 'Rousseau',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${SKY}"/>${times(2, (i) => `<ellipse cx="${18 + i * 6}" cy="${32 - i * 4}" rx="9" ry="6" fill="none" stroke="${M}" stroke-width="3.4" transform="rotate(-30 ${18 + i * 6} ${32 - i * 4})"/>`)}
      ${times(2, (i) => `<ellipse cx="${40 + i * 6}" cy="${36 - i * 4}" rx="9" ry="6" fill="none" stroke="${M}" stroke-width="3.4" transform="rotate(-30 ${40 + i * 6} ${36 - i * 4})"/>`)}<path d="M30 26 L34 30 M30 34 L34 30" stroke="${R}" stroke-width="2"/>
      <path d="M8 56 L14 50 M12 58 L18 52" stroke="${LEAF}" stroke-width="2"/>`,
    questions: [
      Q('Completa la frase di Rousseau: «L\'uomo è nato libero e ovunque è…»', '…in catene', '…felice', '…solo'),
      Q('Come si intitola il libro di Rousseau sull\'educazione di un ragazzo?', 'Emilio', 'Candido', 'Werther'),
    ],
  },
  {
    name: 'Kant', label: 'Kant',
    art: `${night(9)}<path d="M4 50 Q20 42 32 48 T60 44 V60 H4 Z" fill="${DLEAF}"/><circle cx="48" cy="16" r="5" fill="${W}"/><circle cx="50" cy="14" r="5" fill="${NIGHT}"/>`,
    questions: [
      Q('Completa la frase di Kant: «Il cielo stellato sopra di me, la legge morale…»', '…dentro di me', '…intorno a me', '…sotto i miei piedi'),
      Q('Qual è il motto dell\'Illuminismo secondo Kant?', '«Sapere aude!» (Abbi il coraggio di usare la tua ragione)', '«Carpe diem!»', '«Memento mori!»'),
    ],
  },
  {
    name: 'Hegel', label: 'Hegel',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${ORANGE}"/><circle cx="52" cy="13" r="5" fill="${Y}"/><rect x="4" y="52" width="56" height="8" fill="${BROWN}"/><rect x="6" y="46" width="52" height="4" rx="2" fill="#6e4520"/>
      <path d="M18 46 Q14 26 22 16 L26 22 H38 L42 16 Q50 26 46 46 Z" fill="${M}"/><path d="M24 34 Q32 30 40 34 Q40 44 32 46 Q24 44 24 34 Z" fill="${L}"/>
      <circle cx="26" cy="27" r="5.4" fill="${Y}"/><circle cx="38" cy="27" r="5.4" fill="${Y}"/><circle cx="26" cy="27" r="2.4" fill="${K}"/><circle cx="38" cy="27" r="2.4" fill="${K}"/><path d="M30 31 L32 35 L34 31 Z" fill="${ORANGE}"/>
      <path d="M24 46 v3 M28 46 v3 M36 46 v3 M40 46 v3" stroke="${Y}" stroke-width="1.6"/>`,
    questions: [
      Q('Completa la frase di Hegel: «Ciò che è razionale è reale; ciò che è reale…»', '…è razionale', '…è materiale', '…è un\'illusione'),
      Q('Per Hegel la filosofia arriva sempre tardi, come la nottola di Minerva, cioè…', 'Una civetta che vola al tramonto', 'Un gallo che canta all\'alba', 'Un\'aquila che vola a mezzogiorno'),
    ],
  },
  {
    name: 'Schopenhauer', label: 'Scho\u00ADpen\u00ADhauer',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${PAPER}"/><rect x="10" y="6" width="44" height="4" rx="2" fill="${BROWN}"/><path d="M32 10 L18 46" stroke="${M}" stroke-width="2"/><circle cx="18" cy="48" r="7" fill="${GOLD}"/>
      <path d="M32 10 L46 46" stroke="${L}" stroke-width="1.4" stroke-dasharray="2 2"/><circle cx="46" cy="48" r="7" fill="none" stroke="${L}" stroke-width="1.4" stroke-dasharray="2 2"/>${text(18, 60, 5, R, 'DOLORE')}${text(46, 60, 5, M, 'NOIA')}`,
    questions: [
      Q('Per Schopenhauer la vita oscilla come un pendolo tra il dolore e…', 'La noia', 'La gioia', 'La rabbia'),
      Q('Come si intitola l\'opera principale di Schopenhauer?', 'Il mondo come volontà e rappresentazione', 'Così parlò Zarathustra', 'La Fenomenologia dello spirito'),
    ],
  },
  {
    name: 'Kierkegaard', label: 'Kierke\u00ADgaard',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${SKY}"/><path d="M28 60 L30 40 L10 28 M34 40 L54 26 M30 40 L34 40 L36 60" stroke="${SAND}" stroke-width="5" fill="none"/>
      <rect x="30" y="8" width="4" height="40" fill="${BROWN}"/><path d="M8 12 H30 V20 H8 L4 16 Z" fill="${R}"/><path d="M34 16 H56 L60 20 L56 24 H34 Z" fill="${B}"/>${text(19, 18.6, 6, W, 'AUT')}${text(46, 22.6, 6, W, 'AUT')}`,
    questions: [
      Q('Come si intitola il libro di Kierkegaard sulla scelta tra vita estetica e vita etica?', 'Aut-aut', 'Al di là del bene e del male', 'Essere e tempo'),
      Q('Per Kierkegaard l\'angoscia è «la vertigine della…»', '…libertà', '…ragione', '…paura'),
    ],
  },
  {
    name: 'Marx', label: 'Marx',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${SKY}"/><rect x="8" y="30" width="48" height="26" fill="${BROWN}"/><path d="M8 30 L20 22 V30 L32 22 V30 L44 22 V30 Z" fill="#6e4520"/>
      <rect x="44" y="8" width="8" height="22" fill="${M}"/><circle cx="50" cy="6" r="4" fill="${L}"/>${times(3, (i) => `<rect x="${14 + i * 13}" y="38" width="8" height="8" fill="${Y}"/>`)}`,
    questions: [
      Q('Completa la frase di Marx: «I filosofi hanno solo interpretato il mondo; ora si tratta di…»', '…trasformarlo', '…capirlo', '…dimenticarlo'),
      Q('Quale testo scrissero Marx ed Engels nel 1848?', 'Il Manifesto del Partito comunista', 'Il Contratto sociale', 'La Ricchezza delle nazioni'),
    ],
  },
  {
    name: 'Nietzsche', label: 'Nietz\u00ADsche',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${L}"/><rect x="29" y="26" width="6" height="32" rx="2" fill="${BROWN}" transform="rotate(30 32 42)"/>
      <rect x="18" y="10" width="28" height="14" rx="2" fill="${M}" transform="rotate(30 32 17)"/><path d="M8 50 L16 46 L14 54 Z M48 52 L56 48 L54 56 Z" fill="${G}"/>`,
    questions: [
      Q('Quale annuncio fa Nietzsche nella Gaia scienza?', '«Dio è morto»', '«Dio esiste»', '«L\'uomo è buono»'),
      Q('Il sottotitolo del Crepuscolo degli idoli dice che Nietzsche filosofa con…', 'Il martello', 'La spada', 'La penna d\'oca'),
    ],
  },
  {
    name: 'Wittgenstein', label: 'Wittgen\u00ADstein',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${PINK}"/><path d="M8 12 H56 V40 H28 L18 50 V40 H8 Z" fill="${W}"/>${text(32, 31, 14, G, '…')}
      <path d="M10 10 L54 42" stroke="${R}" stroke-width="3.4" stroke-linecap="round"/>`,
    questions: [
      Q('Come finisce il Tractatus di Wittgenstein? «Su ciò di cui non si può parlare…»', '…si deve tacere', '…si deve scrivere', '…si deve sognare'),
      Q('Completa: «I limiti del mio linguaggio significano i limiti del mio…»', '…mondo', '…pensiero politico', '…cuore'),
    ],
  },
  {
    name: 'Sartre', label: 'Sartre',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${BROWN}"/><circle cx="20" cy="28" r="10" fill="${SKY}" stroke="${K}" stroke-width="3"/><circle cx="44" cy="28" r="10" fill="${SKY}" stroke="${K}" stroke-width="3"/>
      <path d="M30 26 Q32 22 34 26" stroke="${K}" stroke-width="3" fill="none"/><path d="M10 26 L4 22 M54 26 L60 22" stroke="${K}" stroke-width="3"/><path d="M16 24 Q18 20 22 21 M40 24 Q42 20 46 21" stroke="${W}" stroke-width="1.6" fill="none"/>
      <rect x="22" y="44" width="14" height="10" rx="2" fill="${W}"/><path d="M36 46 Q42 48 36 52" stroke="${W}" stroke-width="2" fill="none"/>`,
    questions: [
      Q('Completa la frase di Sartre: «L\'uomo è condannato a essere…»', '…libero', '…felice', '…solo per sempre'),
      Q('Nella commedia A porte chiuse, Sartre scrive che l\'inferno sono…', 'Gli altri', 'I ricordi', 'Le regole'),
    ],
  },
  {
    name: 'Hannah Arendt', label: 'Arendt',
    art: `<rect x="4" y="4" width="56" height="56" rx="6" fill="${D}"/><rect x="12" y="10" width="40" height="44" rx="2" fill="${R}"/><rect x="12" y="10" width="5" height="44" fill="#a83d39"/>
      ${text(34, 26, 6, W, 'LA')}${text(34, 34, 6, W, 'BANALITÀ')}${text(34, 42, 6, W, 'DEL MALE')}`,
    questions: [
      Q('Hannah Arendt, seguendo il processo al nazista Eichmann, parlò della «banalità del…»', '…male', '…bene', '…potere'),
      Q('Come si intitola il grande libro di Hannah Arendt sui regimi di Hitler e Stalin?', 'Le origini del totalitarismo', 'Il secondo sesso', 'La società aperta e i suoi nemici'),
    ],
  },
];

export default {
  id: 'filosofia',
  name: 'Filosofia',
  emoji: '🦉',
  description: 'Le citazioni dei grandi filosofi, da Talete a Hannah Arendt',
  images: 'src/themes/filosofia/img',
  items,
};
