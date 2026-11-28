// Port of kodiak_common's Angle: a fixed-point angle stored as an i16 // (1/32767 of PI per unit) to get wrapping arithmetic for free and be // cross-platform deterministic. The MoonBit representation keeps the i16 // value as an Int that is always wrapped into [-32768, 32767].

///|
/// /// Represents an angle with an i16 instead of a f32 to get wrapping for free. /// The internal value is always wrapped into [-32768, 32767].
#derive(Eq, Debug, Compare, Hash)
pub struct Angle(Int32)

///|
/// /// PI in radians, as f32 (std::f32::consts::PI).
pub const PI_F32 : Float = 3.14159265

///|
pub const ANGLE_MAX_REPR : Int32 = 32767

///|
pub impl Add for Angle with fn add(self, other) {
  Angle(i16_wrap(self.0 + other.0))
}

///|
pub impl Sub for Angle with fn sub(self, other) {
  Angle(i16_wrap(self.0 - other.0))
}

///|
pub impl Neg for Angle with fn neg(self) {
  Angle(i16_wrap(-self.0))
}

///|
/// /// Multiplies the angle by a float factor, replicating Rust's /// `Angle * f32` (saturating f32→i32 then wrapping i32→i16).
pub fn Angle::mul_float(self : Angle, value : Float) -> Angle {
  Angle(i16_wrap(float_to_i32_sat(Float::from_int(self.0) * value)))
}

///|
/// /// Replacement for f32::atan2. Uses a cross-platform deterministic atan2.
pub fn Angle::from_atan2(y : Float, x : Float) -> Angle {
  Angle::from_radians(deterministic_atan2(y, x))
}

///|
/// /// Replacement for sin_cos, returning `vec2(cos, sin)`. Uses cross-platform /// deterministic fast sin/cos.
pub fn Angle::to_vec(self : Angle) -> Vec2 {
  let radians = self.to_radians()
  Vec2::new(fast_cos(radians), fast_sin(radians))
}

///|
/// /// Replacement for `vec.y.atan2(vec.x)`. Uses cross-platform deterministic atan2.
pub fn Angle::from_vec(vec : Vec2) -> Angle {
  Angle::from_atan2(vec.y, vec.x)
}

///|
/// /// Converts the Angle to a f32 in radians in the range [-PI, PI].
pub fn Angle::to_radians(self : Angle) -> Float {
  Float::from_int(self.0) * (PI_F32 / Float::from_int(ANGLE_MAX_REPR) : Float)
}

///|
/// /// Converts a f32 in radians to an Angle.
pub fn Angle::from_radians(radians : Float) -> Angle {
  Angle(
    i16_wrap(
      float_to_i32_sat(radians * (Float::from_int(ANGLE_MAX_REPR) / PI_F32)),
    ),
  )
}

///|
/// /// Like Angle::from_radians but saturating on float-to-int conversion /// (replicates the direct f32→i16 cast of the original).
pub fn Angle::saturating_from_radians(radians : Float) -> Angle {
  Angle(float_to_i16_sat(radians * (Float::from_int(ANGLE_MAX_REPR) / PI_F32)))
}

///|
/// /// Converts the Angle to a f32 in degrees in the range [-180, 180].
pub fn Angle::to_degrees(self : Angle) -> Float {
  radians_to_degrees(self.to_radians())
}

///|
/// /// Converts a f32 in degrees to an Angle.
pub fn Angle::from_degrees(degrees : Float) -> Angle {
  Angle::from_radians(degrees_to_radians(degrees))
}

///|
/// /// Converts the Angle to a f32 in revolutions in the range [-0.5, 0.5].
pub fn Angle::to_revolutions(self : Angle) -> Float {
  Float::from_int(self.0) * (0.5 / Float::from_int(ANGLE_MAX_REPR) : Float)
}

///|
/// /// Converts a f32 in revolutions to an Angle. One revolution is 360 degrees.
pub fn Angle::from_revolutions(revolutions : Float) -> Angle {
  Angle(
    i16_wrap(
      float_to_i32_sat(revolutions * (2.0 * Float::from_int(ANGLE_MAX_REPR))),
    ),
  )
}

///|
pub fn Angle::abs(self : Angle) -> Angle {
  if self.0 == -32768 { // Don't negate with overflow.
    angle_max
  } else {
    Angle(self.0.abs())
  }
}

///|
pub fn Angle::min(self : Angle, other : Angle) -> Angle {
  Angle(self.0.min(other.0))
}

///|
pub fn Angle::max(self : Angle, other : Angle) -> Angle {
  Angle(self.0.max(other.0))
}

///|
/// /// Clamps the magnitude of the angle to at most `max` (if non-negative).
pub fn Angle::clamp_magnitude(self : Angle, max : Angle) -> Angle {
  if max.0 >= 0 {
    Angle(self.0.clamp(min=-max.0, max=max.0))
  } else {
    // Clamping to over 180 degrees in either direction, any angle is valid.
    self
  }
}

///|
pub fn Angle::lerp(self : Angle, other : Angle, value : Float) -> Angle {
  self + (other - self).mul_float(value)
}

///|
/// /// Increases clockwise with straight up being 0. Output always 0..=359, never 360.
pub fn Angle::to_bearing(self : Angle) -> Int32 { // (PI_2 - self).0 is an i16 value; reinterpret as u16 bit pattern.
  let u = (angle_pi_2 - self).0 & 65535
  u * 360 / 65536
}

///|
/// /// N, E, S, etc.
pub fn Angle::to_cardinal_4(self : Angle) -> Cardinal4 {
  let u = self.0 & 65535
  let idx = ((u + 8191) & 65535) / 16384
  match idx {
    0 => East
    1 => North
    2 => West
    _ => South
  }
}

///|
/// /// E, NE, SW, etc.
pub fn Angle::to_cardinal(self : Angle) -> String {
  let u = self.0 & 65535
  let idx = ((u + 4095) & 65535) / 8192
  ["E", "NE", "N", "NW", "W", "SW", "S", "SE"][idx]
}

///|
/// /// N, E, S, W compass directions.
#derive(Eq, Debug, Compare, Hash)
pub(all) enum Cardinal4 {
  North
  East
  South
  West
}

///|
/// /// Returns the corresponding angle of a cardinal direction.
pub fn Cardinal4::angle(self : Cardinal4) -> Angle {
  match self {
    North => angle_pi_2
    East => angle_zero
    South => -angle_pi_2
    West => angle_pi
  }
}

///|
/// /// Converts degrees to radians (f32, matching Rust's f32::to_radians).
pub fn degrees_to_radians(degrees : Float) -> Float {
  degrees * (PI_F32 / 180.0 : Float)
}

///|
/// /// Converts radians to degrees (f32, matching Rust's f32::to_degrees).
pub fn radians_to_degrees(radians : Float) -> Float {
  radians * (180.0 / PI_F32 : Float)
}

///|
/// /// Cross-platform deterministic replacement for f32::atan2. /// Port of kodiak_common::deterministic_atan2.
pub fn deterministic_atan2(y : Float, x : Float) -> Float {
  if x.is_nan() || y.is_nan() {
    return float_nan()
  } // https://math.stackexchange.com/a/1105038
  let ax = x.abs()
  let ay = y.abs()
  let a = ax.min(ay) / ax.max(ay)
  let s = a * a
  let mut r : Float = ((-0.0464964749 * s + 0.15931422) * s - 0.327622764) *
    s *
    a +
    a
  if ay > ax {
    r = (1.57079637 : Float) - r
  }
  if x < 0.0 {
    r = (3.14159274 : Float) - r
  }
  if y < 0.0 {
    r = -r
  }
  if r.is_finite() {
    r
  } else {
    0.0
  }
}

///|
pub let angle_max : Angle = Angle(ANGLE_MAX_REPR)

///|
pub let angle_min : Angle = Angle(-32768)

///|
/// PI (32767).
pub let angle_pi : Angle = Angle(ANGLE_MAX_REPR)

///|
/// PI/2 (16383).
pub let angle_pi_2 : Angle = Angle(ANGLE_MAX_REPR / 2)

///|
/// PI/4 (8191).
pub let angle_pi_4 : Angle = Angle(ANGLE_MAX_REPR / 4)

///|
/// The zero angle.
pub let angle_zero : Angle = Angle(0)

///|
/// Constructs an Angle from its internal i16 repr (for external users).
pub fn Angle::from_repr(repr : Int32) -> Angle {
  Angle(i16_wrap(repr))
}
