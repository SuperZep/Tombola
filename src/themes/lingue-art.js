// Disegni comuni ai temi delle lingue (russo e cinese): oggetti di tutti i giorni.
// SVG originali 64×64, colori esadecimali a 6 cifre (tools/render-theme.mjs li sfuma).
import { C, times, text, star, sun as sunRays } from './draw.js?v=36';

const { K, D, M, G, L, W, Y, P, R, B, B2, V, SEA, SKY, LEAF, DLEAF, SAND, BROWN, ORANGE, PINK, PAPER, SNOW } = C;
const SKIN = '#f3c9a0';
const HAIR = '#5a3a22';
const eye = (x, y, r = 1.8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K}"/>`;

export const A = {
  cat: () => `<path d="M14 58 C10 40 16 30 32 30 C48 30 54 40 50 58 Z" fill="${ORANGE}"/>
    <path d="M50 52 C62 50 62 38 56 34" stroke="${ORANGE}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M14 30 L12 6 L26 16 Z M50 30 L52 6 L38 16 Z" fill="${ORANGE}"/><path d="M16 22 L15 11 L22 17 Z M48 22 L49 11 L42 17 Z" fill="${PINK}"/>
    <ellipse cx="32" cy="26" rx="20" ry="15" fill="${ORANGE}"/>
    <ellipse cx="25" cy="24" rx="3" ry="4" fill="${V}"/><ellipse cx="39" cy="24" rx="3" ry="4" fill="${V}"/>
    <rect x="24.2" y="21" width="1.6" height="6" rx=".8" fill="${K}"/><rect x="38.2" y="21" width="1.6" height="6" rx=".8" fill="${K}"/>
    <path d="M30 31 H34 L32 33.5 Z" fill="${PINK}"/>
    <path d="M10 30 H22 M10 34 L22 32 M54 30 H42 M54 34 L42 32" stroke="${D}" stroke-width="1" fill="none"/>
    <path d="M22 44 H26 M38 44 H42 M20 50 H26" stroke="${BROWN}" stroke-width="2" stroke-linecap="round"/>`,

  dog: () => `<ellipse cx="32" cy="50" rx="18" ry="10" fill="${SAND}"/>
    <ellipse cx="32" cy="30" rx="17" ry="16" fill="${SAND}"/>
    <path d="M15 20 C6 22 6 40 12 44 C18 42 18 30 18 24 Z M49 20 C58 22 58 40 52 44 C46 42 46 30 46 24 Z" fill="${BROWN}"/>
    <ellipse cx="32" cy="38" rx="9" ry="7" fill="${PAPER}"/>${eye(25, 27, 2.4)}${eye(39, 27, 2.4)}
    <ellipse cx="32" cy="34" rx="4" ry="3" fill="${K}"/><path d="M32 37 V41 M28 41 Q32 44 36 41" stroke="${K}" stroke-width="1.5" fill="none"/>
    <path d="M30 42 Q32 50 34 42 Z" fill="${R}"/>`,

  fish: () => `<path d="M48 32 L62 18 L60 32 L62 46 Z" fill="${ORANGE}"/>
    <ellipse cx="30" cy="32" rx="24" ry="15" fill="${SEA}"/>
    <path d="M22 18 Q30 8 40 18 Z" fill="${B}"/><path d="M26 46 Q32 54 38 46 Z" fill="${B}"/>
    ${times(3, (i) => `<path d="M${26 + i * 7} 24 Q${30 + i * 7} 32 ${26 + i * 7} 40" stroke="${SKY}" stroke-width="2" fill="none"/>`)}
    <circle cx="16" cy="28" r="4" fill="${W}"/>${eye(15, 28, 2)}<path d="M7 35 Q10 37 13 35" stroke="${K}" stroke-width="1.5" fill="none"/>`,

  bird: () => `<path d="M8 56 H58" stroke="${BROWN}" stroke-width="4" stroke-linecap="round"/>
    <path d="M46 34 L62 26 L58 40 Z" fill="${B}"/>
    <ellipse cx="34" cy="36" rx="16" ry="13" fill="${B2}"/>
    <ellipse cx="38" cy="40" rx="9" ry="6" fill="${B}"/>
    <circle cx="20" cy="24" r="11" fill="${B2}"/><ellipse cx="24" cy="38" rx="7" ry="8" fill="${ORANGE}"/>
    <path d="M9 24 L2 27 L9 29 Z" fill="${Y}"/>${eye(17, 22, 2)}
    <path d="M30 48 V56 M36 48 V56" stroke="${ORANGE}" stroke-width="2"/>`,

  horse: () => `<path d="M22 60 L24 40 M44 60 L42 40" stroke="${BROWN}" stroke-width="6" stroke-linecap="round"/>
    <path d="M12 26 C10 18 18 6 28 8 L40 10 C44 18 46 26 52 30 C58 36 56 46 48 46 L22 46 C16 46 14 34 12 26 Z" fill="${BROWN}"/>
    <path d="M12 26 C6 30 6 38 12 40 C16 40 18 36 18 32 Z" fill="${BROWN}"/>
    <path d="M28 8 C34 4 42 8 46 18 C48 24 52 26 54 28 L48 30 C44 24 40 18 34 14 Z" fill="${K}"/>
    <path d="M52 32 C58 36 62 44 58 54" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${eye(20, 20, 2)}<circle cx="9" cy="35" r="1.4" fill="${K}"/><path d="M24 8 L22 1 L28 6 Z" fill="${BROWN}"/>`,

  panda: () => `<ellipse cx="32" cy="50" rx="20" ry="12" fill="${K}"/><ellipse cx="32" cy="48" rx="12" ry="10" fill="${W}"/>
    <circle cx="14" cy="14" r="7" fill="${K}"/><circle cx="50" cy="14" r="7" fill="${K}"/>
    <ellipse cx="32" cy="28" rx="20" ry="17" fill="${W}"/>
    <ellipse cx="24" cy="27" rx="5" ry="6.5" fill="${K}" transform="rotate(-25 24 27)"/><ellipse cx="40" cy="27" rx="5" ry="6.5" fill="${K}" transform="rotate(25 40 27)"/>
    <circle cx="25" cy="26" r="1.8" fill="${W}"/><circle cx="39" cy="26" r="1.8" fill="${W}"/>
    <ellipse cx="32" cy="35" rx="3.2" ry="2.2" fill="${K}"/><path d="M29 39 Q32 41 35 39" stroke="${K}" stroke-width="1.4" fill="none"/>
    <path d="M52 34 L60 62" stroke="${LEAF}" stroke-width="4"/><path d="M55 44 L62 38 M57 52 L50 48" stroke="${LEAF}" stroke-width="2.5" stroke-linecap="round"/>`,

  apple: () => `<path d="M32 18 C24 10 8 14 8 32 C8 48 20 60 26 58 C29 57 31 56 32 56 C33 56 35 57 38 58 C44 60 56 48 56 32 C56 14 40 10 32 18 Z" fill="${R}"/>
    <path d="M32 18 C32 12 34 6 36 4" stroke="${BROWN}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M36 10 C42 2 52 4 54 8 C48 14 40 14 36 10 Z" fill="${LEAF}"/>
    <ellipse cx="19" cy="28" rx="4" ry="7" fill="${W}" opacity=".5"/>`,

  book: () => `<path d="M32 14 C24 8 12 8 4 12 V54 C12 50 24 50 32 56 Z" fill="${B}"/>
    <path d="M32 14 C40 8 52 8 60 12 V54 C52 50 40 50 32 56 Z" fill="${B2}"/>
    <path d="M32 17 C25 12 15 12 8 15 V50 C15 47 25 47 32 52 Z" fill="${PAPER}"/>
    <path d="M32 17 C39 12 49 12 56 15 V50 C49 47 39 47 32 52 Z" fill="${W}"/>
    ${times(5, (i) => `<path d="M12 ${22 + i * 5} C18 ${20 + i * 5} 24 ${20 + i * 5} 28 ${22 + i * 5}" stroke="${G}" stroke-width="1.4" fill="none"/><path d="M36 ${22 + i * 5} C40 ${20 + i * 5} 46 ${20 + i * 5} 52 ${22 + i * 5}" stroke="${G}" stroke-width="1.4" fill="none"/>`)}
    <path d="M32 17 V54" stroke="${M}" stroke-width="1.5"/>`,

  pen: () => `<g transform="rotate(40 32 32)"><rect x="27" y="2" width="10" height="44" rx="3" fill="${B}"/>
    <rect x="27" y="10" width="10" height="4" fill="${Y}"/><rect x="36" y="4" width="3" height="20" rx="1.5" fill="${G}"/>
    <path d="M27 46 H37 L33 58 H31 Z" fill="${L}"/><path d="M31 58 L32 62 L33 58 Z" fill="${K}"/></g>
    <path d="M6 60 Q14 52 20 58 T34 56" stroke="${B}" stroke-width="2" fill="none" stroke-linecap="round"/>`,

  table: () => `<path d="M4 26 L14 18 H50 L60 26 Z" fill="${BROWN}"/><rect x="4" y="26" width="56" height="6" rx="1" fill="${BROWN}"/>
    <rect x="8" y="32" width="5" height="26" fill="${BROWN}"/><rect x="51" y="32" width="5" height="26" fill="${BROWN}"/>
    <rect x="18" y="30" width="4" height="20" fill="${BROWN}"/><rect x="42" y="30" width="4" height="20" fill="${BROWN}"/>
    <path d="M26 18 V12 C26 8 38 8 38 12 V18 Z" fill="${W}"/><path d="M38 12 Q43 12 42 16" stroke="${W}" stroke-width="2" fill="none"/>`,

  window: () => `<rect x="8" y="6" width="48" height="50" rx="3" fill="${W}"/>
    <rect x="12" y="10" width="40" height="42" fill="${SKY}"/>${sunRays(42, 22, 5)}
    <path d="M12 42 Q22 34 32 42 T52 40 V52 H12 Z" fill="${LEAF}"/>
    <rect x="30" y="10" width="4" height="42" fill="${W}"/><rect x="12" y="29" width="40" height="4" fill="${W}"/>
    <path d="M4 6 Q8 30 6 58 H12 V6 Z M60 6 Q56 30 58 58 H52 V6 Z" fill="${R}"/><rect x="4" y="56" width="56" height="5" rx="2" fill="${BROWN}"/>`,

  door: () => `<rect x="12" y="4" width="40" height="58" rx="2" fill="${BROWN}"/>
    <rect x="16" y="8" width="32" height="54" fill="#a8703a"/>
    <rect x="20" y="12" width="24" height="18" rx="2" fill="${BROWN}"/><rect x="20" y="34" width="24" height="22" rx="2" fill="${BROWN}"/>
    <circle cx="42" cy="34" r="3" fill="${Y}"/><rect x="4" y="60" width="56" height="4" fill="${G}"/>`,

  house: () => `<path d="M6 30 L32 8 L58 30 Z" fill="${R}"/><rect x="44" y="10" width="7" height="14" fill="${M}"/>
    <rect x="12" y="28" width="40" height="30" fill="${PAPER}"/>
    <rect x="18" y="34" width="10" height="9" fill="${SKY}" stroke="${BROWN}" stroke-width="1.5"/>
    <rect x="34" y="38" width="12" height="20" fill="${BROWN}"/><circle cx="43" cy="49" r="1.3" fill="${Y}"/>
    <rect x="4" y="58" width="56" height="4" rx="2" fill="${LEAF}"/>`,

  school: () => `<rect x="4" y="26" width="56" height="32" fill="${Y}"/><path d="M2 28 L32 12 L62 28 Z" fill="${R}"/>
    <path d="M32 12 V2" stroke="${M}" stroke-width="1.5"/><path d="M32 2 H42 L40 5 L42 8 H32 Z" fill="${B}"/>
    <circle cx="32" cy="22" r="4" fill="${W}"/><path d="M32 19.5 V22 H34" stroke="${K}" stroke-width="1" fill="none"/>
    ${times(4, (i) => `<rect x="${8 + i * 14 - (i > 1 ? 0 : 0)}" y="32" width="8" height="8" fill="${SKY}"/>`)}
    <rect x="26" y="42" width="12" height="16" fill="${BROWN}"/>
    <rect x="8" y="44" width="8" height="8" fill="${SKY}"/><rect x="48" y="44" width="8" height="8" fill="${SKY}"/>
    <rect x="2" y="58" width="60" height="4" rx="2" fill="${G}"/>`,

  tree: () => `<rect x="28" y="36" width="8" height="24" fill="${BROWN}"/>
    <circle cx="32" cy="22" r="16" fill="${LEAF}"/><circle cx="18" cy="32" r="11" fill="${LEAF}"/><circle cx="46" cy="32" r="11" fill="${LEAF}"/>
    <circle cx="26" cy="16" r="3" fill="${R}"/><circle cx="40" cy="26" r="3" fill="${R}"/><circle cx="20" cy="34" r="3" fill="${R}"/>
    <rect x="12" y="58" width="40" height="4" rx="2" fill="${DLEAF}"/>`,

  flower: () => `<path d="M32 34 V62" stroke="${DLEAF}" stroke-width="4"/>
    <path d="M32 52 C22 50 18 42 18 42 C26 40 32 46 32 52 Z M32 48 C42 46 46 38 46 38 C38 36 32 42 32 48 Z" fill="${LEAF}"/>
    ${times(6, (i) => `<ellipse cx="32" cy="12" rx="7" ry="11" fill="${PINK}" transform="rotate(${i * 60} 32 22)"/>`)}
    <circle cx="32" cy="22" r="7" fill="${Y}"/>`,

  sun: () => `${sunRays(32, 32, 16)}<circle cx="26" cy="29" r="2" fill="${BROWN}"/><circle cx="38" cy="29" r="2" fill="${BROWN}"/>
    <path d="M25 36 Q32 42 39 36" stroke="${BROWN}" stroke-width="2" fill="none" stroke-linecap="round"/>`,

  moon: () => `<rect x="2" y="2" width="60" height="60" rx="10" fill="${D}"/>
    ${[[12, 14], [50, 48], [16, 50], [52, 12], [44, 30]].map(([x, y]) => `<polygon points="${star(x, y, 3, 1.3)}" fill="${Y}"/>`).join('')}
    <path d="M40 8 A24 24 0 1 0 40 56 A28 28 0 0 1 40 8 Z" fill="${Y}"/>`,

  snow: () => `<rect x="2" y="2" width="60" height="60" rx="10" fill="${SKY}"/>
    ${times(6, (i) => `<g transform="rotate(${i * 60} 32 32)"><rect x="30.5" y="8" width="3" height="24" rx="1.5" fill="${W}"/><path d="M26 14 L32 19 L38 14" stroke="${W}" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`)}
    <circle cx="32" cy="32" r="4" fill="${W}"/>`,

  car: () => `<path d="M14 30 L20 18 C21 16 23 15 25 15 H40 C42 15 44 16 45 18 L50 30 Z" fill="${R}"/>
    <path d="M21 29 L25 19 H31 V29 Z M34 29 V19 H40 L45 29 Z" fill="${SKY}"/>
    <rect x="4" y="28" width="56" height="16" rx="6" fill="${R}"/>
    <rect x="4" y="34" width="6" height="4" rx="1" fill="${Y}"/><rect x="54" y="34" width="6" height="4" rx="1" fill="${ORANGE}"/>
    <circle cx="17" cy="45" r="7" fill="${K}"/><circle cx="17" cy="45" r="3" fill="${G}"/>
    <circle cx="47" cy="45" r="7" fill="${K}"/><circle cx="47" cy="45" r="3" fill="${G}"/>
    <rect x="2" y="52" width="60" height="3" rx="1.5" fill="${G}"/>`,

  city: () => `<rect x="2" y="2" width="60" height="60" rx="10" fill="${SKY}"/>
    <rect x="6" y="26" width="14" height="32" fill="${B}"/><rect x="22" y="10" width="14" height="48" fill="${M}"/><rect x="38" y="20" width="10" height="38" fill="${ORANGE}"/><rect x="50" y="32" width="10" height="26" fill="${B2}"/>
    ${times(4, (r) => times(2, (c) => `<rect x="${9 + c * 5}" y="${30 + r * 6}" width="3" height="3" fill="${Y}"/>`)).trim()}
    ${times(7, (r) => times(2, (c) => `<rect x="${25 + c * 5}" y="${14 + r * 6}" width="3" height="3" fill="${Y}"/>`))}
    ${times(5, (r) => `<rect x="41" y="${24 + r * 6}" width="4" height="3" fill="${W}"/>`)}
    <rect x="2" y="56" width="60" height="6" fill="${D}"/>`,

  phone: () => `<rect x="16" y="2" width="32" height="60" rx="6" fill="${K}"/><rect x="19" y="8" width="26" height="46" rx="2" fill="${SKY}"/>
    <rect x="28" y="4" width="8" height="2" rx="1" fill="${M}"/><circle cx="32" cy="58" r="2" fill="${M}"/>
    ${times(3, (r) => times(3, (c) => `<rect x="${21 + c * 8}" y="${12 + r * 8}" width="6" height="6" rx="1.5" fill="${[B, V, ORANGE, R, Y, B2, PINK, LEAF, W][r * 3 + c]}"/>`))}
    <path d="M24 44 C24 42 26 41 27 42 L29 44 C30 45 29 46 28 47 C29 49 31 51 33 52 C34 51 35 50 36 51 L38 53 C39 54 38 56 36 56 C30 56 24 50 24 44 Z" fill="${V}"/>`,

  heart: () => `<path d="M32 58 C20 48 4 38 4 22 C4 12 12 6 20 6 C26 6 30 10 32 14 C34 10 38 6 44 6 C52 6 60 12 60 22 C60 38 44 48 32 58 Z" fill="${R}"/>
    <ellipse cx="18" cy="20" rx="5" ry="7" fill="${W}" opacity=".45"/>`,

  matryoshka: () => `<path d="M32 4 C22 4 18 12 18 20 C18 24 20 26 20 28 C12 34 10 44 12 52 C14 60 22 62 32 62 C42 62 50 60 52 52 C54 44 52 34 44 28 C44 26 46 24 46 20 C46 12 42 4 32 4 Z" fill="${R}"/>
    <ellipse cx="32" cy="18" rx="10" ry="10" fill="${SKIN}"/><path d="M22 16 C24 8 40 8 42 16 C38 12 26 12 22 16 Z" fill="${HAIR}"/>
    ${eye(28, 18, 1.4)}${eye(36, 18, 1.4)}<circle cx="26" cy="22" r="2" fill="${PINK}"/><circle cx="38" cy="22" r="2" fill="${PINK}"/><path d="M30 24 Q32 26 34 24" stroke="${R}" stroke-width="1.2" fill="none"/>
    <ellipse cx="32" cy="46" rx="14" ry="12" fill="${Y}"/>
    ${times(5, (i) => `<ellipse cx="32" cy="40" rx="3" ry="5.5" fill="${R}" transform="rotate(${i * 72} 32 46)"/>`)}<circle cx="32" cy="46" r="3.5" fill="${V}"/>`,

  teacup: () => `<path d="M24 4 Q20 10 24 14 Q28 18 24 22 M34 4 Q30 10 34 14 Q38 18 34 22" stroke="${G}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M48 32 C60 30 60 46 46 46" stroke="${W}" stroke-width="5" fill="none"/>
    <path d="M10 28 H50 C50 44 42 54 30 54 C18 54 10 44 10 28 Z" fill="${W}"/>
    <path d="M14 30 H46 C46 32 45 34 45 35 H15 C14 34 14 32 14 30 Z" fill="${BROWN}"/>
    <path d="M16 42 Q30 48 44 42" stroke="${B}" stroke-width="2" fill="none"/><ellipse cx="30" cy="58" rx="24" ry="4" fill="${L}"/>`,

  water: () => `<path d="M16 8 H48 L44 58 C44 60 42 61 40 61 H24 C22 61 20 60 20 58 Z" fill="${SNOW}"/>
    <path d="M17.6 24 H46.4 L44 58 C44 60 42 61 40 61 H24 C22 61 20 60 20 58 Z" fill="${SKY}"/>
    <path d="M17.6 24 Q24 21 32 24 T46.4 24" fill="${SEA}"/>
    <circle cx="28" cy="40" r="2" fill="${W}"/><circle cx="36" cy="48" r="1.5" fill="${W}"/><circle cx="32" cy="32" r="1.2" fill="${W}"/>
    <path d="M22 12 V54" stroke="${W}" stroke-width="2" opacity=".7"/>`,

  bread: () => `<path d="M6 40 C4 24 16 14 32 14 C48 14 60 24 58 40 C58 48 54 52 46 52 H18 C10 52 6 48 6 40 Z" fill="${ORANGE}"/>
    <path d="M10 42 C10 30 20 22 32 22 C44 22 54 30 54 42" fill="${SAND}"/>
    ${times(4, (i) => `<path d="M${18 + i * 8} 20 L${24 + i * 8} 32" stroke="${BROWN}" stroke-width="2.5" stroke-linecap="round"/>`)}
    <rect x="4" y="52" width="56" height="6" rx="3" fill="${BROWN}"/>`,

  milk: () => `<path d="M18 20 L24 6 H40 L46 20 Z" fill="${W}"/><rect x="24" y="2" width="16" height="5" rx="1" fill="${B}"/>
    <rect x="18" y="20" width="28" height="40" rx="2" fill="${W}"/>
    <rect x="18" y="30" width="28" height="18" fill="${B}"/>
    <path d="M24 40 C24 36 28 34 30 36 C32 34 36 34 36 38 C40 38 40 44 36 44 H26 C22 44 22 40 24 40 Z" fill="${W}"/>
    <ellipse cx="50" cy="58" rx="8" ry="3" fill="${SNOW}"/>`,

  rice: () => `<ellipse cx="30" cy="30" rx="22" ry="10" fill="${W}"/>
    ${times(14, (i) => `<ellipse cx="${14 + (i % 7) * 5.5}" cy="${26 + Math.floor(i / 7) * 5}" rx="2.4" ry="1.3" fill="${SNOW}" stroke="${L}" stroke-width=".6" transform="rotate(${(i * 37) % 90 - 45} ${14 + (i % 7) * 5.5} ${26 + Math.floor(i / 7) * 5})"/>`)}
    <path d="M6 32 H54 C54 46 44 54 30 54 C16 54 6 46 6 32 Z" fill="${B}"/>
    <path d="M10 40 H50" stroke="${W}" stroke-width="2"/><rect x="22" y="54" width="16" height="5" rx="1" fill="${B}"/>
    <path d="M42 4 L62 40 M48 2 L64 34" stroke="${BROWN}" stroke-width="3" stroke-linecap="round"/>`,

  mountain: () => `<rect x="2" y="2" width="60" height="60" rx="10" fill="${SKY}"/>
    <path d="M2 56 L18 26 L28 40 L40 14 L62 52 V62 H2 Z" fill="${C.ROCK}"/>
    <path d="M40 14 L46 25 L42 23 L38 27 L35 24 Z M18 26 L22 33 L18 32 L15 34 Z" fill="${W}"/>
    <path d="M2 56 Q20 48 34 54 T62 52 V62 H2 Z" fill="${LEAF}"/>`,

  fire: () => `<path d="M32 4 C36 16 50 22 50 40 C50 52 42 60 32 60 C22 60 14 52 14 40 C14 30 20 24 22 18 C24 26 28 28 30 28 C30 20 28 12 32 4 Z" fill="${R}"/>
    <path d="M32 26 C36 34 42 38 42 46 C42 54 38 58 32 58 C26 58 22 54 22 46 C22 40 26 38 28 34 C30 38 32 38 32 36 Z" fill="${ORANGE}"/>
    <path d="M32 42 C34 46 36 48 36 52 C36 56 34 58 32 58 C30 58 28 56 28 52 C28 48 30 46 32 42 Z" fill="${Y}"/>
    <rect x="12" y="58" width="40" height="5" rx="2.5" fill="${BROWN}" transform="rotate(-8 32 60)"/><rect x="12" y="58" width="40" height="5" rx="2.5" fill="${BROWN}" transform="rotate(8 32 60)"/>`,

  hand: () => `<path d="M18 60 V36 L10 26 C8 23 12 20 15 22 L20 28 V10 C20 6 26 6 26 10 V26 V6 C26 2 32 2 32 6 V26 V8 C32 4 38 4 38 8 V28 V14 C38 10 44 10 44 14 V40 C44 50 40 56 36 60 Z" fill="${SKIN}"/>
    <path d="M26 26 V30 M32 26 V30 M38 28 V32" stroke="#d8a77c" stroke-width="1.5"/>
    <path d="M50 14 Q56 20 50 26 M54 10 Q62 20 54 30" stroke="${B}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,

  mouth: () => `<ellipse cx="32" cy="32" rx="28" ry="26" fill="${SKIN}"/>
    <path d="M10 32 C16 22 26 24 32 27 C38 24 48 22 54 32 C48 46 16 46 10 32 Z" fill="${R}"/>
    <path d="M14 32 C22 30 42 30 50 32 C46 40 18 40 14 32 Z" fill="${K}"/>
    <path d="M18 32 C26 31 38 31 46 32 V34 H18 Z" fill="${W}"/><ellipse cx="32" cy="38" rx="7" ry="2" fill="${PINK}"/>`,

  person: () => `<circle cx="32" cy="14" r="10" fill="${SKIN}"/><path d="M22 12 C22 2 42 2 42 12 C38 8 26 8 22 12 Z" fill="${HAIR}"/>
    ${eye(28, 15, 1.4)}${eye(36, 15, 1.4)}<path d="M29 19 Q32 21 35 19" stroke="${K}" stroke-width="1.2" fill="none"/>
    <path d="M16 46 C16 32 22 26 32 26 C42 26 48 32 48 46 Z" fill="${B}"/>
    <path d="M22 46 L18 62 M42 46 L46 62" stroke="${D}" stroke-width="7" stroke-linecap="round"/>`,

  woman: () => `<path d="M12 40 C8 18 18 6 32 6 C46 6 56 18 52 40 Z" fill="${HAIR}"/>
    <ellipse cx="32" cy="26" rx="14" ry="15" fill="${SKIN}"/><path d="M18 22 C20 10 44 10 46 22 C40 16 26 14 18 22 Z" fill="${HAIR}"/>
    ${eye(26, 26)}${eye(38, 26)}<circle cx="23" cy="31" r="2.5" fill="${PINK}"/><circle cx="41" cy="31" r="2.5" fill="${PINK}"/>
    <path d="M27 34 Q32 38 37 34" stroke="${R}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M10 62 C10 48 20 42 32 42 C44 42 54 48 54 62 Z" fill="${PINK}"/><path d="M26 42 L32 50 L38 42" fill="${W}"/>`,

  man: () => `<ellipse cx="32" cy="26" rx="14" ry="16" fill="${SKIN}"/>
    <path d="M18 22 C16 8 48 8 46 22 C42 14 24 14 18 22 Z" fill="${HAIR}"/>
    <path d="M26 20 H30 M34 20 H38" stroke="${HAIR}" stroke-width="2" stroke-linecap="round"/>${eye(28, 25)}${eye(36, 25)}
    <path d="M24 34 C28 30 31 32 32 33 C33 32 36 30 40 34 C36 34 34 35 32 34 C30 35 28 34 24 34 Z" fill="${HAIR}"/>
    <path d="M28 38 Q32 40 36 38" stroke="${R}" stroke-width="1.5" fill="none"/>
    <path d="M10 62 C10 48 20 42 32 42 C44 42 54 48 54 62 Z" fill="${B}"/><path d="M28 42 L32 46 L36 42 L34 62 H30 Z" fill="${R}"/>`,

  friends: () => `<circle cx="20" cy="18" r="8" fill="${SKIN}"/><circle cx="44" cy="18" r="8" fill="${SKIN}"/>
    <path d="M12 16 C12 8 28 8 28 16 C24 12 16 12 12 16 Z" fill="${HAIR}"/><path d="M36 18 C34 6 54 6 52 18 C50 12 40 12 36 18 Z" fill="${BROWN}"/>
    ${eye(17, 19, 1.2)}${eye(23, 19, 1.2)}${eye(41, 19, 1.2)}${eye(47, 19, 1.2)}
    <path d="M6 52 C6 36 12 30 20 30 C28 30 32 36 32 44 Z" fill="${B}"/><path d="M58 52 C58 36 52 30 44 30 C36 30 32 36 32 44 Z" fill="${V}"/>
    <path d="M26 40 Q32 34 38 40" stroke="${SKIN}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M12 52 V62 M22 52 V62 M42 52 V62 M52 52 V62" stroke="${D}" stroke-width="5" stroke-linecap="round"/>
    <path d="M32 4 C30 1 26 3 28 6 L32 10 L36 6 C38 3 34 1 32 4 Z" fill="${R}"/>`,

  teacher: () => `<rect x="2" y="4" width="44" height="30" rx="2" fill="${DLEAF}"/><rect x="2" y="4" width="44" height="30" rx="2" fill="none" stroke="${BROWN}" stroke-width="2"/>
    ${text(24, 18, 9, W, 'A B C', 700)}${text(24, 29, 8, W, '1 + 2 = 3', 700)}
    <circle cx="50" cy="30" r="8" fill="${SKIN}"/><path d="M42 28 C42 18 58 18 58 28 C54 24 46 24 42 28 Z" fill="${G}"/>
    <rect x="45" y="29" width="4" height="3" rx="1" fill="none" stroke="${K}" stroke-width=".8"/><rect x="51" y="29" width="4" height="3" rx="1" fill="none" stroke="${K}" stroke-width=".8"/>
    <path d="M38 62 C38 46 44 40 50 40 C56 40 62 46 62 62 Z" fill="${R}"/>
    <path d="M42 46 L32 30" stroke="${BROWN}" stroke-width="2.5" stroke-linecap="round"/>`,


  lantern: () => `<path d="M32 2 V8" stroke="${K}" stroke-width="2"/><rect x="24" y="8" width="16" height="5" rx="1" fill="${Y}"/>
    <ellipse cx="32" cy="32" rx="22" ry="20" fill="${R}"/>
    ${[-14, -7, 0, 7, 14].map((d) => `<path d="M${32 + d * 0.45} 13 Q${32 + d * 1.5} 32 ${32 + d * 0.45} 51" stroke="${ORANGE}" stroke-width="1.4" fill="none"/>`).join('')}
    <rect x="24" y="51" width="16" height="5" rx="1" fill="${Y}"/><path d="M28 56 V63 M32 56 V64 M36 56 V63" stroke="${Y}" stroke-width="2"/>`,

  // grande e piccolo: elefante e topolino
  big: () => `<ellipse cx="34" cy="34" rx="26" ry="20" fill="${G}"/>
    <path d="M14 28 C4 32 4 48 8 58" stroke="${G}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M20 22 C10 18 6 30 12 38 C18 42 24 36 24 30 Z" fill="${L}"/>
    ${eye(18, 28, 2)}<rect x="18" y="46" width="8" height="14" rx="2" fill="${G}"/><rect x="44" y="46" width="8" height="14" rx="2" fill="${G}"/>
    <path d="M60 30 Q64 36 60 40" stroke="${G}" stroke-width="2" fill="none"/>`,

  small: () => `<rect x="2" y="2" width="60" height="60" rx="10" fill="${PAPER}"/>
    <path d="M4 32 H18 M60 32 H46 M32 4 V18 M32 60 V46" stroke="${G}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M14 28 L18 32 L14 36 M50 28 L46 32 L50 36 M28 14 L32 18 L36 14 M28 50 L32 46 L36 50" stroke="${G}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="33" cy="34" rx="8" ry="5" fill="${M}"/><circle cx="26" cy="30" r="3" fill="${PINK}"/><circle cx="25" cy="34" r="1" fill="${K}"/>
    <path d="M41 35 Q46 38 44 42" stroke="${PINK}" stroke-width="1.2" fill="none"/>`,

  // fumetto con una parola (solo alfabeti latino e cirillico: niente caratteri cinesi nei PNG)
  bubble: (word, color = B, size = 12) => `<path d="M6 8 H58 C60 8 62 10 62 12 V40 C62 42 60 44 58 44 H26 L14 56 L16 44 H6 C4 44 2 42 2 40 V12 C2 10 4 8 6 8 Z" fill="${color}"/>
    ${text(32, 26 + size / 3, size, W, word, 900)}`,

  wave: () => `<path d="M24 62 V40 L16 30 C14 27 18 24 21 26 L26 32 V14 C26 10 32 10 32 14 V30 V10 C32 6 38 6 38 10 V30 V12 C38 8 44 8 44 12 V32 V18 C44 14 50 14 50 18 V44 C50 54 46 58 42 62 Z" fill="${SKIN}" transform="rotate(-15 34 36)"/>
    <path d="M8 18 Q4 10 10 4 M14 20 Q10 14 14 10 M56 10 Q62 16 58 24" stroke="${ORANGE}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,

  bye: () => `<rect x="4" y="4" width="30" height="56" rx="2" fill="${BROWN}"/><rect x="8" y="8" width="26" height="52" fill="${SKY}"/>
    <path d="M34 4 L50 10 V58 L34 60 Z" fill="#a8703a"/><circle cx="45" cy="34" r="2" fill="${Y}"/>
    <circle cx="20" cy="26" r="7" fill="${SKIN}"/><path d="M10 60 C10 44 14 36 20 36 C26 36 30 44 30 60 Z" fill="${V}"/>
    <path d="M27 40 L33 26" stroke="${SKIN}" stroke-width="4" stroke-linecap="round"/><circle cx="34" cy="24" r="3" fill="${SKIN}"/>
    <path d="M54 14 Q60 22 54 30" stroke="${ORANGE}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,

  yes: () => `<circle cx="32" cy="32" r="28" fill="${V}"/><path d="M18 33 L28 43 L47 22" stroke="${W}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  no: () => `<circle cx="32" cy="32" r="28" fill="${R}"/><path d="M21 21 L43 43 M43 21 L21 43" stroke="${W}" stroke-width="7" stroke-linecap="round"/>`,

  // numero con altrettanti pallini sotto
  count: (n, color = B) => `<rect x="4" y="4" width="56" height="56" rx="12" fill="${color}"/>
    ${text(32, 38, 30, W, String(n), 900)}
    ${times(Math.min(n, 10), (i) => `<circle cx="${32 + (i - (Math.min(n, 10) - 1) / 2) * 5}" cy="50" r="2" fill="${Y}"/>`)}`,
};

