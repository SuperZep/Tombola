// Tema "Economia politica" per l'Istituto tecnico economico (ITE): scarsità e
// sistemi economici, domanda e offerta, forme di mercato, contabilità nazionale,
// moneta e banche, Keynes e i classici, ciclo economico, commercio internazionale
// e finanza pubblica (spesa, imposte, bilancio e debito dello Stato).
// Disegni originali in SVG.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C, times, text, rows } from '../draw.js?v=31';

const { K, D, M, G, L, W, Y, P, R, B, B2, V, SKY, LEAF, DLEAF, BROWN, ORANGE, PINK, PAPER, SAND, SEA } = C;
const Q = (q, ...options) => ({ q, options, answer: 0 });
const GOLD = '#e0b040';
const axes = `<rect x="4" y="4" width="56" height="56" rx="4" fill="${W}"/><path d="M10 8 V54 H58" stroke="${M}" stroke-width="2" fill="none"/>`;
const coin = (cx, cy, r, s = '€') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${GOLD}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.78}" fill="none" stroke="#c89a2c" stroke-width="${Math.max(1, r * 0.1)}"/>${text(cx, cy + r * 0.38, r * 1.05, '#8a6a1a', s)}`;
const doc = (title, body = '') => `<rect x="12" y="4" width="40" height="56" rx="2" fill="${PAPER}" stroke="${G}" stroke-width="1.4"/>${text(32, 14, title.length > 9 ? 4.6 : 6.5, D, title)}${body}`;
const building = (title, roof = R) => `<path d="M4 20 L32 6 L60 20 Z" fill="${roof}"/><rect x="8" y="20" width="48" height="6" fill="${G}"/>${text(32, 25, 5, W, title)}
  ${times(4, (i) => `<rect x="${12 + i * 12.5}" y="26" width="5" height="24" fill="${PAPER}"/>`)}<rect x="6" y="50" width="52" height="5" fill="${G}"/><rect x="3" y="55" width="58" height="4" fill="${M}"/>`;
const bars = (hs, colors) => hs.map((h, i) => `<rect x="${14 + i * 9}" y="${54 - h}" width="6" height="${h}" fill="${colors[i % colors.length]}"/>`).join('');
const globe = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${SEA}"/><path d="M${cx - r * 0.6} ${cy - r * 0.5} C${cx - r * 0.2} ${cy - r * 0.8} ${cx + r * 0.1} ${cy - r * 0.3} ${cx - r * 0.2} ${cy} C${cx - r * 0.5} ${cy + r * 0.2} ${cx - r * 0.9} ${cy} ${cx - r * 0.6} ${cy - r * 0.5} Z M${cx + r * 0.2} ${cy + r * 0.1} C${cx + r * 0.6} ${cy - r * 0.2} ${cx + r * 0.9} ${cy + r * 0.2} ${cx + r * 0.6} ${cy + r * 0.6} C${cx + r * 0.3} ${cy + r * 0.8} ${cx} ${cy + r * 0.5} ${cx + r * 0.2} ${cy + r * 0.1} Z" fill="${LEAF}"/>`;

const items = [
  {
    name: 'Scarsità', label: 'Scarsità',
    art: `<path d="M6 30 H58 L52 58 H12 Z" fill="${BROWN}"/><path d="M6 30 H58" stroke="#6e4620" stroke-width="3"/>${times(4, (i) => `<path d="M${14 + i * 12} 34 V56" stroke="#6e4620" stroke-width="1.4"/>`)}
      <circle cx="32" cy="22" r="9" fill="${R}"/><path d="M32 13 C32 9 34 7 36 6" stroke="${BROWN}" stroke-width="2" fill="none"/><path d="M34 10 C38 6 42 8 42 9 C38 11 36 11 34 10 Z" fill="${LEAF}"/>`,
    questions: [
      Q('L\'economia politica studia come usare risorse…', 'Scarse per soddisfare bisogni illimitati', 'Infinite per bisogni limitati', 'Gratuite che non servono a nessuno'),
      Q('Cos\'è il costo opportunità?', 'Il valore della migliore alternativa a cui si rinuncia', 'Il prezzo in saldo di un bene', 'Il costo della manodopera'),
    ],
  },
  {
    name: 'Mercato', label: 'Mercato',
    art: `${times(6, (i) => `<path d="M${4 + i * 9.3} 10 H${13.3 + i * 9.3} V20 C${13.3 + i * 9.3} 26 ${4 + i * 9.3} 26 ${4 + i * 9.3} 20 Z" fill="${i % 2 ? W : R}"/>`)}
      <rect x="8" y="22" width="3" height="34" fill="${BROWN}"/><rect x="53" y="22" width="3" height="34" fill="${BROWN}"/><rect x="4" y="38" width="56" height="8" rx="1" fill="${BROWN}"/>
      <circle cx="18" cy="34" r="4" fill="${ORANGE}"/><circle cx="27" cy="34" r="4" fill="${R}"/><circle cx="36" cy="34" r="4" fill="${Y}"/><circle cx="45" cy="34" r="4" fill="${V}"/>`,
    questions: [
      Q('In un\'economia di mercato chi decide cosa e quanto produrre?', 'Le scelte di imprese e consumatori, attraverso i prezzi', 'Solo lo Stato con un piano', 'Il caso'),
      Q('Come si chiama il sistema in cui convivono il mercato e l\'intervento dello Stato?', 'Sistema a economia mista', 'Sistema collettivista', 'Sistema feudale'),
    ],
  },
  {
    name: 'Domanda', label: 'Domanda',
    art: `${axes}<path d="M14 12 C24 34 36 44 56 48" stroke="${B}" stroke-width="3.4" fill="none"/>${text(52, 40, 10, B, 'D')}${text(16, 12, 6, M, 'P')}`,
    questions: [
      Q('Di solito, se il prezzo di un bene aumenta, la quantità domandata…', 'Diminuisce', 'Aumenta', 'Resta sempre uguale'),
      Q('Nel grafico prezzo-quantità, la curva di domanda di solito è…', 'Decrescente', 'Crescente', 'Verticale'),
    ],
  },
  {
    name: 'Offerta', label: 'Offerta',
    art: `${axes}<path d="M14 50 C26 46 40 32 54 12" stroke="${R}" stroke-width="3.4" fill="none"/>${text(46, 14, 10, R, 'O')}`,
    questions: [
      Q('Di solito, se il prezzo di un bene aumenta, la quantità offerta dalle imprese…', 'Aumenta', 'Diminuisce', 'Diventa zero'),
      Q('Se aumentano i costi di produzione, la curva di offerta si sposta…', 'Verso sinistra (si offre meno)', 'Verso destra (si offre di più)', 'Non si sposta mai'),
    ],
  },
  {
    name: 'Prezzo di equilibrio', label: 'Equilibrio',
    art: `${axes}<path d="M14 12 C24 30 40 42 56 48" stroke="${B}" stroke-width="3" fill="none"/><path d="M14 50 C26 46 40 30 54 12" stroke="${R}" stroke-width="3" fill="none"/>
      <path d="M10 37 H32 V54" stroke="${M}" stroke-width="1.2" stroke-dasharray="2 2" fill="none"/><circle cx="32.5" cy="37" r="4" fill="${Y}" stroke="${D}" stroke-width="1"/>`,
    questions: [
      Q('Il prezzo di equilibrio è quello in cui…', 'La quantità domandata è uguale alla quantità offerta', 'Lo Stato fissa il prezzo più alto', 'Le imprese non vendono nulla'),
      Q('Se il prezzo è più alto di quello di equilibrio si forma…', 'Un eccesso di offerta (merce invenduta)', 'Un eccesso di domanda', 'Il tutto esaurito'),
    ],
  },
  {
    name: 'Elasticità', label: 'Elasticità',
    art: `<rect x="6" y="4" width="52" height="6" rx="2" fill="${M}"/>${times(7, (i) => `<ellipse cx="32" cy="${15 + i * 5}" rx="14" ry="3" fill="none" stroke="${i % 2 ? G : L}" stroke-width="2.4"/>`)}
      <rect x="20" y="48" width="24" height="12" rx="2" fill="${D}"/>${text(32, 57, 7, W, 'kg')}`,
    questions: [
      Q('La domanda di un bene è rigida (anelastica) quando…', 'La quantità cambia poco anche se il prezzo cambia molto', 'La quantità cambia moltissimo per piccole variazioni di prezzo', 'Il bene è gratuito'),
      Q('Quale di questi beni ha di solito una domanda rigida?', 'Il sale', 'Le crociere di lusso', 'I gioielli'),
    ],
  },
  {
    name: 'Utilità marginale', label: 'Utilità',
    art: `${[0, 1, 2].map((i) => `<path d="M${10 + i * 16} 56 L${16 + i * 16} 30 L${22 + i * 16} 56 Z" fill="${SAND}"/><circle cx="${16 + i * 16}" cy="${26 - i * 0}" r="${7 - i * 1.8}" fill="${[PINK, Y, B2][i]}"/>`).join('')}
      ${text(16, 14, 8, P, '+++')}${text(32, 14, 8, ORANGE, '++')}${text(48, 14, 8, R, '+')}`,
    questions: [
      Q('Cosa dice la legge dell\'utilità marginale decrescente?', 'Ogni dose in più di un bene dà meno soddisfazione della precedente', 'Più si consuma un bene, più ogni dose soddisfa', 'Tutte le dosi danno la stessa soddisfazione'),
      Q('Come si chiamano i beni che si usano insieme, come l\'auto e la benzina?', 'Complementari', 'Succedanei', 'Inferiori'),
    ],
  },
  {
    name: 'Costi di produzione', label: 'Costi',
    art: `<rect x="12" y="4" width="40" height="56" rx="4" fill="${D}"/><rect x="16" y="8" width="32" height="12" rx="1" fill="${V}"/>${text(46, 17, 7, D, '1.250', 800).replace('text-anchor="middle"', 'text-anchor="end"')}
      ${times(4, (r) => times(4, (c) => `<rect x="${16 + c * 8.3}" y="${24 + r * 8.6}" width="6.3" height="6.3" rx="1" fill="${c === 3 ? ORANGE : G}"/>`))}`,
    questions: [
      Q('I costi fissi sono quelli che…', 'Non cambiano al variare della quantità prodotta, come l\'affitto', 'Crescono con ogni pezzo prodotto', 'Riguardano solo le materie prime'),
      Q('Cos\'è il costo marginale?', 'Il costo per produrre un\'unità in più', 'Il costo totale diviso per le unità prodotte', 'Il costo della pubblicità'),
    ],
  },
  {
    name: 'Concorrenza perfetta', label: 'Concor\u00ADrenza',
    art: `${times(3, (r) => times(3, (c) => `<path d="M${6 + c * 18} ${14 + r * 16} L${14 + c * 18} ${6 + r * 16} L${22 + c * 18} ${14 + r * 16} Z" fill="${R}"/><rect x="${8 + c * 18}" y="${14 + r * 16}" width="12" height="7" fill="${SAND}"/>`))}`,
    questions: [
      Q('Quale situazione descrive la concorrenza perfetta?', 'Molte imprese vendono un prodotto uguale e nessuna può decidere il prezzo', 'Una sola impresa vende il prodotto', 'Poche imprese si mettono d\'accordo'),
      Q('In concorrenza perfetta ogni impresa è "price taker", cioè…', 'Accetta il prezzo fissato dal mercato', 'Fissa il prezzo che vuole', 'Non paga le tasse'),
    ],
  },
  {
    name: 'Monopolio', label: 'Monopolio',
    art: `<rect x="20" y="16" width="24" height="42" fill="${B}"/>${times(5, (r) => `<rect x="25" y="${20 + r * 7}" width="5" height="4" fill="${SKY}"/><rect x="34" y="${20 + r * 7}" width="5" height="4" fill="${SKY}"/>`)}
      <path d="M20 14 L22 4 L27 10 L32 2 L37 10 L42 4 L44 14 Z" fill="${GOLD}"/><rect x="4" y="56" width="56" height="3" fill="${M}"/>`,
    questions: [
      Q('Cos\'è il monopolio?', 'Un mercato con una sola impresa che vende un bene senza sostituti stretti', 'Un mercato con moltissime imprese', 'Un mercato senza compratori'),
      Q('Rispetto alla concorrenza perfetta, di solito il monopolista…', 'Vende una quantità minore a un prezzo più alto', 'Vende di più a un prezzo più basso', 'Regala i suoi prodotti'),
    ],
  },
  {
    name: 'Oligopolio', label: 'Oligopolio',
    art: `${[[6, 22, R], [24, 10, B], [42, 18, P]].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="16" height="${58 - y}" fill="${c}"/>${times(Math.floor((50 - y) / 7), (r) => `<rect x="${x + 4}" y="${y + 4 + r * 7}" width="8" height="3.5" fill="${SKY}"/>`)}`).join('')}<rect x="2" y="56" width="60" height="3" fill="${M}"/>`,
    questions: [
      Q('L\'oligopolio è un mercato con…', 'Poche grandi imprese', 'Una sola impresa', 'Infinite piccole imprese'),
      Q('Come si chiama un accordo tra imprese per fissare insieme i prezzi?', 'Cartello', 'Franchising', 'Dumping'),
    ],
  },
  {
    name: 'Antitrust', label: 'Antitrust',
    art: `<circle cx="26" cy="26" r="18" fill="${SKY}" stroke="${D}" stroke-width="4"/><rect x="38" y="40" width="22" height="8" rx="4" fill="${D}" transform="rotate(45 41 42)"/>
      ${text(26, 33, 18, B, '€')}<path d="M14 14 L38 38" stroke="${R}" stroke-width="3"/>`,
    questions: [
      Q('In Italia quale autorità vigila sulla concorrenza e sul mercato?', 'L\'Autorità garante della concorrenza e del mercato (AGCM)', 'L\'ISTAT', 'La Corte dei conti'),
      Q('Cosa vieta la normativa antitrust?', 'Le intese e gli abusi di posizione dominante che limitano la concorrenza', 'La pubblicità in televisione', 'Le esportazioni'),
    ],
  },
  {
    name: 'PIL', label: 'PIL',
    art: `${axes}${bars([10, 16, 14, 24, 32], [B, B2])}<path d="M16 40 L26 34 L34 36 L44 26 L54 16" stroke="${P}" stroke-width="2.4" fill="none"/>${text(24, 18, 10, D, 'PIL')}`,
    questions: [
      Q('Cosa misura il PIL (prodotto interno lordo)?', 'Il valore dei beni e servizi finali prodotti in un Paese in un anno', 'Il numero di abitanti', 'Il debito dello Stato'),
      Q('Il PIL reale, a differenza del PIL nominale…', 'Elimina l\'effetto dell\'aumento dei prezzi', 'Comprende anche il lavoro in nero', 'Conta solo l\'agricoltura'),
    ],
  },
  {
    name: 'Inflazione', label: 'Inflazione',
    art: `<ellipse cx="32" cy="24" rx="20" ry="21" fill="${R}"/><path d="M28 44 L36 44 L32 48 Z" fill="${R}"/><path d="M32 48 C28 54 36 56 32 62" stroke="${M}" stroke-width="1.2" fill="none"/>
      ${text(32, 32, 22, W, '€')}<path d="M54 18 L58 8 L62 18 M58 8 V30" stroke="${D}" stroke-width="2" fill="none"/>`,
    questions: [
      Q('Cos\'è l\'inflazione?', 'Un aumento generale e continuo dei prezzi', 'Una diminuzione generale dei prezzi', 'Un aumento della disoccupazione'),
      Q('Quale tasso di inflazione cerca di mantenere la BCE nel medio periodo?', 'Il 2%', 'Il 10%', 'Lo 0% esatto'),
    ],
  },
  {
    name: 'Disoccupazione', label: 'Disoc\u00ADcupati',
    art: `<rect x="16" y="8" width="32" height="26" rx="4" fill="${D}"/><rect x="12" y="34" width="40" height="7" rx="3" fill="${M}"/><rect x="30" y="41" width="4" height="12" fill="${G}"/>
      <path d="M18 58 L30 52 H34 L46 58" stroke="${G}" stroke-width="3" fill="none"/>${text(32, 26, 16, Y, '?')}`,
    questions: [
      Q('Il tasso di disoccupazione è il rapporto tra i disoccupati e…', 'Le forze di lavoro (occupati più disoccupati)', 'L\'intera popolazione, bambini compresi', 'I soli pensionati'),
      Q('La disoccupazione frizionale è dovuta…', 'Al tempo necessario per passare da un lavoro a un altro', 'A una grave crisi economica', 'Al lavoro troppo faticoso'),
    ],
  },
  {
    name: 'Moneta', label: 'Moneta',
    art: `${times(4, (i) => `<ellipse cx="22" cy="${54 - i * 6}" rx="14" ry="5" fill="${GOLD}" stroke="#c89a2c" stroke-width="1"/>`)}${coin(44, 22, 14)}`,
    questions: [
      Q('Quali sono le funzioni della moneta?', 'Mezzo di scambio, unità di conto e riserva di valore', 'Solo oggetto da collezione', 'Solo pagare le tasse'),
      Q('Cos\'è il baratto?', 'Lo scambio diretto di beni senza usare la moneta', 'Un prestito di denaro', 'Un tipo di banconota'),
    ],
  },
  {
    name: 'Banca centrale europea', label: 'BCE',
    art: `<rect x="14" y="10" width="36" height="48" fill="${B}"/>${times(6, (r) => times(4, (c) => `<rect x="${18 + c * 8}" y="${14 + r * 7}" width="4" height="4" fill="${SKY}"/>`))}
      <circle cx="32" cy="22" r="11" fill="${Y}"/>${text(32, 28, 16, B, '€')}<rect x="4" y="56" width="56" height="3" fill="${M}"/>`,
    questions: [
      Q('In quale città ha sede la Banca centrale europea?', 'Francoforte', 'Roma', 'Bruxelles'),
      Q('Qual è l\'obiettivo principale della BCE?', 'La stabilità dei prezzi', 'Riscuotere le tasse', 'Decidere gli stipendi dei lavoratori'),
    ],
  },
  {
    name: 'Tasso di interesse', label: 'Tassi',
    art: `<circle cx="32" cy="34" r="26" fill="${ORANGE}"/>${text(28, 46, 32, W, '%')}<path d="M48 26 V6 M42 12 L48 4 L54 12" stroke="${D}" stroke-width="3.4" fill="none"/>`,
    questions: [
      Q('Se la BCE alza i tassi di interesse, di solito…', 'I prestiti costano di più e l\'inflazione tende a scendere', 'I prestiti diventano più economici', 'I prezzi salgono subito'),
      Q('Una politica monetaria espansiva consiste nel…', 'Ridurre i tassi e aumentare la moneta in circolazione', 'Aumentare le imposte', 'Tagliare la spesa pubblica'),
    ],
  },
  {
    name: 'Banca', label: 'Banca',
    art: building('BANCA', D),
    questions: [
      Q('Qual è la funzione principale di una banca commerciale?', 'Raccogliere il risparmio e concedere prestiti', 'Stampare le banconote', 'Fare le leggi'),
      Q('Chi emette le banconote in euro?', 'La BCE e le banche centrali nazionali dell\'Eurosistema', 'Le banche commerciali', 'I Comuni'),
    ],
  },
  {
    name: 'Consumi', label: 'Consumi',
    art: `<path d="M4 10 H12 L18 40 H52 L58 18 H15" stroke="${M}" stroke-width="3" fill="none"/><path d="M15 20 H56 L51 38 H19 Z" fill="${L}"/>
      <rect x="22" y="12" width="9" height="14" rx="1" fill="${R}"/><rect x="33" y="8" width="8" height="18" rx="1" fill="${Y}"/><circle cx="48" cy="18" r="6" fill="${V}"/>
      <circle cx="22" cy="50" r="5" fill="${D}"/><circle cx="48" cy="50" r="5" fill="${D}"/>`,
    questions: [
      Q('Cosa indica la propensione marginale al consumo?', 'Quanta parte di un euro di reddito in più viene spesa in consumi', 'Il prezzo medio dei beni', 'Le tasse pagate'),
      Q('Secondo Keynes, quando il reddito aumenta, i consumi…', 'Aumentano, ma meno del reddito', 'Diminuiscono', 'Aumentano più del reddito'),
    ],
  },
  {
    name: 'Risparmio', label: 'Risparmio',
    art: `<ellipse cx="30" cy="38" rx="24" ry="18" fill="${PINK}"/><circle cx="52" cy="36" r="7" fill="${PINK}"/><ellipse cx="55" cy="36" rx="3" ry="4" fill="#e07c9c"/>
      <path d="M16 22 L20 12 L26 22 Z" fill="${PINK}"/><circle cx="42" cy="30" r="2" fill="${K}"/><rect x="22" y="22" width="14" height="3" rx="1.5" fill="#a85a74"/>
      <rect x="14" y="52" width="6" height="8" fill="${PINK}"/><rect x="36" y="52" width="6" height="8" fill="${PINK}"/>${coin(29, 10, 7)}`,
    questions: [
      Q('In economia, cos\'è il risparmio?', 'La parte del reddito che non viene consumata', 'La spesa per beni di lusso', 'Le imposte pagate allo Stato'),
      Q('Se la propensione marginale al consumo è 0,8, quella al risparmio è…', '0,2', '0,8', '1,8'),
    ],
  },
  {
    name: 'Investimenti', label: 'Investi\u00ADmenti',
    art: `<path d="M4 58 V30 L18 38 V30 L32 38 V30 L46 38 V14 H58 V58 Z" fill="${M}"/><rect x="48" y="4" width="8" height="10" fill="${G}"/>
      ${times(3, (i) => `<rect x="${8 + i * 14}" y="44" width="8" height="6" fill="${Y}"/>`)}<circle cx="56" cy="4" r="3" fill="${L}"/>`,
    questions: [
      Q('In macroeconomia, cosa sono gli investimenti?', 'Gli acquisti di beni capitali, come macchinari e impianti, da parte delle imprese', 'L\'acquisto di azioni da parte di una famiglia', 'La spesa per le vacanze'),
      Q('Cosa dice il moltiplicatore keynesiano?', 'Un aumento della spesa fa crescere il reddito di più della spesa iniziale', 'Ogni investimento riduce il reddito', 'Gli investimenti non hanno effetti'),
    ],
  },
  {
    name: 'Keynes', label: 'Keynes',
    art: `<rect x="10" y="6" width="44" height="52" rx="3" fill="${DLEAF}"/><rect x="14" y="6" width="3" height="52" fill="${K}"/>${text(35, 22, 8, Y, 'KEYNES')}
      <path d="M26 34 H44 M24 40 H46" stroke="${Y}" stroke-width="1.4"/>${text(35, 52, 8, Y, '1936')}`,
    questions: [
      Q('Secondo Keynes, durante una crisi lo Stato dovrebbe…', 'Aumentare la spesa pubblica per sostenere la domanda', 'Non intervenire mai', 'Alzare subito le imposte'),
      Q('Qual è l\'opera più famosa di Keynes (1936)?', 'Teoria generale dell\'occupazione, dell\'interesse e della moneta', 'La ricchezza delle nazioni', 'Il capitale'),
    ],
  },
  {
    name: 'Adam Smith', label: 'Adam Smith',
    art: `<rect x="10" y="6" width="44" height="52" rx="3" fill="${BROWN}"/><rect x="14" y="6" width="3" height="52" fill="#5a3a1a"/>${text(35, 20, 8, GOLD, 'SMITH')}
      <path transform="translate(0 -3)" d="M28 44 V30 C28 28 31 28 31 30 V40 M31 38 V27 C31 25 34 25 34 27 V38 M34 38 V28 C34 26 37 26 37 28 V39 M37 39 V31 C37 29 40 29 40 31 V44 C40 50 36 52 32 52 C28 52 25 48 23 44 L21 39 C20 37 23 36 24 38 L28 44" stroke="${W}" stroke-width="1.4" stroke-dasharray="2 1.4" fill="none"/>${text(35, 55, 5, GOLD, '1776')}`,
    questions: [
      Q('Cosa intende Adam Smith con la "mano invisibile"?', 'Chi persegue il proprio interesse nel mercato finisce per favorire il benessere di tutti', 'Lo Stato decide prezzi e quantità', 'Le banche centrali stampano moneta'),
      Q('Adam Smith è considerato il padre della scuola…', 'Classica', 'Keynesiana', 'Monetarista'),
    ],
  },
  {
    name: 'Ciclo economico', label: 'Ciclo',
    art: `${axes}<path d="M12 40 C20 20 26 20 32 34 C38 48 44 48 50 30 C53 22 56 20 58 20" stroke="${B}" stroke-width="3.4" fill="none"/>
      <circle cx="22" cy="25" r="3" fill="${V}"/><circle cx="41" cy="45" r="3" fill="${R}"/>`,
    questions: [
      Q('Quali sono le fasi del ciclo economico?', 'Espansione, crisi, recessione e ripresa', 'Primavera, estate, autunno e inverno', 'Produzione, vendita e consegna'),
      Q('Si parla di recessione "tecnica" quando il PIL…', 'Diminuisce per almeno due trimestri di fila', 'Cresce dell\'1%', 'Resta uguale per un mese'),
    ],
  },
  {
    name: 'Commercio internazionale', label: 'Export',
    art: `<path d="M4 40 H60 L52 54 H12 Z" fill="${R}"/><rect x="10" y="28" width="12" height="12" fill="${B}"/><rect x="22" y="28" width="12" height="12" fill="${Y}"/><rect x="34" y="28" width="12" height="12" fill="${P}"/>
      <rect x="16" y="16" width="12" height="12" fill="${ORANGE}"/><rect x="28" y="16" width="12" height="12" fill="${B2}"/><rect x="48" y="22" width="8" height="18" fill="${W}"/>
      <path d="M2 58 C10 54 14 62 22 58 C30 54 34 62 42 58 C50 54 54 62 62 58" stroke="${SEA}" stroke-width="3" fill="none"/>`,
    questions: [
      Q('Secondo la teoria dei costi comparati di Ricardo, a un Paese conviene…', 'Specializzarsi nei beni in cui è relativamente più efficiente', 'Produrre tutto da solo', 'Non commerciare con l\'estero'),
      Q('Cosa sono i dazi doganali?', 'Imposte sulle merci che passano la frontiera, soprattutto importate', 'Aiuti agli esportatori', 'Prestiti tra Stati'),
    ],
  },
  {
    name: 'Bilancia dei pagamenti', label: 'Bilan\u00ADcia',
    art: `${globe(32, 32, 20)}<path d="M4 18 C14 2 34 0 46 8" stroke="${V}" stroke-width="3" fill="none"/><path d="M46 8 L40 4 M46 8 L42 14" stroke="${V}" stroke-width="3"/>
      <path d="M60 46 C50 62 30 64 18 56" stroke="${R}" stroke-width="3" fill="none"/><path d="M18 56 L24 60 M18 56 L22 50" stroke="${R}" stroke-width="3"/>`,
    questions: [
      Q('Cosa registra la bilancia dei pagamenti?', 'Tutte le transazioni economiche tra i residenti di un Paese e il resto del mondo', 'Le entrate e le spese dello Stato', 'I conti di una famiglia'),
      Q('Se le esportazioni di merci superano le importazioni, la bilancia commerciale è…', 'In attivo (surplus)', 'In passivo (deficit)', 'Sempre in pareggio'),
    ],
  },
  {
    name: 'Tasso di cambio', label: 'Cambio',
    art: `${coin(18, 22, 14)}${coin(46, 42, 14, '$')}<path d="M36 12 C46 12 52 18 52 26" stroke="${D}" stroke-width="2.6" fill="none"/><path d="M52 26 L48 20 M52 26 L56 21" stroke="${D}" stroke-width="2.6"/>
      <path d="M28 52 C18 52 12 46 12 38" stroke="${D}" stroke-width="2.6" fill="none"/><path d="M12 38 L8 44 M12 38 L16 43" stroke="${D}" stroke-width="2.6"/>`,
    questions: [
      Q('Cos\'è il tasso di cambio?', 'Il prezzo di una moneta espresso in un\'altra moneta', 'Il tasso di interesse dei mutui', 'Una tassa sui viaggi'),
      Q('Se l\'euro si deprezza rispetto al dollaro, i prodotti europei per gli americani…', 'Diventano più convenienti', 'Diventano più cari', 'Non si possono più comprare'),
    ],
  },
  {
    name: 'Spesa pubblica', label: 'Spesa Stato',
    art: `<rect x="6" y="18" width="52" height="40" fill="${W}" stroke="${G}" stroke-width="1.2"/><rect x="20" y="6" width="24" height="14" fill="${W}" stroke="${G}" stroke-width="1.2"/>
      <rect x="29" y="8" width="6" height="10" fill="${R}"/><rect x="27" y="10" width="10" height="6" fill="${R}"/>${times(2, (r) => times(5, (c) => `<rect x="${10 + c * 9.5}" y="${24 + r * 12}" width="6" height="7" fill="${SKY}"/>`))}
      <rect x="27" y="46" width="10" height="12" fill="${B}"/>`,
    questions: [
      Q('Quali sono esempi di spesa pubblica?', 'Sanità, istruzione e pensioni', 'La spesa al supermercato di una famiglia', 'Gli acquisti di un\'impresa privata'),
      Q('I beni pubblici puri, come la difesa nazionale, sono…', 'Non escludibili e non rivali: ne godono tutti insieme', 'Venduti al prezzo di mercato', 'Riservati a chi paga di più'),
    ],
  },
  {
    name: 'Imposte e tasse', label: 'Imposte',
    art: `${doc('IMPOSTE', `${[0, 1, 2, 3].map((i) => `<rect x="16" y="${20 + i * 7}" width="20" height="2" fill="${G}"/><rect x="38" y="${19 + i * 7}" width="10" height="4" fill="${W}" stroke="${G}" stroke-width=".8"/>`).join('')}<circle cx="40" cy="52" r="6" fill="${R}" opacity=".85"/>${text(40, 54.5, 6, W, '€')}`)}`,
    questions: [
      Q('Qual è la differenza tra imposta e tassa?', 'L\'imposta si paga senza un servizio in cambio, la tassa per un servizio pubblico richiesto', 'Sono la stessa cosa', 'La tassa la pagano solo le imprese'),
      Q('Secondo l\'articolo 53 della Costituzione, tutti concorrono alle spese pubbliche in ragione della loro…', 'Capacità contributiva', 'Età', 'Regione di residenza'),
    ],
  },
  {
    name: 'IRPEF', label: 'IRPEF',
    art: `${doc('IRPEF', `${rows(17, 20, 30, 3, 5)}<circle cx="32" cy="44" r="11" fill="${B}"/>${text(32, 49, 13, W, '%')}`)}`,
    questions: [
      Q('L\'IRPEF è un\'imposta…', 'Diretta sul reddito delle persone fisiche', 'Indiretta sui consumi', 'Sugli immobili delle società'),
      Q('L\'IVA, invece, è un\'imposta…', 'Indiretta sui consumi', 'Diretta sul reddito', 'Sul patrimonio'),
    ],
  },
  {
    name: 'Imposta progressiva', label: 'Progres\u00ADsiva',
    art: `${axes}${bars([8, 16, 26, 38], [Y, ORANGE, R, '#a83c38'])}${text(28, 20, 12, D, '%')}`,
    questions: [
      Q('Un\'imposta è progressiva quando…', 'L\'aliquota cresce al crescere del reddito', 'L\'aliquota è uguale per tutti', 'Chi guadagna di più paga una percentuale minore'),
      Q('Come si chiama un\'imposta con la stessa aliquota per tutti i redditi?', 'Proporzionale', 'Progressiva', 'Regressiva'),
    ],
  },
  {
    name: 'Debito pubblico', label: 'Debito',
    art: `<circle cx="42" cy="42" r="16" fill="${K}"/>${text(42, 49, 18, W, '€')}<circle cx="47" cy="36" r="3" fill="${M}"/>
      ${times(4, (i) => `<ellipse cx="${8 + i * 7}" cy="${12 + i * 6}" rx="4" ry="2.6" fill="none" stroke="${G}" stroke-width="2" transform="rotate(40 ${8 + i * 7} ${12 + i * 6})"/>`)}`,
    questions: [
      Q('Cos\'è il debito pubblico?', 'L\'insieme dei debiti accumulati negli anni dallo Stato', 'Il disavanzo di un solo anno', 'Le tasse non pagate dai cittadini'),
      Q('Come si finanzia lo Stato quando spende più di quanto incassa?', 'Emettendo titoli di Stato come BOT e BTP', 'Stampando euro quando vuole', 'Vendendo le scuole'),
    ],
  },
  {
    name: 'Bilancio dello Stato', label: 'Deficit',
    art: `<rect x="4" y="10" width="56" height="46" rx="3" fill="${PAPER}" stroke="${G}" stroke-width="1.4"/><path d="M32 10 V56" stroke="${G}" stroke-width="1.4"/>
      ${text(18, 22, 10, P, '+')}${text(46, 22, 10, R, '−')}${rows(9, 28, 18, 4, 6, V)}${rows(37, 28, 18, 4, 6, PINK)}`,
    questions: [
      Q('Quando si ha un deficit (disavanzo) di bilancio?', 'Quando in un anno le spese superano le entrate', 'Quando le entrate superano le spese', 'Quando entrate e spese sono uguali'),
      Q('Quale principio è stato inserito nell\'articolo 81 della Costituzione nel 2012?', 'L\'equilibrio di bilancio', 'L\'abolizione delle imposte', 'L\'obbligo di fare debito'),
    ],
  },
  {
    name: 'Globalizzazione', label: 'Mondo globale',
    art: `${globe(32, 32, 26)}${[[14, 20], [46, 16], [50, 44], [20, 46], [32, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${Y}"/>`).join('')}
      <path d="M14 20 L32 30 L46 16 M32 30 L50 44 M32 30 L20 46 M14 20 L20 46" stroke="${Y}" stroke-width="1.4" fill="none"/>`,
    questions: [
      Q('Cos\'è la globalizzazione?', 'La crescente integrazione delle economie di tutto il mondo', 'La chiusura delle frontiere ai commerci', 'Lo studio delle carte geografiche'),
      Q('Le imprese multinazionali sono imprese che…', 'Producono e operano in molti Paesi', 'Vendono solo nella propria città', 'Appartengono sempre allo Stato'),
    ],
  },
  {
    name: 'Sviluppo sostenibile', label: 'Sosteni\u00ADbilità',
    art: `<path d="M32 58 V30" stroke="${DLEAF}" stroke-width="3"/><path d="M32 34 C18 34 10 24 10 10 C24 10 32 18 32 34 Z" fill="${LEAF}"/><path d="M32 28 C44 28 54 20 54 6 C40 6 32 14 32 28 Z" fill="${V}"/>
      ${times(3, (i) => `<ellipse cx="32" cy="${58 - i * 4}" rx="12" ry="3.6" fill="${GOLD}" stroke="#c89a2c" stroke-width="1"/>`)}`,
    questions: [
      Q('Lo sviluppo sostenibile soddisfa i bisogni del presente…', 'Senza compromettere quelli delle generazioni future', 'Consumando tutte le risorse disponibili', 'Solo nei Paesi ricchi'),
      Q('Come si chiama il programma dell\'ONU con 17 obiettivi di sviluppo sostenibile?', 'Agenda 2030', 'Piano Marshall', 'Trattato di Roma'),
    ],
  },
];

export default {
  id: 'economia-politica',
  name: 'Economia politica',
  emoji: '📊',
  description: 'Mercati, moneta, PIL e finanza pubblica (ITE)',
  images: 'src/themes/economia-politica/img',
  items,
};
