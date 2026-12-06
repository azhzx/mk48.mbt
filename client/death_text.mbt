///|
pub fn death_weapon_name(sub_kind : @com.EntitySubKind) -> String {
  match sub_kind {
    Depositor => "depositor"
    DepthCharge => "depth charge"
    Mine => "mine"
    Missile => "missile"
    RocketTorpedo => "rocket torpedo"
    Rocket => "rocket"
    Sam => "surface-to-air missile"
    Shell => "shell"
    Torpedo => "torpedo"
    _ => "???"
  }
}

///|
pub fn death_reason_text(reason : @sim.DeathReason) -> String {
  match reason {
    Boat(killer_alias~, ..) => "Crashed into " + killer_alias + "!"
    Border => "Crashed into the border!"
    Obstacle(entity_type) => "Crashed into " + entity_type.data().label + "!"
    Ram(killer_alias~, ..) => "Rammed by " + killer_alias + "!"
    Terrain => "Crashed into the ground!"
    Weapon(killer_alias~, weapon_type~, ..) =>
      "Sunk by " +
      killer_alias +
      " with a " +
      death_weapon_name(weapon_type.data().sub_kind) +
      "!"
    Landing(_) | Unknown => "Died of unexplained causes."
  }
}
