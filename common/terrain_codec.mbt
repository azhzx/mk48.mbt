// Port of mk48 common/src/terrain.rs codec parts: ChunkUpdate state machine,
// Mod 16-bit encoding, Hilbert-curve nibble RLE (Compressor/Decompressor),
// SerializedChunk and the ChunkSet bitmap.

///|
/// Bytes in transit for a chunk update (array-backed for easy building).
#derive(Debug)
pub(all) struct SerializedChunk {
  is_update : Bool
  bytes : Array[Byte]
}

///|
/// ChunkUpdate stores the updates that happened to a chunk during a tick.
#derive(Debug)
pub(all) enum ChunkUpdate {
  None
  Coords(Array[RelativeCoord])
  Mods(Array[Byte])
  Complete
}

///|
/// 16-bit mod: x:6 | y:6 | value-nibble:4.
#derive(Eq, Debug)
pub(all) struct Mod {
  data : Int32
}

///|
pub fn Mod::new(coord : RelativeCoord, value : Int32) -> Mod {
  // Depends on chunk size.
  debug_assert(() => CHUNK_SIZE == 64)
  let x = coord.x & 63
  let y = coord.y & 63
  let real_value = (value >> 4) & 0b1111
  let m : Mod = { data: (x << 10) | (y << 4) | real_value, }
  let (rx, rv) = m.to_coord_and_value()
  debug_assert(() => rx == coord)
  debug_assert(() => rv == (value & 0b11110000))
  m
}

///|
pub fn Mod::to_coord_and_value(self : Mod) -> (RelativeCoord, Int32) {
  debug_assert(() => CHUNK_SIZE == 64)
  let x = (self.data >> 10) & 63
  let y = (self.data >> 4) & 63
  let amount = (self.data & 0b1111) << 4
  ({ x, y, }, amount)
}

///|
pub fn Mod::to_bytes(self : Mod) -> (Byte, Byte) {
  ((self.data & 0xff).to_byte(), ((self.data >> 8) & 0xff).to_byte())
}

///|
pub fn Mod::from_bytes(b0 : Byte, b1 : Byte) -> Mod {
  { data: b0.to_int() | (b1.to_int() << 8), }
}

///|
/// Nibble run-length encoder.
pub struct Compressor {
  buf : Array[Byte]
}

///|
pub fn Compressor::new() -> Compressor {
  { buf: [], }
}

///|
const RLE_MAX_COUNT : Int32 = 16

///|
pub fn Compressor::write_byte(self : Compressor, b : Int32) -> Unit {
  let next = (b >> 4) & 0b1111
  let n = self.buf.length()
  if n > 0 {
    let last = self.buf[n - 1].to_int()
    let current = last >> 4
    let count_minus_one = last % RLE_MAX_COUNT
    // Add to run length if same nibble and count has more space.
    if next == current && count_minus_one < RLE_MAX_COUNT - 1 {
      self.buf[n - 1] = (last + 1).to_byte()
      return
    }
  }
  self.buf.push((next << 4).to_byte())
}

///|
pub fn Compressor::into_bytes(self : Compressor) -> Array[Byte] {
  self.buf
}

///|
/// Nibble run-length decoder.
pub struct Decompressor {
  buf : Array[Byte]
  mut off : Int32
  mut repeat : Int32
}

///|
pub fn Decompressor::new(buf : Array[Byte]) -> Decompressor {
  { buf, off: 0, repeat: 0, }
}

///|
/// Returns the next decoded byte, or None when exhausted.
pub fn Decompressor::next(self : Decompressor) -> Int32? {
  if self.off < self.buf.length() {
    let tuple = self.buf[self.off].to_int()
    if tuple % RLE_MAX_COUNT != self.repeat {
      self.repeat += 1
    } else {
      self.off += 1
      self.repeat = 0
    }
    Some(tuple & 0b11110000)
  } else {
    None
  }
}

///|
/// An efficient set of ChunkIds (bitmap over 16x16 chunks).
pub struct ChunkSet {
  data : FixedArray[UInt64]
}

///|
/// Bits per row (64-bit words).
const CHUNK_SET_ROW_BITS : Int32 = 64

///|
pub fn ChunkSet::new() -> ChunkSet {
  {
    data: FixedArray::make(SIZE_CHUNKS * SIZE_CHUNKS / CHUNK_SET_ROW_BITS, 0UL),
  }
}

///|
/// Returns the set of all chunks that are within a radius around the center.
pub fn ChunkSet::new_radius(center : Vec2, radius : Float) -> ChunkSet {
  let min_chunk_id = ChunkId::saturating_from(
    center - Vec2::new(radius, radius),
  )
  let max_chunk_id = ChunkId::saturating_from(
    center + Vec2::new(radius, radius),
  )
  let result = ChunkSet::new()
  for y = min_chunk_id.y; y <= max_chunk_id.y; y = y + 1 {
    for x = min_chunk_id.x; x <= max_chunk_id.x; x = x + 1 {
      let chunk_id : ChunkId = { x, y, }
      if chunk_id.in_radius(center, radius) {
        result.add(chunk_id)
      }
    }
  }
  result
}

///|
/// Returns the set of all chunks that are within a rect around the center.
pub fn ChunkSet::new_rect(center : Vec2, dimensions : Vec2) -> ChunkSet {
  let half = dimensions.mul_float(0.5)
  let min_chunk_id = ChunkId::saturating_from(center - half)
  let max_chunk_id = ChunkId::saturating_from(center + half)
  let result = ChunkSet::new()
  for y = min_chunk_id.y; y <= max_chunk_id.y; y = y + 1 {
    for x = min_chunk_id.x; x <= max_chunk_id.x; x = x + 1 {
      result.add({ x, y, })
    }
  }
  result
}

///|
pub fn ChunkSet::contains(self : ChunkSet, chunk_id : ChunkId) -> Bool {
  self.contains_index(chunk_id.as_index())
}

///|
fn ChunkSet::contains_index(self : ChunkSet, index : Int32) -> Bool {
  let row = self.data[index / CHUNK_SET_ROW_BITS]
  let bit = index % CHUNK_SET_ROW_BITS
  (row >> bit).land(1UL) != 0UL
}

///|
pub fn ChunkSet::is_empty(self : ChunkSet) -> Bool {
  for v in self.data {
    if v != 0UL {
      return false
    }
  }
  true
}

///|
pub fn ChunkSet::add(self : ChunkSet, chunk_id : ChunkId) -> Unit {
  self.add_index(chunk_id.as_index())
}

///|
fn ChunkSet::add_index(self : ChunkSet, index : Int32) -> Unit {
  let idx = index / CHUNK_SET_ROW_BITS
  let bit = index % CHUNK_SET_ROW_BITS
  self.data[idx] = self.data[idx].lor(1UL << bit)
}

///|
/// Iterates all ChunkIds in the set.
pub fn ChunkSet::ids(self : ChunkSet) -> Array[ChunkId] {
  let out : Array[ChunkId] = []
  for i in 0..<(SIZE_CHUNKS * SIZE_CHUNKS) {
    if self.contains_index(i) {
      out.push(ChunkId::from_index(i))
    }
  }
  out
}

///|
/// Returns the intersection of two sets.
pub fn ChunkSet::intersection(self : ChunkSet, other : ChunkSet) -> ChunkSet {
  let result = ChunkSet::new()
  for i in 0..<self.data.length() {
    result.data[i] = self.data[i].land(other.data[i])
  }
  result
}

///|
/// Returns the union of two sets.
pub fn ChunkSet::union(self : ChunkSet, other : ChunkSet) -> ChunkSet {
  let result = ChunkSet::new()
  for i in 0..<self.data.length() {
    result.data[i] = self.data[i].lor(other.data[i])
  }
  result
}

///|
/// Returns the inverse of this set.
pub fn ChunkSet::inverse(self : ChunkSet) -> ChunkSet {
  let result = ChunkSet::new()
  for i in 0..<self.data.length() {
    result.data[i] = self.data[i].lnot()
  }
  result
}
