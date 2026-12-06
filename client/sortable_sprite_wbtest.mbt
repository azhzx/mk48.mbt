///|
test "underwater alpha matches upstream boat and non-boat ranges" {
  assert_eq(sprite_alpha(true, @com.Altitude::from_norm(-1.0)), 0.2)
  assert_true(
    (sprite_alpha(true, @com.Altitude::from_norm(-0.5)) - 0.45).abs() < 0.002,
  )
  assert_eq(sprite_alpha(false, @com.Altitude::from_norm(-1.0)), 0.2)
  assert_true(
    (sprite_alpha(false, @com.Altitude::from_norm(-0.5)) - 0.6).abs() < 0.002,
  )
  assert_eq(sprite_alpha(false, @com.Altitude::from_norm(0.1)), 1.0)
  assert_eq(sprite_alpha(true, @com.altitude_zero), 1.0)
}

///|
test "sprite deck height and altitude id sorting follow upstream" {
  assert_eq(sortable_render_deck_height(@com.EntityType::Golf), 0.0)
  let data = @com.EntityType::Bismarck.data()
  assert_eq(
    sortable_render_deck_height(@com.EntityType::Bismarck),
    data.width.min(data.length) * 0.33,
  )
  let sprites = [
    SortableSprite::entity(
      2,
      @com.EntityType::Golf,
      @com.Transform::new(),
      0.0,
      1.0,
    ),
    SortableSprite::entity(
      1,
      @com.EntityType::Golf,
      @com.Transform::new(),
      0.0,
      1.0,
    ),
    SortableSprite::entity(
      3,
      @com.EntityType::Golf,
      @com.Transform::new(),
      -10.0,
      1.0,
    ),
  ]
  sprites.sort_by(compare_sprites)
  assert_eq(sprites[0].entity_id, 3)
  assert_eq(sprites[1].entity_id, 1)
  assert_eq(sprites[2].entity_id, 2)
}

///|
test "known ship snapshot adds turret children without mutating contact" {
  let player = @sim.PlayerTuple::new(
    @sim.TempPlayer::new(@sim.PlayerId::human(1), None),
  )
  let boat = @sim.Entity::new(@com.EntityType::Bismarck, Some(player))
  boat.extension().change_entity_type(boat.entity_type)
  let contact = @sim.Contact::new(boat, true, true, true)
  let sprites = contact_sprites(contact, true)
  assert_true(sprites.length() > 1)
  assert_eq(contact.transform().position, @com.Vec2::zero())
  let child = SortableSprite::child(
    1,
    boat.entity_type,
    @com.EntityType::Ak130,
    @com.Transform::new(),
    2.0,
    0.7,
  )
  assert_eq(
    child.shadow_height,
    2.0 + sortable_render_deck_height(@com.EntityType::Ak130),
  )
  assert_eq(
    child.altitude,
    child.shadow_height + sortable_render_deck_height(boat.entity_type),
  )
}
