// SPDX-License-Identifier: AGPL-3.0-or-later
// Pure geometry from upstream client/src/trail.rs.

///|
pub const SHELL_TRAIL_LIFESPAN : Float = 1.0

///|
pub fn shell_trail_endpoints(
  position : @com.Vec2,
  velocity : @com.Vec2,
) -> (@com.Vec2, @com.Vec2) {
  (position + velocity.mul_float(-@com.TICK_PERIOD_SECS), position)
}

///|
pub fn trail_alpha(alive : Float) -> Float {
  @com.map_ranges(alive, 0.0, SHELL_TRAIL_LIFESPAN, 0.05, 0.0, false)
}

///|
pub fn trail_wind_offset(wind : @com.Vec2, alive : Float) -> @com.Vec2 {
  wind.mul_float(alive)
}

///|
pub fn Trail::line_endpoints(
  self : Trail,
  time : Float,
  wind : @com.Vec2,
) -> (@com.Vec2, @com.Vec2) {
  let elapsed_start = time - self.created
  let clamped = (elapsed_start - self.lifespan).max(0.0)
  let start_age = elapsed_start.min(self.lifespan)
  let denom = self.updated - self.created
  let t = if denom > 0.0 {
    (clamped / denom).clamp(min=0.0, max=1.0)
  } else {
    1.0
  }
  let start = self.start.lerp(self.end, t) + trail_wind_offset(wind, start_age)
  let end_age = time - self.updated
  let end = self.end + trail_wind_offset(wind, end_age)
  (start, end)
}

///|
pub fn Trail::alpha_endpoints(self : Trail, time : Float) -> (Float, Float) {
  let start_age = (time - self.created).min(self.lifespan)
  let end_age = time - self.updated
  (trail_alpha(start_age), trail_alpha(end_age))
}

///|
pub struct Trail {
  created : Float
  start : @com.Vec2
  mut end : @com.Vec2
  mut updated : Float
  width : Float
  lifespan : Float
}

///|
pub fn Trail::new(
  position : @com.Vec2,
  width : Float,
  lifespan : Float,
  time : Float,
) -> Trail {
  {
    created: time,
    start: position,
    end: position,
    updated: time,
    width,
    lifespan,
  }
}

///|
pub fn Trail::update(self : Trail, position : @com.Vec2, time : Float) -> Unit {
  self.end = position
  self.updated = time
}

///|
pub fn Trail::expired(self : Trail, time : Float) -> Bool {
  self.updated < time - self.lifespan
}

///|
pub fn Trail::width(self : Trail) -> Float {
  self.width
}
