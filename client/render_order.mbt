///|
#derive(Eq, Debug)
pub enum SinglePlayerRenderPass {
  SeaParticles
  Sprites
  AirborneParticles
  ShellTrails
}

///|
pub fn single_player_render_order() -> Array[SinglePlayerRenderPass] {
  [SeaParticles, Sprites, AirborneParticles, ShellTrails]
}
