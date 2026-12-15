// Tema "Musica": strumenti, teoria e oggetti della musica. Disegni originali in SVG.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C, times, text } from './draw.js?v=13';

const { K, D, M, G, L, W, Y, R, B, B2, LEAF, BROWN, ORANGE, PAPER } = C;
const WOOD = '#b5743a';
const DWOOD = '#7a4a22';
const BRASS = '#e0b040';
const Q = (q, ...options) => ({ q, options, answer: 0 });
const staff = (y0 = 18, x1 = 6, x2 = 58) => times(5, (i) => `<rect x="${x1}" y="${y0 + i * 7}" width="${x2 - x1}" height="1.4" fill="${D}"/>`);
const note = (x, y, filled = true, stem = true, flags = 0) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="4.4" fill="${filled ? K : W}" stroke="${K}" stroke-width="2.2" transform="rotate(-20 ${x} ${y})"/>`
  + (stem ? `<rect x="${x + 4.4}" y="${y - 30}" width="2.2" height="30" fill="${K}"/>` : '')
  + times(flags, (i) => `<path d="M${x + 6.6} ${y - 30 + i * 7} C${x + 16} ${y - 24 + i * 7} ${x + 16} ${y - 14 + i * 7} ${x + 12} ${y - 10 + i * 7}" stroke="${K}" stroke-width="2.6" fill="none"/>`);
const strings = (n, x1, x2, y1, y2) => times(n, (i) => `<path d="M${x1 + (i * (x2 - x1)) / (n - 1)} ${y1} V${y2}" stroke="${L}" stroke-width=".8"/>`);

const items = [
  {
    name: 'Pianoforte', label: 'Pianoforte',
    art: `<path d="M4 20 H60 V46 H4 Z" fill="${D}"/>
      ${times(10, (i) => `<rect x="${6 + i * 5.2}" y="30" width="4.8" height="16" fill="${W}"/>`)}
      ${[0, 1, 3, 4, 5, 7, 8].map((i) => `<rect x="${9.6 + i * 5.2}" y="30" width="3" height="10" fill="${K}"/>`).join('')}
      <rect x="4" y="16" width="56" height="5" rx="2" fill="${K}"/><rect x="8" y="46" width="4" height="12" fill="${K}"/><rect x="52" y="46" width="4" height="12" fill="${K}"/>`,
    questions: [
      Q('Quanti tasti ha di solito un pianoforte moderno?', '88', '52', '100'),
      Q('Quando si preme un tasto del pianoforte, cosa colpisce le corde?', 'Un martelletto', 'Un archetto', 'Un plettro'),
    ],
  },
  {
    name: 'Chitarra', label: 'Chitarra',
    art: `<g transform="rotate(35 32 32)"><rect x="29" y="0" width="6" height="30" fill="${DWOOD}"/><rect x="27" y="-4" width="10" height="7" rx="2" fill="${DWOOD}"/>
      <path d="M32 26 C22 26 20 34 24 38 C16 40 16 56 32 58 C48 56 48 40 40 38 C44 34 42 26 32 26 Z" fill="${WOOD}"/>
      <circle cx="32" cy="40" r="4.5" fill="${K}"/><rect x="27" y="50" width="10" height="2.5" fill="${DWOOD}"/>${strings(4, 30.5, 33.5, 0, 51)}</g>`,
    questions: [
      Q('Quante corde ha la chitarra classica?', '6', '4', '12'),
      Q('Come si chiama il piccolo oggetto usato per pizzicare le corde?', 'Plettro', 'Archetto', 'Bacchetta'),
    ],
  },
  {
    name: 'Chitarra elettrica', label: 'Chitarra elettrica',
    art: `<g transform="rotate(35 32 32)"><rect x="29.5" y="0" width="5" height="32" fill="${DWOOD}"/><rect x="28" y="-4" width="8" height="7" rx="2" fill="${K}"/>
      <path d="M26 28 C18 24 16 32 20 38 C14 44 18 58 32 58 C46 58 50 46 44 40 C48 30 42 26 38 30 Z" fill="${R}"/>
      <rect x="27" y="38" width="10" height="3" fill="${K}"/><rect x="27" y="44" width="10" height="3" fill="${K}"/><circle cx="40" cy="52" r="1.8" fill="${L}"/>${strings(4, 31, 33, 0, 50)}</g>`,
    questions: [
      Q('Cosa serve alla chitarra elettrica per farsi sentire bene?', 'Un amplificatore', 'Una cassa più grande', 'Un archetto'),
      Q('Cosa sono i pickup della chitarra elettrica?', 'Magneti che trasformano la vibrazione delle corde in segnale elettrico', 'Le corde più grosse', 'Le chiavi per accordare'),
    ],
  },
  {
    name: 'Violino', label: 'Violino',
    art: `<g transform="rotate(-30 32 32)"><rect x="30" y="2" width="4" height="22" fill="${K}"/><circle cx="32" cy="3" r="3" fill="${DWOOD}"/>
      <path d="M32 22 C24 22 22 28 25 32 C22 34 22 36 25 38 C20 42 22 56 32 56 C42 56 44 42 39 38 C42 36 42 34 39 32 C42 28 40 22 32 22 Z" fill="${ORANGE}"/>
      <path d="M27 36 C26 38 27 40 26 42 M37 36 C38 38 37 40 38 42" stroke="${K}" stroke-width="1.2" fill="none"/><rect x="29" y="46" width="6" height="2" fill="${K}"/>${strings(4, 31, 33, 4, 47)}</g>
      <path d="M8 56 L58 18" stroke="${DWOOD}" stroke-width="2"/><path d="M10 58 L60 20" stroke="${PAPER}" stroke-width="1"/>`,
    questions: [
      Q('Con cosa si suona di solito il violino?', 'Con l\'archetto', 'Con le bacchette', 'Con il plettro'),
      Q('Quale celebre liutaio di Cremona costruiva violini?', 'Antonio Stradivari', 'Giuseppe Verdi', 'Antonio Vivaldi'),
    ],
  },
  {
    name: 'Violoncello', label: 'Violon­cello',
    art: `<rect x="30.5" y="2" width="3" height="20" fill="${K}"/><path d="M32 18 C22 18 20 26 24 30 C20 34 20 38 24 40 C16 44 18 58 32 58 C46 58 48 44 40 40 C44 38 44 34 40 30 C44 26 42 18 32 18 Z" fill="${WOOD}"/>
      <path d="M26 34 C25 37 26 40 25 43 M38 34 C39 37 38 40 39 43" stroke="${K}" stroke-width="1.2" fill="none"/><rect x="28" y="48" width="8" height="2" fill="${K}"/>
      <rect x="31" y="58" width="2" height="5" fill="${M}"/>${strings(4, 30.5, 33.5, 4, 49)}`,
    questions: [
      Q('Come si suona il violoncello?', 'Da seduti, appoggiandolo a terra tra le gambe', 'In piedi, appoggiato alla spalla', 'Soffiando'),
      Q('Qual è lo strumento più grave della famiglia degli archi?', 'Contrabbasso', 'Violino', 'Viola'),
    ],
  },
  {
    name: 'Arpa', label: 'Arpa',
    art: `<path d="M14 58 L18 6 C30 4 40 14 54 16 C50 22 46 24 42 24 L20 56 Z" fill="${BRASS}"/>
      <path d="M18 10 L18 56" stroke="${DWOOD}" stroke-width="5"/>
      ${times(8, (i) => `<path d="M${21 + i * 3} ${10 + i * 1.6} L${21 + i * 3} ${54 - i * 4}" stroke="${W}" stroke-width=".9"/>`)}
      <rect x="12" y="56" width="14" height="4" rx="1" fill="${DWOOD}"/>`,
    questions: [
      Q('L\'arpa è uno strumento a corde…', 'Pizzicate', 'Percosse', 'Strofinate con l\'archetto'),
      Q('Come cambia le note l\'arpa da concerto?', 'Con dei pedali', 'Con dei tasti', 'Con dei pistoni'),
    ],
  },
  {
    name: 'Flauto traverso', label: 'Flauto traverso',
    art: `<g transform="rotate(-25 32 32)"><rect x="2" y="29" width="60" height="6" rx="3" fill="${L}"/>
      <ellipse cx="12" cy="32" rx="2" ry="1.4" fill="${K}"/>${times(6, (i) => `<circle cx="${24 + i * 5.5}" cy="32" r="2.2" fill="${G}" stroke="${M}" stroke-width=".8"/>`)}
      <rect x="56" y="28" width="5" height="8" rx="1" fill="${G}"/></g>`,
    questions: [
      Q('Come si tiene il flauto traverso?', 'In orizzontale, di lato', 'In verticale davanti a sé', 'Appoggiato a terra'),
      Q('Il flauto traverso moderno è di metallo, ma appartiene alla famiglia dei…', 'Legni', 'Ottoni', 'Percussioni'),
    ],
  },
  {
    name: 'Flauto dolce', label: 'Flauto dolce',
    art: `<g transform="rotate(30 32 32)"><path d="M28 4 H36 V10 L35 56 C35 60 29 60 29 56 L28 10 Z" fill="#f3e2c0"/>
      <rect x="28" y="4" width="8" height="8" rx="2" fill="${WOOD}"/><rect x="30" y="12" width="4" height="2" fill="${K}"/>
      ${times(7, (i) => `<circle cx="32" cy="${20 + i * 5}" r="1.6" fill="${DWOOD}"/>`)}<rect x="28.5" y="54" width="7" height="4" fill="${WOOD}"/></g>`,
    questions: [
      Q('Il flauto dolce è uno strumento…', 'A fiato', 'A corde', 'A percussione'),
      Q('Quale nota si ottiene sul flauto dolce soprano chiudendo tutti i fori?', 'Do', 'La', 'Mi'),
    ],
  },
  {
    name: 'Clarinetto', label: 'Clari­netto',
    art: `<g transform="rotate(25 32 32)"><rect x="29" y="2" width="6" height="8" rx="2" fill="${K}"/><rect x="28" y="10" width="8" height="40" fill="${K}"/>
      <path d="M28 50 H36 L40 60 H24 Z" fill="${K}"/>${times(6, (i) => `<circle cx="32" cy="${16 + i * 5.5}" r="1.6" fill="${L}"/>`)}
      ${times(4, (i) => `<rect x="27" y="${14 + i * 9}" width="10" height="1.4" fill="${G}"/>`)}</g>`,
    questions: [
      Q('Cosa vibra quando si suona il clarinetto?', 'Un\'ancia singola', 'Un\'ancia doppia', 'Le labbra nel bocchino'),
      Q('Il clarinetto appartiene alla famiglia dei…', 'Legni', 'Ottoni', 'Archi'),
    ],
  },
  {
    name: 'Sassofono', label: 'Sasso­fono',
    art: `<path d="M26 4 L30 6 L28 12" stroke="${K}" stroke-width="3" fill="none"/>
      <path d="M28 10 C30 14 30 18 28 22 L24 44 C22 54 30 60 38 58 C46 56 48 50 48 44 L50 36 H58 L56 44 C54 54 46 62 36 62 C22 62 14 52 18 42 L22 22 C24 16 26 12 28 10 Z" fill="${BRASS}"/>
      ${times(5, (i) => `<circle cx="${24 - i * 0.6}" cy="${26 + i * 5}" r="2.2" fill="#c9922a"/>`)}<ellipse cx="54" cy="36" rx="5" ry="2.4" fill="#a06d1a"/>`,
    questions: [
      Q('Chi ha inventato il sassofono?', 'Adolphe Sax', 'Ludwig van Beethoven', 'Antonio Meucci'),
      Q('Il sassofono è di metallo ma appartiene ai legni perché…', 'Si suona con un\'ancia', 'È leggero', 'Ha molte chiavi'),
    ],
  },
  {
    name: 'Tromba', label: 'Tromba',
    art: `<path d="M4 30 H40 L58 20 V44 L40 34 H4 Z" fill="${BRASS}"/><rect x="2" y="28" width="5" height="8" rx="1.5" fill="#c9922a"/>
      <path d="M12 34 V42 H36 V34" stroke="${BRASS}" stroke-width="3.5" fill="none"/>
      ${times(3, (i) => `<rect x="${18 + i * 6}" y="20" width="3.5" height="16" fill="#c9922a"/><rect x="${17 + i * 6}" y="17" width="5.5" height="3.5" rx="1.5" fill="${L}"/>`)}`,
    questions: [
      Q('Quanti pistoni ha di solito la tromba?', '3', '5', '1'),
      Q('Come produce il suono chi suona la tromba?', 'Facendo vibrare le labbra nel bocchino', 'Con un\'ancia', 'Con un archetto'),
    ],
  },
  {
    name: 'Trombone', label: 'Trombone',
    art: `<path d="M4 22 H44 M4 34 H44 M4 22 V34" stroke="${BRASS}" stroke-width="3" fill="none"/>
      <path d="M18 28 H40 L58 16 V40 L40 28" fill="${BRASS}"/><path d="M44 22 V34" stroke="#c9922a" stroke-width="2"/>
      <rect x="14" y="42" width="34" height="3" fill="#c9922a"/><path d="M16 34 V42 M46 34 V42" stroke="#c9922a" stroke-width="2.5"/>`,
    questions: [
      Q('Cosa ha di speciale il trombone a tiro?', 'Una coulisse che si allunga e si accorcia', 'Tre pistoni', 'Una tastiera'),
      Q('Il trombone appartiene alla famiglia degli…', 'Ottoni', 'Legni', 'Archi'),
    ],
  },
  {
    name: 'Batteria', label: 'Batteria',
    art: `<path d="M8 14 L22 18 M56 12 L44 18" stroke="${M}" stroke-width="1.5"/><ellipse cx="12" cy="14" rx="10" ry="2.5" fill="${BRASS}"/><ellipse cx="52" cy="12" rx="10" ry="2.5" fill="${BRASS}"/>
      <rect x="20" y="16" width="12" height="9" rx="2" fill="${B}"/><rect x="34" y="16" width="12" height="9" rx="2" fill="${B}"/>
      <circle cx="32" cy="44" r="15" fill="${B}"/><circle cx="32" cy="44" r="11" fill="${W}"/>${text(32, 47, 6, B, 'DRUM')}
      <rect x="4" y="34" width="12" height="8" rx="2" fill="${B}"/><rect x="48" y="34" width="12" height="8" rx="2" fill="${B}"/>`,
    questions: [
      Q('Come si chiama il tamburo grande della batteria, suonato con il pedale?', 'Grancassa', 'Rullante', 'Timpano'),
      Q('I piatti della batteria sono strumenti…', 'A percussione', 'A fiato', 'A corde'),
    ],
  },
  {
    name: 'Triangolo', label: 'Triangolo',
    art: `<path d="M24 8 L44 48 H8 L20 24" stroke="${L}" stroke-width="4" fill="none" stroke-linejoin="round"/>
      <path d="M24 8 V2" stroke="${R}" stroke-width="1.5"/><path d="M40 14 L58 58" stroke="${G}" stroke-width="3" stroke-linecap="round"/>
      <path d="M48 32 C52 30 54 32 56 30 M50 38 C54 36 56 38 58 36" stroke="${Y}" stroke-width="1.5" fill="none"/>`,
    questions: [
      Q('Il triangolo è uno strumento a percussione a suono…', 'Indeterminato', 'Determinato, con note precise', 'Elettrico'),
      Q('Di che materiale è il triangolo?', 'Metallo', 'Legno', 'Plastica'),
    ],
  },
  {
    name: 'Xilofono', label: 'Xilofono',
    art: `<path d="M6 22 L58 30 M6 50 L58 42" stroke="${DWOOD}" stroke-width="3"/>
      ${times(8, (i) => `<rect x="${8 + i * 6.3}" y="${20 + i * 1}" width="5" height="${32 - i * 2}" rx="1.5" fill="${[R, ORANGE, Y, LEAF, '#3fa0a3', B, '#7a5cc8', '#c35cc8'][i]}"/>`)}
      <path d="M20 4 L30 22 M42 4 L36 20" stroke="${M}" stroke-width="2"/><circle cx="20" cy="4" r="3" fill="${R}"/><circle cx="42" cy="4" r="3" fill="${R}"/>`,
    questions: [
      Q('Di che materiale sono le lamine dello xilofono?', 'Legno', 'Vetro', 'Gomma'),
      Q('Come si suona lo xilofono?', 'Percuotendo le lamine con delle bacchette', 'Soffiando', 'Pizzicando'),
    ],
  },
  {
    name: 'Fisarmonica', label: 'Fisar­monica',
    art: `<rect x="2" y="12" width="14" height="42" rx="2" fill="${R}"/>${times(4, (r) => times(2, (c) => `<circle cx="${6 + c * 6}" cy="${18 + r * 9}" r="2" fill="${W}"/>`))}
      ${times(6, (i) => `<rect x="${16 + i * 5}" y="${12 + (i % 2) * 2}" width="5" height="${42 - (i % 2) * 4}" fill="${i % 2 ? K : D}"/>`)}
      <rect x="46" y="12" width="16" height="42" rx="2" fill="${R}"/>${times(7, (i) => `<rect x="${48}" y="${15 + i * 5.5}" width="12" height="4" fill="${W}"/>`)}`,
    questions: [
      Q('Cosa produce l\'aria nella fisarmonica?', 'Il mantice', 'Un compressore', 'Un pistone'),
      Q('Quale città delle Marche è famosa per le fisarmoniche?', 'Castelfidardo', 'Cremona', 'Fabriano'),
    ],
  },
  {
    name: 'Organo a canne', label: 'Organo',
    art: `${times(9, (i) => { const h = 40 - Math.abs(4 - i) * 6; return `<rect x="${6 + i * 5.8}" y="${44 - h}" width="4.6" height="${h}" fill="${L}"/><ellipse cx="${8.3 + i * 5.8}" cy="${38 - h / 2 + h / 2}" rx="1.6" ry="1" fill="${K}"/>`; })}
      <rect x="4" y="44" width="56" height="14" rx="2" fill="${DWOOD}"/>${times(8, (i) => `<rect x="${10 + i * 5.5}" y="48" width="4.5" height="5" fill="${W}"/>`)}`,
    questions: [
      Q('Nell\'organo a canne, cosa produce il suono?', 'L\'aria che passa nelle canne', 'Corde percosse', 'Lamine di legno'),
      Q('Dove si trova spesso un organo a canne?', 'In chiesa', 'Allo stadio', 'In palestra'),
    ],
  },
  {
    name: 'Mandolino', label: 'Mando­lino',
    art: `<g transform="rotate(35 32 32)"><rect x="29.5" y="0" width="5" height="26" fill="${DWOOD}"/><path d="M27 -4 H37 L36 4 H28 Z" fill="${DWOOD}"/>
      <ellipse cx="32" cy="42" rx="15" ry="18" fill="${WOOD}"/><circle cx="32" cy="36" r="4" fill="${K}"/><rect x="28" y="50" width="8" height="2" fill="${K}"/>${strings(4, 30.5, 33.5, 0, 51)}</g>`,
    questions: [
      Q('Quante corde ha il mandolino napoletano?', '8, in 4 coppie', '6', '4'),
      Q('Da quale Paese proviene il mandolino?', 'Italia', 'Spagna', 'Irlanda'),
    ],
  },
  {
    name: 'Armonica a bocca', label: 'Armonica',
    art: `<rect x="4" y="20" width="56" height="10" rx="2" fill="${L}"/><rect x="4" y="34" width="56" height="10" rx="2" fill="${L}"/>
      <rect x="4" y="29" width="56" height="6" fill="${DWOOD}"/>${times(10, (i) => `<rect x="${7 + i * 5.3}" y="30.5" width="3.4" height="3" fill="${K}"/>`)}
      ${text(32, 27.5, 6, M, 'BLUES')}`,
    questions: [
      Q('Come si suona l\'armonica a bocca?', 'Soffiando e aspirando aria', 'Pizzicando le corde', 'Battendo con le mani'),
      Q('Cosa vibra dentro l\'armonica?', 'Delle ance di metallo', 'Delle corde', 'Una pelle'),
    ],
  },
  {
    name: 'Maracas', label: 'Maracas',
    art: `<rect x="16" y="32" width="5" height="26" rx="2" fill="${DWOOD}" transform="rotate(-15 18 32)"/><rect x="42" y="32" width="5" height="26" rx="2" fill="${DWOOD}" transform="rotate(15 44 32)"/>
      <ellipse cx="18" cy="22" rx="11" ry="14" fill="${ORANGE}" transform="rotate(-15 18 22)"/><ellipse cx="46" cy="22" rx="11" ry="14" fill="${LEAF}" transform="rotate(15 46 22)"/>
      <path d="M10 22 C14 26 22 24 26 20 M38 20 C42 24 50 26 54 22" stroke="${Y}" stroke-width="2" fill="none"/>`,
    questions: [
      Q('Come si suonano le maracas?', 'Scuotendole', 'Soffiando', 'Pizzicandole'),
      Q('Da quale parte del mondo provengono le maracas?', 'America Latina', 'Scandinavia', 'Giappone'),
    ],
  },
  {
    name: 'Metronomo', label: 'Metro­nomo',
    art: `<path d="M22 4 H42 L54 58 H10 Z" fill="${WOOD}"/><path d="M26 10 H38 L44 44 H20 Z" fill="${PAPER}"/>
      ${times(6, (i) => `<rect x="30" y="${14 + i * 5}" width="4" height="1.2" fill="${M}"/>`)}
      <path d="M32 46 L42 12" stroke="${D}" stroke-width="2"/><rect x="38" y="20" width="5" height="4" fill="${D}" transform="rotate(16 40 22)"/><rect x="10" y="48" width="44" height="10" fill="${DWOOD}"/>`,
    questions: [
      Q('A cosa serve il metronomo?', 'A segnare il tempo con battiti regolari', 'Ad accordare gli strumenti', 'Ad amplificare il suono'),
      Q('Cosa indica la sigla BPM?', 'Battiti per minuto', 'Bassi per misura', 'Bemolli per melodia'),
    ],
  },
  {
    name: 'Diapason', label: 'Diapason',
    art: `<path d="M24 4 V30 C24 40 40 40 40 30 V4" stroke="${L}" stroke-width="5" fill="none"/><rect x="30" y="38" width="4" height="20" rx="2" fill="${G}"/>
      <path d="M14 10 C10 14 10 20 14 24 M50 10 C54 14 54 20 50 24" stroke="${B2}" stroke-width="2" fill="none"/>${text(32, 22, 7, M, 'La')}`,
    questions: [
      Q('A cosa serve il diapason?', 'A dare una nota di riferimento per accordare', 'A battere il tempo', 'A girare le pagine'),
      Q('Il diapason di riferimento dà la nota La a…', '440 Hz', '100 Hz', '1000 Hz'),
    ],
  },
  {
    name: 'Leggio', label: 'Leggio',
    art: `<path d="M8 6 H56 L52 32 H12 Z" fill="${K}"/><path d="M12 8 H52 L49 28 H15 Z" fill="${PAPER}"/>
      ${times(3, (i) => `<rect x="16" y="${12 + i * 5}" width="32" height="1" fill="${G}"/>`)}<ellipse cx="24" cy="17" rx="2" ry="1.4" fill="${K}"/><ellipse cx="36" cy="14" rx="2" ry="1.4" fill="${K}"/>
      <rect x="30" y="32" width="4" height="22" fill="${K}"/><path d="M14 60 L32 52 L50 60" stroke="${K}" stroke-width="3" fill="none"/>`,
    questions: [
      Q('A cosa serve il leggio?', 'A sostenere lo spartito', 'Ad amplificare la voce', 'A battere il tempo'),
      Q('Come si chiama il foglio con la musica scritta?', 'Spartito', 'Copione', 'Locandina'),
    ],
  },
  {
    name: 'Bacchetta del direttore', label: 'Bacchetta',
    art: `<path d="M10 54 L54 10" stroke="${W}" stroke-width="3" stroke-linecap="round"/><path d="M8 56 L18 46" stroke="${DWOOD}" stroke-width="6" stroke-linecap="round"/>
      <path d="M44 34 C50 36 54 42 52 48 M50 26 C58 30 62 40 58 50" stroke="${Y}" stroke-width="2" fill="none" stroke-dasharray="3 2"/>`,
    questions: [
      Q('Chi guida un\'orchestra?', 'Il direttore d\'orchestra', 'Il primo violino', 'Il regista'),
      Q('Come si chiama il famoso teatro dell\'opera di Milano?', 'Teatro alla Scala', 'Teatro San Carlo', 'Arena di Verona'),
    ],
  },
  {
    name: 'Pentagramma', label: 'Penta­gramma',
    art: `<rect x="2" y="10" width="60" height="44" rx="3" fill="${PAPER}"/>${staff(18, 6, 58)}${note(22, 39)}${note(40, 32)}`,
    questions: [
      Q('Quante linee ha il pentagramma?', '5', '4', '7'),
      Q('Quanti spazi ci sono tra le linee del pentagramma?', '4', '5', '6'),
    ],
  },
  {
    name: 'Chiave di violino', label: 'Chiave di violino',
    art: `<rect x="2" y="6" width="60" height="52" rx="3" fill="${PAPER}"/>${staff(16, 6, 58)}
      <path d="M34 54 C38 54 38 48 34 48 C30 48 30 54 34 56 C40 58 42 50 38 4 C34 4 30 10 32 20 L36 44 M36 26 C24 30 22 42 32 44 C42 46 44 32 34 32 C28 32 28 38 32 40"
        stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    questions: [
      Q('Come si chiama anche la chiave di violino?', 'Chiave di Sol', 'Chiave di Fa', 'Chiave di Do'),
      Q('Con la chiave di violino, quale nota è sulla seconda linea?', 'Sol', 'Mi', 'La'),
    ],
  },
  {
    name: 'Chiave di basso', label: 'Chiave di basso',
    art: `<rect x="2" y="6" width="60" height="52" rx="3" fill="${PAPER}"/>${staff(16, 6, 58)}
      <path d="M18 26 C18 16 36 14 38 26 C40 38 28 46 16 50" stroke="${K}" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <circle cx="20" cy="26" r="4" fill="${K}"/><circle cx="46" cy="22" r="2.4" fill="${K}"/><circle cx="46" cy="30" r="2.4" fill="${K}"/>`,
    questions: [
      Q('Come si chiama anche la chiave di basso?', 'Chiave di Fa', 'Chiave di Sol', 'Chiave di Do'),
      Q('Per quali note si usa la chiave di basso?', 'Per le note gravi', 'Per le note acute', 'Per le pause'),
    ],
  },
  {
    name: 'Semibreve', label: 'Semibreve',
    art: `<circle cx="32" cy="32" r="28" fill="${PAPER}"/><ellipse cx="32" cy="32" rx="16" ry="11" fill="${W}" stroke="${K}" stroke-width="6" transform="rotate(-20 32 32)"/>${text(32, 58, 7, M, '4/4')}`,
    questions: [
      Q('In un tempo di 4/4, quanti movimenti dura la semibreve?', '4', '2', '1'),
      Q('Quante minime ci sono in una semibreve?', '2', '4', '8'),
    ],
  },
  {
    name: 'Croma', label: 'Croma',
    art: `<circle cx="32" cy="32" r="28" fill="${PAPER}"/><g transform="translate(-4 10)">${note(28, 40, true, true, 1)}</g>`,
    questions: [
      Q('Quante crome ci sono in una semiminima?', '2', '4', '1'),
      Q('Com\'è fatta la croma?', 'Testa nera, gambo e una codetta', 'Testa bianca senza gambo', 'Testa nera e due codette'),
    ],
  },
  {
    name: 'Pausa', label: 'Pausa',
    art: `<circle cx="32" cy="32" r="28" fill="${PAPER}"/>
      <path d="M28 10 L38 22 C32 26 30 30 36 38 C28 36 26 42 32 52 C22 46 24 34 32 34 C28 30 26 26 32 22 Z" fill="${K}"/>`,
    questions: [
      Q('Cosa indica una pausa nella musica?', 'Un momento di silenzio', 'Una nota più forte', 'La fine del brano'),
      Q('Come si chiama il segno che allunga una nota della metà del suo valore?', 'Punto di valore', 'Legatura', 'Ritornello'),
    ],
  },
  {
    name: 'Diesis', label: 'Diesis',
    art: `<circle cx="32" cy="32" r="28" fill="${PAPER}"/>
      <path d="M26 12 V54 M38 10 V52" stroke="${K}" stroke-width="3.5"/><path d="M16 28 L48 20 M16 44 L48 36" stroke="${K}" stroke-width="6"/>`,
    questions: [
      Q('Cosa fa il diesis a una nota?', 'La alza di un semitono', 'La abbassa di un semitono', 'La rende più lunga'),
      Q('Quanti semitoni ci sono in un\'ottava?', '12', '7', '8'),
    ],
  },
  {
    name: 'Bemolle', label: 'Bemolle',
    art: `<circle cx="32" cy="32" r="28" fill="${PAPER}"/>
      <path d="M24 8 V52 C34 46 44 40 42 32 C40 26 30 28 24 36" stroke="${K}" stroke-width="4.5" fill="none" stroke-linejoin="round"/>`,
    questions: [
      Q('Cosa fa il bemolle a una nota?', 'La abbassa di un semitono', 'La alza di un semitono', 'La rende più lunga'),
      Q('Quale segno annulla il diesis o il bemolle?', 'Bequadro', 'Corona', 'Ritornello'),
    ],
  },
  {
    name: 'Note musicali', label: 'Note',
    art: `<path d="M20 46 V14 L50 6 V38" stroke="${K}" stroke-width="3.5" fill="none"/><path d="M20 14 L50 6 V14 L20 22 Z" fill="${K}"/>
      <ellipse cx="14" cy="47" rx="7.5" ry="5.5" fill="${B}" transform="rotate(-20 14 47)"/><ellipse cx="44" cy="39" rx="7.5" ry="5.5" fill="${B}" transform="rotate(-20 44 39)"/>
      ${text(32, 60, 7, M, 'do re mi')}`,
    questions: [
      Q('Quante sono le note musicali (do, re, mi…)?', '7', '5', '12'),
      Q('Chi diede il nome alle note nel Medioevo?', 'Guido d\'Arezzo', 'Wolfgang Amadeus Mozart', 'Leonardo da Vinci'),
    ],
  },
  {
    name: 'Disco in vinile', label: 'Vinile',
    art: `<circle cx="32" cy="32" r="28" fill="${K}"/>${[24, 20, 16].map((r) => `<circle cx="32" cy="32" r="${r}" fill="none" stroke="#3a3f4b" stroke-width=".8"/>`).join('')}
      <circle cx="32" cy="32" r="10" fill="${R}"/><circle cx="32" cy="32" r="2" fill="${W}"/><path d="M14 18 A22 22 0 0 1 26 11" stroke="${G}" stroke-width="1.5" fill="none" opacity=".7"/>`,
    questions: [
      Q('Come si chiama l\'apparecchio che legge i dischi in vinile?', 'Giradischi', 'Mangianastri', 'Lettore CD'),
      Q('A quanti giri al minuto gira un disco LP?', '33', '45', '78'),
    ],
  },
  {
    name: 'Musicassetta', label: 'Musicas­setta',
    art: `<rect x="3" y="12" width="58" height="40" rx="4" fill="${D}"/><rect x="10" y="17" width="44" height="22" rx="3" fill="${ORANGE}"/>
      <rect x="18" y="23" width="28" height="10" rx="5" fill="${K}"/><circle cx="24" cy="28" r="3.2" fill="${W}"/><circle cx="40" cy="28" r="3.2" fill="${W}"/>
      <path d="M16 52 L20 44 H44 L48 52" fill="${M}"/>`,
    questions: [
      Q('Su cosa è registrata la musica in una musicassetta?', 'Su un nastro magnetico', 'Su un disco ottico', 'Su una scheda di memoria'),
      Q('In quale decennio le musicassette si diffusero molto grazie ai lettori portatili?', 'Anni Ottanta', 'Anni Quaranta', 'Anni Duemiladieci'),
    ],
  },
  {
    name: 'Timpano', label: 'Timpano',
    art: `<ellipse cx="32" cy="22" rx="26" ry="8" fill="${PAPER}" stroke="${G}" stroke-width="1.5"/>
      <path d="M6 22 C6 40 18 50 32 50 C46 50 58 40 58 22 C58 28 46 30 32 30 C18 30 6 28 6 22 Z" fill="${BRASS}"/>
      <path d="M18 48 L14 60 M46 48 L50 60 M32 50 V60" stroke="${M}" stroke-width="2.5"/>
      <path d="M40 4 L30 18" stroke="${DWOOD}" stroke-width="2"/><circle cx="30" cy="18" r="3" fill="${PAPER}"/>`,
    questions: [
      Q('Perché il timpano può dare note precise?', 'Si accorda tendendo più o meno la pelle', 'È fatto di vetro', 'Ha delle corde'),
      Q('A quale famiglia appartengono i timpani?', 'Percussioni', 'Legni', 'Ottoni'),
    ],
  },
];

export default {
  id: 'musica',
  name: 'Musica',
  emoji: '🎵',
  description: 'Strumenti, note e segni musicali, con domande di educazione musicale',
  images: 'assets/themes/musica',
  items,
};
