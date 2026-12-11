///|
test "shell trail store updates one segment per entity instead of appending forever" {
  let store = @client.ShellTrailStore::new()
  let id : @sim.EntityId = { id: 7, }
  store.update(
    id,
    @com.Vec2::new(10.0, 0.0),
    @com.Vec2::new(20.0, 0.0),
    0.0,
    0.1,
    8.0,
  )
  store.update(
    id,
    @com.Vec2::new(20.0, 0.0),
    @com.Vec2::new(30.0, 0.0),
    0.1,
    0.2,
    8.0,
  )
  assert_eq(store.count(), 1)
  let trail = store.get(id).unwrap()
  assert_eq(
    trail.line_endpoints(0.2, @com.Vec2::zero()).1,
    @com.Vec2::new(30.0, 0.0),
  )
}

///|
test "shell trail update preserves original start point while advancing end" {
  let store = @client.ShellTrailStore::new()
  let id : @sim.EntityId = { id: 12, }
  store.update(
    id,
    @com.Vec2::new(0.0, 0.0),
    @com.Vec2::new(10.0, 0.0),
    0.0,
    0.1,
    8.0,
  )
  store.update(
    id,
    @com.Vec2::new(10.0, 0.0),
    @com.Vec2::new(20.0, 0.0),
    0.1,
    0.2,
    8.0,
  )
  let trail = store.get(id).unwrap()
  let (start, end) = trail.line_endpoints(0.2, @com.Vec2::zero())
  assert_eq(start, @com.Vec2::zero())
  assert_eq(end, @com.Vec2::new(20.0, 0.0))
  let (start_alpha, end_alpha) = trail.alpha_endpoints(0.2)
  assert_true((start_alpha - 0.04).abs() < 0.0001)
  assert_true((end_alpha - 0.05).abs() < 0.0001)
}

///|
test "shell trail render pass transfers trails for entities absent from contacts" {
  let store = @client.ShellTrailStore::new()
  let id : @sim.EntityId = { id: 1, }
  store.update(id, @com.Vec2::zero(), @com.Vec2::new(1.0, 0.0), 0.0, 0.1, 2.0)
  store.begin_render(0.2)
  store.finish_render(0.2)
  assert_eq(store.count(), 0)
  assert_eq(store.unowned_count(), 1)
  store.finish_render(1.11)
  assert_eq(store.unowned_count(), 0)
}

///|
test "shell trail absent from contacts transfers to unowned list once" {
  let store = @client.ShellTrailStore::new()
  let id : @sim.EntityId = { id: 3, }
  store.update(id, @com.Vec2::zero(), @com.Vec2::new(1.0, 0.0), 0.0, 0.1, 2.0)
  store.begin_render(0.2)
  store.finish_render(0.2)
  assert_eq(store.unowned_count(), 1)
  store.begin_render(0.3)
  store.finish_render(0.3)
  assert_eq(store.unowned_count(), 1)
}
