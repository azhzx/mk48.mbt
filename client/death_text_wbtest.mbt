///|
test "death reasons use upstream English templates" {
  assert_eq(
    death_reason_text(@sim.DeathReason::Border),
    "Crashed into the border!",
  )
  assert_eq(
    death_reason_text(@sim.DeathReason::Terrain),
    "Crashed into the ground!",
  )
  assert_eq(
    death_reason_text(
      @sim.DeathReason::Boat(killer_alias="Bob", killer_score=10),
    ),
    "Crashed into Bob!",
  )
  assert_eq(
    death_reason_text(
      @sim.DeathReason::Ram(killer_alias="Bob", killer_score=10),
    ),
    "Rammed by Bob!",
  )
  assert_eq(
    death_reason_text(@sim.DeathReason::Unknown),
    "Died of unexplained causes.",
  )
}

///|
test "weapon death names the weapon class" {
  let text = death_reason_text(
    @sim.DeathReason::Weapon(
      killer_alias="Bob",
      killer_score=10,
      weapon_type=@com.EntityType::Mark18,
    ),
  )
  assert_eq(text, "Sunk by Bob with a torpedo!")
}
