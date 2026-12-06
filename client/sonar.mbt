///|
pub fn sonar_cue(
  sub_kind : @com.EntitySubKind,
  sonar_range : Float,
  friendly : Bool,
) -> (String, Double)? {
  match sub_kind {
    Torpedo =>
      if sonar_range > 0.0 {
        Some(("sonar3", if friendly { 1.0 } else { 0.0 }))
      } else {
        None
      }
    Sonar => Some(("sonar3", 0.0))
    _ => None
  }
}
