// Port of mk48 common/src/terrain.rs: chunked heightmap terrain with 4-bit
// packed pixels, altitude LUT, bicubic sampling, swept collision and mutation.
// Deviation: chunk regeneration timing uses the simulation tick counter
// instead of Instant::now (the original's only timing dependency).

///|
/// Scale of terrain aka meters per pixel.
pub const TERRAIN_SCALE : Float = 25.0

///|
/// Size of whole terrain (pixels). Must be a power of 2.
pub const TERRAIN_SIZE : Int32 = 1 << 10

///|
/// Offset to convert between signed coordinates to unsigned.
const TERRAIN_OFFSET : Int32 = TERRAIN_SIZE / 2

///|
/// Position of arctic biome in terrain y coordinate (1250 m / SCALE + OFFSET).
pub let terrain_arctic : Int32 = 50 + TERRAIN_OFFSET

///|
/// Position of tropics biome in terrain y coordinate (-2250 m / SCALE + OFFSET).
pub let terrain_tropics : Int32 = -90 + TERRAIN_OFFSET

///|
/// Size of a chunk (pixels). Must be a power of 2.
const CHUNK_SIZE : Int32 = 1 << 6

///|
/// Offset to convert between signed chunk coordinates to unsigned.
const CHUNK_OFFSET : Int32 = TERRAIN_SIZE / CHUNK_SIZE / 2

///|
/// Size of terrain in chunks.
const SIZE_CHUNKS : Int32 = TERRAIN_SIZE / CHUNK_SIZE

///|
pub let sand_level : Altitude = Altitude(0)

///|
pub let grass_level : Altitude = Altitude(1 << 4)

///|
/// Terrain data to altitude (non-linear, to allow both shallow and deep areas).
let altitude_lut : FixedArray[Int32] = FixedArray::from_array([
  -128, -115, -100, -50, -20, -5, -2, -1, 0, 1, 2, 5, 20, 50, 100, 115, 127,
])

///|
/// Offset the terrain by 6 units, so that the strata representing sea level is
/// slightly above 0.
const DATA_OFFSET : Int32 = 6

///|
/// Converts terrain data into an Altitude.
pub fn lookup_altitude(data : Int32) -> Altitude {
  let data = (data + DATA_OFFSET).clamp(min=0, max=255)
  // Linearly interpolate between adjacent altitudes.
  let low = altitude_lut[data >> 4]
  let high = altitude_lut[(data >> 4) + 1]
  let frac = data & 0b1111
  Altitude(i8_sat(low + (high - low) * frac / 0b10000))
}

///|
fn lookup_altitude_f32(data : Float) -> Altitude {
  let data = data + 0.5
  let v = (float_to_u8_sat(data) >> 4) & 0xff
  // Linearly interpolate between adjacent altitudes.
  let low = Float::from_int(altitude_lut[v])
  let high = Float::from_int(altitude_lut[v + 1])
  let frac = (data - Float::from_int(v << 4)) * (1.0 / 16.0 : Float)
  Altitude(i8_sat(k_lerp(low, high, frac).floor().to_int()))
}

///|
/// f32 -> u8 with Rust saturating cast semantics.
fn float_to_u8_sat(x : Float) -> Int32 {
  float_to_u16_sat(x).clamp(min=0, max=255)
}

///|
/// kodiak's lerp (non-FMA form), local to avoid module import from .mbtx.
fn k_lerp(start : Float, end : Float, amount : Float) -> Float {
  amount * end + (-amount * start + start)
}

///|
/// Converts an Altitude into terrain data.
///
/// TODO(port note): Doesn't interpolate at all. Only returns multiples of 16.
pub fn reverse_lookup_altitude(altitude : Altitude) -> Int32 {
  // Binary search for the first LUT entry >= altitude; else the last entry.
  let mut lo = 0
  let mut hi = altitude_lut.length()
  for ;; {
    if lo < hi {
      let mid = (lo + hi) / 2
      if altitude_lut[mid] < altitude.0 {
        lo = mid + 1
      } else {
        hi = mid
      }
    } else {
      break
    }
  }
  let idx = if lo < altitude_lut.length() && altitude_lut[lo] == altitude.0 {
    lo
  } else {
    (lo - 1).max(0)
  }
  idx * 16
}

///|
/// A terrain pixel coordinate (0..SIZE in both axes).
#derive(Eq, Debug, Hash)
pub(all) struct Coord {
  x : Int32
  y : Int32
}

///|
/// Any terrain pixel can be represented as a Coord.
pub fn Coord::from_position(v : Vec2) -> Coord? {
  let v = v.mul_float(1.0 / TERRAIN_SCALE)
  Coord::from_scaled_position(v)
}

///|
/// Converts a position to the nearest valid Coord.
pub fn Coord::saturating_from_position(pos_in : Vec2) -> Coord {
  let mut pos = pos_in.mul_float(1.0 / TERRAIN_SCALE)
  pos = pos +
    Vec2::new(Float::from_int(TERRAIN_OFFSET), Float::from_int(TERRAIN_OFFSET))
  let x = float_to_i32_sat(pos.x).clamp(min=0, max=TERRAIN_SIZE - 1)
  let y = float_to_i32_sat(pos.y).clamp(min=0, max=TERRAIN_SIZE - 1)
  { x, y, }
}

///|
fn Coord::from_scaled_position(v : Vec2) -> Coord? {
  let v = v +
    Vec2::new(Float::from_int(TERRAIN_OFFSET), Float::from_int(TERRAIN_OFFSET))
  let x = float_to_i32_sat(v.x)
  let y = float_to_i32_sat(v.y)
  if x >= TERRAIN_SIZE || y >= TERRAIN_SIZE || x < 0 || y < 0 {
    None
  } else {
    Some({ x, y, })
  }
}

///|
fn Coord::offset(self : Coord, dx : Int32, dy : Int32) -> Coord? {
  let x = self.x + dx
  let y = self.y + dy
  if x >= TERRAIN_SIZE || y >= TERRAIN_SIZE {
    None
  } else {
    Some({ x, y, })
  }
}

///|
pub fn Coord::corner(self : Coord) -> Vec2 {
  Vec2::new(
    Float::from_int(self.x - TERRAIN_OFFSET),
    Float::from_int(self.y - TERRAIN_OFFSET),
  ).mul_float(TERRAIN_SCALE)
}

///|
pub fn signed_coord_corner(x : Int32, y : Int32) -> Vec2 {
  Vec2::new(
    Float::from_int(x - TERRAIN_OFFSET),
    Float::from_int(y - TERRAIN_OFFSET),
  ).mul_float(TERRAIN_SCALE)
}

///|
/// Identifies one terrain chunk.
#derive(Eq, Debug, Hash)
pub(all) struct ChunkId {
  x : Int32
  y : Int32
}

///|
fn ChunkId::as_index(self : ChunkId) -> Int32 {
  self.x + self.y * SIZE_CHUNKS
}

///|
fn ChunkId::from_index(index : Int32) -> ChunkId {
  { x: index % SIZE_CHUNKS, y: index / SIZE_CHUNKS, }
}

///|
pub fn ChunkId::as_coord(self : ChunkId) -> Coord {
  { x: self.x * CHUNK_SIZE, y: self.y * CHUNK_SIZE, }
}

///|
pub fn ChunkId::from_coord(coord : Coord) -> ChunkId {
  { x: coord.x / CHUNK_SIZE, y: coord.y / CHUNK_SIZE, }
}

///|
fn ChunkId::as_position(self : ChunkId) -> Vec2 {
  Vec2::new(
    Float::from_int(self.x - CHUNK_OFFSET) + 0.5,
    Float::from_int(self.y - CHUNK_OFFSET) + 0.5,
  ).mul_float(TERRAIN_SCALE * Float::from_int(CHUNK_SIZE))
}

///|
fn ChunkId::in_radius(self : ChunkId, position : Vec2, radius : Float) -> Bool {
  let half : Float = TERRAIN_SCALE * Float::from_int(CHUNK_SIZE) / 2.0
  let abs_diff = (self.as_position() - position).abs()
  if abs_diff.x > half + radius || abs_diff.y > half + radius {
    false
  } else if abs_diff.x <= half || abs_diff.y <= half {
    true
  } else {
    let clamped = (abs_diff - Vec2::new(half, half)).max(Vec2::zero())
    clamped.length_squared() < radius * radius
  }
}

///|
fn ChunkId::saturating_from(pos_in : Vec2) -> ChunkId {
  let mut pos = pos_in.mul_float(
    1.0 / (TERRAIN_SCALE * Float::from_int(CHUNK_SIZE)),
  )
  pos = pos +
    Vec2::new(
      Float::from_int(SIZE_CHUNKS) / 2.0,
      Float::from_int(SIZE_CHUNKS) / 2.0,
    )
  let x = float_to_i32_sat(pos.x).clamp(min=0, max=SIZE_CHUNKS - 1)
  let y = float_to_i32_sat(pos.y).clamp(min=0, max=SIZE_CHUNKS - 1)
  { x, y, }
}

///|
/// A terrain mutation request. Four surrounding pixels are affected.
#derive(Debug)
pub(all) struct TerrainMutation {
  position : Vec2
  amount : Float
  /// Pixels lying in this range are modified.
  condition_start : Altitude
  condition_end : Altitude
  /// Modified pixels will be clamped to this range.
  clamp_start : Altitude
  clamp_end : Altitude
}

///|
/// Changes the height of nearby terrain.
pub fn TerrainMutation::simple(
  position : Vec2,
  amount : Float,
) -> TerrainMutation {
  {
    position,
    amount,
    condition_start: altitude_min,
    condition_end: altitude_max,
    clamp_start: altitude_min,
    clamp_end: altitude_max,
  }
}

///|
/// Changes the height of nearby terrain provided it is within a range.
pub fn TerrainMutation::conditional(
  position : Vec2,
  amount : Float,
  condition_start : Altitude,
  condition_end : Altitude,
) -> TerrainMutation {
  {
    position,
    amount,
    condition_start,
    condition_end,
    clamp_start: altitude_min,
    clamp_end: altitude_max,
  }
}

///|
/// Changes the height of nearby terrain such that it remains within a range.
pub fn TerrainMutation::clamped(
  position : Vec2,
  amount : Float,
  clamp_start : Altitude,
  clamp_end : Altitude,
) -> TerrainMutation {
  {
    position,
    amount,
    condition_start: altitude_min,
    condition_end: altitude_max,
    clamp_start,
    clamp_end,
  }
}

///|
/// Changes nearby terrain within a condition range, clamped to another range.
pub fn TerrainMutation::conditional_clamped(
  position : Vec2,
  amount : Float,
  condition_start : Altitude,
  condition_end : Altitude,
  clamp_start : Altitude,
  clamp_end : Altitude,
) -> TerrainMutation {
  { position, amount, condition_start, condition_end, clamp_start, clamp_end, }
}

///|
/// Result of a terrain collision scan.
#derive(Debug)
pub(all) struct TerrainCollision {
  /// Maximum altitude that a collision occurred at.
  max_altitude : Altitude
  /// Average of all the collision samples (useful for repelling entity from land).
  average_position : Vec2
  /// First collision sample (useful for destroying land that collides with an entity).
  highest_position : Vec2
}

///|
/// Terrain stores a bitmap representing the altitude at each pixel in a 2D grid.
pub struct Terrain {
  chunks : FixedArray[FixedArray[Chunk?]]
  /// Which chunks were modified since the last reset.
  mut updated : ChunkSet
  generator : (Int32, Int32) -> Int32
  /// Simulation tick counter for regeneration timing (deviation from Instant).
  mut now_tick : Int32
  mut rng_state : UInt32
}

///|
/// Ticks per second (10 Hz).
const TICKS_PER_SECOND : Int32 = 10

///|
/// Allocates a Terrain with a zero generator.
pub fn Terrain::new() -> Terrain {
  Terrain::with_generator(fn(_, _) { 0 })
}

///|
/// Allocates a Terrain with a custom generator, but does not generate chunks.
pub fn Terrain::with_generator(generator : (Int32, Int32) -> Int32) -> Terrain {
  let grid : FixedArray[FixedArray[Chunk?]] = FixedArray::makei(SIZE_CHUNKS, _ => {
    FixedArray::make(SIZE_CHUNKS, None)
  })
  {
    chunks: grid,
    updated: ChunkSet::new(),
    generator,
    now_tick: 0,
    rng_state: 0x9E3779B9U,
  }
}

///|
fn Terrain::next_random(self : Terrain) -> UInt32 {
  // xorshift32 for regeneration timing jitter.
  let x = self.rng_state
  let x = x ^ (x << 13)
  let x = x ^ (x >> 17)
  let x = x ^ (x << 5)
  self.rng_state = x
  x
}

///|
/// Random regeneration delay in ticks (20 minutes ± 25%).
fn Terrain::regen_delay(self : Terrain) -> Int32 {
  let r : Float = Float::from_int(self.next_random().to_int() & 0x7fffffff) /
    2147483648.0
  // Upstream: gen_range(0.75..1.25) * 60 * 20 seconds = 900..1500 s.
  let delay_secs : Float = 60.0 * 20.0 * (0.75 + r * 0.5)
  (delay_secs * 10.0).to_int()
}

///|
/// Sets the current simulation tick (used for regeneration timing).
pub fn Terrain::set_tick(self : Terrain, tick : Int32) -> Unit {
  self.now_tick = tick
}

///|
/// Returns the maximum world radius to not exceed the terrain size.
pub fn Terrain::max_world_radius() -> Float {
  Float::from_int(TERRAIN_SIZE / 2) * TERRAIN_SCALE
}

///|
/// Gets a reference to a chunk, generating it if necessary.
pub fn Terrain::mut_chunk(self : Terrain, chunk_id : ChunkId) -> Chunk {
  let slot = self.chunks[chunk_id.y][chunk_id.x]
  match slot {
    Some(chunk) => chunk
    None => {
      let chunk = Chunk::new(chunk_id, self.generator)
      self.chunks[chunk_id.y][chunk_id.x] = Some(chunk)
      chunk
    }
  }
}

///|
/// Gets a chunk reference without allowing mutation (generating if needed).
/// Note: MoonBit structs are references, so this returns the same chunk that
/// mut_chunk would; only use mutation through Terrain methods.
fn Terrain::get_chunk(self : Terrain, chunk_id : ChunkId) -> Chunk {
  self.mut_chunk(chunk_id)
}

///|
/// Gets the raw terrain data at a Coord.
pub fn Terrain::at(self : Terrain, coord : Coord) -> Int32 {
  self.get_chunk(ChunkId::from_coord(coord)).at(coord)
}

///|
/// Returns width * height terrain pixels centered on `center` (or default).
pub fn Terrain::iter_rect_or(
  self : Terrain,
  center : Coord,
  width : Int32,
  height : Int32,
  default : Int32,
) -> Array[Int32] {
  let out : Array[Int32] = []
  let mut cached_chunk_id : ChunkId? = None
  let mut cached_chunk : Chunk? = None
  for j = 0; j < height; j = j + 1 {
    for i = 0; i < width; i = i + 1 {
      let x = center.x + (i - width / 2)
      let y = center.y + (j - height / 2)
      if x >= 0 && x < TERRAIN_SIZE && y >= 0 && y < TERRAIN_SIZE {
        let coord : Coord = { x, y, }
        let chunk_id = ChunkId::from_coord(coord)
        if cached_chunk_id is Some(id) && id != chunk_id {
          cached_chunk = Some(self.get_chunk(chunk_id))
          cached_chunk_id = Some(chunk_id)
        } else if cached_chunk_id is None {
          cached_chunk = Some(self.get_chunk(chunk_id))
          cached_chunk_id = Some(chunk_id)
        }
        out.push(cached_chunk.unwrap().at(coord))
      } else {
        out.push(default)
      }
    }
  }
  out
}

///|
/// Sets the raw terrain data at a Coord. Returns if underlying data changed.
fn Terrain::set(self : Terrain, coord : Coord, value : Int32) -> Bool {
  let chunk_id = ChunkId::from_coord(coord)
  let chunk = self.mut_chunk(chunk_id)
  // Don't record sets that change nothing.
  if (chunk.at(coord) & 0b11110000) != (value & 0b11110000) {
    chunk.set_capture(coord, value)
    chunk.mark_for_regenerate(self.now_tick + self.regen_delay())
    self.updated.add(chunk_id)
    true
  } else {
    false
  }
}

///|
/// Gets the smoothed Altitude at a position.
pub fn Terrain::sample(self : Terrain, pos : Vec2) -> Altitude? {
  let uv = pos.mul_float(1.0 / TERRAIN_SCALE)
  let floor = Vec2::new(uv.x.floor(), uv.y.floor())
  let fract = uv - floor

  let x_cubic = terrain_cubic(fract.x)
  let y_cubic = terrain_cubic(fract.y)

  // s = (xc.x + xc.y, xc.z + xc.w, yc.x + yc.y, yc.z + yc.w)
  let s0 = x_cubic.0 + x_cubic.1
  let s1 = x_cubic.2 + x_cubic.3
  let s2 = y_cubic.0 + y_cubic.1
  let s3 = y_cubic.2 + y_cubic.3

  // c = floor.xxyy + vec2(-0.5, 1.5).xyxy
  let c0 = floor.x + (-0.5 : Float)
  let c1 = floor.x + (1.5 : Float)
  let c2 = floor.y + (-0.5 : Float)
  let c3 = floor.y + (1.5 : Float)

  // offset = c + (xc.yw, yc.y, yc.w) / s
  let o0 = c0 + x_cubic.1 / s0
  let o1 = c1 + x_cubic.3 / s1
  let o2 = c2 + y_cubic.1 / s2
  let o3 = c3 + y_cubic.3 / s3

  guard self.bilinear(Vec2::new(o0, o2)) is Some(sample0) else { return None }
  guard self.bilinear(Vec2::new(o1, o2)) is Some(sample1) else { return None }
  guard self.bilinear(Vec2::new(o0, o3)) is Some(sample2) else { return None }
  guard self.bilinear(Vec2::new(o1, o3)) is Some(sample3) else { return None }

  let sx = s0 / (s0 + s1)
  let sy = s2 / (s2 + s3)

  // NOTE: lerp isn't cross platform deterministic (as upstream).
  let v = k_lerp(k_lerp(sample3, sample2, sx), k_lerp(sample1, sample0, sx), sy)

  Some(lookup_altitude_f32(v))
}

///|
/// Port of the cubic weight helper (Catmull-Rom-like): returns (x, y, z, w).
fn terrain_cubic(v : Float) -> (Float, Float, Float, Float) {
  let n0 = (1.0 : Float) - v
  let n1 = (2.0 : Float) - v
  let n2 = (3.0 : Float) - v
  let s0 = n0 * n0 * n0
  let s1 = n1 * n1 * n1
  let s2 = n2 * n2 * n2
  let x = s0
  let y = s1 - (4.0 : Float) * s0
  let z = s2 - (4.0 : Float) * s1 + (6.0 : Float) * s0
  let w = (6.0 : Float) - x - y - z
  (x, y, z, w)
}

///|
fn Terrain::bilinear(self : Terrain, uv_in : Vec2) -> Float? {
  let uv = uv_in - Vec2::new((0.5 : Float), (0.5 : Float))
  let floor = Vec2::new(uv.x.floor(), uv.y.floor())
  guard Coord::from_scaled_position(floor) is Some(f) else { return None }
  guard f.offset(1, 1) is Some(c) else { return None }

  // Sample 2x2 grid
  // 00 10
  // 01 11
  let chunk_id = ChunkId::from_coord(f)
  let (c00, c10, c01, c11) = if chunk_id == ChunkId::from_coord(c) {
    let chunk = self.get_chunk(chunk_id)
    (
      chunk.at(f),
      chunk.at({ x: c.x, y: f.y, }),
      chunk.at({ x: f.x, y: c.y, }),
      chunk.at(c),
    )
  } else {
    (
      self.at(f),
      self.at({ x: c.x, y: f.y, }),
      self.at({ x: f.x, y: c.y, }),
      self.at(c),
    )
  }

  let fract = uv - floor
  Some(
    k_lerp(
      k_lerp(Float::from_int(c00), Float::from_int(c10), fract.x),
      k_lerp(Float::from_int(c01), Float::from_int(c11), fract.x),
      fract.y,
    ),
  )
}

///|
/// Returns one point (and the altitude there) of collision if an entity
/// collides with the terrain any time in the next delta_seconds.
pub fn Terrain::collides_with(
  self : Terrain,
  dim_transform_in : DimensionTransform,
  threshold : Altitude,
  delta_seconds : Float,
) -> TerrainCollision? {
  // MoonBit structs are references, so `let dim_transform = dim_transform_in`
  // would write the sweep offset through to the caller's entity transform.
  // Upstream takes DimensionTransform by value; copy the transform first.
  let dim_transform : DimensionTransform = {
    transform: {
      position: dim_transform_in.transform.position,
      direction: dim_transform_in.transform.direction,
      velocity: dim_transform_in.transform.velocity,
    },
    dimensions: dim_transform_in.dimensions,
  }
  let normal = dim_transform.transform.direction.to_vec()
  let tangent = Vec2::new(-normal.y, normal.x)

  let sweep = delta_seconds * dim_transform.transform.velocity.to_mps()
  dim_transform.dimensions = dim_transform.dimensions + Vec2::new(sweep, 0.0)
  dim_transform.transform.position = dim_transform.transform.position +
    normal.mul_float(sweep * 0.5)

  // Not worth doing multiple terrain samples for small, slow moving entities.
  if dim_transform.dimensions.x <= TERRAIN_SCALE * 0.2 &&
    dim_transform.dimensions.y <= TERRAIN_SCALE * 0.2 {
    if self.sample(dim_transform.transform.position) is Some(alt) {
      if alt >= threshold {
        return Some({
          average_position: dim_transform.transform.position,
          highest_position: dim_transform.transform.position,
          max_altitude: alt,
        })
      }
      return None
    }
    return None
  }

  // Allow for a small margin of error.
  dim_transform.dimensions = dim_transform.dimensions.mul_float(0.9)

  let dx = (TERRAIN_SCALE * 2.0 / 3.0).min(dim_transform.dimensions.x * 0.499)
  let dy = (TERRAIN_SCALE * 2.0 / 3.0).min(dim_transform.dimensions.y * 0.499)

  let half_length = (dim_transform.dimensions.x / dx).to_int() / 2
  let half_width = (dim_transform.dimensions.y / dy).to_int() / 2

  // Find highest altitude point that we are colliding with.
  let mut max_altitude = altitude_min
  let mut highest_position = Vec2::zero()

  // Find center of collision.
  let mut average_position = Vec2::zero()
  let mut counter = 0

  for l = -half_length; l <= half_length; l = l + 1 {
    for w = -half_width; w <= half_width; w = w + 1 {
      let lf = Float::from_int(l) * dx
      let wf = Float::from_int(w) * dy
      let pos = dim_transform.transform.position +
        normal.mul_float(lf) +
        tangent.mul_float(wf)

      if self.sample(pos) is Some(alt) {
        if alt >= threshold {
          average_position = average_position + pos
          counter += 1
          if alt >= max_altitude {
            max_altitude = alt
            highest_position = pos
          }
        }
      }
    }
  }

  if max_altitude > altitude_min {
    average_position = average_position.mul_float(
      1.0 / Float::from_int(counter),
    )
    Some({ max_altitude, average_position, highest_position, })
  } else {
    None
  }
}

///|
/// Returns if there is any land (meeting or exceeding sea level) in a square.
pub fn Terrain::land_in_square(
  self : Terrain,
  center : Vec2,
  side_length : Float,
) -> Bool {
  let lower_left = Coord::saturating_from_position(
    center - Vec2::new(side_length * 0.5, side_length * 0.5),
  )
  let upper_right = Coord::saturating_from_position(
    center + Vec2::new(side_length * 0.5, side_length * 0.5),
  )
  for x = lower_left.x; x < upper_right.x; x = x + 1 {
    for y = lower_left.y; y < upper_right.y; y = y + 1 {
      if self.at({ x, y, }) + DATA_OFFSET > 255 / 2 {
        return true
      }
    }
  }
  false
}

///|
/// Modifies a small radius around a pos by adding or subtracting an amount of
/// land. Returns Some(changed?) if the position was inside the terrain.
pub fn Terrain::modify(self : Terrain, mutation_in : TerrainMutation) -> Bool? {
  let pos = mutation_in.position.mul_float(1.0 / TERRAIN_SCALE)

  let c_pos = Vec2::new(pos.x.ceil(), pos.y.ceil())
  guard Coord::from_scaled_position(c_pos) is Some(c) else { return None }
  let cx = c.x
  let cy = c.y

  let f_pos = Vec2::new(pos.x.floor(), pos.y.floor())
  guard Coord::from_scaled_position(f_pos) is Some(f) else { return None }
  let fx = f.x
  let fy = f.y

  let fract = pos - f_pos

  // The following code (factor params) effectively doubles the amount, so
  // correct for this.
  let mutation = {
    position: mutation_in.position,
    amount: mutation_in.amount * 0.5,
    condition_start: mutation_in.condition_start,
    condition_end: mutation_in.condition_end,
    clamp_start: mutation_in.clamp_start,
    clamp_end: mutation_in.clamp_end,
  }

  let mut modified = false
  modified = self.mutate_pixel(fx, fy, 2.0 - fract.x - fract.y, mutation) ||
    modified
  modified = self.mutate_pixel(cx, fy, 1.0 + fract.x - fract.y, mutation) ||
    modified
  modified = self.mutate_pixel(fx, cy, 1.0 - fract.x + fract.y, mutation) ||
    modified
  modified = self.mutate_pixel(cx, cy, fract.x + fract.y, mutation) || modified

  Some(modified)
}

///|
fn Terrain::mutate_pixel(
  self : Terrain,
  x : Int32,
  y : Int32,
  factor : Float,
  mutation : TerrainMutation,
) -> Bool {
  let coord : Coord = { x, y, }
  let old = (self.at(coord) + 0b0011).clamp(min=0, max=255)
  let old_altitude = lookup_altitude(old)
  if old_altitude >= mutation.condition_start &&
    old_altitude <= mutation.condition_end {
    let to_add = float_to_i8_sat(mutation.amount * factor)
    // Upstream: u8::saturating_add_signed (terrain data is 0..=255), not i8.
    let new = lookup_altitude(u8_sat(old + to_add))
    let clamped = new.clamp(mutation.clamp_start, mutation.clamp_end)
    self.set(coord, reverse_lookup_altitude(clamped))
  } else {
    false
  }
}

///|
/// Chunks modified since the last post_update (server.rs sends these to clients).
pub fn Terrain::updated_chunks(self : Terrain) -> Array[ChunkId] {
  self.updated.ids()
}

///|
/// pre_update is called once before all clients receive updates after physics
/// each tick.
pub fn Terrain::pre_update(self : Terrain) -> Unit {
  for y in 0..<SIZE_CHUNKS {
    for x in 0..<SIZE_CHUNKS {
      if self.chunks[y][x] is Some(chunk) {
        // Converts and dedupes updated coords into mods.
        chunk.calculate_mods()
      }
    }
  }
}

///|
/// post_update is called once after all clients receive updates each tick.
pub fn Terrain::post_update(self : Terrain, now_tick : Int32) -> Unit {
  // Reset updated.
  self.updated = ChunkSet::new()
  for cy in 0..<SIZE_CHUNKS {
    for cx in 0..<SIZE_CHUNKS {
      if self.chunks[cy][cx] is Some(chunk) {
        // Reset chunk updates (needs to be before regenerate).
        chunk.update = ChunkUpdate::None
        // Regenerate applicable chunks.
        if chunk.next_regen is Some(next_regen) && now_tick >= next_regen {
          let chunk_id : ChunkId = { x: cx, y: cy, }
          let incomplete = chunk.regenerate(chunk_id, self.generator)
          chunk.update = ChunkUpdate::Complete
          self.updated.add(chunk_id)
          if incomplete {
            chunk.mark_for_regenerate(now_tick + self.regen_delay())
          }
        }
      }
    }
  }
}

///|
/// A coord within a chunk (0..CHUNK_SIZE in both axes).
#derive(Eq, Debug, Hash, Compare)
pub(all) struct RelativeCoord {
  x : Int32
  y : Int32
}

///|
pub fn RelativeCoord::from_coord(coord : Coord) -> RelativeCoord {
  { x: coord.x % CHUNK_SIZE, y: coord.y % CHUNK_SIZE, }
}

///|
fn RelativeCoord::into_coord(self : RelativeCoord, chunk_id : ChunkId) -> Coord {
  { x: self.x + chunk_id.x * CHUNK_SIZE, y: self.y + chunk_id.y * CHUNK_SIZE, }
}

///|
fn RelativeCoord::into_absolute_coord(self : RelativeCoord) -> Coord {
  { x: self.x, y: self.y, }
}

///|
/// A single chunk in a Terrain.
pub struct Chunk {
  data : FixedArray[FixedArray[Byte]]
  mut next_regen : Int32?
  mut update : ChunkUpdate
}

///|
/// Allocates a zero chunk.
pub fn Chunk::zero() -> Chunk {
  {
    data: FixedArray::makei(CHUNK_SIZE, _ => {
      FixedArray::make(CHUNK_SIZE / 2, b'\x00')
    }),
    next_regen: None,
    update: ChunkUpdate::None,
  }
}

///|
/// Generates a new chunk by invoking the generator for each pixel.
pub fn Chunk::new(
  chunk_id : ChunkId,
  generator : (Int32, Int32) -> Int32,
) -> Chunk {
  let chunk = Chunk::zero()
  let coord = chunk_id.as_coord()
  let x_offset = coord.x
  let y_offset = coord.y
  for y in 0..<CHUNK_SIZE {
    for x in 0..<CHUNK_SIZE {
      chunk.set({ x, y, }, generator(x + x_offset, y + y_offset))
    }
  }
  chunk
}

///|
/// Brings each pixel of the chunk one unit closer to the original height.
/// Returns whether regeneration is still incomplete.
pub fn Chunk::regenerate(
  self : Chunk,
  chunk_id : ChunkId,
  generator : (Int32, Int32) -> Int32,
) -> Bool {
  let coord = chunk_id.as_coord()
  let x_offset = coord.x
  let y_offset = coord.y

  // Whether the regeneration is incomplete.
  let mut incomplete = false

  for y in 0..<CHUNK_SIZE {
    for x in 0..<CHUNK_SIZE {
      let coord : Coord = { x, y, }
      let height = self.at(coord)
      let original_height = generator(x + x_offset, y + y_offset) & 0b11110000
      let new_height = if original_height < height {
        height - 0b10000
      } else if original_height > height {
        height + 0b10000
      } else {
        continue
      }
      self.set(coord, new_height)
      if new_height != original_height {
        incomplete = true
      }
    }
  }

  self.next_regen = None
  incomplete
}

///|
/// Marks this chunk for regeneration at the given tick if not already marked.
pub fn Chunk::mark_for_regenerate(
  self : Chunk,
  next_regen_tick : Int32,
) -> Unit {
  if self.next_regen is None {
    self.next_regen = Some(next_regen_tick)
  }
}

///|
/// Gets the raw value of one pixel, specified by coord modulo CHUNK_SIZE.
pub fn Chunk::at(self : Chunk, coord : Coord) -> Int32 {
  let x = coord.x
  let sx = x / 2 % (CHUNK_SIZE / 2)
  let y = coord.y % CHUNK_SIZE
  (self.data[y][sx].to_int() << ((x & 1) * 4)) & 0b11110000
}

///|
/// Captures modifications.
fn Chunk::set_capture(self : Chunk, coord : Coord, value : Int32) -> Unit {
  self.set(coord, value)
  match self.update {
    ChunkUpdate::None =>
      self.update = ChunkUpdate::Coords([RelativeCoord::from_coord(coord)])
    ChunkUpdate::Coords(coords) => {
      coords.push(RelativeCoord::from_coord(coord))
      return
    }
    ChunkUpdate::Mods(_) => abort("mods should have been cleared")
    ChunkUpdate::Complete => return // Already sending whole chunk...
  }
}

///|
/// Converts Coords to Mods.
fn Chunk::calculate_mods(self : Chunk) -> Unit {
  match self.update {
    ChunkUpdate::None => ()
    ChunkUpdate::Complete => ()
    ChunkUpdate::Coords(coords) => {
      // Remove duplicates.
      coords.sort()
      dedup_relative_coords(coords)
      // Not worth doing updates if above this many bytes.
      let max_bytes = 1600
      if coords.length() * 2 < max_bytes {
        let bytes : Array[Byte] = []
        for coord in coords {
          let m = Mod::new(coord, self.at(coord.into_absolute_coord()))
          let (b0, b1) = m.to_bytes()
          bytes.push(b0)
          bytes.push(b1)
        }
        self.update = ChunkUpdate::Mods(bytes)
      } else {
        self.update = ChunkUpdate::Complete
      }
    }
    ChunkUpdate::Mods(_) => abort("mods should have been cleared")
  }
}

///|
fn dedup_relative_coords(coords : Array[RelativeCoord]) -> Unit {
  let mut write = 0
  for i in 0..<coords.length() {
    if i == 0 || coords[i - 1] != coords[i] {
      coords[write] = coords[i]
      write += 1
    }
  }
  while coords.length() > write {
    ignore(coords.pop())
  }
}

///|
/// Sets the raw value of one pixel, specified by coord modulo CHUNK_SIZE.
pub fn Chunk::set(self : Chunk, coord : Coord, value : Int32) -> Unit {
  let x = coord.x
  let sx = x / 2 % (CHUNK_SIZE / 2)
  let y = coord.y % CHUNK_SIZE
  let shift = (x & 1) * 4
  let old = self.data[y][sx].to_int()
  let new = (old & (0b1111 << shift)) | ((value & 0b11110000) >> shift)
  self.data[y][sx] = (new & 0xff).to_byte()
}

///|
/// Encodes a chunk as bytes using run-length encoding over a Hilbert curve.
pub fn Chunk::to_bytes(self : Chunk) -> Array[Byte] {
  let compressor = Compressor::new()
  let n = CHUNK_SIZE * CHUNK_SIZE
  for i in 0..<n {
    compressor.write_byte(self.at(hilbert_to_coord[i].into_absolute_coord()))
  }
  compressor.into_bytes()
}

///|
/// Decodes bytes encoded with to_bytes into a chunk.
pub fn Chunk::from_bytes(bytes : Array[Byte]) -> Chunk {
  let chunk = Chunk::zero()
  let decomp = Decompressor::new(bytes)
  let total = CHUNK_SIZE * CHUNK_SIZE
  let mut i = 0
  for ;; {
    match decomp.next() {
      Some(b) => {
        if i < total {
          chunk.set(hilbert_to_coord[i].into_absolute_coord(), b)
        }
        i += 1
      }
      None => break
    }
  }
  chunk
}

///|
/// Lazily computed Hilbert curve -> RelativeCoord LUT for 64x64 pixels.
let hilbert_to_coord : FixedArray[RelativeCoord] = FixedArray::makei(
  CHUNK_SIZE * CHUNK_SIZE,
  i => {
    let (x, y) = hilbert_h2xy(i.reinterpret_as_uint())
    { x, y, }
  },
)
