// Bombenrunde – nutzt das gemeinsame Sounddesign (arena-sound.js): Zünden, Übergabe, Zischen, Knistern, Explosion.
const boSfx = {
  enabled: () => true,
  set() {},
  play: (kind) => arenaSfx.play({ start: 'ignite' }[kind] || kind),
  fuse: (on, heat) => arenaSfx.fuse(on, heat),
};
