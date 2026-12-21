// Quiz-Duell – Soundeffekte, direkt im Browser erzeugt (Web Audio, keine Audiodateien).
// Handys erlauben Ton erst nach einer Berührung: der Audio-Kontext wird beim ersten Tippen entsperrt.
// Ein- und ausschalten pro Gerät (localStorage), Standard: an.
const duSfx = (() => {
  const KEY = 'votum-sfx';
  let ctx = null, out = null;
  const enabled = () => { try { return localStorage.getItem(KEY) !== '0'; } catch { return true; } };
  function unlock() {
    try {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        ctx = new AC();
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -16; comp.ratio.value = 4;
        out = ctx.createGain();
        out.gain.value = 0.55;
        out.connect(comp); comp.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') ctx.resume();
    } catch { /* kein Ton möglich */ }
  }
  ['pointerdown', 'keydown', 'touchend'].forEach((ev) => document.addEventListener(ev, unlock, { capture: true, passive: true }));

  // Ein Ton mit weicher Hüllkurve; optional Tiefpass und Tonhöhen-Gleiten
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
  // Glockenton: Grundton plus leiser Oberton
  const bell = (f, t, dur, gain) => { tone(f, t, dur, { gain }); tone(f * 2, t, dur * 0.6, { gain: gain * 0.25 }); tone(f * 3.01, t, dur * 0.3, { gain: gain * 0.08 }); };

  const SOUNDS = {
    // Feld gewählt: kurzes, helles Doppel-Pling
    pick(t) { bell(1046.5, t, 0.18, 0.12); bell(1568, t + 0.07, 0.22, 0.1); },
    // Buzzer gewonnen: markanter Akkord-Stoß, zweimal
    buzz(t) {
      for (const [dt, g] of [[0, 0.16], [0.12, 0.13]]) {
        for (const f of [523.25, 659.25, 783.99]) {
          tone(f, t + dt, 0.32, { type: 'sawtooth', gain: g, lp: 2600, detune: -4 });
          tone(f, t + dt, 0.32, { type: 'sawtooth', gain: g * 0.6, lp: 2600, detune: 5 });
        }
        tone(130.8, t + dt, 0.28, { type: 'triangle', gain: g * 1.2 });
      }
    },
    // Richtig: aufsteigender Dur-Dreiklang wie Glocken
    right(t) { bell(880, t, 0.5, 0.16); bell(1108.7, t + 0.09, 0.5, 0.15); bell(1318.5, t + 0.18, 0.8, 0.16); },
    // Falsch: tiefes, gedämpftes Doppel-Brummen, leicht abfallend
    wrong(t) {
      for (const dt of [0, 0.26]) {
        tone(155, t + dt, 0.22, { type: 'square', gain: 0.12, lp: 650, to: 140 });
        tone(158, t + dt, 0.22, { type: 'sawtooth', gain: 0.08, lp: 650, to: 142 });
      }
    },
    // Keine Antwort / Zeit abgelaufen: drei ruhige absteigende Töne
    timeup(t) { bell(784, t, 0.28, 0.12); bell(659.25, t + 0.16, 0.28, 0.12); bell(523.25, t + 0.32, 0.5, 0.13); },
  };

  return {
    enabled,
    set(on) { try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { /* egal */ } if (on) { unlock(); this.play('pick'); } },
    play(kind) {
      if (!enabled() || !ctx || !SOUNDS[kind]) return;
      try { if (ctx.state === 'suspended') ctx.resume(); SOUNDS[kind](ctx.currentTime + 0.02); } catch { /* ignorieren */ }
    },
  };
})();
