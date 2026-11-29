// Browser entry point: owns the world, the camera and the render loop.

///|
struct App {
  canvas : @client.Canvas
  renderer : @client.Renderer
  world : @sim.World
  tuple : @sim.PlayerTuple
  mut atlas_uploaded : Bool

  mut last_ms : Double
  mut acc : Double
  mut cam_x : Float
  mut cam_y : Float
  zoom : Float
}

///|
fn player_index(app : App) -> @sim.EntityIndex? {
  match app.tuple.status() {
    Alive(entity_index~, ..) => Some(entity_index)
    _ => None
  }
}

///|
fn build_vertices(app : App) -> (String, Int) {
  let verts = StringBuilder::new()
  let mut quads = 0
  for entry in app.world.entities.iter_all() {
    let (_, e) = entry
    let data = e.data()
    if data.kind is @com.EntityKind::Boat {
      quads = quads + 1
      match @client.find_sprite(e.entity_type.sprite_name()) {
        Some(s) => {
          @client.push_quad(
            verts,
            e.transform.position.x,
            e.transform.position.y,
            data.length / 2.0,
            data.length / 2.0 / s.aspect,
            e.transform.direction.to_radians(),
            s.u0,
            s.v0,
            s.u1,
            s.v1,
          )
        }
        None => ()
      }
    }
  }
  (verts.to_string(), quads * 6)
}

///|
fn frame(app : App, t_ms : Double) -> Unit {
  let dt = (t_ms - app.last_ms) / 1000.0
  app.last_ms = t_ms
  app.acc = app.acc + dt
  while app.acc >= 0.1 {
    app.world.update(@com.Ticks::from_repr(1))
    app.acc = app.acc - 0.1
  }
  if !app.atlas_uploaded {
    let img = @client.image_by_id("atlas")
    if @client.image_ready(img) {
      app.renderer.upload_atlas(img)
      app.atlas_uploaded = true
    }
  }
  match player_index(app) {
    Some(idx) => {
      let boat = app.world.entities.index(idx)
      app.cam_x = boat.transform.position.x
      app.cam_y = boat.transform.position.y
    }
    None => ()
  }
  let css_w = @client.window_width()
  let css_h = @client.window_height()
  if @client.canvas_width(app.canvas) != css_w || @client.canvas_height(app.canvas) != css_h {
    @client.canvas_resize(app.canvas, css_w, css_h)
  }
  let w = @client.canvas_width(app.canvas)
  let h = @client.canvas_height(app.canvas)

  app.renderer.begin_frame(w, h)
  let (verts, count) = build_vertices(app)
  app.renderer.draw(w, h, app.cam_x, app.cam_y, app.zoom, verts, count)
  @client.raf(fn(t) { frame(app, t) })
}

///|
pub fn start() -> Unit {
  let canvas = @client.canvas_by_id("game")
  let renderer = @client.Renderer::new(canvas)
  let world = @sim.World::with_terrain(5000.0, 42UL, @com.Terrain::new())
  let pid = @sim.PlayerId::human(1)
  let tuple = @sim.PlayerTuple::new(@sim.TempPlayer::new(pid, None))
  world.players.insert(pid, tuple)
  let spawn_cmd : @sim.SpawnCommand = {
    player_alias: Some("Player"),
    entity_type: @com.EntityType::G5,
  }
  let spawn_err = world.apply_command(pid, @sim.Command::CmdSpawn(spawn_cmd))
  if spawn_err is Some(msg) {
    println("spawn failed: " + msg)
  }
  let app : App = {
    canvas,
    renderer,
    world,
    tuple,
    atlas_uploaded: false,
    last_ms: @client.now_ms(),
    acc: 0.0,
    cam_x: 0.0,
    cam_y: 0.0,
    zoom: 6.0,
  }
  @client.raf(fn(t) { frame(app, t) })
}

///|
fn main {
  start()
}
