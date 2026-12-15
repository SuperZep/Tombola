// Colori e piccoli aiuti per disegnare le immagini dei temi (SVG 64×64).
// Usare sempre colori esadecimali a 6 cifre in fill="…": lo script
// tools/render-theme.mjs li trasforma in sfumature.
export const C = {
  K: '#1d2129', D: '#2b3140', M: '#6b7385', G: '#9aa3b2', L: '#d5dae3', W: '#ffffff',
  Y: '#f2c14e', P: '#2f8f4e', B: '#4a78d6', B2: '#6c8fe0', R: '#d9534f', V: '#5cd65c',
  SEA: '#3d8fd6', SKY: '#9fd3f0', LEAF: '#3fa34d', DLEAF: '#2a7a3a', SAND: '#e8c27a',
  BROWN: '#8a5a2b', ORANGE: '#f08a24', PINK: '#f29bb8', PAPER: '#fffaf0', SNOW: '#f4f8ff', ROCK: '#8d8a84',
};

export const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

export const text = (x, y, size, color, s, weight = 800) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-family="system-ui,sans-serif" font-weight="${weight}" text-anchor="middle">${s}</text>`;

// stella a n punte (contorno chiuso)
export function star(cx, cy, ro, ri, n = 5, rot = -90) {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? ri : ro;
    const a = ((rot + (i * 180) / n) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(' ');
}

// foglio di carta con righe
export function paper(x, y, w, h, lines = 4, color = C.PAPER) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${color}" stroke="${C.G}" stroke-width="1.5"/>`;
}
export const rows = (x, y, w, n, gap = 5, color = C.G) =>
  times(n, (i) => `<rect x="${x}" y="${y + i * gap}" width="${i % 2 ? w * 0.7 : w}" height="1.8" rx=".9" fill="${color}"/>`);

// sole con raggi
export function sun(cx, cy, r, color = C.Y) {
  return `${times(8, (i) => `<rect x="${cx - 1.2}" y="${cy - r - 5}" width="2.4" height="4" rx="1.2" fill="${color}" transform="rotate(${i * 45} ${cx} ${cy})"/>`)}<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/>`;
}
