# azhzx/mk48

A MoonBit rewrite of [mk48.io](https://mk48.io), an online multiplayer naval combat game
where players command ships from torpedo boats to battleships, collect floating loot,
upgrade their vessels, and battle bots or other players.

This is a derivative work of the original
[mk48](https://github.com/softbearstudios/mk48) by [Softbear, Inc.](https://softbear.com),
licensed under **AGPL-3.0-or-later**. Original game design, entities, and art assets
(`web/data/*`) are by Softbear.

## Status

Work in progress. Planned milestones:

1. **M1** — Core primitives (fixed-point `Ticks`/`Velocity`/`Altitude`, transforms) and the
   full ~160-entry entity database, generated from the original Rust source with a
   MoonBit code generator.
2. **M2** — Chunked terrain: 4-bit packed heightmap, altitude LUT, bicubic sampling,
   Hilbert-curve RLE codec, SuperSimplex fractal generation.
3. **M3** — Headless simulation: physics, pairwise interactions, mutation queue, economy,
   visibility model, bot AI.
4. **M4** — Browser client (wasm + Canvas 2D, reusing the original sprite atlas): playable
   single-player against bots.
5. **M5** — Polish: particles, sound effects.

## Layout

| Package        | Corresponds to (Rust) | Contents                                     |
| -------------- | --------------------- | -------------------------------------------- |
| `common/`      | `common` crate        | Primitives, entity database, terrain, economy |
| `sim/`         | `server` crate        | Authoritative world simulation (no networking) |
| `client/`      | `client` crate        | Browser wasm app: rendering, interpolation   |
| `cmd/main/`    | server `main.rs`      | Headless driver / smoke tests                |
| `tools/`       | `macros` crate        | MoonBit scripts (`.mbtx`), e.g. entity codegen |
| `web/`         | `client` static files | `index.html`, JS glue, art assets            |

## Development

Requires the [MoonBit toolchain](https://docs.moonbitlang.com) (`moon`).

```sh
moon check        # type-check
moon test         # run tests
moon run cmd/main # headless smoke test
moon info && moon fmt
```

## License

AGPL-3.0-or-later (see [LICENSE](LICENSE)). Based on mk48 by Softbear, Inc.
