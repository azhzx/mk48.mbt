///|
fn sortable_render_deck_height(entity_type : @com.EntityType) -> Float {
  let data = entity_type.data()
  if data.sub_kind is Submarine {
    return 0.0
  }
  if data.mast != @com.altitude_zero {
    return data.mast.to_meters() * 0.25
  }
  let mut height : Float = data.width.min(data.length) * 0.33
  if data.kind is Aircraft ||
    (data.kind is Obstacle && !(data.sub_kind is Tree)) {
    height *= 0.66
  }
  height
}

///|
pub(all) struct SortableSprite {
  alpha : Float
  altitude : Float
  dimensions : @com.Vec2
  entity_id : Int32
  height : Float
  shadow_height : Float
  sprite : String
  transform : @com.Transform
}

///|
pub fn SortableSprite::entity(
  id : Int32,
  entity_type : @com.EntityType,
  transform : @com.Transform,
  altitude : Float,
  alpha : Float,
) -> SortableSprite {
  let height = sortable_render_deck_height(entity_type)
  let altitude = altitude + height
  {
    alpha,
    altitude,
    dimensions: entity_type.data().dimensions(),
    entity_id: id,
    height,
    shadow_height: altitude,
    sprite: entity_type.sprite_name(),
    transform,
  }
}

///|
pub fn SortableSprite::child(
  id : Int32,
  parent : @com.EntityType,
  entity_type : @com.EntityType,
  transform : @com.Transform,
  altitude : Float,
  alpha : Float,
) -> SortableSprite {
  let height = sortable_render_deck_height(entity_type)
  {
    alpha,
    altitude: altitude + sortable_render_deck_height(parent) + height,
    dimensions: entity_type.data().dimensions(),
    entity_id: id,
    height,
    shadow_height: altitude + height,
    sprite: entity_type.sprite_name(),
    transform,
  }
}

///|
pub fn compare_sprites(a : SortableSprite, b : SortableSprite) -> Int32 {
  if a.altitude < b.altitude {
    -1
  } else if a.altitude > b.altitude {
    1
  } else {
    a.entity_id.compare(b.entity_id)
  }
}

///|
/// Upstream game.rs maps all submerged entities from alpha 0.2 to 1.0;
/// submerged boats cap at 0.7. Surface/airborne boats are opaque.
pub fn sprite_alpha(is_boat : Bool, altitude : @com.Altitude) -> Float {
  if !is_boat || altitude.is_submerged() {
    @com.map_ranges(
      altitude.to_norm(),
      -1.0,
      0.0,
      0.2,
      if is_boat {
        0.7
      } else {
        1.0
      },
      true,
    )
  } else {
    1.0
  }
}

///|
/// Adds the collectible wave sway (upstream game.rs) to a sprite.
pub fn SortableSprite::wave_swayed(
  self : SortableSprite,
  delta : @com.Vec2,
  angle : @com.Angle,
) -> SortableSprite {
  let t = self.transform
  {
    alpha: self.alpha,
    altitude: self.altitude,
    dimensions: self.dimensions,
    entity_id: self.entity_id,
    height: self.height,
    shadow_height: self.shadow_height,
    sprite: self.sprite,
    transform: {
      position: t.position + delta,
      direction: t.direction + angle,
      velocity: t.velocity,
    },
  }
}

///|
pub fn contact_sprites(
  contact : @sim.Contact,
  friendly : Bool,
) -> Array[SortableSprite] {
  let result : Array[SortableSprite] = []
  let id = contact.id().id
  let altitude = contact.altitude().to_meters()
  guard contact.entity_type() is Some(entity_type) else {
    result.push({
      alpha: 1.0,
      altitude: 0.0,
      dimensions: @com.Vec2::new(10.0, 10.0),
      entity_id: id,
      height: 0.0,
      shadow_height: 0.0,
      sprite: "contact",
      transform: contact.transform(),
    })
    return result
  }
  let data = entity_type.data()
  let alpha = sprite_alpha(contact.is_boat(), contact.altitude())
  result.push(
    SortableSprite::entity(
      id,
      entity_type,
      contact.transform(),
      altitude,
      alpha,
    ),
  )
  let angles = contact.turrets()
  if angles.length() != data.turrets.length() {
    return result
  }
  let fixed_angles = FixedArray::from_array(angles)
  if contact.is_boat() {
    let reloads = contact.reloads()
    for i = 0; i < data.armaments.length(); i = i + 1 {
      let armament = data.armaments[i]
      if armament.hidden ||
        armament.vertical ||
        !(armament.external || friendly) {
        continue
      }
      let reloaded = i < reloads.length() && reloads[i] == @com.ticks_zero
      let arm_alpha = alpha * (if reloaded { 1.0 } else { 0.5 })
      result.push(
        SortableSprite::child(
          id,
          entity_type,
          armament.entity_type,
          contact.transform() + data.armament_transform(fixed_angles, i),
          altitude + 0.02,
          arm_alpha,
        ),
      )
    }
  }
  for i = 0; i < data.turrets.length(); i = i + 1 {
    let turret = data.turrets[i]
    if turret.entity_type is Some(turret_type) {
      let pos = turret.position()
      let relative : @com.Transform = {
        position: pos,
        direction: angles[i],
        velocity: @com.velocity_zero,
      }
      let transform = contact.transform() +
        relative +
        @com.Transform::from_position(turret_type.data().offset())
      let turret_altitude = altitude +
        0.02 -
        (pos.x.abs() + pos.y.abs()) * 0.0001
      result.push(
        SortableSprite::child(
          id, entity_type, turret_type, transform, turret_altitude, alpha,
        ),
      )
    }
  }
  result
}

///|
pub fn sprite_vertices(sprites : Array[SortableSprite]) -> (String, Int32) {
  sprites.sort_by(compare_sprites)
  let out = StringBuilder()
  let mut count = 0
  for sprite in sprites {
    if sprite.alpha == 0.0 {
      continue
    }
    if find_sprite(sprite.sprite) is Some(s) {
      push_sprite(
        out,
        sprite.transform.position,
        @com.Vec2::new(
          sprite.dimensions.x / 2.0,
          sprite.dimensions.x / 2.0 / s.aspect,
        ),
        sprite.transform.direction.to_radians(),
        s.uv_rect(),
        sprite.alpha,
        sprite.altitude,
        sprite.height,
      )
      count += 6
    }
  }
  (out.to_string(), count)
}
