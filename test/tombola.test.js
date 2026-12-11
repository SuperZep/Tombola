import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  columnRanges, generateCard, generateCards, cardNumbers, drawNumber,
  computeWins, nextPrize, validateTotal, ROWS, COLS, PER_ROW,
} from '../src/tombola.js';

function checkCard(grid, total) {
  const ranges = columnRanges(total);
  assert.equal(grid.length, ROWS);
  for (const row of grid) {
    assert.equal(row.length, COLS);
    assert.equal(row.filter((n) => n !== null).length, PER_ROW);
  }
  for (let c = 0; c < COLS; c++) {
    const col = grid.map((r) => r[c]).filter((n) => n !== null);
    assert.ok(col.length >= 1 && col.length <= 3, 'colonna con 1-3 numeri');
    for (let i = 1; i < col.length; i++) assert.ok(col[i - 1] < col[i], 'colonna ordinata');
    for (const n of col) assert.ok(n >= ranges[c][0] && n <= ranges[c][1], 'numero nel suo intervallo');
  }
  const nums = cardNumbers(grid);
  assert.equal(nums.length, 15);
  assert.equal(new Set(nums).size, 15);
}

test('intervalli classici con 90', () => {
  const r = columnRanges(90);
  assert.deepEqual(r[0], [1, 9]);
  assert.deepEqual(r[4], [40, 49]);
  assert.deepEqual(r[8], [80, 90]);
});

test('intervalli coprono 1..N senza buchi', () => {
  for (const total of [27, 50, 75, 90, 100, 120, 999]) {
    const r = columnRanges(total);
    assert.equal(r[0][0], 1);
    assert.equal(r[8][1], total);
    for (let c = 1; c < 9; c++) assert.equal(r[c][0], r[c - 1][1] + 1);
    for (const [lo, hi] of r) assert.ok(hi - lo + 1 >= 3);
  }
});

test('totale non valido', () => {
  assert.throws(() => validateTotal(10), RangeError);
  assert.throws(() => validateTotal(1000), RangeError);
  assert.throws(() => validateTotal(50.5), RangeError);
});

test('cartelle valide per vari totali', () => {
  for (const total of [27, 30, 50, 75, 90, 100, 120, 500]) {
    for (let i = 0; i < 300; i++) checkCard(generateCard(total), total);
  }
});

test('cartelle tutte diverse', () => {
  const cards = generateCards(200, 90);
  const keys = new Set(cards.map((g) => cardNumbers(g).sort((a, b) => a - b).join()));
  assert.equal(keys.size, 200);
});

test('estrazione senza ripetizioni fino alla fine', () => {
  const drawn = [];
  for (let i = 0; i < 90; i++) {
    const n = drawNumber(90, drawn);
    assert.ok(n >= 1 && n <= 90 && !drawn.includes(n));
    drawn.push(n);
  }
  assert.equal(drawNumber(90, drawn), null);
});

test('vincite in ordine e pari merito', () => {
  const a = { id: 'A', playerId: 'p1', grid: [
    [1, null, 20, null, 40, null, 60, null, 80],
    [null, 11, null, 31, null, 51, null, 71, 81],
    [2, 12, null, null, 41, 52, null, 72, null],
  ] };
  const b = { id: 'B', playerId: 'p2', grid: [
    [3, 13, null, 33, null, 53, null, 73, null],
    [null, 14, 24, null, 44, null, 64, null, 84],
    [4, null, 25, 35, null, 55, 65, null, null],
  ] };
  checkCard(a.grid, 90); checkCard(b.grid, 90);

  let w = computeWins([a, b], [1, 3, 20]);
  assert.equal(w.ambo.atDraw, 3);
  assert.deepEqual(w.ambo.winners, [{ cardId: 'A', playerId: 'p1' }]);
  assert.equal(nextPrize(w), 'terno');

  // pari merito sul terno
  w = computeWins([a, b], [1, 20, 3, 13, 40, 33]);
  assert.equal(w.ambo.atDraw, 2);
  assert.equal(w.terno.atDraw, 5);
  assert.deepEqual(w.terno.winners.map((x) => x.cardId), ['A']);
  w = computeWins([a, b], [1, 20, 3, 13, 9, 40]);
  assert.deepEqual(w.terno.winners.map((x) => x.cardId), ['A']);
  w = computeWins([a, b], [1, 20, 3, 13, 33, 40]);
  assert.deepEqual(w.terno.winners.map((x) => x.cardId), ['B']);

  // cinquina e tombola
  const all = cardNumbers(a.grid);
  w = computeWins([a, b], all);
  assert.equal(w.cinquina.winners[0].cardId, 'A');
  assert.equal(w.tombola.atDraw, 15);
  assert.equal(nextPrize(w), null);
});

test('pari merito alla stessa estrazione', () => {
  const g1 = [
    [1, null, 20, null, 40, null, 60, null, 80],
    [null, 11, null, 31, null, 51, null, 71, 81],
    [2, 12, null, null, 41, 52, null, 72, null],
  ];
  const g2 = [
    [1, 13, null, 33, null, 53, null, 73, null],
    [null, 14, 24, null, 44, null, 64, null, 84],
    [4, null, 25, 35, null, 55, 65, null, null],
  ];
  // l'1 è in entrambe le prime righe; il 20 dà ambo ad A, il 13 a B
  let w = computeWins([{ id: 'A', playerId: 'p', grid: g1 }, { id: 'B', playerId: 'q', grid: g2 }], [1, 20]);
  assert.deepEqual(w.ambo.winners.map((x) => x.cardId), ['A']);
  const g3 = g2.map((r) => r.map((n) => (n === 13 ? null : n)));
  g3[0][2] = 20; // ora anche B ha 1 e 20 sulla prima riga
  w = computeWins([{ id: 'A', playerId: 'p', grid: g1 }, { id: 'B', playerId: 'q', grid: g3 }], [1, 20]);
  assert.deepEqual(w.ambo.winners.map((x) => x.cardId), ['A', 'B']);
});

test('cartella data a partita iniziata non vince in modo retroattivo', () => {
  const g = [
    [1, null, 20, null, 40, null, 60, null, 80],
    [null, 11, null, 31, null, 51, null, 71, 81],
    [2, 12, null, null, 41, 52, null, 72, null],
  ];
  const g2 = [
    [3, 13, null, 33, null, 53, null, 73, null],
    [null, 14, 24, null, 44, null, 64, null, 84],
    [4, null, 25, 35, null, 55, 65, null, null],
  ];
  const early = { id: 'E', playerId: 'e', grid: g2 };
  const late = { id: 'L', playerId: 'l', grid: g, since: 3 };
  // con 1, 20 la cartella L avrebbe ambo alla 2ª estrazione, ma arriva dopo la 3ª
  let w = computeWins([early, late], [1, 20, 9, 3, 13]);
  assert.equal(w.ambo.atDraw, 4);
  assert.deepEqual(w.ambo.winners.map((x) => x.cardId), ['L']);
  assert.equal(w.terno, null);
});
