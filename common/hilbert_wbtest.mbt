///|
test "hilbert h2xy known values" {
  // h2xy(0) = (0,0)
  assert_eq(hilbert_h2xy(0U), (0, 0))
  assert_eq(hilbert_h2xy(1U), (1, 0))
  assert_eq(hilbert_h2xy(2U), (1, 1))
  assert_eq(hilbert_h2xy(3U), (0, 1))
  assert_eq(hilbert_h2xy(4U), (0, 2))
  assert_eq(hilbert_h2xy(5U), (0, 3))
  assert_eq(hilbert_h2xy(6U), (1, 3))
  assert_eq(hilbert_h2xy(7U), (1, 2))
  // Verified 4x4 quadrant order (matches the standard Hilbert curve).
  let buf = StringBuilder()
  for h = 0; h < 16; h = h + 1 {
    let (px, py) = hilbert_h2xy(h.reinterpret_as_uint())
    buf.write_string("h\{h}:(\{px},\{py}) ")
  }
  inspect(
    buf.to_string(),
    content=(
      #|h0:(0,0) h1:(1,0) h2:(1,1) h3:(0,1) h4:(0,2) h5:(0,3) h6:(1,3) h7:(1,2) h8:(2,2) h9:(2,3) h10:(3,3) h11:(3,2) h12:(3,1) h13:(2,1) h14:(2,0) h15:(3,0) 
    ),
  )
}

///|
test "hilbert h2xy covers 64x64 uniquely" {
  // 12 useful bits cover the 64x64 chunk grid uniquely.
  let seen : Map[Int32, Unit] = Map([])
  for h = 0; h < 4096; h = h + 1 {
    let (x, y) = hilbert_h2xy(h.reinterpret_as_uint())
    guard x >= 0 && x < 64 && y >= 0 && y < 64 else {
      fail("h2xy(\{h}) out of range: (\{x}, \{y})")
    }
    assert_true(!seen.contains(x * 64 + y))
    seen[x * 64 + y] = ()
  }
}

///|
test "hilbert h2xy matches fast_hilbert for u16 keys" {
  // Golden values from fast_hilbert 1.0.1-alpha (d86a4d5) h2xy::<u16>.
  assert_eq(hilbert_h2xy(0U), (0, 0))
  assert_eq(hilbert_h2xy(1U), (1, 0))
  assert_eq(hilbert_h2xy(15U), (3, 0))
  assert_eq(hilbert_h2xy(21U), (7, 0))
  assert_eq(hilbert_h2xy(100U), (4, 14))
  assert_eq(hilbert_h2xy(1000U), (6, 30))
  assert_eq(hilbert_h2xy(4095U), (63, 0))
}

///|
test "hilbert h2xy checksum matches fast_hilbert" {
  let mut sum : Int32 = 0
  for h in 0..<4096 {
    let (x, y) = hilbert_h2xy(h.reinterpret_as_uint())
    sum += x * 4096 + y
  }
  assert_eq(sum, 528611328)
}
