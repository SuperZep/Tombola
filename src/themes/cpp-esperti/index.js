// Tema "C++ – esperti": puntatori, memoria, programmazione a oggetti,
// template, libreria standard (STL) e C++ moderno.
// Disegni originali in SVG.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C, times, text } from '../draw.js?v=35';

const { K, D, M, G, L, W, Y, P, R, B, B2, V, SKY, LEAF, ORANGE, PINK, PAPER, BROWN } = C;
const Q = (q, ...options) => ({ q, options, answer: 0 });
const CPP = '#00599c';
const PURPLE = '#7b5cd6';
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
const chip = (s, bg = CPP, fg = W, y = 22, size = 14) =>
  `<rect x="4" y="${y}" width="56" height="${size + 8}" rx="${(size + 8) / 2}" fill="${bg}"/>${mono(32, y + size + 1, size, fg, s)}`;
// cella di memoria con indirizzo
const cell = (x, y, val, addr, c = SKY) => `<rect x="${x}" y="${y}" width="22" height="18" fill="${c}" stroke="${D}" stroke-width="1.2"/>${mono(x + 11, y + 13, val.length > 3 ? 7.5 : 9, D, val)}${addr ? mono(x + 11, y + 27, 6, M, addr) : ''}`;
// freccia
const arrow = (x1, y1, x2, y2, c = R, w = 2.5) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 5;
  const p = (da) => `${(x2 - h * Math.cos(a + da)).toFixed(1)} ${(y2 - h * Math.sin(a + da)).toFixed(1)}`;
  return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="${w}"/><path d="M${p(0.5)} L${x2} ${y2} L${p(-0.5)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`;
};
// schema UML di una classe
const uml = (x, y, w, name, c = CPP) => `<rect x="${x}" y="${y}" width="${w}" height="26" fill="${W}" stroke="${D}" stroke-width="1.2"/><rect x="${x}" y="${y}" width="${w}" height="9" fill="${c}"/>${mono(x + w / 2, y + 7, 6, W, name)}<rect x="${x + 3}" y="${y + 13}" width="${w - 8}" height="2" fill="${G}"/><rect x="${x + 3}" y="${y + 19}" width="${w - 12}" height="2" fill="${G}"/>`;

const items = [
  {
    name: 'Puntatore', label: 'Puntatore',
    art: `${mono(18, 14, 9, D, 'int* p')}${cell(4, 20, '0x7f', '')}${arrow(26, 29, 38, 29)}${cell(38, 20, '42', '0x7f', Y)}${mono(32, 60, 8, D, '*p == 42')}`,
    questions: [
      Q('Che cosa contiene un puntatore?', 'L\'indirizzo di memoria di un\'altra variabile', 'Una copia del valore di un\'altra variabile', 'Il nome di una funzione come testo'),
      Q('Se int* p = &x; che cosa restituisce *p?', 'Il valore di x', 'L\'indirizzo di p', 'La dimensione di x'),
    ],
  },
  {
    name: 'Riferimento', label: 'Riferi­mento',
    art: `${cell(21, 22, '10', '', Y)}${mono(14, 14, 9, D, 'x')}${mono(50, 14, 9, D, 'r')}<path d="M16 16 L24 22 M48 16 L40 22" stroke="${PURPLE}" stroke-width="2.5"/>${mono(32, 58, 8.5, D, 'int& r = x;')}`,
    questions: [
      Q('Che cos\'è un riferimento (int& r = x;)?', 'Un altro nome per la stessa variabile x', 'Una copia indipendente di x', 'Un puntatore che può essere nullo'),
      Q('Perché si passa un oggetto grande come const T& a una funzione?', 'Per evitare la copia senza permettere modifiche', 'Per poterlo modificare liberamente', 'Per allocarlo nello heap'),
    ],
  },
  {
    name: 'Memoria dinamica', label: 'new e delete',
    art: `${sheet()}${code(22, 7, 13, [['p = new int;', V], ['delete p;', PINK]], 7)}<rect x="8" y="46" width="48" height="8" rx="2" fill="${M}"/><rect x="8" y="46" width="20" height="8" rx="2" fill="${Y}"/>`,
    questions: [
      Q('Con quale operatore si libera la memoria allocata con new[]?', 'delete[]', 'delete', 'free'),
      Q('In quale zona di memoria alloca l\'operatore new?', 'Nello heap (memoria dinamica)', 'Nello stack', 'Nei registri della CPU'),
    ],
  },
  {
    name: 'Puntatore nullo', label: 'nullptr',
    art: `${cell(4, 22, '?', '')}${arrow(26, 31, 44, 31, M)}<circle cx="52" cy="31" r="9" fill="none" stroke="${R}" stroke-width="3"/><path d="M46 37 L58 25" stroke="${R}" stroke-width="3"/>${chip('nullptr', D, Y, 46, 9)}`,
    questions: [
      Q('Dal C++11, quale parola chiave indica un puntatore che non punta a niente?', 'nullptr', 'NULLREF', 'none'),
      Q('Cosa succede di solito se si dereferenzia un puntatore nullo?', 'Comportamento indefinito, spesso il programma va in crash', 'Restituisce sempre 0', 'Il compilatore lo corregge'),
    ],
  },
  {
    name: 'Classe', label: 'Classe',
    art: `${uml(8, 4, 48, 'class Auto')}${mono(32, 44, 8, D, 'marca, km')}${mono(32, 56, 8, D, 'avvia()')}`,
    questions: [
      Q('Che cos\'è una classe?', 'Un modello che descrive dati e metodi di un tipo di oggetto', 'Un singolo valore in memoria', 'Una libreria del sistema operativo'),
      Q('In una class, qual è la visibilità predefinita dei membri?', 'private', 'public', 'protected'),
    ],
  },
  {
    name: 'Oggetto', label: 'Oggetto',
    art: `${uml(14, 2, 36, 'Auto', M)}${times(3, (i) => `${arrow(32, 30, 10 + i * 22, 40, D, 1.8)}<rect x="${2 + i * 22}" y="42" width="16" height="16" rx="3" fill="${[R, B, LEAF][i]}"/>`)}`,
    questions: [
      Q('Che cos\'è un oggetto?', 'Un\'istanza concreta di una classe', 'Il codice sorgente di una classe', 'Un file .h'),
      Q('Con quale operatore si accede a un metodo tramite un puntatore a oggetto?', '->', '.', '::'),
    ],
  },
  {
    name: 'Costruttore', label: 'Costrut­tore',
    art: `<rect x="6" y="34" width="20" height="22" fill="${CPP}"/><rect x="28" y="40" width="16" height="16" fill="${B2}"/><path d="M46 56 V10 H58" stroke="${Y}" stroke-width="4" fill="none"/><path d="M58 10 V22" stroke="${D}" stroke-width="1.5"/><rect x="54" y="22" width="8" height="6" fill="${ORANGE}"/>${mono(22, 20, 9, D, 'Auto()')}`,
    questions: [
      Q('Quando viene chiamato il costruttore di una classe?', 'Quando si crea un oggetto', 'Quando l\'oggetto viene distrutto', 'Solo se lo si chiama a mano'),
      Q('Che nome ha il costruttore della classe Auto?', 'Auto', 'constructor', 'init'),
    ],
  },
  {
    name: 'Distruttore', label: 'Distrut­tore',
    art: `<rect x="10" y="30" width="20" height="26" fill="${G}"/>${times(5, (i) => `<rect x="${34 + (i % 3) * 8}" y="${40 + Math.floor(i / 3) * 8}" width="6" height="6" fill="${G}" transform="rotate(${i * 17} ${37 + (i % 3) * 8} ${43 + Math.floor(i / 3) * 8})"/>`)}${mono(32, 20, 11, R, '~Auto()')}`,
    questions: [
      Q('Quale simbolo precede il nome del distruttore?', '~', '!', '#'),
      Q('Perché il distruttore di una classe base con metodi virtuali dovrebbe essere virtual?', 'Per distruggere correttamente gli oggetti derivati tramite puntatore alla base', 'Per renderlo più veloce', 'Per poterlo chiamare due volte'),
    ],
  },
  {
    name: 'Incapsulamento', label: 'Incapsu­lamento',
    art: `<rect x="6" y="6" width="52" height="52" rx="8" fill="${CPP}"/><rect x="16" y="22" width="32" height="26" rx="4" fill="${Y}"/><path d="M22 22 V16 A10 10 0 0 1 42 16 V22" stroke="${G}" stroke-width="4" fill="none"/>${mono(32, 39, 7, D, 'private')}`,
    questions: [
      Q('Che cosa significa incapsulamento?', 'Nascondere i dati interni e accedervi solo tramite metodi', 'Copiare un oggetto in un altro', 'Scrivere tutto in un solo file'),
      Q('Quale specificatore rende un membro visibile anche alle classi derivate ma non all\'esterno?', 'protected', 'private', 'public'),
    ],
  },
  {
    name: 'Ereditarietà', label: 'Eredita­rietà',
    art: `${uml(14, 2, 36, 'Veicolo')}${uml(2, 36, 28, 'Auto', B2)}${uml(34, 36, 28, 'Moto', B2)}${arrow(16, 36, 26, 30, D, 1.6)}${arrow(48, 36, 38, 30, D, 1.6)}`,
    questions: [
      Q('Come si dichiara che Auto eredita pubblicamente da Veicolo?', 'class Auto : public Veicolo', 'class Auto extends Veicolo', 'class Auto inherits Veicolo'),
      Q('Il C++ permette l\'ereditarietà multipla (da più classi base)?', 'Sì', 'No, mai', 'Solo con le struct'),
    ],
  },
  {
    name: 'Polimorfismo', label: 'Polimor­fismo',
    art: `${chip('virtual', PURPLE, W, 4, 11)}<rect x="4" y="30" width="16" height="16" fill="${R}"/><circle cx="32" cy="38" r="8.5" fill="${B}"/><path d="M44 46 L52 30 L60 46 Z" fill="${LEAF}"/>${mono(32, 59, 8, D, 'disegna()')}`,
    questions: [
      Q('Quale parola chiave permette a un metodo di essere ridefinito e scelto a runtime?', 'virtual', 'static', 'inline'),
      Q('Dal C++11, quale parola chiave segnala che un metodo ridefinisce uno virtuale della base?', 'override', 'overload', 'redefine'),
    ],
  },
  {
    name: 'Classe astratta', label: 'Classe astratta',
    art: `<rect x="8" y="6" width="48" height="30" fill="none" stroke="${CPP}" stroke-width="2.5" stroke-dasharray="5 3"/>${mono(32, 19, 8, CPP, 'Forma')}${mono(32, 31, 8, PURPLE, 'virtual')}<rect x="4" y="42" width="56" height="16" rx="3" fill="${D}"/>${mono(32, 54, 10, Y, 'f() = 0;')}`,
    questions: [
      Q('Che cosa rende astratta una classe in C++?', 'Avere almeno un metodo virtuale puro (= 0)', 'La parola chiave abstract', 'Non avere costruttore'),
      Q('Si può creare un oggetto di una classe astratta?', 'No, solo di classi derivate che implementano i metodi puri', 'Sì, sempre', 'Sì, ma solo nello heap'),
    ],
  },
  {
    name: 'Overloading', label: 'Overloading',
    art: `${sheet()}${code(20, 7.5, 12, [['f(int)', V], ['f(double)', Y], ['f(string)', PINK]], 10)}`,
    questions: [
      Q('Che cos\'è l\'overloading di funzioni?', 'Più funzioni con lo stesso nome ma parametri diversi', 'Una funzione che chiama se stessa', 'Una funzione troppo lunga'),
      Q('Due funzioni possono differire solo per il tipo restituito?', 'No, devono differire nei parametri', 'Sì, sempre', 'Sì, se sono inline'),
    ],
  },
  {
    name: 'Overloading degli operatori', label: 'operator+',
    art: `<rect x="2" y="20" width="18" height="18" rx="3" fill="${B}"/><rect x="44" y="20" width="18" height="18" rx="3" fill="${LEAF}"/>${text(32, 36, 20, D, '+', 900)}${chip('operator+', PURPLE, W, 44, 10)}`,
    questions: [
      Q('Come si chiama la funzione che ridefinisce il + per una classe?', 'operator+', 'plus', 'add+'),
      Q('Quale di questi operatori NON si può ridefinire?', '::', '+', '[]'),
    ],
  },
  {
    name: 'Template', label: 'Template',
    art: `<rect x="6" y="4" width="52" height="56" rx="4" fill="none" stroke="${CPP}" stroke-width="2.5" stroke-dasharray="6 3"/>${mono(32, 20, 8, D, 'template')}${mono(32, 32, 6.5, CPP, '<typename T>')}<rect x="20" y="40" width="24" height="14" rx="3" fill="${Y}"/>${mono(32, 50.5, 10, D, 'T')}`,
    questions: [
      Q('A cosa servono i template?', 'A scrivere codice generico valido per più tipi', 'A disegnare interfacce grafiche', 'A velocizzare la compilazione'),
      Q('Quando viene generato il codice di un template per un tipo specifico?', 'In fase di compilazione', 'In fase di esecuzione', 'Al momento dell\'installazione'),
    ],
  },
  {
    name: 'Vector', label: 'vector',
    art: `${times(4, (i) => `<rect x="${4 + i * 11}" y="22" width="11" height="18" fill="${SKY}" stroke="${D}" stroke-width="1.2"/>`)}<rect x="48" y="22" width="11" height="18" fill="${V}" stroke="${D}" stroke-width="1.2" stroke-dasharray="2 1.5"/>${mono(53.5, 35, 10, D, '+')}${mono(32, 56, 8, D, 'push_back()')}${mono(24, 14, 8, CPP, 'std::vector')}`,
    questions: [
      Q('Quale metodo aggiunge un elemento in fondo a un std::vector?', 'push_back', 'add', 'append'),
      Q('Che differenza c\'è tra size() e capacity() di un vector?', 'size è il numero di elementi, capacity lo spazio già riservato', 'Sono la stessa cosa', 'capacity è sempre minore di size'),
    ],
  },
  {
    name: 'Map', label: 'map',
    art: `${mono(32, 12, 8, CPP, 'std::map')}${times(3, (i) => `<rect x="4" y="${18 + i * 14}" width="24" height="11" rx="2" fill="${Y}"/>${mono(16, 26 + i * 14, 7, D, ['"ana"', '"bob"', '"eva"'][i])}${arrow(29, 23.5 + i * 14, 38, 23.5 + i * 14, D, 1.6)}<rect x="40" y="${18 + i * 14}" width="20" height="11" rx="2" fill="${SKY}"/>${mono(50, 26 + i * 14, 7, D, ['8', '6', '9'][i])}`)}`,
    questions: [
      Q('Che cosa memorizza un std::map?', 'Coppie chiave–valore ordinate per chiave', 'Solo valori senza ordine', 'Coordinate geografiche'),
      Q('Quale contenitore è simile a map ma non mantiene le chiavi ordinate (tabella hash)?', 'std::unordered_map', 'std::list', 'std::stack'),
    ],
  },
  {
    name: 'Iteratore', label: 'Iteratore',
    art: `${times(5, (i) => `<rect x="${4 + i * 11.2}" y="24" width="11" height="16" fill="${i === 2 ? Y : SKY}" stroke="${D}" stroke-width="1.2"/>`)}${arrow(26, 10, 26, 22, R)}${mono(26, 9, 7, R, 'it')}${mono(9.5, 52, 6.5, D, 'begin')}${mono(58, 52, 6.5, D, 'end')}`,
    questions: [
      Q('Dove punta l\'iteratore end() di un contenitore?', 'Una posizione dopo l\'ultimo elemento', 'All\'ultimo elemento', 'Al primo elemento'),
      Q('Come si accede all\'elemento a cui punta un iteratore it?', '*it', '&it', 'it[]'),
    ],
  },
  {
    name: 'Algoritmi STL', label: 'std::sort',
    art: `${times(6, (i) => `<rect x="${6 + i * 9}" y="${50 - [10, 18, 24, 30, 38, 44][i]}" width="7" height="${[10, 18, 24, 30, 38, 44][i]}" fill="${[R, ORANGE, Y, LEAF, B, PURPLE][i]}"/>`)}<path d="M4 52 H60" stroke="${D}" stroke-width="2"/>${mono(32, 61, 8, D, 'std::sort')}`,
    questions: [
      Q('In quale header si trova std::sort?', '<algorithm>', '<sort>', '<vector>'),
      Q('Qual è la complessità media di std::sort?', 'O(n log n)', 'O(n²)', 'O(1)'),
    ],
  },
  {
    name: 'Lambda', label: 'Lambda',
    art: `<circle cx="32" cy="28" r="24" fill="${PURPLE}"/>${text(32, 40, 32, W, 'λ', 900)}${mono(32, 62, 8, D, '[](int x){}')}`,
    questions: [
      Q('Come inizia un\'espressione lambda in C++?', 'Con la lista di cattura tra parentesi quadre [ ]', 'Con la parola lambda', 'Con =>'),
      Q('Cosa significa [&] in una lambda?', 'Cattura le variabili esterne per riferimento', 'Cattura le variabili per copia', 'Non cattura niente'),
    ],
  },
  {
    name: 'Auto', label: 'auto',
    art: `${chip('auto', CPP, W, 6, 16)}${mono(32, 44, 8, D, 'auto x = 3.5;')}${mono(32, 56, 8, LEAF, '→ double')}`,
    questions: [
      Q('Che cosa fa la parola chiave auto (C++11)?', 'Lascia dedurre il tipo al compilatore dall\'inizializzazione', 'Crea una variabile automatica globale', 'Libera la memoria automaticamente'),
      Q('Che tipo ha x in: auto x = 5;?', 'int', 'double', 'auto'),
    ],
  },
  {
    name: 'Unique pointer', label: 'unique\u00AD_ptr',
    art: `<rect x="4" y="20" width="24" height="20" rx="4" fill="${CPP}"/>${mono(16, 33, 7, W, 'uptr')}${arrow(28, 30, 40, 30, D)}<circle cx="50" cy="30" r="10" fill="${Y}"/><circle cx="50" cy="30" r="3" fill="${D}"/>${mono(32, 56, 7.5, D, 'unique_ptr')}${mono(32, 12, 7, R, '1 solo')}`,
    questions: [
      Q('Che cosa garantisce std::unique_ptr?', 'Un solo proprietario dell\'oggetto, liberato in automatico', 'Più proprietari con un contatore', 'Che l\'oggetto non venga mai liberato'),
      Q('Come si trasferisce la proprietà di un unique_ptr a un altro?', 'Con std::move', 'Copiandolo con =', 'Con delete'),
    ],
  },
  {
    name: 'Shared pointer', label: 'shared\u00AD_ptr',
    art: `<circle cx="32" cy="42" r="11" fill="${Y}"/>${mono(32, 46, 9, D, '3')}${times(3, (i) => `<rect x="${2 + i * 21}" y="4" width="18" height="12" rx="3" fill="${LEAF}"/>${arrow(11 + i * 21, 16, 32 + (i - 1) * 6, 31, D, 1.6)}`)}${mono(32, 62, 7.5, D, 'use_count()')}`,
    questions: [
      Q('Quando viene liberato l\'oggetto gestito da std::shared_ptr?', 'Quando l\'ultimo shared_ptr che lo possiede viene distrutto', 'Subito dopo la creazione', 'Mai, bisogna chiamare delete'),
      Q('Quale puntatore intelligente evita i cicli di riferimento tra shared_ptr?', 'std::weak_ptr', 'std::auto_ptr', 'std::raw_ptr'),
    ],
  },
  {
    name: 'Move semantics', label: 'std::move',
    art: `<rect x="4" y="18" width="20" height="24" rx="3" fill="${G}" stroke="${D}" stroke-width="1.2" stroke-dasharray="3 2"/><rect x="40" y="18" width="20" height="24" rx="3" fill="${ORANGE}"/>${arrow(24, 30, 39, 30, D, 3)}${mono(32, 56, 8, D, 'std::move')}`,
    questions: [
      Q('A cosa serve la semantica di spostamento (move)?', 'A trasferire le risorse di un oggetto senza copiarle', 'A spostare il file sorgente', 'A cambiare indirizzo a una variabile'),
      Q('Come si indica un riferimento rvalue, usato dal costruttore di spostamento?', 'T&&', 'T&', 'T**'),
    ],
  },
  {
    name: 'Eccezioni', label: 'try catch',
    art: `<path d="M32 6 L60 54 H4 Z" fill="${Y}" stroke="${D}" stroke-width="1.5"/>${text(32, 44, 26, D, '!', 900)}${mono(32, 63, 7.5, D, 'try / catch')}`,
    questions: [
      Q('Con quale parola chiave si lancia un\'eccezione?', 'throw', 'raise', 'catch'),
      Q('Che cosa fa catch(...)?', 'Cattura qualsiasi tipo di eccezione', 'Ignora tutte le eccezioni senza fermarle', 'Lancia tre eccezioni'),
    ],
  },
  {
    name: 'Namespace', label: 'Namespace',
    art: `<rect x="4" y="8" width="56" height="48" rx="6" fill="none" stroke="${CPP}" stroke-width="3"/><rect x="4" y="8" width="26" height="12" rx="3" fill="${CPP}"/>${mono(17, 17, 7, W, 'std')}${mono(32, 38, 12, D, 'std::')}`,
    questions: [
      Q('A cosa servono i namespace?', 'A evitare conflitti di nomi raggruppando identificatori', 'A creare cartelle sul disco', 'A gestire la memoria'),
      Q('Che cosa indica l\'operatore :: in std::cout?', 'L\'operatore di risoluzione dell\'ambito', 'Una divisione intera', 'Un commento'),
    ],
  },
  {
    name: 'Metodo const', label: 'Metodo const',
    art: `${sheet()}${code(24, 7, 12, [['int get()', Y], ['  const;', PINK]])}<rect x="38" y="44" width="16" height="12" rx="2" fill="${Y}"/><path d="M41 44 V40 A5 5 0 0 1 51 40 V44" stroke="${G}" stroke-width="3" fill="none"/>`,
    questions: [
      Q('Che cosa promette un metodo dichiarato const (int get() const;)?', 'Di non modificare lo stato dell\'oggetto', 'Di restituire sempre lo stesso valore', 'Di essere eseguito una sola volta'),
      Q('In const int* p; che cosa non si può modificare?', 'Il valore puntato tramite p', 'Il puntatore p stesso', 'Nessuna delle due cose'),
    ],
  },
  {
    name: 'Membro static', label: 'static',
    art: `${uml(14, 2, 36, 'Contatore')}${chip('static', PURPLE, W, 32, 9)}${times(3, (i) => `<circle cx="${12 + i * 20}" cy="54" r="6" fill="${[R, B, LEAF][i]}"/>`)}`,
    questions: [
      Q('Un attributo static di una classe è…', 'Condiviso da tutti gli oggetti della classe', 'Diverso per ogni oggetto', 'Visibile solo nel costruttore'),
      Q('Una variabile locale static in una funzione…', 'Mantiene il suo valore tra una chiamata e l\'altra', 'Viene azzerata a ogni chiamata', 'Non può essere modificata'),
    ],
  },
  {
    name: 'RAII', label: 'RAII',
    art: `<rect x="4" y="4" width="56" height="56" rx="8" fill="${LEAF}"/>${mono(32, 28, 14, W, 'RAII')}<path d="M14 40 H50" stroke="${W}" stroke-width="2"/>${mono(32, 52, 7, W, '{ risorsa }')}`,
    questions: [
      Q('Che cosa significa il principio RAII?', 'La risorsa è acquisita nel costruttore e rilasciata nel distruttore', 'Ogni classe deve avere un\'interfaccia', 'Le variabili si dichiarano tutte all\'inizio'),
      Q('Quale di questi è un esempio di RAII nella libreria standard?', 'std::lock_guard', 'printf', 'goto'),
    ],
  },
  {
    name: 'Funzione friend', label: 'friend',
    art: `<circle cx="20" cy="22" r="9" fill="${CPP}"/><path d="M6 52 A14 14 0 0 1 34 52 Z" fill="${CPP}"/><circle cx="44" cy="22" r="9" fill="${ORANGE}"/><path d="M30 52 A14 14 0 0 1 58 52 Z" fill="${ORANGE}"/><path d="M32 30 C26 24 26 18 32 22 C38 18 38 24 32 30 Z" fill="${R}"/>${mono(32, 62, 8, D, 'friend')}`,
    questions: [
      Q('Che cosa può fare una funzione dichiarata friend di una classe?', 'Accedere ai suoi membri private e protected', 'Ereditare dalla classe', 'Cambiare il nome della classe'),
      Q('L\'amicizia (friend) è ereditata dalle classi derivate?', 'No', 'Sì, sempre', 'Solo se public'),
    ],
  },
  {
    name: 'Header guard', label: 'Header .h',
    art: `<path d="M10 4 H42 L54 16 V60 H10 Z" fill="${PAPER}" stroke="${G}" stroke-width="1.4"/><path d="M42 4 V16 H54" fill="${L}"/>${code(26, 6, 9, [['#ifndef A_H', PINK], ['#define A_H', PINK], ['...', M], ['#endif', PINK]], 13)}`,
    questions: [
      Q('A cosa serve la protezione #ifndef/#define/#endif in un file .h?', 'Evita che l\'header sia incluso più volte', 'Rende il file più veloce da eseguire', 'Nasconde il codice agli altri'),
      Q('Quale direttiva non standard ma molto diffusa fa la stessa cosa?', '#pragma once', '#include once', '#guard'),
    ],
  },
  {
    name: 'Ricorsione', label: 'Ricorsione',
    art: `${times(4, (i) => `<rect x="${4 + i * 7}" y="${4 + i * 7}" width="${56 - i * 14}" height="${56 - i * 14}" rx="4" fill="none" stroke="${[CPP, B, B2, SKY][i]}" stroke-width="3"/>`)}${mono(32, 35, 8, D, 'f(n-1)')}`,
    questions: [
      Q('Che cos\'è una funzione ricorsiva?', 'Una funzione che chiama se stessa', 'Una funzione senza parametri', 'Una funzione dentro una classe'),
      Q('Che cosa serve per evitare una ricorsione infinita?', 'Un caso base che termina le chiamate', 'Un ciclo while esterno', 'Una variabile globale'),
    ],
  },
  {
    name: 'Memory leak', label: 'Memory leak',
    art: `<path d="M8 6 H56 V30 A24 24 0 0 1 8 30 Z" fill="${M}"/>${times(4, (i) => `<rect x="${12 + i * 11}" y="10" width="8" height="12" rx="1" fill="${Y}"/>`)}<path d="M32 50 C28 56 28 60 32 62 C36 60 36 56 32 50 Z" fill="${SKY}"/><path d="M20 46 C17 50 17 53 20 54 C23 53 23 50 20 46 Z" fill="${SKY}"/>`,
    questions: [
      Q('Che cos\'è un memory leak?', 'Memoria allocata e mai liberata', 'Un errore di sintassi', 'Una variabile non inizializzata'),
      Q('Quale strumento aiuta a trovare i memory leak?', 'Valgrind', 'Photoshop', 'Make'),
    ],
  },
  {
    name: 'Thread', label: 'Thread',
    art: `${times(3, (i) => `<path d="M6 ${14 + i * 16} C20 ${6 + i * 16} 30 ${22 + i * 16} 44 ${14 + i * 16} S58 ${10 + i * 16} 60 ${14 + i * 16}" stroke="${[CPP, ORANGE, LEAF][i]}" stroke-width="4" fill="none" stroke-linecap="round"/>`)}${mono(32, 62, 8, D, 'std::thread')}`,
    questions: [
      Q('Quale classe della libreria standard (C++11) esegue codice in parallelo?', 'std::thread', 'std::process', 'std::fork'),
      Q('Che cosa si usa per evitare che due thread modifichino insieme lo stesso dato?', 'Un std::mutex', 'Un std::vector', 'Un commento'),
    ],
  },
  {
    name: 'Constexpr', label: 'constexpr',
    art: `<rect x="4" y="4" width="56" height="40" rx="5" fill="${D}"/>${mono(32, 20, 8, Y, 'constexpr')}${mono(32, 34, 8, V, 'sq(4) → 16')}<circle cx="32" cy="54" r="8" fill="none" stroke="${CPP}" stroke-width="2.5"/><path d="M32 49 V54 L36 56" stroke="${CPP}" stroke-width="2"/>`,
    questions: [
      Q('Che cosa indica constexpr?', 'Che il valore può essere calcolato in fase di compilazione', 'Che la variabile è esportata', 'Che la funzione è ricorsiva'),
      Q('Una funzione constexpr può essere chiamata anche a runtime con valori non costanti?', 'Sì', 'No, mai', 'Solo dentro un template'),
    ],
  },
  {
    name: 'For su intervallo', label: 'Range for',
    art: `${sheet()}${code(24, 7, 12, [['for (auto& x', Y], ['     : v)', Y], ['  x *= 2;', V]])}`,
    questions: [
      Q('Che cosa fa for (auto& x : v)?', 'Scorre tutti gli elementi di v per riferimento', 'Crea un vettore v vuoto', 'Ordina il vettore v'),
      Q('Perché si scrive auto& invece di auto nel for su intervallo?', 'Per modificare gli elementi o evitare copie', 'Perché auto da solo non compila', 'Per scorrere al contrario'),
    ],
  },
];

export default {
  id: 'cpp-esperti',
  name: 'C++ – esperti',
  emoji: '🧠',
  description: 'Puntatori, oggetti, template, STL e C++ moderno',
  images: 'src/themes/cpp-esperti/img',
  items,
};
