// HUD (Heads-Up Display) UI
// Port of mk48 client/src/game.rs (UI part)

///| Render HUD
pub fn render_hud(game : GameState, camera : Camera, canvas : CanvasContext) -> Unit {
  canvas.set_fill_style("white")
  
  // Player info
  match game.player_id {
    Some(pid) => {
      match @sim.get_player_boat(game.world, pid) {
        Some(entity) => {
          // Get player score
          let score = match entity.player {
            Some(tuple) => tuple.player.score
            None => 0
          }
          let level = @com.score_to_level(score)
          
          // Draw player info (text rendering is a stub for now)
          // In real implementation, these would use canvas.fillText() via FFI
          let _ = level // Use level to avoid warning
        }
        None => ()  // Changed from {}
      }
    }
    None => ()  // Changed from {}
  }
}
