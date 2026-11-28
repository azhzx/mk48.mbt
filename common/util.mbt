// Port of mk48 common/src/util.rs (score economy + hashing helpers).
// make_mut_slice is not ported (Arc-specific; MoonBit structs are GC'd references).

///|
/// Converts a boat level to a score required to upgrade to it.
///
/// For reference, https://www.desmos.com/calculator/8cwxdws7fp
/// Must match JS.
pub fn level_to_score(level : Int32) -> Int32 {
  // Rust computes in u32: (level^2 + 2^max(0, level-3) - 2) * 10.
  (level * level + (1 << (level - 3).max(0)) - 2) * 10
}

///|
pub fn score_to_level(score : Int32) -> Int32 {
  // Min level is 1 so don't iterate it because returns level - 1.
  for level in 2..<=MAX_BOAT_LEVEL {
    if score < level_to_score(level) {
      return level - 1
    }
  }
  MAX_BOAT_LEVEL
}

///|
/// Diminishes score by n levels.
pub fn lose_n_levels(score : Int32, n : Int32) -> Int32 {
  let level = score_to_level(score)
  // Lose 2 levels when you die (minimum level is 1 so sub 1 before and add 1 after).
  // Rust: (level - 1).checked_sub(n).map(|l| l + 1) — None when level-1 < n.
  if level - 1 >= n {
    let respawn_level = level - n
    // Could be the same if score was enough for max level.
    let current_floor = level_to_score(level)
    let current_ceil = level_to_score((level + 1).min(MAX_BOAT_LEVEL))
    // Can't be the same.
    let respawn_floor = level_to_score(respawn_level)
    let respawn_ceil = level_to_score(respawn_level + 1)
    if current_floor == current_ceil {
      respawn_floor
    } else {
      map_ranges(
        Float::from_int(score),
        Float::from_int(current_floor),
        Float::from_int(current_ceil),
        Float::from_int(respawn_floor),
        Float::from_int(respawn_ceil),
        true,
      )
      .to_int()
      .max(0)
    }
  } else {
    // If level 1 or 2, respawn as level 1 with 0 points.
    0
  }
}

///|
/// Returns how much score is kept when a boat owned by a real player dies.
///
/// If `killer_score` is `None`, the boat died of natural causes.
/// `rank` is an optional rank number 1-6 (None for bots/unranked players).
pub fn respawn_score(
  score : Int32,
  killer_score : Int32?,
  loot_value : Int32,
  rank : Int32?,
) -> Int32 {
  // If `killer_score` is `None`, `loot_value` will be substantially higher.
  let kill = match killer_score {
    Some(k) => kill_score(score, k)
    None => score / 10
  }
  let ranked = rank is Some(r) && r >= 6
  let penalty = if ranked { kill * 13 / 10 } else { kill * 15 / 10 }
  // u32 saturating_sub twice, then min with the level cap.
  ((score - penalty).max(0) - loot_value)
  .max(0)
  .min(level_to_score(MAX_BOAT_LEVEL - 2))
}

///|
/// Returns how much score a boat gets from a kill.
pub fn kill_score(score : Int32, killer_score : Int32) -> Int32 {
  let raw = 10 + score / 4
  let killer_score = killer_score.min(level_to_score(MAX_BOAT_LEVEL))
  if killer_score / 16 >= score {
    0
  } else if killer_score / 8 >= score {
    raw / 4
  } else if killer_score / 4 >= score {
    raw / 2
  } else if killer_score / 2 >= score {
    raw * 2 / 3
  } else {
    raw
  }
}

///|
/// Returns how much score a boat gets from a ramming kill.
pub fn ram_score(score : Int32, killer_score : Int32) -> Int32 {
  kill_score(score, killer_score) / 2
}

///|
/// Returns how many coins a boat should drop, assuming it died of natural causes.
pub fn natural_death_coins(score : Int32) -> Int32 {
  (score / 4 / COIN_VALUE).min(200)
}

///|
/// Returns a float in range [0, 1) based on n.
pub fn hash_u32_to_f32(n : Int32) -> Float {
  let hash_size = 64
  Float::from_int(n & (hash_size - 1)) *
  (1.0 / Float::from_int(hash_size) : Float)
}
