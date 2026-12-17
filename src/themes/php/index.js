// Tema "PHP": il linguaggio lato server per le pagine web
// (sintassi, variabili, array, form, sessioni, database e sicurezza).
// Disegni originali in SVG, senza loghi ufficiali.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C, times, text } from '../draw.js?v=30';

const { K, D, M, G, L, W, Y, P, R, B, B2, V, SKY, LEAF, ORANGE, PINK, PAPER, BROWN } = C;
const Q = (q, ...options) => ({ q, options, answer: 0 });
const PHP = '#777bb4';
const PHPD = '#4f5b93';
// gli spazi diventano non separabili, così i rientri del codice restano visibili
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/ /g, '\u00A0');
// testo a spaziatura fissa, come nel codice
const mono = (x, y, size, color, s, weight = 800, anchor = 'middle') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-family="ui-monospace,Menlo,Consolas,monospace" font-weight="${weight}" text-anchor="${anchor}">${esc(s)}</text>`;
// foglio di codice scuro
const sheet = (bg = D) => `<rect x="4" y="4" width="56" height="56" rx="5" fill="${bg}"/>`;
// righe di codice allineate a sinistra: [[testo, colore], …]
const code = (y, size, gap, list, x = 8) => list.map(([s, c], i) => mono(x, y + i * gap, size, c, s, 700, 'start')).join('');
// cartellino arrotondato con una parola chiave
const chip = (s, bg = PHP, fg = W, y = 22, size = 14) =>
  `<rect x="4" y="${y}" width="56" height="${size + 8}" rx="${(size + 8) / 2}" fill="${bg}"/>${mono(32, y + size + 1, size, fg, s)}`;
// finestra del browser
const page = (bar = PHP) => `<rect x="4" y="6" width="56" height="52" rx="4" fill="${W}" stroke="${G}" stroke-width="1.5"/><rect x="4" y="6" width="56" height="9" rx="4" fill="${bar}"/><circle cx="9" cy="10.5" r="1.6" fill="${R}"/><circle cx="14" cy="10.5" r="1.6" fill="${Y}"/><circle cx="19" cy="10.5" r="1.6" fill="${V}"/>`;
// server (armadio con dischi)
const server = (x, y, w = 22, h = 34) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${M}"/>${times(3, (i) => `<rect x="${x + 3}" y="${y + 4 + i * (h / 3.2)}" width="${w - 6}" height="${h / 4.5}" rx="1" fill="${D}"/><circle cx="${x + w - 6}" cy="${y + 4 + i * (h / 3.2) + h / 9}" r="1.4" fill="${V}"/>`)}`;
// cilindro del database
const db = (cx, y, r = 16, h = 30, c = B) => `<path d="M${cx - r} ${y} V${y + h} A${r} 6 0 0 0 ${cx + r} ${y + h} V${y} Z" fill="${c}"/><ellipse cx="${cx}" cy="${y}" rx="${r}" ry="6" fill="${B2}"/><path d="M${cx - r} ${y + h / 2} A${r} 6 0 0 0 ${cx + r} ${y + h / 2}" stroke="${SKY}" stroke-width="1.5" fill="none"/>`;
// elefantino (disegno originale)
const elephant = `<ellipse cx="34" cy="34" rx="22" ry="17" fill="${PHP}"/><ellipse cx="20" cy="28" rx="9" ry="11" fill="${PHPD}"/><path d="M12 34 C6 40 6 50 12 54" stroke="${PHP}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="16" cy="26" r="1.8" fill="${K}"/>${times(4, (i) => `<rect x="${18 + i * 9}" y="44" width="6" height="12" rx="2" fill="${PHP}"/>`)}`;

const items = [
  {
    name: 'Linguaggio PHP', label: 'PHP',
    art: `<ellipse cx="32" cy="32" rx="29" ry="18" fill="${PHP}"/>${text(32, 40, 20, W, 'php', 900)}`,
    questions: [
      Q('Dove viene eseguito il codice PHP?', 'Sul server web', 'Nel browser dell\'utente', 'Sulla stampante'),
      Q('Che cosa riceve il browser da una pagina .php?', 'Il risultato (di solito HTML), non il codice PHP', 'Il codice PHP da eseguire', 'Un file .exe'),
    ],
  },
  {
    name: 'Mascotte elefante', label: 'Elefantino',
    art: elephant,
    questions: [
      Q('Quale animale è la mascotte del PHP?', 'Un elefante', 'Un serpente', 'Un pinguino'),
      Q('Che cosa significava in origine la sigla PHP?', 'Personal Home Page', 'Program Hyper Processor', 'Public HTML Page'),
    ],
  },
  {
    name: 'Tag di apertura', label: '<?php',
    art: `${sheet()}${mono(32, 28, 13, PINK, '<?php')}${mono(32, 48, 13, PINK, '?>')}`,
    questions: [
      Q('Con quale tag inizia un blocco di codice PHP?', '<?php', '<php>', '<script php>'),
      Q('Quale estensione ha di solito un file PHP?', '.php', '.html', '.ph'),
    ],
  },
  {
    name: 'Echo', label: 'echo',
    art: `${page()}${mono(32, 30, 7, D, 'echo "Ciao";')}<path d="M14 40 Q20 46 14 52 M20 38 Q28 46 20 54 M26 36 Q36 46 26 56" stroke="${PHP}" stroke-width="2" fill="none"/>${mono(46, 50, 9, LEAF, 'Ciao')}`,
    questions: [
      Q('Che cosa fa l\'istruzione echo?', 'Scrive testo nella pagina generata', 'Legge un file', 'Ripete il codice due volte'),
      Q('Quale istruzione mostra la struttura e il tipo di una variabile per il debug?', 'var_dump()', 'echo_type()', 'show()'),
    ],
  },
  {
    name: 'Variabile', label: 'Variabile $',
    art: `<circle cx="32" cy="26" r="22" fill="${ORANGE}"/>${mono(32, 36, 28, W, '$')}${mono(32, 60, 9, D, '$nome')}`,
    questions: [
      Q('Con quale simbolo iniziano le variabili in PHP?', '$', '@', '#'),
      Q('In PHP bisogna dichiarare il tipo di una variabile prima di usarla?', 'No, il tipo dipende dal valore assegnato', 'Sì, sempre', 'Solo per i numeri'),
    ],
  },
  {
    name: 'Concatenazione', label: 'Punto .',
    art: `<rect x="2" y="20" width="22" height="16" rx="3" fill="${SKY}"/>${mono(13, 31, 6, D, '"Ciao"')}<circle cx="32" cy="28" r="4" fill="${R}"/><rect x="40" y="20" width="22" height="16" rx="3" fill="${SKY}"/>${mono(51, 31, 7, D, '$n')}${mono(32, 54, 8, D, '"Ciao" . $n')}`,
    questions: [
      Q('Quale operatore unisce due stringhe in PHP?', '. (punto)', '+', '&'),
      Q('Quale operatore aggiunge testo in fondo a una variabile stringa?', '.=', '+=', '&='),
    ],
  },
  {
    name: 'Virgolette', label: 'Virgolette',
    art: `<rect x="4" y="8" width="56" height="20" rx="4" fill="${LEAF}"/>${mono(32, 22, 8, W, '"Ciao $n"')}<rect x="4" y="36" width="56" height="20" rx="4" fill="${M}"/>${mono(32, 50, 8, W, "'Ciao $n'")}`,
    questions: [
      Q('In quali stringhe PHP sostituisce le variabili con il loro valore?', 'In quelle tra virgolette doppie', 'In quelle tra apici singoli', 'In nessuna delle due'),
      Q('Se $n = "Ada"; che cosa stampa echo \'Ciao $n\';?', 'Ciao $n', 'Ciao Ada', 'Un errore'),
    ],
  },
  {
    name: 'Array', label: 'Array',
    art: `${mono(32, 14, 8, D, '$v = [3, 8, 5];')}${times(3, (i) => `<rect x="${8 + i * 16}" y="22" width="16" height="18" fill="${[SKY, Y, V][i]}" stroke="${D}" stroke-width="1.2"/>${mono(16 + i * 16, 35, 9, D, String([3, 8, 5][i]))}${mono(16 + i * 16, 52, 8, M, String(i))}`)}`,
    questions: [
      Q('Quale funzione conta gli elementi di un array?', 'count()', 'length()', 'size()'),
      Q('Come si aggiunge un elemento in fondo all\'array $v?', '$v[] = 7;', '$v + 7;', 'add($v, 7);'),
    ],
  },
  {
    name: 'Array associativo', label: 'Array chiavi',
    art: `${times(3, (i) => `<rect x="4" y="${6 + i * 18}" width="26" height="13" rx="2" fill="${Y}"/>${mono(17, 15 + i * 18, 6.5, D, ['"nome"', '"eta"', '"citta"'][i])}${mono(36, 15.5 + i * 18, 8, PHPD, '=>')}<rect x="42" y="${6 + i * 18}" width="18" height="13" rx="2" fill="${SKY}"/>`)}`,
    questions: [
      Q('Quale simbolo collega chiave e valore in un array associativo PHP?', '=>', '->', ':'),
      Q('Come si legge il valore della chiave "nome" dall\'array $p?', '$p["nome"]', '$p->nome()', '$p.nome'),
    ],
  },
  {
    name: 'Foreach', label: 'foreach',
    art: `<circle cx="32" cy="30" r="22" fill="none" stroke="${PHP}" stroke-width="6"/><path d="M44 6 L56 10 L48 18" fill="${PHP}"/>${mono(32, 34, 9, D, 'foreach')}${mono(32, 62, 7, D, '$v as $x')}`,
    questions: [
      Q('A cosa serve il ciclo foreach?', 'A scorrere tutti gli elementi di un array', 'A ripetere all\'infinito', 'A leggere un file riga per riga'),
      Q('Come si leggono chiave e valore in un foreach?', 'foreach ($a as $k => $v)', 'foreach ($k, $v in $a)', 'foreach ($a => $k as $v)'),
    ],
  },
  {
    name: 'If e elseif', label: 'if elseif',
    art: `<path d="M32 4 L54 24 L32 44 L10 24 Z" fill="${Y}"/>${mono(32, 28, 10, D, 'if')}<path d="M10 24 H4 V54 M54 24 H60 V54" stroke="${D}" stroke-width="2" fill="none"/>${mono(32, 58, 8, PHPD, 'elseif')}`,
    questions: [
      Q('Come si scrive in PHP "altrimenti se" in una sola parola?', 'elseif', 'elif', 'elsif'),
      Q('Che differenza c\'è tra == e === in PHP?', '=== confronta anche il tipo, oltre al valore', 'Sono identici', '=== assegna un valore'),
    ],
  },
  {
    name: 'Ciclo for', label: 'for',
    art: `${sheet()}${code(22, 7, 11, [['for ($i=0;', Y], ['  $i<3;', Y], ['  $i++)', Y], ['echo $i;', V]])}`,
    questions: [
      Q('Che cosa stampa for ($i = 0; $i < 3; $i++) echo $i;?', '012', '123', '0123'),
      Q('Che cosa fa $i++?', 'Aumenta $i di 1', 'Raddoppia $i', 'Stampa $i'),
    ],
  },
  {
    name: 'Ciclo while', label: 'while',
    art: `<rect x="4" y="22" width="56" height="20" rx="10" fill="${LEAF}"/>${mono(32, 36, 12, W, 'while')}<path d="M14 22 C14 6 50 6 50 22" stroke="${D}" stroke-width="2.5" fill="none"/><path d="M45 17 L50 23 L55 17" stroke="${D}" stroke-width="2.5" fill="none"/><path d="M14 42 C14 58 50 58 50 42" stroke="${D}" stroke-width="2.5" fill="none"/>`,
    questions: [
      Q('Quando si ferma un ciclo while?', 'Quando la condizione diventa falsa', 'Dopo 100 giri', 'Quando la pagina si chiude'),
      Q('Quale istruzione esce subito da un ciclo?', 'break', 'exit loop', 'stop'),
    ],
  },
  {
    name: 'Funzione', label: 'function',
    art: `<rect x="4" y="8" width="56" height="48" rx="6" fill="${PHPD}"/>${mono(32, 26, 8, Y, 'function')}${mono(32, 42, 9, W, 'saluta()')}`,
    questions: [
      Q('Con quale parola chiave si definisce una funzione in PHP?', 'function', 'def', 'func'),
      Q('Quale parola restituisce un valore da una funzione?', 'return', 'echo', 'give'),
    ],
  },
  {
    name: 'Commento', label: 'Commento',
    art: `<path d="M6 8 H58 V42 H26 L14 54 V42 H6 Z" fill="${PAPER}" stroke="${G}" stroke-width="1.5"/>${mono(32, 20, 8, LEAF, '// nota')}${mono(32, 30, 8, LEAF, '# nota')}${mono(32, 40, 8, LEAF, '/* ... */')}`,
    questions: [
      Q('Quale di questi è un commento valido in PHP?', '// commento', '<!-- commento --> dentro il codice PHP', '-- commento'),
      Q('Il codice nei commenti viene eseguito?', 'No, viene ignorato', 'Sì, sempre', 'Solo sul server'),
    ],
  },
  {
    name: 'Form HTML', label: 'Form',
    art: `${page()}<rect x="10" y="20" width="44" height="8" rx="2" fill="${W}" stroke="${G}" stroke-width="1.2"/><rect x="10" y="32" width="44" height="8" rx="2" fill="${W}" stroke="${G}" stroke-width="1.2"/><rect x="30" y="44" width="24" height="9" rx="3" fill="${LEAF}"/>${mono(42, 50.5, 6, W, 'Invia')}`,
    questions: [
      Q('Quale attributo del tag form indica il file PHP che riceve i dati?', 'action', 'method', 'target'),
      Q('Quale attributo di un input dà il nome con cui PHP lo riceve?', 'name', 'id', 'value'),
    ],
  },
  {
    name: 'GET', label: '$_GET',
    art: `<rect x="4" y="14" width="56" height="14" rx="7" fill="${L}"/>${mono(32, 24, 6, D, 'pagina.php?id=7')}${chip('$_GET', ORANGE, W, 36, 13)}`,
    questions: [
      Q('Dove viaggiano i dati inviati con il metodo GET?', 'Nell\'indirizzo (URL) della pagina', 'Nascosti nel corpo della richiesta', 'In un file sul disco'),
      Q('Con l\'indirizzo pagina.php?id=7 come si legge il 7 in PHP?', '$_GET["id"]', '$_POST["id"]', '$id["GET"]'),
    ],
  },
  {
    name: 'POST', label: '$_POST',
    art: `<rect x="6" y="10" width="52" height="34" rx="3" fill="${PAPER}" stroke="${G}" stroke-width="1.5"/><path d="M6 10 L32 30 L58 10" stroke="${G}" stroke-width="1.5" fill="none"/>${chip('$_POST', PHPD, W, 42, 12)}`,
    questions: [
      Q('Quale metodo si preferisce per inviare una password da un form?', 'POST', 'GET', 'LINK'),
      Q('Quale array contiene i dati di un form inviato con method="post"?', '$_POST', '$_FORM', '$_SEND'),
    ],
  },
  {
    name: 'Sessione', label: 'Sessione',
    art: `<rect x="8" y="8" width="48" height="34" rx="5" fill="${PHP}"/><circle cx="32" cy="22" r="7" fill="${PAPER}"/><path d="M20 38 A12 10 0 0 1 44 38 Z" fill="${PAPER}"/>${mono(32, 56, 7, D, 'session_start()')}`,
    questions: [
      Q('Quale funzione bisogna chiamare prima di usare $_SESSION?', 'session_start()', 'session_open()', 'start_session()'),
      Q('A cosa servono le sessioni?', 'A ricordare dati dell\'utente tra una pagina e l\'altra', 'A velocizzare il database', 'A cambiare il colore delle pagine'),
    ],
  },
  {
    name: 'Cookie', label: 'Cookie',
    art: `<circle cx="32" cy="32" r="26" fill="${BROWN}"/><circle cx="32" cy="32" r="22" fill="#c8915a"/>${[[22, 22], [40, 20], [30, 36], [44, 40], [20, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#4a2f1a"/>`).join('')}`,
    questions: [
      Q('Dove viene salvato un cookie?', 'Nel browser dell\'utente', 'Nel database del server', 'Nel file php.ini'),
      Q('Quale funzione PHP crea un cookie?', 'setcookie()', 'cookie_create()', 'make_cookie()'),
    ],
  },
  {
    name: 'Include', label: 'include',
    art: `<rect x="2" y="18" width="28" height="32" rx="2" fill="${PAPER}" stroke="${G}" stroke-width="1.2"/>${mono(16, 38, 5, PHPD, 'menu.php')}<rect x="36" y="8" width="24" height="48" rx="2" fill="${W}" stroke="${PHP}" stroke-width="2"/><rect x="39" y="12" width="18" height="8" fill="${SKY}"/><path d="M28 34 H38" stroke="${D}" stroke-width="2.5"/><path d="M34 30 L38 34 L34 38" stroke="${D}" stroke-width="2.5" fill="none"/>`,
    questions: [
      Q('Che differenza c\'è tra include e require se il file manca?', 'require ferma lo script con un errore, include dà solo un avviso', 'Nessuna differenza', 'include ferma lo script, require no'),
      Q('Che cosa fa require_once?', 'Include il file solo se non è già stato incluso', 'Include il file una volta al giorno', 'Esegue il file e poi lo cancella'),
    ],
  },
  {
    name: 'Isset', label: 'isset',
    art: `<rect x="4" y="10" width="56" height="28" rx="5" fill="${D}"/>${mono(32, 28, 9, Y, 'isset($x)')}<circle cx="20" cy="50" r="8" fill="${P}"/><path d="M16 50 L19 53 L24 47" stroke="${W}" stroke-width="2" fill="none"/><circle cx="44" cy="50" r="8" fill="${R}"/><path d="M40 46 L48 54 M48 46 L40 54" stroke="${W}" stroke-width="2"/>`,
    questions: [
      Q('Che cosa controlla isset($x)?', 'Che la variabile esista e non sia null', 'Che sia un numero', 'Che sia una stringa vuota'),
      Q('Quale funzione restituisce true per una stringa vuota "" o per 0?', 'empty()', 'isset()', 'is_null()'),
    ],
  },
  {
    name: 'Funzioni sulle stringhe', label: 'strlen',
    art: `${times(5, (i) => `<rect x="${5 + i * 11}" y="12" width="10" height="16" rx="2" fill="${PAPER}" stroke="${G}" stroke-width="1.2"/>${mono(10 + i * 11, 24, 9, D, 'PHP!!'[i])}`)}${chip('strlen = 5', PHP, W, 38, 8)}`,
    questions: [
      Q('Quale funzione restituisce la lunghezza di una stringa?', 'strlen()', 'count()', 'length()'),
      Q('Quale funzione trasforma una stringa in maiuscolo?', 'strtoupper()', 'upper()', 'toUpper()'),
    ],
  },
  {
    name: 'Costante', label: 'Costante',
    art: `<rect x="14" y="28" width="36" height="30" rx="4" fill="${Y}"/><path d="M20 28 V20 A12 12 0 0 1 44 20 V28" stroke="${M}" stroke-width="5" fill="none"/>${mono(32, 48, 9, D, 'define')}`,
    questions: [
      Q('Con quali modi si definisce una costante in PHP?', 'define() oppure const', 'var oppure let', 'static oppure final'),
      Q('Le costanti in PHP iniziano con il simbolo $?', 'No', 'Sì', 'Solo quelle numeriche'),
    ],
  },
  {
    name: 'Classe', label: 'class',
    art: `<rect x="8" y="6" width="48" height="50" fill="${W}" stroke="${D}" stroke-width="1.5"/><rect x="8" y="6" width="48" height="13" fill="${PHPD}"/>${mono(32, 15.5, 6.5, W, 'class Utente')}${mono(32, 32, 7, D, '$nome')}<path d="M8 38 H56" stroke="${G}" stroke-width="1.2"/>${mono(32, 49, 7, D, 'saluta()')}`,
    questions: [
      Q('Con quale parola chiave si crea un oggetto da una classe?', 'new', 'create', 'object'),
      Q('Dentro un metodo, quale variabile indica l\'oggetto corrente?', '$this', '$self', '$me'),
    ],
  },
  {
    name: 'Costruttore', label: 'Costrut\u00ADtore',
    art: `<rect x="4" y="34" width="22" height="22" fill="${PHP}"/><rect x="28" y="40" width="16" height="16" fill="${PHPD}"/><path d="M46 56 V10 H58" stroke="${Y}" stroke-width="4" fill="none"/><path d="M58 10 V22" stroke="${D}" stroke-width="1.5"/><rect x="54" y="22" width="8" height="6" fill="${ORANGE}"/>${mono(22, 20, 6, D, '__construct')}`,
    questions: [
      Q('Come si chiama il costruttore di una classe PHP?', '__construct', 'constructor', 'init'),
      Q('Quale visibilità rende un attributo accessibile solo dentro la classe?', 'private', 'public', 'global'),
    ],
  },
  {
    name: 'Operatore freccia', label: 'Freccia ->',
    art: `<rect x="4" y="18" width="56" height="28" rx="6" fill="${D}"/>${mono(32, 38, 15, V, '->')}${mono(32, 58, 7, D, '$u->saluta()')}`,
    questions: [
      Q('Con quale operatore si chiama un metodo di un oggetto in PHP?', '->', '.', '::'),
      Q('Con quale operatore si accede a un metodo statico (Classe…metodo)?', '::', '->', '=>'),
    ],
  },
  {
    name: 'Database MySQL', label: 'MySQL',
    art: `${db(32, 10, 20, 40)}${mono(32, 40, 8, W, 'SQL')}`,
    questions: [
      Q('Quale database è usato più spesso insieme a PHP?', 'MySQL (o MariaDB)', 'Excel', 'Paint'),
      Q('Con quale linguaggio si interroga un database MySQL?', 'SQL', 'CSS', 'HTML'),
    ],
  },
  {
    name: 'PDO', label: 'PDO',
    art: `${server(2, 14)}<path d="M24 31 H40" stroke="${D}" stroke-width="2.5" stroke-dasharray="3 2"/>${db(50, 16, 10, 28)}${chip('PDO', PHPD, W, 46, 9)}`,
    questions: [
      Q('Che cos\'è PDO in PHP?', 'Un\'interfaccia per collegarsi a diversi database', 'Un editor di codice', 'Un server web'),
      Q('Quale metodo di PDO prepara una query con parametri?', 'prepare()', 'ready()', 'compile()'),
    ],
  },
  {
    name: 'SQL injection', label: 'SQL injection',
    art: `${db(32, 18, 18, 32, B)}<path d="M50 4 L36 22" stroke="${M}" stroke-width="3"/><path d="M52 2 L58 8 L50 12 Z" fill="${M}"/><path d="M34 20 L30 28" stroke="${R}" stroke-width="3"/>${mono(32, 44, 7, W, "' OR 1=1")}`,
    questions: [
      Q('Qual è la difesa migliore contro la SQL injection?', 'Usare query preparate con parametri', 'Scrivere le query in maiuscolo', 'Nascondere il file PHP'),
      Q('Che cosa sfrutta un attacco di SQL injection?', 'Dati dell\'utente inseriti direttamente nella query', 'Una password troppo lunga', 'Un cookie scaduto'),
    ],
  },
  {
    name: 'Escape HTML', label: 'Escape HTML',
    art: `${page(R)}${mono(32, 30, 8, R, '<script>')}<path d="M32 36 V42" stroke="${D}" stroke-width="2.5"/><path d="M28 39 L32 43 L36 39" stroke="${D}" stroke-width="2.5" fill="none"/>${mono(32, 52, 6, LEAF, '&lt;script&gt;')}`,
    questions: [
      Q('Quale funzione protegge una pagina dagli attacchi XSS quando si stampa testo dell\'utente?', 'htmlspecialchars()', 'strip_spaces()', 'md5()'),
      Q('In che cosa trasforma htmlspecialchars il carattere <?', '&lt;', '\\<', '<<'),
    ],
  },
  {
    name: 'Password hash', label: 'Hash password',
    art: `<rect x="12" y="28" width="40" height="30" rx="5" fill="${Y}"/><path d="M20 28 V20 A12 12 0 0 1 44 20 V28" stroke="${M}" stroke-width="5" fill="none"/>${mono(32, 47, 9, D, '$2y$...')}`,
    questions: [
      Q('Come si dovrebbero salvare le password nel database?', 'Come hash, con password_hash()', 'In chiaro', 'Al contrario, lettera per lettera'),
      Q('Quale funzione controlla una password rispetto al suo hash?', 'password_verify()', 'password_check()', 'hash_equals_password()'),
    ],
  },
  {
    name: 'Server web', label: 'Server web',
    art: `${server(4, 8, 26, 48)}<circle cx="48" cy="24" r="12" fill="${SKY}"/><path d="M36 24 H60 M48 12 V36 M40 16 Q48 24 40 32 M56 16 Q48 24 56 32" stroke="${B}" stroke-width="1.4" fill="none"/>${mono(48, 52, 7, D, 'Apache')}`,
    questions: [
      Q('Quale di questi programmi è un server web usato con PHP?', 'Apache', 'Excel', 'Chrome'),
      Q('Quale pacchetto installa insieme Apache, MySQL e PHP su un PC?', 'XAMPP', 'Office', 'Steam'),
    ],
  },
  {
    name: 'Composer', label: 'Composer',
    art: `<rect x="8" y="22" width="48" height="34" rx="4" fill="${BROWN}"/><path d="M8 22 L16 10 H48 L56 22" fill="#a0703a"/>${times(3, (i) => `<rect x="${14 + i * 13}" y="28" width="10" height="10" rx="2" fill="${[PHP, Y, LEAF][i]}"/>`)}${mono(32, 51, 7, W, 'composer')}`,
    questions: [
      Q('A cosa serve Composer?', 'A gestire le librerie (dipendenze) di un progetto PHP', 'A scrivere musica', 'A comprimere immagini'),
      Q('In quale file Composer elenca le dipendenze del progetto?', 'composer.json', 'package.php', 'deps.txt'),
    ],
  },
  {
    name: 'JSON', label: 'JSON',
    art: `${sheet()}${mono(32, 26, 16, Y, '{ }')}${mono(32, 46, 7, V, '"a": 1')}`,
    questions: [
      Q('Quale funzione trasforma un array PHP in testo JSON?', 'json_encode()', 'json_decode()', 'to_json()'),
      Q('Quale funzione trasforma un testo JSON in dati PHP?', 'json_decode()', 'json_encode()', 'parse_json()'),
    ],
  },
  {
    name: 'Data e ora', label: 'date',
    art: `<rect x="6" y="10" width="52" height="46" rx="5" fill="${W}" stroke="${G}" stroke-width="1.5"/><rect x="6" y="10" width="52" height="14" rx="5" fill="${R}"/><rect x="16" y="4" width="4" height="12" rx="2" fill="${M}"/><rect x="44" y="4" width="4" height="12" rx="2" fill="${M}"/>${mono(32, 44, 9, D, 'date()')}`,
    questions: [
      Q('Che cosa restituisce date("Y")?', 'L\'anno corrente a 4 cifre', 'Il giorno della settimana', 'L\'ora corrente'),
      Q('Quale funzione restituisce i secondi passati dal 1° gennaio 1970?', 'time()', 'now()', 'seconds()'),
    ],
  },
];

export default {
  id: 'php',
  name: 'PHP',
  emoji: '🐘',
  description: 'Il PHP per le pagine web: variabili, form, sessioni e database',
  images: 'src/themes/php/img',
  items,
};
