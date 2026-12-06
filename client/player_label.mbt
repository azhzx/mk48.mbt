///|
pub fn player_label(is_bot : Bool, display_name : String) -> String {
  let name = display_name.trim().to_owned()
  if name.length() > 0 {
    name
  } else if is_bot {
    "bot"
  } else {
    "Player"
  }
}
