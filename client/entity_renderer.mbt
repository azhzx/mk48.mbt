// Entity rendering
// Port of mk48 client/src/armament.rs and other entity rendering

///| Render an entity (boat, torpedo, etc.)
pub fn render_entity(
  entity : @sim.Entity,
  camera : Camera,
  canvas : CanvasContext
) -> Unit {
  let (screen_x, screen_y) = camera.world_to_screen(entity.transform.position)
  let data = entity.data()
  let radius_pixels = data.radius * camera.zoom
  
  canvas.save()
  canvas.translate(screen_x, screen_y)
  canvas.rotate(entity.transform.direction.to_radians())
  
  // Draw based on entity type
  match entity.entity_type {
    @com.EntityType::G5 => {
      // Small torpedo boat - draw as triangle
      canvas.set_fill_style("#4CAF50")
      draw_boat_triangle(canvas, radius_pixels * 2.0, radius_pixels)
    }
    @com.EntityType::Dreadnought => {
      // Large battleship - draw as larger triangle
      canvas.set_fill_style("#2196F3")
      draw_boat_triangle(canvas, radius_pixels * 3.0, radius_pixels * 1.5)
    }
    @com.EntityType::Bismarck => {
      // Bismarck battleship
      canvas.set_fill_style("#1565C0")
      draw_boat_triangle(canvas, radius_pixels * 3.5, radius_pixels * 1.8)
    }
    @com.EntityType::Mark18 => {
      // Torpedo - draw as small triangle
      canvas.set_fill_style("#FFC107")
      draw_torpedo(canvas, radius_pixels)
    }
    _ => {
      // Default: draw as circle
      canvas.set_fill_style("#9C27B0")
      canvas.begin_path()
      canvas.arc(0.0, 0.0, radius_pixels, 0.0, 6.28)
      canvas.fill()
    }
  }
  
  canvas.restore()
}

///| Helper function to draw boat as triangle
fn draw_boat_triangle(canvas : CanvasContext, length : Float, width : Float) -> Unit {
  canvas.begin_path()
  canvas.move_to(length / 2.0, 0.0)
  canvas.line_to(-length / 2.0, width / 2.0)
  canvas.line_to(-length / 4.0, 0.0)
  canvas.line_to(-length / 2.0, -width / 2.0)
  canvas.line_to(length / 2.0, 0.0)
  canvas.fill()
}

///| Helper function to draw torpedo
fn draw_torpedo(canvas : CanvasContext, size : Float) -> Unit {
  canvas.begin_path()
  canvas.move_to(size, 0.0)
  canvas.line_to(-size, size / 2.0)
  canvas.line_to(-size / 2.0, 0.0)
  canvas.line_to(-size, -size / 2.0)
  canvas.line_to(size, 0.0)
  canvas.fill()
}

///| Render all visible entities
pub fn render_entities(
  game : GameState,
  camera : Camera,
  canvas : CanvasContext
) -> Unit {
  let (_, _) = camera.visible_bounds()
  
  // Simple: render all entities (TODO: frustum culling for performance)
  for entity in game.world.entities.iter_all() {
    let (_, e) = entity
    render_entity(e, camera, canvas)
  }
}
