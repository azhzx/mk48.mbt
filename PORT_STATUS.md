# mk48.mbt — port status

> **Read this first (2026-11-29)**: the browser client at `web/static/` is hand-written
> JavaScript, **not** a MoonBit build. The MoonBit `client/` package contains only the
> generated sprite table; there is no rendering, UI, input or audio in MoonBit yet, and
> no server, protocol or multiplayer. Sections below that say "implemented" refer to
> `common/` and `sim/` only.


Derived work of [mk48.io](https://github.com/SoftbearStudios/mk48) — **AGPL-3.0-or-later**.

## Rendering (all shaders verbatim from upstream)

| Piece | Source | State |
|---|---|---|
| Terrain | `shaders/background.{vert,frag}` | verbatim, WebGL2, `#defines ARCTIC/ANIMATIONS/WAVES/SHADOWS` |
| Terrain shadow pass | `shaders/background_shadow.vert`, `shadow.frag` | **enabled** |
| Sprites | `shaders/sprite.{vert,frag}` + atlas & normal map | verbatim |
| Particles | `shaders/particle.{vert,frag}` | verbatim, `gl.POINTS` |
| sRGB present | `renderer/shaders/srgb.frag` | same formula |
| Terrain height | `server/src/noise.rs` + SuperSimplex | bit-exact JS port |

### Shadow map (fixed)
Root cause of the old diagonal artifact: the light-space AABB was built from the view
rectangle only. With a tilted light the scene depth range is much larger than
`Z_RANGE`, so most of the view was clipped by the ortho near/far planes and the
remaining sliver produced a hard shadow edge. `gl.js:_shadowMatrices()` now includes
the z half-extent when projecting onto the light axes and uses `far = 2·ez`, i.e. the
true AABB of the view box in light space (what `background.rs shadow_camera()` does
with its rotated AABB). No artifact, terrain self-shadowing works.

## UI — same overlays and placements as upstream `client/src/ui/game_ui.rs`

| Upstream | Here |
|---|---|
| `StatusOverlay` (BottomMiddle, max-width 45%) | `#status` — `LABEL  NN.Nkn  BBB° [CARD]  (XXXE, YYYN)  NN.N fps` + `#armaments` weapon buttons (atlas icons, ready/total, click to select) |
| `UpgradeOverlay` + `ShipMenu` (TopMiddle) | `#upgrade` — one level of upgrades per page with ◀ ▶ paging (`min_level = level+1`), progress meter `N% to level M` |
| `LeaderboardOverlay` (TopRight) | `#leaderboard`, own row highlighted |
| `ChatOverlay` (BottomLeft) | `#chat-container` with "Radio" title |
| world-space names + health bars (game.rs) | `#world-labels` projected per ship; health bar only when damaged |
| `SpawnOverlay` (splash) | `#menu` — logo, alias input, Play |

Unit/format helpers ported: `Angle::to_bearing`, `Angle::to_cardinal`, `to_knots`,
`fmt_position`, `level_to_score`/`score_to_level`, `group_armaments`.

## Deliberate deviations from upstream

1. **Free ship choice on the splash (by request).** Upstream's splash only spawns G5 and
   gates everything else behind score; `#spawn-ships` lists every boat (Lv 1–7) and the
   Play/Respawn button spawns the selected one. The in-game upgrade menu stays level-gated
   as upstream. Dying returns to the splash (button reads "Respawn").

2. **100 AI boats with random types/levels (by request).** Upstream spawns a handful;
   `spawnWorld()` now creates 100 bots picked at random from every boat type.

3. **Loot cap.** `MAX_LOOT = 400` collectibles: upstream has a handful of boats so no cap
   is needed, with 100 bots the sea would otherwise fill with thousands of crates.

4. **Map is mostly ocean (by request).** `js/noise.js` applies a sea-level rise to the
   ocean/tropic terrain: `h' = (h - 0.20) / (1 - 0.20)`, giving **~84% ocean / 16% land**
   inside the 2.4 km playable disc (upstream is ~50/50). The arctic ice sheet keeps its
   fixed altitudes. Everything downstream (rendering, collisions, minimap) follows
   automatically because it all reads the same height bytes. Tune with `SEA_LEVEL_RISE`
   in `js/noise.js`.

## Gameplay

Guidance physics (`apply_guidance`), `do_kinematics`, turret aiming, weapon launch
velocity, reload from `entities.json`, collectibles/obstacles, contact-lost splashes,
animation playback at 35 fps, anti-aircraft tracers, audio sprites.

### Player death
The ship is not removed instantly any more:
- a **wreck** keeps rendering for 1.8 s — it sinks (altitude `-6·t`), shrinks to 70 %
  and fades out (`alpha = 1 - t²`), with the hull tilted slightly;
- `explosion` + `splash` sprite animations scaled by the hull (`√damage × 14`), plus the
  `explosion_long` sound (both from upstream's contact-lost path);
- a red banner shows the reason: `You were destroyed` / `Sunk by <name>` / `You ran aground`;
- the camera stays where the ship died (upstream keeps `saved_camera`), the HUD hides;
- the respawn screen (ship picker, button reads "Respawn") comes up 1.8 s later.

### Combat fidelity pass
- **Per-group reloads** (`armament.rs group_armaments`): every distinct weapon type has its own
  loaded count and timer, so firing the torpedo tubes does not reload the guns. Firing
  consumes one armament; the group refills one at a time at `reload / 10` seconds.
- **Turret azimuth limits** (`Turret::within_azimuth`): `azimuth_fl/fr` and `azimuth_bl/br`
  are forbidden windows; a turret may swing through them but cannot stop in one, and firing
  from a restricted angle is refused ("invalid turret azimuth"). Bots now aim their turrets
  too.
- **Damage model**: hits use `collision_multiplier(d², r², is_sub)` (0.6–1.0, subs 0.8–1.0),
  so dead-centre hits hurt more. Level-1 boats get upstream's 20 s spawn protection that
  ramps to 1.0 and is cleared the moment they fire.
- **Weapon altitude rules**: torpedoes only hit surface/submerged boats (never aircraft);
  shells, missiles and SAMs hit surface boats and aircraft but not submerged submarines.
- **Bots avoid land**: a look-ahead probe steers them aside instead of beaching themselves.

### Submarines, sensors, terrain damage and repair
- **Dive / Surface** (submarines only) and **Radar / Sonar** (*Active*) buttons sit at the end of
  the armament row, exactly like `StatusOverlay` in the original. Diving moves the hull to
  `Altitude::MIN` (`apply_altitude_target`, 5 m/s), the sprite is drawn at 45 % alpha with no
  drop shadow, submerged boats are only spotted by bots within 250 m unless they run active
  sensors, and launching aircraft/shells/SAMs underwater is blocked (`world_inbound.rs` rule).
- **Terrain mutation**: the world is procedural, so edits are kept as a sparse delta map
  (`TERRAIN_MODS` in `noise.js`) that both the renderer's height texture and the physics read.
  Ramming sand (altitude 0..1 m) carves one altitude step every 0.12 s; an arctic icebreaker
  chews through ice (-48). Channels stay in the map for the session.
- **Self-repair**: boats regenerate `3 / 2 / 1` health per second (length > 200 / > 100 / else)
  once they have been undamaged for 4 s, and picking up loot repairs 1.5 s worth
  (`world_physics_radius.rs` `Mutation::Repair`).

### Loot on death
`EntityType::loot()` ported: a sinking boat scatters loot proportional to its length
(`length × 0.25 × (0.9..1.0)`), table by kind — pirate → crate+coin, tanker →
scrap+barrel, Olympias → crate, everything else → scrap — plus coins for natural deaths
(`natural_death_coins(score) = score/4/10`, capped at 200). Loot only lands on water and
keeps its own lifespan (+up to 25 % jitter).
Pickup awards follow the server: barrel 1 (+1 for tankers), coin 10, crate 2, scrap 2.

### Weapons and ramming
- **Weapons aim at the cursor** (`world_inbound.rs apply_fire`): the guidande direction is
  the angle from the muzzle to the aim point; the projectile keeps the mount direction on
  launch (vertical launchers point straight at the aim) and turns toward the aim in flight,
  plus upstream's launch deviation (0.05 rocket, 0.01 shell, 0.03 otherwise). Launch
  velocity follows `armament_transform` (shells full speed, turret torpedoes 10 m/s,
  others minimal).
- **Homing**: weapons with `sensors.sonar.range > 0` re-target the nearest hostile boat.
- **Ramming** uses upstream's formula: `base = min(health_a, health_b) × contact time`,
  both hulls take `base × 0.6` (submarines × 1.5), so a solid ram is fatal in a couple of
  hits. Verified: a battleship ramming an unarmed tanker destroys it.

### Combat & AI
- **Sprite aliases**: upstream entity keys that don't match the atlas names
  (`movska`→`Moskva`, `8_8cmSKC35`→`88CmSkc35`, `wz08_39`→`Wz0839`) are mapped, so those
  hulls no longer fall back to the white "contact" marker.
- **Bots fight each other**: every bot re-acquires the nearest boat (other bots included)
  about once a second, aims with lead, backs off instead of ramming, and fires when the
  target is within `visual.range × 0.85` and the aim error is < 0.35 rad.
- **Homing torpedoes**: weapons whose data has `sensors.sonar.range > 0` (Set-65, Mark 48)
  steer toward the nearest hostile boat, as upstream torpedoes do.
- **Ship-ship collision**: hull-radius separation plus ram damage scaled by relative speed.
- The world keeps simulating while the player is dead (upstream's server keeps running).

### Controls (ported from game.rs)
- **hold left button (or right button)**: move — the hull turns toward the cursor and the
  target speed is `map_ranges(cursor_distance, 0.55·length..length, 0..max_speed, clamp)`
- **release**: the hull keeps its current speed (cruise) instead of coasting to a stop
  (deliberate deviation from upstream, where releasing the controls decelerates to zero)
- **quick left click**: fire (`is_down_not_click` < 220 ms and < 14 px of drag)
- **WASD**: joystick — `direction += 0.5·x` rad, `velocity += 0.25·max_speed·y`
  (W/↑ speeds up, S/↓ brakes and reverses)
- **Space / E held**: keep firing (reload gates the rate)
- camera centre is the player position (no positional lag), only the zoom lerps at 6/s

### Fixed in this pass
- **Crash loop / "weapons don't work"**: the player's `reloadTimer` was only decremented
  for non-player entities, so after the first shot firing was blocked forever. It is now
  decremented for the player too.
- **Carriers could not fire**: armament filtering dropped `hidden` armaments, but upstream
  only hides them from *rendering* (hangar aircraft, internal tubes). Removed the filter,
  and launched aircraft now get a valid heading/air-speed instead of `undefined`.
- **Ships clipped through each other**: added boat/obstacle separation
  (`resolveEntityCollisions`, hull-radius circles) with ram damage proportional to relative
  speed; land is immovable, so grounded boats get pushed instead.
- **`TypeError: The provided float value is non-finite`** from `AudioSprite.play` called by
  `simulateAntiAircraft`: a NaN velocity could leak into a volume. `play()` now rejects
  non-finite gains, `doKinematics()` refuses to apply non-finite positions (and warns
  once per entity), and the AA loop skips entities with non-finite state.

### Running aground (world_physics.rs)
Ported from the upstream terrain-contact block:
- movement is **not** blocked by land — `do_kinematics` moves first, then the contact is
  resolved, so you really drive onto the shore;
- contact test samples the hull (bow/mid/stern ± half-width) against
  `terrainAltitude()` (ALTITUDE_LUT lookup, in metres);
- on contact the boat is pushed away from the contact point and its velocity magnitude is
  clamped to 5 m/s (`dot * -150` impulse), matching upstream;
- damage accrues at `maxHp / 4 s` (`kill_in(delta, 4 s)`) — you sink ~4 s after running
  aground, and the `damage` sound plays;
- `hovercraft`, arctic `icebreaker` and ocean `dredger` are immune;
- non-boats (weapons/aircraft) are destroyed instantly on terrain;
- **soft grounding** (water shallower than the draft): max speed scaled by
  `map_ranges(below_keel, -5..0 m -> 0.6..1.0)`.

Not ported from that block: terrain damage (`TerrainMutation`, ships permanently breaking
sand/ice) and the `repair`/self-heal cycle.

### Leaderboard
Bots carry a real score (they start at `level_to_score(level)` and gain
`level × 100` per kill), so the leaderboard moves as the AI fights — it is no longer
fabricated from the entity id.

### Spawn placement
Spawning only checked a single point against the terrain, so a 240 m battleship could
spawn with its hull across an island. `findSpawnPosition` now takes the hull size and tests
nine points of the rotated hull box (plus an 8 m margin) via `hullFits`, with an outward
spiral fallback. `spawnWorld` also runs `fixSpawnOverlaps()` as a safety net, and the player
is re-placed if its spawn does not fit. Verified: 0 of 101 boats/obstacles overlap land at
spawn (measured over several runs).

### Incoming-weapon markers
Hostile weapons inside `1.25 × visual range` get a pulsing red triangle above them
(`drawMarkers` in `gl.js`, a screen-constant-size overlay drawn right after the wake
trails). Torpedoes are only a few pixels wide at normal zoom, so the marker is what makes
them readable. Your own weapons and mines are not marked.

### Hit detection and loot
- **Weapons now detonate on the hull.** The old test used a `max(length, width) / 2` circle, so
  a torpedo blew up ~120 m short of a battleship. It is now a swept segment vs the oriented
  hull box (slab test, margin = weapon beam / 2), which also stops fast shells from tunnelling
  through a hull between frames.
- **Loot from every kill**: ramming and point-blank kills used to drop nothing because the
  400-item cap silently returned early. The cap is 700 and now recycles the oldest pickups
  (silently, no collect sound) so a fresh kill always scatters loot.
- **Pickup effect**: a `splash` animation scaled to the crate, four spray particles, the
  `collect` sound and a floating `+N` score popup at the pickup position.

### Weapon detonations
Every weapon now detonates with a small effect when it hits a hull, when a mine is
triggered, or when it runs out of lifetime (`remove()` → `onContactLost()` →
`weaponExplosion()`):
- torpedoes, depth charges and mines → `splash` (+ a small `explosion` on a hull hit),
  shells/missiles/SAMs → `explosion` (+ splash in the water),
- size scales with `sqrt(damage) x 9 x weapon level` (clamped 5..26), so a Mark 48
  throws a bigger plume than a Type 53,
- a handful of spray/spark particles and the `splash` / `explosion_long` sound at
  distance-attenuated volume.

### Weapons, damage and death attribution
- **Weapon rendering** now uses each weapon's real altitude (`e.altitude`): torpedoes sit at
  -0.5 m, depth charges sink, missiles/SAMs climb, aircraft at 8 m; the body height comes from
  the weapon's beam (`width × 0.6`) instead of the boat deck formula, so torpedoes read as thin
  finned bodies rather than flat slivers.
- **Level-scaled damage** (deliberate deviation): `damage × (1 + 0.22 × (level − 1))`. Level-1
  torpedoes hit for their raw data value while a level-4 Mark 48 does ~1.65× and a level-7
  weapon ~2.3×. Upstream keeps the flat data values.
- **Death attribution**: hits record `lastHitBy = {owner, weapon}`, so the death banner and the
  respawn screen read `Sunk by <player> (<ship class>) (<weapon label>)`; ramming/grounding say
  so explicitly, and your own kills post `You sank <name> with <weapon>` in chat.

### Fidelity pass 2 — the remaining audit items
- **Wake trails** (`trail.rs`): every moving boat/shell leaves a gradient line with a 1 s
  lifetime and upstream's 0.05 → 0 alpha ramp, drawn by a dedicated GL program in world space.
- **Sprite shadows**: hulls are now rasterised into the same depth shadow map the terrain uses
  (`_renderShadowCasters`), so ships occlude the water/land, plus a soft contact shadow.
- **Anti-aircraft**: `simulate_anti_aircraft` is a straight port — `chance = (1 - d²/r²) ·
  anti_aircraft · dt` with `r = length`, shooting the aircraft down and spawning the
  explosion/splash animation. Verified: a Montana shot down a spawned Avenger.
- **Weapon altitude**: entities carry `altitude`/`altitudeTarget` (`apply_altitude_target`):
  aircraft climb to 8 m, torpedoes sit at -0.5 m, depth charges sink to -8 m, mines float,
  SAMs climb toward their target; hits require the altitudes to overlap (margin 1.0–1.5 m).
- **OBB collisions**: ship-ship contact uses an oriented-box separating-axis test and its
  penetration depth (instead of a single radius).
- **World border**: `WORLD_RADIUS = 12800 m`; outside it hulls lose `maxHp` per second and get
  pushed back toward the centre.
- **Bots**: automatic
  upgrades to the best hull their score affords, sonar decoys (`brosok`/`mk70`) dropped when a
  homing torpedo closes in, carrier aircraft that hunt and fire, and fan-shaped obstacle
  avoidance.
- **Minimap radar**: sensor range rings (visual solid, sonar/radar dashed), an active-sensor
  sweep, a player heading marker, contacts filtered by sensor range and heading ticks.

## Fake-implementation audit (fixed)

| finding | status |
|---|---|
| Sprite and particle shaders sampled `uShadowMatrix` / `uShadow` but `gl.js` never bound them (undefined sampler state) | **fixed**: both programs now bind the shadow map on texture unit 2 with the frame's light matrix |
| `audio.play('explosion')` — no such clip, so AA shoot-downs were silent | **fixed**: uses `explosion_short` |
| `AudioSprite.play_music()` (achievement > dodge > intense) existed but was never called | **fixed**: `updateMusic()` picks `dodge` when a hostile weapon is within 260 m, `intense` when an enemy is within 800 m, `achievement` on level-up |
| `team` field + same-team checks existed but nothing ever assigned a team | **removed** |
| `explode()` helper and the `?turnright` debug flag were dead code | kept for debugging, documented |
| 16 of 26 audio clips never used (`aa`, `sonar0-3`, `dive`, `surface`, `horn`, `alarm_*`, `jet`, `aircraft`, `ocean`) | still unused — those events are not simulated |
| "keel sampling" was claimed but only OBB-vs-OBB is implemented | corrected here |

### Touch controls (mobile)
Pointer-coarse devices get a floating joystick and a fire button; the joystick is a
*virtual mouse*: dragging moves the aim point around the ship, so speed mapping, turret
aiming and firing all keep using the desktop code path.

- drag on the left half: joystick appears at the touch point; the offset is mapped onto the
  throttle range (0.55..1.0 ship lengths) so half a drag is half speed, and the drag angle
  sets the heading (screen up = north)
- quick tap without dragging: fire; right half or the FIRE button: hold to fire
- +/- buttons for zoom; the HUD switches to a compact layout (smaller leaderboard, chat at
  the top left, minimap and buttons above the thumb zone, status line drops position/fps)

## Known simplifications (audit)
These still differ from mk48.io and are the honest gap list:

| area | upstream | here |
|---|---|---|
| audio | positioned/attenuated by distance and panning | distance attenuation only |
| UI | settings/help dialogs, team list, chat tabs, hints | splash + HUD only |
| netcode | server-authoritative multiplayer | single player vs. AI |
| ballistics | full 3D shell arcs and splash damage | straight lines with altitude overlap |
| bot pathfinding | full flow field | fan look-ahead steering |

## Not ported

- multiplayer server (`server/src/*`)
- team modes (removed: the code had a `team` field that was never assigned)
- settings/help dialogs, ad flows
- skins: this upstream tree ships no skin atlases

## Tests

`moon test` runs **343 tests** (262 in `common`, 81 in `sim`), all deterministic:

| suite | tests | coverage |
|---|---|---|
| `common/scalar_test.mbt` | 75 | angle/ticks/altitude/velocity conversions and wrapping |
| `common/math_test.mbt` | 51 | vectors, transforms, guidance, keel queries, range mapping |
| `common/entity_data_test.mbt` | 48 | data-table invariants, spawn/upgrade rules, turret azimuths |
| `common/terrain_api_test.mbt` | 34 | terrain sampling, mutations, chunk codec/sets, RLE, mods |
| `common/core_wbtest.mbt` | 39 | internal fixed-point representation |
| `common/terrain_wbtest.mbt` | 13 | chunk internals and regeneration |
| `common/hilbert_wbtest.mbt` | 2 | Hilbert ordering |
| `sim/world_test.mbt` | 39 | world/arena/player APIs, RNG, loot, borders, collisions |
| `sim/entity_wbtest.mbt` | 35 | health model, extensions, mutations, turret aiming |
| `sim/sim_wbtest.mbt` | 5 | end-to-end spawn/drive/fire/torpedo/determinism/bots |
| `sim/noise_test.mbt` | 2 | noise reference values |

Docs live in [docs/](docs/): architecture, porting notes, the web client and testing guide.

## Debug URL params

`?play=1` · `?ship=fletcher` · `?zoom=0.3` · `?x=`/`?y=` · `?score=4000` ·
`?autothrottle=1` · `?autofire=1` · `?spawnair=1`
