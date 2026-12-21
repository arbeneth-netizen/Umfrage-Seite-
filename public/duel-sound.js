// Quiz-Duell – nutzt das gemeinsame Sounddesign (arena-sound.js). Kein eigener Schalter mehr: Sounds gehören fest dazu.
const duSfx = { enabled: () => true, set() {}, play: (kind) => arenaSfx.play(kind) };
