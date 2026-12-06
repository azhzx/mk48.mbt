// Port of mk48 server/src/noise.rs: the terrain height generator.

///|
/// Coordinate seed added to noise x (matches upstream static SEED = 42700.0).
pub let noise_seed : Double = 42700.0

///|
const ARCTIC_BLEND : Double = 1.0 / 20.0

///|
const TROPICS_BLEND : Double = 1.0 / 10.0

///|
const NOISE_SCALE : Double = 25.0 * 0.0012

///|
let super_simplex : SuperSimplex = SuperSimplex::new()

///|
/// Returns noise (one of 256 possible altitudes) for a given terrain coordinate.
pub fn noise_generator(x : Int32, y : Int32) -> Int32 {
  // Distance from border of arctic (positive = arctic, negative = ocean).
  let arctic_distance = y - @com.terrain_arctic

  // Distance from border of tropics (positive = tropics, negative = ocean).
  let tropics_distance = @com.terrain_tropics - y

  // Don't generate land near ocean/arctic border due to "subduction".
  let mut scale = (arctic_distance.to_double().abs() * ARCTIC_BLEND).min(1.0)

  // Don't generate default land in tropics (tropics has different function).
  scale = scale.min(
    (-tropics_distance.to_double() * TROPICS_BLEND).clamp(min=0.0, max=1.0),
  )

  let s : Double = NOISE_SCALE
  let noise_x = x.to_double() * s + noise_seed
  let noise_y = y.to_double() * s

  // Height in range 0.0..1.0.
  let mut height : Double = 0.0

  // Don't waste time generating unused noise.
  if scale > 0.0001 {
    height = fractal_noise(super_simplex, noise_x, noise_y, 4) * scale
  }

  if arctic_distance > 0 {
    let ice_sheet = (arctic_distance.to_double() * (1.0 / 40.0)).min(1.0)
    let v = fractal_noise(
        super_simplex,
        noise_x * 0.35 + 1000.0,
        noise_y * 0.35,
        4,
      ) *
      scale
    let m = (v + 0.04).max(height + 0.25) - (1.0 - ice_sheet)
    // Ice sheets.
    if m > 0.5 {
      height = height.max(10.0 / 16.0)
    } else if m > 0.3 {
      height = height.max(9.0 / 16.0)
    }
  }

  if tropics_distance > 0 {
    height = 0.09
    let f : Double = 2.3
    let n = fractal_noise(super_simplex, noise_x * f - 1000.0, noise_y * f, 4)
    height += (n * n + 0.1) * 0.4
    let f2 : Double = 0.47
    let m = fractal_noise(super_simplex, noise_x * f2 - 2000.0, noise_y * f2, 3)
    let m2 : Double = @com.map_ranges(
      Float::from_double(m),
      -1.0,
      1.0,
      0.35,
      0.47,
      false,
    ).to_double()
    height += m2 * 0.5
    height = height.max(m2)
    let f3 : Double = 1.42
    let o = fractal_noise(super_simplex, noise_x * f3 - 3000.0, noise_y * f3, 3)
    let o_capped : Double = o.max(0.0)
    height += @com.map_ranges(
      Float::from_double(o_capped * o_capped),
      0.5,
      0.8,
      0.0,
      -0.3,
      true,
    ).to_double()
    // Smooth border.
    let scale2 = (tropics_distance.to_double().abs() * TROPICS_BLEND).min(1.0)
    height *= scale2
  }

  // Convert height to u8 (later converted to u4 by terrain).
  // Rust's `f32 as u8` cast saturates: negative heights become 0, values above
  // 255 become 255 and NaN becomes 0. Masking with `& 0xff` instead would wrap
  // negative ocean heights into land.
  let scaled = height * 255.0
  if scaled <= 0.0 {
    0
  } else if scaled >= 255.0 {
    255
  } else {
    scaled.to_int()
  }
}

///|
/// Returns multi-level noise for a given fractional coordinate.
fn fractal_noise(
  noise : SuperSimplex,
  x : Double,
  y : Double,
  octaves : Int32,
) -> Double {
  let mut sum : Double = 0.0
  for i = 0; i < octaves; i = i + 1 {
    let freq = (1 << i).to_double()
    sum += noise.get2(x * freq, y * freq) * (1.0 / freq)
  }
  sum
}
