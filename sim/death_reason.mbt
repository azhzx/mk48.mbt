// Port of mk48 common/src/death_reason.rs.

///|
/// What a player (or entity) collided with in order to die.
#derive(Debug)
pub(all) enum DeathReason {
  /// For non-boats landing (contains index of armament aka landing pad).
  Landing(Int32)
  /// For boats and non-boats.
  Border
  Terrain
  /// Used by boats only for leaving game.
  Unknown
  /// Only for boats.
  Boat(killer_alias~ : String, killer_score~ : Int32)
  /// Killed by an obstacle (e.g. HQ).
  Obstacle(@com.EntityType)
  /// Killed by ramming.
  Ram(killer_alias~ : String, killer_score~ : Int32)
  /// Killed by a weapon.
  Weapon(
    killer_alias~ : String,
    killer_score~ : Int32,
    weapon_type~ : @com.EntityType,
  )
}

///|
/// Returns whether the death was caused by another player, as opposed to
/// natural causes.
pub fn DeathReason::is_due_to_player(self : DeathReason) -> Bool {
  match self {
    Unknown => false
    Border => false
    Landing(_) => false
    Terrain => false
    Boat(..) => true
    Obstacle(entity_type) =>
      // The assumption is that all boats are controlled by players, and
      // therefore should kill via Boat not Obstacle.
      !(entity_type.data().kind is Boat)
    Ram(..) => true
    Weapon(..) => true
  }
}

///|
/// All deaths are created equal (for the purposes of sorting mutations).
pub fn DeathReason::compare_for_sort(
  self : DeathReason,
  _other : DeathReason,
) -> Int32 {
  ignore(self)
  0
}
