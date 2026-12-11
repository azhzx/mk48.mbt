// Port of mk48 server/src/entities.rs: sector grid for efficient entity
// storage and radius iteration. Parallel iteration is dropped (sequential,
// deterministic).

///|
const SECTOR_GRID_SIZE : Int32 = 32

///|
const SECTOR_SCALE : Float = 800.0

///|
/// A single square sector, storing the entities within it.
pub struct Sector {
  entities : Array[Entity]
}

///|
fn Sector::new() -> Sector {
  { entities: [], }
}

///|
/// Identifies a sector in the grid.
#derive(Eq, Debug, Compare, Hash)
pub(all) struct SectorId {
  x : Int32
  y : Int32
}

///|
fn SectorId::from_sector_index(index : Int32) -> SectorId {
  { x: index / SECTOR_GRID_SIZE, y: index % SECTOR_GRID_SIZE, }
}

///|
fn SectorId::as_sector_index(self : SectorId) -> Int32 {
  self.x * SECTOR_GRID_SIZE + self.y
}

///|
fn SectorId::center(self : SectorId) -> @com.Vec2 {
  let half = Float::from_int(SECTOR_GRID_SIZE) * SECTOR_SCALE / 2.0 -
    SECTOR_SCALE / 2.0
  @com.Vec2::new(
    Float::from_int(self.x) * SECTOR_SCALE - half,
    Float::from_int(self.y) * SECTOR_SCALE - half,
  )
}

///|
/// Returns true if any part of self is within radius of position.
fn SectorId::in_radius(
  self : SectorId,
  position : @com.Vec2,
  radius : Float,
) -> Bool {
  let half : Float = SECTOR_SCALE / 2.0
  let abs_diff = (self.center() - position).abs()
  if abs_diff.x > half + radius || abs_diff.y > half + radius {
    false
  } else if abs_diff.x <= half || abs_diff.y <= half {
    true
  } else {
    let clamped = (abs_diff - @com.Vec2::new(half, half)).max(@com.Vec2::zero())
    clamped.length_squared() < radius * radius
  }
}

///|
fn SectorId::saturating_from(pos_in : @com.Vec2) -> SectorId {
  let mut pos = pos_in.mul_float(1.0 / SECTOR_SCALE)
  pos = pos +
    @com.Vec2::new(
      Float::from_int(SECTOR_GRID_SIZE) / 2.0,
      Float::from_int(SECTOR_GRID_SIZE) / 2.0,
    )
  let x = @com.float_to_i32_sat(pos.x).clamp(min=0, max=SECTOR_GRID_SIZE - 1)
  let y = @com.float_to_i32_sat(pos.y).clamp(min=0, max=SECTOR_GRID_SIZE - 1)
  { x, y, }
}

///|
/// Iterates all SectorIds in a rectangle defined by corners start and end.
fn sector_ids_in_rect(start : SectorId, end : SectorId) -> Array[SectorId] {
  let out : Array[SectorId] = []
  for x = start.x; x <= end.x; x = x + 1 {
    for y = start.y; y <= end.y; y = y + 1 {
      out.push({ x, y, })
    }
  }
  out
}

///|
/// Iterates all SectorIds in a circle.
fn sector_ids_in_radius(center : @com.Vec2, radius : Float) -> Array[SectorId] {
  let start = SectorId::saturating_from(center - @com.Vec2::new(radius, radius))
  let end = SectorId::saturating_from(center + @com.Vec2::new(radius, radius))
  sector_ids_in_rect(start, end)
  .iter()
  .filter(fn(id) { id.in_radius(center, radius) })
  .collect()
}

///|
/// Locates an entity within the sector grid.
#derive(Eq, Debug, Compare, Hash)
pub(all) struct EntityIndex {
  sector : SectorId
  index : Int32
}

///|
/// Flattens the index into a comparable key.
pub fn EntityIndex::as_key(self : EntityIndex) -> Int32 {
  self.sector.x * SECTOR_GRID_SIZE * 65536 + self.sector.y * 65536 + self.index
}

///|
/// Returns whether the entity has moved out of this index's sector.
pub fn EntityIndex::changed(self : EntityIndex, entity : Entity) -> Bool {
  self.sector != sector_id_from_position(entity.transform.position)
}

///|
fn sector_id_from_position(position : @com.Vec2) -> SectorId {
  SectorId::saturating_from(position)
}

///|
/// An efficient collection of entities.
pub struct Entities {
  sectors : FixedArray[Sector]
}

///|
pub fn Entities::new() -> Entities {
  {
    sectors: FixedArray::makei(SECTOR_GRID_SIZE * SECTOR_GRID_SIZE, _ => {
      Sector::new()
    }),
  }
}

///|
/// Returns the maximum possible world radius.
pub fn Entities::max_world_radius() -> Float {
  Float::from_int((SECTOR_GRID_SIZE - 1) / 2) * SECTOR_SCALE
}

///|
fn Entities::get_sector(self : Entities, sector_id : SectorId) -> Sector {
  self.sectors[sector_id.as_sector_index()]
}

///|
pub fn Entities::add_internal(self : Entities, entity : Entity) -> Unit {
  guard! entity.id.id != ENTITY_ID_UNSET
  let sector_id = sector_id_from_position(entity.transform.position)
  let sector = self.get_sector(sector_id)
  if entity.is_boat() {
    entity.create_index({ sector: sector_id, index: sector.entities.length(), })
  }
  sector.entities.push(entity)
}

///|
/// When an entity moves, it may reside in a different sector.
pub fn Entities::move_sector(self : Entities, index : EntityIndex) -> Unit {
  let sector_id = index.sector
  let i = index.index
  let sector = self.get_sector(sector_id)

  let last = sector.entities.length() - 1
  if i != last && sector.entities[last].is_boat() {
    sector.entities[last].set_index(index)
  }

  let entity = array_swap_remove(sector.entities, i)

  let new_sector_id = sector_id_from_position(entity.transform.position)
  let new_sector = self.get_sector(new_sector_id)

  if entity.is_boat() {
    entity.set_index({
      sector: new_sector_id,
      index: new_sector.entities.length(),
    })
  }
  new_sector.entities.push(entity)
}

///|
/// Removes an entity from the grid (world handles player bookkeeping).
pub fn Entities::remove_internal(
  self : Entities,
  index : EntityIndex,
  death_reason : DeathReason,
  entity_now_tick : Int32,
) -> Entity {
  let sector_id = index.sector
  let i = index.index
  let sector = self.get_sector(sector_id)

  let last = sector.entities.length() - 1
  if i != last && sector.entities[last].is_boat() {
    sector.entities[last].set_index(index)
  }

  let entity = array_swap_remove(sector.entities, i)

  if entity.is_boat() {
    entity.delete_index(death_reason, entity_now_tick)
  }
  entity
}

///|
/// Swaps the element at i with the last and removes it.
fn[T] array_swap_remove(arr : Array[T], i : Int32) -> T {
  let last = arr.length() - 1
  let tmp = arr[i]
  arr[i] = arr[last]
  ignore(arr.pop())
  tmp
}

///|
/// Iterates all entities with their indices.
pub fn Entities::iter_all(self : Entities) -> Array[(EntityIndex, Entity)] {
  let out : Array[(EntityIndex, Entity)] = []
  for sector_index in 0..<(SECTOR_GRID_SIZE * SECTOR_GRID_SIZE) {
    let sector_id = SectorId::from_sector_index(sector_index)
    let sector = self.sectors[sector_index]
    for i = 0; i < sector.entities.length(); i = i + 1 {
      out.push(({ sector: sector_id, index: i, }, sector.entities[i]))
    }
  }
  out
}

///|
/// Iterates all entities in a given radius around center.
pub fn Entities::iter_radius(
  self : Entities,
  center : @com.Vec2,
  radius : Float,
) -> Array[(EntityIndex, Entity)] {
  let r2 = radius * radius
  let out : Array[(EntityIndex, Entity)] = []
  for sector_id in sector_ids_in_radius(center, radius) {
    let sector = self.get_sector(sector_id)
    for i = 0; i < sector.entities.length(); i = i + 1 {
      let entity = sector.entities[i]
      if entity.transform.position.distance_squared(center) <= r2 {
        out.push(({ sector: sector_id, index: i, }, entity))
      }
    }
  }
  out
}

///|
pub fn Entities::index(self : Entities, i : EntityIndex) -> Entity {
  self.get_sector(i.sector).entities[i.index]
}
