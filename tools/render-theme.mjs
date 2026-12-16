// Genera le immagini PNG di un tema a partire dai disegni SVG del tema.
// Aggiunge sfumature, luci e ombre ai colori piatti e salva un PNG per oggetto
// in src/themes/<id>/img/NN.png. Serve Playwright (Chromium):
//   node tools/render-theme.mjs informatica
// Poi rendi i file più leggeri con:
//   python3 tools/shrink-png.py src/themes/informatica/img
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { THEMES } from '../src/themes/index.js';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const SIZE = 192;
const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const hex = (c) => c.replace('#', '').toLowerCase();
const toRgb = (c) => [0, 2, 4].map((i) => parseInt(hex(c).slice(i, i + 2), 16));
const toHex = (rgb) => '#' + rgb.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mix = (c, to, t) => toHex(toRgb(c).map((v, i) => v + (to[i] - v) * t));
const light = (c, t) => mix(c, [255, 255, 255], t);
const dark = (c, t) => mix(c, [0, 0, 0], t);

function shade(art) {
  const colors = new Set();
  const out = art.replace(/fill="(#[0-9a-fA-F]{6})"/g, (_, c) => { colors.add(hex(c)); return `fill="url(#g${hex(c)})"`; });
  const defs = [...colors].map((c) => `<linearGradient id="g${c}" x1="0" y1="0" x2=".35" y2="1">
      <stop offset="0" stop-color="${light('#' + c, 0.32)}"/><stop offset=".55" stop-color="#${c}"/><stop offset="1" stop-color="${dark('#' + c, 0.22)}"/></linearGradient>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 72 72" width="${SIZE}" height="${SIZE}">
    <defs>${defs}
      <filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.4" flood-color="#000" flood-opacity=".35"/></filter>
      <filter id="edge"><feMorphology operator="dilate" radius=".5" in="SourceAlpha" result="d"/><feFlood flood-color="#1d2129" flood-opacity=".55"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <mask id="m"><g filter="url(#edge)">${out}</g></mask>
    </defs>
    <ellipse cx="32" cy="63" rx="24" ry="2.6" fill="#000" opacity=".12"/>
    <g filter="url(#sh)"><g filter="url(#edge)">${out}</g></g>
    <rect x="-4" y="-4" width="72" height="40" fill="url(#gloss)" mask="url(#m)"/>
  </svg>`;
}

const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(THEMES);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: SIZE, height: SIZE }, deviceScaleFactor: 1 });
for (const id of ids) {
  const theme = THEMES[id];
  const dir = join(root, 'src', 'themes', id, 'img');
  mkdirSync(dir, { recursive: true });
  for (let i = 0; i < theme.items.length; i++) {
    await page.setContent(`<html><body style="margin:0;background:transparent">${shade(theme.items[i].art)}</body></html>`);
    const png = await page.locator('svg').screenshot({ omitBackground: true });
    writeFileSync(join(dir, `${String(i + 1).padStart(2, '0')}.png`), png);
  }
  console.log(`${id}: ${theme.items.length} immagini in ${dir}`);
}
await browser.close();
