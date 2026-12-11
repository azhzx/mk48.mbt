// Port of mk48 server/src/player.rs, adapted for a single-threaded
// single-player simulation: no Arc/AtomicRefCell — players are GC'd
// reference structs shared directly with entities.

///|
/// Identifies a player. Humans get small ids; bots have bit 30 set.
#derive(Eq, Debug, Hash)
pub(all) struct PlayerId {
  id : Int32
}

///|
pub fn PlayerId::human(id : Int32) -> PlayerId {
  { id: id.clamp(min=1, max=0x3FFFFFFF), }
}

///|
pub fn PlayerId::bot(id : Int32) -> PlayerId {
  { id: 0x40000000 | id.clamp(min=1, max=0x3FFFFFFF), }
}

///|
pub fn PlayerId::is_bot(self : PlayerId) -> Bool {
  (self.id & 0x40000000) != 0
}

///|
pub fn PlayerId::get(self : PlayerId) -> Int32 {
  self.id & 0x3FFFFFFF
}

///|
/// Rank number 1-6 (None for bots/unranked). Higher = more prestigious.
#derive(Eq, Debug, Compare)
pub(all) enum RankNumber {
  Rank1
  Rank2
  Rank3
  Rank4
  Rank5
  Rank6
}

///|
pub fn RankNumber::get(self : RankNumber) -> Int32 {
  match self {
    Rank1 => 1
    Rank2 => 2
    Rank3 => 3
    Rank4 => 4
    Rank5 => 5
    Rank6 => 6
  }
}

///|
/// Set based on player inputs. Cleared each physics tick.
#derive(Eq, Debug)
pub(all) struct Flags {
  /// Player just left the game so all of its entities should be removed.
  mut left_game : Bool
  /// Player just left a team that has other players so all mines should be removed.
  mut left_populated_team : Bool
  /// Player just upgraded and all limited entities should be removed.
  mut upgraded : Bool
}

///|
pub fn Flags::default() -> Flags {
  { left_game: false, left_populated_team: false, upgraded: false, }
}

///|
/// Status is an enumeration of mutually exclusive player states.
#derive(Debug)
pub(all) enum Status {
  /// Player has a boat.
  Alive(entity_index~ : EntityIndex, aim_target~ : @com.Vec2?)
  /// Player had a boat.
  Dead(
    reason~ : DeathReason,
    position~ : @com.Vec2,
    dead_tick~ : Int32,
    visual_range~ : Float,
  )
  /// Player never had a boat.
  Spawning
}

///|
pub fn Status::new_alive(entity_index : EntityIndex) -> Status {
  Alive(entity_index~, aim_target=None)
}

///|
/// Returns whether the status matches Status::Alive.
pub fn Status::is_alive(self : Status) -> Bool {
  self is Alive(..)
}

///|
/// Returns whether the status matches Status::Dead.
pub fn Status::is_dead(self : Status) -> Bool {
  self is Dead(..)
}

///|
/// Hints from client (aspect ratio hint; unused in single player but ported).
#derive(Debug)
pub(all) struct Hint {
  mut aspect : Float
}

///|
pub fn Hint::default() -> Hint {
  { aspect: 1.0, }
}

///|
/// A player, either a real person or a bot.
pub struct TempPlayer {
  player_id : PlayerId
  mut player_alias : String
  rank : RankNumber?
  mut score : Int32
  /// Bots and humans alike may be in teams (teams unused in single player).
  team_id : Int32?
  /// Flags set each tick based on inputs.
  mut flags : Flags
  /// Hints from client.
  hint : Hint
  /// Current status e.g. Alive, Dead, or Spawning.
  mut status : Status
}

///|
pub fn TempPlayer::new(player_id : PlayerId, rank : RankNumber?) -> TempPlayer {
  {
    player_id,
    player_alias: "",
    rank,
    score: 0,
    team_id: None,
    flags: Flags::default(),
    hint: Hint::default(),
    status: Spawning,
  }
}

///|
pub fn TempPlayer::is_bot(self : TempPlayer) -> Bool {
  self.player_id.is_bot()
}

///|
pub fn TempPlayer::is_alive(self : TempPlayer) -> Bool {
  self.status.is_alive()
}

///|
/// A player plus its entity extension (reloads/turrets/etc.), shared with
/// the player's boat entity. In the Rust original this was an
/// Arc<PlayerTuple> so that entities and the player repo could reference it.
pub struct PlayerTuple {
  player : TempPlayer
  extension : EntityExtension
}

///|
pub fn PlayerTuple::new(player : TempPlayer) -> PlayerTuple {
  { player, extension: EntityExtension::default(), }
}

///|
/// Borrow the player data (single-threaded: direct access).
pub fn PlayerTuple::borrow(self : PlayerTuple) -> TempPlayer {
  self.player
}

///|
/// Borrow the player's entity extension.
pub fn PlayerTuple::extension(self : PlayerTuple) -> EntityExtension {
  self.extension
}

///|
/// Sets the player's alias (used by the nickname field).
pub fn PlayerTuple::set_alias(
  self : PlayerTuple,
  player_alias : String,
) -> Unit {
  self.player.player_alias = player_alias
}

///|
/// Adds score to the player.
pub fn PlayerTuple::add_score(self : PlayerTuple, amount : Int32) -> Unit {
  self.player.score += amount
}

///|
/// Sets the player's score.
pub fn PlayerTuple::set_score(self : PlayerTuple, score : Int32) -> Unit {
  self.player.score = score
}

///|
/// Returns the player's score.
pub fn PlayerTuple::score(self : PlayerTuple) -> Int32 {
  self.player.score
}

///|
/// Returns the player's status.
pub fn PlayerTuple::status(self : PlayerTuple) -> Status {
  self.player.status
}

///|
/// Returns the player's alias.
pub fn PlayerTuple::player_alias(self : PlayerTuple) -> String {
  self.player.player_alias
}

///|
/// Returns whether the player is alive.
pub fn PlayerTuple::is_alive(self : PlayerTuple) -> Bool {
  self.player.status.is_alive()
}

///|
/// Repository of all players.
pub struct PlayerTupleRepo {
  players : Map[PlayerId, PlayerTuple]
  real_players_live : Int32
}

///|
pub fn PlayerTupleRepo::new() -> PlayerTupleRepo {
  { players: Map([]), real_players_live: 0, }
}

///|
pub fn PlayerTupleRepo::get(
  self : PlayerTupleRepo,
  player_id : PlayerId,
) -> PlayerTuple? {
  self.players.get(player_id)
}

///|
pub fn PlayerTupleRepo::insert(
  self : PlayerTupleRepo,
  player_id : PlayerId,
  tuple : PlayerTuple,
) -> Unit {
  self.players[player_id] = tuple
}

///|
pub fn PlayerTupleRepo::remove(
  self : PlayerTupleRepo,
  player_id : PlayerId,
) -> Unit {
  self.players.remove(player_id)
}

///|
pub fn PlayerTupleRepo::len(self : PlayerTupleRepo) -> Int32 {
  self.players.length()
}

///|
/// Iterates all player tuples.
pub fn PlayerTupleRepo::iter(self : PlayerTupleRepo) -> Array[PlayerTuple] {
  let out : Array[PlayerTuple] = []
  for _, v in self.players {
    out.push(v)
  }
  out
}

///|
/// Copies an array (MoonBit arrays are references).
pub fn[T] clone_array(arr : Array[T]) -> Array[T] {
  let out : Array[T] = []
  for v in arr {
    out.push(v)
  }
  out
}

///|
/// Helper function to get a player's boat entity
pub fn get_player_boat(world : World, player_id : PlayerId) -> Entity? {
  match world.players.get(player_id) {
    Some(tuple) =>
      match tuple.player.status {
        Alive(entity_index~, ..) => Some(world.entities.index(entity_index))
        _ => None
      }
    None => None
  }
}

///|
/// All players in the world (used by the leaderboard and the server broadcast).
pub fn PlayerTupleRepo::all(
  self : PlayerTupleRepo,
) -> Array[(PlayerId, PlayerTuple)] {
  let out : Array[(PlayerId, PlayerTuple)] = []
  for entry in self.players {
    let (id, tuple) = entry
    out.push((id, tuple))
  }
  out
}
