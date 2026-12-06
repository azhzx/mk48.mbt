///|
test "upstream camera menu and player ranges scale for aspect" {
  let camera = GameCamera::new()
  let (center, zoom) = camera.camera(None, 2.0)
  assert_eq(center, @com.Vec2::zero())
  assert_eq(zoom, 360.0)
  assert_eq(camera.camera(None, 0.5).1, 180.0)
  let first_target : Float = 300.0 * camera.truncated_zoom_input()
  assert_true((first_target - 180.0).abs() < 0.01)
}

///|
test "camera zoom clamps release input and quantizes to sixteen fractional bits" {
  let camera = GameCamera::new()
  camera.zoom(100.0)
  assert_eq(camera.zoom_input, 1.0)
  camera.zoom(-100.0)
  assert_eq(camera.zoom_input, 0.216)
  assert_eq(camera.truncated_zoom_input(), 0.21598816)
}

///|
test "camera caches copied live position and range after death" {
  let camera = GameCamera::new()
  let entity = @sim.Entity::new(@com.EntityType::G5, None)
  entity.transform.position = @com.Vec2::new(100.0, 50.0)
  let contact = @sim.Contact::new(entity, false, false, true)
  camera.update(Some(contact), 0.1, true)
  let expected = entity.data().camera_range() * camera.truncated_zoom_input()
  entity.transform.position = @com.Vec2::new(900.0, 800.0)
  camera.update(None, 0.1, false)
  assert_eq(camera.camera(None, 1.0).0, @com.Vec2::new(100.0, 50.0))
  assert_eq(camera.interpolated_zoom, expected)
}

///|
test "camera snaps exactly when requested and otherwise eases at six per second" {
  let camera = GameCamera::new()
  camera.zoom(100.0)
  camera.update(None, 0.1, false)
  assert_eq(camera.interpolated_zoom, 252.0)
  camera.update(None, 1.0, false)
  assert_eq(camera.interpolated_zoom, 300.0)
  camera.zoom(-100.0)
  camera.update(None, 0.1, true)
  assert_eq(camera.interpolated_zoom, 300.0 * camera.truncated_zoom_input())
}
