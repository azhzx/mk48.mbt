///|
pub fn one_decimal(value : Float) -> String {
  let negative = value < 0.0
  let tenths = (value.abs() * 10.0 + 0.5).to_int()
  let whole = tenths / 10
  let fraction = tenths % 10
  (if negative { "-" } else { "" }) +
  whole.to_string() +
  "." +
  fraction.to_string()
}

///|
pub fn fmt_status_position(position : @com.Vec2) -> String {
  let x = (position.x.abs() + 0.5).to_int()
  let y = (position.y.abs() + 0.5).to_int()
  let east_west = x.to_string() + (if position.x >= 0.0 { "E" } else { "W" })
  let north_south = y.to_string() + (if position.y >= 0.0 { "N" } else { "S" })
  pad_left_nbsp("(" + east_west, 6) +
  ", " +
  pad_left_nbsp(north_south, 5) +
  ")"
}

///|
pub fn pad_left_nbsp(value : String, width : Int32) -> String {
  let padding = (width - value.length()).max(0)
  let mut prefix = ""
  for _ in 0..<padding {
    prefix += " "
  }
  prefix + value
}

///|
pub fn pad_right_nbsp(value : String, width : Int32) -> String {
  let padding = (width - value.length()).max(0)
  let mut suffix = ""
  for _ in 0..<padding {
    suffix += " "
  }
  value + suffix
}

///|
pub fn status_information(
  label : String,
  velocity : @com.Velocity,
  direction : @com.Angle,
  position : @com.Vec2,
) -> String {
  let hull = label.replace(old=" ", new=" ")
  let speed = pad_left_nbsp(one_decimal(velocity.to_knots()) + "kn", 4)
  let bearing = pad_left_nbsp(direction.to_bearing().to_string(), 3)
  let cardinal = pad_right_nbsp("[" + direction.to_cardinal() + "]", 4)
  let coordinates = fmt_status_position(position)
  hull + " " + speed + " " + bearing + "° " + cardinal + " " + coordinates
}

///|
pub fn status_information_with_fps(status : String, fps : Float?) -> String {
  match fps {
    Some(value) => status + " " + pad_left_nbsp(one_decimal(value), 5) + " fps"
    None => status
  }
}
