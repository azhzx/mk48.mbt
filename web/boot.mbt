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
  mut acc : Double
  mut cam_x : Float
  mut cam_y : Float
  zoom : Float
  mut atlas_tex : @client.GlHandle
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
  app.acc = app.acc + dt
  while app.acc >= 0.1 {
    ignore(app.world.apply_control(app.tuple, control_for(app)))
    app.world.update(@com.Ticks::from_repr(1))
    app.acc = app.acc - 0.1
  }
  if !app.terrain_uploaded {
    let csv = terrain_csv(app.world, 256)
    app.renderer.upload_terrain(csv, 256)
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
    }
    None => ()
  }
  let w = @client.canvas_width(app.canvas)
  let h = @client.canvas_height(app.canvas)
  app.renderer.begin_frame(w, h)
  app.renderer.draw_terrain(w, h, app.cam_x, app.cam_y, app.zoom, 12800.0)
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
  @client.install_input()
  let canvas = @client.canvas_by_id("game")
  let renderer = @client.Renderer::new(canvas)
  let world = @sim.World::new(5000.0, 42UL)
  let pid = @sim.PlayerId::human(1)
  let tuple = @sim.PlayerTuple::new(@sim.TempPlayer::new(pid, None))
  world.players.insert(pid, tuple)
  let spawn_cmd : @sim.SpawnCommand = {
    player_alias: Some("Player"),
    entity_type: @com.EntityType::G5,
  }
  if world.apply_command(pid, @sim.Command::CmdSpawn(spawn_cmd)) is Some(msg) {
    println("spawn failed: " + msg)
  }
  // Put the hull near a coast so the first frame shows land.
  let mut spawn_x : Float = 0.0
  let mut spawn_y : Float = 0.0
  let mut found = false
  for i = 0; i < 400 && !found; i = i + 1 {
    let x : Float = Float::from_int(i % 20 - 10) * 250.0
    let y : Float = Float::from_int(i / 20 - 10) * 250.0
    match world.terrain.sample(@com.Vec2::new(x, y)) {
      Some(a) => {
        if a.to_meters() < -6.0 && a.to_meters() > -40.0 {
          spawn_x = x
          spawn_y = y
          found = true
        }
      }
      None => ()
    }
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
    acc: 0.0,
    cam_x: 0.0,
    cam_y: 0.0,
    zoom: 0.6,
    atlas_tex: @client.gl_texture(renderer.gl_handle()),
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
