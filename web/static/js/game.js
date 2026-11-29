// mk48.mbt client — faithful port of the mk48.io client
// SPDX-License-Identifier: AGPL-3.0-or-later
// Shaders, textures, sprite atlas, terrain noise and entity data come verbatim
// from https://github.com/SoftbearStudios/mk48 (AGPL-3.0).

const TERRAIN_SCALE_M = 25.0;
const SPAWN_LIMIT = 2400.0;
const ZOOM_INPUT_DEFAULT = 0.6;
const ZOOM_SPEED = 1.2909944;
const ZOOM_MIN = 0.216;
const ZOOM_MAX = 1.0;
const VELOCITY_MAX_REVERSE_SCALE = -0.3333333432674408; // common/velocity.mbt
const PARTICLE_LIFESPAN = 1.25;                         // particle.rs Mk48Particle
const COIN_VALUE = 10;
const ANIMATION_FPS = 35.0;                             // animation.rs FRAMES_PER_SECOND
const KNOTS_SCALE = 1.9438444924406048;                 // m/s -> knots

// Angle is an i16 fraction of a turn in the original; reproduce bearing/cardinal.
function angleToRepr(rad) {
  return ((Math.round(rad / TAU * 65536) % 65536) + 65536) % 65536;
}
function toBearing(rad) {                 // Angle::to_bearing
  const u = ((angleToRepr(rad) - 16384) * -1 + 65536) % 65536;
  return Math.floor(u * 360 / 65536);
}
function toCardinal(rad) {                // Angle::to_cardinal
  const u = angleToRepr(rad);
  const idx = Math.floor(((u + 4095) % 65536) / 8192);
  return ['E', 'NE', 'N', 'NW', 'W', 'SW', 'S', 'SE'][idx];
}
// status_overlay.rs fmt_position()
function fmtPosition(x, y) {
  const c = (v, pos, neg) => Math.round(Math.abs(v)) + (v >= 0 ? pos : neg);
  return '(' + c(x, 'E', 'W') + ', ' + c(y, 'N', 'S') + ')';
}
// collision_multiplier(d2, r2, is_sub): centre hits hurt more (0.6..1.0, subs 0.8..1.0)
function collisionMultiplier(d2, r2, isSub) {
  const min = isSub ? 0.8 : 0.6;
  if (r2 <= 0) return 1.0;
  return clamp((r2 - d2) / r2 * (1.0 - min) + min, min, 1.0);
}

// armament.rs group_armaments(): distinct weapon types with ready/total counts
// Swept segment vs box (slab test) so fast shells cannot tunnel through a hull.
function segmentHitsBox(p0, p1, hl, hw, margin) {
  const minX = -hl - margin, maxX = hl + margin;
  const minY = -hw - margin, maxY = hw + margin;
  const dx = p1[0] - p0[0], dy = p1[1] - p0[1];
  let tmin = 0, tmax = 1;
  const axis = (p, d, mn, mx) => {
    if (Math.abs(d) < 1e-9) return p >= mn && p <= mx;
    let t1 = (mn - p) / d, t2 = (mx - p) / d;
    if (t1 > t2) { const t = t1; t1 = t2; t2 = t; }
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    return tmin <= tmax;
  };
  if (!axis(p0[0], dx, minX, maxX)) return false;
  if (!axis(p0[1], dy, minY, maxY)) return false;
  return tmin <= tmax;
}

// armament.rs group_armaments(): one entry for each reload.
function groupArmaments(data, reloadLeft) {
  const groups = new Map();
  (data.armaments || []).forEach((a, i) => {
    if (!a.type) return;
    const key = String(a.type).toLowerCase();
    const g = groups.get(key) || { type: key, total: 0, ready: 0 };
    g.total += 1;
    if (reloadLeft(i)) g.ready += 1;
    groups.set(key, g);
  });
  return Array.from(groups.values());
}

// Per-type reload state: every weapon group keeps its own loaded count and timer, so
// firing one group does not reload the others (upstream keeps reloads per armament group).
function initArmamentGroups(e) {
  const groups = {};
  for (const a of (e.data.armaments || [])) {
    if (!a.type) continue;
    const key = String(a.type).toLowerCase();
    if (!groups[key]) {
      const wd = e.entitiesData ? e.entitiesData[key] : null;
      groups[key] = { ready: 0, total: 0, timer: 0, reloadTime: ((wd && wd.reload) || 4) / 10 };
    }
    groups[key].total += 1;
    groups[key].ready += 1;
  }
  e.groups = groups;
}
// Turret::within_azimuth(): true when the angle is outside both forbidden windows.
// azimuth_fl/fr block a front window, azimuth_bl/br block a rear window (radians).
function withinAzimuth(turret, curr) {
  const angle = turret.angle || 0;
  const fl = turret.azimuthFL || 0, fr = turret.azimuthFR || 0;
  const bl = turret.azimuthBL || 0, br = turret.azimuthBR || 0;
  const azF = wrapAngle(curr - angle);
  if (-fr < azF && azF < fl) return false;
  const azB = wrapAngle(Math.PI + curr - angle);
  if (-bl < azB && azB < br) return false;
  return true;
}

const STICK_RADIUS = 70;   // px of drag that corresponds to full speed

// Screen drag -> world offset of the virtual cursor around the ship.
// Full deflection puts the cursor at one ship length, which is full throttle.
function stickAimFor(p, dx, dy, radius, lastDir) {
  const len = Math.max(12, p.data.length || 30);
  const d = Math.hypot(dx, dy);
  const mag = Math.min(1, d / radius);
  // dead centre keeps the last heading so the ship does not snap around
  const ang = d > 3 ? Math.atan2(-dy, dx) : (lastDir === undefined ? p.direction : lastDir);
  // cursor distance maps 0.55*len .. len, which is the throttle range of the original
  const dist = 0.55 * len + mag * 0.45 * len;
  return { aim: [Math.cos(ang) * dist, Math.sin(ang) * dist], dir: ang };
}

let MAX_BOAT_LEVEL = 15;   // replaced with the data's maximum once entities load
// Terrain::max_world_radius() = SIZE/2 * SCALE = 512 * 25 m of world radius
const WORLD_RADIUS = 12800;

const MAX_BOAT_LEVEL_UNUSED = 0;

// common/util.mbt level_to_score / score_to_level
function levelToScore(level) {
  return (level * level + (1 << Math.max(0, level - 3)) - 2) * 10;
}
function scoreToLevel(score) {
  for (let level = 2; level <= MAX_BOAT_LEVEL; level++) {
    if (score < levelToScore(level)) return level - 1;
  }
  return MAX_BOAT_LEVEL;
}

const TAU = Math.PI * 2;
const wrapAngle = (a) => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
const clampMag = (v, m) => Math.max(-m, Math.min(m, v));
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const genRadius = (r) => {
  const a = Math.random() * TAU, m = Math.sqrt(Math.random()) * r;
  return [Math.cos(a) * m, Math.sin(a) * m];
};

// ---- background.rs hash_coord / hash (wyhash) ----
function hashU32(s) {
  s = Math.imul(s >>> 0, 0x78bd642f) >>> 0;
  const s2 = (s ^ 0xa0b428db) >>> 0;
  const r = BigInt(s) * BigInt(s2);
  const hi = Number((r >> 32n) & 0xffffffffn);
  const lo = Number(r & 0xffffffffn);
  return (hi ^ lo) >>> 0;
}
const hashCoord = (x, y) => hashU32(((x & 0xffff) | ((y & 0xffff) << 16)) >>> 0);

// sortable_sprite.rs deck_height()
function deckHeight(data) {
  if (data.mast) return data.mast * 0.25;
  let h = Math.min(data.width || 1, data.length || 1) * 0.33;
  if (data.kind === 'aircraft') h *= 0.66;
  else if (data.kind === 'obstacle' && data.subkind !== 'tree') h *= 0.66;
  return h;
}

function terrainByte(x, y) {
  const cx = Math.floor(x / TERRAIN_SCALE_M + 512);
  const cy = Math.floor(y / TERRAIN_SCALE_M + 512);
  if (cx < 0 || cx >= 1024 || cy < 0 || cy >= 1024) return 0;
  return terrainHeightByte(cx, cy);
}
const isLand = (x, y) => terrainByte(x, y) >= 128;

// common/terrain.mbt ALTITUDE_LUT + lookup_altitude(): terrain byte -> metres
const ALTITUDE_LUT = [-128, -115, -100, -50, -20, -5, -2, -1, 0, 1, 2, 5, 20, 50, 100, 115, 127];
function terrainAltitude(x, y) {
  const data = Math.min(255, terrainByte(x, y) + 6);
  const idx = data >> 4;
  const low = ALTITUDE_LUT[idx];
  const high = ALTITUDE_LUT[Math.min(16, idx + 1)];
  return low + (high - low) * (data & 0xf) / 16;
}

// background.rs generate_vegetation()
function generateVegetation(cx, cy, dw, dh, spriteIndex, entitiesData) {
  const step = 4, stepLog2 = 2;
  const startX = (cx - Math.trunc(dw / 2)) & ~(step - 1);
  const startY = (cy - Math.trunc(dh / 2)) & ~(step - 1);
  const endX = cx + Math.trunc((dw + 1) / 2);
  const endY = Math.min(cy + Math.trunc((dh + 1) / 2), 562); // terrain::ARCTIC
  const acacia = spriteIndex['acacia'];
  if (!acacia) return [];
  const ad = (entitiesData && entitiesData.acacia) || { length: 20, width: 20 };
  const out = [];
  for (let j = startY; j < endY; j += step) {
    for (let i = startX; i < endX; i += step) {
      const h = hashCoord(i, j);
      const x = i + (h % step), y = j + ((h >>> stepLog2) % step);
      const v = (x < 0 || x >= 1024 || y < 0 || y >= 1024) ? 0 : terrainHeightByte(x, y);
      if (v <= 160) continue;
      const bx = (h & 0xff) - 127.5, by = ((h >>> 8) & 0xff) - 127.5;
      const da = (h >>> 16) & 0xff;
      out.push({
        sprite: 'Acacia', uvs: acacia.uvs, aspect: acacia.aspect,
        center: [(x - 512) * TERRAIN_SCALE_M + bx * (TERRAIN_SCALE_M * 0.5 / 255),
                 (y - 512) * TERRAIN_SCALE_M + by * (TERRAIN_SCALE_M * 0.5 / 255)],
        dimensions: [ad.length || 20, ad.width || 20],
        angle: (da << 8) / 32768 * Math.PI, alpha: 1,
        altitude: 6, height: 6, sortKey: 6,
      });
    }
  }
  return out;
}

class Game {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.minimap = document.getElementById('minimap');
    this.minimapCtx = this.minimap.getContext('2d');
    this.renderer = null;
    this.entities = new Map();
    this.particles = [];
    this.effects = [];
    this.nextId = 1;
    this.state = 'menu';
    this.time = 0;
    this.zoomInput = ZOOM_INPUT_DEFAULT;
    this.camera = [0, 0];
    this.interpolatedZoom = 300;
    this.input = { up: false, down: false, left: false, right: false, space: false, mouse: null };
    this.holding = false;
    this.dragDistance = 0;
    this.mouseDownAt = 0;
    this.entitiesData = null;
    this.sheet = null;
    this.player = null;
    this.score = 0;
    this.chatFocused = false;
    this.fps = 0;
    this.animations = [];   // animation.rs Animation list
    this.wrecks = [];       // sinking player hull (death animation)
    this.trails = [];       // trail.rs wakes keyed by entity id
    this.audio = null;
    this.enabledMusic = true;
    this.shipMenuTypes = [];
    this.selectedShip = 'g5';
    this.selectedArmament = null;   // armament.rs find_best_armament / UiEvent::Armament
    this.selectedSpawnShip = 'g5';  // splash ship picker (any level)
    this.debugLabels = location.search.indexOf('debuglabels') >= 0;
    this.debugStats = { fired: 0, hits: 0, botFire: 0, kills: 0 };
    const aimDx = parseFloat(new URLSearchParams(location.search).get('aimdx') || 'NaN');
    const aimDy = parseFloat(new URLSearchParams(location.search).get('aimdy') || 'NaN');
    if (!isNaN(aimDx) && !isNaN(aimDy)) this.debugAim = [aimDx, aimDy];
    this._logKills = location.search.indexOf('stats') >= 0;
    if (location.search.indexOf('stats') >= 0) {
      setInterval(() => {
        const boats = Array.from(this.entities.values()).filter(e => e.kind === 'boat');
        const weapons = Array.from(this.entities.values()).filter(e => e.kind === 'weapon');
        console.log('STATS state=' + this.state + ' boats=' + boats.length + ' weapons=' + weapons.length +
          ' fired=' + this.debugStats.fired + ' botFire=' + this.debugStats.botFire +
          ' hits=' + this.debugStats.hits + ' kills=' + this.debugStats.kills);
      }, 2500);
    }
    this.labelEls = new Map();      // entity id -> DOM node for world labels
  }

  // Splash loading bar: counts every network request issued while starting up.
  setLoading() {
    this.paintLoading();
  }

  // Progress is 20% for the ten json/shader requests and 80% for the three textures,
  // whose download is measured in bytes so the bar keeps moving during the atlas load.
  paintLoading() {
    const st = this._loading;
    if (!st || st.finished) return;
    // the ten small requests are the first 20%, the three textures the remaining 80%
    const jsonFrac = Math.min(1, st.done / Math.max(1, st.total));
    let imgFrac = 0;
    if (st.imgStarted) {
      for (const img of st.images.values()) {
        imgFrac += Math.min(1, img.received / Math.max(1, img.total));
      }
      imgFrac = imgFrac / 3;
    }
    st.pct = Math.min(99, Math.round((jsonFrac * 0.2 + imgFrac * 0.8) * 100));
    st.fill.style.width = st.pct + '%';
    st.label.textContent = 'loading ' + st.pct + '%';
  }

  finishLoading() {
    if (!this._loading) return;
    this._loading.finished = true;
    this._loading.pct = 100;
    this._loading.fill.style.width = '100%';
    this._loading.label.textContent = 'ready';
    this._loading.el.classList.add('done');
    setTimeout(() => {
      if (this._loading) this._loading.el.classList.add('hidden');
    }, 400);
  }

  // Wrap fetch so the bar moves with real request completions.
  trackLoading() {
    const total = 10;              // entities.json + sprites json + 8 shaders
    this._loading = {
      el: document.getElementById('loading'),
      fill: document.getElementById('loading-fill'),
      label: document.getElementById('loading-label'),
      done: 0,
      total,
      pct: 0,
      images: new Map(),      // src -> { received, total }
      imgStarted: false,
    };
    if (!this._loading.el) { this._loading = null; return; }
    this.setLoading();
    const origFetch = window.fetch.bind(window);
    window.fetch = (url, opts) => {
      const s = String(url);
      if (s.endsWith('.png')) return origFetch(url, opts);   // textures report bytes instead
      return origFetch(url, opts).then(res => {
        if (this._loading && !this._loading.finished) {
          this._loading.done += 1;
          this.setLoading();
        }
        return res;
      }, err => {
        if (this._loading && !this._loading.finished) {
          this._loading.done += 1;
          this.setLoading();
        }
        throw err;
      });
    };
    // Images are loaded through Image(), not fetch: count those too.
    this._loadingImages = 0;
  }

  async init() {
    this.trackLoading();
    const [ents, sheet] = await Promise.all([
      fetch('data/entities.json').then(r => r.json()),
      fetch('data/sprites_webgl.json').then(r => r.json()),
    ]);
    this.entitiesData = ents;
    this.sheet = sheet;
    // the data only goes up to level 7; use it so the upgrade bar can say "max level"
    MAX_BOAT_LEVEL = Math.max(1, ...Object.values(ents)
      .filter(d => d.kind === 'boat')
      .map(d => d.level || 1));
    this.spriteIndex = {};
    for (const key of Object.keys(sheet.sprites)) {
      this.spriteIndex[key.toLowerCase()] = { name: key, ...sheet.sprites[key] };
    }
    // Upstream data has keys that don't literally match the sprite atlas names
    // ("movska" vs "Moskva", "8_8cmSKC35" vs "88CmSkc35", "wz08_39" vs "Wz0839").
    // Without these aliases those entities fell back to the white "contact" marker.
    const SPRITE_ALIASES = {
      movska: 'moskva',
      '8_8cmskc35': '88cmskc35',
      wz08_39: 'wz0839',
    };
    for (const [from, to] of Object.entries(SPRITE_ALIASES)) {
      if (this.spriteIndex[to] && !this.spriteIndex[from]) this.spriteIndex[from] = this.spriteIndex[to];
    }
    // The atlas stores shells as a few pixels; remember the biggest sprite per sub-kind
    // so the armament buttons can show a recognisable model instead of a sliver.
    this.bestSpriteBySubkind = {};
    for (const [key, d] of Object.entries(ents)) {
      if (d.kind !== 'weapon' && d.kind !== 'aircraft' && d.kind !== 'decoy') continue;
      const info = this.spriteIndex[String(key).toLowerCase()];
      if (!info) continue;
      const u = info.uvs;
      const w = (Math.max(u[0][0], u[2][0]) - Math.min(u[0][0], u[2][0])) * 4096;
      const h = (Math.max(u[0][1], u[2][1]) - Math.min(u[0][1], u[2][1])) * 2048;
      const area = w * h;
      const sk = d.subkind || 'weapon';
      if (!this.bestSpriteBySubkind[sk] || area > this.bestSpriteBySubkind[sk].area) {
        this.bestSpriteBySubkind[sk] = { info, area, w, h };
      }
    }
    this.renderer = new Mk48Renderer(this.canvas);
    await this.renderer.loadShaders();
    if (this._loading) this._loading.imgStarted = true;
    await this.renderer.loadImages((src, received, total) => {
      if (!this._loading) return;
      this._loading.images.set(src, { received, total });
      this.paintLoading();
    });

    this.buildShipMenu();
    this.buildSpawnShips();
    this.finishLoading();

    // audio loads in the background; it must not block the first frame
    // (decodeAudioData can stay pending until the AudioContext is resumed).
    new AudioSprite().load()
      .then(a => { this.audio = a; })
      .catch(e => console.warn('audio unavailable', e));
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.setupInput();
    this.setupTouch();
    document.getElementById('play-btn').onclick = () => this.start();
    if (location.search.indexOf('play') >= 0) {
      document.getElementById('name-input').value = 'Player';
      const dbgScore = new URLSearchParams(location.search).get('score');
      this.start();
      if (dbgScore) this.score = parseInt(dbgScore, 10) || 0;
      // debug helpers for automated screenshots
      if (location.search.indexOf('autothrottle') >= 0) {
        this.input.up = true;
        if (location.search.indexOf('turnright') >= 0) this.input.right = true;
      }
      if (location.search.indexOf('spawnair') >= 0) {
        const a = this.makeEntity('kingfisher', 'Air0');
        a.pos = [this.player.pos[0] + 60, this.player.pos[1] + 40];
        a.direction = -Math.PI / 2;
        a.velSpeed = (a.data.speed || 40) * 0.7;
        a.botTarget = a.direction;
        a.botTimer = 5;
        a.lifespan = 60;
        this.entities.set(a.id, a);
      }
      const spawnType = new URLSearchParams(location.search).get('spawn');
      if (spawnType && this.entitiesData[spawnType]) {
        const e = this.makeEntity(spawnType, 'Test');
        e.pos = [this.player.pos[0] + 120, this.player.pos[1] + 60];
        e.direction = 0;
        e.lifespan = 3600;
        e.botTimer = 99;
        this.entities.set(e.id, e);
      }
      const killAt = parseInt(new URLSearchParams(location.search).get('kill') || '0', 10);
      if (killAt > 0) {
        setTimeout(() => {
          if (this.player && this.state === 'playing') this.kill(this.player, null);
        }, killAt);
      }
      const dbgDamage = parseFloat(new URLSearchParams(location.search).get('damage') || '0');
      if (dbgDamage > 0 && this.player) {
        this.player.hp = Math.max(0.1, this.player.hp - dbgDamage);
        this.player.lastDamage = this.time;
      }
      if (location.search.indexOf('autofire') >= 0) {
        // hold fire (works both interactively and in the offline simulation)
        this.input.space = true;
      }
      const stickParam = new URLSearchParams(location.search).get('stick');
      if (stickParam) {
        const [sx, sy] = stickParam.split(',').map(Number);
        if (Number.isFinite(sx) && Number.isFinite(sy)) this.debugStick = [sx, sy];
      }
      if (location.search.indexOf('submerge') >= 0 && this.player) this.player.submerge = true;
      const throttleFor = parseFloat(new URLSearchParams(location.search).get('throttleFor') || '0');
      const simSecs = parseFloat(new URLSearchParams(location.search).get('simulate') || '0');
      if (simSecs > 0) {
        const step = 1 / 60;
        const t0 = performance.now();
        for (let i = 0; i < simSecs / step; i++) {
          if (throttleFor > 0) this.input.up = (i * step) < throttleFor;
          this.update(step);
        }
        const weapons = Array.from(this.entities.values()).filter(e => e.kind === 'weapon').length;
        const loot = Array.from(this.entities.values()).filter(e => e.kind === 'collectible').length;
        const air = Array.from(this.entities.values()).filter(e => e.kind === 'aircraft').length;
        let onLand = 0;
        for (const e of this.entities.values()) {
          if (e.kind !== 'boat' && e.kind !== 'obstacle') continue;
          const hl = (e.data.length || 10) * 0.5, hw = (e.data.width || 5) * 0.5;
          const c = Math.cos(e.direction), s = Math.sin(e.direction);
          for (const [fx, fy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [0, 0]]) {
            const px = e.pos[0] + c * fx * hl - s * fy * hw;
            const py = e.pos[1] + s * fx * hl + c * fy * hw;
            if (isLand(px, py)) { onLand++; break; }
          }
        }
        const boats = Array.from(this.entities.values()).filter(e => e.kind === 'boat').length;
        console.log('SIMDONE secs=' + simSecs + ' boats=' + boats + ' weapons=' + weapons +
          ' fired=' + this.debugStats.fired + ' botFire=' + this.debugStats.botFire +
          ' hits=' + this.debugStats.hits + ' kills=' + this.debugStats.kills +
          ' carved=' + (typeof TERRAIN_MODS !== 'undefined' ? TERRAIN_MODS.size : -1) +
          ' groups=' + (this.player && this.player.groups
            ? Object.entries(this.player.groups).map(([k, g]) => k + ':' + g.ready + '/' + g.total).join(',')
            : 'none') +
          ' alt=' + (this.player ? this.player.altitude.toFixed(1) : 'n/a') +
          ' hp=' + (this.player ? this.player.hp.toFixed(2) : 'n/a') +
          ' vel=' + (this.player ? this.player.velSpeed.toFixed(2) : 'n/a') +
          ' dir=' + (this.player ? (this.player.direction * 180 / Math.PI).toFixed(0) : 'n/a') +
          ' anims=' + this.animations.length + ' onLand=' + onLand +
          ' spawnFallbacks=' + (this._spawnFallbacks || 0) + '/' + (this._spawnCalls || 0) +
          ' lastDeath=' + (this.lastDeathMsg || 'none') +
          ' domReason=' + JSON.stringify((document.getElementById('death-reason') || {}).textContent || '') +
          ' loot=' + loot + ' air=' + air + ' score=' + this.score + ' ms=' + Math.round(performance.now() - t0) +
          ' test=' + (Array.from(this.entities.values()).find(e => e.name === 'Test')
            ? (() => { const e = Array.from(this.entities.values()).find(x => x.name === 'Test');
                       return e.hp.toFixed(2) + '/' + e.maxHp.toFixed(2); })()
            : 'destroyed') +
          ' playerHp=' + (this.player ? this.player.hp.toFixed(2) : 'dead'));
      }
    }
    requestAnimationFrame(() => this.loop(performance.now()));
  }

  resize() {
    const dpr = window.devicePixelRatio || 1;
    this.renderer.resize(Math.floor(window.innerWidth * dpr), Math.floor(window.innerHeight * dpr));
  }

  setupInput() {
    const chatInput = document.getElementById('chat-input');
    chatInput.addEventListener('focus', () => { this.chatFocused = true; });
    chatInput.addEventListener('blur', () => { this.chatFocused = false; });
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        if (chatInput.value.trim() && this.player) this.addChat(this.player.name, chatInput.value);
        chatInput.value = '';
        chatInput.blur();
      }
      e.stopPropagation();
    });

    window.addEventListener('keydown', (e) => {
      if (this.chatFocused) return;
      const k = e.key.toLowerCase();
      if (k === 'w' || k === 'arrowup') this.input.up = true;
      if (k === 's' || k === 'arrowdown') this.input.down = true;
      if (k === 'a' || k === 'arrowleft') this.input.left = true;
      if (k === 'd' || k === 'arrowright') this.input.right = true;
      if (k === '=' || k === '+') this.zoomBy(ZOOM_SPEED);
      if (k === '-' || k === '_') this.zoomBy(1 / ZOOM_SPEED);
      if (k === 'enter' && this.state === 'playing') chatInput.focus();
      if (k === ' ') { e.preventDefault(); this.input.space = true; }
      if (k >= '1' && k <= '9') {
        const idx = parseInt(k, 10) - 1;
        if (this.shipMenuTypes[idx]) this.selectShip(this.shipMenuTypes[idx]);
      }
    });
    window.addEventListener('keyup', (e) => {
      const k = e.key.toLowerCase();
      if (k === 'w' || k === 'arrowup') this.input.up = false;
      if (k === 's' || k === 'arrowdown') this.input.down = false;
      if (k === 'a' || k === 'arrowleft') this.input.left = false;
      if (k === 'd' || k === 'arrowright') this.input.right = false;
      if (k === ' ') this.input.space = false;
    });
    this.canvas.addEventListener('mousemove', (e) => {
      const dpr = window.devicePixelRatio || 1;
      const mx = e.clientX * dpr, my = e.clientY * dpr;
      if (this.input.mouse) {
        this.dragDistance = (this.dragDistance || 0) +
          Math.hypot(mx - this.input.mouse[0], my - this.input.mouse[1]);
      }
      this.input.mouse = [mx, my];
    });
    // game.rs is_holding_control(): right button, or left button held (not a click),
    // moves the ship; a quick left click fires.
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    this.canvas.addEventListener('mousedown', (e) => {
      if (this.state !== 'playing') return;
      if (e.button === 0) {
        this.mouseDownAt = performance.now();
        this.dragDistance = 0;
        this.holding = true;
      } else if (e.button === 2) {
        this.holding = true;
        this.mouseDownAt = -1e9;   // right button never counts as a click
      }
    });
    const endHold = (e) => {
      if (!this.holding) return;
      this.holding = false;
      if (e.button === 0 && this.mouseDownAt > 0 &&
          performance.now() - this.mouseDownAt < 220 && (this.dragDistance || 0) < 14) {
        this.fire();               // click = fire
      }
      this.mouseDownAt = 0;
    };
    window.addEventListener('mouseup', endHold);
    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.zoomBy(e.deltaY > 0 ? 1 / ZOOM_SPEED : ZOOM_SPEED);
    }, { passive: false });
  }

  // camera.rs Mk48Camera::zoom
  zoomBy(factor) {
    this.zoomInput = clamp(this.zoomInput * factor, ZOOM_MIN, ZOOM_MAX);
  }

  // Touch controls: a floating joystick on the left half simulates "hold LMB with the
  // cursor N pixels from the ship"; a tap fires; the right half and the FIRE button
  // hold fire. Everything funnels through the same input state as the mouse.
  setupTouch() {
    const isCoarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    const forced = location.search.indexOf('touch') >= 0;
    this.isTouch = isCoarse || ('ontouchstart' in window) || forced;
    if (!this.isTouch) return;
    document.body.classList.add('touch');

    const joy = document.getElementById('joystick');
    const knob = document.getElementById('joystick-knob');
    const fireBtn = document.getElementById('fire-btn');
    const RADIUS = 70;            // px, full deflection
    let stickId = null, origin = [0, 0], startedAt = 0, fireId = null;

    const uiTarget = (el) => el && (el.tagName === 'INPUT' || el.tagName === 'BUTTON' ||
      (el.closest && el.closest('#menu, #chat-container, #armaments, #ship-menu, #upgrade, #zoom-buttons, #fire-btn, .ship-option')));

    const setAim = (dx, dy) => {
      const p = this.player;
      if (!p) return;
      const r = stickAimFor(p, dx, dy, RADIUS, this.stickDir);
      this.stickAim = r.aim;
      this.stickDir = r.dir;
      this.holding = true;
    };

    const startStick = (t) => {
      stickId = t.identifier;
      origin = [t.clientX, t.clientY];
      startedAt = performance.now();
      this.dragDistance = 0;
      joy.style.left = t.clientX + 'px';
      joy.style.top = t.clientY + 'px';
      joy.classList.add('active');
      knob.style.transform = 'translate(0px, 0px)';
      this.stickAim = [0, 0];
      this.holding = true;
    };

    const moveStick = (t) => {
      let dx = t.clientX - origin[0], dy = t.clientY - origin[1];
      const d = Math.hypot(dx, dy);
      if (d > RADIUS) { dx = dx / d * RADIUS; dy = dy / d * RADIUS; }
      this.dragDistance = Math.max(this.dragDistance || 0, d);
      knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      setAim(dx, dy);
    };

    const endStick = () => {
      joy.classList.remove('active');
      this.stickAim = null;
      this.holding = false;
      // a quick tap without dragging fires, like a mouse click
      if (performance.now() - startedAt < 220 && (this.dragDistance || 0) < 14) this.fire();
      stickId = null;
    };

    window.addEventListener('touchstart', (e) => {
      for (const t of e.changedTouches) {
        if (uiTarget(t.target)) continue;
        if (this.state !== 'playing') continue;
        if (t.clientX > window.innerWidth * 0.5 && fireId === null) {
          fireId = t.identifier;
          fireBtn.classList.add('held');
          this.fireHeld = true;
          this.fire();
        } else if (stickId === null) {
          startStick(t);
        }
      }
      if (stickId !== null || fireId !== null) e.preventDefault();
    }, { passive: false });

    window.addEventListener('touchmove', (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === stickId) { moveStick(t); e.preventDefault(); }
      }
    }, { passive: false });

    const onEnd = (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === stickId) endStick();
        if (t.identifier === fireId) {
          fireId = null;
          this.fireHeld = false;
          fireBtn.classList.remove('held');
        }
      }
    };
    window.addEventListener('touchend', onEnd);
    window.addEventListener('touchcancel', onEnd);

    // hold-to-fire button
    fireBtn.addEventListener('touchstart', (e) => {
      e.preventDefault(); e.stopPropagation();
      this.fireHeld = true;
      fireBtn.classList.add('held');
      this.fire();
    }, { passive: false });
    const stopFire = (e) => {
      e.preventDefault(); e.stopPropagation();
      this.fireHeld = false;
      fireBtn.classList.remove('held');
    };
    fireBtn.addEventListener('touchend', stopFire);
    fireBtn.addEventListener('touchcancel', stopFire);

    // zoom buttons
    const zin = document.getElementById('zoom-in');
    const zout = document.getElementById('zoom-out');
    if (zin) zin.addEventListener('touchstart', (e) => { e.preventDefault(); this.zoomBy(ZOOM_SPEED); }, { passive: false });
    if (zout) zout.addEventListener('touchstart', (e) => { e.preventDefault(); this.zoomBy(1 / ZOOM_SPEED); }, { passive: false });

    // stop iOS from panning/zooming the page while playing
    document.addEventListener('touchmove', (e) => {
      if (this.state === 'playing' && !uiTarget(e.target)) e.preventDefault();
    }, { passive: false });
  }

  // common/entity_type.mbt can_spawn_as()/can_upgrade_to(), filtered to boats.
  // upgrade_overlay.rs ShipMenu: when alive it lists upgrades (strictly higher level);
  // when spawning/respawning it lists every unlocked boat.
  buildShipMenu() {
    const score = this.score;
    const alive = !!(this.player && this.state === 'playing');
    const curLevel = alive ? (this.player.data.level || 1) : 1;
    const all = Object.keys(this.entitiesData)
      .filter(k => {
        const d = this.entitiesData[k];
        const lvl = d.level || 1;
        return d.kind === 'boat' && !d.npc && levelToScore(lvl) <= score &&
               (!alive || lvl > curLevel);
      })
      .sort((a, b) => (this.entitiesData[a].level || 1) - (this.entitiesData[b].level || 1));

    const levels = Array.from(new Set(all.map(k => this.entitiesData[k].level || 1))).sort((a, b) => a - b);
    if (!levels.length) {
      // nothing left to upgrade to: either max level or not enough score yet
      this.shipMenuTypes = [];
      this.menuLevels = null;
      this.renderShipMenuBar([], alive && curLevel >= MAX_BOAT_LEVEL);
      return;
    }
    const minLevel = levels[0], maxLevel = levels[levels.length - 1];
    if (this.menuLevel === undefined) this.menuLevel = minLevel;
    this.menuLevel = clamp(this.menuLevel, minLevel, maxLevel);
    this.shipMenuTypes = all.filter(k => (this.entitiesData[k].level || 1) === this.menuLevel);
    this.menuLevels = { min: minLevel, max: maxLevel };
    this.renderShipMenuBar(this.shipMenuTypes);
  }

  renderShipMenuBar(types, atMaxLevel) {
    const bar = document.getElementById('ship-menu');
    if (!bar) return;
    const range = this.menuLevels || { min: 1, max: 1 };
    const paged = range.max > range.min;
    const cards = types.map((k, i) => {
      const d = this.entitiesData[k];
      const active = this.player && this.player.typeKey === k ? ' active' : '';
      const info = this.spriteIndex[k.toLowerCase()];
      let icon = '';
      if (info) {
        const u = info.uvs, atlasW = 4096, atlasH = 2048;
        const x0 = Math.min(u[0][0], u[2][0]) * atlasW, x1 = Math.max(u[0][0], u[2][0]) * atlasW;
        const y0 = Math.min(u[0][1], u[2][1]) * atlasH, y1 = Math.max(u[0][1], u[2][1]) * atlasH;
        const w = x1 - x0, h = y1 - y0;
        const scale = Math.min(64 / w, 20 / h);
        icon = '<div class="ship-icon" style="width:' + Math.round(w * scale) + 'px;height:' + Math.round(h * scale) +
          'px;background-image:url(data/sprites_webgl.png);' +
          'background-size:' + (atlasW * scale) + 'px ' + (atlasH * scale) + 'px;' +
          'background-position:' + (-x0 * scale) + 'px ' + (-y0 * scale) + 'px;background-repeat:no-repeat;"></div>';
      }
      return '<div class="ship-option' + active + '" data-type="' + k + '" title="' + (d.label || k) + '">' +
        icon + '<div class="ship-label">' + (d.label || k) + '</div>' +
        '<div class="ship-lvl">Lv ' + (d.level || 1) + (i < 9 && !paged ? '  [' + (i + 1) + ']' : '') + '</div></div>';
    }).join('');

    if (!types.length) {
      // keep the progress bar; explain only when there is nothing left to buy ever
      bar.innerHTML = atMaxLevel
        ? '<div class="ship-row"><div class="ship-empty">max level</div></div>'
        : '';
      return;
    }
    let html = '';
    if (paged) {
      html += '<div class="ship-arrow" data-dir="-1">◀</div>';
    }
    html += '<div class="ship-row">' + cards + '</div>';
    if (paged) {
      html += '<div class="ship-arrow" data-dir="1">▶</div>';
      html += '<div class="ship-page">level ' + this.menuLevel + ' / ' + range.max + '</div>';
    }
    bar.innerHTML = html;

    bar.querySelectorAll('.ship-option').forEach(el => {
      el.onclick = () => this.selectShip(el.dataset.type);
    });
    bar.querySelectorAll('.ship-arrow').forEach(el => {
      el.onclick = () => {
        const dir = parseInt(el.dataset.dir, 10);
        this.menuLevel = clamp(this.menuLevel + dir, range.min, range.max);
        this.buildShipMenu();
      };
    });
  }

  // Respawn in place as another unlocked boat (the original's spawn/upgrade flow).
  selectShip(typeKey) {
    if (this.state !== 'playing' && this.state !== 'dead') return;
    if (!this.entitiesData[typeKey] || !this.player) return;
    const cur = this.player;
    const data = this.entitiesData[typeKey];
    if (levelToScore(data.level || 1) > this.score) return;
    const name = cur.name;
    this.entities.delete(cur.id);
    const e = this.makeEntity(typeKey, name);
    e.pos = cur.pos.slice();
    e.direction = cur.direction;
    e.velSpeed = cur.velSpeed * 0.5;
    e.isPlayer = true;
    this.player = e;
    this.entities.set(e.id, e);
    if (this.audio) this.audio.play('upgrade', 0.6);
    this.addAnimation('splash', e.pos, 0.2, 12);
    if (this.state === 'dead') this.state = 'playing';
    this.selectedArmament = null;
    this.buildShipMenu();
  }

  // Splash ship picker. Upstream always spawns G5 and gates the rest behind levels;
  // by request this lets you pick any boat.
  buildSpawnShips() {
    const host = document.getElementById('spawn-ships');
    if (!host || !this.entitiesData) return;
    const types = Object.keys(this.entitiesData)
      .filter(k => this.entitiesData[k].kind === 'boat')
      .sort((a, b) => (this.entitiesData[a].level || 1) - (this.entitiesData[b].level || 1) ||
                      String(this.entitiesData[a].label).localeCompare(this.entitiesData[b].label));
    const atlasW = 4096, atlasH = 2048;
    host.innerHTML = types.map(k => {
      const d = this.entitiesData[k];
      const info = this.spriteIndex[k.toLowerCase()];
      let ico = '';
      if (info) {
        const u = info.uvs;
        const x0 = Math.min(u[0][0], u[2][0]) * atlasW, x1 = Math.max(u[0][0], u[2][0]) * atlasW;
        const y0 = Math.min(u[0][1], u[2][1]) * atlasH, y1 = Math.max(u[0][1], u[2][1]) * atlasH;
        const w = x1 - x0, h = y1 - y0;
        const scale = Math.min(88 / w, 18 / h);
        // exact element size = sprite size, otherwise neighbouring atlas sprites bleed in
        ico = '<div class="ico" style="width:' + Math.round(w * scale) + 'px;height:' + Math.round(h * scale) +
          'px;background-image:url(data/sprites_webgl.png);' +
          'background-size:' + (atlasW * scale) + 'px ' + (atlasH * scale) + 'px;' +
          'background-position:' + (-x0 * scale) + 'px ' + (-y0 * scale) + 'px;"></div>';
      }
      const sel = k === this.selectedSpawnShip ? ' selected' : '';
      return '<div class="spawn-ship' + sel + '" data-type="' + k + '" title="' + (d.label || k) + '">' +
        ico + '<div class="lbl">' + (d.label || k) + '</div><div class="lv">Lv ' + (d.level || 1) + '</div></div>';
    }).join('');
    host.querySelectorAll('.spawn-ship').forEach(el => {
      el.onclick = () => {
        this.selectedSpawnShip = el.dataset.type;
        host.querySelectorAll('.spawn-ship').forEach(x => x.classList.remove('selected'));
        el.classList.add('selected');
      };
    });
  }

  start() {
    const name = (document.getElementById('name-input').value || 'Player').slice(0, 16);
    document.getElementById('menu').style.display = 'none';
    document.getElementById('world-labels').style.display = 'block';
    if (this.audio) this.audio.resume();
    document.body.classList.add('playing');
    this.state = 'playing';
    this.aircraft = null;
    this.ship = null;
    this.stickAim = null;
    this.holding = false;
    this.fireHeld = false;
    const reasonEl = document.getElementById('death-reason');
    if (reasonEl) reasonEl.textContent = '';
    if (!this.worldSpawned) {
      this.worldSpawned = true;
      this.spawnWorld();
    }
    this.spawnPlayer(name);
    this.addChat('Server', 'welcome to mk48.mbt');
  }

  initGroups(e) {
    const data = e.data;
    const groups = {};
    for (const a of (data.armaments || [])) {
      if (!a.type) continue;
      const key = String(a.type).toLowerCase();
      if (!groups[key]) {
        const wd = this.entitiesData[key];
        groups[key] = { ready: 0, total: 0, timer: 0, reloadTime: ((wd && wd.reload) || 4) / 10 };
      }
      groups[key].total += 1;
      groups[key].ready += 1;
    }
    e.groups = groups;
  }

  makeEntity(typeKey, name) {
    const data = this.entitiesData[typeKey];
    const info = this.spriteIndex[typeKey.toLowerCase()];
    const entity = {
      id: this.nextId++, typeKey, data,
      spriteName: info ? info.name : 'contact',
      aspect: info ? info.aspect : 1,
      uvs: info ? info.uvs : this.sheet.sprites.contact.uvs,
      name: name || '',
      pos: [0, 0], direction: 0,
      velSpeed: 0,                    // velocity magnitude along direction (m/s)
      hp: data.damage || 1, maxHp: data.damage || 1,
      height: data.kind === 'weapon' || data.kind === 'decoy'
        ? Math.max(0.2, (data.width || 1) * 0.6)
        : deckHeight(data),
      altitude: 0, altitudeTarget: 0,
      isPlayer: false, owner: null, kind: data.kind,
      score: levelToScore(data.level || 1),
      // entity_extension.rs: level-1 boats are protected for the first 20 s (ramps to 1)
      protectionStart: 0, protectionDuration: (data.level || 1) === 1 ? 20 : 0,
      groups: null,
      lifespan: data.lifespan || 0,
      reloadTimer: 0,
      turretAngles: (data.turrets || []).map(t => t.angle || 0),
    };
    this.initGroups(entity);
    return entity;
  }

  spawnWorld() {
    // floating collectibles + obstacles, as the server does in world_spawn
    for (let i = 0; i < 40; i++) {
      const e = this.makeEntity('crate', '');
      e.pos = this.findSpawnPosition(SPAWN_LIMIT, 12, 12);
      e.lifespan = 60;
      this.entities.set(e.id, e);
    }
    for (let i = 0; i < 6; i++) {
      const e = this.makeEntity('oilPlatform', '');
      e.pos = this.findSpawnPosition(SPAWN_LIMIT, 100, 100);
      e.lifespan = 0;
      this.entities.set(e.id, e);
    }
    if (location.search.indexOf('nobots') < 0) {
      for (let i = 0; i < 100; i++) this.spawnBot(i);
      for (let i = 0; i < 3; i++) this.spawnAircraft(i);
    }
    this.fixSpawnOverlaps();
  }

  // Safety net: no boat/obstacle should start overlapping land.
  fixSpawnOverlaps() {
    let moved = 0;
    for (const e of this.entities.values()) {
      if (e.kind !== 'boat' && e.kind !== 'obstacle') continue;
      if (this.hullFits(e.pos[0], e.pos[1], e.direction, e.data.length, e.data.width)) continue;
      const pos = this.findSpawnPosition(SPAWN_LIMIT, e.data.length, e.data.width);
      e.pos = pos;
      moved++;
    }
    return moved;
  }

  // altitude constants (upstream uses Altitude units; 8 m == Altitude::MAX here)
  static ALT_MAX = 8;
  static ALT_MARGIN = 1.0;

  spawnAircraft(i) {
    const types = ['seahawk', 'kingfisher', 'superEtendard'];
    const key = types[i % types.length];
    if (!this.entitiesData[key]) return;
    const e = this.makeEntity(key, 'Air' + (i + 1));
    e.pos = this.findSpawnPosition(SPAWN_LIMIT, 20, 20);
    e.direction = Math.random() * TAU;
    e.velSpeed = (e.data.speed || 40) * 0.8;
    e.botTarget = e.direction;
    e.botTimer = 4 + Math.random() * 4;
    e.lifespan = 120;
    this.entities.set(e.id, e);
  }

  // true when a hull of the given size, heading and position sits fully in open water
  hullFits(x, y, direction, length, width) {
    const hl = (length || 10) * 0.5 + 8;
    const hw = (width || 5) * 0.5 + 8;
    const c = Math.cos(direction), s = Math.sin(direction);
    const samples = [[1, 1], [1, -1], [-1, -1], [-1, 1], [0, 0],
                     [1, 0], [-1, 0], [0, 1], [0, -1]];
    for (const [fx, fy] of samples) {
      const px = x + c * (fx * hl) - s * (fy * hw);
      const py = y + s * (fx * hl) + c * (fy * hw);
      if (isLand(px, py)) return false;
    }
    return true;
  }

  findSpawnPosition(radius, length, width) {
    const len = length || 10, wid = width || 5;
    for (let attempt = 0; attempt < 2048; attempt++) {
      const a = Math.random() * TAU;
      const r = Math.sqrt(Math.random()) * Math.min(radius, SPAWN_LIMIT);
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      const dir = Math.random() * TAU;
      if (this.hullFits(x, y, dir, len, wid)) return [x, y];
    }
    // fallback: spiral outward until the hull fits
    for (let attempt = 0; attempt < 64; attempt++) {
      const a0 = Math.random() * TAU;
      const r0 = Math.sqrt(Math.random()) * SPAWN_LIMIT;
      const cx = Math.cos(a0) * r0, cy = Math.sin(a0) * r0;
      for (let step = 0; step < 40; step++) {
        const rad = step * 60;
        const n = Math.max(1, step * 6);
        for (let k = 0; k < n; k++) {
          const a = k / n * TAU;
          const x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad;
          const dir = Math.random() * TAU;
          if (this.hullFits(x, y, dir, len, wid)) return [x, y];
        }
      }
    }
    return [0, 0];
  }

  spawnPlayer(name) {
    const params = new URLSearchParams(location.search);
    const wantShip = params.get('ship');
    const typeKey = (wantShip && this.entitiesData[wantShip]) ? wantShip
      : (this.entitiesData[this.selectedSpawnShip] ? this.selectedSpawnShip : 'g5');
    if (params.get('zoom')) this.zoomInput = parseFloat(params.get('zoom'));
    const e = this.makeEntity(typeKey, name);
    const px = parseFloat(params.get('x')), py = parseFloat(params.get('y'));
    e.pos = (!isNaN(px) && !isNaN(py)) ? [px, py] : this.findSpawnPosition(600);
    e.isPlayer = true;
    this.player = e;
    this.camera = e.pos.slice();
    if (!this.hullFits(e.pos[0], e.pos[1], e.direction, e.data.length, e.data.width)) {
      e.pos = this.findSpawnPosition(600, e.data.length, e.data.width);
      this.camera = e.pos.slice();
    }
    this.entities.set(e.id, e);
  }

  spawnBot(i) {
    // random boat type -> random level
    if (!this.botTypes) {
      this.botTypes = Object.keys(this.entitiesData).filter(k => this.entitiesData[k].kind === 'boat');
    }
    const key = this.botTypes[Math.floor(Math.random() * this.botTypes.length)];
    if (!this.entitiesData[key]) return;
    const names = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Echo', 'Foxtrot', 'Golf', 'Hotel', 'India', 'Juliet'];
    const e = this.makeEntity(key, names[i % names.length]);
    e.direction = Math.random() * TAU;
    e.pos = this.findSpawnPosition(SPAWN_LIMIT, e.data.length, e.data.width);
    e.botTarget = Math.random() * TAU;
    e.botTimer = 2 + Math.random() * 4;
    e.botFireTimer = 5 + Math.random() * 15;
    this.entities.set(e.id, e);
  }

  // ---- guidance / physics (common/transform.mbt apply_guidance) ----
  applyGuidance(e, directionTarget, velocityTarget, dt) {
    const d = e.data;
    let maxSpeed = d.speed || 0;
    const noTurn = d.kind === 'collectible' ||
      ['shell', 'rocket', 'mine', 'depthCharge'].includes(d.subkind);
    if (!noTurn) {
      const deltaAngle = wrapAngle(directionTarget - e.direction);
      let turnRate;
      if (d.kind === 'boat') turnRate = 0.125 + 20.0 / (d.length || 1);
      else if (d.kind === 'aircraft') turnRate = 2.0 * Math.max(1 - Math.abs(e.velSpeed) / (1 + (d.speed || 0)), 0.5);
      else turnRate = Math.max(1 - Math.abs(e.velSpeed) / (1 + (d.speed || 0)), 0.3);
      const turnMax = clamp(dt * turnRate, 0, Math.PI);
      e.direction += clampMag(deltaAngle, turnMax);
      if (d.subkind === 'torpedo' && Math.abs(deltaAngle) > (80 * Math.PI / 180)) maxSpeed /= 3;
    }
    const target = clamp(velocityTarget, maxSpeed * VELOCITY_MAX_REVERSE_SCALE, maxSpeed);
    const dv = target - e.velSpeed;
    const maxAccel = (1 / 3) * dt * clamp(maxSpeed, 15.0, 500.0);
    const minDelta = d.subkind === 'heli' ? -5.0 * maxAccel : -maxAccel;
    e.velSpeed += clamp(dv, minDelta, maxAccel);
  }

  doKinematics(e, dt) {
    const c = Math.cos(e.direction), s = Math.sin(e.direction);
    const nx = e.pos[0] + c * e.velSpeed * dt;
    const ny = e.pos[1] + s * e.velSpeed * dt;
    if (!Number.isFinite(nx) || !Number.isFinite(ny)) {
      if (!e._nanWarned) {
        e._nanWarned = true;
        console.warn('non-finite position for', e.typeKey, e.pos, e.velSpeed, e.direction);
      }
      e.velSpeed = 0;
      return;
    }
    e.pos = [nx, ny];
  }

  // world_physics.rs: entity.collides_with_terrain() -> { average_position, max_altitude }
  // Sampled along the keel (bow/mid/stern) with the hull half-width, which is enough to
  // reproduce "you ran aground" without the full swept-hull test.
  collidesWithTerrain(e) {
    const d = e.data;
    const len = d.length || 1;
    const halfW = (d.width || 1) * 0.5;
    const c = Math.cos(e.direction), s = Math.sin(e.direction);
    const nx = -s, ny = c;                     // hull normal
    let hits = 0, sumX = 0, sumY = 0, maxAlt = -Infinity;
    for (let f = 0.5; f >= -0.5; f -= 0.25) {
      for (let w = -1; w <= 1; w += 1) {
        const px = e.pos[0] + c * (f * len) + nx * (w * halfW);
        const py = e.pos[1] + s * (f * len) + ny * (w * halfW);
        const alt = terrainAltitude(px, py);
        if (alt > maxAlt) maxAlt = alt;
        // the hull floats at altitude 0; anything above the waterline is land
        if (alt >= 0) { hits++; sumX += px; sumY += py; }
      }
    }
    return hits ? { average: [sumX / hits, sumY / hits], maxAltitude: maxAlt, hits } : null;
  }

  // world_physics.rs collision block: push away, clamp to 5 m/s, take damage that
  // sinks the boat in 4 seconds; non-boats are destroyed instantly; soft grounding
  // (shallow water) caps speed instead.
  applyTerrainCollision(e, dt) {
    const d = e.data;
    const arctic = e.pos[1] >= 1250.0;                       // world::ARCTIC
    const collision = this.collidesWithTerrain(e);
    if (collision) {
      if (d.kind !== 'boat') {
        this.remove(e);
        return;
      }
      const immune = d.subkind === 'hovercraft' ||
        (arctic && d.subkind === 'icebreaker') ||
        (!arctic && d.subkind === 'dredger');
      // impulse away from the contact, then clamp the velocity magnitude to 5 m/s
      const dx = collision.average[0] - e.pos[0];
      const dy = collision.average[1] - e.pos[1];
      const dot = (Math.cos(e.direction) * dx + Math.sin(e.direction) * dy) / (d.length || 1);
      if (!immune) e.velSpeed = clamp(dot * -150.0, -5, 5);
      else e.velSpeed = clamp(e.velSpeed, -5, 5);

      if (!immune) {
        // kill_in(delta, 4 s): damage accrues while touching land
        e.hp -= (e.maxHp || 1) * dt / 4.0;
        e.grounded = true;
        if (e.isPlayer && this.audio && (this.time - (this.lastGroundSfx || -9)) > 0.6) {
          this.lastGroundSfx = this.time;
          this.audio.play('damage', 0.6);
        }
        // Ships break sand/ice they collide with (TerrainMutation::conditional):
        // sand at sea level (0..0.5 m) breaks for -20 units; an icebreaker in the arctic
        // can chew through ice up to the highest altitude (-60).
        const now = this.time;
        if ((e._lastCarve || -9) < now - 0.12) {
          const cx = Math.floor(collision.average[0] / 25 + 512);
          const cy = Math.floor(collision.average[1] / 25 + 512);
          const b = terrainHeightByte(cx, cy);
          const isIce = arctic && d.subkind === 'icebreaker';
          const canBreak = isIce ? (b >= 128 && b <= 240) : (b >= 128 && b < 160);
          if (canBreak && d.subkind !== 'hovercraft') {
            if (carveTerrain(cx, cy, isIce ? -48 : -16)) e._lastCarve = now;
          }
        }

        if (e.hp <= 0) {
          if (e.isPlayer) this.addChat('Server', 'You ran aground');
          this.kill(e, null);
          return;
        }
      }
      return;
    }
    e.grounded = false;

    // soft grounding: shallower than the keel slows the boat down
    if (d.kind === 'boat' && !arctic) {
      const belowKeel = e.altitude - terrainAltitude(e.pos[0], e.pos[1]) - (d.draft || 0);
      if (belowKeel < 0) {
        const t = clamp((belowKeel + 5.0) / 5.0, 0, 1);      // map_ranges(-5..0 -> 0.6..1.0)
        const factor = 0.6 + 0.4 * t;
        const cap = (d.speed || 0) * factor;
        if (Math.abs(e.velSpeed) > cap) e.velSpeed = Math.sign(e.velSpeed) * cap;
      }
    }
  }

  mouseWorld() {
    if (this.debugAim && this.player) {
      return [this.player.pos[0] + this.debugAim[0], this.player.pos[1] + this.debugAim[1]];
    }
    if (this.debugStick && this.player) {
      const r = stickAimFor(this.player, this.debugStick[0], this.debugStick[1], STICK_RADIUS);
      return [this.player.pos[0] + r.aim[0], this.player.pos[1] + r.aim[1]];
    }
    if (this.stickAim && this.player) {
      return [this.player.pos[0] + this.stickAim[0], this.player.pos[1] + this.stickAim[1]];
    }
    if (!this.input.mouse) return null;
    const r = this.renderer;
    const zoom = r.aspect > 1 ? this.interpolatedZoom * r.aspect : this.interpolatedZoom;
    const vx = (this.input.mouse[0] / r.width) * 2 - 1;
    const vy = 1 - (this.input.mouse[1] / r.height) * 2;
    return [this.camera[0] + vx * zoom, this.camera[1] + vy * zoom / r.aspect];
  }

  update(dt) {
    this.time += dt;
    if (this.state === 'menu') return;

    const playing = this.state === 'playing';
    const mouse = playing ? this.mouseWorld() : null;
    const p = playing ? this.player : null;
    if (p) {
      const boatData = p.data;
      const maxSpeed = boatData.speed || 0;
      const length = boatData.length || 1;
      let targetDir = p.direction;
      // No input keeps the current speed: the hull cruises (hold S / ↓ to brake).
      let targetVel = p.velSpeed;

      const isAir = p.kind === 'aircraft';
      if (isAir) {
        // aircraft always fly: steer toward the cursor at cruise speed
        p.altitudeTarget = 8;
        this.updateAltitude(p, dt);
        if (mouse) targetDir = Math.atan2(mouse[1] - p.pos[1], mouse[0] - p.pos[0]);
        targetVel = maxSpeed;
        if (this.input.space || this.fireHeld) this.fire();
        this.applyGuidance(p, targetDir, targetVel, dt);
        this.doKinematics(p, dt);
        p.reloadTimer = Math.max(0, (p.reloadTimer || 0) - dt);
      }

      // WASD joystick (game.rs Joystick::try_from_keyboard_state)
      const jx = (this.input.right ? 1 : 0) - (this.input.left ? 1 : 0);
      const jy = (this.input.up ? 1 : 0) - (this.input.down ? 1 : 0);
      if (jx !== 0 || jy !== 0) {
        targetDir = p.direction + 0.5 * jx;
        targetVel = p.velSpeed + 0.25 * maxSpeed * jy;
      }

      // hold-to-move: speed is proportional to the cursor distance from the ship
      if ((this.holding || this.debugStick) && mouse) {
        targetDir = Math.atan2(mouse[1] - p.pos[1], mouse[0] - p.pos[0]);
        const dist = Math.hypot(mouse[0] - p.pos[0], mouse[1] - p.pos[1]);
        // map_ranges(dist, radii() = 0.55*length .. length, 0 .. maxSpeed, clamp)
        const t = clamp((dist - 0.55 * length) / Math.max(1e-3, length - 0.55 * length), 0, 1);
        targetVel = t * maxSpeed;
      }

      if (!isAir) {
        // space / E hold = keep firing (reload gates the rate)
        if (this.input.space || this.fireHeld) this.fire();

        this.applyGuidance(p, targetDir, targetVel, dt);
        this.doKinematics(p, dt);
        this.applyTerrainCollision(p, dt);
      }

      // Submarines dive/surface: altitude_target is Altitude::MIN when submerged.
      if (!isAir && boatData.subkind === 'submarine') {
        const seabed = terrainAltitude(p.pos[0], p.pos[1]) + 1.0;   // keep the keel clear
        const targetAlt = p.submerge ? Math.max(-8, Math.min(0, seabed)) : 0;
        const rate = 5.0 * dt;                        // apply_altitude_target(..., 5.0, delta)
        if (p.altitude < targetAlt) p.altitude = Math.min(targetAlt, p.altitude + rate);
        else if (p.altitude > targetAlt) p.altitude = Math.max(targetAlt, p.altitude - rate);
      }

      // Turret aiming (client-side smoothing, like contact.turrets() interpolation)
      if (!isAir && mouse && boatData.turrets) {
        boatData.turrets.forEach((t, i) => {
          const want = wrapAngle(Math.atan2(mouse[1] - p.pos[1], mouse[0] - p.pos[0]) - p.direction);
          const cur = p.turretAngles[i];
          let diff = wrapAngle(want - cur);
          // turret.speed is rad/s in the data when present
          const speed = (t.speed || 1.5) * dt;
          const next = wrapAngle(cur + clampMag(diff, speed));
          // allow turning through, but not stopping in, restricted angles
          if (withinAzimuth(t, next) || withinAzimuth(t, want)) p.turretAngles[i] = next;
        });
      }

      // Wake particles from exhausts (game.rs)
      if (!isAir && Math.abs(p.velSpeed) > 1.5 && boatData.exhausts) {
        const rate = Math.min(Math.abs(p.velSpeed) / maxSpeed, 1) * 30 * dt;
        let n = Math.floor(rate) + (Math.random() < rate % 1 ? 1 : 0);
        const c = Math.cos(p.direction), s = Math.sin(p.direction);
        for (const ex of boatData.exhausts) {
          for (let k = 0; k < n; k++) {
            const r = genRadius(1.5);
            this.particles.push({
              position: [p.pos[0] + c * (ex.positionForward || 0) - s * (ex.positionSide || 0) + r[0],
                         p.pos[1] + s * (ex.positionForward || 0) + c * (ex.positionSide || 0) + r[1]],
              velocity: genRadius(6.0),
              color: 0.23, radius: 1.0, smoothness: 1.0, created: this.time,
            });
          }
        }
      }
    }

    // per-group reloads: each group refills one armament per reload interval
    for (const e of this.entities.values()) {
      if (!e.groups || e.dead) continue;
      for (const key in e.groups) {
        const g = e.groups[key];
        if (g.ready < g.total) {
          g.timer -= dt;
          if (g.timer <= 0) {
            g.ready += 1;
            g.timer = g.ready < g.total ? g.reloadTime : 0;
          }
        }
      }
    }

    for (const e of this.entities.values()) {
      // bots upgrade to the best hull their score allows
      if (e.kind === 'boat' && !e.isPlayer && !e.dead) {
        e.upgradeTimer = (e.upgradeTimer || 0) - dt;
        if (e.upgradeTimer <= 0) { e.upgradeTimer = 5; this.maybeUpgradeBot(e); }
      }
      // self repair (world_physics.rs): length-scaled, only when not recently damaged
      if (e.kind === 'boat' && !e.dead) {
        const heal = (e.data.length > 200) ? 3.0 : (e.data.length > 100) ? 2.0 : 1.0;
        if ((this.time - (e.lastDamage || -99)) > 4.0 && e.hp < e.maxHp) {
          e.hp = Math.min(e.maxHp, e.hp + heal * dt);
        }
      }
      if (e === p) {
        // a piloted aircraft runs out of fuel like any other
        if (e.kind === 'aircraft' && e.humanPilot) {
          e.lifespan -= dt;
          if (e.lifespan <= 0) {
            const ship = this.ship;
            this.remove(e);
            if (ship && !ship.dead) this.returnToShip();
          }
        }
        continue;
      }
      if (e.kind === 'boat') this.updateBot(e, dt);
      else if (e.kind === 'aircraft') this.updateBot(e, dt);
      else if (e.kind === 'weapon') {
        this.updateWeapon(e, dt);
        e.lifespan -= dt;
        if (e.lifespan <= 0) this.remove(e);
      } else if (e.kind === 'collectible') {
        // world_physics_radius.rs: collectibles gravitate toward boats in range at 20 m/s
        let holder = null;
        let bestD = Infinity;
        for (const b of this.entities.values()) {
          if (b.dead || b.kind !== 'boat') continue;
          const reach = (b.data.length || 10) * 0.5 + 30;
          const dx = b.pos[0] - e.pos[0], dy = b.pos[1] - e.pos[1];
          const d2 = dx * dx + dy * dy;
          if (d2 > reach * reach) continue;
          if (b.id === e.owner) continue;
          if (d2 < bestD) { bestD = d2; holder = b; }
        }
        if (holder) {
          e.direction = Math.atan2(holder.pos[1] - e.pos[1], holder.pos[0] - e.pos[0]);
          e.velSpeed = 20.0;                       // Velocity::from_mps(20.0)
          this.doKinematics(e, dt);
        } else {
          this.applyGuidance(e, e.direction, 0, dt);
          this.doKinematics(e, dt);
        }
      }
      if (e.reloadTimer > 0) e.reloadTimer -= dt;
      // world border (world_physics.rs): outside the radius boats take damage and are
      // pushed back toward the centre
      if ((e.kind === 'boat' || e.kind === 'aircraft') && !e.dead) {
        const r = Math.hypot(e.pos[0], e.pos[1]);
        if (r > WORLD_RADIUS) {
          e.hp -= (e.maxHp || 1) * dt;              // kill_in(delta, 1 s)
          e.lastDamage = this.time;
          const k = (r - WORLD_RADIUS) / r;
          e.pos[0] -= e.pos[0] * Math.min(1, k * 2);
          e.pos[1] -= e.pos[1] * Math.min(1, k * 2);
          if (e.hp <= 0) this.kill(e, null);
        }
      }
    }

    this.updateTrails();
    this.resolveEntityCollisions(dt);
    this.checkHits();
    this.checkPickups();
    this.simulateAntiAircraft(dt);
    // animation.rs: an animation ends when its frame index runs past the sheet
    this.wrecks = this.wrecks.filter(w => (w.age += dt) < w.duration);
    this.animations = this.animations.filter(a => {
      const frames = this.sheet.animations[a.name].length;
      return Math.floor((this.time - a.startTime) * ANIMATION_FPS) < frames;
    });
    this.particles = this.particles.filter(pt => this.time - pt.created < PARTICLE_LIFESPAN);

    if (p) {
      const target = p.data.sensors && p.data.sensors.visual ? p.data.sensors.visual.range * 0.75 : 300;
      const zoom = target * this.zoomInput;
      this.interpolatedZoom += (zoom - this.interpolatedZoom) * Math.min(6.0 * dt, 1.0);
      // camera.rs: the camera centre is the player's position (no positional lag)
      this.camera[0] = p.pos[0];
      this.camera[1] = p.pos[1];
    }
    if (playing) { this.updateHud(); this.updateMusic(); }
    const lvl = scoreToLevel(this.score);
    if (lvl !== this.lastMenuLevel) {
      this.lastMenuLevel = lvl;
      if (this.audio && lvl > 1) this.audio.play_music('achievement');
      this.buildShipMenu();
    }
  }

  // Weapons steer toward the guidance direction captured at launch; sonar-equipped
  // torpedoes re-target the nearest hostile boat (mk48 torpedoes home).
  // trail.rs: every moving boat and shell leaves a fading gradient line behind it.
  updateTrails() {
    const trails = this.trails;
    const byId = new Map(trails.map(t => [t.id, t]));
    for (const e of this.entities.values()) {
      if (e.dead || !Number.isFinite(e.pos[0])) continue;
      const moving = Math.abs(e.velSpeed || 0) > 0.8;
      const isBoat = e.kind === 'boat' && (e.altitude || 0) >= -1;
      const isShell = e.kind === 'weapon' && e.data.subkind === 'shell';
      const isMissile = e.kind === 'weapon' && ['missile', 'rocket', 'rocketTorpedo'].includes(e.data.subkind);
      if (!moving || (!isBoat && !isShell && !isMissile)) continue;
      const width = isBoat ? Math.max(2, (e.data.width || 2) * 0.9) : Math.max(0.6, (e.data.width || 1) * 2.0);
      let t = byId.get(e.id);
      if (!t) {
        t = {
          id: e.id, created: this.time, updated: this.time,
          start: e.pos.slice(), end: e.pos.slice(),
          lifespan: 1.0, width,
        };
        trails.push(t); byId.set(e.id, t);
      }
      t.end = e.pos.slice();
      t.updated = this.time;
      t.width = width;
    }
    // expire trails whose owner stopped or died
    this.trails = trails.filter(t => this.time - t.updated < t.lifespan);
  }

  // Build the draw list (trail.rs add_to_layer).
  trailDrawList() {
    const out = [];
    for (const t of this.trails) {
      const startAlive = this.time - t.created;
      const startClamp = Math.max(0, startAlive - t.lifespan);
      const alive0 = Math.min(startAlive, t.lifespan);
      const span = Math.max(1e-3, t.updated - t.created);
      const k = startClamp / span;
      const sx = t.start[0] + (t.end[0] - t.start[0]) * k;
      const sy = t.start[1] + (t.end[1] - t.start[1]) * k;
      const alive1 = this.time - t.updated;
      const alpha0 = clamp(0.05 * (1 - alive0 / t.lifespan), 0, 0.05);
      const alpha1 = clamp(0.05 * (1 - alive1 / t.lifespan), 0, 0.05);
      if (alpha0 <= 0.001 && alpha1 <= 0.001) continue;
      out.push({ a: [sx, sy], b: t.end, widthA: t.width, widthB: t.width, alphaA: alpha0, alphaB: alpha1 });
    }
    return out;
  }

  // Give the player control of a freshly launched aircraft and remember the ship.
  controlAircraft(aircraft, ship) {
    if (!aircraft || aircraft.dead) return;
    this.aircraft = aircraft;
    this.ship = ship;
    ship.isPlayer = false;               // the hull is left drifting on its own
    ship.velSpeed = 0;
    aircraft.isPlayer = true;
    aircraft.owner = aircraft.owner || ship.id;
    aircraft.altitudeTarget = 8;
    aircraft.humanPilot = true;
    this.player = aircraft;
    this.camera = aircraft.pos.slice();
    this.selectedArmament = null;
    this.addChat('Server', 'Piloting ' + (aircraft.data.label || aircraft.typeKey) +
      ' — return to your ship when it lands');
  }

  // Hand control back to the ship (aircraft expired or was recalled).
  returnToShip() {
    const ship = this.ship;
    this.aircraft = null;
    if (ship && !ship.dead) {
      ship.isPlayer = true;
      this.player = ship;
      this.camera = ship.pos.slice();
      this.ship = null;
      this.selectedArmament = null;
    }
  }

  // entity.rs apply_altitude_target(): move altitude toward the target at a rate
  updateAltitude(e, dt) {
    const target = e.altitudeTarget !== undefined ? e.altitudeTarget : 0;
    if (Math.abs(target - e.altitude) < 0.01) { e.altitude = target; return; }
    const rate = Math.max(4, (e.data.speed || 20) * 0.5) * dt;
    e.altitude += clampMag(target - e.altitude, rate);
  }

  updateWeapon(w, dt) {
    w.prevPos = w.pos.slice();
    this.updateAltitude(w, dt);
    const sonar = w.data.sensors && w.data.sensors.sonar ? w.data.sensors.sonar.range : 0;
    let want = w.guidanceDir !== undefined ? w.guidanceDir : w.direction;
    if (sonar > 0 && w.owner) {
      let best = null, bestD2 = sonar * sonar;
      for (const e of this.entities.values()) {
        if (e.dead || e.id === w.owner) continue;
        if (e.kind !== 'boat' && e.kind !== 'decoy') continue;
        const dx = e.pos[0] - w.pos[0], dy = e.pos[1] - w.pos[1];
        const d2 = dx * dx + dy * dy;
        if (d2 < bestD2) { bestD2 = d2; best = e; }
      }
      if (best) want = Math.atan2(best.pos[1] - w.pos[1], best.pos[0] - w.pos[0]);
    }
    this.applyGuidance(w, want, w.data.speed || 30, dt);
    this.doKinematics(w, dt);
  }

  updateBot(b, dt) {
    if (b.kind === 'aircraft') {
      b.lifespan = (b.lifespan || 120) - dt;
      if (b.lifespan <= 0) { this.remove(b); return; }
      b.altitudeTarget = 8;
      this.updateAltitude(b, dt);
      // planes pick the nearest enemy boat and attack it
      b.targetScan = (b.targetScan || 0) - dt;
      if (b.targetScan <= 0) {
        b.targetScan = 1.5 + Math.random();
        let best = null, bestD = 1200 * 1200;
        for (const e of this.entities.values()) {
          if (e === b || e.dead || e.kind !== 'boat') continue;
          const dx = e.pos[0] - b.pos[0], dy = e.pos[1] - b.pos[1];
          const d2 = dx * dx + dy * dy;
          if (d2 < bestD) { bestD = d2; best = e; }
        }
        b.target = best;
      }
      const tgt = b.target && !b.target.dead ? b.target : null;
      if (tgt) {
        const dx = tgt.pos[0] - b.pos[0], dy = tgt.pos[1] - b.pos[1];
        b.botTarget = Math.atan2(dy, dx);
        b.botFireTimer = (b.botFireTimer || 1) - dt;
        if (b.botFireTimer <= 0 && Math.hypot(dx, dy) < 700) {
          b.botFireTimer = 2.5 + Math.random() * 2;
          this.fireFrom(b);
        }
      } else {
        b.botTimer -= dt;
        if (b.botTimer <= 0) { b.botTarget = b.direction + (Math.random() - 0.5) * 1.2; b.botTimer = 3 + Math.random() * 3; }
      }
      this.applyGuidance(b, b.botTarget, (b.data.speed || 40) * 0.9, dt);
      this.doKinematics(b, dt);
      return;
    }
    b.botTimer -= dt;
    // re-acquire a target about once a second; bots fight each other as well as the player
    b.targetScan = (b.targetScan || 0) - dt;
    if (b.targetScan <= 0) {
      b.targetScan = 1.0 + Math.random();
      b.target = this.findBotTarget(b);
    }
    const tgt = b.target && !b.target.dead ? b.target : null;
    if (tgt) {
      const dx = tgt.pos[0] - b.pos[0], dy = tgt.pos[1] - b.pos[1];
      const dist = Math.hypot(dx, dy);
      const lead = dist / Math.max(20, b.data.speed || 10);
      const px = tgt.pos[0] + Math.cos(tgt.direction) * (tgt.velSpeed || 0) * lead;
      const py = tgt.pos[1] + Math.sin(tgt.direction) * (tgt.velSpeed || 0) * lead;
      b.botTarget = Math.atan2(py - b.pos[1], px - b.pos[0]);
      if (dist < (b.data.length || 20) * 0.9) b.botTarget += Math.PI * 0.5;  // don't ram
      // rotate turrets toward the target, respecting azimuth limits
      if (b.data.turrets) {
        b.data.turrets.forEach((t, i) => {
          const want = wrapAngle(Math.atan2(tgt.pos[1] - b.pos[1], tgt.pos[0] - b.pos[0]) - b.direction);
          const cur = b.turretAngles ? b.turretAngles[i] || (t.angle || 0) : (t.angle || 0);
          const diff = wrapAngle(want - cur);
          const step = clampMag(diff, (t.speed || 1.5) * dt);
          const next = wrapAngle(cur + step);
          if (!b.turretAngles) b.turretAngles = (b.data.turrets || []).map(x => x.angle || 0);
          if (withinAzimuth(t, next) || withinAzimuth(t, want)) b.turretAngles[i] = next;
        });
      }
      // a submarine being hunted drops a sonar decoy
      if (b.data.subkind === 'submarine' && (b.decoyTimer || 0) <= 0) {
        let hunted = false;
        for (const w of this.entities.values()) {
          if (w.dead || w.kind !== 'weapon' || w.owner === b.id) continue;
          if (!(w.data.sensors && w.data.sensors.sonar && w.data.sensors.sonar.range > 0)) continue;
          const dx = w.pos[0] - b.pos[0], dy = w.pos[1] - b.pos[1];
          if (dx * dx + dy * dy < 400 * 400) { hunted = true; break; }
        }
        if (hunted) {
          b.decoyTimer = 12;
          const decoyType = b.data.level >= 4 ? 'brosok' : 'mk70';
          if (this.entitiesData[decoyType]) {
            const d = this.makeEntity(decoyType, '');
            d.pos = b.pos.slice();
            d.direction = b.direction;
            d.altitudeTarget = -8;
            d.altitude = b.altitude;
            d.lifespan = this.entitiesData[decoyType].lifespan || 15;
            this.entities.set(d.id, d);
          }
        }
      }
      b.decoyTimer = (b.decoyTimer || 0) - dt;
      b.botFireTimer = (b.botFireTimer === undefined ? 1 : b.botFireTimer) - dt;
      const range = Math.max(900, b.data.sensors && b.data.sensors.visual
        ? b.data.sensors.visual.range * 1.1 : 900);
      if (b.botFireTimer <= 0 && dist < range) {
        b.botFireTimer = 1.2 + Math.random() * 2.5;
        this.fireFrom(b);
      }
    } else {
      if (b.botTimer <= 0) { b.botTarget = Math.random() * TAU; b.botTimer = 3 + Math.random() * 4; }
      b.botFireTimer = (b.botFireTimer || 6) - dt;
      if (b.botFireTimer <= 0) { b.botFireTimer = 6 + Math.random() * 14; this.fireFrom(b); }
    }
    // look ahead: if the water is not clear, steer aside instead of beaching
    const look = Math.max(40, (b.data.length || 20) * 1.2);
    const ax = b.pos[0] + Math.cos(b.botTarget) * look;
    const ay = b.pos[1] + Math.sin(b.botTarget) * look;
    if (isLand(ax, ay)) {
      // try ever wider deviations from the desired heading until the water is clear
      let found = false;
      for (const dev of [0.35, 0.7, 1.05, 1.4, 1.75, 2.1, 2.5]) {
        for (const sign of [1, -1]) {
          const ang = b.botTarget + sign * dev;
          const px = b.pos[0] + Math.cos(ang) * look, py = b.pos[1] + Math.sin(ang) * look;
          if (!isLand(px, py)) { b.botTarget = ang; found = true; break; }
        }
        if (found) break;
      }
      if (!found) b.botTarget += Math.PI;
      b.avoidTimer = 1.5;
    }
    this.applyGuidance(b, b.botTarget, (b.data.speed || 10) * 0.85, dt);
    this.doKinematics(b, dt);
    this.applyTerrainCollision(b, dt);
  }

  // Bots spend their score on a bigger hull, like a player upgrading in the ship menu.
  maybeUpgradeBot(b) {
    if (b.dead || b.kind !== 'boat') return;
    const level = scoreToLevel(b.score || 0);
    const curLevel = b.data.level || 1;
    if (level <= curLevel) return;
    const options = Object.keys(this.entitiesData).filter(k => {
      const d = this.entitiesData[k];
      return d.kind === 'boat' && (d.level || 1) === level && d.speed > 0;
    });
    if (!options.length) return;
    const typeKey = options[Math.floor(Math.random() * options.length)];
    const fresh = this.makeEntity(typeKey, b.name);
    const hpFrac = b.maxHp ? b.hp / b.maxHp : 1;
    Object.assign(b, {
      typeKey: fresh.typeKey, data: fresh.data, spriteName: fresh.spriteName,
      aspect: fresh.aspect, uvs: fresh.uvs, height: fresh.height,
      maxHp: fresh.maxHp, hp: fresh.maxHp * hpFrac, groups: fresh.groups,
      turretAngles: fresh.turretAngles,
    });
  }

  // Nearest hostile boat within sensor range; bots fight each other as well as the player.
  findBotTarget(b) {
    let best = null, bestD = Infinity;
    const range = Math.max(1500,
      (b.data.sensors && b.data.sensors.visual ? b.data.sensors.visual.range : 700) * 1.5);
    for (const e of this.entities.values()) {
      if (e === b || e.dead) continue;
      if (e.kind !== 'boat' && e.kind !== 'aircraft') continue;
      const dx = e.pos[0] - b.pos[0], dy = e.pos[1] - b.pos[1];
      const d2 = dx * dx + dy * dy;
      if (d2 > range * range) continue;
      // a submerged boat is only visible when it is running active sensors or is close
      if (e.kind === 'boat' && (e.altitude || 0) < -1 && !e.active && d2 > 250 * 250) continue;
      // prefer the player slightly so the game stays lively
      const w = e.isPlayer ? d2 * 0.5 : d2;
      if (w < bestD) { bestD = w; best = e; }
    }
    return best;
  }

  fire() { if (this.player) this.fireFrom(this.player); }

  fireFrom(p) {
    const all = (p.data.armaments || [])
      .map((a, i) => ({ a, i }))
      .filter(({ a }) => a.type && this.entitiesData[a.type]);
    if (!all.length || !p.groups) return;
    // Prefer the armament the player selected in the status bar; otherwise the first
    // group that still has a loaded armament.
    let pick = this.selectedArmament
      ? all.find(({ a }) => String(a.type).toLowerCase() === this.selectedArmament)
      : null;
    if (pick) {
      const g = p.groups[String(pick.a.type).toLowerCase()];
      if (!g || g.ready <= 0) return;             // this group is reloading
    } else {
      pick = all.find(({ a }) => {
        const g = p.groups[String(a.type).toLowerCase()];
        return g && g.ready > 0;
      });
    }
    if (!pick) return;
    const group = p.groups[String(pick.a.type).toLowerCase()];
    group.ready -= 1;
    if (group.timer <= 0) group.timer = group.reloadTime;
    const arm = pick.a;
    const wd = this.entitiesData[arm.type];
    // world_inbound.rs: underwater you cannot launch aircraft, shells or SAMs
    if (p.altitude < -1 &&
        (wd.kind === 'aircraft' || wd.subkind === 'shell' || wd.subkind === 'sam')) {
      return;
    }
    if (arm.turret !== undefined && arm.turret !== null && p.data.turrets && p.data.turrets[arm.turret]) {
      const tur = p.data.turrets[arm.turret];
      const cur = p.turretAngles[arm.turret] || 0;
      if (!withinAzimuth(tur, cur)) return;     // "invalid turret azimuth"
    }
    const t = this.makeEntity(arm.type, '');
    t.owner = p.id;
    // armament_transform(): turret rotates the mount, direction is boat + mount
    let mountDir = p.direction + (arm.angle || 0);
    let fwd = arm.positionForward || 0, side = arm.positionSide || 0;
    if (arm.turret !== undefined && arm.turret !== null && p.data.turrets && p.data.turrets[arm.turret]) {
      const tur = p.data.turrets[arm.turret];
      fwd = tur.positionForward || fwd;
      side = tur.positionSide || side;
      mountDir = p.direction + p.turretAngles[arm.turret];
    }
    // torpedo tubes sit inside the hull: keep the spawn point on the hull centreline
    // (upstream's armament positions are already inside, this only guards bad data)
    if (wd.subkind === 'torpedo') {
      const halfBeam = Math.max(1, ((p.data.width || 4) * 0.5) - 0.5);
      if (Math.abs(side) > halfBeam) side = Math.sign(side) * halfBeam;
    }
    const c = Math.cos(mountDir), s = Math.sin(mountDir);
    t.pos = [p.pos[0] + c * fwd - s * side, p.pos[1] + s * fwd + c * side];

    // world_inbound.rs apply_fire(): guidance.direction_target = angle from the muzzle to
    // the aim point; the hull of the projectile keeps the mount direction (unless vertical).
    const aimPoint = p.isPlayer ? (this.mouseWorld() || null) : (p.target ? p.target.pos : null);
    const aimAngle = aimPoint
      ? Math.atan2(aimPoint[1] - t.pos[1], aimPoint[0] - t.pos[0])
      : mountDir;
    t.guidanceDir = aimAngle;
    t.direction = arm.vertical ? aimAngle : mountDir;
    // "Some weapons experience random deviation on launch."
    const deviation = wd.subkind === 'rocket' || wd.subkind === 'rocketTorpedo' ? 0.05
      : wd.subkind === 'shell' ? 0.01 : 0.03;
    t.direction += (Math.random() * 2 - 1) * deviation;
    t.height = 1;
    if (wd.kind === 'aircraft') {
      // armament_transform(): planes start at half their airspeed
      t.velSpeed = (wd.speed || 60) * 0.5;
      t.botTarget = mountDir;
      t.botTimer = 3 + Math.random() * 3;
      t.lifespan = wd.lifespan || 60;
    } else {
      // armament_transform(): shells start at full speed, turreted torpedoes get
      // compressed-gas velocity, everything else the minimal launch velocity.
      t.velSpeed = wd.subkind === 'shell' ? (wd.speed || 100)
        : (arm.turret !== undefined && arm.turret !== null && wd.subkind === 'torpedo') ? 10.0
        : arm.vertical ? 0.0 : 1.0;
      t.lifespan = wd.lifespan || 10;
    }
    // altitude model (entity.rs apply_altitude_target)
    if (wd.subkind === 'torpedo') t.altitude = -0.5;
    else t.altitude = 0;
    if (wd.subkind === 'torpedo') t.altitudeTarget = -0.5;
    else if (wd.subkind === 'depthCharge') t.altitudeTarget = -8;      // sink to bottom
    else if (wd.subkind === 'mine') t.altitudeTarget = -0.5;
    else if (wd.subkind === 'sam') t.altitudeTarget = 8;               // climb toward aircraft
    else if (wd.kind === 'aircraft') t.altitudeTarget = 8;
    else t.altitudeTarget = 0.5;                                       // shells/missiles
    t.altitude = 0;
    // if we are aiming at an aircraft, the weapon climbs to it
    if (p.target && p.target.kind === 'aircraft' && wd.kind !== 'aircraft' && wd.subkind !== 'torpedo') {
      t.altitudeTarget = p.target.altitude;
    }
    this.entities.set(t.id, t);
    if (this.debugStats) { this.debugStats.fired++; if (!p.isPlayer) this.debugStats.botFire++; }
    // A rotating-wing/plane launch puts the player in the aircraft, as upstream does.
    if (p.isPlayer && wd.kind === 'aircraft') this.controlAircraft(t, p);
    // audio (armament.rs / interpolated_contact.rs)
    const dist = this.player ? Math.hypot(this.player.pos[0] - t.pos[0], this.player.pos[1] - t.pos[1]) : 0;
    const vol = AudioSprite.volumeAt(dist);
    if (this.audio) {
      const sub = wd.subkind;
      if (sub === 'torpedo') {
        this.audio.play('torpedo_launch', Math.min(0.5, vol));
        this.audio.play('splash', vol, 0.1);
      } else if (sub === 'shell') {
        this.audio.play('shell', vol);
      } else if (sub === 'rocket' || sub === 'missile' || sub === 'sam' || sub === 'rocketTorpedo') {
        this.audio.play('rocket', vol);
      } else {
        this.audio.play('splash', vol);
      }
    }
    this.addAnimation('splash', t.pos, 0.2, 12);
    for (let i = 0; i < 8; i++) {
      const v = genRadius(4.0);
      this.particles.push({
        position: t.pos.slice(), velocity: v,
        color: -1.0, radius: 1.2, smoothness: 0.4, created: this.time,
      });
    }
  }

  // armament.rs Mk48Game::simulate_anti_aircraft — tracer particles from every boat
  // whose data.anti_aircraft is non-zero, aimed at aircraft in range.
  // world_physics_radius.rs: automatic AA has a chance to shoot down aircraft in range.
  simulateAntiAircraft(dt) {
    const boats = [], aircraft = [];
    for (const e of this.entities.values()) {
      if (e.dead) continue;
      if (e.kind === 'boat' && (e.data.antiAircraft || 0) > 0) boats.push(e);
      else if (e.kind === 'aircraft') aircraft.push(e);
    }
    for (const b of boats) {
      const range = b.data.length || 0;          // anti_aircraft_range() == radii().end
      if (range <= 0) continue;
      const r2 = range * range;
      for (const a of aircraft) {
        if (a.dead) continue;
        // never shoot down your own aircraft (this also killed freshly launched ones)
        if (a.owner === b.id) continue;
        const dx = a.pos[0] - b.pos[0], dy = a.pos[1] - b.pos[1];
        const d2 = dx * dx + dy * dy;
        if (d2 > r2) continue;
        const submerged = (b.altitude || 0) < -1;
        if (submerged) continue;
        const chance = (1.0 - d2 / r2) * (b.data.antiAircraft || 0) * dt;
        if (Math.random() < clamp(chance, 0, 1)) {
          // shot down
          this.addAnimation('explosion', a.pos, 0.2, 18);
          this.addAnimation('splash', a.pos, 0.2, 18);
          if (this.audio) {
            const d = this.player ? Math.hypot(this.player.pos[0] - a.pos[0], this.player.pos[1] - a.pos[1]) : 0;
            this.audio.play('explosion_short', AudioSprite.volumeAt(d));
          }
          this.remove(a);
          continue;
        }
        // tracers
        if (Math.random() < 0.35) {
          this.particles.push({
            position: [b.pos[0] + (Math.random() - 0.5) * 10, b.pos[1] + (Math.random() - 0.5) * 10],
            velocity: [(dx / Math.hypot(dx, dy)) * 120, (dy / Math.hypot(dx, dy)) * 120],
            created: this.time,
          });
        }
      }
    }
  }


  // Boat/obstacle separation + ram damage (world_physics_radius.rs entity pairs).
  // Oriented bounding box overlap (separating axis test) for two hulls.
  obbOverlap(a, b) {
    const axesA = [a.direction], axesB = [b.direction];
    const corners = (e) => {
      const c = Math.cos(e.direction), s = Math.sin(e.direction);
      const hl = Math.max(1, (e.data.length || 1) * 0.5), hw = Math.max(0.5, (e.data.width || 1) * 0.5);
      return [[e.pos[0] + c * hl - s * hw, e.pos[1] + s * hl + c * hw],
              [e.pos[0] + c * hl + s * hw, e.pos[1] + s * hl - c * hw],
              [e.pos[0] - c * hl + s * hw, e.pos[1] - s * hl - c * hw],
              [e.pos[0] - c * hl - s * hw, e.pos[1] - s * hl + c * hw]];
    };
    const ca = corners(a), cb = corners(b);
    const axes = [axesA[0] + Math.PI / 2, axesA[0], axesB[0] + Math.PI / 2, axesB[0]];
    for (const ang of axes) {
      const ax = Math.cos(ang), ay = Math.sin(ang);
      let minA = Infinity, maxA = -Infinity, minB = Infinity, maxB = -Infinity;
      for (const p of ca) { const d = p[0] * ax + p[1] * ay; minA = Math.min(minA, d); maxA = Math.max(maxA, d); }
      for (const p of cb) { const d = p[0] * ax + p[1] * ay; minB = Math.min(minB, d); maxB = Math.max(maxB, d); }
      if (maxA < minB || maxB < minA) return 0;   // separated
    }
    // penetration depth estimate along the closest axis
    let depth = Infinity;
    for (const ang of axes) {
      const ax = Math.cos(ang), ay = Math.sin(ang);
      let minA = Infinity, maxA = -Infinity, minB = Infinity, maxB = -Infinity;
      for (const p of ca) { const d = p[0] * ax + p[1] * ay; minA = Math.min(minA, d); maxA = Math.max(maxA, d); }
      for (const p of cb) { const d = p[0] * ax + p[1] * ay; minB = Math.min(minB, d); maxB = Math.max(maxB, d); }
      depth = Math.min(depth, Math.min(maxA - minB, maxB - minA));
    }
    return Math.max(0.01, depth);
  }

  resolveEntityCollisions(dt) {
    const bodies = [];
    for (const e of this.entities.values()) {
      if (e.kind !== 'boat' && e.kind !== 'obstacle') continue;
      if (!Number.isFinite(e.pos[0])) continue;
      const d = e.data;
      e._r = Math.max(1, (d.length || 1) * 0.5);
      bodies.push(e);
    }
    for (let i = 0; i < bodies.length; i++) {
      const a = bodies[i];
      for (let j = i + 1; j < bodies.length; j++) {
        const b = bodies[j];
        // altitude: a submerged hull slides under a surface one (entity.rs altitude_overlapping)
        if (Math.abs((a.altitude || 0) - (b.altitude || 0)) > 1.5) continue;
        const dx = b.pos[0] - a.pos[0], dy = b.pos[1] - a.pos[1];
        const broad = a._r + b._r;
        const d2 = dx * dx + dy * dy;
        if (d2 >= broad * broad || d2 === 0) continue;
        // precise oriented-boxes test (approximates upstream's OBB hulls)
        const depth = this.obbOverlap(a, b);
        if (depth <= 0) continue;

        const dist = Math.sqrt(d2) || 1;
        const nx = dx / dist, ny = dy / dist;
        const overlap = Math.max(0.01, depth * 0.5);
        const aFixed = a.kind === 'obstacle' || a.grounded;
        const bFixed = b.kind === 'obstacle' || b.grounded;
        if (!aFixed && !bFixed) {
          a.pos[0] -= nx * overlap * 0.5; a.pos[1] -= ny * overlap * 0.5;
          b.pos[0] += nx * overlap * 0.5; b.pos[1] += ny * overlap * 0.5;
        } else if (!aFixed) {
          a.pos[0] -= nx * overlap; a.pos[1] -= ny * overlap;
        } else if (!bFixed) {
          b.pos[0] += nx * overlap; b.pos[1] += ny * overlap;
        }

        // Ram damage (world_physics_radius.rs):
        //   base = min(health_a, health_b) * delta_seconds
        // both boats take base * collision_multiplier, so a collision is fatal in ~1 s of
        // contact and the weaker hull always dies first.
        // Upstream applies base = min(hp) * delta while the hulls stay in contact. Our
        // separation resolves the overlap immediately, so estimate the contact time from
        // how deep the overlap was and how fast the ships closed it.
        const relSpeed = Math.abs((a.velSpeed || 0) - (b.velSpeed || 0));
        const contactTime = clamp(overlap / Math.max(2, relSpeed) + 0.25, 0.15, 0.6);
        // world_physics_radius.rs: damage_contribution = max_health - damage * 0.5.
        // Using the current health directly would decay geometrically and never kill.
        const contrib = (x) => Math.max(0, x.maxHp - (x.maxHp - x.hp) * 0.5);
        const base = Math.min(contrib(a), contrib(b)) * contactTime;
        if (base > 0.0001) {
          // collision_multiplier(): hits toward the centre of the hull hurt more
          const mult = 0.6;
          const dmgA = base * mult * (a.data.subkind === 'submarine' ? 1.5 : 1.0) * this.protection(a);
          const dmgB = base * mult * (b.data.subkind === 'submarine' ? 1.5 : 1.0) * this.protection(b);
          if (!bFixed) {
            b.hp -= dmgB;
            b.lastDamage = this.time;
            if (b.hp <= 0) this.kill(b, a.id);
          }
          if (!aFixed) {
            a.hp -= dmgA;
            a.lastDamage = this.time;
            if (a.hp <= 0) this.kill(a, b.id);
          }
          if (this.audio && this.player && (this.time - (this.lastRamSfx || -9)) > 0.4) {
            const distP = Math.hypot(this.player.pos[0] - a.pos[0], this.player.pos[1] - a.pos[1]);
            if (distP < 300) { this.lastRamSfx = this.time; this.audio.play('impact', 0.5); }
          }
        }
      }
    }
  }

  // Small detonation for weapons: torpedoes splash, shells/missiles burst, mines erupt.
  weaponExplosion(w, hit) {
    const sub = w.data.subkind || '';
    const levelScale = 1 + 0.22 * ((w.data.level || 1) - 1);
    const scale = clamp(Math.sqrt(w.data.damage || 0.5) * 9 * levelScale, 5, 26);
    const wet = sub === 'torpedo' || sub === 'depthCharge' || sub === 'mine';
    this.addAnimation(wet ? 'splash' : 'explosion', w.pos, wet ? w.altitude || 0 : (w.altitude || 0), scale);
    if (!wet || hit) this.addAnimation('explosion', w.pos, w.altitude || 0, scale * 0.75);
    // a few sparks / spray particles
    const n = 5;
    for (let i = 0; i < n; i++) {
      this.particles.push({
        position: [w.pos[0], w.pos[1]],
        velocity: [Math.cos(i / n * TAU) * 9 * Math.random(), Math.sin(i / n * TAU) * 9 * Math.random()],
        color: wet ? 1.0 : -0.7,
        radius: 0.6 + Math.random() * 0.5,
        smoothness: 0.7,
        created: this.time,
      });
    }
    if (this.audio) {
      const p = this.player;
      const d = p ? Math.hypot(p.pos[0] - w.pos[0], p.pos[1] - w.pos[1]) : 0;
      const vol = AudioSprite.volumeAt(d) * (hit ? 1.0 : 0.6);
      if (vol > 0.02) this.audio.play(wet ? 'splash' : 'explosion_long', vol);
    }
  }

  checkHits() {
    const list = Array.from(this.entities.values());
    for (const w of list) {
      if (w.kind !== 'weapon' || w.dead) continue;
      for (const b of list) {
        if (b === w || b.dead) continue;
        if (b.kind !== 'boat' && b.kind !== 'obstacle') continue;
        if (b.id === w.owner) continue;
        // swept test against the oriented hull box: no more "explodes a length/2 short"
        const hl = (b.data.length || 1) * 0.5, hw = (b.data.width || 1) * 0.5;
        const cs = Math.cos(b.direction), sn = Math.sin(b.direction);
        const dx = b.pos[0] - w.pos[0], dy = b.pos[1] - w.pos[1];
        const d2 = dx * dx + dy * dy;
        const margin = Math.max(1.0, (w.data.width || 0.5) * 0.5 + 0.8);
        const toLocal = (q) => {
          const ox = q[0] - b.pos[0], oy = q[1] - b.pos[1];
          return [ox * cs + oy * sn, -ox * sn + oy * cs];
        };
        const p0 = toLocal(w.prevPos || w.pos);
        const p1 = toLocal(w.pos);
        if (segmentHitsBox(p0, p1, hl, hw, margin)) {
          // altitude overlap (entity.rs altitude_overlap_margin)
          const margin = (w.data.subkind === 'torpedo' || w.data.subkind === 'depthCharge') ? 1.5 : 1.0;
          if (Math.abs((w.altitude || 0) - (b.altitude || 0)) > margin) continue;
          const isSub = b.data.subkind === 'submarine' && (b.altitude || 0) < -1;
          const torpedo = w.data.subkind === 'torpedo';
          const bR2 = Math.pow(Math.max(b.data.length || 1, b.data.width || 1) * 0.5, 2);
          const mult = collisionMultiplier(d2, bR2, isSub);
          const resist = 1 - (b.data.torpedoResistance || 0) * (torpedo ? 1 : 0);
          // A level-1 torpedo is much weaker than a high-level one. Upstream keeps the flat
          // data values; we scale by the weapon's level so upgrades are felt.
          const levelScale = 1 + 0.22 * ((w.data.level || 1) - 1);
          const dmg = (w.data.damage || 1) * levelScale * mult * resist * this.protection(b);
          b.hp -= dmg;
          w.hitBoat = true;
          b.lastHitBy = { owner: w.owner, weapon: w.typeKey };
          b.lastDamage = this.time;
          if (this.debugStats) this.debugStats.hits++;
          if (this.audio) {
            const dist = this.player ? Math.hypot(this.player.pos[0] - b.pos[0], this.player.pos[1] - b.pos[1]) : 0;
            this.audio.play('impact', AudioSprite.volumeAt(dist));
          }
          this.remove(w);
          if (b.hp <= 0) this.kill(b, w.owner, w.typeKey);
          break;
        }
      }
    }
  }

  checkPickups() {
    // every boat picks loot up, not just the player
    for (const boat of Array.from(this.entities.values())) {
      if (boat.kind !== 'boat' || boat.dead) continue;
      this.collectFor(boat);
    }
  }

  collectFor(boat) {
    const p = boat;
    for (const e of Array.from(this.entities.values())) {
      if (e.kind !== 'collectible') continue;
      const r = (e.data.length || 2) * 0.55 + (p.data.length || 10) * 0.5;
      const dx = p.pos[0] - e.pos[0], dy = p.pos[1] - e.pos[1];
      if (dx * dx + dy * dy < r * r) {
        // Barrel 1 (+1 for tankers), Coin 10, Crate 2, Scrap 2
        const isTanker = p.data.subkind === 'tanker';
        const award = e.typeKey === 'barrel' ? 1 + (isTanker ? 1 : 0)
          : e.typeKey === 'coin' ? COIN_VALUE
          : e.typeKey === 'crate' ? 2
          : e.typeKey === 'scrap' ? 2 : 0;
        if (p.isPlayer) this.score += award;
        else p.score = (p.score || 0) + award;
        if (p.isPlayer) {
          // pickup effect: a small sparkle burst + floating score
          this.addAnimation('splash', e.pos, 0.5, Math.max(3, (e.data.length || 2) * 2.5));
          for (let k = 0; k < 4; k++) {
            this.particles.push({
              position: e.pos.slice(),
              velocity: [Math.cos(k / 4 * TAU) * 6 * Math.random(), Math.sin(k / 4 * TAU) * 6 * Math.random()],
              color: 1.0, radius: 0.5, smoothness: 0.8, created: this.time,
            });
          }
          this.showScorePopup(e.pos, award);
        }
        const heal = (p.data.length > 200) ? 3.0 : (p.data.length > 100) ? 2.0 : 1.0;
        p.hp = Math.min(p.maxHp, p.hp + heal * 1.5);
        this.remove(e);
      }
    }
  }

  kill(e, killerId, weaponType) {
    if (e.dead) return;
    if (e.kind === 'boat') this.dropLoot(e, killerId);
    // kill feed: tell the player who sank whom
    if (!e.isPlayer && killerId && this.player && killerId === this.player.id) {
      this.addChat('Server', 'You sank ' + (e.name || e.data.label || 'a ship') +
        (weaponType ? ' with ' + this.weaponLabel(weaponType) : ''));
    }
    if (this.debugStats) this.debugStats.kills++;
    if (this.debugStats && this._logKills && !e.isPlayer && killerId) {
      console.log('BOTKILL ' + e.typeKey + ' by ' + killerId);
    }
    for (let i = 0; i < 36; i++) {
      const v = genRadius(10.0);
      this.particles.push({ position: e.pos.slice(), velocity: v, color: -1.0, radius: 1.6, smoothness: 0.6, created: this.time });
    }
    this.remove(e);
    if (e.isPlayer) {
      const hit = e.lastHitBy || null;
      const reason = this.deathReason(hit ? hit.owner : killerId, hit ? hit.weapon : weaponType);
      this.addChat('Server', reason);
      // sinking wreck + explosion; the camera stays where the ship died
      this.wrecks.push({
        pos: e.pos.slice(), direction: e.direction,
        sprite: e.spriteName, uvs: e.uvs, aspect: e.aspect,
        dims: [e.data.length || 10, e.data.width || 5],
        height: e.height, age: 0, duration: 1.8,
      });
      this.addAnimation('explosion', e.pos, 0.3, clamp(Math.sqrt(e.data.damage || 1) * 14, 14, 60));
      this.addAnimation('splash', e.pos, 0.2, clamp(Math.sqrt(e.data.damage || 1) * 12, 12, 50));
      if (this.audio) this.audio.play('explosion_long', 0.9);
      this.lastDeathMsg = reason;
      this.showDeathBanner(reason);
      this.state = 'dead';
      this.player = null;
      this.selectedArmament = null;
      this.buildShipMenu();
      document.body.classList.remove('playing');
      const menu = document.getElementById('menu');
      const playBtn = document.getElementById('play-btn');
      if (playBtn) playBtn.textContent = 'Respawn';
      // (buildShipMenu rebuilt the menu, so write the reason after it)
      const reasonEl = document.getElementById('death-reason');
      if (reasonEl) reasonEl.textContent = reason;
      // let the explosion/sinking play before the respawn screen shows up
      setTimeout(() => { menu.style.display = 'flex'; }, 1800);
    } else if (killerId) {
      const killer = this.entities.get(killerId);
      const award = Math.round((e.data.level || 1) * 100);
      if (killer && !killer.isPlayer) killer.score = (killer.score || 0) + award;
      else if (killer && killer.isPlayer) this.score += award;
    }
    if (e.kind === 'boat' && !e.isPlayer) {
      setTimeout(() => { if (this.state === 'playing') this.spawnBot(Math.floor(Math.random() * 10)); }, 4000);
    }
  }

  // EntityType::loot(): boats drop scrap/barrels/crates/coins based on length and kind.
  dropLoot(e, killerId) {
    const MAX_LOOT = 700;
    const lootList = [];
    for (const x of this.entities.values()) if (x.kind === 'collectible') lootList.push(x);
    // Soft cap: recycle the oldest loot rather than dropping nothing for a fresh kill.
    if (lootList.length >= MAX_LOOT) {
      lootList.sort((a, b) => (a.created || 0) - (b.created || 0));
      for (let i = 0; i < lootList.length - MAX_LOOT + 8; i++) {
        const old = lootList[i];
        old.dead = true;
        this.entities.delete(old.id);      // silently recycle (no collect sound)
      }
    }
    const d = e.data;
    if (d.kind !== 'boat') return;
    const score = this.score;
    // natural deaths (no killer) also scatter coins
    const coinAmount = killerId ? 0 : Math.min(200, Math.floor(score / 4 / COIN_VALUE));
    let lootAmount = Math.floor((d.length || 1) * 0.25 * (Math.random() * 0.1 + 0.9));
    const table = d.subkind === 'pirate' ? ['crate', 'coin']
      : d.subkind === 'tanker' ? ['scrap', 'barrel']
      : (e.typeKey === 'olympias' ? ['crate'] : ['scrap']);

    const spawn = (typeKey, spread) => {
      if (!this.entitiesData[typeKey]) return;
      // world_spawn::spawn_here_or_nearby — keep loot in water
      let px = e.pos[0], py = e.pos[1];
      for (let attempt = 0; attempt < 8; attempt++) {
        const a = Math.random() * TAU, r = Math.random() * spread;
        px = e.pos[0] + Math.cos(a) * r;
        py = e.pos[1] + Math.sin(a) * r;
        if (!isLand(px, py)) break;
      }
      if (isLand(px, py)) return;
      const t = this.makeEntity(typeKey, '');
      t.pos = [px, py];
      t.created = this.time;
      t.direction = Math.random() * TAU;
      // lifespan plus up to 25% random extra, as upstream does
      t.lifespan = (t.data.lifespan || 60) * (1 + Math.random() * 0.25);
      t.height = 0.5;
      this.entities.set(t.id, t);
    };

    const spread = Math.max(4, (d.radius || (d.length || 10) * 0.5) * 0.6);
    for (let i = 0; i < lootAmount; i++) {
      spawn(table[Math.floor(Math.random() * table.length)], spread);
    }
    for (let i = 0; i < coinAmount; i++) spawn('coin', spread);
  }

  // entity_extension.rs spawn_protection(): 0 -> 1 over the protection window
  protection(e) {
    if (!e.protectionDuration) return 1;
    return clamp((this.time - e.protectionStart) / e.protectionDuration, 0, 1);
  }

  weaponLabel(typeKey) {
    const d = typeKey && this.entitiesData[typeKey];
    return d ? (d.label || typeKey) : (typeKey || '');
  }

  deathReason(killerId, weaponType) {
    const w = weaponType ? ' (' + this.weaponLabel(weaponType) + ')' : '';
    if (!killerId) return 'You ran aground';
    const k = this.entities.get(killerId);
    if (k && (k.kind === 'boat' || k.kind === 'aircraft')) {
      const who = (k.name || 'an enemy') + ' (' + (k.data.label || k.typeKey) + ')';
      return 'Sunk by ' + who + w;
    }
    return 'You were destroyed' + w;
  }

  // tiny "+2" floating text when collecting loot
  showScorePopup(pos, amount) {
    // the offline simulation runs before the first frame, so there is no view matrix yet
    if (!amount || !this.renderer || !this.renderer._view) return;
    const el = document.createElement('div');
    el.className = 'score-popup';
    el.textContent = '+' + amount;
    document.body.appendChild(el);
    const toScreen = (p) => {
      const view = this.renderer._view;
      const x = view[0] * p[0] + view[3] * p[1] + view[6];
      const y = view[1] * p[0] + view[4] * p[1] + view[7];
      return [(x + 1) / 2 * window.innerWidth, (1 - y) / 2 * window.innerHeight];
    };
    const [sx, sy] = toScreen(pos);
    el.style.left = sx + 'px';
    el.style.top = sy + 'px';
    requestAnimationFrame(() => { el.style.transform = 'translate(-50%, -140%)'; el.style.opacity = '0'; });
    setTimeout(() => el.remove(), 900);
  }

  showDeathBanner(text) {
    const el = document.getElementById('death-banner');
    if (!el) return;
    el.textContent = text;
    el.style.opacity = '1';
    el.style.transform = 'translate(-50%, -50%) scale(1.05)';
    clearTimeout(this._bannerTimer);
    // held by a timer (not a CSS animation) so it also shows under virtual time
    this._bannerTimer = setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translate(-50%, -50%) scale(1)';
    }, 1200);
  }

  remove(e) {
    if (e.dead) return;
    e.dead = true;
    this.entities.delete(e.id);
    if (e.kind === 'collectible') {
      if (this.audio) {
        const dist = this.player ? Math.hypot(this.player.pos[0] - e.pos[0], this.player.pos[1] - e.pos[1]) : 0;
        this.audio.play('collect', AudioSprite.volumeAt(dist));
      }
    } else {
      this.onContactLost(e);
    }
  }

  // animation.rs Animation
  addAnimation(name, position, altitude, scale) {
    const anim = this.sheet.animations[name];
    if (!anim) return;
    this.animations.push({
      name, position: position.slice(),
      altitude: altitude || 0, scale: scale || 10, startTime: this.time,
    });
  }

  // interpolated_contact.rs play_lost_contact_audio_and_animations()
  onContactLost(e) {
    const d = e.data;
    // every weapon detonates with its own little effect (hit, mine trigger or expiry)
    if (d.kind === 'weapon') { this.weaponExplosion(e, !!(e.hitBoat)); return; }
    const dist = this.player ? Math.hypot(this.player.pos[0] - e.pos[0], this.player.pos[1] - e.pos[1]) : 0;
    const vol = Math.min(0.25, AudioSprite.volumeAt(dist));
    if (this.audio) {
      if (d.kind === 'boat' || d.kind === 'aircraft') this.audio.play('explosion_long', vol);
      else this.audio.play('explosion_short', vol);
    }
    let name = 'splash';
    if (d.kind === 'weapon') {
      name = ['missile', 'sam', 'rocket', 'rocketTorpedo', 'shell'].includes(d.subkind)
        ? 'explosion' : 'splash';
    }
    const scale = clamp(Math.sqrt(d.damage || 1) * 10, 5, 40);
    this.addAnimation(name, e.pos, 0.2, scale);
  }

  explode(pos, count) {
    this.addAnimation('explosion', pos, 0.3, 24);
    for (let i = 0; i < count; i++) {
      const v = genRadius(10.0);
      this.particles.push({
        position: pos.slice(), velocity: v,
        color: -1.0, radius: 1.6, smoothness: 0.6, created: this.time,
      });
    }
  }

  // ---- rendering ----
  loop(now) {
    const dt = Math.min((now - (this.lastTime || now)) / 1000, 0.1);
    this.lastTime = now;
    this.fps = this.fps * 0.9 + (1 / Math.max(dt, 0.0001)) * 0.1;
    try { this.update(dt); this.render(); } catch (err) {
      console.error(err);
      if (!this._errShown) {
        this._errShown = true;
        const pre = document.createElement('pre');
        pre.style.cssText = 'position:fixed;top:0;left:0;color:#f88;background:#000a;padding:8px;z-index:9999;font-size:12px;white-space:pre-wrap';
        pre.textContent = 'runtime error: ' + (err && err.stack || err);
        document.body.appendChild(pre);
      }
    }
    requestAnimationFrame((t) => this.loop(t));
  }

  render() {
    const r = this.renderer;
    if (!r) return;
    const zoom = r.aspect > 1 ? this.interpolatedZoom * r.aspect : this.interpolatedZoom;
    const sun = r._sun();
    const sprites = [];
    const casters = [];   // hulls drawn into the shadow map

    for (const e of this.entities.values()) {
      const dims = [e.data.length || 10, e.data.width || 5];
      const isBoat = e.kind === 'boat' || e.kind === 'obstacle';
      const isWeapon = e.kind === 'weapon' || e.kind === 'decoy';
      // boats sit on the water, weapons/aircraft at their altitude (entity.rs altitude)
      const alt = isBoat ? e.height : (isWeapon || e.kind === 'aircraft') ? (e.altitude || 0) + 0.6 : 1.0;

      const submerged = isBoat && (e.altitude || 0) < -1;
      if (isBoat && !submerged) {
        casters.push({ pos: e.pos, direction: e.direction,
          length: e.data.length || 10, width: e.data.width || 5,
          altitude: alt * (parseFloat(new URLSearchParams(location.search).get('bigshadow') || '1')) });
      }
      if (isBoat && !submerged && sun[2] > 0.0001) {
        // soft contact shadow under the hull (the shadow map also receives the hull)
        const disp = [-sun[0] / sun[2] * alt, -sun[1] / sun[2] * alt];
        sprites.push({
          sprite: e.spriteName, uvs: e.uvs, aspect: e.aspect,
          center: [e.pos[0] + disp[0], e.pos[1] + disp[1]],
          dimensions: dims, angle: e.direction,
          alpha: 0.0, altitude: 0, height: 0, sortKey: -1,
        });
      }

      sprites.push({
        sprite: e.spriteName, uvs: e.uvs, aspect: e.aspect,
        center: e.pos, dimensions: dims, angle: e.direction,
        alpha: submerged ? 0.45 : 1.0, altitude: alt, height: e.height,
        sortKey: submerged ? -0.5 : alt,
      });

      // turrets & external armaments as child sprites (game.rs new_child_entity)
      if (e.kind === 'boat') {
        const data = e.data;
        const c = Math.cos(e.direction), s = Math.sin(e.direction);
        const childAt = (tType, fwd, side, relDir, extra) => {
          const info = this.spriteIndex[String(tType).toLowerCase()];
          const cd = this.entitiesData[String(tType).toLowerCase()] ||
                     this.entitiesData[tType && tType[0].toLowerCase() + String(tType).slice(1)];
          if (!info) return;
          const wx = e.pos[0] + c * fwd - s * side;
          const wy = e.pos[1] + s * fwd + c * side;
          const h = deckHeight(cd || { length: 5, width: 5 });
          sprites.push({
            sprite: info.name, uvs: info.uvs, aspect: info.aspect,
            center: [wx, wy],
            dimensions: [(cd && cd.length) || 5, (cd && cd.width) || 2],
            angle: e.direction + relDir,
            alpha: 1.0, altitude: e.height + h, height: h, sortKey: e.height + h,
          });
        };
        for (let i = 0; i < (data.turrets || []).length; i++) {
          const t = data.turrets[i];
          if (!t || !t.type) continue;
          childAt(t.type, t.positionForward, t.positionSide, e.turretAngles[i] || 0);
        }
        for (let i = 0; i < (data.armaments || []).length; i++) {
          const a = data.armaments[i];
          if (!a || !a.type || a.hidden || a.vertical || !a.external) continue;
          childAt(a.type, a.positionForward, a.positionSide, a.angle || 0);
        }
      }
    }

    // sinking wreck (death animation): sinks, shrinks and fades
    for (const w of this.wrecks) {
      const t = Math.min(1, w.age / w.duration);
      sprites.push({
        sprite: w.sprite, uvs: w.uvs, aspect: w.aspect,
        center: w.pos,
        dimensions: [w.dims[0] * (1 - 0.3 * t), w.dims[1] * (1 - 0.3 * t)],
        angle: w.direction + t * 0.15,
        alpha: Math.max(0, 1 - t * t),
        altitude: -6 * t, height: Math.max(0.5, w.height * (1 - t)),
        sortKey: 2 + t,
      });
    }

    // sprite-sheet animations (explosion / splash), animation.rs frame() at 35 fps
    for (const a of this.animations) {
      const frames = this.sheet.animations[a.name];
      const frame = Math.min(frames.length - 1, Math.floor((this.time - a.startTime) * ANIMATION_FPS));
      const f = frames[frame];
      if (!f) continue;
      sprites.push({
        sprite: a.name, uvs: f.uvs, aspect: f.aspect,
        center: a.position, dimensions: [a.scale, a.scale],
        angle: 0, alpha: 1, altitude: 3 + a.altitude, height: 3 + a.altitude,
        sortKey: 3 + a.altitude,
      });
    }

    // vegetation
    const TSCALE = 25.0, TOFF = 512;
    const vcx = Math.floor(this.camera[0] / TSCALE + TOFF);
    const vcy = Math.floor(this.camera[1] / TSCALE + TOFF);
    const dw = Math.max(Math.ceil(zoom / TSCALE), 6) * 2 + 13;
    const dh = Math.max(Math.ceil((zoom / r.aspect) / TSCALE), 6) * 2 + 13;
    for (const v of generateVegetation(vcx, vcy, dw, dh, this.spriteIndex, this.entitiesData)) {
      sprites.push(v);
    }

    sprites.sort((a, b) => a.sortKey - b.sortKey);
    r.beginFrame(this.camera, zoom, this.time, casters);
    r.drawTrails(this.trailDrawList());

    // red warning triangles over incoming weapons (torpedoes/missiles are tiny at range)
    const markers = [];
    const p0 = this.player;
    if (p0) {
      const range = (p0.data.sensors && p0.data.sensors.visual ? p0.data.sensors.visual.range : 700) * 1.25;
      const pulse = 0.75 + 0.25 * Math.sin(this.time * 6);
      for (const e of this.entities.values()) {
        if (e.kind !== 'weapon' || e.dead) continue;
        if (e.data.subkind === 'mine') continue;
        const own = e.owner === p0.id;
        const dist = Math.hypot(e.pos[0] - p0.pos[0], e.pos[1] - p0.pos[1]);
        if (dist > range && !own) continue;
        markers.push({
          pos: e.pos,
          offsetY: (e.data.length || 2) * 0.6 + 6,
          sizePx: 11,
          // own torpedoes/missiles are green, hostile ones red
          color: own ? [0.35, 1.0, 0.45] : [1.0, 0.15, 0.12],
          alpha: own ? 0.75 : 0.55 + 0.45 * pulse,
        });
      }
    }
    r.drawSprites(sprites);
    r.drawMarkers(markers);
    r.drawParticles(this.particles, [7.0, 1.5], this.time, 0);
    r.endFrame();
    this.renderMinimap();
  }

  renderMinimap() {
    const ctx = this.minimapCtx;
    const size = this.minimap.width;
    const range = 1500;
    const scale = size / (range * 2);
    const now = performance.now();
    if (!this.minimapCache || now - this.minimapCache > 250) {
      this.minimapCache = now;
      const img = ctx.createImageData(size, size);
      for (let py = 0; py < size; py++) {
        for (let px = 0; px < size; px++) {
          const wx = this.camera[0] + (px - size / 2) / scale;
          const wy = this.camera[1] - (py - size / 2) / scale;
          const b = terrainByte(wx, wy);
          let rr, gg, bb;
          if (b >= 160) { rr = 79; gg = 122; bb = 63; }
          else if (b >= 128) { rr = 156; gg = 138; bb = 98; }
          else if (b >= 96) { rr = 29; gg = 74; bb = 114; }
          else { rr = 18; gg = 44; bb = 70; }
          const o = (py * size + px) * 4;
          img.data[o] = rr; img.data[o + 1] = gg; img.data[o + 2] = bb; img.data[o + 3] = 255;
        }
      }
      this.minimapTerrain = img;
    }
    if (this.minimapTerrain) ctx.putImageData(this.minimapTerrain, 0, 0);
    // ---- radar overlay ----
    const p = this.player;
    const sensors = (p && p.data.sensors) || {};
    const visualRange = sensors.visual ? sensors.visual.range : 0;
    const sonarRange = sensors.sonar ? sensors.sonar.range : 0;
    const radarRange = sensors.radar ? sensors.radar.range : 0;

    if (p) {
      // sensor range rings: visual solid, sonar/radar dashed
      const rings = [];
      if (visualRange > 0) rings.push([visualRange, 'rgba(255,255,255,0.22)', []]);
      if (sonarRange > 0) rings.push([sonarRange, 'rgba(120,220,255,0.30)', [6, 6]]);
      if (radarRange > 0) rings.push([radarRange, 'rgba(255,210,120,0.30)', [3, 5]]);
      for (const [range, color, dash] of rings) {
        const rad = range * scale;
        if (rad > size * 0.72) continue;
        ctx.beginPath();
        ctx.setLineDash(dash);
        ctx.strokeStyle = color;
        ctx.arc(size / 2, size / 2, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // active sensor sweep
      if (p.active) {
        const sweep = (this.time * 1.6) % (Math.PI * 2);
        const rr = Math.min(size * 0.5, Math.max(sonarRange, radarRange, visualRange) * scale);
        const grad = ctx.createLinearGradient(size / 2, size / 2,
          size / 2 + Math.cos(sweep) * rr, size / 2 - Math.sin(sweep) * rr);
        grad.addColorStop(0, 'rgba(120,255,160,0.45)');
        grad.addColorStop(1, 'rgba(120,255,160,0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(size / 2, size / 2);
        ctx.lineTo(size / 2 + Math.cos(sweep) * rr, size / 2 - Math.sin(sweep) * rr);
        ctx.stroke();
        ctx.lineWidth = 1;
      }

      // player marker (triangle pointing along the heading)
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      const a = p.direction;
      ctx.moveTo(size / 2 + Math.cos(a) * 5, size / 2 - Math.sin(a) * 5);
      ctx.lineTo(size / 2 + Math.cos(a + 2.4) * 4, size / 2 - Math.sin(a + 2.4) * 4);
      ctx.lineTo(size / 2 + Math.cos(a - 2.4) * 4, size / 2 - Math.sin(a - 2.4) * 4);
      ctx.closePath();
      ctx.fill();
    }

    for (const e of this.entities.values()) {
      const px = size / 2 + (e.pos[0] - this.camera[0]) * scale;
      const py = size / 2 - (e.pos[1] - this.camera[1]) * scale;
      if (px < 0 || px > size || py < 0 || py > size) continue;
      if (e.isPlayer) continue;
      // contacts are only plotted inside the widest sensor range
      if (p) {
        const far = Math.max(visualRange, sonarRange, radarRange);
        if (far > 0) {
          const d = Math.hypot(e.pos[0] - p.pos[0], e.pos[1] - p.pos[1]);
          if (d > far) continue;
        }
      }
      ctx.fillStyle = e.kind === 'weapon' ? '#ffcc00'
        : e.kind === 'collectible' ? '#7fe7ff'
        : e.kind === 'obstacle' ? '#c8c8c8'
        : e.kind === 'decoy' ? '#9cff9c' : '#ff5555';
      ctx.fillRect(px - 1.5, py - 1.5, 3, 3);
      // heading tick
      if (e.kind === 'boat' || e.kind === 'aircraft') {
        ctx.fillRect(px + Math.cos(e.direction) * 3 - 0.5, py - Math.sin(e.direction) * 3 - 0.5, 2, 2);
      }
    }
  }

  // audio.rs Mk48Game::play_music — pick the highest-priority track for the situation
  updateMusic() {
    if (!this.enabledMusic) return;
    const p = this.player;
    if (!p || this.state !== 'playing') return;
    if (this.time - (this._musicCheck || 0) < 0.5) return;
    this._musicCheck = this.time;

    let dodge = false, intense = false;
    for (const e of this.entities.values()) {
      if (e.dead) continue;
      const dx = e.pos[0] - p.pos[0], dy = e.pos[1] - p.pos[1];
      const d2 = dx * dx + dy * dy;
      if (e.kind === 'weapon' && e.owner !== p.id) {
        if (d2 < 260 * 260) { dodge = true; break; }
        if (d2 < 900 * 900) intense = true;
      } else if (e.kind === 'boat' && e.id !== p.id) {
        if (d2 < 800 * 800) intense = true;
      }
    }
    if (dodge) {
      if (this._logKills) console.log('MUSIC dodge');
      if (this.audio && this.audio.ready) this.audio.play_music('dodge');
    } else if (intense) {
      if (this._logKills) console.log('MUSIC intense');
      if (this.audio && this.audio.ready) this.audio.play_music('intense');
    }
  }

  // debug: show the layout metrics in the status line (?debuginfo=1)
  debugInfoSuffix() {
    if (location.search.indexOf('debuginfo') < 0) return '';
    const c = document.getElementById('game-canvas');
    return ' | win=' + window.innerWidth + 'x' + window.innerHeight +
           ' dpr=' + (window.devicePixelRatio || 1) +
           ' canvas=' + c.width + 'x' + c.height +
           ' touch=' + (this.isTouch ? 1 : 0);
  }

  // status_overlay.rs — label, speed in knots, bearing, cardinal, position, fps
  updateStatusLine() {
    const p = this.player;
    if (!p) return;
    const label = (p.data.label || p.typeKey).replace(/ /g, '\u00A0');
    const knots = (p.velSpeed * KNOTS_SCALE).toFixed(1).padStart(5, '\u00A0');
    const bearing = String(toBearing(p.direction)).padStart(3, '\u00A0');
    const pos = fmtPosition(p.pos[0], p.pos[1]);
    // phones get the compact form: no cardinal, position or fps
    document.getElementById('status-line').textContent = this.isTouch && !this.debugInfoSuffix()
      ? label + ' ' + knots + 'kn ' + bearing + '°'
      : label + ' ' + knots + 'kn ' + bearing + '° [' + toCardinal(p.direction) + '] ' + pos +
        ' ' + this.fps.toFixed(1).padStart(5, '\u00A0') + ' fps' + this.debugInfoSuffix();
  }

  // status_overlay.rs — one button per armament group, with a sprite icon and ready/total
  updateArmaments() {
    const p = this.player;
    if (!p) return;
    const groups = groupArmaments(p.data, (i) => {
      const a = p.data.armaments[i];
      const g = p.groups && p.groups[String(a.type).toLowerCase()];
      return g ? g.ready > 0 : true;
    }).map(g => {
      const st = p.groups && p.groups[g.type];
      return { type: g.type, total: g.total, ready: st ? st.ready : g.ready };
    });
    const atlasW = 4096, atlasH = 2048;
    const ICON_W = 70, ICON_H = 26;
    let html = groups.map(g => {
      // A gun's own sprite is the shell (a handful of pixels); show its turret instead.
      let iconKey = g.type;
      const firstArm = (p.data.armaments || []).find(a => String(a.type).toLowerCase() === g.type);
      if (firstArm && firstArm.turret !== undefined && firstArm.turret !== null &&
          p.data.turrets && p.data.turrets[firstArm.turret]) {
        const turretType = p.data.turrets[firstArm.turret].type;
        if (turretType) iconKey = String(turretType).toLowerCase();
      }
      let info = this.spriteIndex[iconKey];
      if (info) {
        const u0 = info.uvs;
        const wpx = (Math.max(u0[0][0], u0[2][0]) - Math.min(u0[0][0], u0[2][0])) * 4096;
        const hpx = (Math.max(u0[0][1], u0[2][1]) - Math.min(u0[0][1], u0[2][1])) * 2048;
        if (iconKey !== g.type && (wpx < 4 || hpx < 4)) info = this.spriteIndex[g.type];
      }
      const label = (this.entitiesData[g.type] && this.entitiesData[g.type].label) || g.type;
      const selected = this.selectedArmament === g.type ? ' selected' : '';
      const empty = g.ready === 0 ? ' empty' : '';
      let icon = '';
      if (info) {
        const u = info.uvs;
        const x0 = Math.min(u[0][0], u[2][0]) * atlasW, x1 = Math.max(u[0][0], u[2][0]) * atlasW;
        const y0 = Math.min(u[0][1], u[2][1]) * atlasH, y1 = Math.max(u[0][1], u[2][1]) * atlasH;
        const w = x1 - x0, h = y1 - y0;
        const scale = Math.min(ICON_W / w, ICON_H / h);
        icon = '<div class="icon" style="width:' + Math.round(w * scale) + 'px;height:' + Math.round(h * scale) + 'px;' +
          'background-image:url(data/sprites_webgl.png);' +
          'background-size:' + (atlasW * scale) + 'px ' + (atlasH * scale) + 'px;' +
          'background-position:' + (-x0 * scale) + 'px ' + (-y0 * scale) + 'px;"></div>';
      } else {
        icon = '<div class="icon">' + label + '</div>';
      }
      return '<div class="armament' + selected + empty + '" data-type="' + g.type + '" title="' + label + '">' +
        icon + '<span class="count">' + g.ready + '/' + g.total + '</span></div>';
    }).join('');
    // extra buttons: Surface (submarines) and Radar/Sonar (active sensors)
    let extra = '';
    if (p.data.subkind === 'submarine') {
      extra += '<div class="armament' + (p.submerge ? '' : ' selected') +
        '" data-action="submerge" title="Surface / dive"><div class="icon action">' +
        (p.submerge ? 'Dive' : 'Surface') + '</div></div>';
    }
    const sensors = p.data.sensors || {};
    if ((sensors.radar && sensors.radar.range > 0) || (sensors.sonar && sensors.sonar.range > 0)) {
      const label = (sensors.radar && sensors.radar.range > 0) ? 'Radar' : 'Sonar';
      extra += '<div class="armament' + (p.active ? ' selected' : '') +
        '" data-action="active" title="Active sensor"><div class="icon action">' +
        label + '</div></div>';
    }
    html += extra;

    const bar = document.getElementById('armaments');
    if (bar.dataset.signature !== html) {
      bar.dataset.signature = html;
      bar.innerHTML = html;
      bar.querySelectorAll('.armament').forEach(el => {
        el.onclick = () => {
          if (el.dataset.action === 'submerge') {
            if (this.player) this.player.submerge = !this.player.submerge;
            return;
          }
          if (el.dataset.action === 'active') {
            if (this.player) this.player.active = !this.player.active;
            return;
          }
          const t = el.dataset.type;
          this.selectedArmament = this.selectedArmament === t ? null : t;
        };
      });
    }
  }

  // upgrade_overlay.rs — ShipMenu of ships above the current level + progress meter
  updateUpgrade() {
    const p = this.player;
    if (!p) return;
    const level = p.data.level || 1;
    const curScore = levelToScore(level);
    const nextScore = levelToScore(level + 1);
    const progress = clamp((this.score - curScore) / Math.max(1, nextScore - curScore - 0.1), 0, 1);
    document.getElementById('upgrade-fill').style.width = (progress * 100).toFixed(1) + '%';
    document.getElementById('upgrade-label').textContent =
      level + 1 <= MAX_BOAT_LEVEL
        ? Math.round(progress * 100) + '% to level ' + (level + 1)
        : 'max level';
  }

  // game.rs draws names and (when damaged) health bars in world space above each ship
  updateWorldLabels() {
    const r = this.renderer;
    if (!r || !this.player) return;
    const zoom = r.aspect > 1 ? this.interpolatedZoom * r.aspect : this.interpolatedZoom;
    const W = r.width, H = r.height;
    const dpr = W / window.innerWidth;
    const host = document.getElementById('world-labels');
    const seen = new Set();
    for (const e of this.entities.values()) {
      if (e.kind !== 'boat' && e.kind !== 'aircraft') continue;
      const vx = (e.pos[0] - this.camera[0]) / zoom;
      const vy = (e.pos[1] - this.camera[1]) * r.aspect / zoom;
      const sx = (vx * 0.5 + 0.5) * W / dpr;
      const sy = (1 - (vy * 0.5 + 0.5)) * H / dpr;
      if (sx < -100 || sx > W / dpr + 100 || sy < -60 || sy > H / dpr + 60) continue;
      seen.add(e.id);
      let el = this.labelEls.get(e.id);
      if (!el) {
        el = document.createElement('div');
        el.className = 'ship-label';
        host.appendChild(el);
        this.labelEls.set(e.id, el);
      }
      if ((e.altitude || 0) < -1) { el.style.opacity = '0.5'; } else { el.style.opacity = '1'; }
      const dmg = e.hp < e.maxHp && (e.altitude || 0) >= -1;
      const health = Math.max(0, e.hp / e.maxHp);
      const width = Math.max(40, e.data.length * this.pixelPerMeter(zoom) * 0.12 * 1.0);
      el.style.left = sx + 'px';
      el.style.top = (sy - 10) + 'px';
      const dbg = this.debugLabels ? ' [' + e.typeKey + ']' : '';
      el.innerHTML = (e.name || '') + dbg +
        (dmg ? '<div class="bar" style="width:' + Math.round(Math.min(160, width)) + 'px">' +
               '<i style="width:' + (health * 100).toFixed(0) + '%"></i></div>' : '');
    }
    for (const [id, el] of Array.from(this.labelEls)) {
      if (!seen.has(id)) { el.remove(); this.labelEls.delete(id); }
    }
  }

  pixelPerMeter(zoom) {
    return (this.renderer.width / (2 * zoom));
  }

  updateHud() {
    const p = this.player;
    if (!p) return;
    this.updateStatusLine();
    this.updateArmaments();
    this.updateUpgrade();
    this.updateWorldLabels();

    const rows = [{ name: p.name, score: this.score, me: true }];
    for (const e of this.entities.values()) {
      if (e.kind === 'boat' && !e.isPlayer) rows.push({ name: e.name, score: Math.round(e.score || 0) });
    }
    rows.sort((a, b) => b.score - a.score);
    document.getElementById('leaderboard-list').innerHTML = rows.slice(0, 10).map((r2, i) =>
      '<div class="leaderboard-entry' + (r2.me ? ' me' : '') + '"><span class="leaderboard-name">' +
      (i + 1) + '. ' + r2.name + '</span><span class="leaderboard-score">' + r2.score + '</span></div>').join('');
  }

  addChat(from, text) {
    const box = document.getElementById('chat-messages');
    const el = document.createElement('div');
    el.className = 'chat-msg';
    el.innerHTML = '<span class="player">' + from + ':</span> ' +
      String(text).replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
    box.appendChild(el);
    box.scrollTop = box.scrollHeight;
    while (box.children.length > 40) box.removeChild(box.firstChild);
  }
}

const game = new Game();
window.game = game;   // handy for debugging and for the CDP-driven mobile tests
game.init().then(() => console.log('mk48.io client ready'))
  .catch(e => {
    console.error('init failed', String((e && e.stack) || e).replace(/\n/g, ' | '));
    document.body.innerHTML = '<pre style="color:#f88;padding:20px;white-space:pre-wrap">' + e + '</pre>';
  });
