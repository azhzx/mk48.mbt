# Architecture

mk48.mbt is a port of [mk48.io](https://mk48.io) (Rust). The simulation is split into two
MoonBit packages that contain no platform or rendering code, plus a client layer:

```
common/     pure data and math            (17.8k lines, 30 files)
sim/        authoritative world simulation (5.8k lines, 23 files)
client/     MoonBit client scaffolding     (12 files, WIP)
web/        wasm entry (WIP) + the static browser client in web/static/
cmd/        native demo / CLI entry points
```

## Layers

### common — data and math

Everything here is deterministic and has no side effects beyond its arguments:

| area | files | notes |
|---|---|---|
| scalar types | `angle`, `ticks`, `altitude`, `velocity` | fixed-point wrappers over `Int32` |
| vectors | `vec2` | f32 vector math, `Angle` conversions |
| transforms | `transform`, `guidance` | position/direction/velocity and the steering target |
| terrain | `terrain`, `terrain_codec`, `hilbert` | SuperSimplex heights, chunk codec, chunk ordering |
| entity data | `entity_data`, `entity_data_gen` | generated tables (sizes, speeds, sensors, armaments) |
| entity typing | `entity_type`, `entity_kind`, `entity_sub_kind` | behaviour derived from the tables |
| parts | `entity_armament`, `entity_turret`, `entity_sensor`, `entity_exhaust` | mounts, azimuth limits, ranges |
| helpers | `util`, `map_ranges`, `fast_trig`, `repr` | scoring curve, hashing, deterministic trigonometry |

### sim — the world

`World` owns entities, players, terrain, the RNG and the arena:

| module | responsibility |
|---|---|
| `world`, `world_constants`, `arena` | world container, world radius, id recycling |
| `entities`, `entity`, `entity_extension` | storage, per-entity state (reloads, turrets, submerge, protection) |
| `world_physics`, `world_physics_radius`, `collision` | guidance integration, altitude targets, terrain/keel collisions, contact resolution |
| `world_mutation` | the mutation queue (damage, repair, reload, death, loot) applied in priority order |
| `world_spawn` | spawn placement, area borders, population targets |
| `world_inbound`, `player` | command validation (control, fire, spawn, upgrade) and player state |
| `world_outbound` | per-player snapshots (`PlayerView` / `Contact`) |
| `bot`, `prng`, `noise*` | AI controllers, deterministic RNG, SuperSimplex |

A tick is 100 ms (`SECOND_REPR_F = 10`). The server-authoritative loop is:

```
apply_command(player, command)  ->  world.update(ticks)
                                        world.physics(delta)
                                        world.physics_radius(delta)   (collisions, mutations)
                                        world.spawn_statics(delta)
                                        world.get_player_view(player)
```

## Units

| quantity | representation | conversion |
|---|---|---|
| angle | i16, `32767 = π` | `to_radians`, `to_degrees`, `to_bearing` (0..359, 0 = north) |
| ticks | i32, 10 per second | `to_secs`, `to_whole_secs` |
| altitude | i8, 2 m per unit | `to_meters`, `is_submerged`, `is_airborne` |
| velocity | i16, \\(1/32\\) m/s per unit | `to_mps`, `to_knots` |
| terrain cell | 25 m (`TERRAIN_SCALE`) | `1024 × 1024` cells, offset 512 |

## Terrain

Heights are one nibble per cell (the high nibble of the generator output, offset by
`DATA_OFFSET = 6`) and are expanded through an altitude LUT; `0` is the deepest water and
`255` the highest ice. Land is anything at or above sea level, the arctic border sits at
`WORLD_ARCTIC = 1250 m` and the tropics at `-2250 m`. Chunks are 64 × 64 cells and are
generated on demand; runtime edits (ships chewing through sand/ice) are stored separately
and replayed on top of the generator.
