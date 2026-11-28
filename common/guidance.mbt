// Port of mk48's Guidance: the control input to apply_guidance.

///|
#derive(Eq, Debug)
pub(all) struct Guidance {
  mut direction_target : Angle
  mut velocity_target : Velocity
}

///|
/// /// Returns a zero Guidance.
pub fn Guidance::new() -> Guidance {
  { direction_target: angle_zero, velocity_target: velocity_zero, }
}

///|
pub fn Guidance::Guidance(
  direction_target~ : Angle,
  velocity_target~ : Velocity,
) -> Guidance {
  { direction_target, velocity_target, }
}
