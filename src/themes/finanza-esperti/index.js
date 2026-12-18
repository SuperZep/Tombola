// Tema "Educazione finanziaria – esperti": investimenti, credito, mercati e previdenza.
// Disegni originali in SVG, senza loghi di banche, borse, agenzie o criptovalute reali.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C, times, text, star } from '../draw.js?v=32';

const { K, D, M, G, L, W, Y, P, R, B, B2, SKY, LEAF, DLEAF, BROWN, ORANGE, PINK, PAPER } = C;
const GOLD = '#e0b040';
const Q = (q, ...options) => ({ q, options, answer: 0 });
const axes = `<path d="M8 6 V56 H60" stroke="${M}" stroke-width="2" fill="none"/>`;
const doc = (title, body = '') => `<rect x="12" y="4" width="40" height="56" rx="2" fill="${PAPER}" stroke="${G}" stroke-width="1.4"/>${text(32, 14, title.length > 9 ? 4.6 : 6, D, title)}${body}`;
const coin = (cx, cy, r, s = '€', c = GOLD) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.78}" fill="none" stroke="#c89a2c" stroke-width="${Math.max(1, r * 0.1)}"/>${text(cx, cy + r * 0.38, r * 1.05, '#8a6a1a', s)}`;
const candles = (data) => data.map(([x, o, c, h, l]) => `<path d="M${x} ${h} V${l}" stroke="${K}" stroke-width="1"/><rect x="${x - 2.5}" y="${Math.min(o, c)}" width="5" height="${Math.max(2, Math.abs(o - c))}" fill="${c < o ? P : R}"/>`).join('');

const items = [
  {
    name: 'Azione', label: 'Azione',
    art: `${doc('AZIONE', `<circle cx="32" cy="32" r="11" fill="none" stroke="${B}" stroke-width="2"/><path d="M32 21 V32 L41 26" stroke="${B}" stroke-width="2" fill="${B2}"/><rect x="18" y="48" width="28" height="1.6" fill="${G}"/><rect x="22" y="52" width="20" height="1.6" fill="${G}"/>`)}`,
    questions: [
      Q('Chi compra un\'azione di una società diventa…', 'Socio, proprietario di una piccola parte della società', 'Creditore della società', 'Dipendente della società'),
      Q('Come si chiama la parte di utile che una società distribuisce agli azionisti?', 'Dividendo', 'Cedola', 'Spread'),
    ],
  },
  {
    name: 'Obbligazione', label: 'Obbligazione',
    art: `${doc('OBBLIGAZIONE', `${times(3, (i) => `<rect x="16" y="${40 + i * 6}" width="32" height="4" rx="1" fill="${i % 2 ? Y : GOLD}" stroke="${D}" stroke-width=".6" stroke-dasharray="2 1"/>`)}<rect x="18" y="20" width="28" height="1.6" fill="${G}"/><rect x="18" y="25" width="22" height="1.6" fill="${G}"/><rect x="18" y="30" width="26" height="1.6" fill="${G}"/>`)}`,
    questions: [
      Q('Chi compra un\'obbligazione…', 'Presta denaro a chi l\'ha emessa', 'Diventa socio dell\'azienda', 'Compra una casa'),
      Q('Come si chiama l\'interesse pagato periodicamente da un\'obbligazione?', 'Cedola', 'Dividendo', 'Premio'),
    ],
  },
  {
    name: 'Borsa valori', label: 'Borsa valori',
    art: `${axes}${candles([[14, 44, 38, 48, 34], [22, 38, 42, 46, 34], [30, 40, 30, 42, 26], [38, 30, 24, 34, 20], [46, 24, 28, 30, 18], [54, 28, 14, 30, 10]])}`,
    questions: [
      Q('In quale città ha sede la Borsa italiana (Piazza Affari)?', 'Milano', 'Roma', 'Torino'),
      Q('Che cosa si compra e si vende in Borsa?', 'Strumenti finanziari come azioni e obbligazioni', 'Solo oro e argento', 'Prodotti alimentari al dettaglio'),
    ],
  },
  {
    name: 'Mercato toro', label: 'Mercato toro',
    art: `<ellipse cx="34" cy="38" rx="20" ry="13" fill="${BROWN}"/><circle cx="14" cy="30" r="10" fill="${BROWN}"/><path d="M8 22 Q2 14 8 8 M20 22 Q26 14 22 8" stroke="${PAPER}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="11" cy="29" r="1.4" fill="${K}"/><ellipse cx="12" cy="36" rx="4" ry="2.6" fill="${PINK}"/>${times(4, (i) => `<rect x="${20 + i * 8}" y="46" width="4" height="12" rx="1" fill="#6e4520"/>`)}<path d="M40 10 L50 4 L60 10" stroke="${P}" stroke-width="3" fill="none"/><path d="M50 4 V20" stroke="${P}" stroke-width="3"/>`,
    questions: [
      Q('Che cosa indica un mercato "toro" (bull market)?', 'Un periodo di prezzi in crescita', 'Un periodo di prezzi in calo', 'Un mercato chiuso per ferie'),
      Q('Perché si usa il toro come simbolo?', 'Perché attacca dal basso verso l\'alto con le corna', 'Perché è lento', 'Perché va in letargo'),
    ],
  },
  {
    name: 'Mercato orso', label: 'Mercato orso',
    art: `<ellipse cx="32" cy="40" rx="22" ry="14" fill="#5a3b22"/><circle cx="14" cy="30" r="10" fill="#5a3b22"/><circle cx="9" cy="21" r="3.4" fill="#5a3b22"/><circle cx="19" cy="21" r="3.4" fill="#5a3b22"/><ellipse cx="11" cy="33" rx="4" ry="3" fill="#e8c27a"/><circle cx="12" cy="28" r="1.4" fill="${K}"/>
      ${times(4, (i) => `<rect x="${18 + i * 9}" y="48" width="5" height="10" rx="2" fill="#4a2f1a"/>`)}<path d="M50 4 V18" stroke="${R}" stroke-width="3"/><path d="M42 11 L50 19 L58 11" stroke="${R}" stroke-width="3" fill="none"/>`,
    questions: [
      Q('Che cosa indica un mercato "orso" (bear market)?', 'Un periodo di prezzi in calo prolungato', 'Un periodo di forte crescita', 'Un mercato senza regole'),
      Q('Perché si usa l\'orso come simbolo?', 'Perché colpisce con la zampa dall\'alto verso il basso', 'Perché corre veloce', 'Perché vive in branco'),
    ],
  },
  {
    name: 'Diversificazione', label: 'Diversificazione',
    art: `${[[10, 12, R], [32, 8, B], [54, 12, P]].map(([x, y, c]) => `<path d="M${x - 9} ${y + 22} H${x + 9} L${x + 7} ${y + 34} H${x - 7} Z" fill="${BROWN}"/><ellipse cx="${x}" cy="${y + 16}" rx="5" ry="7" fill="${PAPER}" stroke="${G}" stroke-width=".8"/><rect x="${x - 2}" y="${y + 2}" width="4" height="6" rx="2" fill="${c}"/>`).join('')}
      <path d="M8 56 H56" stroke="${M}" stroke-width="2"/>${text(32, 54, 6, D, '1/3 · 1/3 · 1/3')}`,
    questions: [
      Q('Che cosa vuol dire diversificare un investimento?', 'Distribuire i soldi su prodotti diversi per ridurre il rischio', 'Mettere tutto su un solo titolo', 'Cambiare banca ogni anno'),
      Q('Quale proverbio riassume la diversificazione?', 'Non mettere tutte le uova nello stesso paniere', 'Chi va piano va sano e va lontano', 'Tra il dire e il fare c\'è di mezzo il mare'),
    ],
  },
  {
    name: 'Rischio e rendimento', label: 'Rischio e rendimento',
    art: `<path d="M32 10 V54" stroke="${M}" stroke-width="3"/><rect x="20" y="54" width="24" height="5" rx="2" fill="${M}"/><path d="M8 22 L56 14" stroke="${M}" stroke-width="3"/>
      <path d="M8 22 L2 38 H14 Z M56 14 L50 30 H62 Z" fill="none" stroke="${G}" stroke-width="1.2"/><path d="M2 38 Q8 44 14 38 Z" fill="${R}"/><path d="M50 30 Q56 36 62 30 Z" fill="${P}"/>${text(8, 34, 6, R, 'R')}${text(56, 26, 6, P, '%')}`,
    questions: [
      Q('In generale, un investimento con rendimento atteso più alto…', 'Comporta un rischio più alto', 'Non ha alcun rischio', 'Garantisce sempre il guadagno'),
      Q('Che cosa deve far sospettare un\'offerta che promette alti guadagni "senza rischi"?', 'Che possa essere una truffa', 'Che sia un\'ottima occasione', 'Che sia garantita dallo Stato'),
    ],
  },
  {
    name: 'Interesse composto', label: 'Interesse composto',
    art: `<path d="M4 52 Q24 40 60 46" stroke="${L}" stroke-width="6" fill="none"/><circle cx="14" cy="44" r="5" fill="${W}" stroke="${G}" stroke-width="1"/><circle cx="28" cy="38" r="9" fill="${W}" stroke="${G}" stroke-width="1"/><circle cx="46" cy="30" r="15" fill="${W}" stroke="${G}" stroke-width="1"/>${text(46, 35, 13, B, '%')}`,
    questions: [
      Q('Che cos\'è l\'interesse composto?', 'Gli interessi maturati producono a loro volta interessi', 'Un interesse che si paga una sola volta', 'Un interesse pagato in contanti'),
      Q('Con la "regola del 72", in quanti anni circa raddoppia un capitale al 6% annuo?', '12', '6', '72'),
    ],
  },
  {
    name: 'Banca centrale', label: 'Banca centrale',
    art: `<path d="M4 20 L32 4 L60 20 Z" fill="${B}"/><rect x="6" y="20" width="52" height="5" fill="${D}"/>${times(6, (i) => `<rect x="${9 + i * 8.6}" y="26" width="4.4" height="24" fill="${L}"/>`)}<rect x="4" y="50" width="56" height="8" fill="${D}"/>
      ${times(12, (i) => `<circle cx="${32 + 6.5 * Math.cos(i * Math.PI / 6)}" cy="${14 + 4 * Math.sin(i * Math.PI / 6)}" r=".9" fill="${Y}"/>`)}`,
    questions: [
      Q('In quale città ha sede la Banca centrale europea?', 'Francoforte', 'Bruxelles', 'Parigi'),
      Q('Quale tasso di inflazione ha come obiettivo la BCE nel medio periodo?', '2%', '0%', '10%'),
    ],
  },
  {
    name: 'Tassi di interesse', label: 'Tassi di interesse',
    art: `${axes}<path d="M10 46 H22 V36 H34 V28 H46 V16 H58" stroke="${R}" stroke-width="3" fill="none"/>${text(26, 20, 12, D, '%')}`,
    questions: [
      Q('Se la banca centrale alza i tassi di interesse, i prestiti e i mutui…', 'Diventano più costosi', 'Diventano gratuiti', 'Non cambiano mai'),
      Q('Perché le banche centrali alzano i tassi quando l\'inflazione è alta?', 'Per frenare la domanda e quindi i prezzi', 'Per far aumentare i prezzi', 'Per stampare più moneta'),
    ],
  },
  {
    name: 'Potere d\'acquisto', label: 'Potere d\'acquisto',
    art: `<path d="M12 22 H52 L48 58 H16 Z" fill="${PAPER}" stroke="${G}" stroke-width="1.6"/><path d="M22 22 Q22 8 32 8 Q42 8 42 22" stroke="${M}" stroke-width="2.4" fill="none"/>${text(32, 40, 10, D, '100 €')}<path d="M22 46 H42" stroke="${R}" stroke-width="2"/><path d="M38 42 L42 46 L38 50" stroke="${R}" stroke-width="2" fill="none"/>${text(32, 55, 7, R, '97 €')}`,
    questions: [
      Q('Il conto rende l\'1% e l\'inflazione è al 3%: che cosa succede al potere d\'acquisto?', 'Diminuisce', 'Aumenta', 'Resta uguale'),
      Q('Quale istituto misura ufficialmente l\'inflazione in Italia?', 'L\'ISTAT', 'La CONSOB', 'L\'INPS'),
    ],
  },
  {
    name: 'Spread', label: 'Spread',
    art: `${axes}<path d="M10 40 Q24 30 36 34 T58 20" stroke="${B}" stroke-width="2.6" fill="none"/><path d="M10 48 Q24 44 36 46 T58 42" stroke="${M}" stroke-width="2.6" fill="none"/><path d="M50 24 V40" stroke="${R}" stroke-width="2"/><path d="M47 27 L50 23 L53 27 M47 37 L50 41 L53 37" stroke="${R}" stroke-width="2" fill="none"/>`,
    questions: [
      Q('Che cosa misura lo spread BTP-Bund?', 'La differenza di rendimento tra titoli di Stato italiani e tedeschi a 10 anni', 'Il prezzo dell\'oro', 'La differenza tra due stipendi'),
      Q('Se lo spread sale molto, che cosa succede di solito?', 'Lo Stato italiano paga interessi più alti sul debito', 'Le tasse si azzerano', 'L\'euro sparisce'),
    ],
  },
  {
    name: 'Mutuo', label: 'Mutuo',
    art: `<path d="M8 30 L32 10 L56 30" fill="${R}"/><rect x="12" y="30" width="40" height="28" fill="${PAPER}" stroke="${G}" stroke-width="1"/><rect x="28" y="42" width="9" height="16" fill="${BROWN}"/><rect x="16" y="36" width="8" height="8" fill="${SKY}"/><rect x="41" y="36" width="8" height="8" fill="${SKY}"/>
      ${coin(50, 14, 8)}`,
    questions: [
      Q('Che cos\'è un mutuo?', 'Un prestito a lungo termine, di solito per comprare casa', 'Un conto di risparmio', 'Un tipo di azione'),
      Q('Con un mutuo a tasso variabile, la rata…', 'Può cambiare in base all\'andamento dei tassi di mercato', 'Resta sempre uguale', 'Diminuisce sempre'),
    ],
  },
  {
    name: 'TAEG', label: 'TAN e TAEG',
    art: `${doc('PRESTITO', `${text(32, 27, 6.5, M, 'TAN 5,9%')}${text(32, 42, 7, R, 'TAEG 7,8%')}<rect x="16" y="32" width="32" height="1" fill="${G}"/><rect x="16" y="50" width="32" height="1.6" fill="${G}"/>`)}`,
    questions: [
      Q('Che cosa comprende il TAEG di un finanziamento?', 'Tutti i costi: interessi, spese e commissioni', 'Solo gli interessi', 'Solo le tasse'),
      Q('Per confrontare due prestiti, quale indicatore conviene guardare?', 'Il TAEG', 'Il colore del contratto', 'Il numero di pagine'),
    ],
  },
  {
    name: 'Fondo comune', label: 'Fondo comune',
    art: `<path d="M8 26 H56 L50 58 H14 Z" fill="${B2}"/><path d="M6 26 H58" stroke="${D}" stroke-width="3"/>${coin(20, 18, 7)}${coin(32, 12, 7)}${coin(44, 18, 7)}${text(32, 46, 10, W, 'FONDO')}`,
    questions: [
      Q('Che cos\'è un fondo comune di investimento?', 'Un patrimonio di molti risparmiatori gestito da professionisti', 'Un conto corrente cointestato', 'Un prestito tra amici'),
      Q('Che cosa sono le commissioni di gestione di un fondo?', 'I costi pagati ogni anno a chi gestisce il fondo', 'Gli interessi guadagnati', 'Le tasse sulla casa'),
    ],
  },
  {
    name: 'ETF', label: 'ETF',
    art: `<rect x="6" y="10" width="52" height="44" rx="4" fill="${D}"/>${times(8, (i) => `<rect x="${11 + i * 5.6}" y="${46 - (8 + ((i * 7) % 20))}" width="4" height="${8 + ((i * 7) % 20)}" fill="${[B2, P, Y, R][i % 4]}"/>`)}<path d="M10 40 L22 32 L32 36 L54 18" stroke="${W}" stroke-width="2" fill="none"/>${text(32, 20, 7, W, 'INDICE')}`,
    questions: [
      Q('Che cosa fa di solito un ETF?', 'Replica l\'andamento di un indice di mercato', 'Garantisce un rendimento fisso', 'Presta soldi alle famiglie'),
      Q('Perché molti ETF hanno costi bassi?', 'Perché sono a gestione passiva', 'Perché non hanno rischi', 'Perché sono pagati dallo Stato'),
    ],
  },
  {
    name: 'Pensione', label: 'Pensione',
    art: `<path d="M18 6 H46 M18 58 H46" stroke="${BROWN}" stroke-width="4"/><path d="M20 8 Q20 26 32 32 Q20 38 20 56 H44 Q44 38 32 32 Q44 26 44 8 Z" fill="${SKY}" stroke="${M}" stroke-width="1.4"/><path d="M24 14 H40 Q38 24 32 28 Q26 24 24 14 Z" fill="#e8c27a"/><path d="M24 54 Q32 44 40 54 Z" fill="#e8c27a"/><path d="M32 30 V46" stroke="#e8c27a" stroke-width="1.4"/>`,
    questions: [
      Q('Quale ente gestisce la pensione pubblica della maggior parte dei lavoratori italiani?', 'L\'INPS', 'La Banca d\'Italia', 'Il Comune'),
      Q('Con il sistema contributivo, da che cosa dipende soprattutto la pensione?', 'Dai contributi versati durante la vita lavorativa', 'Dall\'ultimo stipendio soltanto', 'Dall\'età dei figli'),
    ],
  },
  {
    name: 'Fondo pensione', label: 'Fondo pensione',
    art: `<path d="M32 58 V30" stroke="${BROWN}" stroke-width="4"/><path d="M32 34 Q14 32 12 14 Q30 14 32 34 Z" fill="${LEAF}"/><path d="M32 30 Q50 26 52 8 Q34 10 32 30 Z" fill="${DLEAF}"/>${coin(20, 52, 7)}${coin(44, 52, 7)}`,
    questions: [
      Q('A che cosa serve un fondo pensione?', 'Ad aggiungere una pensione integrativa a quella pubblica', 'A sostituire lo stipendio', 'A pagare il mutuo'),
      Q('Come si chiama in Italia la previdenza aggiuntiva a quella pubblica?', 'Previdenza complementare', 'Previdenza obbligatoria', 'Assistenza sanitaria'),
    ],
  },
  {
    name: 'Criptovaluta', label: 'Criptovaluta',
    art: `<circle cx="32" cy="32" r="26" fill="${ORANGE}"/><circle cx="32" cy="32" r="20" fill="none" stroke="#c96a10" stroke-width="2"/>${times(6, (i) => `<path d="M${32 + 20 * Math.cos(i * Math.PI / 3)} ${32 + 20 * Math.sin(i * Math.PI / 3)} L${32 + 27 * Math.cos(i * Math.PI / 3)} ${32 + 27 * Math.sin(i * Math.PI / 3)}" stroke="${W}" stroke-width="1.6"/>`)}
      <rect x="22" y="22" width="20" height="20" rx="3" fill="none" stroke="${W}" stroke-width="2.4"/><rect x="28" y="28" width="8" height="8" fill="${W}"/>`,
    questions: [
      Q('Qual è un rischio tipico delle criptovalute?', 'Il loro valore può cambiare moltissimo in poco tempo', 'Sono garantite dalla BCE', 'Hanno un rendimento fisso'),
      Q('Le criptovalute più diffuse sono emesse da…', 'Nessuna banca centrale', 'La Banca d\'Italia', 'Il Ministero dell\'Economia'),
    ],
  },
  {
    name: 'Blockchain', label: 'Blockchain',
    art: `${[[4, 22], [24, 22], [44, 22]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="16" height="16" rx="2" fill="${[B, B2, B][i]}"/><rect x="${x + 4}" y="${y + 4}" width="8" height="2" fill="${W}"/><rect x="${x + 4}" y="${y + 8}" width="6" height="2" fill="${W}"/>`).join('')}
      <path d="M20 30 H24 M40 30 H44" stroke="${M}" stroke-width="3"/>${times(2, (i) => `<rect x="${19 + i * 20}" y="27" width="6" height="6" rx="3" fill="none" stroke="${D}" stroke-width="1.6"/>`)}`,
    questions: [
      Q('Che cos\'è una blockchain?', 'Un registro digitale distribuito, fatto di blocchi collegati', 'Un tipo di cassaforte', 'Una carta di credito'),
      Q('Perché è difficile modificare un blocco già registrato in una blockchain?', 'Perché ogni blocco è collegato al precedente e il registro è condiviso', 'Perché è scritto a mano', 'Perché è conservato in banca'),
    ],
  },
  {
    name: 'Bolla speculativa', label: 'Bolla speculativa',
    art: `<circle cx="32" cy="28" r="22" fill="${SKY}" opacity=".7" stroke="${B2}" stroke-width="2"/><path d="M20 18 Q24 12 30 12" stroke="${W}" stroke-width="3" fill="none" stroke-linecap="round"/>${text(32, 36, 14, D, '€↑')}<path d="M44 52 L50 58 M52 50 L60 52 M48 46 L54 42" stroke="${R}" stroke-width="2.4" stroke-linecap="round"/>`,
    questions: [
      Q('Che cos\'è una bolla speculativa?', 'Un aumento dei prezzi molto oltre il valore reale, che poi crolla', 'Un risparmio molto prudente', 'Un aumento degli stipendi'),
      Q('Quale fiore fu al centro di una famosa bolla speculativa in Olanda nel Seicento?', 'Il tulipano', 'La rosa', 'Il girasole'),
    ],
  },
  {
    name: 'Crisi finanziaria', label: 'Crisi finanziaria',
    art: `${axes}<path d="M10 14 L22 18 L30 12 L38 24 L44 22 L58 52" stroke="${R}" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M52 48 L58 54 L60 46" stroke="${R}" stroke-width="3" fill="none"/>`,
    questions: [
      Q('Da quale settore partì la grande crisi finanziaria del 2008?', 'Dai mutui subprime negli Stati Uniti', 'Dal turismo in Europa', 'Dall\'agricoltura in Asia'),
      Q('In che anno avvenne il grande crollo di Wall Street?', '1929', '1969', '1999'),
    ],
  },
  {
    name: 'PIL', label: 'PIL',
    art: `<rect x="4" y="38" width="12" height="20" fill="${B2}"/><rect x="19" y="30" width="12" height="28" fill="${B}"/><rect x="34" y="22" width="12" height="36" fill="${B2}"/><rect x="49" y="12" width="12" height="46" fill="${B}"/>${text(20, 16, 12, D, 'PIL')}`,
    questions: [
      Q('Che cosa misura il PIL?', 'Il valore dei beni e servizi finali prodotti in un Paese in un anno', 'I soldi depositati nelle banche', 'Il numero di abitanti'),
      Q('Come si chiama una fase in cui il PIL cala per almeno due trimestri di fila?', 'Recessione', 'Espansione', 'Inflazione'),
    ],
  },
  {
    name: 'Debito pubblico', label: 'Debito pubblico',
    art: `<path d="M4 22 L32 8 L60 22 Z" fill="${G}"/><rect x="8" y="22" width="48" height="30" fill="${L}"/>${times(4, (i) => `<rect x="${13 + i * 11}" y="26" width="5" height="22" fill="${W}"/>`)}<rect x="4" y="52" width="56" height="6" fill="${M}"/>${text(32, 20, 8, R, '−')}`,
    questions: [
      Q('Che cos\'è il debito pubblico?', 'L\'insieme dei debiti dello Stato verso chi gli ha prestato denaro', 'Quello che i cittadini devono alle banche', 'Le tasse non pagate'),
      Q('Quale limite al rapporto debito/PIL prevede il Trattato di Maastricht?', '60%', '3%', '100%'),
    ],
  },
  {
    name: 'Rating', label: 'Rating',
    art: `<rect x="4" y="14" width="56" height="36" rx="4" fill="${D}"/>${text(32, 40, 20, Y, 'AAA')}${times(3, (i) => `<polygon points="${star(20 + i * 12, 10, 5, 2.2)}" fill="${GOLD}"/>`)}`,
    questions: [
      Q('Che cosa esprime il rating di uno Stato o di un\'azienda?', 'Il giudizio sulla sua capacità di restituire i debiti', 'Il numero di dipendenti', 'La qualità dei prodotti'),
      Q('Qual è il voto di rating più alto?', 'AAA', 'BBB', 'C'),
    ],
  },
  {
    name: 'Liquidità', label: 'Liquidità',
    art: `<path d="M32 4 Q52 30 52 40 A20 20 0 0 1 12 40 Q12 30 32 4 Z" fill="${SKY}" stroke="${B2}" stroke-width="2"/>${text(32, 48, 18, B, '€')}<path d="M20 36 Q20 30 24 26" stroke="${W}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    questions: [
      Q('Che cosa vuol dire che un investimento è "liquido"?', 'Si può trasformare in contanti velocemente e senza perdite', 'Rende sempre molto', 'È fatto di metalli preziosi'),
      Q('Quale di questi beni è in genere meno liquido?', 'Una casa', 'Il saldo del conto corrente', 'I contanti'),
    ],
  },
  {
    name: 'Tasso di cambio', label: 'Tasso di cambio',
    art: `${coin(18, 20, 13, '€')}${coin(46, 44, 13, '$', '#9fc79a')}<path d="M36 12 Q50 12 50 26" stroke="${D}" stroke-width="2.6" fill="none"/><path d="M46 22 L50 28 L54 22" stroke="${D}" stroke-width="2.6" fill="none"/><path d="M28 52 Q14 52 14 38" stroke="${D}" stroke-width="2.6" fill="none"/><path d="M10 42 L14 36 L18 42" stroke="${D}" stroke-width="2.6" fill="none"/>`,
    questions: [
      Q('Che cos\'è il tasso di cambio?', 'Il prezzo di una valuta espresso in un\'altra valuta', 'L\'interesse di un conto', 'Lo sconto in un negozio'),
      Q('A quante lire corrispondeva un euro al momento del passaggio?', '1.936,27', '1.000', '100'),
    ],
  },
  {
    name: 'Oro', label: 'Oro',
    art: `${[[6, 38], [30, 38], [18, 22]].map(([x, y]) => `<path d="M${x + 4} ${y} H${x + 24} L${x + 28} ${y + 16} H${x} Z" fill="${GOLD}"/><path d="M${x + 4} ${y} H${x + 24} L${x + 22} ${y + 4} H${x + 6} Z" fill="${Y}"/>`).join('')}<polygon points="${star(52, 12, 5, 2)}" fill="${Y}"/>`,
    questions: [
      Q('Perché l\'oro è chiamato "bene rifugio"?', 'Perché tende a mantenere valore nei periodi di crisi', 'Perché si conserva solo in cassaforte', 'Perché non ha mai oscillazioni'),
      Q('In quale unità si quota di solito il prezzo dell\'oro?', 'In once', 'In litri', 'In metri'),
    ],
  },
  {
    name: 'Polizza vita', label: 'Polizza vita',
    art: `<path d="M32 4 L54 12 V30 Q54 48 32 58 Q10 48 10 30 V12 Z" fill="${B}"/><path d="M32 22 Q28 16 23 19 Q18 23 22 29 L32 40 L42 29 Q46 23 41 19 Q36 16 32 22 Z" fill="${W}"/>`,
    questions: [
      Q('Come si chiama la somma che l\'assicurato paga alla compagnia?', 'Premio', 'Cedola', 'Dividendo'),
      Q('A che cosa serve una polizza vita "caso morte"?', 'A proteggere economicamente la famiglia dell\'assicurato', 'A guadagnare in Borsa', 'A pagare meno tasse sulla casa'),
    ],
  },
  {
    name: 'Credito al consumo', label: 'Pagare a rate',
    art: `<rect x="6" y="10" width="52" height="44" rx="4" fill="${W}" stroke="${G}" stroke-width="1.6"/><rect x="6" y="10" width="52" height="9" rx="4" fill="${ORANGE}"/>${times(12, (i) => `<rect x="${11 + (i % 4) * 11.5}" y="${24 + Math.floor(i / 4) * 9.5}" width="9" height="7" rx="1" fill="${i < 5 ? ORANGE : L}"/>`)}${text(32, 17, 6, W, 'RATE')}`,
    questions: [
      Q('Che cosa conviene verificare prima di comprare qualcosa a rate?', 'Il costo totale e se si potranno pagare tutte le rate', 'Solo l\'importo della prima rata', 'Il colore del contratto'),
      Q('Che cos\'è il "compra ora, paga dopo" (BNPL)?', 'Una forma di credito che divide il pagamento in rate', 'Uno sconto immediato', 'Un regalo del negozio'),
    ],
  },
  {
    name: 'Centrale rischi', label: 'Affidabilità creditizia',
    art: `<path d="M8 46 A24 24 0 0 1 56 46" stroke="${L}" stroke-width="10" fill="none"/><path d="M8 46 A24 24 0 0 1 18 27" stroke="${R}" stroke-width="10" fill="none"/><path d="M18 27 A24 24 0 0 1 46 27" stroke="${Y}" stroke-width="10" fill="none"/><path d="M46 27 A24 24 0 0 1 56 46" stroke="${P}" stroke-width="10" fill="none"/>
      <path d="M32 46 L46 32" stroke="${K}" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="46" r="4" fill="${K}"/>`,
    questions: [
      Q('Chi gestisce in Italia la Centrale dei rischi, che raccoglie i dati sui crediti?', 'La Banca d\'Italia', 'L\'Agenzia delle Entrate', 'L\'INPS'),
      Q('Che cosa può succedere se si pagano in ritardo le rate di un prestito?', 'Diventa più difficile ottenere nuovi prestiti', 'La banca regala gli interessi', 'Non succede nulla'),
    ],
  },
  {
    name: 'Consulente finanziario', label: 'Consulente finanziario',
    art: `<circle cx="22" cy="18" r="9" fill="${ORANGE}"/><path d="M8 50 Q8 30 22 30 Q36 30 36 50 Z" fill="${D}"/><path d="M22 30 L19 40 L22 46 L25 40 Z" fill="${R}"/>
      <rect x="34" y="26" width="26" height="22" rx="2" fill="${PAPER}" stroke="${G}" stroke-width="1"/><path d="M38 42 L44 36 L48 39 L56 30" stroke="${P}" stroke-width="2" fill="none"/><rect x="2" y="50" width="60" height="4" rx="2" fill="${BROWN}"/>`,
    questions: [
      Q('Quale autorità vigila sui mercati finanziari in Italia?', 'La CONSOB', 'La FIGC', 'L\'ISTAT'),
      Q('Che cosa è bene controllare prima di affidarsi a un consulente finanziario?', 'Che sia iscritto all\'albo dei consulenti (OCF)', 'Che abbia un\'auto costosa', 'Che prometta guadagni garantiti'),
    ],
  },
  {
    name: 'Profilo di rischio', label: 'Profilo di rischio',
    art: `${doc('QUESTIONARIO', `${times(4, (i) => `<rect x="17" y="${22 + i * 9}" width="5" height="5" rx="1" fill="none" stroke="${M}" stroke-width="1.2"/><rect x="25" y="${23 + i * 9}" width="${20 - (i % 2) * 6}" height="2" fill="${G}"/>`)}<path d="M17 24 L19 26 L23 21 M17 42 L19 44 L23 39" stroke="${P}" stroke-width="1.8" fill="none"/>`)}`,
    questions: [
      Q('A che cosa serve il questionario sul profilo dell\'investitore (MiFID)?', 'A capire conoscenze, obiettivi e tolleranza al rischio del cliente', 'A calcolare le tasse', 'A scegliere il colore della carta'),
      Q('Che cos\'è l\'orizzonte temporale di un investimento?', 'Per quanto tempo si pensa di tenere investiti i soldi', 'L\'orario di apertura della Borsa', 'La data di scadenza della carta'),
    ],
  },
  {
    name: 'Schema Ponzi', label: 'Schema Ponzi',
    art: `${times(4, (r) => times(r + 1, (i) => `<circle cx="${32 - r * 7 + i * 14}" cy="${12 + r * 14}" r="5" fill="${r === 0 ? R : G}"/>`))}<path d="M32 18 L25 26 M32 18 L39 26" stroke="${M}" stroke-width="1.4"/>${text(32, 62, 7, R, '!')}`,
    questions: [
      Q('Come funziona uno schema Ponzi?', 'I guadagni dei vecchi investitori sono pagati con i soldi dei nuovi', 'Investe solo in titoli di Stato', 'È un fondo pensione pubblico'),
      Q('Che cosa succede a uno schema Ponzi quando smettono di arrivare nuovi soldi?', 'Crolla e molti perdono i loro risparmi', 'Diventa più sicuro', 'Viene rimborsato dallo Stato'),
    ],
  },
  {
    name: 'Garanzia dei depositi', label: 'Garanzia dei depositi',
    art: `<path d="M32 4 L56 12 V30 Q56 48 32 60 Q8 48 8 30 V12 Z" fill="${P}"/><path d="M32 10 L50 16 V30 Q50 44 32 54 Q14 44 14 30 V16 Z" fill="${W}" opacity=".25"/>${text(32, 32, 9, W, '100.000')}${text(32, 44, 12, W, '€')}`,
    questions: [
      Q('Fino a quale cifra sono garantiti i depositi di un correntista in caso di crisi della sua banca?', '100.000 € per banca', '10.000 €', 'Senza nessun limite'),
      Q('Come si chiama il fondo che in Italia tutela i depositi bancari?', 'Fondo interbancario di tutela dei depositi', 'Fondo pensione', 'Fondo comune'),
    ],
  },
  {
    name: 'Investimento sostenibile', label: 'Investimenti ESG',
    art: `<circle cx="32" cy="32" r="26" fill="${SKY}"/><path d="M14 22 Q24 14 30 22 Q28 32 18 34 Q10 30 14 22 Z M36 34 Q46 30 52 38 Q46 50 38 48 Q32 42 36 34 Z" fill="${LEAF}"/><path d="M40 6 Q60 10 56 32 Q42 28 40 6 Z" fill="${DLEAF}"/>${text(32, 58, 8, D, 'ESG')}`,
    questions: [
      Q('Che cosa indica la sigla ESG?', 'Criteri ambientali, sociali e di buon governo', 'Euro, Sterlina e Dollaro', 'Entrate, Spese e Guadagni'),
      Q('Che cos\'è il "greenwashing"?', 'Presentarsi come sostenibili senza esserlo davvero', 'Un fondo che investe in boschi', 'Un lavaggio ecologico dei conti'),
    ],
  },
];


export default {
  id: 'finanza-esperti',
  name: 'Finanza: esperti',
  emoji: '📈',
  description: 'Investimenti, credito, mercati e previdenza',
  images: 'src/themes/finanza-esperti/img',
  items,
};
