// Tema "Corpo umano": 36 parti del corpo, dalla cellula agli organi di senso,
// raggruppate per apparato (pelle, ossa e muscoli, cuore e sangue, respiro,
// digestione, reni, ormoni, sistema nervoso e sensi).
// Disegni originali in SVG; due domande per ogni parte del corpo.
// Ogni domanda ha la risposta giusta come prima opzione (le risposte vengono
// mescolate quando la domanda arriva al giocatore).
import { C, times, text, star } from '../draw.js?v=36';

const { K, D, M, G, L, W, Y, B, R, V, SKY, LEAF, BROWN, ORANGE, PINK, PAPER, SAND } = C;
const Q = (q, ...options) => ({ q, options, answer: 0 });
const SKIN = '#f1c9a0';
const SKIN2 = '#d9a77a';
const FLESH = '#e8848a';
const DRED = '#a8323a';
const VEIN = '#5a6fd0';
const LIVER = '#9c3d35';
const BONE = '#f4ecd8';
const MINT = '#dff3ea';
const LILAC = '#e7defa';
const PURPLE = '#8a5cc8';
const CREAM = '#fff3dc';
// fondino chiaro arrotondato
const bg = (c) => `<rect x="4" y="4" width="56" height="56" rx="6" fill="${c}"/>`;
// osso con le due teste arrotondate, da (x1,y1) a (x2,y2)
const bone = (x1, y1, x2, y2, w = 5, c = BONE) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const ox = Math.sin(a) * w * 0.55, oy = -Math.cos(a) * w * 0.55;
  return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>
    <circle cx="${x1 + ox}" cy="${y1 + oy}" r="${w * 0.62}" fill="${c}"/><circle cx="${x1 - ox}" cy="${y1 - oy}" r="${w * 0.62}" fill="${c}"/>
    <circle cx="${x2 + ox}" cy="${y2 + oy}" r="${w * 0.62}" fill="${c}"/><circle cx="${x2 - ox}" cy="${y2 - oy}" r="${w * 0.62}" fill="${c}"/>`;
};
// polmone (lato sinistro o destro)
const lung = (side, c = FLESH) => side < 0
  ? `<path d="M29 22 C22 18 12 24 10 38 C8 50 12 56 20 55 C26 54 29 50 29 44 Z" fill="${c}"/>`
  : `<path d="M35 22 C42 18 52 24 54 38 C56 50 52 56 44 55 C38 54 35 50 35 44 Z" fill="${c}"/>`;
// fagiolo del rene
const kidney = (cx, flip = 1, c = LIVER) => `<path d="M${cx} 18 C${cx - 12 * flip} 16 ${cx - 14 * flip} 40 ${cx} 44 C${cx + 6 * flip} 45 ${cx + 8 * flip} 38 ${cx + 4 * flip} 32 C${cx + 2 * flip} 29 ${cx + 6 * flip} 24 ${cx + 6 * flip} 22 C${cx + 6 * flip} 19 ${cx + 3 * flip} 18 ${cx} 18 Z" fill="${c}"/>`;
// anticorpo a forma di Y
const yAb = (x, y, r = 0, c = B) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0 V9 M0 0 L-6 -7 M0 0 L6 -7" stroke="${c}" stroke-width="3.2" stroke-linecap="round" fill="none"/><circle cx="-6" cy="-7" r="1.8" fill="${Y}"/><circle cx="6" cy="-7" r="1.8" fill="${Y}"/></g>`;

const items = [
  // --- la base: cellule e DNA ---
  {
    name: 'Cellula', label: 'Cellula',
    art: `${bg(MINT)}<ellipse cx="32" cy="32" rx="26" ry="22" fill="${PINK}" stroke="${FLESH}" stroke-width="2"/><circle cx="30" cy="30" r="9" fill="${PURPLE}"/><circle cx="32" cy="28" r="3" fill="${LILAC}"/>
      <ellipse cx="46" cy="22" rx="5" ry="2.6" fill="${ORANGE}" transform="rotate(30 46 22)"/><ellipse cx="18" cy="44" rx="5" ry="2.6" fill="${ORANGE}" transform="rotate(-20 18 44)"/><ellipse cx="46" cy="42" rx="4" ry="2.2" fill="${ORANGE}"/>
      ${times(6, (i) => `<circle cx="${14 + ((i * 17) % 36)}" cy="${20 + ((i * 11) % 24)}" r="1.2" fill="${B}"/>`)}`,
    questions: [
      Q('Quale parte della cellula contiene il DNA?', 'Il nucleo', 'La membrana', 'Il citoplasma'),
      Q('Quali parti della cellula producono l\'energia, come piccole "centrali elettriche"?', 'I mitocondri', 'I ribosomi', 'I vacuoli'),
    ],
  },
  {
    name: 'DNA', label: 'DNA',
    art: `${bg(LILAC)}${times(7, (i) => `<rect x="${18 + Math.abs(Math.sin(i * 0.9)) * 4}" y="${9 + i * 7}" width="${28 - Math.abs(Math.sin(i * 0.9)) * 8}" height="2.6" rx="1.3" fill="${[R, Y, V, B][i % 4]}"/>`)}
      <path d="M18 6 C46 18 46 24 18 34 C-2 42 42 48 46 58" stroke="${B}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M46 6 C18 18 18 24 46 34 C66 42 22 48 18 58" stroke="${PURPLE}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    questions: [
      Q('Come si chiama la forma del DNA?', 'Doppia elica', 'Tripla spirale', 'Anello chiuso'),
      Q('Quanti cromosomi ha normalmente una cellula del corpo umano?', '46', '23', '64'),
    ],
  },
  // --- pelle e capelli ---
  {
    name: 'Pelle', label: 'Pelle',
    art: `${bg(SKY)}<circle cx="50" cy="14" r="6" fill="${Y}"/><rect x="4" y="26" width="56" height="8" fill="${SKIN}"/><rect x="4" y="34" width="56" height="14" fill="${FLESH}"/><rect x="4" y="48" width="56" height="12" rx="4" fill="${CREAM}"/>
      <path d="M16 18 Q18 26 18 40 M30 16 Q32 26 32 40 M44 20 Q46 28 46 40" stroke="${BROWN}" stroke-width="1.6" fill="none"/>${times(3, (i) => `<ellipse cx="${18 + i * 14}" cy="41" rx="2.6" ry="3.4" fill="${SKIN2}"/>`)}
      <path d="M10 44 Q20 40 30 45 T54 43" stroke="${DRED}" stroke-width="1.6" fill="none"/>`,
    questions: [
      Q('Qual è l\'organo più esteso del corpo umano?', 'La pelle', 'Il fegato', 'Il cervello'),
      Q('Come si chiama il pigmento che dà colore alla pelle e la protegge dal sole?', 'Melanina', 'Emoglobina', 'Clorofilla'),
    ],
  },
  {
    name: 'Capelli', label: 'Capelli',
    art: `${bg(PAPER)}<circle cx="32" cy="34" r="17" fill="${SKIN}"/><path d="M14 34 C12 14 26 8 34 9 C48 10 54 22 50 36 C48 26 42 20 30 20 C22 22 18 26 14 34 Z" fill="${BROWN}"/>
      <path d="M14 34 C12 44 14 52 18 56 L20 40 Z M50 36 C52 44 50 52 46 56 L44 40 Z" fill="${BROWN}"/><circle cx="26" cy="36" r="1.8" fill="${K}"/><circle cx="38" cy="36" r="1.8" fill="${K}"/><path d="M27 44 Q32 47 37 44" stroke="${DRED}" stroke-width="1.6" fill="none"/>`,
    questions: [
      Q('Di quale proteina sono fatti capelli e unghie?', 'Cheratina', 'Insulina', 'Emoglobina'),
      Q('Quanti capelli perde più o meno ogni giorno una persona sana?', 'Da 50 a 100', 'Da 1000 a 2000', 'Nessuno'),
    ],
  },
  // --- ossa, muscoli e movimento ---
  {
    name: 'Scheletro', label: 'Scheletro',
    art: `${bg(D)}<circle cx="32" cy="12" r="6.5" fill="${BONE}"/><circle cx="29.5" cy="11.5" r="1.6" fill="${K}"/><circle cx="34.5" cy="11.5" r="1.6" fill="${K}"/>
      <rect x="30.6" y="18" width="2.8" height="24" fill="${BONE}"/>${times(4, (i) => `<path d="M32 ${22 + i * 4} Q${22 - i} ${22 + i * 4} ${23} ${26 + i * 4} M32 ${22 + i * 4} Q${42 + i} ${22 + i * 4} ${41} ${26 + i * 4}" stroke="${BONE}" stroke-width="1.8" fill="none"/>`)}
      <path d="M22 21 L16 34 L14 44 M42 21 L48 34 L50 44" stroke="${BONE}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M25 42 H39 L36 46 H28 Z" fill="${BONE}"/>
      <path d="M28 46 L26 58 M36 46 L38 58" stroke="${BONE}" stroke-width="2.8" stroke-linecap="round"/>`,
    questions: [
      Q('Quante ossa ha lo scheletro di un adulto?', '206', '150', '312'),
      Q('Dove si producono le cellule del sangue?', 'Nel midollo osseo', 'Nel cuore', 'Nello stomaco'),
    ],
  },
  {
    name: 'Cranio', label: 'Cranio',
    art: `${bg(LILAC)}<path d="M12 30 C12 14 22 8 32 8 C42 8 52 14 52 30 C52 38 48 40 46 42 V50 H18 V42 C16 40 12 38 12 30 Z" fill="${BONE}"/>
      <ellipse cx="23" cy="30" rx="6" ry="6.5" fill="${D}"/><ellipse cx="41" cy="30" rx="6" ry="6.5" fill="${D}"/><path d="M32 36 L28.5 43 H35.5 Z" fill="${D}"/>
      <rect x="20" y="46" width="24" height="9" rx="2" fill="${BONE}"/>${times(5, (i) => `<rect x="${23 + i * 4}" y="46" width="1.2" height="7" fill="${G}"/>`)}`,
    questions: [
      Q('Qual è l\'unico osso del cranio che si può muovere?', 'La mandibola', 'L\'osso frontale', 'L\'osso occipitale'),
      Q('Le "fontanelle" sono zone morbide del cranio di…', 'Neonati', 'Anziani', 'Atleti'),
    ],
  },
  {
    name: 'Colonna vertebrale', label: 'Colonna',
    art: `${bg(SKY)}${times(9, (i) => { const x = 32 + Math.sin(i * 0.75) * 6; return `<rect x="${x - 7}" y="${6 + i * 6}" width="14" height="4.6" rx="2" fill="${BONE}"/>`; })}
      ${times(8, (i) => { const x = 32 + Math.sin(i * 0.75 + 0.37) * 6; return `<rect x="${x - 6}" y="${10.6 + i * 6}" width="12" height="1.4" fill="${B}"/>`; })}`,
    questions: [
      Q('Che cosa passa dentro la colonna vertebrale, protetto dalle vertebre?', 'Il midollo spinale', 'L\'esofago', 'L\'aorta'),
      Q('Quante sono le vertebre del collo (vertebre cervicali)?', '7', '12', '3'),
    ],
  },
  {
    name: 'Femore', label: 'Femore',
    art: `${bg(PAPER)}${bone(16, 14, 46, 50, 8)}`,
    questions: [
      Q('Dove si trova il femore, l\'osso più lungo del corpo?', 'Nella coscia', 'Nel braccio', 'Nella schiena'),
      Q('In quale articolazione il femore si unisce al bacino?', 'Anca', 'Gomito', 'Spalla'),
    ],
  },
  {
    name: 'Muscoli', label: 'Muscoli',
    art: `${bg(Y)}<path d="M4 46 H38 L46 16" stroke="${SKIN}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="47" cy="12" r="8" fill="${SKIN}"/>
      <path d="M12 42 C16 26 34 26 38 40 Z" fill="${FLESH}"/><path d="M18 36 Q25 31 32 35" stroke="${W}" stroke-width="1.6" fill="none"/><path d="M42 10 H52" stroke="${SKIN2}" stroke-width="1.4"/>`,
    questions: [
      Q('Come si chiamano i muscoli che muoviamo quando vogliamo, come quelli delle braccia?', 'Muscoli volontari (scheletrici)', 'Muscoli lisci', 'Muscoli cardiaci'),
      Q('Qual è il muscolo più grande del corpo umano?', 'Il grande gluteo', 'Il bicipite', 'Il muscolo della lingua'),
    ],
  },
  {
    name: 'Tendine d\'Achille', label: 'Tendine',
    art: `${bg(MINT)}<path d="M24 4 H40 V36 C40 44 44 46 54 48 C60 50 60 58 54 58 H22 C16 58 14 52 18 46 C22 40 24 36 24 30 Z" fill="${SKIN}"/>
      <path d="M38 14 C38 26 38 36 40 44" stroke="${Y}" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M20 52 C18 54 20 58 24 58" stroke="${SKIN2}" stroke-width="2" fill="none"/>`,
    questions: [
      Q('Che cosa collegano i tendini?', 'I muscoli alle ossa', 'Le ossa tra loro', 'I nervi al cervello'),
      Q('Dove si trova il tendine d\'Achille?', 'Dietro la caviglia, sopra il tallone', 'Dietro il ginocchio', 'Nel polso'),
    ],
  },
  {
    name: 'Mano', label: 'Mano',
    art: `${bg(LILAC)}<rect x="20" y="30" width="24" height="26" rx="8" fill="${SKIN}"/>${times(4, (i) => `<rect x="${20 + i * 6.2}" y="${[12, 8, 10, 16][i]}" width="5.6" height="${[22, 26, 24, 18][i]}" rx="2.8" fill="${SKIN}"/>`)}
      <path d="M22 48 L11 32" stroke="${SKIN}" stroke-width="6" stroke-linecap="round"/>${times(4, (i) => `<path d="M${21 + i * 6.2} ${[16, 12, 14, 20][i]} h3.6" stroke="${SKIN2}" stroke-width="1"/>`)}`,
    questions: [
      Q('Quale dito ci permette di afferrare gli oggetti perché si oppone alle altre dita?', 'Il pollice', 'Il mignolo', 'L\'anulare'),
      Q('Le impronte digitali di due persone sono…', 'Sempre diverse, anche tra gemelli', 'Uguali tra fratelli', 'Uguali tra genitori e figli'),
    ],
  },
  {
    name: 'Piede', label: 'Piede',
    art: `${bg(SAND)}<path d="M26 22 C40 20 46 30 44 42 C42 52 40 58 32 58 C24 58 22 50 24 42 C25 36 20 30 26 22 Z" fill="${BROWN}"/>
      ${times(5, (i) => `<ellipse cx="${[42, 34, 27, 21, 17][i]}" cy="${[16, 12, 12, 14, 18][i]}" rx="${[4.4, 3.4, 3, 2.6, 2.2][i]}" ry="${[5, 4, 3.6, 3.2, 2.8][i]}" fill="${BROWN}"/>`)}`,
    questions: [
      Q('Come si chiama l\'osso del tallone?', 'Calcagno', 'Sterno', 'Radio'),
      Q('Più o meno quante ossa ci sono in un piede?', '26', '8', '52'),
    ],
  },
  // --- cuore, sangue e difese ---
  {
    name: 'Cuore', label: 'Cuore',
    art: `${bg(PINK)}<path d="M26 18 V8 M34 16 C34 6 46 6 46 14" stroke="${DRED}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M40 18 V10" stroke="${VEIN}" stroke-width="5" stroke-linecap="round"/>
      <path d="M32 58 C16 48 8 38 10 28 C12 18 24 16 32 24 C40 16 52 18 54 28 C56 38 48 48 32 58 Z" fill="${R}"/><path d="M30 26 C28 36 32 44 38 50" stroke="${DRED}" stroke-width="1.8" fill="none"/>`,
    questions: [
      Q('Quante cavità (due atri e due ventricoli) ha il cuore umano?', '4', '2', '6'),
      Q('A riposo il cuore di un adulto batte più o meno…', 'Da 60 a 100 volte al minuto', 'Da 10 a 20 volte al minuto', 'Da 200 a 300 volte al minuto'),
    ],
  },
  {
    name: 'Sangue', label: 'Sangue',
    art: `${bg(PAPER)}<path d="M32 6 C24 22 14 30 14 42 A18 18 0 0 0 50 42 C50 30 40 22 32 6 Z" fill="${R}"/><ellipse cx="24" cy="40" rx="3.4" ry="7" fill="${PINK}" transform="rotate(20 24 40)"/>`,
    questions: [
      Q('Quanti litri di sangue ha, più o meno, una persona adulta?', 'Circa 5 litri', 'Circa 1 litro', 'Circa 15 litri'),
      Q('Quale gruppo sanguigno è chiamato "donatore universale"?', '0 negativo', 'AB positivo', 'A positivo'),
    ],
  },
  {
    name: 'Globuli rossi', label: 'Globuli rossi',
    art: `${bg(CREAM)}${[[20, 20, 12], [44, 26, -20], [26, 44, 30], [48, 48, 0]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="12" ry="9" fill="${R}"/><ellipse cx="${x}" cy="${y}" rx="6" ry="4" fill="${DRED}"/></g>`).join('')}`,
    questions: [
      Q('Che cosa trasportano i globuli rossi in tutto il corpo?', 'L\'ossigeno', 'Gli anticorpi', 'Gli ormoni'),
      Q('Come si chiama la proteina dei globuli rossi che cattura l\'ossigeno?', 'Emoglobina', 'Melanina', 'Insulina'),
    ],
  },
  {
    name: 'Arterie', label: 'Arterie',
    art: `${bg(MINT)}<path d="M32 4 V24 M32 24 L16 40 L10 58 M32 24 L48 40 L54 58 M16 40 L26 56 M48 40 L38 56 M32 24 V58" stroke="${R}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M22 34 L10 30 M42 34 L54 30 M32 44 L24 48 M32 44 L40 48" stroke="${R}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
    questions: [
      Q('Le arterie portano il sangue…', 'Dal cuore al resto del corpo', 'Dal corpo verso il cuore', 'Solo dentro i polmoni'),
      Q('Qual è l\'arteria più grande del corpo umano?', 'L\'aorta', 'La giugulare', 'La safena'),
    ],
  },
  {
    name: 'Milza', label: 'Milza',
    art: `${bg(LILAC)}<path d="M18 14 C30 6 52 12 52 30 C52 46 40 56 30 54 C24 52 26 44 20 40 C12 34 10 20 18 14 Z" fill="${PURPLE}"/><path d="M26 24 C30 30 34 34 40 36" stroke="${LILAC}" stroke-width="1.8" fill="none"/>`,
    questions: [
      Q('Di quale sistema fa parte la milza?', 'Del sistema immunitario (linfatico)', 'Del sistema respiratorio', 'Del sistema nervoso'),
      Q('Dove si trova la milza?', 'Nell\'addome, in alto a sinistra', 'Nell\'addome, in basso a destra', 'Nel collo'),
    ],
  },
  {
    name: 'Anticorpi', label: 'Anticorpi',
    art: `${bg(SKY)}${times(10, (i) => `<path d="M32 32 L${(32 + 15 * Math.cos((i * Math.PI) / 5)).toFixed(1)} ${(32 + 15 * Math.sin((i * Math.PI) / 5)).toFixed(1)}" stroke="${LEAF}" stroke-width="2.4"/><circle cx="${(32 + 15 * Math.cos((i * Math.PI) / 5)).toFixed(1)}" cy="${(32 + 15 * Math.sin((i * Math.PI) / 5)).toFixed(1)}" r="2.2" fill="${LEAF}"/>`)}
      <circle cx="32" cy="32" r="10" fill="${V}"/>${yAb(12, 14, 135)}${yAb(52, 14, -135)}${yAb(12, 52, 45)}${yAb(52, 52, -45)}`,
    questions: [
      Q('Quali cellule producono gli anticorpi?', 'Globuli bianchi (linfociti)', 'Globuli rossi', 'Piastrine'),
      Q('Che cosa insegnano a fare i vaccini al nostro corpo?', 'Produrre anticorpi contro una malattia', 'Produrre più globuli rossi', 'Far crescere le ossa'),
    ],
  },
  // --- respirazione ---
  {
    name: 'Trachea', label: 'Trachea',
    art: `${bg(MINT)}<rect x="27" y="4" width="10" height="30" rx="3" fill="${PINK}"/>${times(6, (i) => `<rect x="26" y="${7 + i * 4.4}" width="12" height="2.2" rx="1.1" fill="${W}"/>`)}
      <path d="M30 32 C26 40 18 42 12 54 M34 32 C38 40 46 42 52 54" stroke="${PINK}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M18 46 L12 44 M46 46 L52 44 M15 50 L18 58 M49 50 L46 58" stroke="${PINK}" stroke-width="3" stroke-linecap="round"/>`,
    questions: [
      Q('Dove porta l\'aria la trachea?', 'Dalla gola ai bronchi', 'Dalla bocca allo stomaco', 'Dal naso alle orecchie'),
      Q('Che cosa chiude la trachea quando deglutiamo, perché il cibo non vada "di traverso"?', 'L\'epiglottide', 'L\'ugola', 'Le tonsille'),
    ],
  },
  {
    name: 'Polmoni', label: 'Polmoni',
    art: `${bg(SKY)}${lung(-1)}${lung(1)}<path d="M32 4 V22 M32 22 L26 30 M32 22 L38 30" stroke="${L}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M24 32 L18 40 M24 36 L22 46 M40 32 L46 40 M40 36 L42 46" stroke="${DRED}" stroke-width="1.4" fill="none"/>`,
    questions: [
      Q('Negli alveoli dei polmoni il sangue prende ossigeno e lascia…', 'Anidride carbonica', 'Azoto', 'Vapore di sale'),
      Q('Perché il polmone sinistro è un po\' più piccolo del destro?', 'Per fare spazio al cuore', 'Per fare spazio allo stomaco', 'Perché respira meno'),
    ],
  },
  {
    name: 'Diaframma', label: 'Diaframma',
    art: `${bg(PAPER)}<g transform="translate(0 -6) scale(1 .78)">${lung(-1, PINK)}${lung(1, PINK)}</g><path d="M6 52 C10 34 22 36 32 42 C42 36 54 34 58 52 Z" fill="${R}"/>
      <path d="M12 50 C16 40 24 40 32 46 C40 40 48 40 52 50" stroke="${DRED}" stroke-width="1.6" fill="none"/>`,
    questions: [
      Q('Il diaframma è il muscolo principale…', 'Della respirazione', 'Della masticazione', 'Del cammino'),
      Q('Il diaframma divide…', 'Il torace dall\'addome', 'Il cervello dal midollo', 'Le braccia dal tronco'),
    ],
  },
  // --- digestione ---
  {
    name: 'Denti', label: 'Denti',
    art: `${bg(SKY)}<path d="M14 14 C14 8 22 6 26 10 C30 12 34 12 38 10 C42 6 50 8 50 14 C50 24 46 28 46 36 L44 56 C42 60 38 58 38 54 L36 40 C35 36 29 36 28 40 L26 54 C26 58 22 60 20 56 L18 36 C18 28 14 24 14 14 Z" fill="${W}"/>
      <path d="M20 16 Q24 22 22 30" stroke="${L}" stroke-width="2" fill="none"/><polygon points="${star(53, 46, 5, 1.6, 4)}" fill="${Y}"/><polygon points="${star(10, 34, 3.4, 1.1, 4)}" fill="${Y}"/>`,
    questions: [
      Q('Quanti denti ha un adulto, contando anche i denti del giudizio?', '32', '20', '24'),
      Q('Qual è la sostanza più dura del corpo umano?', 'Lo smalto dei denti', 'L\'osso del femore', 'Le unghie'),
    ],
  },
  {
    name: 'Lingua', label: 'Lingua',
    art: `${bg(Y)}<path d="M8 26 C16 14 48 14 56 26 C50 46 14 46 8 26 Z" fill="${DRED}"/><path d="M12 26 H52" stroke="${W}" stroke-width="4"/>
      <path d="M20 30 C20 50 26 58 32 58 C38 58 44 50 44 30 Z" fill="${FLESH}"/><path d="M32 34 V50" stroke="${R}" stroke-width="1.6"/>${times(5, (i) => `<circle cx="${25 + ((i * 7) % 14)}" cy="${38 + ((i * 5) % 12)}" r="1" fill="${PINK}"/>`)}`,
    questions: [
      Q('Come si chiamano le piccole "antenne" del gusto sulla lingua?', 'Papille gustative', 'Alveoli', 'Villi'),
      Q('Quale di questi è uno dei cinque gusti fondamentali?', 'Umami', 'Piccante', 'Fresco'),
    ],
  },
  {
    name: 'Esofago', label: 'Esofago',
    art: `${bg(MINT)}<path d="M28 4 V32 C28 40 22 44 22 50 C22 58 40 60 48 52 C56 44 50 34 40 34 L36 34 V4 Z" fill="${FLESH}"/>
      <circle cx="32" cy="16" r="3.6" fill="${BROWN}"/><path d="M26 10 Q32 13 38 10 M26 22 Q32 25 38 22" stroke="${DRED}" stroke-width="1.4" fill="none"/>`,
    questions: [
      Q('Che cosa collega l\'esofago?', 'La gola allo stomaco', 'Lo stomaco all\'intestino', 'Il naso ai polmoni'),
      Q('Come si chiama il movimento a onde che spinge il cibo lungo l\'esofago?', 'Peristalsi', 'Osmosi', 'Fotosintesi'),
    ],
  },
  {
    name: 'Stomaco', label: 'Stomaco',
    art: `${bg(PAPER)}<path d="M22 4 V14 C14 18 10 30 14 42 C18 54 34 58 44 50 C50 46 54 50 58 52 L58 42 C54 40 50 40 46 38 C40 34 46 22 36 14 C32 12 30 10 30 4 Z" fill="${PINK}"/>
      <path d="M20 24 C18 34 22 44 32 46 M24 20 C24 30 28 38 36 40" stroke="${FLESH}" stroke-width="1.8" fill="none"/>${times(4, (i) => `<circle cx="${22 + i * 5}" cy="${48 - (i % 2) * 3}" r="1.6" fill="${Y}"/>`)}`,
    questions: [
      Q('Quale acido produce lo stomaco per digerire il cibo?', 'Acido cloridrico', 'Acido citrico', 'Acido lattico'),
      Q('Quale enzima dello stomaco comincia a digerire le proteine?', 'Pepsina', 'Insulina', 'Melanina'),
    ],
  },
  {
    name: 'Fegato', label: 'Fegato',
    art: `${bg(SAND)}<path d="M6 22 C14 12 40 10 58 16 C60 22 54 30 46 36 C38 42 30 50 24 50 C16 50 4 36 6 22 Z" fill="${LIVER}"/><path d="M34 14 C32 24 30 34 26 48" stroke="#7a2c26" stroke-width="1.6" fill="none"/>
      <ellipse cx="30" cy="48" rx="4" ry="6" fill="${V}" transform="rotate(20 30 48)"/>`,
    questions: [
      Q('Qual è la ghiandola più grande del corpo umano?', 'Il fegato', 'La tiroide', 'Il pancreas'),
      Q('Il fegato produce la bile, che aiuta a digerire…', 'I grassi', 'Gli zuccheri', 'L\'acqua'),
    ],
  },
  {
    name: 'Pancreas', label: 'Pancreas',
    art: `${bg(LILAC)}<path d="M8 36 C8 26 18 24 26 28 C34 32 44 24 54 22 C60 22 60 30 54 32 C44 36 36 44 24 46 C14 48 8 44 8 36 Z" fill="${Y}"/>
      ${times(9, (i) => `<circle cx="${14 + i * 5}" cy="${36 - i * 1.2 + (i % 2) * 2}" r="1.4" fill="${ORANGE}"/>`)}<path d="M8 38 C4 46 10 56 20 54" stroke="${FLESH}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    questions: [
      Q('Il pancreas produce l\'insulina, che regola…', 'Lo zucchero nel sangue', 'La temperatura del corpo', 'Il battito del cuore'),
      Q('Quale malattia è legata a problemi con l\'insulina?', 'Il diabete', 'L\'asma', 'Il raffreddore'),
    ],
  },
  {
    name: 'Intestino', label: 'Intestino',
    art: `${bg(PAPER)}<path d="M14 56 V16 C14 10 18 8 24 8 H42 C48 8 52 10 52 16 V50 C52 56 48 58 42 56" stroke="${SAND}" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M22 20 C40 16 44 22 42 26 C40 30 22 26 22 32 C22 38 42 32 42 38 C42 44 22 38 22 44 C22 50 36 48 40 46" stroke="${FLESH}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    questions: [
      Q('Come si chiamano le piccole pieghe dell\'intestino che assorbono il cibo digerito?', 'Villi intestinali', 'Alveoli', 'Papille'),
      Q('Quanto è lungo, più o meno, l\'intestino tenue di un adulto?', 'Circa 6-7 metri', 'Circa 50 centimetri', 'Circa 30 metri'),
    ],
  },
  // --- reni e vie urinarie ---
  {
    name: 'Reni', label: 'Reni',
    art: `${bg(MINT)}${kidney(20)}${kidney(44, -1)}<path d="M24 32 C28 40 30 48 30 58 M40 32 C36 40 34 48 34 58" stroke="${Y}" stroke-width="2.4" fill="none"/>
      <path d="M26 26 H32 M38 26 H32" stroke="${R}" stroke-width="2.4"/><path d="M32 4 V30" stroke="${R}" stroke-width="3"/>`,
    questions: [
      Q('I reni filtrano il sangue e producono…', 'L\'urina', 'La bile', 'La saliva'),
      Q('Come si chiamano le piccolissime unità che filtrano il sangue nel rene?', 'Nefroni', 'Neuroni', 'Alveoli'),
    ],
  },
  {
    name: 'Vescica', label: 'Vescica',
    art: `${bg(SKY)}<path d="M18 6 C20 16 24 22 24 28 M46 6 C44 16 40 22 40 28" stroke="${Y}" stroke-width="2.6" fill="none"/><path d="M32 22 C46 22 52 34 48 44 C46 50 40 52 36 52 H28 C24 52 18 50 16 44 C12 34 18 22 32 22 Z" fill="${Y}"/>
      <rect x="29" y="51" width="6" height="9" rx="2" fill="${Y}"/><ellipse cx="25" cy="34" rx="3" ry="6" fill="${CREAM}" transform="rotate(20 25 34)"/>`,
    questions: [
      Q('A che cosa serve la vescica?', 'A raccogliere l\'urina', 'A produrre la bile', 'A filtrare l\'aria'),
      Q('Come si chiamano i condotti che portano l\'urina dai reni alla vescica?', 'Ureteri', 'Bronchi', 'Arterie'),
    ],
  },
  // --- ormoni e sistema nervoso ---
  {
    name: 'Tiroide', label: 'Tiroide',
    art: `${bg(LILAC)}<path d="M20 4 H44 V60 H20 Z" fill="${SKIN}"/><rect x="29" y="4" width="6" height="56" fill="${L}"/>${times(6, (i) => `<rect x="28" y="${6 + i * 6}" width="8" height="2" fill="${W}"/>`)}
      <path d="M32 36 C26 26 14 28 16 40 C18 50 28 48 32 42 C36 48 46 50 48 40 C50 28 38 26 32 36 Z" fill="${R}"/>`,
    questions: [
      Q('Dove si trova la tiroide?', 'Nel collo', 'Nella pancia', 'Dietro il ginocchio'),
      Q('Quale sostanza serve alla tiroide e si trova nel sale "iodato"?', 'Iodio', 'Ferro', 'Calcio'),
    ],
  },
  {
    name: 'Cervello', label: 'Cervello',
    art: `${bg(MINT)}<path d="M10 34 C6 22 16 10 28 10 C34 6 46 8 50 14 C58 18 60 30 54 38 C52 46 44 48 38 46 L36 54 H30 L30 46 C22 48 12 44 10 34 Z" fill="${PINK}"/>
      <path d="M16 26 C20 20 24 28 28 22 C32 16 36 26 40 20 C44 16 48 24 52 22 M14 36 C20 32 24 40 30 34 C36 28 40 38 46 32 C48 30 52 34 54 32 M32 12 C30 20 34 28 32 40" stroke="${FLESH}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    questions: [
      Q('Quale parte del cervello controlla soprattutto l\'equilibrio e la coordinazione?', 'Il cervelletto', 'Il lobo frontale', 'L\'ipofisi'),
      Q('L\'emisfero sinistro del cervello comanda i movimenti del lato…', 'Destro del corpo', 'Sinistro del corpo', 'Di tutti e due allo stesso modo'),
    ],
  },
  {
    name: 'Neurone', label: 'Neurone',
    art: `${bg(D)}<path d="M18 22 L8 10 M18 22 L4 24 M18 22 L12 36 M18 22 L24 8 M12 10 L6 6 M12 36 L6 40" stroke="${Y}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <path d="M22 26 C32 32 38 38 46 48 L54 56 M54 56 L60 52 M54 56 L58 60 M54 56 L50 60" stroke="${Y}" stroke-width="2.6" fill="none" stroke-linecap="round"/>${times(3, (i) => `<rect x="${28 + i * 7}" y="${30 + i * 6}" width="7" height="4" rx="2" fill="${ORANGE}" transform="rotate(42 ${31 + i * 7} ${32 + i * 6})"/>`)}
      <circle cx="18" cy="22" r="7" fill="${ORANGE}"/><circle cx="18" cy="22" r="2.6" fill="${R}"/>`,
    questions: [
      Q('Come si chiama il punto di contatto tra due neuroni?', 'Sinapsi', 'Nefrone', 'Alveolo'),
      Q('Come si chiama il lungo prolungamento del neurone che porta il segnale lontano?', 'Assone', 'Villo', 'Tendine'),
    ],
  },
  // --- organi di senso ---
  {
    name: 'Occhio', label: 'Occhio',
    art: `${bg(SKY)}<path d="M4 32 C16 14 48 14 60 32 C48 50 16 50 4 32 Z" fill="${W}"/><circle cx="32" cy="32" r="12" fill="${B}"/><circle cx="32" cy="32" r="5.6" fill="${K}"/><circle cx="35" cy="28" r="2.2" fill="${W}"/>
      ${times(5, (i) => `<path d="M${14 + i * 9} ${19 - (i === 2 ? 2 : 0)} L${12 + i * 10} ${11}" stroke="${K}" stroke-width="1.6" stroke-linecap="round"/>`)}`,
    questions: [
      Q('Quale parte dell\'occhio è colorata (azzurra, verde, marrone…)?', 'L\'iride', 'La pupilla', 'La retina'),
      Q('Nella retina, quali cellule ci fanno vedere i colori?', 'I coni', 'I bastoncelli', 'I villi'),
    ],
  },
  {
    name: 'Orecchio', label: 'Orecchio',
    art: `${bg(Y)}<path d="M20 30 C20 14 30 6 40 8 C52 10 54 26 46 34 C42 38 42 44 40 50 C38 58 28 60 24 54" fill="${SKIN}"/><path d="M26 30 C26 18 34 14 40 16 C46 18 46 28 40 32 C36 34 36 40 34 44" stroke="${SKIN2}" stroke-width="2.4" fill="none"/>
      <path d="M8 22 Q4 30 8 38 M13 25 Q10 30 13 35" stroke="${B}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    questions: [
      Q('Qual è l\'osso più piccolo del corpo umano, che si trova nell\'orecchio?', 'La staffa', 'La rotula', 'Il coccige'),
      Q('Oltre a farci sentire i suoni, l\'orecchio interno controlla…', 'L\'equilibrio', 'Il gusto', 'La respirazione'),
    ],
  },
  {
    name: 'Naso', label: 'Naso',
    art: `${bg(MINT)}<path d="M28 8 C28 22 18 34 18 42 C18 50 24 50 28 48 C30 52 34 52 36 48 C40 50 46 50 46 42 C46 34 36 22 36 8 Z" fill="${SKIN}"/><ellipse cx="26" cy="45" rx="3" ry="2" fill="${SKIN2}"/><ellipse cx="38" cy="45" rx="3" ry="2" fill="${SKIN2}"/>
      <path d="M50 14 C46 18 54 22 50 26 C46 30 54 34 50 38 M56 18 C52 22 60 26 56 30" stroke="${LEAF}" stroke-width="2" fill="none" stroke-linecap="round"/>${text(12, 20, 10, ORANGE, '✿', 400)}`,
    questions: [
      Q('Come si chiama la parete che divide le due narici?', 'Setto nasale', 'Sterno', 'Palato'),
      Q('Che cosa fa il naso all\'aria prima che arrivi ai polmoni?', 'La filtra, la scalda e la inumidisce', 'La raffredda e la secca', 'Le toglie tutto l\'ossigeno'),
    ],
  },
];

export default {
  id: 'corpo-umano',
  name: 'Corpo umano',
  emoji: '🫀',
  description: 'Organi, ossa e sensi: com\'è fatto e come funziona il nostro corpo',
  images: 'src/themes/corpo-umano/img',
  items,
};
