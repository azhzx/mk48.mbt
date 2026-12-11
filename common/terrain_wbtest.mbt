///|
test "altitude LUT roundtrip" {
  // reverse_lookup(lookup(i)) keeps the high nibble for all data values
  // (u8 saturating add, matching the upstream test).
  for i = 0; i < 255; i = i + 1 {
    let hi = ((i + DATA_OFFSET).clamp(min=0, max=255) >> 4) & 0xff
    let rev = ((reverse_lookup_altitude(lookup_altitude(i)) + DATA_OFFSET) >> 4) &
      0xff
    assert_eq(hi, rev)
  }
}

///|
test "altitude LUT bounds" {
  // data 0 + offset 6: interpolates between -128 and -115.
  assert_eq(lookup_altitude(0).0, -124)
  // data 255 + offset 6 saturates to 255: interpolates between 115 and 127.
  assert_eq(lookup_altitude(255).0, 126)
  // Sea level stratum sits slightly above data 0 (DATA_OFFSET = 6).
  let sea = lookup_altitude(128)
  assert_true(sea.0 >= -1 && sea.0 <= 2)
}

///|
test "lookup altitude f32 sea level split" {
  // Halfway through data maps below/above zero.
  assert_true(
    lookup_altitude_f32((0.5 - 0.000001) * 255.0) < Altitude::from_repr(0),
  )
  assert_true(
    lookup_altitude_f32((0.5 + 0.000001) * 255.0) >= Altitude::from_repr(0),
  )
}

///|
test "reverse lookup lenient bounds" {
  // From upstream: every altitude maps back within 20 (near sea) or 50 units.
  for i = -128; i <= 127; i = i + 1 {
    let a = Altitude(i)
    let r = reverse_lookup_altitude(a)
    let l = lookup_altitude(r)
    let bound = if i > -10 && i < 10 { 20 } else { 50 }
    assert_true(l.difference(a) < Altitude(bound))
  }
}

///|
test "chunk at/set nibble packing" {
  let chunk = Chunk::zero()
  // Even x = high nibble, odd x = low nibble of the same byte.
  chunk.set({ x: 0, y: 0, }, 0xa0)
  chunk.set({ x: 1, y: 0, }, 0x30)
  assert_eq(chunk.at({ x: 0, y: 0, }), 0xa0)
  assert_eq(chunk.at({ x: 1, y: 0, }), 0x30)
  // x=2 shares byte with x=3.
  chunk.set({ x: 2, y: 0, }, 0xf0)
  assert_eq(chunk.at({ x: 2, y: 0, }), 0xf0)
  assert_eq(chunk.at({ x: 3, y: 0, }), 0x00)
  // Wraps within chunk: coord 64,0 == coord 0,0 storage.
  assert_eq(chunk.at({ x: 64, y: 0, }), 0xa0)
}

///|
test "rle compress roundtrip" {
  // Build a chunk with a pattern, encode, decode, compare all pixels.
  let chunk = Chunk::zero()
  for y = 0; y < 64; y = y + 1 {
    for x = 0; x < 64; x = x + 1 {
      chunk.set({ x, y, }, (x * 8 + y * 4) & 0xf0)
    }
  }
  let bytes = chunk.to_bytes()
  let decoded = Chunk::from_bytes(bytes)
  for y = 0; y < 64; y = y + 1 {
    for x = 0; x < 64; x = x + 1 {
      assert_eq(chunk.at({ x, y, }), decoded.at({ x, y, }))
    }
  }
}

///|
test "mod encoding" {
  let m = Mod::new({ x: 63, y: 31, }, 0xf0)
  let (coord, value) = m.to_coord_and_value()
  assert_eq(coord, { x: 63, y: 31, })
  assert_eq(value, 0xf0)
  let (b0, b1) = m.to_bytes()
  let m2 = Mod::from_bytes(b0, b1)
  assert_eq(m2.data, m.data)
}

///|
test "chunkset operations" {
  let set = ChunkSet::new()
  assert_true(set.is_empty())
  set.add({ x: 0, y: 0, })
  set.add({ x: 15, y: 15, })
  set.add({ x: 7, y: 8, })
  assert_eq(set.ids().length(), 3)
  assert_true(set.contains({ x: 15, y: 15, }))
  assert_true(!set.contains({ x: 14, y: 15, }))
  // Rect covers at least the radius region.
  let rect = ChunkSet::new_rect(
    Vec2::new(0.0, 0.0),
    Vec2::new(TERRAIN_SCALE * 64.0, TERRAIN_SCALE * 64.0),
  )
  assert_true(rect.contains({ x: 8, y: 8, }))
  // Intersection/union/inverse.
  let a = ChunkSet::new()
  a.add({ x: 1, y: 1, })
  let b = ChunkSet::new()
  b.add({ x: 1, y: 1, })
  b.add({ x: 2, y: 2, })
  assert_eq(a.intersection(b).ids().length(), 1)
  assert_eq(a.union(b).ids().length(), 2)
  assert_eq(b.inverse().ids().length(), SIZE_CHUNKS * SIZE_CHUNKS - 2)
}

///|
test "terrain sample on zero terrain" {
  let terrain = Terrain::new()
  // Zero data everywhere: bicubic blend stays below sea level.
  let sample = terrain.sample(Vec2::new(100.0, 100.0))
  guard sample is Some(alt) else { fail("sample returned None") }
  assert_eq(alt.0, -128)
}

///|
test "terrain modify roundtrip" {
  let terrain = Terrain::new()
  // Raise land at world origin (pixel 512,512) by a lot.
  let result = terrain.modify(
    TerrainMutation::simple(Vec2::new(0.0, 0.0), 200.0),
  )
  guard result is Some(modified) else { fail("modify returned None") }
  assert_true(modified)
  // The center pixel was raised (reverse lookup clamps to LUT steps). Upstream
  // saturates the terrain byte at 255, so the top pixel is 0xF0, not the old
  // (buggy) 128 produced when the sum was clamped to i8.
  assert_eq(terrain.at({ x: 512, y: 512, }), 240)
  // Sample trends upward toward the modified pixels.
  let alt = terrain.sample(Vec2::new(0.0, 0.0))
  guard alt is Some(a) else { fail("sample returned None") }
  assert_true(a > Altitude::from_repr(-128))
}

///|
test "terrain land_in_square" {
  // Land plateau around the map center.
  let terrain = Terrain::with_generator(fn(x, y) {
    if x > 400 && x < 600 && y > 400 && y < 600 {
      0xf0
    } else {
      0
    }
  })
  assert_true(terrain.land_in_square(Vec2::new(0.0, 0.0), 100.0))
  assert_true(!terrain.land_in_square(Vec2::new(12000.0, 12000.0), 100.0))
}

///|
test "terrain collides_with small entity" {
  // Land plateau of high data in the middle of an otherwise empty map.
  let terrain = Terrain::with_generator(fn(x, y) {
    if x > 400 && x < 600 && y > 400 && y < 600 {
      0xf0
    } else {
      0
    }
  })
  // Small slow entity over zero terrain (below sea level, threshold 0): no collision.
  let dt : DimensionTransform = {
    transform: {
      position: Vec2::new(12000.0, 12000.0),
      direction: angle_zero,
      velocity: Velocity::from_mps(5.0),
    },
    dimensions: Vec2::new(3.0, 3.0),
  }
  assert_true(terrain.collides_with(dt, Altitude::from_repr(0), 0.1) is None)
  // Same entity over the plateau: collision.
  let dt2 : DimensionTransform = {
    transform: {
      position: Vec2::new(0.0, 0.0),
      direction: angle_zero,
      velocity: Velocity::from_mps(5.0),
    },
    dimensions: Vec2::new(3.0, 3.0),
  }
  assert_true(
    terrain.collides_with(dt2, Altitude::from_repr(0), 0.1) is Some(_),
  )
}

///|
test "terrain updated chunkset tracks modifications" {
  let terrain = Terrain::new()
  ignore(terrain.modify(TerrainMutation::simple(Vec2::new(0.0, 0.0), 200.0)))
  assert_true(terrain.updated.contains({ x: 8, y: 8, }))
  terrain.post_update(0)
  assert_true(terrain.updated.is_empty())
}

///|
test "terrain collisions do not move the caller's transform" {
  // MoonBit structs are references; collides_with must sweep a copy.
  let terrain = Terrain::new()
  let transform = Transform::from_position(Vec2::zero())
  transform.velocity = Velocity::from_mps(10.0)
  let dim_transform : DimensionTransform = {
    transform,
    dimensions: Vec2::new(4.0, 2.0),
  }
  ignore(terrain.collides_with(dim_transform, altitude_zero, 1.0))
  assert_eq(transform.position.x, 0.0)
}

///|
test "terrain mutation on land changes the byte instead of clamping to i8" {
  // A dredger-style deposit (+30) on an existing sand pixel (0xC0).
  let terrain = Terrain::with_generator(fn(x, y) {
    if x == 512 && y == 512 {
      0xc0
    } else {
      0
    }
  })
  let coord : Coord = { x: 512, y: 512, }
  let before = lookup_altitude(terrain.at(coord))
  let result = terrain.modify(TerrainMutation::simple(Vec2::zero(), 30.0))
  guard result is Some(modified) else { fail("modify returned None") }
  assert_true(modified)
  let after = lookup_altitude(terrain.at(coord))
  // Old i8 clamp collapsed every land pixel to sea level (altitude 0).
  assert_true(after > before)
  assert_true(after > Altitude::from_repr(50))
}
