///|
pub fn music_priority(name : String) -> Int32? {
  if name == "achievement" {
    Some(0)
  } else if name == "dodge" {
    Some(1)
  } else if name == "intense" {
    Some(2)
  } else {
    None
  }
}

///|
pub fn music_can_play(
  current : String?,
  current_end_ms : Double,
  now_ms : Double,
  requested : String,
) -> Bool {
  match current {
    Some(name) =>
      if now_ms >= current_end_ms {
        true
      } else {
        match (music_priority(name), music_priority(requested)) {
          (Some(current_priority), Some(requested_priority)) =>
            requested_priority < current_priority
          _ => true
        }
      }
    None => true
  }
}
