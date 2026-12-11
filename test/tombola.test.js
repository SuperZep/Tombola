import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  columnRanges, generateCard, generateCards, cardNumbers, drawNumber,
  computeWins, nextPrize, validateConfig, prizesFor, rowSizes, COLS,
} from '../src/tombola.js';

function checkCard(grid, total, rows = 3, perCard = 15) {
  const ranges = columnRanges(total);
  assert.equal(grid.length, rows);
  const sizes = grid.map((row) => { assert.equal(row.length, COLS); return row.filter((n) => n !== null).length; });
  assert.deepEqual([...sizes].sort(), [...rowSizes(rows, perCard)].sort());
  for (let c = 0; c < COLS; c++) {
    const col = grid.map((r) => r[c]).filter((n) => n !== null);
    assert.ok(col.length >= (perCard >= COLS ? 1 : 0) && col.length <= rows, 'colonna con numeri giusti');
    for (let i = 1; i < col.length; i++) assert.ok(col[i - 1] < col[i], 'colonna ordinata');
    for (const n of col) assert.ok(n >= ranges[c][0] && n <= ranges[c][1], 'numero nel suo intervallo');
  }
  const nums = cardNumbers(grid);
  assert.equal(nums.length, perCard);
  assert.equal(new Set(nums).size, perCard);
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

test('impostazioni non valide', () => {
  assert.throws(() => validateConfig({ total: 10 }), RangeError);
  assert.throws(() => validateConfig({ total: 1000 }), RangeError);
  assert.throws(() => validateConfig({ total: 50.5 }), RangeError);
  assert.throws(() => validateConfig({ total: 90, rows: 7, perCard: 20 }), RangeError);
  assert.throws(() => validateConfig({ total: 90, rows: 3, perCard: 28 }), RangeError);
  assert.throws(() => validateConfig({ total: 40, rows: 5, perCard: 20 }), RangeError);
  validateConfig({ total: 90, rows: 1, perCard: 5 });
  validateConfig({ total: 54, rows: 6, perCard: 54 });
});

test('cartelle con righe e numeri a scelta', () => {
  const cases = [[90, 1, 5], [90, 2, 10], [90, 3, 14], [90, 3, 27], [90, 4, 20], [90, 5, 22], [90, 6, 30], [54, 6, 54], [120, 4, 7], [90, 3, 3]];
  for (const [total, rows, perCard] of cases) {
    for (let i = 0; i < 200; i++) checkCard(generateCard(total, { rows, perCard }), total, rows, perCard);
  }
});

test('premi adattati alla cartella', () => {
  const keys = (l) => prizesFor(l).map((p) => p.label);
  assert.deepEqual(keys({ rows: 3, perCard: 15 }), ['Ambo', 'Terno', 'Quaterna', 'Cinquina', 'Tombola']);
  assert.deepEqual(keys({ rows: 3, perCard: 9 }), ['Ambo', 'Terno', 'Tombola']);
  assert.deepEqual(keys({ rows: 2, perCard: 14 }), ['Ambo', 'Terno', 'Quaterna', 'Cinquina', 'Sestina', 'Settina', 'Tombola']);
  assert.deepEqual(keys({ rows: 1, perCard: 5 }), ['Ambo', 'Terno', 'Quaterna', 'Tombola']);
  assert.deepEqual(keys({ rows: 3, perCard: 3 }), ['Tombola']);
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
  assert.equal(w.r2.atDraw, 3);
  assert.deepEqual(w.r2.winners, [{ cardId: 'A', playerId: 'p1' }]);
  assert.equal(nextPrize(w).label, 'Terno');

  // pari merito sul terno
  w = computeWins([a, b], [1, 20, 3, 13, 40, 33]);
  assert.equal(w.r2.atDraw, 2);
  assert.equal(w.r3.atDraw, 5);
  assert.deepEqual(w.r3.winners.map((x) => x.cardId), ['A']);
  w = computeWins([a, b], [1, 20, 3, 13, 9, 40]);
  assert.deepEqual(w.r3.winners.map((x) => x.cardId), ['A']);
  w = computeWins([a, b], [1, 20, 3, 13, 33, 40]);
  assert.deepEqual(w.r3.winners.map((x) => x.cardId), ['B']);

  // cinquina e tombola
  const all = cardNumbers(a.grid);
  w = computeWins([a, b], all);
  assert.equal(w.r5.winners[0].cardId, 'A');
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
  assert.deepEqual(w.r2.winners.map((x) => x.cardId), ['A']);
  const g3 = g2.map((r) => r.map((n) => (n === 13 ? null : n)));
  g3[0][2] = 20; // ora anche B ha 1 e 20 sulla prima riga
  w = computeWins([{ id: 'A', playerId: 'p', grid: g1 }, { id: 'B', playerId: 'q', grid: g3 }], [1, 20]);
  assert.deepEqual(w.r2.winners.map((x) => x.cardId), ['A', 'B']);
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
  assert.equal(w.r2.atDraw, 4);
  assert.deepEqual(w.r2.winners.map((x) => x.cardId), ['L']);
  assert.equal(w.r3, null);
});
