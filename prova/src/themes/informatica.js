// Tema "Informatica": 36 componenti del PC, ognuno con un disegno originale (SVG),
// un nome breve da scrivere sotto l'immagine (`label`, con trattini morbidi
// per andare a capo nelle caselle strette) e due domande a scelta multipla. `answer` è l'indice della risposta giusta in `options`.

const K = '#1d2129'; // quasi nero
const D = '#2b3140'; // scuro
const M = '#6b7385'; // grigio medio
const G = '#9aa3b2'; // grigio
const L = '#d5dae3'; // grigio chiaro
const W = '#ffffff';
const Y = '#f2c14e'; // oro
const P = '#2f8f4e'; // verde circuito
const B = '#4a78d6'; // blu
const B2 = '#6c8fe0'; // azzurro
const R = '#d9534f'; // rosso
const V = '#5cd65c'; // led verde
const FONT = 'font-family="system-ui,sans-serif" font-weight="800" text-anchor="middle"';

const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const text = (x, y, size, color, s) => `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" ${FONT}>${s}</text>`;

// ventola: cornice rotonda, 5 pale e mozzo
function fan(cx, cy, r, blade = B2) {
  const blades = times(5, (i) => `<ellipse cx="${cx}" cy="${cy - r * 0.48}" rx="${r * 0.26}" ry="${r * 0.46}" fill="${blade}" transform="rotate(${i * 72 + 18} ${cx} ${cy})"/>`);
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${K}" stroke="${G}" stroke-width="1.5"/>${blades}<circle cx="${cx}" cy="${cy}" r="${r * 0.28}" fill="${M}"/>`;
}

// simbolo Wi-Fi: tre archi sopra un punto
function wifi(cx, cy, color = B, w = 3.5) {
  const arc = (r) => { const d = r * 0.7071; return `<path d="M${cx - d} ${cy - d} A${r} ${r} 0 0 1 ${cx + d} ${cy - d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`; };
  return `${arc(6)}${arc(12)}${arc(18)}<circle cx="${cx}" cy="${cy}" r="${w * 0.8}" fill="${color}"/>`;
}

const items = [
  {
    name: 'Processore (CPU)',
    label: 'CPU',
    art: `${times(6, (i) => `<rect x="${15.5 + i * 6}" y="5" width="3" height="8" fill="${Y}"/><rect x="${15.5 + i * 6}" y="51" width="3" height="8" fill="${Y}"/><rect x="5" y="${15.5 + i * 6}" width="8" height="3" fill="${Y}"/><rect x="51" y="${15.5 + i * 6}" width="8" height="3" fill="${Y}"/>`)}
      <rect x="11" y="11" width="42" height="42" rx="4" fill="${P}"/>
      <rect x="18" y="18" width="28" height="28" rx="3" fill="${L}" stroke="${G}" stroke-width="2"/>${text(32, 36, 10, M, 'CPU')}`,
    questions: [
      { q: 'Cosa fa il processore (CPU)?', options: ['Esegue le istruzioni dei programmi', 'Conserva i file quando il PC è spento', 'Trasforma la corrente della presa per il PC'], answer: 0 },
      { q: 'In che unità si misura di solito la frequenza di un processore?', options: ['Gigahertz (GHz)', 'Gigabyte (GB)', 'Watt (W)'], answer: 0 },
    ],
  },
  {
    name: 'Scheda madre',
    label: 'Scheda madre',
    art: `<rect x="6" y="6" width="52" height="52" rx="3" fill="${P}"/>
      <path d="M30 21 H36 M30 15 H36 M21 30 V36 M27 30 V44 H34" stroke="${Y}" stroke-width="1.2" fill="none"/>
      <rect x="11" y="11" width="18" height="18" rx="2" fill="${L}" stroke="${K}" stroke-width="1.5"/>
      <rect x="37" y="10" width="4" height="25" fill="${K}"/><rect x="44" y="10" width="4" height="25" fill="${K}"/><rect x="51" y="10" width="3" height="25" fill="${K}"/>
      <rect x="11" y="39" width="34" height="4" fill="${K}"/><rect x="11" y="48" width="34" height="4" fill="${B}"/>
      <circle cx="52" cy="46" r="3.2" fill="${Y}"/><rect x="48" y="52" width="8" height="3" fill="${G}"/>`,
    questions: [
      { q: 'A cosa serve la scheda madre?', options: ['Collega tra loro tutti i componenti del PC', 'Raffredda il processore', 'Mostra le immagini sullo schermo'], answer: 0 },
      { q: 'Come si chiama l\'alloggiamento della scheda madre in cui si monta il processore?', options: ['Socket', 'Slot PCI Express', 'Porta SATA'], answer: 0 },
    ],
  },
  {
    name: 'Memoria RAM',
    label: 'RAM',
    art: `<path d="M3 20 H61 V43 H35 V39 H31 V43 H3 Z" fill="${P}"/>
      ${times(4, (i) => `<rect x="${7 + i * 13.5}" y="24" width="10" height="11" rx="1" fill="${K}"/>`)}
      ${times(16, (i) => `<rect x="${5 + i * 3.5 + (i >= 8 ? 2.5 : 0)}" y="39" width="2" height="4" fill="${Y}"/>`)}`,
    questions: [
      { q: 'Cosa succede ai dati nella RAM quando spegni il PC?', options: ['Si cancellano', 'Restano salvati per sempre', 'Vengono copiati nel monitor'], answer: 0 },
      { q: 'Cosa vuol dire la sigla RAM?', options: ['Random Access Memory', 'Read And Modify', 'Rapid Archive Module'], answer: 0 },
    ],
  },
  {
    name: 'Disco SSD',
    label: 'SSD',
    art: `<rect x="10" y="7" width="44" height="50" rx="4" fill="${D}"/>
      <rect x="15" y="13" width="34" height="24" rx="2" fill="${B}"/>${text(32, 30, 11, W, 'SSD')}
      <rect x="18" y="50" width="28" height="4" fill="${Y}"/><circle cx="14" cy="11" r="1.5" fill="${G}"/><circle cx="50" cy="11" r="1.5" fill="${G}"/>`,
    questions: [
      { q: 'Perché un SSD è più veloce di un hard disk tradizionale?', options: ['Non ha parti meccaniche in movimento', 'I suoi dischi girano più veloci', 'Usa un nastro magnetico più corto'], answer: 0 },
      { q: 'Che tipo di memoria usa un SSD per conservare i dati?', options: ['Memoria flash', 'Dischi magnetici rotanti', 'Dischi ottici'], answer: 0 },
    ],
  },
  {
    name: 'Hard disk',
    label: 'Hard disk',
    art: `<rect x="10" y="5" width="44" height="54" rx="4" fill="${G}"/>
      <circle cx="32" cy="26" r="17" fill="${L}" stroke="${M}" stroke-width="1.5"/><circle cx="32" cy="26" r="10" fill="none" stroke="${G}" stroke-width="1"/>
      <circle cx="32" cy="26" r="4" fill="${M}"/>
      <path d="M46 50 L34 31" stroke="${D}" stroke-width="3.5" stroke-linecap="round"/><circle cx="46" cy="50" r="4.5" fill="${D}"/>
      <circle cx="14" cy="9" r="1.6" fill="${M}"/><circle cx="50" cy="9" r="1.6" fill="${M}"/><circle cx="14" cy="55" r="1.6" fill="${M}"/>`,
    questions: [
      { q: 'Come registra i dati un hard disk tradizionale (HDD)?', options: ['Su dischi magnetici che girano', 'Su chip di memoria flash', 'Con un laser su un disco ottico'], answer: 0 },
      { q: 'Cosa indica "7200 rpm" su un hard disk?', options: ['I giri al minuto dei dischi', 'La capacità in megabyte', 'La temperatura massima'], answer: 0 },
    ],
  },
  {
    name: 'Scheda video (GPU)',
    label: 'Scheda video',
    art: `<rect x="3" y="12" width="4" height="40" fill="${G}"/>
      <rect x="7" y="13" width="54" height="31" rx="3" fill="${D}"/>${fan(21, 28.5, 11)}${fan(46, 28.5, 11)}
      <rect x="16" y="44" width="34" height="5" fill="${Y}"/>`,
    questions: [
      { q: 'Cosa vuol dire la sigla GPU?', options: ['Graphics Processing Unit', 'General Power Unit', 'Game Play Utility'], answer: 0 },
      { q: 'Qual è il compito principale della scheda video?', options: ['Elaborare le immagini da mandare al monitor', 'Collegare il PC a Internet', 'Salvare i documenti'], answer: 0 },
    ],
  },
  {
    name: 'Alimentatore',
    label: 'Alimen\u00ADtatore',
    art: `<rect x="5" y="12" width="54" height="40" rx="3" fill="#3b4252"/>${fan(23, 32, 14, G)}
      <rect x="42" y="18" width="12" height="9" rx="1" fill="${K}"/><rect x="45" y="21" width="2" height="3" fill="${G}"/><rect x="49" y="21" width="2" height="3" fill="${G}"/>
      <rect x="44" y="32" width="8" height="7" rx="1" fill="${R}"/>
      <path d="M49 41 L44 47.5 H47.5 L46 52 L51.5 45 H48 Z" fill="${Y}"/>`,
    questions: [
      { q: 'Cosa fa l\'alimentatore del PC?', options: ['Trasforma la corrente alternata della presa in corrente continua', 'Ricarica la batteria del mouse', 'Aumenta la velocità del processore'], answer: 0 },
      { q: 'In che unità si indica la potenza di un alimentatore?', options: ['Watt (W)', 'Hertz (Hz)', 'Byte (B)'], answer: 0 },
    ],
  },
  {
    name: 'Case',
    label: 'Case',
    art: `<rect x="16" y="4" width="32" height="54" rx="3" fill="${D}"/>
      <rect x="20" y="9" width="24" height="5" rx="1" fill="${M}"/><rect x="20" y="16" width="24" height="5" rx="1" fill="${M}"/>
      <circle cx="32" cy="28" r="3.5" fill="${B2}"/><circle cx="32" cy="28" r="1.4" fill="${D}"/>
      ${times(6, (i) => `<rect x="21" y="${36 + i * 3.4}" width="22" height="1.6" rx=".8" fill="${M}"/>`)}
      <rect x="18" y="58" width="6" height="3" fill="${K}"/><rect x="40" y="58" width="6" height="3" fill="${K}"/>`,
    questions: [
      { q: 'Cos\'è il case di un computer?', options: ['Il contenitore che ospita i componenti', 'Il programma che avvia il PC', 'Il cavo che collega il monitor'], answer: 0 },
      { q: 'Perché in un case servono le ventole?', options: ['Per far circolare l\'aria e smaltire il calore', 'Per togliere la polvere dallo schermo', 'Per produrre corrente'], answer: 0 },
    ],
  },
  {
    name: 'Ventola',
    label: 'Ventola',
    art: `<rect x="7" y="7" width="50" height="50" rx="7" fill="${D}"/>${fan(32, 32, 21)}
      <circle cx="12" cy="12" r="2" fill="${G}"/><circle cx="52" cy="12" r="2" fill="${G}"/><circle cx="12" cy="52" r="2" fill="${G}"/><circle cx="52" cy="52" r="2" fill="${G}"/>`,
    questions: [
      { q: 'A cosa serve il dissipatore con la ventola montato sul processore?', options: ['A disperdere il calore', 'A memorizzare dati temporanei', 'A collegare le casse'], answer: 0 },
      { q: 'Cosa può succedere se il processore si scalda troppo?', options: ['Rallenta o il PC si spegne per proteggersi', 'Diventa più veloce', 'Aumenta la memoria RAM'], answer: 0 },
    ],
  },
  {
    name: 'Pasta termica',
    label: 'Pasta termica',
    art: `<g transform="rotate(35 32 30)"><rect x="1" y="28" width="8" height="8" rx="1" fill="${M}"/><rect x="9" y="30.5" width="6" height="3" fill="${M}"/>
      <rect x="14" y="24" width="28" height="16" rx="3" fill="${L}" stroke="${M}" stroke-width="1.5"/><rect x="22" y="27" width="18" height="10" rx="1" fill="${G}"/>
      <path d="M42 27 L54 30 V34 L42 37 Z" fill="${M}"/></g>
      <ellipse cx="48" cy="55" rx="9" ry="4" fill="${G}"/>`,
    questions: [
      { q: 'Dove si mette la pasta termica?', options: ['Tra il processore e il dissipatore', 'Sui contatti della RAM', 'Dentro l\'alimentatore'], answer: 0 },
      { q: 'A cosa serve la pasta termica?', options: ['A migliorare il passaggio di calore', 'A incollare la scheda video', 'A isolare i cavi elettrici'], answer: 0 },
    ],
  },
  {
    name: 'Monitor',
    label: 'Moni\u00ADtor',
    art: `<rect x="3" y="7" width="58" height="38" rx="3" fill="${D}"/><rect x="7" y="11" width="50" height="30" fill="${B}"/>
      <path d="M7 41 L25 24 L35 33 L46 22 L57 33 V41 Z" fill="${B2}"/><circle cx="18" cy="19" r="3.5" fill="${Y}"/>
      <rect x="29" y="45" width="6" height="8" fill="${M}"/><rect x="18" y="53" width="28" height="4" rx="2" fill="${M}"/>`,
    questions: [
      { q: 'Cosa indica la risoluzione 1920×1080 di un monitor?', options: ['I pixel in orizzontale e in verticale', 'Le misure in millimetri', 'Quanti colori può mostrare'], answer: 0 },
      { q: 'Cosa indicano i 144 Hz di un monitor?', options: ['Quante volte al secondo si aggiorna l\'immagine', 'Quanto consuma', 'Quanti pollici misura'], answer: 0 },
    ],
  },
  {
    name: 'Tastiera',
    label: 'Tastie\u00ADra',
    art: `<rect x="2" y="17" width="60" height="31" rx="3" fill="${D}"/>
      ${times(3, (r) => times(9, (c) => `<rect x="${5.5 + c * 6.2 + (r % 2) * 1.5}" y="${21 + r * 6.5}" width="5" height="5" rx="1" fill="${L}"/>`))}
      <rect x="18" y="41" width="28" height="4" rx="1" fill="${L}"/>`,
    questions: [
      { q: 'Da dove prende il nome la tastiera QWERTY?', options: ['Dalle prime sei lettere della fila in alto', 'Dal cognome del suo inventore', 'Da una sigla inglese'], answer: 0 },
      { q: 'Su Windows, quale combinazione di tasti copia il testo selezionato?', options: ['Ctrl + C', 'Ctrl + V', 'Ctrl + Z'], answer: 0 },
    ],
  },
  {
    name: 'Mouse',
    label: 'Mouse',
    art: `<path d="M32 9 C32 3 44 2 50 4" stroke="${D}" stroke-width="2.5" fill="none"/>
      <rect x="17" y="9" width="30" height="48" rx="15" fill="${L}" stroke="${D}" stroke-width="2.5"/>
      <path d="M32 9 V27 M17 27 H47" stroke="${D}" stroke-width="2"/><rect x="30" y="14" width="4" height="9" rx="2" fill="${D}"/>`,
    questions: [
      { q: 'Come rileva il movimento un mouse ottico?', options: ['Con una luce e un sensore che "fotografa" la superficie', 'Con una pallina di gomma', 'Con il GPS'], answer: 0 },
      { q: 'Cosa indicano i DPI di un mouse?', options: ['La sensibilità: quanto si sposta il puntatore', 'La durata della batteria', 'Il numero di tasti'], answer: 0 },
    ],
  },
  {
    name: 'Cuffie',
    label: 'Cuffie',
    art: `<path d="M13 40 V30 A19 19 0 0 1 51 30 V40" fill="none" stroke="${D}" stroke-width="5" stroke-linecap="round"/>
      <rect x="7" y="34" width="13" height="22" rx="6" fill="${R}"/><rect x="44" y="34" width="13" height="22" rx="6" fill="${R}"/>
      <rect x="16" y="37" width="5" height="16" rx="2.5" fill="${D}"/><rect x="43" y="37" width="5" height="16" rx="2.5" fill="${D}"/>`,
    questions: [
      { q: 'Le cuffie sono un dispositivo di…', options: ['Output (uscita)', 'Input (ingresso)', 'Archiviazione'], answer: 0 },
      { q: 'Quale connettore audio si usa spesso per le cuffie?', options: ['Jack da 3,5 mm', 'VGA', 'RJ45'], answer: 0 },
    ],
  },
  {
    name: 'Webcam',
    label: 'Web\u00ADcam',
    art: `<path d="M25 42 L19 57 H45 L39 42 Z" fill="${M}"/>
      <circle cx="32" cy="25" r="19" fill="${D}"/><circle cx="32" cy="25" r="11" fill="${B}"/><circle cx="32" cy="25" r="5.5" fill="${K}"/>
      <circle cx="29" cy="22" r="2" fill="${W}" opacity=".8"/><circle cx="45" cy="12" r="2.2" fill="${V}"/>`,
    questions: [
      { q: 'La webcam è un dispositivo di…', options: ['Input (ingresso)', 'Output (uscita)', 'Alimentazione'], answer: 0 },
      { q: 'Come si collega di solito una webcam esterna al PC?', options: ['Con un cavo USB', 'Con il cavo di alimentazione', 'Con un cavo audio jack'], answer: 0 },
    ],
  },
  {
    name: 'Microfono',
    label: 'Micro\u00ADfono',
    art: `<path d="M17 28 A15 15 0 0 0 47 28" fill="none" stroke="${D}" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="23" y="5" width="18" height="32" rx="9" fill="${G}" stroke="${D}" stroke-width="2.5"/>
      ${times(4, (i) => `<rect x="27" y="${11 + i * 5}" width="10" height="1.6" rx=".8" fill="${D}"/>`)}
      <rect x="30.5" y="43" width="3" height="10" fill="${D}"/><rect x="21" y="53" width="22" height="5" rx="2.5" fill="${D}"/>`,
    questions: [
      { q: 'Cosa fa un microfono?', options: ['Trasforma il suono in un segnale elettrico', 'Trasforma un segnale elettrico in suono', 'Amplifica il segnale Wi-Fi'], answer: 0 },
      { q: 'Il microfono è un dispositivo di…', options: ['Input (ingresso)', 'Output (uscita)', 'Memoria'], answer: 0 },
    ],
  },
  {
    name: 'Casse',
    label: 'Casse',
    art: `${[5, 37].map((x) => `<rect x="${x}" y="9" width="22" height="46" rx="3" fill="${D}"/><circle cx="${x + 11}" cy="20" r="4.5" fill="${M}"/><circle cx="${x + 11}" cy="20" r="1.8" fill="${K}"/>
      <circle cx="${x + 11}" cy="39" r="9" fill="${M}"/><circle cx="${x + 11}" cy="39" r="4" fill="${K}"/>`).join('')}`,
    questions: [
      { q: 'Cosa fanno gli altoparlanti (casse)?', options: ['Trasformano un segnale elettrico in suono', 'Registrano la voce', 'Raffreddano il PC'], answer: 0 },
      { q: 'In un impianto audio "2.1", cosa indica l\'1?', options: ['Il subwoofer per i bassi', 'Il numero di cavi', 'Il volume minimo'], answer: 0 },
    ],
  },
  {
    name: 'Stampante',
    label: 'Stam\u00ADpante',
    art: `<rect x="16" y="5" width="32" height="18" fill="${W}" stroke="${G}" stroke-width="1.5"/>
      <rect x="5" y="20" width="54" height="24" rx="4" fill="${M}"/><circle cx="51" cy="27" r="2.5" fill="${V}"/>
      <rect x="14" y="38" width="36" height="21" fill="${W}" stroke="${G}" stroke-width="1.5"/>
      <rect x="19" y="45" width="26" height="2" fill="${G}"/><rect x="19" y="50" width="20" height="2" fill="${G}"/>`,
    questions: [
      { q: 'Quale tipo di stampante usa il toner?', options: ['La stampante laser', 'La stampante a getto d\'inchiostro', 'La stampante 3D'], answer: 0 },
      { q: 'Cosa indica la sigla CMYK nelle stampanti a colori?', options: ['Ciano, magenta, giallo e nero', 'Il modello della cartuccia', 'Le pagine stampate al minuto'], answer: 0 },
    ],
  },
  {
    name: 'Chiavetta USB',
    label: 'Chia\u00ADvetta USB',
    art: `<g transform="rotate(-35 32 32)"><rect x="8" y="21" width="32" height="22" rx="5" fill="${B}"/><circle cx="15" cy="32" r="2.6" fill="none" stroke="${W}" stroke-width="1.5"/>
      <rect x="40" y="24" width="17" height="16" fill="${L}" stroke="${G}" stroke-width="1.5"/>
      <rect x="46" y="28" width="4" height="3" fill="${D}"/><rect x="46" y="33" width="4" height="3" fill="${D}"/></g>`,
    questions: [
      { q: 'Che tipo di memoria usa una chiavetta USB?', options: ['Memoria flash', 'Disco magnetico', 'Memoria RAM'], answer: 0 },
      { q: 'Cosa significa la sigla USB?', options: ['Universal Serial Bus', 'Unità di Salvataggio Base', 'Ultra Speed Bit'], answer: 0 },
    ],
  },
  {
    name: 'Cavo HDMI',
    label: 'Cavo HDMI',
    art: `<path d="M2 48 C14 48 10 32 20 32" stroke="${D}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect x="17" y="21" width="22" height="22" rx="3" fill="${D}"/>${text(28, 35, 6, W, 'HDMI')}
      <path d="M39 23 H61 V36 L57 41 H43 L39 36 Z" fill="${L}" stroke="${M}" stroke-width="1.5"/><rect x="43" y="29" width="14" height="4" fill="${K}"/>`,
    questions: [
      { q: 'Cosa trasporta un cavo HDMI?', options: ['Video e audio digitali', 'Solo corrente elettrica', 'Solo la connessione a Internet'], answer: 0 },
      { q: 'Quale dispositivo si collega spesso al PC con un cavo HDMI?', options: ['Un monitor o un televisore', 'Una chiavetta USB', 'Un mouse'], answer: 0 },
    ],
  },
  {
    name: 'Cavo di rete',
    label: 'Cavo di rete',
    art: `<rect x="27" y="40" width="10" height="23" fill="${B}"/>
      <path d="M17 13 H47 V42 H17 Z" fill="#cfe3ff" stroke="${M}" stroke-width="2"/>
      ${['#f39c34', '#f39c34', '#2fa84f', '#4a78d6', '#4a78d6', '#2fa84f', '#8a5a2b', '#8a5a2b'].map((c, i) => `<rect x="${20.3 + i * 3}" y="24" width="2" height="17" fill="${c}"/><rect x="${20.3 + i * 3}" y="14" width="2" height="7" fill="${Y}"/>`).join('')}`,
    questions: [
      { q: 'Come si chiama il connettore dei cavi di rete Ethernet?', options: ['RJ45', 'USB-C', 'Jack'], answer: 0 },
      { q: 'Che vantaggio ha di solito il cavo di rete rispetto al Wi-Fi?', options: ['Una connessione più stabile', 'Funziona senza corrente elettrica', 'Fa vedere i video in 3D'], answer: 0 },
    ],
  },
  {
    name: 'Router',
    label: 'Router',
    art: `<rect x="13" y="12" width="4" height="26" rx="2" fill="${D}"/><rect x="47" y="12" width="4" height="26" rx="2" fill="${D}"/>
      ${wifi(32, 26, B, 3)}
      <rect x="5" y="35" width="54" height="17" rx="4" fill="${D}"/>${times(5, (i) => `<circle cx="${18 + i * 7}" cy="43.5" r="2" fill="${V}"/>`)}`,
    questions: [
      { q: 'Cosa fa il router di casa?', options: ['Collega la rete di casa a Internet e smista i dati', 'Stampa i documenti', 'Aumenta la RAM del PC'], answer: 0 },
      { q: 'Cos\'è l\'SSID di una rete Wi-Fi?', options: ['Il nome della rete', 'La password', 'La velocità della rete'], answer: 0 },
    ],
  },
  {
    name: 'Scheda Wi-Fi',
    label: 'Scheda Wi\u2011Fi',
    art: `${wifi(28, 30, B, 3.5)}
      <rect x="55" y="6" width="4" height="26" rx="2" fill="${D}"/><rect x="50" y="30" width="4" height="26" fill="${G}"/>
      <rect x="8" y="36" width="42" height="15" rx="2" fill="${P}"/><rect x="14" y="40" width="10" height="7" fill="${K}"/>
      <rect x="15" y="51" width="26" height="4" fill="${Y}"/>`,
    questions: [
      { q: 'Cosa permette di fare una scheda Wi-Fi?', options: ['Collegarsi alla rete senza fili', 'Collegare due monitor', 'Leggere i DVD'], answer: 0 },
      { q: 'Quali sono le bande di frequenza più usate dal Wi-Fi?', options: ['2,4 GHz e 5 GHz', '50 Hz e 60 Hz', '100 MHz e 200 MHz'], answer: 0 },
    ],
  },
  {
    name: 'Masterizzatore DVD',
    label: 'Lettore DVD',
    art: `<rect x="3" y="7" width="58" height="19" rx="2" fill="${D}"/><rect x="9" y="15" width="32" height="3" fill="${K}"/>
      <circle cx="52" cy="16.5" r="2" fill="${V}"/>
      <circle cx="32" cy="44" r="17" fill="${L}" stroke="${G}" stroke-width="1.5"/>
      <path d="M20 37 A14 14 0 0 1 32 30" stroke="#b672d6" stroke-width="3" fill="none"/><path d="M44 51 A14 14 0 0 1 32 58" stroke="${B2}" stroke-width="3" fill="none"/>
      <circle cx="32" cy="44" r="5" fill="${G}"/><circle cx="32" cy="44" r="2.2" fill="${W}"/>`,
    questions: [
      { q: 'Con cosa legge i dati un lettore DVD?', options: ['Con un raggio laser', 'Con una testina magnetica', 'Con una puntina'], answer: 0 },
      { q: 'Cosa vuol dire "masterizzare" un disco?', options: ['Scriverci sopra dei dati', 'Pulirlo', 'Formattare l\'hard disk'], answer: 0 },
    ],
  },
  {
    name: 'Batteria del BIOS',
    label: 'Batte\u00ADria BIOS',
    art: `<circle cx="32" cy="34" r="23" fill="${G}"/><circle cx="32" cy="34" r="19" fill="${L}"/>
      ${text(32, 26, 13, M, '+')}${text(32, 41, 9, M, 'CR2032')}`,
    questions: [
      { q: 'A cosa serve la batteria a bottone sulla scheda madre?', options: ['Mantiene orologio e impostazioni del BIOS a PC spento', 'Accende il PC quando manca la corrente', 'Fa funzionare il Wi-Fi'], answer: 0 },
      { q: 'Cosa vuol dire la sigla BIOS?', options: ['Basic Input/Output System', 'Binary Internal Operating Software', 'Base Integrata Oraria di Sistema'], answer: 0 },
    ],
  },
  {
    name: 'Raffreddamento a liquido',
    label: 'Raffr. liquido',
    art: `<path d="M19 27 C19 40 26 42 27 48" stroke="${B}" stroke-width="4.5" fill="none"/><path d="M45 27 C45 40 38 42 37 48" stroke="${B}" stroke-width="4.5" fill="none"/>
      <rect x="3" y="5" width="58" height="23" rx="3" fill="${D}"/>${fan(18, 16.5, 9.5)}${fan(46, 16.5, 9.5)}
      <rect x="21" y="45" width="22" height="15" rx="4" fill="${K}"/><circle cx="32" cy="52.5" r="4.5" fill="${B2}"/>`,
    questions: [
      { q: 'Nel raffreddamento a liquido, dove passa all\'aria il calore?', options: ['Nel radiatore con le ventole', 'Nella pompa', 'Nella memoria RAM'], answer: 0 },
      { q: 'Cosa fa circolare il liquido nel circuito di raffreddamento?', options: ['Una pompa', 'Il processore', 'La forza di gravità'], answer: 0 },
    ],
  },
  {
    name: 'SSD M.2',
    label: 'SSD M.2',
    art: `<rect x="7" y="24" width="52" height="16" rx="1.5" fill="${P}"/><rect x="2" y="24" width="6" height="16" fill="${Y}"/><rect x="2" y="34" width="6" height="2" fill="${P}"/>
      <rect x="14" y="27" width="14" height="10" rx="1" fill="${K}"/><rect x="31" y="27" width="14" height="10" rx="1" fill="${K}"/><rect x="48" y="28.5" width="5" height="7" fill="${M}"/>
      <circle cx="59" cy="32" r="3" fill="${Y}"/>${text(32, 18, 9, M, 'M.2')}`,
    questions: [
      { q: 'In quale tipo di slot si monta un SSD NVMe?', options: ['M.2', 'AGP', 'DIMM'], answer: 0 },
      { q: 'Su quale collegamento viaggiano i dati di un SSD NVMe?', options: ['PCI Express', 'SATA', 'USB 2.0'], answer: 0 },
    ],
  },
  {
    name: 'Hub USB',
    label: 'Hub USB',
    art: `<path d="M50 32 H58 C60 32 61 34 61 36 V58" stroke="${D}" stroke-width="4" fill="none"/>
      <rect x="4" y="21" width="47" height="22" rx="5" fill="${D}"/>${times(3, (i) => `<rect x="${9 + i * 13}" y="29" width="10" height="6" rx="1" fill="${L}"/><rect x="${11 + i * 13}" y="31" width="6" height="2" fill="${M}"/>`)}
      <path d="M27 6 V17 M23 10 L27 6 L31 10 M27 13 L21 11 M27 15 L33 12" stroke="${M}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
    questions: [
      { q: 'A cosa serve un hub USB?', options: ['Ad avere più porte USB partendo da una sola', 'A velocizzare il processore', 'A collegarsi al Wi-Fi'], answer: 0 },
      { q: 'Com\'è fatto il connettore USB-C?', options: ['È reversibile: entra in entrambi i versi', 'È rettangolare ed entra in un solo verso', 'È rotondo come un jack'], answer: 0 },
    ],
  },
  {
    name: 'Scanner',
    label: 'Scan\u00ADner',
    art: `<path d="M8 23 L54 10 L57 16 L11 29 Z" fill="${G}"/>
      <rect x="5" y="27" width="54" height="24" rx="3" fill="${M}"/><rect x="9" y="31" width="46" height="8" fill="#cfe3ff"/>
      <rect x="9" y="34" width="46" height="2" fill="${V}"/><circle cx="51" cy="45" r="2.2" fill="${V}"/>`,
    questions: [
      { q: 'Lo scanner è un dispositivo di…', options: ['Input (ingresso)', 'Output (uscita)', 'Raffreddamento'], answer: 0 },
      { q: 'Cosa fa un programma OCR dopo una scansione?', options: ['Riconosce il testo e lo rende modificabile', 'Colora l\'immagine', 'Stampa una copia'], answer: 0 },
    ],
  },
  {
    name: 'Gruppo di continuità (UPS)',
    label: 'UPS',
    art: `<rect x="16" y="5" width="32" height="54" rx="3" fill="${D}"/><rect x="21" y="11" width="22" height="10" rx="1" fill="${V}"/>
      <rect x="23" y="27" width="15" height="9" rx="1" fill="none" stroke="${Y}" stroke-width="2"/><rect x="38" y="29.5" width="2.5" height="4" fill="${Y}"/>
      <rect x="25" y="29" width="7" height="5" fill="${Y}"/>
      <path d="M35 39 L27 50 H32 L30 56 L39 45 H34 L37 39 Z" fill="${Y}"/>`,
    questions: [
      { q: 'A cosa serve un gruppo di continuità (UPS)?', options: ['Ad alimentare il PC per un po\' se manca la corrente', 'Ad aumentare la velocità di Internet', 'A raffreddare l\'alimentatore'], answer: 0 },
      { q: 'Cosa c\'è dentro un UPS per dare corrente durante un blackout?', options: ['Una batteria', 'Un disco fisso', 'Una ventola più grande'], answer: 0 },
    ],
  },
  {
    name: 'Gamepad',
    label: 'Game\u00ADpad',
    art: `<path d="M14 21 H50 C58 21 62 34 61 44 C60 53 50 54 46 45 L42 39 H22 L18 45 C14 54 4 53 3 44 C2 34 6 21 14 21 Z" fill="${D}"/>
      <rect x="10" y="29" width="11" height="3.5" fill="${L}"/><rect x="13.75" y="25.25" width="3.5" height="11" fill="${L}"/>
      <circle cx="47" cy="26" r="2.4" fill="${Y}"/><circle cx="52" cy="31" r="2.4" fill="${R}"/><circle cx="42" cy="31" r="2.4" fill="${B2}"/><circle cx="47" cy="36" r="2.4" fill="${V}"/>
      <circle cx="25" cy="40" r="4" fill="${M}"/><circle cx="39" cy="40" r="4" fill="${M}"/>`,
    questions: [
      { q: 'Il gamepad è un dispositivo di…', options: ['Input (ingresso)', 'Output (uscita)', 'Archiviazione'], answer: 0 },
      { q: 'A cosa servono le levette analogiche di un gamepad?', options: ['A dare movimenti graduali in tutte le direzioni', 'A regolare il volume del PC', 'A ricaricare la batteria'], answer: 0 },
    ],
  },
  {
    name: 'Scheda audio',
    label: 'Scheda audio',
    art: `<rect x="6" y="17" width="44" height="28" rx="2" fill="${P}"/><rect x="14" y="45" width="26" height="5" fill="${Y}"/>
      <rect x="50" y="11" width="5" height="42" fill="${G}"/>
      <circle cx="52.5" cy="20" r="2.6" fill="${V}"/><circle cx="52.5" cy="28" r="2.6" fill="#ff8fb1"/><circle cx="52.5" cy="36" r="2.6" fill="${B2}"/>
      <path d="M24.5 37 V24 L36.5 21 V34" stroke="${W}" stroke-width="2.2" fill="none"/><circle cx="22" cy="37" r="3.2" fill="${W}"/><circle cx="34" cy="34" r="3.2" fill="${W}"/>`,
    questions: [
      { q: 'Cosa fa il convertitore DAC di una scheda audio?', options: ['Trasforma il segnale digitale in analogico per cuffie e casse', 'Trasforma la corrente per il processore', 'Comprime i file video'], answer: 0 },
      { q: 'Dove si monta una scheda audio interna?', options: ['In uno slot PCI Express della scheda madre', 'Nella porta HDMI', 'Nello slot della RAM'], answer: 0 },
    ],
  },
  {
    name: 'Scheda SD',
    label: 'Scheda SD',
    art: `<path d="M18 5 H40 L48 13 V59 H18 Z" fill="${D}"/>${times(6, (i) => `<rect x="${21 + i * 3.6}" y="8" width="2.4" height="8" fill="${Y}"/>`)}
      <rect x="15" y="28" width="3" height="9" fill="${L}"/>
      <rect x="21" y="24" width="24" height="28" rx="2" fill="${B}"/>${text(33, 42, 11, W, 'SD')}`,
    questions: [
      { q: 'Dove si usano spesso le schede SD?', options: ['Nelle fotocamere e in altri dispositivi portatili', 'Dentro l\'alimentatore', 'Al posto del processore'], answer: 0 },
      { q: 'A cosa serve il piccolo interruttore sul lato di una scheda SD?', options: ['A proteggerla dalla scrittura', 'A spegnerla', 'A cambiarne la capacità'], answer: 0 },
    ],
  },
  {
    name: 'Switch di rete',
    label: 'Switch',
    art: `<path d="M12.5 28 C12.5 16 8 12 8 3" stroke="${B}" stroke-width="3.5" fill="none"/><path d="M30 28 C30 16 34 12 34 3" stroke="${Y}" stroke-width="3.5" fill="none"/>
      <path d="M47 28 C47 16 52 12 56 3" stroke="${R}" stroke-width="3.5" fill="none"/>
      <rect x="3" y="24" width="58" height="22" rx="3" fill="${M}"/>${times(6, (i) => `<rect x="${7 + i * 8.6}" y="30" width="7" height="7" fill="${K}"/><circle cx="${10.5 + i * 8.6}" cy="41.5" r="1.4" fill="${V}"/>`)}`,
    questions: [
      { q: 'Cosa fa uno switch di rete?', options: ['Collega via cavo più dispositivi della stessa rete', 'Trasforma il segnale Wi-Fi in suono', 'Accende e spegne il PC'], answer: 0 },
      { q: 'Come capisce uno switch a quale dispositivo mandare i dati?', options: ['Dall\'indirizzo MAC', 'Dal nome del file', 'Dal colore del cavo'], answer: 0 },
    ],
  },
  {
    name: 'Proiettore',
    label: 'Proiet\u00ADtore',
    art: `<path d="M12 30 L2 10 H34 L24 30 Z" fill="${Y}" opacity=".55"/>
      <rect x="5" y="26" width="52" height="22" rx="6" fill="${L}" stroke="${M}" stroke-width="2"/>
      <circle cx="18" cy="37" r="8" fill="${D}"/><circle cx="18" cy="37" r="4" fill="${B2}"/>
      ${times(4, (i) => `<rect x="${33 + i * 5}" y="32" width="2.4" height="10" rx="1.2" fill="${G}"/>`)}
      <rect x="10" y="48" width="6" height="4" fill="${M}"/><rect x="46" y="48" width="6" height="4" fill="${M}"/>`,
    questions: [
      { q: 'Cosa indicano i lumen di un proiettore?', options: ['La luminosità', 'La risoluzione', 'Il rumore della ventola'], answer: 0 },
      { q: 'Il proiettore è un dispositivo di…', options: ['Output (uscita)', 'Input (ingresso)', 'Archiviazione'], answer: 0 },
    ],
  },
  {
    name: 'Tavoletta grafica',
    label: 'Tavo\u00ADletta',
    art: `<rect x="3" y="15" width="48" height="40" rx="4" fill="${D}"/><rect x="11" y="21" width="36" height="28" rx="1" fill="#4a5262"/>
      <path d="M15 41 C21 27 27 46 33 33 S42 30 44 26" stroke="${B2}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <rect x="5" y="22" width="3" height="5" rx="1" fill="${M}"/><rect x="5" y="30" width="3" height="5" rx="1" fill="${M}"/>
      <g transform="rotate(30 52 28)"><rect x="49" y="2" width="7" height="34" rx="3.5" fill="${L}" stroke="${M}" stroke-width="1.5"/><path d="M49.5 35 L52.5 44 L55.5 35 Z" fill="${M}"/></g>`,
    questions: [
      { q: 'Con cosa si disegna su una tavoletta grafica?', options: ['Con una penna apposita', 'Con il mouse', 'Con un pennello bagnato'], answer: 0 },
      { q: 'Cosa rileva una tavoletta grafica, oltre alla posizione della penna?', options: ['La pressione della punta', 'La temperatura della mano', 'Il colore della carta'], answer: 0 },
    ],
  },
];

export default {
  id: 'informatica',
  // immagini PNG generate dai disegni qui sopra con tools/render-theme.mjs
  images: 'assets/themes/informatica',
  name: 'Informatica',
  emoji: '💻',
  description: 'Componenti del PC al posto dei numeri, con domande per chiudere le caselle',
  items,
};
