// Tema "C++ – principianti": le basi della programmazione in C++
// (variabili, tipi, input/output, condizioni, cicli, array e funzioni).
// Disegni originali in SVG.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C, times, text } from '../draw.js?v=27';

const { K, D, M, G, L, W, Y, P, R, B, B2, V, SKY, LEAF, ORANGE, PINK, PAPER, BROWN } = C;
const Q = (q, ...options) => ({ q, options, answer: 0 });
const CPP = '#00599c';
const PURPLE = '#7b5cd6';
// gli spazi diventano non separabili, così i rientri del codice restano visibili
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/ /g, '\u00A0');
// testo a spaziatura fissa, come nel codice
const mono = (x, y, size, color, s, weight = 800, anchor = 'middle') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-family="ui-monospace,Menlo,Consolas,monospace" font-weight="${weight}" text-anchor="${anchor}">${esc(s)}</text>`;
// foglio di codice scuro con una scritta in alto
const sheet = (label, bg = D, fg = Y) => `<rect x="4" y="4" width="56" height="56" rx="5" fill="${bg}"/>${label ? mono(32, 16, 9, fg, label) : ''}`;
// righe di codice allineate a sinistra: [[testo, colore], …]
const code = (y, size, gap, list) => list.map(([s, c], i) => mono(8, y + i * gap, size, c, s, 700, 'start')).join('');
// cartellino arrotondato con una parola chiave
const chip = (s, bg = CPP, fg = W, y = 22, size = 14) =>
  `<rect x="4" y="${y}" width="56" height="${size + 8}" rx="${(size + 8) / 2}" fill="${bg}"/>${mono(32, y + size + 1, size, fg, s)}`;
// esagono del logo "C++" (disegno originale)
const hexLogo = (cx, cy, r) => {
  const pts = times(6, (i) => { const a = ((60 * i - 30) * Math.PI) / 180; return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)} `; });
  return `<polygon points="${pts}" fill="${CPP}"/>`;
};
// scatola che rappresenta una variabile (cella di memoria)
const box = (x, y, w, h, val, name, c = SKY) =>
  `<path d="M${x} ${y + 6} L${x + 6} ${y} H${x + w + 6} V${y + h - 6} L${x + w} ${y + h} H${x} Z" fill="${BROWN}"/><rect x="${x}" y="${y + 6}" width="${w}" height="${h - 6}" fill="${c}" stroke="${D}" stroke-width="1"/>${mono(x + w / 2, y + h / 2 + 6, 11, D, val)}${name ? mono(x + w / 2, y + h + 9, 8, D, name) : ''}`;
// monitor con testo
const monitor = (lines) => `<rect x="4" y="6" width="56" height="40" rx="3" fill="${K}"/><rect x="8" y="10" width="48" height="32" fill="${D}"/><rect x="26" y="46" width="12" height="7" fill="${M}"/><rect x="18" y="53" width="28" height="4" rx="2" fill="${G}"/>${code(20, 7, 9, lines)}`;

const items = [
  {
    name: 'Linguaggio C++', label: 'C++',
    art: `${hexLogo(32, 32, 28)}${text(32, 39, 20, W, 'C++', 900)}`,
    questions: [
      Q('Chi ha creato il linguaggio C++?', 'Bjarne Stroustrup', 'Dennis Ritchie', 'James Gosling'),
      Q('Da quale linguaggio deriva il C++?', 'Dal C', 'Dal Java', 'Dal Python'),
    ],
  },
  {
    name: 'Hello World', label: 'Hello World',
    art: monitor([['cout <<', Y], ['"Ciao,', V], [' mondo!";', V]]),
    questions: [
      Q('Cosa fa di solito il primo programma "Hello World"?', 'Scrive un saluto sullo schermo', 'Cancella il disco', 'Apre una pagina web'),
      Q('In C++, i testi (stringhe) si scrivono tra…', 'Virgolette doppie " "', 'Parentesi tonde ( )', 'Asterischi * *'),
    ],
  },
  {
    name: 'Include', label: '#include',
    art: `${sheet('')}${mono(32, 26, 9, PINK, '#include')}${mono(32, 42, 8.5, V, '<iostream>')}<path d="M14 50 H50" stroke="${M}" stroke-width="2" stroke-dasharray="3 2"/>`,
    questions: [
      Q('Quale libreria si include per usare cout e cin?', '<iostream>', '<cmath>', '<string.io>'),
      Q('Da quale simbolo iniziano le direttive come include?', '#', '@', '$'),
    ],
  },
  {
    name: 'Funzione main', label: 'main',
    art: `${sheet('')}${code(17, 8, 9.5, [['int main()', Y], ['{', W], ['  ...', G], ['  return 0;', PINK], ['}', W]])}`,
    questions: [
      Q('Da quale funzione parte l\'esecuzione di un programma C++?', 'main', 'start', 'begin'),
      Q('Che cosa indica di solito "return 0;" alla fine del main?', 'Che il programma è finito senza errori', 'Che il programma ha 0 righe', 'Che va ripetuto da capo'),
    ],
  },
  {
    name: 'Cout', label: 'cout',
    art: monitor([['Risultato:', W], ['  42', V]]),
    questions: [
      Q('A cosa serve cout?', 'A scrivere dati sullo schermo', 'A leggere dati dalla tastiera', 'A chiudere il programma'),
      Q('Quale operatore si usa con cout?', '<<', '>>', '=='),
    ],
  },
  {
    name: 'Cin', label: 'cin',
    art: `<rect x="4" y="30" width="56" height="26" rx="4" fill="${M}"/>${times(3, (r) => times(7, (c) => `<rect x="${8 + c * 7.3}" y="${34 + r * 7}" width="5.5" height="5" rx="1" fill="${L}"/>`))}<rect x="16" y="4" width="32" height="18" rx="3" fill="${D}"/>${mono(32, 17, 9, Y, 'cin >>')}<path d="M32 22 V29" stroke="${Y}" stroke-width="2.5"/>`,
    questions: [
      Q('A cosa serve cin?', 'A leggere un valore dalla tastiera', 'A stampare sullo schermo', 'A creare un file'),
      Q('Quale operatore si usa con cin?', '>>', '<<', '::='),
    ],
  },
  {
    name: 'Variabile', label: 'Variabile',
    art: box(10, 8, 40, 36, '5', 'eta'),
    questions: [
      Q('Che cos\'è una variabile?', 'Uno spazio di memoria con un nome che contiene un valore', 'Un errore del programma', 'Un tipo di ciclo'),
      Q('Quale di questi è un nome di variabile valido in C++?', 'eta_studente', '2eta', 'eta studente'),
    ],
  },
  {
    name: 'Tipo int', label: 'int',
    art: `${chip('int', CPP, W, 6, 16)}${mono(32, 44, 15, D, '-3 0 7')}<rect x="8" y="50" width="48" height="2" fill="${G}"/>`,
    questions: [
      Q('Quale tipo si usa per i numeri interi?', 'int', 'double', 'char'),
      Q('Quanto vale 7 / 2 se entrambi sono int?', '3', '3.5', '4'),
    ],
  },
  {
    name: 'Tipo double', label: 'double',
    art: `${chip('double', PURPLE, W, 6, 13)}${mono(32, 44, 15, D, '3.14')}<rect x="8" y="50" width="48" height="2" fill="${G}"/>`,
    questions: [
      Q('Quale tipo si usa per i numeri con la virgola?', 'double', 'int', 'bool'),
      Q('In C++ come si scrive il numero tre e mezzo?', '3.5', '3,5', '3½'),
    ],
  },
  {
    name: 'Tipo char', label: 'char',
    art: `${chip('char', ORANGE, W, 6, 15)}<rect x="18" y="30" width="28" height="28" rx="4" fill="${PAPER}" stroke="${G}" stroke-width="1.5"/>${mono(32, 51, 20, D, "'A'")}`,
    questions: [
      Q('Che cosa contiene una variabile di tipo char?', 'Un singolo carattere', 'Una frase intera', 'Un numero con la virgola'),
      Q('Come si scrive un carattere in C++?', "Tra apici singoli, come 'A'", 'Tra virgolette doppie, come "A"', 'Senza niente, come A'),
    ],
  },
  {
    name: 'Tipo bool', label: 'bool',
    art: `${chip('bool', LEAF, W, 4, 14)}<rect x="6" y="32" width="24" height="24" rx="5" fill="${P}"/>${mono(18, 48, 9, W, 'true')}<rect x="34" y="32" width="24" height="24" rx="5" fill="${R}"/>${mono(46, 48, 8.5, W, 'false')}`,
    questions: [
      Q('Quali valori può avere una variabile bool?', 'true o false', 'Solo numeri da 0 a 9', 'Qualsiasi testo'),
      Q('Quanto vale l\'espressione 5 > 3?', 'true', 'false', '2'),
    ],
  },
  {
    name: 'Stringa', label: 'string',
    art: `${chip('string', CPP, W, 4, 13)}${times(5, (i) => `<rect x="${5 + i * 11}" y="32" width="10" height="16" rx="2" fill="${PAPER}" stroke="${G}" stroke-width="1.2"/>${mono(10 + i * 11, 44, 10, D, 'CIAO!'[i])}`)}<path d="M5 54 H59" stroke="${B2}" stroke-width="2.5" stroke-linecap="round"/>`,
    questions: [
      Q('Quale tipo della libreria standard si usa per contenere un testo?', 'string', 'text', 'word'),
      Q('Con quale operatore si uniscono due string?', '+', '&', '.'),
    ],
  },
  {
    name: 'Costante', label: 'const',
    art: `<rect x="14" y="28" width="36" height="30" rx="4" fill="${Y}"/><path d="M20 28 V20 A12 12 0 0 1 44 20 V28" stroke="${M}" stroke-width="5" fill="none"/>${mono(32, 48, 10, D, 'const')}`,
    questions: [
      Q('Cosa indica la parola const davanti a una variabile?', 'Che il suo valore non può cambiare', 'Che è un numero intero', 'Che è una funzione'),
      Q('Quale dichiarazione è corretta?', 'const double PI = 3.14;', 'double const = PI 3.14;', 'const PI;'),
    ],
  },
  {
    name: 'Assegnazione', label: 'Assegna\u00ADzione',
    art: `${box(36, 14, 22, 30, '7', 'x')}<rect x="4" y="22" width="16" height="16" rx="3" fill="${Y}"/>${mono(12, 34, 11, D, '7')}<path d="M22 30 H33" stroke="${D}" stroke-width="3"/><path d="M29 25 L34 30 L29 35" stroke="${D}" stroke-width="3" fill="none"/>`,
    questions: [
      Q('Che cosa fa l\'istruzione x = 7;?', 'Mette il valore 7 nella variabile x', 'Controlla se x è uguale a 7', 'Stampa 7 sullo schermo'),
      Q('Dopo int a = 2; a = a + 3; quanto vale a?', '5', '2', '3'),
    ],
  },
  {
    name: 'Resto della divisione', label: 'Modulo %',
    art: `<circle cx="32" cy="32" r="27" fill="${ORANGE}"/>${text(32, 44, 34, W, '%', 900)}`,
    questions: [
      Q('Quanto vale 17 % 5?', '2', '3', '3.4'),
      Q('Come si controlla se un numero n è pari?', 'n % 2 == 0', 'n / 2 == 0', 'n % 2 == 1'),
    ],
  },
  {
    name: 'Uguaglianza', label: 'Confronto ==',
    art: `<rect x="4" y="16" width="56" height="32" rx="6" fill="${B}"/>${mono(32, 39, 20, W, '==')}`,
    questions: [
      Q('Quale operatore controlla se due valori sono uguali?', '==', '=', '=>'),
      Q('Quale operatore significa "diverso da"?', '!=', '<>', '=/='),
    ],
  },
  {
    name: 'Operatori logici', label: 'AND OR NOT',
    art: `${sheet('')}${mono(32, 24, 12, Y, '&& ||')}${mono(32, 44, 14, PINK, '!')}`,
    questions: [
      Q('Quale operatore significa "e" (vero solo se entrambe le condizioni sono vere)?', '&&', '||', '!'),
      Q('Quanto vale true || false?', 'true', 'false', 'Dà errore'),
    ],
  },
  {
    name: 'If', label: 'if',
    art: `<path d="M32 4 L58 30 L32 56 L6 30 Z" fill="${Y}"/>${mono(32, 35, 14, D, 'if')}<path d="M6 30 H2 M58 30 H62" stroke="${D}" stroke-width="2"/>`,
    questions: [
      Q('A cosa serve l\'istruzione if?', 'A eseguire codice solo se una condizione è vera', 'A ripetere codice all\'infinito', 'A dichiarare una variabile'),
      Q('Dove si scrive la condizione di un if?', 'Tra parentesi tonde', 'Tra parentesi quadre', 'Tra virgolette'),
    ],
  },
  {
    name: 'Else', label: 'else',
    art: `<path d="M32 4 V18" stroke="${D}" stroke-width="3"/><path d="M32 18 L12 38 M32 18 L52 38" stroke="${D}" stroke-width="3"/><circle cx="12" cy="46" r="11" fill="${P}"/>${mono(12, 50, 8, W, 'if')}<circle cx="52" cy="46" r="11" fill="${R}"/>${mono(52, 50, 7.5, W, 'else')}`,
    questions: [
      Q('Quando viene eseguito il blocco else?', 'Quando la condizione dell\'if è falsa', 'Sempre, dopo l\'if', 'Mai'),
      Q('Come si controlla una seconda condizione dopo un if?', 'else if', 'elif', 'otherwise'),
    ],
  },
  {
    name: 'Switch', label: 'switch',
    art: `<rect x="4" y="4" width="56" height="16" rx="3" fill="${PURPLE}"/>${mono(32, 15.5, 9, W, 'switch')}${times(3, (i) => `<path d="M32 20 L${12 + i * 20} 34" stroke="${D}" stroke-width="2"/><rect x="${3 + i * 20}" y="34" width="18" height="22" rx="3" fill="${[B, LEAF, ORANGE][i]}"/>${mono(12 + i * 20, 48, 6.5, W, 'case')}`)}`,
    questions: [
      Q('Quale parola chiude ogni case di uno switch per non passare al successivo?', 'break', 'stop', 'end'),
      Q('Quale ramo di uno switch si esegue se nessun case corrisponde?', 'default', 'else', 'otherwise'),
    ],
  },
  {
    name: 'Ciclo for', label: 'for',
    art: `<circle cx="32" cy="32" r="22" fill="none" stroke="${CPP}" stroke-width="7"/><path d="M44 6 L56 12 L46 20" fill="${CPP}"/>${mono(32, 37, 14, D, 'for')}`,
    questions: [
      Q('Quante volte gira il ciclo for (int i = 0; i < 5; i++)?', '5', '4', '6'),
      Q('Il ciclo for si usa soprattutto quando…', 'Si sa quante volte ripetere', 'Non si vuole ripetere niente', 'Si vuole uscire dal programma'),
    ],
  },
  {
    name: 'Ciclo while', label: 'while',
    art: `<rect x="4" y="22" width="56" height="20" rx="10" fill="${LEAF}"/>${mono(32, 36, 12, W, 'while')}<path d="M14 22 C14 6 50 6 50 22" stroke="${D}" stroke-width="2.5" fill="none"/><path d="M45 17 L50 23 L55 17" stroke="${D}" stroke-width="2.5" fill="none"/><path d="M14 42 C14 58 50 58 50 42" stroke="${D}" stroke-width="2.5" fill="none"/>`,
    questions: [
      Q('Quando si ferma un ciclo while?', 'Quando la sua condizione diventa falsa', 'Dopo 10 giri', 'Quando trova un if'),
      Q('Cosa succede se la condizione di un while resta sempre vera?', 'Il ciclo non finisce mai (ciclo infinito)', 'Il programma la corregge da solo', 'Il ciclo non parte'),
    ],
  },
  {
    name: 'Ciclo do while', label: 'do while',
    art: `${sheet('')}${code(20, 8, 10, [['do {', Y], ['  i++;', W], ['} while', Y], ['  (i<3);', Y]])}`,
    questions: [
      Q('Quante volte viene eseguito almeno un ciclo do…while?', 'Almeno una volta', 'Mai, se la condizione è falsa', 'Almeno due volte'),
      Q('Dove si controlla la condizione in un do…while?', 'Alla fine di ogni giro', 'All\'inizio di ogni giro', 'Solo al primo giro'),
    ],
  },
  {
    name: 'Break', label: 'break',
    art: `<rect x="4" y="24" width="24" height="16" rx="3" fill="${G}"/><rect x="36" y="24" width="24" height="16" rx="3" fill="${G}"/><path d="M28 26 L32 32 L28 38 M36 26 L32 32 L36 38" stroke="${R}" stroke-width="2.5" fill="none"/>${mono(32, 56, 12, R, 'break')}${mono(32, 16, 8, D, 'STOP')}`,
    questions: [
      Q('Che cosa fa break dentro un ciclo?', 'Esce subito dal ciclo', 'Ricomincia il ciclo', 'Chiude il programma'),
      Q('Quale istruzione salta al giro successivo del ciclo?', 'continue', 'break', 'skip'),
    ],
  },
  {
    name: 'Array', label: 'Array',
    art: `${times(5, (i) => `<rect x="${4 + i * 11.2}" y="20" width="11" height="18" fill="${[SKY, Y, V, PINK, ORANGE][i]}" stroke="${D}" stroke-width="1.2"/>${mono(9.5 + i * 11.2, 33, 9, D, String([4, 8, 1, 6, 3][i]))}${mono(9.5 + i * 11.2, 50, 7, M, String(i))}`)}`,
    questions: [
      Q('Che cos\'è un array?', 'Una sequenza di elementi dello stesso tipo', 'Un singolo numero', 'Un tipo di ciclo'),
      Q('Quanti elementi contiene int v[10];?', '10', '9', '11'),
    ],
  },
  {
    name: 'Indice', label: 'Indice',
    art: `${times(4, (i) => `<rect x="${6 + i * 13}" y="26" width="13" height="18" fill="${i === 0 ? Y : SKY}" stroke="${D}" stroke-width="1.2"/>`)}${mono(12.5, 40, 10, D, 'v')}${mono(32, 16, 10, D, 'v[0]')}<path d="M18 18 L13 24" stroke="${R}" stroke-width="2"/>${times(4, (i) => mono(12.5 + i * 13, 54, 8, M, String(i)))}`,
    questions: [
      Q('Da quale indice parte un array in C++?', '0', '1', '-1'),
      Q('Se int v[5]; qual è l\'indice dell\'ultimo elemento?', '4', '5', '6'),
    ],
  },
  {
    name: 'Funzione', label: 'Funzione',
    art: `<path d="M2 32 H14" stroke="${D}" stroke-width="3"/><path d="M10 27 L15 32 L10 37" stroke="${D}" stroke-width="3" fill="none"/><rect x="16" y="14" width="32" height="36" rx="5" fill="${CPP}"/>${mono(32, 37, 13, W, 'f()')}<path d="M48 32 H60" stroke="${D}" stroke-width="3"/><path d="M56 27 L61 32 L56 37" stroke="${D}" stroke-width="3" fill="none"/>`,
    questions: [
      Q('A cosa serve una funzione?', 'A raggruppare istruzioni da riusare con un nome', 'A memorizzare un solo numero', 'A commentare il codice'),
      Q('Come si chiama (si esegue) una funzione di nome saluta?', 'saluta();', 'call saluta;', 'saluta[];'),
    ],
  },
  {
    name: 'Parametri', label: 'Parametri',
    art: `${sheet('')}${code(22, 8, 11, [['int somma(', Y], ['  int a,', V], ['  int b)', V]])}<circle cx="50" cy="50" r="6" fill="${PINK}"/>`,
    questions: [
      Q('Cosa sono i parametri di una funzione?', 'I valori che la funzione riceve in ingresso', 'Le variabili globali', 'I commenti della funzione'),
      Q('Dove si scrivono i parametri di una funzione?', 'Tra le parentesi tonde dopo il nome', 'Dopo il return', 'Prima del tipo'),
    ],
  },
  {
    name: 'Return', label: 'return',
    art: `<path d="M50 10 V30 A10 10 0 0 1 40 40 H14" stroke="${ORANGE}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M20 30 L10 40 L20 50" stroke="${ORANGE}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${mono(36, 58, 10, D, 'return')}`,
    questions: [
      Q('Che cosa fa return in una funzione?', 'Restituisce un valore e termina la funzione', 'Ripete la funzione', 'Stampa un valore'),
      Q('Una funzione int doppio(int x) che cosa deve restituire?', 'Un valore int', 'Niente', 'Una stringa'),
    ],
  },
  {
    name: 'Void', label: 'void',
    art: `<circle cx="32" cy="32" r="26" fill="${K}"/><circle cx="32" cy="32" r="18" fill="${D}"/><circle cx="32" cy="32" r="9" fill="${K}"/>${chip('void', PURPLE, W, 50, 9)}`,
    questions: [
      Q('Che cosa indica void come tipo di una funzione?', 'Che la funzione non restituisce alcun valore', 'Che la funzione è vuota e non fa niente', 'Che restituisce zero'),
      Q('Quale funzione è scritta correttamente?', 'void saluta() { cout << "Ciao"; }', 'void saluta() { return 5; }', 'saluta void() { }'),
    ],
  },
  {
    name: 'Commento', label: 'Commento',
    art: `<path d="M6 8 H58 V42 H26 L14 54 V42 H6 Z" fill="${PAPER}" stroke="${G}" stroke-width="1.5"/>${mono(32, 23, 10, LEAF, '// nota')}${mono(32, 36, 9, LEAF, '/* ... */')}`,
    questions: [
      Q('Come inizia un commento su una sola riga in C++?', '//', '#', '--'),
      Q('Il compilatore cosa fa con i commenti?', 'Li ignora', 'Li esegue', 'Li stampa'),
    ],
  },
  {
    name: 'Punto e virgola', label: 'Punto e virgola',
    art: `<circle cx="32" cy="32" r="27" fill="${Y}"/>${mono(32, 47, 42, D, ';')}`,
    questions: [
      Q('Con quale simbolo termina un\'istruzione in C++?', ';', '.', ':'),
      Q('Cosa succede se si dimentica il punto e virgola?', 'Il compilatore segnala un errore', 'Il programma va più veloce', 'Non succede niente'),
    ],
  },
  {
    name: 'Blocco di codice', label: 'Graffe { }',
    art: `${mono(32, 46, 40, CPP, '{ }')}<rect x="25" y="24" width="14" height="3" rx="1.5" fill="${G}"/><rect x="25" y="31" width="10" height="3" rx="1.5" fill="${G}"/>`,
    questions: [
      Q('A cosa servono le parentesi graffe { }?', 'A racchiudere un blocco di istruzioni', 'A scrivere un commento', 'A indicare un array vuoto'),
      Q('Una variabile dichiarata dentro un blocco { } è visibile…', 'Solo dentro quel blocco', 'In tutto il programma', 'In tutti i file'),
    ],
  },
  {
    name: 'Compilatore', label: 'Compilatore',
    art: `<rect x="2" y="16" width="16" height="22" rx="2" fill="${PAPER}" stroke="${G}" stroke-width="1.2"/>${mono(10, 30, 5.5, CPP, '.cpp')}<rect x="20" y="10" width="24" height="34" rx="4" fill="${M}"/>${times(6, (i) => `<rect x="31" y="15" width="2.4" height="6" fill="${Y}" transform="rotate(${i * 60} 32 27)"/>`)}<circle cx="32" cy="27" r="6" fill="${Y}"/><circle cx="32" cy="27" r="2.4" fill="${M}"/><rect x="46" y="16" width="16" height="22" rx="2" fill="${D}"/>${mono(54, 30, 5.5, V, '.exe')}${mono(32, 56, 7, D, 'g++')}`,
    questions: [
      Q('Che cosa fa il compilatore?', 'Traduce il codice sorgente in un programma eseguibile', 'Scrive il codice al posto nostro', 'Collega il computer a Internet'),
      Q('Quale estensione ha di solito un file sorgente C++?', '.cpp', '.exe', '.txt'),
    ],
  },
  {
    name: 'Bug', label: 'Bug',
    art: `<ellipse cx="32" cy="36" rx="14" ry="18" fill="${R}"/><path d="M32 18 V54" stroke="${K}" stroke-width="1.6"/><circle cx="32" cy="16" r="7" fill="${K}"/>${times(3, (i) => `<path d="M19 ${28 + i * 9} L8 ${24 + i * 10} M45 ${28 + i * 9} L56 ${24 + i * 10}" stroke="${K}" stroke-width="2.2" stroke-linecap="round"/>`)}<circle cx="26" cy="30" r="3" fill="${K}"/><circle cx="38" cy="42" r="3" fill="${K}"/><path d="M28 10 L24 4 M36 10 L40 4" stroke="${K}" stroke-width="1.8"/>`,
    questions: [
      Q('Che cos\'è un bug in un programma?', 'Un errore che lo fa funzionare male', 'Una nuova funzione', 'Un tipo di variabile'),
      Q('Come si chiama l\'attività di cercare e correggere i bug?', 'Debugging', 'Compiling', 'Booting'),
    ],
  },
  {
    name: 'Incremento', label: 'i++',
    art: `<circle cx="32" cy="32" r="27" fill="${LEAF}"/>${mono(32, 40, 20, W, 'i++')}`,
    questions: [
      Q('Che cosa fa i++?', 'Aumenta di 1 il valore di i', 'Raddoppia i', 'Somma i con se stesso due volte'),
      Q('Quale istruzione equivale a x = x + 5?', 'x += 5;', 'x =+ 5;', 'x ++ 5;'),
    ],
  },
];

export default {
  id: 'cpp-base',
  name: 'C++ – principianti',
  emoji: '➕',
  description: 'Le basi del C++: variabili, condizioni, cicli e funzioni',
  images: 'src/themes/cpp-base/img',
  items,
};
