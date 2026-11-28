// Port of kodiak_common's map_ranges/map_ranges_fast/lerp helpers.

///|
/// /// An inclusive float range (stand-in for Rust's Range<f32>).
#derive(Eq, Debug)
pub(all) struct FRange {
  start : Float
  end : Float
}

///|
/// /// Linearly maps a number from one range to another, optionally clamping to /// the new range. If clamping and the new range is reversed, both ranges are /// swapped (matching kodiak_common::map_ranges).
pub fn map_ranges(
  number : Float,
  old_start : Float,
  old_end : Float,
  new_start : Float,
  new_end : Float,
  clamp_to_range : Bool,
) -> Float {
  let (old_start, old_end, new_start, new_end) = if clamp_to_range &&
    new_end < new_start {
    (old_end, old_start, new_end, new_start)
  } else {
    (old_start, old_end, new_start, new_end)
  }
  map_ranges_fast(
    number, old_start, old_end, new_start, new_end, clamp_to_range, clamp_to_range,
  )
}

///|
/// /// Faster version of map_ranges with independent low/high clamping.
pub fn map_ranges_fast(
  number : Float,
  old_start : Float,
  old_end : Float,
  new_start : Float,
  new_end : Float,
  clamp_low : Bool,
  clamp_high : Bool,
) -> Float {
  let old_range = old_end - old_start
  let new_range = new_end - new_start
  let mul : Float = new_range / old_range
  let add : Float = -old_start * mul + new_start
  let mut result = number * mul + add
  if clamp_low {
    result = result.max(new_start)
  }
  if clamp_high {
    result = result.min(new_end)
  }
  result
}

///|
/// /// Linearly interpolates (and possibly extrapolates) from start to end, based /// on amount. Preserves kodiak's non-FMA form: `amount * end + (-amount * start + start)`.
pub fn lerp(start : Float, end : Float, amount : Float) -> Float {
  amount * end + (-amount * start + start)
}
