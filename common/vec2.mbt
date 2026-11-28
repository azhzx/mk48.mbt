///|
/// /// 2D vector with 32-bit float components (equivalent of glam::Vec2 0.22). /// Note: MoonBit's `Mul`/`Div` traits are homogeneous, so scalar /// multiplication/division uses the `mul_float`/`div_float` methods /// where Rust code would write `vec * scalar`.
#derive(Eq, Debug)
pub(all) struct Vec2 {
  x : Float
  y : Float
}

///|
/// /// Creates a new vector.
pub fn Vec2::new(x : Float, y : Float) -> Vec2 {
  { x, y, }
}

///|
/// /// The zero vector.
pub fn Vec2::zero() -> Vec2 {
  { x: 0.0, y: 0.0, }
}

///|
/// /// The vector (1, 0).
pub fn Vec2::x_axis() -> Vec2 {
  { x: 1.0, y: 0.0, }
}

///|
/// /// The vector (0, 1).
pub fn Vec2::y_axis() -> Vec2 {
  { x: 0.0, y: 1.0, }
}

///|
pub impl Add for Vec2 with fn add(self, other) {
  { x: self.x + other.x, y: self.y + other.y, }
}

///|
pub impl Sub for Vec2 with fn sub(self, other) {
  { x: self.x - other.x, y: self.y - other.y, }
}

///|
pub impl Neg for Vec2 with fn neg(self) {
  { x: -self.x, y: -self.y, }
}

///|
/// /// Component-wise multiplication (matches glam's `Vec2 * Vec2` operator).
pub impl Mul for Vec2 with fn mul(self, other) {
  { x: self.x * other.x, y: self.y * other.y, }
}

///|
/// /// Component-wise division (matches glam's `Vec2 / Vec2` operator).
pub impl Div for Vec2 with fn div(self, other) {
  { x: self.x / other.x, y: self.y / other.y, }
}

///|
/// /// Multiplies both components by a scalar (glam's `Vec2 * f32`).
pub fn Vec2::mul_float(self : Vec2, scalar : Float) -> Vec2 {
  { x: self.x * scalar, y: self.y * scalar, }
}

///|
/// /// Divides both components by a scalar (glam's `Vec2 / f32`).
pub fn Vec2::div_float(self : Vec2, scalar : Float) -> Vec2 {
  { x: self.x / scalar, y: self.y / scalar, }
}

///|
/// /// Component-wise minimum.
pub fn Vec2::min(self : Vec2, other : Vec2) -> Vec2 {
  { x: self.x.min(other.x), y: self.y.min(other.y), }
}

///|
/// /// Component-wise maximum.
pub fn Vec2::max(self : Vec2, other : Vec2) -> Vec2 {
  { x: self.x.max(other.x), y: self.y.max(other.y), }
}

///|
/// /// Dot product.
pub fn Vec2::dot(self : Vec2, other : Vec2) -> Float {
  self.x * other.x + self.y * other.y
}

///|
/// /// Perpendicular dot product (2D cross product).
pub fn Vec2::perp_dot(self : Vec2, other : Vec2) -> Float {
  self.x * other.y - self.y * other.x
}

///|
/// /// Computes the Euclidean length.
pub fn Vec2::length(self : Vec2) -> Float {
  (self.x * self.x + self.y * self.y).sqrt()
}

///|
/// /// Computes the squared Euclidean length.
pub fn Vec2::length_squared(self : Vec2) -> Float {
  self.x * self.x + self.y * self.y
}

///|
/// /// Computes the Euclidean distance between two vectors.
pub fn Vec2::distance(self : Vec2, other : Vec2) -> Float {
  (self - other).length()
}

///|
/// /// Computes the squared Euclidean distance between two vectors.
pub fn Vec2::distance_squared(self : Vec2, other : Vec2) -> Float {
  (self - other).length_squared()
}

///|
/// /// Returns self with a length of one. A zero vector yields a NaN vector /// (matching glam's `normalize`).
pub fn Vec2::normalize(self : Vec2) -> Vec2 {
  let len_rcp = (1.0 : Float) / self.length()
  { x: self.x * len_rcp, y: self.y * len_rcp, }
}

///|
/// /// Returns self with a length of one, or the zero vector if self has zero length.
pub fn Vec2::normalize_or_zero(self : Vec2) -> Vec2 {
  let len = self.length()
  if len > 0.0 {
    let len_rcp : Float = 1.0 / len
    { x: self.x * len_rcp, y: self.y * len_rcp, }
  } else {
    Vec2::zero()
  }
}

///|
/// /// Returns the vector rejection of `self` from `rhs` /// (the component of self perpendicular to rhs).
pub fn Vec2::reject_from(self : Vec2, rhs : Vec2) -> Vec2 {
  self - self.project_onto(rhs)
}

///|
/// /// Returns the projection of `self` onto `rhs`. /// Preserves glam's evaluation order: `rhs * self.dot(rhs) * (1.0 : Float) / rhs.dot(rhs)`.
pub fn Vec2::project_onto(self : Vec2, rhs : Vec2) -> Vec2 {
  let dot = self.dot(rhs)
  let other_len_sq_rcp = (1.0 : Float) / rhs.dot(rhs)
  { x: rhs.x * dot * other_len_sq_rcp, y: rhs.y * dot * other_len_sq_rcp, }
}

///|
/// /// Returns self with a maximum length of `max`.
pub fn Vec2::clamp_length_max(self : Vec2, max : Float) -> Vec2 {
  let len = self.length()
  if len > max {
    self.mul_float(max / len)
  } else {
    self
  }
}

///|
/// /// Returns the perpendicular vector rotated 90 degrees counterclockwise (-y, x).
pub fn Vec2::perp(self : Vec2) -> Vec2 {
  { x: -self.y, y: self.x, }
}

///|
/// /// Linearly interpolates between self and other by t.
pub fn Vec2::lerp(self : Vec2, other : Vec2, t : Float) -> Vec2 {
  { x: self.x.lerp(target=other.x, t~), y: self.y.lerp(target=other.y, t~), }
}

///|
/// /// Component-wise absolute value.
pub fn Vec2::abs(self : Vec2) -> Vec2 {
  { x: self.x.abs(), y: self.y.abs(), }
}

///|
/// /// Returns true if all components are finite.
pub fn Vec2::is_finite(self : Vec2) -> Bool {
  self.x.is_finite() && self.y.is_finite()
}

///|
/// Returns the angle of this vector, treating it as a direction from the origin.
pub fn Vec2::to_angle(self : Vec2) -> Angle {
  Angle::from_atan2(self.y, self.x)
}
