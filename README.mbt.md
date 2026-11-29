# azhzx/mk48

A MoonBit port of [mk48.io](https://mk48.io), an online multiplayer naval combat game.
Derived from [mk48](https://github.com/softbearstudios/mk48) by Softbear, Inc., under
**AGPL-3.0-or-later**.

## Where this project actually stands

Read this before trusting any other line of documentation:

| Part | State |
|---|---|
| `common/` + `sim/` (MoonBit, 26k lines) | Ported, `moon check` clean, 353 tests passing |
| `client/` (MoonBit) | **Not implemented.** Only the generated sprite table exists |
| Browser build | **There is none.** `web/static/js/*.js` is a separate hand-written JS client, not a MoonBit build |
| `web/static/` JS client | Playable single-player demo; **not** a port of the upstream client and not loaded from MoonBit |
| Server / multiplayer / protocol | **Not implemented** |

`moon build --target js` currently produces only the CLI demo and the bridge package;
the browser client is still the JS one. Do not describe this repository as a working
MoonBit game until `web/static/js/` is gone.

## Build and test

```bash
moon check                        # type-check every package (0 errors)
moon test                         # 353 tests
./build.sh                        # check + test + build --target js
python3 -m http.server 8080 --directory web/static   # play the JS demo (temporary)
```

## Layout

| Path | Contents |
|---|---|
| `common/` | fixed-point primitives, vectors/transforms, terrain, entity database, sensors/armaments/turrets |
| `sim/` | world, entities, physics, collisions, mutation queue, spawning, inbound commands, bots, RNG |
| `client/` | MoonBit client package (sprite table only, for now) |
| `bridge/` | temporary MoonBit -> JS export used for pipeline checks |
| `tools/` | generators (`gen_sprites.py`, `entity_gen.mbtx`) |
| `web/static/` | assets, shaders and the temporary JS demo client |
| `docs/plans/` | the alignment plan and its phases |

## Documentation

- [docs/plans/2026-11-29-full-moonbit-alignment.md](docs/plans/2026-11-29-full-moonbit-alignment.md) — what is left, phase by phase
- [PORT_STATUS.md](PORT_STATUS.md) — fidelity log
- [docs/architecture.md](docs/architecture.md), [docs/testing.md](docs/testing.md)
