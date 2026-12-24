import { test } from 'node:test';
import assert from 'node:assert/strict';
import { THEMES, checkTheme, pickQuestion, questionView, isCorrect, getTheme, MAX_TRIES } from '../src/themes/index.js';
import { generateCards, computeMarkWins, prizesFor, cardNumbers, validateConfig } from '../src/tombola.js';

test('tutti i temi sono ben formati', () => {
  assert.ok(Object.keys(THEMES).length >= 1);
  for (const t of Object.values(THEMES)) assert.deepEqual(checkTheme(t), [], t.id);
});

test('tema informatica: 36 componenti, due domande ciascuno', () => {
  const t = getTheme('informatica');
  assert.equal(t.items.length, 36);
  for (const it of t.items) assert.ok(it.questions.length >= 2, it.name);
  assert.equal(getTheme('nessuno'), null);
  assert.equal(MAX_TRIES, 2);
});

test('cartelle tematiche classiche (3 righe, 15 caselle) si generano', () => {
  const t = getTheme('informatica');
  validateConfig({ total: t.items.length, rows: 3, perCard: 15 });
  const cards = generateCards(20, t.items.length, [], { rows: 3, perCard: 15 });
  for (const g of cards) for (const n of cardNumbers(g)) assert.ok(n >= 1 && n <= 36);
});

test('domanda: il secondo tentativo usa una domanda diversa e le risposte si controllano', () => {
  const item = getTheme('informatica').items[0];
  for (let k = 0; k < 50; k++) {
    const a = pickQuestion(item);
    const b = pickQuestion(item, a.q);
    assert.notEqual(a.q, b.q);
    const view = questionView(item, b);
    const right = item.questions[b.q].options[item.questions[b.q].answer];
    const choice = view.options.indexOf(right);
    assert.ok(isCorrect(item, b, choice));
    for (let i = 0; i < view.options.length; i++) if (i !== choice) assert.ok(!isCorrect(item, b, i));
  }
});

test('premi tematici: contano solo le caselle chiuse, in ordine di chiusura', () => {
  const g1 = [[1, 5, null], [9, null, 13]];
  const g2 = [[2, 6, null], [10, null, 14]];
  const cards = [{ id: 'a', playerId: 'p1', grid: g1 }, { id: 'b', playerId: 'p2', grid: g2 }];
  const prizes = prizesFor({ rows: 2, perCard: 4 });
  let w = computeMarkWins(cards, [{ cardId: 'a', n: 1 }, { cardId: 'b', n: 2 }], prizes);
  assert.equal(w.r2, null);
  w = computeMarkWins(cards, [{ cardId: 'a', n: 1 }, { cardId: 'b', n: 2 }, { cardId: 'b', n: 6 }, { cardId: 'a', n: 5 }], prizes);
  assert.deepEqual(w.r2.winners, [{ cardId: 'b', playerId: 'p2' }]);
  assert.equal(w.r2.number, 6);
  assert.equal(w.tombola, null);
  w = computeMarkWins(cards, [{ cardId: 'a', n: 1 }, { cardId: 'a', n: 5 }, { cardId: 'a', n: 9 }, { cardId: 'a', n: 13 }], prizes);
  assert.equal(w.tombola.winners[0].cardId, 'a');
  assert.equal(w.r2.atDraw, 2);
});

test('ogni oggetto ha la sua immagine PNG', async () => {
  const { existsSync } = await import('node:fs');
  for (const t of Object.values(THEMES)) {
    if (!t.images) continue;
    t.items.forEach((_, i) => {
      const f = new URL(`../${t.images}/${String(i + 1).padStart(2, '0')}.png`, import.meta.url);
      assert.ok(existsSync(f), f.pathname);
    });
  }
});

// stesso modulo (con ?v) usato da src/themes/index.js
import { applyEdits, cleanQuestions, exportEdits, importEdits } from '../src/themes/edits.js?v=36';
import { pickValid } from '../src/themes/index.js';

test('domande modificate: pulizia e controlli', () => {
  const { questions, errors } = cleanQuestions([{ q: ' Quanto fa 2+2? ', options: ['3', '', ' 4 ', '5'], answer: 2 }, { q: '', options: ['', ''], answer: -1 }]);
  assert.deepEqual(errors, []);
  assert.deepEqual(questions, [{ q: 'Quanto fa 2+2?', options: ['3', '4', '5'], answer: 1 }]);
  assert.ok(cleanQuestions([{ q: 'x', options: ['a', 'b'], answer: -1 }]).errors.length);
  assert.ok(cleanQuestions([{ q: 'x', options: ['a', 'A'], answer: 0 }]).errors.length);
  assert.ok(cleanQuestions([{ q: 'x', options: ['a', ''], answer: 0 }]).errors.length);
  assert.ok(cleanQuestions([]).errors.length);
});

test('domande modificate: si applicano al tema senza toccare l\'originale', () => {
  const t = THEMES.informatica;
  const name = t.items[0].name;
  const qs = [{ q: 'Nuova?', options: ['Sì', 'No'], answer: 0 }];
  const t2 = applyEdits(t, { [name]: qs, 'Non esiste': qs, [t.items[1].name]: [{ q: '', options: [], answer: 0 }] });
  assert.deepEqual(t2.items[0].questions, qs);
  assert.ok(t2.items[0].edited);
  assert.equal(t2.items[1], t.items[1]);
  assert.notDeepEqual(t.items[0].questions, qs);
  assert.equal(applyEdits(t, {}), t);
  assert.deepEqual(checkTheme(t2), []);
  // una domanda scelta prima della modifica non è più valida
  assert.ok(pickValid(t.items[0], { q: 1, order: [0, 1, 2] }));
  assert.ok(!pickValid(t2.items[0], { q: 1, order: [0, 1, 2] }));
  assert.ok(!pickValid(t2.items[0], { q: 0, order: [0, 1, 2] }));
  assert.ok(pickValid(t2.items[0], pickQuestion(t2.items[0])));
});

test('domande modificate: esporta e importa', () => {
  const name = THEMES.musica.items[3].name;
  const edits = { musica: { [name]: [{ q: 'Domanda?', options: ['A', 'B', 'C'], answer: 2 }] }, boh: { x: [] } };
  const { edits: back, problems } = importEdits(exportEdits(edits), THEMES);
  assert.deepEqual(back, { musica: edits.musica });
  assert.equal(problems.length, 1);
  assert.throws(() => importEdits('{"a":1}', THEMES));
  assert.throws(() => importEdits('non json', THEMES));
});

import { mergeForPublish, setSharedEdits, parseSharedFile } from '../src/themes/edits.js?v=36';

test('domande pubblicate: unione con la bozza e livelli', () => {
  const t = THEMES.cinema;
  const [a, b, c] = t.items.map((it) => it.name);
  const qa = [{ q: 'A?', options: ['1', '2'], answer: 1 }];
  const qb = [{ q: 'B?', options: ['1', '2'], answer: 0 }];
  const shared = { cinema: { [a]: qa, [b]: qb } };
  // la bozza cambia c e riporta b all'originale
  const merged = mergeForPublish(THEMES, shared, { cinema: { [c]: qa, [b]: t.items[1].questions }, boh: { x: qa } });
  assert.deepEqual(merged, { cinema: { [a]: qa, [c]: qa } });
  assert.deepEqual(parseSharedFile(exportEdits(merged)), merged);
  assert.deepEqual(parseSharedFile('{}'), {});
  setSharedEdits(shared);
  const g = getTheme('cinema');
  assert.deepEqual(g.items[0].questions, qa);
  assert.equal(g.items[0].edited, 'shared');
  assert.equal(g.items[2].edited, undefined);
  setSharedEdits({});
  assert.deepEqual(getTheme('cinema').items[0].questions, t.items[0].questions);
});

import { richText, plainText } from '../src/themes/say.js?v=36';

test('temi delle lingue: russo e cinese con 36 parole e due domande', () => {
  for (const id of ['russo', 'cinese']) {
    const t = getTheme(id);
    assert.equal(t.items.length, 36, id);
    assert.ok(t.lang, id);
    for (const it of t.items) {
      assert.ok(it.questions.length >= 2, it.name);
      assert.ok(it.it, `${it.name}: manca il significato`);
    }
  }
  for (const it of getTheme('cinese').items) {
    assert.ok(it.py, `${it.name}: manca il pinyin`);
    for (const q of it.questions) {
      // le parentesi graffe servono solo per le parole {caratteri|pinyin}
      assert.equal(q.q.replace(/\{[^{}|]+\|[^{}|]+\}/g, '').match(/[{}|]/), null, q.q);
      // ogni carattere cinese della domanda è in una parola cliccabile
      assert.equal(q.q.replace(/\{[^{}|]+\|[^{}|]+\}/g, '').match(/\p{Script=Han}/u), null, q.q);
      // niente cinese nelle risposte: toccare un bottone vale come risposta
      for (const o of q.options) assert.equal(o.match(/\p{Script=Han}/u), null, o);
    }
  }
});

test('parole cinesi cliccabili nel testo delle domande', () => {
  const html = richText('Cosa vuol dire {我|wǒ}{爱|ài} <b>?');
  assert.match(html, /<ruby class="say zh"[^>]*data-say="我"[^>]*>我<rt>wǒ<\/rt><\/ruby>/);
  assert.match(html, /data-say="爱"/);
  assert.ok(html.includes('&lt;b&gt;?'));
  assert.equal(plainText('Cosa vuol dire {我|wǒ}{爱|ài}?'), 'Cosa vuol dire 我爱?');
  assert.equal(richText('nessuna parola'), 'nessuna parola');
});

import { pronHtml } from '../src/themes/say.js?v=36';

test('tema pronuncia inglese: tre trascrizioni per parola, ascolto solo dopo la risposta', () => {
  const t = getTheme('inglese-pronuncia');
  assert.equal(t.items.length, 36);
  assert.equal(t.speech, 'en-GB');
  assert.equal(t.lang, undefined); // con lang la parola si sentirebbe prima di rispondere
  const words = new Set();
  for (const it of t.items) {
    assert.ok(it.it, `${it.name}: manca il significato`);
    assert.equal(it.label.replaceAll('\u00AD', ''), it.name);
    assert.equal(it.questions.length, 2, it.name);
    for (const q of it.questions) {
      const word = q.q.match(/«([^»]+)»/)?.[1];
      assert.ok(word && !words.has(word), q.q);
      words.add(word);
      assert.equal(q.options.length, 3, q.q);
      for (const o of q.options) assert.match(o, /^\/[ˈˌa-zæɑɒɔəɛɜɡɪŋʃʊʌʒθð ː]+\/$/, o);
      assert.match(pronHtml(t, q.q, q.options[0]), new RegExp(`data-say="${word}" data-lang="en-GB"`));
    }
  }
  assert.equal(pronHtml(getTheme('russo'), 'Cosa vuol dire «друг»?', 'Amico'), '');
});

test('tema pedagogia in tedesco: 36 oggetti con voce tedesca, significato e tre risposte', () => {
  const t = getTheme('pedagogia-tedesco');
  assert.equal(t.items.length, 36);
  assert.equal(t.lang, 'de-DE');
  for (const it of t.items) {
    assert.ok(it.it, `${it.name}: manca il significato`);
    assert.equal(it.questions.length, 2, it.name);
    for (const q of it.questions) assert.equal(q.options.length, 3, q.q);
  }
});
