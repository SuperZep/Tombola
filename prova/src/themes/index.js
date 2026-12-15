// Registro dei temi della tombola tematica.
// Per aggiungere un tema: crea un file come informatica.js (id, name, emoji,
// description, items: [{ name, art, questions: [{ q, options, answer }] }])
// e aggiungilo a THEMES qui sotto. Ogni oggetto prende il posto di un numero:
// l'oggetto in posizione i della lista è il "numero" i + 1.
// Servono almeno 9 × righe oggetti e, per ognuno, almeno una domanda
// (meglio due: il secondo tentativo usa una domanda diversa).
import informatica from './informatica.js?v=8';

export const THEMES = Object.freeze({ [informatica.id]: informatica });

export const MAX_TRIES = 2; // al secondo errore la cartella esplode

export function getTheme(id) {
  return (id && THEMES[id]) || null;
}

export function themeItem(theme, n) {
  return theme?.items[n - 1] ?? null;
}

export function itemSvg(theme, n, cls = '') {
  const it = themeItem(theme, n);
  if (!it) return '';
  return `<svg class="art ${cls}" viewBox="0 0 64 64" role="img" aria-label="${it.name.replace(/"/g, '&quot;')}">${it.art}</svg>`;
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
    if (!it.questions?.length) errors.push(`${it.name}: nessuna domanda`);
    it.questions?.forEach((q, k) => {
      if (!q.q || !Array.isArray(q.options) || q.options.length < 2) errors.push(`${it.name} #${k + 1}: domanda o risposte mancanti`);
      else if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) errors.push(`${it.name} #${k + 1}: risposta giusta non valida`);
      else if (new Set(q.options).size !== q.options.length) errors.push(`${it.name} #${k + 1}: risposte ripetute`);
    });
  });
  return errors;
}
