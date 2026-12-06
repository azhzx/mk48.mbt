///|
test "bot count follows min/max/percent policy" {
  let auto = bot_auto
  assert_eq(target_bot_count(auto, 0), 30)
  assert_eq(target_bot_count(auto, 1), 30)
  assert_eq(target_bot_count(auto, 100), 80)
  assert_eq(target_bot_count(auto, 200), 128)
  let offset : BotOptions = { min_bots: 4, max_bots: 20, bot_percent: -10, }
  assert_eq(target_bot_count(offset, 0), 20)
  assert_eq(target_bot_count(offset, 50), 15)
  assert_eq(target_bot_count(offset, 500), 4)
}
