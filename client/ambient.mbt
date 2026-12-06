///|
pub fn ocean_should_play(alive : Bool, dead : Bool) -> Bool {
  alive || dead
}

///|
pub fn ocean_loop_should_start(
  game_audio_active : Bool,
  context_running : Bool,
  source_playing : Bool,
) -> Bool {
  game_audio_active && context_running && !source_playing
}
