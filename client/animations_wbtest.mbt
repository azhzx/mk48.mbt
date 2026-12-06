///|
test "contact animations choose upstream names and scales" {
  assert_eq(
    contact_animation_name(@com.EntityKind::Boat, @com.EntitySubKind::Destroyer),
    Some("splash"),
  )
  assert_eq(
    contact_animation_name(@com.EntityKind::Weapon, @com.EntitySubKind::Torpedo),
    Some("splash"),
  )
  assert_eq(
    contact_animation_name(@com.EntityKind::Weapon, @com.EntitySubKind::Shell),
    Some("explosion"),
  )
  assert_eq(
    contact_animation_name(
      @com.EntityKind::Collectible,
      @com.EntitySubKind::Score,
    ),
    None,
  )
  assert_eq(contact_animation_scale(0.0), 5.0)
  assert_eq(contact_animation_scale(16.0), 40.0)
  assert_eq(contact_animation_scale(100.0), 40.0)
}

///|
test "animations advance at 35 frames per second and expire" {
  let animation : SpriteAnimation = {
    name: "explosion",
    position: @com.Vec2::zero(),
    altitude: 0.0,
    scale: 10.0,
    start_time: 2.0,
  }
  assert_eq(animation_frame_index(animation, 2.0), Some(0))
  assert_eq(animation_frame_index(animation, 2.1), Some(3))
  assert_eq(animation_frame_index(animation, 3.0), None)
  assert_true(animation_sortable(animation, 2.0, -1) is Some(_))
}

///|
test "collectible wave sway moves with time and stops at speed" {
  let (d0, _) = collectible_wave_sway(@com.Vec2::new(10.0, 20.0), 0.0, 1.0)
  let (d1, _) = collectible_wave_sway(@com.Vec2::new(10.0, 20.0), 0.0, 2.0)
  assert_true(d0.x.abs() > 0.0 || d0.y.abs() > 0.0)
  assert_true(d0.x != d1.x || d0.y != d1.y)
  let (still, _) = collectible_wave_sway(@com.Vec2::new(10.0, 20.0), 4.0, 1.0)
  assert_eq(still.x, 0.0)
  assert_eq(still.y, 0.0)
}
