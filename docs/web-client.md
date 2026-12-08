# Browser client

`web/static/` is a static site: `index.html` holds the markup, styles and canvases, and
`pkg/mk48.js` is the MoonBit client compiled to JavaScript. No hand-written JavaScript
remains in the page.

## Layout

```
index.html          page shell: HUD markup, styles, canvases
pkg/mk48.js         MoonBit -> JS bundle produced by ./build.sh (generated, not committed)
data/               entity tables, sprite atlas + normal map, terrain textures, audio sprite
shaders/            the eight upstream GLSL programs, used verbatim
```

The upstream art sources (`assets/`) are not vendored and are not loaded at runtime.

## Where the code lives

| module | contents |
|---|---|
| `web/boot.mbt` | bootstrap: frame loop, DOM updates, menus, HUD, input routing |
| `client/render.mbt`, `client/sprite_renderer.mbt`, `client/sprites.mbt` | sprite, particle and trail passes |
| `client/background_renderer.mbt`, `client/shaders.mbt` | terrain/background passes and the GLSL sources |
| `client/shadow_map.mbt`, `client/baked_shadow.mbt` | shadow map with PCF, and the baked terrain shadow |
| `client/camera.mbt`, `client/screen_projection.mbt` | camera and projection |
| `client/ffi.mbt` | `extern "js"` bindings: WebGL2, DOM, audio, fetch |

## Controls

| desktop | touch |
|---|---|
| hold left/right mouse: steer toward the cursor, speed from cursor distance | floating joystick (left half): drag direction = heading, distance = throttle |
| quick left click: fire | quick tap: fire; right half or FIRE button: hold to fire |
| WASD / arrows: joystick steering | — |
| Space / E: hold fire | FIRE button |
| mouse wheel: zoom | +/- buttons |
| release: keeps the current speed (cruise) | release: cruise; centre the stick to stop |

## Debug flags

Append the flag to the page URL; they are read by `debug_flag` in `client/ffi.mbt`.

| flag | effect |
|---|---|
| `?nobots` | start with an empty world |
| `?noshadows` | disable the shadow passes |

The remaining flags (`?perf`, `?shmap`, `?bgprobe`, `?torp`, ...) are diagnostic readouts
that were used while porting; they only log or expose state and do not change gameplay.

## Build and deploy

```bash
./build.sh
python3 -m http.server 8080 --directory web/static
```

The bundle is generated, not committed. `./build.sh` writes it to `web/static/pkg/mk48.js`
and fails hard if `moon build --target js --release` produced nothing.

Any static host works: every path in the page is relative, so the folder can be served from
the root or from a sub-path. `pkg/mk48.js` bundles the MoonBit core standard library, so
ship [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md) and `licenses/` with any copy of
the site you publish. The `pages` workflow does exactly that: it assembles `site/` from
`web/static` plus the licence files under `site/legal/`, and the About dialog links to them.
