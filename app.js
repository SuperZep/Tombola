import {
  generateCard, generateCards, drawNumber, computeWins, nextPrize, cardNumbers,
  prizesFor, validateConfig, limits, DEFAULT_LAYOUT,
} from './src/tombola.js?v=7';
import qrcode from './vendor/qrcode.mjs';

const PEER_PREFIX = 'tombola-gm-';
const MASTER_KEY = 'tombola-master';
const PLAYER_KEY = 'tombola-player';
const PEER_OPTS = { debug: 1, ...(window.TOMBOLA_PEER_OPTS || {}) };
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
      who = `${esc(names.join(', '))} <span class="muted small">(col ${w.number})</span>`;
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
    <p class="center muted small">Il telefono del master tiene la partita: lascialo con la pagina aperta.</p>`;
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

function renderCreate() {
  app.innerHTML = `
    <h1>Nuova partita</h1>
    <div class="panel">
      <label for="total">Quanti numeri in tutto?</label>
      <input id="total" type="number" inputmode="numeric" value="90">
      <label for="rows">Righe di ogni cartella</label>
      <input id="rows" type="number" inputmode="numeric" min="1" max="6" value="${DEFAULT_LAYOUT.rows}">
      <label for="per">Numeri in ogni cartella</label>
      <input id="per" type="number" inputmode="numeric" value="${DEFAULT_LAYOUT.perCard}">
      <p class="muted small" id="hint"></p>
      <div id="preview"></div>
      <label>Premi in palio</label>
      <div id="prizes" class="checks"></div>
      <p class="muted small">La tombola classica è 90 numeri, 3 righe, 15 numeri per cartella. Le cartelle hanno sempre 9 colonne.</p>
      <label for="def">Cartelle per ogni giocatore che entra</label>
      <input id="def" type="number" inputmode="numeric" min="0" max="20" value="1">
      <p class="muted small">Poi puoi cambiarle per ciascuno prima di iniziare a estrarre.</p>
      <button id="go" class="big">Crea partita</button>
      <button id="back" class="ghost">Indietro</button>
    </div>`;
  document.getElementById('back').onclick = renderHome;
  const val = (id) => Number(document.getElementById(id).value);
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
    let txt = `Con ${rows} ${rows === 1 ? 'riga' : 'righe'}: da ${L.perCard[0]} a ${L.perCard[1]} numeri per cartella, totale da ${L.total[0]} a ${L.total[1]}.`;
    try {
      validateConfig({ total: val('total'), rows, perCard: val('per') });
      renderPrizeChecks(prizesFor({ rows, perCard: val('per') }));
      const grid = generateCard(val('total'), { rows, perCard: val('per') });
      pv.innerHTML = `${cardHtml({ grid }, new Set(), null, 'Esempio di cartella')}<p class="center" style="margin:0"><button type="button" class="ghost small" id="again">Mostra un'altra cartella</button></p>`;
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
  const peer = new Peer(PEER_PREFIX + M.state.code, PEER_OPTS);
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
      setTimeout(() => { if (M.peer === peer) openMasterPeer(); }, 4000);
    } else if (['network', 'server-error', 'socket-error', 'socket-closed'].includes(err.type)) {
      M.online = false; M.note = 'Nessuna connessione, riprovo…'; renderMaster();
    } else {
      console.warn('peer', err.type, err);
    }
  });
}

function handleMasterConn(conn) {
  conn.on('data', (msg) => {
    if (!msg || msg.t !== 'hello') return;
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
  const raw = computeWins(st.cards, st.drawn, prizes);
  const out = {};
  for (const { key } of prizes) {
    const w = raw[key];
    out[key] = w && { number: w.number, atDraw: w.atDraw, winners: w.winners.map((x) => ({ ...x, name: names[x.playerId] ?? '?' })) };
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
    cards: st.cards.filter((c) => c.playerId === pid).map((c) => ({ id: c.id, grid: c.grid })),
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

function masterDraw() {
  const st = M.state;
  const n = drawNumber(st.total, st.drawn);
  if (n === null) { toast('Numeri finiti!'); return; }
  st.drawn.push(n);
  saveMaster();
  const wins = broadcast();
  const fresh = newPrizes(masterPrizes(), M.last, wins);
  M.last = wins;
  let say = String(n);
  if (fresh.length) {
    const names = (p) => [...new Set(wins[p.key].winners.map((w) => w.name))];
    const msg = fresh.map((p) => `${p.label}: ${names(p).join(', ')}`).join(' · ');
    vibrate([100, 60, 100]);
    say += '. ' + msg;
    const big = fresh.some((p) => p.all);
    celebrate({ big });
    for (const p of fresh) {
      const who = names(p);
      showPopup(`<div class="popup-emoji">${p.all ? '🏆' : '🎉'}</div>
        <div class="popup-prize">${esc(p.label)}!</div>
        <div class="popup-names">${who.map((n) => `<span>${esc(n)}</span>`).join('')}</div>
        <div class="muted small">con il numero <b>${n}</b>${who.length > 1 ? ' · premio condiviso' : ''}</div>`);
    }
    setTimeout(() => speak(say), big ? 1700 : 1000);
  } else speak(say);
  renderMaster();
}

function masterUndo() {
  const st = M.state;
  if (!st.drawn.length) return;
  const n = st.drawn[st.drawn.length - 1];
  if (!confirm(`Annullare l'ultimo numero estratto (${n})?`)) return;
  st.drawn.pop();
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
  const done = st.drawn.length >= st.total;

  const players = st.players.length
    ? `<ul class="players">${st.players.map((p) => `
        <li>
          <span class="dot ${M.conns.has(p.id) ? 'on' : ''}"></span>
          <span class="name">${esc(p.name)}</span>
          ${started ? '' : `<button class="round secondary" data-minus="${p.id}" ${cardCount(p.id) ? '' : 'disabled'}>−</button>`}
          <span class="count">${cardCount(p.id)}</span>
          <button class="round secondary" data-plus="${p.id}">+</button>
        </li>`).join('')}</ul>
       <p class="muted small">Numero di cartelle per giocatore. ${started ? 'Le cartelle date adesso partecipano solo dai prossimi numeri.' : 'Puoi cambiarle finché non inizi a estrarre.'}</p>`
    : '<p class="muted">Ancora nessuno. Fai inquadrare il QR qui sopra.</p>';

  const board = Array.from({ length: st.total }, (_, i) => i + 1)
    .map((n) => `<span class="${drawnSet.has(n) ? 'out' : ''}${n === last ? ' just' : ''}">${n}</span>`).join('');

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

    <div class="panel">
      <div class="row spread"><h2 style="margin:0">Giocatori (${st.players.length})</h2>
        <span class="muted small">${st.cards.length} cartelle</span></div>
      <p class="muted small" style="margin:4px 0 0">${st.total} numeri · cartelle da ${layoutOf(st).perCard} numeri su ${layoutOf(st).rows} ${layoutOf(st).rows === 1 ? 'riga' : 'righe'}</p>
      ${players}
    </div>

    <div class="panel">
      <div class="last">
        ${last ? `<div class="num">${last}</div>` : '<div class="num empty">nessun numero</div>'}
        <div class="muted small" style="margin-top:6px">${st.drawn.length} / ${st.total} estratti${next ? ` · si gioca per <b>${esc(next.label)}</b>` : ' · partita finita'}</div>
      </div>
      <button id="draw" class="big" ${done || !st.cards.length ? 'disabled' : ''}>${started ? 'Estrai' : 'Inizia: estrai il primo numero'}</button>
      ${!st.cards.length ? '<p class="muted small center">Serve almeno una cartella per iniziare.</p>' : ''}
      <div class="row spread" style="margin-top:8px">
        <label class="switch"><input type="checkbox" id="voice" ${M.voice ? 'checked' : ''}> Leggi i numeri ad alta voce</label>
        <button id="undo" class="ghost" ${started ? '' : 'disabled'}>Annulla ultimo</button>
      </div>
    </div>

    <div class="panel"><h2 style="margin-top:0">Vincite</h2>${winsList(wins, prizes)}</div>

    <div class="panel"><h2 style="margin-top:0">Tabellone</h2><div class="board">${board}</div></div>

    <p class="center"><button id="end" class="ghost">Chiudi partita</button></p>`;

  document.getElementById('joinbox').ontoggle = (e) => { M.showJoin = e.target.open; };
  document.getElementById('draw').onclick = masterDraw;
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
const P = { session: null, peer: null, conn: null, state: null, playerId: null, status: 'connecting', retry: null, openTimer: null, ended: false };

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
    const peer = new Peer(PEER_OPTS);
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
  } else if (msg.t === 'state') {
    const prev = P.state;
    P.state = msg;
    P.status = 'online';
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
    renderPlayer();
  } else if (msg.t === 'ended') {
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

  const drawnSet = new Set(s.drawn);
  const last = s.drawn[s.drawn.length - 1];
  const recent = s.drawn.slice(-8, -1).reverse();
  const next = nextPrize(s.wins, s.prizes);
  const cardTags = {};
  for (const p of s.prizes) for (const w of s.wins[p.key]?.winners ?? []) if (w.playerId === P.playerId) cardTags[w.cardId] = p.label;

  const myWins = s.prizes.filter((p) => s.wins[p.key]?.winners.some((w) => w.playerId === P.playerId));

  app.innerHTML = `${head}
    <div class="last">
      ${last ? `<div class="num">${last}</div>` : '<div class="num empty">in attesa</div>'}
      <div class="muted small" style="margin-top:6px">${s.drawn.length} / ${s.total} estratti${next ? ` · si gioca per <b>${esc(next.label)}</b>` : ' · partita finita'}</div>
      ${recent.length ? `<div class="recent">${recent.map((n) => `<span>${n}</span>`).join('')}</div>` : ''}
    </div>
    ${myWins.length ? `<div class="banner">🎉 Hai vinto: ${myWins.map((p) => esc(p.label)).join(', ')}</div>` : ''}
    ${s.cards.length
      ? s.cards.map((c, i) => cardHtml(c, drawnSet, last, `Cartella ${i + 1}`, cardTags[c.id])).join('')
      : '<div class="panel center"><p>Sei dentro! Aspetta che il master ti dia le cartelle.</p></div>'}
    <div class="panel"><h2 style="margin-top:0">Vincite</h2>${winsList(s.wins, s.prizes, P.playerId)}</div>
    <p class="center"><button id="leave" class="ghost">Esci dalla partita</button></p>`;
  document.getElementById('leave').onclick = playerLeave;
}

function playerLeave() {
  if (!confirm('Uscire dalla partita? Potrai rientrare con lo stesso codice.')) return;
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
