///|
pub fn circle_hud_radius(
  speed_mps : Float,
  max_speed_mps : Float,
  start : Float,
  end : Float,
  clamp_to_range : Bool,
) -> Float {
  @com.map_ranges(speed_mps, 0.0, max_speed_mps, start, end, clamp_to_range)
}

///|
pub fn circle_hud_thickness(zoom : Float) -> Float {
  (0.0025 : Float) * zoom
}

///|
pub fn push_hud_circle(
  out : StringBuilder,
  center : @com.Vec2,
  radius : Float,
  half_width : Float,
  alpha : Float,
  segments : Int32,
) -> Int32 {
  let tau : Float = 6.2831855
  for i = 0; i < segments; i = i + 1 {
    let a0 = tau * Float::from_int(i) / Float::from_int(segments)
    let a1 = tau * Float::from_int(i + 1) / Float::from_int(segments)
    let p0 = center +
      @com.Vec2::new(
        Float::from_double(@math.cos(a0.to_double())) * radius,
        Float::from_double(@math.sin(a0.to_double())) * radius,
      )
    let p1 = center +
      @com.Vec2::new(
        Float::from_double(@math.cos(a1.to_double())) * radius,
        Float::from_double(@math.sin(a1.to_double())) * radius,
      )
    push_trail_ribbon(out, p0, p1, half_width, alpha, alpha)
  }
  segments * 6
}

///|
pub fn circle_hud_bearing_angle(
  target_radians : Float,
  reversing : Bool,
) -> Float {
  if reversing {
    target_radians + @com.PI_F32
  } else {
    target_radians
  }
}

///|
pub fn circle_hud_bearing_uses_reverse_color(
  velocity_target_mps : Float,
  reversing : Bool,
  is_boat : Bool,
) -> Bool {
  is_boat &&
  (velocity_target_mps < 0.0 || (velocity_target_mps == 0.0 && reversing))
}

///|
pub fn reverse_hud_range(
  radii_start : Float,
  radii_end : Float,
  thickness : Float,
) -> (Float, Float) {
  let start = radii_start + thickness * 0.5
  (start, start + (radii_end - start) * 0.1)
}

///|
pub fn hud_bearing_visible(circle_hud : Bool, holding_control : Bool) -> Bool {
  circle_hud || holding_control
}

///|
pub fn circle_hud_bearing_segment(
  center : @com.Vec2,
  bearing : @com.Angle,
  inner_radius : Float,
  outer_radius : Float,
  thickness : Float,
  circle_hud : Bool,
) -> (@com.Vec2, @com.Vec2) {
  let overlap = if circle_hud { thickness * 0.5 } else { 0.0 }
  let direction = bearing.to_vec()
  (
    center + direction.mul_float(inner_radius + overlap),
    center + direction.mul_float(outer_radius - overlap),
  )
}

///|
pub fn target_is_reversing(target_mps : Float, reversing_latch : Bool) -> Bool {
  target_mps < 0.0 || (target_mps == 0.0 && reversing_latch)
}

///|
pub fn circle_hud_has_reverse(level : Int32) -> Bool {
  level > 1
}

///|
pub fn circle_hud_can_reverse(
  first_control : Bool,
  target_mps : Float,
  has_reverse : Bool,
) -> Bool {
  has_reverse && (!first_control || target_mps < 0.0)
}

///|
pub fn circle_hud_should_draw_rings(enabled : Bool) -> Bool {
  enabled
}

///|
pub fn has_reverse_speed(level : Int32) -> Bool {
  level > 1
}

///|
pub fn circle_hud_bearing_arrow_scale(
  hud_thickness : Float,
  target_speed_ratio : Float,
  segment_length : Float,
  inner_radius : Float,
) -> Float {
  let scale = (hud_thickness * 2.0).min(inner_radius * 0.03).max(hud_thickness)
  let adjusted = if segment_length * target_speed_ratio < scale * 2.5 {
    scale * 2.5
  } else {
    scale
  }
  adjusted
}

///|
pub fn circle_hud_arrow_scale(
  hud_thickness : Float,
  target_speed_ratio : Float,
  segment_length : Float,
  inner_radius : Float,
) -> Float {
  let mut scale = (hud_thickness * 2.0)
    .min(inner_radius * 0.03)
    .max(hud_thickness)
  let new_scale = scale * 2.5
  if segment_length * target_speed_ratio < new_scale {
    scale = new_scale
  }
  scale
}

///|
pub fn circle_hud_arrow_line_end(
  start : @com.Vec2,
  direction : @com.Vec2,
  length : Float,
  scale : Float,
  circle_hud : Bool,
) -> @com.Vec2 {
  if circle_hud {
    start + direction.mul_float(length)
  } else {
    start + direction.mul_float((length - scale).max(0.0))
  }
}

///|
pub fn circle_hud_arrow_center(
  start : @com.Vec2,
  direction : @com.Vec2,
  scale : Float,
  circle_hud : Bool,
) -> @com.Vec2 {
  if circle_hud {
    start
  } else {
    start + direction.mul_float(scale * 0.5)
  }
}

///|
pub fn circle_hud_arrow_geometry(
  center : @com.Vec2,
  bearing : @com.Angle,
  start_radius : Float,
  end_radius : Float,
  hud_thickness : Float,
  target_speed_ratio : Float,
  circle_hud : Bool,
) -> (@com.Vec2, @com.Vec2, Float) {
  let direction = bearing.to_vec()
  let start = center + direction.mul_float(start_radius)
  let segment_length = end_radius - start_radius
  let ratio = target_speed_ratio.max(0.0).min(1.0)
  let scale = circle_hud_arrow_scale(
    hud_thickness, ratio, segment_length, start_radius,
  )
  if circle_hud {
    (center + direction.mul_float(end_radius), center, scale)
  } else {
    let scale_t = scale / segment_length
    let center_t = (ratio - scale_t * 0.5).max(scale_t * 0.5)
    let line_t = (ratio - scale_t).max(0.0)
    (
      start + direction.mul_float(segment_length * line_t),
      start + direction.mul_float(segment_length * center_t),
      scale,
    )
  }
}

///|
pub fn circle_hud_bearing_line_length(
  inner_radius : Float,
  outer_radius : Float,
  target_ratio : Float,
  circle_hud : Bool,
) -> Float {
  let length = outer_radius - inner_radius
  if circle_hud {
    length
  } else {
    let ratio = target_ratio.max(0.0).min(1.0)
    let scale = circle_hud_arrow_scale(1.0, ratio, length, inner_radius)
    (length * ratio - scale).max(0.0)
  }
}

///|
pub fn circle_hud_reverse_offsets() -> (Float, Float) {
  let reverse_angle = @com.PI_F32 * 3.0 / 8.0
  (-reverse_angle * 0.5, reverse_angle * 0.5)
}

///|
pub fn push_hud_triangle(
  out : StringBuilder,
  center : @com.Vec2,
  scale : Float,
  rotation : Float,
  alpha : Float,
) -> Int32 {
  let forward = @com.Vec2::new(
    Float::from_double(@math.cos(rotation.to_double())),
    Float::from_double(@math.sin(rotation.to_double())),
  )
  let side = @com.Vec2::new(-forward.y, forward.x)
  let tip = center + forward.mul_float(scale * 0.5)
  let back = center - forward.mul_float(scale * 0.5)
  let left = back + side.mul_float(scale * 0.5)
  let right = back - side.mul_float(scale * 0.5)
  for point in [tip, left, right] {
    if out.to_string().length() > 0 {
      out.write_string(",")
    }
    out.write_string(
      point.x.to_string() +
      "," +
      point.y.to_string() +
      ",0,0," +
      alpha.to_string(),
    )
  }
  3
}
