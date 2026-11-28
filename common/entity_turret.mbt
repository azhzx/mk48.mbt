// Port of mk48 common/src/entity/turret.rs.

///|
#derive(Debug)
pub(all) struct Turret {
  entity_type : EntityType?
  position_forward : Float
  position_side : Float
  angle : Angle
  speed : Angle
  azimuth_fl : Angle
  azimuth_fr : Angle
  azimuth_bl : Angle
  azimuth_br : Angle
}

///|
pub fn Turret::position(self : Turret) -> Vec2 {
  Vec2::new(self.position_forward, self.position_side)
}

///|
/// /// Returns whether the given boat-relative angle is within the azimuth /// (horizontal angle) limits, if any. /// /// Angles are counterclockwise. /// Each turret.azimuth_** angle is a restriction starting in the respective quadrant. /// /// ```text /// ------------BL-----------FL-BR--------\ /// |           ---- o=== ----             \ /// |           BR    ^      FR BL          |  <-- boat /// |               turret       ^-flipped / /// --------------------------------------/ /// ```
pub fn Turret::within_azimuth(self : Turret, curr : Angle) -> Bool { // The angle as it relates to the front azimuth limits.
  let azimuth_f = curr - self.angle
  if -self.azimuth_fr < azimuth_f && azimuth_f < self.azimuth_fl {
    false
  } else { // The angle as it relates to the back azimuth limits.
    let azimuth_b = angle_pi + curr - self.angle
    !(-self.azimuth_bl < azimuth_b && azimuth_b < self.azimuth_br)
  }
}
