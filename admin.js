// Pagina amministratori: vedere e modificare le domande delle tombole tematiche.
// Le modifiche restano nel browser di questo telefono/PC (vedi src/themes/edits.js):
// valgono nelle partite condotte da qui e si possono esportare/importare.
import { THEMES, getTheme, itemSvg } from './src/themes/index.js?v=17';
import { readEdits, writeEdits, cleanQuestions, exportEdits, importEdits } from './src/themes/edits.js?v=17';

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
      ${it.edited ? '<button type="button" class="ghost" data-act="reset">Ripristina originale</button>' : ''}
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

function saveItem(name, questions) {
  const theme = THEMES[S.theme];
  const orig = theme.items.find((it) => it.name === name);
  const edits = readEdits();
  const te = (edits[S.theme] ??= {});
  if (questions === null || JSON.stringify(questions) === JSON.stringify(orig.questions)) delete te[name];
  else te[name] = questions;
  writeEdits(edits);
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
      saveItem(form.dataset.name, null);
      S.open = null; render(); toast('Domande originali ripristinate');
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
    S.open = null; render(); toast('Domande salvate ✓');
  });
}

function download(name, text) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function render() {
  const theme = getTheme(S.theme);
  const totalEdited = ids.reduce((a, id) => a + editedCount(id), 0);
  const s = S.search.trim().toLowerCase();
  const list = theme.items.map((it, i) => ({ it, n: i + 1 })).filter(({ it }) => matches(it, s));
  app.innerHTML = `
    <div class="row spread"><h1 style="margin-bottom:4px">⚙️ Domande dei quiz</h1><a href="./" class="adm-back">← Tombola</a></div>
    <p class="muted small" style="margin-top:0">Qui vedi e modifichi le domande delle tombole tematiche. Le modifiche si salvano <b>in questo browser</b> e valgono nelle partite che conduci da qui (le domande ai giocatori le manda il telefono del master). Per usarle su un altro telefono esporta il file e importalo lì.</p>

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
        <details class="adm-item${it.edited ? ' edited' : ''}" data-name="${esc(it.name)}" ${S.open === it.name ? 'open' : ''}>
          <summary>${itemSvg(theme, n)}<span class="adm-name"><b>${n}. ${esc(it.name)}</b><small>${it.questions.length} ${it.questions.length === 1 ? 'domanda' : 'domande'}${it.edited ? ' · <em>modificato</em>' : ''}</small></span></summary>
          <div class="adm-body">${S.open === it.name ? editorHtml(it) : `${questionsHtml(it)}<p><button type="button" class="small" data-edit="${esc(it.name)}">✏️ Modifica</button></p>`}</div>
        </details>`).join('') || '<p class="muted center">Nessun risultato</p>'}</div>
    </div>

    <div class="panel">
      <h2 style="margin-top:0">Salva e trasferisci</h2>
      <p class="muted small">${totalEdited ? `${totalEdited} oggetti con domande modificate in questo browser.` : 'Nessuna modifica in questo browser: si usano le domande originali.'}</p>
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
    const e = readEdits(); delete e[S.theme]; writeEdits(e); S.open = null; render(); toast('Tema ripristinato');
  });
  document.getElementById('export').onclick = () => download(`tombola-domande-${new Date().toISOString().slice(0, 10)}.json`, exportEdits(readEdits()));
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

render();
