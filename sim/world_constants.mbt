// Port of mk48 common/src/world.rs and the EntityId type.

///|
/// Identifies an entity (nonzero, unique, delayed reuse).
#derive(Eq, Debug, Hash)
pub(all) struct EntityId {
  pub id : Int32
}

///|
/// Everything with a y coordinate above this is in the arctic biome.
pub const WORLD_ARCTIC : Float = 1250.0

///|
/// Everything with a y coordinate below this is in the tropics biome.
pub const WORLD_TROPICS : Float = -2250.0

///|
/// Returns if an entity is outside its spawnable area such as ocean for
/// dredger or arctic for icebreaker.
pub fn outside_strict_area(
  entity_type : @com.EntityType,
  position : @com.Vec2,
) -> Bool {
  match distance_to_strict_area_border(entity_type, position) {
    Some(d) => d < 0.0
    None => false
  }
}

///|
/// Returns a clamped y position of an entity to its reachable area's border.
pub fn clamp_y_to_strict_area_border(
  entity_type : @com.EntityType,
  y : Float,
) -> Float {
  match strict_area_border(entity_type) {
    Some((height, above)) => if above { y.min(height) } else { y.max(height) }
    None => y
  }
}

///|
/// Returns the distance to the entity's reachable area's border such as
/// distance to arctic for dredger. If it's negative the entity is behind the
/// border and should be moved.
pub fn distance_to_strict_area_border(
  entity_type : @com.EntityType,
  position : @com.Vec2,
) -> Float? {
  match strict_area_border(entity_type) {
    Some((height, above)) =>
      if above {
        Some(height - position.y)
      } else {
        Some(position.y - height)
      }
    None => None
  }
}

///|
/// Returns the y position of the area's border and whether it's above or below.
pub fn strict_area_border(entity_type : @com.EntityType) -> (Float, Bool)? {
  if entity_type.data().sub_kind is Dredger {
    Some((WORLD_ARCTIC, true))
  } else if entity_type.data().sub_kind is Icebreaker {
    Some((WORLD_ARCTIC, false))
  } else {
    None
  }
}

///|
/// Returns the distance to the entity's spawnable area's border.
pub fn distance_to_soft_area_border(
  entity_type : @com.EntityType,
  position : @com.Vec2,
) -> Float {
  let (height, above) = soft_area_border(entity_type)
  if above {
    height - position.y
  } else {
    position.y - height
  }
}

///|
/// Returns the y position of the soft area's border and whether above/below.
pub fn soft_area_border(entity_type : @com.EntityType) -> (Float, Bool) {
  if entity_type.data().sub_kind is Icebreaker {
    (WORLD_ARCTIC, false)
  } else {
    (WORLD_ARCTIC, true)
  }
}

///|
/// Returns the normal of the area's border (points to where the area ends).
pub fn strict_area_border_normal(entity_type : @com.EntityType) -> @com.Vec2? {
  match strict_area_border(entity_type) {
    Some((_, above)) =>
      Some(
        if above {
          @com.Vec2::new(0.0, -1.0)
        } else {
          @com.Vec2::new(0.0, 1.0)
        },
      )
    None => None
  }
}
