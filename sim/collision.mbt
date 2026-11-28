// Port of mk48 server/src/collision.rs.

///|
/// Performs a simple radius check (faster but less accurate than SAT).
pub fn radius_collision(
  transform : @com.Transform,
  radius : Float,
  other_transform : @com.Transform,
  other_radius : Float,
  delta_seconds : Float,
) -> Bool {
  let sweep = transform.velocity.to_mps() * delta_seconds
  let other_sweep = other_transform.velocity.to_mps() * delta_seconds

  let d2 = transform.position.distance_squared(other_transform.position)
  let r2 = (radius + other_radius + sweep + other_sweep) *
    (radius + other_radius + sweep + other_sweep)

  d2 <= r2
}

///|
/// Performs continuous rectangle-based separating axis theorem collision.
pub fn sat_collision(
  transform_in : @com.Transform,
  dimensions_in : @com.Vec2,
  radius : Float,
  other_transform_in : @com.Transform,
  other_dimensions_in : @com.Vec2,
  other_radius : Float,
  delta_seconds : Float,
) -> Bool {
  let transform = transform_in
  let mut dimensions = dimensions_in
  let other_transform = other_transform_in
  let mut other_dimensions = other_dimensions_in

  let sweep = transform.velocity.to_mps() * delta_seconds
  let other_sweep = other_transform.velocity.to_mps() * delta_seconds

  let d2 = transform.position.distance_squared(other_transform.position)
  let r2 = (radius + other_radius + sweep + other_sweep) *
    (radius + other_radius + sweep + other_sweep)
  if d2 > r2 {
    return false
  }

  let axis_normal = transform.direction.to_vec()
  let other_axis_normal = other_transform.direction.to_vec()

  let transform_position = transform.position +
    axis_normal.mul_float(sweep * 0.5)
  let other_transform_position = other_transform.position +
    other_axis_normal.mul_float(other_sweep * 0.5)

  dimensions = dimensions + @com.Vec2::new(sweep, 0.0)
  other_dimensions = other_dimensions + @com.Vec2::new(other_sweep, 0.0)

  // Make math easier later on.
  let other_dimensions = other_dimensions.mul_float(0.5)
  let dimensions = dimensions.mul_float(0.5)

  sat_collision_half(
    transform_position, other_transform_position, axis_normal, other_axis_normal,
    dimensions, other_dimensions,
  ) &&
  sat_collision_half(
    other_transform_position, transform_position, other_axis_normal, axis_normal,
    other_dimensions, dimensions,
  )
}

///|
/// Performs half an SAT test (checks angles of one of two rectangles).
fn sat_collision_half(
  position : @com.Vec2,
  other_position : @com.Vec2,
  axis_normal_in : @com.Vec2,
  other_axis_normal : @com.Vec2,
  dimensions : @com.Vec2,
  other_dimensions : @com.Vec2,
) -> Bool {
  let other_axis_tangent = other_axis_normal.perp()

  let other_ps = [
    other_position +
    other_axis_normal.mul_float(other_dimensions.x) +
    other_axis_tangent.mul_float(other_dimensions.y),
    other_position +
    other_axis_normal.mul_float(other_dimensions.x) -
    other_axis_tangent.mul_float(other_dimensions.y),
    other_position -
    other_axis_normal.mul_float(other_dimensions.x) -
    other_axis_tangent.mul_float(other_dimensions.y),
    other_position -
    other_axis_normal.mul_float(other_dimensions.x) +
    other_axis_tangent.mul_float(other_dimensions.y),
  ]

  let mut axis_normal = axis_normal_in
  for f = 0; f < 4; f = f + 1 {
    let dimension = if f % 2 == 0 { dimensions.x } else { dimensions.y }

    let dot = position.dot(axis_normal)

    // Dimension is always positive, so min < max.
    let min = dot - dimension
    let max = dot + dimension

    let mut less = true
    let mut greater = true

    for other_p in other_ps {
      let d = other_p.dot(axis_normal)
      less = less && d < min
      greater = greater && d > max
    }

    if less || greater {
      return false
    }

    // Start over with next axis.
    axis_normal = axis_normal.perp()
  }

  true
}
