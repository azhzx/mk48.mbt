// Port of mk48 common/src/entity/kind.rs.

///|
/// /// A range of Ticks (inclusive), standing in for Rust's RangeInclusive<Ticks>.
#derive(Eq, Debug)
pub(all) struct TicksRange {
  start : Ticks
  end : Ticks
}

///|
#derive(Eq, Debug, Compare, Hash)
pub(all) enum EntityKind {
  Aircraft
  Boat
  Collectible
  Decoy
  Obstacle
  Turret
  Weapon
}

///|
/// /// After how many ticks of not hearing about an entity should we assume it is /// gone/no longer visible. This allows the server to optimize bandwidth usage /// by transmitting certain entities less frequently. /// /// The higher end of the range is used (for efficiency) except if the velocity /// is above a certain threshold. /// /// To guarantee some updates are sent, make sure the (start + 1) divides (end + 1).
pub fn EntityKind::keep_alive(self : EntityKind) -> TicksRange {
  match self {
    Boat | Decoy | Weapon | Aircraft | Turret =>
      { start: Ticks::from_repr(0), end: Ticks::from_repr(0), }
    Collectible => { start: Ticks::from_repr(2), end: Ticks::from_repr(5), }
    Obstacle =>
      {
        start: Ticks::from_repr(MAX_KEEP_ALIVE_TICKS),
        end: Ticks::from_repr(MAX_KEEP_ALIVE_TICKS),
      }
  }
}
