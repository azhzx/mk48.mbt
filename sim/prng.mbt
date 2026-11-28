// Deterministic gameplay PRNG (replaces Rust's thread_rng for
// reproducible simulations and tests). xoshiro256**.

///|
/// Fast seeded PRNG for gameplay randomness.
pub struct Rng {
  mut s0 : UInt64
  mut s1 : UInt64
  mut s2 : UInt64
  mut s3 : UInt64
}

///|
fn rotl64(x : UInt64, k : Int32) -> UInt64 {
  (x << k) | (x >> (64 - k))
}

///|
pub fn Rng::new(seed : UInt64) -> Rng {
  // SplitMix64 seeding.
  let z = seed + 0x9E3779B97F4A7C15UL
  let s0 = splitmix64_next(z)
  let s1 = splitmix64_next(z)
  let s2 = splitmix64_next(z)
  let s3 = splitmix64_next(z)
  { s0, s1, s2, s3, }
}

///|
fn splitmix64_next(seed : UInt64) -> UInt64 {
  let z = seed + 0x9E3779B97F4A7C15UL
  let x = z
  let x = (x ^ (x >> 30)) * 0xBF58476D1CE4E5B9UL
  let x = (x ^ (x >> 27)) * 0x94D049BB133111EBUL
  x ^ (x >> 31)
}

///|
pub fn Rng::next_u64(self : Rng) -> UInt64 {
  let result = rotl64(self.s1 * 5UL, 7) * 9UL
  let t = self.s1 << 17
  self.s2 = self.s2 ^ self.s0
  self.s0 = self.s0 ^ self.s1
  self.s1 = self.s1 ^ self.s2
  self.s2 = self.s2 ^ self.s3
  self.s3 = self.s3 ^ t
  self.s3 = rotl64(self.s3, 45)
  result
}

///|
/// Returns a float in [0, 1).
pub fn Rng::next_f32(self : Rng) -> Float {
  Float::from_double((self.next_u64() >> 40).to_double() / 16777216.0)
}

///|
/// Returns a random angle (uniform over full circle).
pub fn Rng::next_angle(self : Rng) -> @com.Angle {
  @com.Angle::from_repr((self.next_u64() >> 48).to_int())
}

///|
/// Returns a random point in a circle with the given radius
/// (port of kodiak's gen_radius).
pub fn Rng::gen_radius(self : Rng, radius : Float) -> @com.Vec2 {
  self.next_angle().to_vec().mul_float(self.next_f32().sqrt() * radius)
}

///|
/// Returns a float in [low, high).
pub fn Rng::gen_range_f32(self : Rng, low : Float, high : Float) -> Float {
  low + self.next_f32() * (high - low)
}

///|
/// Returns an int in [low, high] inclusive.
pub fn Rng::gen_range_i32(self : Rng, low : Int32, high : Int32) -> Int32 {
  low +
  (self.next_f32() * Float::from_int(high - low + 1))
  .to_int()
  .clamp(min=0, max=high - low)
}

///|
/// Returns true with probability p.
pub fn Rng::gen_bool(self : Rng, p : Float) -> Bool {
  self.next_f32() < p
}
