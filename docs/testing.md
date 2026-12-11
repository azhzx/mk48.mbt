# Testing

```bash
moon test                       # everything (566 tests)
moon test -p azhzx/mk48/common  # 267 tests
moon test -p azhzx/mk48/sim     # 97 tests
moon test -p azhzx/mk48/client  # 202 tests
```

`./build.sh` runs the same suite behind `moon check --deny-warn`, so a new warning fails the
build before any test runs; the tree currently reports zero warnings.

All suites are deterministic: any randomness is seeded (`Rng::new(seed)`) and the terrain is
either generated from a fixed generator (`Terrain::with_generator`) or the real noise with a
fixed seed.

## Suites

| package | tests | kind | focus |
|---|---|---|---|
| `common/` | 267 | black-box + white-box | scalar conversions and wrapping, Vec2/Transform math, entity data tables, terrain sampling and the chunk codec, Hilbert ordering, internal representations |
| `sim/` | 97 | black-box + white-box | world/arena/player APIs, entity health and mutations, turret aim, collision, spawn and loot rules, terrain noise, end-to-end scenarios |
| `client/` | 202 | white-box | sprite geometry and draw order, camera and projection, HUD and menu state, input mapping and gestures, audio panning and events, particles and trails, shadow math |

## What the tests pin down

- **Fixed-point semantics**: wrapping, saturation, the exact unit conversions, quantisation
  tolerances (one i16 angle unit ≈ 0.011°, one altitude unit = 2 m).
- **Data-table invariants** across all 137 entity types: positive sizes, ordered radii, unique
  names/indices, sensor ranges, spawn/upgrade gates, loot tables per sub-kind.
- **Terrain behaviour**: nibble precision, mutation monotonicity, chunk round-trips, RLE.
- **Simulation rules**: health is accumulated damage, spawn protection ramps 0→1, submerge
  delay before diving, turret azimuth windows, mutation priority ordering.
- **Regression guards** for bugs found during the port (e.g. the torpedo-damage integration
  test, the noise reference values).

## Adding a test

1. Pick the package: pure helpers → `common`, anything touching `World` → `sim`, anything
   that renders or maps input → `client`.
2. Use a `_test.mbt` file for public API only, or `_wbtest.mbt` when the test needs private
   fields (player tuples, arena internals, mutation internals).
3. Prefer invariants over magic numbers when the exact value depends on quantisation, and
   seed the RNG.
4. Run `moon test -p <package>` while iterating, then the full `moon test`.

## The browser client

The DOM and WebGL layer in `web/` cannot run under `moon test`; only a browser exercises it.
The rendering, HUD state and input mapping it calls live in `client/*.mbt`, which is
covered by white-box tests; `web/boot.mbt` holds the DOM-facing wiring. The page itself is
smoke-tested by hand with the debug flags listed in [web-client.md](web-client.md).
