// Tema "Sport": attrezzi, discipline e regole dello sport. Disegni originali in SVG,
// senza loghi di squadre, simboli registrati o atleti reali.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C, times, text, star } from '../draw.js?v=25';

const { K, D, M, G, L, W, Y, R, B, B2, SEA, SKY, LEAF, DLEAF, BROWN, ORANGE, PAPER, SNOW } = C;
const GOLD = '#e0b040';
const SILVER = '#c0c6d0';
const BRONZE = '#c07a3a';
const Q = (q, ...options) => ({ q, options, answer: 0 });
const hexes = (cx, cy, r) => `<polygon points="${times(5, (i) => `${(cx + r * Math.cos((i * 72 - 90) * Math.PI / 180)).toFixed(2)},${(cy + r * Math.sin((i * 72 - 90) * Math.PI / 180)).toFixed(2)} `)}" fill="${K}"/>`;

const items = [
  {
    name: 'Pallone da calcio', label: 'Pallone da calcio',
    art: `<circle cx="32" cy="32" r="26" fill="${W}" stroke="${K}" stroke-width="2"/>${hexes(32, 32, 9)}
      ${times(5, (i) => { const a = (i * 72 - 90) * Math.PI / 180; return `<path d="M${32 + 9 * Math.cos(a)} ${32 + 9 * Math.sin(a)} L${32 + 17 * Math.cos(a)} ${32 + 17 * Math.sin(a)}" stroke="${K}" stroke-width="2"/>${hexes(32 + 23 * Math.cos(a + 0.63), 32 + 23 * Math.sin(a + 0.63), 5)}`; })}`,
    questions: [
      Q('Quanti giocatori per squadra sono in campo in una partita di calcio?', '11', '9', '7'),
      Q('Quanto dura una partita di calcio, senza recupero?', '90 minuti, in due tempi da 45', '60 minuti, in quattro tempi da 15', '120 minuti, in due tempi da 60'),
    ],
  },
  {
    name: 'Porta da calcio', label: 'Porta',
    art: `<rect x="4" y="14" width="56" height="4" fill="${W}" stroke="${M}" stroke-width="1"/><rect x="4" y="14" width="4" height="40" fill="${W}" stroke="${M}" stroke-width="1"/><rect x="56" y="14" width="4" height="40" fill="${W}" stroke="${M}" stroke-width="1"/>
      ${times(9, (i) => `<path d="M${10 + i * 5.5} 18 V54" stroke="${G}" stroke-width=".8"/>`)}${times(6, (i) => `<path d="M8 ${23 + i * 6} H56" stroke="${G}" stroke-width=".8"/>`)}<rect x="0" y="54" width="64" height="6" fill="${LEAF}"/><circle cx="40" cy="48" r="5" fill="${W}" stroke="${K}" stroke-width="1.4"/>`,
    questions: [
      Q('Chi è l\'unico giocatore che può prendere la palla con le mani nella propria area?', 'Il portiere', 'Il capitano', 'L\'attaccante'),
      Q('Da quanti metri dalla porta si tira un calcio di rigore?', '11 metri', '5 metri', '25 metri'),
    ],
  },
  {
    name: 'Fischietto', label: 'Fischietto',
    art: `<path d="M8 26 H40 V22 H52 V30 L44 34 A14 14 0 1 1 18 40 Z" fill="${SILVER}"/><circle cx="24" cy="40" r="9" fill="${M}"/><rect x="30" y="26" width="6" height="4" fill="${K}"/>
      <path d="M8 26 Q2 18 8 10 Q16 4 22 12" stroke="${R}" stroke-width="2.4" fill="none"/><path d="M54 14 L60 8 M56 22 L63 20" stroke="${M}" stroke-width="2" stroke-linecap="round"/>`,
    questions: [
      Q('Chi dirige la partita e usa il fischietto?', 'L\'arbitro', 'L\'allenatore', 'Il portiere'),
      Q('Nel calcio, chi segnala il fuorigioco con la bandierina?', 'L\'assistente dell\'arbitro (guardalinee)', 'Il raccattapalle', 'Il capitano'),
    ],
  },
  {
    name: 'Cartellini', label: 'Cartellini',
    art: `<rect x="10" y="10" width="24" height="34" rx="3" fill="${Y}" transform="rotate(-12 22 27)"/><rect x="28" y="18" width="24" height="34" rx="3" fill="${R}" transform="rotate(10 40 35)"/>`,
    questions: [
      Q('Che cosa significa il cartellino rosso?', 'Il giocatore è espulso', 'Il giocatore ha segnato', 'La partita è finita'),
      Q('Che cosa succede a chi riceve due cartellini gialli nella stessa partita?', 'Viene espulso', 'Deve battere un rigore', 'Diventa capitano'),
    ],
  },
  {
    name: 'Maglia', label: 'Maglia',
    art: `<path d="M22 6 L4 16 L10 30 L16 27 V58 H48 V27 L54 30 L60 16 L42 6 Q32 14 22 6 Z" fill="${B}"/><path d="M22 6 Q32 14 42 6" stroke="${W}" stroke-width="2.4" fill="none"/>
      ${text(32, 46, 18, W, '10')}<rect x="4" y="15" width="4" height="4" fill="${W}" transform="rotate(-28 6 17)"/>`,
    questions: [
      Q('Che cosa indossa al braccio il capitano di una squadra?', 'La fascia da capitano', 'Un cronometro', 'Un fischietto'),
      Q('Di che colore è la maglia della nazionale italiana di calcio?', 'Azzurra', 'Verde', 'Rossa'),
    ],
  },
  {
    name: 'Pallone da basket', label: 'Pallone da basket',
    art: `<circle cx="32" cy="32" r="26" fill="${ORANGE}"/><path d="M6 32 H58 M32 6 V58" stroke="${K}" stroke-width="2"/>
      <path d="M14 13 Q24 32 14 51 M50 13 Q40 32 50 51" stroke="${K}" stroke-width="2" fill="none"/>`,
    questions: [
      Q('Quanti giocatori per squadra sono in campo nella pallacanestro?', '5', '6', '11'),
      Q('Quanti punti vale un canestro tirato da oltre la linea dei 6,75 metri?', '3', '2', '1'),
    ],
  },
  {
    name: 'Canestro', label: 'Canestro',
    art: `<rect x="10" y="4" width="44" height="30" rx="2" fill="${W}" stroke="${M}" stroke-width="2"/><rect x="24" y="16" width="16" height="12" fill="none" stroke="${R}" stroke-width="2"/>
      <ellipse cx="32" cy="34" rx="12" ry="3" fill="none" stroke="${ORANGE}" stroke-width="3"/>${times(5, (i) => `<path d="M${21 + i * 5.5} 35 L${25 + i * 3.5} 52" stroke="${G}" stroke-width="1.2"/>`)}<path d="M23 44 H41 M25 50 H39" stroke="${G}" stroke-width="1"/>`,
    questions: [
      Q('A che altezza da terra si trova il canestro?', '3,05 metri', '1,50 metri', '5 metri'),
      Q('Chi ha inventato la pallacanestro, nel 1891?', 'James Naismith', 'Pierre de Coubertin', 'Leonardo da Vinci'),
    ],
  },
  {
    name: 'Pallone da pallavolo', label: 'Pallavolo',
    art: `<circle cx="32" cy="32" r="26" fill="${W}" stroke="${M}" stroke-width="2"/><path d="M32 6 Q20 26 32 32 Q46 30 52 14 M32 32 Q30 48 14 54 M32 32 Q46 40 58 36" stroke="${B}" stroke-width="5" fill="none"/>
      <path d="M32 6 Q20 26 32 32 Q46 30 52 14 M32 32 Q30 48 14 54 M32 32 Q46 40 58 36" stroke="${Y}" stroke-width="1.6" fill="none"/>`,
    questions: [
      Q('Quanti giocatori per squadra sono in campo nella pallavolo?', '6', '5', '11'),
      Q('Quanti tocchi al massimo ha una squadra di pallavolo prima di rimandare la palla?', '3', '1', '5'),
    ],
  },
  {
    name: 'Racchetta da tennis', label: 'Tennis',
    art: `<g transform="rotate(-35 32 32)"><ellipse cx="32" cy="22" rx="14" ry="18" fill="none" stroke="${R}" stroke-width="3.6"/>
      ${times(6, (i) => `<path d="M${22 + i * 4} 6 V38" stroke="${L}" stroke-width=".9"/>`)}${times(7, (i) => `<path d="M18 ${10 + i * 4.4} H46" stroke="${L}" stroke-width=".9"/>`)}
      <rect x="29.5" y="40" width="5" height="22" rx="2" fill="${K}"/></g><circle cx="52" cy="50" r="7" fill="#c8e04a"/><path d="M46 47 Q52 52 58 47" stroke="${W}" stroke-width="1.4" fill="none"/>`,
    questions: [
      Q('Nel tennis, quale punteggio viene dopo 15 e 30?', '40', '45', '50'),
      Q('Quale famoso torneo di tennis si gioca sull\'erba?', 'Wimbledon', 'Roland Garros', 'Giro d\'Italia'),
    ],
  },
  {
    name: 'Ping pong', label: 'Ping pong',
    art: `<circle cx="24" cy="24" r="17" fill="${R}"/><rect x="21" y="38" width="6" height="20" rx="2.5" fill="${BROWN}" transform="rotate(20 24 40)"/>
      <rect x="45" y="44" width="6" height="18" rx="2.5" fill="${BROWN}" transform="rotate(-20 48 46)"/><circle cx="46" cy="34" r="15" fill="${D}"/><circle cx="34" cy="10" r="5" fill="${W}" stroke="${G}" stroke-width="1"/>`,
    questions: [
      Q('Qual è l\'altro nome del ping pong?', 'Tennistavolo', 'Minitennis', 'Badminton'),
      Q('A quanti punti si vince un set nel tennistavolo (con 2 punti di scarto)?', '11', '21', '6'),
    ],
  },
  {
    name: 'Pallone da rugby', label: 'Rugby',
    art: `<ellipse cx="32" cy="32" rx="28" ry="17" fill="${BROWN}" transform="rotate(-25 32 32)"/><path d="M20 30 L44 19" stroke="${W}" stroke-width="2" transform="translate(0 6)"/>
      ${times(4, (i) => `<path d="M${25 + i * 5} ${31 - i * 2.2} l2 4" stroke="${W}" stroke-width="1.8"/>`)}`,
    questions: [
      Q('Nel rugby, in che direzione si può passare la palla con le mani?', 'Solo all\'indietro', 'Solo in avanti', 'In qualsiasi direzione'),
      Q('Come si chiama il punto segnato portando la palla oltre la linea di fondo avversaria?', 'Meta', 'Gol', 'Canestro'),
    ],
  },
  {
    name: 'Mazza da baseball', label: 'Baseball',
    art: `<path d="M10 58 L14 54 L50 10 Q56 4 60 8 Q62 14 54 18 L18 58 Z" fill="#c98a4a"/><rect x="6" y="54" width="10" height="4" rx="2" fill="${K}" transform="rotate(-45 11 56)"/>
      <circle cx="18" cy="20" r="11" fill="${W}" stroke="${G}" stroke-width="1"/><path d="M10 14 Q16 20 10 27 M26 14 Q20 20 26 27" stroke="${R}" stroke-width="1.4" fill="none" stroke-dasharray="2 1.5"/>`,
    questions: [
      Q('Come si chiama il colpo che manda la palla fuori dal campo e vale un punto sicuro?', 'Fuoricampo', 'Rigore', 'Ace'),
      Q('Come si chiama il giocatore che lancia la palla al battitore?', 'Lanciatore', 'Portiere', 'Libero'),
    ],
  },
  {
    name: 'Bicicletta', label: 'Bicicletta',
    art: `<circle cx="14" cy="42" r="11" fill="none" stroke="${K}" stroke-width="3"/><circle cx="50" cy="42" r="11" fill="none" stroke="${K}" stroke-width="3"/>
      <path d="M14 42 L24 24 H44 L50 42 M24 24 L32 42 L44 24 M32 42 H14" stroke="${R}" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M22 20 H30 M44 24 L42 16 H48" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="32" cy="42" r="3" fill="${M}"/>`,
    questions: [
      Q('Di che colore è la maglia del primo in classifica al Giro d\'Italia?', 'Rosa', 'Gialla', 'Verde'),
      Q('Di che colore è la maglia del primo in classifica al Tour de France?', 'Gialla', 'Rosa', 'Azzurra'),
    ],
  },
  {
    name: 'Casco', label: 'Casco',
    art: `<path d="M6 44 Q6 12 34 12 Q58 12 58 38 L50 44 Z" fill="${B}"/>${times(4, (i) => `<path d="M${16 + i * 9} 16 Q${20 + i * 9} 28 ${18 + i * 9} 40" stroke="${D}" stroke-width="2.6" fill="none"/>`)}
      <rect x="4" y="42" width="48" height="5" rx="2.5" fill="${K}"/><path d="M12 47 Q20 58 30 52" stroke="${K}" stroke-width="2" fill="none"/>`,
    questions: [
      Q('A che cosa serve il casco in molti sport?', 'A proteggere la testa in caso di caduta o urto', 'A correre più veloci', 'A sentire meglio l\'allenatore'),
      Q('In quale di questi sport il casco si usa sempre in gara?', 'Ciclismo su strada', 'Nuoto', 'Tennis'),
    ],
  },
  {
    name: 'Scarpe da corsa', label: 'Scarpe da corsa',
    art: `<path d="M4 46 Q4 34 10 30 L22 22 Q30 30 38 30 L58 38 Q62 44 58 50 H6 Z" fill="${ORANGE}"/><path d="M4 50 H60 V54 Q60 56 56 56 H8 Q4 56 4 52 Z" fill="${W}" stroke="${G}" stroke-width="1"/>
      ${times(3, (i) => `<path d="M${22 + i * 4} ${26 + i * 2} l5 -3" stroke="${W}" stroke-width="1.8"/>`)}<path d="M30 40 Q42 36 54 44" stroke="${W}" stroke-width="2.4" fill="none"/>`,
    questions: [
      Q('Quanto è lunga una maratona?', '42,195 km', '10 km', '100 km'),
      Q('A cosa serve il riscaldamento prima di fare sport?', 'A preparare muscoli e articolazioni allo sforzo', 'A sudare meno', 'A stancarsi prima'),
    ],
  },
  {
    name: 'Cronometro', label: 'Cronometro',
    art: `<rect x="28" y="2" width="8" height="6" rx="1" fill="${M}"/><rect x="44" y="9" width="6" height="5" rx="1" fill="${M}" transform="rotate(40 47 11)"/>
      <circle cx="32" cy="36" r="24" fill="${SILVER}"/><circle cx="32" cy="36" r="19" fill="${W}"/>${times(12, (i) => `<rect x="31.2" y="18" width="1.6" height="${i % 3 ? 2.5 : 4.5}" fill="${K}" transform="rotate(${i * 30} 32 36)"/>`)}
      <path d="M32 36 L42 26" stroke="${R}" stroke-width="2.2" stroke-linecap="round"/><circle cx="32" cy="36" r="2.4" fill="${K}"/>`,
    questions: [
      Q('In quanto tempo circa i migliori velocisti corrono i 100 metri?', 'In meno di 10 secondi', 'In circa 30 secondi', 'In circa un minuto'),
      Q('In quante parti si divide un secondo quando si misurano i centesimi?', '100', '10', '60'),
    ],
  },
  {
    name: 'Medaglia', label: 'Medaglia',
    art: `<path d="M18 2 H30 L36 26 H28 Z" fill="${B}"/><path d="M46 2 H34 L28 26 H36 Z" fill="${R}"/><circle cx="32" cy="40" r="18" fill="${GOLD}"/><circle cx="32" cy="40" r="13" fill="none" stroke="#c89a2c" stroke-width="2"/>${text(32, 47, 18, '#8a6a1a', '1')}`,
    questions: [
      Q('Che medaglia riceve il terzo classificato?', 'Bronzo', 'Argento', 'Oro'),
      Q('Ogni quanti anni si svolgono le Olimpiadi estive?', '4', '2', '10'),
    ],
  },
  {
    name: 'Coppa', label: 'Coppa',
    art: `<path d="M16 6 H48 V18 Q48 38 32 40 Q16 38 16 18 Z" fill="${GOLD}"/><path d="M16 10 H6 Q6 26 18 28 M48 10 H58 Q58 26 46 28" stroke="${GOLD}" stroke-width="3.4" fill="none"/>
      <rect x="28" y="40" width="8" height="8" fill="${GOLD}"/><rect x="18" y="48" width="28" height="10" rx="1" fill="${BROWN}"/><rect x="24" y="51" width="16" height="4" fill="${GOLD}"/>`,
    questions: [
      Q('Ogni quanti anni si giocano i Mondiali di calcio?', '4', '2', '5'),
      Q('Quante volte l\'Italia ha vinto i Mondiali di calcio maschili?', '4', '1', '7'),
    ],
  },
  {
    name: 'Podio', label: 'Podio',
    art: `<rect x="22" y="22" width="20" height="38" fill="${GOLD}"/><rect x="2" y="34" width="20" height="26" fill="${SILVER}"/><rect x="42" y="42" width="20" height="18" fill="${BRONZE}"/>
      ${text(32, 38, 14, W, '1')}${text(12, 50, 12, W, '2')}${text(52, 56, 11, W, '3')}<polygon points="${star(32, 11, 8, 3.5)}" fill="${Y}"/>`,
    questions: [
      Q('Chi sale sul gradino più alto del podio?', 'Il primo classificato', 'L\'arbitro', 'L\'ultimo arrivato'),
      Q('Che cosa vuol dire "fair play"?', 'Comportarsi in modo leale e rispettoso', 'Giocare solo in casa', 'Vincere a ogni costo'),
    ],
  },
  {
    name: 'Fiaccola', label: 'Fiaccola',
    art: `<path d="M32 4 Q44 16 40 26 Q38 32 32 32 Q24 32 24 24 Q24 16 32 4 Z" fill="${ORANGE}"/><path d="M32 14 Q38 22 36 27 Q34 30 32 30 Q28 30 28 25 Q28 20 32 14 Z" fill="${Y}"/>
      <path d="M20 32 H44 L38 40 H26 Z" fill="${GOLD}"/><path d="M27 40 H37 L34 62 H30 Z" fill="${SILVER}"/>`,
    questions: [
      Q('Dove viene accesa la fiamma olimpica prima di ogni Olimpiade?', 'A Olimpia, in Grecia', 'A Roma', 'A Parigi'),
      Q('Quali città italiane hanno ospitato le Olimpiadi invernali del 2026?', 'Milano e Cortina d\'Ampezzo', 'Napoli e Bari', 'Firenze e Pisa'),
    ],
  },
  {
    name: 'Nuoto', label: 'Nuoto',
    art: `<rect x="2" y="30" width="60" height="32" fill="${SEA}"/>${times(3, (i) => `<path d="M2 ${38 + i * 9} H62" stroke="${i % 2 ? R : W}" stroke-width="2" stroke-dasharray="4 3"/>`)}
      <path d="M8 18 Q20 10 32 18" stroke="${K}" stroke-width="2.4" fill="none"/><circle cx="16" cy="20" r="7" fill="${SKY}" stroke="${K}" stroke-width="2.4"/><circle cx="34" cy="20" r="7" fill="${SKY}" stroke="${K}" stroke-width="2.4"/><path d="M23 20 H27" stroke="${K}" stroke-width="2.4"/><path d="M9 20 H4 M41 20 H46" stroke="${K}" stroke-width="2"/>`,
    questions: [
      Q('Quale di questi NON è uno stile del nuoto?', 'Galoppo', 'Rana', 'Dorso'),
      Q('Quanto è lunga una vasca olimpionica?', '50 metri', '25 metri', '100 metri'),
    ],
  },
  {
    name: 'Sci', label: 'Sci',
    art: `<path d="M4 50 L60 30 Q64 28 62 26" stroke="${R}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M4 58 L60 38 Q64 36 62 34" stroke="${R}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M18 8 L28 50 M34 6 L40 46" stroke="${M}" stroke-width="2.4"/><circle cx="27" cy="46" r="3.2" fill="none" stroke="${K}" stroke-width="1.6"/><circle cx="39" cy="42" r="3.2" fill="none" stroke="${K}" stroke-width="1.6"/><rect x="16" y="4" width="4" height="8" rx="2" fill="${K}"/><rect x="32" y="2" width="4" height="8" rx="2" fill="${K}"/>`,
    questions: [
      Q('Lo slalom è una gara di quale sport?', 'Sci alpino', 'Nuoto', 'Ciclismo'),
      Q('Quali sport unisce il biathlon?', 'Sci di fondo e tiro a segno', 'Nuoto e corsa', 'Sci e pattinaggio'),
    ],
  },
  {
    name: 'Pattini da ghiaccio', label: 'Pattini da ghiaccio',
    art: `<path d="M14 6 H30 V30 Q30 36 40 38 L52 40 Q56 42 56 48 H10 V12 Z" fill="${W}" stroke="${G}" stroke-width="1.6"/>${times(4, (i) => `<path d="M14 ${12 + i * 5} H30" stroke="${R}" stroke-width="1.6"/>`)}
      <rect x="14" y="48" width="4" height="6" fill="${M}"/><rect x="46" y="48" width="4" height="6" fill="${M}"/><path d="M6 54 H58 Q62 54 60 58" stroke="${SILVER}" stroke-width="3" fill="none"/>`,
    questions: [
      Q('Nell\'hockey su ghiaccio, che cosa si colpisce con il bastone?', 'Un disco', 'Un pallone', 'Una pallina da tennis'),
      Q('Con che cosa si gioca a curling?', 'Con pietre di granito fatte scivolare sul ghiaccio', 'Con racchette e volano', 'Con mazze e palline'),
    ],
  },
  {
    name: 'Snowboard', label: 'Snowboard',
    art: `<rect x="6" y="24" width="52" height="16" rx="8" fill="${B2}" transform="rotate(-20 32 32)"/><rect x="6" y="24" width="52" height="16" rx="8" fill="none" stroke="${D}" stroke-width="1.6" transform="rotate(-20 32 32)"/>
      <rect x="18" y="31" width="9" height="6" rx="1.5" fill="${K}" transform="rotate(-20 32 32)"/><rect x="37" y="31" width="9" height="6" rx="1.5" fill="${K}" transform="rotate(-20 32 32)"/><path d="M8 56 Q20 50 34 56 T62 54" stroke="${SNOW}" stroke-width="4" fill="none"/>`,
    questions: [
      Q('Qual è la differenza principale tra snowboard e sci?', 'Nello snowboard si usa una sola tavola con i due piedi', 'Lo snowboard si fa sull\'acqua', 'Nello snowboard si usano i bastoncini'),
      Q('Che cos\'è l\'halfpipe?', 'Una pista a forma di mezzo tubo per fare salti', 'Un tipo di neve', 'Una gara di velocità in discesa'),
    ],
  },
  {
    name: 'Guantoni da boxe', label: 'Guantoni da boxe',
    art: `<path d="M4 20 Q4 6 17 6 Q30 6 30 20 V36 Q30 44 22 44 H10 Q4 44 4 36 Z" fill="${R}"/><path d="M6 26 Q12 30 16 24" stroke="#a8262a" stroke-width="2.4" fill="none"/><rect x="6" y="44" width="22" height="12" rx="2" fill="${W}"/><rect x="6" y="48" width="22" height="2" fill="${R}"/><path d="M34 20 Q34 6 47 6 Q60 6 60 20 V36 Q60 44 52 44 H40 Q34 44 34 36 Z" fill="${R}"/><path d="M36 26 Q42 30 46 24" stroke="#a8262a" stroke-width="2.4" fill="none"/><rect x="36" y="44" width="22" height="12" rx="2" fill="${W}"/><rect x="36" y="48" width="22" height="2" fill="${R}"/>`,
    questions: [
      Q('Come si chiamano le parti in cui è diviso un incontro di pugilato?', 'Riprese (round)', 'Tempi', 'Set'),
      Q('Che forma ha il ring del pugilato?', 'Quadrata', 'Rotonda', 'Triangolare'),
    ],
  },
  {
    name: 'Judo', label: 'Judo',
    art: `<path d="M18 4 L32 18 L46 4 L58 12 L54 26 L46 24 V60 H18 V24 L10 26 L6 12 Z" fill="${W}" stroke="${G}" stroke-width="1.6"/><path d="M18 4 L32 30 L46 4" stroke="${G}" stroke-width="3" fill="none"/>
      <rect x="16" y="36" width="32" height="6" fill="${K}"/><path d="M30 42 L24 56 M34 42 L40 56" stroke="${K}" stroke-width="4"/>`,
    questions: [
      Q('In quale Paese è nato il judo?', 'Giappone', 'Brasile', 'Italia'),
      Q('Nel judo, che cosa indica il colore della cintura?', 'Il grado di esperienza', 'La squadra', 'Il peso dell\'atleta'),
    ],
  },
  {
    name: 'Bilanciere', label: 'Bilanciere',
    art: `<rect x="2" y="30" width="60" height="4" rx="2" fill="${M}"/>${[[6, 20], [12, 14], [46, 14], [52, 20]].map(([x, h], i) => `<rect x="${x}" y="${32 - h}" width="6" height="${h * 2}" rx="1.5" fill="${i === 1 || i === 2 ? R : D}"/>`).join('')}
      <rect x="18" y="28" width="3" height="8" fill="${K}"/><rect x="43" y="28" width="3" height="8" fill="${K}"/>`,
    questions: [
      Q('Quale qualità allenano soprattutto gli esercizi con i pesi?', 'La forza', 'La flessibilità', 'La vista'),
      Q('Che cosa è importante quando si solleva un peso?', 'Usare la tecnica corretta e tenere la schiena dritta', 'Farlo il più velocemente possibile', 'Trattenere sempre il respiro'),
    ],
  },
  {
    name: 'Tiro con l\'arco', label: 'Tiro con l\'arco',
    art: `<circle cx="38" cy="32" r="24" fill="${W}" stroke="${G}" stroke-width="1"/><circle cx="38" cy="32" r="19" fill="${K}"/><circle cx="38" cy="32" r="14.5" fill="${B}"/><circle cx="38" cy="32" r="10" fill="${R}"/><circle cx="38" cy="32" r="5.5" fill="${Y}"/>
      <path d="M4 40 L38 32" stroke="${BROWN}" stroke-width="2.4"/><path d="M4 40 l-2 -5 M4 40 l-1 5" stroke="${R}" stroke-width="2"/>`,
    questions: [
      Q('Quanti punti vale il centro giallo del bersaglio nel tiro con l\'arco?', '10', '1', '100'),
      Q('Con che cosa si lancia la freccia?', 'Con la corda dell\'arco tesa', 'Con una molla', 'Con l\'aria compressa'),
    ],
  },
  {
    name: 'Scherma', label: 'Scherma',
    art: `<path d="M6 58 L52 8 M58 58 L12 8" stroke="${SILVER}" stroke-width="2.4"/><ellipse cx="14" cy="50" rx="7" ry="3.5" fill="${M}" transform="rotate(-48 14 50)"/><ellipse cx="50" cy="50" rx="7" ry="3.5" fill="${M}" transform="rotate(48 50 50)"/>
      <path d="M6 58 L12 52 M58 58 L52 52" stroke="${K}" stroke-width="4"/><path d="M22 14 Q22 4 32 4 Q42 4 42 14 V24 Q42 32 32 32 Q22 32 22 24 Z" fill="${D}"/>${times(4, (i) => `<path d="M24 ${10 + i * 5} H40" stroke="${G}" stroke-width=".8"/>`)}<path d="M22 28 Q32 40 42 28 V34 Q32 44 22 34 Z" fill="${W}"/>`,
    questions: [
      Q('Quale di queste NON è un\'arma della scherma?', 'Lancia', 'Fioretto', 'Sciabola'),
      Q('Come si chiama la protezione per il viso nella scherma?', 'Maschera', 'Casco integrale', 'Visiera da sci'),
    ],
  },
  {
    name: 'Golf', label: 'Golf',
    art: `<ellipse cx="32" cy="54" rx="28" ry="7" fill="${LEAF}"/><ellipse cx="44" cy="54" rx="5" ry="2" fill="${K}"/><rect x="43" y="10" width="2" height="44" fill="${M}"/><path d="M45 10 L58 15 L45 20 Z" fill="${R}"/>
      <path d="M8 8 L22 48" stroke="${M}" stroke-width="2.4"/><path d="M20 46 L30 46 Q32 50 28 51 L20 50 Z" fill="${SILVER}"/><circle cx="34" cy="50" r="3" fill="${W}" stroke="${G}" stroke-width=".8"/>`,
    questions: [
      Q('Qual è lo scopo del golf?', 'Mandare la pallina in buca con il minor numero di colpi', 'Colpire la pallina il più lontano possibile', 'Fare canestro'),
      Q('Come si chiama il bastone usato nel golf?', 'Mazza', 'Racchetta', 'Stecca'),
    ],
  },
  {
    name: 'Bowling', label: 'Bowling',
    art: `${[[22, 14], [32, 14], [42, 14], [27, 20], [37, 20], [32, 26]].map(([x, y]) => `<path d="M${x} ${y} Q${x - 3} ${y + 4} ${x - 2} ${y + 8} Q${x - 5} ${y + 16} ${x - 3} ${y + 22} H${x + 3} Q${x + 5} ${y + 16} ${x + 2} ${y + 8} Q${x + 3} ${y + 4} ${x} ${y} Z" fill="${W}" stroke="${G}" stroke-width="1"/><rect x="${x - 2.4}" y="${y + 6}" width="4.8" height="1.6" fill="${R}"/>`).join('')}
      <circle cx="14" cy="50" r="12" fill="${D}"/><circle cx="10" cy="45" r="1.8" fill="${K}"/><circle cx="16" cy="44" r="1.8" fill="${K}"/><circle cx="14" cy="50" r="1.8" fill="${K}"/>`,
    questions: [
      Q('Quanti birilli ci sono in una partita di bowling?', '10', '6', '12'),
      Q('Come si chiama l\'abbattimento di tutti i birilli al primo tiro?', 'Strike', 'Spare', 'Ace'),
    ],
  },
  {
    name: 'Canoa', label: 'Canoa',
    art: `<rect x="0" y="46" width="64" height="18" fill="${SEA}"/><path d="M2 40 Q32 54 62 40 Q32 48 2 40 Z" fill="${Y}"/><path d="M2 40 Q32 46 62 40" stroke="${ORANGE}" stroke-width="1.6" fill="none"/>
      <path d="M14 24 L50 56" stroke="${BROWN}" stroke-width="2.4"/><ellipse cx="12" cy="22" rx="3" ry="7" fill="${R}" transform="rotate(-48 12 22)"/><ellipse cx="52" cy="58" rx="3" ry="7" fill="${R}" transform="rotate(-48 52 58)"/>`,
    questions: [
      Q('Con che cosa si spinge una canoa?', 'Con la pagaia', 'Con la vela', 'Con un motore'),
      Q('Nel canottaggio, come sono seduti i rematori?', 'Con la schiena verso la direzione di marcia', 'In piedi', 'Rivolti verso l\'arrivo'),
    ],
  },
  {
    name: 'Barca a vela', label: 'Vela',
    art: `<rect x="0" y="50" width="64" height="14" fill="${SEA}"/><rect x="30" y="4" width="2.4" height="42" fill="${BROWN}"/><path d="M33 6 L56 42 H33 Z" fill="${W}" stroke="${G}" stroke-width="1"/><path d="M29 12 L12 42 H29 Z" fill="${R}"/>
      <path d="M6 46 H58 L50 54 H14 Z" fill="${D}"/>`,
    questions: [
      Q('Che cosa fa muovere una barca a vela?', 'Il vento', 'Le onde', 'Un motore elettrico'),
      Q('Come si chiama il lato sinistro di una barca?', 'Babordo', 'Tribordo', 'Poppa'),
    ],
  },
  {
    name: 'Ostacoli', label: 'Ostacoli',
    art: `<rect x="0" y="54" width="64" height="10" fill="#c0503a"/><path d="M0 58 H64" stroke="${W}" stroke-width="1"/>${[[6, 30], [36, 30]].map(([x, y]) => `<rect x="${x}" y="${y}" width="24" height="7" fill="${W}" stroke="${K}" stroke-width="1"/>${times(3, (i) => `<rect x="${x + 1 + i * 8}" y="${y}" width="4" height="7" fill="${K}"/>`)}<rect x="${x}" y="${y + 7}" width="2.4" height="17" fill="${M}"/><rect x="${x + 21.6}" y="${y + 7}" width="2.4" height="17" fill="${M}"/>`).join('')}`,
    questions: [
      Q('A quale sport appartengono le corse a ostacoli?', 'Atletica leggera', 'Ginnastica artistica', 'Equitazione'),
      Q('Nella staffetta, che cosa si passano i corridori?', 'Il testimone', 'Il pallone', 'Il fischietto'),
    ],
  },
  {
    name: 'Corda per saltare', label: 'Corda per saltare',
    art: `<path d="M14 16 Q8 60 32 58 Q56 60 50 16" stroke="${R}" stroke-width="2.6" fill="none"/><rect x="10" y="4" width="8" height="16" rx="4" fill="${B}"/><rect x="46" y="4" width="8" height="16" rx="4" fill="${B}"/>`,
    questions: [
      Q('Che cosa allena soprattutto saltare la corda?', 'Coordinazione e resistenza', 'Solo la forza delle braccia', 'La memoria'),
      Q('Che cosa succede al cuore durante l\'attività fisica?', 'Batte più veloce', 'Si ferma', 'Batte più lentamente'),
    ],
  },
  {
    name: 'Tabellone', label: 'Tabellone',
    art: `<rect x="2" y="10" width="60" height="40" rx="3" fill="${K}"/><rect x="6" y="20" width="22" height="18" rx="2" fill="${D}"/><rect x="36" y="20" width="22" height="18" rx="2" fill="${D}"/>
      ${text(17, 35, 15, Y, '2')}${text(47, 35, 15, Y, '2')}${text(32, 33, 10, W, ':')}${text(17, 17, 5, W, 'CASA')}${text(47, 17, 5, W, 'OSPITI')}<rect x="22" y="42" width="20" height="5" rx="1" fill="${D}"/><rect x="14" y="50" width="4" height="10" fill="${M}"/><rect x="46" y="50" width="4" height="10" fill="${M}"/>`,
    questions: [
      Q('Come si chiama il risultato quando le due squadre hanno lo stesso punteggio?', 'Pareggio', 'Sconfitta', 'Vittoria'),
      Q('Quanto vale un tiro libero nella pallacanestro?', '1 punto', '2 punti', '3 punti'),
    ],
  },
];


export default {
  id: 'sport',
  name: 'Sport',
  emoji: '⚽',
  description: 'Attrezzi, discipline e regole dello sport',
  images: 'src/themes/sport/img',
  items,
};
