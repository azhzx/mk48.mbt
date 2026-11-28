// Port of mk48's Ticks (kodiak_common::GenTicks<10>): an unsigned duration // stored in 10 Hz ticks. The MoonBit representation keeps the u16 value as an // Int that is always within [0, 65535].

///|
/// /// Ticks efficiently stores an unsigned duration in game ticks (10 per second).
#derive(Eq, Debug, Compare, Hash)
pub struct Ticks(Int32)

///|
/// /// One game tick period in seconds.
pub const TICK_PERIOD_SECS : Float = 0.1

///|
/// /// Ticks per second (u16 repr of Ticks::SECOND).
pub const SECOND_REPR_F : Float = 10.0

///|
pub impl Add for Ticks with fn add(self, other) {
  Ticks(u16_wrap(self.0 + other.0))
}

///|
pub impl Sub for Ticks with fn sub(self, other) {
  Ticks(u16_wrap(self.0 - other.0))
}

///|
/// /// Multiplies the duration by a float factor (saturating f32→u16).
pub fn Ticks::mul_float(self : Ticks, value : Float) -> Ticks {
  Ticks(float_to_u16_sat(Float::from_int(self.0) * value))
}

///|
/// /// Converts fractional seconds to a duration, which can be quite lossy.
pub fn Ticks::from_secs(secs : Float) -> Ticks {
  Ticks(float_to_u16_sat(secs * SECOND_REPR_F))
}

///|
/// /// Converts whole seconds to a duration.
pub fn Ticks::from_whole_secs(secs : Int32) -> Ticks {
  Ticks(u16_sat(secs * 10))
}

///|
/// /// Converts whole millis to a duration.
pub fn Ticks::from_whole_millis(millis : Int32) -> Ticks {
  Ticks(u16_sat(millis * 10 / 1000))
}

///|
/// /// Returns some absolute number of ticks.
pub fn Ticks::from_repr(ticks : Int32) -> Ticks {
  Ticks(u16_sat(ticks))
}

///|
/// /// Returns the duration as fractional seconds.
pub fn Ticks::to_secs(self : Ticks) -> Float {
  Float::from_int(self.0) * TICK_PERIOD_SECS
}

///|
/// /// Returns the duration as whole seconds (floored).
pub fn Ticks::to_whole_secs(self : Ticks) -> Int32 {
  self.0 / 10
}

///|
pub fn Ticks::saturating_add(self : Ticks, rhs : Ticks) -> Ticks {
  Ticks(u16_sat(self.0 + rhs.0))
}

///|
pub fn Ticks::saturating_sub(self : Ticks, rhs : Ticks) -> Ticks {
  Ticks(u16_sat(self.0 - rhs.0))
}

///|
pub fn Ticks::wrapping_add(self : Ticks, rhs : Ticks) -> Ticks {
  Ticks(u16_wrap(self.0 + rhs.0))
}

///|
pub fn Ticks::next(self : Ticks) -> Ticks {
  self.wrapping_add(ticks_one)
}

///|
/// /// Returns true if self % period == zero.
pub fn Ticks::every(self : Ticks, period : Ticks) -> Bool {
  self.0 % period.0 == 0
}

///|
/// /// The largest possible keep-alive return value of an EntityKind.
pub const MAX_KEEP_ALIVE_TICKS : Int32 = 10

///|
/// /// REGEN_DAMAGE controls how long it takes to regenerate one unit of damage.
pub const REGEN_DAMAGE_TICKS : Int32 = 60 * 10

///|
/// /// from_damage returns the amount of Ticks required to regenerate a given /// amount of damage.
pub fn from_damage(damage : Float) -> Ticks {
  Ticks::from_secs(
    damage * (Float::from_int(REGEN_DAMAGE_TICKS) * TICK_PERIOD_SECS),
  )
}

///|
pub let ticks_zero : Ticks = Ticks(0)

///|
pub let ticks_one : Ticks = Ticks(1)

///|
/// One second worth of ticks (10).
pub let ticks_second : Ticks = Ticks(10)

///|
pub let ticks_max : Ticks = Ticks(65535)

///|
pub fn Ticks::min(self : Ticks, other : Ticks) -> Ticks {
  Ticks(self.0.min(other.0))
}

///|
pub fn Ticks::max(self : Ticks, other : Ticks) -> Ticks {
  Ticks(self.0.max(other.0))
}
