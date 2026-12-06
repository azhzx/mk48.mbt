///|
test "ship menu cards include an atlas sprite and human-readable hull name" {
  let card = ship_card_markup(
    "FairmileD",
    "Fairmile D",
    Some((0.1, 0.2, 0.3, 0.4)),
  )
  assert_true(card.contains("data-act=\"spawn:FairmileD\""))
  assert_true(card.contains("ship-icon"))
  assert_true(card.contains("Fairmile D"))
  assert_true(card.contains("background-position"))
}

///|
test "ship lock rank and attempts follow upstream eligibility" {
  assert_eq(ship_rank_required(@com.EntityType::TypeViic), 1)
  assert_eq(ship_rank_required(@com.EntityType::Dredger), 2)
  assert_eq(ship_rank_required(@com.EntityType::FairmileD), 0)
  assert_eq(ship_unlock_attempts_required(@com.EntityType::TypeViic, 0), 5)
  assert_eq(ship_unlock_attempts_required(@com.EntityType::TypeViic, 1), 0)
  assert_eq(ship_unlock_attempts_required(@com.EntityType::Dredger, 1), 5)
  assert_eq(ship_unlock_attempts_required(@com.EntityType::Dredger, 2), 0)
  assert_eq(ship_unlock_attempts_required(@com.EntityType::Indiaman, 0), 1)
}

///|
test "ship lock presentation shows unlock state and attempt guidance" {
  assert_eq(
    ship_lock_label("Dredger", 2, 5),
    "Earn rank 2 to unlock Dredger (5 attempts left)",
  )
  assert_eq(
    ship_lock_label("Indiaman", 0, 0),
    "This ship is not combat-effective. Click to unlock.",
  )
  assert_eq(
    ship_lock_label("Dredger", 2, 1),
    "Earn rank 2 to unlock Dredger (1 attempts left)",
  )
  assert_eq(
    ship_lock_label("Dredger", 2, 0),
    "Earn rank 2 to unlock Dredger (0 attempts left)",
  )
}

///|
test "locked ship card requests an unlock attempt instead of spawning" {
  let html = ship_card_with_lock_markup(
    "Dredger",
    "Dredger",
    None,
    Some("Earn rank 2 (2 attempts left)"),
  )
  assert_true(html.contains("data-act=\"unlock:Dredger\""))
  assert_true(html.contains("Earn rank 2 (2 attempts left)"))
  assert_false(html.contains("data-act=\"spawn:Dredger\""))
}

///|
test "unlocked ship card dispatches spawn" {
  let html = ship_card_with_lock_markup("FairmileD", "Fairmile D", None, None)
  assert_true(html.contains("data-act=\"spawn:FairmileD\""))
}

///|
test "pirate lock uses its combat ineffectiveness message" {
  assert_eq(
    ship_lock_label("Indiaman", 0, 1),
    "This ship is not combat-effective. Click to unlock.",
  )
}

///|
test "ship card action gives strict-area lock priority over attempts" {
  let html = ship_card_with_lock_markup(
    "Dredger",
    "Dredger",
    None,
    Some("Cannot choose this ship in this area"),
  )
  assert_true(html.contains("data-act=\"unlock:Dredger\""))
  assert_true(html.contains("Cannot choose this ship in this area"))
}

///|
test "ship unlock attempts clamp at requirement and unlock inclusively" {
  assert_eq(next_ship_unlock_attempt(0, 5), 1)
  assert_eq(next_ship_unlock_attempt(4, 5), 5)
  assert_eq(next_ship_unlock_attempt(5, 5), 5)
  assert_false(ship_unlock_complete(4, 5))
  assert_true(ship_unlock_complete(5, 5))
  assert_true(ship_unlock_complete(0, 0))
  assert_eq(next_ship_unlock_attempt(0, 1), 1)
}

///|
test "strict area blocks attempts while valid areas allow them" {
  assert_eq(ship_attempt_after_click(2, 5, true), 2)
  assert_eq(ship_attempt_after_click(2, 5, false), 3)
  assert_eq(ship_attempt_after_click(5, 5, false), 5)
  assert_eq(ship_attempt_after_click(0, 0, false), 0)
}

///|
test "strict-area ship card is visibly disabled and cannot dispatch spawn/unlock" {
  let html = ship_card_strict_area_markup("Dredger", "Dredger", None, "spawn")
  assert_true(html.contains("disabled"))
  assert_true(html.contains("Cannot choose this ship in this area"))
  assert_false(html.contains("data-act=\"spawn:Dredger\""))
  assert_false(html.contains("data-act=\"unlock:Dredger\""))
} ///|

///|
test "ship preview position prefers current hull then respawn point then player hint" {
  let current = @com.Vec2::new(10.0, 20.0)
  let death = @com.Vec2::new(-30.0, 40.0)
  let hint = @com.Vec2::new(50.0, -60.0)
  assert_eq(
    ship_preview_position(Some(current), Some(death), Some(hint)),
    Some(current),
  )
  assert_eq(ship_preview_position(None, Some(death), Some(hint)), Some(death))
  assert_eq(ship_preview_position(None, None, Some(hint)), Some(hint))
  assert_eq(ship_preview_position(None, None, None), None)
}

///|
test "ship icon crops are scaled to fit a fixed slot instead of being clipped" {
  let card = ship_card_markup(
    "FairmileD",
    "Fairmile D",
    Some((0.1, 0.4, 0.3, 0.2)),
  )
  assert_true(card.contains("ship-slot"))
  assert_true(card.contains("transform:scale(0."))
}

///|
test "ship card markup can emit upgrade actions" {
  let html = ship_card_action_markup("Momi", "Momi Lv2", None, "upgrade")
  assert_true(html.contains("data-act=\"upgrade:Momi\""))
  let spawn = ship_card_markup("Momi", "Momi Lv2", None)
  assert_true(spawn.contains("data-act=\"spawn:Momi\""))
}
