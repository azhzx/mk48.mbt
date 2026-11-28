// Port of mk48's Velocity: a signed speed stored as an i16 with 1/32 m/s per // unit and saturating arithmetic. The MoonBit representation keeps the i16 // value as an Int that is always within [-32768, 32767].

///|
/// /// Velocity efficiently stores a signed speed.
#derive(Eq, Debug, Compare, Hash)
pub struct Velocity(Int32)

///|
/// /// How many meters per second per unit of velocity.
pub const VELOCITY_SCALE : Float = 0.03125

///|
/// /// How many knots per unit of velocity.
pub const VELOCITY_KNOTS_SCALE : Float = 0.0607450008392334

///|
/// /// Saturating add (matching Rust's explicit saturating impls).
pub impl Add for Velocity with fn add(self, other) {
  Velocity(i16_sat(self.0 + other.0))
}

///|
pub impl Sub for Velocity with fn sub(self, other) {
  Velocity(i16_sat(self.0 - other.0))
}

///|
pub impl Neg for Velocity with fn neg(self) {
  Velocity(i16_sat(-self.0))
}

///|
/// /// Multiplies the velocity by a float factor (saturating f32→i16).
pub fn Velocity::mul_float(self : Velocity, value : Float) -> Velocity {
  Velocity(float_to_i16_sat(Float::from_int(self.0) * value))
}

///|
/// /// Multiplies by Ticks (i16 saturating multiplication).
pub fn Velocity::mul_ticks(self : Velocity, ticks : Ticks) -> Velocity {
  Velocity(i16_sat(self.0 * ticks.0))
}

///|
/// /// Max reverse velocity as a function of max forward velocity.
pub const VELOCITY_MAX_REVERSE_SCALE : Float = -0.3333333432674408

///|
/// /// Returns an amount of meters per second corresponding to the Velocity.
pub fn Velocity::to_mps(self : Velocity) -> Float {
  Float::from_int(self.0) * VELOCITY_SCALE
}

///|
/// /// Returns a Velocity from a given amount of meters per second.
pub fn Velocity::from_mps(mps : Float) -> Velocity {
  Velocity(float_to_i16_sat(mps * (32.0 : Float)))
}

///|
/// /// Returns a Velocity from a given amount of centimeters per second.
pub fn Velocity::from_whole_cmps(cmps : Int32) -> Velocity {
  let scaled = cmps * 32 / 100
  if scaled > 32767 {
    velocity_max
  } else {
    Velocity(scaled)
  }
}

///|
/// /// Returns an amount of knots corresponding to the Velocity.
pub fn Velocity::to_knots(self : Velocity) -> Float {
  Float::from_int(self.0) * VELOCITY_KNOTS_SCALE
}

///|
/// /// Returns a velocity from a given amount of knots.
pub fn Velocity::from_knots(knots : Float) -> Velocity {
  Velocity(float_to_i16_sat(knots * ((1.0 : Float) / VELOCITY_KNOTS_SCALE)))
}

///|
/// /// Returns the velocity, clamped between min and max.
pub fn Velocity::clamp(
  self : Velocity,
  min : Velocity,
  max : Velocity,
) -> Velocity {
  Velocity(self.0.clamp(min=min.0, max=max.0))
}

///|
/// /// Returns the original Velocity such that its magnitude is less than or /// equal to max (which must be non-negative).
pub fn Velocity::clamp_magnitude(self : Velocity, max : Velocity) -> Velocity {
  self.clamp(-max, max)
}

///|
/// /// Returns the absolute value of a Velocity (release-mode Rust semantics for /// the unrepresentable minimum).
pub fn Velocity::abs(self : Velocity) -> Velocity {
  if self.0 == -32768 {
    Velocity(-32768)
  } else {
    Velocity(self.0.abs())
  }
}

///|
/// /// Returns the positive difference between two velocities.
pub fn Velocity::difference(self : Velocity, other : Velocity) -> Velocity {
  if self < other {
    other - self
  } else {
    self - other
  }
}

///|
/// /// Linearly interpolates between velocities.
pub fn Velocity::lerp(
  self : Velocity,
  other : Velocity,
  value : Float,
) -> Velocity {
  self + (other - self).mul_float(value)
}

///|
/// Zero velocity (at rest).
pub let velocity_zero : Velocity = Velocity(0)

///|
/// Smallest representable positive velocity.
pub let velocity_unit : Velocity = Velocity(1)

///|
/// Minimum (negative) velocity.
pub let velocity_min : Velocity = Velocity(-32768)

///|
/// Maximum possible velocity.
pub let velocity_max : Velocity = Velocity(32767)

///|
/// Constructs a Velocity from its internal i16 repr (for external users).
pub fn Velocity::from_repr(repr : Int32) -> Velocity {
  Velocity(i16_sat(repr))
}
