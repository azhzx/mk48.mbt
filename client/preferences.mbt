///|
pub fn stored_bool_preference(value : String, default_value : Bool) -> Bool {
  if value == "1" {
    true
  } else if value == "0" {
    false
  } else {
    default_value
  }
}

///|
pub fn stored_fps_preference(value : String) -> Bool {
  stored_bool_preference(value, false)
}

///|
pub fn stored_animations_preference(value : String) -> Bool {
  stored_bool_preference(value, false)
}

///|
pub fn stored_circle_hud_preference(value : String) -> Bool {
  stored_bool_preference(value, false)
}

///|
pub fn stored_music_preference(value : String) -> Bool {
  stored_bool_preference(value, true)
}

///|
pub fn stored_alias(value : String) -> String {
  let trimmed = value.trim().to_owned()
  if trimmed.length() == 0 {
    "Player"
  } else {
    trimmed
  }
}

///|
pub fn splash_should_show(alive : Bool, dead : Bool) -> Bool {
  !alive && !dead
}

///|
pub fn stored_waves_preference(value : String) -> Bool {
  stored_bool_preference(value, false)
}

///|
pub fn stored_shadows_preference(value : String) -> Bool {
  stored_bool_preference(value, true)
}
