// Logica di base della tombola: cartelle per N numeri, estrazione, vincite.
// Modulo ES senza dipendenze: funziona nel browser e in Node.

export const ROWS = 3;
export const COLS = 9;
export const PER_ROW = 5;
export const PER_CARD = ROWS * PER_ROW; // 15
export const MIN_TOTAL = 27; // ogni colonna deve avere almeno 3 numeri
export const MAX_TOTAL = 999;
export const PRIZES = ['ambo', 'terno', 'quaterna', 'cinquina', 'tombola'];

function randInt(max) {
  // intero casuale in [0, max)
  const c = globalThis.crypto;
  if (c && c.getRandomValues) {
    const buf = new Uint32Array(1);
    const limit = Math.floor(0x100000000 / max) * max;
    do { c.getRandomValues(buf); } while (buf[0] >= limit);
    return buf[0] % max;
  }
  return Math.floor(Math.random() * max);
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function validateTotal(total) {
  if (!Number.isInteger(total) || total < MIN_TOTAL || total > MAX_TOTAL) {
    throw new RangeError(`Il totale dei numeri deve essere un intero tra ${MIN_TOTAL} e ${MAX_TOTAL}`);
  }
}

// Divide 1..total in 9 intervalli contigui, uno per colonna.
// Con 90 si ottiene lo schema classico: 1-9, 10-19, ..., 80-90.
export function columnRanges(total) {
  validateTotal(total);
  if (total === 90) {
    return Array.from({ length: COLS }, (_, c) =>
      c === 0 ? [1, 9] : c === 8 ? [80, 90] : [c * 10, c * 10 + 9]);
  }
  const ranges = [];
  let start = 1;
  for (let c = 0; c < COLS; c++) {
    const end = Math.round(((c + 1) * total) / COLS);
    ranges.push([start, end]);
    start = end + 1;
  }
  return ranges;
}

function columnCounts() {
  // ogni colonna ha 1..3 numeri, totale 15
  const counts = new Array(COLS).fill(1);
  let left = PER_CARD - COLS;
  while (left > 0) {
    const c = randInt(COLS);
    if (counts[c] < ROWS) { counts[c]++; left--; }
  }
  return counts;
}

function placeRows(counts) {
  // sceglie, per ogni colonna, in quali righe stanno i suoi numeri,
  // in modo che ogni riga abbia esattamente 5 numeri
  for (let attempt = 0; attempt < 200; attempt++) {
    const free = new Array(ROWS).fill(PER_ROW);
    const layout = new Array(COLS);
    const order = shuffle([...Array(COLS).keys()]).sort((a, b) => counts[b] - counts[a]);
    let ok = true;
    for (const c of order) {
      const rows = shuffle([0, 1, 2]).sort((a, b) => free[b] - free[a]).slice(0, counts[c]);
      if (rows.some((r) => free[r] === 0)) { ok = false; break; }
      rows.forEach((r) => free[r]--);
      layout[c] = rows.sort((a, b) => a - b);
    }
    if (ok && free.every((f) => f === 0)) return layout;
  }
  throw new Error('Impossibile disporre la cartella');
}

// Una cartella è una griglia 3x9: numero oppure null nelle caselle vuote.
export function generateCard(total = 90) {
  const ranges = columnRanges(total);
  const counts = columnCounts();
  const layout = placeRows(counts);
  const grid = Array.from({ length: ROWS }, () => new Array(COLS).fill(null));
  for (let c = 0; c < COLS; c++) {
    const [lo, hi] = ranges[c];
    const pool = shuffle(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i));
    const nums = pool.slice(0, counts[c]).sort((a, b) => a - b);
    layout[c].forEach((r, i) => { grid[r][c] = nums[i]; });
  }
  return grid;
}

export function cardNumbers(grid) {
  return grid.flat().filter((n) => n !== null);
}

function cardKey(grid) {
  return cardNumbers(grid).sort((a, b) => a - b).join(',');
}

// Genera `count` cartelle tutte diverse tra loro (e da quelle in `existing`).
export function generateCards(count, total = 90, existing = []) {
  const seen = new Set(existing.map(cardKey));
  const cards = [];
  let guard = 0;
  while (cards.length < count) {
    if (++guard > count * 100 + 1000) throw new Error('Troppe cartelle richieste');
    const card = generateCard(total);
    const key = cardKey(card);
    if (!seen.has(key)) { seen.add(key); cards.push(card); }
  }
  return cards;
}

// Estrae un numero non ancora uscito; null se sono finiti.
export function drawNumber(total, drawn) {
  const out = new Set(drawn);
  const remaining = [];
  for (let n = 1; n <= total; n++) if (!out.has(n)) remaining.push(n);
  if (remaining.length === 0) return null;
  return remaining[randInt(remaining.length)];
}

// Miglior risultato di una cartella: 0..5 = massimo numeri usciti su una riga,
// 6 = tombola (tutti e 15).
function cardScore(grid, drawnSet) {
  let best = 0;
  let all = 0;
  for (const row of grid) {
    let hit = 0;
    for (const n of row) if (n !== null && drawnSet.has(n)) hit++;
    best = Math.max(best, hit);
    all += hit;
  }
  return all === PER_CARD ? 6 : best;
}

const PRIZE_SCORE = { ambo: 2, terno: 3, quaterna: 4, cinquina: 5, tombola: 6 };

// Ricalcola le vincite seguendo l'ordine di estrazione.
// cards: [{ id, playerId, grid, since? }]
// `since` = quanti numeri erano già usciti quando la cartella è stata data:
// una cartella arrivata a partita iniziata concorre solo dalle estrazioni successive.
// Ogni premio va a tutte le cartelle che lo raggiungono per prime,
// alla stessa estrazione (premio condiviso in caso di pari merito).
// Restituisce { ambo: { atDraw, number, winners: [{cardId, playerId}] } | null, ... }
export function computeWins(cards, drawn) {
  const result = Object.fromEntries(PRIZES.map((p) => [p, null]));
  const drawnSet = new Set();
  for (let i = 0; i < drawn.length; i++) {
    drawnSet.add(drawn[i]);
    const pending = PRIZES.filter((p) => result[p] === null);
    if (pending.length === 0) break;
    const scores = cards.map((c) => ((c.since ?? 0) <= i ? cardScore(c.grid, drawnSet) : -1));
    for (const p of pending) {
      const winners = cards
        .filter((_, k) => scores[k] >= PRIZE_SCORE[p])
        .map((c) => ({ cardId: c.id, playerId: c.playerId }));
      if (winners.length) result[p] = { atDraw: i + 1, number: drawn[i], winners };
    }
  }
  return result;
}

// Il prossimo premio ancora da assegnare (per mostrarlo al master), o null.
export function nextPrize(wins) {
  return PRIZES.find((p) => wins[p] === null) ?? null;
}
