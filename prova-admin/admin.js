// Pagina amministratori: vedere e modificare le domande delle tombole tematiche.
// Le modifiche si salvano prima come bozza in questo browser, poi con
// "Pubblica per tutti" finiscono con un commit su GitHub nel file
// data/domande.json del sito, che ogni telefono legge all'avvio
// (vedi src/themes/edits.js).
import { THEMES, getTheme, itemSvg } from './src/themes/index.js?v=17';
import {
  readEdits, writeEdits, cleanQuestions, exportEdits, importEdits, applyEdits,
  loadSharedEdits, getSharedEdits, setSharedEdits, parseSharedFile, mergeForPublish, SHARED_FILE,
} from './src/themes/edits.js?v=17';

const app = document.getElementById('app');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ids = Object.keys(THEMES);
const S = { theme: new URLSearchParams(location.search).get('tema') || ids[0], search: '', open: null };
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
      <p class="adm-qtext">${esc(q.q)}</p>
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
const TOKEN_URL = 'https://github.com/settings/personal-access-tokens/new';

// Repository e percorso del file, ricavati dall'indirizzo della pagina
// (https://<owner>.github.io/<repo>/<cartella>/admin.html).
function target() {
  const gh = location.hostname.endsWith('.github.io');
  const parts = location.pathname.split('/').filter(Boolean);
  if (parts.length && parts.at(-1).includes('.')) parts.pop();
  const owner = gh ? location.hostname.split('.')[0] : 'SuperZep';
  const repo = gh && parts.length ? parts.shift() : 'Tombola';
  return { owner, repo, path: [...parts, SHARED_FILE].join('/') };
}

const b64encode = (str) => { const bytes = new TextEncoder().encode(str); let bin = ''; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); return btoa(bin); };
const b64decode = (b64) => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, '')), (c) => c.charCodeAt(0)));

async function ghError(r) {
  if (r.status === 401) return new Error('Token non valido o scaduto: creane uno nuovo');
  if (r.status === 403 || r.status === 404) return new Error('Il token non può scrivere nel repository: controlla repository e permesso "Contents: Read and write"');
  if (r.status === 409 || r.status === 422) return new Error('Il file è cambiato nel frattempo: riprova');
  let msg = ''; try { msg = (await r.json()).message; } catch { /* niente */ }
  return new Error(`GitHub ha risposto ${r.status}${msg ? `: ${msg}` : ''}`);
}

async function publish() {
  const { owner, repo, path } = target();
  const api = `https://api.github.com/repos/${owner}/${repo}/contents/${path}`;
  const headers = { Authorization: `Bearer ${getToken()}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
  const r = await fetch(api, { headers, cache: 'no-store' });
  let sha;
  let current = {};
  if (r.ok) { const j = await r.json(); sha = j.sha; current = parseSharedFile(b64decode(j.content)); } else if (r.status !== 404) throw await ghError(r);
  const merged = mergeForPublish(THEMES, current, readEdits());
  const n = Object.values(merged).reduce((a, t) => a + Object.keys(t).length, 0);
  const w = await fetch(api, {
    method: 'PUT',
    headers,
    body: JSON.stringify({ message: `Domande dei quiz aggiornate dalla pagina amministratori (${n} ${n === 1 ? "oggetto modificato" : "oggetti modificati"})`, content: b64encode(exportEdits(merged)), ...(sha ? { sha } : {}) }),
  });
  if (!w.ok) throw await ghError(w);
  return merged;
}

function publishHtml(drafts) {
  const token = getToken();
  if (!token) {
    return `<p class="small">Per pubblicare serve un <b>token GitHub</b>, da creare una volta sola e incollare qui. Resta solo in questo browser: usalo sul tuo telefono, non su quelli degli altri.</p>
      <ol class="small adm-steps">
        <li>Apri <a href="${TOKEN_URL}" target="_blank" rel="noopener">GitHub → nuovo token</a> (devi essere entrato con il tuo account).</li>
        <li>Nome: <i>Tombola domande</i>; scadenza a piacere.</li>
        <li>Repository access: <b>Only select repositories</b> → <b>${esc(target().repo)}</b>.</li>
        <li>Permissions → Repository permissions → <b>Contents: Read and write</b>.</li>
        <li>Generate token, copialo e incollalo qui sotto.</li>
      </ol>
      <input type="text" id="token" placeholder="github_pat_…" autocomplete="off" autocapitalize="off" spellcheck="false">
      <p><button type="button" class="secondary" id="saveToken">Salva token</button></p>`;
  }
  return `<p class="small">${drafts ? `<b>${drafts} ${drafts === 1 ? 'oggetto' : 'oggetti'} in bozza</b>: per ora valgono solo nelle partite condotte da questo browser.` : 'Nessuna bozza da pubblicare.'}</p>
    <p class="row"><button type="button" id="publish" ${drafts ? '' : 'disabled'}>🌍 Pubblica per tutti</button>
    <button type="button" class="ghost small" id="forgetToken">Rimuovi token</button></p>`;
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

    <div class="panel">
      <h2 style="margin-top:0">Pubblica per tutti</h2>
      ${publishHtml(drafts)}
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
  const form = app.querySelector('.adm-edit');
  if (form) bindEditor(form);
  document.getElementById('resetTheme')?.addEventListener('click', () => {
    if (!confirm(`Tornare alle domande originali per tutto il tema ${theme.name}?`)) return;
    theme.items.forEach((it) => { if (it.edited) saveItem(it.name, originalOf(it.name)); });
    S.open = null; render(); toast(draftCount() ? 'Domande originali rimesse nella bozza' : 'Tema ripristinato');
  });
  document.getElementById('export').onclick = () => download(`tombola-domande-${new Date().toISOString().slice(0, 10)}.json`, exportEdits(mergeForPublish(THEMES, getSharedEdits(), readEdits())));
  document.getElementById('saveToken')?.addEventListener('click', () => {
    const v = document.getElementById('token').value.trim();
    if (!/^(github_pat_|ghp_)[A-Za-z0-9_]{20,}$/.test(v)) { toast('Non sembra un token GitHub (inizia con github_pat_)', 4000); return; }
    localStorage.setItem(TOKEN_KEY, v); render(); toast('Token salvato in questo browser');
  });
  document.getElementById('forgetToken')?.addEventListener('click', () => {
    if (!confirm('Rimuovere il token da questo browser?')) return;
    localStorage.removeItem(TOKEN_KEY); render();
  });
  document.getElementById('publish')?.addEventListener('click', async (ev) => {
    if (!confirm(`Pubblicare le domande in bozza (${draftCount()} oggetti) per tutti?`)) return;
    ev.target.disabled = true; ev.target.textContent = 'Pubblico…';
    try {
      setSharedEdits(await publish());
      writeEdits({});
      render();
      toast('Pubblicato ✓ Tra circa un minuto vale per tutti', 5000);
    } catch (e) { toast(e.message, 6000); render(); }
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

loadSharedEdits().then(render);
