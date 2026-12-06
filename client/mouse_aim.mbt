///|
pub fn mouse_aim_world(
  canvas_inside : Bool,
  client_x : Double,
  client_y : Double,
  rect_x : Float,
  rect_y : Float,
  rect_width : Float,
  rect_height : Float,
  camera_x : Float,
  camera_y : Float,
  zoom_x : Float,
  zoom_y : Float,
) -> @com.Vec2? {
  if !canvas_inside ||
    rect_width <= 0.0 ||
    rect_height <= 0.0 ||
    zoom_x <= 0.0 ||
    !rect_width.is_finite() ||
    !rect_height.is_finite() ||
    !zoom_x.is_finite() ||
    !zoom_y.is_finite() {
    None
  } else {
    let x = @com.map_ranges(
      Float::from_double(client_x),
      rect_x,
      rect_x + rect_width,
      -1.0,
      1.0,
      false,
    )
    let y = @com.map_ranges(
      Float::from_double(client_y),
      rect_y + rect_height,
      rect_y,
      -1.0,
      1.0,
      false,
    )
    Some(@com.Vec2::new(camera_x + x * zoom_x, camera_y - y * zoom_y))
  }
}

///|
pub fn mouse_aim_source_valid(
  canvas_hover : Bool,
  touch_position_valid : Bool,
  document_focused : Bool,
) -> Bool {
  document_focused && (canvas_hover || touch_position_valid)
}
