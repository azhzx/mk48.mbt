// Port of mk48 common/src/entity/armament.rs.

///|
#derive(Debug)
pub(all) struct Armament {
  entity_type : EntityType
  reload_override : Ticks?
  hidden : Bool
  external : Bool
  vertical : Bool
  position_forward : Float
  position_side : Float
  angle : Angle
  turret : Int32?
}

///|
pub fn Armament::reload(self : Armament) -> Ticks {
  match self.reload_override {
    Some(t) => t
    None => self.entity_type.data().reload
  }
}

///|
pub fn Armament::position(self : Armament) -> Vec2 {
  Vec2::new(self.position_forward, self.position_side)
}

///|
/// /// Reports if two armaments are similar enough to reload together /// (presumably will be grouped in GUI).
pub fn Armament::is_similar_to(self : Armament, other : Armament) -> Bool {
  self.entity_type == other.entity_type && self.turret == other.turret
}
