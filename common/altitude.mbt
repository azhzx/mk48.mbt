// Port of mk48's Altitude: a signed altitude stored as an i8 with 2 meters // per unit and saturating arithmetic. The MoonBit representation keeps the // i8 value as an Int that is always within [-128, 127].

///|
#derive(Eq, Debug, Compare, Hash)
pub struct Altitude(Int32)

///|
pub impl Add for Altitude with fn add(self, other) {
  Altitude(i8_sat(self.0 + other.0))
}

///|
pub impl Sub for Altitude with fn sub(self, other) {
  Altitude(i8_sat(self.0 - other.0))
}

///|
pub impl Neg for Altitude with fn neg(self) {
  Altitude(i8_sat(-self.0))
}

///|
/// /// Multiplies the altitude by a float factor (saturating f32→i8).
pub fn Altitude::mul_float(self : Altitude, value : Float) -> Altitude {
  Altitude(float_to_i8_sat(Float::from_int(self.0) * value))
}

///|
/// /// Multiplies by Ticks (i8 saturating multiplication).
pub fn Altitude::mul_ticks(self : Altitude, ticks : Ticks) -> Altitude {
  Altitude(i8_sat(self.0 * ticks.0))
}

///|
pub fn Altitude::to_meters(self : Altitude) -> Float {
  Float::from_int(self.0) * (2.0 : Float)
}

///|
pub fn Altitude::from_meters(meters : Float) -> Altitude {
  Altitude(float_to_i8_sat(meters * (0.5 : Float)))
}

///|
pub fn Altitude::from_whole_meters(meters : Int32) -> Altitude {
  Altitude(i8_sat(meters / 2))
}

///|
/// /// The u8 is interpreted as 0-255 meaning MIN-MAX.
pub fn Altitude::from_u8(alt : Int32) -> Altitude {
  Altitude(alt - 128)
}

///|
/// /// The u8 is output as MIN-MAX meaning 0-255.
pub fn Altitude::to_u8(self : Altitude) -> Int32 {
  self.0 + 128
}

///|
pub fn Altitude::from_norm(norm : Float) -> Altitude {
  Altitude(float_to_i8_sat(map_ranges(norm, -1.0, 1.0, -128.0, 127.0, true)))
}

///|
/// /// Returns self in the range [-1, 1] where 0.0 is sea level.
pub fn Altitude::to_norm(self : Altitude) -> Float {
  map_ranges(Float::from_int(self.0), -128.0, 127.0, -1.0, 1.0, false)
}

///|
pub fn Altitude::min(self : Altitude, other : Altitude) -> Altitude {
  Altitude(self.0.min(other.0))
}

///|
pub fn Altitude::max(self : Altitude, other : Altitude) -> Altitude {
  Altitude(self.0.max(other.0))
}

///|
/// /// Returns self, clamped between min and max (max >= min or will panic).
pub fn Altitude::clamp(
  self : Altitude,
  min : Altitude,
  max : Altitude,
) -> Altitude {
  Altitude(self.0.clamp(min=min.0, max=max.0))
}

///|
/// /// Argument must be positive.
pub fn Altitude::clamp_magnitude(self : Altitude, max : Altitude) -> Altitude {
  self.clamp(-max, max)
}

///|
/// /// Linearly interpolates towards another altitude, moving at least one unit.
pub fn Altitude::lerp(self : Altitude, end : Altitude, t : Float) -> Altitude {
  let diff = end - self
  let scaled = diff.mul_float(t)
  let step = if end < self {
    scaled.min(-altitude_unit)
  } else if end > self {
    scaled.max(altitude_unit)
  } else {
    altitude_zero
  }
  self + step
}

///|
/// /// Returns true if below surface.
pub fn Altitude::is_submerged(self : Altitude) -> Bool {
  self < altitude_zero
}

///|
/// /// Returns true if above zero.
pub fn Altitude::is_airborne(self : Altitude) -> Bool {
  self > altitude_zero
}

///|
/// /// Returns positive difference between two altitudes.
pub fn Altitude::difference(self : Altitude, other : Altitude) -> Altitude {
  if self < other {
    other - self
  } else {
    self - other
  }
}

///|
pub let altitude_zero : Altitude = Altitude(0)

///|
pub let altitude_unit : Altitude = Altitude(1)

///|
pub let altitude_min : Altitude = Altitude(-128)

///|
pub let altitude_max : Altitude = Altitude(127)

///|
/// Altitudes within this margin are considered to be overlapping.
pub let altitude_overlap_margin : Altitude = Altitude(127 / 4)

///|
/// Altitudes within this margin are considered to be overlapping for cases in
/// which lack of guidance creates an unbalanced experience i.e. battleships
/// and their non-homing torpedoes vs deep subs.
pub let altitude_special_overlap_margin : Altitude = Altitude(127 / 2)

///|
/// Constructs an Altitude from its internal i8 repr (for external users).
pub fn Altitude::from_repr(repr : Int32) -> Altitude {
  Altitude(i8_sat(repr))
}
