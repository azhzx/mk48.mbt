// Port of the SuperSimplex noise generator from the `noise` crate (0.7) as
// used by mk48's server, including an exact replication of the permutation
// table construction (rand_xorshift 0.2 + rand 0.8.5 shuffle) so the
// generated terrain matches the original game bit-for-bit.

///|
/// SuperSimplex noise (2D only; mk48 only uses the 2D form).
pub struct SuperSimplex {
  seed : UInt32
  perm_values : FixedArray[UInt32]
}

///|
const SUPER_SIMPLEX_DEFAULT_SEED : UInt32 = 0U

///|
/// Deterministically generates the permutation table for a seed, replicating
/// noise-0.7 PermutationTable::new (XorShiftRng seeded from the seed bytes,
/// then a Fisher-Yates shuffle of 0..256).
fn permutation_table_new(seed : UInt32) -> FixedArray[UInt32] {
  // Build the 16-byte seed the same way: real[0] = 1, rest is seed LE bytes.
  let real : FixedArray[UInt32] = FixedArray::make(16, 0U)
  real[0] = 1U
  for i = 1; i < 4; i = i + 1 {
    real[i * 4] = seed & 0xffU
    real[i * 4 + 1] = (seed >> 8) & 0xffU
    real[i * 4 + 2] = (seed >> 16) & 0xffU
    real[i * 4 + 3] = (seed >> 24) & 0xffU
  }
  // XorShiftRng::from_seed: LE u32 words; all-zero uses BAD5EED.
  let s0 = real[0] | (real[1] << 8) | (real[2] << 16) | (real[3] << 24)
  let s1 = real[4] | (real[5] << 8) | (real[6] << 16) | (real[7] << 24)
  let s2 = real[8] | (real[9] << 8) | (real[10] << 16) | (real[11] << 24)
  let s3 = real[12] | (real[13] << 8) | (real[14] << 16) | (real[15] << 24)
  let state : FixedArray[UInt32] = if s0 == 0U &&
    s1 == 0U &&
    s2 == 0U &&
    s3 == 0U {
    FixedArray::from_array([0xBAD5EEDU, 0xBAD5EEDU, 0xBAD5EEDU, 0xBAD5EEDU])
  } else {
    FixedArray::from_array([s0, s1, s2, s3])
  }
  // seq = [0..256), shuffled.
  let seq : FixedArray[UInt32] = FixedArray::makei(256, i => {
    i.reinterpret_as_uint()
  })
  for i = 255; i >= 1; i = i - 1 {
    // gen_index(rng, i + 1) = rng.gen_range(0..(i + 1) as u32).
    let j = gen_range_u32(state, i + 1)
    let tmp = seq[i]
    seq[i] = seq[j]
    seq[j] = tmp
  }
  seq
}

///|
/// Advances the xorshift state and returns the next u32.
fn xorshift_next_u32(state : FixedArray[UInt32]) -> UInt32 {
  let x = state[0]
  let t = x ^ (x << 11)
  state[0] = state[1]
  state[1] = state[2]
  state[2] = state[3]
  let w = state[3]
  state[3] = w ^ (w >> 19) ^ (t ^ (t >> 8))
  state[3]
}

///|
/// Replicates rand 0.8.5 `rng.gen_range(0..ubound)` for u32, including the
/// zone-based rejection sampling.
fn gen_range_u32(state : FixedArray[UInt32], ubound : Int32) -> Int32 {
  let range = ubound.reinterpret_as_uint()
  // zone = (range << range.leading_zeros()) - 1 (u32 wrapping).
  let lz = range.clz()
  let zone = (range << lz) - 1U
  for ;; {
    let v = xorshift_next_u32(state)
    let product = v.to_uint64() * range.to_uint64()
    let hi = (product >> 32).to_uint().reinterpret_as_int()
    let lo = (product & 0xffffffffUL).to_uint()
    if lo <= zone {
      return hi
    }
  }
}

///|
/// Creates SuperSimplex noise with the default seed.
pub fn SuperSimplex::new() -> SuperSimplex {
  {
    seed: SUPER_SIMPLEX_DEFAULT_SEED,
    perm_values: permutation_table_new(SUPER_SIMPLEX_DEFAULT_SEED),
  }
}

///|
/// Creates SuperSimplex noise with a specific seed.
pub fn SuperSimplex::with_seed(seed : UInt32) -> SuperSimplex {
  { seed, perm_values: permutation_table_new(seed), }
}

///|
/// PermutationTable::get2.
fn perm_get2(values : FixedArray[UInt32], x : Int32, y : Int32) -> Int32 {
  let y = y & 0xff
  let i = values[x & 0xff].reinterpret_as_int() ^ y
  values[i].reinterpret_as_int()
}

///|
/// Gradient vectors for 2D (index % 8).
fn gradient_get2(index : Int32) -> (Double, Double) {
  match index % 8 {
    0 => (1.0, 0.0)
    1 => (-1.0, 0.0)
    2 => (0.0, 1.0)
    3 => (0.0, -1.0)
    4 => (GRADIENT_DIAG, GRADIENT_DIAG)
    5 => (-GRADIENT_DIAG, GRADIENT_DIAG)
    6 => (GRADIENT_DIAG, -GRADIENT_DIAG)
    _ => (-GRADIENT_DIAG, -GRADIENT_DIAG)
  }
}

///|
const GRADIENT_DIAG : Double = 0.7071067811865476

///|
const TO_REAL_CONSTANT_2D : Double = -0.211_324_865_405_187

///|
const TO_SIMPLEX_CONSTANT_2D : Double = 0.366_025_403_784_439

///|
const NORM_CONSTANT_2D : Double = 1.0 / 0.054_282_952_886_616_23

///|
/// Lattice lookup (2D): 4 regions * 8 entries; each entry is
/// (lattice offset x, y, real-space offset x, y).
let lattice_lookup_2d : FixedArray[(Int32, Int32, Double, Double)] = FixedArray::from_array([
    (0, 0, 0.0, 0.0),
    (1, 1, -0.577_350_269_189_626, -0.577_350_269_189_626),
    (-1, 0, 0.788_675_134_594_813, -0.211_324_865_405_187),
    (0, -1, -0.211_324_865_405_187, 0.788_675_134_594_813),
    (0, 0, 0.0, 0.0),
    (1, 1, -0.577_350_269_189_626, -0.577_350_269_189_626),
    (0, 1, 0.211_324_865_405_187, -0.788_675_134_594_813),
    (1, 0, -0.788_675_134_594_813, 0.211_324_865_405_187),
    (0, 0, 0.0, 0.0),
    (1, 1, -0.577_350_269_189_626, -0.577_350_269_189_626),
    (1, 0, -0.788_675_134_594_813, 0.211_324_865_405_187),
    (0, -1, -0.211_324_865_405_187, 0.788_675_134_594_813),
    (0, 0, 0.0, 0.0),
    (1, 1, -0.577_350_269_189_626, -0.577_350_269_189_626),
    (2, 1, -1.366_025_403_784_439, -0.366_025_403_784_439_04),
    (1, 0, -0.788_675_134_594_813, 0.211_324_865_405_187),
    (0, 0, 0.0, 0.0),
    (1, 1, -0.577_350_269_189_626, -0.577_350_269_189_626),
    (-1, 0, 0.788_675_134_594_813, -0.211_324_865_405_187),
    (0, 1, 0.211_324_865_405_187, -0.788_675_134_594_813),
    (0, 0, 0.0, 0.0),
    (1, 1, -0.577_350_269_189_626, -0.577_350_269_189_626),
    (0, 1, 0.211_324_865_405_187, -0.788_675_134_594_813),
    (1, 2, -0.366_025_403_784_439_04, -1.366_025_403_784_439),
    (0, 0, 0.0, 0.0),
    (1, 1, -0.577_350_269_189_626, -0.577_350_269_189_626),
    (1, 0, -0.788_675_134_594_813, 0.211_324_865_405_187),
    (0, 1, 0.211_324_865_405_187, -0.788_675_134_594_813),
    (0, 0, 0.0, 0.0),
    (1, 1, -0.577_350_269_189_626, -0.577_350_269_189_626),
    (2, 1, -1.366_025_403_784_439, -0.366_025_403_784_439_04),
    (1, 2, -0.366_025_403_784_439_04, -1.366_025_403_784_439),
  ],
)

///|
/// 2-dimensional Super Simplex noise. Returns approximately [-1, 1].
pub fn SuperSimplex::get2(
  self : SuperSimplex,
  x_in : Double,
  y_in : Double,
) -> Double {
  let mut value : Double = 0.0

  // @com.Transform point from real space to simplex space.
  let to_simplex_offset = (x_in + y_in) * TO_SIMPLEX_CONSTANT_2D
  let simplex_x = x_in + to_simplex_offset
  let simplex_y = y_in + to_simplex_offset

  // Get base point of simplex and barycentric coordinates in simplex space.
  let base_x = simplex_x.floor()
  let base_y = simplex_y.floor()
  let base_i_x = base_x.to_int()
  let base_i_y = base_y.to_int()
  let rel_x = simplex_x - base_x
  let rel_y = simplex_y - base_y

  // Create index to lookup table from barycentric coordinates.
  let region_sum = (rel_x + rel_y).floor()
  let index = ((if region_sum >= 1.0 { 1 } else { 0 }) << 2) |
    (
      (if rel_x - rel_y * 0.5 + 1.0 - region_sum * 0.5 >= 1.0 { 1 } else { 0 }) <<
      3
    ) |
    (
      (if rel_y - rel_x * 0.5 + 1.0 - region_sum * 0.5 >= 1.0 { 1 } else { 0 }) <<
      4
    )

  // @com.Transform barycentric coordinates to real space.
  let to_real_offset = (rel_x + rel_y) * TO_REAL_CONSTANT_2D
  let real_rel_x = rel_x + to_real_offset
  let real_rel_y = rel_y + to_real_offset

  for k = 0; k < 4; k = k + 1 {
    let entry = lattice_lookup_2d[index + k]
    let dpos_x = real_rel_x + entry.2
    let dpos_y = real_rel_y + entry.3
    let attn = 2.0 / 3.0 - (dpos_x * dpos_x + dpos_y * dpos_y)
    if attn > 0.0 {
      let lattice_x = base_i_x + entry.0
      let lattice_y = base_i_y + entry.1
      let grad = gradient_get2(
        perm_get2(self.perm_values, lattice_x, lattice_y),
      )
      let attn4 = attn * attn * attn * attn
      value += attn4 * (grad.0 * dpos_x + grad.1 * dpos_y)
    }
  }

  value * NORM_CONSTANT_2D
}
