// Tema "Concetti di Internet": reti, dispositivi, servizi e sicurezza in rete.
// Disegni originali in SVG, senza loghi o marchi.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C, times, text } from '../draw.js?v=28';

const { K, D, M, G, L, W, Y, R, B, B2, V, SEA, SKY, LEAF, SAND, BROWN, ORANGE, PAPER } = C;
const Q = (q, ...options) => ({ q, options, answer: 0 });
const led = (x, y, c) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${c}"/>`;
const cloud = (dx = 0, dy = 0, c = SKY) => `<path d="M${14 + dx} ${44 + dy} A10 10 0 0 1 ${16 + dx} ${25 + dy} A14 14 0 0 1 ${42 + dx} ${20 + dy} A11 11 0 0 1 ${50 + dx} ${44 + dy} Z" fill="${c}"/>`;
const arrow = (x, y, up, c) => up
  ? `<path d="M${x} ${y - 12} L${x + 9} ${y - 2} H${x + 4} V${y + 10} H${x - 4} V${y - 2} H${x - 9} Z" fill="${c}"/>`
  : `<path d="M${x} ${y + 12} L${x + 9} ${y + 2} H${x + 4} V${y - 10} H${x - 4} V${y + 2} H${x - 9} Z" fill="${c}"/>`;
const windowFrame = (bar = B) => `<rect x="4" y="10" width="56" height="44" rx="4" fill="${W}" stroke="${G}" stroke-width="1.5"/><rect x="4" y="10" width="56" height="10" rx="4" fill="${bar}"/>${led(10, 15, R)}${led(16, 15, Y)}${led(22, 15, V)}`;

const items = [
  {
    name: 'Router', label: 'Router',
    art: `<rect x="14" y="8" width="3.5" height="28" rx="1.7" fill="${M}"/><rect x="46.5" y="8" width="3.5" height="28" rx="1.7" fill="${M}"/>
      <rect x="6" y="32" width="52" height="18" rx="5" fill="${D}"/>${times(5, (i) => led(18 + i * 7, 41, i < 3 ? V : Y))}
      <rect x="12" y="50" width="6" height="4" rx="1" fill="${K}"/><rect x="46" y="50" width="6" height="4" rx="1" fill="${K}"/>`,
    questions: [
      Q('A cosa serve un router?', 'Smista i pacchetti di dati tra reti diverse', 'Stampa i documenti', 'Raffredda il computer'),
      Q('Cosa collega di solito il router di casa?', 'La rete locale di casa con Internet', 'Il televisore con il telecomando', 'Il mouse con la tastiera'),
    ],
  },
  {
    name: 'Modem', label: 'Modem',
    art: `<path d="M58 36 C64 40 62 54 52 58" stroke="${K}" stroke-width="2.5" fill="none"/>
      <rect x="4" y="22" width="54" height="24" rx="4" fill="${L}"/><rect x="4" y="40" width="54" height="6" rx="2" fill="${G}"/>
      ${times(4, (i) => led(12 + i * 6, 32, i === 3 ? ORANGE : V))}<rect x="38" y="28" width="15" height="8" rx="1.5" fill="${D}"/>${text(45.5, 34.2, 5, V, '0101')}`,
    questions: [
      Q('Cosa fa il modem?', 'Trasforma i dati del computer in segnali per la linea e viceversa', 'Protegge dai virus', 'Salva i file in memoria'),
      Q('Da quali parole nasce il nome "modem"?', 'Modulatore-demodulatore', 'Modello di memoria', 'Monitor demolito'),
    ],
  },
  {
    name: 'Wi-Fi', label: 'Wi-Fi',
    art: `<circle cx="32" cy="50" r="6" fill="${B}"/>
      <path d="M22.8 40.8 A13 13 0 0 1 41.2 40.8" stroke="${B}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M15.7 33.7 A23 23 0 0 1 48.3 33.7" stroke="${B}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M8.7 26.7 A33 33 0 0 1 55.3 26.7" stroke="${B}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    questions: [
      Q('Che cos\'è il Wi-Fi?', 'Un modo per collegarsi a una rete senza fili, con onde radio', 'Un cavo molto veloce', 'Un programma antivirus'),
      Q('Perché è meglio proteggere il Wi-Fi di casa con una password?', 'Per evitare che estranei usino la rete o spiino i dati', 'Per rendere il segnale più colorato', 'Perché senza password non si accende'),
    ],
  },
  {
    name: 'Cavo di rete', label: 'Cavo di rete',
    art: `<path d="M32 60 C32 50 20 50 20 42" stroke="${B}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <rect x="10" y="30" width="20" height="12" rx="2" fill="${B2}"/><rect x="12" y="10" width="16" height="22" rx="2" fill="${SKY}" stroke="${G}" stroke-width="1"/>
      ${times(8, (i) => `<rect x="${13.5 + i * 1.75}" y="11" width="1" height="7" fill="${Y}"/>`)}<rect x="16" y="24" width="8" height="5" fill="${W}"/>
      <rect x="36" y="16" width="22" height="22" rx="3" fill="${D}"/><rect x="40" y="20" width="14" height="11" rx="1" fill="${K}"/>${times(8, (i) => `<rect x="${41 + i * 1.6}" y="21" width=".9" height="4" fill="${Y}"/>`)}${led(42, 35, V)}${led(52, 35, ORANGE)}`,
    questions: [
      Q('Come si chiama il connettore tipico del cavo di rete Ethernet?', 'RJ45', 'USB-C', 'HDMI'),
      Q('Rispetto al Wi-Fi, un collegamento con il cavo di rete di solito è…', 'Più stabile e meno disturbato', 'Più lento in ogni caso', 'Senza limiti di lunghezza'),
    ],
  },
  {
    name: 'Fibra ottica', label: 'Fibra ottica',
    art: `<path d="M4 56 L22 38" stroke="${D}" stroke-width="12" stroke-linecap="round"/>
      ${times(7, (i) => { const a = (-80 + i * 22) * Math.PI / 180; return `<path d="M22 38 Q${30 + 12 * Math.cos(a)} ${30 + 12 * Math.sin(a)} ${30 + 28 * Math.cos(a)} ${30 + 28 * Math.sin(a)}" stroke="${SKY}" stroke-width="2" fill="none"/><circle cx="${30 + 28 * Math.cos(a)}" cy="${30 + 28 * Math.sin(a)}" r="2.6" fill="${[Y, V, SKY, W, Y, V, SKY][i]}"/>`; })}`,
    questions: [
      Q('Cosa trasporta una fibra ottica?', 'Impulsi di luce', 'Acqua', 'Corrente ad alta tensione'),
      Q('Di che materiale è il filo di una fibra ottica?', 'Vetro o plastica sottilissimi', 'Rame', 'Ferro'),
    ],
  },
  {
    name: 'Indirizzo IP', label: 'Indirizzo IP',
    art: `<path d="M4 20 H46 L60 32 L46 44 H4 Z" fill="${Y}"/><circle cx="50" cy="32" r="3" fill="${W}"/>
      ${text(24, 30, 9, D, 'IP')}${text(24, 40, 6.2, D, '192.168.1.1', 700)}`,
    questions: [
      Q('Cos\'è un indirizzo IP?', 'Un numero che identifica un dispositivo in una rete', 'L\'indirizzo di casa dell\'utente', 'La password del Wi-Fi'),
      Q('Quale di questi è un indirizzo IPv4 valido?', '192.168.1.10', '300.1.2.3', '192.168'),
    ],
  },
  {
    name: 'DNS', label: 'DNS',
    art: `<rect x="10" y="6" width="44" height="52" rx="3" fill="${B}"/><rect x="14" y="9" width="40" height="46" rx="2" fill="${PAPER}"/>
      ${text(34, 20, 9, B, 'DNS')}${times(4, (i) => `<rect x="18" y="${27 + i * 7}" width="14" height="2.2" rx="1" fill="${G}"/><path d="M33 ${28 + i * 7} H37" stroke="${M}" stroke-width="1.2"/><rect x="39" y="${27 + i * 7}" width="11" height="2.2" rx="1" fill="${ORANGE}"/>`)}
      ${times(5, (i) => `<rect x="8" y="${12 + i * 9}" width="5" height="3" rx="1.5" fill="${G}"/>`)}`,
    questions: [
      Q('Cosa fa il DNS?', 'Traduce i nomi dei siti in indirizzi IP', 'Cancella i virus', 'Ricarica la batteria'),
      Q('A cosa si paragona spesso il DNS?', 'A una rubrica telefonica di Internet', 'A una cassaforte', 'A un motore'),
    ],
  },
  {
    name: 'Server', label: 'Server',
    art: `<rect x="14" y="4" width="36" height="56" rx="3" fill="${D}"/>
      ${times(4, (i) => `<rect x="17" y="${8 + i * 13}" width="30" height="10" rx="1.5" fill="${M}"/>${led(22, 13 + i * 13, i === 2 ? Y : V)}${led(27, 13 + i * 13, V)}${times(3, (k) => `<rect x="${33 + k * 4}" y="${10 + i * 13}" width="2" height="6" fill="${K}"/>`)}`)}`,
    questions: [
      Q('Cos\'è un server?', 'Un computer che fornisce servizi o dati ad altri computer', 'Un tipo di tastiera', 'Un cavo di rete'),
      Q('Nel modello client-server, chi fa la richiesta?', 'Il client', 'Il server', 'Il cavo'),
    ],
  },
  {
    name: 'Cloud', label: 'Cloud',
    art: `${cloud(0, 4)}${arrow(32, 38, true, B)}`,
    questions: [
      Q('Cosa vuol dire salvare un file "nel cloud"?', 'Salvarlo su server remoti raggiungibili via Internet', 'Salvarlo su una chiavetta', 'Stamparlo'),
      Q('Quale vantaggio offre il cloud?', 'Si possono aprire i file da più dispositivi', 'Funziona anche senza Internet', 'Non serve mai una password'),
    ],
  },
  {
    name: 'Browser', label: 'Browser',
    art: `${windowFrame()}<rect x="27" y="12.5" width="30" height="5" rx="2.5" fill="${W}"/>
      <circle cx="32" cy="37" r="12" fill="${SEA}"/><path d="M25 30 C30 29 31 34 28 36 C25 38 27 42 24 43 C20 39 21 32 25 30 Z" fill="${LEAF}"/><path d="M35 33 C40 31 43 35 41 39 C39 44 35 45 34 41 Z" fill="${LEAF}"/>`,
    questions: [
      Q('Cos\'è un browser?', 'Un programma per navigare e vedere le pagine web', 'Un motore di ricerca', 'Un antivirus'),
      Q('Quale di questi è un browser?', 'Firefox', 'WhatsApp', 'Excel'),
    ],
  },
  {
    name: 'Indirizzo web (URL)', label: 'URL',
    art: `<rect x="2" y="20" width="60" height="24" rx="12" fill="${W}" stroke="${B}" stroke-width="2.5"/>
      ${text(31, 36, 8.5, B, 'www.')}<rect x="8" y="27" width="8" height="10" rx="5" fill="${G}"/><rect x="48" y="27" width="8" height="10" rx="2" fill="${LEAF}"/>`,
    questions: [
      Q('Cos\'è un URL?', 'L\'indirizzo di una pagina o di un file sul web', 'Un tipo di virus', 'Un social network'),
      Q('Nell\'indirizzo www.esempio.it, cosa indica ".it"?', 'Il dominio di primo livello, qui l\'Italia', 'Il nome del browser', 'La velocità della connessione'),
    ],
  },
  {
    name: 'HTTPS', label: 'HTTPS',
    art: `<path d="M20 30 V20 A12 12 0 0 1 44 20 V30" stroke="${G}" stroke-width="6" fill="none"/>
      <rect x="12" y="28" width="40" height="30" rx="5" fill="${Y}"/><circle cx="32" cy="40" r="4" fill="${D}"/><rect x="30.5" y="42" width="3" height="8" rx="1.5" fill="${D}"/>`,
    questions: [
      Q('Cosa indica il lucchetto accanto all\'indirizzo di un sito?', 'Che la connessione è cifrata (HTTPS)', 'Che il sito è sempre affidabile', 'Che il sito è a pagamento'),
      Q('Cosa aggiunge la "S" di HTTPS rispetto a HTTP?', 'La sicurezza: i dati viaggiano cifrati', 'La velocità', 'Il suono'),
    ],
  },
  {
    name: 'Motore di ricerca', label: 'Ricerca',
    art: `<rect x="4" y="8" width="56" height="14" rx="7" fill="${W}" stroke="${G}" stroke-width="1.5"/><rect x="10" y="13.5" width="26" height="3" rx="1.5" fill="${L}"/>
      ${times(3, (i) => `<rect x="6" y="${28 + i * 10}" width="22" height="3" rx="1.5" fill="${B}"/><rect x="6" y="${33 + i * 10}" width="30" height="2" rx="1" fill="${G}"/>`)}
      <circle cx="44" cy="40" r="10" fill="${SKY}" stroke="${D}" stroke-width="4"/><path d="M51 47 L59 55" stroke="${D}" stroke-width="5" stroke-linecap="round"/>`,
    questions: [
      Q('A cosa serve un motore di ricerca?', 'A trovare pagine web a partire da parole chiave', 'A scrivere documenti', 'A collegare il Wi-Fi'),
      Q('Per cercare una frase esatta, nella casella di ricerca si usano…', 'Le virgolette', 'Le parentesi tonde', 'I due punti'),
    ],
  },
  {
    name: 'Link', label: 'Link',
    art: `<rect x="6" y="22" width="30" height="16" rx="8" fill="none" stroke="${B}" stroke-width="6" transform="rotate(-35 21 30)"/>
      <rect x="28" y="26" width="30" height="16" rx="8" fill="none" stroke="${B2}" stroke-width="6" transform="rotate(-35 43 34)"/>`,
    questions: [
      Q('Cos\'è un link (collegamento ipertestuale)?', 'Un elemento che, se cliccato, porta a un\'altra pagina', 'Un tipo di cavo', 'Un file compresso'),
      Q('Perché non bisogna cliccare link sospetti nelle email?', 'Possono portare a siti truffa o scaricare malware', 'Consumano troppa carta', 'Cambiano la lingua del computer'),
    ],
  },
  {
    name: 'Email', label: 'Email',
    art: `<rect x="4" y="14" width="56" height="38" rx="4" fill="${W}" stroke="${G}" stroke-width="1.5"/><path d="M5 16 L32 36 L59 16" stroke="${G}" stroke-width="2" fill="none"/>
      <circle cx="48" cy="44" r="12" fill="${B}"/>${text(48, 49, 14, W, '@')}`,
    questions: [
      Q('Quale simbolo c\'è sempre in un indirizzo email?', '@ (chiocciola)', '# (cancelletto)', '& (e commerciale)'),
      Q('Cosa vuol dire mettere qualcuno in "Ccn"?', 'Mandargli una copia nascosta agli altri destinatari', 'Bloccarlo', 'Segnarlo come spam'),
    ],
  },
  {
    name: 'Allegato', label: 'Allegato',
    art: `<path d="M12 4 H40 L52 16 V60 H12 Z" fill="${PAPER}" stroke="${G}" stroke-width="1.5"/><path d="M40 4 V16 H52" fill="${L}"/>
      ${times(4, (i) => `<rect x="18" y="${26 + i * 7}" width="${i % 2 ? 18 : 26}" height="2.4" rx="1.2" fill="${G}"/>`)}
      <path d="M26 2 V22 A5 5 0 0 0 36 22 V6 A3 3 0 0 0 30 6 V20" stroke="${M}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
    questions: [
      Q('Cos\'è un allegato in un\'email?', 'Un file mandato insieme al messaggio', 'La firma di chi scrive', 'L\'oggetto del messaggio'),
      Q('Cosa conviene fare con un allegato inatteso da uno sconosciuto?', 'Non aprirlo', 'Aprirlo subito', 'Inoltrarlo a tutti i contatti'),
    ],
  },
  {
    name: 'Password', label: 'Pass­word',
    art: `<rect x="4" y="20" width="56" height="20" rx="4" fill="${W}" stroke="${B}" stroke-width="2"/>${times(6, (i) => `<circle cx="${12 + i * 7}" cy="30" r="2.6" fill="${D}"/>`)}
      <circle cx="18" cy="52" r="7" fill="${Y}"/><circle cx="18" cy="52" r="2.5" fill="${W}"/><rect x="24" y="50" width="22" height="4" fill="${Y}"/><rect x="38" y="54" width="3" height="5" fill="${Y}"/><rect x="43" y="54" width="3" height="4" fill="${Y}"/>`,
    questions: [
      Q('Quale di queste password è la più sicura?', 'T7!qr9#Lm2v', 'password', '123456'),
      Q('Conviene usare la stessa password per tutti i siti?', 'No: se una viene rubata, tutti gli account sono a rischio', 'Sì, così si ricorda meglio', 'Sì, tanto i siti la proteggono sempre'),
    ],
  },
  {
    name: 'Verifica in due passaggi', label: 'Doppia verifica',
    art: `<rect x="18" y="4" width="28" height="56" rx="5" fill="${D}"/><rect x="21" y="10" width="22" height="42" rx="2" fill="${SKY}"/>
      <rect x="22" y="24" width="20" height="12" rx="2" fill="${W}"/>${text(32, 33, 7.5, D, '4 8 2')}<circle cx="32" cy="16" r="4" fill="${LEAF}"/><path d="M30 16 L31.5 17.5 L34.5 14.5" stroke="${W}" stroke-width="1.4" fill="none"/>`,
    questions: [
      Q('Cos\'è l\'autenticazione a due fattori?', 'Un accesso che chiede, oltre alla password, una seconda prova', 'Avere due password uguali', 'Entrare da due computer insieme'),
      Q('Perché l\'autenticazione a due fattori protegge di più?', 'Chi ruba solo la password non riesce comunque a entrare', 'Rende la connessione più veloce', 'Toglie la pubblicità'),
    ],
  },
  {
    name: 'Phishing', label: 'Phi­shing',
    art: `<path d="M40 2 V34 A10 10 0 0 1 20 34 V28" stroke="${M}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M20 28 L16 34 M20 28 L24 33" stroke="${M}" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="8" y="40" width="34" height="22" rx="2" fill="${W}" stroke="${G}" stroke-width="1.5"/><path d="M9 41 L25 53 L41 41" stroke="${G}" stroke-width="1.6" fill="none"/>
      <circle cx="50" cy="50" r="10" fill="${R}"/>${text(50, 55, 13, W, '!')}`,
    questions: [
      Q('Cos\'è il phishing?', 'Una truffa che ruba dati fingendo di essere un ente affidabile', 'Un gioco online di pesca', 'Un modo per velocizzare la rete'),
      Q('Quale segnale fa sospettare un\'email di phishing?', 'Chiede con urgenza password o dati bancari', 'È scritta in italiano', 'Ha un oggetto'),
    ],
  },
  {
    name: 'Malware', label: 'Mal­ware',
    art: `${times(3, (i) => `<path d="M20 ${26 + i * 9} L8 ${22 + i * 11} M44 ${26 + i * 9} L56 ${22 + i * 11}" stroke="${K}" stroke-width="2.6" stroke-linecap="round"/>`)}
      <ellipse cx="32" cy="38" rx="14" ry="18" fill="${R}"/><path d="M32 22 V56" stroke="${K}" stroke-width="1.5"/><circle cx="32" cy="18" r="8" fill="${D}"/>
      <path d="M28 11 L22 4 M36 11 L42 4" stroke="${K}" stroke-width="2" stroke-linecap="round"/><circle cx="29" cy="17" r="2" fill="${Y}"/><circle cx="35" cy="17" r="2" fill="${Y}"/>${times(4, (i) => `<circle cx="${i % 2 ? 38 : 26}" cy="${32 + i * 5}" r="2.2" fill="${K}"/>`)}`,
    questions: [
      Q('Cos\'è un malware?', 'Un software dannoso, come un virus o un ransomware', 'Un programma per scrivere', 'Un pezzo del router'),
      Q('Cosa fa un ransomware?', 'Blocca o cifra i file e chiede un riscatto', 'Pulisce il disco', 'Aggiorna il sistema'),
    ],
  },
  {
    name: 'Firewall', label: 'Fire­wall',
    art: `<path d="M32 2 C40 12 48 14 44 26 C52 22 50 14 50 14 C58 24 56 36 50 40 H14 C8 34 8 24 16 16 C16 24 20 26 22 26 C18 16 26 10 32 2 Z" fill="${ORANGE}"/><path d="M32 16 C36 22 40 26 38 34 H26 C24 28 28 22 32 16 Z" fill="${Y}"/>
      ${times(4, (r) => times(r % 2 ? 4 : 3, (c) => `<rect x="${(r % 2 ? 0 : 7) + c * 16 + 2}" y="${34 + r * 7}" width="14" height="6" rx="1" fill="${R}"/>`))}`,
    questions: [
      Q('A cosa serve un firewall?', 'A filtrare il traffico di rete, bloccando le connessioni non autorizzate', 'A raffreddare il processore', 'A spegnere gli incendi nella sala server'),
      Q('Un firewall può essere…', 'Un programma oppure un dispositivo', 'Solo un muro di mattoni', 'Solo un cavo'),
    ],
  },
  {
    name: 'Cookie', label: 'Cookie',
    art: `<path d="M32 6 A26 26 0 1 0 58 34 A8 8 0 0 1 48 24 A8 8 0 0 1 40 12 A7 7 0 0 1 32 6 Z" fill="${SAND}"/>
      ${[[22, 22], [34, 30], [20, 40], [32, 46], [44, 42], [26, 32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${BROWN}"/>`).join('')}`,
    questions: [
      Q('Cos\'è un cookie nel web?', 'Un piccolo file che un sito salva nel browser per ricordare informazioni', 'Un virus pericoloso', 'Un tipo di connessione'),
      Q('Perché i siti chiedono il consenso ai cookie?', 'La legge sulla privacy lo richiede per alcuni cookie, come quelli di profilazione', 'Per vendere biscotti', 'Per aumentare la velocità del Wi-Fi'),
    ],
  },
  {
    name: 'Download', label: 'Download',
    art: `${arrow(32, 22, false, LEAF)}<path d="M6 40 V54 H58 V40" stroke="${D}" stroke-width="5" fill="none" stroke-linejoin="round"/>`,
    questions: [
      Q('Cosa vuol dire scaricare (download) un file?', 'Copiarlo dalla rete al proprio dispositivo', 'Cancellarlo', 'Mandarlo a un server'),
      Q('Da dove è più sicuro scaricare le app?', 'Dagli store ufficiali o dal sito del produttore', 'Da link mandati da sconosciuti', 'Da qualunque sito con un pulsante grande'),
    ],
  },
  {
    name: 'Upload', label: 'Upload',
    art: `${cloud(0, -10, L)}${arrow(32, 46, true, B)}`,
    questions: [
      Q('Cosa vuol dire caricare (upload) un file?', 'Mandarlo dal proprio dispositivo a un server in rete', 'Scaricarlo dal web', 'Stamparlo'),
      Q('Quale di queste azioni è un upload?', 'Pubblicare una foto su un social', 'Leggere una pagina web', 'Guardare la TV'),
    ],
  },
  {
    name: 'Streaming', label: 'Streaming',
    art: `<rect x="4" y="10" width="56" height="38" rx="4" fill="${D}"/><rect x="8" y="14" width="48" height="30" rx="2" fill="${K}"/>
      <circle cx="32" cy="29" r="10" fill="${R}"/><path d="M29 23 L38 29 L29 35 Z" fill="${W}"/><rect x="8" y="40" width="48" height="2" fill="${M}"/><rect x="8" y="40" width="20" height="2" fill="${R}"/>
      <rect x="26" y="48" width="12" height="6" fill="${M}"/><rect x="18" y="54" width="28" height="4" rx="2" fill="${D}"/>`,
    questions: [
      Q('Cosa vuol dire guardare un video in streaming?', 'Vederlo mentre arriva dalla rete, senza scaricarlo tutto prima', 'Vederlo solo da DVD', 'Vederlo senza audio'),
      Q('Cosa succede a un video in streaming se la connessione è lenta?', 'Si ferma a caricare o cala la qualità', 'Diventa più nitido', 'Si salva da solo sul disco'),
    ],
  },
  {
    name: 'Velocità di connessione', label: 'Velocità',
    art: `<path d="M6 44 A26 26 0 0 1 58 44" stroke="${L}" stroke-width="10" fill="none"/>
      <path d="M6 44 A26 26 0 0 1 14 25.6" stroke="${R}" stroke-width="10" fill="none"/><path d="M14 25.6 A26 26 0 0 1 32 18" stroke="${Y}" stroke-width="10" fill="none"/><path d="M32 18 A26 26 0 0 1 58 44" stroke="${LEAF}" stroke-width="10" fill="none"/>
      <path d="M32 44 L48 26" stroke="${D}" stroke-width="3.5" stroke-linecap="round"/><circle cx="32" cy="44" r="5" fill="${D}"/>${text(32, 60, 8, D, 'Mbps')}`,
    questions: [
      Q('In che unità si misura la velocità di una connessione?', 'Megabit al secondo (Mbps)', 'Chilometri all\'ora', 'Gradi'),
      Q('Cosa misura il "ping"?', 'Il tempo che un dato impiega ad andare e tornare da un server', 'Lo spazio libero sul disco', 'Il numero di siti visitati'),
    ],
  },
  {
    name: 'Pacchetto di dati', label: 'Pac­chet­to',
    art: `${[[6, 30], [26, 22], [44, 34]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="16" height="16" rx="2" fill="${[SAND, ORANGE, SAND][i]}"/><rect x="${x + 6.5}" y="${y}" width="3" height="16" fill="${BROWN}"/>${text(x + 8, y + 11.5, 6, D, String(i + 1))}`).join('')}
      <path d="M4 54 H60" stroke="${G}" stroke-width="2" stroke-dasharray="4 3"/><path d="M54 50 L60 54 L54 58" stroke="${G}" stroke-width="2" fill="none"/>`,
    questions: [
      Q('Come viaggiano i dati su Internet?', 'Divisi in piccoli pacchetti', 'Tutti in un unico blocco', 'Su fogli di carta'),
      Q('Quale protocollo controlla che i pacchetti arrivino tutti e nell\'ordine giusto?', 'TCP', 'HTML', 'JPEG'),
    ],
  },
  {
    name: 'Satellite', label: 'Satellite',
    art: `<rect x="2" y="22" width="18" height="20" fill="${B}" transform="rotate(-20 32 32)"/><rect x="44" y="22" width="18" height="20" fill="${B}" transform="rotate(-20 32 32)"/>
      ${times(3, (i) => `<path d="M${2 + i * 6} 22 V42 M${44 + i * 6} 22 V42" stroke="${SKY}" stroke-width=".8" transform="rotate(-20 32 32)"/>`)}
      <rect x="20" y="30" width="24" height="4" fill="${G}" transform="rotate(-20 32 32)"/><rect x="25" y="24" width="14" height="16" rx="2" fill="${Y}" transform="rotate(-20 32 32)"/>
      <path d="M26 50 A10 10 0 0 0 40 46" stroke="${M}" stroke-width="2.5" fill="none"/><path d="M33 42 V52" stroke="${M}" stroke-width="2"/>`,
    questions: [
      Q('Perché si usa Internet via satellite?', 'Per raggiungere zone dove non arrivano i cavi', 'Perché non serve nessuna antenna', 'Perché funziona solo di notte'),
      Q('Quale sistema satellitare serve a sapere dove ci si trova?', 'Il GPS', 'Il DNS', 'Il Bluetooth'),
    ],
  },
  {
    name: 'Antenna 5G', label: 'Antenna 5G',
    art: `<path d="M32 14 L18 60 M32 14 L46 60 M24 40 H40 M21 50 H43 M27 28 H37" stroke="${M}" stroke-width="3"/>
      <rect x="27" y="8" width="10" height="10" rx="2" fill="${D}"/>
      <path d="M20 6 A14 14 0 0 0 20 22 M44 6 A14 14 0 0 1 44 22 M14 2 A22 22 0 0 0 14 26 M50 2 A22 22 0 0 1 50 26" stroke="${B}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <rect x="44" y="34" width="18" height="12" rx="3" fill="${B}"/>${text(53, 43, 8, W, '5G')}`,
    questions: [
      Q('Cosa indica la sigla 5G?', 'La quinta generazione di reti mobili', 'Cinque gigabyte di traffico', 'Cinque gradi di sicurezza'),
      Q('A cosa serve un ripetitore della rete mobile?', 'A collegare alla rete i cellulari della zona', 'A ricaricare i telefoni', 'A stampare i messaggi'),
    ],
  },
  {
    name: 'Smartphone', label: 'Smart­phone',
    art: `<rect x="16" y="2" width="32" height="60" rx="6" fill="${K}"/><rect x="19" y="8" width="26" height="46" rx="2" fill="${SKY}"/>
      ${times(6, (i) => `<rect x="${22 + (i % 3) * 8}" y="${14 + Math.floor(i / 3) * 9}" width="5" height="5" rx="1.5" fill="${[R, Y, LEAF, B, ORANGE, W][i]}"/>`)}
      <rect x="28" y="4.5" width="8" height="1.6" rx=".8" fill="${M}"/><rect x="27" y="57" width="10" height="2" rx="1" fill="${M}"/>
      <path d="M26 44 A8 8 0 0 1 38 44 M28.5 47 A4.5 4.5 0 0 1 35.5 47" stroke="${B}" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="32" cy="49.5" r="1.4" fill="${B}"/>`,
    questions: [
      Q('Cos\'è l\'hotspot di uno smartphone?', 'Una funzione che condivide la sua connessione con altri dispositivi', 'Un\'app per il meteo', 'Il punto più caldo della batteria'),
      Q('Cosa sono i "dati mobili"?', 'La connessione a Internet tramite la rete del gestore telefonico', 'Le foto salvate', 'I contatti della rubrica'),
    ],
  },
  {
    name: 'Social network', label: 'Social',
    art: `<path d="M16 18 L46 16 M16 18 L32 48 M46 16 L32 48 M46 16 L56 40" stroke="${G}" stroke-width="2"/>
      ${[[16, 18, B], [46, 16, ORANGE], [32, 48, LEAF], [56, 40, R]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/><circle cx="${x}" cy="${y - 2.5}" r="3" fill="${W}"/><path d="M${x - 5} ${y + 6} A5 5 0 0 1 ${x + 5} ${y + 6}" fill="${W}"/>`).join('')}`,
    questions: [
      Q('Qual è un comportamento corretto sui social network?', 'Chiedere il permesso prima di pubblicare foto di altre persone', 'Dare la propria password agli amici', 'Accettare richieste di amicizia da chiunque'),
      Q('Un contenuto pubblicato online…', 'Può restare in rete anche dopo che lo si è cancellato', 'Sparisce per sempre appena lo si cancella', 'Lo vede solo chi l\'ha pubblicato'),
    ],
  },
  {
    name: 'Hashtag', label: 'Hash­tag',
    art: `<rect x="4" y="4" width="56" height="56" rx="12" fill="${B}"/>
      <path d="M26 12 L22 52 M42 12 L38 52 M12 24 H54 M10 40 H52" stroke="${W}" stroke-width="5.5" stroke-linecap="round"/>`,
    questions: [
      Q('A cosa serve un hashtag (#)?', 'A collegare un post a un argomento, per trovarlo più facilmente', 'A rendere privato un post', 'A cancellare un commento'),
      Q('Come si scrive correttamente un hashtag?', '#gitascolastica', '# gita scolastica', 'gitascolastica#'),
    ],
  },
  {
    name: 'Emoji', label: 'Emoji',
    art: `<circle cx="32" cy="32" r="27" fill="${Y}"/><ellipse cx="23" cy="25" rx="3.5" ry="5" fill="${D}"/><ellipse cx="41" cy="25" rx="3.5" ry="5" fill="${D}"/>
      <path d="M16 36 Q32 56 48 36 Z" fill="${D}"/><path d="M22 44 Q32 52 42 44 Q32 48 22 44 Z" fill="${R}"/><circle cx="14" cy="36" r="4" fill="${ORANGE}" opacity=".5"/><circle cx="50" cy="36" r="4" fill="${ORANGE}" opacity=".5"/>`,
    questions: [
      Q('Perché nei messaggi scritti si usano le emoji?', 'Per esprimere emozioni e tono, che nel testo si perdono', 'Per cifrare il messaggio', 'Per spendere meno'),
      Q('In quale paese sono nate le emoji?', 'Giappone', 'Stati Uniti', 'Italia'),
    ],
  },
  {
    name: 'Backup', label: 'Back­up',
    art: `<rect x="16" y="20" width="32" height="34" rx="4" fill="${D}"/><rect x="20" y="24" width="24" height="18" rx="2" fill="${M}"/><circle cx="32" cy="33" r="6" fill="${G}"/><circle cx="32" cy="33" r="1.6" fill="${D}"/>${led(42, 49, V)}
      <path d="M8 26 A26 26 0 0 1 48 8" stroke="${LEAF}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M44 2 L50 8 L42 12" stroke="${LEAF}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M56 38 A26 26 0 0 1 16 58" stroke="${LEAF}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M20 62 L14 58 L20 52" stroke="${LEAF}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    questions: [
      Q('Cos\'è un backup?', 'Una copia di sicurezza dei dati', 'Un tipo di virus', 'Un social network'),
      Q('Dove conviene tenere un backup?', 'Su un supporto diverso dal dispositivo originale, come un disco esterno o il cloud', 'Nella stessa cartella dei file originali', 'Da nessuna parte'),
    ],
  },
  {
    name: 'Privacy', label: 'Privacy',
    art: `<path d="M32 4 L56 12 V30 C56 46 44 56 32 60 C20 56 8 46 8 30 V12 Z" fill="${B}"/><path d="M32 10 L50 16 V30 C50 42 41 50 32 54 Z" fill="${B2}"/>
      <path d="M18 32 Q32 18 46 32 Q32 46 18 32 Z" fill="${W}"/><circle cx="32" cy="32" r="6" fill="${D}"/><path d="M16 46 L48 18" stroke="${R}" stroke-width="4" stroke-linecap="round"/>`,
    questions: [
      Q('Quale di questi è un dato personale?', 'Il proprio numero di telefono', 'La capitale della Francia', 'Il risultato di 2 + 2'),
      Q('Come si chiama il regolamento europeo sulla protezione dei dati personali?', 'GDPR', 'HTTP', 'USB'),
    ],
  },
  {
    name: 'Fake news', label: 'Fake news',
    art: `<rect x="4" y="8" width="48" height="50" rx="2" fill="${PAPER}" stroke="${G}" stroke-width="1.5"/><rect x="9" y="13" width="38" height="7" fill="${D}"/>
      <rect x="9" y="24" width="17" height="14" fill="${L}"/>${times(6, (i) => `<rect x="${i < 3 ? 29 : 9}" y="${24 + (i < 3 ? i * 5 : (i - 3) * 5 + 17)}" width="${i < 3 ? 18 : 38}" height="2.4" rx="1" fill="${G}"/>`)}
      <circle cx="48" cy="46" r="13" fill="${R}"/><path d="M42 40 L54 52 M54 40 L42 52" stroke="${W}" stroke-width="4" stroke-linecap="round"/>`,
    questions: [
      Q('Cosa sono le fake news?', 'Notizie false o ingannevoli presentate come vere', 'Notizie molto vecchie', 'Notizie scritte in inglese'),
      Q('Cosa conviene fare prima di condividere una notizia sorprendente?', 'Controllare la fonte e confrontarla con altre fonti affidabili', 'Condividerla subito', 'Contare i "mi piace"'),
    ],
  },
];

export default {
  id: 'internet',
  name: 'Concetti di Internet',
  emoji: '🌐',
  description: 'Reti, servizi del web e sicurezza online',
  images: 'src/themes/internet/img',
  items,
};
