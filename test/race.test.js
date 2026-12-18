import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  TEAMS, RACE_LAPS, MAX_TEAM_SIZE, PENALTY_MS, teamIds, smallestTeam, lapTime, raceStandings, playerRanking, lapComplete,
} from '../src/race.js';

test('squadre: casate di Hogwarts, da 2 a 5', () => {
  assert.deepEqual(TEAMS.slice(0, 4).map((t) => t.name), ['Grifondoro', 'Serpeverde', 'Corvonero', 'Tassorosso']);
  assert.equal(teamIds(1).length, 2);
  assert.equal(teamIds(4).length, 4);
  assert.equal(teamIds(9).length, 5);
});

test('squadra più piccola, mai oltre 5 giocatori', () => {
  const teams = teamIds(2);
  const players = [];
  for (let i = 0; i < MAX_TEAM_SIZE * 2; i++) {
    const t = smallestTeam(teams, players);
    assert.ok(t);
    players.push({ id: String(i), team: t });
  }
  assert.equal(players.filter((p) => p.team === teams[0]).length, MAX_TEAM_SIZE);
  assert.equal(smallestTeam(teams, players), null);
});

test('tempo del lancio: penalità per errori e per chi non risponde', () => {
  const limit = 30000;
  assert.equal(lapTime({ ok: true, done: true, ms: 4000, fails: 0 }, limit), 4000);
  assert.equal(lapTime({ ok: true, done: true, ms: 8000, fails: 1 }, limit), 8000 + PENALTY_MS);
  assert.equal(lapTime({ ok: false, done: true, ms: 9000, fails: 2 }, limit), limit + 2 * PENALTY_MS);
  assert.equal(lapTime(undefined, limit), limit + PENALTY_MS);
  assert.equal(lapTime({ ok: true, done: true, ms: 90000, fails: 0 }, limit), limit);
});

function lap(members, ans, closed = true) {
  return { n: 1, limit: 30000, closed, members, ans };
}

test('la squadra più veloce avanza di più, in proporzione inversa al tempo', () => {
  const race = {
    teams: ['grifondoro', 'serpeverde'],
    laps: [lap({ a: 'grifondoro', b: 'grifondoro', c: 'serpeverde' }, {
      a: { ok: true, done: true, ms: 2000, fails: 0 },
      b: { ok: true, done: true, ms: 4000, fails: 0 }, // media 3 s
      c: { ok: true, done: true, ms: 6000, fails: 0 }, // 6 s: metà strada
    })],
  };
  const s = raceStandings(race);
  const g = s.teams.find((t) => t.id === 'grifondoro');
  const sv = s.teams.find((t) => t.id === 'serpeverde');
  assert.equal(g.place, 1);
  assert.ok(Math.abs(sv.dist / g.dist - 0.5) < 1e-9);
  assert.ok(Math.abs(g.progress - 1 / RACE_LAPS) < 1e-9);
  assert.equal(s.done, false);
});

test('dopo 20 lanci la corsa è finita e chi è in testa è sul traguardo', () => {
  const laps = [];
  for (let i = 0; i < RACE_LAPS; i++) {
    laps.push(lap({ a: 'grifondoro', c: 'corvonero' }, {
      a: { ok: true, done: true, ms: 3000 + (i % 2) * 5000, fails: 0 },
      c: { ok: true, done: true, ms: 5000, fails: 0 },
    }));
  }
  laps.push(lap({ a: 'grifondoro' }, {}, false)); // lancio aperto: non conta
  const s = raceStandings({ teams: ['grifondoro', 'corvonero'], laps });
  assert.equal(s.done, true);
  assert.equal(s.laps, RACE_LAPS);
  assert.equal(Math.max(...s.teams.map((t) => t.progress)), 1);
});

test('classifica giocatori: più risposte giuste, poi meno tempo', () => {
  const race = {
    teams: ['grifondoro', 'serpeverde'],
    laps: [
      lap({ a: 'grifondoro', b: 'serpeverde', c: 'serpeverde' }, {
        a: { ok: true, done: true, ms: 9000, fails: 0 },
        b: { ok: true, done: true, ms: 3000, fails: 0 },
        c: { ok: false, done: true, ms: 3000, fails: 2 },
      }),
      lap({ a: 'grifondoro', b: 'serpeverde', c: 'serpeverde' }, {
        a: { ok: true, done: true, ms: 9000, fails: 0 },
        b: { ok: true, done: true, ms: 2000, fails: 1 },
      }),
    ],
  };
  const players = [{ id: 'a', name: 'Anna' }, { id: 'b', name: 'Bea' }, { id: 'c', name: 'Ciro' }];
  const r = playerRanking(race, players);
  assert.deepEqual(r.map((x) => x.name), ['Bea', 'Anna', 'Ciro']);
  assert.equal(r[0].errors, 1);
  assert.equal(r[2].errors, 3); // due sbagliate + una senza risposta
  assert.equal(r[2].ok, 0);
});

test('lancio completo quando tutti hanno finito', () => {
  const l = lap({ a: 'grifondoro', b: 'serpeverde' }, { a: { ok: true, done: true, ms: 1, fails: 0 } }, false);
  assert.equal(lapComplete(l), false);
  l.ans.b = { ok: false, done: true, fails: 2, ms: 5 };
  assert.equal(lapComplete(l), true);
});
