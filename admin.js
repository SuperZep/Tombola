// Pagina amministratori: vedere e modificare le domande delle tombole tematiche.
// Le modifiche si salvano prima come bozza in questo browser, poi con
// "Pubblica per tutti" finiscono con un commit su GitHub nei file
// data/domande.json e data/cartelle.json del sito, che ogni telefono legge
// all'avvio (vedi src/themes/edits.js e src/themes/folders.js).
// Qui si creano anche le cartelle dei temi e ci si trascinano dentro i temi.
import { THEMES, getTheme, itemSvg } from './src/themes/index.js?v=33';
import { richText, enableSayWords } from './src/themes/say.js?v=33';

enableSayWords();
import {
  readEdits, writeEdits, cleanQuestions, exportEdits, importEdits, applyEdits,
  loadSharedEdits, getSharedEdits, setSharedEdits, parseSharedFile, mergeForPublish, SHARED_FILE,
} from './src/themes/edits.js?v=33';
import {
  loadSharedFolders, getSharedFolders, setSharedFolders, exportFolders,
  readFoldersDraft, writeFoldersDraft, currentFolders, groupThemes, cleanFolders, sameFolders, newFolderId, FOLDERS_FILE,
} from './src/themes/folders.js?v=33';

const app = document.getElementById('app');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ids = Object.keys(THEMES);
const S = { theme: new URLSearchParams(location.search).get('tema') || ids[0], search: '', open: null, pubError: '' };
if (!THEMES[S.theme]) S.theme = ids[0];

let toastTimer;
function toast(msg, ms = 3000) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), ms);
}

const editedCount = (id) => getTheme(id).items.filter((it) => it.edited).length;

function matches(it, s) {
  if (!s) return true;
  const hay = [it.name, it.label ?? '', ...it.questions.flatMap((q) => [q.q, ...q.options])].join(' ').toLowerCase();
  return hay.includes(s);
}

function questionsHtml(it) {
  return it.questions.map((q, k) => `
    <div class="adm-q">
      <div class="row spread"><b>Domanda ${k + 1}</b><span class="muted small">${q.answer >= 0 ? `Giusta: ${esc(String.fromCharCode(65 + q.answer))}` : ''}</span></div>
      <p class="adm-qtext">${richText(q.q)}</p>
      <ol class="adm-opts">${q.options.map((o, i) => `<li class="${i === q.answer ? 'ok' : ''}">${esc(o)}${i === q.answer ? ' ✓' : ''}</li>`).join('')}</ol>
    </div>`).join('');
}

function editorHtml(it) {
  return `<form class="adm-edit" data-name="${esc(it.name)}">
    ${it.questions.map((q, k) => questionEditor(q, k)).join('')}
    <p><button type="button" class="secondary small" data-act="addq">+ Aggiungi domanda</button></p>
    <p class="adm-errors hidden"></p>
    <div class="row">
      <button type="submit">Salva</button>
      <button type="button" class="secondary" data-act="cancel">Annulla</button>
      ${it.edited === 'local' ? '<button type="button" class="ghost" data-act="discard">Annulla bozza</button>' : ''}
      ${same(it.questions, originalOf(it.name)) ? '' : '<button type="button" class="ghost" data-act="reset">Torna alle originali</button>'}
    </div>
  </form>`;
}

function questionEditor(q, k) {
  const opts = q.options.length ? q.options : ['', '', ''];
  return `<fieldset class="adm-q" data-q="${k}">
    <legend>Domanda ${k + 1}</legend>
    <textarea rows="2" name="q" placeholder="Testo della domanda">${esc(q.q)}</textarea>
    ${/\{[^{}|]+\|[^{}]+\}/.test(q.q) ? '<p class="muted small" style="margin:4px 0">Parole cinesi cliccabili: scrivi {caratteri|pinyin}, per esempio {猫|māo}</p>' : ''}
    <p class="muted small" style="margin:6px 0">Risposte (tocca il cerchio della risposta giusta):</p>
    <div class="adm-opts-edit">${opts.map((o, i) => optionEditor(o, i, k, i === q.answer)).join('')}</div>
    <div class="row">
      <button type="button" class="secondary small" data-act="addopt">+ Risposta</button>
      <button type="button" class="ghost small" data-act="delq">Elimina domanda</button>
    </div>
  </fieldset>`;
}

const optionEditor = (o, i, k, checked) => `<div class="adm-opt">
  <input type="radio" name="answer-${k}" value="${i}" ${checked ? 'checked' : ''} aria-label="Risposta giusta">
  <input type="text" name="opt" value="${esc(o)}" placeholder="Risposta">
  <button type="button" class="ghost small" data-act="delopt" aria-label="Elimina risposta">✕</button>
</div>`;

// Legge le domande dal modulo.
function readForm(form) {
  return [...form.querySelectorAll('fieldset.adm-q')].map((fs) => {
    const opts = [...fs.querySelectorAll('.adm-opt')];
    return {
      q: fs.querySelector('textarea').value,
      options: opts.map((o) => o.querySelector('input[name=opt]').value),
      answer: opts.findIndex((o) => o.querySelector('input[type=radio]').checked),
    };
  });
}

// Rinumera domande e radio dopo aggiunte/eliminazioni.
function renumber(form) {
  form.querySelectorAll('fieldset.adm-q').forEach((fs, k) => {
    fs.dataset.q = k;
    fs.querySelector('legend').textContent = `Domanda ${k + 1}`;
    fs.querySelectorAll('input[type=radio]').forEach((r, i) => { r.name = `answer-${k}`; r.value = i; });
  });
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const originalOf = (name) => THEMES[S.theme].items.find((it) => it.name === name).questions;
// Domande pubblicate (senza la bozza di questo browser).
const publishedOf = (name) => applyEdits(THEMES[S.theme], getSharedEdits()[S.theme], 'shared').items.find((it) => it.name === name).questions;

// Salva la bozza di un oggetto; `null` = togli la bozza (tornano le domande pubblicate).
function saveItem(name, questions) {
  const edits = readEdits();
  const te = (edits[S.theme] ??= {});
  if (questions === null || same(questions, publishedOf(name))) delete te[name];
  else te[name] = questions;
  writeEdits(edits);
}
const draftCount = () => Object.values(readEdits()).reduce((a, t) => a + Object.keys(t).length, 0);

// ----- cartelle dei temi -----
// Salva la bozza delle cartelle; se coincide con quelle pubblicate la toglie.
function saveFolders(list) {
  const clean = cleanFolders(list, ids);
  writeFoldersDraft(sameFolders(clean, getSharedFolders(), ids) ? null : clean);
}
const foldersDraft = () => readFoldersDraft() !== null;

const chipHtml = (id) => {
  const t = THEMES[id];
  return `<span class="fold-chip" data-theme="${esc(id)}"><span class="fold-grip" aria-hidden="true">⠿</span>${esc(t.emoji)} ${esc(t.name)}</span>`;
};

function foldersHtml() {
  const { folders, loose } = groupThemes(currentFolders(ids), ids);
  return `
    <p class="muted small" style="margin-top:0">Trascina i temi nelle cartelle (col dito o col mouse). In <b>Nuova partita</b> i temi si vedono raggruppati così.${foldersDraft() ? ' <em class="adm-draft">Cartelle in bozza: pubblicale in fondo alla pagina.</em>' : ''}</p>
    <div class="folds">
      ${folders.map((f, i) => `
        <div class="fold" data-folder="${esc(f.id)}">
          <div class="fold-head">
            <b>📁 ${esc(f.name)}</b><small class="muted">${f.themes.length} ${f.themes.length === 1 ? 'tema' : 'temi'}</small>
            <span class="fold-tools">
              <button type="button" class="ghost small" data-fact="up" ${i ? '' : 'disabled'} aria-label="Sposta su">↑</button>
              <button type="button" class="ghost small" data-fact="down" ${i < folders.length - 1 ? '' : 'disabled'} aria-label="Sposta giù">↓</button>
              <button type="button" class="ghost small" data-fact="rename" aria-label="Rinomina">✏️</button>
              <button type="button" class="ghost small" data-fact="del" aria-label="Elimina cartella">🗑️</button>
            </span>
          </div>
          <div class="fold-drop" data-folder="${esc(f.id)}">${f.themes.map(chipHtml).join('')}<span class="fold-empty">Trascina qui i temi</span></div>
        </div>`).join('')}
      <div class="fold loose">
        <div class="fold-head"><b>Senza cartella</b><small class="muted">si vedono fuori dalle cartelle</small></div>
        <div class="fold-drop" data-folder="">${loose.map(chipHtml).join('')}<span class="fold-empty">Tutti i temi sono in una cartella</span></div>
      </div>
    </div>
    <form class="row fold-new" id="newFolder">
      <input type="text" id="folderName" placeholder="Nome della nuova cartella" maxlength="40">
      <button type="submit" class="secondary">+ Nuova cartella</button>
    </form>
    ${foldersDraft() ? '<p><button type="button" class="ghost small" id="foldersDiscard">Annulla bozza delle cartelle</button></p>' : ''}`;
}

// Legge le cartelle dall'ordine dei temi nella pagina.
function foldersFromDom(root) {
  const names = Object.fromEntries(currentFolders(ids).map((f) => [f.id, f.name]));
  return [...root.querySelectorAll('.fold-drop[data-folder]')].filter((z) => z.dataset.folder)
    .map((z) => ({ id: z.dataset.folder, name: names[z.dataset.folder], themes: [...z.querySelectorAll('.fold-chip')].map((c) => c.dataset.theme) }));
}

// Trascinamento con i Pointer Events: funziona con mouse, dito e penna.
function bindDrag(root) {
  let drag = null;
  const zoneAt = (x, y) => document.elementFromPoint(x, y)?.closest('.fold-drop');
  const place = (zone, x, y) => {
    const chips = [...zone.querySelectorAll('.fold-chip')].filter((c) => c !== drag.chip);
    // il tema va prima del primo chip che sta "dopo" il dito (stessa riga e più a destra, o riga sotto)
    const before = chips.find((c) => {
      const r = c.getBoundingClientRect();
      return y < r.top || (y <= r.bottom && x < r.left + r.width / 2);
    });
    const ref = before ?? zone.querySelector('.fold-empty');
    if (drag.chip.parentNode !== zone || drag.chip.nextSibling !== ref) zone.insertBefore(drag.chip, ref);
  };
  let scrollTimer = null;
  const autoScroll = () => {
    if (!drag?.active) return;
    const edge = 60;
    const dy = drag.y < edge ? -12 : drag.y > innerHeight - edge ? 12 : 0;
    if (dy) {
      scrollBy(0, dy);
      const z = zoneAt(drag.x, drag.y);
      if (z) place(z, drag.x, drag.y);
    }
    scrollTimer = requestAnimationFrame(autoScroll);
  };
  // Spostare il tema nella pagina fa perdere il "pointer capture": movimenti e
  // rilascio si ascoltano quindi su tutta la finestra.
  const move = (ev) => {
    if (!drag || ev.pointerId !== drag.id) return;
    const { chip } = drag;
    drag.x = ev.clientX; drag.y = ev.clientY;
    if (!drag.active) {
      if (Math.hypot(drag.x - drag.sx, drag.y - drag.sy) < 6) return;
      drag.active = true;
      const r = chip.getBoundingClientRect();
      drag.dx = drag.sx - r.left; drag.dy = drag.sy - r.top;
      drag.ghost = chip.cloneNode(true);
      drag.ghost.classList.add('fold-ghost');
      drag.ghost.style.width = `${r.width}px`;
      document.body.append(drag.ghost);
      chip.classList.add('dragging');
      root.classList.add('fold-dragging');
      scrollTimer = requestAnimationFrame(autoScroll);
    }
    ev.preventDefault();
    drag.ghost.style.transform = `translate(${drag.x - drag.dx}px, ${drag.y - drag.dy}px)`;
    const z = zoneAt(drag.x, drag.y);
    root.querySelectorAll('.fold-drop.over').forEach((o) => { if (o !== z) o.classList.remove('over'); });
    if (z) { z.classList.add('over'); place(z, drag.x, drag.y); }
  };
  const end = (ev) => {
    if (!drag || ev.pointerId !== drag.id) return;
    const was = drag.active;
    cancelAnimationFrame(scrollTimer);
    drag.ghost?.remove();
    drag = null;
    removeEventListener('pointermove', move);
    removeEventListener('pointerup', end);
    removeEventListener('pointercancel', end);
    if (!was) { toast('Tieni premuto e trascina il tema in una cartella'); return; }
    try { saveFolders(foldersFromDom(root)); } catch (e) { toast(e.message, 5000); }
    render();
  };
  root.querySelectorAll('.fold-chip').forEach((chip) => {
    chip.addEventListener('pointerdown', (ev) => {
      if (ev.button > 0 || drag) return;
      ev.preventDefault();
      drag = { chip, id: ev.pointerId, sx: ev.clientX, sy: ev.clientY, x: ev.clientX, y: ev.clientY, active: false };
      addEventListener('pointermove', move, { passive: false });
      addEventListener('pointerup', end);
      addEventListener('pointercancel', end);
    });
  });
}

function bindFolders(root) {
  bindDrag(root);
  root.querySelector('#newFolder').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const name = root.querySelector('#folderName').value.trim();
    if (!name) { toast('Scrivi il nome della cartella'); return; }
    const list = currentFolders(ids);
    if (list.some((f) => f.name.toLowerCase() === name.toLowerCase())) { toast('Esiste già una cartella con questo nome'); return; }
    saveFolders([...list, { id: newFolderId(), name, themes: [] }]);
    render(); toast(`Cartella "${name}" creata: trascinaci dentro i temi`, 4000);
  });
  root.querySelectorAll('[data-fact]').forEach((b) => { b.onclick = () => {
    const list = currentFolders(ids);
    const i = list.findIndex((f) => f.id === b.closest('.fold').dataset.folder);
    const f = list[i];
    if (!f) return;
    const act = b.dataset.fact;
    if (act === 'up' || act === 'down') {
      const j = act === 'up' ? i - 1 : i + 1;
      [list[i], list[j]] = [list[j], list[i]];
    } else if (act === 'rename') {
      const name = prompt('Nuovo nome della cartella', f.name)?.trim();
      if (!name || name === f.name) return;
      f.name = name;
    } else if (act === 'del') {
      if (!confirm(`Eliminare la cartella "${f.name}"? I temi restano, finiscono in "Senza cartella".`)) return;
      list.splice(i, 1);
    }
    saveFolders(list); render();
  }; });
  root.querySelector('#foldersDiscard')?.addEventListener('click', () => {
    writeFoldersDraft(null); render(); toast('Bozza delle cartelle annullata');
  });
}

function bindEditor(form) {
  form.addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-act]');
    if (!btn) return;
    const act = btn.dataset.act;
    const fs = btn.closest('fieldset');
    if (act === 'addq') {
      const k = form.querySelectorAll('fieldset.adm-q').length;
      btn.parentElement.insertAdjacentHTML('beforebegin', questionEditor({ q: '', options: [], answer: -1 }, k));
      form.querySelectorAll('fieldset.adm-q')[k].querySelector('textarea').focus();
    } else if (act === 'delq') {
      if (form.querySelectorAll('fieldset.adm-q').length <= 1) { toast('Serve almeno una domanda'); return; }
      fs.remove();
    } else if (act === 'addopt') {
      const box = fs.querySelector('.adm-opts-edit');
      const k = Number(fs.dataset.q);
      box.insertAdjacentHTML('beforeend', optionEditor('', box.children.length, k, false));
      box.lastElementChild.querySelector('input[name=opt]').focus();
    } else if (act === 'delopt') {
      if (fs.querySelectorAll('.adm-opt').length <= 2) { toast('Servono almeno 2 risposte'); return; }
      btn.closest('.adm-opt').remove();
    } else if (act === 'cancel') {
      S.open = null; render();
      return;
    } else if (act === 'reset') {
      if (!confirm('Tornare alle domande originali per questo oggetto?')) return;
      saveItem(form.dataset.name, originalOf(form.dataset.name));
      S.open = null; render(); toast(draftCount() ? 'Domande originali rimesse nella bozza' : 'Domande originali ripristinate');
      return;
    } else if (act === 'discard') {
      saveItem(form.dataset.name, null);
      S.open = null; render(); toast('Bozza annullata');
      return;
    }
    renumber(form);
  });
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const { questions, errors } = cleanQuestions(readForm(form));
    const box = form.querySelector('.adm-errors');
    if (errors.length) {
      box.innerHTML = errors.map(esc).join('<br>');
      box.classList.remove('hidden');
      return;
    }
    try { saveItem(form.dataset.name, questions); } catch (e) { toast(e.message, 5000); return; }
    S.open = null; render(); toast(draftCount() ? 'Salvate nella bozza: pubblicale per tutti in fondo alla pagina' : 'Domande salvate ✓', 4000);
  });
}

function download(name, text) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ----- pubblicazione su GitHub -----
const TOKEN_KEY = 'tombola-gh-token';
const getToken = () => { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch { return ''; } };
// Modulo di GitHub già compilato: nome, proprietario, durata 1 anno, permesso Contents in scrittura.
const tokenUrl = () => `https://github.com/settings/personal-access-tokens/new?${new URLSearchParams({
  name: 'Tombola amministratori', description: 'Pubblica domande e cartelle dalla pagina admin della Tombola',
  target_name: target().owner, expires_in: '366', contents: 'write',
})}`;

// Repository e percorso del file, ricavati dall'indirizzo della pagina
// (https://<owner>.github.io/<repo>/<cartella>/admin.html).
function target() {
  const gh = location.hostname.endsWith('.github.io');
  const parts = location.pathname.split('/').filter(Boolean);
  if (parts.length && parts.at(-1).includes('.')) parts.pop();
  const owner = gh ? location.hostname.split('.')[0] : 'SuperZep';
  const repo = gh && parts.length ? parts.shift() : 'Tombola';
  return { owner, repo, dir: parts };
}

const b64encode = (str) => { const bytes = new TextEncoder().encode(str); let bin = ''; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); return btoa(bin); };
const b64decode = (b64) => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, '')), (c) => c.charCodeAt(0)));

// Errore di GitHub con il motivo e cosa fare; `status` serve a chi chiama.
async function ghError(r, file) {
  let msg = ''; try { msg = (await r.json()).message || ''; } catch { /* niente */ }
  const { owner, repo } = target();
  const hints = {
    401: 'Il token non è valido o è scaduto: rimuovilo e creane uno nuovo.',
    403: /rate limit/i.test(msg)
      ? 'GitHub ha bloccato per qualche minuto le richieste: riprova più tardi.'
      : `Il token vede il repository ma non può scriverci: nel token serve "Contents: Read and write" (e "Resource owner" ${owner}).`,
    404: `Il token non vede il repository ${owner}/${repo}: nel token scegli "Only select repositories" → ${repo} e "Resource owner" ${owner}.`,
    409: 'Il file è cambiato nel frattempo: riprova.',
    422: 'Il file è cambiato nel frattempo: riprova.',
  };
  const e = new Error(`${hints[r.status] ?? 'GitHub non ha accettato la pubblicazione.'} (${file ? `${file}: ` : ''}GitHub ${r.status}${msg ? ` «${msg}»` : ''})`);
  e.status = r.status;
  return e;
}

// Legge un file del sito su GitHub, lo trasforma con `make(testoAttuale)`
// ({ text, message }) e lo salva con un commit.
async function commitFile(file, make) {
  const { owner, repo, dir } = target();
  const api = `https://api.github.com/repos/${owner}/${repo}/contents/${[...dir, file].join('/')}`;
  const headers = { Authorization: `Bearer ${getToken()}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
  // Se nel frattempo il file è cambiato (GitHub risponde 409/422) lo rilegge e riprova.
  for (let attempt = 1; ; attempt++) {
    const r = await fetch(`${api}?t=${Date.now()}`, { headers, cache: 'no-store' });
    let sha;
    let current = '';
    if (r.ok) { const j = await r.json(); sha = j.sha; current = b64decode(j.content); } else if (r.status !== 404) throw await ghError(r, file);
    const { text, message } = make(current);
    const w = await fetch(api, { method: 'PUT', headers, body: JSON.stringify({ message, content: b64encode(text), ...(sha ? { sha } : {}) }) });
    if (w.ok) return;
    const err = await ghError(w, file);
    if (!(err.status === 409 || err.status === 422) || attempt >= 3) throw err;
    await new Promise((ok) => setTimeout(ok, 1500 * attempt));
  }
}

// Controlla subito il token appena incollato. Una scrittura vuota (senza
// contenuto) non cambia niente: GitHub risponde 422 se il token può scrivere,
// 401 se non è valido, 403/404 se può solo leggere o non vede il repository.
async function checkToken(token) {
  const { owner, repo, dir } = target();
  const api = `https://api.github.com/repos/${owner}/${repo}/contents/${[...dir, FOLDERS_FILE].join('/')}`;
  const r = await fetch(api, { method: 'PUT', headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' }, body: '{}' });
  if ([401, 403, 404].includes(r.status)) throw await ghError(r);
}

async function publishQuestions() {
  let merged;
  await commitFile(SHARED_FILE, (current) => {
    merged = mergeForPublish(THEMES, parseSharedFile(current), readEdits());
    const n = Object.values(merged).reduce((a, t) => a + Object.keys(t).length, 0);
    return { text: exportEdits(merged), message: `Domande dei quiz aggiornate dalla pagina amministratori (${n} ${n === 1 ? 'oggetto modificato' : 'oggetti modificati'})` };
  });
  return merged;
}

async function publishFolders() {
  const list = cleanFolders(readFoldersDraft() ?? [], ids);
  await commitFile(FOLDERS_FILE, () => ({
    text: exportFolders(list),
    message: `Cartelle dei temi aggiornate dalla pagina amministratori (${list.length} ${list.length === 1 ? 'cartella' : 'cartelle'})`,
  }));
  return list;
}

function publishHtml(drafts, folders) {
  const token = getToken();
  const err = S.pubError ? `<p class="adm-errors small">⚠️ ${esc(S.pubError)}</p>` : '';
  if (!token) {
    return `<p class="small">Per pubblicare serve un <b>token GitHub</b>, da creare una volta sola e incollare qui. Resta solo in questo browser: usalo sul tuo telefono, non su quelli degli altri.</p>
      <ol class="small adm-steps">
        <li>Apri <a href="${esc(tokenUrl())}" target="_blank" rel="noopener">GitHub → nuovo token</a> (devi essere entrato con il tuo account): nome, durata e permesso <b>Contents: Read and write</b> sono già compilati.</li>
        <li>Resource owner: <b>${esc(target().owner)}</b>.</li>
        <li>Repository access: <b>Only select repositories</b> → <b>${esc(target().repo)}</b> (se lasci "Public repositories" il token può solo leggere e la pubblicazione non va).</li>
        <li>Controlla che in Permissions ci sia <b>Contents: Read and write</b>, poi Generate token, copialo e incollalo qui sotto.</li>
      </ol>
      <input type="text" id="token" placeholder="github_pat_…" autocomplete="off" autocapitalize="off" spellcheck="false">
      <p><button type="button" class="secondary" id="saveToken">Salva token</button></p>${err}`;
  }
  const what = [drafts ? `${drafts} ${drafts === 1 ? 'oggetto' : 'oggetti'} con domande` : '', folders ? 'le cartelle dei temi' : ''].filter(Boolean).join(' e ');
  return `<p class="small">${what ? `<b>In bozza: ${what}</b>. Per ora valgono solo in questo browser.` : 'Nessuna bozza da pubblicare.'}</p>
    <p class="row"><button type="button" id="publish" ${what ? '' : 'disabled'}>🌍 Pubblica per tutti</button>
    <button type="button" class="ghost small" id="forgetToken">Rimuovi token</button></p>${err}`;
}

function render() {
  const theme = getTheme(S.theme);
  const totalEdited = ids.reduce((a, id) => a + editedCount(id), 0);
  const drafts = draftCount();
  const s = S.search.trim().toLowerCase();
  const list = theme.items.map((it, i) => ({ it, n: i + 1 })).filter(({ it }) => matches(it, s));
  app.innerHTML = `
    <div class="row spread"><h1 style="margin-bottom:4px">⚙️ Domande dei quiz</h1><a href="./" class="adm-back">← Tombola</a></div>
    <p class="muted small" style="margin-top:0">Qui vedi e modifichi le domande delle tombole tematiche. Quello che salvi resta <b>in bozza</b> in questo browser; con <b>Pubblica per tutti</b> (in fondo) vale per tutte le partite, circa un minuto dopo.</p>

    <div class="kinds adm-themes">${ids.map((id) => {
      const t = THEMES[id]; const e = editedCount(id);
      return `<button type="button" class="kind${id === S.theme ? ' on' : ''}" data-theme="${esc(id)}"><span class="k-ico">${esc(t.emoji)}</span><span><b>${esc(t.name)}</b><small>${t.items.length} oggetti${e ? ` · ${e} modificati` : ''}</small></span></button>`;
    }).join('')}</div>

    <div class="panel">
      <div class="row spread">
        <h2 style="margin:0">${esc(theme.emoji)} ${esc(theme.name)}</h2>
        ${editedCount(S.theme) ? '<button type="button" class="ghost small" id="resetTheme">Ripristina tutto il tema</button>' : ''}
      </div>
      <input type="text" id="search" placeholder="Cerca oggetto o domanda…" value="${esc(S.search)}" style="margin-top:10px">
      <div class="adm-items">${list.map(({ it, n }) => `
        <details class="adm-item${it.edited ? ` edited ${it.edited}` : ''}" data-name="${esc(it.name)}" ${S.open === it.name ? 'open' : ''}>
          <summary>${itemSvg(theme, n)}<span class="adm-name"><b>${n}. ${esc(it.name)}</b><small>${it.questions.length} ${it.questions.length === 1 ? 'domanda' : 'domande'}${it.edited === 'local' ? ' · <em>bozza</em>' : it.edited ? ' · <em>modificato</em>' : ''}</small></span></summary>
          <div class="adm-body">${S.open === it.name ? editorHtml(it) : `${questionsHtml(it)}<p><button type="button" class="small" data-edit="${esc(it.name)}">✏️ Modifica</button></p>`}</div>
        </details>`).join('') || '<p class="muted center">Nessun risultato</p>'}</div>
    </div>

    <div class="panel" id="folders">
      <h2 style="margin-top:0">📁 Cartelle dei temi</h2>
      ${foldersHtml()}
    </div>

    <div class="panel">
      <h2 style="margin-top:0">Pubblica per tutti</h2>
      ${publishHtml(drafts, foldersDraft())}
    </div>

    <div class="panel">
      <h2 style="margin-top:0">Copia di sicurezza</h2>
      <p class="muted small">${totalEdited ? `${totalEdited} ${totalEdited === 1 ? "oggetto ha" : "oggetti hanno"} domande diverse dalle originali. Puoi salvarle in un file e reimportarle (finiscono in bozza).` : 'Si usano le domande originali.'}</p>
      <div class="row">
        <button type="button" id="export" ${totalEdited ? '' : 'disabled'}>⬇️ Esporta modifiche</button>
        <button type="button" class="secondary" id="import">⬆️ Importa file</button>
        <input type="file" id="file" accept="application/json,.json" class="hidden">
      </div>
    </div>`;

  app.querySelectorAll('[data-theme]').forEach((b) => { b.onclick = () => {
    S.theme = b.dataset.theme; S.open = null; S.search = '';
    history.replaceState(null, '', `?tema=${encodeURIComponent(S.theme)}`);
    render();
  }; });
  const search = document.getElementById('search');
  search.oninput = () => {
    S.search = search.value;
    const pos = search.selectionStart;
    render();
    const el = document.getElementById('search'); el.focus(); el.setSelectionRange(pos, pos);
  };
  app.querySelectorAll('[data-edit]').forEach((b) => { b.onclick = () => { S.open = b.dataset.edit; render(); app.querySelector('.adm-edit textarea')?.focus(); }; });
  app.querySelectorAll('details.adm-item').forEach((d) => { d.ontoggle = () => { if (!d.open && S.open === d.dataset.name) { S.open = null; render(); } }; });
  bindFolders(document.getElementById('folders'));
  const form = app.querySelector('.adm-edit');
  if (form) bindEditor(form);
  document.getElementById('resetTheme')?.addEventListener('click', () => {
    if (!confirm(`Tornare alle domande originali per tutto il tema ${theme.name}?`)) return;
    theme.items.forEach((it) => { if (it.edited) saveItem(it.name, originalOf(it.name)); });
    S.open = null; render(); toast(draftCount() ? 'Domande originali rimesse nella bozza' : 'Tema ripristinato');
  });
  document.getElementById('export').onclick = () => download(`tombola-domande-${new Date().toISOString().slice(0, 10)}.json`, exportEdits(mergeForPublish(THEMES, getSharedEdits(), readEdits())));
  document.getElementById('saveToken')?.addEventListener('click', async (ev) => {
    const v = document.getElementById('token').value.replace(/\s/g, '');
    if (!/^(github_pat_|ghp_)[A-Za-z0-9_]{20,}$/.test(v)) { toast('Non sembra un token GitHub (inizia con github_pat_)', 4000); return; }
    ev.target.disabled = true; ev.target.textContent = 'Controllo il token…';
    try {
      await checkToken(v);
    } catch (e) {
      S.pubError = e.message; render(); return;
    }
    localStorage.setItem(TOKEN_KEY, v); S.pubError = ''; render(); toast('Token salvato in questo browser');
  });
  document.getElementById('forgetToken')?.addEventListener('click', () => {
    if (!confirm('Rimuovere il token da questo browser?')) return;
    localStorage.removeItem(TOKEN_KEY); S.pubError = ''; render();
  });
  document.getElementById('publish')?.addEventListener('click', async (ev) => {
    const nq = draftCount();
    const nf = foldersDraft();
    if (!confirm(`Pubblicare per tutti ${[nq ? `le domande in bozza (${nq} ${nq === 1 ? 'oggetto' : 'oggetti'})` : '', nf ? 'le cartelle dei temi' : ''].filter(Boolean).join(' e ')}?`)) return;
    ev.target.disabled = true; ev.target.textContent = 'Pubblico…';
    try {
      if (nq) { setSharedEdits(await publishQuestions()); writeEdits({}); }
      if (nf) { setSharedFolders(await publishFolders()); writeFoldersDraft(null); }
      S.pubError = ''; render();
      toast('Pubblicato ✓ Tra circa un minuto vale per tutti', 5000);
    } catch (e) {
      // Un errore di rete (niente risposta da GitHub) non ha lo status.
      S.pubError = e.status ? e.message : `Non riesco a raggiungere GitHub: controlla la connessione e riprova. (${e.message})`;
      render(); document.querySelector('.adm-errors')?.scrollIntoView({ block: 'center' });
    }
  });
  const file = document.getElementById('file');
  document.getElementById('import').onclick = () => file.click();
  file.onchange = async () => {
    const f = file.files[0];
    if (!f) return;
    try {
      const { edits, problems } = importEdits(await f.text(), THEMES);
      const n = Object.values(edits).reduce((a, t) => a + Object.keys(t).length, 0);
      if (!n) throw new Error(problems[0] ?? 'Nel file non ci sono modifiche');
      if (!confirm(`Importare le domande di ${n} oggetti? Sostituiscono quelle attuali degli stessi oggetti.`)) return;
      const cur = readEdits();
      for (const [id, items] of Object.entries(edits)) Object.assign((cur[id] ??= {}), items);
      writeEdits(cur);
      render();
      toast(`Importati ${n} oggetti${problems.length ? ` (${problems.length} scartati)` : ''} ✓`, 4000);
    } catch (e) { toast(e.message, 5000); }
  };
}

Promise.all([loadSharedEdits(), loadSharedFolders()]).then(render);
