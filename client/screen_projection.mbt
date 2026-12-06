///|
pub fn css_render_zoom(
  render_zoom : Float,
  backing_width : Float,
  css_width : Float,
) -> Float {
  if backing_width <= 0.0 {
    0.0
  } else {
    render_zoom * css_width / backing_width
  }
}

///|
pub fn world_to_css_screen(
  world_x : Float,
  world_y : Float,
  camera_x : Float,
  camera_y : Float,
  render_zoom : Float,
  backing_width : Float,
  backing_height : Float,
  css_width : Float,
  css_height : Float,
) -> (Float, Float) {
  if backing_width <= 0.0 || backing_height <= 0.0 {
    (0.0, 0.0)
  } else {
    let scale = css_render_zoom(render_zoom, backing_width, css_width)
    (
      css_width / 2.0 + (world_x - camera_x) * scale,
      css_height / 2.0 - (world_y - camera_y) * scale,
    )
  }
}

///|
/// World-space half extent for a viewport axis: backing pixels / (2 * pixels per world unit).
pub fn aim_world_scale(backing : Float, zoom : Float) -> Float {
  if zoom <= 0.0 {
    0.0
  } else {
    backing / (2.0 * zoom)
  }
}
