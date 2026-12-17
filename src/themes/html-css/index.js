// Tema "HTML e CSS": i tag principali dell'HTML e le proprietà più usate del CSS.
// Disegni originali in SVG.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C, times } from '../draw.js?v=21';

const { K, D, M, G, L, W, Y, R, B, B2, V, SKY, LEAF, ORANGE, PINK, PAPER } = C;
const Q = (q, ...options) => ({ q, options, answer: 0 });
const PURPLE = '#7b5cd6';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// testo a spaziatura fissa, come nel codice
const mono = (x, y, size, color, s, weight = 800) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-family="ui-monospace,Menlo,Consolas,monospace" font-weight="${weight}" text-anchor="middle">${esc(s)}</text>`;
// cartellino con un tag, per esempio <p>
const chip = (s, bg = ORANGE, fg = W, y = 22, size = 15) =>
  `<rect x="4" y="${y}" width="56" height="${size + 7}" rx="${(size + 7) / 2}" fill="${bg}"/>${mono(32, y + size + 0.5, size, fg, s)}`;
// finestra di una pagina web
const page = (bar = B) => `<rect x="6" y="6" width="52" height="52" rx="4" fill="${W}" stroke="${G}" stroke-width="1.5"/><rect x="6" y="6" width="52" height="9" rx="4" fill="${bar}"/><circle cx="11" cy="10.5" r="1.6" fill="${R}"/><circle cx="16" cy="10.5" r="1.6" fill="${Y}"/><circle cx="21" cy="10.5" r="1.6" fill="${V}"/>`;
const lines = (x, y, w, n, gap = 5, c = G) => times(n, (i) => `<rect x="${x}" y="${y + i * gap}" width="${i % 3 === 2 ? w * 0.6 : w}" height="2.2" rx="1.1" fill="${c}"/>`);
// foglio di codice con una scritta in alto
const sheet = (label, bg = D, fg = Y) => `<rect x="6" y="4" width="52" height="56" rx="4" fill="${bg}"/>${mono(32, 17, 9, fg, label)}`;

const items = [
  {
    name: 'Tag', label: 'Tag',
    art: `<path d="M24 14 L6 32 L24 50" stroke="${ORANGE}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M40 14 L58 32 L40 50" stroke="${ORANGE}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 10 L28 54" stroke="${B}" stroke-width="6" stroke-linecap="round"/>`,
    questions: [
      Q('Cosa significa la sigla HTML?', 'HyperText Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language'),
      Q('Come si scrive il tag di chiusura di un paragrafo?', '</p>', '<p/>', '<\\p>'),
    ],
  },
  {
    name: 'Tag html', label: 'html',
    art: `${chip('<html>', ORANGE, W, 6, 13)}<rect x="10" y="28" width="44" height="12" rx="2" fill="${SKY}"/>${mono(32, 37, 7, D, 'head')}<rect x="10" y="42" width="44" height="16" rx="2" fill="${L}"/>${mono(32, 53, 7, D, 'body')}`,
    questions: [
      Q('Quale tag contiene tutta la pagina HTML?', '<html>', '<body>', '<page>'),
      Q('Cosa indica l\'attributo lang in <html lang="it">?', 'La lingua della pagina', 'Il linguaggio di programmazione', 'Il paese del server'),
    ],
  },
  {
    name: 'Tag head', label: 'head',
    art: `${chip('<head>', SKY, D, 6, 13)}<rect x="8" y="30" width="48" height="28" rx="3" fill="${W}" stroke="${G}" stroke-width="1.5"/>${mono(32, 40, 6, B, 'title')}${mono(32, 48, 6, PURPLE, 'meta')}${mono(32, 56, 6, LEAF, 'link')}`,
    questions: [
      Q('Cosa contiene la sezione <head>?', 'Informazioni sulla pagina, come titolo, metadati e fogli di stile', 'Il testo visibile della pagina', 'Solo le immagini'),
      Q('Quale tag, dentro <head>, indica la codifica dei caratteri?', '<meta charset="UTF-8">', '<code>', '<font>'),
    ],
  },
  {
    name: 'Tag body', label: 'body',
    art: `${page()}<rect x="11" y="19" width="26" height="5" rx="1" fill="${D}"/>${lines(11, 28, 42, 3)}<rect x="11" y="44" width="18" height="10" rx="1" fill="${SKY}"/>${lines(32, 45, 21, 2)}`,
    questions: [
      Q('Cosa contiene il tag <body>?', 'Il contenuto visibile della pagina', 'Solo il titolo della scheda', 'Solo i commenti'),
      Q('Quante volte compare <body> in una pagina HTML corretta?', 'Una sola', 'Una per ogni paragrafo', 'Nessuna'),
    ],
  },
  {
    name: 'Tag title', label: 'title',
    art: `<path d="M4 22 V16 A4 4 0 0 1 8 12 H32 A4 4 0 0 1 36 16 V22 Z" fill="${W}" stroke="${G}" stroke-width="1.5"/><rect x="9" y="15" width="18" height="3" rx="1.5" fill="${B}"/><path d="M38 14 H50 A4 4 0 0 1 54 18 V22 H38 Z" fill="${L}"/>
      <rect x="4" y="22" width="56" height="34" fill="${W}" stroke="${G}" stroke-width="1.5"/>${mono(32, 44, 9, B, '<title>')}`,
    questions: [
      Q('Dove appare il testo del tag <title>?', 'Nella scheda del browser', 'Al centro della pagina, in grande', 'In fondo alla pagina'),
      Q('In quale sezione si mette il tag <title>?', '<head>', '<body>', '<footer>'),
    ],
  },
  {
    name: 'Titolo h1', label: '<h1>',
    art: `${mono(20, 34, 26, D, 'H')}${mono(40, 34, 18, B, '1')}<rect x="6" y="42" width="52" height="4" rx="2" fill="${D}"/><rect x="6" y="50" width="36" height="3" rx="1.5" fill="${G}"/><rect x="6" y="56" width="44" height="3" rx="1.5" fill="${G}"/>`,
    questions: [
      Q('Quale tag crea il titolo più importante della pagina?', '<h1>', '<h6>', '<title1>'),
      Q('Quanti livelli di titolo ci sono in HTML, da h1 in poi?', '6', '3', '10'),
    ],
  },
  {
    name: 'Paragrafo', label: '<p>',
    art: `<rect x="8" y="4" width="48" height="56" rx="3" fill="${PAPER}" stroke="${G}" stroke-width="1.5"/>${mono(32, 18, 10, ORANGE, '<p>')}${lines(14, 24, 36, 6)}`,
    questions: [
      Q('Quale tag crea un paragrafo?', '<p>', '<par>', '<text>'),
      Q('Quale tag manda a capo senza iniziare un nuovo paragrafo?', '<br>', '<nl>', '<return>'),
    ],
  },
  {
    name: 'Link a', label: '<a>',
    art: `${mono(32, 24, 14, B, '<a href>')}<rect x="6" y="28" width="52" height="3" rx="1.5" fill="${B}"/>
      <path d="M26 36 V58 L31 53 L35 61 L38 59.5 L34 51.5 L41 51.5 Z" fill="${W}" stroke="${D}" stroke-width="2" stroke-linejoin="round"/>`,
    questions: [
      Q('Quale attributo del tag <a> indica la pagina di destinazione?', 'href', 'src', 'link'),
      Q('Cosa fa target="_blank" in un link?', 'Apre il link in una nuova scheda', 'Rende il link invisibile', 'Colora il link di nero'),
    ],
  },
  {
    name: 'Immagine img', label: '<img>',
    art: `<rect x="4" y="10" width="56" height="44" rx="4" fill="${SKY}" stroke="${G}" stroke-width="1.5"/><circle cx="46" cy="22" r="5" fill="${Y}"/>
      <path d="M4 50 L22 28 L34 42 L42 34 L60 50 V54 H4 Z" fill="${LEAF}"/>${mono(20, 22, 8, D, '<img>')}`,
    questions: [
      Q('Quale attributo di <img> indica il file dell\'immagine?', 'src', 'href', 'file'),
      Q('A cosa serve l\'attributo alt di un\'immagine?', 'Descrive l\'immagine a chi non può vederla', 'Ne imposta l\'altezza', 'La allinea a sinistra'),
    ],
  },
  {
    name: 'Elenco puntato', label: '<ul>',
    art: `<rect x="6" y="4" width="52" height="56" rx="4" fill="${W}" stroke="${G}" stroke-width="1.5"/>
      ${times(4, (i) => `<circle cx="15" cy="${16 + i * 12}" r="3.2" fill="${ORANGE}"/><rect x="23" y="${14.5 + i * 12}" width="${i % 2 ? 22 : 28}" height="3" rx="1.5" fill="${G}"/>`)}`,
    questions: [
      Q('Quale tag crea un elenco puntato?', '<ul>', '<ol>', '<dl>'),
      Q('Quale tag si usa per ogni voce di un elenco?', '<li>', '<item>', '<lo>'),
    ],
  },
  {
    name: 'Elenco numerato', label: '<ol>',
    art: `<rect x="6" y="4" width="52" height="56" rx="4" fill="${W}" stroke="${G}" stroke-width="1.5"/>
      ${times(4, (i) => `${mono(15, 19.5 + i * 12, 9, B, `${i + 1}.`)}<rect x="23" y="${14.5 + i * 12}" width="${i % 2 ? 22 : 28}" height="3" rx="1.5" fill="${G}"/>`)}`,
    questions: [
      Q('Quale tag crea un elenco numerato?', '<ol>', '<ul>', '<nl>'),
      Q('Cosa vuol dire "ol"?', 'Ordered list, elenco ordinato', 'Online link', 'Open layout'),
    ],
  },
  {
    name: 'Tabella', label: 'table',
    art: `<rect x="4" y="8" width="56" height="48" rx="3" fill="${W}" stroke="${D}" stroke-width="2"/><rect x="4" y="8" width="56" height="12" rx="3" fill="${B}"/>
      <path d="M4 32 H60 M4 44 H60 M22.7 8 V56 M41.3 8 V56" stroke="${D}" stroke-width="1.5"/>`,
    questions: [
      Q('Quale tag crea una riga di una tabella?', '<tr>', '<td>', '<row>'),
      Q('Quale tag crea una cella di intestazione in una tabella?', '<th>', '<td>', '<head>'),
    ],
  },
  {
    name: 'Modulo form', label: 'form',
    art: `<rect x="6" y="4" width="52" height="56" rx="4" fill="${PAPER}" stroke="${G}" stroke-width="1.5"/>
      ${times(2, (i) => `<rect x="12" y="${10 + i * 15}" width="16" height="2.4" rx="1.2" fill="${M}"/><rect x="12" y="${14 + i * 15}" width="40" height="7" rx="2" fill="${W}" stroke="${G}" stroke-width="1.2"/>`)}
      <rect x="12" y="43" width="24" height="10" rx="3" fill="${LEAF}"/><rect x="17" y="47" width="14" height="2" rx="1" fill="${W}"/>`,
    questions: [
      Q('A cosa serve il tag <form>?', 'A creare un modulo per inviare dati', 'A dare forma ai bordi', 'A inserire un video'),
      Q('Quale attributo di <form> indica dove mandare i dati?', 'action', 'href', 'alt'),
    ],
  },
  {
    name: 'Pulsante', label: 'but­ton',
    art: `<rect x="4" y="18" width="56" height="26" rx="8" fill="${B2}"/><rect x="4" y="16" width="56" height="24" rx="8" fill="${B}"/>${mono(32, 32, 9, W, 'Invia')}
      <path d="M40 34 V54 L44.5 49.5 L48 57 L51 55.6 L47.4 48.2 L53.6 48.2 Z" fill="${W}" stroke="${D}" stroke-width="1.8" stroke-linejoin="round"/>`,
    questions: [
      Q('Quale tag crea un pulsante?', '<button>', '<press>', '<click>'),
      Q('Cosa fa un <button type="submit"> dentro un modulo?', 'Invia il modulo', 'Cancella la pagina', 'Apre il menu del browser'),
    ],
  },
  {
    name: 'Campo input', label: 'input',
    art: `<rect x="4" y="12" width="56" height="16" rx="3" fill="${W}" stroke="${B}" stroke-width="2"/>${times(5, (i) => `<circle cx="${12 + i * 7}" cy="20" r="2.2" fill="${D}"/>`)}<rect x="47" y="15" width="1.6" height="10" fill="${D}"/>
      <rect x="6" y="36" width="16" height="16" rx="3" fill="${W}" stroke="${D}" stroke-width="2"/><path d="M9 44 L13 48 L20 38" stroke="${LEAF}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="28" y="42" width="28" height="3" rx="1.5" fill="${G}"/>`,
    questions: [
      Q('Quale tipo di <input> nasconde i caratteri che si scrivono?', 'type="password"', 'type="hidden"', 'type="secret"'),
      Q('Quale tipo di <input> crea una casella da spuntare?', 'type="checkbox"', 'type="tick"', 'type="box"'),
    ],
  },
  {
    name: 'Contenitore div', label: '<div>',
    art: `<rect x="4" y="4" width="56" height="56" rx="3" fill="none" stroke="${PURPLE}" stroke-width="2.5" stroke-dasharray="5 3"/><rect x="14" y="8" width="36" height="11" rx="2" fill="${W}"/>${mono(32, 16.5, 8.5, PURPLE, '<div>')}
      <rect x="10" y="22" width="44" height="14" rx="2" fill="${SKY}"/><rect x="10" y="40" width="44" height="14" rx="2" fill="${PINK}"/>`,
    questions: [
      Q('Cos\'è un <div>?', 'Un contenitore generico a blocco, per raggruppare elementi', 'Un tag per dividere i numeri', 'Un tag per i video'),
      Q('Senza CSS, come si dispone un <div>?', 'Va a capo e occupa tutta la larghezza disponibile', 'Resta sulla stessa riga del testo', 'Diventa invisibile'),
    ],
  },
  {
    name: 'Span', label: 'span',
    art: `${mono(32, 16, 9, PURPLE, '<span>')}<rect x="6" y="26" width="12" height="3" rx="1.5" fill="${G}"/><rect x="20" y="23" width="22" height="9" rx="2" fill="${Y}"/><rect x="23" y="26" width="16" height="3" rx="1.5" fill="${D}"/><rect x="44" y="26" width="14" height="3" rx="1.5" fill="${G}"/>
      ${lines(6, 38, 52, 4)}`,
    questions: [
      Q('Cos\'è uno <span>?', 'Un contenitore generico in linea, dentro il testo', 'Un tag per lo spazio vuoto', 'Un titolo'),
      Q('Qual è la differenza principale tra <span> e <div>?', 'Lo span resta in linea, il div va a capo come blocco', 'Lo span serve solo per le immagini', 'Non c\'è nessuna differenza'),
    ],
  },
  {
    name: 'Attributo', label: 'Attributo',
    art: `<rect x="2" y="18" width="60" height="28" rx="6" fill="${D}"/>
      <text x="32" y="36" font-size="8.5" font-family="ui-monospace,Menlo,Consolas,monospace" font-weight="800" text-anchor="middle"><tspan fill="${ORANGE}">&lt;a </tspan><tspan fill="${SKY}">href</tspan><tspan fill="${W}">=</tspan><tspan fill="${V}">"…"</tspan><tspan fill="${ORANGE}">&gt;</tspan></text>
      <path d="M28 46 V54" stroke="${SKY}" stroke-width="2"/><circle cx="28" cy="56" r="3" fill="${SKY}"/>`,
    questions: [
      Q('Dove si scrivono gli attributi di un elemento HTML?', 'Nel tag di apertura', 'Nel tag di chiusura', 'Fuori dal tag'),
      Q('In <a href="pagina.html">, qual è il valore dell\'attributo?', 'pagina.html', 'href', 'a'),
    ],
  },
  {
    name: 'Commento', label: 'Commento',
    art: `<path d="M6 8 H58 A4 4 0 0 1 62 12 V42 A4 4 0 0 1 58 46 H24 L12 58 V46 H6 A4 4 0 0 1 2 42 V12 A4 4 0 0 1 6 8 Z" fill="${L}"/>${mono(32, 31, 10, M, '<!-- -->')}`,
    questions: [
      Q('Come si scrive un commento in HTML?', '<!-- commento -->', '// commento', '# commento'),
      Q('Come si scrive un commento in CSS?', '/* commento */', '<!-- commento -->', '-- commento'),
    ],
  },
  {
    name: 'Doctype', label: 'Doc­type',
    art: `<path d="M10 4 H42 L54 16 V60 H10 Z" fill="${W}" stroke="${G}" stroke-width="1.5"/><path d="M42 4 V16 H54" fill="${L}"/>
      <rect x="10" y="20" width="44" height="12" fill="${ORANGE}"/>${mono(32, 29, 6.5, W, '<!DOCTYPE>')}${lines(16, 38, 32, 4)}`,
    questions: [
      Q('Cosa indica <!DOCTYPE html> all\'inizio del file?', 'Che il documento è scritto in HTML5', 'Il titolo della pagina', 'Il nome dell\'autore'),
      Q('Dove va scritto <!DOCTYPE html>?', 'Nella prima riga del file', 'Dentro il <body>', 'In fondo al file'),
    ],
  },
  {
    name: 'Selettore', label: 'Selettore',
    art: `${sheet('p {', D, ORANGE)}<rect x="14" y="24" width="20" height="3" rx="1.5" fill="${SKY}"/><rect x="36" y="24" width="14" height="3" rx="1.5" fill="${V}"/><rect x="14" y="32" width="16" height="3" rx="1.5" fill="${SKY}"/><rect x="32" y="32" width="12" height="3" rx="1.5" fill="${V}"/>${mono(18, 50, 9, ORANGE, '}')}
      <circle cx="44" cy="16" r="8" fill="none" stroke="${Y}" stroke-width="2.5"/><path d="M38 22 L32 28" stroke="${Y}" stroke-width="3" stroke-linecap="round"/>`,
    questions: [
      Q('Nella regola CSS "p { color: red; }", cos\'è "p"?', 'Il selettore', 'Il valore', 'La proprietà'),
      Q('Quale selettore CSS seleziona tutti gli elementi?', '*', '#', '&'),
    ],
  },
  {
    name: 'Classe', label: 'Classe',
    art: `${sheet('.box', D, Y)}${times(3, (i) => `<rect x="${12 + i * 14}" y="28" width="12" height="12" rx="2" fill="${Y}"/>`)}<rect x="12" y="44" width="40" height="3" rx="1.5" fill="${G}"/>`,
    questions: [
      Q('Con quale simbolo si seleziona una classe in CSS?', '. (punto)', '# (cancelletto)', '@ (chiocciola)'),
      Q('Quante volte si può usare la stessa classe in una pagina?', 'Tutte le volte che si vuole', 'Una sola', 'Al massimo due'),
    ],
  },
  {
    name: 'Id', label: 'Id',
    art: `${sheet('#logo', D, PINK)}<rect x="22" y="26" width="20" height="20" rx="3" fill="${PINK}"/><circle cx="32" cy="36" r="4" fill="${W}"/>${times(2, (i) => `<rect x="${10 + i * 38}" y="34" width="6" height="4" rx="1" fill="${M}"/>`)}`,
    questions: [
      Q('Con quale simbolo si seleziona un id in CSS?', '# (cancelletto)', '. (punto)', '$ (dollaro)'),
      Q('Quanti elementi di una pagina possono avere lo stesso id?', 'Uno solo', 'Tutti quelli che si vuole', 'Solo i titoli'),
    ],
  },
  {
    name: 'Colore', label: 'color',
    art: `<path d="M32 4 C48 4 60 16 60 30 C60 40 52 42 46 40 C40 38 36 42 38 48 C40 56 36 60 30 60 C14 60 4 46 4 32 C4 16 16 4 32 4 Z" fill="${PAPER}" stroke="${G}" stroke-width="1.5"/>
      ${[[18, 20, R], [32, 14, Y], [46, 20, LEAF], [14, 36, B], [24, 49, PURPLE]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="${c}"/>`).join('')}`,
    questions: [
      Q('Quale proprietà CSS cambia il colore del testo?', 'color', 'text-color', 'font-color'),
      Q('Quale colore corrisponde al codice #ff0000?', 'Rosso', 'Verde', 'Blu'),
    ],
  },
  {
    name: 'Sfondo', label: 'back­ground',
    art: `<rect x="4" y="6" width="56" height="52" rx="4" fill="${SKY}"/><circle cx="48" cy="18" r="6" fill="${Y}"/><path d="M4 50 L20 34 L30 44 L40 30 L60 50 V54 A4 4 0 0 1 56 58 H8 A4 4 0 0 1 4 54 Z" fill="${LEAF}"/>
      <rect x="12" y="16" width="26" height="14" rx="2" fill="${W}"/>${mono(25, 25.5, 6.5, D, 'testo')}`,
    questions: [
      Q('Quale proprietà CSS imposta il colore di sfondo?', 'background-color', 'bgcolor', 'color-back'),
      Q('Quale proprietà mette un\'immagine come sfondo?', 'background-image', 'image-src', 'background-picture'),
    ],
  },
  {
    name: 'Font', label: 'font',
    art: `<text x="22" y="46" font-size="40" fill="${D}" font-family="Georgia,serif" font-weight="700" text-anchor="middle">A</text>
      <text x="46" y="46" font-size="28" fill="${B}" font-family="system-ui,sans-serif" font-weight="400" text-anchor="middle">a</text><rect x="6" y="52" width="52" height="3" rx="1.5" fill="${G}"/>`,
    questions: [
      Q('Quale proprietà CSS cambia la dimensione del testo?', 'font-size', 'text-size', 'font-big'),
      Q('Quale regola rende il testo in grassetto?', 'font-weight: bold', 'font-style: bold', 'text-weight: heavy'),
    ],
  },
  {
    name: 'Box model', label: 'Box model',
    art: `<rect x="2" y="2" width="60" height="60" rx="2" fill="${ORANGE}"/><rect x="10" y="10" width="44" height="44" fill="${Y}"/>
      <rect x="14" y="14" width="36" height="36" fill="${LEAF}"/><rect x="22" y="22" width="20" height="20" fill="${B}"/>`,
    questions: [
      Q('Nel box model, qual è l\'ordine dall\'interno verso l\'esterno?', 'Contenuto, padding, bordo, margin', 'Margin, bordo, padding, contenuto', 'Bordo, contenuto, margin, padding'),
      Q('Cosa fa box-sizing: border-box?', 'Fa rientrare padding e bordo nella larghezza indicata', 'Toglie il bordo', 'Mette un bordo attorno alla pagina'),
    ],
  },
  {
    name: 'Margin', label: 'margin',
    art: `<rect x="2" y="2" width="60" height="60" rx="2" fill="${ORANGE}" opacity=".35"/><rect x="16" y="16" width="32" height="32" rx="2" fill="${B}"/>
      <path d="M32 4 V14 M32 50 V60 M4 32 H14 M50 32 H60" stroke="${ORANGE}" stroke-width="2.4"/><path d="M29 7 L32 4 L35 7 M29 11 L32 14 L35 11" stroke="${ORANGE}" stroke-width="2" fill="none"/>`,
    questions: [
      Q('Cos\'è il margin?', 'Lo spazio esterno al bordo di un elemento', 'Lo spazio tra bordo e contenuto', 'Il colore del bordo'),
      Q('Cosa fa margin: 0 auto su un blocco con larghezza fissa?', 'Lo centra in orizzontale', 'Lo nasconde', 'Lo allinea in basso'),
    ],
  },
  {
    name: 'Padding', label: 'pad­ding',
    art: `<rect x="6" y="6" width="52" height="52" rx="3" fill="${LEAF}" stroke="${D}" stroke-width="3"/><rect x="20" y="20" width="24" height="24" rx="2" fill="${B}"/>
      <path d="M32 8 V18 M32 46 V56 M8 32 H18 M46 32 H56" stroke="${W}" stroke-width="2.4"/>`,
    questions: [
      Q('Cos\'è il padding?', 'Lo spazio interno tra il contenuto e il bordo', 'Lo spazio fuori dal bordo', 'Lo spessore del testo'),
      Q('Con padding: 10px 20px, quanto spazio c\'è a sinistra?', '20px', '10px', '30px'),
    ],
  },
  {
    name: 'Bordo', label: 'border',
    art: `<rect x="6" y="8" width="24" height="22" fill="${W}" stroke="${D}" stroke-width="3"/><rect x="34" y="8" width="24" height="22" fill="${W}" stroke="${R}" stroke-width="3" stroke-dasharray="4 3"/>
      <rect x="6" y="36" width="24" height="22" rx="8" fill="${W}" stroke="${B}" stroke-width="3"/><rect x="34" y="36" width="24" height="22" fill="${W}" stroke="${LEAF}" stroke-width="3" stroke-dasharray="1 3" stroke-linecap="round"/>`,
    questions: [
      Q('Quale regola disegna un bordo nero continuo di 2 pixel?', 'border: 2px solid black', 'border: black 2', 'line: 2px black'),
      Q('Quale proprietà arrotonda gli angoli di un elemento?', 'border-radius', 'corner-round', 'border-curve'),
    ],
  },
  {
    name: 'Flexbox', label: 'Flex­box',
    art: `<rect x="2" y="14" width="60" height="36" rx="4" fill="${L}"/>${[[6, 12, R], [22, 18, Y], [44, 14, B]].map(([x, w, c]) => `<rect x="${x}" y="20" width="${w}" height="24" rx="3" fill="${c}"/>`).join('')}
      <path d="M8 56 H56 M50 52 L56 56 L50 60" stroke="${D}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    questions: [
      Q('Quale regola trasforma un contenitore in flexbox?', 'display: flex', 'position: flex', 'flex: on'),
      Q('Con display: flex, quale proprietà distribuisce gli elementi lungo la riga?', 'justify-content', 'text-align', 'font-family'),
    ],
  },
  {
    name: 'Grid', label: 'Grid',
    art: `<rect x="2" y="2" width="60" height="60" rx="4" fill="${L}"/>${times(9, (i) => `<rect x="${6 + (i % 3) * 18.7}" y="${6 + Math.floor(i / 3) * 18.7}" width="15" height="15" rx="2" fill="${[B, PURPLE, ORANGE, LEAF, Y, R, PINK, B2, SKY][i]}"/>`)}`,
    questions: [
      Q('Quale regola attiva la griglia CSS su un contenitore?', 'display: grid', 'grid: true', 'layout: table'),
      Q('Cosa fa grid-template-columns: 1fr 1fr 1fr?', 'Crea tre colonne larghe uguali', 'Crea tre righe', 'Crea una colonna larga 3 pixel'),
    ],
  },
  {
    name: 'Media query', label: 'Media query',
    art: `<rect x="2" y="8" width="40" height="30" rx="3" fill="${D}"/><rect x="5" y="11" width="34" height="22" fill="${SKY}"/>${times(3, (i) => `<rect x="${7 + i * 11}" y="14" width="9" height="16" rx="1" fill="${W}"/>`)}<rect x="16" y="38" width="12" height="6" fill="${M}"/><rect x="10" y="44" width="24" height="3" rx="1.5" fill="${D}"/>
      <rect x="44" y="20" width="18" height="34" rx="3" fill="${K}"/><rect x="46" y="24" width="14" height="26" fill="${SKY}"/>${times(3, (i) => `<rect x="48" y="${26 + i * 8}" width="10" height="6" rx="1" fill="${W}"/>`)}`,
    questions: [
      Q('A cosa servono le media query?', 'Ad applicare stili diversi in base allo schermo, per esempio sul telefono', 'A inserire video', 'A cercare file nel sito'),
      Q('Quale regola vale solo per schermi larghi al massimo 600px?', '@media (max-width: 600px)', '@media (min-width: 600px)', '@screen 600px'),
    ],
  },
  {
    name: 'Foglio di stile', label: 'File .css',
    art: `<path d="M10 4 H42 L54 16 V60 H10 Z" fill="${B}"/><path d="M42 4 V16 H54" fill="${B2}"/>
      ${times(4, (i) => `<rect x="16" y="${22 + i * 6}" width="${i % 2 ? 18 : 28}" height="2.6" rx="1.3" fill="${SKY}"/>`)}<rect x="14" y="46" width="36" height="11" rx="2" fill="${W}"/>${mono(32, 54.5, 8, B, '.css')}`,
    questions: [
      Q('Quale tag collega un foglio di stile esterno?', '<link rel="stylesheet" href="stile.css">', '<style src="stile.css">', '<css href="stile.css">'),
      Q('Quale estensione ha un file di fogli di stile?', '.css', '.html', '.style'),
    ],
  },
  {
    name: 'Hover', label: ':hover',
    art: `<rect x="4" y="12" width="56" height="22" rx="6" fill="${LEAF}"/><rect x="10" y="21" width="36" height="4" rx="2" fill="${W}"/>
      <path d="M36 26 V52 L41.5 46.5 L46 56 L49.5 54.3 L45 45 L52.5 45 Z" fill="${W}" stroke="${D}" stroke-width="2" stroke-linejoin="round"/>${times(3, (i) => `<path d="M${30 - i * 5} ${42 + i * 2} L${24 - i * 5} ${46 + i * 3}" stroke="${Y}" stroke-width="2" stroke-linecap="round"/>`)}`,
    questions: [
      Q('Quando si applica lo stile a:hover?', 'Quando il puntatore passa sopra il link', 'Quando il link è già stato visitato', 'Quando la pagina si carica'),
      Q('Quale pseudo-classe indica un link già visitato?', ':visited', ':clicked', ':seen'),
    ],
  },
  {
    name: 'Transizione', label: 'tran­si­tion',
    art: `<rect x="2" y="22" width="16" height="16" rx="3" fill="${B}" opacity=".35"/><rect x="18" y="20" width="18" height="18" rx="5" fill="${PURPLE}" opacity=".6"/><circle cx="50" cy="30" r="11" fill="${PINK}"/>
      <path d="M6 50 C20 60 40 60 54 48" stroke="${D}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M48 46 L55 47 L53 54" stroke="${D}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    questions: [
      Q('Cosa fa la proprietà transition?', 'Rende graduale il cambiamento di una proprietà', 'Traduce il testo', 'Cambia pagina'),
      Q('Con quale regola CSS si descrivono i passaggi di un\'animazione?', '@keyframes', '@animation-steps', '@frames'),
    ],
  },
];

export default {
  id: 'html-css',
  name: 'HTML e CSS',
  emoji: '🧩',
  description: 'I tag dell\'HTML e le regole del CSS',
  images: 'src/themes/html-css/img',
  items,
};
