// Lautstärke aus den Einstellungen (normal / leise)
function arenaVol() { try { const v = getPrefs().volume; return v === 'off' ? 0 : v === 'low' ? 0.16 : 0.5; } catch { return 0.5; } }
// Game Arena – gemeinsames Sounddesign für alle Spiele.
// Alle Töne werden im Browser erzeugt (Web Audio, keine Dateien) – funktionieren also auch offline.
// Lautstärke (Normal / Leise / Aus) kommt aus den Einstellungen und gilt sofort. Klang bewusst angenehm (Kompressor + Master).
// iOS/Android geben Ton erst nach einer Berührung frei: beim ersten Tippen wird der Audio-Kontext entsperrt
// (inkl. stillem Puffer für ältere iPhones); nach App-Wechsel wird er wieder aufgeweckt.
const arenaSfx = (() => {
  let ctx = null, out = null, noiseBuf = null;
  let fuse = null, crackleT = 0, heat = 0;
  const last = {}; // gegen Doppel-Auslösen desselben Sounds
  function unlock() {
    try {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        ctx = new AC();
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -16; comp.ratio.value = 5; comp.attack.value = 0.003; comp.release.value = 0.2;
        out = ctx.createGain(); out.gain.value = arenaVol();
        out.connect(comp); comp.connect(ctx.destination);
        noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const d = noiseBuf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        // stiller Puffer: entsperrt Audio auf älteren iOS-Versionen
        const s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, 22050); s.connect(ctx.destination); s.start(0);
      }
      if (ctx.state === 'suspended' || ctx.state === 'interrupted') ctx.resume();
      out.gain.value = arenaVol(); // Lautstärke aus den Einstellungen gilt sofort
    } catch { /* kein Ton möglich */ }
  }
  ['pointerdown', 'keydown', 'touchend', 'click'].forEach((ev) => document.addEventListener(ev, unlock, { capture: true, passive: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden && ctx) ctx.resume().catch?.(() => {}); });

  // ---------- Bausteine ----------
  function tone(f, t, dur, { type = 'sine', gain = 0.2, attack = 0.005, lp = 0, to = 0, detune = 0 } = {}) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = detune;
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let node = o;
    if (lp) { const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = lp; fl.Q.value = 0.7; o.connect(fl); node = fl; }
    node.connect(g); g.connect(out);
    o.start(t); o.stop(t + dur + 0.05);
  }
  const bell = (f, t, dur, gain) => { tone(f, t, dur, { gain }); tone(f * 2, t, dur * 0.6, { gain: gain * 0.25 }); tone(f * 3.01, t, dur * 0.3, { gain: gain * 0.08 }); };
  function noise(t, dur, { type = 'bandpass', f = 1000, q = 1, gain = 0.2, f2 = 0, attack = 0.005 } = {}) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf;
    const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t); fl.Q.value = q;
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(fl); fl.connect(g); g.connect(out);
    src.start(t, Math.random()); src.stop(t + dur + 0.05);
  }

  // ---------- Klangbibliothek ----------
  const S = {
    // App
    select(t) { tone(660, t, 0.07, { type: 'triangle', gain: 0.09 }); tone(990, t + 0.045, 0.1, { type: 'triangle', gain: 0.08 }); },
    pop(t) { tone(520, t, 0.09, { gain: 0.1, to: 760 }); },
    tap(t) { tone(1200, t, 0.03, { type: 'triangle', gain: 0.05 }); },
    ok(t) { bell(784, t, 0.22, 0.1); bell(1175, t + 0.07, 0.3, 0.09); },
    error(t) { tone(220, t, 0.12, { type: 'square', gain: 0.06, lp: 900, to: 180 }); tone(180, t + 0.13, 0.16, { type: 'square', gain: 0.06, lp: 900, to: 150 }); },
    warn(t) { tone(440, t, 0.1, { type: 'triangle', gain: 0.08 }); tone(440, t + 0.14, 0.1, { type: 'triangle', gain: 0.07 }); },
    join(t) { bell(659.25, t, 0.2, 0.1); bell(987.8, t + 0.08, 0.32, 0.1); },
    player(t) { tone(880, t, 0.08, { gain: 0.07 }); tone(1320, t + 0.06, 0.12, { gain: 0.06 }); },
    start(t) { for (const [i, f] of [523.25, 659.25, 783.99, 1046.5].entries()) bell(f, t + i * 0.07, 0.35, 0.09); },
    win(t) {
      for (const [i, f] of [523.25, 659.25, 783.99].entries()) bell(f, t + i * 0.1, 0.3, 0.1);
      for (const f of [523.25, 659.25, 783.99, 1046.5]) tone(f, t + 0.32, 0.9, { type: 'triangle', gain: 0.06 });
      noise(t + 0.32, 0.6, { type: 'highpass', f: 6000, gain: 0.03, attack: 0.02 });
    },
    lose(t) { tone(392, t, 0.25, { type: 'triangle', gain: 0.1, to: 370 }); tone(349.2, t + 0.24, 0.25, { type: 'triangle', gain: 0.1, to: 330 }); tone(293.7, t + 0.48, 0.55, { type: 'triangle', gain: 0.11, to: 262 }); },
    // Abstimmen & Auflösen
    vote(t) { tone(700, t, 0.06, { type: 'triangle', gain: 0.08 }); noise(t, 0.05, { f: 3000, q: 2, gain: 0.04 }); },
    reveal(t) { noise(t, 0.45, { f: 600, f2: 3800, q: 1, gain: 0.08, attack: 0.25 }); bell(1046.5, t + 0.42, 0.4, 0.1); },
    flip(t) { noise(t, 0.12, { f: 1800, f2: 900, q: 1.4, gain: 0.12 }); tone(330, t + 0.05, 0.08, { type: 'triangle', gain: 0.06 }); },
    tick(t) { tone(1500, t, 0.025, { type: 'square', gain: 0.03, lp: 3000 }); },
    // Quiz & Buzzer
    pick(t) { bell(1046.5, t, 0.18, 0.12); bell(1568, t + 0.07, 0.22, 0.1); },
    buzz(t) {
      for (const [dt, g] of [[0, 0.14], [0.12, 0.11]]) {
        for (const f of [523.25, 659.25, 783.99]) {
          tone(f, t + dt, 0.32, { type: 'sawtooth', gain: g, lp: 2600, detune: -4 });
          tone(f, t + dt, 0.32, { type: 'sawtooth', gain: g * 0.6, lp: 2600, detune: 5 });
        }
        tone(130.8, t + dt, 0.28, { type: 'triangle', gain: g * 1.2 });
      }
    },
    right(t) { bell(880, t, 0.5, 0.15); bell(1108.7, t + 0.09, 0.5, 0.14); bell(1318.5, t + 0.18, 0.8, 0.15); },
    wrong(t) {
      for (const dt of [0, 0.26]) {
        tone(155, t + dt, 0.22, { type: 'square', gain: 0.1, lp: 650, to: 140 });
        tone(158, t + dt, 0.22, { type: 'sawtooth', gain: 0.07, lp: 650, to: 142 });
      }
    },
    steal(t) { for (const [i, f] of [440, 554.4, 659.25, 880].entries()) tone(f, t + i * 0.045, 0.12, { type: 'triangle', gain: 0.09 }); },
    timeup(t) { bell(784, t, 0.28, 0.12); bell(659.25, t + 0.16, 0.28, 0.12); bell(523.25, t + 0.32, 0.5, 0.13); },
    // Bombe
    ignite(t) { noise(t, 0.12, { f: 3000, q: 0.7, gain: 0.25 }); noise(t + 0.08, 0.5, { f: 1800, f2: 5000, q: 0.6, gain: 0.12 }); },
    pass(t) { noise(t, 0.28, { f: 500, f2: 2600, q: 1.2, gain: 0.22, attack: 0.04 }); tone(520, t + 0.02, 0.12, { type: 'triangle', gain: 0.06, to: 780 }); },
    turn(t) { tone(880, t, 0.16, { gain: 0.13 }); tone(1320, t + 0.09, 0.22, { gain: 0.12 }); },
    task(t) { tone(660, t, 0.12, { type: 'triangle', gain: 0.1 }); tone(990, t + 0.08, 0.16, { type: 'triangle', gain: 0.1 }); },
    boom(t) {
      noise(t, 1.6, { type: 'lowpass', f: 6000, f2: 120, q: 0.4, gain: 0.9, attack: 0.002 });
      noise(t, 0.08, { type: 'highpass', f: 2500, q: 0.5, gain: 0.5, attack: 0.001 });
      tone(110, t, 0.7, { gain: 0.7, to: 32 });
      tone(55, t + 0.05, 1.2, { type: 'triangle', gain: 0.35, to: 28 });
      noise(t + 0.35, 1.8, { type: 'lowpass', f: 400, f2: 60, q: 0.3, gain: 0.3, attack: 0.2 });
    },
  };

  // ---------- Zündschnur (Dauerton, lauter + Knistern je Hitze) ----------
  function fuseOn() {
    if (fuse || !ctx) return;
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 5200; bp.Q.value = 0.9;
    const g = ctx.createGain(); g.gain.value = 0.0001;
    src.connect(bp); bp.connect(g); g.connect(out); src.start();
    fuse = { src, g };
    setFuse();
    clearInterval(crackleT);
    crackleT = setInterval(() => {
      if (!fuse || !ctx) return;
      const chance = [0.08, 0.18, 0.35, 0.6][heat] || 0.1;
      if (Math.random() < chance) noise(ctx.currentTime, 0.03 + Math.random() * 0.03, { f: 2500 + Math.random() * 3000, q: 2, gain: 0.05 + heat * 0.03 });
    }, 110);
  }
  function setFuse() { if (fuse && ctx) fuse.g.gain.setTargetAtTime([0.018, 0.026, 0.038, 0.055][heat] || 0.02, ctx.currentTime, 0.3); }
  function fuseOff() {
    clearInterval(crackleT);
    if (!fuse || !ctx) return;
    const f = fuse; fuse = null;
    f.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05);
    setTimeout(() => { try { f.src.stop(); } catch { /* schon aus */ } }, 300);
  }

  return {
    // Spielt einen Sound; derselbe Sound innerhalb von 120 ms nur einmal (z. B. Host + Ereignis gleichzeitig)
    play(kind, delay = 0) {
      if (!ctx || !S[kind] || !arenaVol()) return;
      out.gain.value = arenaVol();
      const now = performance.now();
      if (now - (last[kind] || 0) < 120) return;
      last[kind] = now;
      try { if (ctx.state !== 'running') ctx.resume(); S[kind](ctx.currentTime + 0.02 + delay); } catch { /* ignorieren */ }
    },
    fuse(on, h = 0) { heat = h; if (on && arenaVol()) { fuseOn(); setFuse(); } else fuseOff(); },
    kinds: () => Object.keys(S),
  };
})();

// Allgemeine Spielereignisse → Sound. Wird von Host (index.html) und Handy (play.html) bei jedem neuen Zustand aufgerufen.
// Quiz-Duell und Bombenrunde haben eigene Ereignis-Kanäle (duFx / boFx) und werden hier ausgelassen.
function arenaPhaseSfx(prev, s, { host = false } = {}) {
  if (!s || s.mode === 'duel' || s.mode === 'bomb') return;
  if (!prev || prev.code !== s.code) return; // erster Zustand nach dem Laden: nichts nachspielen
  const P = (k) => arenaSfx.play(k);
  if (host && s.phase === 'lobby' && s.players > prev.players) P('player');
  if (prev.phase !== s.phase) {
    if (prev.phase === 'lobby') return P('start');
    const map = {
      voting: 'pop', results: 'reveal', writing: 'pop', guess: 'pop', reveal: 'reveal', roundEnd: 'ok',
      roles: 'flip', kicked: 'reveal', roundOver: 'win', round: 'start', vote: 'pop', tie: 'warn', loss: 'lose',
      final: 'start', review: 'pop', career: 'pop', end: 'win',
    };
    if (map[s.phase]) P(map[s.phase]);
    return;
  }
  if (s.voteKey !== prev.voteKey && ['voting', 'guess'].includes(s.phase)) P('pop');
  if (s.mode === 'career' && s.phase === 'career') {
    if ((s.buzzers?.length || 0) > (prev.buzzers?.length || 0)) P('buzz');
    if (s.solved && !prev.solved) P('right');
    else if (s.revealed && !prev.revealed) P('reveal');
    else if ((s.round || 0) !== (prev.round || 0)) P('pop');
  }
  if (s.mode === 'quiz' && s.phase === 'round' && (s.round || 0) !== (prev.round || 0)) P('start');
}

// Fehlermeldungen in der App klingen kurz an (jede .err-Zeile, sobald sie Text bekommt)
new MutationObserver((list) => {
  for (const m of list) {
    const el = m.target.nodeType === 1 ? m.target : m.target.parentElement;
    if (el?.classList?.contains('err') && el.textContent.trim()) { arenaSfx.play('error'); break; }
  }
}).observe(document.documentElement, { subtree: true, childList: true, characterData: true });
