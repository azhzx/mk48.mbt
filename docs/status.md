# Status

Scope of this port and where it differs from upstream. Verified with `moon check`,
`moon test` (566 tests) and `./build.sh`.

## Implemented

- `common/` — i16/i8 fixed-point scalars with upstream wrap and saturation rules; the
  137-type entity table; terrain heights, chunks, RLE codec and Hilbert ordering.
- `sim/` — the authoritative world: entities, armaments and turrets, guidance, damage and
  deferred mutations, loot, spawn/upgrade gates, bot AI, terrain noise.
- `client/` — WebGL2 terrain, sprite, particle and trail rendering; dynamic and baked
  shadows; camera; HUD; spawn, upgrade and weapon menus; leaderboard; dialogs; mouse,
  keyboard and touch input; audio playback.
- `web/` — page bootstrap and the `extern "js"` bindings to the DOM and WebGL2.

## Intentional deviations from upstream

| deviation | reason |
|---|---|
| weapon cards print `1: <name>` next to the sprite | readability at small sizes |
| responsive reflow instead of upstream CSS zoom scaling | keeps the HUD usable at phone widths |
| markers and bars are HTML overlays rather than WebGL geometry | avoids extra draw passes |

## Known gaps

- network protocol, authoritative server, multiplayer, accounts and teams are out of scope
- chat is a local echo in the HUD; there is no server to route messages
- upstream art sources (`web/static/assets/`) are not vendored
