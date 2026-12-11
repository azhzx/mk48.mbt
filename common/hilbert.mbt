// Port of fast-hilbert's h2xy for u16 keys (used for chunk serialization
// ordering on a Hilbert curve, which improves run-length compression).

///|
/// Mapping from Hilbert states to 2D coordinates: SHHH => SXXXYYY.
let hilbert_lut_3_rev : FixedArray[UInt32] = FixedArray::from_array([
  64, 1, 9, 136, 16, 88, 89, 209, 18, 90, 91, 211, 139, 202, 194, 67, 4, 76, 77,
  197, 70, 7, 15, 142, 86, 23, 31, 158, 221, 149, 148, 28, 36, 108, 109, 229, 102,
  39, 47, 174, 118, 55, 63, 190, 253, 181, 180, 60, 187, 250, 242, 115, 235, 163,
  162, 42, 233, 161, 160, 40, 112, 49, 57, 184, 0, 72, 73, 193, 66, 3, 11, 138, 82,
  19, 27, 154, 217, 145, 144, 24, 96, 33, 41, 168, 48, 120, 121, 241, 50, 122, 123,
  243, 171, 234, 226, 99, 100, 37, 45, 172, 52, 124, 125, 245, 54, 126, 127, 247,
  175, 238, 230, 103, 223, 151, 150, 30, 157, 220, 212, 85, 141, 204, 196, 69, 6,
  78, 79, 199, 255, 183, 182, 62, 189, 252, 244, 117, 173, 236, 228, 101, 38, 110,
  111, 231, 159, 222, 214, 87, 207, 135, 134, 14, 205, 133, 132, 12, 84, 21, 29,
  156, 155, 218, 210, 83, 203, 131, 130, 10, 201, 129, 128, 8, 80, 17, 25, 152, 32,
  104, 105, 225, 98, 35, 43, 170, 114, 51, 59, 186, 249, 177, 176, 56, 191, 254,
  246, 119, 239, 167, 166, 46, 237, 165, 164, 44, 116, 53, 61, 188, 251, 179, 178,
  58, 185, 248, 240, 113, 169, 232, 224, 97, 34, 106, 107, 227, 219, 147, 146, 26,
  153, 216, 208, 81, 137, 200, 192, 65, 2, 74, 75, 195, 68, 5, 13, 140, 20, 92, 93,
  213, 22, 94, 95, 215, 143, 206, 198, 71,
])

///|
/// Maps a Hilbert index (0..65535) to (x, y) coordinates.
/// Faithful port of fast_hilbert::h2xy::<u16>.
pub fn hilbert_h2xy(h : UInt32) -> (Int32, Int32) {
  // 16-bit coordinates.
  let coor_bits = 16
  let useless_bits = (h.clz() >> 1) & 0xfffffffe
  let useful_bits = coor_bits - useless_bits.to_int()
  let order = useful_bits
  let seven : UInt32 = 7U
  let sixty_three : UInt32 = 63U
  let mut x_result : UInt32 = 0U
  let mut y_result : UInt32 = 0U
  let mut state : UInt32 = 0U
  let mut shift_factor = order - 3
  for ;; {
    if shift_factor > 0 {
      let h_in = ((h >> (shift_factor << 1)) & sixty_three).reinterpret_as_int()
      let r = hilbert_lut_3_rev[state.reinterpret_as_int() | h_in]
      // fast_hilbert: state = r & 0b11000000 (the LUT value is u8).
      state = r & 0xC0U
      let xxx = ((r >> 3) & seven).reinterpret_as_int()
      let yyy = (r & seven).reinterpret_as_int()
      x_result = x_result | (xxx.reinterpret_as_uint() << shift_factor)
      y_result = y_result | (yyy.reinterpret_as_uint() << shift_factor)
      shift_factor -= 3
    } else {
      shift_factor = -shift_factor
      let h_in = ((h << (shift_factor << 1)) & sixty_three).reinterpret_as_int()
      let r = hilbert_lut_3_rev[state.reinterpret_as_int() | h_in]
      let xxx = ((r >> 3) & seven).reinterpret_as_int()
      let yyy = (r & seven).reinterpret_as_int()
      x_result = (xxx.reinterpret_as_uint() >> shift_factor) | x_result
      y_result = (yyy.reinterpret_as_uint() >> shift_factor) | y_result
      return (x_result.reinterpret_as_int(), y_result.reinterpret_as_int())
    }
  }
}
