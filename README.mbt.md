# azhzx/mk48

A MoonBit port of [mk48.io](https://mk48.io). Derived from
[mk48](https://github.com/softbearstudios/mk48) by Softbear, Inc., **AGPL-3.0-or-later**.

## State

| Part | State |
|---|---|
| `common/` + `sim/` | port of the upstream simulation, 353 tests passing |
| `client/` + `web/` | MoonBit browser client: WebGL2 terrain + sprite renderer, contacts, input, spawn/upgrade/weapon HUD |
| `web/static/` | the page loads `pkg/mk48.js`, built from MoonBit. **No hand-written JS remains** |
| server / multiplayer | not implemented |

## Build

```bash
moon check
moon test
./build.sh            # check + test + build --target js + copy bundle
python3 -m http.server 8080 --directory web/static
```

## Not yet ported

- upstream shaders (background/sprite/particle/trail); the client uses a minimal shader
- particles, trails, shadows, animations
- chat, leaderboard, settings, dialogs, i18n, audio
- protocol / server / multiplayer
