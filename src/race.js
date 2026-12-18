// Modalità a squadre della tombola tematica: corsa dei cavalli.
// A ogni estrazione (un "lancio") tutti i giocatori delle squadre rispondono a
// una domanda sull'immagine estratta. Il tempo di ogni giocatore (con le
// penalità per gli errori) decide quanto avanza il cavallo della sua squadra.
// Modulo ES senza dipendenze: funziona nel browser e in Node.

export const RACE_LAPS = 20;      // la corsa dura 20 lanci
export const MAX_TEAMS = 5;
export const MAX_TEAM_SIZE = 5;
export const PENALTY_MS = 10000;  // ogni errore (o domanda senza risposta) vale 10 secondi in più
export const MIN_MS = 1000;       // nessuno risponde in meno di un secondo

// Le quattro casate di Hogwarts più la Fenice (dall'Ordine della Fenice) come quinta squadra.
export const TEAMS = Object.freeze([
  { id: 'grifondoro', name: 'Grifondoro', emoji: '🦁', color: '#9c1203', accent: '#e3a000' },
  { id: 'serpeverde', name: 'Serpeverde', emoji: '🐍', color: '#1a472a', accent: '#a7b0b5' },
  { id: 'corvonero', name: 'Corvonero', emoji: '🦅', color: '#0e1a40', accent: '#946b2d' },
  { id: 'tassorosso', name: 'Tassorosso', emoji: '🦡', color: '#c99a06', accent: '#372e29' },
  { id: 'fenice', name: 'Fenice', emoji: '🔥', color: '#6a1b9a', accent: '#ff8f00' },
]);

export const teamInfo = (id) => TEAMS.find((t) => t.id === id) ?? null;
export const teamIds = (count) => TEAMS.slice(0, Math.max(2, Math.min(MAX_TEAMS, count))).map((t) => t.id);

// Squadra con meno giocatori (e ancora posto) tra quelle in gara; null se sono piene.
export function smallestTeam(teams, players) {
  let best = null;
  let bestSize = Infinity;
  for (const id of teams) {
    const size = players.filter((p) => p.team === id).length;
    if (size < MAX_TEAM_SIZE && size < bestSize) { best = id; bestSize = size; }
  }
  return best;
}

// Tempo di un giocatore in un lancio, in millisecondi.
// a = { ms, fails, ok } (ok = risposta giusta, done = ha finito) oppure undefined (nessuna risposta)
export function lapTime(a, limit) {
  if (!a || (!a.ok && !a.done)) return limit + ((a?.fails ?? 0) + 1) * PENALTY_MS;
  const base = a.ok ? Math.max(MIN_MS, Math.min(a.ms, limit)) : limit;
  return base + a.fails * PENALTY_MS;
}

// Stato della corsa a partire dai lanci.
// race = { teams: [id], laps: [{ n, limit, closed, members: { playerId: teamId }, ans: { playerId: {...} } }] }
// Ogni lancio chiuso fa avanzare ogni squadra di 1/(tempo medio dei suoi giocatori):
// metà tempo = doppia strada. La squadra in testa arriva al traguardo al 20° lancio,
// le altre stanno indietro in proporzione.
export function raceStandings(race) {
  const laps = race.laps.filter((l) => l.closed);
  const dist = Object.fromEntries(race.teams.map((id) => [id, 0]));
  const lapTimes = [];
  for (const lap of laps) {
    const sums = {};
    for (const [pid, team] of Object.entries(lap.members)) {
      if (!(team in dist)) continue;
      (sums[team] ??= []).push(lapTime(lap.ans[pid], lap.limit));
    }
    const avg = {};
    for (const [team, times] of Object.entries(sums)) {
      avg[team] = times.reduce((a, b) => a + b, 0) / times.length;
      dist[team] += 1000 / avg[team];
    }
    lapTimes.push(avg);
  }
  const lead = Math.max(0, ...Object.values(dist));
  const share = Math.min(laps.length, RACE_LAPS) / RACE_LAPS;
  const teams = race.teams.map((id) => ({ id, dist: dist[id], progress: lead ? (share * dist[id]) / lead : 0 }));
  const order = [...teams].sort((a, b) => b.dist - a.dist);
  teams.forEach((t) => { t.place = order.findIndex((o) => o.dist === t.dist) + 1; });
  return { laps: laps.length, done: laps.length >= RACE_LAPS, teams, lapTimes };
}

// Classifica dei giocatori: prima chi ha più risposte giuste, a pari merito chi ha
// impiegato meno tempo in tutto (penalità comprese).
export function playerRanking(race, players) {
  const rows = new Map();
  for (const lap of race.laps.filter((l) => l.closed)) {
    for (const [pid, team] of Object.entries(lap.members)) {
      const r = rows.get(pid) ?? { playerId: pid, team, ok: 0, errors: 0, ms: 0, laps: 0 };
      const a = lap.ans[pid];
      r.team = team;
      r.laps++;
      r.ms += lapTime(a, lap.limit);
      if (a?.ok) r.ok++;
      r.errors += (a?.fails ?? 0) + (a?.ok || a?.done ? 0 : 1);
      rows.set(pid, r);
    }
  }
  const names = Object.fromEntries(players.map((p) => [p.id, p.name]));
  const list = [...rows.values()].map((r) => ({ ...r, name: names[r.playerId] ?? '?' }));
  list.sort((a, b) => b.ok - a.ok || a.ms - b.ms || a.name.localeCompare(b.name));
  list.forEach((r, i) => { r.place = i > 0 && list[i - 1].ok === r.ok && list[i - 1].ms === r.ms ? list[i - 1].place : i + 1; });
  return list;
}

// Un lancio è finito quando tutti i giocatori in gara hanno risposto giusto o sbagliato due volte.
export function lapComplete(lap) {
  return Object.keys(lap.members).every((pid) => lap.ans[pid]?.ok || lap.ans[pid]?.done);
}
