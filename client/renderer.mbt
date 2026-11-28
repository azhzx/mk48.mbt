// Renderer using Canvas FFI
// Port of mk48 client rendering with FFI integration

///| Render the world
pub fn render(
  game : GameState,
  canvas : CanvasContext,
  width : Float,
  height : Float
) -> Unit {
  // Clear background
  canvas.clear("#2b5876")
  
  // Set camera transform
  let cam = game.camera
  let zoom = cam.zoom
  canvas.set_transform(
    width / 2.0 - cam.position.x * zoom,
    height / 2.0 + cam.position.y * zoom,
    zoom
  )
  
  // Draw grid (simplified)
  // In full version, would draw ocean grid texture
  
  // Draw entities
  for entity in game.world.entities.iter() {
    if entity.id.id != @sim.ENTITY_ID_UNSET {
      render_entity(entity, canvas)
    }
  }
  
  // Reset transform for HUD
  canvas.reset_transform()
  
  // Draw HUD
  render_hud(game, cam, canvas)
}

///| Render a single entity
fn render_entity(entity : @sim.Entity, canvas : CanvasContext) -> Unit {
  let pos = entity.transform.position
  let angle = entity.transform.direction
  let entity_type = entity.entity_type
  
  // Get sprite name from entity type
  let sprite = match entity_type {
    @com.EntityType::Dreadnought => "dreadnought"
    @com.EntityType::G5 => "g5"
    @com.EntityType::Battleship => "battleship"
    @com.EntityType::Destroyer => "destroyer"
    @com.EntityType::Submarine => "submarine"
    @com.EntityType::Torpedo => "torpedo"
    _ => "unknown"
  }
  
  // Draw sprite
  canvas.draw_sprite(sprite, pos.x, pos.y, angle, 1.0)
}