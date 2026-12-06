///|
test "weapon HUD markup uses atlas sprites and consumption counters" {
  let html = weapon_group_markup(
    "Bl6MkXxiii",
    "BL 6 Mk XIII",
    1,
    4,
    true,
    Some((0.1, 0.2, 0.3, 0.4)),
    2,
  )
  assert_true(html.contains("data-act=\"weapon:Bl6MkXxiii\""))
  assert_true(html.contains("weapon-icon"))
  assert_true(html.contains("background-position:-"))
  assert_true(html.contains("BL 6 Mk XIII"))
  assert_true(html.contains("1/4"))
  assert_false(html.contains("weapon-icon-dim"))
}

///|
test "weapon HUD exposes its selection shortcut in the card text" {
  let html = weapon_group_markup(
    "Bl6MkXxiii",
    "BL 6 Mk XIII",
    1,
    4,
    true,
    None,
    2,
  )
  assert_true(html.contains("2: BL 6 Mk XIII"))
}

///|
test "consumed weapon groups dim their sprite" {
  let html = weapon_group_markup(
    "Bl6MkXxiii",
    "BL 6 Mk XIII",
    0,
    4,
    true,
    Some((0.1, 0.2, 0.3, 0.4)),
    2,
  )
  assert_true(html.contains("weapon-icon-dim"))
}
