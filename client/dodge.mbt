///|
pub fn dodge_contribution(
  kind : @com.EntityKind,
  sub_kind : @com.EntitySubKind,
  friendly : Bool,
  inbound : Bool,
  distance : Float,
  player_submerged : Bool,
) -> Float {
  if friendly || distance >= 250.0 {
    0.0
  } else {
    let scale : Float = (1000.0 : Float) / ((500.0 : Float) + distance)
    match kind {
      Boat =>
        if sub_kind is Ram && inbound && !player_submerged {
          (2.0 : Float) * scale
        } else {
          0.0
        }
      Weapon =>
        match sub_kind {
          Torpedo => if inbound { scale } else { 0.0 }
          DepthCharge | Mine => scale
          _ => 0.0
        }
      _ => 0.0
    }
  }
}

///|
pub fn dodge_should_play(total : Float) -> Bool {
  total >= 3.0
}
