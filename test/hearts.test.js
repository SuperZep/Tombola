import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_HEARTS, LEGACY_HEARTS, heartsLeft, shieldsOf, shieldWinner, awardShield, wrongAnswer, undoHearts, heartsText,
} from '../src/hearts.js';

const game = (extra = {}) => ({ hearts: 3, shield: true, drawn: [5, 9], cards: [{ id: 'a', playerId: 'p' }, { id: 'b', playerId: 'q' }], ...extra });

test('ogni errore toglie un cuore, a zero la cartella esplode', () => {
  const st = game();
  const [a] = st.cards;
  assert.equal(heartsLeft(st, a), 3);
  assert.deepEqual(wrongAnswer(st, 'p', 9, [a]), { shield: false, exploded: [] });
  wrongAnswer(st, 'p', 9, [a]);
  assert.equal(heartsLeft(st, a), 1);
  assert.equal(a.exploded, undefined);
  assert.deepEqual(wrongAnswer(st, 'p', 9, [a]).exploded, ['a']);
  assert.equal(a.exploded, 9);
  assert.equal(heartsLeft(st, a), 0);
});

test('partite salvate prima dei cuori: 2 errori', () => {
  const st = game({ hearts: undefined });
  assert.equal(heartsLeft(st, st.cards[0]), LEGACY_HEARTS);
  assert.equal(DEFAULT_HEARTS, 3);
});

test('scudo: solo al primo che risponde giusto sull\'ultimo estratto', () => {
  const st = game();
  assert.equal(awardShield(st, 'p', 5), false); // non è l'ultimo estratto
  assert.equal(awardShield(st, 'p', 9), true);
  assert.equal(awardShield(st, 'q', 9), false); // già vinto da p
  assert.equal(shieldWinner(st, 9), 'p');
  assert.equal(shieldsOf(st, 'p'), 1);
  assert.equal(shieldsOf(st, 'q'), 0);
  st.drawn.push(12);
  assert.equal(awardShield(st, 'p', 12), true);
  assert.equal(shieldsOf(st, 'p'), 2); // si accumulano
});

test('senza scudi attivati nessuno li vince', () => {
  const st = game({ shield: false });
  assert.equal(awardShield(st, 'p', 9), false);
  assert.equal(shieldsOf(st, 'p'), 0);
});

test('lo scudo assorbe un errore, poi si perdono cuori', () => {
  const st = game();
  const [a] = st.cards;
  awardShield(st, 'p', 9);
  assert.deepEqual(wrongAnswer(st, 'p', 9, [a]), { shield: true, exploded: [] });
  assert.equal(heartsLeft(st, a), 3);
  assert.equal(shieldsOf(st, 'p'), 0);
  wrongAnswer(st, 'p', 9, [a]);
  assert.equal(heartsLeft(st, a), 2);
});

test('errore senza cartelle coinvolte (corsa): nessun cuore e scudo intatto', () => {
  const st = game();
  awardShield(st, 'p', 9);
  assert.deepEqual(wrongAnswer(st, 'p', 9, []), { shield: false, exploded: [] });
  assert.equal(shieldsOf(st, 'p'), 1);
});

test('errore nella corsa: perde un cuore ogni cartella con l\'oggetto', () => {
  const st = game({ hearts: 1, cards: [{ id: 'a', playerId: 'p' }, { id: 'c', playerId: 'p' }] });
  assert.deepEqual(wrongAnswer(st, 'p', 9, st.cards).exploded, ['a', 'c']);
});

test('annullare l\'estrazione restituisce cuori, esplosioni e scudi', () => {
  const st = game({ hearts: 2 });
  const [a] = st.cards;
  wrongAnswer(st, 'p', 5, [a]);
  awardShield(st, 'q', 9);
  wrongAnswer(st, 'p', 9, [a]);
  assert.equal(a.exploded, 9);
  undoHearts(st, 9);
  assert.equal(a.exploded, undefined);
  assert.equal(heartsLeft(st, a), 1);
  assert.equal(shieldsOf(st, 'q'), 0);
});

test('cuori disegnati', () => {
  assert.equal(heartsText(2, 3), '❤️❤️🤍');
  assert.equal(heartsText(4, 10), '❤️ 4/10');
});
