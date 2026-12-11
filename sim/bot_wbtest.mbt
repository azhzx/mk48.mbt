///|
test "bot alias catalogue matches Kodiak's 103 canonical entries" {
  assert_eq(kodiak_bot_names.length(), 103)
  assert_true(kodiak_bot_names.contains("Agent Smith"))
  assert_true(kodiak_bot_names.contains("Wintermute"))
  assert_false(kodiak_bot_names.contains("HMS Ghost"))
}

///|
test "seeded bot names stay in Kodiak's canonical alias catalogue" {
  let rng = Rng::new(211UL)
  for _ in 0..<100 {
    assert_true(kodiak_bot_names.contains(random_bot_name(rng)))
  }
}

///|
test "bot roster spawns boats and stays in the player list" {
  let world = World::new(5000.0, 42UL)
  let bots : Array[(PlayerId, Bot)] = []
  for i = 1; i <= 5; i = i + 1 {
    bots.push(
      (
        world.add_bot(i),
        Bot::new(Rng::new(42UL + i.reinterpret_as_uint().to_uint64())),
      ),
    )
  }
  for step = 0; step < 3; step = step + 1 {
    for b in bots {
      world.update_bot(b.0, b.1)
    }
    world.update(@com.Ticks::from_repr(1))
  }
  let mut alive = 0
  for b in bots {
    if world.players.get(b.0) is Some(t) && t.is_alive() {
      alive = alive + 1
    }
  }
  assert_true(alive >= 3)
}
