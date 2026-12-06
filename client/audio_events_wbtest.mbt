///|
test "local audio events map to real sprite-audio clips" {
  assert_eq(local_audio_clip(Fire), "shell")
  assert_eq(local_audio_clip(Damage), "damage")
  assert_eq(local_audio_clip(Collect), "collect")
  for event in [Fire, Damage, Collect] {
    assert_true(find_clip(local_audio_clip(event)) is Some(_))
  }
}

///|
test "audio distance attenuation follows upstream 1/(1+0.05d)" {
  assert_eq(audio_volume_at(0.0), 1.0)
  assert_eq(audio_volume_at(20.0), 0.5)
  assert_true((audio_volume_at(-5.0) - 1.0).abs() < 0.0001)
}

///|
test "weapon contact audio follows upstream subtype rules" {
  assert_eq(
    weapon_audio(@com.EntitySubKind::Torpedo, true, 0.0, 1.0),
    Some(("torpedo_launch", 0.5)),
  )
  assert_eq(weapon_audio(@com.EntitySubKind::Torpedo, false, 0.0, 1.0), None)
  assert_eq(
    weapon_audio(@com.EntitySubKind::Rocket, false, 20.0, 1.0),
    Some(("rocket", 0.5)),
  )
  assert_eq(
    weapon_audio(@com.EntitySubKind::DepthCharge, true, 0.0, 1.0),
    Some(("splash", 1.0)),
  )
  assert_eq(
    weapon_audio(@com.EntitySubKind::Shell, false, 0.0, 0.5),
    Some(("shell", 0.5)),
  )
  assert_eq(
    weapon_audio(@com.EntitySubKind::Shell, false, 0.0, 1.5),
    Some(("shell", 1.0)),
  )
}

///|
test "inbound detection uses contact heading toward the player" {
  assert_true(
    inbound_toward_player(
      @com.angle_zero,
      @com.Vec2::zero(),
      @com.Vec2::new(10.0, 0.0),
    ),
  )
  assert_false(
    inbound_toward_player(
      @com.angle_zero,
      @com.Vec2::zero(),
      @com.Vec2::new(-10.0, 0.0),
    ),
  )
}

///|
test "new-contact alarms follow upstream kind and inbound rules" {
  assert_eq(
    contact_alarm(
      @com.EntityKind::Boat,
      @com.EntitySubKind::Destroyer,
      false,
      true,
      0.0,
    ),
    Some(("alarm_slow", 0.25)),
  )
  assert_eq(
    contact_alarm(
      @com.EntityKind::Boat,
      @com.EntitySubKind::Destroyer,
      true,
      true,
      0.0,
    ),
    None,
  )
  match
    contact_alarm(
      @com.EntityKind::Aircraft,
      @com.EntitySubKind::Plane,
      false,
      true,
      0.0,
    ) {
    Some((clip, volume)) => {
      assert_eq(clip, "alarm_slow")
      assert_true((volume - 0.1).abs() < 0.0001)
    }
    None => assert_true(false)
  }
  assert_eq(
    contact_alarm(
      @com.EntityKind::Weapon,
      @com.EntitySubKind::Missile,
      false,
      true,
      0.0,
    ),
    Some(("alarm_fast", 1.0)),
  )
  assert_eq(
    contact_alarm(
      @com.EntityKind::Weapon,
      @com.EntitySubKind::Missile,
      false,
      false,
      0.0,
    ),
    None,
  )
  assert_eq(
    contact_alarm(
      @com.EntityKind::Weapon,
      @com.EntitySubKind::DepthCharge,
      false,
      false,
      0.0,
    ),
    Some(("alarm_slow", 1.0)),
  )
}

///|
test "lost contacts choose explosions with a quarter-volume cap" {
  assert_eq(
    lost_contact_audio(@com.EntityKind::Boat, 0.0),
    Some(("explosion_long", 0.25)),
  )
  assert_eq(
    lost_contact_audio(@com.EntityKind::Aircraft, 0.0),
    Some(("explosion_short", 0.25)),
  )
  assert_eq(
    lost_contact_audio(@com.EntityKind::Weapon, 20.0),
    Some(("explosion_short", 0.25)),
  )
  assert_eq(lost_contact_audio(@com.EntityKind::Collectible, 0.0), None)
}
