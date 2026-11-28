// Animation system (simplified for MVP)
// Port of mk48 client/src/animation.rs

///| Animation state
pub struct Animation {
  mut elapsed : Float
  duration : Float
  is_looping : Bool
}

///| Create new animation
pub fn Animation::new(duration : Float, is_looping : Bool) -> Animation {
  { elapsed: 0.0, duration, is_looping }
}

///| Update animation
pub fn Animation::update(self : Animation, dt : Float) -> Unit {
  self.elapsed = self.elapsed + dt
  
  if self.is_looping && self.elapsed >= self.duration {
    self.elapsed = self.elapsed - self.duration
  }
}

///| Get animation progress (0.0 to 1.0)
pub fn Animation::progress(self : Animation) -> Float {
  if self.duration > 0.0 {
    (self.elapsed / self.duration).min(1.0)
  } else {
    1.0
  }
}

///| Check if animation is finished
pub fn Animation::is_finished(self : Animation) -> Bool {
  !self.is_looping && self.elapsed >= self.duration
}
