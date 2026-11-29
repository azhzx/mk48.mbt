// Browser entry point: owns the world, camera, input and render loop.

///|
struct App {
  canvas : @client.Canvas
  renderer : @client.Renderer
  world : @sim.World
  tuple : @sim.PlayerTuple
  mut atlas_uploaded : Bool
  mut terrain_uploaded : Bool
  mut last_ms : Double
  mut last_dt : Double
  mut acc : Double
  mut cam_x : Float
  mut cam_y : Float
  mut zoom : Float
  mut selected : String
  chat : Array[String]
  mut dialog : String
  mut last_weapons : Int32
  mut last_score : Int32
  mut last_hp : Int32
  mut trails : Array[Trail]
  mut show_names : Bool
  mut show_fps : Bool
  mut atlas_tex : @client.GlHandle
  mut terrain_tex : @client.GlHandle
}

///|
///|
fn player_index_of(tuple : @sim.PlayerTuple) -> @sim.EntityIndex? {
  match tuple.status() {
    Alive(entity_index~, ..) => Some(entity_index)
    _ => None
  }
}

///|
fn player_index(app : App) -> @sim.EntityIndex? {
  match app.tuple.status() {
    Alive(entity_index~, ..) => Some(entity_index)
    _ => None
  }
}

///|
fn mouse_world(app : App) -> @com.Vec2 {
  for tr in app.trails {
    tr.alpha = tr.alpha - 0.02
  }
  let alive_trails : Array[Trail] = []
  for tr in app.trails {
    if tr.alpha > 0.02 {
      alive_trails.push(tr)
    }
  }
  app.trails = alive_trails
  match player_index(app) {
    Some(idx) => {
      let boat = app.world.entities.index(idx)
      if boat.transform.velocity.abs().to_mps() > 1.0 {
        let v = boat.transform.direction.to_vec()
        app.trails.push({
          x: boat.transform.position.x - v.x * (boat.data().length / 2.0),
          y: boat.transform.position.y - v.y * (boat.data().length / 2.0),
          alpha: 0.5,
          size: boat.data().length / 6.0,
        })
      }
      let mut weapons : Int32 = 0
      for e in app.world.entities.iter_all() {
        if e.1.data().kind is @com.EntityKind::Weapon {
          weapons = weapons + 1
        }
      }
      if weapons > app.last_weapons {
        play_clip("cannon", 0.35)
      }
      app.last_weapons = weapons
      let score = app.world.get_player_view(app.tuple).score()
      if score > app.last_score {
        play_clip("collect", 0.5)
      }
      app.last_score = score
      let hp = boat.ticks.0
      if hp > app.last_hp {
        play_clip("hit", 0.5)
      }
      app.last_hp = hp
      @client.set_html("weapons", armament_html(app, boat))
      @client.set_html("upgrade", upgrade_html(app))
      @client.show("menu", false)
    }
    None => {
      @client.set_html("ships", spawn_html())
      @client.show("menu", true)
    }
  }
  let act = @client.take_click()
  if act.length() > 0 {
    handle_click(app, act)
  }
  if @client.take_enter() {
    let text = @client.value_of("chat-input")
    if text.length() > 0 {
      app.chat.push("Player: " + text)
      @client.set_value("chat-input", "")
    }
  }
  @client.set_html("board", leaderboard_html(app))
  @client.set_html("chat", chat_html(app))
  @client.set_html("labels", labels_html(app))
  @client.set_html("dialog", dialog_html(app))
  @client.show("dialog", app.dialog != "")
  if app.show_fps {
    let fps = if app.last_dt > 0.0 { (1.0 / app.last_dt).to_int() } else { 0 }
    @client.set_text("fps", fps.to_string() + " fps")
  } else {
    @client.set_text("fps", "")
  }
  let w = @client.canvas_width(app.canvas)
  let h = @client.canvas_height(app.canvas)
  let mx : Float = Float::from_int(@client.mouse_x()) - Float::from_int(w) / 2.0
  let my : Float = Float::from_int(@client.mouse_y()) - Float::from_int(h) / 2.0
  @com.Vec2::new(app.cam_x + mx / app.zoom, app.cam_y + my / app.zoom)
}

///|
fn terrain_csv(world : @sim.World, size : Int) -> String {
  let out = StringBuilder::new()
  let half = size / 2
  for y = 0; y < size; y = y + 1 {
    for x = 0; x < size; x = x + 1 {
      let px : Float = Float::from_int(x - half) * (100.0 : Float)
      let py : Float = Float::from_int(y - half) * (100.0 : Float)
      let alt = match world.terrain.sample(@com.Vec2::new(px, py)) {
        Some(a) => a.to_meters().to_int()
        None => -200
      }
      if out.to_string().length() > 0 {
        out.write_string(",")
      }
      out.write_string(alt.to_string())
    }
  }
  out.to_string()
}

///|
fn build_vertices(app : App) -> (String, Int) {
  let verts = StringBuilder::new()
  let mut quads = 0
  // wake trails: fading quads behind moving boats
  for tr in app.trails {
    quads = quads + 1
    @client.push_quad(verts, tr.x, tr.y, tr.size, tr.size * 0.35, 0.0, 0.0, 0.0, 1.0, 1.0, tr.alpha)
  }
  let view = app.world.get_player_view(app.tuple)
  for c in view.contacts() {
    if !c.is_boat() {
      continue
    }
    let data = c.data()
    let sprite_name = match c.entity_type() {
      Some(t) => t.sprite_name()
      None => ""
    }
    match @client.find_sprite(sprite_name) {
      Some(s) => {
        quads = quads + 1
        @client.push_quad(
          verts,
          c.transform().position.x,
          c.transform().position.y,
          data.length / 2.0,
          data.length / 2.0 / s.aspect,
          c.transform().direction.to_radians(),
          s.u0,
          s.v0,
          s.u1,
          s.v1,
          1.0,
        )
      }
      None => ()
    }
  }
  (verts.to_string(), quads * 6)
}

///|
fn control_for(app : App) -> @sim.Control {
  let aim = mouse_world(app)
  let down = @client.mouse_down()
  let fire = @client.key_down("Space") || @client.key_down("KeyE")
  let guidance = if down {
    Some(
      @com.Guidance::Guidance(
        direction_target=@com.Angle::from_vec(aim - @com.Vec2::new(app.cam_x, app.cam_y)),
        velocity_target=@com.Velocity::from_mps(40.0),
      ),
    )
  } else {
    None
  }
  {
    guidance,
    submerge: @client.key_down("ShiftLeft"),
    aim_target: Some(aim),
    active: false,
    fire: if fire { Some(0) } else { None },
    pay: false,
  }
}

///|
fn frame(app : App, t_ms : Double) -> Unit {
  let dt = (t_ms - app.last_ms) / 1000.0
  app.last_ms = t_ms
  app.last_dt = dt
  let wheel = @client.take_wheel()
  if wheel != 0.0 {
    let factor : Float = 1.0 - (Float::from_double(wheel) * (0.001 : Float))
    let next : Float = app.zoom * factor
    app.zoom = if next < (0.05 : Float) { 0.05 } else if next > (8.0 : Float) { 8.0 } else { next }
  }
  app.acc = app.acc + dt
  while app.acc >= 0.1 {
    ignore(app.world.apply_control(app.tuple, control_for(app)))
    app.world.update(@com.Ticks::from_repr(1))
    app.acc = app.acc - 0.1
  }
  if !app.terrain_uploaded {
    let csv = terrain_csv(app.world, 512)
    app.terrain_tex = app.renderer.upload_terrain(csv, 512)
    app.terrain_uploaded = true
  }
  if !app.atlas_uploaded {
    let img = @client.image_by_id("atlas")
    if @client.image_ready(img) {
      app.atlas_tex = app.renderer.upload_atlas(img)
      app.atlas_uploaded = true
    }
  }
  match player_index(app) {
    Some(idx) => {
      let boat = app.world.entities.index(idx)
      app.cam_x = boat.transform.position.x
      app.cam_y = boat.transform.position.y
      @client.set_text(
        "status",
        boat.entity_type.to_name() + "  " + boat.transform.velocity.abs().to_mps().to_string() + " m/s",
      )
      @client.set_text(
        "score",
        "score " + app.world.get_player_view(app.tuple).score().to_string(),
      )
      @client.set_state(
        boat.transform.position.x.to_string() + "," + boat.transform.position.y.to_string() + "," + boat.ticks.0.to_string(),
      )
    }
    None => ()
  }
  let w = @client.canvas_width(app.canvas)
  let h = @client.canvas_height(app.canvas)
  app.renderer.begin_frame(w, h)
  app.renderer.draw_terrain(w, h, app.cam_x, app.cam_y, app.zoom, 12800.0, app.terrain_tex)
  app.renderer.bind_atlas(app.atlas_tex)
  let (verts, count) = build_vertices(app)
  app.renderer.draw(w, h, app.cam_x, app.cam_y, app.zoom, verts, count)
  @client.raf(fn(t) { frame(app, t) })
}

///|
pub fn start() -> Unit {
  if !claim_start() {
    return
  }
  @client.audio_init("data/sprites_audio.ogg")
  @client.install_input()
  @client.install_touch()
  @client.install_chat()
  @client.install_clicks()
  let canvas = @client.canvas_by_id("game")
  let renderer = @client.Renderer::new(canvas)
  let world = @sim.World::new(5000.0, 42UL)
  let pid = @sim.PlayerId::human(1)
  let tuple = @sim.PlayerTuple::new(@sim.TempPlayer::new(pid, None))
  world.players.insert(pid, tuple)

  // Put the hull near a coast so the first frame shows land.
  let mut spawn_x : Float = 0.0
  let mut spawn_y : Float = 0.0
  let mut found = false
  let mut r = 0
  while r < 40 && !found {
    let mut k = -r
    while k <= r && !found {
      let x : Float = Float::from_int(k) * 200.0
      let y : Float = Float::from_int(r) * 200.0
      let candidates : Array[(Float, Float)] = [(x, y), (y, x), (x, -y), (-y, x)]
      for c in candidates {
        if !found {
          match world.terrain.sample(@com.Vec2::new(c.0, c.1)) {
            Some(a) => {
              if a.to_meters() < -4.0 && a.to_meters() > -30.0 {
                spawn_x = c.0
                spawn_y = c.1
                found = true
              }
            }
            None => ()
          }
        }
      }
      k = k + 1
    }
    r = r + 1
  }
  if found {
    match player_index_of(tuple) {
      Some(idx) => {
        let boat = world.entities.index(idx)
        boat.transform.position = @com.Vec2::new(spawn_x, spawn_y)
      }
      None => ()
    }
  }
  let app : App = {
    canvas,
    renderer,
    world,
    tuple,
    atlas_uploaded: false,
    terrain_uploaded: false,
    last_ms: @client.now_ms(),
    last_dt: 0.0,
    acc: 0.0,
    cam_x: 0.0,
    cam_y: 0.0,
    zoom: 1.2,
    selected: "",
    chat: [],
    dialog: "",
    last_weapons: 0,
    last_score: 0,
    last_hp: 0,
    trails: [],
    show_names: true,
    show_fps: true,
    atlas_tex: @client.gl_texture(renderer.gl_handle()),
    terrain_tex: @client.gl_texture(renderer.gl_handle()),
  }
  @client.raf(fn(t) { frame(app, t) })
}

///|
fn main {
  start()
}

///|
extern "js" fn claim_start() -> Bool =
  #| () => {
  #|   if (window.__mk48_started) return false;
  #|   window.__mk48_started = true;
  #|   return true;
  #| }

///|
fn armament_html(app : App, boat : @sim.Entity) -> String {
  let data = boat.data()
  let ext = boat.extension()
  let out = StringBuilder::new()
  let seen : Array[String] = []
  for i = 0; i < data.armaments.length(); i = i + 1 {
    let t = data.armaments[i].entity_type
    let key = t.sprite_name()
    if !seen.contains(key) {
      seen.push(key)
      let mut total = 0
      let mut ready = 0
      for j = 0; j < data.armaments.length(); j = j + 1 {
        if data.armaments[j].entity_type == t {
          total = total + 1
          if ext.reloads[j] == @com.ticks_zero {
            ready = ready + 1
          }
        }
      }
      out.write_string("<button class=\"arm\" data-act=\"weapon:" + key + "\">")
      out.write_string(t.to_name() + " " + ready.to_string() + "/" + total.to_string())
      out.write_string("</button>")
    }
  }
  out.to_string()
}

///|
fn upgrade_html(app : App) -> String {
  let out = StringBuilder::new()
  let level = 1
  let cur = match player_index(app) {
    Some(idx) => app.world.entities.index(idx).entity_type.data().level
    None => level
  }
  for t in @com.EntityType::all() {
    let d = t.data()
    if d.kind is @com.EntityKind::Boat && d.level > cur && @com.level_to_score(d.level) <= app.world.get_player_view(app.tuple).score() {
      out.write_string("<button class=\"up\" data-act=\"upgrade:" + t.sprite_name() + "\">" + t.to_name() + " Lv" + d.level.to_string() + "</button>")
    }
  }
  out.to_string()
}

///|
fn spawn_html() -> String {
  let out = StringBuilder::new()
  for t in @com.EntityType::all() {
    let d = t.data()
    if d.kind is @com.EntityKind::Boat && d.level == 1 {
      out.write_string("<button class=\"ship\" data-act=\"spawn:" + t.sprite_name() + "\">" + t.to_name() + "</button>")
    }
  }
  out.to_string()
}

///|
fn find_type(sprite : String) -> @com.EntityType? {
  for t in @com.EntityType::all() {
    if t.sprite_name() == sprite {
      return Some(t)
    }
  }
  None
}

///|
fn handle_click(app : App, act : String) -> Unit {
  let colon = act.find(":")
  if colon is None {
    return
  }
  let i = colon.unwrap()
  let kind = act.substring(start=0, end=i)
  let arg = act.substring(start=i + 1, end=act.length())
  if kind == "spawn" {
    match find_type(arg) {
      Some(t) => {
        let cmd : @sim.SpawnCommand = { player_alias: Some("Player"), entity_type: t }
        ignore(app.world.apply_command(app.tuple.player.player_id, @sim.Command::CmdSpawn(cmd)))
      }
      None => ()
    }
  } else if kind == "upgrade" {
    match find_type(arg) {
      Some(t) => {
        let cmd : @sim.UpgradeCommand = { entity_type: t }
        ignore(app.world.apply_command(app.tuple.player.player_id, @sim.Command::CmdUpgrade(cmd)))
      }
      None => ()
    }
  } else if kind == "weapon" {
    app.selected = arg
  } else if kind == "dialog" {
    app.dialog = if app.dialog == arg { "" } else { arg }
  } else if kind == "setting" {
    if arg == "names" {
      app.show_names = !app.show_names
      @client.storage_set("names", if app.show_names { "1" } else { "0" })
    } else if arg == "fps" {
      app.show_fps = !app.show_fps
      @client.storage_set("fps", if app.show_fps { "1" } else { "0" })
    }
  }
}

///|
fn leaderboard_html(app : App) -> String {
  let entries = app.world.players.all()
  let scored : Array[(@sim.PlayerId, @sim.PlayerTuple)] = []
  for e in entries {
    scored.push(e)
  }
  let out = StringBuilder::new()
  out.write_string("<b>Leaderboard</b><br>")
  let rows : Array[(Int32, String)] = []
  for e in scored {
    rows.push((e.1.score(), e.1.alias()))
  }
  let sorted = rows
  for i = 0; i < sorted.length(); i = i + 1 {
    for j = i + 1; j < sorted.length(); j = j + 1 {
      if sorted[j].0 > sorted[i].0 {
        let tmp = sorted[i]
        sorted[i] = sorted[j]
        sorted[j] = tmp
      }
    }
  }
  let n = if sorted.length() < 8 { sorted.length() } else { 8 }
  for i = 0; i < n; i = i + 1 {
    out.write_string(
      (i + 1).to_string() + ". " + sorted[i].1 + "  " + sorted[i].0.to_string() + "<br>",
    )
  }
  out.to_string()
}

///|
fn labels_html(app : App) -> String {
  if !app.show_names {
    return ""
  }
  let out = StringBuilder::new()
  let w = @client.canvas_width(app.canvas)
  let h = @client.canvas_height(app.canvas)
  let view = app.world.get_player_view(app.tuple)
  for c in view.contacts() {
    if !c.is_boat() {
      continue
    }
    let p = c.transform().position
    let sx = (p.x - app.cam_x) * app.zoom + Float::from_int(w) / 2.0
    let sy = (p.y - app.cam_y) * app.zoom + Float::from_int(h) / 2.0
    let name = match c.player_id() {
      Some(id) => "bot"
      None => "?"
    }
    out.write_string(
      "<div style=\"position:absolute;left:" + sx.to_int().to_string() + "px;top:" +
      (sy.to_int() - 18).to_string() + "px;transform:translate(-50%,0)\">" + name + "</div>",
    )
  }
  out.to_string()
}

///|
fn chat_html(app : App) -> String {
  let out = StringBuilder::new()
  out.write_string("<b>Radio</b><br>")
  let n = if app.chat.length() < 6 { app.chat.length() } else { 6 }
  let start = app.chat.length() - n
  for i = start; i < app.chat.length(); i = i + 1 {
    out.write_string(app.chat[i] + "<br>")
  }
  out.to_string()
}

///|
fn dialog_html(app : App) -> String {
  if app.dialog == "" {
    return ""
  }
  if app.dialog == "help" {
    return "<h2>Help</h2><p>Hold the mouse to steer, release to stop.</p>" +
      "<p>Space or E fires the selected armament. Shift dives (submarines).</p>" +
      "<p>Click a weapon button to select it; click a hull to upgrade.</p>"
  }
  if app.dialog == "about" {
    return "<h2>mk48.mbt</h2><p>MoonBit port of mk48.io (AGPL-3.0-or-later).</p>" +
      "<p>Simulation and client run from MoonBit compiled to JavaScript.</p>"
  }
  let out = StringBuilder::new()
  out.write_string("<h2>Ships</h2>")
  for t in @com.EntityType::all() {
    let d = t.data()
    if d.kind is @com.EntityKind::Boat {
      out.write_string(
        "<p>" + t.to_name() + " — Lv " + d.level.to_string() +
        " (" + d.length.to_int().to_string() + "m)</p>",
      )
    }
  }
  out.to_string()
}

///|
fn play_clip(name : String, volume : Double) -> Unit {
  match @client.find_clip(name) {
    Some(c) => @client.audio_play(c.start, c.duration, volume)
    None => ()
  }
}

///|
struct Trail {
  x : Float
  y : Float
  mut alpha : Float
  size : Float
}
