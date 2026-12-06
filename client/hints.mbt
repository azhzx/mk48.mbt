///|
pub fn hint_visible(has_hint : Bool, started_at : Float, now : Float) -> Bool {
  has_hint && now - started_at < 5.0
}

///|
pub fn hint_should_restart(
  previous_type : String?,
  current_type : String?,
) -> Bool {
  previous_type != current_type
}

///|
pub fn entity_kind_hint(
  kind : @com.EntityKind,
  sub_kind : @com.EntitySubKind,
) -> String {
  if !(kind is Boat) {
    return ""
  }
  match sub_kind {
    Battleship => "Your ship has powerful guns and plenty of armor!"
    Carrier => "Your ship can launch aircraft with weapons of their own!"
    Corvette => "Your ship is small and difficult to hit!"
    Cruiser =>
      "Your ship is equipped with anti-ship and anti-submarine weapons!"
    Destroyer => "Your ship is equipped with a variety of weapons!"
    Dreadnought => "Your ship has powerful cannons!"
    Dredger => "Your ship can create and destroy land!"
    Hovercraft => "Your boat can travel on both land and water!"
    Icebreaker => "Your ship can plow through ice sheets!"
    Lcs =>
      "Your boat can unleash deadly weapons from within small island groups!"
    Minelayer => "Your boat can lay deadly magnetic mines"
    Mtb => "Your boat has torpedoes to sink other boats!"
    MissileBoat => "Your boat has missiles to sink other boats!"
    Ram => "Your boat is designed to ram other boats!"
    Submarine => "Your boat can deliver weapons from underwater!"
    Tanker => "Your boat gets double the value from oil barrels!"
    Pirate => "Yer ship be a sittin' duck"
    _ => ""
  }
}
