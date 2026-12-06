// Port of kodiak's BotOptions/BotRepo count policy.
// Upstream defaults (ArenaService::AUTO): min 30, max 128, percent 80.

///|
pub struct BotOptions {
  min_bots : Int32
  max_bots : Int32
  bot_percent : Int32
}

///|
pub let bot_auto : BotOptions = {
  min_bots: 30,
  max_bots: 128,
  bot_percent: 80,
}

///|
/// Target number of bots for a given number of real players. Mirrors
/// BotRepo::update_count: non-negative percentages are absolute, negative
/// percentages offset max_bots, and the result is clamped to [min, max].
pub fn target_bot_count(options : BotOptions, real_players : Int32) -> Int32 {
  let raw = if options.bot_percent >= 0 {
    options.bot_percent * real_players / 100
  } else {
    options.max_bots + options.bot_percent * real_players / 100
  }
  raw.clamp(min=options.min_bots, max=options.max_bots)
}
