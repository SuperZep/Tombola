// Tema "Excel: formule": le formule di base del foglio di calcolo (in italiano,
// con il punto e virgola come separatore) più le funzioni finanziarie RATA e VAL.FUT.
// Disegni originali in SVG, senza il logo del programma.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C, times, text } from '../draw.js?v=34';

const { K, D, M, G, L, W, Y, R, B, B2, V, SKY, LEAF, DLEAF, ORANGE, PINK, PAPER } = C;
const Q = (q, ...options) => ({ q, options, answer: 0 });
const XG = '#217346'; // verde da foglio di calcolo
const XL = '#cfe8d8'; // verde chiaro (cella selezionata)
const GOLD = '#e0b040';
const PURPLE = '#7b5cd6';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// testo a spaziatura fissa, come nelle formule
const mono = (x, y, size, color, s, weight = 800) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-family="ui-monospace,Menlo,Consolas,monospace" font-weight="${weight}" text-anchor="middle">${esc(s)}</text>`;

// Griglia di celle con intestazioni di righe e colonne.
// marks = { 'c,r': colore } per colorare singole celle (c e r partono da 0).
function grid(x, y, cols, rows, cw, ch, marks = {}, head = true) {
  const hw = head ? 6 : 0, hh = head ? 5 : 0;
  const w = hw + cols * cw, h = hh + rows * ch;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${W}"/>`;
  if (head) s += `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${L}"/><rect x="${x}" y="${y}" width="${hw}" height="${h}" fill="${L}"/>`;
  for (const [k, c] of Object.entries(marks)) {
    const [cc, rr] = k.split(',').map(Number);
    s += `<rect x="${x + hw + cc * cw}" y="${y + hh + rr * ch}" width="${cw}" height="${ch}" fill="${c}"/>`;
  }
  s += times(cols + 1, (i) => `<rect x="${x + hw + i * cw - 0.4}" y="${y}" width=".8" height="${h}" fill="${G}"/>`);
  s += times(rows + 1, (i) => `<rect x="${x}" y="${y + hh + i * ch - 0.4}" width="${w}" height=".8" fill="${G}"/>`);
  return s + `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${M}" stroke-width="1"/>`;
}
// barra della formula: "fx" e il testo della formula
function fbar(s, y = 4, color = D) {
  const size = Math.min(9, 44 / (s.length * 0.62));
  return `<rect x="3" y="${y}" width="58" height="15" rx="3" fill="${W}" stroke="${M}" stroke-width="1.2"/>`
    + `<rect x="3" y="${y}" width="13" height="15" rx="3" fill="${XG}"/>${text(9.5, y + 10.5, 7.5, W, 'fx')}`
    + mono(38.5, y + 7.5 + size * 0.36, size, color, s);
}
// cartellino con il nome di una funzione, per esempio SOMMA
function fn(name, bg = XG, fg = W, y = 6) {
  const size = Math.min(12, 54 / (name.length * 0.62));
  return `<rect x="3" y="${y}" width="58" height="19" rx="9.5" fill="${bg}"/>${mono(32, y + 9.5 + size * 0.36, size, fg, name)}`;
}
// funzione con sotto un pezzo di foglio
const fnGrid = (name, bg, marks) => `${fn(name, bg)}${grid(6, 30, 4, 4, 13, 7, marks)}`;
// colonna di numeri con il risultato sotto
function column(vals, res, resColor = XG) {
  let s = `<rect x="18" y="26" width="28" height="${vals.length * 8 + 12}" fill="${W}" stroke="${M}" stroke-width="1"/>`;
  vals.forEach((v, i) => { s += mono(32, 32.5 + i * 8, 7, D, v) + `<rect x="18" y="${34.5 + i * 8}" width="28" height=".8" fill="${G}"/>`; });
  const ry = 26 + vals.length * 8;
  return s + `<rect x="18" y="${ry}" width="28" height="12" fill="${resColor}"/>${mono(32, ry + 9, 8, W, res)}`;
}
// moneta con il simbolo dell'euro
const coin = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${GOLD}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.78}" fill="none" stroke="#c89a2c" stroke-width="${Math.max(1, r * 0.1)}"/>${text(cx, cy + r * 0.38, r * 1.05, '#8a6a1a', '€')}`;
// calendario con un numero
const cal = (x, y, s, w = 26) => `<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="3" fill="${W}" stroke="${G}" stroke-width="1.5"/><rect x="${x}" y="${y}" width="${w}" height="${w * 0.28}" rx="3" fill="${R}"/>${text(x + w / 2, y + w * 0.82, w * 0.45, D, s)}`;

const items = [
  // ——— le basi del foglio ———
  {
    name: 'Cella', label: 'Cella',
    art: `${grid(4, 6, 4, 6, 13, 8, { '1,2': XL })}<rect x="23" y="26" width="13" height="8" fill="none" stroke="${XG}" stroke-width="2.4"/><rect x="34" y="32" width="3.6" height="3.6" fill="${XG}"/>${mono(29.5, 32.2, 6, D, 'B3')}`,
    questions: [
      Q('Come si chiama l\'incrocio tra una riga e una colonna del foglio?', 'Cella', 'Casella di testo', 'Tabella'),
      Q('Come si chiama la cella che si trova nella colonna C e nella riga 5?', 'C5', '5C', 'C:5'),
    ],
  },
  {
    name: 'Simbolo uguale', label: 'Uguale',
    art: `${fbar('=A1+B1')}<rect x="12" y="26" width="40" height="32" rx="5" fill="${XG}"/><rect x="20" y="35" width="24" height="5" rx="2" fill="${W}"/><rect x="20" y="44" width="24" height="5" rx="2" fill="${W}"/>`,
    questions: [
      Q('Con quale simbolo deve iniziare una formula di Excel?', '=', '#', '?'),
      Q('Se in una cella scrivi A1+B1 senza l\'uguale, che cosa succede?', 'Excel lo considera un testo e non fa il calcolo', 'Excel fa comunque la somma', 'Compare un errore e il foglio si chiude'),
    ],
  },
  {
    name: 'Operatori', label: 'Operatori',
    art: `<rect x="6" y="6" width="24" height="24" rx="5" fill="${B}"/>${text(18, 26, 22, W, '+')}<rect x="34" y="6" width="24" height="24" rx="5" fill="${ORANGE}"/>${text(46, 26, 22, W, '−')}
      <rect x="6" y="34" width="24" height="24" rx="5" fill="${PURPLE}"/>${mono(18, 54, 22, W, '*')}<rect x="34" y="34" width="24" height="24" rx="5" fill="${XG}"/>${mono(46, 53, 20, W, '/')}`,
    questions: [
      Q('Quanto vale la formula =2+3*4?', '14', '20', '24'),
      Q('Quale simbolo si usa in Excel per la moltiplicazione?', '*', 'x', ':'),
    ],
  },
  {
    name: 'Intervallo', label: 'Intervallo',
    art: `${fbar('A1:B4')}${grid(8, 24, 3, 4, 14, 8, { '0,0': XL, '1,0': XL, '0,1': XL, '1,1': XL, '0,2': XL, '1,2': XL, '0,3': XL, '1,3': XL })}<rect x="14" y="29" width="28" height="32" fill="none" stroke="${XG}" stroke-width="2.4"/>`,
    questions: [
      Q('Quante celle comprende l\'intervallo A1:A10?', '10', '2', '11'),
      Q('Che cosa indicano i due punti in A1:B4?', 'Tutte le celle comprese tra A1 e B4', 'Solo le celle A1 e B4', 'La divisione di A1 per B4'),
    ],
  },
  {
    name: 'Riferimento assoluto', label: '$A$1',
    art: `${fbar('=B2*$A$1')}<circle cx="32" cy="42" r="17" fill="${GOLD}"/>${mono(32, 49, 20, '#6e4f10', '$')}<rect x="44" y="24" width="14" height="12" rx="2" fill="${D}"/>${text(51, 33, 7, W, 'F4')}`,
    questions: [
      Q('Che cosa succede copiando una formula che contiene $A$1?', 'Il riferimento $A$1 non cambia', 'Diventa A2, poi A3 e così via', 'Viene cancellato'),
      Q('Quale tasto aggiunge o toglie i simboli $ a un riferimento mentre scrivi la formula?', 'F4', 'F1', 'Esc'),
    ],
  },
  {
    name: 'Quadratino di riempimento', label: 'Trascina',
    art: `${grid(6, 6, 3, 6, 15, 8, { '1,0': XL, '1,1': XL, '1,2': XL, '1,3': XL })}<rect x="27" y="11" width="15" height="32" fill="none" stroke="${XG}" stroke-width="2.2"/><rect x="39" y="40" width="6" height="6" fill="${XG}" stroke="${W}" stroke-width="1"/>
      <path d="M48 44 L54 44 M51 41 L51 47" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/><path d="M34 48 V58 M30 54 L34 58 L38 54" stroke="${XG}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    questions: [
      Q('Che cosa fa il quadratino nell\'angolo in basso a destra della cella selezionata, se lo trascini?', 'Copia la formula o continua la serie nelle celle vicine', 'Cancella la cella', 'Cambia il colore della cella'),
      Q('Trascini in basso la formula =A1*2 scritta in B1: che formula trovi in B2?', '=A2*2', '=A1*2', '=A1*3'),
    ],
  },
  // ——— funzioni di base ———
  {
    name: 'SOMMA', label: 'Som\u00ADma',
    art: `${fn('SOMMA')}${column(['2', '4', '6'], '12')}`,
    questions: [
      Q('Se A1, A2 e A3 contengono 2, 4 e 6, quanto vale =SOMMA(A1:A3)?', '12', '6', '3'),
      Q('Quale formula somma i valori da B1 a B10?', '=SOMMA(B1:B10)', '=SOMMA(B1;10)', '=B1+10'),
    ],
  },
  {
    name: 'MEDIA', label: 'Media',
    art: `${fn('MEDIA', B)}${column(['2', '4', '6'], '4', B)}`,
    questions: [
      Q('Quanto vale =MEDIA(2;4;6)?', '4', '12', '6'),
      Q('Che cosa calcola la funzione MEDIA?', 'La media aritmetica dei valori', 'Il valore che compare più spesso', 'Il valore più grande'),
    ],
  },
  {
    name: 'MIN', label: 'MIN',
    art: `${fn('MIN', SKY, D)}<rect x="10" y="50" width="8" height="8" fill="${B}"/><rect x="22" y="36" width="8" height="22" fill="${G}"/><rect x="34" y="30" width="8" height="28" fill="${G}"/><rect x="46" y="40" width="8" height="18" fill="${G}"/><path d="M14 32 V45 M10 41 L14 45 L18 41" stroke="${B}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    questions: [
      Q('Che cosa restituisce =MIN(A1:A10)?', 'Il valore più piccolo dell\'intervallo', 'Il primo valore dell\'intervallo', 'Il numero di celle vuote'),
      Q('Quanto vale =MIN(8;3;5)?', '3', '8', '5'),
    ],
  },
  {
    name: 'MAX', label: 'MAX',
    art: `${fn('MAX', ORANGE)}<rect x="10" y="44" width="8" height="14" fill="${G}"/><rect x="22" y="38" width="8" height="20" fill="${G}"/><rect x="34" y="30" width="8" height="28" fill="${ORANGE}"/><rect x="46" y="42" width="8" height="16" fill="${G}"/><path d="M38 26 L34 30 H42 Z" fill="${ORANGE}"/>`,
    questions: [
      Q('Che cosa restituisce =MAX(A1:A10)?', 'Il valore più grande dell\'intervallo', 'L\'ultimo valore dell\'intervallo', 'La somma dei valori'),
      Q('Quanto vale =MAX(8;3;5)?', '8', '3', '16'),
    ],
  },
  {
    name: 'CONTA.NUMERI', label: 'Conta numeri',
    art: `${fn('CONTA.NUMERI', PURPLE)}${grid(10, 30, 1, 4, 22, 7, {}, false)}${mono(21, 35.5, 6, D, '5')}${mono(21, 42.5, 6, D, 'ciao')}${mono(21, 49.5, 6, D, '7')}${mono(21, 56.5, 6, D, '2')}<path d="M36 44 H44" stroke="${K}" stroke-width="2" stroke-linecap="round"/><circle cx="52" cy="44" r="7" fill="${PURPLE}"/>${text(52, 47.5, 9, W, '3')}`,
    questions: [
      Q('Che cosa conta la funzione CONTA.NUMERI?', 'Le celle che contengono numeri', 'Tutte le celle non vuote', 'Le celle vuote'),
      Q('In A1:A4 ci sono 5, "ciao", 7 e 2. Quanto vale =CONTA.NUMERI(A1:A4)?', '3', '4', '14'),
    ],
  },
  {
    name: 'CONTA.VALORI', label: 'Conta valori',
    art: `${fn('CONTA.VALORI', PINK, D)}${grid(10, 30, 1, 4, 22, 7, {}, false)}${mono(21, 35.5, 6, D, '5')}${mono(21, 42.5, 6, D, 'ciao')}${mono(21, 56.5, 6, D, '2')}<path d="M36 44 H44" stroke="${K}" stroke-width="2" stroke-linecap="round"/><circle cx="52" cy="44" r="7" fill="${PINK}"/>${text(52, 47.5, 9, D, '3')}`,
    questions: [
      Q('Che cosa conta la funzione CONTA.VALORI?', 'Le celle non vuote, con numeri o testo', 'Solo le celle con numeri', 'Solo le celle vuote'),
      Q('Quale funzione conta le celle vuote di un intervallo?', 'CONTA.VUOTE', 'CONTA.VALORI', 'CONTA.NUMERI'),
    ],
  },
  {
    name: 'CONTA.SE', label: 'Conta se',
    art: `${fn('CONTA.SE', XG)}${grid(10, 30, 1, 4, 22, 7, { '0,1': XL, '0,3': XL }, false)}${mono(21, 35.5, 6, D, '4')}${mono(21, 42.5, 6, D, '9')}${mono(21, 49.5, 6, D, '1')}${mono(21, 56.5, 6, D, '8')}${mono(46, 40, 7, XG, '>5')}<circle cx="46" cy="50" r="7" fill="${XG}"/>${text(46, 53.5, 9, W, '2')}`,
    questions: [
      Q('Che cosa fa =CONTA.SE(A1:A10;">5")?', 'Conta le celle con un valore maggiore di 5', 'Somma i valori maggiori di 5', 'Conta 5 celle'),
      Q('Quale formula conta quante volte compare la parola "sì" in B1:B20?', '=CONTA.SE(B1:B20;"sì")', '=SOMMA(B1:B20;"sì")', '=CONTA.NUMERI("sì")'),
    ],
  },
  {
    name: 'SOMMA.SE', label: 'Som\u00ADma se',
    art: `${fn('SOMMA.SE', DLEAF)}${grid(8, 30, 2, 3, 16, 8, { '0,0': XL, '1,0': XL, '0,2': XL, '1,2': XL }, false)}${mono(16, 36, 5.5, D, 'pane')}${mono(16, 44, 5.5, D, 'latte')}${mono(16, 52, 5.5, D, 'pane')}${mono(32, 36, 6, D, '2')}${mono(32, 44, 6, D, '3')}${mono(32, 52, 6, D, '4')}<circle cx="50" cy="44" r="8" fill="${DLEAF}"/>${text(50, 47.5, 9, W, '6')}`,
    questions: [
      Q('Che cosa fa la funzione SOMMA.SE?', 'Somma solo i valori che rispettano un criterio', 'Conta le celle che rispettano un criterio', 'Somma tutti i valori di un foglio'),
      Q('Che cosa calcola =SOMMA.SE(A1:A10;"pane";B1:B10)?', 'La somma dei valori di B nelle righe dove in A c\'è "pane"', 'Quante volte compare "pane"', 'La somma di A1:A10 e B1:B10'),
    ],
  },
  // ——— funzioni logiche ———
  {
    name: 'SE', label: 'SE',
    art: `${fn('SE', Y, D)}<path d="M32 28 L46 40 L32 52 L18 40 Z" fill="${D}"/>${text(32, 43.5, 9, W, '?')}<path d="M18 40 H8 V52" stroke="${LEAF}" stroke-width="2.6" fill="none"/><path d="M46 40 H56 V52" stroke="${R}" stroke-width="2.6" fill="none"/>
      <circle cx="8" cy="56" r="5" fill="${LEAF}"/><circle cx="56" cy="56" r="5" fill="${R}"/>`,
    questions: [
      Q('Che cosa restituisce =SE(A1>=6;"promosso";"bocciato") se A1 vale 7?', 'promosso', 'bocciato', 'VERO'),
      Q('Quanti argomenti ha la funzione SE?', 'Tre: il test, il valore se vero e il valore se falso', 'Uno: il test', 'Due: il valore se vero e il valore se falso'),
    ],
  },
  {
    name: 'Funzione E', label: 'E',
    art: `${fn('E(…)', B)}<circle cx="16" cy="40" r="8" fill="${LEAF}"/><path d="M12 40 L15 43 L20 37" stroke="${W}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${text(32, 45, 14, D, '+')}
      <circle cx="48" cy="40" r="8" fill="${LEAF}"/><path d="M44 40 L47 43 L52 37" stroke="${W}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="14" y="52" width="36" height="9" rx="4.5" fill="${LEAF}"/>${mono(32, 59, 7, W, 'VERO')}`,
    questions: [
      Q('Quando la funzione E restituisce VERO?', 'Quando tutte le condizioni sono vere', 'Quando almeno una condizione è vera', 'Quando tutte le condizioni sono false'),
      Q('Quanto vale =E(5>3;2>4)?', 'FALSO', 'VERO', '#VALORE!'),
    ],
  },
  {
    name: 'Funzione O', label: 'O',
    art: `${fn('O(…)', ORANGE)}<circle cx="16" cy="40" r="8" fill="${LEAF}"/><path d="M12 40 L15 43 L20 37" stroke="${W}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${text(32, 44, 9, D, 'o')}
      <circle cx="48" cy="40" r="8" fill="${R}"/><path d="M45 37 L51 43 M51 37 L45 43" stroke="${W}" stroke-width="2.2" stroke-linecap="round"/><rect x="14" y="52" width="36" height="9" rx="4.5" fill="${LEAF}"/>${mono(32, 59, 7, W, 'VERO')}`,
    questions: [
      Q('Quando la funzione O restituisce VERO?', 'Quando almeno una condizione è vera', 'Solo quando tutte le condizioni sono vere', 'Mai'),
      Q('Quanto vale =O(5>3;2>4)?', 'VERO', 'FALSO', '#NOME?'),
    ],
  },
  {
    name: 'ARROTONDA', label: 'Arrotonda',
    art: `${fn('ARROTONDA', B2)}${mono(32, 38, 10, D, '3,456')}<path d="M32 41 V48 M28 45 L32 49 L36 45" stroke="${B}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="16" y="50" width="32" height="12" rx="3" fill="${B}"/>${mono(32, 59, 10, W, '3,46')}`,
    questions: [
      Q('Quanto vale =ARROTONDA(3,456;2)?', '3,46', '3,45', '3,5'),
      Q('Nella funzione ARROTONDA, che cosa indica il secondo argomento?', 'Il numero di cifre decimali da tenere', 'Il numero da arrotondare', 'Di quanto aumentare il numero'),
    ],
  },
  {
    name: 'OGGI', label: 'Oggi',
    art: `${fn('OGGI()', R)}${cal(19, 30, '17', 28)}`,
    questions: [
      Q('Che cosa restituisce la funzione OGGI()?', 'La data di oggi', 'La data e l\'ora di oggi', 'Il giorno della settimana in lettere'),
      Q('Quanti argomenti vanno messi tra le parentesi di OGGI()?', 'Nessuno', 'Uno: la data', 'Due: giorno e mese'),
    ],
  },
  {
    name: 'Concatenare', label: 'Unire testi',
    art: `${fbar('="Ciao "&A1')}<rect x="4" y="28" width="22" height="12" rx="3" fill="${SKY}"/>${mono(15, 36.5, 7, D, 'Ciao')}<rect x="38" y="28" width="22" height="12" rx="3" fill="${PINK}"/>${mono(49, 36.5, 7, D, 'Anna')}${text(32, 38, 11, ORANGE, '&amp;')}
      <rect x="8" y="46" width="48" height="13" rx="3" fill="${XG}"/>${mono(32, 55.5, 7.5, W, 'Ciao Anna')}`,
    questions: [
      Q('Quale simbolo unisce due testi in una formula di Excel?', '&', '+', '#'),
      Q('Se A1 contiene "Anna", che cosa restituisce ="Ciao "&A1?', 'Ciao Anna', 'CiaoA1', '#VALORE!'),
    ],
  },
  {
    name: 'CERCA.VERT', label: 'Cerca vert',
    art: `${fn('CERCA.VERT', B)}${grid(6, 30, 3, 3, 13, 9, { '0,1': XL, '2,1': Y }, false)}<rect x="6" y="30" width="13" height="27" fill="none" stroke="${B}" stroke-width="2"/><path d="M21 43.5 H31" stroke="${B}" stroke-width="2" stroke-dasharray="2 1.6"/>
      <circle cx="53" cy="40" r="6" fill="none" stroke="${D}" stroke-width="2.6"/><path d="M57 45 L61 50" stroke="${D}" stroke-width="3" stroke-linecap="round"/>`,
    questions: [
      Q('Dove cerca il valore la funzione CERCA.VERT?', 'Nella prima colonna della tabella', 'Nell\'ultima riga della tabella', 'In tutto il foglio'),
      Q('In CERCA.VERT, che cosa si ottiene mettendo FALSO come ultimo argomento?', 'Una corrispondenza esatta', 'Una corrispondenza approssimata', 'Un errore sicuro'),
    ],
  },
  {
    name: 'Percentuale', label: 'Per cento',
    art: `<circle cx="32" cy="32" r="26" fill="${L}"/><path d="M32 32 L32 6 A26 26 0 0 1 58 32 Z" fill="${XG}"/>${text(28, 44, 20, D, '%')}`,
    questions: [
      Q('Il numero 0,25 con il formato Percentuale come appare?', '25%', '0,25%', '2,5%'),
      Q('Quale formula aumenta del 10% il prezzo che si trova in A1?', '=A1*1,1', '=A1+10', '=A1*10%'),
    ],
  },
  // ——— strumenti del foglio ———
  {
    name: 'Ordina', label: 'Ordina',
    art: `<rect x="8" y="8" width="30" height="48" rx="3" fill="${W}" stroke="${G}" stroke-width="1.5"/>${text(23, 24, 12, XG, 'A')}${text(23, 48, 12, R, 'Z')}<path d="M48 10 V52 M42 46 L48 53 L54 46" stroke="${D}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    questions: [
      Q('Ordinare una colonna di nomi in modo crescente significa…', 'Metterli in ordine alfabetico dalla A alla Z', 'Metterli dalla Z alla A', 'Metterli in ordine di lunghezza'),
      Q('Ordinando dei numeri in modo decrescente, quale numero va in cima?', 'Il più grande', 'Il più piccolo', 'Quello con più cifre decimali'),
    ],
  },
  {
    name: 'Filtro', label: 'Filtro',
    art: `<path d="M6 8 H58 L38 32 V54 L26 60 V32 Z" fill="${XG}"/><path d="M14 14 H50" stroke="${XL}" stroke-width="2.4" stroke-linecap="round"/>`,
    questions: [
      Q('Che cosa fa un filtro applicato a una tabella?', 'Mostra solo le righe che rispettano una condizione e nasconde le altre', 'Cancella le righe che non servono', 'Ordina le righe'),
      Q('Dopo aver tolto un filtro, che fine fanno le righe nascoste?', 'Ricompaiono tutte', 'Sono perse per sempre', 'Finiscono in un altro foglio'),
    ],
  },
  {
    name: 'Grafico', label: 'Grafico',
    art: `<rect x="4" y="6" width="56" height="52" rx="4" fill="${W}" stroke="${G}" stroke-width="1.5"/><rect x="12" y="34" width="8" height="18" fill="${B}"/><rect x="24" y="22" width="8" height="30" fill="${XG}"/><rect x="36" y="28" width="8" height="24" fill="${ORANGE}"/><rect x="48" y="14" width="8" height="38" fill="${PURPLE}"/><rect x="9" y="52" width="49" height="1.6" fill="${D}"/>`,
    questions: [
      Q('Quale grafico è più adatto per mostrare le parti di un totale, per esempio le spese di un mese?', 'A torta', 'A linee', 'A dispersione'),
      Q('Quale grafico è più adatto per mostrare come cambia la temperatura giorno dopo giorno?', 'A linee', 'A torta', 'Ad anello'),
    ],
  },
  {
    name: 'Formattazione condizionale', label: 'Colori SE',
    art: `${grid(8, 6, 2, 6, 22, 8, { '1,0': '#f4b4b0', '1,1': '#b8e0c0', '1,2': '#b8e0c0', '1,3': '#f4b4b0', '1,4': '#b8e0c0', '1,5': '#f4b4b0' })}${times(6, (i) => mono(39, 16.5 + i * 8, 6, D, ['4', '7', '8', '5', '9', '3'][i]))}${times(6, (i) => `<rect x="17" y="${13.5 + i * 8}" width="12" height="2" rx="1" fill="${G}"/>`)}`,
    questions: [
      Q('A che cosa serve la formattazione condizionale?', 'A cambiare l\'aspetto delle celle in base al loro valore', 'A ordinare i dati', 'A proteggere il foglio con una password'),
      Q('Vuoi colorare di rosso i voti sotto il 6: quale strumento usi?', 'La formattazione condizionale', 'Il filtro', 'La funzione SOMMA'),
    ],
  },
  {
    name: 'Errore divisione per zero', label: 'Diviso zero',
    art: `<path d="M32 4 L60 54 H4 Z" fill="${Y}" stroke="${ORANGE}" stroke-width="2" stroke-linejoin="round"/>${text(32, 38, 22, D, '!')}<rect x="6" y="46" width="52" height="14" rx="3" fill="${R}"/>${mono(32, 56.5, 9.5, W, '#DIV/0!')}`,
    questions: [
      Q('Quando compare l\'errore #DIV/0!?', 'Quando una formula divide per zero o per una cella vuota', 'Quando la colonna è troppo stretta', 'Quando si scrive male il nome di una funzione'),
      Q('Quale formula dà l\'errore #DIV/0! se B1 è vuota?', '=A1/B1', '=A1+B1', '=A1*B1'),
    ],
  },
  {
    name: 'Errore nome', label: 'Nome errato',
    art: `${fbar('=SOMA(A1:A3)', 4, R)}<circle cx="32" cy="40" r="15" fill="${R}"/>${text(32, 47, 20, W, '?')}<rect x="10" y="56" width="44" height="6" rx="3" fill="${D}"/>${mono(32, 61, 5.5, W, '#NOME?')}`,
    questions: [
      Q('Quando compare l\'errore #NOME?', 'Quando Excel non riconosce il nome di una funzione, per esempio =SOMA(A1:A3)', 'Quando si divide per zero', 'Quando il risultato è troppo grande'),
      Q('Se una cella mostra ######, che cosa conviene fare?', 'Allargare la colonna', 'Riscrivere la formula', 'Cancellare il foglio'),
    ],
  },
  // ——— funzioni finanziarie: RATA e VAL.FUT ———
  {
    name: 'Tasso', label: 'Tasso',
    art: `<rect x="6" y="10" width="52" height="44" rx="8" fill="${XG}"/>${text(32, 42, 26, W, '%')}<path d="M44 20 L52 14 L52 22" stroke="${Y}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M38 26 L52 14" stroke="${Y}" stroke-width="2.4" stroke-linecap="round"/>`,
    questions: [
      Q('In RATA e VAL.FUT, il tasso deve riferirsi…', 'Allo stesso periodo delle rate (annuale se annuali, mensile se mensili)', 'Sempre a un anno, anche con rate mensili', 'A tutta la durata del prestito'),
      Q('Come si può scrivere in una formula un tasso del 5%?', '5% oppure 0,05', '5', '0,5'),
    ],
  },
  {
    name: 'Periodi', label: 'Periodi',
    art: `${times(3, (r) => times(4, (c) => cal(5 + c * 14, 8 + r * 17, String(r * 4 + c + 1), 12)))}`,
    questions: [
      Q('Che cosa indica l\'argomento periodi nelle funzioni RATA e VAL.FUT?', 'Il numero totale delle rate o dei versamenti', 'L\'importo di ogni rata', 'Il tasso d\'interesse'),
      Q('Un prestito di 3 anni con una rata al mese: quanti periodi ci sono?', '36', '3', '12'),
    ],
  },
  {
    name: 'Valore attuale', label: 'VA',
    art: `${coin(22, 24, 12)}${coin(40, 28, 10)}${coin(30, 42, 11)}<rect x="10" y="54" width="44" height="7" rx="3.5" fill="${XG}"/>${mono(32, 59.8, 6, W, 'VA = oggi')}`,
    questions: [
      Q('Nella funzione RATA, che cosa rappresenta l\'argomento va (valore attuale)?', 'La somma presa in prestito oggi', 'La somma che si avrà alla fine', 'La rata da pagare'),
      Q('Quale funzione di Excel calcola quanto vale oggi una serie di rate future?', 'VA', 'VAL.FUT', 'SOMMA'),
    ],
  },
  {
    name: 'RATA', label: 'Rata',
    art: `${fn('RATA', XG)}<path d="M8 56 V34 L32 26 L56 34 V56 Z" fill="${PAPER}" stroke="${G}" stroke-width="1.5"/><rect x="26" y="42" width="12" height="14" fill="${B}"/>${coin(48, 46, 8)}${coin(14, 46, 6)}`,
    questions: [
      Q('Che cosa calcola la funzione RATA?', 'La rata costante per restituire un prestito con un certo tasso e numero di periodi', 'Il numero di rate di un prestito', 'Il tasso d\'interesse di un prestito'),
      Q('Quanto restituisce =RATA(0;12;-1200)?', '100', '1.200', '12'),
    ],
  },
  {
    name: 'VAL.FUT', label: 'Valore futuro',
    art: `${fn('VAL.FUT', DLEAF)}${coin(12, 54, 6)}${coin(24, 50, 6)}${coin(24, 44, 6)}${coin(37, 50, 6)}${coin(37, 44, 6)}${coin(37, 38, 6)}${coin(51, 50, 6)}${coin(51, 44, 6)}${coin(51, 38, 6)}${coin(51, 32, 6)}`,
    questions: [
      Q('Che cosa calcola la funzione VAL.FUT?', 'Quanto varrà in futuro un investimento con versamenti periodici e interesse', 'La rata di un mutuo', 'Quanto vale oggi una somma futura'),
      Q('Quanto restituisce =VAL.FUT(0;10;-100)?', '1.000', '100', '10'),
    ],
  },
  {
    name: 'Segno dei flussi', label: 'Segno meno',
    art: `<circle cx="20" cy="32" r="15" fill="${LEAF}"/>${text(20, 40, 22, W, '+')}<circle cx="44" cy="32" r="15" fill="${R}"/>${text(44, 40, 22, W, '−')}<rect x="8" y="52" width="48" height="8" rx="4" fill="${D}"/>${mono(32, 58.5, 6, W, 'entra / esce')}`,
    questions: [
      Q('Perché =RATA(5%;10;10000) dà un risultato negativo?', 'Perché la rata è denaro che esce, mentre il prestito ricevuto è denaro che entra', 'Perché c\'è un errore nella formula', 'Perché il tasso è troppo alto'),
      Q('Per avere da VAL.FUT un risultato positivo, come si scrivono i versamenti?', 'Con il segno meno, perché sono soldi che escono', 'Con il segno più', 'Tra virgolette'),
    ],
  },
  {
    name: 'Rate mensili', label: 'Mensili',
    art: `${cal(4, 6, '12', 28)}${mono(46, 22, 12, XG, '/12')}${fbar('=RATA(6%/12;...)', 42)}`,
    questions: [
      Q('Prestito al 6% annuo con rate mensili: quale tasso si mette in RATA?', '6%/12', '6%', '6%*12'),
      Q('Mutuo di 20 anni con rate mensili: che cosa si mette come periodi?', '20*12', '20', '20/12'),
    ],
  },
  {
    name: 'Argomento tipo', label: 'Tipo',
    art: `<rect x="4" y="26" width="56" height="4" rx="2" fill="${G}"/>${times(4, (i) => `<rect x="${5 + i * 18}" y="20" width="2.4" height="16" rx="1.2" fill="${M}"/>`)}${coin(9, 12, 6)}${coin(27, 12, 6)}${coin(45, 12, 6)}
      <rect x="4" y="42" width="26" height="16" rx="4" fill="${B}"/>${mono(17, 53, 7, W, 'tipo 1')}<rect x="34" y="42" width="26" height="16" rx="4" fill="${M}"/>${mono(47, 53, 7, W, 'tipo 0')}`,
    questions: [
      Q('Nelle funzioni RATA e VAL.FUT, che cosa indica tipo = 1?', 'Che i pagamenti avvengono all\'inizio di ogni periodo', 'Che i pagamenti avvengono alla fine di ogni periodo', 'Che il tasso è annuale'),
      Q('Se l\'argomento tipo non si scrive, Excel considera i pagamenti…', 'Alla fine di ogni periodo', 'All\'inizio di ogni periodo', 'A metà di ogni periodo'),
    ],
  },
];

export default {
  id: 'excel',
  name: 'Excel: formule',
  emoji: '🧮',
  description: 'Le formule di base del foglio di calcolo, più RATA e VAL.FUT',
  images: 'src/themes/excel/img',
  items,
};
