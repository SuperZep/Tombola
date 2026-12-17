// Parole delle lingue straniere nei temi: nel testo delle domande una parola cinese
// si scrive {caratteri|pinyin}. Nel gioco diventa una parola cliccabile: toccandola
// compare sopra il pinyin con gli accenti dei toni e il telefono la pronuncia.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const WORD = /\{([^{}|]+)\|([^{}|]+)\}/g;

// parola cliccabile; py = pinyin (facoltativo), lang = lingua della voce
export function sayHtml(word, py = '', lang = 'zh-CN') {
  const w = esc(word);
  return py
    ? `<ruby class="say zh" role="button" tabindex="0" data-say="${w}" data-lang="${esc(lang)}" title="Tocca per il pinyin">${w}<rt>${esc(py)}</rt></ruby>`
    : `<span class="say" role="button" tabindex="0" data-say="${w}" data-lang="${esc(lang)}" title="Tocca per sentirla">${w}</span>`;
}

// testo (già da mostrare in HTML) con le parole {caratteri|pinyin} cliccabili
export function richText(s) {
  let out = '';
  let at = 0;
  for (const m of String(s).matchAll(WORD)) {
    out += esc(s.slice(at, m.index)) + sayHtml(m[1], m[2]);
    at = m.index + m[0].length;
  }
  return out + esc(String(s).slice(at));
}

// testo semplice, senza il pinyin (per i titoli, i messaggi e le ricerche)
export const plainText = (s) => String(s).replace(WORD, '$1');

// pronuncia una parola con la voce del telefono, nella lingua giusta
export function sayWord(word, lang) {
  if (!('speechSynthesis' in globalThis)) return;
  const u = new SpeechSynthesisUtterance(word);
  u.lang = lang;
  u.rate = 0.75;
  const v = speechSynthesis.getVoices().find((x) => x.lang?.replace('_', '-').toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
  if (v) u.voice = v;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

// un solo ascoltatore per tutta la pagina: tocco = mostra il pinyin e pronuncia
export function enableSayWords(root = document) {
  const go = (el, e) => {
    e.preventDefault();
    e.stopPropagation();
    el.classList.add('show');
    sayWord(el.dataset.say, el.dataset.lang || 'zh-CN');
  };
  root.addEventListener('click', (e) => {
    const el = e.target.closest?.('.say');
    if (el) go(el, e);
  }, true);
  root.addEventListener('keydown', (e) => {
    const el = e.target.closest?.('.say');
    if (el && (e.key === 'Enter' || e.key === ' ')) go(el, e);
  });
}
