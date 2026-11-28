// Port of mk48 server/src/entity_extension.rs: per-boat reloads/turrets/
// submerge/active/spawn-protection state.

///|
/// Additional fields for boats. Stored separately from Entity.
pub struct EntityExtension {
  // true means altitude target is MIN, false means ZERO.
  mut submerge : Bool
  mut submerge_delay : @com.Ticks
  /// Whether the player wants active sensors.
  mut active : Bool
  mut deactivate_delay : @com.Ticks
  /// @com.Ticks of protection remaining, zeroed if showing signs of aggression.
  mut spawn_protection_remaining : @com.Ticks
  /// 1 reload per armament, 0 = reloaded, MAX = limited and consumed.
  pub mut reloads : Array[@com.Ticks]
  /// 1 angle per turret relative to boat.
  pub mut turrets : Array[@com.Angle]
}

///|
/// How long spawn protection lasts (it linearly fades over this time).
pub const SPAWN_PROTECTION_INITIAL_TICKS : Int32 = 20 * 10

///|
/// How long deactivating sensors is delayed.
const DEACTIVATE_DELAY_TICKS : Int32 = 5

///|
/// How long submerging is delayed.
const SUBMERGE_DELAY_TICKS : Int32 = 8

///|
pub fn EntityExtension::default() -> EntityExtension {
  {
    submerge: false,
    submerge_delay: @com.ticks_zero,
    active: true,
    deactivate_delay: @com.ticks_zero,
    spawn_protection_remaining: @com.Ticks::from_repr(
      SPAWN_PROTECTION_INITIAL_TICKS,
    ),
    reloads: [],
    turrets: [],
  }
}

///|
/// Allocates reloads and turrets, sized to a particular entity type.
/// It also grants spawn protection for level-1 boats.
pub fn EntityExtension::change_entity_type(
  self : EntityExtension,
  entity_type : @com.EntityType,
) -> Unit {
  let data = entity_type.data()
  self.spawn_protection_remaining = if data.level == 1 {
    @com.Ticks::from_repr(SPAWN_PROTECTION_INITIAL_TICKS)
  } else {
    @com.ticks_zero
  }
  self.reloads = []
  for _ in 0..<data.armaments.length() {
    self.reloads.push(@com.ticks_zero)
  }
  self.turrets = []
  for t in data.turrets {
    self.turrets.push(t.angle)
  }
}

///|
/// Returns the target altitude of the boat from submerge.
pub fn EntityExtension::altitude_target(
  self : EntityExtension,
) -> @com.Altitude {
  if self.submerge && self.submerge_delay == @com.ticks_zero {
    @com.altitude_min
  } else {
    @com.altitude_zero
  }
}

///|
/// Sets submerge, possibly also setting submerge_delay to an appropriate value.
pub fn EntityExtension::set_submerge(
  self : EntityExtension,
  submerge : Bool,
) -> Unit {
  if submerge && !self.submerge {
    self.submerge_delay = @com.Ticks::from_repr(SUBMERGE_DELAY_TICKS)
  }
  self.submerge = submerge
}

///|
/// Returns whether active sensors, or within deactivate sensor delay.
pub fn EntityExtension::is_active(self : EntityExtension) -> Bool {
  self.active || self.deactivate_delay > @com.ticks_zero
}

///|
/// Sets active, possibly also setting deactivate_delay to an appropriate value.
pub fn EntityExtension::set_active(
  self : EntityExtension,
  active : Bool,
) -> Unit {
  if !active && self.active {
    self.deactivate_delay = @com.Ticks::from_repr(DEACTIVATE_DELAY_TICKS)
  }
  self.active = active
}

///|
/// Returns a multiplier for damage taken, taking into account spawn protection.
pub fn EntityExtension::spawn_protection(self : EntityExtension) -> Float {
  Float::from_int(
    SPAWN_PROTECTION_INITIAL_TICKS - self.spawn_protection_remaining.0,
  ) /
  Float::from_int(SPAWN_PROTECTION_INITIAL_TICKS)
}

///|
/// Clears any remaining spawn protection.
pub fn EntityExtension::clear_spawn_protection(self : EntityExtension) -> Unit {
  self.spawn_protection_remaining = @com.ticks_zero
}

///|
/// Subtracts from the player's tickers: submerge delay, deactivate delay,
/// spawn protection remaining.
pub fn EntityExtension::update_tickers(
  self : EntityExtension,
  delta : @com.Ticks,
) -> Unit {
  self.submerge_delay = self.submerge_delay.saturating_sub(delta)
  self.deactivate_delay = self.deactivate_delay.saturating_sub(delta)
  self.spawn_protection_remaining = self.spawn_protection_remaining.saturating_sub(
    delta,
  )
}
