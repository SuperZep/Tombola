// Domande modificate dalla pagina amministratori (admin.html).
// Si salvano nel browser (localStorage) di chi le modifica: le domande ai
// giocatori le manda il telefono del master, quindi basta che le modifiche
// siano su quel telefono. Si possono esportare e importare come file JSON.
//
// Formato: { [idTema]: { [nomeOggetto]: [ { q, options, answer }, … ] } }
// Le chiavi sono i nomi degli oggetti, così restano valide anche se
// l'ordine degli oggetti nel tema cambia.

export const EDITS_KEY = 'tombola-quiz-edits';
export const EDITS_FORMAT = 'tombola-quiz-edits/1';

const storage = () => { try { return globalThis.localStorage ?? null; } catch { return null; } };

export function readEditsRaw() {
  try { return storage()?.getItem(EDITS_KEY) ?? null; } catch { return null; }
}

export function parseEdits(raw) {
  try {
    const e = JSON.parse(raw);
    return e && typeof e === 'object' && !Array.isArray(e) ? e : {};
  } catch { return {}; }
}

export const readEdits = () => parseEdits(readEditsRaw());

export function writeEdits(edits) {
  const clean = Object.fromEntries(Object.entries(edits).filter(([, v]) => v && Object.keys(v).length));
  const s = storage();
  if (!s) throw new Error('Questo browser non permette di salvare');
  if (Object.keys(clean).length) s.setItem(EDITS_KEY, JSON.stringify(clean));
  else s.removeItem(EDITS_KEY);
}

// Pulisce una lista di domande (spazi, risposte vuote) e restituisce
// { questions, errors }. Le domande completamente vuote vengono scartate.
export function cleanQuestions(list) {
  const errors = [];
  const questions = [];
  (Array.isArray(list) ? list : []).forEach((raw, k) => {
    const q = String(raw?.q ?? '').trim();
    const opts = (Array.isArray(raw?.options) ? raw.options : []).map((o) => String(o ?? '').trim());
    if (!q && opts.every((o) => !o)) return;
    const n = k + 1;
    let answer = Number.isInteger(raw?.answer) ? raw.answer : -1;
    const kept = [];
    opts.forEach((o, i) => {
      if (!o) { if (i < answer) answer--; else if (i === answer) answer = -1; return; }
      kept.push(o);
    });
    if (!q) errors.push(`Domanda ${n}: manca il testo`);
    if (kept.length < 2) errors.push(`Domanda ${n}: servono almeno 2 risposte`);
    else if (new Set(kept.map((o) => o.toLowerCase())).size !== kept.length) errors.push(`Domanda ${n}: ci sono risposte ripetute`);
    if (answer < 0 || answer >= kept.length) errors.push(`Domanda ${n}: scegli la risposta giusta`);
    questions.push({ q, options: kept, answer });
  });
  if (!questions.length) errors.push('Serve almeno una domanda');
  return { questions, errors };
}

const sameQuestions = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// Restituisce il tema con le domande modificate al posto delle originali
// (lo stesso oggetto se non c'è niente da cambiare). Le modifiche non valide
// o di oggetti che non esistono più vengono ignorate.
export function applyEdits(theme, themeEdits) {
  if (!theme || !themeEdits || typeof themeEdits !== 'object') return theme;
  let changed = false;
  const items = theme.items.map((it) => {
    const e = themeEdits[it.name];
    if (!e) return it;
    const { questions, errors } = cleanQuestions(e);
    if (errors.length || sameQuestions(questions, it.questions)) return it;
    changed = true;
    return { ...it, questions, edited: true };
  });
  return changed ? Object.freeze({ ...theme, items }) : theme;
}

// File di esportazione: solo le modifiche, con data e formato.
export function exportEdits(edits) {
  return JSON.stringify({ format: EDITS_FORMAT, saved: new Date().toISOString(), edits }, null, 2);
}

// Legge un file esportato e restituisce le modifiche valide per i temi
// conosciuti, più l'elenco dei problemi trovati.
export function importEdits(text, themes) {
  let data;
  try { data = JSON.parse(text); } catch { throw new Error('Il file non è un JSON valido'); }
  if (data?.format !== EDITS_FORMAT || !data.edits || typeof data.edits !== 'object') throw new Error('Il file non contiene domande della Tombola');
  const out = {};
  const problems = [];
  for (const [id, items] of Object.entries(data.edits)) {
    const theme = themes[id];
    if (!theme) { problems.push(`Tema sconosciuto: ${id}`); continue; }
    for (const [name, list] of Object.entries(items ?? {})) {
      if (!theme.items.some((it) => it.name === name)) { problems.push(`${theme.name}: oggetto sconosciuto "${name}"`); continue; }
      const { questions, errors } = cleanQuestions(list);
      if (errors.length) { problems.push(`${theme.name} · ${name}: ${errors[0]}`); continue; }
      (out[id] ??= {})[name] = questions;
    }
  }
  return { edits: out, problems };
}
