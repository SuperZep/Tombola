import {
  generateCard, generateCards, drawNumber, computeWins, nextPrize, cardNumbers,
  prizesFor, validateConfig, limits, DEFAULT_LAYOUT, computeMarkWins,
} from './src/tombola.js?v=35';
import {
  THEMES, MAX_TRIES, getTheme, themeItem, itemSvg, itemLabel, pickQuestion, questionView, isCorrect, pickValid, itemNameHtml,
} from './src/themes/index.js?v=35';
import { richText, plainText, sayWord, enableSayWords, pronHtml } from './src/themes/say.js?v=35';
import { loadSharedEdits } from './src/themes/edits.js?v=35';
import { loadSharedFolders, currentFolders, groupThemes } from './src/themes/folders.js?v=35';
import {
  TEAMS, RACE_LAPS, MAX_TEAM_SIZE, PENALTY_MS, teamInfo, teamIds, smallestTeam, raceStandings, playerRanking, lapComplete,
} from './src/race.js?v=35';
import {
  DEFAULT_HEARTS, MAX_HEARTS, maxHearts, heartsLeft, shieldsOf, awardShield, wrongAnswer, undoHearts, heartsText,
} from './src/hearts.js?v=35';
import qrcode from './vendor/qrcode.mjs';

// parole delle lingue straniere (temi russo e cinese) da toccare per sentirle
enableSayWords();

// Domande dei quiz pubblicate dalla pagina amministratori (data/domande.json):
// si caricano in sottofondo, il master le usa appena arrivano.
loadSharedEdits();
// Cartelle dei temi decise dalla pagina amministratori (data/cartelle.json).
loadSharedFolders();

const PEER_PREFIX = 'tombola-gm-';
const MASTER_KEY = 'tombola-master';
const PLAYER_KEY = 'tombola-player';
const PEER_OPTS = { debug: 1, ...(window.TOMBOLA_PEER_OPTS || {}) };

// Relay TURN (Metered): quando due telefoni non riescono a collegarsi
// direttamente (reti diverse, dati mobili, Wi-Fi che isola i dispositivi)
// i dati passano dal relay. La apiKey è quella "per il browser" di Metered:
// serve solo a chiedere credenziali temporanee, non è la chiave segreta.
const TURN = { app: 'tombola', apiKey: '996433bde2f8394be3061d44e53a41faf563' };
let ICE_SERVERS = null; // null = configurazione predefinita di PeerJS
const iceReady = (async () => {
  if (!TURN.app || !TURN.apiKey || window.TOMBOLA_PEER_OPTS?.config) return;
  try {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 5000);
    const r = await fetch(`https://${TURN.app}.metered.live/api/v1/turn/credentials?apiKey=${encodeURIComponent(TURN.apiKey)}`, { signal: ctl.signal });
    clearTimeout(timer);
    const list = r.ok ? await r.json() : null;
    if (Array.isArray(list) && list.length) ICE_SERVERS = [{ urls: 'stun:stun.l.google.com:19302' }, ...list];
  } catch { /* senza relay si prova lo stesso il collegamento diretto */ }
})();
let iceDone = false;
iceReady.then(() => { iceDone = true; });
const peerOpts = () => (ICE_SERVERS ? { ...PEER_OPTS, config: { iceServers: ICE_SERVERS } } : PEER_OPTS);
let peerGen = 0;
const CONN_OPTS = { reliable: true, serialization: 'json' };

const app = document.getElementById('app');
const params = new URLSearchParams(location.search);

// ---------- utilità ----------
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function randomCode(len = 5) {
  const b = crypto.getRandomValues(new Uint8Array(len));
  return Array.from(b, (x) => CODE_CHARS[x % CODE_CHARS.length]).join('');
}
const uid = () => crypto.getRandomValues(new Uint32Array(2)).join('').slice(0, 14);
const cleanCode = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
const load = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const vibrate = (p) => { try { navigator.vibrate?.(p); } catch { /* niente */ } };

let toastTimer;
function toast(msg, ms = 3000) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), ms);
}

function joinUrl(code) {
  return `${location.origin}${location.pathname}?g=${code}`;
}

function qrImg(text) {
  const qr = qrcode(0, 'M');
  qr.addData(text);
  qr.make();
  return `<img alt="QR per entrare" src="${qr.createDataURL(6, 2)}">`;
}

// prizes: [{ key, label }] nell'ordine in cui si vincono
function winsList(wins, prizes, myId) {
  const next = prizes.find((p) => !wins[p.key]);
  return `<ul class="wins">${prizes.map((p) => {
    const w = wins[p.key];
    let who = '<span class="muted">—</span>';
    if (w) {
      const names = [...new Set(w.winners.map((x) => (x.playerId === myId ? 'Tu' : x.name)))];
      who = `${esc(names.join(', '))} <span class="muted small">(col ${esc(w.what ?? w.number)})</span>`;
    }
    return `<li class="${p === next ? 'next' : ''}"><span class="prize">${esc(p.label)}</span><span class="who">${who}</span></li>`;
  }).join('')}</ul>`;
}

function cardHtml(card, drawnSet, last, label, tag) {
  const cells = card.grid.flat().map((n) => {
    if (n === null) return '<span class="empty"></span>';
    const hit = drawnSet.has(n);
    return `<span class="n${hit ? ' hit' : ''}${hit && n === last ? ' just' : ''}">${n}</span>`;
  }).join('');
  const got = cardNumbers(card.grid).filter((n) => drawnSet.has(n)).length;
  return `<div class="card"><div class="head"><span>${esc(label)}</span>${tag ? `<span class="tag">${esc(tag)}</span>` : ''}<span>${got}/${cardNumbers(card.grid).length}</span></div><div class="grid">${cells}</div></div>`;
}

// Miniatura di una cartella per il master: proprietario, caselle segnate, esplosa, premi vinti.
function miniCardHtml(card, { name, idx, theme, drawnSet, closed, won, last, hearts = null, maxH = 0 }) {
  const cells = card.grid.flat().map((n) => {
    if (n === null) return '<span class="e"></span>';
    const hit = theme ? closed.has(n) : drawnSet.has(n);
    const cls = `${hit ? 'hit' : ''}${n === last ? ' just' : ''}`;
    return theme
      ? `<span class="${cls}" title="${esc(itemName(theme, n))}">${itemSvg(theme, n)}</span>`
      : `<span class="${cls}">${n}</span>`;
  }).join('');
  const size = cardNumbers(card.grid).length;
  const got = theme ? closed.size : cardNumbers(card.grid).filter((n) => drawnSet.has(n)).length;
  const badges = [card.exploded ? '<b class="mb boom">💥 Esplosa</b>' : '', ...won.map((l) => `<b class="mb win">🏆 ${esc(l)}</b>`)].join('');
  return `<div class="mini${card.exploded ? ' exploded' : ''}${won.length ? ' winner' : ''}">
    <div class="mh"><span class="who">${esc(name)}${idx ? ` <small>#${idx}</small>` : ''}</span><span class="cnt">${got}/${size}</span></div>
    ${hearts != null && !card.exploded ? `<div class="mlife" title="Cuori rimasti: ${hearts} su ${maxH}">${heartsText(hearts, maxH)}</div>` : ''}
    <div class="mg${theme ? ' art' : ''}">${cells}</div>${badges ? `<div class="mbs">${badges}</div>` : ''}</div>`;
}

// ---------- tombola tematica ----------
const itemName = (theme, n) => themeItem(theme, n)?.name ?? String(n);

// Cartella con le immagini. card: { id, grid, closed?, fails?, exploded?, since? }
// opts: { drawn, last, label, tag, play } — play = il giocatore può toccare le caselle
function themeCardHtml(card, theme, { drawn = [], last = null, label = '', tag = '', play = false, anim = false, maxHearts: maxH = 0 } = {}) {
  const at = new Map(drawn.map((n, i) => [n, i]));
  const closed = new Set(card.closed ?? []);
  const fails = card.fails ?? {};
  const cells = card.grid.flat().map((n) => {
    if (n === null) return '<span class="empty"></span>';
    const i = at.get(n);
    const out = i !== undefined;
    const isClosed = closed.has(n);
    const open = play && out && !isClosed && !card.exploded && i >= (card.since ?? 0);
    const cls = ['n', 'art-cell',
      isClosed ? 'closed' : '', open ? 'open' : '', out && !isClosed && !open ? 'late' : '',
      open && fails[n] ? 'warn' : '', n === last ? 'just' : ''].filter(Boolean).join(' ');
    const badge = isClosed ? '<i class="tick">✓</i>' : open && fails[n] ? '<i class="bang">!</i>' : '';
    return `<span class="${cls}" data-card="${esc(card.id ?? '')}" data-n="${n}" title="${esc(itemName(theme, n))}">${itemSvg(theme, n)}<em>${esc(itemLabel(theme, n))}</em>${badge}</span>`;
  }).join('');
  const size = cardNumbers(card.grid).length;
  const status = card.exploded ? '<span class="tag boom-tag">💥 Esplosa</span>' : tag ? `<span class="tag">${esc(tag)}</span>` : '';
  const life = maxH && !card.exploded && card.hearts != null
    ? `<div class="card-life${card.hearts <= 1 ? ' low' : ''}" title="Cuori rimasti: ${card.hearts} su ${maxH}">${heartsText(card.hearts, maxH)}</div>` : '';
  return `<div class="card theme-card${card.exploded ? ' exploded' : ''}${anim ? ' boom-anim' : ''}" data-id="${esc(card.id ?? '')}">
    <div class="head"><span>${esc(label)}</span>${status}<span>${closed.size}/${size}</span></div>${life}
    <div class="grid">${cells}</div>
    ${card.exploded ? '<div class="boom-stamp">💥 Cartella esplosa<small>non può più vincere</small></div>' : ''}</div>`;
}

// meaning = mostra il significato delle parole dei temi delle lingue (solo al master)
function lastHtml(theme, last, emptyText, meaning = false) {
  if (!last) return `<div class="num empty">${emptyText}</div>`;
  if (!theme) return `<div class="num">${last}</div>`;
  return `<div class="art-last">${itemSvg(theme, last)}</div><div class="art-name">${itemNameHtml(theme, last, meaning)}</div>`;
}

// ---------- modalità a squadre: corsa dei cavalli ----------
const MEDALS = ['🥇', '🥈', '🥉'];
const fmtSec = (ms) => `${(ms / 1000).toFixed(1).replace('.', ',')} s`;
const lastProgress = new Map(); // dove stava ogni cavallo all'ultimo disegno, per farlo correre

// race = { teams: [{ id, progress, place, size }], lap, done }; mine = squadra del giocatore
function raceHtml(race, mine = null) {
  const started = race.lap > 0;
  const winner = race.done && race.teams.find((t) => t.place === 1);
  const head = race.done
    ? `🏁 Corsa finita! Vince <b>${esc(teamInfo(winner?.id)?.name ?? '')}</b>`
    : started ? `Lancio <b>${race.lap}</b> di ${RACE_LAPS}` : `${RACE_LAPS} lanci · si parte alla prima estrazione`;
  const lanes = race.teams.map((t) => {
    const info = teamInfo(t.id);
    const from = lastProgress.get(t.id) ?? t.progress;
    const medal = started && race.lapsClosed && t.size ? (MEDALS[t.place - 1] ?? '') : '';
    return `<div class="lane${t.id === mine ? ' mine' : ''}${t.size ? '' : ' empty'}" style="--c:${info.color};--a:${info.accent}">
      <span class="lane-name"><span class="lane-ico">${info.emoji}</span><span class="lane-txt"><b>${esc(info.name)}</b><small>${t.size}/${MAX_TEAM_SIZE}${medal ? ` · ${medal}` : ''}</small></span></span>
      <span class="track"><span class="horse" data-team="${t.id}" data-to="${t.progress}" style="--p:${from}">🏇</span><span class="finish">🏁</span></span>
    </div>`;
  }).join('');
  return `<div class="race panel"><div class="race-head"><span>🏇 Corsa delle casate</span><span class="muted small">${head}</span></div><div class="lanes">${lanes}</div></div>`;
}

// dopo il disegno i cavalli corrono dalla posizione vecchia a quella nuova
function animateHorses() {
  const horses = app.querySelectorAll('.horse[data-to]');
  if (!horses.length) return;
  requestAnimationFrame(() => requestAnimationFrame(() => horses.forEach((h) => {
    h.style.setProperty('--p', h.dataset.to);
    lastProgress.set(h.dataset.team, Number(h.dataset.to));
  })));
}

function rankingHtml(ranking, myId = null, limit = 0) {
  if (!ranking?.length) return '<p class="muted small">La classifica compare dopo il primo lancio.</p>';
  const rows = limit ? ranking.slice(0, limit) : ranking;
  return `<ol class="ranking">${rows.map((r) => `<li class="${r.playerId === myId ? 'me' : ''}">
    <span class="rk-pos">${MEDALS[r.place - 1] ?? `${r.place}.`}</span>
    <span class="rk-name">${teamInfo(r.team)?.emoji ?? ''} ${esc(r.playerId === myId ? `${r.name} (tu)` : r.name)}</span>
    <span class="rk-stat" title="Risposte giuste">✔ ${r.ok}</span>
    <span class="rk-stat bad" title="Errori e domande senza risposta">✖ ${r.errors}</span>
    <span class="rk-time" title="Tempo totale, penalità comprese">${fmtSec(r.ms)}</span></li>`).join('')}</ol>`;
}

function raceFinalHtml(race, myId = null) {
  const order = [...race.teams].filter((t) => t.size).sort((a, b) => a.place - b.place);
  return `<div class="popup-emoji">🏁</div>
    <div class="popup-prize">Vince ${esc(teamInfo(order[0]?.id)?.name ?? '')}!</div>
    <div class="race-podium">${order.map((t) => `<span style="--c:${teamInfo(t.id).color}">${MEDALS[t.place - 1] ?? `${t.place}°`} ${teamInfo(t.id).emoji} ${esc(teamInfo(t.id).name)}</span>`).join('')}</div>
    <div class="muted small" style="margin:8px 0 4px">Classifica dei giocatori: più risposte giuste, poi meno tempo (${PENALTY_MS / 1000} s di penalità per ogni errore)</div>
    ${rankingHtml(race.ranking, myId, 10)}`;
}

function newPrizes(prizes, before, after) {
  return prizes.filter((p) => !before?.[p.key] && after?.[p.key]);
}

// ---------- festa: suono, coriandoli, popup ----------
let audioCtx = null;
function unlockAudio() {
  try {
    audioCtx ??= new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
  } catch { /* audio non disponibile */ }
}
// i browser fanno partire l'audio solo dopo un tocco dell'utente
['pointerdown', 'keydown', 'touchend'].forEach((ev) => document.addEventListener(ev, unlockAudio, { passive: true }));

function playFanfare(big = false) {
  if (!audioCtx || audioCtx.state !== 'running') return;
  const t0 = audioCtx.currentTime + 0.02;
  const master = audioCtx.createGain();
  master.gain.value = 0.22;
  master.connect(audioCtx.destination);
  const note = (freq, start, dur, type = 'triangle', vol = 1) => {
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t0 + start);
    g.gain.exponentialRampToValueAtTime(vol, t0 + start + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + start + dur);
    o.connect(g); g.connect(master);
    o.start(t0 + start); o.stop(t0 + start + dur + 0.05);
  };
  // ta-ta-ta-taaa! (do-mi-sol-do), più lunga per la tombola
  const seq = big
    ? [[523, 0, .14], [659, .14, .14], [784, .28, .14], [1047, .42, .3], [784, .72, .12], [1047, .84, .7]]
    : [[523, 0, .12], [659, .12, .12], [784, .24, .12], [1047, .36, .55]];
  for (const [f, st, d] of seq) { note(f, st, d); note(f * 2, st, d, 'sine', .35); }
  const end = seq[seq.length - 1];
  [523, 659, 784].forEach((f) => note(f, end[1], end[2] + .1, 'sawtooth', .12));
  // scintillio
  for (let i = 0; i < (big ? 14 : 8); i++) note(1800 + Math.random() * 1600, .4 + i * .05, .12, 'sine', .25);
}

function confetti(amount = 140) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.createElement('canvas');
  cv.className = 'confetti';
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = innerWidth, H = innerHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  ctx.scale(dpr, dpr);
  const colors = ['#b3261e', '#f2c14e', '#2e7d32', '#ffffff', '#e86a5c', '#6c8fe0', '#b672d6'];
  const parts = Array.from({ length: amount }, (_, i) => {
    const fromLeft = i % 2 === 0;
    return {
      x: fromLeft ? -10 : W + 10, y: H * (0.55 + Math.random() * 0.3),
      vx: (fromLeft ? 1 : -1) * (4 + Math.random() * 7), vy: -(9 + Math.random() * 9),
      w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, r: Math.random() * 6.28, vr: (Math.random() - .5) * .4,
      c: colors[i % colors.length], round: Math.random() < .25,
    };
  });
  const start = performance.now();
  const frame = (now) => {
    const t = now - start;
    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      p.vy += 0.28; p.vx *= 0.985; p.vy *= 0.985;
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save();
      ctx.globalAlpha = t > 2600 ? Math.max(0, 1 - (t - 2600) / 900) : 1;
      ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c;
      if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, 6.28); ctx.fill(); }
      else ctx.fillRect(-p.w / 2, -p.h / 4, p.w, p.h / 2 * (0.4 + Math.abs(Math.cos(p.r))));
      ctx.restore();
    }
    if (t < 3500) requestAnimationFrame(frame); else cv.remove();
  };
  requestAnimationFrame(frame);
}

// risposta giusta: din-don
function playDing() {
  if (!audioCtx || audioCtx.state !== 'running') return;
  const t0 = audioCtx.currentTime + 0.01;
  [[880, 0], [1320, 0.11]].forEach(([f, st]) => {
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t0 + st);
    g.gain.exponentialRampToValueAtTime(0.25, t0 + st + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + st + 0.35);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(t0 + st); o.stop(t0 + st + 0.4);
  });
}

// esplosione: rumore che si spegne + colpo basso
function playBoom() {
  if (!audioCtx || audioCtx.state !== 'running') return;
  const t0 = audioCtx.currentTime + 0.01;
  const len = Math.floor(audioCtx.sampleRate * 1.6);
  const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5);
  const noise = audioCtx.createBufferSource();
  noise.buffer = buf;
  const lp = audioCtx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(4000, t0);
  lp.frequency.exponentialRampToValueAtTime(150, t0 + 1.4);
  const ng = audioCtx.createGain();
  ng.gain.value = 0.9;
  noise.connect(lp); lp.connect(ng); ng.connect(audioCtx.destination);
  noise.start(t0);
  const o = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  o.type = 'sine';
  o.frequency.setValueAtTime(110, t0);
  o.frequency.exponentialRampToValueAtTime(30, t0 + 0.6);
  g.gain.setValueAtTime(0.9, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.8);
  o.connect(g); g.connect(audioCtx.destination);
  o.start(t0); o.stop(t0 + 0.9);
}

// schegge e fiamme che partono dal centro di un rettangolo
function explosion(rect) {
  const cx = rect ? rect.left + rect.width / 2 : innerWidth / 2;
  const cy = rect ? rect.top + rect.height / 2 : innerHeight / 2;
  const flash = document.createElement('div');
  flash.className = 'boom-flash';
  flash.style.setProperty('--x', `${cx}px`);
  flash.style.setProperty('--y', `${cy}px`);
  flash.innerHTML = '<span>💥</span>';
  document.body.appendChild(flash);
  setTimeout(() => flash.remove(), 1400);
  document.body.classList.remove('quake'); void document.body.offsetWidth; document.body.classList.add('quake');
  setTimeout(() => document.body.classList.remove('quake'), 700);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.createElement('canvas');
  cv.className = 'confetti';
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = innerWidth, H = innerHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  ctx.scale(dpr, dpr);
  const fire = ['#ffde59', '#ffb02e', '#ff7a1a', '#e8361c', '#b3261e'];
  const parts = Array.from({ length: 170 }, (_, i) => {
    const a = Math.random() * Math.PI * 2;
    const sp = 3 + Math.random() * 11;
    const shard = i % 4 === 0;
    return {
      x: cx + (Math.random() - .5) * (rect?.width ?? 60) * .6, y: cy + (Math.random() - .5) * (rect?.height ?? 60) * .6,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 3, r: Math.random() * 6.28, vr: (Math.random() - .5) * .5,
      s: shard ? 6 + Math.random() * 9 : 3 + Math.random() * 6, shard,
      c: shard ? ['#3a3f4b', '#6b7385', '#fffdf8', '#2f8f4e'][i % 4 === 0 ? (i / 4) % 4 : 0] : fire[i % fire.length],
    };
  });
  const start = performance.now();
  const frame = (now) => {
    const t = now - start;
    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      p.vy += p.shard ? 0.35 : 0.12; p.vx *= 0.97; p.vy *= 0.97;
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - t / (p.shard ? 2000 : 1100));
      ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c;
      if (p.shard) { ctx.beginPath(); ctx.moveTo(-p.s / 2, -p.s / 3); ctx.lineTo(p.s / 2, 0); ctx.lineTo(-p.s / 4, p.s / 2); ctx.closePath(); ctx.fill(); }
      else { ctx.beginPath(); ctx.arc(0, 0, p.s * Math.max(0.2, 1 - t / 1200), 0, 6.28); ctx.fill(); }
      ctx.restore();
    }
    if (t < 2100) requestAnimationFrame(frame); else cv.remove();
  };
  requestAnimationFrame(frame);
}

function celebrate({ big = false, mine = false } = {}) {
  playFanfare(big);
  confetti(big ? 260 : mine ? 200 : 120);
  if (big) setTimeout(() => confetti(200), 700);
}

const popupQueue = [];
function showPopup(html) {
  popupQueue.push(html);
  if (popupQueue.length === 1) openNextPopup();
}
function openNextPopup() {
  const html = popupQueue[0];
  if (!html) return;
  const el = document.createElement('div');
  el.className = 'popup-back';
  el.innerHTML = `<div class="popup" role="dialog" aria-modal="true">${html}<button class="big" id="popup-ok">Evviva!</button></div>`;
  document.body.appendChild(el);
  el.querySelector('#popup-ok').onclick = () => { el.remove(); popupQueue.shift(); openNextPopup(); };
}

// ---------- schermata iniziale ----------
function renderHome() {
  const m = load(MASTER_KEY);
  const pl = load(PLAYER_KEY);
  const pick5 = () => { const set = new Set(); while (set.size < 5) set.add(1 + Math.floor(Math.random() * 90)); return [...set]; };
  const balls = pick5();
  app.innerHTML = `
    <header class="hero">
      <div class="snow" aria-hidden="true">${'<i></i>'.repeat(14)}</div>
      <p class="hero-kicker">✦ Ogni occasione è buona per una tombola ✦</p>
      <h1 class="hero-title">Tombola</h1>
      <p class="hero-sub">Le cartelle sul telefono, i numeri in tempo reale.<br>Niente fagioli da perdere sotto il divano.</p>
      <div class="balls" id="balls" aria-hidden="true">
        ${balls.map((n, i) => `<span class="ball b${i}" style="animation-delay:${i * 0.18}s">${n}</span>`).join('')}
      </div>
    </header>

    ${pl?.code || m?.code ? `<section class="resume">
      ${pl?.code ? `<button id="rejoin" class="resume-btn"><span class="ico">↩︎</span><span><b>Rientra come ${esc(pl.name)}</b><small>Partita ${esc(pl.code)}</small></span></button>` : ''}
      ${m?.code ? `<button id="resume" class="resume-btn"><span class="ico">▶︎</span><span><b>Riprendi la tua partita</b><small>Sei il master di ${esc(m.code)}</small></span></button>` : ''}
    </section>` : ''}

    <section class="choices">
      <button id="join" class="choice play">
        <span class="choice-ico">🎟️</span>
        <span class="choice-txt"><b>Gioca</b><small>Inquadra il QR o scrivi il codice e ricevi le tue cartelle</small></span>
        <span class="arrow">›</span>
      </button>
      <button id="create" class="choice host">
        <span class="choice-ico">🎩</span>
        <span class="choice-txt"><b>Conduci la partita</b><small>Estrai i numeri, scegli cartelle e premi</small></span>
        <span class="arrow">›</span>
      </button>
    </section>

    <section class="how">
      <div><span>1</span>Il master crea la partita</div>
      <div><span>2</span>Gli altri inquadrano il QR</div>
      <div><span>3</span>Si estrae: ambo, terno… tombola!</div>
    </section>
    <p class="center muted small">Il telefono del master tiene la partita: lascialo con la pagina aperta.</p>
    <a class="home-admin" href="admin.html">⚙️ Domande dei quiz (amministratori)</a>`;
  document.getElementById('join').onclick = () => renderJoin('');
  document.getElementById('create').onclick = () => {
    if (m?.code && !confirm(`La partita ${m.code} verrà chiusa. Continuare?`)) return;
    renderCreate();
  };
  if (m?.code) document.getElementById('resume').onclick = () => { M.state = m; startMaster(); };
  if (pl?.code) document.getElementById('rejoin').onclick = () => startPlayer(pl.code, pl.name);
  document.getElementById('balls').onclick = () => {
    const nums = pick5();
    document.querySelectorAll('#balls .ball').forEach((b, i) => {
      b.textContent = nums[i];
      b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; b.style.animationDelay = `${i * 0.12}s`;
    });
    vibrate(30);
  };
}

// =====================================================================
// MASTER
// =====================================================================
const M = { showJoin: null, state: null, peer: null, conns: new Map(), online: false, note: '', voice: false, wakeLock: null, last: null };

// Scelta del tipo di tombola: la classica, poi i temi raggruppati nelle
// cartelle decise dagli amministratori, poi i temi senza cartella.
function kindChoicesHtml() {
  const themeIds = Object.keys(THEMES);
  const { folders, loose } = groupThemes(currentFolders(themeIds), themeIds);
  const kind = (t) => `<label class="kind"><input type="radio" name="kind" value="${esc(t.id)}"><span><b>${esc(t.emoji)} ${esc(t.name)}</b><small>${esc(t.description)}</small></span></label>`;
  return `<div class="kinds"><label class="kind classic"><input type="radio" name="kind" value="" checked><span><b>🎱 Classica</b><small>Con i numeri, si segnano da soli</small></span></label></div>
    <div class="kind-folders">${folders.filter((f) => f.themes.length).map((f) => `<details class="kind-folder">
      <summary><span class="kf-ico">📁</span><b>${esc(f.name)}</b><small>${f.themes.length} ${f.themes.length === 1 ? 'tema' : 'temi'}</small><span class="kf-pick"></span></summary>
      <div class="kinds">${f.themes.map((id) => kind(THEMES[id])).join('')}</div>
    </details>`).join('')}</div>
    ${loose.length ? `<div class="kinds">${loose.map((id) => kind(THEMES[id])).join('')}</div>` : ''}`;
}

function renderCreate() {
  app.innerHTML = `
    <div class="page-head"><h1>Nuova partita</h1><button id="to-home" class="home-btn" aria-label="Torna alla home" title="Home">🏠 Home</button></div>
    <div class="panel">
      <label>Tipo di tombola</label>
      <div id="kind">${kindChoicesHtml()}</div>
      <p class="muted small hidden" id="kind-note"></p>
      <div id="hearts-box" class="team-box hidden">
        <label for="hearts">❤️ Cuori di ogni cartella</label>
        <div class="hearts-set">
          <button type="button" class="round secondary" id="hearts-minus" aria-label="Un cuore in meno">−</button>
          <input id="hearts" type="number" inputmode="numeric" min="1" max="${MAX_HEARTS}" value="${DEFAULT_HEARTS}">
          <button type="button" class="round secondary" id="hearts-plus" aria-label="Un cuore in più">+</button>
          <span class="hearts-show" id="hearts-show"></span>
        </div>
        <p class="muted small">Ogni risposta sbagliata toglie un cuore alla cartella: quando finiscono la cartella esplode 💥 ed è fuori dal gioco.</p>
        <label class="switch"><input type="checkbox" id="shield-on" checked> 🛡 Scudo al più veloce</label>
        <p class="muted small">A ogni estrazione il primo giocatore che risponde giusto vince uno scudo: il suo prossimo errore non gli costa cuori. Gli scudi si accumulano.</p>
      </div>
      <div id="team-box" class="team-box hidden">
        <label class="switch"><input type="checkbox" id="teams-on"> 🏇 Modalità a squadre: corsa dei cavalli</label>
        <div id="team-opts" class="hidden">
          <label for="teams">Quante squadre?</label>
          <div class="team-choice" id="teams">${[2, 3, 4, 5].map((k) => `<label class="tc"><input type="radio" name="teams" value="${k}" ${k === 4 ? 'checked' : ''}><span>${k}</span></label>`).join('')}</div>
          <div class="team-preview" id="team-preview"></div>
          <p class="muted small">Massimo ${MAX_TEAM_SIZE} giocatori per squadra: ognuno sceglie la sua quando entra. La corsa dura ${RACE_LAPS} lanci: a ogni estrazione <b>tutti</b> rispondono a una domanda sull'immagine estratta e il cavallo della squadra avanza tanto più quanto più è basso il tempo medio dei suoi giocatori. Ogni errore (o domanda senza risposta) aggiunge ${PENALTY_MS / 1000} secondi di penalità. Il tempo massimo di ogni lancio è quello del timer. Alla fine c'è la classifica dei giocatori.</p>
        </div>
      </div>
      <label for="total" id="total-label">Quanti numeri in tutto?</label>
      <input id="total" type="number" inputmode="numeric" value="90">
      <label for="rows">Righe di ogni cartella</label>
      <input id="rows" type="number" inputmode="numeric" min="1" max="6" value="${DEFAULT_LAYOUT.rows}">
      <label for="per" id="per-label">Numeri in ogni cartella</label>
      <input id="per" type="number" inputmode="numeric" value="${DEFAULT_LAYOUT.perCard}">
      <p class="muted small" id="hint"></p>
      <div id="preview"></div>
      <label>Premi in palio</label>
      <div id="prizes" class="checks"></div>
      <p class="muted small">La tombola classica è 90 numeri, 3 righe, 15 numeri per cartella. Le cartelle hanno sempre 9 colonne.</p>
      <label for="def">Cartelle per ogni giocatore che entra</label>
      <input id="def" type="number" inputmode="numeric" min="0" max="20" value="2">
      <p class="muted small">Poi puoi cambiarle per ciascuno prima di iniziare a estrarre.</p>
      <button id="go" class="big">Crea partita</button>
      <button id="back" class="ghost">Indietro</button>
    </div>`;
  document.getElementById('back').onclick = renderHome;
  document.getElementById('to-home').onclick = renderHome;
  const val = (id) => Number(document.getElementById(id).value);
  const kindTheme = () => getTheme(document.querySelector('#kind input:checked')?.value);
  let classicTotal = 90;
  document.querySelectorAll('#kind input').forEach((r) => { r.onchange = () => {
    const theme = kindTheme();
    // nella cartella chiusa si legge quale tema è scelto
    document.querySelectorAll('#kind .kind-folder').forEach((d) => {
      const on = d.querySelector('input:checked');
      d.classList.toggle('has-pick', !!on);
      d.querySelector('.kf-pick').textContent = on ? `${theme.emoji} ${theme.name}` : '';
    });
    const tot = document.getElementById('total');
    const note = document.getElementById('kind-note');
    document.getElementById('team-box').classList.toggle('hidden', !theme);
    document.getElementById('hearts-box').classList.toggle('hidden', !theme);
    if (theme) {
      if (!tot.disabled) classicTotal = val('total');
      tot.value = theme.items.length; tot.disabled = true;
      document.getElementById('total-label').textContent = 'Immagini diverse in tutto (fisse per il tema)';
      document.getElementById('per-label').textContent = 'Caselle in ogni cartella';
      note.textContent = `${theme.items.length} immagini al posto dei numeri. Per chiudere una casella estratta il giocatore risponde a una domanda: se sbaglia perde un cuore e può riprovare con un'altra domanda.`;
      note.classList.remove('hidden');
    } else {
      tot.disabled = false; tot.value = classicTotal;
      document.getElementById('total-label').textContent = 'Quanti numeri in tutto?';
      document.getElementById('per-label').textContent = 'Numeri in ogni cartella';
      note.classList.add('hidden');
    }
    hint();
  }; });
  const heartsVal = () => Math.max(1, Math.min(MAX_HEARTS, Math.floor(val('hearts') || DEFAULT_HEARTS)));
  const paintHearts = () => { document.getElementById('hearts-show').textContent = heartsText(heartsVal(), heartsVal()); };
  const stepHearts = (d) => { document.getElementById('hearts').value = Math.max(1, Math.min(MAX_HEARTS, heartsVal() + d)); paintHearts(); };
  document.getElementById('hearts').oninput = paintHearts;
  document.getElementById('hearts-minus').onclick = () => stepHearts(-1);
  document.getElementById('hearts-plus').onclick = () => stepHearts(1);
  paintHearts();
  const teamCount = () => Number(document.querySelector('#teams input:checked')?.value || 4);
  const paintTeams = () => {
    document.getElementById('team-opts').classList.toggle('hidden', !document.getElementById('teams-on').checked);
    document.getElementById('team-preview').innerHTML = teamIds(teamCount()).map((id) => {
      const t = teamInfo(id);
      return `<span class="team-pill" style="--c:${t.color};--a:${t.accent}">${t.emoji} ${esc(t.name)}</span>`;
    }).join('');
  };
  document.getElementById('teams-on').onchange = paintTeams;
  document.querySelectorAll('#teams input').forEach((r) => { r.onchange = paintTeams; });
  paintTeams();
  const unchecked = new Set(); // premi tolti dal master, ricordati se cambia la cartella
  const renderPrizeChecks = (list) => {
    const box = document.getElementById('prizes');
    if (!list) { box.innerHTML = ''; return; }
    box.innerHTML = list.map((p) => `<label class="check"><input type="checkbox" value="${p.key}" ${unchecked.has(p.key) ? '' : 'checked'}> ${esc(p.label)}</label>`).join('');
    box.querySelectorAll('input').forEach((i) => { i.onchange = () => { if (i.checked) unchecked.delete(i.value); else unchecked.add(i.value); }; });
  };
  const hint = () => {
    const rows = val('rows');
    const el = document.getElementById('hint');
    if (!Number.isInteger(rows) || rows < 1 || rows > 6) { el.textContent = 'Le righe vanno da 1 a 6.'; document.getElementById('preview').innerHTML = ''; renderPrizeChecks(null); return; }
    const L = limits(rows);
    const pv = document.getElementById('preview');
    let txt = kindTheme()
      ? `Con ${rows} ${rows === 1 ? 'riga' : 'righe'}: da ${L.perCard[0]} a ${L.perCard[1]} caselle per cartella${L.total[0] > val('total') ? ` (il tema ha ${val('total')} immagini: usa al massimo ${Math.floor(val('total') / 9)} righe)` : ''}.`
      : `Con ${rows} ${rows === 1 ? 'riga' : 'righe'}: da ${L.perCard[0]} a ${L.perCard[1]} numeri per cartella, totale da ${L.total[0]} a ${L.total[1]}.`;
    try {
      validateConfig({ total: val('total'), rows, perCard: val('per') });
      renderPrizeChecks(prizesFor({ rows, perCard: val('per') }));
      const grid = generateCard(val('total'), { rows, perCard: val('per') });
      const theme = kindTheme();
      pv.innerHTML = `${theme ? themeCardHtml({ grid }, theme, { label: 'Esempio di cartella' }) : cardHtml({ grid }, new Set(), null, 'Esempio di cartella')}<p class="center" style="margin:0"><button type="button" class="ghost small" id="again">Mostra un'altra cartella</button></p>`;
      document.getElementById('again').onclick = hint;
    } catch (e) {
      renderPrizeChecks(null);
      pv.innerHTML = `<div class="card preview-off"><p class="center muted small">${esc(e.message)}</p></div>`;
    }
    el.textContent = txt;
  };
  ['total', 'rows', 'per'].forEach((id) => { document.getElementById(id).oninput = hint; });
  hint();
  document.getElementById('go').onclick = () => {
    const total = val('total');
    const rows = val('rows');
    const perCard = val('per');
    const def = Math.max(0, Math.min(20, Math.floor(val('def') || 0)));
    try { validateConfig({ total, rows, perCard }); } catch (e) { toast(e.message, 5000); return; }
    const prizeKeys = [...document.querySelectorAll('#prizes input:checked')].map((i) => i.value);
    if (!prizeKeys.length) { toast('Scegli almeno un premio'); return; }
    M.state = { code: randomCode(5), total, rows, perCard, prizeKeys, defaultCards: def, players: [], cards: [], drawn: [], created: Date.now() };
    const theme = kindTheme();
    if (theme) {
      Object.assign(M.state, { theme: theme.id, marks: [], tries: {}, hearts: heartsVal(), shield: document.getElementById('shield-on').checked });
      if (M.state.shield) M.state.shields = { got: [], used: [] };
    }
    if (theme && document.getElementById('teams-on').checked) M.state.race = { teams: teamIds(teamCount()), laps: [] };
    saveMaster();
    startMaster();
  };
}

function saveMaster() { save(MASTER_KEY, M.state); }
const layoutOf = (st) => ({ rows: st.rows ?? DEFAULT_LAYOUT.rows, perCard: st.perCard ?? DEFAULT_LAYOUT.perCard });
const masterPrizes = () => {
  const all = prizesFor(layoutOf(M.state));
  const keys = M.state.prizeKeys;
  const chosen = keys ? all.filter((p) => keys.includes(p.key)) : all;
  return chosen.length ? chosen : all;
};
const themeOf = (st) => getTheme(st?.theme);
const publicPrizes = (prizes) => prizes.map(({ key, label }) => ({ key, label }));

function startMaster() {
  history.replaceState(null, '', location.pathname);
  M.last = computeWinsPublic();
  openMasterPeer();
  requestWakeLock();
  renderMaster();
}

function openMasterPeer() {
  if (M.peer && !M.peer.destroyed) M.peer.destroy();
  M.peer = null;
  M.note = 'Collegamento…';
  const gen = ++peerGen;
  iceReady.then(() => { if (gen === peerGen && M.state) createMasterPeer(); });
}

function createMasterPeer() {
  const peer = new Peer(PEER_PREFIX + M.state.code, peerOpts());
  M.peer = peer;
  M.note = 'Collegamento…';
  peer.on('open', () => { M.online = true; M.note = ''; renderMaster(); });
  peer.on('connection', handleMasterConn);
  peer.on('disconnected', () => {
    M.online = false; M.note = 'Connessione persa, riprovo…'; renderMaster();
    setTimeout(() => { if (M.peer === peer && !peer.destroyed && peer.disconnected) peer.reconnect(); }, 3000);
  });
  peer.on('error', (err) => {
    if (M.peer !== peer) return;
    if (err.type === 'unavailable-id') {
      // dopo un ricaricamento il server tiene il codice occupato per qualche secondo
      M.online = false; M.note = 'Riattivo la partita…'; renderMaster();
      peer.destroy();
      setTimeout(() => { if (M.peer === peer && M.state) openMasterPeer(); }, 4000);
    } else if (['network', 'server-error', 'socket-error', 'socket-closed'].includes(err.type)) {
      M.online = false; M.note = 'Nessuna connessione, riprovo…'; renderMaster();
    } else {
      console.warn('peer', err.type, err);
    }
  });
}

function handleMasterConn(conn) {
  conn.on('data', (msg) => {
    if (!msg || !M.state) return;
    if (msg.t === 'hello') masterHello(conn, msg);
    else if (conn.playerId && msg.t === 'ask') masterAsk(conn, msg);
    else if (conn.playerId && msg.t === 'answer') masterAnswer(conn, msg);
    else if (conn.playerId && msg.t === 'team') masterTeam(conn, msg);
    else if (conn.playerId && msg.t === 'ra') masterRaceAnswer(conn, msg);
  });
  const gone = () => {
    if (conn.playerId && M.conns.get(conn.playerId) === conn) {
      M.conns.delete(conn.playerId);
      renderMaster();
    }
  };
  conn.on('close', gone);
  conn.on('error', gone);
}

function masterHello(conn, msg) {
    const st = M.state;
    let p = msg.token && st.players.find((x) => x.token === msg.token);
    if (!p) {
      const name = String(msg.name || '').trim().slice(0, 24) || `Giocatore ${st.players.length + 1}`;
      p = { id: uid(), token: uid() + uid(), name };
      st.players.push(p);
      if (st.drawn.length === 0 && st.defaultCards > 0) addCards(p.id, st.defaultCards);
      saveMaster();
      toast(`${p.name} è entrato`);
    }
    const old = M.conns.get(p.id);
    if (old && old !== conn) old.close();
    M.conns.set(p.id, conn);
    conn.playerId = p.id;
    conn.send({ t: 'welcome', playerId: p.id, token: p.token, name: p.name, code: st.code });
    sendState(p.id);
    renderMaster();
}

// ----- domande della tombola tematica (il master controlla le risposte) -----
function closeError(card, n) {
  const st = M.state;
  if (!themeOf(st)) return 'In questa partita le caselle si segnano da sole';
  if (!card) return 'Cartella non trovata';
  if (card.exploded) return 'Questa cartella è esplosa';
  if (!cardNumbers(card.grid).includes(n)) return 'Non è nella tua cartella';
  const i = st.drawn.indexOf(n);
  if (i < 0) return 'Non è ancora uscito';
  if (i < (card.since ?? 0)) return 'È uscito prima che ricevessi questa cartella';
  if (st.marks.some((m) => m.cardId === card.id && m.n === n)) return 'Casella già chiusa';
  const lap = openLap(st);
  if (lap?.n === n && card.playerId in lap.members && !lap.ans[card.playerId]?.done) return 'Rispondi alla domanda della corsa';
  return null;
}

function masterAsk(conn, { cardId, n }) {
  const st = M.state;
  const card = st.cards.find((c) => c.id === cardId && c.playerId === conn.playerId);
  const error = closeError(card, n);
  if (error) { conn.send({ t: 'question', cardId, n, error }); return; }
  const item = themeItem(themeOf(st), n);
  const t = ((st.tries[cardId] ??= {})[n] ??= { fails: 0, pick: null });
  if (!pickValid(item, t.pick)) { t.pick = pickQuestion(item); saveMaster(); }
  conn.send({ t: 'question', cardId, n, ...heartsInfo(st, card), ...questionView(item, t.pick) });
}

// cuori della cartella (o delle cartelle) e scudi del giocatore, per il riquadro della domanda
function heartsInfo(st, card) {
  const cards = Array.isArray(card) ? card : [card];
  return {
    hearts: cards.length ? Math.min(...cards.map((c) => heartsLeft(st, c))) : null,
    maxHearts: maxHearts(st),
    shields: shieldsOf(st, cards[0]?.playerId),
  };
}

function shieldToast(st, pid, won) {
  if (won) toast(`🛡 ${st.players.find((p) => p.id === pid)?.name ?? '?'} è stato il più veloce: vince uno scudo`, 3500);
}

function masterAnswer(conn, { cardId, n, choice }) {
  const st = M.state;
  const card = st.cards.find((c) => c.id === cardId && c.playerId === conn.playerId);
  const t = st.tries[cardId]?.[n];
  const item = themeItem(themeOf(st), n);
  const error = closeError(card, n) || (!pickValid(item, t?.pick) && 'Domanda scaduta, riprova');
  if (error) { if (t) t.pick = null; conn.send({ t: 'result', cardId, n, error }); return; }
  const player = st.players.find((p) => p.id === conn.playerId);
  if (isCorrect(item, t.pick, choice)) {
    st.marks.push({ cardId, n });
    delete st.tries[cardId][n];
    const shieldWon = awardShield(st, conn.playerId, n);
    shieldToast(st, conn.playerId, shieldWon);
    conn.send({ t: 'result', cardId, n, ok: true, shieldWon, shields: shieldsOf(st, conn.playerId) });
  } else {
    t.fails++;
    const q = item.questions[t.pick.q];
    const hit = wrongAnswer(st, conn.playerId, n, [card]);
    if (hit.exploded.length) {
      delete st.tries[cardId][n];
      conn.send({ t: 'result', cardId, n, ok: false, exploded: true, right: q.options[q.answer] });
      toast(`💥 ${player?.name ?? '?'} ha fatto esplodere una cartella!`, 4000);
    } else {
      t.pick = pickQuestion(item, t.pick.q);
      conn.send({ t: 'result', cardId, n, ok: false, shieldUsed: hit.shield, ...heartsInfo(st, card), ...questionView(item, t.pick) });
    }
  }
  saveMaster();
  announce(broadcast());
  renderMaster();
}

// ----- modalità a squadre: corsa dei cavalli -----
function openLap(st) {
  const lap = st.race?.laps[st.race.laps.length - 1];
  return lap && !lap.closed ? lap : null;
}

function masterTeam(conn, { team }) {
  const st = M.state;
  const p = st.players.find((x) => x.id === conn.playerId);
  const err = setTeam(p, team);
  if (err) { conn.send({ t: 'toast', text: err }); sendState(p.id); return; }
  saveMaster(); broadcast(); renderMaster();
}

function setTeam(p, team) {
  const st = M.state;
  if (!st.race || !p) return 'Questa partita non è a squadre';
  if (!st.race.teams.includes(team)) return 'Squadra non valida';
  if (p.team === team) return null;
  if (st.players.filter((x) => x.team === team).length >= MAX_TEAM_SIZE) return `${teamInfo(team).name} è al completo`;
  p.team = team;
  return null;
}

// Le cartelle del giocatore che hanno l'oggetto estratto e possono ancora chiuderlo.
function raceCards(st, pid, n) {
  return st.cards.filter((c) => c.playerId === pid && !c.exploded && cardNumbers(c.grid).includes(n)
    && st.drawn.indexOf(n) >= (c.since ?? 0) && !st.marks.some((m) => m.cardId === c.id && m.n === n));
}

// chiude il lancio in corso; alla fine dei 20 lanci mostra il podio
function raceCloseLap() {
  const st = M.state;
  const lap = openLap(st);
  if (!lap) return;
  lap.closed = true;
  if (st.race.laps.length === RACE_LAPS) {
    const race = racePublic(null);
    celebrate({ big: true });
    showPopup(raceFinalHtml(race));
    const win = race.teams.find((t) => t.place === 1);
    setTimeout(() => speak(`Corsa finita! Vince ${teamInfo(win?.id)?.name ?? ''}`), 1500);
  }
}

// a ogni estrazione parte un nuovo lancio per tutti i giocatori che hanno una squadra
function raceStartLap(n) {
  const st = M.state;
  raceCloseLap();
  if (st.race.laps.length >= RACE_LAPS) return;
  // chi non ha scelto la squadra va in quella con meno giocatori
  for (const p of st.players) if (!p.team) p.team = smallestTeam(st.race.teams, st.players) ?? undefined;
  const members = Object.fromEntries(st.players.filter((p) => p.team).map((p) => [p.id, p.team]));
  if (!Object.keys(members).length) return;
  const item = themeItem(themeOf(st), n);
  const picks = Object.fromEntries(Object.keys(members).map((pid) => [pid, pickQuestion(item)]));
  st.race.laps.push({ n, start: Date.now(), limit: T.dur * 1000, members, picks, ans: {} });
}

function masterRaceAnswer(conn, { k, choice }) {
  const st = M.state;
  const pid = conn.playerId;
  const lap = st.race?.laps[k];
  const item = themeItem(themeOf(st), lap?.n);
  const a = lap && (lap.ans[pid] ??= { fails: 0, ok: false, done: false, ms: 0 });
  let error = null;
  if (!lap || lap.closed) error = 'Tempo scaduto: è già partito un altro lancio';
  else if (!(pid in lap.members)) error = 'Non sei in gara in questo lancio';
  else if (a.done) error = 'Hai già risposto';
  else if (!pickValid(item, lap.picks[pid])) { lap.picks[pid] = pickQuestion(item); error = 'Domanda cambiata, riprova'; }
  if (error) { conn.send({ t: 'rr', k, error }); sendState(pid); return; }
  const player = st.players.find((p) => p.id === pid);
  const ms = Date.now() - lap.start;
  const pick = lap.picks[pid];
  if (isCorrect(item, pick, choice)) {
    Object.assign(a, { ok: true, done: true, ms });
    const cards = raceCards(st, pid, lap.n);
    for (const c of cards) st.marks.push({ cardId: c.id, n: lap.n });
    const shieldWon = awardShield(st, pid, lap.n);
    shieldToast(st, pid, shieldWon);
    conn.send({ t: 'rr', k, ok: true, ms, closed: cards.length, shieldWon, shields: shieldsOf(st, pid) });
  } else {
    a.fails++;
    const q = item.questions[pick.q];
    // ogni errore toglie un cuore a tutte le cartelle che hanno l'oggetto (o consuma lo scudo)
    const hit = wrongAnswer(st, pid, lap.n, raceCards(st, pid, lap.n));
    if (hit.exploded.length) toast(`💥 ${player?.name ?? '?'} ha fatto esplodere ${hit.exploded.length === 1 ? 'una cartella' : `${hit.exploded.length} cartelle`}!`, 4000);
    if (a.fails >= MAX_TRIES) {
      Object.assign(a, { done: true, ms });
      conn.send({ t: 'rr', k, ok: false, done: true, shieldUsed: hit.shield, exploded: hit.exploded, right: q.options[q.answer] });
    } else {
      lap.picks[pid] = pickQuestion(item, pick.q);
      conn.send({ t: 'rr', k, ok: false, shieldUsed: hit.shield, exploded: hit.exploded, ...raceAsk(st, lap, pid, k) });
    }
  }
  if (lapComplete(lap)) raceCloseLap();
  saveMaster();
  announce(broadcast());
  renderMaster();
}

// la domanda del lancio per un giocatore
function raceAsk(st, lap, pid, k) {
  const item = themeItem(themeOf(st), lap.n);
  const fails = lap.ans[pid]?.fails ?? 0;
  const cards = raceCards(st, pid, lap.n);
  return {
    k, n: lap.n, attempt: fails + 1, max: MAX_TRIES, elapsed: Date.now() - lap.start, limit: lap.limit,
    onCard: cards.length > 0, ...(cards.length ? heartsInfo(st, cards) : { shields: shieldsOf(st, pid) }), ...questionView(item, lap.picks[pid]),
  };
}

// lo stato della corsa che vedono tutti (pid = giocatore che lo riceve)
function racePublic(pid) {
  const st = M.state;
  const r = raceStandings(st.race);
  const lap = openLap(st);
  const out = {
    lap: st.race.laps.length, lapsClosed: r.laps, done: r.done,
    teams: r.teams.map((t) => ({ id: t.id, progress: t.progress, place: t.place, size: st.players.filter((p) => p.team === t.id).length })),
    ranking: playerRanking(st.race, st.players).map(({ playerId, name, team, ok, errors, ms, place }) => ({ playerId, name, team, ok, errors, ms, place })),
  };
  if (pid) {
    out.myTeam = st.players.find((p) => p.id === pid)?.team ?? null;
    if (lap && pid in lap.members && !lap.ans[pid]?.done) out.ask = raceAsk(st, lap, pid, st.race.laps.length - 1);
  }
  return out;
}

function addCards(playerId, n) {
  const st = M.state;
  let grids;
  try { grids = generateCards(n, st.total, st.cards.map((c) => c.grid), layoutOf(st)); } catch (e) { toast(e.message, 5000); return false; }
  for (const grid of grids) st.cards.push({ id: uid(), playerId, grid, since: st.drawn.length });
}

function removeCard(playerId) {
  const st = M.state;
  for (let i = st.cards.length - 1; i >= 0; i--) {
    if (st.cards[i].playerId === playerId) { st.cards.splice(i, 1); return; }
  }
}

function computeWinsPublic() {
  const st = M.state;
  const names = Object.fromEntries(st.players.map((p) => [p.id, p.name]));
  const prizes = masterPrizes();
  const theme = themeOf(st);
  const raw = theme ? computeMarkWins(st.cards, st.marks, prizes) : computeWins(st.cards, st.drawn, prizes);
  const out = {};
  for (const { key } of prizes) {
    const w = raw[key];
    out[key] = w && { number: w.number, atDraw: w.atDraw, winners: w.winners.map((x) => ({ ...x, name: names[x.playerId] ?? '?' })) };
    if (w && theme) out[key].what = itemName(theme, w.number);
  }
  return out;
}

function statePayload(pid, wins) {
  const st = M.state;
  return {
    t: 'state',
    total: st.total,
    prizes: publicPrizes(masterPrizes()),
    drawn: st.drawn,
    cards: st.cards.filter((c) => c.playerId === pid).map((c) => (st.theme ? {
      id: c.id, grid: c.grid, since: c.since ?? 0, exploded: !!c.exploded, hearts: heartsLeft(st, c),
      closed: st.marks.filter((m) => m.cardId === c.id).map((m) => m.n),
      fails: Object.fromEntries(Object.entries(st.tries[c.id] ?? {}).filter(([, t]) => t.fails).map(([n, t]) => [n, t.fails])),
    } : { id: c.id, grid: c.grid })),
    ...(st.theme ? { theme: st.theme, maxHearts: maxHearts(st), shield: !!st.shield, shields: shieldsOf(st, pid) } : {}),
    ...(st.race ? { race: racePublic(pid) } : {}),
    wins,
    players: st.players.length,
  };
}

function sendState(pid, wins = computeWinsPublic()) {
  const conn = M.conns.get(pid);
  if (conn?.open) conn.send(statePayload(pid, wins));
}

function broadcast() {
  const wins = computeWinsPublic();
  for (const pid of M.conns.keys()) sendState(pid, wins);
  return wins;
}

function speak(text) {
  if (!M.voice || !('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'it-IT';
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

// ---------- timer tra un'estrazione e l'altra ----------
// Parte da solo a ogni estrazione; il master lo mette in pausa o lo riavvia
// toccandolo. Allo scadere suona e vibra; se richiesto estrae da solo.
const TIMER_KEY = 'tombola-timer';
const T = { dur: 30, auto: false, endAt: 0, left: 0, running: false, ringing: false, ...(load(TIMER_KEY) ?? {}) };
T.running = false; T.ringing = false; T.left = T.dur;
const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const timerLeft = () => (T.running ? Math.max(0, Math.ceil((T.endAt - Date.now()) / 1000)) : T.left);
const saveTimer = () => save(TIMER_KEY, { dur: T.dur, auto: T.auto });

function timerStart(secs = T.dur) {
  T.left = secs; T.endAt = Date.now() + secs * 1000; T.running = true; T.ringing = false;
  paintTimer();
}
function timerPause() { T.left = timerLeft(); T.running = false; paintTimer(); }
function timerStop() { T.running = false; T.ringing = false; T.left = T.dur; paintTimer(); }
function timerTap() {
  if (T.running) timerPause();
  else timerStart(T.ringing || T.left <= 0 ? T.dur : T.left);
}
function timerSetDur(d) {
  T.dur = Math.max(5, Math.min(600, d));
  saveTimer();
  if (!T.running) { T.left = T.dur; T.ringing = false; }
  paintTimer();
}

function playBeep() {
  if (!audioCtx || audioCtx.state !== 'running') return;
  const t0 = audioCtx.currentTime + 0.02;
  [0, 0.25, 0.5].forEach((d, i) => {
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = 'square'; o.frequency.value = i === 2 ? 1320 : 880;
    g.gain.setValueAtTime(0.0001, t0 + d);
    g.gain.exponentialRampToValueAtTime(0.15, t0 + d + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + 0.18);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(t0 + d); o.stop(t0 + d + 0.2);
  });
}

function paintTimer() {
  const el = document.getElementById('timer');
  if (!el) return;
  const left = timerLeft();
  el.querySelector('.timer-time').textContent = T.ringing ? 'Tempo!' : fmtTime(left);
  el.querySelector('.timer-icon').textContent = T.running ? '❚❚' : '▶';
  el.classList.toggle('running', T.running);
  el.classList.toggle('low', T.running && left <= 5);
  el.classList.toggle('ringing', T.ringing);
  el.setAttribute('aria-label', T.running ? `Timer: ${left} secondi, tocca per mettere in pausa` : 'Timer fermo, tocca per avviarlo');
  const d = document.getElementById('timer-dur');
  if (d) d.textContent = `${T.dur} s`;
}

// il lancio della corsa si chiude da solo quando scade il suo tempo
setInterval(() => {
  const lap = M.state && openLap(M.state);
  if (!lap || Date.now() - lap.start < lap.limit + 500) return;
  raceCloseLap();
  saveMaster();
  broadcast();
  renderMaster();
}, 500);

setInterval(() => {
  if (!T.running) return;
  if (timerLeft() > 0) { paintTimer(); return; }
  T.running = false; T.left = 0; T.ringing = true;
  paintTimer();
  playBeep(); vibrate([200, 100, 200]);
  // il bottone Estrai è disattivato a partita finita o senza cartelle
  const btn = document.getElementById('draw');
  if (T.auto && M.state && btn && !btn.disabled) masterDraw();
}, 250);

function masterDraw() {
  const st = M.state;
  const n = drawNumber(st.total, st.drawn);
  if (n === null) { toast('Numeri finiti!'); return; }
  st.drawn.push(n);
  if (st.race) raceStartLap(n);
  saveMaster();
  const theme = themeOf(st);
  // nei temi delle lingue la parola estratta si legge nella sua lingua
  if (theme?.lang) {
    if (M.voice) sayWord(itemName(theme, n), theme.lang);
    announce(broadcast());
  } else if (theme?.speech) {
    // tema di pronuncia: dire la parola inglese svelerebbe la risposta, si legge il significato
    announce(broadcast(), themeItem(theme, n).it);
  } else announce(broadcast(), theme ? itemName(theme, n) : String(n));
  renderMaster();
  if (document.getElementById('draw')?.disabled) timerStop(); else timerStart();
}

// mostra e annuncia i premi appena vinti; `say` = cosa leggere prima (il numero estratto)
function announce(wins, say = '') {
  const fresh = newPrizes(masterPrizes(), M.last, wins);
  M.last = wins;
  if (fresh.length) {
    const names = (p) => [...new Set(wins[p.key].winners.map((w) => w.name))];
    const msg = fresh.map((p) => `${p.label}: ${names(p).join(', ')}`).join(' · ');
    vibrate([100, 60, 100]);
    say = say ? `${say}. ${msg}` : msg;
    const big = fresh.some((p) => p.all);
    celebrate({ big });
    for (const p of fresh) {
      const who = names(p);
      const w = wins[p.key];
      showPopup(`<div class="popup-emoji">${p.all ? '🏆' : '🎉'}</div>
        <div class="popup-prize">${esc(p.label)}!</div>
        <div class="popup-names">${who.map((n) => `<span>${esc(n)}</span>`).join('')}</div>
        <div class="muted small">${w.what ? `chiudendo <b>${esc(w.what)}</b>` : `con il numero <b>${w.number}</b>`}${who.length > 1 ? ' · premio condiviso' : ''}</div>`);
    }
    setTimeout(() => speak(say), big ? 1700 : 1000);
  } else if (say) speak(say);
}

function masterUndo() {
  const st = M.state;
  if (!st.drawn.length) return;
  const n = st.drawn[st.drawn.length - 1];
  const theme = themeOf(st);
  if (!confirm(`Annullare l'ultima estrazione (${theme ? itemName(theme, n) : n})?`)) return;
  st.drawn.pop();
  // il lancio di quell'estrazione si cancella (le risposte date non contano più)
  if (st.race?.laps.at(-1)?.n === n) st.race.laps.pop();
  if (theme) {
    // tolgo anche le caselle chiuse, i tentativi e le esplosioni su quell'oggetto
    st.marks = st.marks.filter((m) => m.n !== n);
    for (const c of st.cards) if (st.tries[c.id]) delete st.tries[c.id][n];
    undoHearts(st, n);
  }
  // le cartelle date dopo quell'estrazione restano valide da adesso
  for (const c of st.cards) if ((c.since ?? 0) > st.drawn.length) c.since = st.drawn.length;
  saveMaster();
  M.last = broadcast();
  renderMaster();
}

function masterEnd() {
  if (!confirm('Chiudere la partita? I giocatori verranno scollegati.')) return;
  for (const c of M.conns.values()) { try { c.send({ t: 'ended' }); } catch { /* niente */ } }
  setTimeout(() => {
    M.peer?.destroy();
    M.peer = null; M.conns.clear(); M.state = null;
    timerStop();
    localStorage.removeItem(MASTER_KEY);
    M.wakeLock?.release?.().catch(() => {});
    renderHome();
  }, 300);
}

async function requestWakeLock() {
  try { M.wakeLock = await navigator.wakeLock?.request('screen'); } catch { /* non supportato */ }
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && M.state) {
    requestWakeLock();
    if (M.peer?.disconnected && !M.peer.destroyed) M.peer.reconnect();
  }
});

// Riquadro accanto al timer (tombola tematica): per l'ultimo oggetto estratto,
// quante caselle vanno chiuse nelle cartelle in gioco e quanti hanno già risposto
// (casella chiusa = risposta giusta, cartella esplosa su quell'oggetto = sbagliata).
function answerStats(st, n) {
  const at = st.drawn.indexOf(n);
  const s = { total: 0, ok: 0, boom: 0, wrong: 0 };
  if (at < 0) return s;
  const closed = new Set((st.marks ?? []).filter((m) => m.n === n).map((m) => m.cardId));
  for (const c of st.cards) {
    if (!cardNumbers(c.grid).includes(n) || at < (c.since ?? 0)) continue;
    if (c.exploded && c.exploded !== n && st.drawn.indexOf(c.exploded) < at) continue; // già fuori prima
    s.total++;
    if (closed.has(c.id)) s.ok++;
    else if (c.exploded === n) s.boom++;
    else if (st.tries?.[c.id]?.[n]?.fails) s.wrong++;
  }
  return s;
}

function answersBoxHtml(st, last) {
  if (last == null) return `<div class="answers" aria-label="Risposte"><span class="answers-num">–</span><span class="answers-lbl">risposte</span></div>`;
  const s = answerStats(st, last);
  if (!s.total) return `<div class="answers none" aria-label="Nessuna cartella ha questa casella"><span class="answers-num">0</span><span class="answers-lbl">caselle</span></div>`;
  const answered = s.ok + s.boom;
  const all = answered === s.total;
  const detail = [`✔${s.ok}`, s.wrong ? `✖${s.wrong}` : '', s.boom ? `💥${s.boom}` : ''].filter(Boolean).join(' ');
  return `<div class="answers${all ? ' all' : ''}" title="Hanno risposto ${answered} su ${s.total} caselle da chiudere" aria-label="Hanno risposto ${answered} su ${s.total}">
    <span class="answers-num">${answered}/${s.total}</span><span class="answers-lbl">risposte</span>${answered || s.wrong ? `<span class="answers-det">${detail}</span>` : ''}</div>`;
}

function renderMaster() {
  const st = M.state;
  if (!st) return;
  const started = st.drawn.length > 0;
  const last = st.drawn[st.drawn.length - 1];
  const drawnSet = new Set(st.drawn);
  const wins = M.last ?? computeWinsPublic();
  const prizes = masterPrizes();
  const next = nextPrize(wins, prizes);
  const url = joinUrl(st.code);
  const cardCount = (pid) => st.cards.filter((c) => c.playerId === pid).length;
  const boomCount = (pid) => st.cards.filter((c) => c.playerId === pid && c.exploded).length;
  const done = st.drawn.length >= st.total;
  const theme = themeOf(st);

  const players = st.players.length
    ? `<ul class="players">${st.players.map((p) => `
        <li>
          <span class="dot ${M.conns.has(p.id) ? 'on' : ''}"></span>
          <span class="name">${esc(p.name)}</span>
          ${st.race ? `<button class="team-pill${p.team ? '' : ' none'}" data-team="${p.id}" ${p.team ? `style="--c:${teamInfo(p.team).color};--a:${teamInfo(p.team).accent}"` : ''} title="Tocca per cambiare squadra">${p.team ? teamInfo(p.team).emoji : '?'}</button>` : ''}
          ${theme && shieldsOf(st, p.id) ? `<span class="shield-count" title="Scudi">🛡${shieldsOf(st, p.id)}</span>` : ''}
          ${boomCount(p.id) ? `<span class="boom-count" title="Cartelle esplose">💥${boomCount(p.id)}</span>` : ''}
          ${started ? '' : `<button class="round secondary" data-minus="${p.id}" ${cardCount(p.id) ? '' : 'disabled'}>−</button>`}
          <span class="count">${cardCount(p.id)}</span>
          <button class="round secondary" data-plus="${p.id}">+</button>
        </li>`).join('')}</ul>
       ${st.race ? `<p class="muted small">Tocca lo stemma per cambiare squadra a un giocatore.${st.players.some((p) => !p.team) ? ' Chi non ha ancora scelto va nella squadra con meno giocatori alla prossima estrazione.' : ''}</p>` : ''}
       <p class="muted small">Numero di cartelle per giocatore. ${started ? 'Le cartelle date adesso partecipano solo dai prossimi numeri.' : 'Puoi cambiarle finché non inizi a estrarre.'}</p>`
    : '<p class="muted">Ancora nessuno. Fai inquadrare il QR qui sopra.</p>';

  const board = Array.from({ length: st.total }, (_, i) => i + 1)
    .map((n) => (theme
      ? `<span class="${drawnSet.has(n) ? 'out' : ''}${n === last ? ' just' : ''}" title="${esc(itemName(theme, n))}">${itemSvg(theme, n)}<em>${esc(itemLabel(theme, n))}</em></span>`
      : `<span class="${drawnSet.has(n) ? 'out' : ''}${n === last ? ' just' : ''}">${n}</span>`)).join('');

  const wonBy = {};
  for (const pz of prizes) for (const w of wins[pz.key]?.winners ?? []) (wonBy[w.cardId] ??= []).push(pz.label);
  const marksBy = {};
  for (const m of st.marks ?? []) (marksBy[m.cardId] ??= new Set()).add(m.n);
  const minis = st.cards.length ? `<details id="minibox" class="panel" ${(M.showMinis ?? true) ? 'open' : ''}>
      <summary><b>Cartelle in gioco (${st.cards.length})</b>${st.cards.some((c) => c.exploded) ? ` · 💥 ${st.cards.filter((c) => c.exploded).length}` : ''}</summary>
      <div class="minis">${st.players.flatMap((p) => {
        const own = st.cards.filter((c) => c.playerId === p.id);
        return own.map((c, i) => miniCardHtml(c, { name: p.name, idx: own.length > 1 ? i + 1 : 0, theme, drawnSet, closed: marksBy[c.id] ?? new Set(), won: wonBy[c.id] ?? [], last,
          ...(theme ? { hearts: heartsLeft(st, c), maxH: maxHearts(st) } : {}) }));
      }).join('')}</div>
    </details>` : '';

  const race = st.race ? racePublic(null) : null;
  const rankBox = race ? `<details id="rankbox" class="panel" ${(M.showRank ?? race.done) ? 'open' : ''}>
      <summary><b>${race.done ? '🏆 Classifica finale dei giocatori' : 'Classifica dei giocatori'}</b></summary>
      <p class="muted small">Più risposte giuste, poi meno tempo (${PENALTY_MS / 1000} s di penalità per ogni errore o domanda senza risposta).</p>
      ${rankingHtml(race.ranking)}</details>` : '';

  app.innerHTML = `
    <div class="row spread">
      <h1>Master</h1>
      <span class="status"><span class="dot ${M.online ? 'on' : 'wait'}"></span>${M.online ? 'Online' : esc(M.note || 'Collegamento…')}</span>
    </div>

    <details id="joinbox" class="panel" ${(M.showJoin ?? !started) ? 'open' : ''}>
      <summary><b>Fai entrare i giocatori</b> · codice <b>${esc(st.code)}</b></summary>
      <div class="center">
        <div class="qr">${qrImg(url)}</div>
        <div class="code-badge">${esc(st.code)}</div>
        <p class="muted small">${esc(url)}</p>
        <button class="secondary" id="share">Condividi link</button>
      </div>
    </details>

    ${race ? raceHtml(race) : ''}

    <div class="panel">
      <div class="row spread"><h2 style="margin:0">Giocatori (${st.players.length})</h2>
        <span class="muted small">${st.cards.length} cartelle</span></div>
      <p class="muted small" style="margin:4px 0 0">${theme ? `Tombola ${esc(theme.emoji)} ${esc(theme.name)} · cartelle da ${layoutOf(st).perCard} caselle` : `${st.total} numeri · cartelle da ${layoutOf(st).perCard} numeri`} su ${layoutOf(st).rows} ${layoutOf(st).rows === 1 ? 'riga' : 'righe'}${theme ? ` · ${maxHearts(st)} ❤️ per cartella${st.shield ? ' · 🛡 al più veloce' : ''}` : ''}</p>
      ${players}
    </div>

    <div class="panel">
      <div class="last">
        ${lastHtml(theme, last, theme ? 'nessuna estrazione' : 'nessun numero', true)}
        <div class="muted small" style="margin-top:6px">${st.drawn.length} / ${st.total} estratti${next ? ` · si gioca per <b>${esc(next.label)}</b>` : ' · partita finita'}</div>
      </div>
      <div class="draw-row">
        <button id="draw" class="big" ${done || !st.cards.length ? 'disabled' : ''}>${started ? 'Estrai' : `Inizia: estrai ${theme ? 'la prima immagine' : 'il primo numero'}`}</button>
        <button id="timer" class="timer" type="button" ${done ? 'disabled' : ''}><span class="timer-icon">▶</span><span class="timer-time">${fmtTime(T.dur)}</span></button>
        ${theme ? answersBoxHtml(st, last) : ''}
      </div>
      <div class="row spread timer-set">
        <span class="row" style="gap:6px"><span class="muted small">Timer</span>
          <button id="timer-minus" class="round secondary" type="button" aria-label="Meno 5 secondi">−</button>
          <b id="timer-dur">${T.dur} s</b>
          <button id="timer-plus" class="round secondary" type="button" aria-label="Più 5 secondi">+</button></span>
        <label class="switch small"><input type="checkbox" id="timer-auto" ${T.auto ? 'checked' : ''}> Estrai da solo allo scadere</label>
      </div>
      ${!st.cards.length ? '<p class="muted small center">Serve almeno una cartella per iniziare.</p>' : ''}
      <div class="row spread" style="margin-top:8px">
        <label class="switch"><input type="checkbox" id="voice" ${M.voice ? 'checked' : ''}> Leggi ${theme ? 'le estrazioni' : 'i numeri'} ad alta voce</label>
        <button id="undo" class="ghost" ${started ? '' : 'disabled'}>Annulla ultimo</button>
      </div>
    </div>

    ${rankBox}

    <div class="panel"><h2 style="margin-top:0">Vincite</h2>${winsList(wins, prizes)}</div>

    ${minis}

    <div class="panel"><h2 style="margin-top:0">Tabellone</h2><div class="board${theme ? ' art-board' : ''}">${board}</div></div>

    <p class="center"><button id="end" class="ghost">Chiudi partita</button></p>`;

  document.getElementById('joinbox').ontoggle = (e) => { M.showJoin = e.target.open; };
  const minibox = document.getElementById('minibox');
  if (minibox) minibox.ontoggle = (e) => { M.showMinis = e.target.open; };
  const rankbox = document.getElementById('rankbox');
  if (rankbox) rankbox.ontoggle = (e) => { M.showRank = e.target.open; };
  animateHorses();
  app.querySelectorAll('.team-pill[data-team]').forEach((b) => { b.onclick = () => {
    const p = st.players.find((x) => x.id === b.dataset.team);
    const teams = st.race.teams;
    // la prossima squadra con un posto libero
    for (let i = 1; i <= teams.length; i++) {
      const next = teams[(teams.indexOf(p.team) + i) % teams.length];
      if (!setTeam(p, next)) { saveMaster(); broadcast(); renderMaster(); return; }
    }
    toast('Tutte le altre squadre sono al completo');
  }; });
  document.getElementById('draw').onclick = masterDraw;
  document.getElementById('timer').onclick = timerTap;
  document.getElementById('timer-minus').onclick = () => timerSetDur(T.dur - 5);
  document.getElementById('timer-plus').onclick = () => timerSetDur(T.dur + 5);
  document.getElementById('timer-auto').onchange = (e) => { T.auto = e.target.checked; saveTimer(); };
  if (done && (T.running || T.ringing)) timerStop();
  paintTimer();
  document.getElementById('undo').onclick = masterUndo;
  document.getElementById('end').onclick = masterEnd;
  document.getElementById('voice').onchange = (e) => { M.voice = e.target.checked; if (M.voice) speak('Voce attiva'); };
  document.getElementById('share').onclick = async () => {
    try {
      if (navigator.share) await navigator.share({ title: 'Tombola', text: `Entra nella tombola, codice ${st.code}`, url });
      else { await navigator.clipboard.writeText(url); toast('Link copiato'); }
    } catch { /* annullato */ }
  };
  app.querySelectorAll('[data-plus]').forEach((b) => { b.onclick = () => {
    const pid = b.dataset.plus;
    if (st.drawn.length && !confirm('La partita è iniziata: la nuova cartella parteciperà solo dai prossimi numeri. Continuare?')) return;
    addCards(pid, 1); saveMaster(); sendState(pid); renderMaster();
  }; });
  app.querySelectorAll('[data-minus]').forEach((b) => { b.onclick = () => {
    const pid = b.dataset.minus;
    removeCard(pid); saveMaster(); sendState(pid); renderMaster();
  }; });
}

// =====================================================================
// GIOCATORE
// =====================================================================
const P = {
  session: null, peer: null, conn: null, state: null, playerId: null, status: 'connecting', retry: null, openTimer: null, ended: false,
  quiz: null, boomed: new Set(), boomAnim: new Set(),
};

function renderJoin(code) {
  const pl = load(PLAYER_KEY);
  app.innerHTML = `
    <h1>Entra in partita</h1>
    <div class="panel">
      <label for="code">Codice partita</label>
      <input id="code" class="code" type="text" autocomplete="off" autocapitalize="characters" value="${esc(code)}" placeholder="ES. K7QXM">
      <label for="name">Il tuo nome</label>
      <input id="name" type="text" maxlength="24" autocomplete="nickname" value="${esc(pl?.name || '')}" placeholder="Come ti chiami?">
      <button id="go" class="big">Entra</button>
      <button id="back" class="ghost">Indietro</button>
    </div>`;
  document.getElementById('back').onclick = () => { history.replaceState(null, '', location.pathname); renderHome(); };
  const go = () => {
    const c = cleanCode(document.getElementById('code').value);
    const n = document.getElementById('name').value.trim().slice(0, 24);
    if (c.length < 4) { toast('Scrivi il codice della partita'); return; }
    if (!n) { toast('Scrivi il tuo nome'); return; }
    startPlayer(c, n);
  };
  document.getElementById('go').onclick = go;
  document.getElementById('name').onkeydown = (e) => { if (e.key === 'Enter') go(); };
  (code ? document.getElementById('name') : document.getElementById('code')).focus();
}

function startPlayer(code, name) {
  const old = load(PLAYER_KEY);
  const token = old?.code === code ? old.token : null;
  P.session = { code, name, token };
  P.state = null; P.ended = false; P.status = 'connecting';
  save(PLAYER_KEY, P.session);
  history.replaceState(null, '', `${location.pathname}?g=${code}`);
  playerConnect();
  renderPlayer();
}

function scheduleRetry(ms = 3000) {
  if (P.retry || P.ended) return;
  P.retry = setTimeout(() => { P.retry = null; playerConnect(); }, ms);
}

function playerConnect() {
  if (P.ended) return;
  if (!P.peer || P.peer.destroyed) {
    if (!iceDone) { iceReady.then(() => { if (!P.peer) playerConnect(); }); return; }
    const peer = new Peer(peerOpts());
    P.peer = peer;
    peer.on('open', () => openPlayerConn());
    peer.on('disconnected', () => { if (P.peer === peer) scheduleRetry(); });
    peer.on('error', (err) => {
      if (P.peer !== peer) return;
      if (err.type === 'peer-unavailable') { P.status = 'nomaster'; }
      else if (['network', 'server-error', 'socket-error', 'socket-closed', 'browser-incompatible'].includes(err.type)) {
        P.status = 'offline';
        if (err.type !== 'browser-incompatible') { peer.destroy(); P.peer = null; }
      } else console.warn('peer', err.type, err);
      renderPlayer();
      scheduleRetry(P.status === 'nomaster' ? 4000 : 3000);
    });
  } else if (P.peer.disconnected) {
    P.peer.reconnect();
  } else if (P.peer.open) {
    openPlayerConn();
  }
}

function openPlayerConn() {
  if (P.conn?.open) return;
  try { P.conn?.close(); } catch { /* niente */ }
  const conn = P.peer.connect(PEER_PREFIX + P.session.code, CONN_OPTS);
  P.conn = conn;
  clearTimeout(P.openTimer);
  P.openTimer = setTimeout(() => {
    if (P.conn === conn && !conn.open) { try { conn.close(); } catch { /* niente */ } scheduleRetry(0); }
  }, 12000);
  conn.on('open', () => {
    clearTimeout(P.openTimer);
    conn.send({ t: 'hello', name: P.session.name, token: P.session.token });
  });
  conn.on('data', (msg) => handlePlayerMsg(msg));
  const lost = () => {
    if (P.conn !== conn || P.ended) return;
    P.status = 'offline';
    renderPlayer();
    scheduleRetry();
  };
  conn.on('close', lost);
  conn.on('error', lost);
}

function handlePlayerMsg(msg) {
  if (!msg) return;
  if (msg.t === 'welcome') {
    P.playerId = msg.playerId;
    P.session.token = msg.token;
    P.session.name = msg.name;
    save(PLAYER_KEY, P.session);
    P.status = 'online';
    renderPlayer();
  } else if (msg.t === 'question') {
    onQuestion(msg);
  } else if (msg.t === 'result') {
    onResult(msg);
  } else if (msg.t === 'rr') {
    onRaceResult(msg);
  } else if (msg.t === 'toast') {
    toast(String(msg.text ?? ''), 4000);
  } else if (msg.t === 'state') {
    const prev = P.state;
    P.state = msg;
    P.status = 'online';
    // cartelle esplose: l'animazione parte una volta sola (non a chi rientra)
    const newBooms = [];
    for (const c of msg.cards) {
      if (!c.exploded) { P.boomed.delete(c.id); continue; }
      if (P.boomed.has(c.id)) continue;
      // dopo la domanda della corsa l'esplosione parte quando si chiude il riquadro
      if (prev && P.quiz?.cardId !== c.id && !P.quiz?.race) newBooms.push(c.id);
      else if (!prev) P.boomed.add(c.id);
    }
    if (P.quiz && msg.cards.find((c) => c.id === P.quiz.cardId)?.exploded && !P.quiz.exploding) closeQuiz();
    const last = msg.drawn[msg.drawn.length - 1];
    const prevLast = prev?.drawn[prev.drawn.length - 1];
    if (prev && last && last !== prevLast && msg.drawn.length > prev.drawn.length) {
      const mine = msg.cards.some((c) => cardNumbers(c.grid).includes(last));
      if (mine) vibrate(150);
    }
    if (prev) {
      const fresh = newPrizes(msg.prizes, prev.wins, msg.wins);
      let mineAny = false;
      for (const p of fresh) {
        const me = msg.wins[p.key].winners.some((w) => w.playerId === P.playerId);
        mineAny ||= me;
        if (me) { toast(`🎉 Hai fatto ${p.label}!`, 6000); vibrate([200, 80, 200, 80, 400]); }
        else toast(`${p.label}: ${[...new Set(msg.wins[p.key].winners.map((w) => w.name))].join(', ')}`, 5000);
      }
      if (fresh.length) celebrate({ big: fresh.some((p) => p.key === 'tombola'), mine: mineAny });
    }
    if (msg.race) syncRaceQuiz();
    renderPlayer();
    newBooms.forEach(boom);
    if (msg.race) {
      if (prev?.race && !prev.race.done && msg.race.done) {
        celebrate({ big: true, mine: msg.race.teams.find((t) => t.id === msg.race.myTeam)?.place === 1 });
        showPopup(raceFinalHtml(msg.race, P.playerId));
      }
    }
  } else if (msg.t === 'ended') {
    closeQuiz();
    P.ended = true;
    clearTimeout(P.retry); P.retry = null;
    localStorage.removeItem(PLAYER_KEY);
    try { P.peer?.destroy(); } catch { /* niente */ }
    P.peer = null;
    renderPlayer();
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && P.session && !P.ended && !P.conn?.open) {
    clearTimeout(P.retry); P.retry = null;
    playerConnect();
  }
});

// ----- domande e esplosioni (tombola tematica) -----
function askQuestion(cardId, n) {
  if (!P.conn?.open) { toast('Non sei collegato al master'); return; }
  const theme = getTheme(P.state?.theme);
  closeQuiz();
  const el = document.createElement('div');
  el.className = 'popup-back quiz-back';
  el.innerHTML = `<div class="popup quiz" role="dialog" aria-modal="true">
    <div class="quiz-item">${itemSvg(theme, n)}<b>${itemNameHtml(theme, n)}</b></div>
    <div class="quiz-body"><p class="muted">Arriva la domanda…</p></div>
    <button class="ghost" id="quiz-close">Chiudi</button></div>`;
  document.body.appendChild(el);
  el.querySelector('#quiz-close').onclick = closeQuiz;
  P.quiz = { cardId, n, el, busy: false, exploding: false };
  P.conn.send({ t: 'ask', cardId, n });
}

function closeQuiz() {
  const pending = P.quiz?.pendingBooms ?? [];
  P.quiz?.el.remove();
  P.quiz = null;
  pending.forEach((id) => setTimeout(() => boom(id), 50));
}

function quizFor(msg) {
  const q = P.quiz;
  return q && q.cardId === msg.cardId && q.n === msg.n ? q : null;
}

// riga sopra la domanda: cuori rimasti, scudi e cosa succede se si sbaglia
function quizStatusHtml(q, msg) {
  const hasHearts = msg.hearts != null;
  const risky = hasHearts && msg.hearts <= 1 && !msg.shields; // se sbaglia esplode
  const lastTry = q.race && msg.attempt >= msg.max;
  let text;
  if (risky) text = '⚠️ Ultimo cuore: se sbagli la cartella esplode!';
  else if (hasHearts && msg.shields) text = '🛡 Se sbagli ti protegge lo scudo';
  else if (hasHearts) text = 'Se sbagli perdi un cuore';
  else text = `Se sbagli, ${PENALTY_MS / 1000} s di penalità`;
  if (q.race) text = `${lastTry ? 'Ultimo tentativo' : `Tentativo ${msg.attempt} di ${msg.max}`} · ${text}`;
  const counters = [hasHearts ? `<span class="quiz-hearts">${heartsText(msg.hearts, msg.maxHearts)}</span>` : '',
    msg.shields ? `<span class="quiz-shields">🛡×${msg.shields}</span>` : ''].join('');
  return `${counters ? `<div class="quiz-life">${counters}</div>` : ''}<div class="quiz-try${risky || (lastTry && !hasHearts) ? ' last' : ''}">${text}</div>`;
}

function showQuestion(q, msg, note = '') {
  q.busy = false;
  q.text = msg.text;
  q.options = msg.options;
  q.el.querySelector('.quiz').classList.toggle('pron', !!getTheme(P.state?.theme)?.speech);
  q.el.querySelector('.quiz-body').innerHTML = `
    ${note}
    ${quizStatusHtml(q, msg)}
    <p class="quiz-q">${richText(msg.text)}</p>
    <div class="quiz-options">${msg.options.map((o, i) => `<button class="opt" data-i="${i}">${esc(plainText(o))}</button>`).join('')}</div>`;
  q.el.querySelectorAll('.opt').forEach((b) => { b.onclick = () => {
    if (q.busy || !P.conn?.open) return;
    q.busy = true;
    q.choice = Number(b.dataset.i);
    b.classList.add('chosen');
    q.el.querySelectorAll('.opt').forEach((x) => { x.disabled = true; });
    P.conn.send(q.race ? { t: 'ra', k: q.k, choice: q.choice } : { t: 'answer', cardId: q.cardId, n: q.n, choice: q.choice });
  }; });
}

// nei temi di pronuncia, dopo la risposta: parola da ascoltare e trascrizione giusta
const pronAfter = (q, right) => pronHtml(getTheme(P.state?.theme), q.text, right);

function onQuestion(msg) {
  const q = quizFor(msg);
  if (!q) return;
  if (msg.error) { closeQuiz(); toast(msg.error); return; }
  showQuestion(q, msg);
}

function onResult(msg) {
  const q = quizFor(msg);
  if (!q) return;
  if (msg.error) { closeQuiz(); toast(msg.error); return; }
  const chosen = q.el.querySelector(`.opt[data-i="${q.choice}"]`);
  if (msg.ok) {
    chosen?.classList.add('right');
    const pron = pronAfter(q, q.options[q.choice]);
    q.el.querySelector('.quiz-body').insertAdjacentHTML('afterbegin', `<div class="quiz-verdict ok">✅ Giusto! Casella chiusa${pron}${shieldWonHtml(msg)}</div>`);
    playDing(); vibrate(60);
    setTimeout(() => { if (P.quiz === q) closeQuiz(); }, pron ? 3500 : msg.shieldWon ? 2200 : 1100);
  } else if (msg.exploded) {
    q.exploding = true;
    const pron = pronAfter(q, msg.right);
    chosen?.classList.add('wrong');
    q.el.querySelector('.quiz-body').insertAdjacentHTML('afterbegin',
      `<div class="quiz-verdict bad">❌ Sbagliato! Hai finito i cuori${pron ? `<small>La pronuncia giusta era:</small>${pron}` : `<small>La risposta giusta era: <b>${esc(plainText(msg.right))}</b></small>`}</div>`);
    vibrate([80, 60, 80]);
    setTimeout(() => { if (P.quiz === q) closeQuiz(); boom(msg.cardId); }, pron ? 3500 : 2000);
  } else {
    chosen?.classList.add('wrong');
    vibrate([80, 60, 80]);
    q.busy = true;
    setTimeout(() => {
      if (P.quiz !== q) return;
      showQuestion(q, msg, `<div class="quiz-verdict ${msg.shieldUsed ? 'shield' : 'bad'}">${msg.shieldUsed
        ? '🛡 Sbagliato, ma lo scudo ti ha protetto!<small>Nessun cuore perso. Riprova con un\'altra domanda</small>'
        : `❌ Sbagliato! Hai perso un cuore<small>Riprova con un'altra domanda</small>`}</div>`);
    }, 900);
  }
}

// ----- domanda della corsa: arriva da sola a ogni estrazione -----
function openRaceQuiz(ask) {
  const theme = getTheme(P.state?.theme);
  closeQuiz();
  const el = document.createElement('div');
  el.className = 'popup-back quiz-back';
  el.innerHTML = `<div class="popup quiz race-quiz" role="dialog" aria-modal="true">
    <div class="race-quiz-head"><span>🏇 Lancio ${ask.k + 1} di ${RACE_LAPS}</span><span class="race-clock"></span></div>
    <div class="quiz-item">${itemSvg(theme, ask.n)}<b>${itemNameHtml(theme, ask.n)}</b></div>
    <div class="quiz-body"></div>
    <button class="ghost" id="quiz-close">Rispondo dopo</button></div>`;
  document.body.appendChild(el);
  el.querySelector('#quiz-close').onclick = () => { P.raceLater = ask.k; closeQuiz(); renderPlayer(); };
  P.quiz = { race: true, k: ask.k, n: ask.n, el, busy: false, t0: Date.now() - (ask.elapsed ?? 0), limit: ask.limit, onCard: ask.onCard };
  showQuestion(P.quiz, ask);
  tickRaceClock();
}

function syncRaceQuiz() {
  const ask = P.state?.race?.ask;
  const q = P.quiz;
  if (!ask) { if (q?.race && !q.feedback) closeQuiz(); return; }
  if (q?.race && q.k === ask.k) return;
  if (P.raceLater === ask.k) return;
  openRaceQuiz(ask);
}

function tickRaceClock() {
  const q = P.quiz;
  const el = q?.race && q.el.querySelector('.race-clock');
  if (!el || q.feedback) return;
  const left = Math.max(0, Math.ceil((q.limit - (Date.now() - q.t0)) / 1000));
  el.textContent = `⏱ ${left} s`;
  el.classList.toggle('late', left <= 5);
}
setInterval(tickRaceClock, 250);

function onRaceResult(msg) {
  const q = P.quiz;
  if (!q?.race || q.k !== msg.k) return;
  if (msg.error) { closeQuiz(); toast(msg.error); return; }
  const chosen = q.el.querySelector(`.opt[data-i="${q.choice}"]`);
  const body = q.el.querySelector('.quiz-body');
  if (msg.ok) {
    q.feedback = true;
    chosen?.classList.add('right');
    const pron = pronAfter(q, q.options[q.choice]);
    body.insertAdjacentHTML('afterbegin', `<div class="quiz-verdict ok">✅ Giusto! in ${fmtSec(msg.ms)}${msg.closed ? `<small>${msg.closed === 1 ? 'Casella chiusa' : `${msg.closed} caselle chiuse`}</small>` : ''}${pron}${shieldWonHtml(msg)}</div>`);
    playDing(); vibrate(60);
    setTimeout(() => { if (P.quiz === q) closeQuiz(); }, pron ? 3500 : msg.shieldWon ? 2200 : 1300);
  } else {
    chosen?.classList.add('wrong');
    vibrate([80, 60, 80]);
    (q.pendingBooms ??= []).push(...(msg.exploded ?? []));
    const cardNote = msg.shieldUsed ? '<small>🛡 Lo scudo ha protetto la cartella: nessun cuore perso</small>'
      : msg.exploded?.length ? `<small>💥 ${msg.exploded.length === 1 ? 'La cartella è esplosa' : `${msg.exploded.length} cartelle esplose`}</small>`
      : msg.onCard || q.onCard ? '<small>La cartella ha perso un cuore</small>' : '';
    if (msg.done) {
      q.feedback = true;
      const pron = pronAfter(q, msg.right);
      body.insertAdjacentHTML('afterbegin',
        `<div class="quiz-verdict bad">❌ Sbagliato di nuovo!${cardNote}${pron ? `<small>La pronuncia giusta era:</small>${pron}` : `<small>La risposta giusta era: <b>${esc(plainText(msg.right))}</b></small>`}</div>`);
      setTimeout(() => { if (P.quiz === q) closeQuiz(); }, pron ? 3500 : 2200);
    } else {
      q.busy = true;
      setTimeout(() => {
        if (P.quiz !== q) return;
        showQuestion(q, msg, `<div class="quiz-verdict bad">❌ Sbagliato! +${PENALTY_MS / 1000} s di penalità${cardNote}<small>Secondo tentativo con un'altra domanda</small></div>`);
      }, 900);
    }
  }
}

function shieldWonHtml(msg) {
  return msg.shieldWon ? `<small class="shield-won">🛡 Sei stato il più veloce: hai vinto uno scudo!${msg.shields > 1 ? ` Ora ne hai ${msg.shields}` : ''}</small>` : '';
}

function boom(cardId) {
  if (P.boomed.has(cardId)) return;
  P.boomed.add(cardId);
  P.boomAnim.add(cardId);
  setTimeout(() => P.boomAnim.delete(cardId), 1600);
  const el = app.querySelector(`.card[data-id="${CSS.escape(cardId)}"]`);
  if (el) {
    el.classList.remove('boom-anim'); void el.offsetWidth; el.classList.add('boom-anim');
    el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  setTimeout(() => {
    playBoom();
    vibrate([400, 100, 600]);
    explosion(app.querySelector(`.card[data-id="${CSS.escape(cardId)}"]`)?.getBoundingClientRect());
  }, el ? 350 : 0);
}

function renderPlayer() {
  const s = P.state;
  const statusText = {
    online: 'Collegato',
    connecting: 'Collegamento…',
    offline: 'Connessione persa, riprovo…',
    nomaster: 'Il master non è raggiungibile, riprovo…',
  }[P.status];

  if (P.ended) {
    app.innerHTML = `
      <h1>Partita chiusa</h1>
      <div class="panel"><p>Il master ha chiuso la partita. Grazie per aver giocato!</p>
      ${s ? winsList(s.wins, s.prizes, P.playerId) : ''}
      <button id="home" class="big">Torna all'inizio</button></div>`;
    document.getElementById('home').onclick = () => { history.replaceState(null, '', location.pathname); P.session = null; renderHome(); };
    return;
  }

  const head = `
    <div class="row spread">
      <h1>${esc(P.session.name)}</h1>
      <span class="status"><span class="dot ${P.status === 'online' ? 'on' : 'wait'}"></span>${statusText}</span>
    </div>`;

  if (!s) {
    app.innerHTML = `${head}
      <div class="panel center"><p>Partita <b>${esc(P.session.code)}</b></p>
      <p class="muted">${P.status === 'nomaster' ? 'Controlla il codice o chiedi al master di aprire la partita.' : 'Sto entrando…'}</p>
      <button id="leave" class="ghost">Esci</button></div>`;
    document.getElementById('leave').onclick = playerLeave;
    return;
  }

  const theme = getTheme(s.theme);
  const drawnSet = new Set(s.drawn);
  const last = s.drawn[s.drawn.length - 1];
  const recent = s.drawn.slice(-8, -1).reverse();
  const openCells = theme ? s.cards.reduce((a, c) => a + (c.exploded ? 0 : s.drawn.filter((n, i) => i >= (c.since ?? 0) && cardNumbers(c.grid).includes(n) && !c.closed.includes(n)).length), 0) : 0;
  const next = nextPrize(s.wins, s.prizes);
  const cardTags = {};
  for (const p of s.prizes) for (const w of s.wins[p.key]?.winners ?? []) if (w.playerId === P.playerId) cardTags[w.cardId] = p.label;

  const myWins = s.prizes.filter((p) => s.wins[p.key]?.winners.some((w) => w.playerId === P.playerId));

  const race = s.race;
  const ask = race?.ask;
  const raceBox = race ? `${raceHtml(race, race.myTeam)}
    ${!race.myTeam && !race.done ? `<div class="panel team-pick"><b>Scegli la tua squadra</b>
      <div class="team-pick-list">${race.teams.map((t) => {
        const info = teamInfo(t.id);
        return `<button class="team-btn" data-pick="${t.id}" style="--c:${info.color};--a:${info.accent}" ${t.size >= MAX_TEAM_SIZE ? 'disabled' : ''}>${info.emoji} ${esc(info.name)}<small>${t.size}/${MAX_TEAM_SIZE}</small></button>`;
      }).join('')}</div>
      <p class="muted small">Se non scegli, alla prossima estrazione entri nella squadra con meno giocatori.</p></div>` : ''}
    ${race.myTeam && !race.done && !race.lap ? `<div class="theme-hint">Sei in <b>${teamInfo(race.myTeam).emoji} ${esc(teamInfo(race.myTeam).name)}</b>. A ogni estrazione arriva una domanda: rispondi giusto e in fretta per far correre il tuo cavallo!</div>` : ''}
    ${ask && !P.quiz?.race ? `<button class="big race-now" id="race-now">🏇 Rispondi alla domanda del lancio ${ask.k + 1}</button>` : ''}` : '';

  app.innerHTML = `${head}
    ${raceBox}
    <div class="last">
      ${lastHtml(theme, last, 'in attesa')}
      <div class="muted small" style="margin-top:6px">${s.drawn.length} / ${s.total} estratti${next ? ` · si gioca per <b>${esc(next.label)}</b>` : ' · partita finita'}</div>
      ${recent.length ? `<div class="recent${theme ? ' art-recent' : ''}">${recent.map((n) => `<span${theme ? ` title="${esc(itemName(theme, n))}"` : ''}>${theme ? itemSvg(theme, n) : n}</span>`).join('')}</div>` : ''}
    </div>
    ${myWins.length ? `<div class="banner">🎉 Hai vinto: ${myWins.map((p) => esc(p.label)).join(', ')}</div>` : ''}
    ${theme && s.cards.length ? `<div class="theme-hint${openCells ? ' on' : ''}">${s.cards.every((c) => c.exploded)
      ? `💥 ${s.cards.length === 1 ? 'La tua cartella è esplosa' : 'Le tue cartelle sono esplose'}: puoi seguire la partita, ma non puoi più vincere.`
      : openCells
      ? `👆 Hai ${openCells === 1 ? 'una casella' : `${openCells} caselle`} da chiudere: tocca${openCells === 1 ? 'la' : 'le'} e rispondi alla domanda`
      : race ? `A ogni estrazione la domanda arriva da sola: se l'immagine è nella tua cartella, la risposta giusta la chiude. ${rulesText(s)}`
      : `Quando esce un'immagine della tua cartella, toccala e rispondi alla domanda. ${rulesText(s)}`}</div>` : ''}
    ${theme && s.shields > 0 && !s.cards.every((c) => c.exploded) ? `<div class="shield-banner">🛡 Hai ${s.shields === 1 ? 'uno scudo' : `${s.shields} scudi`}: ${s.shields === 1 ? 'il prossimo errore non ti costa' : 'i prossimi errori non ti costano'} cuori</div>` : ''}
    ${s.cards.length
      ? s.cards.map((c, i) => (theme
        ? themeCardHtml(c, theme, { drawn: s.drawn, last, label: `Cartella ${i + 1}`, tag: cardTags[c.id], play: true, anim: P.boomAnim.has(c.id), maxHearts: s.maxHearts })
        : cardHtml(c, drawnSet, last, `Cartella ${i + 1}`, cardTags[c.id]))).join('')
      : '<div class="panel center"><p>Sei dentro! Aspetta che il master ti dia le cartelle.</p></div>'}
    ${race?.ranking?.length ? `<details class="panel" id="p-rank" ${(P.showRank ?? race.done) ? 'open' : ''}><summary><b>${race.done ? '🏆 Classifica finale' : 'Classifica dei giocatori'}</b></summary>${rankingHtml(race.ranking, P.playerId)}</details>` : ''}
    <div class="panel"><h2 style="margin-top:0">Vincite</h2>${winsList(s.wins, s.prizes, P.playerId)}</div>
    <p class="center"><button id="leave" class="ghost">Esci dalla partita</button></p>`;
  document.getElementById('leave').onclick = playerLeave;
  if (race) {
    animateHorses();
    app.querySelectorAll('[data-pick]').forEach((b) => { b.onclick = () => {
      if (!P.conn?.open) { toast('Non sei collegato al master'); return; }
      P.conn.send({ t: 'team', team: b.dataset.pick });
    }; });
    const now = document.getElementById('race-now');
    if (now) now.onclick = () => { P.raceLater = null; openRaceQuiz(ask); renderPlayer(); };
    const pr = document.getElementById('p-rank');
    if (pr) pr.ontoggle = (e) => { P.showRank = e.target.open; };
  }
  if (theme) {
    app.querySelectorAll('.theme-card .art-cell').forEach((el) => { el.onclick = () => {
      const n = Number(el.dataset.n);
      if (ask?.n === n && el.classList.contains('open')) { P.raceLater = null; openRaceQuiz(ask); renderPlayer(); }
      else if (el.classList.contains('open')) askQuestion(el.dataset.card, n);
      else if (el.classList.contains('closed')) toast(`${itemName(theme, n)}: casella già chiusa ✓`);
      else if (el.closest('.exploded')) toast('Questa cartella è esplosa 💥');
      else if (el.classList.contains('late')) toast('È uscita prima che ricevessi questa cartella');
      else toast(`${itemName(theme, n)}: non è ancora uscita`);
    }; });
  }
}

function rulesText(s) {
  const h = s.maxHearts ?? 2;
  return `Ogni cartella ha ${h} ${h === 1 ? 'cuore' : 'cuori'} ❤️: ogni errore ne toglie uno, senza cuori esplode 💥.${s.shield ? ' Il più veloce a rispondere giusto a ogni estrazione vince uno scudo 🛡.' : ''}`;
}

function playerLeave() {
  if (!confirm('Uscire dalla partita? Potrai rientrare con lo stesso codice.')) return;
  closeQuiz();
  P.ended = true;
  clearTimeout(P.retry); P.retry = null;
  try { P.peer?.destroy(); } catch { /* niente */ }
  P.peer = null; P.session = null; P.state = null;
  history.replaceState(null, '', location.pathname);
  renderHome();
}

// ---------- avvio ----------
if (typeof Peer === 'undefined') {
  app.innerHTML = '<p class="center">Impossibile caricare il collegamento tra telefoni. Ricarica la pagina.</p>';
} else {
  const g = cleanCode(params.get('g'));
  const pl = load(PLAYER_KEY);
  if (g && pl?.code === g && pl.name) startPlayer(g, pl.name);
  else if (g) renderJoin(g);
  else renderHome();
}
