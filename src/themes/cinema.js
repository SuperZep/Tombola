// Tema "Cinema": oggetti, mestieri e linguaggio del cinema. Disegni originali in SVG,
// senza loghi, locandine reali, statuette famose o volti di attori.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C, times, text, star } from './draw.js?v=13';

const { K, D, M, G, L, W, Y, R, B, B2, SKY, LEAF, BROWN, ORANGE, PAPER } = C;
const GOLD = '#e0b040';
const RED2 = '#a8262a';
const Q = (q, ...options) => ({ q, options, answer: 0 });
// striscia di pellicola orizzontale
const film = (x, y, w, h = 18, color = D) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}"/>`
  + times(Math.floor(w / 6), (i) => `<rect x="${x + 2 + i * 6}" y="${y + 2}" width="3" height="2.6" rx=".6" fill="${W}"/><rect x="${x + 2 + i * 6}" y="${y + h - 4.6}" width="3" height="2.6" rx=".6" fill="${W}"/>`);
const reel = (cx, cy, r, color = M) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.22}" fill="${L}"/>`
  + times(5, (i) => `<circle cx="${cx + r * 0.58 * Math.cos((i * 72 - 90) * Math.PI / 180)}" cy="${cy + r * 0.58 * Math.sin((i * 72 - 90) * Math.PI / 180)}" r="${r * 0.2}" fill="${K}"/>`);
const seat = (x, y, color = RED2) => `<rect x="${x}" y="${y}" width="12" height="13" rx="3" fill="${color}"/><rect x="${x - 1}" y="${y + 11}" width="14" height="5" rx="2" fill="${RED2}"/>`;

const items = [
  {
    name: 'Ciak', label: 'Ciak',
    art: `<g transform="rotate(-14 10 20)"><rect x="6" y="12" width="52" height="9" fill="${K}"/>${times(5, (i) => `<path d="M${10 + i * 10} 12 L${16 + i * 10} 12 L${12 + i * 10} 21 L${6 + i * 10} 21 Z" fill="${W}"/>`)}</g>
      <rect x="6" y="24" width="52" height="8" fill="${K}"/>${times(5, (i) => `<path d="M${8 + i * 10} 24 L${14 + i * 10} 24 L${18 + i * 10} 32 L${12 + i * 10} 32 Z" fill="${W}"/>`)}
      <rect x="6" y="32" width="52" height="26" fill="${D}"/><rect x="9" y="38" width="46" height="1.4" fill="${L}"/><rect x="9" y="46" width="46" height="1.4" fill="${L}"/><rect x="31" y="38" width="1.4" height="17" fill="${L}"/>
      ${text(19, 45, 6, W, 'SC.1')}${text(43, 45, 6, W, 'T.3')}`,
    questions: [
      Q('A cosa serve il colpo del ciak all\'inizio di una ripresa?', 'A sincronizzare immagine e audio', 'A far stare zitti gli spettatori', 'A spegnere le luci'),
      Q('Cosa si scrive di solito sulla lavagnetta del ciak?', 'Titolo, scena e numero della ripresa', 'Il prezzo del biglietto', 'I nomi del pubblico'),
    ],
  },
  {
    name: 'Cinepresa', label: 'Cinepresa',
    art: `${reel(20, 16, 11)}${reel(42, 16, 11)}<rect x="8" y="26" width="40" height="24" rx="3" fill="${D}"/>
      <path d="M48 32 L60 26 V50 L48 44 Z" fill="${M}"/><rect x="12" y="30" width="10" height="6" rx="1" fill="${R}"/>
      <path d="M26 50 L18 62 M30 50 V62 M34 50 L42 62" stroke="${K}" stroke-width="2.4"/>`,
    questions: [
      Q('Quanti fotogrammi al secondo usa tradizionalmente il cinema?', '24', '5', '100'),
      Q('Come si chiama la macchina che riprende le immagini di un film?', 'Cinepresa', 'Proiettore', 'Moviola'),
    ],
  },
  {
    name: 'Pellicola', label: 'Pellicola',
    art: `<g transform="rotate(-18 32 32)">${film(-4, 22, 72, 22)}${times(4, (i) => `<rect x="${1 + i * 16}" y="27.5" width="13" height="11" fill="${SKY}"/>`)}</g>`,
    questions: [
      Q('Come si chiama ogni singola immagine di una pellicola?', 'Fotogramma', 'Pixel', 'Diapositiva'),
      Q('Qual è il formato di pellicola più usato nel cinema tradizionale?', '35 mm', '3 mm', '350 mm'),
    ],
  },
  {
    name: 'Proiettore', label: 'Proiettore',
    art: `<path d="M44 30 L62 18 V50 Z" fill="${Y}" opacity=".55"/>${reel(18, 14, 10)}${reel(36, 14, 10)}
      <rect x="6" y="24" width="38" height="22" rx="3" fill="${M}"/><circle cx="44" cy="35" r="6" fill="${K}"/><circle cx="44" cy="35" r="3" fill="${Y}"/>
      <rect x="12" y="46" width="26" height="6" fill="${D}"/><rect x="8" y="52" width="34" height="4" rx="2" fill="${K}"/>`,
    questions: [
      Q('Chi fa funzionare il proiettore in un cinema?', 'Il proiezionista', 'Il regista', 'Lo sceneggiatore'),
      Q('Cosa fa il proiettore?', 'Proietta le immagini del film sullo schermo', 'Registra l\'audio', 'Stampa i biglietti'),
    ],
  },
  {
    name: 'Sedia del regista', label: 'Sedia del regista',
    art: `<rect x="12" y="8" width="40" height="14" fill="${K}"/>${text(32, 18, 7, W, 'REGISTA')}<rect x="12" y="8" width="3" height="50" fill="${BROWN}"/><rect x="49" y="8" width="3" height="50" fill="${BROWN}"/>
      <rect x="12" y="34" width="40" height="6" fill="${K}"/><path d="M14 40 L50 58 M50 40 L14 58" stroke="${BROWN}" stroke-width="3"/><rect x="8" y="30" width="48" height="3" rx="1.5" fill="${BROWN}"/>`,
    questions: [
      Q('Chi dirige gli attori e decide come girare le scene?', 'Il regista', 'Il produttore', 'Il proiezionista'),
      Q('Quale regista italiano ha diretto "La dolce vita"?', 'Federico Fellini', 'Sergio Leone', 'Roberto Benigni'),
    ],
  },
  {
    name: 'Sceneggiatura', label: 'Sceneggiatura',
    art: `<rect x="14" y="6" width="38" height="52" rx="2" fill="${PAPER}" stroke="${G}" stroke-width="1.5"/><circle cx="19" cy="16" r="1.8" fill="${M}"/><circle cx="19" cy="32" r="1.8" fill="${M}"/><circle cx="19" cy="48" r="1.8" fill="${M}"/>
      ${text(36, 16, 5, K, 'SCENA 1')}<rect x="27" y="21" width="18" height="1.6" fill="${M}"/><rect x="24" y="27" width="24" height="1.6" fill="${G}"/><rect x="24" y="31" width="22" height="1.6" fill="${G}"/>
      <rect x="30" y="37" width="12" height="1.6" fill="${M}"/><rect x="24" y="42" width="24" height="1.6" fill="${G}"/><rect x="24" y="46" width="18" height="1.6" fill="${G}"/>`,
    questions: [
      Q('Che cos\'è la sceneggiatura?', 'Il testo del film con scene, azioni e dialoghi', 'L\'elenco dei cinema', 'Il manifesto del film'),
      Q('Chi scrive la sceneggiatura?', 'Lo sceneggiatore', 'Lo scenografo', 'Il montatore'),
    ],
  },
  {
    name: 'Storyboard', label: 'Storyboard',
    art: `<rect x="4" y="8" width="56" height="48" rx="2" fill="${PAPER}" stroke="${G}" stroke-width="1.5"/>
      ${[[8, 12], [34, 12], [8, 34], [34, 34]].map(([x, y]) => `<rect x="${x}" y="${y}" width="22" height="16" fill="${W}" stroke="${K}" stroke-width="1.4"/>`).join('')}
      <circle cx="19" cy="20" r="3" fill="none" stroke="${K}" stroke-width="1.4"/><path d="M14 28 Q19 22 24 28" stroke="${K}" stroke-width="1.4" fill="none"/>
      <path d="M37 26 L44 16 L50 24 L54 20" stroke="${K}" stroke-width="1.4" fill="none"/><path d="M12 46 H26 M22 42 L26 46 L22 50" stroke="${R}" stroke-width="1.6" fill="none"/>
      <circle cx="45" cy="42" r="5" fill="none" stroke="${K}" stroke-width="1.4"/>`,
    questions: [
      Q('Che cos\'è lo storyboard?', 'Una sequenza di disegni che anticipa le inquadrature', 'Il riassunto per i giornali', 'La lista degli attori'),
      Q('In quale fase si prepara lo storyboard?', 'Nella pre-produzione', 'Dopo l\'uscita al cinema', 'Durante la vendita dei biglietti'),
    ],
  },
  {
    name: 'Giraffa', label: 'Giraffa (microfono)',
    art: `<path d="M8 58 L46 18" stroke="${M}" stroke-width="3"/><rect x="40" y="8" width="18" height="12" rx="6" fill="${G}" transform="rotate(-45 49 14)"/>
      ${times(5, (i) => `<rect x="${41 + i * 3}" y="8" width="1.2" height="12" fill="${M}" transform="rotate(-45 49 14)"/>`)}<path d="M8 58 L4 62 M8 58 L14 60" stroke="${K}" stroke-width="2.4"/>`,
    questions: [
      Q('A cosa serve la "giraffa" sul set?', 'A tenere il microfono vicino agli attori fuori dall\'inquadratura', 'A illuminare la scena', 'A spostare la cinepresa'),
      Q('Chi registra il suono durante le riprese?', 'Il fonico di presa diretta', 'Il truccatore', 'Il costumista'),
    ],
  },
  {
    name: 'Riflettore', label: 'Riflettore',
    art: `<path d="M38 14 L62 4 V40 Z" fill="${Y}" opacity=".5"/><rect x="14" y="10" width="26" height="22" rx="4" fill="${D}" transform="rotate(-15 27 21)"/>
      <ellipse cx="39" cy="18" rx="3" ry="10" fill="${Y}" transform="rotate(-15 39 18)"/><rect x="24" y="30" width="4" height="16" fill="${K}"/>
      <path d="M26 46 L12 60 M26 46 V60 M26 46 L40 60" stroke="${K}" stroke-width="2.4"/>`,
    questions: [
      Q('Chi decide luci e colori delle immagini di un film?', 'Il direttore della fotografia', 'Il doppiatore', 'Il produttore'),
      Q('A cosa servono i riflettori sul set?', 'A illuminare la scena', 'A registrare i dialoghi', 'A proiettare il film'),
    ],
  },
  {
    name: 'Carrello', label: 'Carrello su binari',
    art: `<rect x="2" y="52" width="60" height="3" fill="${M}"/><rect x="2" y="58" width="60" height="3" fill="${M}"/>${times(6, (i) => `<rect x="${4 + i * 10}" y="50" width="4" height="13" fill="${BROWN}"/>`)}
      <rect x="14" y="40" width="34" height="9" rx="2" fill="${D}"/><circle cx="20" cy="50" r="3" fill="${K}"/><circle cx="42" cy="50" r="3" fill="${K}"/><rect x="29" y="22" width="4" height="18" fill="${K}"/>
      <rect x="20" y="10" width="20" height="13" rx="2" fill="${M}"/><path d="M40 14 L48 10 V24 L40 20 Z" fill="${G}"/>`,
    questions: [
      Q('A cosa serve il carrello su binari?', 'A muovere la cinepresa in modo fluido', 'A portare il pubblico in sala', 'A trasportare le pellicole'),
      Q('Come si chiama il movimento in cui la cinepresa ruota restando ferma sul posto?', 'Panoramica', 'Carrellata', 'Dissolvenza'),
    ],
  },
  {
    name: 'Green screen', label: 'Green screen',
    art: `<rect x="4" y="6" width="56" height="44" fill="${LEAF}"/><rect x="4" y="50" width="56" height="10" fill="#2f8a3c"/>
      <circle cx="32" cy="24" r="5" fill="${D}"/><path d="M24 50 V36 Q32 28 40 36 V50 Z" fill="${D}"/>`,
    questions: [
      Q('A cosa serve il green screen?', 'A sostituire lo sfondo con un\'altra immagine', 'A proteggere gli attori dal sole', 'A dividere la sala'),
      Q('Come si chiamano le immagini create al computer in un film?', 'Effetti in CGI (computer grafica)', 'Fotogrammi muti', 'Titoli di testa'),
    ],
  },
  {
    name: 'Montaggio', label: 'Montaggio',
    art: `${film(2, 18, 28, 18)}${film(34, 18, 28, 18)}<rect x="6" y="22.5" width="9" height="9" fill="${SKY}"/><rect x="17" y="22.5" width="9" height="9" fill="${SKY}"/><rect x="38" y="22.5" width="9" height="9" fill="${Y}"/><rect x="49" y="22.5" width="9" height="9" fill="${Y}"/>
      <g transform="rotate(20 32 46)"><circle cx="24" cy="54" r="5" fill="none" stroke="${R}" stroke-width="2.6"/><circle cx="40" cy="54" r="5" fill="none" stroke="${R}" stroke-width="2.6"/><path d="M27 50 L38 36 M37 50 L26 36" stroke="${G}" stroke-width="2.6"/></g>`,
    questions: [
      Q('Che cos\'è il montaggio di un film?', 'Scegliere e unire le inquadrature nell\'ordine giusto', 'Costruire le scenografie', 'Vendere il film all\'estero'),
      Q('Come si chiama il passaggio netto da un\'inquadratura all\'altra?', 'Stacco', 'Dissolvenza', 'Zoom'),
    ],
  },
  {
    name: 'Colonna sonora', label: 'Colonna sonora',
    art: `${film(2, 10, 60, 16)}<path d="M4 44 ${times(14, (i) => `L${6 + i * 4} ${44 + (i % 2 ? -1 : 1) * (3 + (i * 7) % 9)}`)}" stroke="${B}" stroke-width="2" fill="none"/>
      <ellipse cx="46" cy="56" rx="5" ry="3.6" fill="${K}" transform="rotate(-20 46 56)"/><rect x="50" y="34" width="2" height="22" fill="${K}"/><path d="M52 34 C58 38 58 44 55 47" stroke="${K}" stroke-width="2.2" fill="none"/>`,
    questions: [
      Q('Che cos\'è la colonna sonora di un film?', 'L\'insieme delle musiche e dei suoni del film', 'La fila davanti alla cassa', 'Il copione degli attori'),
      Q('Quale compositore italiano è famoso per le musiche dei film western?', 'Ennio Morricone', 'Giacomo Puccini', 'Gioachino Rossini'),
    ],
  },
  {
    name: 'Biglietto', label: 'Biglietto',
    art: `<g transform="rotate(-12 32 32)"><path d="M4 18 H60 V28 A4 4 0 0 0 60 36 V46 H4 V36 A4 4 0 0 0 4 28 Z" fill="${ORANGE}"/>
      <path d="M46 20 V44" stroke="${PAPER}" stroke-width="1.4" stroke-dasharray="2 2"/>${text(25, 31, 7.5, W, 'CINEMA')}${text(25, 40, 5, W, 'FILA F · 12')}<polygon points="${star(53, 32, 4.5, 2)}" fill="${W}"/></g>`,
    questions: [
      Q('Dove si compra di solito il biglietto del cinema?', 'Alla cassa o online', 'In farmacia', 'All\'ufficio postale'),
      Q('Come si chiama la prima proiezione di un film, prima dell\'uscita?', 'Anteprima', 'Replica', 'Matinée'),
    ],
  },
  {
    name: 'Popcorn', label: 'Popcorn',
    art: `${[[22, 14], [30, 10], [38, 14], [26, 18], [34, 17], [44, 18], [18, 19]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="${PAPER}" stroke="${Y}" stroke-width="1.2"/>`).join('')}
      <path d="M14 22 H50 L45 60 H19 Z" fill="${W}"/>${[0, 2, 4].map((i) => `<path d="M${14 + i * 7.2} 22 H${21.2 + i * 7.2} L${20.2 + i * 6} 60 H${19 + i * 5.2} Z" fill="${R}"/>`).join('')}`,
    questions: [
      Q('Da quale cereale si ottengono i popcorn?', 'Mais', 'Grano', 'Riso'),
      Q('Perché i chicchi di mais scoppiano?', 'L\'acqua dentro diventa vapore e rompe il guscio', 'Contengono aria compressa', 'Reagiscono con il sale'),
    ],
  },
  {
    name: 'Sala', label: 'Sala cinematografica',
    art: `<rect x="4" y="4" width="56" height="26" fill="${SKY}"/><rect x="4" y="4" width="56" height="26" fill="none" stroke="${K}" stroke-width="2"/>
      <path d="M2 2 H12 V34 H2 Z M52 2 H62 V34 H52 Z" fill="${RED2}"/>${times(4, (i) => seat(4 + i * 15, 38))}${times(4, (i) => seat(10 + i * 15, 48))}`,
    questions: [
      Q('Come si chiama un cinema con molte sale?', 'Multisala', 'Monosala', 'Arena'),
      Q('Perché in sala le luci si spengono durante il film?', 'Per vedere meglio le immagini sullo schermo', 'Per risparmiare sul riscaldamento', 'Perché lo prevede la legge sul rumore'),
    ],
  },
  {
    name: 'Schermo', label: 'Schermo',
    art: `<rect x="2" y="8" width="60" height="36" fill="${K}"/><rect x="5" y="11" width="54" height="30" fill="${SKY}"/><path d="M5 41 L20 26 L30 34 L42 22 L59 41 Z" fill="${LEAF}"/><circle cx="48" cy="18" r="4" fill="${Y}"/>
      <rect x="14" y="35" width="36" height="4" rx="1" fill="${K}" opacity=".6"/><rect x="18" y="36.3" width="28" height="1.4" fill="${W}"/><rect x="30" y="44" width="4" height="10" fill="${M}"/><rect x="20" y="54" width="24" height="3" rx="1.5" fill="${M}"/>`,
    questions: [
      Q('Come si chiamano le scritte che traducono i dialoghi in fondo allo schermo?', 'Sottotitoli', 'Titoli di coda', 'Didascalie di testa'),
      Q('Come si chiama il rapporto tra larghezza e altezza dell\'immagine?', 'Formato', 'Volume', 'Fotogramma'),
    ],
  },
  {
    name: 'Occhiali 3D', label: 'Occhiali 3D',
    art: `<path d="M4 26 H60 V40 Q60 46 54 46 H40 Q36 46 34 40 Q32 36 30 40 Q28 46 24 46 H10 Q4 46 4 40 Z" fill="${K}"/>
      <rect x="8" y="29" width="20" height="13" rx="3" fill="${R}"/><rect x="36" y="29" width="20" height="13" rx="3" fill="${B}"/><path d="M4 28 L0 20 M60 28 L64 20" stroke="${K}" stroke-width="2.4"/>`,
    questions: [
      Q('Che effetto danno gli occhiali 3D?', 'Fanno sembrare le immagini in profondità', 'Ingrandiscono i sottotitoli', 'Rendono il film in bianco e nero'),
      Q('Su cosa si basa la visione in 3D?', 'Ogni occhio vede un\'immagine leggermente diversa', 'Lo schermo è curvo', 'Il film è più veloce'),
    ],
  },
  {
    name: 'Premio', label: 'Premio',
    art: `<path d="M20 8 H44 V20 Q44 34 32 36 Q20 34 20 20 Z" fill="${GOLD}"/><path d="M20 12 H12 Q12 24 22 26 M44 12 H52 Q52 24 42 26" stroke="${GOLD}" stroke-width="3" fill="none"/>
      <rect x="29" y="36" width="6" height="8" fill="${GOLD}"/><rect x="20" y="44" width="24" height="6" rx="1" fill="${GOLD}"/><rect x="16" y="50" width="32" height="8" rx="1" fill="${K}"/>
      <polygon points="${star(32, 21, 6, 2.6)}" fill="${W}"/>`,
    questions: [
      Q('Quale premio si assegna al miglior film della Mostra di Venezia?', 'Leone d\'oro', 'Orso d\'oro', 'Palma d\'oro'),
      Q('Quale premio si assegna al miglior film del Festival di Cannes?', 'Palma d\'oro', 'Leone d\'oro', 'David di Donatello'),
    ],
  },
  {
    name: 'Tappeto rosso', label: 'Tappeto rosso',
    art: `<path d="M24 20 H40 L58 62 H6 Z" fill="${R}"/><path d="M24 20 H40 L42 25 H22 Z" fill="${RED2}"/>
      ${[[6, 26], [52, 26]].map(([x, y]) => `<rect x="${x}" y="${y}" width="5" height="26" fill="${GOLD}"/><circle cx="${x + 2.5}" cy="${y}" r="4" fill="${GOLD}"/>`).join('')}
      <path d="M11 30 Q20 38 23 30 M53 30 Q44 38 41 30" stroke="${RED2}" stroke-width="2.4" fill="none"/>${times(3, (i) => `<polygon points="${star(14 + i * 18, 9, 3.5, 1.5)}" fill="${Y}"/>`)}`,
    questions: [
      Q('Quale festival del cinema è il più antico del mondo?', 'La Mostra di Venezia', 'Il Festival di Sanremo', 'Il Giffoni Film Festival'),
      Q('A cosa serve il tappeto rosso a un festival?', 'Alla sfilata di attori e registi prima della proiezione', 'A coprire i cavi elettrici', 'A segnare le uscite di sicurezza'),
    ],
  },
  {
    name: 'Locandina', label: 'Locandina',
    art: `<rect x="12" y="4" width="40" height="56" rx="1" fill="${D}"/><rect x="15" y="7" width="34" height="34" fill="${B}"/><circle cx="40" cy="16" r="5" fill="${Y}"/>
      <path d="M15 41 L26 26 L34 34 L40 28 L49 41 Z" fill="${K}"/>${text(32, 49, 7, Y, 'IL FILM')}<rect x="18" y="53" width="28" height="1.4" fill="${G}"/><rect x="22" y="56" width="20" height="1.4" fill="${G}"/>`,
    questions: [
      Q('Che cos\'è la locandina di un film?', 'Il manifesto che pubblicizza il film', 'Il contratto degli attori', 'Il biglietto ridotto'),
      Q('Come si chiama il breve video che presenta un film prima dell\'uscita?', 'Trailer', 'Sequel', 'Remake'),
    ],
  },
  {
    name: 'Commedia', label: 'Commedia',
    art: `<path d="M6 12 Q22 6 36 12 Q36 34 21 40 Q6 34 6 12 Z" fill="${Y}"/><path d="M12 20 Q15 17 18 20 M24 20 Q27 17 30 20" stroke="${K}" stroke-width="2.4" fill="none"/><path d="M12 27 Q21 36 30 27 Z" fill="${K}"/>
      <path d="M28 26 Q42 20 58 26 Q58 48 43 54 Q28 48 28 26 Z" fill="${B2}"/><path d="M34 35 Q37 32 40 35 M46 35 Q49 32 52 35" stroke="${K}" stroke-width="2.4" fill="none"/><path d="M36 46 Q43 39 50 46" stroke="${K}" stroke-width="2.6" fill="none"/>`,
    questions: [
      Q('Qual è lo scopo principale di una commedia?', 'Far ridere e divertire', 'Spaventare', 'Raccontare fatti reali'),
      Q('Come si chiama il genere ambientato nel Far West con cowboy e pistoleri?', 'Western', 'Fantasy', 'Noir'),
    ],
  },
  {
    name: 'Fantascienza', label: 'Fantascienza',
    art: `${times(6, (i) => `<circle cx="${6 + (i * 23) % 56}" cy="${6 + (i * 17) % 22}" r="1" fill="${W}"/>`)}<circle cx="48" cy="14" r="8" fill="${ORANGE}"/><ellipse cx="48" cy="14" rx="13" ry="3" fill="none" stroke="${Y}" stroke-width="1.6"/>
      <ellipse cx="28" cy="42" rx="24" ry="7" fill="${G}"/><path d="M16 40 Q28 22 40 40 Z" fill="${SKY}"/><ellipse cx="28" cy="44" rx="24" ry="4" fill="${M}"/>
      ${times(4, (i) => `<circle cx="${12 + i * 10.6}" cy="45" r="1.8" fill="${Y}"/>`)}<path d="M20 50 L14 62 H42 L36 50 Z" fill="${Y}" opacity=".45"/>`,
    questions: [
      Q('Di cosa parlano di solito i film di fantascienza?', 'Di futuro, scienza, spazio e tecnologie immaginarie', 'Di fatti storici documentati', 'Di ricette di cucina'),
      Q('Quale regista ha diretto "2001: Odissea nello spazio"?', 'Stanley Kubrick', 'Federico Fellini', 'Walt Disney'),
    ],
  },
  {
    name: 'Horror', label: 'Horror',
    art: `<circle cx="16" cy="12" r="8" fill="${Y}"/><path d="M4 60 V40 L14 30 L24 40 V60 Z" fill="${D}"/><rect x="11" y="44" width="6" height="7" fill="${Y}"/>
      <path d="M30 46 Q30 24 42 24 Q54 24 54 46 L51 42 L48 46 L45 42 L42 46 L39 42 L36 46 L33 42 Z" fill="${W}"/><circle cx="38" cy="33" r="2.4" fill="${K}"/><circle cx="46" cy="33" r="2.4" fill="${K}"/><ellipse cx="42" cy="39" rx="2.4" ry="3" fill="${K}"/>
      <path d="M2 60 H62" stroke="${K}" stroke-width="3"/>`,
    questions: [
      Q('Qual è lo scopo di un film horror?', 'Spaventare e creare tensione', 'Far ridere', 'Insegnare la storia'),
      Q('Quale regista è chiamato "il maestro del brivido"?', 'Alfred Hitchcock', 'Charlie Chaplin', 'Steven Spielberg'),
    ],
  },
  {
    name: 'Animazione', label: 'Animazione',
    art: `${times(3, (i) => `<rect x="${4 + i * 3}" y="${18 - i * 5}" width="40" height="34" fill="${PAPER}" stroke="${G}" stroke-width="1.2"/>`)}
      <circle cx="30" cy="26" r="7" fill="${ORANGE}"/><circle cx="28" cy="25" r="1.3" fill="${K}"/><circle cx="33" cy="25" r="1.3" fill="${K}"/><path d="M27 29 Q30 31 33 29" stroke="${K}" stroke-width="1.2" fill="none"/>
      <rect x="27" y="33" width="6" height="8" fill="${B}"/><path d="M50 24 Q58 30 50 40 M54 20 Q64 30 54 44" stroke="${M}" stroke-width="1.8" fill="none"/>`,
    questions: [
      Q('Come si chiama la tecnica che anima pupazzi fotografati fotogramma per fotogramma?', 'Stop motion', 'Green screen', 'Piano sequenza'),
      Q('Quale fu, nel 1937, il primo lungometraggio animato di Walt Disney?', 'Biancaneve e i sette nani', 'Il re leone', 'Toy Story'),
    ],
  },
  {
    name: 'Documentario', label: 'Documentario',
    art: `${reel(16, 16, 10)}<rect x="4" y="26" width="30" height="20" rx="3" fill="${D}"/><path d="M34 31 L42 27 V45 L34 41 Z" fill="${M}"/>
      <path d="M44 34 Q50 14 58 20 Q60 30 50 38 Z" fill="${LEAF}"/><rect x="50" y="34" width="3" height="24" fill="${BROWN}"/><path d="M2 58 H62" stroke="${LEAF}" stroke-width="3"/>`,
    questions: [
      Q('Che cosa racconta un documentario?', 'Fatti, luoghi e persone reali', 'Storie inventate di fantasia', 'Solo cartoni animati'),
      Q('Come si chiama un film di breve durata?', 'Cortometraggio', 'Lungometraggio', 'Miniserie'),
    ],
  },
  {
    name: 'Cinematografo', label: 'Cinematografo',
    art: `<rect x="10" y="22" width="34" height="26" rx="2" fill="${BROWN}"/><rect x="14" y="26" width="26" height="18" fill="#a06a35"/><circle cx="44" cy="35" r="5" fill="${GOLD}"/><circle cx="44" cy="35" r="2.6" fill="${K}"/>
      <path d="M10 30 H4 Q2 30 2 32" stroke="${K}" stroke-width="2" fill="none"/><circle cx="2" cy="34" r="2" fill="${K}"/>
      <path d="M20 48 L12 62 M27 48 V62 M34 48 L42 62" stroke="${BROWN}" stroke-width="2.6"/>${text(27, 15, 9, D, '1895')}`,
    questions: [
      Q('Chi presentò il cinematografo al pubblico nel 1895?', 'I fratelli Lumière', 'I fratelli Wright', 'Thomas Edison e Marconi'),
      Q('Come si chiama il cinema dei primi decenni, senza dialoghi parlati?', 'Cinema muto', 'Cinema sonoro', 'Cinema digitale'),
    ],
  },
  {
    name: 'Bobina', label: 'Bobina',
    art: `${reel(28, 30, 24, M)}<path d="M50 40 Q56 50 62 50" stroke="${D}" stroke-width="7" fill="none"/>`,
    questions: [
      Q('Su cosa veniva avvolta la pellicola di un film?', 'Sulla bobina', 'Su un CD', 'Su una chiavetta'),
      Q('Con cosa sono state sostituite quasi ovunque le pellicole nei cinema?', 'Con la proiezione digitale', 'Con le diapositive', 'Con le videocassette'),
    ],
  },
  {
    name: 'Inquadratura', label: 'Inquadratura',
    art: `<path d="M4 16 V4 H16 M48 4 H60 V16 M60 48 V60 H48 M16 60 H4 V48" stroke="${K}" stroke-width="3" fill="none"/>
      <circle cx="32" cy="26" r="10" fill="${ORANGE}"/><path d="M14 60 Q14 40 32 40 Q50 40 50 60 Z" fill="${B}"/>`,
    questions: [
      Q('Come si chiama l\'inquadratura che mostra il volto e le spalle di un personaggio?', 'Primo piano', 'Campo lungo', 'Totale'),
      Q('Quale inquadratura riprende una persona dalle ginocchia in su?', 'Piano americano', 'Dettaglio', 'Campo lunghissimo'),
    ],
  },
  {
    name: 'Doppiaggio', label: 'Doppiaggio',
    art: `<rect x="2" y="6" width="38" height="24" rx="2" fill="${K}"/><rect x="5" y="9" width="32" height="18" fill="${SKY}"/><rect x="10" y="22" width="22" height="3" fill="${K}" opacity=".6"/>
      <rect x="46" y="18" width="12" height="20" rx="6" fill="${G}"/>${times(4, (i) => `<rect x="46" y="${22 + i * 4}" width="12" height="1.2" fill="${M}"/>`)}<path d="M42 32 Q42 44 52 44 Q62 44 62 32" stroke="${M}" stroke-width="2" fill="none"/><rect x="51" y="44" width="2" height="12" fill="${M}"/>
      <rect x="44" y="56" width="16" height="3" rx="1.5" fill="${M}"/><path d="M8 40 Q14 36 20 40 Q26 44 32 40" stroke="${B}" stroke-width="2.4" fill="none"/><path d="M8 48 Q14 44 20 48 Q26 52 32 48" stroke="${B}" stroke-width="2.4" fill="none"/>`,
    questions: [
      Q('Che cos\'è il doppiaggio?', 'Sostituire le voci originali con voci in un\'altra lingua', 'Girare due volte la stessa scena', 'Proiettare due film insieme'),
      Q('Chi presta la voce a un attore straniero nella versione italiana?', 'Il doppiatore', 'Il suggeritore', 'Lo stuntman'),
    ],
  },
  {
    name: 'Stuntman', label: 'Stuntman',
    art: `<path d="M2 50 H24 L26 62 H2 Z" fill="${M}"/><path d="M40 62 V56 H62 V62 Z" fill="${M}"/>${times(4, (i) => `<path d="M${28 + i * 3} 50 Q${30 + i * 3} 44 ${28 + i * 3} 38" stroke="${ORANGE}" stroke-width="2" fill="none"/>`)}
      <circle cx="36" cy="14" r="5" fill="${R}"/><path d="M36 19 L32 30 M33 22 L24 18 M34 22 L44 18 M32 30 L24 36 M32 30 L42 34" stroke="${K}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M8 44 Q18 36 24 38" stroke="${G}" stroke-width="1.4" stroke-dasharray="2 2" fill="none"/>`,
    questions: [
      Q('Chi sostituisce un attore nelle scene pericolose?', 'Lo stuntman (controfigura)', 'La comparsa', 'Il doppiatore'),
      Q('Come si chiamano le persone che fanno da sfondo in una scena, senza battute?', 'Comparse', 'Protagonisti', 'Registi'),
    ],
  },
  {
    name: 'Trucco', label: 'Trucco',
    art: `<rect x="6" y="6" width="34" height="40" rx="4" fill="${M}"/><rect x="9" y="9" width="28" height="34" rx="2" fill="${SKY}"/>${times(4, (i) => `<circle cx="${8 + i * 10}" cy="4" r="2.6" fill="${Y}"/>`)}
      <path d="M44 58 L54 20" stroke="${BROWN}" stroke-width="3.6" stroke-linecap="round"/><path d="M52 14 Q56 10 58 16 L55 24 L51 22 Z" fill="${D}"/>
      <rect x="10" y="50" width="12" height="10" rx="2" fill="${R}"/><rect x="25" y="52" width="14" height="8" rx="2" fill="${PAPER}" stroke="${G}" stroke-width="1"/><circle cx="32" cy="56" r="2.4" fill="${ORANGE}"/>`,
    questions: [
      Q('Chi si occupa del trucco degli attori?', 'Il truccatore', 'Il costumista', 'Il fonico'),
      Q('Chi disegna e prepara gli abiti dei personaggi?', 'Il costumista', 'Lo scenografo', 'Il montatore'),
    ],
  },
  {
    name: 'Scenografia', label: 'Scenografia',
    art: `<path d="M6 60 V24 L18 14 L30 24 V60 Z" fill="${ORANGE}"/><rect x="14" y="40" width="8" height="20" fill="${BROWN}"/><rect x="11" y="28" width="6" height="6" fill="${SKY}"/><rect x="20" y="28" width="6" height="6" fill="${SKY}"/>
      <path d="M30 24 L36 28 V60 L30 60 Z" fill="${M}"/><path d="M36 28 L46 36 M36 40 L46 36" stroke="${BROWN}" stroke-width="2"/><rect x="45" y="34" width="3" height="26" fill="${BROWN}"/>
      <path d="M50 60 V36 Q56 30 62 36 V60 Z" fill="${LEAF}"/><path d="M2 60 H62" stroke="${K}" stroke-width="3"/>`,
    questions: [
      Q('Che cos\'è la scenografia?', 'L\'insieme degli ambienti costruiti o scelti per girare', 'La lista delle scene tagliate', 'La musica dei titoli'),
      Q('Come si chiamano i famosi studi cinematografici di Roma?', 'Cinecittà', 'Hollywood', 'Bollywood'),
    ],
  },
  {
    name: 'Stella', label: 'Stella del cinema',
    art: `<rect x="2" y="38" width="60" height="24" fill="${M}"/><polygon points="${star(32, 32, 24, 10)}" fill="${GOLD}"/><polygon points="${star(32, 32, 17, 7)}" fill="${Y}"/>
      ${times(2, (i) => `<polygon points="${star(10 + i * 44, 12, 4, 1.7)}" fill="${Y}"/>`)}`,
    questions: [
      Q('Cosa significa dire che un attore è una "stella" (star)?', 'Che è molto famoso', 'Che lavora solo di notte', 'Che fa film di fantascienza'),
      Q('Quale quartiere di Los Angeles è il simbolo del cinema americano?', 'Hollywood', 'Manhattan', 'Brooklyn'),
    ],
  },
  {
    name: 'Streaming', label: 'Streaming',
    art: `<rect x="4" y="8" width="56" height="36" rx="3" fill="${K}"/><rect x="7" y="11" width="50" height="30" fill="${D}"/><circle cx="32" cy="26" r="9" fill="${R}"/><path d="M29 21 L37 26 L29 31 Z" fill="${W}"/>
      <rect x="10" y="37" width="44" height="2" fill="${M}"/><rect x="10" y="37" width="18" height="2" fill="${R}"/><rect x="24" y="44" width="16" height="6" fill="${M}"/><rect x="16" y="50" width="32" height="4" rx="2" fill="${M}"/>`,
    questions: [
      Q('Che cosa vuol dire guardare un film in streaming?', 'Vederlo via Internet senza scaricarlo tutto prima', 'Vederlo all\'aperto', 'Vederlo senza audio'),
      Q('Come si chiama una storia divisa in episodi e stagioni?', 'Serie TV', 'Lungometraggio', 'Cortometraggio'),
    ],
  },
  {
    name: 'Titoli di coda', label: 'Titoli di coda',
    art: `<rect x="4" y="4" width="56" height="56" rx="2" fill="${K}"/>${text(32, 16, 6, Y, 'FINE')}
      ${times(6, (i) => `<rect x="${14 + (i % 2) * 4}" y="${24 + i * 5.6}" width="${(i % 2) ? 28 : 36}" height="2" rx="1" fill="${W}" opacity="${1 - i * 0.12}"/>`)}<path d="M54 50 V26 M50 30 L54 24 L58 30" stroke="${G}" stroke-width="1.6" fill="none"/>`,
    questions: [
      Q('Cosa sono i titoli di coda?', 'L\'elenco di tutte le persone che hanno lavorato al film', 'Le ultime battute degli attori', 'Gli errori di ripresa'),
      Q('Chi trova i soldi e organizza la realizzazione di un film?', 'Il produttore', 'Il regista', 'Il proiezionista'),
    ],
  },
];

export default {
  id: 'cinema',
  name: 'Cinema',
  emoji: '🎬',
  description: 'Oggetti, mestieri e linguaggio del cinema, con domande di cultura cinematografica',
  images: 'assets/themes/cinema',
  items,
};
