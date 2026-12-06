///|
pub fn aircraft_ambient_volume(volume_sum : Float) -> Double {
  @math.ln(volume_sum.to_double() + 1.0)
}

///|
pub fn aircraft_ambient_should_play(volume_sum : Float) -> Bool {
  volume_sum > 0.01
}
