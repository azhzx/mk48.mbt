// Browser entry point: owns the world, camera, input and render loop.

///|
struct SeenContact {
  id : @sim.EntityId
  kind : @com.EntityKind
  position : @com.Vec2
  altitude : Float
  scale : Float
  animation_name : String?
}

///|
struct App {
  canvas : @client.Canvas
  renderer : @client.Renderer
  sprites : @client.SpriteRenderer
  trail_renderer : @client.TrailRenderer
  camera : @client.GameCamera
  sea_particles : @client.ParticleSystem
  air_particles : @client.ParticleSystem
  muzzle : @client.MuzzleTracker
  mut muzzle_total : Int32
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
  fire_limiter : @client.FireLimiter
  mut reverse : Bool
  mut first_control : Bool
  mut player_was_alive : Bool
  mut first_zoom : Bool
  mut player_hint : @com.Vec2?
  mut last_mouse_down : Bool
  mut left_click : Bool
  mut active : Bool
  mut submerge : Bool
  mut selected_entity : @com.EntityType?
  chat : Array[String]
  mut dialog : String
  mut seen_contacts : Array[SeenContact]
  mut animations : Array[@client.SpriteAnimation]
  mut animations_enabled : Bool
  mut circle_hud : Bool
  mut ocean_playing : Bool
  mut music_enabled : Bool
  mut music_track : String?
  mut music_end_ms : Double
  mut next_aircraft_ms : Double
  mut next_jet_ms : Double
  mut hint_entity_type : String?
  mut hint_text : String
  mut hint_started : Float
  mut tutorial_hint_done : Bool
  mut splash : Bool
  mut alias : String
  mut nickname_open : Bool
  mut debug_killed : Bool
  mut debug_points_given : Bool
  mut debug_pickup_given : Bool
  mut debug_torp_given : Bool
  mut debug_deadpoints_given : Bool
  mut spawn_level : Int32
  ship_unlock_attempts : Map[@com.EntityType, Int32]
  mut upgrade_level : Int32
  mut last_score : Int32
  mut last_hp : Int32
  mut trails : Array[Trail]
  shell_trails : @client.ShellTrailStore
  bots : Array[(Int32, @sim.PlayerId, @sim.Bot)]
  touch_gesture : @client.TouchGestureState
  touch_control_hold : @client.TouchControlHoldState
  mut show_names : Bool
  mut show_fps : Bool
  mut atlas_tex : @client.GlHandle
  mut terrain_tex : @client.GlHandle
  mut background : @client.BackgroundRenderer
  shadow_map : @client.ShadowMap
  shadow_bytes : Bytes
  shadow_mask_size : Int32
  mut dynamic_waves : Bool
  mut shadows_enabled : Bool
  mut height_uploaded : Bool
  mut detail_uploaded : Bool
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
fn request_music(app : App, name : String, now_ms : Double) -> Unit {
  if !app.music_enabled {
    return
  }
  if !@client.music_can_play(app.music_track, app.music_end_ms, now_ms, name) {
    return
  }
  if app.music_track is Some(old) {
    @client.audio_music_stop(old)
  }
  match @client.find_clip(name) {
    Some(clip) => {
      @client.audio_music_play(name, clip.start, clip.duration, 1.0)
      app.music_track = Some(name)
      app.music_end_ms = now_ms + clip.duration * 1000.0
    }
    None => ()
  }
}

///|
fn show_game_hud(visible : Bool) -> Unit {
  for id in ["fps", "board", "weapons", "upgrade", "status"] {
    @client.show(id, visible)
  }
  @client.show("chat-input", visible)
}

///|
/// World units per NDC unit (half the visible width), for mouse aiming.
fn aim_world_scale(app : App) -> Float {
  let backing = Float::from_int(@client.canvas_width(app.canvas))
  if app.zoom <= 0.0 {
    0.0
  } else {
    backing / (2.0 * app.zoom)
  }
}

///|
fn css_aim_zoom(app : App) -> Float {
  let backing_width = Float::from_int(@client.canvas_width(app.canvas).max(1))
  let css_width = Float::from_double(@client.canvas_rect_width(app.canvas))
  @client.css_render_zoom(app.zoom, backing_width, css_width)
}

///|
fn sync_canvas_backing(app : App) -> Unit {
  let width = @client.viewport_backing_width().max(1)
  let height = @client.viewport_backing_height().max(1)
  if @client.canvas_width(app.canvas) != width ||
    @client.canvas_height(app.canvas) != height {
    @client.canvas_resize(app.canvas, width, height)
  }
}

///|
fn mouse_world(app : App, render_time : Float) -> @com.Vec2 {
  let alive_animations : Array[@client.SpriteAnimation] = []
  for animation in app.animations {
    if @client.animation_frame_index(animation, render_time) is Some(_) {
      alive_animations.push(animation)
    }
  }
  app.animations = alive_animations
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
      let view = app.world.get_player_view(app.tuple)
      let current_contacts : Array[SeenContact] = []
      for c in view.contacts() {
        if c.entity_type() is None {
          continue
        }
        let id = c.id()
        let position = c.transform().position
        current_contacts.push({
          id,
          kind: c.data().kind,
          position: @com.Vec2::new(position.x, position.y),
          altitude: c.altitude().to_norm(),
          scale: @client.contact_animation_scale(c.data().damage),
          animation_name: @client.contact_animation_name(
            c.data().kind,
            c.data().sub_kind,
          ),
        })
        let mut was_seen = false
        for old in app.seen_contacts {
          if old.id == id {
            was_seen = true
          }
        }
        if !was_seen {
          let friendly = c.player_id() == Some(app.tuple.player.player_id)
          let distance = c.transform().position.distance(
            boat.transform.position,
          )
          let inbound = @client.inbound_toward_player(
            c.transform().direction,
            c.transform().position,
            boat.transform.position,
          )
          match
            @client.contact_alarm(
              c.data().kind,
              c.data().sub_kind,
              friendly,
              inbound,
              distance,
            ) {
            Some((clip, volume)) =>
              play_clip_at(app, clip, volume, c.transform().position)
            None => ()
          }
          if c.data().kind is @com.EntityKind::Weapon {
            match
              @client.weapon_audio(
                c.data().sub_kind,
                friendly,
                distance,
                c.data().length,
              ) {
              Some((clip, volume)) =>
                play_clip_at(app, clip, volume, c.transform().position)
              None => ()
            }
          }
          match
            @client.sonar_cue(
              c.data().sub_kind,
              c.data().sensors.sonar.range,
              friendly,
            ) {
            Some((clip, delay)) =>
              play_clip_delayed_at(
                app,
                clip,
                @client.audio_volume_at(distance).to_double(),
                delay,
                c.transform().position,
              )
            None => ()
          }
        }
      }
      for old in app.seen_contacts {
        let mut present = false
        for c in current_contacts {
          if c.id == old.id {
            present = true
          }
        }
        if !present {
          match
            @client.lost_contact_audio(
              old.kind,
              old.position.distance(boat.transform.position),
            ) {
            Some((clip, volume)) =>
              play_clip_at(app, clip, volume, old.position)
            None => ()
          }
          if app.animations_enabled {
            match old.animation_name {
              Some(name) =>
                app.animations.push({
                  name,
                  position: old.position,
                  altitude: old.altitude,
                  scale: old.scale,
                  start_time: render_time,
                })
              None => ()
            }
          }
        }
      }
      app.seen_contacts = current_contacts
      let mut need_to_dodge : Float = 0.0
      let mut aircraft_volume : Float = 0.0
      let mut jet_volume : Float = 0.0
      for c in view.contacts() {
        if c.entity_type() is None {
          continue
        }
        let friendly = c.player_id() == Some(app.tuple.player.player_id)
        let position = c.transform().position
        let distance = position.distance(boat.transform.position)
        if c.data().kind is @com.EntityKind::Aircraft {
          let volume = @client.audio_volume_at(distance)
          if c.entity_type() == Some(@com.EntityType::SuperEtendard) {
            jet_volume += volume
          } else {
            aircraft_volume += volume
          }
        }
        let inbound = @client.inbound_toward_player(
          c.transform().direction,
          position,
          boat.transform.position,
        )
        need_to_dodge += @client.dodge_contribution(
          c.data().kind,
          c.data().sub_kind,
          friendly,
          inbound,
          distance,
          boat.altitude.is_submerged(),
        )
      }
      if @client.dodge_should_play(need_to_dodge) {
        request_music(app, "dodge", @client.now_ms())
      }
      let ambient_now = @client.now_ms()
      if @client.aircraft_ambient_should_play(aircraft_volume) &&
        ambient_now >= app.next_aircraft_ms {
        play_clip("aircraft", @client.aircraft_ambient_volume(aircraft_volume))
        app.next_aircraft_ms = ambient_now + 100.0
      }
      if @client.aircraft_ambient_should_play(jet_volume) &&
        ambient_now >= app.next_jet_ms {
        play_clip("jet", @client.aircraft_ambient_volume(jet_volume))
        app.next_jet_ms = ambient_now + 100.0
      }
      let score = view.score()
      app.upgrade_level = @client.clamp_upgrade_level(
        app.upgrade_level,
        boat.data().level,
        @client.spawn_menu_level(score),
      )
      if score > app.last_score {
        let delta = score - app.last_score
        play_clip(@client.local_audio_clip(@client.LocalAudioCue::Collect), 0.5)
        if delta >= 10 &&
          (
            delta >= 200 ||
            app.last_score == 0 ||
            Float::from_int(delta) / Float::from_int(app.last_score) > 0.5
          ) {
          request_music(app, "achievement", @client.now_ms())
        }
      }
      app.last_score = score
      let hp = boat.ticks.0
      if hp > app.last_hp {
        let delta = hp - app.last_hp
        play_clip(@client.local_audio_clip(@client.LocalAudioCue::Damage), 0.5)
        let remaining = boat.data().max_health().0 - hp
        if Float::from_int(delta) * 2.5 >= Float::from_int(remaining) {
          request_music(app, "intense", @client.now_ms())
        }
      }
      app.last_hp = hp
      if @client.debug_flag("sdebug") {
        @client.debug_mark(
          "pscore",
          app.world.get_player_view(app.tuple).score().to_string(),
        )
      }
      @client.set_html("weapons", armament_html(app, boat))
      @client.set_html("upgrade", upgrade_html(app))
      @client.set_text("death", "")
      @client.show("menu", false)
      @client.show("splash", false)
      @client.show("splash-footer", false)
      @client.show("tools", false)
      show_game_hud(true)
    }
    None => {
      app.seen_contacts = []
      let dead = app.tuple.player.status.is_dead()
      let show_splash = @client.splash_should_show(false, dead) && app.splash
      @client.show("splash", show_splash)
      @client.show("splash-footer", show_splash)
      @client.show("tools", false)
      if show_splash {
        @client.set_html("board", leaderboard_html(app))
        show_game_hud(false)
        @client.show("board", true)
        @client.show("menu", false)
      } else {
        let max_level = @client.spawn_menu_level(app.tuple.player.score)
        if app.player_was_alive {
          app.spawn_level = max_level
        }
        app.spawn_level = @client.clamp_spawn_level(app.spawn_level, max_level)
        let death = match app.tuple.player.status {
          Dead(reason~, ..) => @client.death_reason_text(reason)
          _ => ""
        }
        @client.set_text("death", death)
        @client.set_html("ships", spawn_html(app))
        @client.show("menu-back", !dead)
        show_game_hud(false)
        @client.show("menu", true)
      }
    }
  }
  let mut act = @client.take_click()
  while act.length() > 0 {
    if @client.debug_flag("cdebug") {
      @client.debug_mark("click", act)
    }
    handle_click(app, act)
    act = @client.take_click()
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
  let mut dlg_html = dialog_html(app)
  if app.dialog != "" {
    dlg_html = "<button class=\"dialog-close\" data-act=\"dialog:close\" aria-label=\"Close\">×</button>" +
      dlg_html
  }
  @client.set_html("dialog", dlg_html)
  @client.show("dialog", app.dialog != "")
  @client.set_text("fps", "")
  let rect_x = Float::from_double(@client.canvas_rect_x(app.canvas))
  let rect_y = Float::from_double(@client.canvas_rect_y(app.canvas))
  let rect_width = Float::from_double(@client.canvas_rect_width(app.canvas))
  let rect_height = Float::from_double(@client.canvas_rect_height(app.canvas))
  match
    @client.mouse_aim_world(
      @client.mouse_aim_source_valid(
        @client.mouse_inside_game(app.canvas),
        @client.touch_position_valid(),
        @client.document_focused(),
      ),
      @client.mouse_x(),
      @client.mouse_y(),
      rect_x,
      rect_y,
      rect_width,
      rect_height,
      app.cam_x,
      app.cam_y,
      @client.aim_world_scale(
        Float::from_int(@client.canvas_width(app.canvas)),
        app.zoom,
      ),
      @client.aim_world_scale(
        Float::from_int(@client.canvas_height(app.canvas)),
        app.zoom,
      ),
    ) {
    Some(position) => position
    None => @com.Vec2::zero()
  }
}

///|
fn terrain_csv(world : @sim.World, size : Int32) -> String {
  let out = StringBuilder::new()
  let half = size / 2
  // The terrain quad spans +/-12800 world units, so the texture must too.
  let step : Float = 25600.0 / Float::from_int(size)
  for y = 0; y < size; y = y + 1 {
    for x = 0; x < size; x = x + 1 {
      let px : Float = Float::from_int(x - half) * step
      let py : Float = Float::from_int(y - half) * step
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
fn terrain_height_bytes(
  world : @sim.World,
  size : Int32,
  half_extent : Float,
) -> Bytes {
  let heights : Array[Int32] = Array::make(size * size, 0)
  let denom : Float = Float::from_int(size - 1)
  for y = 0; y < size; y = y + 1 {
    for x = 0; x < size; x = x + 1 {
      let px = (Float::from_int(x) / denom * 2.0 - 1.0) * half_extent
      let py = (Float::from_int(y) / denom * 2.0 - 1.0) * half_extent
      heights[y * size + x] = match
        world.terrain.sample(@com.Vec2::new(px, py)) {
        Some(a) => a.to_u8()
        None => 0
      }
    }
  }
  Bytes::makei(size * size * 4, fn(i) {
    if i % 4 == 3 {
      heights[i / 4].to_byte()
    } else {
      (0 : Int32).to_byte()
    }
  })
}

///|
fn circle_hud_geometry(
  app : App,
  boat : @sim.Entity,
  holding_control : Bool,
) -> (String, Int32, String, Int32, String, Int32, String, Int32, String, Int32) {
  let circles_white = StringBuilder()
  let circles_red = StringBuilder()
  let lines_white = StringBuilder()
  let lines_red = StringBuilder()
  let arrows = StringBuilder()
  let data = boat.data()
  let radii = data.radii()
  let max_speed = data.speed.to_mps()
  let thickness = @client.circle_hud_thickness(app.zoom)
  let half_width = thickness / 2.0
  let segments = 64
  let center = boat.transform.position
  let mut circles_white_count = 0
  let mut circles_red_count = 0
  let mut lines_white_count = 0
  let mut lines_red_count = 0
  let minimum_reverse = data.speed.mul_float(@com.VELOCITY_MAX_REVERSE_SCALE)
  let target = if boat.guidance.velocity_target < minimum_reverse {
    minimum_reverse
  } else {
    boat.guidance.velocity_target
  }
  if app.circle_hud {
    circles_white_count += @client.push_hud_circle(
      circles_white,
      center,
      radii.start,
      half_width,
      1.0,
      segments,
    )
    circles_white_count += @client.push_hud_circle(
      circles_white,
      center,
      radii.end,
      half_width,
      1.0,
      segments,
    )
    let actual_radius = @client.circle_hud_radius(
      boat.transform.velocity.abs().to_mps(),
      data.speed.to_mps(),
      radii.start,
      radii.end,
      false,
    )
    if boat.transform.velocity < @com.velocity_zero {
      circles_red_count += @client.push_hud_circle(
        circles_red, center, actual_radius, half_width, 1.0, segments,
      )
    } else {
      circles_white_count += @client.push_hud_circle(
        circles_white, center, actual_radius, half_width, 1.0, segments,
      )
    }
    let target_radius = @client.circle_hud_radius(
      target.abs().to_mps(),
      data.speed.to_mps(),
      radii.start,
      radii.end,
      true,
    )
    if target < @com.velocity_zero {
      circles_red_count += @client.push_hud_circle(
        circles_red, center, target_radius, half_width, 1.0, segments,
      )
    } else {
      circles_white_count += @client.push_hud_circle(
        circles_white, center, target_radius, half_width, 1.0, segments,
      )
    }
  }
  let reversing = @client.target_is_reversing(target.to_mps(), app.reverse)
  let mut arrow_count = 0
  if @client.hud_bearing_visible(app.circle_hud, holding_control) {
    let angle = @client.circle_hud_bearing_angle(
      boat.guidance.direction_target.to_radians(),
      reversing,
    )
    let bearing = @com.Angle::from_radians(angle)
    let target_ratio = target.abs().to_mps() / max_speed
    let line_length = @client.circle_hud_bearing_line_length(
      radii.start,
      radii.end,
      target_ratio,
      app.circle_hud,
    )
    let line_start = center + bearing.to_vec().mul_float(radii.start)
    let line_end = center +
      bearing.to_vec().mul_float(radii.start + line_length)
    if reversing {
      @client.push_trail_ribbon(
        lines_red, line_start, line_end, half_width, 0.294, 0.294,
      )
      lines_red_count += 6
    } else {
      @client.push_trail_ribbon(
        lines_white, line_start, line_end, half_width, 0.196, 0.196,
      )
      lines_white_count += 6
    }
    if !app.circle_hud {
      let arrow_scale = @client.circle_hud_arrow_scale(
        thickness,
        target_ratio,
        radii.end - radii.start,
        radii.start,
      )
      let arrow_center = center +
        bearing.to_vec().mul_float(radii.start + line_length)
      arrow_count += @client.push_hud_triangle(
        arrows,
        arrow_center,
        arrow_scale,
        angle - @com.PI_F32 * 0.5,
        if reversing {
          0.294
        } else {
          0.196
        },
      )
    }
  }
  if app.circle_hud &&
    @client.circle_hud_has_reverse(data.level) &&
    @client.circle_hud_can_reverse(app.first_control, target.to_mps(), true) {
    let (start_radius, end_radius) = @client.reverse_hud_range(
      radii.start,
      radii.end,
      thickness,
    )
    let reverse_direction = boat.transform.direction + @com.angle_pi
    let (reverse_left_offset, reverse_right_offset) = @client.circle_hud_reverse_offsets()
    let alpha : Float = if holding_control || !app.first_control {
      if app.reverse {
        0.294
      } else {
        0.098
      }
    } else {
      0.196
    }
    let offsets : Array[Float] = [reverse_left_offset, reverse_right_offset]
    for offset in offsets {
      let bearing = reverse_direction + @com.Angle::from_radians(offset)
      let (start, end) = @client.circle_hud_bearing_segment(
        center, bearing, start_radius, end_radius, thickness, false,
      )
      @client.push_trail_ribbon(lines_red, start, end, half_width, alpha, 0.0)
      lines_red_count += 6
    }
  }
  (
    circles_white.to_string(),
    circles_white_count,
    circles_red.to_string(),
    circles_red_count,
    lines_white.to_string(),
    lines_white_count,
    lines_red.to_string(),
    lines_red_count,
    arrows.to_string(),
    arrow_count,
  )
}

///|
fn build_vertices(app : App, render_time : Float) -> (String, Int32) {
  let sprites : Array[@client.SortableSprite] = []
  let view = app.world.get_player_view(app.tuple)
  for c in view.contacts() {
    let friendly = c.player_id() is Some(pid) &&
      pid == app.tuple.player.player_id
    let contact_sprites = @client.contact_sprites(c, friendly)
    let wave = c.entity_type() is Some(t) &&
      t.data().kind is @com.EntityKind::Collectible &&
      app.animations_enabled &&
      app.dynamic_waves
    if wave {
      let (delta, angle) = @client.collectible_wave_sway(
        c.transform().position,
        c.transform().velocity.to_mps(),
        render_time,
      )
      for s in contact_sprites {
        sprites.push(s.wave_swayed(delta, angle))
      }
    } else {
      for s in contact_sprites {
        sprites.push(s)
      }
    }
  }
  let mut animation_id = -1
  for animation in app.animations {
    match @client.animation_sortable(animation, render_time, animation_id) {
      Some(sprite) => sprites.push(sprite)
      None => ()
    }
    animation_id = animation_id - 1
  }
  @client.sprite_vertices(sprites)
}

///|
fn control_for(app : App, dt : Float) -> @sim.Control {
  let mouse_click = @client.take_left_click()
  let touch_click = @client.take_touch_click()
  let touch_click_overridden = app.touch_control_hold.take_primary_left_override()
  if @client.left_click_is_accepted(
      mouse_click, touch_click, touch_click_overridden,
    ) {
    app.left_click = true
  }
  let rect_x = Float::from_double(@client.canvas_rect_x(app.canvas))
  let rect_y = Float::from_double(@client.canvas_rect_y(app.canvas))
  let rect_width = Float::from_double(@client.canvas_rect_width(app.canvas))
  let rect_height = Float::from_double(@client.canvas_rect_height(app.canvas))
  let mouse_aim = @client.mouse_aim_world(
    @client.mouse_aim_source_valid(
      @client.mouse_inside_game(app.canvas),
      @client.touch_position_valid(),
      @client.document_focused(),
    ),
    @client.mouse_x(),
    @client.mouse_y(),
    rect_x,
    rect_y,
    rect_width,
    rect_height,
    app.cam_x,
    app.cam_y,
    @client.aim_world_scale(
      Float::from_int(@client.canvas_width(app.canvas)),
      app.zoom,
    ),
    @client.aim_world_scale(
      Float::from_int(@client.canvas_height(app.canvas)),
      app.zoom,
    ),
  )
  let entity = match player_index(app) {
    Some(idx) => Some(app.world.entities.index(idx))
    None => None
  }
  app.fire_limiter.update(dt)
  let groups = match entity {
    Some(e) => @client.weapon_groups(e.data())
    None => []
  }
  if app.selected_entity is None {
    app.selected_entity = groups.get(0)
  }
  if @client.key_pressed("Tab") {
    app.selected_entity = @client.next_weapon(groups, app.selected_entity)
    match app.selected_entity {
      Some(t) => app.selected = t.sprite_name()
      None => ()
    }
  }
  if app.selected_entity is Some(selected) && !groups.contains(selected) {
    let wanted_kind = selected.data().sub_kind
    let mut replacement : @com.EntityType? = None
    for candidate in groups {
      if replacement is None && candidate.data().sub_kind == wanted_kind {
        replacement = Some(candidate)
      }
    }
    app.selected_entity = replacement
    if app.selected_entity is None {
      app.selected_entity = groups.get(0)
    }
  }
  if @client.key_pressed("KeyR") {
    app.submerge = !app.submerge
  }
  if @client.key_pressed("KeyZ") {
    app.active = !app.active
  }
  for i = 0; i < 10; i = i + 1 {
    let code = if i == 9 { "Digit0" } else { "Digit" + (i + 1).to_string() }
    if @client.key_pressed(code) {
      if @client.weapon_digit(groups, if i == 9 { 0 } else { i + 1 }) is Some(t) {
        app.selected_entity = Some(t)
      }
    }
  }
  // Holding state detects the transition after the click threshold.
  let right_down = @client.mouse_right_down()
  let held = @client.mouse_holding_control()
  let just_pressed = held && !app.last_mouse_down
  ignore(right_down)
  let mut guidance : @com.Guidance? = None
  if @client.debug_flag("mdebug") {
    @client.debug_mark(
      "mdbg",
      "held=" +
      (if held { "1" } else { "0" }) +
      ",aim=" +
      (if mouse_aim is Some(_) { "1" } else { "0" }) +
      ",just=" +
      (if just_pressed { "1" } else { "0" }),
    )
  }
  let joystick = @client.keyboard_joystick(
    Float::from_double(@client.now_ms() / 1000.0),
    @client.key_down("KeyW"),
    @client.key_down("ArrowUp"),
    @client.key_down("KeyS"),
    @client.key_down("ArrowDown"),
    @client.key_down_since(@client.key_down_at("KeyA")),
    @client.key_down_since(@client.key_down_at("ArrowLeft")),
    @client.key_down_since(@client.key_down_at("KeyD")),
    @client.key_down_since(@client.key_down_at("ArrowRight")),
    @client.key_down("KeyX"),
  )
  if joystick is Some(_) {
    app.first_control = false
  }
  let result : @sim.Control = match entity {
    Some(boat) => {
      let armaments = boat.data().armaments
      let mut selection_valid = false
      match app.selected_entity {
        Some(selected) =>
          for a in armaments {
            if a.entity_type == selected {
              selection_valid = true
            }
          }
        None => ()
      }
      if !selection_valid && armaments.length() > 0 {
        app.selected_entity = Some(armaments[0].entity_type)
      }
      let current_dir = boat.transform.direction
      if held && mouse_aim is Some(mouse_target) {
        let target_direction = @com.Angle::from_vec(
          mouse_target - boat.transform.position,
        )
        if just_pressed &&
          boat.data().level > 1 &&
          @client.mouse_can_reverse(
            app.first_control,
            boat.guidance.velocity_target,
          ) {
          let delta = target_direction - current_dir
          let threshold = @com.Angle::from_radians(@com.PI_F32 * 13.0 / 16.0)
          app.reverse = delta != delta.clamp_magnitude(threshold)
        }
        if just_pressed {
          app.first_control = false
        }
        let mouse_dist = mouse_target.distance(boat.transform.position)
        let mouse_velocity = @com.Velocity::from_mps(
          @com.map_ranges(
            mouse_dist,
            boat.data().radii().start,
            boat.data().radii().end,
            0.0,
            boat.data().speed.to_mps(),
            true,
          ),
        )
        if @client.debug_flag("mdebug") {
          @client.debug_mark(
            "mvel",
            "d=" +
            mouse_dist.to_int().to_string() +
            ",v=" +
            mouse_velocity.to_mps().to_int().to_string() +
            ",r=" +
            boat.data().radii().start.to_int().to_string() +
            "-" +
            boat.data().radii().end.to_int().to_string(),
          )
        }
        guidance = Some(
          @client.combine_mouse_joystick_guidance(
            current_dir,
            boat.transform.velocity,
            boat.guidance.velocity_target,
            boat.data().speed.to_mps(),
            mouse_velocity,
            joystick,
            Some(@com.Angle::from_vec(mouse_target - boat.transform.position)),
            app.reverse,
          ),
        )
      } else {
        app.reverse = false
        match joystick {
          Some(state) =>
            guidance = Some(
              @client.keyboard_joystick_guidance(
                boat.transform.direction,
                boat.transform.velocity,
                boat.guidance.velocity_target,
                boat.data().speed.to_mps(),
                state,
              ),
            )
          None => ()
        }
      }
      let fire_index : Int32? = if (mouse_aim is Some(_) && app.left_click) ||
        @client.key_down("Space") ||
        @client.key_down("KeyE") {
        @client.find_best_armament(
          @sim.Contact::new(boat, true, true, true),
          mouse_aim.unwrap_or(boat.transform.position),
          app.selected_entity,
          app.fire_limiter,
          true,
        )
      } else {
        None
      }
      match fire_index {
        Some(index) => app.fire_limiter.fired(index)
        None => ()
      }
      app.left_click = false
      app.last_mouse_down = held
      if @client.debug_flag("subdebug") {
        @client.debug_mark(
          "sub",
          (if app.submerge { "1" } else { "0" }) +
          "/" +
          (if boat.altitude.is_submerged() { "1" } else { "0" }) +
          "/" +
          boat.extension().submerge.to_string() +
          "/" +
          boat.extension().submerge_delay.0.to_string(),
        )
      }
      @sim.Control::{
        guidance,
        submerge: app.submerge,
        aim_target: mouse_aim,
        active: app.active,
        fire: fire_index,
        pay: @client.key_down("KeyC"),
      }
    }
    None => {
      app.left_click = false
      app.last_mouse_down = held
      app.reverse = false
      @sim.Control::{
        guidance: None,
        submerge: app.submerge,
        aim_target: mouse_aim,
        active: app.active,
        fire: None,
        pay: false,
      }
    }
  }
  result
}

///|
fn armament_marker_vertices(app : App) -> (String, Int32) {
  let out = StringBuilder::new()
  let mut count = 0
  let self_id = app.tuple.player.player_id
  for c in app.world.get_player_view(app.tuple).contacts() {
    if c.entity_type() is None {
      continue
    }
    if !c.is_boat() || c.player_id() != Some(self_id) {
      continue
    }
    let data = c.data()
    let angles = c.turrets()
    if angles.length() != data.turrets.length() {
      continue
    }
    let fixed = FixedArray::from_array(angles)
    for i = 0; i < data.armaments.length(); i = i + 1 {
      let arm = data.armaments[i]
      if arm.hidden {
        continue
      }
      let arm_data = arm.entity_type.data()
      let transform = c.transform() + data.armament_transform(fixed, i)
      let pos = transform.position
      let inner : Float = data.width * Float::from_double(0.11)
      if arm_data.sub_kind
        is (@com.EntitySubKind::DepthCharge | @com.EntitySubKind::Mine) {
        count = count +
          @client.push_hud_circle(
            out,
            pos,
            inner,
            inner * Float::from_double(0.55),
            Float::from_double(0.45),
            16,
          )
      } else {
        let dir = transform.direction.to_vec()
        let mut scale : Float = data.width * Float::from_double(0.15)
        let min_scale : Float = Float::from_double(2.0) /
          (if app.zoom > 0.0 { app.zoom } else { 1.0 })
        if scale < min_scale {
          scale = min_scale
        }
        let a : Float = Float::from_double(0.65) * arm_data.length
        let b : Float = data.width * Float::from_double(0.2)
        let start : Float = (if a > b { a } else { b }) +
          scale * Float::from_double(0.5)
        let center = pos + dir.mul_float(start)
        count = count +
          @client.push_hud_triangle(
            out,
            center,
            scale,
            transform.direction.to_radians() - @com.PI_F32 * 0.5,
            0.45,
          )
      }
      if arm.vertical {
        let dot : Float = data.width * Float::from_double(0.055)
        count = count +
          @client.push_hud_circle(
            out,
            pos,
            dot,
            dot,
            Float::from_double(0.45),
            10,
          )
      }
    }
  }
  (out.to_string(), count)
}

///|
fn frame(app : App, t_ms : Double) -> Unit {
  sync_canvas_backing(app)
  let dt = (t_ms - app.last_ms) / 1000.0
  app.last_ms = t_ms
  let render_time = Float::from_double(t_ms / 1000.0)
  if @client.debug_flag("killme") &&
    !app.debug_killed &&
    player_index(app) is Some(idx) {
    app.debug_killed = true
    app.world.remove(idx, @sim.DeathReason::Unknown)
  }
  if @client.debug_flag("points") &&
    !app.debug_points_given &&
    player_index(app) is Some(_) {
    let pid = app.tuple.player.player_id
    match app.world.players.get(pid) {
      Some(t) => {
        t.add_score(120)
        app.world.players.insert(pid, t)
        app.debug_points_given = true
        @client.debug_mark("score", t.score().to_string())
      }
      None => ()
    }
  }
  if @client.debug_flag("torp") &&
    !app.debug_torp_given &&
    player_index(app) is Some(idx) {
    let boat = app.world.entities.index(idx)
    let mut wtype : @com.EntityType? = None
    for t in @com.EntityType::all() {
      if t.data().kind is @com.EntityKind::Weapon &&
        t.data().sub_kind is @com.Torpedo {
        wtype = Some(t)
      }
    }
    match wtype {
      Some(t) => {
        let target = boat.transform.position
        for k = 0; k < 5; k = k + 1 {
          let dir = @com.Angle::from_degrees(Float::from_int(k) * 72.0).to_vec()
          let e = @sim.Entity::new(t, None)
          e.transform.position = @com.Vec2::new(
            target.x + dir.x * 60.0,
            target.y + dir.y * 60.0,
          )
          e.transform.direction = @com.Angle::from_vec(
            target - e.transform.position,
          )
          e.transform.velocity = @com.Velocity::from_mps(30.0)
          app.world.add(e)
        }
        app.debug_torp_given = true
        @client.debug_mark("torp", "spawned " + t.to_name())
      }
      None => @client.debug_mark("torp", "no-type")
    }
  }
  if @client.debug_flag("pickup") &&
    !app.debug_pickup_given &&
    player_index(app) is Some(idx) {
    let boat = app.world.entities.index(idx)
    let mut ctype : @com.EntityType? = None
    for t in @com.EntityType::all() {
      if t.data().kind is @com.EntityKind::Collectible {
        ctype = Some(t)
      }
    }
    match ctype {
      Some(t) => {
        let e = @sim.Entity::new(t, None)
        e.transform.position = boat.transform.position
        app.world.add(e)
        app.debug_pickup_given = true
      }
      None => ()
    }
  }
  let typed_alias = @client.value_of("nickname-input")
  if typed_alias.length() > 0 && typed_alias != app.alias {
    app.alias = @client.stored_alias(typed_alias)
    @client.storage_set("alias", app.alias)
    app.tuple.set_alias(app.alias)
  }
  let now_ms = @client.now_ms()
  if app.music_track is Some(_) && now_ms >= app.music_end_ms {
    app.music_track = None
  }
  app.last_dt = dt
  if @client.debug_flag("perf") {
    @client.debug_mark(
      "fps",
      (if dt > 0.0 { (1.0 / dt).to_int() } else { 0 }).to_string(),
    )
  }
  ignore(mouse_world(app, render_time))
  for event in @client.decode_touch_event_queue(@client.take_touch_events()) {
    if event.primary_left_overridden {
      app.touch_control_hold.mark_primary_override()
    }
    let gesture = app.touch_gesture.update(event.points)
    @client.set_touch_right_down(@client.touch_right_button_down(gesture))
    match @client.touch_aim_position(gesture) {
      Some(position) =>
        @client.set_mouse_position(
          position.x.to_double(),
          position.y.to_double(),
        )
      None => ()
    }
    match gesture.pinch_zoom {
      Some(delta) => {
        app.camera.zoom(delta)
        app.first_zoom = false
      }
      None => ()
    }
  }
  @client.set_touch_holding_control(
    app.touch_control_hold.update(
      @client.primary_touch_active(),
      @client.mouse_right_down(),
      @client.primary_touch_down_at(),
      t_ms,
    ),
  )
  let wheel_events = @client.decode_game_wheel_events(
    @client.take_wheel_events(),
  )
  if wheel_events.length() > 0 {
    app.camera.zoom_wheel_events(wheel_events)
    app.first_zoom = false
  }
  app.acc = app.acc + dt
  while app.acc >= 0.1 {
    for b in app.bots {
      if app.world.players.get(b.1) is None {
        ignore(app.world.add_bot(b.0))
      } else {
        app.world.update_bot(b.1, b.2)
      }
    }
    let control = control_for(app, 0.1)
    ignore(app.world.apply_control(app.tuple, control))
    app.world.update(@com.Ticks::from_repr(1))
    app.acc = app.acc - 0.1
  }
  // Render-frame client effects use the actual elapsed time, not the number of fixed simulation ticks.
  let emission_delta = @client.emission_delta_for_frame(dt)
  let view = app.world.get_player_view(app.tuple)
  @client.update_effects_for_frame(
    view.contacts(),
    app.sea_particles,
    app.air_particles,
    app.shell_trails,
    render_time,
    emission_delta,
  )
  let muzzle_emitted = app.muzzle.update(
    view.contacts(),
    app.sea_particles,
    app.air_particles,
    render_time,
  )
  app.muzzle_total = app.muzzle_total + muzzle_emitted
  if @client.debug_flag("wavedebug") {
    let (d, _) = @client.collectible_wave_sway(
      @com.Vec2::zero(),
      0.0,
      render_time,
    )
    @client.debug_mark("wv", d.x.to_string() + "/" + d.y.to_string())
  }
  if @client.debug_flag("pdebug") {
    @client.debug_mark(
      "pc",
      (app.sea_particles.count() + app.air_particles.count()).to_string() +
      "/" +
      app.muzzle_total.to_string(),
    )
  }
  if !app.terrain_uploaded {
    let csv = terrain_csv(app.world, 1024)
    app.terrain_tex = app.renderer.upload_terrain(csv, 1024)
    app.terrain_uploaded = true
  }
  if !app.atlas_uploaded {
    let img = @client.image_by_id("atlas")
    let normal = @client.image_by_id("atlas-normal")
    if @client.image_ready(img) && @client.image_ready(normal) {
      app.atlas_tex = app.renderer.upload_atlas(img)
      app.sprites.upload_maps(img, normal)
      app.atlas_uploaded = true
    }
  }
  let current_alive = player_index(app) is Some(_)
  if !current_alive && app.player_hint is None {
    app.player_hint = Some(app.camera.camera(None, 1.0).0)
  }
  let should_play_ocean = @client.ocean_should_play(
    current_alive,
    app.tuple.player.status.is_dead(),
  )
  if !should_play_ocean {
    if app.ocean_playing {
      @client.audio_stop_loop()
      app.ocean_playing = false
    }
  } else {
    let should_restart = @client.ocean_loop_should_start(
      should_play_ocean && app.music_enabled,
      @client.audio_context_running(),
      @client.audio_loop_playing(),
    )
    if should_restart && @client.audio_ready() {
      match @client.find_clip("ocean") {
        Some(clip) => {
          @client.audio_loop(clip.start, clip.duration, 1.0)
          app.ocean_playing = true
        }
        None => ()
      }
    }
  }
  if current_alive && !app.player_was_alive {
    app.first_control = true
    app.first_zoom = true
  }
  if !current_alive {
    app.first_control = true
  }
  app.player_was_alive = current_alive
  let camera_contact = match player_index(app) {
    Some(idx) =>
      Some(@sim.Contact::new(app.world.entities.index(idx), true, true, true))
    None => None
  }
  app.camera.update(camera_contact, Float::from_double(dt), false)
  let width = @client.canvas_width(app.canvas).max(1)
  let height = @client.canvas_height(app.canvas).max(1)
  let (center, half_width) = app.camera.camera(
    camera_contact,
    Float::from_int(width) / Float::from_int(height),
  )
  app.cam_x = center.x
  app.cam_y = center.y
  app.zoom = Float::from_int(width) / (2.0 * half_width)
  if @client.debug_flag("zdebug") {
    @client.debug_mark("zoom", app.zoom.to_string())
  }
  match player_index(app) {
    Some(idx) => {
      let boat = app.world.entities.index(idx)
      let current_hint_type = Some(boat.entity_type.sprite_name())
      if @client.hint_should_restart(app.hint_entity_type, current_hint_type) {
        app.hint_entity_type = current_hint_type
        app.hint_text = @client.entity_kind_hint(
          boat.data().kind,
          boat.data().sub_kind,
        )
        app.hint_started = render_time
        @client.restart_css_animation("hint")
      }
      if !app.tutorial_hint_done &&
        boat.data().level <= 3 &&
        (app.first_control || app.first_zoom) {
        let mut text = ""
        if app.first_control {
          text = "Click and hold to move, click to fire torpedoes"
        }
        if app.first_zoom {
          if text.length() > 0 {
            text = text + "\n"
          }
          text = text + "Scroll to zoom out for a better view"
        }
        app.hint_text = text
        app.hint_started = render_time
        @client.restart_css_animation("hint")
        app.tutorial_hint_done = true
      }
      let hint_is_visible = @client.hint_visible(
        app.hint_text.length() > 0,
        app.hint_started,
        render_time,
      )
      @client.set_text("hint", if hint_is_visible { app.hint_text } else { "" })
      if @client.debug_flag("hintdebug") {
        @client.debug_mark(
          "hintdbg",
          app.hint_text.length().to_string() +
          "/" +
          app.hint_started.to_string() +
          "/" +
          render_time.to_string() +
          "/" +
          (if hint_is_visible { "1" } else { "0" }),
        )
      }
      let status = @client.status_information(
        boat.entity_type.to_name(),
        boat.transform.velocity,
        boat.transform.direction,
        boat.transform.position,
      )
      let fps = if app.show_fps && app.last_dt > 0.0 {
        Some(Float::from_double(1.0 / app.last_dt))
      } else {
        None
      }
      @client.set_text(
        "status",
        @client.status_information_with_fps(status, fps),
      )
      @client.show("chat", app.chat.length() > 0)
      // Surface and sensor controls are emitted inside the armament row.
      @client.set_state(
        boat.transform.position.x.to_string() +
        "," +
        boat.transform.position.y.to_string() +
        "," +
        boat.ticks.0.to_string(),
      )
    }
    None => {
      app.hint_entity_type = None
      app.hint_text = ""
      @client.set_text("hint", "")
    }
  }
  let w = @client.canvas_width(app.canvas)
  let h = @client.canvas_height(app.canvas)
  app.renderer.begin_frame(w, h)
  if !app.height_uploaded {
    app.background.upload_height(
      1024,
      6000.0,
      terrain_height_bytes(app.world, 1024, 6000.0),
    )
    app.height_uploaded = true
  }
  if !app.detail_uploaded {
    let detail_image = @client.image_by_id("textures")
    if @client.image_ready(detail_image) {
      app.background.upload_detail(detail_image)
      app.detail_uploaded = true
    }
  }
  let use_shader = app.background.ready()
  @client.debug_mark("bg", if use_shader { "shader" } else { "fallback" })
  let shadow_enabled = use_shader &&
    app.shadows_enabled &&
    @client.debug_flag("dynsh") &&
    app.shadow_map.ready()
  let mut shadow_tex = @client.gl_null_handle()
  let mut shadow_matrix_csv = ""
  if shadow_enabled {
    let half_w : Float = Float::from_int(w) / (2.0 * app.zoom)
    let extent : Float = half_w * 1.2
    let csv = StringBuilder::new()
    let mut first = true
    for c in app.world.get_player_view(app.tuple).contacts() {
      if c.entity_type is None {
        continue
      }
      if c.data().kind is @com.EntityKind::Boat {
        let pos = c.transform().position
        let hl = c.data().length / 2.0
        let hw = c.data().width / 2.0
        let z : Float = 8.0
        let verts = [
          (pos.x - hl, pos.y - hw),
          (pos.x + hl, pos.y - hw),
          (pos.x - hl, pos.y + hw),
          (pos.x - hl, pos.y + hw),
          (pos.x + hl, pos.y - hw),
          (pos.x + hl, pos.y + hw),
        ]
        for v in verts {
          if first {
            first = false
          } else {
            csv.write_string(",")
          }
          csv.write_string(
            v.0.to_string() + "," + v.1.to_string() + "," + z.to_string(),
          )
        }
      }
    }
    shadow_matrix_csv = @client.shadow_light_matrix(
      app.cam_x,
      app.cam_y,
      extent,
    )
    app.shadow_map.render(
      app.cam_x,
      app.cam_y,
      extent,
      app.background.height_texture(),
      6000.0,
      csv.to_string(),
    )
    @client.gl_viewport(app.renderer.gl_handle(), w, h)
    @client.debug_mark(
      "smerr",
      @client.gl_error(app.renderer.gl_handle()).to_string(),
    )
    shadow_tex = app.shadow_map.color_texture()
  }
  if use_shader {
    app.background.draw(
      w,
      h,
      app.cam_x,
      app.cam_y,
      app.zoom,
      render_time,
      shadow_tex,
      shadow_matrix_csv,
      shadow_enabled,
    )
  } else {
    app.renderer.draw_terrain(
      w,
      h,
      app.cam_x,
      app.cam_y,
      app.zoom,
      12800.0,
      app.terrain_tex,
    )
  }
  if use_shader && @client.debug_flag("avg") {
    @client.debug_mark(
      "avg",
      @client.gl_read_pixels_avg(app.renderer.gl_handle(), w, h),
    )
  }

  if app.atlas_uploaded {
    let wakes = StringBuilder()
    for tr in app.trails {
      @client.push_quad(
        wakes,
        tr.x,
        tr.y,
        tr.size,
        tr.size * 0.35,
        0.0,
        0.0,
        0.0,
        1.0,
        1.0,
        tr.alpha,
      )
    }
    app.renderer.bind_atlas(app.atlas_tex)
    app.renderer.draw(
      w,
      h,
      app.cam_x,
      app.cam_y,
      app.zoom,
      wakes.to_string(),
      app.trails.length() * 6,
    )
    let view = @client.view_csv(app.cam_x, app.cam_y, app.zoom, w, h)
    // weather.rs default: sea-level particles are unadvected; airborne exhaust drifts.
    // Weather::default applies wind only to airborne particles.
    let sea_wind = @com.Vec2::zero()
    let air_wind = @com.Vec2::new(7.0, 1.5)
    let air_altitude = @com.Altitude::from_whole_meters(30)
    for pass in @client.single_player_render_order() {
      match pass {
        @client.SeaParticles =>
          app.sprites.draw_particles(
            app.sea_particles.csv(Some(@com.altitude_zero)),
            app.sea_particles.count_at(Some(@com.altitude_zero)),
            view,
            sea_wind,
            0.0,
            render_time.to_double(),
            app.zoom.to_double(),
          )
        @client.Sprites => {
          let (verts, count) = build_vertices(app, render_time)
          app.sprites.draw(
            verts,
            count,
            @client.view_csv(app.cam_x, app.cam_y, app.zoom, w, h),
          )
        }
        @client.AirborneParticles =>
          app.sprites.draw_particles(
            app.air_particles.csv(Some(air_altitude)),
            app.air_particles.count_at(Some(air_altitude)),
            view,
            air_wind,
            30.0,
            render_time.to_double(),
            app.zoom.to_double(),
          )
        @client.ShellTrails => {
          let ribbons = StringBuilder()
          let mut ribbon_vertices = 0
          for trail in app.shell_trails.trails() {
            let (start, end) = trail.line_endpoints(render_time, air_wind)
            let (start_alpha, end_alpha) = trail.alpha_endpoints(render_time)
            @client.push_trail_ribbon(
              ribbons,
              start,
              end,
              trail.width() * 0.5,
              start_alpha,
              end_alpha,
            )
            ribbon_vertices += 6
          }
          app.trail_renderer.draw(
            w,
            h,
            app.cam_x,
            app.cam_y,
            app.zoom,
            ribbons.to_string(),
            ribbon_vertices,
          )
          let holding_control = @client.mouse_right_down() ||
            @client.mouse_holding_control()
          match player_index(app) {
            Some(idx) => {
              let boat = app.world.entities.index(idx)
              let (
                circles_white,
                circles_white_count,
                circles_red,
                circles_red_count,
                lines_white,
                lines_white_count,
                lines_red,
                lines_red_count,
                arrows,
                arrow_count,
              ) = circle_hud_geometry(app, boat, holding_control)
              app.trail_renderer.draw_tinted(
                w,
                h,
                app.cam_x,
                app.cam_y,
                app.zoom,
                circles_white,
                circles_white_count,
                1.0,
                1.0,
                1.0,
                0.196,
              )
              app.trail_renderer.draw_tinted(
                w,
                h,
                app.cam_x,
                app.cam_y,
                app.zoom,
                circles_red,
                circles_red_count,
                1.0,
                0.3,
                0.3,
                0.294,
              )
              app.trail_renderer.draw_tinted(
                w,
                h,
                app.cam_x,
                app.cam_y,
                app.zoom,
                lines_white,
                lines_white_count,
                1.0,
                1.0,
                1.0,
                0.196,
              )
              app.trail_renderer.draw_tinted(
                w,
                h,
                app.cam_x,
                app.cam_y,
                app.zoom,
                lines_red,
                lines_red_count,
                1.0,
                0.3,
                0.3,
                0.294,
              )
              app.trail_renderer.draw_tinted(
                w,
                h,
                app.cam_x,
                app.cam_y,
                app.zoom,
                arrows,
                arrow_count,
                1.0,
                1.0,
                1.0,
                0.196,
              )
              let (arm_verts, arm_count) = armament_marker_vertices(app)
              if @client.debug_flag("armdebug") {
                @client.debug_mark("arm", arm_count.to_string())
              }
              app.trail_renderer.draw_tinted(
                w,
                h,
                app.cam_x,
                app.cam_y,
                app.zoom,
                arm_verts,
                arm_count,
                1.0,
                1.0,
                1.0,
                1.0,
              )
            }
            None => ()
          }
        }
      }
    }
  }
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
  @client.set_value(
    "nickname-input",
    @client.stored_alias(@client.storage_get("alias")),
  )
  @client.install_chat()
  @client.install_clicks()
  let show_names = @client.stored_bool_preference(
    @client.storage_get("names"),
    true,
  )
  let show_fps = @client.stored_fps_preference(@client.storage_get("fps"))
  let music_enabled = @client.stored_music_preference(
    @client.storage_get("music"),
  )
  let animations_enabled = @client.stored_animations_preference(
    @client.storage_get("animations"),
  )
  let circle_hud = @client.stored_circle_hud_preference(
    @client.storage_get("circle_hud"),
  )
  let canvas = @client.canvas_by_id("game")
  let is_mobile = @client.is_mobile_user_agent(@client.user_agent())
  let renderer = @client.Renderer::new(
    canvas,
    @client.selected_antialias(@client.storage_get("antialias"), is_mobile),
  )
  let sprites = @client.SpriteRenderer::new(renderer.gl_handle())
  let dynamic_waves = @client.stored_waves_preference(
    @client.storage_get("waves"),
  )
  let shadows_enabled = @client.stored_shadows_preference(
      @client.storage_get("shadows"),
    ) &&
    !@client.debug_flag("noshadows")
  if @client.debug_flag("shprobe") {
    @client.debug_mark(
      "shprobe",
      @client.run_shadow_probe(renderer.gl_handle()),
    )
  }
  if @client.debug_flag("gridprobe") {
    @client.debug_mark(
      "gridprobe",
      @client.run_grid_probe(renderer.gl_handle()),
    )
  }
  let background = @client.BackgroundRenderer::new(
    renderer.gl_handle(),
    dynamic_waves,
    false,
    @client.debug_flag("shadows"),
    shadows_enabled,
    @client.debug_flag("dynsh"),
  )
  let shadow_map_renderer = @client.ShadowMap::new(renderer.gl_handle(), 1024)
  let world = @sim.World::new(5000.0, 42UL)
  let shadow_mask_size : Int32 = 256
  let cache_key = "shadow_mask_v3"
  let cached = @client.storage_get(cache_key)
  let from_cache = cached.length() > 100
  if @client.debug_flag("shmap") {
    let gl = renderer.gl_handle()
    let probe_tex = @client.gl_texture(gl)
    @client.gl_active_texture(gl, 0)
    @client.gl_bind_texture(gl, probe_tex)
    @client.gl_texture_from_bytes(
      gl,
      512,
      512,
      terrain_height_bytes(world, 512, 6000.0),
    )
    let sm = @client.ShadowMap::new(gl, 512)
    sm.render(0.0, 0.0, 6000.0, probe_tex, 6000.0, "")
    @client.debug_mark(
      "shmap",
      "ready=" + sm.ready().to_string() + ",avg=" + sm.read_avg(),
    )
  }
  let bake_t0 = @client.now_ms()
  let shadow_bytes = if from_cache {
    @client.base64_decode(cached)
  } else {
    let b = @client.bake_shadow(
      shadow_mask_size,
      6000.0,
      0.4683,
      0.4683,
      0.7493,
      8,
      fn(x, y) {
        Float::from_int(
          world.terrain.at(
            @com.Coord::saturating_from_position(@com.Vec2::new(x, y)),
          ) &
          0xff,
        )
      },
    )
    @client.storage_set(cache_key, @client.base64_encode(b))
    b
  }
  @client.debug_mark(
    "bake_ms",
    (@client.now_ms() - bake_t0).to_int().to_string(),
  )
  @client.debug_mark("shadow_src", if from_cache { "cache" } else { "bake" })
  if @client.debug_flag("bgprobe") {
    let gl = renderer.gl_handle()
    background.upload_height(
      512,
      6000.0,
      terrain_height_bytes(world, 512, 6000.0),
    )
    shadow_map_renderer.render(
      -3200.0,
      2400.0,
      6000.0,
      background.height_texture(),
      6000.0,
      "",
    )
    let m = @client.shadow_light_matrix(-3200.0, 2400.0, 6000.0)
    @client.gl_viewport(gl, 256, 256)
    background.draw(
      256,
      256,
      -3200.0,
      2400.0,
      0.25,
      0.0,
      shadow_map_renderer.color_texture(),
      m,
      true,
    )
    let on = @client.gl_read_pixels_avg(gl, 256, 256)
    background.draw(
      256,
      256,
      103.0,
      3955.0,
      0.25,
      0.0,
      @client.gl_null_handle(),
      "",
      false,
    )
    let off = @client.gl_read_pixels_avg(gl, 256, 256)
    @client.debug_mark("bgprobe", "on=" + on + " off=" + off)
  }
  background.upload_shadow(shadow_mask_size, shadow_bytes)
  let bots : Array[(Int32, @sim.PlayerId, @sim.Bot)] = []
  let bot_target = if @client.debug_flag("nobots") {
    0
  } else {
    @sim.target_bot_count(@sim.bot_auto, 1)
  }
  for i = 1; i <= bot_target; i = i + 1 {
    let id = world.add_bot(i)
    bots.push(
      (
        i,
        id,
        @sim.Bot::new(@sim.Rng::new(0x9E3779B9UL + i.to_uint().to_uint64())),
      ),
    )
  }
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
      let candidates : Array[(Float, Float)] = [
        (x, y),
        (y, x),
        (x, -y),
        (-y, x),
      ]
      for c in candidates {
        if !found {
          match world.terrain.sample(@com.Vec2::new(c.0, c.1)) {
            Some(a) =>
              if a.to_meters() < -4.0 && a.to_meters() > -30.0 {
                spawn_x = c.0
                spawn_y = c.1
                found = true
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
    sprites,
    trail_renderer: @client.TrailRenderer::new(renderer.gl_handle()),
    camera: @client.GameCamera::new(),
    touch_gesture: @client.TouchGestureState::new(),
    touch_control_hold: @client.TouchControlHoldState::new(),
    sea_particles: @client.ParticleSystem::new(),
    air_particles: @client.ParticleSystem::new(),
    muzzle: @client.MuzzleTracker::new(),
    muzzle_total: 0,
    world,
    tuple,
    atlas_uploaded: false,
    terrain_uploaded: false,
    last_ms: @client.now_ms(),
    last_dt: 0.0,
    acc: 0.0,
    cam_x: if found {
      spawn_x
    } else {
      0.0
    },
    cam_y: if found {
      spawn_y
    } else {
      0.0
    },
    zoom: 1.2,
    selected: "",
    fire_limiter: @client.FireLimiter::new(),
    reverse: false,
    last_mouse_down: false,
    left_click: false,
    first_control: false,
    player_was_alive: false,
    first_zoom: false,
    player_hint: None,
    active: false,
    submerge: false,
    selected_entity: None,
    chat: [],
    dialog: "",
    seen_contacts: [],
    animations: [],
    animations_enabled,
    circle_hud,
    ocean_playing: false,
    music_enabled,
    music_track: None,
    music_end_ms: 0.0,
    next_aircraft_ms: 0.0,
    next_jet_ms: 0.0,
    hint_entity_type: None,
    hint_text: "",
    hint_started: 0.0,
    tutorial_hint_done: false,
    splash: !@client.debug_flag("menu"),
    alias: @client.stored_alias(@client.storage_get("alias")),
    nickname_open: false,
    debug_killed: false,
    debug_points_given: false,
    debug_pickup_given: false,
    debug_torp_given: false,
    debug_deadpoints_given: false,
    spawn_level: 1,
    ship_unlock_attempts: Map::new(),
    upgrade_level: 1,
    last_score: 0,
    last_hp: 0,
    trails: [],
    shell_trails: @client.ShellTrailStore::new(),
    bots,
    show_names,
    show_fps,
    atlas_tex: @client.gl_texture(renderer.gl_handle()),
    terrain_tex: @client.gl_texture(renderer.gl_handle()),
    background,
    shadow_map: shadow_map_renderer,
    shadow_bytes,
    shadow_mask_size,
    dynamic_waves,
    shadows_enabled,
    height_uploaded: false,
    detail_uploaded: false,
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
  let groups = @client.weapon_groups(data)
  let out = StringBuilder()
  for t in groups {
    let key = t.sprite_name()
    let mut total = 0
    let mut ready = 0
    for i = 0; i < data.armaments.length(); i = i + 1 {
      if data.armaments[i].entity_type == t {
        total += 1
        if ext.reloads[i] == @com.ticks_zero {
          ready += 1
        }
      }
    }
    let selected = match app.selected_entity {
      Some(current) => current == t
      None => false
    }
    let group_index = groups.find_index(fn(item) { item == t }).unwrap_or(0) + 1
    let uv = match @client.find_sprite(t.sprite_name()) {
      Some(sprite) => Some((sprite.u0, sprite.v0, sprite.u1, sprite.v1))
      None => None
    }
    out.write_string(
      @client.weapon_group_markup(
        key,
        t.to_name(),
        ready,
        total,
        selected,
        uv,
        group_index,
      ),
    )
  }
  let submerged = boat.altitude.is_submerged()
  let airborne = boat.altitude.is_airborne()
  let sensors = data.sensors
  if @client.surface_control_available(data.sub_kind) {
    out.write_string(
      "<button class=\"arm-control\" data-act=\"control:surface\">" +
      @client.surface_control_label(submerged) +
      "</button>",
    )
  }
  if @client.active_sensor_available(
      sensors.radar.range > 0.0,
      submerged,
      sensors.sonar.range > 0.0,
      airborne,
    ) {
    out.write_string(
      "<button class=\"arm-control\" data-act=\"control:active\">" +
      @client.active_sensor_label(app.active) +
      "</button>",
    )
  }
  out.to_string()
}

///|
fn upgrade_html(app : App) -> String {
  let current = match player_index(app) {
    Some(idx) => app.world.entities.index(idx).entity_type
    None => return ""
  }
  let cur = current.data().level
  let score = app.world.get_player_view(app.tuple).score()
  let max_level = @client.spawn_menu_level(score)
  if @client.debug_flag("udebug") {
    @client.debug_mark(
      "udbg",
      "cur=" +
      cur.to_string() +
      ",max=" +
      max_level.to_string() +
      ",score=" +
      score.to_string(),
    )
  }
  if max_level <= cur {
    return ""
  }
  let min_level = @client.upgrade_menu_min_level(cur)
  let level = @client.clamp_upgrade_level(app.upgrade_level, cur, max_level)
  let allow_npc = match app.tuple.player.rank {
    Some(rank) => rank.get() >= 5
    None => false
  }
  let current_position = current_player_position(app)
  let out = StringBuilder::new()
  if level > min_level {
    out.write_string("<button data-act=\"upgradelevel:prev\">◀</button>")
  }
  out.write_string("<span>Upgrade to Level " + level.to_string() + "</span>")
  if level < max_level {
    out.write_string("<button data-act=\"upgradelevel:next\">▶</button>")
  }
  let next_level = cur + 1
  if @client.should_show_upgrade_meter(cur, next_level, @com.MAX_BOAT_LEVEL) {
    let current_floor = @com.level_to_score(cur)
    let next_floor = @com.level_to_score(next_level)
    let progress = @client.upgrade_progress(score, current_floor, next_floor)
    out.write_string(
      "<div class=\"level-bar\"><div class=\"level-bar-fill\" style=\"width:" +
      @client.one_decimal(progress * 100.0) +
      "%\"></div><div class=\"level-bar-label\">" +
      @client.upgrade_progress_label(progress, next_level) +
      "</div></div>",
    )
  }
  for t in @com.EntityType::all() {
    if @client.can_upgrade_at_level(current, t, level, score, allow_npc) {
      let uv = match @client.find_sprite(t.sprite_name()) {
        Some(sprite) => Some((sprite.u0, sprite.v0, sprite.u1, sprite.v1))
        None => None
      }
      let label = t.to_name() + " Lv" + t.data().level.to_string()
      if @sim.outside_strict_area(t, current_position) {
        out.write_string(
          @client.ship_card_strict_area_markup(
            t.sprite_name(),
            label,
            uv,
            "upgrade",
          ),
        )
      } else {
        out.write_string(
          @client.ship_card_action_markup(t.sprite_name(), label, uv, "upgrade"),
        )
      }
    }
  }
  out.to_string()
}

///|
fn current_player_position(app : App) -> @com.Vec2 {
  match player_index(app) {
    Some(idx) => app.world.entities.index(idx).transform.position
    None => app.player_hint.unwrap_or(@com.Vec2::zero())
  }
}

///|
fn spawn_html(app : App) -> String {
  let out = StringBuilder()
  if @client.debug_flag("deadpoints") &&
    !app.debug_deadpoints_given &&
    player_index(app) is None {
    match app.world.players.get(app.tuple.player.player_id) {
      Some(t) => {
        t.add_score(120)
        app.world.players.insert(app.tuple.player.player_id, t)
        app.debug_deadpoints_given = true
      }
      None => ()
    }
  }
  let score = match app.world.players.get(app.tuple.player.player_id) {
    Some(t) => t.player.score
    None => app.tuple.player.score
  }
  let max_level = @client.spawn_menu_level(score)
  if @client.debug_flag("subdebug") {
    @client.debug_mark(
      "spawnscore",
      score.to_string() +
      "/" +
      max_level.to_string() +
      "/" +
      app.world.get_player_view(app.tuple).score().to_string(),
    )
  }
  let level = @client.clamp_spawn_level(app.spawn_level, max_level)
  let allow_npc = match app.tuple.player.rank {
    Some(rank) => rank.get() >= 5
    None => false
  }
  out.write_string("<div class=\"ship-head\">")
  if level > 1 {
    out.write_string("<button data-act=\"spawnlevel:prev\">◀</button>")
  }
  out.write_string("<span>Respawn as Level " + level.to_string() + "</span>")
  if level < max_level {
    out.write_string("<button data-act=\"spawnlevel:next\">▶</button>")
  }
  out.write_string("</div><div class=\"ship-grid\">")
  let spawn_position : @com.Vec2? = None
  for t in @com.EntityType::all() {
    if @client.can_spawn_at_level(t, level, allow_npc) {
      let uv = match @client.find_sprite(t.sprite_name()) {
        Some(sprite) => Some((sprite.u0, sprite.v0, sprite.u1, sprite.v1))
        None => None
      }
      let rank_value = match app.tuple.player.rank {
        Some(rank) => rank.get()
        None => 0
      }
      let attempts_required = @client.ship_unlock_attempts_required(
        t, rank_value,
      )
      let attempts = app.ship_unlock_attempts.get(t).unwrap_or(0)
      let outside_area = match spawn_position {
        Some(position) => @sim.outside_strict_area(t, position)
        None => false
      }
      let lock_label = if outside_area {
        Some("Cannot choose this ship in this area")
      } else if !@client.ship_unlock_complete(attempts, attempts_required) {
        Some(
          @client.ship_lock_label(
            t.to_name(),
            @client.ship_rank_required(t),
            attempts_required - attempts,
          ),
        )
      } else {
        None
      }
      out.write_string(
        if outside_area {
          @client.ship_card_markup(t.sprite_name(), t.to_name(), uv)
        } else {
          @client.ship_card_with_lock_markup(
            t.sprite_name(),
            t.to_name(),
            uv,
            lock_label,
          )
        },
      )
    }
  }
  out.write_string("</div>")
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
  if kind == "splash" {
    if arg == "start" {
      let typed = @client.value_of("nickname-input")
      if typed.length() > 0 {
        app.alias = @client.stored_alias(typed)
        @client.storage_set("alias", app.alias)
      }
      app.splash = false
      app.nickname_open = false
      @client.toggle_class("nickname-row", "open", false)
      @client.show("splash", false)
      @client.show("splash-footer", false)
      // Start plays immediately with the default level-one hull, like the
      // upstream lander; the ship menu remains for respawns.
      handle_click(app, "spawn:fairmile_d")
    } else if arg == "back" {
      app.splash = true
      @client.show("menu", false)
    } else if arg == "nickname" {
      app.nickname_open = !app.nickname_open
      @client.set_value("nickname-input", app.alias)
      @client.toggle_class("nickname-row", "open", app.nickname_open)
    } else if arg == "save-nickname" {
      app.alias = @client.stored_alias(@client.value_of("nickname-input"))
      @client.storage_set("alias", app.alias)
      app.nickname_open = false
      @client.toggle_class("nickname-row", "open", false)
    }
    return
  }
  if kind == "spawn" {
    match find_type(arg) {
      Some(t) => {
        let attempts = app.ship_unlock_attempts.get(t).unwrap_or(0)
        let rank = match app.tuple.player.rank {
          Some(r) => r.get()
          None => 0
        }
        let position = match player_index(app) {
          Some(idx) => Some(app.world.entities.index(idx).transform.position)
          None => None
        }
        let outside_area = match position {
          Some(pos) => @sim.outside_strict_area(t, pos)
          None => false
        }
        if outside_area {
          return
        }
        if !@client.ship_unlock_complete(
            attempts,
            @client.ship_unlock_attempts_required(t, rank),
          ) {
          return
        }
        let cmd : @sim.SpawnCommand = {
          player_alias: Some(app.alias),
          entity_type: t,
        }
        ignore(
          app.world.apply_command(
            app.tuple.player.player_id,
            @sim.Command::CmdSpawn(cmd),
          ),
        )
        let max_level = @client.spawn_menu_level(app.tuple.player.score)
        app.upgrade_level = @client.clamp_upgrade_level(
          max_level,
          t.data().level,
          max_level,
        )
      }
      None => ()
    }
    return
  }
  if kind == "unlock" {
    match find_type(arg) {
      Some(t) => {
        let position = match player_index(app) {
          Some(idx) => Some(app.world.entities.index(idx).transform.position)
          None => None
        }
        let outside_area = match position {
          Some(pos) => @sim.outside_strict_area(t, pos)
          None => false
        }
        if !outside_area {
          let rank = match app.tuple.player.rank {
            Some(r) => r.get()
            None => 0
          }
          let required = @client.ship_unlock_attempts_required(t, rank)
          let attempts = app.ship_unlock_attempts.get(t).unwrap_or(0)
          if !@client.ship_unlock_complete(attempts, required) {
            app.ship_unlock_attempts[t] = @client.ship_attempt_after_click(
              attempts, required, false,
            )
          }
        }
      }
      None => ()
    }
    return
  }
  if kind == "spawnlevel" {
    let max_level = @client.spawn_menu_level(app.tuple.player.score)
    let delta = if arg == "prev" { -1 } else if arg == "next" { 1 } else { 0 }
    app.spawn_level = @client.shift_spawn_level(
      app.spawn_level,
      delta,
      max_level,
    )
    return
  }
  if kind == "upgradelevel" {
    let current_level = match player_index(app) {
      Some(idx) => app.world.entities.index(idx).entity_type.data().level
      None => 1
    }
    let max_level = @client.spawn_menu_level(app.tuple.player.score)
    let delta = if arg == "prev" { -1 } else if arg == "next" { 1 } else { 0 }
    app.upgrade_level = @client.clamp_upgrade_level(
      app.upgrade_level + delta,
      current_level,
      max_level,
    )
    return
  }
  if kind == "upgrade" {
    match find_type(arg) {
      Some(t) => {
        let cmd : @sim.UpgradeCommand = { entity_type: t, }
        ignore(
          app.world.apply_command(
            app.tuple.player.player_id,
            @sim.Command::CmdUpgrade(cmd),
          ),
        )
      }
      None => ()
    }
    return
  }
  if kind == "control" {
    if arg == "surface" {
      app.submerge = !app.submerge
    }
    if arg == "active" {
      app.active = !app.active
    }
    return
  }
  if kind == "weapon" {
    app.selected = arg
    app.selected_entity = find_type(arg)
    return
  }
  if kind == "dialog" {
    app.dialog = if arg == "close" {
      ""
    } else if app.dialog == arg {
      ""
    } else {
      arg
    }
    if @client.debug_flag("cdebug") {
      @client.debug_mark("dlg", app.dialog)
    }
    return
  }
  if kind == "setting" {
    if arg == "names" {
      app.show_names = !app.show_names
      @client.storage_set("names", if app.show_names { "1" } else { "0" })
    } else if arg == "fps" {
      app.show_fps = !app.show_fps
      @client.storage_set("fps", if app.show_fps { "1" } else { "0" })
    } else if arg == "antialias" {
      let is_mobile = @client.is_mobile_user_agent(@client.user_agent())
      let current = @client.selected_antialias(
        @client.storage_get("antialias"),
        is_mobile,
      )
      @client.storage_set("antialias", if current { "0" } else { "1" })
    } else if arg == "animations" {
      app.animations_enabled = !app.animations_enabled
      @client.storage_set(
        "animations",
        if app.animations_enabled {
          "1"
        } else {
          "0"
        },
      )
      if !app.animations_enabled {
        app.animations = []
      }
    } else if arg == "circle_hud" {
      app.circle_hud = !app.circle_hud
      @client.storage_set("circle_hud", if app.circle_hud { "1" } else { "0" })
    } else if arg == "waves" {
      app.dynamic_waves = !app.dynamic_waves
      @client.storage_set("waves", if app.dynamic_waves { "1" } else { "0" })
      app.background = @client.BackgroundRenderer::new(
        app.renderer.gl_handle(),
        app.dynamic_waves,
        false,
        false,
        app.shadows_enabled,
        @client.debug_flag("dynsh"),
      )
      app.background.upload_shadow(app.shadow_mask_size, app.shadow_bytes)
      app.height_uploaded = false
      app.detail_uploaded = false
    } else if arg == "close" {
      app.dialog = ""
    } else if arg == "shadows" {
      app.shadows_enabled = !app.shadows_enabled
      @client.storage_set(
        "shadows",
        if app.shadows_enabled {
          "1"
        } else {
          "0"
        },
      )
      app.background = @client.BackgroundRenderer::new(
        app.renderer.gl_handle(),
        app.dynamic_waves,
        false,
        @client.debug_flag("shadows"),
        app.shadows_enabled,
        @client.debug_flag("dynsh"),
      )
      app.background.upload_shadow(app.shadow_mask_size, app.shadow_bytes)
      app.height_uploaded = false
      app.detail_uploaded = false
    } else if arg == "music" {
      app.music_enabled = !app.music_enabled
      @client.storage_set("music", if app.music_enabled { "1" } else { "0" })
      if !app.music_enabled {
        @client.audio_stop_loop()
        @client.audio_music_stop_all()
        app.ocean_playing = false
        app.music_track = None
      }
    }
  }
}

///|
fn leaderboard_html(app : App) -> String {
  let out = StringBuilder::new()
  let rows : Array[(@sim.PlayerId, Int32, String)] = []
  for e in app.world.players.all() {
    rows.push(
      (e.0, e.1.score(), @client.player_label(e.0.is_bot(), e.1.alias())),
    )
  }
  for i = 0; i < rows.length(); i = i + 1 {
    for j = i + 1; j < rows.length(); j = j + 1 {
      if rows[j].1 > rows[i].1 {
        let tmp = rows[i]
        rows[i] = rows[j]
        rows[j] = tmp
      }
    }
  }
  let me = app.tuple.player.player_id
  let n = if rows.length() < 8 { rows.length() } else { 8 }
  let mut my_rank : Int32 = 0
  for i = 0; i < rows.length(); i = i + 1 {
    if rows[i].0 == me {
      my_rank = i + 1
    }
  }
  for i = 0; i < n; i = i + 1 {
    let is_me = rows[i].0 == me
    out.write_string(
      "<div class=\"lb-row" +
      (if is_me { " me" } else { "" }) +
      "\"><span class=\"lb-name\">" +
      (i + 1).to_string() +
      ". " +
      rows[i].2 +
      "</span><span class=\"lb-score\">" +
      rows[i].1.to_string() +
      "</span></div>",
    )
  }
  if my_rank > n && my_rank > 0 {
    out.write_string(
      "<div class=\"lb-row lb-sep\"><span class=\"lb-name\">…</span></div>",
    )
    out.write_string(
      "<div class=\"lb-row me\"><span class=\"lb-name\">" +
      my_rank.to_string() +
      ". " +
      @client.player_label(me.is_bot(), app.alias) +
      "</span><span class=\"lb-score\">" +
      app.world.get_player_view(app.tuple).score().to_string() +
      "</span></div>",
    )
  }
  out.write_string(
    "<div class=\"lb-total\">" +
    app.world.players.all().length().to_string() +
    " players</div>",
  )
  out.to_string()
}

///|
fn labels_html(app : App) -> String {
  let out = StringBuilder::new()
  let bw = Float::from_int(@client.canvas_width(app.canvas).max(1))
  let bh = Float::from_int(@client.canvas_height(app.canvas).max(1))
  let cw = Float::from_double(@client.canvas_rect_width(app.canvas))
  let ch = Float::from_double(@client.canvas_rect_height(app.canvas))
  let scale = @client.css_render_zoom(app.zoom, bw, cw)
  let chd = @client.canvas_rect_height(app.canvas)
  let mut bar_len = 0.12 * chd
  if bar_len < 24.0 {
    bar_len = 24.0
  }
  let mut bar_thick = 0.0075 * chd
  if bar_thick < 2.0 {
    bar_thick = 2.0
  }
  let force_bars = @client.debug_flag("hpall")
  if @client.debug_flag("ctdebug") {
    let mut boats = 0
    let mut wpns = 0
    let mut others = 0
    for c in app.world.get_player_view(app.tuple).contacts() {
      if c.entity_type() is Some(t) {
        if t.data().kind is @com.EntityKind::Boat {
          boats = boats + 1
        } else if t.data().kind is @com.EntityKind::Weapon {
          wpns = wpns + 1
        } else {
          others = others + 1
        }
      }
    }
    @client.debug_mark(
      "ct",
      "b=" +
      boats.to_string() +
      ",w=" +
      wpns.to_string() +
      ",o=" +
      others.to_string(),
    )
  }
  for c in app.world.get_player_view(app.tuple).contacts() {
    if c.entity_type() is None {
      continue
    }
    let data = c.data()
    let pos = c.transform().position
    let (sx, sy) = @client.world_to_css_screen(
      pos.x,
      pos.y,
      app.cam_x,
      app.cam_y,
      app.zoom,
      bw,
      bh,
      cw,
      ch,
    )
    let friendly = c.player_id() is Some(pid) &&
      pid == app.tuple.player.player_id
    if data.kind is @com.EntityKind::Boat {
      let dmg = c.damage()
      if force_bars || dmg.0 > 0 {
        let max_health = data.max_health().to_secs().to_double()
        let dmg_secs = dmg.to_secs().to_double()
        let mut health = if max_health > 0.0 {
          1.0 - dmg_secs / max_health
        } else {
          0.0
        }
        if health < 0.0 {
          health = 0.0
        }
        if health > 1.0 {
          health = 1.0
        }
        let color = if friendly { "#3aff8c" } else { "#ffffff" }
        out.write_string(
          "<span class=\"hp\" style=\"left:" +
          sx.to_int().to_string() +
          "px;top:" +
          (sy.to_double() - bar_thick - 24.0).to_int().to_string() +
          "px;width:" +
          bar_len.to_int().to_string() +
          "px;height:" +
          bar_thick.to_int().to_string() +
          "px\"><i style=\"width:" +
          (health * 100.0).to_int().to_string() +
          "%;background:" +
          color +
          "\"></i></span>",
        )
      }
      if app.show_names {
        let name = match c.player_id() {
          Some(id) =>
            match app.world.players.get(id) {
              Some(player) => @client.player_label(id.is_bot(), player.alias())
              None => @client.player_label(id.is_bot(), "")
            }
          None => "?"
        }
        out.write_string(
          "<div style=\"position:absolute;left:" +
          sx.to_int().to_string() +
          "px;top:" +
          (sy.to_int() - 46).to_string() +
          "px;transform:translate(-50%,0);color:" +
          (if friendly { "#3aff8c" } else { "#ffffff" }) +
          "\">" +
          name +
          "</div>",
        )
      }
    } else if data.kind
      is (@com.EntityKind::Weapon
      | @com.EntityKind::Decoy
      | @com.EntityKind::Aircraft) {
      let color = if friendly { "#3aff8c" } else { "#e74c3c" }
      let off = (data.radius * 1.2 * scale).to_double()
      let mut half_w = 0.012 * chd
      if half_w < 5.0 {
        half_w = 5.0
      }
      let mut height = 0.02 * chd
      if height < 9.0 {
        height = 9.0
      }
      out.write_string(
        "<span class=\"wpn\" style=\"left:" +
        sx.to_int().to_string() +
        "px;top:" +
        (sy.to_double() - off).to_int().to_string() +
        "px;border-left-width:" +
        half_w.to_int().to_string() +
        "px;border-right-width:" +
        half_w.to_int().to_string() +
        "px;border-top-width:" +
        height.to_int().to_string() +
        "px;border-top-color:" +
        color +
        "\"></span>",
      )
    }
  }
  out.to_string()
}

///|
fn chat_html(app : App) -> String {
  let out = StringBuilder::new()
  let n = if app.chat.length() < 6 { app.chat.length() } else { 6 }
  let start = app.chat.length() - n
  for i = start; i < app.chat.length(); i = i + 1 {
    out.write_string(app.chat[i] + "<br>")
  }
  out.to_string()
}

///|
fn play_clip_at(
  app : App,
  name : String,
  volume : Double,
  position : @com.Vec2,
) -> Unit {
  let half_width : Float = Float::from_int(@client.canvas_width(app.canvas)) /
    (2.0 * app.zoom)
  let pan = @client.audio_pan(position.x - app.cam_x, half_width)
  match @client.find_clip(name) {
    Some(c) =>
      @client.audio_play_panned(c.start, c.duration, volume, pan.to_double())
    None => ()
  }
}

///|
fn play_clip(name : String, volume : Double) -> Unit {
  match @client.find_clip(name) {
    Some(c) => @client.audio_play(c.start, c.duration, volume)
    None => ()
  }
}

///|
fn play_clip_delayed_at(
  app : App,
  name : String,
  volume : Double,
  delay : Double,
  position : @com.Vec2,
) -> Unit {
  let half_width : Float = Float::from_int(@client.canvas_width(app.canvas)) /
    (2.0 * app.zoom)
  let pan = @client.audio_pan(position.x - app.cam_x, half_width)
  match @client.find_clip(name) {
    Some(c) =>
      @client.audio_play_delayed_panned(
        c.start,
        c.duration,
        volume,
        delay,
        pan.to_double(),
      )
    None => ()
  }
}

///|
fn play_clip_delayed(name : String, volume : Double, delay : Double) -> Unit {
  match @client.find_clip(name) {
    Some(c) => @client.audio_play_delayed(c.start, c.duration, delay, volume)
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

///|
fn on_off(value : Bool) -> String {
  if value {
    "On"
  } else {
    "Off"
  }
}

///|

///|
fn setting_row(act : String, label : String, on : Bool) -> String {
  "<p><button class=\"setting-row\" data-act=\"setting:" +
  act +
  "\"><span class=\"setting-check\">" +
  (if on { "✓" } else { " " }) +
  "</span>" +
  label +
  "</button></p>"
}

///|
fn dialog_html(app : App) -> String {
  if app.dialog == "" {
    return ""
  }
  if app.dialog == "help" {
    return "<h2>Help</h2>" +
      "<h3>Basics</h3><p>Mk48.io is a naval combat game. You start off a small ship, and consume crates to increase your score (to level up your ship).</p>" +
      "<h3>Movement</h3><p>Left click and hold; right click and optionally hold; tap and hold on touch screens; or use WASD/arrow keys to move and 'x' to stop.</p>" +
      "<p>Once moving, the ship keeps moving. With mouse controls it turns towards the mouse; distance controls speed.</p>" +
      "<p>Scroll to zoom out for a better view.</p>" +
      "<h3>Ships</h3><p>Torpedo boats carry torpedoes and guns; corvettes and destroyers carry more weapons; cruisers sit between destroyers and battleships; battleships and dreadnoughts have powerful cannons; submarines travel underwater; hovercraft cross land; rams are built to collide; dredgers create and destroy land; icebreakers plow through ice; minelayers lay magnetic mines; carriers command aircraft.</p>" +
      "<p>Once you earn enough points, pick an upgrade from the top-middle of the screen.</p>" +
      "<h3>Weapons</h3><p>Weapons fire by clicking in the appropriate direction; Space or 'e' also fire. Torpedoes, missiles, rockets, rocket torpedoes, SAMs, gun turrets, depth charges, mines, aircraft and depositors all reload independently.</p>" +
      "<h3>Sensors</h3><p>Visual, radar and sonar detect different targets. Toggle active/passive with the 'z' key. Active sensors see further but may give away your position. Contacts at the edge of sensor range appear as arrows.</p>"
  }
  if app.dialog == "ships" {
    return @client.ships_dialog_html()
  }
  if app.dialog == "about" {
    return "<h2>About</h2>" +
      "<p>Mk48.io is a naval combat game created by Softbear, released under AGPL-3.0-or-later.</p>" +
      "<p>This is an unofficial single-player MoonBit port: simulation and client are written in MoonBit and compiled to JavaScript.</p>" +
      "<p>Upstream: <a href=\"https://mk48.io/\" target=\"_blank\" rel=\"noopener\">mk48.io</a><br/>" +
      "License: <a href=\"https://www.gnu.org/licenses/agpl-3.0.html\" target=\"_blank\" rel=\"noopener\">AGPL-3.0-or-later</a><br/>" +
      "Third-party notices: <a href=\"legal/THIRD_PARTY_NOTICES.md\" target=\"_blank\" rel=\"noopener\">MoonBit core (Apache-2.0) and bundled assets</a></p>" +
      "<p><button data-act=\"dialog:close\">Close</button></p>"
  }
  let close = "<p><button data-act=\"dialog:close\">Close</button></p>"
  if app.dialog == "settings" {
    return "<h2>Settings</h2>" +
      setting_row("names", "Names", app.show_names) +
      setting_row("fps", "FPS", app.show_fps) +
      setting_row("animations", "Animations", app.animations_enabled) +
      setting_row("circle_hud", "Circle HUD", app.circle_hud) +
      setting_row("waves", "Dynamic waves", app.dynamic_waves) +
      setting_row("shadows", "Shadows", app.shadows_enabled) +
      setting_row("music", "Music", app.music_enabled) +
      "<p><button data-act=\"setting:antialias\">Antialias (reload to apply)</button></p>" +
      "<p><button data-act=\"dialog:close\">Close</button></p>"
  }
  let out = StringBuilder::new()
  out.write_string("<h2>Ships</h2>")
  for t in @com.EntityType::all() {
    let d = t.data()
    if d.kind is @com.EntityKind::Boat {
      out.write_string(
        "<p>" +
        t.to_name() +
        " — Lv " +
        d.level.to_string() +
        " (" +
        d.length.to_int().to_string() +
        "m)</p>",
      )
    }
  }
  out.to_string()
}
