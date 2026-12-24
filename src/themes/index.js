// Registro dei temi della tombola tematica.
// Ogni tema ha la sua cartella: src/themes/<id>/index.js con i dati (id, name, emoji,
// description, images, items: [{ name, label, art, questions: [{ q, options, answer }] }])
// e src/themes/<id>/img/NN.png con le immagini.
// Per aggiungere un tema: crea la cartella come informatica/, genera le immagini con
// `node tools/render-theme.mjs <id>` e aggiungilo a THEMES qui sotto. Ogni oggetto prende il posto di un numero:
// l'oggetto in posizione i della lista è il "numero" i + 1.
// Servono almeno 9 × righe oggetti e, per ognuno, almeno una domanda
// (meglio due: il secondo tentativo usa una domanda diversa).
import informatica from './informatica/index.js?v=36';
import geografia from './geografia/index.js?v=36';
import economia from './economia/index.js?v=36';
import musica from './musica/index.js?v=36';
import cinema from './cinema/index.js?v=36';
import sport from './sport/index.js?v=36';
import finanzaBase from './finanza-base/index.js?v=36';
import finanzaEsperti from './finanza-esperti/index.js?v=36';
import internet from './internet/index.js?v=36';
import htmlCss from './html-css/index.js?v=36';
import cppBase from './cpp-base/index.js?v=36';
import cppEsperti from './cpp-esperti/index.js?v=36';
import php from './php/index.js?v=36';
import russo from './russo/index.js?v=36';
import cinese from './cinese/index.js?v=36';
import diritto from './diritto/index.js?v=36';
import economiaPolitica from './economia-politica/index.js?v=36';
import storia from './storia/index.js?v=36';
import filosofia from './filosofia/index.js?v=36';
import corpoUmano from './corpo-umano/index.js?v=36';
import excel from './excel/index.js?v=36';
import inglesePronuncia from './inglese-pronuncia/index.js?v=36';
import pedagogiaTedesco from './pedagogia-tedesco/index.js?v=36';
import { sayHtml } from './say.js?v=36';
import { readEditsRaw, parseEdits, applyEdits, getSharedEdits, sharedEditsVersion } from './edits.js?v=36';

export const THEMES = Object.freeze(Object.fromEntries([informatica, geografia, economia, musica, cinema, sport, finanzaBase, finanzaEsperti, internet, htmlCss, cppBase, cppEsperti, php, russo, cinese, diritto, economiaPolitica, storia, filosofia, corpoUmano, excel, inglesePronuncia, pedagogiaTedesco].map((t) => [t.id, t])));

export const MAX_TRIES = 2; // al secondo errore la cartella esplode

// Tema con le eventuali domande modificate dalla pagina amministratori:
// prima quelle pubblicate per tutti, poi la bozza di questo browser
// (THEMES contiene sempre le domande originali).
let editsMemo = { raw: undefined, ver: -1, themes: {} };
export function getTheme(id) {
  const base = (id && THEMES[id]) || null;
  if (!base) return null;
  const raw = readEditsRaw();
  const ver = sharedEditsVersion();
  if (raw !== editsMemo.raw || ver !== editsMemo.ver) editsMemo = { raw, ver, edits: parseEdits(raw), themes: {} };
  return (editsMemo.themes[id] ??= applyEdits(applyEdits(base, getSharedEdits()[id], 'shared'), editsMemo.edits[id], 'local'));
}

export function themeItem(theme, n) {
  return theme?.items[n - 1] ?? null;
}

const attr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Immagine dell'oggetto: il PNG del tema se c'è, altrimenti il disegno SVG.
export function itemSvg(theme, n, cls = '') {
  const it = themeItem(theme, n);
  if (!it) return '';
  if (theme.images) return `<img class="art ${cls}" src="${theme.images}/${String(n).padStart(2, '0')}.png?v=36" alt="${attr(it.name)}" draggable="false">`;
  return `<svg class="art ${cls}" viewBox="0 0 64 64" role="img" aria-label="${attr(it.name)}">${it.art}</svg>`;
}

// Trattini morbidi in sillabe "all'italiana" (approssimate) nelle parole lunghe,
// così nelle caselle strette le parole vanno a capo col trattino e non a caso.
const VOW = /[aeiouàèéìòù]/i;
export function softHyphens(word) {
  if (word.includes('\u00AD')) return word; // trattini già scelti a mano nel tema
  if (word.length < 6 || /[^a-zàèéìòù]/i.test(word)) return word;
  let out = '';
  for (let i = 0; i < word.length; i++) {
    out += word[i];
    const a = word[i], b = word[i + 1], c = word[i + 2];
    if (i < 1 || i > word.length - 3 || !b || !c) continue;
    const C1 = !VOW.test(a) && VOW.test(word[i - 1]) && !VOW.test(b) && VOW.test(c);
    const split = (VOW.test(a) && !VOW.test(b) && VOW.test(c)) // ca-to
      || (C1 && a.toLowerCase() === b.toLowerCase()) // car-rel-lo
      || (C1 && a.toLowerCase() !== 's' && !/[lrh]/i.test(b) && !/gn/i.test(a + b)) // mer-ca-to
      || (VOW.test(word[i - 1]) && !VOW.test(a) && !VOW.test(b) && !VOW.test(c) && VOW.test(word[i + 3] ?? '') && /[lr]/i.test(c)); // con-trat-to
    if (split) out += '\u00AD';
  }
  return out;
}

// Nome dell'oggetto in HTML: nei temi delle lingue la parola si può toccare
// (il cinese mostra il pinyin con i toni e la pronuncia; il russo si fa sentire).
// withMeaning = aggiunge il significato in italiano (lo vede solo il master).
export function itemNameHtml(theme, n, withMeaning = false) {
  const it = themeItem(theme, n);
  if (!it) return attr(n);
  const word = theme.lang ? sayHtml(it.name, it.py ?? '', theme.lang) : attr(it.name);
  return withMeaning && it.it ? `${word} <small class="meaning">${attr(it.it)}</small>` : word;
}

// Nome breve da scrivere sotto l'immagine.
export function itemLabel(theme, n) {
  const it = themeItem(theme, n);
  if (!it) return '';
  return (it.label ?? it.name).split(' ').map(softHyphens).join(' ');
}

function randInt(max) {
  const buf = new Uint32Array(1);
  globalThis.crypto.getRandomValues(buf);
  return buf[0] % max;
}

// Sceglie la domanda per un tentativo: al secondo tentativo una domanda diversa
// dalla prima, se l'oggetto ne ha più di una. Le risposte vengono mescolate:
// `order[i]` = indice originale della risposta mostrata in posizione i.
export function pickQuestion(item, avoid = null, rnd = randInt) {
  const n = item.questions.length;
  let q = rnd(n);
  if (n > 1 && q === avoid) q = (q + 1 + rnd(n - 1)) % n;
  const order = item.questions[q].options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = rnd(i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { q, order };
}

// La domanda scelta esiste ancora? (le domande possono cambiare a partita in corso)
export function pickValid(item, pick) {
  const qq = item?.questions[pick?.q];
  return !!qq && pick.order?.length === qq.options.length;
}

export function questionView(item, pick) {
  const qq = item.questions[pick.q];
  return { text: qq.q, options: pick.order.map((i) => qq.options[i]) };
}

export function isCorrect(item, pick, choice) {
  return pick.order[choice] === item.questions[pick.q].answer;
}

// Controlla che un tema sia ben formato (usato nei test).
export function checkTheme(theme) {
  const errors = [];
  if (!theme.id || !theme.name) errors.push('id e name obbligatori');
  if (!Array.isArray(theme.items) || theme.items.length < 9) errors.push('servono almeno 9 oggetti');
  const names = new Set();
  theme.items?.forEach((it, i) => {
    if (!it.name) errors.push(`oggetto ${i + 1} senza nome`);
    if (names.has(it.name)) errors.push(`nome ripetuto: ${it.name}`);
    names.add(it.name);
    if (!it.art) errors.push(`${it.name}: manca il disegno`);
    if (it.label !== undefined && !it.label) errors.push(`${it.name}: nome breve vuoto`);
    if (!it.questions?.length) errors.push(`${it.name}: nessuna domanda`);
    it.questions?.forEach((q, k) => {
      if (!q.q || !Array.isArray(q.options) || q.options.length < 2) errors.push(`${it.name} #${k + 1}: domanda o risposte mancanti`);
      else if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) errors.push(`${it.name} #${k + 1}: risposta giusta non valida`);
      else if (new Set(q.options).size !== q.options.length) errors.push(`${it.name} #${k + 1}: risposte ripetute`);
    });
  });
  return errors;
}
