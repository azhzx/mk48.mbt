# Testing

```bash
moon test                      # everything (343 tests)
moon test -p azhzx/mk48/common # 262 tests
moon test -p azhzx/mk48/sim    # 81 tests
```

All suites are deterministic: any randomness is seeded (`Rng::new(seed)`) and the terrain is
either generated from a fixed generator (`Terrain::with_generator`) or the real noise with a
fixed seed.

## Suites

| file | tests | kind | focus |
|---|---|---|---|
| `common/scalar_test.mbt` | 75 | black-box | Angle/Ticks/Altitude/Velocity conversions, wrapping, clamping, bearings, cardinals |
| `common/math_test.mbt` | 51 | black-box | Vec2 algebra, Transform guidance/kinematics, keel queries, map_ranges, atan2, hashing |
| `common/entity_data_test.mbt` | 48 | black-box | data-table invariants (sizes, levels, radii, sensors, armaments, turrets), spawn/upgrade rules |
| `common/terrain_api_test.mbt` | 34 | black-box | sampling, land tests, mutations, chunk codec, chunk sets, mods, RLE compressor |
| `common/core_wbtest.mbt` | 39 | white-box | internal representation of the scalar types |
| `common/terrain_wbtest.mbt` | 13 | white-box | chunk internals, regeneration, borders |
| `common/hilbert_wbtest.mbt` | 2 | white-box | Hilbert curve ordering |
| `sim/world_test.mbt` | 39 | black-box | world/arena/player APIs, RNG, loot tables, borders, SAT/radius collisions |
| `sim/entity_wbtest.mbt` | 35 | white-box | entity health model, extensions (submerge/active/protection), mutations, turret aim |
| `sim/sim_wbtest.mbt` | 5 | white-box | end-to-end: spawn → drive → fire → torpedo damage → determinism → bots |
| `sim/noise_test.mbt` | 2 | black-box | noise generator reference values and range |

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

1. Pick the package: pure helpers → `common`, anything touching `World` → `sim`.
2. Use a `_test.mbt` file for public API only, or `_wbtest.mbt` when the test needs private
   fields (player tuples, arena internals, mutation internals).
3. Prefer invariants over magic numbers when the exact value depends on quantisation, and
   seed the RNG.
4. Run `moon test -p <package>` while iterating, then the full `moon test`.

## The web client

The browser client cannot be covered by `moon test`; it is verified by deterministic offline
simulation instead — `?simulate=<seconds>&stats=1` advances the world with a fixed timestep and
prints fired/hit/kill/loot counters, which are used as regression baselines. See
[web-client.md](web-client.md).
