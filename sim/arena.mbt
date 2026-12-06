// Port of mk48 server/src/arena.rs: manages entity ids and per-type counts,
// delaying the reuse of EntityIds that are remembered by clients.

///|
/// Arena manages entity ids and counts of each entity type.
pub struct Arena {
  /// Available EntityIDs (slab of free ids).
  free_ids : Array[Int32]
  /// Highest id ever handed out.
  mut next_id : Int32
  /// Delayed recycling ring buffer (MAX_KEEP_ALIVE + 1 slots).
  delay_recycle : FixedArray[Array[EntityId]]
  mut delay_index : Int32
  /// Count of each @com.EntityType.
  counts : FixedArray[Int32]
}

///|
pub fn Arena::new() -> Arena {
  {
    free_ids: [],
    next_id: 0,
    // Upstream sizes this ring buffer to
    // `MAX_KEEP_ALIVE.0.next_power_of_two()` = next_power_of_two(10) = 16.
    // `makei` is required: `make(16, [])` would fill every slot with the
    // same array reference.
    delay_recycle: FixedArray::makei(16, _ => []),
    delay_index: 0,
    counts: FixedArray::make(@com.ENTITY_TYPE_COUNT, 0),
  }
}

///|
pub fn Arena::count_all(self : Arena) -> Int32 {
  let mut sum = 0
  for c in self.counts {
    sum += c
  }
  sum
}

///|
/// Returns the number of entities with a certain type.
pub fn Arena::count(self : Arena, entity_type : @com.EntityType) -> Int32 {
  self.counts[entity_type.to_index()]
}

///|
/// Returns the number of entities that satisfy a predicate.
pub fn Arena::count_predicate(
  self : Arena,
  predicate : (@com.EntityType) -> Bool,
) -> Int32 {
  let mut sum = 0
  for t in @com.EntityType::all() {
    if predicate(t) {
      sum += self.count(t)
    }
  }
  sum
}

///|
/// Returns the number of entities with a certain kind.
pub fn Arena::count_kind(self : Arena, kind : @com.EntityKind) -> Int32 {
  self.count_predicate(fn(t) { t.data().kind == kind })
}

///|
fn Arena::increment_count(self : Arena, entity_type : @com.EntityType) -> Unit {
  self.counts[entity_type.to_index()] += 1
}

///|
fn Arena::decrement_count(self : Arena, entity_type : @com.EntityType) -> Unit {
  self.counts[entity_type.to_index()] -= 1
}

///|
/// Generates a new ID for an entity of a certain type.
pub fn Arena::new_id(self : Arena, entity_type : @com.EntityType) -> EntityId {
  self.increment_count(entity_type)
  let id = match self.free_ids.pop() {
    Some(id) => id
    None => {
      self.next_id += 1
      self.next_id
    }
  }
  { id, }
}

///|
/// Call when an entity changes type.
pub fn Arena::change_type(
  self : Arena,
  from : @com.EntityType,
  to : @com.EntityType,
) -> Unit {
  self.decrement_count(from)
  self.increment_count(to)
}

///|
/// Call when an entity goes away (enqueues id for later recycling).
pub fn Arena::drop_entity(
  self : Arena,
  entity_type : @com.EntityType,
  id : EntityId,
) -> Unit {
  self.decrement_count(entity_type)
  // Upstream pushes into the ring buffer's back slot; that slot becomes the
  // front (and is freed) 15 ticks later.
  let len = self.delay_recycle.length()
  let back = (self.delay_index + len - 1) % len
  self.delay_recycle[back].push(id)
}

///|
/// Call once per tick (recycles ids delayed by MAX_KEEP_ALIVE ticks).
pub fn Arena::recycle(self : Arena) -> Unit {
  let front = self.delay_recycle[self.delay_index]
  for recycled in front {
    self.free_ids.push(recycled.id)
  }
  front.clear()
  self.delay_index = (self.delay_index + 1) % self.delay_recycle.length()
}
