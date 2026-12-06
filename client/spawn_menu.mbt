///|
pub fn spawn_menu_level(score : Int32) -> Int32 {
  @com.score_to_level(score)
}

///|
pub fn clamp_spawn_level(level : Int32, max_level : Int32) -> Int32 {
  level.clamp(min=1, max=max_level.max(1))
}

///|
pub fn shift_spawn_level(
  level : Int32,
  delta : Int32,
  max_level : Int32,
) -> Int32 {
  clamp_spawn_level(level + delta, max_level)
}

///|
pub fn can_spawn_at_level(
  entity_type : @com.EntityType,
  level : Int32,
  allow_npc : Bool,
) -> Bool {
  entity_type.can_spawn_as(@com.level_to_score(level), allow_npc) &&
  entity_type.data().level == level
}

///|
pub fn can_spawn_at_current_level(
  entity_type : @com.EntityType,
  score : Int32,
  allow_npc : Bool,
) -> Bool {
  can_spawn_at_level(entity_type, spawn_menu_level(score), allow_npc)
}
