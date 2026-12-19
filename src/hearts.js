// Cuori e scudi della tombola tematica.
// - Ogni cartella parte con st.hearts cuori (li sceglie il master in Nuova partita):
//   ogni risposta sbagliata ne toglie uno, a zero la cartella esplode.
//   card.lost = elenco degli oggetti estratti su cui ha perso un cuore (serve per annullare).
// - Se st.shield è acceso, il primo giocatore che risponde giusto sull'ultimo oggetto
//   estratto vince uno scudo 🛡: il prossimo errore non gli costa cuori.
//   st.shields = { got: [{ pid, n }], used: [{ pid, n }] }

export const DEFAULT_HEARTS = 3;
export const MAX_HEARTS = 10;
export const LEGACY_HEARTS = 2; // partite salvate prima dei cuori: 2 errori e la cartella esplode

export const maxHearts = (st) => st?.hearts ?? LEGACY_HEARTS;

export function heartsLeft(st, card) {
  return Math.max(0, maxHearts(st) - (card?.lost?.length ?? 0));
}

const shieldLog = (st) => (st.shields ??= { got: [], used: [] });

export function shieldsOf(st, pid) {
  if (!st?.shields) return 0;
  return st.shields.got.filter((s) => s.pid === pid).length - st.shields.used.filter((s) => s.pid === pid).length;
}

// Chi ha vinto lo scudo sull'oggetto n (o null).
export function shieldWinner(st, n) {
  return st?.shields?.got.find((s) => s.n === n)?.pid ?? null;
}

// Risposta giusta di pid sull'oggetto n: se è il primo sull'ultimo estratto vince lo scudo.
export function awardShield(st, pid, n) {
  if (!st.shield || n !== st.drawn[st.drawn.length - 1] || shieldWinner(st, n)) return false;
  shieldLog(st).got.push({ pid, n });
  return true;
}

// Risposta sbagliata di pid sull'oggetto n che riguarda le cartelle `cards`.
// Se ha uno scudo lo consuma e le cartelle non perdono cuori; altrimenti ognuna
// perde un cuore e chi resta senza esplode. Ritorna { shield, exploded: [id] }.
export function wrongAnswer(st, pid, n, cards) {
  if (!cards.length) return { shield: false, exploded: [] };
  if (shieldsOf(st, pid) > 0) {
    shieldLog(st).used.push({ pid, n });
    return { shield: true, exploded: [] };
  }
  const exploded = [];
  for (const c of cards) {
    (c.lost ??= []).push(n);
    if (heartsLeft(st, c) === 0 && !c.exploded) { c.exploded = n; exploded.push(c.id); }
  }
  return { shield: false, exploded };
}

// Annulla l'estrazione di n: cuori persi, esplosioni e scudi su quell'oggetto.
export function undoHearts(st, n) {
  for (const c of st.cards) {
    if (c.lost) c.lost = c.lost.filter((x) => x !== n);
    if (c.exploded === n) delete c.exploded;
  }
  if (st.shields) {
    st.shields.got = st.shields.got.filter((s) => s.n !== n);
    st.shields.used = st.shields.used.filter((s) => s.n !== n);
  }
}

// ❤️❤️🤍 per la cartella
export function heartsText(left, max) {
  if (max > 6) return `❤️ ${left}/${max}`;
  return '❤️'.repeat(left) + '🤍'.repeat(Math.max(0, max - left));
}
