///|
pub struct ShellTrailEntry {
  id : @sim.EntityId
  trail : Trail
}

///|
pub struct ShellTrailStore {
  mut entries : Array[ShellTrailEntry]
  mut unowned : Array[Trail]
  mut render_time : Float
}

///|
pub fn ShellTrailStore::new() -> ShellTrailStore {
  { entries: [], unowned: [], render_time: 0.0, }
}

///|
pub fn ShellTrailStore::trails(self : ShellTrailStore) -> Array[Trail] {
  let out : Array[Trail] = []
  for entry in self.entries {
    out.push(entry.trail)
  }
  for trail in self.unowned {
    out.push(trail)
  }
  out
}

///|
pub fn ShellTrailStore::count(self : ShellTrailStore) -> Int32 {
  self.entries.length()
}

///|
pub fn ShellTrailStore::unowned_count(self : ShellTrailStore) -> Int32 {
  self.unowned.length()
}

///|
pub fn ShellTrailStore::get(
  self : ShellTrailStore,
  id : @sim.EntityId,
) -> Trail? {
  for entry in self.entries {
    if entry.id == id {
      return Some(entry.trail)
    }
  }
  None
}

///|
pub fn ShellTrailStore::update(
  self : ShellTrailStore,
  id : @sim.EntityId,
  start : @com.Vec2,
  end : @com.Vec2,
  start_time : Float,
  time : Float,
  width : Float,
) -> Unit {
  for entry in self.entries {
    if entry.id == id {
      entry.trail.update(end, time)
      return
    }
  }
  let trail = Trail::new(start, width, SHELL_TRAIL_LIFESPAN, start_time)
  trail.update(end, time)
  self.entries.push({ id, trail, })
}

///|
pub fn ShellTrailStore::begin_render(
  self : ShellTrailStore,
  time : Float,
) -> Unit {
  self.render_time = time
}

///|
pub fn ShellTrailStore::finish_render(
  self : ShellTrailStore,
  time : Float,
) -> Unit {
  ignore(self.render_time)
  let survivors : Array[ShellTrailEntry] = []
  for entry in self.entries {
    if entry.trail.updated != time {
      self.unowned.push(entry.trail)
    } else {
      survivors.push(entry)
    }
  }
  self.entries = survivors
  let live : Array[Trail] = []
  for trail in self.unowned {
    if !trail.expired(time) {
      live.push(trail)
    }
  }
  self.unowned = live
}

///|
pub fn ShellTrailStore::expire(self : ShellTrailStore, time : Float) -> Unit {
  self.begin_render(time)
  self.finish_render(time)
}
