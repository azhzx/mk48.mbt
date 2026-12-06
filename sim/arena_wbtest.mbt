///|
test "arena delays id reuse by MAX_KEEP_ALIVE ticks" {
  let arena = Arena::new()
  let typ = @com.EntityType::FairmileD
  let id = arena.new_id(typ)
  assert_eq(id.id, 1)
  arena.drop_entity(typ, id)
  for _ in 0..<15 {
    arena.recycle()
  }
  assert_eq(arena.free_ids.length(), 0)
  arena.recycle()
  assert_eq(arena.free_ids.length(), 1)
  assert_eq(arena.new_id(typ).id, 1)
}
