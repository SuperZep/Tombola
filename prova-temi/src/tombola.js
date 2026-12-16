// Logica di base della tombola: cartelle configurabili, estrazione, vincite.
// Modulo ES senza dipendenze: funziona nel browser e in Node.

export const COLS = 9;
export const MIN_ROWS = 1;
export const MAX_ROWS = 6;
export const MAX_TOTAL = 999;
export const DEFAULT_LAYOUT = Object.freeze({ rows: 3, perCard: 15 });

const ROW_PRIZE_NAMES = ['', '', 'Ambo', 'Terno', 'Quaterna', 'Cinquina', 'Sestina', 'Settina', 'Ottina', 'Novina'];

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

// Limiti per le impostazioni: righe 1-6, numeri per cartella tra righe e 9×righe,
// totale almeno 9×righe (ogni colonna deve poter riempire tutte le righe).
export function limits(rows = DEFAULT_LAYOUT.rows) {
  return {
    rows: [MIN_ROWS, MAX_ROWS],
    perCard: [rows, COLS * rows],
    total: [COLS * rows, MAX_TOTAL],
  };
}

export function validateConfig({ total, rows = DEFAULT_LAYOUT.rows, perCard = DEFAULT_LAYOUT.perCard }) {
  const ok = (v, [lo, hi]) => Number.isInteger(v) && v >= lo && v <= hi;
  if (!ok(rows, [MIN_ROWS, MAX_ROWS])) throw new RangeError(`Le righe devono essere tra ${MIN_ROWS} e ${MAX_ROWS}`);
  const L = limits(rows);
  if (!ok(perCard, L.perCard)) throw new RangeError(`Con ${rows} righe i numeri per cartella devono essere tra ${L.perCard[0]} e ${L.perCard[1]}`);
  if (!ok(total, L.total)) throw new RangeError(`Con ${rows} righe il totale dei numeri deve essere tra ${L.total[0]} e ${L.total[1]}`);
}

// Quanti numeri in ogni riga: il più possibile uguali (es. 15 su 3 righe = 5,5,5;
// 14 su 3 righe = 5,5,4).
export function rowSizes(rows, perCard) {
  const base = Math.floor(perCard / rows);
  const extra = perCard % rows;
  return Array.from({ length: rows }, (_, r) => base + (r < extra ? 1 : 0));
}

// Divide 1..total in 9 intervalli contigui, uno per colonna.
// Con 90 si ottiene lo schema classico: 1-9, 10-19, ..., 80-90.
export function columnRanges(total) {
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

function columnCounts(rows, perCard) {
  // ogni colonna ha da 0 a `rows` numeri; se i numeri sono almeno 9, almeno 1 per colonna
  const min = perCard >= COLS ? 1 : 0;
  const counts = new Array(COLS).fill(min);
  let left = perCard - min * COLS;
  while (left > 0) {
    const c = randInt(COLS);
    if (counts[c] < rows) { counts[c]++; left--; }
  }
  return counts;
}

function placeRows(counts, sizes) {
  // sceglie, per ogni colonna, in quali righe stanno i suoi numeri,
  // rispettando quanti numeri deve avere ogni riga
  const rows = sizes.length;
  for (let attempt = 0; attempt < 300; attempt++) {
    const free = shuffle([...sizes]);
    const layout = new Array(COLS);
    const order = shuffle([...Array(COLS).keys()]).sort((a, b) => counts[b] - counts[a]);
    let ok = true;
    for (const c of order) {
      const pick = shuffle([...Array(rows).keys()]).sort((a, b) => free[b] - free[a]).slice(0, counts[c]);
      if (pick.some((r) => free[r] === 0)) { ok = false; break; }
      pick.forEach((r) => free[r]--);
      layout[c] = pick.sort((a, b) => a - b);
    }
    if (ok && free.every((f) => f === 0)) return layout;
  }
  throw new Error('Impossibile disporre la cartella');
}

// Una cartella è una griglia righe×9: numero oppure null nelle caselle vuote.
export function generateCard(total = 90, layout = DEFAULT_LAYOUT) {
  const { rows, perCard } = { ...DEFAULT_LAYOUT, ...layout };
  validateConfig({ total, rows, perCard });
  const ranges = columnRanges(total);
  const counts = columnCounts(rows, perCard);
  const place = placeRows(counts, rowSizes(rows, perCard));
  const grid = Array.from({ length: rows }, () => new Array(COLS).fill(null));
  for (let c = 0; c < COLS; c++) {
    const [lo, hi] = ranges[c];
    const pool = shuffle(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i));
    const nums = pool.slice(0, counts[c]).sort((a, b) => a - b);
    place[c].forEach((r, i) => { grid[r][c] = nums[i]; });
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
export function generateCards(count, total = 90, existing = [], layout = DEFAULT_LAYOUT) {
  const seen = new Set(existing.map(cardKey));
  const cards = [];
  let guard = 0;
  while (cards.length < count) {
    if (++guard > count * 100 + 1000) throw new Error('Non riesco a creare altre cartelle tutte diverse: aumenta i numeri o le caselle');
    const card = generateCard(total, layout);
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

// Premi in ordine: per riga da 2 fino alla riga più lunga (ambo, terno, ...),
// poi tombola = tutti i numeri della cartella.
// Ogni premio: { key, label, row } (numeri su una riga) oppure { key: 'tombola', all: true }.
export function prizesFor(layout = DEFAULT_LAYOUT) {
  const { rows, perCard } = { ...DEFAULT_LAYOUT, ...layout };
  const longest = Math.max(...rowSizes(rows, perCard));
  const out = [];
  for (let k = 2; k <= longest && k < perCard; k++) {
    out.push({ key: `r${k}`, label: ROW_PRIZE_NAMES[k] || `${k} in riga`, row: k });
  }
  out.push({ key: 'tombola', label: 'Tombola', all: true });
  return out;
}

function cardStats(grid, drawnSet) {
  let best = 0;
  let all = 0;
  let size = 0;
  for (const row of grid) {
    let hit = 0;
    for (const n of row) {
      if (n === null) continue;
      size++;
      if (drawnSet.has(n)) hit++;
    }
    best = Math.max(best, hit);
    all += hit;
  }
  return { best, full: all === size };
}

// Ricalcola le vincite seguendo l'ordine di estrazione.
// cards: [{ id, playerId, grid, since? }]
// `since` = quanti numeri erano già usciti quando la cartella è stata data:
// una cartella arrivata a partita iniziata concorre solo dalle estrazioni successive.
// Ogni premio va a tutte le cartelle che lo raggiungono per prime,
// alla stessa estrazione (premio condiviso in caso di pari merito).
// Restituisce { [key]: { atDraw, number, winners: [{cardId, playerId}] } | null }
export function computeWins(cards, drawn, prizes = prizesFor()) {
  const result = Object.fromEntries(prizes.map((p) => [p.key, null]));
  const drawnSet = new Set();
  for (let i = 0; i < drawn.length; i++) {
    drawnSet.add(drawn[i]);
    const pending = prizes.filter((p) => result[p.key] === null);
    if (pending.length === 0) break;
    const stats = cards.map((c) => ((c.since ?? 0) <= i ? cardStats(c.grid, drawnSet) : null));
    for (const p of pending) {
      const winners = cards
        .filter((_, k) => stats[k] && (p.all ? stats[k].full : stats[k].best >= p.row))
        .map((c) => ({ cardId: c.id, playerId: c.playerId }));
      if (winners.length) result[p.key] = { atDraw: i + 1, number: drawn[i], winners };
    }
  }
  return result;
}

// Il prossimo premio ancora da assegnare, o null.
export function nextPrize(wins, prizes = prizesFor()) {
  return prizes.find((p) => !wins[p.key]) ?? null;
}

// Tombola tematica: una casella conta solo quando il giocatore l'ha "chiusa"
// rispondendo alla domanda. `marks` = caselle chiuse in ordine di tempo:
// [{ cardId, n }]. Le cartelle esplose non ricevono altre chiusure, ma tengono
// i premi già vinti. Ogni premio va alla prima cartella che lo raggiunge.
// Restituisce lo stesso formato di computeWins (atDraw = numero della chiusura).
export function computeMarkWins(cards, marks, prizes = prizesFor()) {
  const result = Object.fromEntries(prizes.map((p) => [p.key, null]));
  const byId = new Map(cards.map((c) => [c.id, c]));
  const closed = new Map(cards.map((c) => [c.id, new Set()]));
  for (let i = 0; i < marks.length; i++) {
    const { cardId, n } = marks[i];
    const card = byId.get(cardId);
    if (!card) continue;
    closed.get(cardId).add(n);
    const pending = prizes.filter((p) => result[p.key] === null);
    if (pending.length === 0) break;
    const s = cardStats(card.grid, closed.get(cardId));
    for (const p of pending) {
      if (p.all ? s.full : s.best >= p.row) {
        result[p.key] = { atDraw: i + 1, number: n, winners: [{ cardId, playerId: card.playerId }] };
      }
    }
  }
  return result;
}
