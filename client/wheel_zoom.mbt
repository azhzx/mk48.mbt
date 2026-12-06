///|
/// Converts one Kodiak wheel event into signed raw zoom input.
pub fn normalized_wheel_zoom_delta(delta_y : Double) -> Float {
  if delta_y == 0.0 || !delta_y.is_finite() {
    0.0
  } else {
    let steps = delta_y / 53.0
    let sign = if steps < 0.0 { -1.0 } else { 1.0 }
    let magnitude = steps.abs().clamp(min=1.0, max=2.0).floor()
    Float::from_double(magnitude * sign * 0.5)
  }
}

///|
pub fn decode_game_wheel_events(raw : FixedArray[Double]) -> FixedArray[Double] {
  let result : Array[Double] = []
  let mut i = 0
  while i + 1 < raw.length() {
    let delta = raw.get(i).unwrap_or(0.0)
    let target_game = raw.get(i + 1).unwrap_or(0.0)
    if target_game == 1.0 && delta.is_finite() {
      result.push(delta)
    }
    i += 2
  }
  FixedArray::from_array(result)
}
