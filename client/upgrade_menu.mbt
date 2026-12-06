///|
pub fn upgrade_menu_min_level(current_level : Int32) -> Int32 {
  current_level + 1
}

///|
pub fn clamp_upgrade_level(
  level : Int32,
  current_level : Int32,
  max_level : Int32,
) -> Int32 {
  let min_level = upgrade_menu_min_level(current_level)
  if max_level < min_level {
    min_level
  } else {
    level.clamp(min=min_level, max=max_level)
  }
}

///|
pub fn can_upgrade_at_level(
  current : @com.EntityType,
  candidate : @com.EntityType,
  level : Int32,
  score : Int32,
  allow_npc : Bool,
) -> Bool {
  candidate.data().level == level &&
  current.can_upgrade_to(candidate, score, allow_npc)
}
