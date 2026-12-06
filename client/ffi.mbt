// Minimal WebGL2 / DOM bindings for the MoonBit client.

///|
pub extern "js" fn gl_reset_attributes(gl : WebGL2) -> Unit =
  #| (gl) => { for (let i = 0, n = gl.getParameter(gl.MAX_VERTEX_ATTRIBS); i < n; i++) gl.disableVertexAttribArray(i); }

///|
pub extern "js" fn gl_premultiplied_blend(gl : WebGL2) -> Unit =
  #| (gl) => { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); }
//
// Every function here is a thin wrapper over the browser API; all game logic
// stays in MoonBit (common/sim/client), and this file is the only place that
// knows about the host.

///|
type Canvas

///|
type WebGL2

///|
type GlHandle

///|
type ImageEl

///|
pub extern "js" fn canvas_by_id(id : String) -> Canvas =
  #| (id) => document.getElementById(id)

///|
pub extern "js" fn canvas_context(c : Canvas, antialias : Bool) -> WebGL2 =
  #| (c, antialias) => c.getContext("webgl2", { alpha: false, antialias, depth: true })

///|
pub extern "js" fn user_agent() -> String =
  #| () => navigator.userAgent || ""

///|
pub extern "js" fn canvas_width(c : Canvas) -> Int32 =
  #| (c) => c.width

///|
pub extern "js" fn canvas_height(c : Canvas) -> Int32 =
  #| (c) => c.height

///|
pub extern "js" fn canvas_resize(c : Canvas, w : Int32, h : Int32) -> Unit =
  #| (c, w, h) => { c.width = w; c.height = h }

///|
pub extern "js" fn viewport_backing_width() -> Int32 =
  #| () => Math.max(1, Math.round(window.innerWidth * (window.devicePixelRatio || 1)))

///|
pub extern "js" fn viewport_backing_height() -> Int32 =
  #| () => Math.max(1, Math.round(window.innerHeight * (window.devicePixelRatio || 1)))

///|
pub extern "js" fn now_ms() -> Double =
  #| () => performance.now()

///|
pub extern "js" fn raf(cb : (Double) -> Unit) -> Unit =
  #| (cb) => {
  #|   const loop = (t) => {
  #|     try {
  #|       cb(t)
  #|     } catch (e) {
  #|       if (!window.__mk48_frame_error) {
  #|         window.__mk48_frame_error = String((e && e.stack) || e)
  #|         console.error("mk48 frame error", e)
  #|       }
  #|       setTimeout(() => requestAnimationFrame(loop), 50)
  #|     }
  #|   }
  #|   requestAnimationFrame(loop)
  #| }

// ---------------------------------------------------------------- shaders

///|
pub extern "js" fn gl_create_shader(gl : WebGL2, kind : Int32) -> GlHandle =
  #| (gl, kind) => gl.createShader(kind)

///|
pub extern "js" fn gl_shader_source(
  gl : WebGL2,
  sh : GlHandle,
  src : String,
) -> Unit =
  #| (gl, sh, src) => gl.shaderSource(sh, src)

///|
pub extern "js" fn gl_compile_shader(gl : WebGL2, sh : GlHandle) -> Unit =
  #| (gl, sh) => gl.compileShader(sh)

///|
pub extern "js" fn gl_shader_ok(gl : WebGL2, sh : GlHandle) -> Bool =
  #| (gl, sh) => gl.getShaderParameter(sh, gl.COMPILE_STATUS)

///|
pub extern "js" fn gl_shader_log(gl : WebGL2, sh : GlHandle) -> String =
  #| (gl, sh) => String(gl.getShaderInfoLog(sh))

///|
pub extern "js" fn gl_create_program(gl : WebGL2) -> GlHandle =
  #| (gl) => gl.createProgram()

///|
pub extern "js" fn gl_attach(gl : WebGL2, p : GlHandle, sh : GlHandle) -> Unit =
  #| (gl, p, sh) => gl.attachShader(p, sh)

///|
pub extern "js" fn gl_bind_attrib(
  gl : WebGL2,
  p : GlHandle,
  index : Int32,
  name : String,
) -> Unit =
  #| (gl, p, index, name) => gl.bindAttribLocation(p, index, name)

///|
pub extern "js" fn gl_link(gl : WebGL2, p : GlHandle) -> Unit =
  #| (gl, p) => gl.linkProgram(p)

///|
pub extern "js" fn gl_program_ok(gl : WebGL2, p : GlHandle) -> Bool =
  #| (gl, p) => gl.getProgramParameter(p, gl.LINK_STATUS)

///|
pub extern "js" fn gl_program_log(gl : WebGL2, p : GlHandle) -> String =
  #| (gl, p) => String(gl.getProgramInfoLog(p))

///|
pub extern "js" fn gl_use(gl : WebGL2, p : GlHandle) -> Unit =
  #| (gl, p) => gl.useProgram(p)

///|
pub extern "js" fn gl_attrib(gl : WebGL2, p : GlHandle, name : String) -> Int32 =
  #| (gl, p, name) => gl.getAttribLocation(p, name)

///|
pub extern "js" fn gl_uniform(
  gl : WebGL2,
  p : GlHandle,
  name : String,
) -> GlHandle =
  #| (gl, p, name) => gl.getUniformLocation(p, name)

// ---------------------------------------------------------------- buffers

///|
pub extern "js" fn gl_buffer(gl : WebGL2) -> GlHandle =
  #| (gl) => gl.createBuffer()

///|
pub extern "js" fn gl_bind_buffer(gl : WebGL2, b : GlHandle) -> Unit =
  #| (gl, b) => gl.bindBuffer(gl.ARRAY_BUFFER, b)

///|
pub extern "js" fn gl_buffer_data_csv(gl : WebGL2, csv : String) -> Unit =
  #| (gl, csv) => {
  #|   const parts = csv.length === 0 ? [] : csv.split(",");
  #|   const a = new Float32Array(parts.length);
  #|   for (let i = 0; i < parts.length; i++) a[i] = +parts[i];
  #|   gl.bufferData(gl.ARRAY_BUFFER, a, gl.DYNAMIC_DRAW);
  #| }

///|
pub extern "js" fn gl_attrib_pointer(
  gl : WebGL2,
  loc : Int32,
  size : Int32,
  stride : Int32,
  offset : Int32,
) -> Unit =
  #| (gl, loc, size, stride, offset) => {
  #|   gl.enableVertexAttribArray(loc);
  #|   gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride * 4, offset * 4);
  #| }

// ---------------------------------------------------------------- textures

///|
pub extern "js" fn gl_texture(gl : WebGL2) -> GlHandle =
  #| (gl) => gl.createTexture()

///|
pub extern "js" fn gl_bind_texture(gl : WebGL2, t : GlHandle) -> Unit =
  #| (gl, t) => gl.bindTexture(gl.TEXTURE_2D, t)

///|
pub extern "js" fn gl_texture_from_image(gl : WebGL2, img : ImageEl) -> Unit =
  #| (gl, img) => {
  #|   gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  #|   gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  #|   gl.generateMipmap(gl.TEXTURE_2D);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  #| }

///|
pub extern "js" fn image_by_id(id : String) -> ImageEl =
  #| (id) => document.getElementById(id)

///|
pub extern "js" fn image_ready(img : ImageEl) -> Bool =
  #| (img) => img.complete && img.naturalWidth > 0

// ---------------------------------------------------------------- uniforms

///|
pub extern "js" fn gl_uniform2f(
  gl : WebGL2,
  loc : GlHandle,
  x : Double,
  y : Double,
) -> Unit =
  #| (gl, loc, x, y) => gl.uniform2f(loc, x, y)

///|
pub extern "js" fn gl_uniform1f(
  gl : WebGL2,
  loc : GlHandle,
  x : Double,
) -> Unit =
  #| (gl, loc, x) => gl.uniform1f(loc, x)

///|
pub extern "js" fn gl_uniform4f(
  gl : WebGL2,
  loc : GlHandle,
  x : Double,
  y : Double,
  z : Double,
  w : Double,
) -> Unit =
  #| (gl, loc, x, y, z, w) => gl.uniform4f(loc, x, y, z, w)

///|
pub extern "js" fn gl_uniform1i(gl : WebGL2, loc : GlHandle, x : Int32) -> Unit =
  #| (gl, loc, x) => gl.uniform1i(loc, x)

// ---------------------------------------------------------------- state

///|
pub extern "js" fn gl_viewport(gl : WebGL2, w : Int32, h : Int32) -> Unit =
  #| (gl, w, h) => gl.viewport(0, 0, w, h)

///|
pub extern "js" fn gl_clear(
  gl : WebGL2,
  r : Double,
  g : Double,
  b : Double,
) -> Unit =
  #| (gl, r, g, b) => {
  #|   gl.clearColor(r, g, b, 1.0);
  #|   gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  #| }

///|
pub extern "js" fn gl_blend(gl : WebGL2) -> Unit =
  #| (gl) => {
  #|   gl.enable(gl.BLEND);
  #|   gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  #| }

///|
pub extern "js" fn gl_draw_arrays(
  gl : WebGL2,
  first : Int32,
  count : Int32,
) -> Unit =
  #| (gl, first, count) => {
  #|   gl.drawArrays(gl.TRIANGLES, first, count);
  #| }

///|
pub extern "js" fn gl_vertex_count_const() -> Int32 =
  #| () => 0

///|
pub extern "js" fn window_width() -> Int32 =
  #| () => window.innerWidth

///|
pub extern "js" fn window_height() -> Int32 =
  #| () => window.innerHeight

///|
pub extern "js" fn handle_is_null(h : GlHandle) -> Bool =
  #| (h) => h === null

///|
pub extern "js" fn gl_texture_from_bytes(
  gl : WebGL2,
  w : Int32,
  h : Int32,
  data : Bytes,
) -> Unit =
  #| (gl, w, h, data) => {
  #|   gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  #| }

// ---------------------------------------------------------------- input

///|
pub extern "js" fn mouse_x() -> Double =
  #| () => window.__mk48_mouse_x || 0

///|
pub extern "js" fn mouse_y() -> Double =
  #| () => window.__mk48_mouse_y || 0

///|
pub extern "js" fn set_mouse_position(x : Double, y : Double) -> Unit =
  #| (x, y) => { window.__mk48_mouse_x = x; window.__mk48_mouse_y = y; window.__mk48_touch_position_valid = true; }

///|
pub extern "js" fn mouse_inside_game(canvas : Canvas) -> Bool =
  #| (canvas) => {
  #|   if (canvas.matches(":hover")) return true;
  #|   const x = window.__mk48_mouse_x;
  #|   const y = window.__mk48_mouse_y;
  #|   if (typeof x !== "number" || typeof y !== "number") return false;
  #|   const r = canvas.getBoundingClientRect();
  #|   return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  #| }

///|
pub extern "js" fn document_focused() -> Bool =
  #| () => document.hasFocus() || document.visibilityState === "visible"

///|
pub extern "js" fn touch_position_valid() -> Bool =
  #| () => !!window.__mk48_touch_position_valid

///|
pub extern "js" fn canvas_rect_x(canvas : Canvas) -> Double =
  #| (canvas) => canvas.getBoundingClientRect().x

///|
pub extern "js" fn canvas_rect_y(canvas : Canvas) -> Double =
  #| (canvas) => canvas.getBoundingClientRect().y

///|
pub extern "js" fn canvas_rect_width(canvas : Canvas) -> Double =
  #| (canvas) => canvas.getBoundingClientRect().width

///|
pub extern "js" fn canvas_rect_height(canvas : Canvas) -> Double =
  #| (canvas) => canvas.getBoundingClientRect().height

///|

///|
pub extern "js" fn set_touch_right_down(down : Bool) -> Unit =
  #| (down) => { window.__mk48_touch_right_down = down; }

///|
pub extern "js" fn mouse_right_down() -> Bool =
  #| () => (!!window.__mk48_buttons && !!window.__mk48_buttons[2]) || !!window.__mk48_touch_right_down

///|
pub extern "js" fn primary_touch_active() -> Bool =
  #| () => window.__mk48_primary_touch_id !== null && window.__mk48_primary_touch_id !== undefined

///|
pub extern "js" fn primary_touch_down_at() -> Double =
  #| () => window.__mk48_primary_touch_down_at || 0

///|
pub extern "js" fn set_touch_holding_control(held : Bool) -> Unit =
  #| (held) => { window.__mk48_touch_holding_control = held; }

///|
pub extern "js" fn mouse_holding_control() -> Bool =
  #| () => (!!window.__mk48_buttons && !!window.__mk48_buttons[2]) || !!window.__mk48_touch_right_down || !!window.__mk48_touch_holding_control || (!!window.__mk48_mouse_down && !window.__mk48_primary_touch_id && performance.now() - window.__mk48_down_at > 180)

///|
pub extern "js" fn take_left_click() -> Bool =
  #| () => { const value = !!window.__mk48_left_click; window.__mk48_left_click = false; return value; }

///|
pub extern "js" fn take_touch_click() -> Bool =
  #| () => { const value = !!window.__mk48_touch_click; window.__mk48_touch_click = false; return value; }

///|
pub extern "js" fn key_pressed(code : String) -> Bool =
  #| (code) => { const value = !!window.__mk48_pressed && !!window.__mk48_pressed[code]; if (window.__mk48_pressed) window.__mk48_pressed[code] = false; return value; }

///|
pub extern "js" fn key_down(code : String) -> Bool =
  #| (code) => !!window.__mk48_keys && !!window.__mk48_keys[code]

///|
pub extern "js" fn key_down_at(code : String) -> Double =
  #| (code) => window.__mk48_keys && window.__mk48_keys[code] && window.__mk48_key_down_at ? window.__mk48_key_down_at[code] : -1

// ---------------------------------------------------------------- dom

///|
pub extern "js" fn set_text(id : String, text : String) -> Unit =
  #| (id, text) => { const e = document.getElementById(id); if (e) e.textContent = text; }

///|
/// Builds the terrain colour texture straight from a CSV of heights (metres).
/// Sampling and colouring are pure data prep; the terrain itself lives in
/// common/terrain.mbt.
pub extern "js" fn gl_terrain_from_csv(
  gl : WebGL2,
  size : Int32,
  csv : String,
) -> Unit =
  #| (gl, size, csv) => {
  #|   const parts = csv.split(",");
  #|   const data = new Uint8Array(size * size * 4);
  #|   for (let i = 0; i < size * size; i++) {
  #|     const alt = +parts[i] || -100;
  #|     let r = 14, g = 43, b = 74;
  #|     if (alt >= -1) {
  #|       if (alt < 4) { r = 196; g = 178; b = 120; }
  #|       else if (alt < 30) { r = 96; g = 122; b = 70; }
  #|       else { r = 120; g = 120; b = 112; }
  #|     } else if (alt > -60) {
  #|       const t = (alt + 60) / 59;
  #|       r = 14 + t * 20; g = 43 + t * 40; b = 74 + t * 40;
  #|     }
  #|     data[i * 4] = r; data[i * 4 + 1] = g; data[i * 4 + 2] = b; data[i * 4 + 3] = 255;
  #|   }
  #|   gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  #| }

///|
/// Registers the browser input listeners once (mouse/keys are read by the loop).
pub extern "js" fn install_input() -> Unit =
  #| () => {
  #|   if (window.__mk48_input) return;
  #|   window.__mk48_input = true;
  #|   window.__mk48_keys = {};
  #|   window.__mk48_key_down_at = {};
  #|   window.__mk48_pressed = {};
  #|   window.__mk48_buttons = {};
  #|   window.__mk48_left_click = false;
  #|   window.__mk48_down_at = 0;
  #|   window.__mk48_down_x = 0;
  #|   window.__mk48_down_y = 0;
  #|   window.__mk48_down_on_canvas = false;
  #|   window.addEventListener("keydown", (e) => {
  #|     if (e.target && (e.target.matches("input,textarea,select") || e.target.isContentEditable)) return;
  #|     if (!window.__mk48_keys[e.code]) {
  #|       window.__mk48_pressed[e.code] = true;
  #|       window.__mk48_key_down_at[e.code] = performance.now() / 1000;
  #|     }
  #|     window.__mk48_keys[e.code] = true;
  #|     if (e.code === "Space") e.preventDefault();
  #|   });
  #|   window.addEventListener("keyup", (e) => { window.__mk48_keys[e.code] = false; });
  #|   window.addEventListener("mousedown", (e) => {
  #|     if (e.target.id !== "game" || e.button < 0 || e.button > 2) return;
  #|     window.__mk48_mouse_x = e.clientX; window.__mk48_mouse_y = e.clientY;
  #|     window.__mk48_buttons[e.button] = true;
  #|     if (e.button === 0) {
  #|       window.__mk48_down_on_canvas = true;
  #|       window.__mk48_mouse_down = true;
  #|       window.__mk48_left_click = false;
  #|       window.__mk48_down_at = performance.now();
  #|       window.__mk48_down_x = e.clientX; window.__mk48_down_y = e.clientY;
  #|     }
  #|     if (e.button === 2) { window.__mk48_mouse_x = e.clientX; window.__mk48_mouse_y = e.clientY; }
  #|   });
  #|   window.addEventListener("mouseup", (e) => {
  #|     if (e.button < 0 || e.button > 2) return;
  #|     window.__mk48_buttons[e.button] = false;
  #|     if (e.button === 0 && window.__mk48_down_on_canvas && e.target.id === "game") {
  #|       window.__mk48_down_on_canvas = false;
  #|       window.__mk48_mouse_down = false;
  #|       window.__mk48_mouse_x = e.clientX; window.__mk48_mouse_y = e.clientY;
  #|       const elapsed = performance.now() - window.__mk48_down_at;
  #|       if (elapsed <= 180) window.__mk48_left_click = true;
  #|     }
  #|     if (e.button === 2) { window.__mk48_mouse_x = e.clientX; window.__mk48_mouse_y = e.clientY; }
  #|   });
  #|   window.addEventListener("mousemove", (e) => {
  #|     if (!e.target || e.target.id !== "game") return;
  #|     window.__mk48_mouse_x = e.clientX;
  #|     window.__mk48_mouse_y = e.clientY;
  #|   });
  #|   document.getElementById("game").addEventListener("mouseleave", () => { if (window.__mk48_touch_events) window.__mk48_touch_events.push(0, 0); window.__mk48_touch_position_valid = false; window.__mk48_primary_touch_id = null; window.__mk48_touch_right_down = false; window.__mk48_touch_click = false; window.__mk48_primary_left_overridden = false; window.__mk48_buttons = {}; window.__mk48_mouse_down = false; window.__mk48_down_on_canvas = false; window.__mk48_left_click = false; });
  #|   window.addEventListener("blur", () => { if (window.__mk48_touch_events) window.__mk48_touch_events.push(0, 0); window.__mk48_touch_position_valid = false; window.__mk48_primary_touch_id = null; window.__mk48_touch_right_down = false; window.__mk48_touch_click = false; window.__mk48_primary_left_overridden = false; window.__mk48_keys = {}; window.__mk48_pressed = {}; window.__mk48_buttons = {}; window.__mk48_mouse_down = false; window.__mk48_down_on_canvas = false; window.__mk48_left_click = false; });
  #|   window.__mk48_wheel_events = [];
  #|   window.addEventListener("wheel", (e) => {
  #|     const onGame = e.target && e.target.id === "game";
  #|     if (onGame) e.preventDefault();
  #|     window.__mk48_wheel_events.push(e.deltaY, onGame ? 1 : 0);
  #|   }, { passive: false });
  #|   window.addEventListener("contextmenu", (e) => { if (e.target && e.target.id === "game") e.preventDefault(); });
  #| }

///|
/// Publishes a small state string for automated (CDP) checks.
pub extern "js" fn set_state(s : String) -> Unit =
  #| (s) => { window.__mk48_state = s; }

///|
pub extern "js" fn take_wheel_events() -> FixedArray[Double] =
  #| () => { const v = window.__mk48_wheel_events || []; window.__mk48_wheel_events = []; return Float64Array.from(v); }

///|
pub extern "js" fn set_html(id : String, html : String) -> Unit =
  #| (id, html) => { const e = document.getElementById(id); if (e && e.innerHTML !== html) e.innerHTML = html; }

///|
pub extern "js" fn restart_css_animation(id : String) -> Unit =
  #| (id) => { const e = document.getElementById(id); if (!e) return; e.style.animation = "none"; void e.offsetWidth; e.style.animation = ""; }

///|
pub extern "js" fn show(id : String, visible : Bool) -> Unit =
  #| (id, visible) => { const e = document.getElementById(id); if (e) e.style.display = visible ? "" : "none"; }

///|
pub extern "js" fn install_clicks() -> Unit =
  #| () => {
  #|   if (window.__mk48_clicks) return;
  #|   window.__mk48_clicks = [];
  #|   const push = (act) => { if (act) window.__mk48_clicks.push(act); };
  #|   const findAct = (target) =>
  #|     target && target.closest ? target.closest("[data-act]") : null;
  #|   let pressed = null;
  #|   document.addEventListener("pointerdown", (e) => {
  #|     if (e.isPrimary === false) return;
  #|     const el = findAct(e.target);
  #|     pressed = el
  #|       ? { act: el.getAttribute("data-act"), x: e.clientX, y: e.clientY, t: Date.now() }
  #|       : null;
  #|   }, true);
  #|   document.addEventListener("pointerup", (e) => {
  #|     if (!pressed || e.isPrimary === false) { pressed = null; return; }
  #|     const dx = e.clientX - pressed.x;
  #|     const dy = e.clientY - pressed.y;
  #|     if (dx * dx + dy * dy <= 100 && Date.now() - pressed.t < 2000) {
  #|       push(pressed.act);
  #|       window.__mk48_last_pointer_act = { act: pressed.act, t: Date.now() };
  #|     }
  #|     pressed = null;
  #|   }, true);
  #|   document.addEventListener("pointercancel", () => { pressed = null; }, true);
  #|   document.addEventListener("click", (e) => {
  #|     const el = findAct(e.target);
  #|     if (!el) return;
  #|     const act = el.getAttribute("data-act");
  #|     const last = window.__mk48_last_pointer_act;
  #|     if (last && last.act === act && Date.now() - last.t < 250) return;
  #|     push(act);
  #|   });
  #| }

///|
pub extern "js" fn take_click() -> String =
  #| () => { const q = window.__mk48_clicks; return q && q.length ? q.shift() : ""; }

///|
pub extern "js" fn value_of(id : String) -> String =
  #| (id) => { const e = document.getElementById(id); return e ? e.value : ""; }

///|
pub extern "js" fn gl_read_pixels_avg(
  gl : WebGL2,
  w : Int32,
  h : Int32,
) -> String =
  #| (gl, w, h) => {
  #|   const px = new Uint8Array(4);
  #|   let r = 0, g = 0, b = 0, n = 0;
  #|   for (let y = 0; y < 4; y++) {
  #|     for (let x = 0; x < 4; x++) {
  #|       gl.readPixels(Math.floor((x + 0.5) * w / 4), Math.floor((y + 0.5) * h / 4), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  #|       r += px[0]; g += px[1]; b += px[2]; n++;
  #|     }
  #|   }
  #|   return Math.round(r / n) + "," + Math.round(g / n) + "," + Math.round(b / n);
  #| }

///|
pub extern "js" fn gl_error(gl : WebGL2) -> Int32 =
  #| (gl) => gl.getError()

///|
pub extern "js" fn gl_clear_errors(gl : WebGL2) -> Unit =
  #| (gl) => { while (gl.getError() !== gl.NO_ERROR) {} }

///|
pub extern "js" fn debug_flag(name : String) -> Bool =
  #| (name) => typeof location !== "undefined" && new URLSearchParams(location.search).has(name)

///|
pub extern "js" fn debug_mark(name : String, value : String) -> Unit =
  #| (name, value) => { document.body.dataset[name] = value; }

///|
pub extern "js" fn toggle_class(id : String, cls : String, on : Bool) -> Unit =
  #| (id, cls, on) => { const e = document.getElementById(id); if (e) e.classList.toggle(cls, on); }

///|
pub extern "js" fn set_value(id : String, v : String) -> Unit =
  #| (id, v) => { const e = document.getElementById(id); if (e) e.value = v; }

///|
pub extern "js" fn install_chat() -> Unit =
  #| () => {
  #|   if (window.__mk48_chat) return;
  #|   window.__mk48_chat = true;
  #|   window.__mk48_enter = false;
  #|   window.addEventListener("keydown", (e) => {
  #|     const input = document.getElementById("chat-input");
  #|     if (e.code !== "Enter" || !input) return;
  #|     const dialog = document.getElementById("dialog");
  #|     if (dialog && getComputedStyle(dialog).display !== "none") return;
  #|     const ae = document.activeElement;
  #|     if (ae && (ae.tagName === "BUTTON" || ae.tagName === "A" ||
  #|         (ae.closest && ae.closest("[data-act]")))) return;
  #|     if (ae !== input) { input.focus(); }
  #|     else { window.__mk48_enter = true; e.preventDefault(); }
  #|   });
  #| }

///|
pub extern "js" fn take_enter() -> Bool =
  #| () => { const v = window.__mk48_enter; window.__mk48_enter = false; return !!v; }

///|
pub extern "js" fn storage_get(key : String) -> String =
  #| (key) => { try { return localStorage.getItem(key) || ""; } catch (e) { return ""; } }

///|
pub extern "js" fn storage_set(key : String, v : String) -> Unit =
  #| (key, v) => { try { localStorage.setItem(key, v); } catch (e) {} }

// ---------------------------------------------------------------- touch

///|
pub extern "js" fn take_touch_events() -> FixedArray[Double] =
  #| () => { const v = window.__mk48_touch_events || []; window.__mk48_touch_events = []; return Float64Array.from(v); }

///|
pub extern "js" fn install_touch() -> Unit =
  #| () => {
  #|   if (window.__mk48_touch) return;
  #|   window.__mk48_touch = true;
  #|   window.__mk48_primary_touch_id = null;
  #|   window.__mk48_primary_touch_down_at = 0;
  #|   window.__mk48_touch_click = false;
  #|   window.__mk48_touch_events = [];
  #|   const game = document.getElementById("game");
  #|   const set = (t) => { window.__mk48_mouse_x = t.clientX; window.__mk48_mouse_y = t.clientY; };
  #|   const queueTargetTouches = (e, primaryOverrideEvent = false) => {
  #|     const touches = e.targetTouches;
  #|     window.__mk48_touch_events.push(touches.length);
  #|     for (const touch of touches) window.__mk48_touch_events.push(touch.identifier, touch.clientX, touch.clientY);
  #|     window.__mk48_touch_events.push(primaryOverrideEvent ? 1 : 0);
  #|   };
  #|   const onTouchStart = (e) => {
  #|     let primaryOverrideEvent = false;
  #|     for (const touch of e.changedTouches) {
  #|       if (window.__mk48_primary_touch_id === null) {
  #|         window.__mk48_primary_touch_id = touch.identifier;
  #|         window.__mk48_primary_touch_down_at = performance.now();
  #|         window.__mk48_touch_click = false;
  #|       } else if (e.targetTouches.length > 1 && Array.from(e.targetTouches).some((t) => t.identifier === window.__mk48_primary_touch_id)) {
  #|         primaryOverrideEvent = true;
  #|       }
  #|     }
  #|     for (const touch of e.targetTouches) if (touch.identifier === window.__mk48_primary_touch_id) { set(touch); window.__mk48_mouse_down = true; }
  #|     queueTargetTouches(e, primaryOverrideEvent);
  #|     if (!document.getElementById("chat-input") || document.activeElement !== document.getElementById("chat-input")) e.preventDefault();
  #|   };
  #|   const onTouchMove = (e) => {
  #|     for (const touch of e.targetTouches) if (touch.identifier === window.__mk48_primary_touch_id) set(touch);
  #|     queueTargetTouches(e);
  #|   };
  #|   const end_primary_touch = (e) => {
  #|     for (const touch of e.changedTouches) {
  #|       if (touch.identifier === window.__mk48_primary_touch_id) {
  #|         if (e.type === "touchend" && performance.now() - window.__mk48_primary_touch_down_at <= 180) {
  #|           window.__mk48_touch_click = true;
  #|         }
  #|         window.__mk48_primary_touch_id = null;
  #|         window.__mk48_mouse_down = false;
  #|       }
  #|     }
  #|     queueTargetTouches(e);
  #|   };
  #|   if (game) {
  #|     game.addEventListener("touchstart", onTouchStart, { passive: false });
  #|     game.addEventListener("touchmove", onTouchMove, { passive: true });
  #|     game.addEventListener("touchend", end_primary_touch);
  #|     game.addEventListener("touchcancel", end_primary_touch);
  #|   }
  #| }

// ---------------------------------------------------------------- audio

///|
pub extern "js" fn audio_init(src : String) -> Unit =
  #| (src) => {
  #|   if (window.__mk48_audio_ctx) return;
  #|   const Ctx = window.AudioContext || window.webkitAudioContext;
  #|   if (!Ctx) return;
  #|   const ctx = new Ctx();
  #|   window.__mk48_audio_ctx = ctx;
  #|   window.__mk48_audio_ready = false;
  #|   fetch(src)
  #|     .then((r) => r.arrayBuffer())
  #|     .then((b) => ctx.decodeAudioData(b))
  #|     .then((buf) => { window.__mk48_audio_buf = buf; window.__mk48_audio_ready = true; })
  #|     .catch(() => {});
  #|   const resume = () => { if (ctx.state === "suspended") ctx.resume(); };
  #|   window.addEventListener("pointerdown", resume);
  #|   window.addEventListener("keydown", resume);
  #| }

///|
pub extern "js" fn audio_ready() -> Bool =
  #| () => !!window.__mk48_audio_ready

///|
pub extern "js" fn audio_context_running() -> Bool =
  #| () => !!window.__mk48_audio_ctx && window.__mk48_audio_ctx.state === "running"

///|
pub extern "js" fn audio_loop_playing() -> Bool =
  #| () => {
  #|   const src = window.__mk48_ocean_src;
  #|   return !!src && src.playbackState !== 3;
  #| }

///|
pub extern "js" fn audio_loop(
  start : Double,
  duration : Double,
  volume : Double,
) -> Unit =
  #| (start, duration, volume) => {
  #|   const ctx = window.__mk48_audio_ctx;
  #|   const buf = window.__mk48_audio_buf;
  #|   if (!ctx || !buf) return;
  #|   if (window.__mk48_ocean_src) {
  #|     try { window.__mk48_ocean_src.stop(); } catch (e) {}
  #|     window.__mk48_ocean_src = null;
  #|   }
  #|   const src = ctx.createBufferSource();
  #|   src.buffer = buf;
  #|   src.loop = true;
  #|   src.loopStart = start;
  #|   src.loopEnd = start + duration;
  #|   const gain = ctx.createGain();
  #|   gain.gain.value = Math.min(1, volume);
  #|   src.connect(gain).connect(ctx.destination);
  #|   try { src.start(0, start); } catch (e) {}
  #|   window.__mk48_ocean_src = src;
  #|   window.__mk48_ocean_gain = gain;
  #| }

///|
pub extern "js" fn audio_play_delayed_panned(
  start : Double,
  duration : Double,
  volume : Double,
  delay : Double,
  pan : Double,
) -> Unit =
  #| (start, duration, volume, delay, pan) => {
  #|   const ctx = window.__mk48_audio_ctx;
  #|   const buf = window.__mk48_audio_buf;
  #|   if (!ctx || !buf || volume <= 0.01) return;
  #|   const src = ctx.createBufferSource();
  #|   src.buffer = buf;
  #|   const gain = ctx.createGain();
  #|   gain.gain.value = Math.min(1, volume);
  #|   let node = gain;
  #|   if (ctx.createStereoPanner) {
  #|     const panner = ctx.createStereoPanner();
  #|     panner.pan.value = Math.max(-1, Math.min(1, pan));
  #|     gain.connect(panner);
  #|     node = panner;
  #|   }
  #|   src.connect(gain);
  #|   node.connect(ctx.destination);
  #|   try { src.start(ctx.currentTime + Math.max(0, delay), start, duration); } catch (e) {}
  #| }

///|
pub extern "js" fn audio_music_play(
  name : String,
  start : Double,
  duration : Double,
  volume : Double,
) -> Unit =
  #| (name, start, duration, volume) => {
  #|   const ctx = window.__mk48_audio_ctx;
  #|   const buf = window.__mk48_audio_buf;
  #|   if (!ctx || !buf) return;
  #|   if (!window.__mk48_music) window.__mk48_music = {};
  #|   const old = window.__mk48_music[name];
  #|   if (old) { try { old.src.stop(); } catch (e) {} }
  #|   const src = ctx.createBufferSource();
  #|   src.buffer = buf;
  #|   const gain = ctx.createGain();
  #|   gain.gain.value = Math.min(1, volume);
  #|   src.connect(gain).connect(ctx.destination);
  #|   const rec = { src, gain };
  #|   window.__mk48_music[name] = rec;
  #|   src.onended = () => { if (window.__mk48_music[name] === rec) delete window.__mk48_music[name]; };
  #|   try { src.start(0, start, duration); } catch (e) {}
  #| }

///|
pub extern "js" fn audio_music_stop_all() -> Unit =
  #| () => {
  #|   const tracks = window.__mk48_music || {};
  #|   for (const key of Object.keys(tracks)) {
  #|     try { tracks[key].src.stop(); } catch (e) {}
  #|   }
  #|   window.__mk48_music = {};
  #| }

///|
pub extern "js" fn audio_music_stop(name : String) -> Unit =
  #| (name) => {
  #|   const rec = window.__mk48_music && window.__mk48_music[name];
  #|   if (!rec) return;
  #|   try { rec.src.stop(); } catch (e) {}
  #|   delete window.__mk48_music[name];
  #| }

///|
pub extern "js" fn audio_stop_loop() -> Unit =
  #| () => {
  #|   if (window.__mk48_ocean_src) {
  #|     try { window.__mk48_ocean_src.stop(); } catch (e) {}
  #|     window.__mk48_ocean_src = null;
  #|   }
  #|   window.__mk48_ocean_gain = null;
  #| }

///|
pub extern "js" fn audio_play(
  start : Double,
  duration : Double,
  volume : Double,
) -> Unit =
  #| (start, duration, volume) => {
  #|   const ctx = window.__mk48_audio_ctx;
  #|   const buf = window.__mk48_audio_buf;
  #|   if (!ctx || !buf || volume <= 0.01) return;
  #|   const src = ctx.createBufferSource();
  #|   src.buffer = buf;
  #|   const gain = ctx.createGain();
  #|   gain.gain.value = Math.min(1, volume);
  #|   src.connect(gain).connect(ctx.destination);
  #|   try { src.start(0, start, duration); } catch (e) {}
  #| }

///|
pub extern "js" fn audio_play_panned(
  start : Double,
  duration : Double,
  volume : Double,
  pan : Double,
) -> Unit =
  #| (start, duration, volume, pan) => {
  #|   const ctx = window.__mk48_audio_ctx;
  #|   const buf = window.__mk48_audio_buf;
  #|   if (!ctx || !buf || volume <= 0.01) return;
  #|   const src = ctx.createBufferSource();
  #|   src.buffer = buf;
  #|   const gain = ctx.createGain();
  #|   gain.gain.value = Math.min(1, volume);
  #|   let node = gain;
  #|   if (ctx.createStereoPanner) {
  #|     const panner = ctx.createStereoPanner();
  #|     panner.pan.value = Math.max(-1, Math.min(1, pan));
  #|     gain.connect(panner);
  #|     node = panner;
  #|   }
  #|   src.connect(gain);
  #|   node.connect(ctx.destination);
  #|   try { src.start(0, start, duration); } catch (e) {}
  #| }

///|
pub extern "js" fn audio_play_delayed(
  start : Double,
  duration : Double,
  volume : Double,
  delay : Double,
) -> Unit =
  #| (start, duration, volume, delay) => {
  #|   const ctx = window.__mk48_audio_ctx;
  #|   const buf = window.__mk48_audio_buf;
  #|   if (!ctx || !buf || volume <= 0.01) return;
  #|   const src = ctx.createBufferSource();
  #|   src.buffer = buf;
  #|   const gain = ctx.createGain();
  #|   gain.gain.value = Math.min(1, volume);
  #|   src.connect(gain).connect(ctx.destination);
  #|   try { src.start(ctx.currentTime + Math.max(0, delay), start, duration); } catch (e) {}
  #| }

///|
pub extern "js" fn gl_depth_texture(gl : WebGL2, size : Int32) -> GlHandle =
  #| (gl, size) => {
  #|   const tex = gl.createTexture();
  #|   gl.bindTexture(gl.TEXTURE_2D, tex);
  #|   gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, size, size, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
  #|   return tex;
  #| }

///|
pub extern "js" fn gl_null_handle() -> GlHandle =
  #| () => null

///|
pub extern "js" fn gl_framebuffer(gl : WebGL2) -> GlHandle =
  #| (gl) => gl.createFramebuffer()

///|

///|
pub extern "js" fn gl_color_texture(gl : WebGL2, size : Int32) -> GlHandle =
  #| (gl, size) => {
  #|   const tex = gl.createTexture();
  #|   gl.bindTexture(gl.TEXTURE_2D, tex);
  #|   gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  #|   return tex;
  #| }

///|
pub extern "js" fn gl_read_color(gl : WebGL2) -> Unit =
  #| (gl) => gl.readBuffer(gl.COLOR_ATTACHMENT0)

///|
pub extern "js" fn gl_draw_color(gl : WebGL2) -> Unit =
  #| (gl) => gl.drawBuffers([gl.COLOR_ATTACHMENT0])

///|
pub extern "js" fn gl_framebuffer_color(
  gl : WebGL2,
  fb : GlHandle,
  tex : GlHandle,
) -> Unit =
  #| (gl, fb, tex) => {
  #|   gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  #|   gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  #| }

///|
pub extern "js" fn gl_framebuffer_depth(
  gl : WebGL2,
  fb : GlHandle,
  tex : GlHandle,
) -> Unit =
  #| (gl, fb, tex) => {
  #|   gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  #|   gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex, 0);
  #|   gl.drawBuffers([gl.NONE]);
  #|   gl.readBuffer(gl.NONE);
  #| }

///|
pub extern "js" fn gl_check_framebuffer(gl : WebGL2) -> Bool =
  #| (gl) => gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE

///|
pub extern "js" fn gl_bind_framebuffer(gl : WebGL2, fb : GlHandle) -> Unit =
  #| (gl, fb) => gl.bindFramebuffer(gl.FRAMEBUFFER, fb)

///|
pub extern "js" fn gl_depth_mask(gl : WebGL2, on : Bool) -> Unit =
  #| (gl, on) => gl.depthMask(on)

///|
pub extern "js" fn gl_depth_test(gl : WebGL2, on : Bool) -> Unit =
  #| (gl, on) => { if (on) gl.enable(gl.DEPTH_TEST); else gl.disable(gl.DEPTH_TEST); }

///|
pub extern "js" fn gl_clear_depth(gl : WebGL2) -> Unit =
  #| (gl) => gl.clear(gl.DEPTH_BUFFER_BIT)

///|
pub extern "js" fn gl_uniform_mat4(
  gl : WebGL2,
  loc : GlHandle,
  csv : String,
) -> Unit =
  #| (gl, loc, csv) => {
  #|   const p = csv.split(",");
  #|   const m = new Float32Array(16);
  #|   for (let i = 0; i < 16; i++) m[i] = +p[i];
  #|   gl.uniformMatrix4fv(loc, false, m);
  #| }

///|
pub extern "js" fn gl_uniform_mat3(
  gl : WebGL2,
  loc : GlHandle,
  csv : String,
) -> Unit =
  #| (gl, loc, csv) => {
  #|   const p = csv.split(",");
  #|   const m = new Float32Array(9);
  #|   for (let i = 0; i < 9; i++) m[i] = +p[i];
  #|   gl.uniformMatrix3fv(loc, false, m);
  #| }

///|
pub extern "js" fn gl_uniform3f(
  gl : WebGL2,
  loc : GlHandle,
  x : Double,
  y : Double,
  z : Double,
) -> Unit =
  #| (gl, loc, x, y, z) => gl.uniform3f(loc, x, y, z)

///|
pub extern "js" fn gl_active_texture(gl : WebGL2, unit : Int32) -> Unit =
  #| (gl, unit) => gl.activeTexture(gl.TEXTURE0 + unit)

///|
pub extern "js" fn gl_draw_points(
  gl : WebGL2,
  first : Int32,
  count : Int32,
) -> Unit =
  #| (gl, first, count) => gl.drawArrays(gl.POINTS, first, count)

///|
pub extern "js" fn gl_texture_repeat(gl : WebGL2) -> Unit =
  #| (gl) => {
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  #|   gl.generateMipmap(gl.TEXTURE_2D);
  #| }

///|
pub extern "js" fn gl_texture_linear_clamp(gl : WebGL2) -> Unit =
  #| (gl) => {
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  #|   gl.generateMipmap(gl.TEXTURE_2D);
  #| }

///|
pub extern "js" fn base64_encode(data : Bytes) -> String =
  #| (data) => {
  #|   let s = "";
  #|   for (let i = 0; i < data.length; i++) s += String.fromCharCode(data[i]);
  #|   return btoa(s);
  #| }

///|
pub extern "js" fn base64_decode(text : String) -> Bytes =
  #| (text) => {
  #|   const bin = atob(text);
  #|   const out = new Uint8Array(bin.length);
  #|   for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  #|   return out;
  #| }

///|
pub extern "js" fn gl_read_pixel(gl : WebGL2, x : Int32, y : Int32) -> String =
  #| (gl, x, y) => {
  #|   const px = new Uint8Array(4);
  #|   gl.readPixels(x, y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  #|   return px[0] + "," + px[1] + "," + px[2] + "," + px[3];
  #| }

///|
pub extern "js" fn gl_framebuffer_detach_color(
  gl : WebGL2,
  fb : GlHandle,
) -> Unit =
  #| (gl, fb) => {
  #|   gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  #|   gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, null, 0);
  #| }

///|
pub extern "js" fn gl_read_pixels_bytes(
  gl : WebGL2,
  w : Int32,
  h : Int32,
) -> Bytes =
  #| (gl, w, h) => {
  #|   const a = new Uint8Array(w * h * 4);
  #|   gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, a);
  #|   return a;
  #| }

///|
pub extern "js" fn gl_tex_image_rgba(
  gl : WebGL2,
  w : Int32,
  h : Int32,
  data : Bytes,
) -> String =
  #| (gl, w, h, data) => {
  #|   const arr = (data && data.buffer) ? new Uint8Array(data.buffer, data.byteOffset, data.byteLength) : new Uint8Array(data);
  #|   while (gl.getError() !== gl.NO_ERROR) {}
  #|   gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, arr);
  #|   const err = gl.getError();
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  #|   return String(err) + ":" + arr.length;
  #| }
