///|
/// /// Wraps an integer into the i16 range [-32768, 32767] (two's complement wrap), /// replicating Rust's narrowing `as i16` cast.
fn i16_wrap(v : Int32) -> Int32 {
  ((v + 32768) & 65535) - 32768
}

///|
/// /// Saturates an integer into the i16 range [-32768, 32767].
fn i16_sat(v : Int32) -> Int32 {
  v.clamp(min=-32768, max=32767)
}

///|
/// /// Saturates an integer into the i8 range [-128, 127].
fn i8_sat(v : Int32) -> Int32 {
  v.clamp(min=-128, max=127)
}

///|
/// /// Saturates an integer into the u8 range [0, 255].
fn u8_sat(v : Int32) -> Int32 {
  v.clamp(min=0, max=255)
}

///|
/// /// Saturates an integer into the u16 range [0, 65535].
fn u16_sat(v : Int32) -> Int32 {
  v.clamp(min=0, max=65535)
}

///|
/// /// Wraps an integer into the u16 range [0, 65535] (two's complement wrap), /// replicating Rust release-mode u16 arithmetic overflow.
fn u16_wrap(v : Int32) -> Int32 {
  v & 65535
}

///|
/// /// Converts a float to Int with Rust's `f32 as i32` semantics: /// NaN becomes 0, out-of-range values saturate, and truncation is toward zero.
pub fn float_to_i32_sat(x : Float) -> Int32 {
  if x.is_nan() {
    0
  } else if x >= (2147483648.0 : Float) {
    2147483647
  } else if x < (-2147483648.0 : Float) {
    -2147483648
  } else {
    x.to_int()
  }
}

///|
/// /// Converts a float to an i16-range Int with Rust's `f32 as i16` semantics /// (saturating; NaN becomes 0).
fn float_to_i16_sat(x : Float) -> Int32 {
  i16_sat(float_to_i32_sat(x))
}

///|
/// /// Converts a float to an i8-range Int with Rust's `f32 as i8` semantics /// (saturating; NaN becomes 0).
fn float_to_i8_sat(x : Float) -> Int32 {
  i8_sat(float_to_i32_sat(x))
}

///|
/// /// Converts a float to a u16-range Int with Rust's `f32 as u16` semantics /// (saturating; NaN becomes 0, negatives become 0).
fn float_to_u16_sat(x : Float) -> Int32 {
  u16_sat(float_to_i32_sat(x))
}

///|
/// /// A quiet NaN float (MoonBit core has no NAN constant for Float).
fn float_nan() -> Float {
  (0.0 : Float) / (0.0 : Float)
}
