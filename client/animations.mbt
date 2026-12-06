///|
#derive(Debug)
pub(all) struct SpriteAnimation {
  name : String
  position : @com.Vec2
  altitude : Float
  scale : Float
  start_time : Float
}

///|
pub fn animation_frame_index(
  animation : SpriteAnimation,
  time_seconds : Float,
) -> Int32? {
  let frame = ((time_seconds - animation.start_time) * 35.0).to_int()
  let count = animation_frame_count(animation.name)
  if frame < 0 || frame >= count {
    None
  } else {
    Some(frame)
  }
}

///|
pub fn animation_sortable(
  animation : SpriteAnimation,
  time_seconds : Float,
  entity_id : Int32,
) -> SortableSprite? {
  match animation_frame_index(animation, time_seconds) {
    Some(frame) =>
      match animation_frame_sprite(animation.name, frame) {
        Some(sprite) =>
          Some({
            alpha: 1.0,
            altitude: animation.altitude,
            dimensions: @com.Vec2::new(animation.scale, animation.scale),
            entity_id,
            height: 0.0,
            shadow_height: 0.0,
            sprite: sprite.name,
            transform: @com.Transform::from_position(animation.position),
          })
        None => None
      }
    None => None
  }
}

///|
pub fn contact_animation_name(
  kind : @com.EntityKind,
  sub_kind : @com.EntitySubKind,
) -> String? {
  match kind {
    Boat | Aircraft => Some("splash")
    Weapon =>
      match sub_kind {
        Missile | Sam | Rocket | RocketTorpedo | Shell => Some("explosion")
        _ => Some("splash")
      }
    _ => None
  }
}

///|
pub fn contact_animation_scale(damage : Float) -> Float {
  (damage.sqrt() * 10.0).clamp(min=5.0, max=40.0)
}

///|
/// Upstream game.rs collectible wave sway (wind 7,1.5).
pub fn collectible_wave_sway(
  position : @com.Vec2,
  velocity_mps : Float,
  time : Float,
) -> (@com.Vec2, @com.Angle) {
  let wind = @com.Vec2::new(7.0, 1.5)
  let p = position + wind.mul_float(time)
  let mut input = p.mul_float(0.1)
  input = @com.Vec2::new(input.x + input.y * 0.3, input.y)
  let f = @com.map_ranges(velocity_mps, 0.0, 4.0, 1.0, 0.0, true)
  let delta = @com.Vec2::new(
    Float::from_double(@math.sin(input.x.to_double())),
    Float::from_double(@math.sin(input.y.to_double())),
  ).mul_float(f * 0.9)
  let angle = @com.Angle::from_radians(
    Float::from_double(@math.sin((input.x * 0.7 + input.y * 1.3).to_double())) *
    (f * @com.PI_F32 / 10.0),
  )
  (delta, angle)
}
