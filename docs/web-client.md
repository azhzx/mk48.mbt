# Web client

`web/static/` is a self-contained static site; opening `index.html` from any HTTP server runs
the game. It is deployed at <https://i2pl.com/mk48/>.

```
index.html          page shell, HUD markup and styles
js/noise.js         bit-exact port of the server noise generator + terrain-mutation overlay
js/audio.js         WebAudio sprite player (26 clips, looping, music priority)
js/gl.js            WebGL2 renderer: terrain, shadow map, sprites, particles, trails, markers
js/game.js          simulation, input, HUD, bots, weapons, loot, achievements
data/               entity tables, sprite atlas + normal map, terrain textures, audio sprite
shaders/            the eight upstream GLSL programs, used verbatim
```

The client mirrors the MoonBit packages one-to-one: the terrain sampling, guidance, physics,
weapon and AI rules are the same algorithms, so the two stay comparable.

## Controls

| desktop | touch |
|---|---|
| hold left/right mouse: steer toward the cursor, speed from cursor distance | floating joystick (left half): drag direction = heading, distance = throttle |
| quick left click: fire | quick tap: fire; right half or FIRE button: hold to fire |
| WASD / arrows: joystick steering | — |
| Space / E: hold fire | FIRE button |
| mouse wheel: zoom | +/- buttons |
| release: keeps the current speed (cruise) | release: cruise; centre the stick to stop |

## Debug URL flags

| flag | effect |
|---|---|
| `?play=1` | skip the menu |
| `?ship=<typeKey>&zoom=<n>&x=&y=` | spawn a specific hull/position |
| `?simulate=<seconds>` | run a fixed-timestep offline simulation before the first frame |
| `?stats=1` | log fired/hits/kills/loot counters and the simulation result |
| `?nobots=1` | empty world (useful with `?spawn=`) |
| `?spawn=<typeKey>` | spawn a test entity next to the player |
| `?touch=1` | force the touch UI on a desktop browser |
| `?stick=<dx>,<dy>` | feed the joystick mapping directly (for tests) |
| `?submerge=1`, `?damage=<n>`, `?autofire=1`, `?autothrottle=1` | behaviour probes |
| `?debuglabels=1`, `?debuginfo=1` | entity type labels, layout metrics in the status line |

## Deployment

```bash
# anywhere static, e.g.
python3 -m http.server 8080 --directory web/static
```

The site is published under `/mk48/` on i2pl.com; all asset paths are relative, so the same
folder works at the root or under a sub-path. Copy `index.html`, `js/`, `data/` and
`shaders/` — `assets/` only contains the upstream art sources and is not loaded at runtime.
