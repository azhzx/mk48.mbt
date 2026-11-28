// Camera control and viewport management
// Port of mk48 client/src/camera.rs

///| Camera state for rendering
pub struct Camera {
  /// Camera position in world coordinates
  mut position : @com.Vec2
  /// Zoom level (pixels per meter)
  mut zoom : Float
  /// Canvas dimensions
  mut canvas_width : Float
  mut canvas_height : Float
}

///| Create a new camera at origin
pub fn Camera::new() -> Camera {
  { position: @com.Vec2::zero(), zoom: 5.0, canvas_width: 800.0, canvas_height: 600.0 }
}

///| Update canvas dimensions
pub fn Camera::set_canvas_size(self : Camera, width : Float, height : Float) -> Unit {
  self.canvas_width = width
  self.canvas_height = height
}

///| Convert world position to screen coordinates
pub fn Camera::world_to_screen(self : Camera, world_pos : @com.Vec2) -> (Float, Float) {
  let relative = world_pos - self.position
  let screen_x = (self.canvas_width / 2.0) + (relative.x * self.zoom)
  let screen_y = (self.canvas_height / 2.0) - (relative.y * self.zoom)
  (screen_x, screen_y)
}

///| Convert screen position to world coordinates
pub fn Camera::screen_to_world(self : Camera, screen_x : Float, screen_y : Float) -> @com.Vec2 {
  let rel_x = (screen_x - (self.canvas_width / 2.0)) / self.zoom
  let rel_y = ((self.canvas_height / 2.0) - screen_y) / self.zoom
  self.position + @com.Vec2::new(rel_x, rel_y)
}

///| Get visible world bounds (min, max)
pub fn Camera::visible_bounds(self : Camera) -> (@com.Vec2, @com.Vec2) {
  let half_width = (self.canvas_width / 2.0) / self.zoom
  let half_height = (self.canvas_height / 2.0) / self.zoom
  let min = self.position - @com.Vec2::new(half_width, half_height)
  let max = self.position + @com.Vec2::new(half_width, half_height)
  (min, max)
}

///| Smoothly move camera toward target
pub fn Camera::lerp_to(self : Camera, target : @com.Vec2, alpha : Float) -> Unit {
  let dx = target.x - self.position.x
  let dy = target.y - self.position.y
  // Create new Vec2 instead of mutating fields
  self.position = @com.Vec2::new(
    self.position.x + (dx * alpha),
    self.position.y + (dy * alpha)
  )
}

///| Adjust zoom level
pub fn Camera::set_zoom(self : Camera, new_zoom : Float) -> Unit {
  self.zoom = new_zoom.clamp(min=1.0, max=20.0)
}
