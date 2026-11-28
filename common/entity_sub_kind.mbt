// Port of mk48 common/src/entity/sub_kind.rs.

///|
#derive(Eq, Debug, Compare, Hash)
pub(all) enum EntitySubKind {
  Battleship
  Carrier
  Corvette
  Cruiser
  Depositor
  DepthCharge
  Destroyer
  Dreadnought
  Dredger
  Heli
  Hovercraft
  Icebreaker
  Gun
  Lcs
  Mine
  Minelayer
  Missile
  Mtb
  MissileBoat
  Pirate
  Plane
  Ram
  Rocket
  RocketTorpedo
  Sam
  Score
  Shell
  Sonar
  Structure
  Submarine
  Tanker
  Torpedo
  Tree
}
