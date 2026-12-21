// Bombenrunde – Sounds, direkt im Browser erzeugt (Web Audio, keine Dateien).
// Zündschnur: leises Zischen (nur solange die Bombe tickt), mit der Hitze etwas lauter + Knistern.
// Übergabe: kurzes „Wusch“. Du bist dran: zwei helle Töne. Falsch: tiefes Brummen. Explosion: Knall + Grollen.
// Handys geben Ton erst nach einer Berührung frei. Ein/aus pro Gerät (localStorage).
const boSfx = (() => {
  const KEY = 'votum-bomb-sfx';
  let ctx = null, out = null, noiseBuf = null;
  let fuse = null, crackleT = 0, heat = 0;
  const enabled = () => { try { return localStorage.getItem(KEY) !== '0'; } catch { return true; } };
  function unlock() {
    try {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        ctx = new AC();
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -14; comp.ratio.value = 5;
        out = ctx.createGain(); out.gain.value = 0.6;
        out.connect(comp); comp.connect(ctx.destination);
        noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const d = noiseBuf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      if (ctx.state === 'suspended') ctx.resume();
    } catch { /* kein Ton */ }
  }
  ['pointerdown', 'keydown', 'touchend'].forEach((ev) => document.addEventListener(ev, unlock, { capture: true, passive: true }));

  const noise = (t, dur, { type = 'bandpass', f = 1000, q = 1, gain = 0.2, f2 = 0, attack = 0.005 } = {}) => {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf;
    const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t); fl.Q.value = q;
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(fl); fl.connect(g); g.connect(out);
    src.start(t, Math.random()); src.stop(t + dur + 0.05);
  };
  const tone = (f, t, dur, { type = 'sine', gain = 0.2, to = 0 } = {}) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.05);
  };

  const SOUNDS = {
    // Zündholz + Anzünden
    start(t) { noise(t, 0.12, { f: 3000, q: 0.7, gain: 0.25 }); noise(t + 0.08, 0.5, { f: 1800, f2: 5000, q: 0.6, gain: 0.12 }); },
    pass(t) { noise(t, 0.28, { f: 500, f2: 2600, q: 1.2, gain: 0.22, attack: 0.04 }); tone(520, t + 0.02, 0.12, { type: 'triangle', gain: 0.06, to: 780 }); },
    turn(t) { tone(880, t, 0.16, { gain: 0.13 }); tone(1320, t + 0.09, 0.22, { gain: 0.12 }); },
    wrong(t) { tone(150, t, 0.22, { type: 'square', gain: 0.09, to: 120 }); tone(150, t + 0.26, 0.3, { type: 'square', gain: 0.09, to: 110 }); },
    task(t) { tone(660, t, 0.12, { type: 'triangle', gain: 0.1 }); tone(990, t + 0.08, 0.16, { type: 'triangle', gain: 0.1 }); },
    boom(t) {
      // Knall: breites Rauschen mit fallendem Tiefpass, dazu ein tiefer Schlag und Nachgrollen
      noise(t, 1.6, { type: 'lowpass', f: 6000, f2: 120, q: 0.4, gain: 0.9, attack: 0.002 });
      noise(t, 0.08, { type: 'highpass', f: 2500, q: 0.5, gain: 0.5, attack: 0.001 });
      tone(110, t, 0.7, { gain: 0.7, to: 32 });
      tone(55, t + 0.05, 1.2, { type: 'triangle', gain: 0.35, to: 28 });
      noise(t + 0.35, 1.8, { type: 'lowpass', f: 400, f2: 60, q: 0.3, gain: 0.3, attack: 0.2 });
    },
  };

  // Dauerndes Zischen der Zündschnur – leise, Lautstärke je Hitze
  function fuseOn() {
    if (fuse || !ctx || !enabled()) return;
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 5200; bp.Q.value = 0.9;
    const g = ctx.createGain(); g.gain.value = 0.0001;
    src.connect(bp); bp.connect(g); g.connect(out); src.start();
    fuse = { src, g };
    setFuse();
    clearInterval(crackleT);
    crackleT = setInterval(() => {
      if (!fuse || !ctx) return;
      // Knistern: kurze Klicks, häufiger je heißer
      const chance = [0.08, 0.18, 0.35, 0.6][heat] || 0.1;
      if (Math.random() < chance) noise(ctx.currentTime, 0.03 + Math.random() * 0.03, { f: 2500 + Math.random() * 3000, q: 2, gain: 0.05 + heat * 0.03 });
    }, 110);
  }
  function setFuse() {
    if (!fuse || !ctx) return;
    const v = [0.018, 0.026, 0.038, 0.055][heat] || 0.02;
    fuse.g.gain.setTargetAtTime(v, ctx.currentTime, 0.3);
  }
  function fuseOff() {
    clearInterval(crackleT);
    if (!fuse || !ctx) return;
    const f = fuse; fuse = null;
    f.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05);
    setTimeout(() => { try { f.src.stop(); } catch { /* schon aus */ } }, 300);
  }

  return {
    enabled,
    set(on) { try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { /* egal */ } if (!on) fuseOff(); else unlock(); },
    play(kind) {
      if (!enabled() || !ctx || !SOUNDS[kind]) return;
      try { if (ctx.state === 'suspended') ctx.resume(); SOUNDS[kind](ctx.currentTime + 0.02); } catch { /* ignorieren */ }
    },
    // Zündschnur an/aus und Hitze 0–3
    fuse(on, h = 0) { heat = h; if (on && enabled()) { fuseOn(); setFuse(); } else fuseOff(); },
  };
})();
