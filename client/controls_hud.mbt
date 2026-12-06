///|
pub fn active_sensor_available(
  has_radar : Bool,
  submerged : Bool,
  has_sonar : Bool,
  airborne : Bool,
) -> Bool {
  (has_radar && !submerged) || (has_sonar && !airborne)
}

///|
pub fn surface_control_available(sub_kind : @com.EntitySubKind) -> Bool {
  sub_kind is Submarine
}

///|
pub fn active_sensor_label(active : Bool) -> String {
  "Active sensors: " + (if active { "On" } else { "Off" })
}

///|
pub fn surface_control_label(submerged : Bool) -> String {
  if submerged {
    "Surface"
  } else {
    "Dive"
  }
}
