// FAITHFUL PORT of mk48 server/src/noise.rs + noise-0.7 SuperSimplex (2D).
// Matches the Rust original bit-for-bit (rand_xorshift 0.2 + rand 0.8.5 shuffle).
// SPDX-License-Identifier: AGPL-3.0-or-later

const NS_GRADIENT_DIAG = 0.7071067811865476;
const NS_TO_REAL_2D = -0.211324865405187;
const NS_TO_SIMPLEX_2D = 0.366025403784439;
const NS_NORM_2D = 1.0 / 0.05428295288661623;

// 4 regions * 8 entries: [latticeX, latticeY, realX, realY]
const NS_LATTICE = [
  0,0, 0.0,0.0,
  1,1, -0.577350269189626,-0.577350269189626,
  -1,0, 0.788675134594813,-0.211324865405187,
  0,-1, -0.211324865405187,0.788675134594813,
  0,0, 0.0,0.0,
  1,1, -0.577350269189626,-0.577350269189626,
  0,1, 0.211324865405187,-0.788675134594813,
  1,0, -0.788675134594813,0.211324865405187,
  0,0, 0.0,0.0,
  1,1, -0.577350269189626,-0.577350269189626,
  1,0, -0.788675134594813,0.211324865405187,
  0,-1, -0.211324865405187,0.788675134594813,
  0,0, 0.0,0.0,
  1,1, -0.577350269189626,-0.577350269189626,
  2,1, -1.366025403784439,-0.36602540378443904,
  1,0, -0.788675134594813,0.211324865405187,
  0,0, 0.0,0.0,
  1,1, -0.577350269189626,-0.577350269189626,
  -1,0, 0.788675134594813,-0.211324865405187,
  0,1, 0.211324865405187,-0.788675134594813,
  0,0, 0.0,0.0,
  1,1, -0.577350269189626,-0.577350269189626,
  0,1, 0.211324865405187,-0.788675134594813,
  1,2, -0.36602540378443904,-1.366025403784439,
  0,0, 0.0,0.0,
  1,1, -0.577350269189626,-0.577350269189626,
  1,0, -0.788675134594813,0.211324865405187,
  0,1, 0.211324865405187,-0.788675134594813,
  0,0, 0.0,0.0,
  1,1, -0.577350269189626,-0.577350269189626,
  2,1, -1.366025403784439,-0.36602540378443904,
  1,2, -0.36602540378443904,-1.366025403784439
];

function nsXorShiftNext(state) {
  const x = state[0];
  const t = (x ^ (x << 11)) >>> 0;
  const s1 = state[1], s2 = state[2], s3 = state[3];
  state[0] = s1; state[1] = s2; state[2] = s3;
  state[3] = (s3 ^ (s3 >>> 19) ^ (t ^ (t >>> 8))) >>> 0;
  return state[3];
}

function nsClz32(v) {
  if (v === 0) return 32;
  let n = 0; let x = v >>> 0;
  while ((x & 0x80000000) === 0) { x = (x << 1) >>> 0; n++; }
  return n;
}

// rand 0.8.5 Uniform::sample_single for u32 (zone based rejection sampling).
function nsGenRangeU32(state, ubound) {
  const range = ubound >>> 0;
  const lz = nsClz32(range);
  const zone = ((range << lz) - 1) >>> 0;
  for (;;) {
    const v = nsXorShiftNext(state);
    // 64-bit multiply: v * range
    const vHi = Math.floor(v / 65536), vLo = v % 65536;
    const rHi = Math.floor(range / 65536), rLo = range % 65536;
    const mid = vHi * rLo + vLo * rHi;
    const low = vLo * rLo;
    const lo = (low + (mid % 65536) * 65536) % 4294967296;
    const carry = Math.floor(low / 4294967296) + Math.floor(mid / 65536);
    const hi = (vHi * rHi + carry) % 4294967296;
    if (lo <= zone) return hi;
  }
}

function nsPermutationTable(seed) {
  const real = new Array(16).fill(0);
  real[0] = 1;
  for (let i = 1; i < 4; i++) {
    real[i*4] = seed & 0xff;
    real[i*4+1] = (seed >>> 8) & 0xff;
    real[i*4+2] = (seed >>> 16) & 0xff;
    real[i*4+3] = (seed >>> 24) & 0xff;
  }
  const s0 = (real[0] | (real[1] << 8) | (real[2] << 16) | (real[3] << 24)) >>> 0;
  const s1 = (real[4] | (real[5] << 8) | (real[6] << 16) | (real[7] << 24)) >>> 0;
  const s2 = (real[8] | (real[9] << 8) | (real[10] << 16) | (real[11] << 24)) >>> 0;
  const s3 = (real[12] | (real[13] << 8) | (real[14] << 16) | (real[15] << 24)) >>> 0;
  const state = (s0 === 0 && s1 === 0 && s2 === 0 && s3 === 0)
    ? [0xBAD5EED >>> 0, 0xBAD5EED >>> 0, 0xBAD5EED >>> 0, 0xBAD5EED >>> 0]
    : [s0, s1, s2, s3];
  const seq = new Array(256);
  for (let i = 0; i < 256; i++) seq[i] = i;
  for (let i = 255; i >= 1; i--) {
    const j = nsGenRangeU32(state, i + 1);
    const tmp = seq[i]; seq[i] = seq[j]; seq[j] = tmp;
  }
  return seq;
}

class SuperSimplex {
  constructor(seed) {
    this.seed = (seed === undefined ? 0 : seed) >>> 0;
    this.perm = nsPermutationTable(this.seed);
  }
  static get2(values, x, y) {
    const yy = y & 0xff;
    const i = (values[x & 0xff] ^ yy) & 0xff;
    return values[i] | 0;
  }
  gradient(index) {
    switch (index % 8) {
      case 0: return [1.0, 0.0];
      case 1: return [-1.0, 0.0];
      case 2: return [0.0, 1.0];
      case 3: return [0.0, -1.0];
      case 4: return [NS_GRADIENT_DIAG, NS_GRADIENT_DIAG];
      case 5: return [-NS_GRADIENT_DIAG, NS_GRADIENT_DIAG];
      case 6: return [NS_GRADIENT_DIAG, -NS_GRADIENT_DIAG];
      default: return [-NS_GRADIENT_DIAG, -NS_GRADIENT_DIAG];
    }
  }
  get2(xIn, yIn) {
    let value = 0.0;
    const toSimplexOffset = (xIn + yIn) * NS_TO_SIMPLEX_2D;
    const simplexX = xIn + toSimplexOffset;
    const simplexY = yIn + toSimplexOffset;

    const baseX = Math.floor(simplexX);
    const baseY = Math.floor(simplexY);
    const baseIX = baseX | 0;
    const baseIY = baseY | 0;
    const relX = simplexX - baseX;
    const relY = simplexY - baseY;

    const regionSum = Math.floor(relX + relY);
    let index = ((regionSum >= 1.0 ? 1 : 0) << 2)
      | ((relX - relY * 0.5 + 1.0 - regionSum * 0.5 >= 1.0 ? 1 : 0) << 3)
      | ((relY - relX * 0.5 + 1.0 - regionSum * 0.5 >= 1.0 ? 1 : 0) << 4);

    const toRealOffset = (relX + relY) * NS_TO_REAL_2D;
    const realRelX = relX + toRealOffset;
    const realRelY = relY + toRealOffset;

    for (let k = 0; k < 4; k++) {
      const off = (index + k) * 4;
      const dposX = realRelX + NS_LATTICE[off + 2];
      const dposY = realRelY + NS_LATTICE[off + 3];
      const attn = 2.0 / 3.0 - (dposX * dposX + dposY * dposY);
      if (attn > 0.0) {
        const latticeX = baseIX + NS_LATTICE[off];
        const latticeY = baseIY + NS_LATTICE[off + 1];
        const g = this.gradient(SuperSimplex.get2(this.perm, latticeX, latticeY));
        const attn4 = attn * attn * attn * attn;
        value += attn4 * (g[0] * dposX + g[1] * dposY);
      }
    }
    return value * NS_NORM_2D;
  }
}

const NS_NOISE_SEED = 42700.0;
const NS_ARCTIC_BLEND = 1.0 / 20.0;
const NS_TROPICS_BLEND = 1.0 / 10.0;
const NS_NOISE_SCALE = 25.0 * 0.0012;
const NS_TERRAIN_ARCTIC = 50 + 512;
const NS_TERRAIN_TROPICS = -90 + 512;

// --- playable-map tuning (deviation from upstream map tuning, by request) ---
// The generated world is mostly ocean: h' = (h - W) / (1 - W) raises the sea level.
// The arctic ice sheet is built from fixed altitudes, so it is left as-is.
const SEA_LEVEL_RISE = 0.20;

const NS_SIMPLEX = new SuperSimplex(0);

// --- runtime terrain mutations (server: TerrainMutation) -------------------
// The world is generated procedurally, so edits are kept as a sparse delta map on top
// of the noise and consulted by both the renderer and the game logic.
const TERRAIN_MODS = new Map();      // index (y*1024+x) -> accumulated delta (int8-ish)
function terrainHeightByte(cx, cy) {
  const v = noiseGenerator(cx, cy) & 0xf0;
  const mod = TERRAIN_MODS.get(cy * 1024 + cx);
  if (mod === undefined) return v;
  return Math.max(0, Math.min(255, v + mod)) & 0xf0;
}
function carveTerrain(cx, cy, amount) {
  if (cx < 0 || cx >= 1024 || cy < 0 || cy >= 1024) return false;
  const key = cy * 1024 + cx;
  const base = noiseGenerator(cx, cy) & 0xf0;
  const cur = base + (TERRAIN_MODS.get(key) || 0);
  const next = Math.max(0, Math.min(240, cur + amount));
  if (next === cur) return false;
  TERRAIN_MODS.set(key, next - base);
  return true;
}

function fractalNoise(noise, x, y, octaves) {
  let sum = 0.0;
  for (let i = 0; i < octaves; i++) {
    const freq = Math.pow(2, i);
    sum += noise.get2(x * freq, y * freq) * (1.0 / freq);
  }
  return sum;
}

// Port of mk48 server/src/noise.rs noise_generator.
function noiseGenerator(x, y) {
  const arcticDistance = y - NS_TERRAIN_ARCTIC;
  const tropicsDistance = NS_TERRAIN_TROPICS - y;

  let scale = Math.min(Math.abs(arcticDistance) * NS_ARCTIC_BLEND, 1.0);
  scale = Math.min(scale, Math.max(0.0, Math.min(1.0, -tropicsDistance * NS_TROPICS_BLEND)));

  const s = NS_NOISE_SCALE;
  const noiseX = x * s + NS_NOISE_SEED;
  const noiseY = y * s;

  let height = 0.0;
  if (scale > 0.0001) {
    height = fractalNoise(NS_SIMPLEX, noiseX, noiseY, 4) * scale;
  }

  if (arcticDistance > 0) {
    const iceSheet = Math.min(arcticDistance * (1.0 / 40.0), 1.0);
    const v = fractalNoise(NS_SIMPLEX, noiseX * 0.35 + 1000.0, noiseY * 0.35, 4) * scale;
    const m = Math.max(v + 0.04, height + 0.25) - (1.0 - iceSheet);
    if (m > 0.5) height = Math.max(height, 10.0 / 16.0);
    else if (m > 0.3) height = Math.max(height, 9.0 / 16.0);
  }

  if (tropicsDistance > 0) {
    height = 0.09;
    const f = 2.3;
    const n = fractalNoise(NS_SIMPLEX, noiseX * f - 1000.0, noiseY * f, 4);
    height += (n * n + 0.1) * 0.4;
    const f2 = 0.47;
    const m = fractalNoise(NS_SIMPLEX, noiseX * f2 - 2000.0, noiseY * f2, 3);
    const m2 = mapRanges(m, -1.0, 1.0, 0.35, 0.47, false);
    height += m2 * 0.5;
    height = Math.max(height, m2);
    const f3 = 1.42;
    const o = fractalNoise(NS_SIMPLEX, noiseX * f3 - 3000.0, noiseY * f3, 3);
    const oCapped = Math.max(o, 0.0);
    height += mapRanges(oCapped * oCapped, 0.5, 0.8, 0.0, -0.3, true);
    const scale2 = Math.min(Math.abs(tropicsDistance) * NS_TROPICS_BLEND, 1.0);
    height *= scale2;
  }

  if (y <= NS_TERRAIN_ARCTIC) {
    height = (height - SEA_LEVEL_RISE) / (1.0 - SEA_LEVEL_RISE);
    if (height < 0.0) height = 0.0;
  }

  return Math.trunc(height * 255.0) & 0xff;
}

// kodiak map_ranges
function mapRanges(x, fromMin, fromMax, toMin, toMax, clamp) {
  let t = (x - fromMin) / (fromMax - fromMin);
  if (clamp) t = Math.min(1, Math.max(0, t));
  return toMin + (toMax - toMin) * t;
}
