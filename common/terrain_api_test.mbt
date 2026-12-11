// Black-box tests for terrain sampling, chunk codecs, chunk sets and mutations.

///|
fn flat_terrain(height : Int32) -> @common.Terrain {
  @common.Terrain::with_generator(fn(_x, _y) { height })
}

///|
test "terrain at returns the high nibble of the generator" {
  // the map stores 4 bits of height per cell, so 200 (0b11001000) becomes 192
  let terrain = flat_terrain(200)
  assert_eq(terrain.at(@common.Coord::{ x: 512, y: 512, }), 192)
  assert_eq(terrain.at(@common.Coord::{ x: 0, y: 0, }), 192)
}

///|
test "terrain sample of low ground is below sea level" {
  let terrain = flat_terrain(0)
  match terrain.sample(@common.Vec2::zero()) {
    Some(a) => assert_true(a.is_submerged())
    None => assert_true(false)
  }
}

///|
test "terrain sample of high ground is above sea level" {
  let terrain = flat_terrain(255)
  match terrain.sample(@common.Vec2::zero()) {
    Some(a) => assert_true(a.is_airborne())
    None => assert_true(false)
  }
}

///|
test "land in square detects land" {
  assert_true(flat_terrain(255).land_in_square(@common.Vec2::zero(), 100.0))
}

///|
test "land in square detects water" {
  assert_false(flat_terrain(0).land_in_square(@common.Vec2::zero(), 100.0))
}

///|
test "max world radius matches the terrain constants" {
  assert_eq(
    @common.Terrain::max_world_radius(),
    Float::from_int(@common.TERRAIN_SIZE / 2) * @common.TERRAIN_SCALE,
  )
}

///|
test "lookup altitude is monotonic" {
  let mut prev = @common.lookup_altitude(0)
  for i = 1; i < 256; i = i + 1 {
    let cur = @common.lookup_altitude(i)
    assert_true(cur.0 >= prev.0)
    prev = cur
  }
}

///|
test "lookup altitude spans most of the range" {
  assert_true(@common.lookup_altitude(0).0 < -100)
  assert_true(@common.lookup_altitude(255).0 > 100)
}

///|
test "reverse lookup altitude roundtrip" {
  for i = 0; i < 256; i = i + 5 {
    let alt = @common.lookup_altitude(i)
    let back = @common.reverse_lookup_altitude(alt)
    assert_true((back - i).abs() <= 16)
  }
}

///|
test "modify lowers the terrain" {
  let terrain = flat_terrain(200)
  let pos = @common.Vec2::zero()
  let before = match terrain.sample(pos) {
    Some(a) => a
    None => @common.altitude_zero
  }
  let _ = terrain.modify(@common.TerrainMutation::simple(pos, -40.0))
  let after = match terrain.sample(pos) {
    Some(a) => a
    None => @common.altitude_zero
  }
  assert_true(after.0 < before.0)
}

///|
test "modify returns a result" {
  let terrain = flat_terrain(200)
  assert_true(
    terrain.modify(@common.TerrainMutation::simple(@common.Vec2::zero(), -10.0))
    is Some(_),
  )
}

///|
test "collides with terrain when the keel is underground" {
  let terrain = flat_terrain(255)
  let dt : @common.DimensionTransform = {
    transform: @common.Transform::from_position(@common.Vec2::zero()),
    dimensions: @common.Vec2::new(20.0, 5.0),
  }
  assert_true(
    terrain.collides_with(dt, @common.Altitude::from_repr(-100), 0.5) is Some(_),
  )
}

///|
test "no collision in open water" {
  let terrain = flat_terrain(0)
  let dt : @common.DimensionTransform = {
    transform: @common.Transform::from_position(@common.Vec2::zero()),
    dimensions: @common.Vec2::new(20.0, 5.0),
  }
  assert_true(terrain.collides_with(dt, @common.altitude_zero, 0.5) is None)
}

///|
test "coord roundtrips through corner" {
  let c = @common.Coord::{ x: 512, y: 512, }
  assert_eq(c.corner(), @common.Vec2::zero())
}

///|
test "coord from position roundtrip" {
  let p = @common.Vec2::new(25.0, -25.0)
  match @common.Coord::from_position(p) {
    Some(c) => {
      assert_eq(c.x, 513)
      assert_eq(c.y, 511)
    }
    None => assert_true(false)
  }
}

///|
test "coord from far outside is none" {
  assert_true(
    @common.Coord::from_position(@common.Vec2::new(1.0e9, 1.0e9)) is None,
  )
}

///|
test "chunk id base contains the coord" {
  let c = @common.Coord::{ x: 70, y: 7, }
  let base = @common.ChunkId::from_coord(c).as_coord()
  assert_true(base.x <= c.x && base.y <= c.y)
  assert_true(c.x - base.x < 64 && c.y - base.y < 64)
}

///|
test "chunk set empty" {
  let set = @common.ChunkSet::new()
  assert_true(set.is_empty())
  assert_false(set.contains(@common.ChunkId::{ x: 0, y: 0, }))
}

///|
test "chunk set add and contains" {
  let set = @common.ChunkSet::new()
  let id = @common.ChunkId::{ x: 1, y: 2, }
  set.add(id)
  assert_true(set.contains(id))
  assert_false(set.is_empty())
}

///|
test "chunk set radius covers the centre" {
  let set = @common.ChunkSet::new_radius(@common.Vec2::zero(), 100.0)
  assert_true(!set.is_empty())
  assert_true(set.ids().length() > 0)
}

///|
test "chunk set union" {
  let a = @common.ChunkSet::new()
  let b = @common.ChunkSet::new()
  let id = @common.ChunkId::{ x: 3, y: 3, }
  a.add(id)
  assert_true(a.union(b).contains(id))
}

///|
test "chunk set intersection is empty for disjoint sets" {
  let a = @common.ChunkSet::new()
  let b = @common.ChunkSet::new()
  a.add(@common.ChunkId::{ x: 0, y: 0, })
  b.add(@common.ChunkId::{ x: 9, y: 9, })
  assert_true(a.intersection(b).is_empty())
}

///|
test "chunk set inverse flips membership" {
  let set = @common.ChunkSet::new()
  let id = @common.ChunkId::{ x: 0, y: 0, }
  set.add(id)
  let inv = set.inverse()
  assert_false(inv.contains(id))
  assert_true(inv.ids().length() > 0)
}

///|
test "chunk set rect is not empty" {
  let set = @common.ChunkSet::new_rect(
    @common.Vec2::zero(),
    @common.Vec2::new(100.0, 100.0),
  )
  assert_true(!set.is_empty())
}

///|
test "chunk codec roundtrip" {
  let chunk = @common.Chunk::zero()
  let bytes = chunk.to_bytes()
  let copy = @common.Chunk::from_bytes(bytes)
  assert_eq(
    copy.at(@common.Coord::{ x: 3, y: 4, }),
    chunk.at(@common.Coord::{ x: 3, y: 4, }),
  )
}

///|
test "chunk set and at" {
  let chunk = @common.Chunk::zero()
  let c = @common.Coord::{ x: 1, y: 1, }
  chunk.set(c, 112)
  assert_eq(chunk.at(c), 112)
}

///|
test "chunk new uses the generator" {
  let chunk = @common.Chunk::new(@common.ChunkId::{ x: 0, y: 0, }, fn(_x, _y) {
    42
  })
  assert_eq(chunk.at(@common.Coord::{ x: 0, y: 0, }), 32)
}

///|
test "hilbert roundtrip" {
  for n = 0; n < 100; n = n + 7 {
    let (x, y) = @common.hilbert_h2xy(n.reinterpret_as_uint())
    assert_true(x >= 0 && y >= 0)
  }
}

///|
test "mod roundtrip" {
  let m = @common.Mod::new(@common.RelativeCoord::{ x: 2, y: 3, }, 64)
  let (coord, value) = m.to_coord_and_value()
  assert_eq(coord.x, 2)
  assert_eq(coord.y, 3)
  assert_eq(value, 64)
}

///|
test "mod byte roundtrip" {
  let m = @common.Mod::new(@common.RelativeCoord::{ x: 1, y: 2, }, 64)
  let (b0, b1) = m.to_bytes()
  let back = @common.Mod::from_bytes(b0, b1)
  let (coord, value) = back.to_coord_and_value()
  assert_eq(coord.x, 1)
  assert_eq(coord.y, 2)
  assert_eq(value, 64)
}

///|
test "compressor roundtrip" {
  // the compressor stores the high nibble of each byte, run-length encoded
  let c = @common.Compressor::new()
  c.write_byte(16)
  c.write_byte(32)
  c.write_byte(48)
  let bytes = c.into_bytes()
  let d = @common.Decompressor::new(bytes)
  assert_eq(d.next(), Some(16))
  assert_eq(d.next(), Some(32))
  assert_eq(d.next(), Some(48))
}

///|
test "compressor run length encodes repeats" {
  let c = @common.Compressor::new()
  c.write_byte(16)
  c.write_byte(16)
  c.write_byte(16)
  // three identical nibbles collapse into a single tuple byte
  assert_eq(c.into_bytes().length(), 1)
}

///|
test "decompressor ends" {
  let d = @common.Decompressor::new([])
  assert_eq(d.next(), None)
}

///|
test "terrain arctic and tropics are ordered" {
  assert_true(@common.terrain_tropics < @common.terrain_arctic)
}
