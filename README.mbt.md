# azhzx/mk48

A MoonBit rewrite of [mk48.io](https://mk48.io), an online multiplayer naval combat game
where players command ships from torpedo boats to battleships, collect floating loot,
upgrade their vessels, and battle bots or other players.

This is a derivative work of the original
[mk48](https://github.com/softbearstudios/mk48) by [Softbear, Inc.](https://softbear.com),
licensed under **AGPL-3.0-or-later**. Original game design, entities, and art assets
(`web/data/*`) are by Softbear.

## Status

The simulation core is ported and covered by **343 tests** (`moon test`, all passing), and a
playable browser client ships in `web/static/` — deployed at <https://i2pl.com/mk48/>.

- **common** — fixed-point primitives, vectors/transforms, terrain (noise, chunks, Hilbert),
  the generated entity database, sensors/armaments/turrets.
- **sim** — world state, entities and extensions, physics and collisions, mutation queue,
  spawning, inbound command validation, bots, deterministic RNG and the noise port.
- **web/static** — the playable client: WebGL2 renderer using the upstream shaders and assets,
  the same algorithms in JS, desktop + touch controls, HUD.
- **client/** and **web/main.mbt** — MoonBit client scaffolding; the MoonBit → WASM browser
  build is still work in progress, see [PORT_STATUS.md](PORT_STATUS.md).

## Quick start

```bash
moon test                       # run the whole suite
moon build --target wasm        # build the MoonBit packages (CLI demo)
python3 -m http.server 8080 --directory web/static   # play the browser client
```

Documentation: [docs/architecture.md](docs/architecture.md) ·
[docs/porting-notes.md](docs/porting-notes.md) ·
[docs/web-client.md](docs/web-client.md) ·
[docs/testing.md](docs/testing.md) ·
[PORT_STATUS.md](PORT_STATUS.md) (fidelity log: verified / deliberately different / missing).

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
