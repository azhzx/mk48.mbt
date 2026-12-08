# azhzx/mk48

A MoonBit port of [mk48.io](https://mk48.io), a naval combat game. Derived from
[SoftbearStudios/mk48](https://github.com/SoftbearStudios/mk48) © Softbear, Inc.,
**AGPL-3.0-or-later**.

The simulation and the browser client are MoonBit packages compiled to JavaScript; the page
in `web/static/` is a thin HTML shell around them.

**Play in the browser:** <https://azhzx.github.io/mk48.mbt/> — built from `main` by the
`pages` workflow on every push.

Published on mooncakes.io as [`azhzx/mk48`](https://mooncakes.io/docs/azhzx/mk48)
(`moon add azhzx/mk48`).

## State

| Part | State |
|---|---|
| `common/` | fixed-point scalar types (angle, ticks, altitude, velocity), entity tables, terrain codec, Hilbert ordering |
| `sim/` | world simulation: entities, weapons and guidance, loot, spawn rules, bots, terrain noise |
| `client/` | browser client: WebGL2 renderer (terrain, sprites, particles, trails, shadows), camera, HUD, menus and dialogs, input, audio |
| `web/` | page bootstrap; DOM and WebGL2 access through `extern "js"` |
| tests | 566 tests via `moon test`, all passing |
| server / multiplayer | **not implemented**; the page runs a single-player world with eight AI bots |

## Build and run

```bash
./build.sh            # moon check + moon test + js build, writes web/static/pkg/mk48.js
python3 -m http.server 8080 --directory web/static
```

Open <http://localhost:8080/>. The bundle is generated, not committed: run `./build.sh` first,
or the page loads without `pkg/mk48.js`. A plain `file://` open does not work either — the
page fetches the sprite atlas and the terrain textures.

`build.sh` stops at the first failing step and fails hard if
`_build/js/release/build/web/web.js` is missing.

## Layout

| path | contents |
|---|---|
| `common/` | shared types and data, no I/O |
| `sim/` | deterministic simulation, usable from `cmd/main` without a browser |
| `client/` | browser-only rendering and UI, built on `sim` |
| `web/` | `boot.mbt` entry point, compiled to `pkg/mk48.js` |
| `web/static/` | page shell, shaders, sprite atlas, textures, audio |
| `tools/` | generators for the checked-in tables (`entity_gen.mbtx`, `gen_sprites.py`, `gen_audio.py`) |
| `docs/` | architecture, porting notes, testing and client documentation |

## Documentation

- [docs/architecture.md](docs/architecture.md) — package layout, coordinate systems, tick model
- [docs/porting-notes.md](docs/porting-notes.md) — upstream file → MoonBit module mapping
- [docs/testing.md](docs/testing.md) — test suites and how to add tests
- [docs/web-client.md](docs/web-client.md) — browser client, controls, debug flags
- [docs/status.md](docs/status.md) — implemented scope, deviations from upstream, known gaps

## License and provenance

AGPL-3.0-or-later, the same licence as the upstream project. Copied assets, generated files
and their origins are listed in [NOTICE](NOTICE). The compiled browser bundle also contains
the MoonBit core standard library (Apache-2.0); its licence, attribution and core's own
NOTICE are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and [licenses/](licenses/).
