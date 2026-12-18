// Tema "Diritto" per l'Istituto tecnico economico (ITE): la norma giuridica e le
// fonti, la Costituzione e gli organi dello Stato, persone e beni, proprietà,
// obbligazioni e contratti, famiglia e successioni, imprenditore e società,
// lavoro, Unione europea e pubblica amministrazione.
// Disegni originali in SVG.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C, times, text, star, rows } from '../draw.js?v=33';

const { K, D, M, G, L, W, Y, P, R, B, B2, SKY, LEAF, BROWN, ORANGE, PINK, PAPER, SAND } = C;
const Q = (q, ...options) => ({ q, options, answer: 0 });
const GOLD = '#e0b040';
// foglio con titolo in alto
const doc = (title, body = '') => `<rect x="12" y="4" width="40" height="56" rx="2" fill="${PAPER}" stroke="${G}" stroke-width="1.4"/>${text(32, 14, title.length > 9 ? 4.6 : 6.5, D, title)}${body}`;
// edificio classico con colonne e timpano
const temple = (cols = 4, roof = L, body = W) => `<path d="M6 20 L32 6 L58 20 Z" fill="${roof}"/><rect x="8" y="20" width="48" height="5" fill="${G}"/>
  ${times(cols, (i) => `<rect x="${12 + i * (40 / (cols - 1)) - 2.5}" y="25" width="5" height="25" fill="${body}"/>`)}<rect x="6" y="50" width="52" height="5" fill="${G}"/><rect x="3" y="55" width="58" height="4" fill="${M}"/>`;
// omino stilizzato
const person = (x, y, s = 1, c = B) => `<circle cx="${x}" cy="${y}" r="${5 * s}" fill="${SAND}"/><path d="M${x - 8 * s} ${y + 20 * s} C${x - 8 * s} ${y + 8 * s} ${x + 8 * s} ${y + 8 * s} ${x + 8 * s} ${y + 20 * s} Z" fill="${c}"/>`;
const flag = (x, y, w = 18, h = 12) => `<rect x="${x}" y="${y}" width="${w / 3}" height="${h}" fill="${P}"/><rect x="${x + w / 3}" y="${y}" width="${w / 3}" height="${h}" fill="${W}"/><rect x="${x + (2 * w) / 3}" y="${y}" width="${w / 3}" height="${h}" fill="${R}"/>`;
const house = (x, y, s = 1, wall = SAND, roof = R) => `<path d="M${x} ${y + 14 * s} L${x + 16 * s} ${y} L${x + 32 * s} ${y + 14 * s} Z" fill="${roof}"/><rect x="${x + 4 * s}" y="${y + 14 * s}" width="${24 * s}" height="${18 * s}" fill="${wall}"/><rect x="${x + 13 * s}" y="${y + 21 * s}" width="${6 * s}" height="${11 * s}" fill="${BROWN}"/>`;
const scales = (y = 0) => `<rect x="30.5" y="${8 + y}" width="3" height="42" fill="${M}"/><rect x="20" y="${50 + y}" width="24" height="5" rx="2" fill="${D}"/><circle cx="32" cy="${8 + y}" r="3" fill="${GOLD}"/>
  <rect x="8" y="${13 + y}" width="48" height="2.6" rx="1.3" fill="${M}"/><path d="M12 ${15.5 + y} L6 ${32 + y} M12 ${15.5 + y} L18 ${32 + y} M52 ${15.5 + y} L46 ${32 + y} M52 ${15.5 + y} L58 ${32 + y}" stroke="${G}" stroke-width="1"/>
  <path d="M4 ${32 + y} H20 C20 ${38 + y} 4 ${38 + y} 4 ${32 + y} Z M44 ${32 + y} H60 C60 ${38 + y} 44 ${38 + y} 44 ${32 + y} Z" fill="${GOLD}"/>`;

const items = [
  {
    name: 'Costituzione', label: 'Costi\u00ADtuzione',
    art: `${doc('COSTITUZIONE', `${flag(20, 19, 24, 4)}<polygon points="${star(32, 34, 8, 3.4)}" fill="${GOLD}"/>${rows(18, 46, 28, 3, 4.5)}`)}`,
    questions: [
      Q('Quando è entrata in vigore la Costituzione italiana?', 'Il 1° gennaio 1948', 'Il 2 giugno 1946', 'Il 17 marzo 1861'),
      Q('Secondo l\'articolo 1, l\'Italia è una Repubblica democratica fondata…', 'Sul lavoro', 'Sulla famiglia', 'Sul commercio'),
    ],
  },
  {
    name: 'Norma giuridica', label: 'Norma',
    art: `<rect x="10" y="6" width="44" height="52" rx="3" fill="${B}"/><rect x="14" y="6" width="3" height="52" fill="${D}"/>${text(35, 42, 30, W, '§')}`,
    questions: [
      Q('Una norma giuridica è "generale" perché…', 'Si rivolge a tutti, non a una persona precisa', 'Vale solo per i generali dell\'esercito', 'Si applica una sola volta'),
      Q('Cosa distingue la norma giuridica da una regola morale?', 'Se non la rispetti lo Stato applica una sanzione', 'È scritta a matita', 'Vale solo in famiglia'),
    ],
  },
  {
    name: 'Fonti del diritto', label: 'Fonti',
    art: `<path d="M32 4 L44 22 H20 Z" fill="${R}"/><path d="M19 24 H45 L54 38 H10 Z" fill="${ORANGE}"/><path d="M9 40 H55 L62 56 H2 Z" fill="${Y}"/>
      ${text(32, 19, 5.5, W, 'COST.')}${text(32, 34, 6, W, 'LEGGI')}${text(32, 52, 6, D, 'REGOLAMENTI')}`,
    questions: [
      Q('Qual è la fonte più alta nella gerarchia delle fonti italiane?', 'La Costituzione e le leggi costituzionali', 'I regolamenti', 'Gli usi (consuetudini)'),
      Q('Nel nostro ordinamento gli usi (consuetudini) sono…', 'La fonte di grado più basso', 'Più importanti della Costituzione', 'Vietati dalla legge'),
    ],
  },
  {
    name: 'Legge', label: 'Legge',
    art: `${doc('GAZZETTA', `${rows(17, 20, 30, 5, 5)}<circle cx="42" cy="49" r="8" fill="${R}"/>${text(42, 52, 7, W, '§')}`)}`,
    questions: [
      Q('Dopo l\'approvazione delle due Camere, chi promulga la legge?', 'Il Presidente della Repubblica', 'Il Presidente del Consiglio', 'La Corte costituzionale'),
      Q('Dopo la pubblicazione in Gazzetta Ufficiale, di norma una legge entra in vigore…', 'Dopo 15 giorni', 'Dopo un anno', 'Solo se lo decide un referendum'),
    ],
  },
  {
    name: 'Parlamento', label: 'Parlamento',
    art: `${[24, 18, 12].map((r, k) => times(9 - k * 2, (i) => {
      const n = 9 - k * 2; const a = Math.PI + (Math.PI * (i + 0.5)) / n;
      return `<circle cx="${(32 + r * Math.cos(a)).toFixed(1)}" cy="${(46 + r * Math.sin(a)).toFixed(1)}" r="2.8" fill="${[B, R, P][(i + k) % 3]}"/>`;
    })).join('')}<rect x="25" y="44" width="14" height="8" rx="1" fill="${BROWN}"/><rect x="4" y="54" width="56" height="4" fill="${M}"/>`,
    questions: [
      Q('Da quali Camere è formato il Parlamento italiano?', 'Camera dei deputati e Senato della Repubblica', 'Camera dei deputati e Consiglio dei ministri', 'Senato e Corte costituzionale'),
      Q('Quanti deputati elegge la Camera dopo la riforma del 2020?', '400', '630', '200'),
    ],
  },
  {
    name: 'Governo', label: 'Governo',
    art: `<rect x="6" y="30" width="52" height="8" rx="3" fill="${BROWN}"/><rect x="10" y="38" width="4" height="18" fill="${BROWN}"/><rect x="50" y="38" width="4" height="18" fill="${BROWN}"/>
      ${person(14, 12, 0.8, D)}${person(32, 8, 0.9, B)}${person(50, 12, 0.8, D)}<rect x="22" y="26" width="10" height="6" fill="${PAPER}"/><rect x="36" y="26" width="8" height="6" fill="${PAPER}"/>`,
    questions: [
      Q('Da chi è formato il Governo?', 'Presidente del Consiglio e ministri, che insieme formano il Consiglio dei ministri', 'Tutti i deputati e senatori', 'I giudici della Cassazione'),
      Q('Per poter governare, entro dieci giorni dalla nomina il Governo deve ottenere…', 'La fiducia di entrambe le Camere', 'Il voto dei cittadini con un referendum', 'Il permesso della Corte costituzionale'),
    ],
  },
  {
    name: 'Presidente della Repubblica', label: 'Presidente',
    art: `<rect x="10" y="26" width="44" height="30" fill="${SAND}"/><rect x="24" y="12" width="16" height="14" fill="${SAND}"/><rect x="31" y="2" width="1.6" height="10" fill="${M}"/>${flag(33, 2, 12, 7)}
      ${times(5, (i) => `<rect x="${14 + i * 8}" y="32" width="4" height="8" fill="${D}"/>`)}${times(5, (i) => `<rect x="${14 + i * 8}" y="44" width="4" height="8" fill="${D}"/>`)}<rect x="28" y="16" width="8" height="6" fill="${D}"/><rect x="6" y="56" width="52" height="3" fill="${M}"/>`,
    questions: [
      Q('Per quanti anni resta in carica il Presidente della Repubblica?', '7 anni', '5 anni', '4 anni'),
      Q('Quanti anni deve avere almeno un cittadino per essere eletto Presidente della Repubblica?', '50 anni', '18 anni', '35 anni'),
    ],
  },
  {
    name: 'Corte costituzionale', label: 'Consulta',
    art: `${temple(5, L, PAPER)}${text(32, 18.5, 6, D, '15')}`,
    questions: [
      Q('Qual è il compito principale della Corte costituzionale?', 'Giudicare se le leggi rispettano la Costituzione', 'Approvare le leggi', 'Eleggere il Presidente della Repubblica'),
      Q('Quanti giudici compongono la Corte costituzionale?', '15', '9', '30'),
    ],
  },
  {
    name: 'Magistratura', label: 'Giudice',
    art: scales(),
    questions: [
      Q('Quale organo garantisce l\'autonomia e l\'indipendenza dei magistrati?', 'Il Consiglio superiore della magistratura (CSM)', 'Il Senato', 'Il Ministero dell\'economia'),
      Q('Nel processo penale chi sostiene l\'accusa?', 'Il pubblico ministero', 'L\'avvocato difensore', 'Il testimone'),
    ],
  },
  {
    name: 'Referendum', label: 'Sì o no',
    art: `<rect x="8" y="6" width="48" height="52" rx="3" fill="${PAPER}" stroke="${G}" stroke-width="1.4"/>${rows(14, 13, 36, 3, 5)}
      <rect x="12" y="34" width="16" height="16" rx="2" fill="${W}" stroke="${D}" stroke-width="1.6"/><rect x="36" y="34" width="16" height="16" rx="2" fill="${W}" stroke="${D}" stroke-width="1.6"/>
      ${text(20, 46, 8, D, 'SÌ')}${text(44, 46, 8, D, 'NO')}`,
    questions: [
      Q('A cosa serve il referendum abrogativo (art. 75 della Costituzione)?', 'A cancellare in tutto o in parte una legge', 'A scrivere una legge nuova', 'A eleggere il Presidente della Repubblica'),
      Q('Quante firme di elettori servono per chiedere un referendum abrogativo?', '500.000', '5.000', '50'),
    ],
  },
  {
    name: 'Voto', label: 'Voto',
    art: `<rect x="22" y="4" width="20" height="22" fill="${PAPER}" stroke="${G}" stroke-width="1.2"/><path d="M26 10 L38 20 M38 10 L26 20" stroke="${R}" stroke-width="2"/>
      <rect x="8" y="24" width="48" height="34" rx="3" fill="${B}"/><rect x="18" y="24" width="28" height="4" fill="${D}"/>${flag(24, 40, 16, 8)}`,
    questions: [
      Q('Secondo l\'articolo 48 della Costituzione il voto è…', 'Personale, eguale, libero e segreto', 'Pubblico e per alzata di mano', 'Riservato a chi paga più tasse'),
      Q('A quanti anni si può votare per eleggere Camera e Senato?', '18 anni', '16 anni', '25 anni'),
    ],
  },
  {
    name: 'Cittadinanza', label: 'Cittadino',
    art: `<rect x="12" y="4" width="40" height="56" rx="4" fill="${R}"/><circle cx="32" cy="28" r="10" fill="none" stroke="${GOLD}" stroke-width="2"/><polygon points="${star(32, 28, 6, 2.6)}" fill="${GOLD}"/>
      ${text(32, 50, 5, GOLD, 'PASSAPORTO')}`,
    questions: [
      Q('Come si chiama il principio per cui è cittadino italiano chi nasce da un genitore italiano?', 'Ius sanguinis', 'Ius soli', 'Ius gentium'),
      Q('Essere cittadini dell\'Unione europea permette di…', 'Circolare e soggiornare liberamente negli Stati membri', 'Non pagare le tasse', 'Votare per il Parlamento nazionale di ogni Stato'),
    ],
  },
  {
    name: 'Persona fisica', label: 'Persona',
    art: `<path d="M8 40 C8 54 56 54 56 40 Z" fill="${PINK}"/><rect x="6" y="36" width="52" height="5" rx="2.5" fill="${BROWN}"/><path d="M10 40 V58 M54 40 V58" stroke="${BROWN}" stroke-width="3"/>
      <circle cx="24" cy="30" r="8" fill="${SAND}"/><path d="M30 26 C40 22 50 26 50 34 H30 Z" fill="${SKY}"/><circle cx="21" cy="29" r="1" fill="${K}"/><circle cx="27" cy="29" r="1" fill="${K}"/>`,
    questions: [
      Q('Quando una persona acquista la capacità giuridica?', 'Al momento della nascita', 'A 18 anni', 'Quando si sposa'),
      Q('Cos\'è la capacità giuridica?', 'L\'idoneità a essere titolare di diritti e doveri', 'La capacità di guidare l\'auto', 'Il permesso di fare l\'avvocato'),
    ],
  },
  {
    name: 'Capacità d\'agire', label: '18 anni',
    art: `<circle cx="32" cy="30" r="24" fill="${GOLD}"/><circle cx="32" cy="30" r="19" fill="${Y}"/>${text(32, 39, 24, D, '18')}
      <path d="M20 50 L14 62 L22 58 L26 64 L30 52 Z M44 50 L50 62 L42 58 L38 64 L34 52 Z" fill="${R}"/>`,
    questions: [
      Q('A che età si acquista, di regola, la capacità d\'agire?', 'A 18 anni', 'Alla nascita', 'A 14 anni'),
      Q('Un maggiorenne che per grave infermità mentale non può curare i propri interessi può essere…', 'Interdetto', 'Emancipato', 'Naturalizzato'),
    ],
  },
  {
    name: 'Persona giuridica', label: 'Ente',
    art: `<rect x="8" y="16" width="48" height="42" rx="2" fill="${B}"/><rect x="4" y="10" width="56" height="8" rx="2" fill="${D}"/>${text(32, 16.5, 6, W, 'ENTE')}
      ${person(20, 26, 0.7, Y)}${person(32, 26, 0.7, R)}${person(44, 26, 0.7, P)}<rect x="12" y="46" width="40" height="8" rx="1" fill="${L}"/>${rows(16, 49, 32, 1)}`,
    questions: [
      Q('Cos\'è una persona giuridica?', 'Un ente (come una S.p.A. o una fondazione) che ha diritti e doveri propri', 'Un avvocato', 'Una persona che ha studiato giurisprudenza'),
      Q('Su cosa si basa soprattutto una fondazione?', 'Su un patrimonio destinato a uno scopo', 'Su soci che si dividono gli utili', 'Su un contratto di lavoro'),
    ],
  },
  {
    name: 'Beni mobili e immobili', label: 'Beni',
    art: `${house(2, 4, 1)}<rect x="30" y="42" width="30" height="10" rx="3" fill="${R}"/><path d="M34 42 L38 34 H52 L56 42 Z" fill="${R}"/><path d="M39 36 H45 V42 H37 Z M47 36 H51 L54 42 H47 Z" fill="${SKY}"/>
      <circle cx="37" cy="53" r="4" fill="${K}"/><circle cx="53" cy="53" r="4" fill="${K}"/><rect x="2" y="58" width="60" height="2" fill="${M}"/>`,
    questions: [
      Q('Una casa, per il diritto, è un bene…', 'Immobile', 'Mobile', 'Consumabile'),
      Q('Come si chiamano i beni mobili iscritti in pubblici registri, come auto e navi?', 'Beni mobili registrati', 'Beni demaniali', 'Beni fungibili'),
    ],
  },
  {
    name: 'Proprietà', label: 'Proprietà',
    art: `${house(2, 4, 1.3)}<circle cx="48" cy="48" r="8" fill="none" stroke="${GOLD}" stroke-width="4"/><rect x="30" y="46" width="12" height="4" rx="1" fill="${GOLD}"/>
      <rect x="30" y="50" width="3" height="5" fill="${GOLD}"/><rect x="35" y="50" width="3" height="4" fill="${GOLD}"/><rect x="2" y="58" width="34" height="2" fill="${M}"/>`,
    questions: [
      Q('Secondo il codice civile il proprietario ha il diritto di…', 'Godere e disporre delle cose in modo pieno ed esclusivo, nei limiti della legge', 'Usare la cosa solo per un anno', 'Vendere solo col permesso del sindaco'),
      Q('Cos\'è l\'usufrutto?', 'Un diritto reale di godimento su una cosa di un altro', 'Un contratto di lavoro', 'Una tassa sulla casa'),
    ],
  },
  {
    name: 'Possesso', label: 'Possesso',
    art: `<rect x="18" y="10" width="28" height="24" rx="2" fill="${ORANGE}"/><rect x="30" y="10" width="4" height="24" fill="${Y}"/><rect x="18" y="20" width="28" height="4" fill="${Y}"/>
      <path d="M6 40 C14 36 22 36 30 40 L50 40 C56 40 56 46 50 46 L34 46 C40 48 46 48 52 46 L60 44 V56 H6 Z" fill="${SAND}"/>`,
    questions: [
      Q('Cosa si intende per possesso?', 'Il potere di fatto su una cosa, come se se ne fosse proprietari', 'La proprietà registrata dal notaio', 'Un diritto di credito'),
      Q('Come si chiama l\'acquisto della proprietà grazie al possesso continuato per un certo tempo (20 anni per gli immobili)?', 'Usucapione', 'Donazione', 'Successione'),
    ],
  },
  {
    name: 'Obbligazione', label: 'Obbligo',
    art: `${times(4, (i) => `<rect x="${4 + i * 13}" y="${i % 2 ? 26 : 22}" width="18" height="${i % 2 ? 12 : 20}" rx="${i % 2 ? 6 : 9}" fill="none" stroke="${i % 2 ? G : M}" stroke-width="4.4"/>`)}
      ${text(32, 58, 8, D, 'A ⇄ B')}`,
    questions: [
      Q('Nel rapporto obbligatorio chi deve eseguire la prestazione?', 'Il debitore', 'Il creditore', 'Il giudice'),
      Q('Se il debitore non adempie la sua obbligazione…', 'Deve risarcire il danno al creditore', 'Non succede nulla', 'È il creditore a dover pagare'),
    ],
  },
  {
    name: 'Contratto', label: 'Contratto',
    art: `${doc('CONTRATTO', `${rows(17, 20, 30, 5, 5)}<path d="M16 50 C20 42 22 56 26 48 C28 44 30 52 34 48" stroke="${B}" stroke-width="1.6" fill="none"/><path d="M36 52 C40 44 42 56 46 48" stroke="${R}" stroke-width="1.6" fill="none"/>`)}`,
    questions: [
      Q('Il contratto è l\'accordo di due o più parti per costituire, regolare o estinguere un rapporto giuridico…', 'Patrimoniale', 'Di amicizia', 'Politico'),
      Q('Quale di questi NON è un elemento essenziale del contratto?', 'Il termine', 'L\'accordo delle parti', 'La causa'),
    ],
  },
  {
    name: 'Forma del contratto', label: 'Firma',
    art: `<rect x="4" y="38" width="56" height="20" rx="2" fill="${PAPER}" stroke="${G}" stroke-width="1.2"/><path d="M8 52 C14 40 18 58 24 48 C28 42 30 54 36 50" stroke="${D}" stroke-width="1.8" fill="none"/>
      <path d="M38 46 L54 8 L60 11 L44 49 Z" fill="${B}"/><path d="M38 46 L44 49 L39 54 Z" fill="${GOLD}"/><path d="M52 12 L58 15" stroke="${W}" stroke-width="1.4"/>`,
    questions: [
      Q('Per vendere una casa quale forma è obbligatoria?', 'La forma scritta (atto pubblico o scrittura privata)', 'Basta un accordo a voce', 'Un messaggio sul telefono'),
      Q('Un contratto firmato sotto minaccia (violenza) è…', 'Annullabile', 'Perfettamente valido', 'Valido solo se è scritto'),
    ],
  },
  {
    name: 'Compravendita', label: 'Vendita',
    art: `<path d="M2 34 L16 22 L28 26 L22 34 Z" fill="${SAND}"/><path d="M62 34 L48 22 L36 26 L42 34 Z" fill="${SAND}"/><path d="M16 34 C24 26 40 26 48 34 L40 44 C34 48 30 48 24 44 Z" fill="${SAND}"/>
      <rect x="0" y="18" width="10" height="20" rx="2" fill="${B}" transform="rotate(-40 5 28)"/><rect x="54" y="18" width="10" height="20" rx="2" fill="${R}" transform="rotate(40 59 28)"/>
      <circle cx="32" cy="12" r="8" fill="${GOLD}"/>${text(32, 15.5, 9, '#8a6a1a', '€')}`,
    questions: [
      Q('Nella compravendita il venditore trasferisce la proprietà e il compratore…', 'Paga il prezzo', 'Restituisce il bene dopo un mese', 'Non deve fare nulla'),
      Q('In genere, quando passa la proprietà di una cosa determinata venduta?', 'Al momento dell\'accordo (consenso) tra le parti', 'Solo dopo dieci anni', 'Quando il giudice lo decide'),
    ],
  },
  {
    name: 'Locazione', label: 'Affitto',
    art: `${house(4, 6, 1.2)}<rect x="44" y="20" width="3" height="40" fill="${BROWN}"/><rect x="34" y="22" width="26" height="14" rx="2" fill="${Y}"/>${text(47, 31.5, 5, D, 'AFFITTASI')}<rect x="2" y="58" width="60" height="2" fill="${M}"/>`,
    questions: [
      Q('Nel contratto di locazione, come si chiama chi dà in affitto la casa?', 'Locatore', 'Conduttore', 'Mutuatario'),
      Q('Cos\'è il canone di locazione?', 'Il corrispettivo che l\'inquilino paga per usare la casa', 'Una tassa del Comune', 'Il prezzo per comprare la casa'),
    ],
  },
  {
    name: 'Fatto illecito', label: 'Danno',
    art: `<path d="M32 4 L60 54 H4 Z" fill="${Y}"/><path d="M32 10 L55 51 H9 Z" fill="none" stroke="${R}" stroke-width="3"/><rect x="29.5" y="22" width="5" height="18" rx="2" fill="${K}"/><circle cx="32" cy="46" r="3" fill="${K}"/>`,
    questions: [
      Q('Secondo l\'articolo 2043 del codice civile, chi causa ad altri un danno ingiusto con dolo o colpa…', 'Deve risarcirlo', 'Non deve nulla', 'Va sempre in prigione'),
      Q('Nel diritto, cos\'è il dolo?', 'L\'intenzione di causare il danno', 'Una semplice distrazione', 'Un caso fortuito'),
    ],
  },
  {
    name: 'Prescrizione', label: 'Prescri\u00ADzione',
    art: `<rect x="14" y="4" width="36" height="5" rx="2" fill="${BROWN}"/><rect x="14" y="55" width="36" height="5" rx="2" fill="${BROWN}"/>
      <path d="M18 9 H46 C46 22 36 28 33 32 C36 36 46 42 46 55 H18 C18 42 28 36 31 32 C28 28 18 22 18 9 Z" fill="${SKY}"/>
      <path d="M24 18 H40 C38 24 34 28 32 30 C30 28 26 24 24 18 Z M20 54 C22 46 28 44 32 42 C36 44 42 46 44 54 Z" fill="${SAND}"/>`,
    questions: [
      Q('Cos\'è la prescrizione?', 'L\'estinzione di un diritto non esercitato per il tempo fissato dalla legge', 'Una ricetta del medico', 'Un contratto di affitto'),
      Q('Qual è il termine ordinario di prescrizione nel codice civile?', '10 anni', '1 anno', '50 anni'),
    ],
  },
  {
    name: 'Famiglia', label: 'Famiglia',
    art: `<circle cx="24" cy="34" r="14" fill="none" stroke="${GOLD}" stroke-width="5"/><circle cx="40" cy="34" r="14" fill="none" stroke="${Y}" stroke-width="5"/>
      <path d="M32 6 C29 2 22 4 24 10 C26 14 32 16 32 16 C32 16 38 14 40 10 C42 4 35 2 32 6 Z" fill="${R}"/>`,
    questions: [
      Q('Secondo l\'articolo 29 la Repubblica riconosce i diritti della famiglia come…', 'Società naturale fondata sul matrimonio', 'Ente pubblico', 'Società commerciale'),
      Q('Cosa possono costituire, dal 2016, due persone dello stesso sesso?', 'Un\'unione civile', 'Una società per azioni', 'Nulla: non è previsto'),
    ],
  },
  {
    name: 'Testamento', label: 'Testamento',
    art: `<rect x="6" y="14" width="52" height="38" rx="3" fill="${PAPER}" stroke="${G}" stroke-width="1.4"/><path d="M6 16 L32 36 L58 16" stroke="${G}" stroke-width="1.4" fill="none"/>
      <circle cx="32" cy="36" r="8" fill="${R}"/><circle cx="32" cy="36" r="5" fill="none" stroke="#a83c38" stroke-width="1.2"/>`,
    questions: [
      Q('Se una persona muore senza testamento, la successione è…', 'Legittima (decide la legge chi eredita)', 'Testamentaria', 'Annullata'),
      Q('Come si chiama il testamento scritto tutto a mano, datato e firmato da chi lo fa?', 'Olografo', 'Pubblico', 'Segreto'),
    ],
  },
  {
    name: 'Imprenditore', label: 'Impresa',
    art: `<circle cx="32" cy="14" r="9" fill="${SAND}"/><path d="M14 48 C14 30 50 30 50 48 Z" fill="${D}"/><path d="M28 30 L32 44 L36 30 Z" fill="${W}"/><path d="M31 31 L33 31 L34 40 L32 43 L30 40 Z" fill="${R}"/>
      <rect x="36" y="42" width="22" height="16" rx="2" fill="${BROWN}"/><rect x="43" y="38" width="8" height="5" rx="1.5" fill="none" stroke="${BROWN}" stroke-width="2"/>`,
    questions: [
      Q('Secondo l\'articolo 2082, l\'imprenditore esercita un\'attività economica organizzata al fine…', 'Della produzione o dello scambio di beni o servizi', 'Di fare beneficenza', 'Di governare lo Stato'),
      Q('Dove si iscrivono le imprese?', 'Nel Registro delle imprese della Camera di commercio', 'All\'anagrafe del Comune', 'Nel registro dei testamenti'),
    ],
  },
  {
    name: 'Società di persone', label: 'S.n.c.',
    art: `${person(22, 16, 1, B)}${person(42, 16, 1, R)}<rect x="6" y="38" width="52" height="18" rx="3" fill="${Y}"/>${text(32, 52, 11, D, 'S.N.C.')}`,
    questions: [
      Q('Nella società in nome collettivo (s.n.c.) come rispondono i soci dei debiti della società?', 'Illimitatamente e in solido', 'Solo con quanto hanno conferito', 'Non rispondono mai'),
      Q('Nella società in accomandita semplice ci sono soci accomandatari e soci…', 'Accomandanti', 'Azionisti', 'Sindaci'),
    ],
  },
  {
    name: 'Società per azioni', label: 'S.p.A.',
    art: `<rect x="14" y="4" width="36" height="54" fill="${B2}"/>${times(6, (r) => times(4, (c) => `<rect x="${18 + c * 8}" y="${8 + r * 7}" width="5" height="4" fill="${SKY}"/>`))}
      <rect x="6" y="48" width="52" height="12" rx="2" fill="${D}"/>${text(32, 57.5, 8, Y, 'S.p.A.')}`,
    questions: [
      Q('Nella S.p.A. i soci rispondono dei debiti della società…', 'Solo con quanto hanno conferito', 'Con tutto il loro patrimonio', 'Con la loro casa'),
      Q('Qual è l\'organo che riunisce i soci di una S.p.A.?', 'L\'assemblea', 'Il collegio sindacale', 'Il Consiglio di Stato'),
    ],
  },
  {
    name: 'Marchio', label: 'Mar\u00ADchio',
    art: `<circle cx="32" cy="32" r="26" fill="${B}"/><circle cx="32" cy="32" r="21" fill="none" stroke="${W}" stroke-width="3"/>${text(32, 44, 32, W, 'R')}`,
    questions: [
      Q('A cosa serve il marchio?', 'A distinguere i prodotti o i servizi di un\'impresa', 'A pagare l\'IVA', 'A registrare i dipendenti'),
      Q('Quale segno distintivo è il nome con cui l\'imprenditore esercita l\'impresa?', 'La ditta', 'L\'insegna', 'Il brevetto'),
    ],
  },
  {
    name: 'Lavoro', label: 'Lavoro',
    art: `<path d="M8 40 C8 18 56 18 56 40 Z" fill="${Y}"/><rect x="4" y="38" width="56" height="7" rx="3" fill="${ORANGE}"/><rect x="29" y="16" width="6" height="22" rx="3" fill="${ORANGE}"/>
      <rect x="14" y="50" width="36" height="8" rx="2" fill="${M}"/><rect x="10" y="48" width="8" height="12" rx="2" fill="${G}"/>`,
    questions: [
      Q('Secondo l\'articolo 36, il lavoratore ha diritto a una retribuzione…', 'Proporzionata al lavoro e sufficiente per un\'esistenza libera e dignitosa', 'Uguale per tutti i mestieri', 'Decisa solo dal datore di lavoro'),
      Q('Alle ferie annuali retribuite il lavoratore…', 'Non può rinunciare', 'Può rinunciare in cambio di denaro', 'Ha diritto solo dopo dieci anni'),
    ],
  },
  {
    name: 'Sciopero', label: 'Sciopero',
    art: `<rect x="30" y="30" width="4" height="30" fill="${BROWN}"/><rect x="6" y="6" width="52" height="26" rx="3" fill="${W}" stroke="${R}" stroke-width="2.4"/>${text(32, 22.5, 8, R, 'SCIOPERO')}`,
    questions: [
      Q('Secondo l\'articolo 40 della Costituzione, lo sciopero è…', 'Un diritto, da esercitare secondo le leggi', 'Un reato', 'Un obbligo per i lavoratori'),
      Q('Cos\'è il contratto collettivo nazionale di lavoro (CCNL)?', 'Un accordo tra sindacati dei lavoratori e associazioni dei datori di lavoro', 'Una legge votata dal Parlamento', 'Il contratto firmato da un solo lavoratore'),
    ],
  },
  {
    name: 'Unione europea', label: 'UE',
    art: `<rect x="4" y="10" width="56" height="44" rx="3" fill="#1f4fb8"/>${times(12, (i) => {
      const a = (i * Math.PI) / 6; return `<polygon points="${star(32 + 14 * Math.cos(a), 32 + 14 * Math.sin(a), 3.2, 1.3)}" fill="${Y}"/>`;
    })}`,
    questions: [
      Q('Quale istituzione dell\'Unione europea è eletta direttamente dai cittadini?', 'Il Parlamento europeo', 'La Commissione europea', 'La Corte di giustizia'),
      Q('Un regolamento dell\'Unione europea…', 'Si applica direttamente in tutti gli Stati membri', 'Vale solo se ogni Stato lo trasforma in legge', 'Vale solo in Belgio'),
    ],
  },
  {
    name: 'Pubblica amministrazione', label: 'P.A.',
    art: `<rect x="8" y="22" width="48" height="34" fill="${SAND}"/><path d="M4 22 L32 8 L60 22 Z" fill="${R}"/><circle cx="32" cy="17" r="4.4" fill="${W}"/><path d="M32 14.5 V17 H34" stroke="${K}" stroke-width="1"/>
      ${times(4, (i) => `<rect x="${13 + i * 11}" y="28" width="6" height="10" fill="${SKY}"/>`)}<rect x="27" y="42" width="10" height="14" fill="${BROWN}"/>${text(18, 51, 5, D, 'P.A.')}<rect x="4" y="56" width="56" height="3" fill="${M}"/>`,
    questions: [
      Q('Secondo l\'articolo 97, i pubblici uffici devono assicurare il buon andamento e…', 'L\'imparzialità dell\'amministrazione', 'Il massimo profitto', 'Il segreto su tutto'),
      Q('Come si chiama l\'atto con cui la pubblica amministrazione decide, ad esempio rilasciando un permesso?', 'Provvedimento amministrativo', 'Sentenza', 'Decreto-legge'),
    ],
  },
  {
    name: 'Diritti di libertà', label: 'Libertà',
    art: `<circle cx="32" cy="32" r="28" fill="${SKY}"/><path d="M14 36 C20 28 30 28 34 32 C38 24 48 14 58 16 C52 22 48 30 42 36 C48 38 52 42 52 42 C44 44 38 42 34 40 C30 46 22 46 14 36 Z" fill="${W}"/>
      <circle cx="20" cy="34" r="1.2" fill="${K}"/><path d="M14 35 L9 37 L14 38 Z" fill="${ORANGE}"/><path d="M40 40 C44 46 46 50 44 54" stroke="${LEAF}" stroke-width="2" fill="none"/>`,
    questions: [
      Q('Secondo l\'articolo 13 della Costituzione la libertà personale è…', 'Inviolabile', 'Sospesa nei giorni festivi', 'Riservata ai maggiorenni'),
      Q('Quale articolo della Costituzione afferma che tutti i cittadini sono uguali davanti alla legge?', 'L\'articolo 3', 'L\'articolo 75', 'L\'articolo 139'),
    ],
  },
];

export default {
  id: 'diritto',
  name: 'Diritto',
  emoji: '⚖️',
  description: 'Costituzione, Stato, contratti e società (ITE)',
  images: 'src/themes/diritto/img',
  items,
};
