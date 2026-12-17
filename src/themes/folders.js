// Cartelle delle tombole tematiche, decise dalla pagina amministratori.
// Come per le domande (vedi edits.js) ci sono due livelli:
// - "condivise": il file data/cartelle.json del sito, pubblicato dalla pagina
//   admin con un commit su GitHub; ogni telefono lo legge all'avvio.
// - "bozza": le modifiche non ancora pubblicate, nel localStorage del browser
//   dell'amministratore (valgono già in quel browser).
//
// Formato: { format, saved, folders: [ { id, name, themes: [idTema, …] }, … ] }
// L'ordine delle cartelle e dei temi dentro le cartelle è quello mostrato.
// I temi che non sono in nessuna cartella si vedono a parte ("Senza cartella").

export const FOLDERS_KEY = 'tombola-folders-draft';
export const FOLDERS_FORMAT = 'tombola-folders/1';
export const FOLDERS_FILE = 'data/cartelle.json';

let shared = [];
export const getSharedFolders = () => shared;
export function setSharedFolders(list) { shared = Array.isArray(list) ? list : []; }

// Tiene solo cartelle e temi validi: niente temi sconosciuti o ripetuti,
// nomi puliti, id unici.
export function cleanFolders(list, themeIds) {
  const known = new Set(themeIds);
  const seen = new Set();
  const ids = new Set();
  const out = [];
  for (const f of Array.isArray(list) ? list : []) {
    const name = String(f?.name ?? '').trim().slice(0, 40);
    if (!name) continue;
    const base = String(f?.id ?? '').trim().slice(0, 40) || `c${out.length + 1}`;
    let id = base;
    for (let k = 2; ids.has(id); k++) id = `${base}-${k}`;
    ids.add(id);
    const themes = [];
    for (const t of Array.isArray(f?.themes) ? f.themes : []) {
      if (known.has(t) && !seen.has(t)) { seen.add(t); themes.push(t); }
    }
    out.push({ id, name, themes });
  }
  return out;
}

export function newFolderId() {
  return `c${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`;
}

// Raggruppa i temi per la visualizzazione: { folders: [{ …, themes }], loose: [idTema] }.
// Le cartelle vuote restano (l'admin le vuole vedere), il gioco le può saltare.
export function groupThemes(folders, themeIds) {
  const clean = cleanFolders(folders, themeIds);
  const inFolder = new Set(clean.flatMap((f) => f.themes));
  return { folders: clean, loose: themeIds.filter((t) => !inFolder.has(t)) };
}

export function parseFoldersFile(text) {
  try {
    const d = JSON.parse(text);
    return d?.format === FOLDERS_FORMAT && Array.isArray(d.folders) ? d.folders : [];
  } catch { return []; }
}

export function exportFolders(folders) {
  return JSON.stringify({ format: FOLDERS_FORMAT, saved: new Date().toISOString(), folders }, null, 2);
}

export async function loadSharedFolders(base = './', ms = 4000) {
  try {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), ms);
    const r = await fetch(`${base}${FOLDERS_FILE}?t=${Date.now()}`, { cache: 'no-store', signal: ctl.signal });
    clearTimeout(timer);
    if (r.ok) setSharedFolders(parseFoldersFile(await r.text()));
  } catch { /* senza file nessuna cartella */ }
  return shared;
}

// ----- bozza nel browser -----
const storage = () => { try { return globalThis.localStorage ?? null; } catch { return null; } };

// null = nessuna bozza (si usano le cartelle pubblicate).
export function readFoldersDraft() {
  try {
    const raw = storage()?.getItem(FOLDERS_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    return Array.isArray(d) ? d : null;
  } catch { return null; }
}

export function writeFoldersDraft(list) {
  const s = storage();
  if (!s) throw new Error('Questo browser non permette di salvare');
  if (list === null) s.removeItem(FOLDERS_KEY);
  else s.setItem(FOLDERS_KEY, JSON.stringify(list));
}

// Cartelle in uso in questo browser: la bozza se c'è, altrimenti le pubblicate.
export const currentFolders = (themeIds) => cleanFolders(readFoldersDraft() ?? shared, themeIds);

export const sameFolders = (a, b, themeIds) => JSON.stringify(cleanFolders(a, themeIds)) === JSON.stringify(cleanFolders(b, themeIds));
