var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $f32_reinterpret_i32(a) {
  $reinterpret_view.setInt32(0, a, true);
  return $reinterpret_view.getFloat32(0, true);
}
function _M0TP35azhzx4mk486common4Vec2(param0, param1) {
  this.x = param0;
  this.y = param1;
}
function _M0TP35azhzx4mk486client6Sprite(param0, param1, param2, param3, param4, param5) {
  this.name = param0;
  this.u0 = param1;
  this.v0 = param2;
  this.u1 = param3;
  this.v1 = param4;
  this.aspect = param5;
}
function _M0TPB5ArrayGRP35azhzx4mk486client6SpriteE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP35azhzx4mk486common6Sensor(param0) {
  this.range = param0;
}
function _M0TP35azhzx4mk486common7Sensors(param0, param1, param2) {
  this.visual = param0;
  this.radar = param1;
  this.sonar = param2;
}
function _M0TP35azhzx4mk486common7Exhaust(param0, param1) {
  this.position_forward = param0;
  this.position_side = param1;
}
function _M0TP35azhzx4mk486common10EntityData(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28, param29) {
  this.kind = param0;
  this.sub_kind = param1;
  this.level = param2;
  this.limited = param3;
  this.override_can_fire_underwater = param4;
  this.npc = param5;
  this.lifespan = param6;
  this.reload = param7;
  this.speed = param8;
  this.length = param9;
  this.width = param10;
  this.draft = param11;
  this.mast = param12;
  this.depth = param13;
  this.radius = param14;
  this.inv_size = param15;
  this.damage = param16;
  this.anti_aircraft = param17;
  this.ram_damage = param18;
  this.torpedo_resistance = param19;
  this.stealth = param20;
  this.sensors = param21;
  this.armaments = param22;
  this.turrets = param23;
  this.exhausts = param24;
  this.label = param25;
  this.link = param26;
  this.range = param27;
  this.position_forward = param28;
  this.position_side = param29;
}
function _M0TP35azhzx4mk486common8Armament(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.entity_type = param0;
  this.reload_override = param1;
  this.hidden = param2;
  this.external = param3;
  this.vertical = param4;
  this.position_forward = param5;
  this.position_side = param6;
  this.angle = param7;
  this.turret = param8;
}
function _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP35azhzx4mk486common6Turret(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.entity_type = param0;
  this.position_forward = param1;
  this.position_side = param2;
  this.angle = param3;
  this.speed = param4;
  this.azimuth_fl = param5;
  this.azimuth_fr = param6;
  this.azimuth_bl = param7;
  this.azimuth_br = param8;
}
function _M0TPB9ArrayViewGiE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP35azhzx4mk483sim8EntityId(param0) {
  this.id = param0;
}
function _M0TPB9ArrayViewGUiiddEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTP35azhzx4mk483sim11RangeResult2Ok(param0) {
  this._0 = param0;
}
_M0DTP35azhzx4mk483sim11RangeResult2Ok.prototype.$tag = 0;
function _M0DTP35azhzx4mk483sim11RangeResult3Err(param0) {
  this._0 = param0;
}
_M0DTP35azhzx4mk483sim11RangeResult3Err.prototype.$tag = 1;
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP35azhzx4mk483sim12SpawnCommand(param0, param1) {
  this.player_alias = param0;
  this.entity_type = param1;
}
function _M0DTP35azhzx4mk483sim7Command10CmdControl(param0) {
  this._0 = param0;
}
_M0DTP35azhzx4mk483sim7Command10CmdControl.prototype.$tag = 0;
function _M0DTP35azhzx4mk483sim7Command8CmdSpawn(param0) {
  this._0 = param0;
}
_M0DTP35azhzx4mk483sim7Command8CmdSpawn.prototype.$tag = 1;
function _M0DTP35azhzx4mk483sim7Command10CmdUpgrade(param0) {
  this._0 = param0;
}
_M0DTP35azhzx4mk483sim7Command10CmdUpgrade.prototype.$tag = 2;
function _M0DTP35azhzx4mk483sim7Command7CmdQuit() {}
_M0DTP35azhzx4mk483sim7Command7CmdQuit.prototype.$tag = 3;
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
function _M0TPB6Hasher(param0) {
  this.acc = param0;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
var _M0FPB20uint__to__string__js = (x, radix) => {
  return (x >>> 0).toString(radix);
};
function _M0TPB4IterGRP35azhzx4mk483sim8SectorIdE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
function _M0TPB5ArrayGRP35azhzx4mk483sim8SectorIdE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0TPB9ArrayViewGRP35azhzx4mk483sim8SectorIdE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB3MapGRP35azhzx4mk483sim8PlayerIdiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGRP35azhzx4mk483sim8PlayerIdiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB12MutArrayViewGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB12MutArrayViewGRP35azhzx4mk486common13RelativeCoordE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPC15float17FloatingDecimal32(param0, param1) {
  this.mantissa = param0;
  this.exponent = param1;
}
function $i32_reinterpret_f32(a) {
  $reinterpret_view.setFloat32(0, a, true);
  return $reinterpret_view.getInt32(0, true);
}
function _M0TP35azhzx4mk486common9Transform(param0, param1, param2) {
  this.position = param0;
  this.direction = param1;
  this.velocity = param2;
}
function _M0TP35azhzx4mk486common13RelativeCoord(param0, param1) {
  this.x = param0;
  this.y = param1;
}
function _M0TP35azhzx4mk486common3Mod(param0) {
  this.data = param0;
}
function _M0TP35azhzx4mk486common8ChunkSet(param0) {
  this.data = param0;
}
function _M0TP35azhzx4mk486common5Coord(param0, param1) {
  this.x = param0;
  this.y = param1;
}
function _M0TP35azhzx4mk486common7ChunkId(param0, param1) {
  this.x = param0;
  this.y = param1;
}
function _M0TP35azhzx4mk486common15TerrainMutation(param0, param1, param2, param3, param4, param5) {
  this.position = param0;
  this.amount = param1;
  this.condition_start = param2;
  this.condition_end = param3;
  this.clamp_start = param4;
  this.clamp_end = param5;
}
function _M0TP35azhzx4mk486common7Terrain(param0, param1, param2, param3, param4) {
  this.chunks = param0;
  this.updated = param1;
  this.generator = param2;
  this.now_tick = param3;
  this.rng_state = param4;
}
function _M0TP35azhzx4mk486common5Chunk(param0, param1, param2) {
  this.data = param0;
  this.next_regen = param1;
  this.update = param2;
}
function _M0DTP35azhzx4mk486common11ChunkUpdate4None() {}
_M0DTP35azhzx4mk486common11ChunkUpdate4None.prototype.$tag = 0;
var _M0DTP35azhzx4mk486common11ChunkUpdate4None__ = new _M0DTP35azhzx4mk486common11ChunkUpdate4None();
function _M0DTP35azhzx4mk486common11ChunkUpdate6Coords(param0) {
  this._0 = param0;
}
_M0DTP35azhzx4mk486common11ChunkUpdate6Coords.prototype.$tag = 1;
function _M0DTP35azhzx4mk486common11ChunkUpdate4Mods(param0) {
  this._0 = param0;
}
_M0DTP35azhzx4mk486common11ChunkUpdate4Mods.prototype.$tag = 2;
function _M0DTP35azhzx4mk486common11ChunkUpdate8Complete() {}
_M0DTP35azhzx4mk486common11ChunkUpdate8Complete.prototype.$tag = 3;
var _M0DTP35azhzx4mk486common11ChunkUpdate8Complete__ = new _M0DTP35azhzx4mk486common11ChunkUpdate8Complete();
function _M0TPB5ArrayGRP35azhzx4mk486common13RelativeCoordE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16option6OptionGfE4None() {}
_M0DTPC16option6OptionGfE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGfE4None__ = new _M0DTPC16option6OptionGfE4None();
function _M0DTPC16option6OptionGfE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGfE4Some.prototype.$tag = 1;
function _M0TP35azhzx4mk486common16TerrainCollision(param0, param1, param2) {
  this.max_altitude = param0;
  this.average_position = param1;
  this.highest_position = param2;
}
function _M0TPB5ArrayGyE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP35azhzx4mk486common8Guidance(param0, param1) {
  this.direction_target = param0;
  this.velocity_target = param1;
}
function _M0TP35azhzx4mk486common6FRange(param0, param1) {
  this.start = param0;
  this.end = param1;
}
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0TP35azhzx4mk483sim8SectorId(param0, param1) {
  this.x = param0;
  this.y = param1;
}
function _M0TPB5ArrayGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim6EntityEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP35azhzx4mk483sim11EntityIndex(param0, param1) {
  this.sector = param0;
  this.index = param1;
}
function _M0TP35azhzx4mk486common18DimensionTransform(param0, param1) {
  this.transform = param0;
  this.dimensions = param1;
}
function _M0TPB5ArrayGRP35azhzx4mk486common5TicksE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP35azhzx4mk486common5AngleE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP35azhzx4mk483sim5Flags(param0, param1, param2) {
  this.left_game = param0;
  this.left_populated_team = param1;
  this.upgraded = param2;
}
function _M0DTP35azhzx4mk483sim6Status5Alive(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP35azhzx4mk483sim6Status5Alive.prototype.$tag = 0;
function _M0DTP35azhzx4mk483sim6Status4Dead(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP35azhzx4mk483sim6Status4Dead.prototype.$tag = 1;
function _M0DTP35azhzx4mk483sim6Status8Spawning() {}
_M0DTP35azhzx4mk483sim6Status8Spawning.prototype.$tag = 2;
var _M0DTP35azhzx4mk483sim6Status8Spawning__ = new _M0DTP35azhzx4mk483sim6Status8Spawning();
function _M0TP35azhzx4mk483sim6Entity(param0, param1, param2, param3, param4, param5, param6) {
  this.transform = param0;
  this.guidance = param1;
  this.entity_type = param2;
  this.altitude = param3;
  this.id = param4;
  this.player = param5;
  this.ticks = param6;
}
function _M0TPB5ArrayGRP35azhzx4mk483sim6EntityE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGRP35azhzx4mk486common5AngleE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP35azhzx4mk486common10EntityTypeE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP35azhzx4mk483sim11DeathReason7Landing(param0) {
  this._0 = param0;
}
_M0DTP35azhzx4mk483sim11DeathReason7Landing.prototype.$tag = 0;
function _M0DTP35azhzx4mk483sim11DeathReason6Border() {}
_M0DTP35azhzx4mk483sim11DeathReason6Border.prototype.$tag = 1;
var _M0DTP35azhzx4mk483sim11DeathReason6Border__ = new _M0DTP35azhzx4mk483sim11DeathReason6Border();
function _M0DTP35azhzx4mk483sim11DeathReason7Terrain() {}
_M0DTP35azhzx4mk483sim11DeathReason7Terrain.prototype.$tag = 2;
var _M0DTP35azhzx4mk483sim11DeathReason7Terrain__ = new _M0DTP35azhzx4mk483sim11DeathReason7Terrain();
function _M0DTP35azhzx4mk483sim11DeathReason7Unknown() {}
_M0DTP35azhzx4mk483sim11DeathReason7Unknown.prototype.$tag = 3;
var _M0DTP35azhzx4mk483sim11DeathReason7Unknown__ = new _M0DTP35azhzx4mk483sim11DeathReason7Unknown();
function _M0DTP35azhzx4mk483sim11DeathReason4Boat(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP35azhzx4mk483sim11DeathReason4Boat.prototype.$tag = 4;
function _M0DTP35azhzx4mk483sim11DeathReason8Obstacle(param0) {
  this._0 = param0;
}
_M0DTP35azhzx4mk483sim11DeathReason8Obstacle.prototype.$tag = 5;
function _M0DTP35azhzx4mk483sim11DeathReason3Ram(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP35azhzx4mk483sim11DeathReason3Ram.prototype.$tag = 6;
function _M0DTP35azhzx4mk483sim11DeathReason6Weapon(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP35azhzx4mk483sim11DeathReason6Weapon.prototype.$tag = 7;
function _M0TP35azhzx4mk483sim15PendingMutation(param0, param1) {
  this.index = param0;
  this.mutation = param1;
}
function _M0TPB5ArrayGRP35azhzx4mk483sim15PendingMutationE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGRP35azhzx4mk483sim6EntityE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTP35azhzx4mk483sim8Mutation16CollidedWithBoat(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP35azhzx4mk483sim8Mutation16CollidedWithBoat.prototype.$tag = 0;
function _M0DTP35azhzx4mk483sim8Mutation20CollidedWithObstacle(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP35azhzx4mk483sim8Mutation20CollidedWithObstacle.prototype.$tag = 1;
function _M0DTP35azhzx4mk483sim8Mutation20ClearSpawnProtection() {}
_M0DTP35azhzx4mk483sim8Mutation20ClearSpawnProtection.prototype.$tag = 2;
var _M0DTP35azhzx4mk483sim8Mutation20ClearSpawnProtection__ = new _M0DTP35azhzx4mk483sim8Mutation20ClearSpawnProtection();
function _M0DTP35azhzx4mk483sim8Mutation9UpgradeHq() {}
_M0DTP35azhzx4mk483sim8Mutation9UpgradeHq.prototype.$tag = 3;
var _M0DTP35azhzx4mk483sim8Mutation9UpgradeHq__ = new _M0DTP35azhzx4mk483sim8Mutation9UpgradeHq();
function _M0DTP35azhzx4mk483sim8Mutation5Score(param0) {
  this._0 = param0;
}
_M0DTP35azhzx4mk483sim8Mutation5Score.prototype.$tag = 4;
function _M0DTP35azhzx4mk483sim8Mutation6Remove(param0) {
  this._0 = param0;
}
_M0DTP35azhzx4mk483sim8Mutation6Remove.prototype.$tag = 5;
function _M0DTP35azhzx4mk483sim8Mutation6Repair(param0) {
  this._0 = param0;
}
_M0DTP35azhzx4mk483sim8Mutation6Repair.prototype.$tag = 6;
function _M0DTP35azhzx4mk483sim8Mutation6Reload(param0) {
  this._0 = param0;
}
_M0DTP35azhzx4mk483sim8Mutation6Reload.prototype.$tag = 7;
function _M0DTP35azhzx4mk483sim8Mutation11CollectedBy(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP35azhzx4mk483sim8Mutation11CollectedBy.prototype.$tag = 8;
function _M0DTP35azhzx4mk483sim8Mutation5HitBy(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP35azhzx4mk483sim8Mutation5HitBy.prototype.$tag = 9;
function _M0DTP35azhzx4mk483sim8Mutation10Attraction(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP35azhzx4mk483sim8Mutation10Attraction.prototype.$tag = 10;
function _M0DTP35azhzx4mk483sim8Mutation8Guidance(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP35azhzx4mk483sim8Mutation8Guidance.prototype.$tag = 11;
function _M0DTP35azhzx4mk483sim8Mutation7FireAll(param0) {
  this._0 = param0;
}
_M0DTP35azhzx4mk483sim8Mutation7FireAll.prototype.$tag = 12;
function _M0TPB5ArrayGURP35azhzx4mk486common15TerrainMutationORP35azhzx4mk483sim11EntityIndexEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP35azhzx4mk486common4Vec2E(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP35azhzx4mk483sim11PlayerTupleE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP35azhzx4mk483sim4Fate6Remove(param0) {
  this._0 = param0;
}
_M0DTP35azhzx4mk483sim4Fate6Remove.prototype.$tag = 0;
function _M0DTP35azhzx4mk483sim4Fate10MoveSector() {}
_M0DTP35azhzx4mk483sim4Fate10MoveSector.prototype.$tag = 1;
var _M0DTP35azhzx4mk483sim4Fate10MoveSector__ = new _M0DTP35azhzx4mk483sim4Fate10MoveSector();
function _M0DTP35azhzx4mk483sim4Fate11DowngradeHq() {}
_M0DTP35azhzx4mk483sim4Fate11DowngradeHq.prototype.$tag = 2;
var _M0DTP35azhzx4mk483sim4Fate11DowngradeHq__ = new _M0DTP35azhzx4mk483sim4Fate11DowngradeHq();
function _M0TPB9ArrayViewGjE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP35azhzx4mk483sim12SuperSimplex(param0, param1) {
  this.seed = param0;
  this.perm_values = param1;
}
function _M0TP35azhzx4mk483sim5Arena(param0, param1, param2, param3, param4) {
  this.free_ids = param0;
  this.next_id = param1;
  this.delay_recycle = param2;
  this.delay_index = param3;
  this.counts = param4;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP35azhzx4mk483sim8EntityIdE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP35azhzx4mk483sim6Sector(param0) {
  this.entities = param0;
}
function _M0TP35azhzx4mk483sim8Entities(param0) {
  this.sectors = param0;
}
function _M0TP35azhzx4mk483sim15PlayerTupleRepo(param0, param1) {
  this.players = param0;
  this.real_players_live = param1;
}
function _M0TPB9ArrayViewGURP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP35azhzx4mk483sim3Rng(param0, param1, param2, param3) {
  this.s0 = param0;
  this.s1 = param1;
  this.s2 = param2;
  this.s3 = param3;
}
function _M0TP35azhzx4mk483sim5World(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.arena = param0;
  this.entities = param1;
  this.terrain = param2;
  this.radius = param3;
  this.players = param4;
  this.tick = param5;
  this.rng = param6;
  this.kills = param7;
}
function _M0TPB9ArrayViewGURP35azhzx4mk483sim8PlayerIdiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP35azhzx4mk483sim8PlayerId(param0) {
  this.id = param0;
}
function _M0TP35azhzx4mk483sim4Hint(param0) {
  this.aspect = param0;
}
function _M0TP35azhzx4mk483sim10TempPlayer(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.player_id = param0;
  this.alias = param1;
  this.rank = param2;
  this.score = param3;
  this.team_id = param4;
  this.flags = param5;
  this.hint = param6;
  this.status = param7;
}
function _M0TP35azhzx4mk483sim15EntityExtension(param0, param1, param2, param3, param4, param5, param6) {
  this.submerge = param0;
  this.submerge_delay = param1;
  this.active = param2;
  this.deactivate_delay = param3;
  this.spawn_protection_remaining = param4;
  this.reloads = param5;
  this.turrets = param6;
}
function _M0TP35azhzx4mk483sim11PlayerTuple(param0, param1) {
  this.player = param0;
  this.extension = param1;
}
var _M0FP35azhzx4mk486client19gl__compile__shader = (gl, sh) => gl.compileShader(sh);
var _M0FP35azhzx4mk486client18gl__create__shader = (gl, kind) => gl.createShader(kind);
var _M0FP35azhzx4mk486client15gl__shader__log = (gl, sh) => String(gl.getShaderInfoLog(sh));
var _M0FP35azhzx4mk486client14gl__shader__ok = (gl, sh) => gl.getShaderParameter(sh, gl.COMPILE_STATUS);
var _M0FP35azhzx4mk486client18gl__shader__source = (gl, sh, src) => gl.shaderSource(sh, src);
var _M0FP35azhzx4mk486client15canvas__context = (c) => c.getContext("webgl2", { alpha: false, antialias: false, depth: true });
var _M0FP35azhzx4mk486client10gl__attach = (gl, p, sh) => gl.attachShader(p, sh);
var _M0FP35azhzx4mk486client10gl__attrib = (gl, p, name) => gl.getAttribLocation(p, name);
var _M0FP35azhzx4mk486client10gl__buffer = (gl) => gl.createBuffer();
var _M0FP35azhzx4mk486client19gl__create__program = (gl) => gl.createProgram();
var _M0FP35azhzx4mk486client8gl__link = (gl, p) => gl.linkProgram(p);
var _M0FP35azhzx4mk486client16gl__program__log = (gl, p) => String(gl.getProgramInfoLog(p));
var _M0FP35azhzx4mk486client15gl__program__ok = (gl, p) => gl.getProgramParameter(p, gl.LINK_STATUS);
var _M0FP35azhzx4mk486client11gl__uniform = (gl, p, name) => gl.getUniformLocation(p, name);
var _M0FP35azhzx4mk486client7gl__use = (gl, p) => gl.useProgram(p);
function _M0TP35azhzx4mk486client8Renderer(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this.canvas = param0;
  this.gl = param1;
  this.program = param2;
  this.attr_pos = param3;
  this.attr_uv = param4;
  this.uni_view = param5;
  this.uni_camera = param6;
  this.uni_tex = param7;
  this.uni_tint = param8;
  this.buffer = param9;
}
var _M0FP35azhzx4mk486client17gl__bind__texture = (gl, t) => gl.bindTexture(gl.TEXTURE_2D, t);
var _M0FP35azhzx4mk486client11gl__texture = (gl) => gl.createTexture();
var _M0FP35azhzx4mk486client24gl__texture__from__image = (gl, img) => {
   gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
   gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
   gl.generateMipmap(gl.TEXTURE_2D);
   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
 };
var _M0FP35azhzx4mk486client13gl__uniform1i = (gl, loc, x) => gl.uniform1i(loc, x);
var _M0FP35azhzx4mk486client9gl__blend = (gl) => {
   gl.enable(gl.BLEND);
   gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
 };
var _M0FP35azhzx4mk486client9gl__clear = (gl, r, g, b) => {
   gl.clearColor(r, g, b, 1.0);
   gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
 };
var _M0FP35azhzx4mk486client12gl__viewport = (gl, w, h) => gl.viewport(0, 0, w, h);
var _M0FP35azhzx4mk486client19gl__attrib__pointer = (gl, loc, size, stride, offset) => {
   gl.enableVertexAttribArray(loc);
   gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride * 4, offset * 4);
 };
var _M0FP35azhzx4mk486client16gl__bind__buffer = (gl, b) => gl.bindBuffer(gl.ARRAY_BUFFER, b);
var _M0FP35azhzx4mk486client21gl__buffer__data__csv = (gl, csv) => {
   const parts = csv.length === 0 ? [] : csv.split(",");
   const a = new Float32Array(parts.length);
   for (let i = 0; i < parts.length; i++) a[i] = +parts[i];
   gl.bufferData(gl.ARRAY_BUFFER, a, gl.DYNAMIC_DRAW);
 };
var _M0FP35azhzx4mk486client16gl__draw__arrays = (gl, first, count) => {
   gl.drawArrays(gl.TRIANGLES, first, count);
 };
var _M0FP35azhzx4mk486client13gl__uniform2f = (gl, loc, x, y) => gl.uniform2f(loc, x, y);
var _M0FP35azhzx4mk486client13gl__uniform4f = (gl, loc, x, y, z, w) => gl.uniform4f(loc, x, y, z, w);
var _M0FP35azhzx4mk486client14canvas__by__id = (id) => document.getElementById(id);
var _M0FP35azhzx4mk486client13canvas__width = (c) => c.width;
var _M0FP35azhzx4mk486client14canvas__height = (c) => c.height;
var _M0FP35azhzx4mk486client14canvas__resize = (c, w, h) => { c.width = w; c.height = h };
var _M0FP35azhzx4mk486client7now__ms = () => performance.now();
var _M0FP35azhzx4mk486client3raf = (cb) => requestAnimationFrame((t) => cb(t));
var _M0FP35azhzx4mk486client13image__by__id = (id) => document.getElementById(id);
var _M0FP35azhzx4mk486client12image__ready = (img) => img.complete && img.naturalWidth > 0;
var _M0FP35azhzx4mk486client13window__width = () => window.innerWidth;
var _M0FP35azhzx4mk486client14window__height = () => window.innerHeight;
function _M0TP35azhzx4mk483web3App(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this.canvas = param0;
  this.renderer = param1;
  this.world = param2;
  this.tuple = param3;
  this.atlas_uploaded = param4;
  this.last_ms = param5;
  this.acc = param6;
  this.cam_x = param7;
  this.cam_y = param8;
  this.zoom = param9;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0MPB4Iter4nextN6constrS552GRP35azhzx4mk483sim8SectorIdE = 0;
var _M0MPB4Iter4nextN6constrS553GRP35azhzx4mk483sim8SectorIdE = 0;
var _M0MPB4Iter4IterN6constrS564GRP35azhzx4mk483sim8SectorIdE = 0;
var _M0FPC15float25f2s__pow5__inv__split__hi = [2305843009213693952n, 1844674407370955161n, 1475739525896764129n, 1180591620717411303n, 1888946593147858085n, 1511157274518286468n, 1208925819614629174n, 1934281311383406679n, 1547425049106725343n, 1237940039285380274n, 1980704062856608439n, 1584563250285286751n, 1267650600228229401n, 2028240960365167042n, 1622592768292133633n, 1298074214633706907n, 2076918743413931051n, 1661534994731144841n, 1329227995784915872n, 2126764793255865396n, 1701411834604692317n, 1361129467683753853n, 2177807148294006166n, 1742245718635204932n, 1393796574908163946n, 2230074519853062314n, 1784059615882449851n, 1427247692705959881n, 2283596308329535809n, 1826877046663628647n, 1461501637330902918n];
var _M0FPC15float20f2s__pow5__split__hi = [1152921504606846976n, 1441151880758558720n, 1801439850948198400n, 2251799813685248000n, 1407374883553280000n, 1759218604441600000n, 2199023255552000000n, 1374389534720000000n, 1717986918400000000n, 2147483648000000000n, 1342177280000000000n, 1677721600000000000n, 2097152000000000000n, 1310720000000000000n, 1638400000000000000n, 2048000000000000000n, 1280000000000000000n, 1600000000000000000n, 2000000000000000000n, 1250000000000000000n, 1562500000000000000n, 1953125000000000000n, 1220703125000000000n, 1525878906250000000n, 1907348632812500000n, 1192092895507812500n, 1490116119384765625n, 1862645149230957031n, 1164153218269348144n, 1455191522836685180n, 1818989403545856475n, 2273736754432320594n, 1421085471520200371n, 1776356839400250464n, 2220446049250313080n, 1387778780781445675n, 1734723475976807094n, 2168404344971008868n, 1355252715606880542n, 1694065894508600678n, 2117582368135750847n, 1323488980084844279n, 1654361225106055349n, 2067951531382569187n, 1292469707114105741n, 1615587133892632177n, 2019483917365790221n, 1262177448353618888n];
var _M0FPC15float10min__value = $f32_reinterpret_i32(-8388609);
var _M0FPC15float10max__value = $f32_reinterpret_i32(2139095039);
var _M0FPC15float14not__a__number = $f32_reinterpret_i32(2143289344);
var _M0FP35azhzx4mk486common14velocity__zero = 0;
var _M0FP35azhzx4mk486common11angle__zero = 0;
var _M0FP35azhzx4mk486common10angle__max = 32767;
var _M0FP35azhzx4mk486common10ticks__one = 1;
var _M0FP35azhzx4mk486common11ticks__zero = 0;
var _M0FP35azhzx4mk486common10ticks__max = 65535;
var _M0FP35azhzx4mk486common15terrain__arctic = 562;
var _M0FP35azhzx4mk486common16terrain__tropics = 422;
var _M0FP35azhzx4mk486common13altitude__max = 127;
var _M0FP35azhzx4mk486common13altitude__min = -128;
var _M0FP35azhzx4mk486common13entity__types = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136];
var _M0FP35azhzx4mk486common14altitude__zero = 0;
var _M0FP35azhzx4mk486common12angle__pi__2 = 16383;
var _M0FP35azhzx4mk486common14altitude__unit = 1;
var _M0FP35azhzx4mk486common25altitude__overlap__margin = 31;
var _M0FP35azhzx4mk486common34altitude__special__overlap__margin = 63;
var _M0MP35azhzx4mk486common4Vec24zeroN6recordS3332 = new _M0TP35azhzx4mk486common4Vec2(Math.fround(0), Math.fround(0));
var _M0FP35azhzx4mk486common9fast__sinN14four__over__piS3440 = Math.fround(1.2732395);
var _M0FP35azhzx4mk486common9fast__sinN18four__over__pi__sqS3441 = Math.fround(0.40528473);
var _M0FP35azhzx4mk486common9fast__sinN1qS3442 = Math.fround(0.78444487);
var _M0FP35azhzx4mk483sim23crate__density__per__m2 = Math.fround(Math.fround(1) / Math.fround(30000));
var _M0FP35azhzx4mk483sim26obstacle__density__per__m2 = Math.fround(Math.fround(1) / Math.fround(1000000));
var _M0FP35azhzx4mk483sim14gradient__get2N5tupleS5402 = { _0: 1, _1: 0 };
var _M0FP35azhzx4mk483sim14gradient__get2N5tupleS5403 = { _0: -1, _1: 0 };
var _M0FP35azhzx4mk483sim14gradient__get2N5tupleS5404 = { _0: 0, _1: 1 };
var _M0FP35azhzx4mk483sim14gradient__get2N5tupleS5405 = { _0: 0, _1: -1 };
var _M0FP35azhzx4mk483sim14gradient__get2N5tupleS5406 = { _0: 0.707106781186547573, _1: 0.707106781186547573 };
var _M0FP35azhzx4mk483sim14gradient__get2N5tupleS5407 = { _0: -0.707106781186547573, _1: 0.707106781186547573 };
var _M0FP35azhzx4mk483sim14gradient__get2N5tupleS5408 = { _0: 0.707106781186547573, _1: -0.707106781186547573 };
var _M0FP35azhzx4mk483sim14gradient__get2N5tupleS5409 = { _0: -0.707106781186547573, _1: -0.707106781186547573 };
var _M0FP35azhzx4mk486client7spritesN6recordS5548 = new _M0TP35azhzx4mk486client6Sprite("100Mm", Math.fround(0.2019043), Math.fround(0.85546875), Math.fround(0.20800781), Math.fround(0.84765625), Math.fround(1.5625));
var _M0FP35azhzx4mk486client7spritesN6recordS5549 = new _M0TP35azhzx4mk486client6Sprite("127X680MmR", Math.fround(0.99902344), Math.fround(0.2241211), Math.fround(1), Math.fround(0.22363281), Math.fround(4));
var _M0FP35azhzx4mk486client7spritesN6recordS5550 = new _M0TP35azhzx4mk486client6Sprite("130X720MmR", Math.fround(0.4099121), Math.fround(0.58740234), Math.fround(0.4111328), Math.fround(0.58691406), Math.fround(5));
var _M0FP35azhzx4mk486client7spritesN6recordS5551 = new _M0TP35azhzx4mk486client6Sprite("25X129MmR", Math.fround(0.99902344), Math.fround(0.22167969), Math.fround(1), Math.fround(0.2211914), Math.fround(4));
var _M0FP35azhzx4mk486client7spritesN6recordS5552 = new _M0TP35azhzx4mk486client6Sprite("2M3M", Math.fround(0.9909668), Math.fround(0.36279297), Math.fround(0.99975586), Math.fround(0.35253906), Math.fround(1.7142857));
var _M0FP35azhzx4mk486client7spritesN6recordS5553 = new _M0TP35azhzx4mk486client6Sprite("300X1400MmR", Math.fround(0.9765625), Math.fround(0.328125), Math.fround(0.9782715), Math.fround(0.32714844), Math.fround(3.5));
var _M0FP35azhzx4mk486client7spritesN6recordS5554 = new _M0TP35azhzx4mk486client6Sprite("380X1700MmR", Math.fround(0.20117188), Math.fround(0.9238281), Math.fround(0.20263672), Math.fround(0.92285156), Math.fround(3));
var _M0FP35azhzx4mk486client7spritesN6recordS5555 = new _M0TP35azhzx4mk486client6Sprite("38CmSkc34", Math.fround(0.9567871), Math.fround(0.35205078), Math.fround(0.98168945), Math.fround(0.3305664), Math.fround(2.3181818));
var _M0FP35azhzx4mk486client7spritesN6recordS5556 = new _M0TP35azhzx4mk486client6Sprite("458X1980MmR", Math.fround(0.97387695), Math.fround(0.328125), Math.fround(0.97558594), Math.fround(0.32714844), Math.fround(3.5));
var _M0FP35azhzx4mk486client7spritesN6recordS5557 = new _M0TP35azhzx4mk486client6Sprite("45Type94", Math.fround(0.9592285), Math.fround(0.030761719), Math.fround(0.9875488), Math.fround(0), Math.fround(1.8412699));
var _M0FP35azhzx4mk486client7spritesN6recordS5558 = new _M0TP35azhzx4mk486client6Sprite("57X441MmR", Math.fround(0.9790039), Math.fround(0.12939453), Math.fround(0.97998047), Math.fround(0.12890625), Math.fround(4));
var _M0FP35azhzx4mk486client7spritesN6recordS5559 = new _M0TP35azhzx4mk486client6Sprite("6Pounder", Math.fround(0.4033203), Math.fround(0.6621094), Math.fround(0.41015625), Math.fround(0.6538086), Math.fround(1.6470588));
var _M0FP35azhzx4mk486client7spritesN6recordS5560 = new _M0TP35azhzx4mk486client6Sprite("76X636MmR", Math.fround(0.40771484), Math.fround(0.58740234), Math.fround(0.40893555), Math.fround(0.58691406), Math.fround(5));
var _M0FP35azhzx4mk486client7spritesN6recordS5561 = new _M0TP35azhzx4mk486client6Sprite("82R", Math.fround(0.9345703), Math.fround(0.37060547), Math.fround(0.9460449), Math.fround(0.3671875), Math.fround(6.714286));
var _M0FP35azhzx4mk486client7spritesN6recordS5562 = new _M0TP35azhzx4mk486client6Sprite("88CmSkc35", Math.fround(0.9890137), Math.fround(0.2446289), Math.fround(0.9951172), Math.fround(0.23828125), Math.fround(1.9230769));
var _M0FP35azhzx4mk486client7spritesN6recordS5563 = new _M0TP35azhzx4mk486client6Sprite("A190", Math.fround(0.4501953), Math.fround(0.86376953), Math.fround(0.46655273), Math.fround(0.8510742), Math.fround(2.5769231));
var _M0FP35azhzx4mk486client7spritesN6recordS5564 = new _M0TP35azhzx4mk486client6Sprite("Acacia", Math.fround(0.4501953), Math.fround(0.8491211), Math.fround(0.47436523), Math.fround(0.80078125), Math.fround(1));
var _M0FP35azhzx4mk486client7spritesN6recordS5565 = new _M0TP35azhzx4mk486client6Sprite("Ak130", Math.fround(0.1928711), Math.fround(0.8540039), Math.fround(0.20092773), Math.fround(0.84765625), Math.fround(2.5384614));
var _M0FP35azhzx4mk486client7spritesN6recordS5566 = new _M0TP35azhzx4mk486client6Sprite("Akula", Math.fround(0.20385742), Math.fround(0.9711914), Math.fround(0.3647461), Math.fround(0.9140625), Math.fround(5.6324787));
var _M0FP35azhzx4mk486client7spritesN6recordS5567 = new _M0TP35azhzx4mk486client6Sprite("Ansaldo", Math.fround(0.9890137), Math.fround(0.21923828), Math.fround(0.9992676), Math.fround(0.2084961), Math.fround(1.9090909));
var _M0FP35azhzx4mk486client7spritesN6recordS5568 = new _M0TP35azhzx4mk486client6Sprite("ArleighBurke", Math.fround(0.6064453), Math.fround(0.9291992), Math.fround(0.79418945), Math.fround(0.8808594), Math.fround(7.767677));
var _M0FP35azhzx4mk486client7spritesN6recordS5569 = new _M0TP35azhzx4mk486client6Sprite("Asroc", Math.fround(0.19726562), Math.fround(0.9394531), Math.fround(0.20214844), Math.fround(0.9375), Math.fround(5));
var _M0FP35azhzx4mk486client7spritesN6recordS5570 = new _M0TP35azhzx4mk486client6Sprite("Avenger", Math.fround(0.17895508), Math.fround(0.9086914), Math.fround(0.19042969), Math.fround(0.87841797), Math.fround(0.7580645));
var _M0FP35azhzx4mk486client7spritesN6recordS5571 = new _M0TP35azhzx4mk486client6Sprite("Barak8", Math.fround(0.34716797), Math.fround(0.66259766), Math.fround(0.35229492), Math.fround(0.6611328), Math.fround(7));
var _M0FP35azhzx4mk486client7spritesN6recordS5572 = new _M0TP35azhzx4mk486client6Sprite("Barrel", Math.fround(0.39208984), Math.fround(0.5522461), Math.fround(0.40161133), Math.fround(0.5395508), Math.fround(1.5));
var _M0FP35azhzx4mk486client7spritesN6recordS5573 = new _M0TP35azhzx4mk486client6Sprite("Bismarck", Math.fround(0.24633789), Math.fround(0.7988281), Math.fround(0.4814453), Math.fround(0.7319336), Math.fround(7.029197));
var _M0FP35azhzx4mk486client7spritesN6recordS5574 = new _M0TP35azhzx4mk486client6Sprite("Bl6MkXxiii", Math.fround(0.5390625), Math.fround(0.9277344), Math.fround(0.5527344), Math.fround(0.9145508), Math.fround(2.074074));
var _M0FP35azhzx4mk486client7spritesN6recordS5575 = new _M0TP35azhzx4mk486client6Sprite("Bl6MkXxiiiX3", Math.fround(0.41259766), Math.fround(0.61816406), Math.fround(0.42626953), Math.fround(0.6020508), Math.fround(1.6969697));
var _M0FP35azhzx4mk486client7spritesN6recordS5576 = new _M0TP35azhzx4mk486client6Sprite("Bofors57MmMk3", Math.fround(0.55371094), Math.fround(0.9291992), Math.fround(0.56591797), Math.fround(0.9145508), Math.fround(1.6666666));
var _M0FP35azhzx4mk486client7spritesN6recordS5577 = new _M0TP35azhzx4mk486client6Sprite("BrahMos", Math.fround(0.4675293), Math.fround(0.86376953), Math.fround(0.47851562), Math.fround(0.8613281), Math.fround(9));
var _M0FP35azhzx4mk486client7spritesN6recordS5578 = new _M0TP35azhzx4mk486client6Sprite("Brosok", Math.fround(0.4794922), Math.fround(0.8623047), Math.fround(0.4814453), Math.fround(0.8613281), Math.fround(4));
var _M0FP35azhzx4mk486client7spritesN6recordS5579 = new _M0TP35azhzx4mk486client6Sprite("Buyan", Math.fround(0.8010254), Math.fround(0.4111328), Math.fround(0.93188477), Math.fround(0.3725586), Math.fround(6.78481));
var _M0FP35azhzx4mk486client7spritesN6recordS5580 = new _M0TP35azhzx4mk486client6Sprite("CannonBall", Math.fround(0.9790039), Math.fround(0.12695312), Math.fround(0.97998047), Math.fround(0.125), Math.fround(1));
var _M0FP35azhzx4mk486client7spritesN6recordS5581 = new _M0TP35azhzx4mk486client6Sprite("Clemenceau", Math.fround(0), Math.fround(0.58154297), Math.fround(0.24633789), Math.fround(0.49121094), Math.fround(5.454054));
var _M0FP35azhzx4mk486client7spritesN6recordS5582 = new _M0TP35azhzx4mk486client6Sprite("Coin", Math.fround(0.9885254), Math.fround(0.043945312), Math.fround(0.99902344), Math.fround(0.022949219), Math.fround(1));
var _M0FP35azhzx4mk486client7spritesN6recordS5583 = new _M0TP35azhzx4mk486client6Sprite("Crate", Math.fround(0.40429688), Math.fround(0.58496094), Math.fround(0.41137695), Math.fround(0.5708008), Math.fround(1));
var _M0FP35azhzx4mk486client7spritesN6recordS5584 = new _M0TP35azhzx4mk486client6Sprite("Crotale", Math.fround(0.9748535), Math.fround(0.12939453), Math.fround(0.97802734), Math.fround(0.125), Math.fround(1.4444444));
var _M0FP35azhzx4mk486client7spritesN6recordS5585 = new _M0TP35azhzx4mk486client6Sprite("Depositor", Math.fround(0.9567871), Math.fround(0.36914062), Math.fround(0.98999023), Math.fround(0.3540039), Math.fround(4.387097));
var _M0FP35azhzx4mk486client7spritesN6recordS5586 = new _M0TP35azhzx4mk486client6Sprite("Dm2A4", Math.fround(0.9733887), Math.fround(0.05126953), Math.fround(0.98657227), Math.fround(0.048828125), Math.fround(10.8));
var _M0FP35azhzx4mk486client7spritesN6recordS5587 = new _M0TP35azhzx4mk486client6Sprite("Dreadnought", Math.fround(0), Math.fround(0.87646484), Math.fround(0.19189453), Math.fround(0.81640625), Math.fround(6.390244));
var _M0FP35azhzx4mk486client7spritesN6recordS5588 = new _M0TP35azhzx4mk486client6Sprite("Dredger", Math.fround(0.8010254), Math.fround(0.14501953), Math.fround(0.951416), Math.fround(0.095214844), Math.fround(6.0392156));
var _M0FP35azhzx4mk486client7spritesN6recordS5589 = new _M0TP35azhzx4mk486client6Sprite("E4N", Math.fround(0.9890137), Math.fround(0.20654297), Math.fround(0.9970703), Math.fround(0.18798828), Math.fround(0.8684211));
var _M0FP35azhzx4mk486client7spritesN6recordS5590 = new _M0TP35azhzx4mk486client6Sprite("Espana", Math.fround(0), Math.fround(0.94091797), Math.fround(0.17797852), Math.fround(0.87841797), Math.fround(5.6953125));
var _M0FP35azhzx4mk486client7spritesN6recordS5591 = new _M0TP35azhzx4mk486client6Sprite("Essex", Math.fround(0), Math.fround(0.66259766), Math.fround(0.24658203), Math.fround(0.5834961), Math.fround(6.234568));
var _M0FP35azhzx4mk486client7spritesN6recordS5592 = new _M0TP35azhzx4mk486client6Sprite("Essm", Math.fround(0.33789062), Math.fround(0.5957031), Math.fround(0.34228516), Math.fround(0.59472656), Math.fround(9));
var _M0FP35azhzx4mk486client7spritesN6recordS5593 = new _M0TP35azhzx4mk486client6Sprite("Exocet", Math.fround(0.58032227), Math.fround(0.9213867), Math.fround(0.6015625), Math.fround(0.9145508), Math.fround(6.214286));
var _M0FP35azhzx4mk486client7spritesN6recordS5594 = new _M0TP35azhzx4mk486client6Sprite("FairmileD", Math.fround(0.2475586), Math.fround(0.5957031), Math.fround(0.33691406), Math.fround(0.56152344), Math.fround(5.2285714));
var _M0FP35azhzx4mk486client7spritesN6recordS5595 = new _M0TP35azhzx4mk486client6Sprite("Fletcher", Math.fround(0.8010254), Math.fround(0.32861328), Math.fround(0.96313477), Math.fround(0.2939453), Math.fround(9.352113));
var _M0FP35azhzx4mk486client7spritesN6recordS5596 = new _M0TP35azhzx4mk486client6Sprite("Freccia", Math.fround(0.36572266), Math.fround(0.9980469), Math.fround(0.513916), Math.fround(0.9692383), Math.fround(10.288136));
var _M0FP35azhzx4mk486client7spritesN6recordS5597 = new _M0TP35azhzx4mk486client6Sprite("Freedom", Math.fround(0.795166), Math.fround(0.9746094), Math.fround(0.9572754), Math.fround(0.9248047), Math.fround(6.509804));
var _M0FP35azhzx4mk486client7spritesN6recordS5598 = new _M0TP35azhzx4mk486client6Sprite("G5", Math.fround(0.9328613), Math.fround(0.3984375), Math.fround(0.99853516), Math.fround(0.3725586), Math.fround(5.075472));
var _M0FP35azhzx4mk486client7spritesN6recordS5599 = new _M0TP35azhzx4mk486client6Sprite("Golf", Math.fround(0.122802734), Math.fround(0.44628906), Math.fround(0.27294922), Math.fround(0.41308594), Math.fround(9.044118));
var _M0FP35azhzx4mk486client7spritesN6recordS5600 = new _M0TP35azhzx4mk486client6Sprite("Harbin", Math.fround(0.5148926), Math.fround(0.99853516), Math.fround(0.5307617), Math.fround(0.9692383), Math.fround(1.0833334));
var _M0FP35azhzx4mk486client7spritesN6recordS5601 = new _M0TP35azhzx4mk486client6Sprite("Harpoon", Math.fround(0.1899414), Math.fround(0.9394531), Math.fround(0.19628906), Math.fround(0.9375), Math.fround(6.5));
var _M0FP35azhzx4mk486client7spritesN6recordS5602 = new _M0TP35azhzx4mk486client6Sprite("Hpj38", Math.fround(0.4675293), Math.fround(0.859375), Math.fround(0.48120117), Math.fround(0.8510742), Math.fround(3.2941177));
var _M0FP35azhzx4mk486client7spritesN6recordS5603 = new _M0TP35azhzx4mk486client6Sprite("Hq", Math.fround(0), Math.fround(0.4892578), Math.fround(0.12182617), Math.fround(0.24560547), Math.fround(1));
var _M0FP35azhzx4mk486client7spritesN6recordS5604 = new _M0TP35azhzx4mk486client6Sprite("Hq9", Math.fround(0.9470215), Math.fround(0.36914062), Math.fround(0.95458984), Math.fround(0.3671875), Math.fround(7.75));
var _M0FP35azhzx4mk486client7spritesN6recordS5605 = new _M0TP35azhzx4mk486client6Sprite("HsiungFengII", Math.fround(0.9890137), Math.fround(0.23632812), Math.fround(0.998291), Math.fround(0.23242188), Math.fround(4.75));
var _M0FP35azhzx4mk486client7spritesN6recordS5606 = new _M0TP35azhzx4mk486client6Sprite("HsiungFengIII", Math.fround(0.98828125), Math.fround(0.049804688), Math.fround(1), Math.fround(0.045898438), Math.fround(6));
var _M0FP35azhzx4mk486client7spritesN6recordS5607 = new _M0TP35azhzx4mk486client6Sprite("Idas", Math.fround(0.7871094), Math.fround(0.94384766), Math.fround(0.7927246), Math.fround(0.93896484), Math.fround(2.3));
var _M0FP35azhzx4mk486client7spritesN6recordS5608 = new _M0TP35azhzx4mk486client6Sprite("Igla", Math.fround(0.60253906), Math.fround(0.92041016), Math.fround(0.6052246), Math.fround(0.9199219), Math.fround(11));
var _M0FP35azhzx4mk486client7spritesN6recordS5609 = new _M0TP35azhzx4mk486client6Sprite("Indiaman", Math.fround(0.8010254), Math.fround(0.2607422), Math.fround(0.9108887), Math.fround(0.20410156), Math.fround(3.8793104));
var _M0FP35azhzx4mk486client7spritesN6recordS5610 = new _M0TP35azhzx4mk486client6Sprite("Iowa", Math.fround(0.48242188), Math.fround(0.7919922), Math.fround(0.7312012), Math.fround(0.7319336), Math.fround(8.284553));
var _M0FP35azhzx4mk486client7spritesN6recordS5611 = new _M0TP35azhzx4mk486client6Sprite("Ka25", Math.fround(0.98095703), Math.fround(0.12988281), Math.fround(0.998291), Math.fround(0.095214844), Math.fround(1));
var _M0FP35azhzx4mk486client7spritesN6recordS5612 = new _M0TP35azhzx4mk486client6Sprite("Kalibr", Math.fround(0.9733887), Math.fround(0.046875), Math.fround(0.9873047), Math.fround(0.032714844), Math.fround(1.9655173));
var _M0FP35azhzx4mk486client7spritesN6recordS5613 = new _M0TP35azhzx4mk486client6Sprite("Kingfisher", Math.fround(0.34838867), Math.fround(0.9975586), Math.fround(0.35961914), Math.fround(0.97314453), Math.fround(0.92));
var _M0FP35azhzx4mk486client7spritesN6recordS5614 = new _M0TP35azhzx4mk486client6Sprite("Kirov", Math.fround(0.20898438), Math.fround(0.85546875), Math.fround(0.44921875), Math.fround(0.80078125), Math.fround(8.785714));
var _M0FP35azhzx4mk486client7spritesN6recordS5615 = new _M0TP35azhzx4mk486client6Sprite("Kolkata", Math.fround(0.795166), Math.fround(0.92285156), Math.fround(0.98828125), Math.fround(0.8808594), Math.fround(9.197675));
var _M0FP35azhzx4mk486client7spritesN6recordS5616 = new _M0TP35azhzx4mk486client6Sprite("Komar", Math.fround(0.91186523), Math.fround(0.24121094), Math.fround(0.9880371), Math.fround(0.20410156), Math.fround(4.105263));
var _M0FP35azhzx4mk486client7spritesN6recordS5617 = new _M0TP35azhzx4mk486client6Sprite("Leander", Math.fround(0.8010254), Math.fround(0.09326172), Math.fround(0.99780273), Math.fround(0.053222656), Math.fround(9.829268));
var _M0FP35azhzx4mk486client7spritesN6recordS5618 = new _M0TP35azhzx4mk486client6Sprite("Lrlap", Math.fround(0.40429688), Math.fround(0.58740234), Math.fround(0.40673828), Math.fround(0.58691406), Math.fround(10));
var _M0FP35azhzx4mk486client7spritesN6recordS5619 = new _M0TP35azhzx4mk486client6Sprite("Lublin", Math.fround(0.122802734), Math.fround(0.4819336), Math.fround(0.27075195), Math.fround(0.4482422), Math.fround(8.782609));
var _M0FP35azhzx4mk486client7spritesN6recordS5620 = new _M0TP35azhzx4mk486client6Sprite("Magic", Math.fround(0.34228516), Math.fround(0.5595703), Math.fround(0.35180664), Math.fround(0.55615234), Math.fround(5.571429));
var _M0FP35azhzx4mk486client7spritesN6recordS5621 = new _M0TP35azhzx4mk486client6Sprite("Mark12", Math.fround(0.37719727), Math.fround(0.5185547), Math.fround(0.38916016), Math.fround(0.5083008), Math.fround(2.3333333));
var _M0FP35azhzx4mk486client7spritesN6recordS5622 = new _M0TP35azhzx4mk486client6Sprite("Mark12X2", Math.fround(0.9916992), Math.fround(0.13964844), Math.fround(0.99853516), Math.fround(0.13183594), Math.fround(1.75));
var _M0FP35azhzx4mk486client7spritesN6recordS5623 = new _M0TP35azhzx4mk486client6Sprite("Mark18", Math.fround(0.3803711), Math.fround(0.65771484), Math.fround(0.40234375), Math.fround(0.6538086), Math.fround(11.25));
var _M0FP35azhzx4mk486client7spritesN6recordS5624 = new _M0TP35azhzx4mk486client6Sprite("Mark48", Math.fround(0.17895508), Math.fround(0.9394531), Math.fround(0.18896484), Math.fround(0.9375), Math.fround(10.25));
var _M0FP35azhzx4mk486client7spritesN6recordS5625 = new _M0TP35azhzx4mk486client6Sprite("Mark49", Math.fround(0.37426758), Math.fround(0.6611328), Math.fround(0.37841797), Math.fround(0.6557617), Math.fround(1.5454545));
var _M0FP35azhzx4mk486client7spritesN6recordS5626 = new _M0TP35azhzx4mk486client6Sprite("Mark51", Math.fround(0.56689453), Math.fround(0.92822266), Math.fround(0.5793457), Math.fround(0.9145508), Math.fround(1.8214285));
var _M0FP35azhzx4mk486client7spritesN6recordS5627 = new _M0TP35azhzx4mk486client6Sprite("Mark54", Math.fround(0.4008789), Math.fround(0.44580078), Math.fround(0.41015625), Math.fround(0.4428711), Math.fround(6.3333335));
var _M0FP35azhzx4mk486client7spritesN6recordS5628 = new _M0TP35azhzx4mk486client6Sprite("Mark7", Math.fround(0.9523926), Math.fround(0.123046875), Math.fround(0.97998047), Math.fround(0.095214844), Math.fround(1.9824561));
var _M0FP35azhzx4mk486client7spritesN6recordS5629 = new _M0TP35azhzx4mk486client6Sprite("Mark8", Math.fround(0.20117188), Math.fround(0.92089844), Math.fround(0.20263672), Math.fround(0.9199219), Math.fround(3));
var _M0FP35azhzx4mk486client7spritesN6recordS5630 = new _M0TP35azhzx4mk486client6Sprite("Mark9", Math.fround(0.20117188), Math.fround(0.91796875), Math.fround(0.20239258), Math.fround(0.9140625), Math.fround(0.625));
var _M0FP35azhzx4mk486client7spritesN6recordS5631 = new _M0TP35azhzx4mk486client6Sprite("MarkBViii", Math.fround(0.9523926), Math.fround(0.14453125), Math.fround(0.97387695), Math.fround(0.125), Math.fround(2.2));
var _M0FP35azhzx4mk486client7spritesN6recordS5632 = new _M0TP35azhzx4mk486client6Sprite("Mistral", Math.fround(0.96899414), Math.fround(0.328125), Math.fround(0.9729004), Math.fround(0.32714844), Math.fround(8));
var _M0FP35azhzx4mk486client7spritesN6recordS5633 = new _M0TP35azhzx4mk486client6Sprite("Mk70", Math.fround(0.18847656), Math.fround(0.9116211), Math.fround(0.19189453), Math.fround(0.91064453), Math.fround(7));
var _M0FP35azhzx4mk486client7spritesN6recordS5634 = new _M0TP35azhzx4mk486client6Sprite("Momi", Math.fround(0.27172852), Math.fround(0.47314453), Math.fround(0.41137695), Math.fround(0.4482422), Math.fround(11.215686));
var _M0FP35azhzx4mk486client7spritesN6recordS5635 = new _M0TP35azhzx4mk486client6Sprite("Montana", Math.fround(0.24633789), Math.fround(0.72998047), Math.fround(0.4963379), Math.fround(0.6645508), Math.fround(7.641791));
var _M0FP35azhzx4mk486client7spritesN6recordS5636 = new _M0TP35azhzx4mk486client6Sprite("Moskva", Math.fround(0), Math.fround(0.8144531), Math.fround(0.20800781), Math.fround(0.74121094), Math.fround(5.68));
var _M0FP35azhzx4mk486client7spritesN6recordS5637 = new _M0TP35azhzx4mk486client6Sprite("Nsm", Math.fround(0.9909668), Math.fround(0.36914062), Math.fround(0.9995117), Math.fround(0.3647461), Math.fround(3.8888888));
var _M0FP35azhzx4mk486client7spritesN6recordS5638 = new _M0TP35azhzx4mk486client6Sprite("Oberon", Math.fround(0.20385742), Math.fround(0.9995117), Math.fround(0.3474121), Math.fround(0.97314453), Math.fround(10.888889));
var _M0FP35azhzx4mk486client7spritesN6recordS5639 = new _M0TP35azhzx4mk486client6Sprite("Of45", Math.fround(0.34326172), Math.fround(0.5957031), Math.fround(0.34545898), Math.fround(0.59472656), Math.fround(4.5));
var _M0FP35azhzx4mk486client7spritesN6recordS5640 = new _M0TP35azhzx4mk486client6Sprite("Ogon", Math.fround(0.5317383), Math.fround(0.9794922), Math.fround(0.53686523), Math.fround(0.9692383), Math.fround(1));
var _M0FP35azhzx4mk486client7spritesN6recordS5641 = new _M0TP35azhzx4mk486client6Sprite("Ohio", Math.fround(0.8010254), Math.fround(0.2919922), Math.fround(0.998291), Math.fround(0.2626953), Math.fround(13.466666));
var _M0FP35azhzx4mk486client7spritesN6recordS5642 = new _M0TP35azhzx4mk486client6Sprite("OilPlatform", Math.fround(0), Math.fround(0.24365234), Math.fround(0.12182617), Math.fround(0), Math.fround(1));
var _M0FP35azhzx4mk486client7spritesN6recordS5643 = new _M0TP35azhzx4mk486client6Sprite("Olympias", Math.fround(0.38793945), Math.fround(0.44091797), Math.fround(0.47973633), Math.fround(0.41308594), Math.fround(6.5964913));
var _M0FP35azhzx4mk486client7spritesN6recordS5644 = new _M0TP35azhzx4mk486client6Sprite("Osa", Math.fround(0.24731445), Math.fround(0.5595703), Math.fround(0.3413086), Math.fround(0.5229492), Math.fround(5.133333));
var _M0FP35azhzx4mk486client7spritesN6recordS5645 = new _M0TP35azhzx4mk486client6Sprite("OtoMelara76Mm", Math.fround(0.9748535), Math.fround(0.14501953), Math.fround(0.99072266), Math.fround(0.13183594), Math.fround(2.4074075));
var _M0FP35azhzx4mk486client7spritesN6recordS5646 = new _M0TP35azhzx4mk486client6Sprite("P15", Math.fround(0.4116211), Math.fround(0.6616211), Math.fround(0.4255371), Math.fround(0.65185547), Math.fround(2.85));
var _M0FP35azhzx4mk486client7spritesN6recordS5647 = new _M0TP35azhzx4mk486client6Sprite("P700", Math.fround(0.36376953), Math.fround(0.6616211), Math.fround(0.37329102), Math.fround(0.6557617), Math.fround(3.25));
var _M0FP35azhzx4mk486client7spritesN6recordS5648 = new _M0TP35azhzx4mk486client6Sprite("Pt34", Math.fround(0.9194336), Math.fround(0.18603516), Math.fround(0.99194336), Math.fround(0.14697266), Math.fround(3.7125));
var _M0FP35azhzx4mk486client7spritesN6recordS5649 = new _M0TP35azhzx4mk486client6Sprite("RatepKomar", Math.fround(0.99609375), Math.fround(0.24511719), Math.fround(0.9992676), Math.fround(0.23828125), Math.fround(0.9285714));
var _M0FP35azhzx4mk486client7spritesN6recordS5650 = new _M0TP35azhzx4mk486client6Sprite("Rbs15", Math.fround(0.40234375), Math.fround(0.8618164), Math.fround(0.4099121), Math.fround(0.8574219), Math.fround(3.4444444));
var _M0FP35azhzx4mk486client7spritesN6recordS5651 = new _M0TP35azhzx4mk486client6Sprite("Rim116", Math.fround(0.9641113), Math.fround(0.328125), Math.fround(0.9680176), Math.fround(0.32714844), Math.fround(8));
var _M0FP35azhzx4mk486client7spritesN6recordS5652 = new _M0TP35azhzx4mk486client6Sprite("Rpk6", Math.fround(0.17895508), Math.fround(0.9121094), Math.fround(0.1875), Math.fround(0.91064453), Math.fround(11.666667));
var _M0FP35azhzx4mk486client7spritesN6recordS5653 = new _M0TP35azhzx4mk486client6Sprite("S300", Math.fround(0.37939453), Math.fround(0.6616211), Math.fround(0.38549805), Math.fround(0.65966797), Math.fround(6.25));
var _M0FP35azhzx4mk486client7spritesN6recordS5654 = new _M0TP35azhzx4mk486client6Sprite("Scrap", Math.fround(0.9885254), Math.fround(0.020996094), Math.fround(0.99902344), Math.fround(0), Math.fround(1));
var _M0FP35azhzx4mk486client7spritesN6recordS5655 = new _M0TP35azhzx4mk486client6Sprite("Seahawk", Math.fround(0.20898438), Math.fround(0.79785156), Math.fround(0.24365234), Math.fround(0.74121094), Math.fround(1.2241379));
var _M0FP35azhzx4mk486client7spritesN6recordS5656 = new _M0TP35azhzx4mk486client6Sprite("Seawolf", Math.fround(0.8010254), Math.fround(0.05126953), Math.fround(0.95825195), Math.fround(0), Math.fround(6.133333));
var _M0FP35azhzx4mk486client7spritesN6recordS5657 = new _M0TP35azhzx4mk486client6Sprite("Set65", Math.fround(0.38793945), Math.fround(0.44482422), Math.fround(0.39990234), Math.fround(0.4428711), Math.fround(12.25));
var _M0FP35azhzx4mk486client7spritesN6recordS5658 = new _M0TP35azhzx4mk486client6Sprite("Shtorm", Math.fround(0.5317383), Math.fround(0.98828125), Math.fround(0.53808594), Math.fround(0.9814453), Math.fround(1.8571428));
var _M0FP35azhzx4mk486client7spritesN6recordS5659 = new _M0TP35azhzx4mk486client6Sprite("Skipjack", Math.fround(0.8010254), Math.fround(0.37060547), Math.fround(0.93359375), Math.fround(0.3305664), Math.fround(6.621951));
var _M0FP35azhzx4mk486client7spritesN6recordS5660 = new _M0TP35azhzx4mk486client6Sprite("Skjold", Math.fround(0.68188477), Math.fround(0.99121094), Math.fround(0.7861328), Math.fround(0.93115234), Math.fround(3.4715447));
var _M0FP35azhzx4mk486client7spritesN6recordS5661 = new _M0TP35azhzx4mk486client6Sprite("SuperEtendard", Math.fround(0.9592285), Math.fround(0.05029297), Math.fround(0.9724121), Math.fround(0.032714844), Math.fround(1.5));
var _M0FP35azhzx4mk486client7spritesN6recordS5662 = new _M0TP35azhzx4mk486client6Sprite("SuperFrelon", Math.fround(0.9345703), Math.fround(0.36523438), Math.fround(0.95581055), Math.fround(0.3305664), Math.fround(1.2253522));
var _M0FP35azhzx4mk486client7spritesN6recordS5663 = new _M0TP35azhzx4mk486client6Sprite("TC2N", Math.fround(0.3544922), Math.fround(0.5917969), Math.fround(0.36157227), Math.fround(0.58935547), Math.fround(5.8));
var _M0FP35azhzx4mk486client7spritesN6recordS5664 = new _M0TP35azhzx4mk486client6Sprite("Tanker", Math.fround(0.48242188), Math.fround(0.86376953), Math.fround(0.68481445), Math.fround(0.7939453), Math.fround(5.7972026));
var _M0FP35azhzx4mk486client7spritesN6recordS5665 = new _M0TP35azhzx4mk486client6Sprite("Tau2000", Math.fround(0.35913086), Math.fround(0.6616211), Math.fround(0.36157227), Math.fround(0.6611328), Math.fround(10));
var _M0FP35azhzx4mk486client7spritesN6recordS5666 = new _M0TP35azhzx4mk486client6Sprite("TerryFox", Math.fround(0.5390625), Math.fround(0.98828125), Math.fround(0.6809082), Math.fround(0.93115234), Math.fround(4.9658117));
var _M0FP35azhzx4mk486client7spritesN6recordS5667 = new _M0TP35azhzx4mk486client6Sprite("Tomahawk", Math.fround(0.7871094), Math.fround(0.9370117), Math.fround(0.79345703), Math.fround(0.93115234), Math.fround(2.1666667));
var _M0FP35azhzx4mk486client7spritesN6recordS5668 = new _M0TP35azhzx4mk486client6Sprite("Torped45", Math.fround(0.35327148), Math.fround(0.66259766), Math.fround(0.3581543), Math.fround(0.6611328), Math.fround(6.6666665));
var _M0FP35azhzx4mk486client7spritesN6recordS5669 = new _M0TP35azhzx4mk486client6Sprite("Town", Math.fround(0.40234375), Math.fround(0.91259766), Math.fround(0.60546875), Math.fround(0.86572266), Math.fround(8.666667));
var _M0FP35azhzx4mk486client7spritesN6recordS5670 = new _M0TP35azhzx4mk486client6Sprite("TuoChiang", Math.fround(0.8010254), Math.fround(0.20214844), Math.fround(0.91845703), Math.fround(0.14697266), Math.fround(4.256637));
var _M0FP35azhzx4mk486client7spritesN6recordS5671 = new _M0TP35azhzx4mk486client6Sprite("Type055", Math.fround(0), Math.fround(0.9902344), Math.fround(0.20288086), Math.fround(0.9428711), Math.fround(8.56701));
var _M0FP35azhzx4mk486client7spritesN6recordS5672 = new _M0TP35azhzx4mk486client6Sprite("Type212A", Math.fround(0.27392578), Math.fround(0.4423828), Math.fround(0.3869629), Math.fround(0.41308594), Math.fround(7.7166667));
var _M0FP35azhzx4mk486client7spritesN6recordS5673 = new _M0TP35azhzx4mk486client6Sprite("Type53", Math.fround(0.58032227), Math.fround(0.92822266), Math.fround(0.6052246), Math.fround(0.92333984), Math.fround(10.2));
var _M0FP35azhzx4mk486client7spritesN6recordS5674 = new _M0TP35azhzx4mk486client6Sprite("TypeViic", Math.fround(0.7871094), Math.fround(1), Math.fround(0.9108887), Math.fround(0.9765625), Math.fround(10.5625));
var _M0FP35azhzx4mk486client7spritesN6recordS5675 = new _M0TP35azhzx4mk486client6Sprite("V611", Math.fround(0.9916992), Math.fround(0.14453125), Math.fround(0.998291), Math.fround(0.14160156), Math.fround(4.5));
var _M0FP35azhzx4mk486client7spritesN6recordS5676 = new _M0TP35azhzx4mk486client6Sprite("VickersMkH12In", Math.fround(0.17895508), Math.fround(0.9355469), Math.fround(0.20019531), Math.fround(0.9140625), Math.fround(1.9772727));
var _M0FP35azhzx4mk486client7spritesN6recordS5677 = new _M0TP35azhzx4mk486client6Sprite("Visby", Math.fround(0.24731445), Math.fround(0.5209961), Math.fround(0.3762207), Math.fround(0.48388672), Math.fround(6.9473686));
var _M0FP35azhzx4mk486client7spritesN6recordS5678 = new _M0TP35azhzx4mk486client6Sprite("Vt1", Math.fround(0.97924805), Math.fround(0.32763672), Math.fround(0.9812012), Math.fround(0.32714844), Math.fround(8));
var _M0FP35azhzx4mk486client7spritesN6recordS5679 = new _M0TP35azhzx4mk486client6Sprite("Wz0839", Math.fround(0.60253906), Math.fround(0.91796875), Math.fround(0.6040039), Math.fround(0.9145508), Math.fround(0.85714287));
var _M0FP35azhzx4mk486client7spritesN6recordS5680 = new _M0TP35azhzx4mk486client6Sprite("Yamato", Math.fround(0), Math.fround(0.7392578), Math.fround(0.24536133), Math.fround(0.6645508), Math.fround(6.5686274));
var _M0FP35azhzx4mk486client7spritesN6recordS5681 = new _M0TP35azhzx4mk486client6Sprite("Yasen", Math.fround(0.36572266), Math.fround(0.96728516), Math.fround(0.53808594), Math.fround(0.9145508), Math.fround(6.537037));
var _M0FP35azhzx4mk486client7spritesN6recordS5682 = new _M0TP35azhzx4mk486client6Sprite("Yj18", Math.fround(0.9890137), Math.fround(0.23046875), Math.fround(0.9980469), Math.fround(0.2211914), Math.fround(1.9473684));
var _M0FP35azhzx4mk486client7spritesN6recordS5683 = new _M0TP35azhzx4mk486client6Sprite("Zubr", Math.fround(0.685791), Math.fround(0.87890625), Math.fround(0.8000488), Math.fround(0.7939453), Math.fround(2.689655));
var _M0FP35azhzx4mk486client7spritesN6recordS5684 = new _M0TP35azhzx4mk486client6Sprite("Zumwalt", Math.fround(0.1928711), Math.fround(0.9121094), Math.fround(0.4013672), Math.fround(0.8574219), Math.fround(7.625));
var _M0FP35azhzx4mk486client7spritesN6recordS5685 = new _M0TP35azhzx4mk486client6Sprite("contact", Math.fround(0.982666), Math.fround(0.35058594), Math.fround(0.99438477), Math.fround(0.32714844), Math.fround(1));
var _M0FP35azhzx4mk486client7sprites = new _M0TPB5ArrayGRP35azhzx4mk486client6SpriteE([_M0FP35azhzx4mk486client7spritesN6recordS5548, _M0FP35azhzx4mk486client7spritesN6recordS5549, _M0FP35azhzx4mk486client7spritesN6recordS5550, _M0FP35azhzx4mk486client7spritesN6recordS5551, _M0FP35azhzx4mk486client7spritesN6recordS5552, _M0FP35azhzx4mk486client7spritesN6recordS5553, _M0FP35azhzx4mk486client7spritesN6recordS5554, _M0FP35azhzx4mk486client7spritesN6recordS5555, _M0FP35azhzx4mk486client7spritesN6recordS5556, _M0FP35azhzx4mk486client7spritesN6recordS5557, _M0FP35azhzx4mk486client7spritesN6recordS5558, _M0FP35azhzx4mk486client7spritesN6recordS5559, _M0FP35azhzx4mk486client7spritesN6recordS5560, _M0FP35azhzx4mk486client7spritesN6recordS5561, _M0FP35azhzx4mk486client7spritesN6recordS5562, _M0FP35azhzx4mk486client7spritesN6recordS5563, _M0FP35azhzx4mk486client7spritesN6recordS5564, _M0FP35azhzx4mk486client7spritesN6recordS5565, _M0FP35azhzx4mk486client7spritesN6recordS5566, _M0FP35azhzx4mk486client7spritesN6recordS5567, _M0FP35azhzx4mk486client7spritesN6recordS5568, _M0FP35azhzx4mk486client7spritesN6recordS5569, _M0FP35azhzx4mk486client7spritesN6recordS5570, _M0FP35azhzx4mk486client7spritesN6recordS5571, _M0FP35azhzx4mk486client7spritesN6recordS5572, _M0FP35azhzx4mk486client7spritesN6recordS5573, _M0FP35azhzx4mk486client7spritesN6recordS5574, _M0FP35azhzx4mk486client7spritesN6recordS5575, _M0FP35azhzx4mk486client7spritesN6recordS5576, _M0FP35azhzx4mk486client7spritesN6recordS5577, _M0FP35azhzx4mk486client7spritesN6recordS5578, _M0FP35azhzx4mk486client7spritesN6recordS5579, _M0FP35azhzx4mk486client7spritesN6recordS5580, _M0FP35azhzx4mk486client7spritesN6recordS5581, _M0FP35azhzx4mk486client7spritesN6recordS5582, _M0FP35azhzx4mk486client7spritesN6recordS5583, _M0FP35azhzx4mk486client7spritesN6recordS5584, _M0FP35azhzx4mk486client7spritesN6recordS5585, _M0FP35azhzx4mk486client7spritesN6recordS5586, _M0FP35azhzx4mk486client7spritesN6recordS5587, _M0FP35azhzx4mk486client7spritesN6recordS5588, _M0FP35azhzx4mk486client7spritesN6recordS5589, _M0FP35azhzx4mk486client7spritesN6recordS5590, _M0FP35azhzx4mk486client7spritesN6recordS5591, _M0FP35azhzx4mk486client7spritesN6recordS5592, _M0FP35azhzx4mk486client7spritesN6recordS5593, _M0FP35azhzx4mk486client7spritesN6recordS5594, _M0FP35azhzx4mk486client7spritesN6recordS5595, _M0FP35azhzx4mk486client7spritesN6recordS5596, _M0FP35azhzx4mk486client7spritesN6recordS5597, _M0FP35azhzx4mk486client7spritesN6recordS5598, _M0FP35azhzx4mk486client7spritesN6recordS5599, _M0FP35azhzx4mk486client7spritesN6recordS5600, _M0FP35azhzx4mk486client7spritesN6recordS5601, _M0FP35azhzx4mk486client7spritesN6recordS5602, _M0FP35azhzx4mk486client7spritesN6recordS5603, _M0FP35azhzx4mk486client7spritesN6recordS5604, _M0FP35azhzx4mk486client7spritesN6recordS5605, _M0FP35azhzx4mk486client7spritesN6recordS5606, _M0FP35azhzx4mk486client7spritesN6recordS5607, _M0FP35azhzx4mk486client7spritesN6recordS5608, _M0FP35azhzx4mk486client7spritesN6recordS5609, _M0FP35azhzx4mk486client7spritesN6recordS5610, _M0FP35azhzx4mk486client7spritesN6recordS5611, _M0FP35azhzx4mk486client7spritesN6recordS5612, _M0FP35azhzx4mk486client7spritesN6recordS5613, _M0FP35azhzx4mk486client7spritesN6recordS5614, _M0FP35azhzx4mk486client7spritesN6recordS5615, _M0FP35azhzx4mk486client7spritesN6recordS5616, _M0FP35azhzx4mk486client7spritesN6recordS5617, _M0FP35azhzx4mk486client7spritesN6recordS5618, _M0FP35azhzx4mk486client7spritesN6recordS5619, _M0FP35azhzx4mk486client7spritesN6recordS5620, _M0FP35azhzx4mk486client7spritesN6recordS5621, _M0FP35azhzx4mk486client7spritesN6recordS5622, _M0FP35azhzx4mk486client7spritesN6recordS5623, _M0FP35azhzx4mk486client7spritesN6recordS5624, _M0FP35azhzx4mk486client7spritesN6recordS5625, _M0FP35azhzx4mk486client7spritesN6recordS5626, _M0FP35azhzx4mk486client7spritesN6recordS5627, _M0FP35azhzx4mk486client7spritesN6recordS5628, _M0FP35azhzx4mk486client7spritesN6recordS5629, _M0FP35azhzx4mk486client7spritesN6recordS5630, _M0FP35azhzx4mk486client7spritesN6recordS5631, _M0FP35azhzx4mk486client7spritesN6recordS5632, _M0FP35azhzx4mk486client7spritesN6recordS5633, _M0FP35azhzx4mk486client7spritesN6recordS5634, _M0FP35azhzx4mk486client7spritesN6recordS5635, _M0FP35azhzx4mk486client7spritesN6recordS5636, _M0FP35azhzx4mk486client7spritesN6recordS5637, _M0FP35azhzx4mk486client7spritesN6recordS5638, _M0FP35azhzx4mk486client7spritesN6recordS5639, _M0FP35azhzx4mk486client7spritesN6recordS5640, _M0FP35azhzx4mk486client7spritesN6recordS5641, _M0FP35azhzx4mk486client7spritesN6recordS5642, _M0FP35azhzx4mk486client7spritesN6recordS5643, _M0FP35azhzx4mk486client7spritesN6recordS5644, _M0FP35azhzx4mk486client7spritesN6recordS5645, _M0FP35azhzx4mk486client7spritesN6recordS5646, _M0FP35azhzx4mk486client7spritesN6recordS5647, _M0FP35azhzx4mk486client7spritesN6recordS5648, _M0FP35azhzx4mk486client7spritesN6recordS5649, _M0FP35azhzx4mk486client7spritesN6recordS5650, _M0FP35azhzx4mk486client7spritesN6recordS5651, _M0FP35azhzx4mk486client7spritesN6recordS5652, _M0FP35azhzx4mk486client7spritesN6recordS5653, _M0FP35azhzx4mk486client7spritesN6recordS5654, _M0FP35azhzx4mk486client7spritesN6recordS5655, _M0FP35azhzx4mk486client7spritesN6recordS5656, _M0FP35azhzx4mk486client7spritesN6recordS5657, _M0FP35azhzx4mk486client7spritesN6recordS5658, _M0FP35azhzx4mk486client7spritesN6recordS5659, _M0FP35azhzx4mk486client7spritesN6recordS5660, _M0FP35azhzx4mk486client7spritesN6recordS5661, _M0FP35azhzx4mk486client7spritesN6recordS5662, _M0FP35azhzx4mk486client7spritesN6recordS5663, _M0FP35azhzx4mk486client7spritesN6recordS5664, _M0FP35azhzx4mk486client7spritesN6recordS5665, _M0FP35azhzx4mk486client7spritesN6recordS5666, _M0FP35azhzx4mk486client7spritesN6recordS5667, _M0FP35azhzx4mk486client7spritesN6recordS5668, _M0FP35azhzx4mk486client7spritesN6recordS5669, _M0FP35azhzx4mk486client7spritesN6recordS5670, _M0FP35azhzx4mk486client7spritesN6recordS5671, _M0FP35azhzx4mk486client7spritesN6recordS5672, _M0FP35azhzx4mk486client7spritesN6recordS5673, _M0FP35azhzx4mk486client7spritesN6recordS5674, _M0FP35azhzx4mk486client7spritesN6recordS5675, _M0FP35azhzx4mk486client7spritesN6recordS5676, _M0FP35azhzx4mk486client7spritesN6recordS5677, _M0FP35azhzx4mk486client7spritesN6recordS5678, _M0FP35azhzx4mk486client7spritesN6recordS5679, _M0FP35azhzx4mk486client7spritesN6recordS5680, _M0FP35azhzx4mk486client7spritesN6recordS5681, _M0FP35azhzx4mk486client7spritesN6recordS5682, _M0FP35azhzx4mk486client7spritesN6recordS5683, _M0FP35azhzx4mk486client7spritesN6recordS5684, _M0FP35azhzx4mk486client7spritesN6recordS5685], 138);
var _M0FP35azhzx4mk486client12sprite__vert = "#version 300 es\nin vec2 a_pos;\nin vec2 a_uv;\nuniform vec2 u_view;\nuniform vec2 u_camera;\nout vec2 v_uv;\nvoid main() {\n  vec2 p = (a_pos - u_camera) / u_view;\n  gl_Position = vec4(p.x, -p.y, 0.0, 1.0);\n  v_uv = a_uv;\n}\n";
var _M0FP35azhzx4mk486client12sprite__frag = "#version 300 es\nprecision mediump float;\nin vec2 v_uv;\nuniform sampler2D u_tex;\nuniform vec4 u_tint;\nout vec4 out_color;\nvoid main() {\n  vec4 c = texture(u_tex, v_uv);\n  out_color = vec4(c.rgb * u_tint.rgb, c.a * u_tint.a);\n}\n";
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1726 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(437.35));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1727 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1728 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1729 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1726, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1727, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1728);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1730 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(426.61));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1731 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1732 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1733 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1730, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1731, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1732);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1734 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(442.64288));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1735 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1736 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1737 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1734, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1735, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1736);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1738 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(447.4));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1739 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1740 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1741 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1738, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1739, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1740);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1742 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(430.2559));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1743 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1744 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1745 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1742, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1743, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1744);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1746 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(458.8));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1747 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1748 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1749 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1746, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1747, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1748);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1750 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(442.93));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1751 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1752 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1753 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1750, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1751, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1752);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1754 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(469.3));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1755 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1756 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1757 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1754, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1755, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1756);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1758 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(739.9));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1759 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1169.95));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1760 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(641.625));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1761 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1758, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1759, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1760);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1762 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(862));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1763 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1231));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1764 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(427));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1765 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1762, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1763, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1764);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1766 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1767 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1768 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1769 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1770 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1771 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1772 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1773 = 76;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1774 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-2), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1775 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-18.25), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1776 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS1774, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1775];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1777 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1124.8));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1778 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1362.4));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1779 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1780 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1777, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1778, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1779);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1781 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1782 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1783 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1784 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1785 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1786 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1787 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1788 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1789 = 64;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1790 = 64;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1791 = 64;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1792 = 64;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1793 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-1), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1794 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS1793];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1795 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(625));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1796 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1112.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1797 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(387.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1798 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1795, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1796, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1797);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1799 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1800 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1801 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1802 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1803 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1804 = 68;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1805 = 84;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1806 = 84;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1807 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1195));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1808 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1397.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1809 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1810 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1807, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1808, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1809);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1811 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1812 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1813 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1814 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1815 = 4;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1816 = 4;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1817 = 5;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1818 = 5;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1819 = 62;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1820 = 62;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1821 = 62;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1822 = 62;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1823 = 74;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1824 = 74;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1825 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(4.03893), Math.fround(-15.8169));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1826 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS1825];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1827 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(882.69995));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1828 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1829 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1830 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1827, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1828, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1829);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1831 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1832 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1833 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1834 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1835 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1836 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1837 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1838 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1839 = 4;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1840 = 4;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1841 = 81;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1842 = 81;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1843 = 81;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1844 = 81;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1845 = 81;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1846 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(20.8012), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1847 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-5.8322), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1848 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS1846, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1847];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1849 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(697));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1850 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1851 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1852 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1849, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1850, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1851);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1853 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1854 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-39), Math.fround(-0.8));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1855 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS1854];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1856 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(815.242));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1857 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1858 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1859 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1856, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1857, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1858);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1860 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1861 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1862 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1863 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1864 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1865 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1866 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1867 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1868 = 86;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1869 = 86;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1870 = 86;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1871 = 86;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1872 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-0.822), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1873 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS1872];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1874 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1197.3999));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1875 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1398.7));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1876 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1877 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1874, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1875, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1876);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1878 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1879 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1880 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1881 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1882 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1883 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1884 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1885 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1886 = 77;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1887 = 77;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1888 = 77;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1889 = 77;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1890 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-5.38), Math.fround(-12.71));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1891 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS1890];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1892 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(505));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1893 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1894 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1895 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1892, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1893, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1894);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1896 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1897 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1898 = 66;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1899 = 66;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1900 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(0), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1901 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS1900];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1902 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(744.4));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1903 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1172.2));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1904 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(407.4));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1905 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1902, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1903, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1904);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1906 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1907 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1908 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1909 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1910 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1911 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1912 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1913 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1914 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1915 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1916 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1917 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1918 = 4;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1919 = 5;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1920 = 76;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1921 = 76;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1922 = 76;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1923 = 76;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1924 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(9.5), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1925 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-4.5), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1926 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS1924, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1925];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1927 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(688.45));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1928 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1144.225));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1929 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1930 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1927, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1928, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1929);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1931 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1932 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1933 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1934 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1935 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1936 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1937 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1938 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1939 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1940 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1941 = 70;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1942 = 70;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1943 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(7.9804), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1944 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS1943];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1945 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(745));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1946 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1172.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1947 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(407.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1948 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1945, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1946, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1947);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1949 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1950 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1951 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1952 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1953 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1954 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1955 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1956 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1957 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1958 = 73;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1959 = 78;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1960 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(1.4), Math.fround(1.68));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1961 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(1.4), Math.fround(-1.68));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1962 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS1960, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1961];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1963 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(456.55));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1964 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1965 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1966 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1963, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1964, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1965);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1967 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(695.2));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1968 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1969 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(623));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1970 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1967, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1968, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1969);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1971 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(558.4429));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1972 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1973 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1974 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1971, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1972, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1973);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1975 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1211.2));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1976 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1405.6));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1977 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1978 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1975, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1976, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1977);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1979 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1980 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1981 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1982 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1983 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1984 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1985 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1986 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1987 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1988 = 80;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1989 = 80;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1990 = 80;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1991 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-4.41), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1992 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-30.58), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1993 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS1991, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1992];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1994 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1156));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1995 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1378));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1996 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(476));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS1997 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS1994, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1995, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1996);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1998 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS1999 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2000 = 69;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2001 = 69;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2002 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-19), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2003 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS2002];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2004 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(889));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2005 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1244.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2006 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(431.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2007 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2004, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2005, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2006);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2008 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2009 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2010 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2011 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2012 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2013 = 83;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2014 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(3.74), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2015 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-24.21), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2016 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS2014, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2015];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2017 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(476.2));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2018 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1038.1));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2019 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2020 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2017, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2018, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2019);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2021 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2022 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2023 = 63;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2024 = 63;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2025 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(907.30005));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2026 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1253.65));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2027 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2028 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2025, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2026, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2027);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2029 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2030 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2031 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2032 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2033 = 4;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2034 = 4;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2035 = 5;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2036 = 5;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2037 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2038 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2039 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2040 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2041 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2042 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2043 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2044 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2045 = 71;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2046 = 71;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2047 = 71;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2048 = 71;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2049 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(7), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2050 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS2049];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2051 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(687.4));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2052 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1143.7));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2053 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2054 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2051, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2052, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2053);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2055 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(655.9));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2056 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1127.95));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2057 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2058 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2055, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2056, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2057);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2059 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2060 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2061 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2062 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2063 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2064 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2065 = 4;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2066 = 76;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2067 = 76;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2068 = 76;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2069 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(7.84), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2070 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-3.09), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2071 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS2069, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2070];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2072 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1242.3999));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2073 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1421.2));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2074 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2075 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2072, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2073, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2074);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2076 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2077 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2078 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2079 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2080 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2081 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2082 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2083 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2084 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2085 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2086 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2087 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2088 = 80;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2089 = 80;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2090 = 80;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2091 = 80;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2092 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(10), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2093 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-14.5), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2094 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS2092, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2093];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2095 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(967));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2096 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1283.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2097 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(444.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2098 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2095, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2096, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2097);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2099 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2100 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2101 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2102 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2103 = 85;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2104 = 85;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2105 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-13.35), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2106 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS2105];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2107 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(670));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2108 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2109 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(612.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2110 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2107, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2108, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2109);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2111 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(910));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2112 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1255));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2113 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(712.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2114 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2111, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2112, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2113);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2115 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(510.7));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2116 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2117 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2118 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2115, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2116, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2117);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2119 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(515.8));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2120 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1057.9));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2121 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2122 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2119, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2120, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2121);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2123 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2124 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2125 = 63;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2126 = 63;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2127 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(469));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2128 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2129 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2130 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2127, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2128, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2129);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2131 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(724));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2132 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1162));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2133 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(635));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2134 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2131, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2132, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2133);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2135 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(630.13));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2136 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1115.065));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2137 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(595.8875));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2138 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2135, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2136, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2137);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2139 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(542.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2140 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1071.25));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2141 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(373.75));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2142 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2139, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2140, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2141);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2143 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2144 = 83;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2145 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(937));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2146 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2147 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2148 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2145, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2146, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2147);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2149 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-77), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2150 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS2149];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2151 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(664));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2152 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1132));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2153 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2154 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2151, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2152, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2153);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2155 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(7.308), Math.fround(4.531));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2156 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(7.308), Math.fround(-4.531));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2157 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS2155, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2156];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2158 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(581.2));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2159 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1090.6));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2160 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(380.2));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2161 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2158, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2159, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2160);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2162 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2163 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2164 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2165 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2166 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2167 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2168 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2169 = 83;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2170 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(940.9));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2171 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1270.45));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2172 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2173 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2170, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2171, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2172);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2174 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2175 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2176 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2177 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2178 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2179 = 3;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2180 = 4;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2181 = 4;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2182 = 4;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2183 = 5;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2184 = 5;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2185 = 5;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2186 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2187 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2188 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2189 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2190 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2191 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2192 = 72;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2193 = 72;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2194 = 72;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2195 = 72;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2196 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(17), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2197 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-8), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2198 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS2196, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2197];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2199 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(940));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2200 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1270));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2201 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(440));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2202 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2199, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2200, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2201);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2203 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2204 = 75;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2205 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-7.34), Math.fround(1.45));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2206 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-7.34), Math.fround(-1.45));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2207 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-17.34), Math.fround(1.45));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2208 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-17.34), Math.fround(-1.45));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2209 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS2205, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2206, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2207, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2208];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2210 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(568));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2211 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1084));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2212 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(570));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2213 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2210, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2211, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2212);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2214 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(601.3));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2215 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2216 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(583.875));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2217 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2214, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2215, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2216);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2218 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2219 = 67;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2220 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(618.1));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2221 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1109.05));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2222 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(386.35));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2223 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2220, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2221, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2222);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2224 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2225 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2226 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2227 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2228 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2229 = 73;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2230 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1189));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2231 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1394.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2232 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2233 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2230, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2231, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2232);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2234 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2235 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2236 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2237 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2238 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2239 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2240 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2241 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2242 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2243 = 65;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2244 = 65;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2245 = 65;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2246 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-24.7), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2247 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS2246];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2248 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(790));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2249 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1195));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2250 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(662.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2251 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2248, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2249, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2250);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2252 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(571));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2253 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1085.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2254 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2255 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2252, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2253, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2254);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2256 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2257 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2258 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2259 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2260 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2261 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2262 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2263 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2264 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2265 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2266 = 2;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2267 = 82;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2268 = 63;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2269 = 63;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2270 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-22.5), Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2271 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-22.5), Math.fround(6.91));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2272 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-22.5), Math.fround(-6.91));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2273 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS2270, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2271, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2272];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2274 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(970));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2275 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(1285));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2276 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(445));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2277 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2274, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2275, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2276);
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2278 = 0;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2279 = 1;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2280 = 79;
var _M0FP35azhzx4mk486common19entity__data__tableN6constrS2281 = 79;
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2282 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-0.09), Math.fround(0.1));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2283 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-18.58), Math.fround(-0.72));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2284 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS2282, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2283];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2285 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2286 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2287 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2288 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2285, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2286, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2287);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2289 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2290 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2291 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2292 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2289, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2290, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2291);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2293 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2294 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2295 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2296 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2293, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2294, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2295);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2297 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2298 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2299 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2300 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2297, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2298, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2299);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2301 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2302 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2303 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2304 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2301, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2302, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2303);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2305 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2306 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2307 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2308 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2305, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2306, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2307);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2309 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2310 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2311 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2312 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2309, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2310, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2311);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2313 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2314 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2315 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2316 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2313, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2314, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2315);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2317 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2318 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2319 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2320 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2317, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2318, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2319);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2321 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(7), Math.fround(21));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2322 = new _M0TP35azhzx4mk486common7Exhaust(Math.fround(-23), Math.fround(21));
var _M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2323 = [_M0FP35azhzx4mk486common19entity__data__tableN6recordS2321, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2322];
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2324 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2325 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2326 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2327 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2324, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2325, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2326);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2328 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2329 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2330 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2331 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2328, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2329, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2330);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2332 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2333 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2334 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2335 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2332, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2333, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2334);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2336 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2337 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2338 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2339 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2336, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2337, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2338);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2340 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2341 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2342 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2343 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2340, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2341, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2342);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2344 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2345 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2346 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2347 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2344, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2345, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2346);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2348 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2349 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2350 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2351 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2348, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2349, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2350);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2352 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2353 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2354 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2355 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2352, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2353, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2354);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2356 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2357 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2358 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2359 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2356, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2357, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2358);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2360 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2361 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2362 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2363 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2360, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2361, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2362);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2364 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2365 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2366 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2367 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2364, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2365, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2366);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2368 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2369 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2370 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2371 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2368, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2369, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2370);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2372 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2373 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2374 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2375 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2372, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2373, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2374);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2376 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2377 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2378 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2379 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2376, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2377, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2378);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2380 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2381 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2382 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2383 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2380, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2381, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2382);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2384 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2385 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2386 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2387 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2384, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2385, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2386);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2388 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2389 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2390 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2391 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2388, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2389, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2390);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2392 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2393 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2394 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2395 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2392, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2393, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2394);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2396 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2397 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2398 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2399 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2396, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2397, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2398);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2400 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2401 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2402 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2403 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2400, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2401, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2402);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2404 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2405 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2406 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2407 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2404, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2405, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2406);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2408 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2409 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2410 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2411 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2408, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2409, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2410);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2412 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2413 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2414 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2415 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2412, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2413, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2414);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2416 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2417 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2418 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2419 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2416, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2417, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2418);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2420 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2421 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2422 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2423 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2420, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2421, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2422);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2424 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2425 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2426 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2427 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2424, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2425, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2426);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2428 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2429 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2430 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2431 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2428, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2429, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2430);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2432 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2433 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2434 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2435 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2432, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2433, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2434);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2436 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2437 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2438 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2439 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2436, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2437, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2438);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2440 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2441 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2442 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2443 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2440, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2441, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2442);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2444 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2445 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2446 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2447 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2444, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2445, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2446);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2448 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2449 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2450 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2451 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2448, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2449, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2450);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2452 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2453 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2454 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2455 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2452, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2453, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2454);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2456 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2457 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2458 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(266.375));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2459 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2456, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2457, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2458);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2460 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2461 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2462 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(125));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2463 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2460, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2461, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2462);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2464 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2465 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(522.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2466 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2467 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2464, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2465, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2466);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2468 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2469 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(542));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2470 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2471 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2468, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2469, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2470);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2472 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2473 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2474 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2475 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2472, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2473, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2474);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2476 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2477 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2478 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2479 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2476, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2477, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2478);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2480 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2481 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2482 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(283));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2483 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2480, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2481, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2482);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2484 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2485 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(518.3));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2486 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2487 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2484, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2485, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2486);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2488 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2489 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(530));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2490 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2491 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2488, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2489, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2490);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2492 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2493 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(519));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2494 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2495 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2492, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2493, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2494);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2496 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2497 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(534));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2498 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2499 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2496, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2497, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2498);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2500 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2501 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(524));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2502 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2503 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2500, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2501, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2502);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2504 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2505 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(530.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2506 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2507 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2504, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2505, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2506);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2508 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2509 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(514));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2510 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2511 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2508, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2509, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2510);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2512 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2513 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(507.87));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2514 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2515 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2512, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2513, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2514);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2516 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2517 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(540.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2518 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2519 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2516, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2517, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2518);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2520 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2521 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2522 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2523 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2520, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2521, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2522);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2524 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2525 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(513.6));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2526 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2527 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2524, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2525, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2526);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2528 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2529 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2530 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2531 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2528, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2529, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2530);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2532 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2533 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2534 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(279));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2535 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2532, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2533, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2534);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2536 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2537 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2538 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(263.6));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2539 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2536, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2537, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2538);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2540 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2541 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2542 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2543 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2540, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2541, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2542);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2544 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2545 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2546 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2547 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2544, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2545, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2546);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2548 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2549 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(509.3));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2550 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2551 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2548, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2549, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2550);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2552 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2553 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(519.75));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2554 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2555 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2552, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2553, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2554);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2556 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2557 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2558 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2559 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2556, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2557, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2558);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2560 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2561 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(529));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2562 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2563 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2560, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2561, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2562);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2564 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2565 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(550));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2566 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2567 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2564, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2565, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2566);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2568 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2569 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(521.65));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2570 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2571 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2568, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2569, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2570);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2572 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2573 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(513.95));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2574 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2575 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2572, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2573, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2574);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2576 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2577 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2578 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(125));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2579 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2576, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2577, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2578);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2580 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2581 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(533));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2582 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2583 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2580, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2581, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2582);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2584 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2585 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2586 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(289.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2587 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2584, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2585, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2586);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2588 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2589 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2590 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2591 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2588, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2589, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2590);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2592 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2593 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(518.47));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2594 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2595 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2592, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2593, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2594);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2596 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2597 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(527.8));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2598 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2599 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2596, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2597, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2598);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2600 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2601 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2602 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(264.25));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2603 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2600, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2601, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2602);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2604 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2605 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2606 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2607 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2604, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2605, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2606);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2608 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2609 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(530.75));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2610 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2611 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2608, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2609, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2610);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2612 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2613 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(511.75));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2614 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2615 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2612, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2613, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2614);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2616 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2617 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2618 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2619 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2616, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2617, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2618);
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2620 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2621 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(540.5));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2622 = new _M0TP35azhzx4mk486common6Sensor(Math.fround(0));
var _M0FP35azhzx4mk486common19entity__data__tableN6recordS2623 = new _M0TP35azhzx4mk486common7Sensors(_M0FP35azhzx4mk486common19entity__data__tableN6recordS2620, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2621, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2622);
const _tmp = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(52021);
const _tmp$2 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(10000);
const _p = 3075;
const _tmp$3 = _p > 32767 ? 32767 : _p;
const _tmp$4 = Math.fround(12.45);
const _tmp$5 = Math.fround(16.5143);
const _tmp$6 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$7 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$8 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$9 = Math.fround(10.340752);
const _tmp$10 = Math.fround(2.9011428);
const _tmp$11 = Math.fround(0);
const _tmp$12 = Math.fround(0);
const _tmp$13 = Math.fround(0);
const _tmp$14 = Math.fround(0);
const _tmp$15 = Math.fround(0);
const _bind = [new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(0), Math.fround(0), 0, undefined)];
const _tmp$16 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind, 0, 1));
let _bind_buf = [];
let _bind_len = 0;
const _tmp$17 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf, 0, _bind_len));
let _bind_buf$2 = [];
let _bind_len$2 = 0;
const _tmp$18 = new _M0TP35azhzx4mk486common10EntityData(0, 20, 5, true, false, false, _tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$15, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1729, _tmp$16, _tmp$17, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$2, 0, _bind_len$2)), "TBF Avenger", "https://en.wikipedia.org/wiki/Grumman_TBF_Avenger", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$19 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(121506);
const _tmp$20 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(10000);
const _p$2 = 1316;
const _tmp$21 = _p$2 > 32767 ? 32767 : _p$2;
const _tmp$22 = Math.fround(8.87);
const _tmp$23 = Math.fround(10.25);
const _tmp$24 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$25 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$26 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$27 = Math.fround(6.7775254);
const _tmp$28 = Math.fround(4.426394);
const _tmp$29 = Math.fround(0);
const _tmp$30 = Math.fround(0);
const _tmp$31 = Math.fround(0);
const _tmp$32 = Math.fround(0);
const _tmp$33 = Math.fround(0);
const _bind$2 = [new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(0), Math.fround(0), 0, undefined)];
const _tmp$34 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$2, 0, 1));
let _bind_buf$3 = [];
let _bind_len$3 = 0;
const _tmp$35 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$3, 0, _bind_len$3));
let _bind_buf$4 = [];
let _bind_len$4 = 0;
const _tmp$36 = new _M0TP35azhzx4mk486common10EntityData(0, 20, 5, true, false, false, _tmp$19, _tmp$20, _tmp$21, _tmp$22, _tmp$23, _tmp$24, _tmp$25, _tmp$26, _tmp$27, _tmp$28, _tmp$29, _tmp$30, _tmp$31, _tmp$32, _tmp$33, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1733, _tmp$34, _tmp$35, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$4, 0, _bind_len$4)), "Nakajima E4N", "https://en.wikipedia.org/wiki/Nakajima_E4N", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$37 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(69422);
const _tmp$38 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(10000);
const _p$3 = 2304;
const _tmp$39 = _p$3 > 32767 ? 32767 : _p$3;
const _tmp$40 = Math.fround(14.2143);
const _tmp$41 = Math.fround(13.1038);
const _tmp$42 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$43 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$44 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$45 = Math.fround(9.666384);
const _tmp$46 = Math.fround(3.103539);
const _tmp$47 = Math.fround(0);
const _tmp$48 = Math.fround(0);
const _tmp$49 = Math.fround(0);
const _tmp$50 = Math.fround(0);
const _tmp$51 = Math.fround(0);
const _bind$3 = [new _M0TP35azhzx4mk486common8Armament(95, undefined, false, false, false, Math.fround(1), Math.fround(1), 0, undefined), new _M0TP35azhzx4mk486common8Armament(95, undefined, false, false, false, Math.fround(1), Math.fround(-1), 0, undefined)];
const _tmp$52 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$3, 0, 2));
let _bind_buf$5 = [];
let _bind_len$5 = 0;
const _tmp$53 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$5, 0, _bind_len$5));
let _bind_buf$6 = [];
let _bind_len$6 = 0;
const _tmp$54 = new _M0TP35azhzx4mk486common10EntityData(0, 9, 5, true, false, false, _tmp$37, _tmp$38, _tmp$39, _tmp$40, _tmp$41, _tmp$42, _tmp$43, _tmp$44, _tmp$45, _tmp$46, _tmp$47, _tmp$48, _tmp$49, _tmp$50, _tmp$51, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1737, _tmp$52, _tmp$53, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$6, 0, _bind_len$6)), "Harbin Z-9", "https://en.wikipedia.org/wiki/Harbin_Z-9", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$55 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(93454);
const _tmp$56 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(10000);
const _p$4 = 1712;
const _tmp$57 = _p$4 > 32767 ? 32767 : _p$4;
const _tmp$58 = Math.fround(15.8);
const _tmp$59 = Math.fround(15.8);
const _tmp$60 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$61 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$62 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$63 = Math.fround(11.172287);
const _tmp$64 = Math.fround(2.6852155);
const _tmp$65 = Math.fround(0);
const _tmp$66 = Math.fround(0);
const _tmp$67 = Math.fround(0);
const _tmp$68 = Math.fround(0);
const _tmp$69 = Math.fround(0);
const _bind$4 = [new _M0TP35azhzx4mk486common8Armament(95, undefined, false, false, false, Math.fround(0), Math.fround(1), 0, undefined), new _M0TP35azhzx4mk486common8Armament(95, undefined, false, false, false, Math.fround(0), Math.fround(-1), 0, undefined)];
const _tmp$70 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$4, 0, 2));
let _bind_buf$7 = [];
let _bind_len$7 = 0;
const _tmp$71 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$7, 0, _bind_len$7));
let _bind_buf$8 = [];
let _bind_len$8 = 0;
const _tmp$72 = new _M0TP35azhzx4mk486common10EntityData(0, 9, 5, true, false, false, _tmp$55, _tmp$56, _tmp$57, _tmp$58, _tmp$59, _tmp$60, _tmp$61, _tmp$62, _tmp$63, _tmp$64, _tmp$65, _tmp$66, _tmp$67, _tmp$68, _tmp$69, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1741, _tmp$70, _tmp$71, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$8, 0, _bind_len$8)), "Ka-25", "https://en.wikipedia.org/wiki/Kamov_Ka-25", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$73 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(73630);
const _tmp$74 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(10000);
const _p$5 = 2172;
const _tmp$75 = _p$5 > 32767 ? 32767 : _p$5;
const _tmp$76 = Math.fround(10.0853);
const _tmp$77 = Math.fround(10.94);
const _tmp$78 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$79 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$80 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$81 = Math.fround(7.439706);
const _tmp$82 = Math.fround(4.0324173);
const _tmp$83 = Math.fround(0);
const _tmp$84 = Math.fround(0);
const _tmp$85 = Math.fround(0);
const _tmp$86 = Math.fround(0);
const _tmp$87 = Math.fround(0);
const _bind$5 = [new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(0), Math.fround(0), 0, undefined)];
const _tmp$88 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$5, 0, 1));
let _bind_buf$9 = [];
let _bind_len$9 = 0;
const _tmp$89 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$9, 0, _bind_len$9));
let _bind_buf$10 = [];
let _bind_len$10 = 0;
const _tmp$90 = new _M0TP35azhzx4mk486common10EntityData(0, 20, 5, true, false, false, _tmp$73, _tmp$74, _tmp$75, _tmp$76, _tmp$77, _tmp$78, _tmp$79, _tmp$80, _tmp$81, _tmp$82, _tmp$83, _tmp$84, _tmp$85, _tmp$86, _tmp$87, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1745, _tmp$88, _tmp$89, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$10, 0, _bind_len$10)), "Kingfisher", "https://en.wikipedia.org/wiki/Vought_OS2U_Kingfisher", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$91 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(66570);
const _tmp$92 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(10000);
const _p$6 = 2403;
const _tmp$93 = _p$6 > 32767 ? 32767 : _p$6;
const _tmp$94 = Math.fround(19.6);
const _tmp$95 = Math.fround(16.078);
const _tmp$96 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$97 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$98 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$99 = Math.fround(12.67539);
const _tmp$100 = Math.fround(2.3667908);
const _tmp$101 = Math.fround(0);
const _tmp$102 = Math.fround(0);
const _tmp$103 = Math.fround(0);
const _tmp$104 = Math.fround(0);
const _tmp$105 = Math.fround(0);
const _bind$6 = [new _M0TP35azhzx4mk486common8Armament(115, undefined, false, false, false, Math.fround(0), Math.fround(1), 0, undefined), new _M0TP35azhzx4mk486common8Armament(115, undefined, false, false, false, Math.fround(0), Math.fround(-1), 0, undefined)];
const _tmp$106 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$6, 0, 2));
let _bind_buf$11 = [];
let _bind_len$11 = 0;
const _tmp$107 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$11, 0, _bind_len$11));
let _bind_buf$12 = [];
let _bind_len$12 = 0;
const _tmp$108 = new _M0TP35azhzx4mk486common10EntityData(0, 9, 5, true, false, false, _tmp$91, _tmp$92, _tmp$93, _tmp$94, _tmp$95, _tmp$96, _tmp$97, _tmp$98, _tmp$99, _tmp$100, _tmp$101, _tmp$102, _tmp$103, _tmp$104, _tmp$105, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1749, _tmp$106, _tmp$107, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$12, 0, _bind_len$12)), "Seahawk", "https://en.wikipedia.org/wiki/Sikorsky_SH-60_Seahawk", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$109 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(35714);
const _tmp$110 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(10000);
const _p$7 = 4480;
const _tmp$111 = _p$7 > 32767 ? 32767 : _p$7;
const _tmp$112 = Math.fround(14.31);
const _tmp$113 = Math.fround(9.4468);
const _tmp$114 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$115 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$116 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$117 = Math.fround(8.573479);
const _tmp$118 = Math.fround(3.499163);
const _tmp$119 = Math.fround(0);
const _tmp$120 = Math.fround(0);
const _tmp$121 = Math.fround(0);
const _tmp$122 = Math.fround(0);
const _tmp$123 = Math.fround(0);
const _bind$7 = [new _M0TP35azhzx4mk486common8Armament(103, undefined, false, false, false, Math.fround(0), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(112, undefined, false, false, false, Math.fround(-1.75), Math.fround(2.2), 0, undefined)];
const _tmp$124 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$7, 0, 2));
let _bind_buf$13 = [];
let _bind_len$13 = 0;
const _tmp$125 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$13, 0, _bind_len$13));
let _bind_buf$14 = [];
let _bind_len$14 = 0;
const _tmp$126 = new _M0TP35azhzx4mk486common10EntityData(0, 20, 7, true, false, false, _tmp$109, _tmp$110, _tmp$111, _tmp$112, _tmp$113, _tmp$114, _tmp$115, _tmp$116, _tmp$117, _tmp$118, _tmp$119, _tmp$120, _tmp$121, _tmp$122, _tmp$123, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1753, _tmp$124, _tmp$125, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$14, 0, _bind_len$14)), "Super Étendard", "https://en.wikipedia.org/wiki/Dassault-Breguet_Super_%C3%89tendard", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$127 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(72463);
const _tmp$128 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(10000);
const _p$8 = 2208;
const _tmp$129 = _p$8 > 32767 ? 32767 : _p$8;
const _tmp$130 = Math.fround(23.1);
const _tmp$131 = Math.fround(18.949);
const _tmp$132 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$133 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$134 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$135 = Math.fround(14.93883);
const _tmp$136 = Math.fround(2.0081892);
const _tmp$137 = Math.fround(0);
const _tmp$138 = Math.fround(0);
const _tmp$139 = Math.fround(0);
const _tmp$140 = Math.fround(0);
const _tmp$141 = Math.fround(0);
const _bind$8 = [new _M0TP35azhzx4mk486common8Armament(115, undefined, false, false, false, Math.fround(0), Math.fround(0.75), 0, undefined), new _M0TP35azhzx4mk486common8Armament(115, undefined, false, false, false, Math.fround(0), Math.fround(-0.75), 0, undefined)];
const _tmp$142 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$8, 0, 2));
let _bind_buf$15 = [];
let _bind_len$15 = 0;
const _tmp$143 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$15, 0, _bind_len$15));
let _bind_buf$16 = [];
let _bind_len$16 = 0;
const _tmp$144 = new _M0TP35azhzx4mk486common10EntityData(0, 9, 5, true, false, false, _tmp$127, _tmp$128, _tmp$129, _tmp$130, _tmp$131, _tmp$132, _tmp$133, _tmp$134, _tmp$135, _tmp$136, _tmp$137, _tmp$138, _tmp$139, _tmp$140, _tmp$141, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1757, _tmp$142, _tmp$143, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$16, 0, _bind_len$16)), "Super Frelon", "https://en.wikipedia.org/wiki/A%C3%A9rospatiale_SA_321_Super_Frelon", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$145 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$146 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$9 = 576;
const _tmp$147 = _p$9 > 32767 ? 32767 : _p$9;
const _tmp$148 = Math.fround(113.3);
const _tmp$149 = Math.fround(20.137);
const _tmp$150 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(8);
const _tmp$151 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(8);
const _tmp$152 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(480);
const _tmp$153 = Math.fround(57.537792);
const _tmp$154 = Math.fround(1);
const _tmp$155 = Math.fround(3.7766669);
const _tmp$156 = Math.fround(0);
const _tmp$157 = Math.fround(1);
const _tmp$158 = Math.fround(0);
const _tmp$159 = Math.fround(0);
const _bind$9 = [new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(50.5), Math.fround(1.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(50.5), Math.fround(-1.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(50.5), Math.fround(1.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(50.5), Math.fround(-1.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(51), Math.fround(0.6), 0, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(51), Math.fround(-0.6), 0, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(51), Math.fround(0.6), 0, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(51), Math.fround(-0.6), 0, undefined), new _M0TP35azhzx4mk486common8Armament(109, undefined, false, false, true, Math.fround(4.86495), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(109, undefined, false, false, true, Math.fround(4.86495), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(57, undefined, false, false, false, Math.fround(52), Math.fround(0.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(57, undefined, false, false, false, Math.fround(52), Math.fround(-0.5), 0, undefined)];
const _tmp$160 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$9, 0, 12));
let _bind_buf$17 = [];
let _bind_len$17 = 0;
const _tmp$161 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$17, 0, _bind_len$17));
let _bind_buf$18 = [];
let _bind_len$18 = 0;
const _tmp$162 = new _M0TP35azhzx4mk486common10EntityData(1, 29, 6, false, false, false, _tmp$145, _tmp$146, _tmp$147, _tmp$148, _tmp$149, _tmp$150, _tmp$151, _tmp$152, _tmp$153, _tmp$154, _tmp$155, _tmp$156, _tmp$157, _tmp$158, _tmp$159, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1761, _tmp$160, _tmp$161, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$18, 0, _bind_len$18)), "Akula", "https://en.wikipedia.org/wiki/Akula-class_submarine", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$163 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$164 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$10 = 544;
const _tmp$165 = _p$10 > 32767 ? 32767 : _p$10;
const _tmp$166 = Math.fround(154);
const _tmp$167 = Math.fround(20);
const _tmp$168 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(9);
const _tmp$169 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(36);
const _tmp$170 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$171 = Math.fround(77.64664);
const _tmp$172 = Math.fround(1);
const _tmp$173 = Math.fround(5.1333337);
const _tmp$174 = Math.fround(0.2837037);
const _tmp$175 = Math.fround(1);
const _tmp$176 = Math.fround(0);
const _tmp$177 = Math.fround(0.25);
const _bind$10 = [new _M0TP35azhzx4mk486common8Armament(115, undefined, false, true, false, Math.fround(0.25), Math.fround(0.25), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1766), new _M0TP35azhzx4mk486common8Armament(115, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.25), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1767), new _M0TP35azhzx4mk486common8Armament(115, undefined, false, true, false, Math.fround(0.25), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1768), new _M0TP35azhzx4mk486common8Armament(115, undefined, false, true, false, Math.fround(0.25), Math.fround(0.25), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1769), new _M0TP35azhzx4mk486common8Armament(115, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.25), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1770), new _M0TP35azhzx4mk486common8Armament(115, undefined, false, true, false, Math.fround(0.25), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1771), new _M0TP35azhzx4mk486common8Armament(104, undefined, false, true, false, Math.fround(-10.25), Math.fround(5.5), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(104, undefined, false, true, false, Math.fround(-10.25), Math.fround(-5.5), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(104, undefined, false, true, false, Math.fround(-11), Math.fround(5.5), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(104, undefined, false, true, false, Math.fround(-11), Math.fround(-5.5), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(104, undefined, false, true, false, Math.fround(-10.25), Math.fround(5.5), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(104, undefined, false, true, false, Math.fround(-10.25), Math.fround(-5.5), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(104, undefined, false, true, false, Math.fround(-11), Math.fround(5.5), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(104, undefined, false, true, false, Math.fround(-11), Math.fround(-5.5), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1772), new _M0TP35azhzx4mk486common8Armament(102, undefined, false, false, true, Math.fround(39.7), Math.fround(1.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(102, undefined, false, false, true, Math.fround(39.7), Math.fround(-1.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(102, undefined, false, false, true, Math.fround(39.7), Math.fround(1.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(102, undefined, false, false, true, Math.fround(39.7), Math.fround(-1.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(5, undefined, false, true, false, Math.fround(-62), Math.fround(0), 0, undefined)];
const _tmp$178 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$10, 0, 20));
const _bind$11 = [new _M0TP35azhzx4mk486common6Turret(undefined, Math.fround(-15.25), Math.fround(9.4), 0, 14745, 0, 0, 0, 32767), new _M0TP35azhzx4mk486common6Turret(undefined, Math.fround(-15.25), Math.fround(-9.4), 0, 14745, 0, 0, 32767, 0), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1773, Math.fround(51), Math.fround(0), 0, 19660, 0, 0, 3640, 3640)];
const _tmp$179 = new _M0TP35azhzx4mk486common10EntityData(1, 6, 5, false, false, false, _tmp$163, _tmp$164, _tmp$165, _tmp$166, _tmp$167, _tmp$168, _tmp$169, _tmp$170, _tmp$171, _tmp$172, _tmp$173, _tmp$174, _tmp$175, _tmp$176, _tmp$177, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1765, _tmp$178, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$11, 0, 3)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1776, 0, 2)), "Arleigh Burke", "https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$180 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$181 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$11 = 493;
const _tmp$182 = _p$11 > 32767 ? 32767 : _p$11;
const _tmp$183 = Math.fround(241.6);
const _tmp$184 = Math.fround(36);
const _tmp$185 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(9);
const _tmp$186 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$187 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$188 = Math.fround(122.1337);
const _tmp$189 = Math.fround(1);
const _tmp$190 = Math.fround(8.053334);
const _tmp$191 = Math.fround(0.41348147);
const _tmp$192 = Math.fround(1);
const _tmp$193 = Math.fround(0.4);
const _tmp$194 = Math.fround(0);
const _bind$12 = [new _M0TP35azhzx4mk486common8Armament(91, undefined, true, false, false, Math.fround(12), Math.fround(4.5), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1781), new _M0TP35azhzx4mk486common8Armament(91, undefined, true, false, false, Math.fround(12), Math.fround(-4.5), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1782), new _M0TP35azhzx4mk486common8Armament(91, undefined, true, false, false, Math.fround(12), Math.fround(4.5), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1783), new _M0TP35azhzx4mk486common8Armament(91, undefined, true, false, false, Math.fround(12), Math.fround(-4.5), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1784), new _M0TP35azhzx4mk486common8Armament(91, undefined, true, false, false, Math.fround(12), Math.fround(4.5), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1785), new _M0TP35azhzx4mk486common8Armament(91, undefined, true, false, false, Math.fround(12), Math.fround(-4.5), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1786), new _M0TP35azhzx4mk486common8Armament(91, undefined, true, false, false, Math.fround(12), Math.fround(4.5), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1787), new _M0TP35azhzx4mk486common8Armament(91, undefined, true, false, false, Math.fround(12), Math.fround(-4.5), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1788), new _M0TP35azhzx4mk486common8Armament(4, undefined, false, true, false, Math.fround(-8.75), Math.fround(5), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(4, undefined, false, true, false, Math.fround(-8.75), Math.fround(-5), -16383, undefined)];
const _tmp$195 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$12, 0, 10));
const _bind$13 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1789, Math.fround(67.9856), Math.fround(0), 0, 9830, 0, 0, 3640, 3640), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1790, Math.fround(50.672), Math.fround(0), 0, 9830, 0, 0, 5461, 5461), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1791, Math.fround(-55.405), Math.fround(0), 32767, 9830, 0, 0, 5461, 5461), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1792, Math.fround(-73.124), Math.fround(0), 32767, 9830, 0, 0, 3640, 3640)];
const _tmp$196 = new _M0TP35azhzx4mk486common10EntityData(1, 0, 7, false, false, false, _tmp$180, _tmp$181, _tmp$182, _tmp$183, _tmp$184, _tmp$185, _tmp$186, _tmp$187, _tmp$188, _tmp$189, _tmp$190, _tmp$191, _tmp$192, _tmp$193, _tmp$194, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1780, _tmp$195, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$13, 0, 4)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1794, 0, 1)), "Bismarck", "https://en.wikipedia.org/wiki/German_battleship_Bismarck", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$197 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$198 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$12 = 426;
const _tmp$199 = _p$12 > 32767 ? 32767 : _p$12;
const _tmp$200 = Math.fround(75);
const _tmp$201 = Math.fround(11.133);
const _tmp$202 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(2);
const _tmp$203 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$204 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$205 = Math.fround(37.910896);
const _tmp$206 = Math.fround(3.1653168);
const _tmp$207 = Math.fround(2.5000002);
const _tmp$208 = Math.fround(0.16666667);
const _tmp$209 = Math.fround(1);
const _tmp$210 = Math.fround(0);
const _tmp$211 = Math.fround(0.5);
const _bind$14 = [new _M0TP35azhzx4mk486common8Armament(110, undefined, false, false, true, Math.fround(-3), Math.fround(0.32), 0, undefined), new _M0TP35azhzx4mk486common8Armament(110, undefined, false, false, true, Math.fround(-3), Math.fround(-0.32), 0, undefined), new _M0TP35azhzx4mk486common8Armament(110, undefined, false, false, true, Math.fround(-3.8), Math.fround(0.32), 0, undefined), new _M0TP35azhzx4mk486common8Armament(110, undefined, false, false, true, Math.fround(-3.8), Math.fround(-0.32), 0, undefined), new _M0TP35azhzx4mk486common8Armament(88, undefined, false, false, false, Math.fround(0), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1799), new _M0TP35azhzx4mk486common8Armament(109, undefined, false, false, false, Math.fround(0), Math.fround(0.75), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1800), new _M0TP35azhzx4mk486common8Armament(109, undefined, false, false, false, Math.fround(0), Math.fround(-0.75), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1801), new _M0TP35azhzx4mk486common8Armament(109, undefined, false, false, false, Math.fround(0), Math.fround(0.75), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1802), new _M0TP35azhzx4mk486common8Armament(109, undefined, false, false, false, Math.fround(0), Math.fround(-0.75), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1803)];
const _tmp$212 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$14, 0, 9));
const _bind$15 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1804, Math.fround(20.4954), Math.fround(0), 0, 14745, 0, 0, 7281, 7281), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1805, Math.fround(15.6236), Math.fround(0), 0, 19660, 0, 0, 10922, 10922), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1806, Math.fround(-17.8952), Math.fround(0), 32767, 19660, 0, 0, 7281, 7281)];
const _tmp$213 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$15, 0, 3));
let _bind_buf$19 = [];
let _bind_len$19 = 0;
const _tmp$214 = new _M0TP35azhzx4mk486common10EntityData(1, 2, 4, false, false, false, _tmp$197, _tmp$198, _tmp$199, _tmp$200, _tmp$201, _tmp$202, _tmp$203, _tmp$204, _tmp$205, _tmp$206, _tmp$207, _tmp$208, _tmp$209, _tmp$210, _tmp$211, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1798, _tmp$212, _tmp$213, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$19, 0, _bind_len$19)), "Buyan", "https://en.wikipedia.org/wiki/Buyan-class_corvette", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$215 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$216 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$13 = 526;
const _tmp$217 = _p$13 > 32767 ? 32767 : _p$13;
const _tmp$218 = Math.fround(265);
const _tmp$219 = Math.fround(48.6523);
const _tmp$220 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(8);
const _tmp$221 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(61);
const _tmp$222 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$223 = Math.fround(134.71455);
const _tmp$224 = Math.fround(1);
const _tmp$225 = Math.fround(8.833334);
const _tmp$226 = Math.fround(0.44814813);
const _tmp$227 = Math.fround(1);
const _tmp$228 = Math.fround(0);
const _tmp$229 = Math.fround(0);
const _bind$16 = [new _M0TP35azhzx4mk486common8Armament(6, undefined, false, true, false, Math.fround(69.5306), Math.fround(4.49494), 546, undefined), new _M0TP35azhzx4mk486common8Armament(6, undefined, false, true, false, Math.fround(69.5306), Math.fround(4.49494), 546, undefined), new _M0TP35azhzx4mk486common8Armament(6, undefined, false, true, false, Math.fround(69.5306), Math.fround(4.49494), 546, undefined), new _M0TP35azhzx4mk486common8Armament(6, undefined, false, true, false, Math.fround(-29.9657), Math.fround(12.5451), 1547, undefined), new _M0TP35azhzx4mk486common8Armament(6, undefined, false, true, false, Math.fround(-29.9657), Math.fround(12.5451), 1547, undefined), new _M0TP35azhzx4mk486common8Armament(6, undefined, false, true, false, Math.fround(-29.9657), Math.fround(12.5451), 1547, undefined), new _M0TP35azhzx4mk486common8Armament(7, undefined, false, true, false, Math.fround(47.67), Math.fround(-12.75), 0, undefined), new _M0TP35azhzx4mk486common8Armament(7, undefined, false, true, false, Math.fround(-44), Math.fround(-13), 0, undefined), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1811), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1812), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1813), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1814), new _M0TP35azhzx4mk486common8Armament(134, undefined, false, false, false, Math.fround(0), Math.fround(0.947), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1815), new _M0TP35azhzx4mk486common8Armament(134, undefined, false, false, false, Math.fround(0), Math.fround(-0.947), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1816), new _M0TP35azhzx4mk486common8Armament(134, undefined, false, false, false, Math.fround(0), Math.fround(0.947), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1817), new _M0TP35azhzx4mk486common8Armament(134, undefined, false, false, false, Math.fround(0), Math.fround(-0.947), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1818)];
const _tmp$230 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$16, 0, 16));
const _bind$17 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1819, Math.fround(71.4858), Math.fround(16.5069), 0, 14745, 0, 0, 0, 30946), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1820, Math.fround(59.623), Math.fround(16.5069), 0, 14745, 0, 0, 0, 30946), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1821, Math.fround(-80.893), Math.fround(-19.6996), 31856, 14745, 0, 0, 0, 31856), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1822, Math.fround(-93.5151), Math.fround(-19.6996), 31856, 14745, 0, 0, 0, 31856), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1823, Math.fround(67.9671), Math.fround(-18.7743), 0, 19660, 0, 0, 0, 0), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1824, Math.fround(-82.5578), Math.fround(18.0462), 0, 19660, 0, 0, 0, 0)];
const _tmp$231 = new _M0TP35azhzx4mk486common10EntityData(1, 1, 9, false, false, false, _tmp$215, _tmp$216, _tmp$217, _tmp$218, _tmp$219, _tmp$220, _tmp$221, _tmp$222, _tmp$223, _tmp$224, _tmp$225, _tmp$226, _tmp$227, _tmp$228, _tmp$229, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1810, _tmp$230, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$17, 0, 6)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1826, 0, 1)), "Clemenceau", "https://en.wikipedia.org/wiki/Clemenceau-class_aircraft_carrier", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$232 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$233 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$14 = 345;
const _tmp$234 = _p$14 > 32767 ? 32767 : _p$14;
const _tmp$235 = Math.fround(160.9);
const _tmp$236 = Math.fround(25.1406);
const _tmp$237 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(9);
const _tmp$238 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$239 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$240 = Math.fround(81.42613);
const _tmp$241 = Math.fround(1);
const _tmp$242 = Math.fround(5.363333);
const _tmp$243 = Math.fround(0.2939259);
const _tmp$244 = Math.fround(1);
const _tmp$245 = Math.fround(0);
const _tmp$246 = Math.fround(0);
const _bind$18 = [new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(45.1688), Math.fround(7.4), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(45.1688), Math.fround(-7.4), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(44.5688), Math.fround(7.5), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(44.5688), Math.fround(-7.5), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(1.19819), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1831), new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(-1.19819), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1832), new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(1.19819), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1833), new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(-1.19819), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1834), new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(1.19819), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1835), new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(-1.19819), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1836), new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(1.19819), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1837), new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(-1.19819), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1838), new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(1.19819), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1839), new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(-1.19819), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1840)];
const _tmp$247 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$18, 0, 14));
const _bind$19 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1841, Math.fround(37.5478), Math.fround(0), 0, 9830, 0, 0, 9101, 9101), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1842, Math.fround(11.8998), Math.fround(8.04308), 0, 9830, 1820, 0, 0, 32767), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1843, Math.fround(11.8998), Math.fround(-8.04308), 0, 9830, 0, 1820, 32767, 0), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1844, Math.fround(-19.2312), Math.fround(0), 32767, 9830, 7281, 7281, 7281, 7281), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1845, Math.fround(-45.5178), Math.fround(0), 32767, 9830, 0, 0, 7281, 7281)];
const _tmp$248 = new _M0TP35azhzx4mk486common10EntityData(1, 7, 4, false, false, false, _tmp$232, _tmp$233, _tmp$234, _tmp$235, _tmp$236, _tmp$237, _tmp$238, _tmp$239, _tmp$240, _tmp$241, _tmp$242, _tmp$243, _tmp$244, _tmp$245, _tmp$246, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1830, _tmp$247, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$19, 0, 5)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1848, 0, 2)), "Dreadnought", "https://en.wikipedia.org/wiki/HMS_Dreadnought_(1906)", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$249 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$250 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$15 = 256;
const _tmp$251 = _p$15 > 32767 ? 32767 : _p$15;
const _tmp$252 = Math.fround(99);
const _tmp$253 = Math.fround(16.5);
const _tmp$254 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(6);
const _tmp$255 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$256 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$257 = Math.fround(50.182793);
const _tmp$258 = Math.fround(1);
const _tmp$259 = Math.fround(3.3000002);
const _tmp$260 = Math.fround(0);
const _tmp$261 = Math.fround(1);
const _tmp$262 = Math.fround(0);
const _tmp$263 = Math.fround(0);
const _bind$20 = [new _M0TP35azhzx4mk486common8Armament(100, undefined, false, true, false, Math.fround(7), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1853)];
const _tmp$264 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$20, 0, 1));
const _bind$21 = [new _M0TP35azhzx4mk486common6Turret(undefined, Math.fround(43.75), Math.fround(0), 0, 14745, 0, 0, 0, 0)];
const _tmp$265 = new _M0TP35azhzx4mk486common10EntityData(1, 8, 4, false, false, false, _tmp$249, _tmp$250, _tmp$251, _tmp$252, _tmp$253, _tmp$254, _tmp$255, _tmp$256, _tmp$257, _tmp$258, _tmp$259, _tmp$260, _tmp$261, _tmp$262, _tmp$263, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1852, _tmp$264, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$21, 0, 1)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1855, 0, 1)), "Dredger", "https://en.wikipedia.org/wiki/Trailing_suction_hopper_dredger", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$266 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$267 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$16 = 320;
const _tmp$268 = _p$16 > 32767 ? 32767 : _p$16;
const _tmp$269 = Math.fround(138.414);
const _tmp$270 = Math.fround(24.331);
const _tmp$271 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(7);
const _tmp$272 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$273 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$274 = Math.fround(70.26812);
const _tmp$275 = Math.fround(1);
const _tmp$276 = Math.fround(4.6138005);
const _tmp$277 = Math.fround(0.26061335);
const _tmp$278 = Math.fround(1);
const _tmp$279 = Math.fround(0);
const _tmp$280 = Math.fround(0);
const _bind$22 = [new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(0.727), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1860), new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(-0.727), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1861), new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(0.727), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1862), new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(-0.727), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1863), new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(0.727), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1864), new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(-0.727), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1865), new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(0.727), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1866), new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(-0.727), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1867)];
const _tmp$281 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$22, 0, 8));
const _bind$23 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1868, Math.fround(34.9562), Math.fround(0), 0, 9830, 0, 0, 9101, 9101), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1869, Math.fround(13.7379), Math.fround(-6.25652), 0, 9830, 0, 3640, 32767, 0), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1870, Math.fround(-15.7514), Math.fround(6.73689), 32767, 9830, 0, 0, 32767, 0), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1871, Math.fround(-39.8474), Math.fround(0), 32767, 9830, 0, 0, 8191, 8191)];
const _tmp$282 = new _M0TP35azhzx4mk486common10EntityData(1, 7, 3, false, false, false, _tmp$266, _tmp$267, _tmp$268, _tmp$269, _tmp$270, _tmp$271, _tmp$272, _tmp$273, _tmp$274, _tmp$275, _tmp$276, _tmp$277, _tmp$278, _tmp$279, _tmp$280, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1859, _tmp$281, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$23, 0, 4)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1873, 0, 1)), "España", "https://en.wikipedia.org/wiki/Espa%C3%B1a-class_battleship", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$283 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$284 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$17 = 538;
const _tmp$285 = _p$17 > 32767 ? 32767 : _p$17;
const _tmp$286 = Math.fround(265.8);
const _tmp$287 = Math.fround(42.5695);
const _tmp$288 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(7);
const _tmp$289 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(44);
const _tmp$290 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$291 = Math.fround(134.59364);
const _tmp$292 = Math.fround(1);
const _tmp$293 = Math.fround(8.86);
const _tmp$294 = Math.fround(0.4493333);
const _tmp$295 = Math.fround(1);
const _tmp$296 = Math.fround(0);
const _tmp$297 = Math.fround(0);
const _bind$24 = [new _M0TP35azhzx4mk486common8Armament(0, undefined, false, true, false, Math.fround(16), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(0, undefined, false, true, false, Math.fround(0), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(0, undefined, false, true, false, Math.fround(-16), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(0, undefined, false, true, false, Math.fround(-32), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(0, undefined, false, true, false, Math.fround(-48), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(0, undefined, false, true, false, Math.fround(-64), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0.727), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1878), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(-0.727), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1879), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0.727), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1880), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(-0.727), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1881), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0.727), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1882), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(-0.727), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1883), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0.727), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1884), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(-0.727), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1885)];
const _tmp$298 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$24, 0, 14));
const _bind$25 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1886, Math.fround(46.25), Math.fround(-12.75), 0, 14745, 0, 0, 3640, 3640), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1887, Math.fround(38), Math.fround(-12.75), 0, 14745, 0, 0, 3640, 3640), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1888, Math.fround(-23.5), Math.fround(-12.75), 32767, 14745, 0, 0, 3640, 3640), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1889, Math.fround(-31.5), Math.fround(-12.75), 32767, 14745, 0, 0, 3640, 3640)];
const _tmp$299 = new _M0TP35azhzx4mk486common10EntityData(1, 1, 6, false, false, false, _tmp$283, _tmp$284, _tmp$285, _tmp$286, _tmp$287, _tmp$288, _tmp$289, _tmp$290, _tmp$291, _tmp$292, _tmp$293, _tmp$294, _tmp$295, _tmp$296, _tmp$297, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1877, _tmp$298, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$25, 0, 4)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1891, 0, 1)), "Essex", "https://en.wikipedia.org/wiki/Essex-class_aircraft_carrier", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$300 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$301 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$18 = 510;
const _tmp$302 = _p$18 > 32767 ? 32767 : _p$18;
const _tmp$303 = Math.fround(35);
const _tmp$304 = Math.fround(6.35);
const _tmp$305 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(1);
const _tmp$306 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$307 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$308 = Math.fround(17.785686);
const _tmp$309 = Math.fround(1.6867496);
const _tmp$310 = Math.fround(1.1666667);
const _tmp$311 = Math.fround(0.107407406);
const _tmp$312 = Math.fround(1);
const _tmp$313 = Math.fround(0);
const _tmp$314 = Math.fround(0);
const _bind$26 = [new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(-7), Math.fround(2.3), 1365, undefined), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(-7), Math.fround(-2.3), -1365, undefined), new _M0TP35azhzx4mk486common8Armament(93, undefined, true, false, false, Math.fround(0.5), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1896), new _M0TP35azhzx4mk486common8Armament(93, undefined, true, false, false, Math.fround(0.5), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1897), new _M0TP35azhzx4mk486common8Armament(117, undefined, false, true, false, Math.fround(4.5), Math.fround(2.5), -32041, undefined), new _M0TP35azhzx4mk486common8Armament(117, undefined, false, true, false, Math.fround(4.5), Math.fround(-2.5), 32041, undefined), new _M0TP35azhzx4mk486common8Armament(117, undefined, false, true, false, Math.fround(5), Math.fround(2.55), -32041, undefined), new _M0TP35azhzx4mk486common8Armament(117, undefined, false, true, false, Math.fround(5), Math.fround(-2.55), 32041, undefined)];
const _tmp$315 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$26, 0, 8));
const _bind$27 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1898, Math.fround(8), Math.fround(0), 0, 19660, 0, 0, 0, 0), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1899, Math.fround(-11.5), Math.fround(0), 32767, 19660, 0, 0, 0, 0)];
const _tmp$316 = new _M0TP35azhzx4mk486common10EntityData(1, 17, 1, false, false, false, _tmp$300, _tmp$301, _tmp$302, _tmp$303, _tmp$304, _tmp$305, _tmp$306, _tmp$307, _tmp$308, _tmp$309, _tmp$310, _tmp$311, _tmp$312, _tmp$313, _tmp$314, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1895, _tmp$315, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$27, 0, 2)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1901, 0, 1)), "Fairmile D", "https://en.wikipedia.org/wiki/Fairmile_D_motor_torpedo_boat", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$317 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$318 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$19 = 600;
const _tmp$319 = _p$19 > 32767 ? 32767 : _p$19;
const _tmp$320 = Math.fround(114.8);
const _tmp$321 = Math.fround(12);
const _tmp$322 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(5);
const _tmp$323 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$324 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$325 = Math.fround(57.712738);
const _tmp$326 = Math.fround(1);
const _tmp$327 = Math.fround(3.826667);
const _tmp$328 = Math.fround(0.22562963);
const _tmp$329 = Math.fround(1);
const _tmp$330 = Math.fround(0);
const _tmp$331 = Math.fround(0);
const _bind$28 = [new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(1.066), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1906), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(-1.066), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1907), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(0.533), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1908), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.533), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1909), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1910), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(1.066), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1911), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(-1.066), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1912), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(0.533), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1913), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.533), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1914), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1915), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1916), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1917), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1918), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1919), new _M0TP35azhzx4mk486common8Armament(117, undefined, false, true, false, Math.fround(-55), Math.fround(0), 32767, undefined), new _M0TP35azhzx4mk486common8Armament(117, undefined, false, true, false, Math.fround(-55.5), Math.fround(0), 32767, undefined), new _M0TP35azhzx4mk486common8Armament(117, undefined, false, true, false, Math.fround(-56), Math.fround(0), 32767, undefined), new _M0TP35azhzx4mk486common8Armament(117, undefined, false, true, false, Math.fround(-56.5), Math.fround(0), 32767, undefined)];
const _tmp$332 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$28, 0, 18));
const _bind$29 = [new _M0TP35azhzx4mk486common6Turret(undefined, Math.fround(2.75), Math.fround(0), 0, 14745, 8191, 8191, 8191, 8191), new _M0TP35azhzx4mk486common6Turret(undefined, Math.fround(-13), Math.fround(0), 0, 14745, 8191, 8191, 8191, 8191), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1920, Math.fround(37.75), Math.fround(0), 0, 14745, 0, 0, 3640, 3640), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1921, Math.fround(30.24), Math.fround(0), 0, 14745, 0, 0, 5461, 5461), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1922, Math.fround(-31.07), Math.fround(0), 32767, 14745, 0, 0, 5461, 5461), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1923, Math.fround(-38.61), Math.fround(0), 32767, 14745, 0, 0, 3640, 3640)];
const _tmp$333 = new _M0TP35azhzx4mk486common10EntityData(1, 6, 4, false, false, false, _tmp$317, _tmp$318, _tmp$319, _tmp$320, _tmp$321, _tmp$322, _tmp$323, _tmp$324, _tmp$325, _tmp$326, _tmp$327, _tmp$328, _tmp$329, _tmp$330, _tmp$331, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1905, _tmp$332, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$29, 0, 6)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1926, 0, 2)), "Fletcher", "https://en.wikipedia.org/wiki/Fletcher-class_destroyer", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$334 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$335 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$20 = 494;
const _tmp$336 = _p$20 > 32767 ? 32767 : _p$20;
const _tmp$337 = Math.fround(96.15);
const _tmp$338 = Math.fround(9.3896);
const _tmp$339 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(4);
const _tmp$340 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$341 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$342 = Math.fround(48.303696);
const _tmp$343 = Math.fround(1);
const _tmp$344 = Math.fround(3.2050002);
const _tmp$345 = Math.fround(0.198);
const _tmp$346 = Math.fround(1);
const _tmp$347 = Math.fround(0);
const _tmp$348 = Math.fround(0);
const _bind$30 = [new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(0.533), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1931), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.533), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1932), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1933), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(0.533), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1934), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.533), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1935), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1936), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0.3149), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1937), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(-0.3149), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1938), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0.3149), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1939), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(-0.3149), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1940), new _M0TP35azhzx4mk486common8Armament(117, undefined, false, true, false, Math.fround(-45.75), Math.fround(1.83), 32767, undefined), new _M0TP35azhzx4mk486common8Armament(117, undefined, false, true, false, Math.fround(-45.75), Math.fround(-1.83), -32767, undefined)];
const _tmp$349 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$30, 0, 12));
const _bind$31 = [new _M0TP35azhzx4mk486common6Turret(undefined, Math.fround(-9.39937), Math.fround(0), 0, 14745, 7281, 7281, 7281, 7281), new _M0TP35azhzx4mk486common6Turret(undefined, Math.fround(-21.8755), Math.fround(0), 0, 14745, 7281, 7281, 7281, 7281), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1941, Math.fround(28.8815), Math.fround(0), 0, 14745, 0, 0, 5461, 5461), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1942, Math.fround(-31.6105), Math.fround(0), 32767, 14745, 0, 0, 3640, 3640)];
const _tmp$350 = new _M0TP35azhzx4mk486common10EntityData(1, 6, 3, false, false, false, _tmp$334, _tmp$335, _tmp$336, _tmp$337, _tmp$338, _tmp$339, _tmp$340, _tmp$341, _tmp$342, _tmp$343, _tmp$344, _tmp$345, _tmp$346, _tmp$347, _tmp$348, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1930, _tmp$349, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$31, 0, 4)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1944, 0, 1)), "Freccia", "https://en.wikipedia.org/wiki/Freccia-class_destroyer", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$351 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$352 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$21 = 773;
const _tmp$353 = _p$21 > 32767 ? 32767 : _p$21;
const _tmp$354 = Math.fround(115);
const _tmp$355 = Math.fround(17.5);
const _tmp$356 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(3);
const _tmp$357 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$358 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$359 = Math.fround(58.16195);
const _tmp$360 = Math.fround(2.0632045);
const _tmp$361 = Math.fround(3.8333335);
const _tmp$362 = Math.fround(0.22592592);
const _tmp$363 = Math.fround(1);
const _tmp$364 = Math.fround(0);
const _tmp$365 = Math.fround(0.5);
const _bind$32 = [new _M0TP35azhzx4mk486common8Armament(119, undefined, false, false, false, Math.fround(26.5436), Math.fround(4.77561), -9787, undefined), new _M0TP35azhzx4mk486common8Armament(119, undefined, false, false, false, Math.fround(26.5436), Math.fround(-4.77561), 9787, undefined), new _M0TP35azhzx4mk486common8Armament(119, undefined, false, false, false, Math.fround(26.5436), Math.fround(4.77561), -9787, undefined), new _M0TP35azhzx4mk486common8Armament(119, undefined, false, false, false, Math.fround(26.5436), Math.fround(-4.77561), 9787, undefined), new _M0TP35azhzx4mk486common8Armament(119, undefined, false, false, false, Math.fround(27.5111), Math.fround(5.51015), -9787, undefined), new _M0TP35azhzx4mk486common8Armament(119, undefined, false, false, false, Math.fround(27.5111), Math.fround(-5.51015), 9787, undefined), new _M0TP35azhzx4mk486common8Armament(119, undefined, false, false, false, Math.fround(27.5111), Math.fround(5.51015), -9787, undefined), new _M0TP35azhzx4mk486common8Armament(119, undefined, false, false, false, Math.fround(27.5111), Math.fround(-5.51015), 9787, undefined), new _M0TP35azhzx4mk486common8Armament(93, undefined, true, false, false, Math.fround(2), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1949), new _M0TP35azhzx4mk486common8Armament(124, undefined, true, false, false, Math.fround(0), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1950), new _M0TP35azhzx4mk486common8Armament(124, undefined, true, false, false, Math.fround(0), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1951), new _M0TP35azhzx4mk486common8Armament(124, undefined, true, false, false, Math.fround(0), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1952), new _M0TP35azhzx4mk486common8Armament(124, undefined, true, false, false, Math.fround(0), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1953), new _M0TP35azhzx4mk486common8Armament(124, undefined, true, false, false, Math.fround(0), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1954), new _M0TP35azhzx4mk486common8Armament(124, undefined, true, false, false, Math.fround(0), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1955), new _M0TP35azhzx4mk486common8Armament(124, undefined, true, false, false, Math.fround(0), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1956), new _M0TP35azhzx4mk486common8Armament(124, undefined, true, false, false, Math.fround(0), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1957), new _M0TP35azhzx4mk486common8Armament(5, undefined, false, true, false, Math.fround(-40), Math.fround(0), 0, undefined)];
const _tmp$366 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$32, 0, 18));
const _bind$33 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1958, Math.fround(33), Math.fround(0), 0, 19660, 0, 0, 6371, 6371), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1959, Math.fround(-22.5), Math.fround(0), 32767, 19660, 0, 0, 0, 0)];
const _tmp$367 = new _M0TP35azhzx4mk486common10EntityData(1, 13, 6, false, false, false, _tmp$351, _tmp$352, _tmp$353, _tmp$354, _tmp$355, _tmp$356, _tmp$357, _tmp$358, _tmp$359, _tmp$360, _tmp$361, _tmp$362, _tmp$363, _tmp$364, _tmp$365, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1948, _tmp$366, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$33, 0, 2)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1962, 0, 2)), "Freedom", "https://en.wikipedia.org/wiki/Freedom-class_littoral_combat_ship", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$368 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$369 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$22 = 872;
const _tmp$370 = _p$22 > 32767 ? 32767 : _p$22;
const _tmp$371 = Math.fround(18.85);
const _tmp$372 = Math.fround(3.5);
const _tmp$373 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$374 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$375 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$376 = Math.fround(9.58609);
const _tmp$377 = Math.fround(3.1295342);
const _tmp$378 = Math.fround(0.6283334);
const _tmp$379 = Math.fround(0.1);
const _tmp$380 = Math.fround(1);
const _tmp$381 = Math.fround(0);
const _tmp$382 = Math.fround(0);
const _bind$34 = [new _M0TP35azhzx4mk486common8Armament(132, undefined, false, true, false, Math.fround(-7), Math.fround(0.333), 0, undefined), new _M0TP35azhzx4mk486common8Armament(132, undefined, false, true, false, Math.fround(-7), Math.fround(-0.333), 0, undefined)];
const _tmp$383 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$34, 0, 2));
let _bind_buf$20 = [];
let _bind_len$20 = 0;
const _tmp$384 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$20, 0, _bind_len$20));
let _bind_buf$21 = [];
let _bind_len$21 = 0;
const _tmp$385 = new _M0TP35azhzx4mk486common10EntityData(1, 17, 1, false, false, false, _tmp$368, _tmp$369, _tmp$370, _tmp$371, _tmp$372, _tmp$373, _tmp$374, _tmp$375, _tmp$376, _tmp$377, _tmp$378, _tmp$379, _tmp$380, _tmp$381, _tmp$382, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1966, _tmp$383, _tmp$384, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$21, 0, _bind_len$21)), "G-5", "https://en.wikipedia.org/wiki/G-5-class_motor_torpedo_boat", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$386 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$387 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$23 = 279;
const _tmp$388 = _p$23 > 32767 ? 32767 : _p$23;
const _tmp$389 = Math.fround(98.4);
const _tmp$390 = Math.fround(8.2);
const _tmp$391 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(8);
const _tmp$392 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$393 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(260);
const _tmp$394 = Math.fround(49.37054);
const _tmp$395 = Math.fround(1);
const _tmp$396 = Math.fround(3.2800002);
const _tmp$397 = Math.fround(0);
const _tmp$398 = Math.fround(1);
const _tmp$399 = Math.fround(0);
const _tmp$400 = Math.fround(0);
const _bind$35 = [new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(41), Math.fround(0.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(41), Math.fround(-0.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(41), Math.fround(0.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(41), Math.fround(-0.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(41), Math.fround(0.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(41), Math.fround(-0.5), 0, undefined)];
const _tmp$401 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$35, 0, 6));
let _bind_buf$22 = [];
let _bind_len$22 = 0;
const _tmp$402 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$22, 0, _bind_len$22));
let _bind_buf$23 = [];
let _bind_len$23 = 0;
const _tmp$403 = new _M0TP35azhzx4mk486common10EntityData(1, 29, 4, false, false, false, _tmp$386, _tmp$387, _tmp$388, _tmp$389, _tmp$390, _tmp$391, _tmp$392, _tmp$393, _tmp$394, _tmp$395, _tmp$396, _tmp$397, _tmp$398, _tmp$399, _tmp$400, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1970, _tmp$401, _tmp$402, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$23, 0, _bind_len$23)), "Golf", "https://en.wikipedia.org/wiki/Golf-class_submarine", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$404 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$405 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$24 = 128;
const _tmp$406 = _p$24 > 32767 ? 32767 : _p$24;
const _tmp$407 = Math.fround(52.8143);
const _tmp$408 = Math.fround(13.6162);
const _tmp$409 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(5);
const _tmp$410 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$411 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$412 = Math.fround(27.27064);
const _tmp$413 = Math.fround(1.1000842);
const _tmp$414 = Math.fround(1.7604768);
const _tmp$415 = Math.fround(0.13379896);
const _tmp$416 = Math.fround(1);
const _tmp$417 = Math.fround(0);
const _tmp$418 = Math.fround(0);
const _bind$36 = [new _M0TP35azhzx4mk486common8Armament(99, undefined, false, true, false, Math.fround(2.72433), Math.fround(4.48329), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(99, undefined, false, true, false, Math.fround(2.72433), Math.fround(-4.48329), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(99, undefined, false, true, false, Math.fround(7.0183), Math.fround(4.53272), 16201, undefined), new _M0TP35azhzx4mk486common8Armament(99, undefined, false, true, false, Math.fround(7.0183), Math.fround(-4.53272), -16201, undefined), new _M0TP35azhzx4mk486common8Armament(99, undefined, false, true, false, Math.fround(-1.48315), Math.fround(4.31076), 16565, undefined), new _M0TP35azhzx4mk486common8Armament(99, undefined, false, true, false, Math.fround(-1.48315), Math.fround(-4.31076), -16565, undefined), new _M0TP35azhzx4mk486common8Armament(99, undefined, false, true, false, Math.fround(11.0811), Math.fround(4.33021), 16019, undefined), new _M0TP35azhzx4mk486common8Armament(99, undefined, false, true, false, Math.fround(11.0811), Math.fround(-4.33021), -16019, undefined), new _M0TP35azhzx4mk486common8Armament(99, undefined, false, true, false, Math.fround(-9.85305), Math.fround(4.31076), 16747, undefined), new _M0TP35azhzx4mk486common8Armament(99, undefined, false, true, false, Math.fround(-9.85305), Math.fround(-4.31076), -16747, undefined)];
const _tmp$419 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$36, 0, 10));
let _bind_buf$24 = [];
let _bind_len$24 = 0;
const _tmp$420 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$24, 0, _bind_len$24));
let _bind_buf$25 = [];
let _bind_len$25 = 0;
const _tmp$421 = new _M0TP35azhzx4mk486common10EntityData(1, 19, 3, false, false, true, _tmp$404, _tmp$405, _tmp$406, _tmp$407, _tmp$408, _tmp$409, _tmp$410, _tmp$411, _tmp$412, _tmp$413, _tmp$414, _tmp$415, _tmp$416, _tmp$417, _tmp$418, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1974, _tmp$419, _tmp$420, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$25, 0, _bind_len$25)), "East Indiaman", "https://en.wikipedia.org/wiki/East_Indiaman", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$422 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$423 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$25 = 543;
const _tmp$424 = _p$25 > 32767 ? 32767 : _p$25;
const _tmp$425 = Math.fround(270.4);
const _tmp$426 = Math.fround(32.74);
const _tmp$427 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(12);
const _tmp$428 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(38);
const _tmp$429 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$430 = Math.fround(136.18742);
const _tmp$431 = Math.fround(1);
const _tmp$432 = Math.fround(9.013333);
const _tmp$433 = Math.fround(0.45614815);
const _tmp$434 = Math.fround(1);
const _tmp$435 = Math.fround(0.4);
const _tmp$436 = Math.fround(0);
const _bind$37 = [new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(3.16), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1979), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(-3.16), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1980), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1981), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(3.16), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1982), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(-3.16), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1983), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1984), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(3.16), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1985), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(-3.16), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1986), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1987), new _M0TP35azhzx4mk486common8Armament(130, undefined, true, false, false, Math.fround(-13.45), Math.fround(10.748), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, true, false, false, Math.fround(-13.45), Math.fround(-10.748), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, true, false, false, Math.fround(-13.45), Math.fround(10.748), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, true, false, false, Math.fround(-13.45), Math.fround(-10.748), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, true, false, false, Math.fround(-17.08), Math.fround(10.748), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, true, false, false, Math.fround(-17.08), Math.fround(-10.748), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, true, false, false, Math.fround(-17.08), Math.fround(10.748), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, true, false, false, Math.fround(-17.08), Math.fround(-10.748), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, true, false, false, Math.fround(-41.02), Math.fround(4.45), 5461, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, true, false, false, Math.fround(-41.02), Math.fround(-4.45), -5461, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, true, false, false, Math.fround(-41.02), Math.fround(4.45), 5461, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, true, false, false, Math.fround(-41.02), Math.fround(-4.45), -5461, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, true, false, false, Math.fround(-46.9846), Math.fround(4.45086), 5461, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, true, false, false, Math.fround(-46.9846), Math.fround(-4.45086), -5461, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, true, false, false, Math.fround(-46.9846), Math.fround(4.45086), 5461, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, true, false, false, Math.fround(-46.9846), Math.fround(-4.45086), -5461, undefined), new _M0TP35azhzx4mk486common8Armament(5, undefined, false, true, false, Math.fround(-121), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(5, undefined, false, true, false, Math.fround(-109), Math.fround(-8), -2730, undefined), new _M0TP35azhzx4mk486common8Armament(5, undefined, false, true, false, Math.fround(-109), Math.fround(8), 2730, undefined)];
const _tmp$437 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$37, 0, 28));
const _bind$38 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1988, Math.fround(59.62), Math.fround(0), 0, 9830, 0, 0, 3640, 3640), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1989, Math.fround(38.25), Math.fround(0), 0, 9830, 0, 0, 5461, 5461), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS1990, Math.fround(-65.56), Math.fround(0), 32767, 9830, 0, 0, 5461, 5461)];
const _tmp$438 = new _M0TP35azhzx4mk486common10EntityData(1, 0, 10, false, false, false, _tmp$422, _tmp$423, _tmp$424, _tmp$425, _tmp$426, _tmp$427, _tmp$428, _tmp$429, _tmp$430, _tmp$431, _tmp$432, _tmp$433, _tmp$434, _tmp$435, _tmp$436, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1978, _tmp$437, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$38, 0, 3)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS1993, 0, 2)), "Iowa", "https://en.wikipedia.org/wiki/Iowa-class_battleship", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$439 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$440 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$26 = 526;
const _tmp$441 = _p$26 > 32767 ? 32767 : _p$26;
const _tmp$442 = Math.fround(252);
const _tmp$443 = Math.fround(28.793);
const _tmp$444 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(9);
const _tmp$445 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(49);
const _tmp$446 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$447 = Math.fround(126.819786);
const _tmp$448 = Math.fround(1);
const _tmp$449 = Math.fround(8.400001);
const _tmp$450 = Math.fround(0.4288889);
const _tmp$451 = Math.fround(1);
const _tmp$452 = Math.fround(0.2);
const _tmp$453 = Math.fround(0);
const _bind$39 = [new _M0TP35azhzx4mk486common8Armament(88, undefined, false, false, false, Math.fround(0), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1998), new _M0TP35azhzx4mk486common8Armament(88, undefined, false, false, false, Math.fround(0), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS1999), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(-50.5471), Math.fround(10), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(-50.5471), Math.fround(-10), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(-51.0471), Math.fround(10), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(-51.0471), Math.fround(-10), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(-51.5471), Math.fround(10), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(-51.5471), Math.fround(-10), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(-52.0471), Math.fround(10), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(-52.0471), Math.fround(-10), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(122, undefined, true, false, false, Math.fround(41), Math.fround(3.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(122, undefined, true, false, false, Math.fround(41), Math.fround(-3.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(122, undefined, true, false, false, Math.fround(41), Math.fround(3.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(122, undefined, true, false, false, Math.fround(41), Math.fround(-3.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(122, undefined, true, false, false, Math.fround(41), Math.fround(3.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(122, undefined, true, false, false, Math.fround(41), Math.fround(-3.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(122, undefined, true, false, false, Math.fround(41), Math.fround(3.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(122, undefined, true, false, false, Math.fround(41), Math.fround(-3.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(126, undefined, false, false, true, Math.fround(61.2), Math.fround(4.7), 0, undefined), new _M0TP35azhzx4mk486common8Armament(126, undefined, false, false, true, Math.fround(61.2), Math.fround(-4.7), 0, undefined), new _M0TP35azhzx4mk486common8Armament(126, undefined, false, false, true, Math.fround(61.2), Math.fround(4.7), 0, undefined), new _M0TP35azhzx4mk486common8Armament(126, undefined, false, false, true, Math.fround(61.2), Math.fround(-4.7), 0, undefined), new _M0TP35azhzx4mk486common8Armament(126, undefined, false, false, true, Math.fround(61.2), Math.fround(4.7), 0, undefined), new _M0TP35azhzx4mk486common8Armament(126, undefined, false, false, true, Math.fround(61.2), Math.fround(-4.7), 0, undefined), new _M0TP35azhzx4mk486common8Armament(3, undefined, false, true, false, Math.fround(-112.4), Math.fround(0), 0, undefined)];
const _tmp$454 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$39, 0, 25));
const _bind$40 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2000, Math.fround(-66.6097), Math.fround(0), 32767, 14745, 0, 0, 5461, 5461), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2001, Math.fround(-79.1108), Math.fround(0), 32767, 14745, 0, 0, 3640, 3640)];
const _tmp$455 = new _M0TP35azhzx4mk486common10EntityData(1, 3, 8, false, false, false, _tmp$439, _tmp$440, _tmp$441, _tmp$442, _tmp$443, _tmp$444, _tmp$445, _tmp$446, _tmp$447, _tmp$448, _tmp$449, _tmp$450, _tmp$451, _tmp$452, _tmp$453, _M0FP35azhzx4mk486common19entity__data__tableN6recordS1997, _tmp$454, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$40, 0, 2)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2003, 0, 1)), "Kirov", "https://en.wikipedia.org/wiki/Kirov-class_battlecruiser", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$456 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$457 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$27 = 493;
const _tmp$458 = _p$27 > 32767 ? 32767 : _p$27;
const _tmp$459 = Math.fround(163);
const _tmp$460 = Math.fround(17.4);
const _tmp$461 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(6);
const _tmp$462 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$463 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$464 = Math.fround(81.96304);
const _tmp$465 = Math.fround(1.4640744);
const _tmp$466 = Math.fround(5.4333334);
const _tmp$467 = Math.fround(0.29703704);
const _tmp$468 = Math.fround(1);
const _tmp$469 = Math.fround(0);
const _tmp$470 = Math.fround(0.5);
const _bind$41 = [new _M0TP35azhzx4mk486common8Armament(127, undefined, false, true, false, Math.fround(0.25), Math.fround(0.25), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2008), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.25), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2009), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, true, false, Math.fround(0.25), Math.fround(0.25), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2010), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.25), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2011), new _M0TP35azhzx4mk486common8Armament(98, undefined, false, false, true, Math.fround(43.4), Math.fround(1.4), 0, undefined), new _M0TP35azhzx4mk486common8Armament(98, undefined, false, false, true, Math.fround(43.4), Math.fround(-1.4), 0, undefined), new _M0TP35azhzx4mk486common8Armament(98, undefined, false, false, true, Math.fround(43.4), Math.fround(1.4), 0, undefined), new _M0TP35azhzx4mk486common8Armament(98, undefined, false, false, true, Math.fround(43.4), Math.fround(-1.4), 0, undefined), new _M0TP35azhzx4mk486common8Armament(98, undefined, false, false, true, Math.fround(43.4), Math.fround(1.4), 0, undefined), new _M0TP35azhzx4mk486common8Armament(98, undefined, false, false, true, Math.fround(43.4), Math.fround(-1.4), 0, undefined), new _M0TP35azhzx4mk486common8Armament(94, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2012), new _M0TP35azhzx4mk486common8Armament(97, undefined, false, false, true, Math.fround(37.5), Math.fround(2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(97, undefined, false, false, true, Math.fround(37.5), Math.fround(-2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(97, undefined, false, false, true, Math.fround(-36.3), Math.fround(1.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(97, undefined, false, false, true, Math.fround(-36.3), Math.fround(-1.5), 0, undefined)];
const _tmp$471 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$41, 0, 15));
const _bind$42 = [new _M0TP35azhzx4mk486common6Turret(undefined, Math.fround(-2.5), Math.fround(-2.5), -16383, 14745, 0, 0, 28216, 28216), new _M0TP35azhzx4mk486common6Turret(undefined, Math.fround(-5.3), Math.fround(2.5), 16383, 14745, 0, 0, 28216, 28216), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2013, Math.fround(54), Math.fround(0), 0, 19660, 0, 0, 3640, 3640)];
const _tmp$472 = new _M0TP35azhzx4mk486common10EntityData(1, 6, 6, false, false, false, _tmp$456, _tmp$457, _tmp$458, _tmp$459, _tmp$460, _tmp$461, _tmp$462, _tmp$463, _tmp$464, _tmp$465, _tmp$466, _tmp$467, _tmp$468, _tmp$469, _tmp$470, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2007, _tmp$471, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$42, 0, 3)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2016, 0, 2)), "Kolkata", "https://en.wikipedia.org/wiki/Kolkata-class_destroyer", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$473 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$474 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$28 = 723;
const _tmp$475 = _p$28 > 32767 ? 32767 : _p$28;
const _tmp$476 = Math.fround(25.4);
const _tmp$477 = Math.fround(6.24);
const _tmp$478 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(1);
const _tmp$479 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$480 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$481 = Math.fround(13.07763);
const _tmp$482 = Math.fround(2.2939935);
const _tmp$483 = Math.fround(0.8466667);
const _tmp$484 = Math.fround(0.1);
const _tmp$485 = Math.fround(1);
const _tmp$486 = Math.fround(0);
const _tmp$487 = Math.fround(0);
const _bind$43 = [new _M0TP35azhzx4mk486common8Armament(132, undefined, false, true, false, Math.fround(-0.5), Math.fround(2.3), 946, undefined), new _M0TP35azhzx4mk486common8Armament(132, undefined, false, true, false, Math.fround(-0.5), Math.fround(-2.3), -946, undefined), new _M0TP35azhzx4mk486common8Armament(89, undefined, false, true, false, Math.fround(0.5), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2021), new _M0TP35azhzx4mk486common8Armament(89, undefined, false, true, false, Math.fround(0.5), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2022), new _M0TP35azhzx4mk486common8Armament(117, undefined, false, true, false, Math.fround(-11.5), Math.fround(1.2), -32405, undefined), new _M0TP35azhzx4mk486common8Armament(117, undefined, false, true, false, Math.fround(-11.5), Math.fround(-1.2), 32405, undefined), new _M0TP35azhzx4mk486common8Armament(117, undefined, false, true, false, Math.fround(-12), Math.fround(1.2), -32405, undefined), new _M0TP35azhzx4mk486common8Armament(117, undefined, false, true, false, Math.fround(-12), Math.fround(-1.2), 32405, undefined)];
const _tmp$488 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$43, 0, 8));
const _bind$44 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2023, Math.fround(3.4), Math.fround(0.8), 0, 19660, 0, 0, 0, 0), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2024, Math.fround(-8.5), Math.fround(0), 32767, 19660, 0, 0, 0, 0)];
const _tmp$489 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$44, 0, 2));
let _bind_buf$26 = [];
let _bind_len$26 = 0;
const _tmp$490 = new _M0TP35azhzx4mk486common10EntityData(1, 17, 1, false, false, false, _tmp$473, _tmp$474, _tmp$475, _tmp$476, _tmp$477, _tmp$478, _tmp$479, _tmp$480, _tmp$481, _tmp$482, _tmp$483, _tmp$484, _tmp$485, _tmp$486, _tmp$487, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2020, _tmp$488, _tmp$489, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$26, 0, _bind_len$26)), "Komar", "https://en.wikipedia.org/wiki/Komar-class_missile_boat", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$491 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$492 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$29 = 534;
const _tmp$493 = _p$29 > 32767 ? 32767 : _p$29;
const _tmp$494 = Math.fround(169.1);
const _tmp$495 = Math.fround(17.1);
const _tmp$496 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(5);
const _tmp$497 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$498 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$499 = Math.fround(84.98121);
const _tmp$500 = Math.fround(1);
const _tmp$501 = Math.fround(5.6366673);
const _tmp$502 = Math.fround(0.30607408);
const _tmp$503 = Math.fround(1);
const _tmp$504 = Math.fround(0.2);
const _tmp$505 = Math.fround(0);
const _bind$45 = [new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(2), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2029), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(-2), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2030), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(2), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2031), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(-2), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2032), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(2), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2033), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(-2), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2034), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(2), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2035), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(-2), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2036), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(0.26), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2037), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.26), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2038), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(0.78), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2039), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.78), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2040), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(0.26), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2041), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.26), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2042), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(0.78), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2043), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.78), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2044)];
const _tmp$506 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$45, 0, 16));
const _bind$46 = [new _M0TP35azhzx4mk486common6Turret(undefined, Math.fround(-3.41018), Math.fround(6.52922), 32767, 14745, 32767, 0, 0, 0), new _M0TP35azhzx4mk486common6Turret(undefined, Math.fround(-3.41018), Math.fround(-6.52922), 32767, 14745, 0, 32767, 0, 0), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2045, Math.fround(52.7746), Math.fround(0), 0, 14745, 0, 0, 3640, 3640), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2046, Math.fround(43.2429), Math.fround(0), 0, 14745, 0, 0, 5461, 5461), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2047, Math.fround(-45.3247), Math.fround(0), 32767, 14745, 0, 0, 5461, 5461), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2048, Math.fround(-56.3283), Math.fround(0), 32767, 14745, 0, 0, 3640, 3640)];
const _tmp$507 = new _M0TP35azhzx4mk486common10EntityData(1, 3, 5, false, false, false, _tmp$491, _tmp$492, _tmp$493, _tmp$494, _tmp$495, _tmp$496, _tmp$497, _tmp$498, _tmp$499, _tmp$500, _tmp$501, _tmp$502, _tmp$503, _tmp$504, _tmp$505, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2028, _tmp$506, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$46, 0, 6)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2050, 0, 1)), "Leander", "https://en.wikipedia.org/wiki/Leander-class_cruiser_(1931)", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$508 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$509 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$30 = 272;
const _tmp$510 = _p$30 > 32767 ? 32767 : _p$30;
const _tmp$511 = Math.fround(95.8);
const _tmp$512 = Math.fround(10.8);
const _tmp$513 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(2);
const _tmp$514 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$515 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$516 = Math.fround(48.203423);
const _tmp$517 = Math.fround(1);
const _tmp$518 = Math.fround(3.1933336);
const _tmp$519 = Math.fround(0.19748148);
const _tmp$520 = Math.fround(1);
const _tmp$521 = Math.fround(0);
const _tmp$522 = Math.fround(0);
const _bind$47 = [new _M0TP35azhzx4mk486common8Armament(135, undefined, false, true, false, Math.fround(-38), Math.fround(1.75), 0, undefined), new _M0TP35azhzx4mk486common8Armament(135, undefined, false, true, false, Math.fround(-38), Math.fround(-1.75), 0, undefined), new _M0TP35azhzx4mk486common8Armament(135, undefined, false, true, false, Math.fround(-39), Math.fround(1.75), 0, undefined), new _M0TP35azhzx4mk486common8Armament(135, undefined, false, true, false, Math.fround(-39), Math.fround(-1.75), 0, undefined), new _M0TP35azhzx4mk486common8Armament(135, undefined, false, true, false, Math.fround(-40), Math.fround(1.75), 0, undefined), new _M0TP35azhzx4mk486common8Armament(135, undefined, false, true, false, Math.fround(-40), Math.fround(-1.75), 0, undefined), new _M0TP35azhzx4mk486common8Armament(135, undefined, false, true, false, Math.fround(-41), Math.fround(1.75), 0, undefined), new _M0TP35azhzx4mk486common8Armament(135, undefined, false, true, false, Math.fround(-41), Math.fround(-1.75), 0, undefined), new _M0TP35azhzx4mk486common8Armament(135, undefined, false, true, false, Math.fround(-42), Math.fround(1.75), 0, undefined), new _M0TP35azhzx4mk486common8Armament(135, undefined, false, true, false, Math.fround(-42), Math.fround(-1.75), 0, undefined)];
const _tmp$523 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$47, 0, 10));
let _bind_buf$27 = [];
let _bind_len$27 = 0;
const _tmp$524 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$27, 0, _bind_len$27));
let _bind_buf$28 = [];
let _bind_len$28 = 0;
const _tmp$525 = new _M0TP35azhzx4mk486common10EntityData(1, 15, 3, false, false, false, _tmp$508, _tmp$509, _tmp$510, _tmp$511, _tmp$512, _tmp$513, _tmp$514, _tmp$515, _tmp$516, _tmp$517, _tmp$518, _tmp$519, _tmp$520, _tmp$521, _tmp$522, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2054, _tmp$523, _tmp$524, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$28, 0, _bind_len$28)), "Lublin", "https://en.wikipedia.org/wiki/Lublin-class_minelayer-landing_ship", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$526 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$527 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$31 = 592;
const _tmp$528 = _p$31 > 32767 ? 32767 : _p$31;
const _tmp$529 = Math.fround(85.3);
const _tmp$530 = Math.fround(7.9);
const _tmp$531 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(2);
const _tmp$532 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$533 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$534 = Math.fround(42.832523);
const _tmp$535 = Math.fround(1);
const _tmp$536 = Math.fround(2.8433335);
const _tmp$537 = Math.fround(0.18192592);
const _tmp$538 = Math.fround(1);
const _tmp$539 = Math.fround(0);
const _tmp$540 = Math.fround(0);
const _bind$48 = [new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(0.3), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2059), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.3), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2060), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(0.3), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2061), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.3), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2062), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2063), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2064), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2065), new _M0TP35azhzx4mk486common8Armament(117, undefined, false, true, false, Math.fround(-42), Math.fround(1.4), 32767, undefined), new _M0TP35azhzx4mk486common8Armament(117, undefined, false, true, false, Math.fround(-42), Math.fround(-1.4), -32767, undefined), new _M0TP35azhzx4mk486common8Armament(117, undefined, false, true, false, Math.fround(-41.5), Math.fround(1.4), 32767, undefined), new _M0TP35azhzx4mk486common8Armament(117, undefined, false, true, false, Math.fround(-41.5), Math.fround(-1.4), -32767, undefined)];
const _tmp$541 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$48, 0, 11));
const _bind$49 = [new _M0TP35azhzx4mk486common6Turret(undefined, Math.fround(22.15), Math.fround(0), 0, 14745, 8191, 8191, 8191, 8191), new _M0TP35azhzx4mk486common6Turret(undefined, Math.fround(-13.85), Math.fround(0), 0, 14745, 8191, 8191, 8191, 8191), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2066, Math.fround(30), Math.fround(0), 0, 14745, 0, 0, 3640, 3640), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2067, Math.fround(1.5), Math.fround(0), 32767, 14745, 5461, 5461, 5461, 5461), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2068, Math.fround(-22.5), Math.fround(0), 32767, 14745, 0, 0, 3640, 3640)];
const _tmp$542 = new _M0TP35azhzx4mk486common10EntityData(1, 6, 2, false, false, false, _tmp$526, _tmp$527, _tmp$528, _tmp$529, _tmp$530, _tmp$531, _tmp$532, _tmp$533, _tmp$534, _tmp$535, _tmp$536, _tmp$537, _tmp$538, _tmp$539, _tmp$540, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2058, _tmp$541, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$49, 0, 5)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2071, 0, 2)), "Momi", "https://en.wikipedia.org/wiki/Momi-class_destroyer", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$543 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$544 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$32 = 460;
const _tmp$545 = _p$32 > 32767 ? 32767 : _p$32;
const _tmp$546 = Math.fround(280.8);
const _tmp$547 = Math.fround(36.93);
const _tmp$548 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(10);
const _tmp$549 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(36);
const _tmp$550 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$551 = Math.fround(141.60902);
const _tmp$552 = Math.fround(1);
const _tmp$553 = Math.fround(9.36);
const _tmp$554 = Math.fround(0.47155553);
const _tmp$555 = Math.fround(1);
const _tmp$556 = Math.fround(0.4);
const _tmp$557 = Math.fround(0);
const _bind$50 = [new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(3.16), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2076), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(-3.16), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2077), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2078), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(3.16), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2079), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(-3.16), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2080), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2081), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(3.16), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2082), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(-3.16), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2083), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2084), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(3.16), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2085), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(-3.16), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2086), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2087), new _M0TP35azhzx4mk486common8Armament(4, undefined, false, true, false, Math.fround(-122), Math.fround(8.5), 3185, undefined), new _M0TP35azhzx4mk486common8Armament(4, undefined, false, true, false, Math.fround(-122), Math.fround(-8.5), -3185, undefined)];
const _tmp$558 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$50, 0, 14));
const _bind$51 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2088, Math.fround(74.62), Math.fround(0), 0, 9830, 0, 0, 3640, 3640), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2089, Math.fround(52.5), Math.fround(0), 0, 9830, 0, 0, 5461, 5461), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2090, Math.fround(-47.9), Math.fround(0), 32767, 9830, 0, 0, 5461, 5461), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2091, Math.fround(-69.49), Math.fround(0), 32767, 9830, 0, 0, 3640, 3640)];
const _tmp$559 = new _M0TP35azhzx4mk486common10EntityData(1, 0, 8, false, false, false, _tmp$543, _tmp$544, _tmp$545, _tmp$546, _tmp$547, _tmp$548, _tmp$549, _tmp$550, _tmp$551, _tmp$552, _tmp$553, _tmp$554, _tmp$555, _tmp$556, _tmp$557, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2075, _tmp$558, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$51, 0, 4)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2094, 0, 2)), "Montana", "https://en.wikipedia.org/wiki/Montana-class_battleship", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$560 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$561 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$33 = 469;
const _tmp$562 = _p$33 > 32767 ? 32767 : _p$33;
const _tmp$563 = Math.fround(189);
const _tmp$564 = Math.fround(34);
const _tmp$565 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(7);
const _tmp$566 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(48);
const _tmp$567 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$568 = Math.fround(96.01692);
const _tmp$569 = Math.fround(1);
const _tmp$570 = Math.fround(6.3);
const _tmp$571 = Math.fround(0.33555555);
const _tmp$572 = Math.fround(1);
const _tmp$573 = Math.fround(0);
const _tmp$574 = Math.fround(0);
const _bind$52 = [new _M0TP35azhzx4mk486common8Armament(3, undefined, false, true, false, Math.fround(-23.535), Math.fround(7.74318), 0, undefined), new _M0TP35azhzx4mk486common8Armament(3, undefined, false, true, false, Math.fround(-38.6508), Math.fround(-8.0173), 0, undefined), new _M0TP35azhzx4mk486common8Armament(3, undefined, false, true, false, Math.fround(-64.7966), Math.fround(7.39509), 0, undefined), new _M0TP35azhzx4mk486common8Armament(3, undefined, false, true, false, Math.fround(-84.7862), Math.fround(-2.81806), 0, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(-3.02179), Math.fround(10.358), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(-3.02179), Math.fround(-10.358), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(-3.62179), Math.fround(10.358), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(-3.62179), Math.fround(-10.358), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(-4.22179), Math.fround(10.358), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(-4.22179), Math.fround(-10.358), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(-4.82179), Math.fround(10.358), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(-4.82179), Math.fround(-10.358), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(-5.42179), Math.fround(10.358), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(-5.42179), Math.fround(-10.358), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(133, undefined, false, true, false, Math.fround(0.14), Math.fround(1.30837), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2099), new _M0TP35azhzx4mk486common8Armament(133, undefined, false, true, false, Math.fround(0.14), Math.fround(-1.30837), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2100), new _M0TP35azhzx4mk486common8Armament(133, undefined, false, true, false, Math.fround(0.14), Math.fround(1.30837), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2101), new _M0TP35azhzx4mk486common8Armament(133, undefined, false, true, false, Math.fround(0.14), Math.fround(-1.30837), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2102)];
const _tmp$575 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$52, 0, 18));
const _bind$53 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2103, Math.fround(50.3038), Math.fround(0), 0, 14745, 0, 0, 0, 0), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2104, Math.fround(28.689), Math.fround(0), 0, 14745, 0, 0, 5461, 5461)];
const _tmp$576 = new _M0TP35azhzx4mk486common10EntityData(1, 1, 7, false, false, false, _tmp$560, _tmp$561, _tmp$562, _tmp$563, _tmp$564, _tmp$565, _tmp$566, _tmp$567, _tmp$568, _tmp$569, _tmp$570, _tmp$571, _tmp$572, _tmp$573, _tmp$574, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2098, _tmp$575, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$53, 0, 2)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2106, 0, 1)), "Moskva", "https://en.wikipedia.org/wiki/Moskva-class_helicopter_carrier", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$577 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$578 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$34 = 286;
const _tmp$579 = _p$34 > 32767 ? 32767 : _p$34;
const _tmp$580 = Math.fround(90);
const _tmp$581 = Math.fround(8.25);
const _tmp$582 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(5);
const _tmp$583 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$584 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(200);
const _tmp$585 = Math.fround(45.188667);
const _tmp$586 = Math.fround(1);
const _tmp$587 = Math.fround(3.0000002);
const _tmp$588 = Math.fround(0);
const _tmp$589 = Math.fround(1);
const _tmp$590 = Math.fround(0);
const _tmp$591 = Math.fround(0);
const _bind$54 = [new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(40), Math.fround(0.5), 364, undefined), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(40), Math.fround(-0.5), -364, undefined), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(40), Math.fround(0.5), 364, undefined), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(40), Math.fround(-0.5), -364, undefined), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(40), Math.fround(0.5), 364, undefined), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(40), Math.fround(-0.5), -364, undefined), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(-41.4), Math.fround(0.3), 32767, undefined), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(-41.4), Math.fround(-0.3), -32767, undefined)];
const _tmp$592 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$54, 0, 8));
let _bind_buf$29 = [];
let _bind_len$29 = 0;
const _tmp$593 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$29, 0, _bind_len$29));
let _bind_buf$30 = [];
let _bind_len$30 = 0;
const _tmp$594 = new _M0TP35azhzx4mk486common10EntityData(1, 29, 3, false, false, false, _tmp$577, _tmp$578, _tmp$579, _tmp$580, _tmp$581, _tmp$582, _tmp$583, _tmp$584, _tmp$585, _tmp$586, _tmp$587, _tmp$588, _tmp$589, _tmp$590, _tmp$591, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2110, _tmp$592, _tmp$593, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$30, 0, _bind_len$30)), "Oberon", "https://en.wikipedia.org/wiki/Oberon-class_submarine", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$595 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$596 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$35 = 411;
const _tmp$597 = _p$35 > 32767 ? 32767 : _p$35;
const _tmp$598 = Math.fround(170);
const _tmp$599 = Math.fround(13);
const _tmp$600 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(10);
const _tmp$601 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$602 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(400);
const _tmp$603 = Math.fround(85.24817);
const _tmp$604 = Math.fround(1);
const _tmp$605 = Math.fround(5.666667);
const _tmp$606 = Math.fround(0);
const _tmp$607 = Math.fround(1);
const _tmp$608 = Math.fround(0);
const _tmp$609 = Math.fround(0);
const _bind$55 = [new _M0TP35azhzx4mk486common8Armament(114, undefined, false, false, false, Math.fround(72), Math.fround(5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(114, undefined, false, false, false, Math.fround(72), Math.fround(-5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(114, undefined, false, false, false, Math.fround(72), Math.fround(5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(114, undefined, false, false, false, Math.fround(72), Math.fround(-5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, false, false, true, Math.fround(30.3), Math.fround(2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, false, false, true, Math.fround(30.3), Math.fround(-2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, false, false, true, Math.fround(23.7), Math.fround(2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, false, false, true, Math.fround(23.7), Math.fround(-2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, false, false, true, Math.fround(17.2), Math.fround(2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, false, false, true, Math.fround(17.2), Math.fround(-2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, false, false, true, Math.fround(10.75), Math.fround(2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, false, false, true, Math.fround(10.75), Math.fround(-2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, false, false, true, Math.fround(4.25), Math.fround(2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, false, false, true, Math.fround(4.25), Math.fround(-2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(58, undefined, true, false, false, Math.fround(72), Math.fround(5), 0, undefined)];
const _tmp$610 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$55, 0, 15));
let _bind_buf$31 = [];
let _bind_len$31 = 0;
const _tmp$611 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$31, 0, _bind_len$31));
let _bind_buf$32 = [];
let _bind_len$32 = 0;
const _tmp$612 = new _M0TP35azhzx4mk486common10EntityData(1, 29, 7, false, false, false, _tmp$595, _tmp$596, _tmp$597, _tmp$598, _tmp$599, _tmp$600, _tmp$601, _tmp$602, _tmp$603, _tmp$604, _tmp$605, _tmp$606, _tmp$607, _tmp$608, _tmp$609, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2114, _tmp$610, _tmp$611, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$32, 0, _bind_len$32)), "Ohio", "https://en.wikipedia.org/wiki/Ohio-class_submarine", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$613 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$614 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$36 = 512;
const _tmp$615 = _p$36 > 32767 ? 32767 : _p$36;
const _tmp$616 = Math.fround(36.9);
const _tmp$617 = Math.fround(5.5);
const _tmp$618 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(1);
const _tmp$619 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$620 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$621 = Math.fround(18.65382);
const _tmp$622 = Math.fround(1.6082495);
const _tmp$623 = Math.fround(1.2300001);
const _tmp$624 = Math.fround(0.11022222);
const _tmp$625 = Math.fround(3);
const _tmp$626 = Math.fround(0);
const _tmp$627 = Math.fround(0);
let _bind_buf$33 = [];
let _bind_len$33 = 0;
const _tmp$628 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$33, 0, _bind_len$33));
let _bind_buf$34 = [];
let _bind_len$34 = 0;
const _tmp$629 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$34, 0, _bind_len$34));
let _bind_buf$35 = [];
let _bind_len$35 = 0;
const _tmp$630 = new _M0TP35azhzx4mk486common10EntityData(1, 21, 1, false, false, false, _tmp$613, _tmp$614, _tmp$615, _tmp$616, _tmp$617, _tmp$618, _tmp$619, _tmp$620, _tmp$621, _tmp$622, _tmp$623, _tmp$624, _tmp$625, _tmp$626, _tmp$627, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2118, _tmp$628, _tmp$629, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$35, 0, _bind_len$35)), "Olympias", "https://en.wikipedia.org/wiki/Olympias_%28trireme%29", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$631 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$632 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$37 = 691;
const _tmp$633 = _p$37 > 32767 ? 32767 : _p$37;
const _tmp$634 = Math.fround(38.6);
const _tmp$635 = Math.fround(7.64);
const _tmp$636 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(1);
const _tmp$637 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$638 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$639 = Math.fround(19.67441);
const _tmp$640 = Math.fround(1.5248233);
const _tmp$641 = Math.fround(1.2866666);
const _tmp$642 = Math.fround(0.11274074);
const _tmp$643 = Math.fround(1);
const _tmp$644 = Math.fround(0);
const _tmp$645 = Math.fround(0);
const _bind$56 = [new _M0TP35azhzx4mk486common8Armament(121, undefined, false, false, false, Math.fround(-1.75), Math.fround(2.5), 364, undefined), new _M0TP35azhzx4mk486common8Armament(121, undefined, false, false, false, Math.fround(-1.75), Math.fround(-2.5), -364, undefined), new _M0TP35azhzx4mk486common8Armament(121, undefined, false, false, false, Math.fround(-12), Math.fround(2.5), 364, undefined), new _M0TP35azhzx4mk486common8Armament(121, undefined, false, false, false, Math.fround(-12), Math.fround(-2.5), -364, undefined), new _M0TP35azhzx4mk486common8Armament(89, undefined, false, true, false, Math.fround(0.5), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2123), new _M0TP35azhzx4mk486common8Armament(89, undefined, false, true, false, Math.fround(0.5), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2124)];
const _tmp$646 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$56, 0, 6));
const _bind$57 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2125, Math.fround(10), Math.fround(0), 0, 19660, 0, 0, 0, 0), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2126, Math.fround(-16.5), Math.fround(0), 32767, 19660, 0, 0, 0, 0)];
const _tmp$647 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$57, 0, 2));
let _bind_buf$36 = [];
let _bind_len$36 = 0;
const _tmp$648 = new _M0TP35azhzx4mk486common10EntityData(1, 18, 3, false, false, false, _tmp$631, _tmp$632, _tmp$633, _tmp$634, _tmp$635, _tmp$636, _tmp$637, _tmp$638, _tmp$639, _tmp$640, _tmp$641, _tmp$642, _tmp$643, _tmp$644, _tmp$645, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2122, _tmp$646, _tmp$647, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$36, 0, _bind_len$36)), "Osa", "https://en.wikipedia.org/wiki/Osa-class_missile_boat", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$649 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$650 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$38 = 674;
const _tmp$651 = _p$38 > 32767 ? 32767 : _p$38;
const _tmp$652 = Math.fround(23);
const _tmp$653 = Math.fround(6.07);
const _tmp$654 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(1);
const _tmp$655 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$656 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$657 = Math.fround(11.893747);
const _tmp$658 = Math.fround(2.5223336);
const _tmp$659 = Math.fround(0.7666667);
const _tmp$660 = Math.fround(0.1);
const _tmp$661 = Math.fround(1);
const _tmp$662 = Math.fround(0);
const _tmp$663 = Math.fround(0);
const _bind$58 = [new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0), Math.fround(2.5), 819, undefined), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0), Math.fround(-2.5), -819, undefined), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(-8), Math.fround(1.8), 819, undefined), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(-8), Math.fround(-1.8), -819, undefined)];
const _tmp$664 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$58, 0, 4));
let _bind_buf$37 = [];
let _bind_len$37 = 0;
const _tmp$665 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$37, 0, _bind_len$37));
let _bind_buf$38 = [];
let _bind_len$38 = 0;
const _tmp$666 = new _M0TP35azhzx4mk486common10EntityData(1, 17, 1, false, false, false, _tmp$649, _tmp$650, _tmp$651, _tmp$652, _tmp$653, _tmp$654, _tmp$655, _tmp$656, _tmp$657, _tmp$658, _tmp$659, _tmp$660, _tmp$661, _tmp$662, _tmp$663, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2130, _tmp$664, _tmp$665, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$38, 0, _bind_len$38)), "PT-34", "https://en.wikipedia.org/wiki/Patrol_torpedo_boat_PT-34", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$667 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$668 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$39 = 576;
const _tmp$669 = _p$39 > 32767 ? 32767 : _p$39;
const _tmp$670 = Math.fround(108);
const _tmp$671 = Math.fround(17.6133);
const _tmp$672 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(11);
const _tmp$673 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$674 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(400);
const _tmp$675 = Math.fround(54.71341);
const _tmp$676 = Math.fround(2.1932466);
const _tmp$677 = Math.fround(3.6000001);
const _tmp$678 = Math.fround(0);
const _tmp$679 = Math.fround(1);
const _tmp$680 = Math.fround(0);
const _tmp$681 = Math.fround(0.5);
const _bind$59 = [new _M0TP35azhzx4mk486common8Armament(114, _M0MP35azhzx4mk486common5Ticks19from__whole__millis(8000), false, false, false, Math.fround(37.7849), Math.fround(4.73435), 0, undefined), new _M0TP35azhzx4mk486common8Armament(114, _M0MP35azhzx4mk486common5Ticks19from__whole__millis(8000), false, false, false, Math.fround(37.7849), Math.fround(-4.73435), 0, undefined), new _M0TP35azhzx4mk486common8Armament(114, _M0MP35azhzx4mk486common5Ticks19from__whole__millis(8000), false, false, false, Math.fround(37.7849), Math.fround(4.73435), 0, undefined), new _M0TP35azhzx4mk486common8Armament(114, _M0MP35azhzx4mk486common5Ticks19from__whole__millis(8000), false, false, false, Math.fround(37.7849), Math.fround(-4.73435), 0, undefined), new _M0TP35azhzx4mk486common8Armament(114, _M0MP35azhzx4mk486common5Ticks19from__whole__millis(8000), false, false, false, Math.fround(37.7849), Math.fround(4.73435), 0, undefined), new _M0TP35azhzx4mk486common8Armament(114, _M0MP35azhzx4mk486common5Ticks19from__whole__millis(8000), false, false, false, Math.fround(37.7849), Math.fround(-4.73435), 0, undefined), new _M0TP35azhzx4mk486common8Armament(114, _M0MP35azhzx4mk486common5Ticks19from__whole__millis(8000), false, false, false, Math.fround(37.7849), Math.fround(4.73435), 0, undefined), new _M0TP35azhzx4mk486common8Armament(114, _M0MP35azhzx4mk486common5Ticks19from__whole__millis(8000), false, false, false, Math.fround(37.7849), Math.fround(-4.73435), 0, undefined), new _M0TP35azhzx4mk486common8Armament(58, undefined, true, false, false, Math.fround(37.7849), Math.fround(4.73435), 0, undefined), new _M0TP35azhzx4mk486common8Armament(58, undefined, true, false, false, Math.fround(37.7849), Math.fround(-4.73435), 0, undefined)];
const _tmp$682 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$59, 0, 10));
let _bind_buf$39 = [];
let _bind_len$39 = 0;
const _tmp$683 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$39, 0, _bind_len$39));
let _bind_buf$40 = [];
let _bind_len$40 = 0;
const _tmp$684 = new _M0TP35azhzx4mk486common10EntityData(1, 29, 9, false, false, false, _tmp$667, _tmp$668, _tmp$669, _tmp$670, _tmp$671, _tmp$672, _tmp$673, _tmp$674, _tmp$675, _tmp$676, _tmp$677, _tmp$678, _tmp$679, _tmp$680, _tmp$681, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2134, _tmp$682, _tmp$683, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$40, 0, _bind_len$40)), "Seawolf", "https://en.wikipedia.org/wiki/Seawolf-class_submarine", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$685 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$686 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$40 = 543;
const _tmp$687 = _p$40 > 32767 ? 32767 : _p$40;
const _tmp$688 = Math.fround(76.71);
const _tmp$689 = Math.fround(9.65);
const _tmp$690 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(7);
const _tmp$691 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(10);
const _tmp$692 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(210);
const _tmp$693 = Math.fround(38.657295);
const _tmp$694 = Math.fround(1);
const _tmp$695 = Math.fround(2.5570002);
const _tmp$696 = Math.fround(0);
const _tmp$697 = Math.fround(1);
const _tmp$698 = Math.fround(0);
const _tmp$699 = Math.fround(0);
const _bind$60 = [new _M0TP35azhzx4mk486common8Armament(114, undefined, false, false, false, Math.fround(33.75), Math.fround(0.7), 0, undefined), new _M0TP35azhzx4mk486common8Armament(114, undefined, false, false, false, Math.fround(33.75), Math.fround(-0.7), 0, undefined), new _M0TP35azhzx4mk486common8Armament(114, undefined, false, false, false, Math.fround(33.75), Math.fround(0.7), 0, undefined), new _M0TP35azhzx4mk486common8Armament(114, undefined, false, false, false, Math.fround(33.75), Math.fround(-0.7), 0, undefined), new _M0TP35azhzx4mk486common8Armament(104, undefined, false, false, false, Math.fround(34), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(104, undefined, false, false, false, Math.fround(34), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(58, undefined, true, false, false, Math.fround(33.75), Math.fround(0.7), 0, undefined)];
const _tmp$700 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$60, 0, 7));
let _bind_buf$41 = [];
let _bind_len$41 = 0;
const _tmp$701 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$41, 0, _bind_len$41));
let _bind_buf$42 = [];
let _bind_len$42 = 0;
const _tmp$702 = new _M0TP35azhzx4mk486common10EntityData(1, 29, 5, false, false, false, _tmp$685, _tmp$686, _tmp$687, _tmp$688, _tmp$689, _tmp$690, _tmp$691, _tmp$692, _tmp$693, _tmp$694, _tmp$695, _tmp$696, _tmp$697, _tmp$698, _tmp$699, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2138, _tmp$700, _tmp$701, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$42, 0, _bind_len$42)), "Skipjack", "https://en.wikipedia.org/wiki/Skipjack-class_submarine", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$703 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$704 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$41 = 987;
const _tmp$705 = _p$41 > 32767 ? 32767 : _p$41;
const _tmp$706 = Math.fround(47.5);
const _tmp$707 = Math.fround(13.73);
const _tmp$708 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(1);
const _tmp$709 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$710 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$711 = Math.fround(24.722273);
const _tmp$712 = Math.fround(19.41569);
const _tmp$713 = Math.fround(1.5833334);
const _tmp$714 = Math.fround(0.12592593);
const _tmp$715 = Math.fround(1);
const _tmp$716 = Math.fround(0);
const _tmp$717 = Math.fround(0.75);
const _bind$61 = [new _M0TP35azhzx4mk486common8Armament(119, undefined, false, false, false, Math.fround(-19.0286), Math.fround(-1.96027), -4325, undefined), new _M0TP35azhzx4mk486common8Armament(119, undefined, false, false, false, Math.fround(-19.0286), Math.fround(1.96027), 4325, undefined), new _M0TP35azhzx4mk486common8Armament(119, undefined, false, false, false, Math.fround(-19.0286), Math.fround(-1.96027), -4325, undefined), new _M0TP35azhzx4mk486common8Armament(119, undefined, false, false, false, Math.fround(-19.0286), Math.fround(1.96027), 4325, undefined), new _M0TP35azhzx4mk486common8Armament(119, undefined, false, false, false, Math.fround(-19.3748), Math.fround(-2.88731), -4325, undefined), new _M0TP35azhzx4mk486common8Armament(119, undefined, false, false, false, Math.fround(-19.3748), Math.fround(2.88731), 4325, undefined), new _M0TP35azhzx4mk486common8Armament(119, undefined, false, false, false, Math.fround(-19.3748), Math.fround(-2.88731), -4325, undefined), new _M0TP35azhzx4mk486common8Armament(119, undefined, false, false, false, Math.fround(-19.3748), Math.fround(2.88731), 4325, undefined), new _M0TP35azhzx4mk486common8Armament(94, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2143), new _M0TP35azhzx4mk486common8Armament(118, undefined, false, false, true, Math.fround(-6.08214), Math.fround(-4.51251), 0, undefined), new _M0TP35azhzx4mk486common8Armament(118, undefined, false, false, true, Math.fround(-6.08214), Math.fround(4.51251), 0, undefined), new _M0TP35azhzx4mk486common8Armament(118, undefined, false, false, true, Math.fround(-6.08214), Math.fround(-4.51251), 0, undefined), new _M0TP35azhzx4mk486common8Armament(118, undefined, false, false, true, Math.fround(-6.08214), Math.fround(4.51251), 0, undefined), new _M0TP35azhzx4mk486common8Armament(118, undefined, false, false, true, Math.fround(-6.08214), Math.fround(-4.51251), 0, undefined), new _M0TP35azhzx4mk486common8Armament(118, undefined, false, false, true, Math.fround(-6.08214), Math.fround(4.51251), 0, undefined)];
const _tmp$718 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$61, 0, 15));
const _bind$62 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2144, Math.fround(6.02709), Math.fround(0), 0, 19660, 0, 0, 6371, 6371)];
const _tmp$719 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$62, 0, 1));
let _bind_buf$43 = [];
let _bind_len$43 = 0;
const _tmp$720 = new _M0TP35azhzx4mk486common10EntityData(1, 2, 7, false, false, false, _tmp$703, _tmp$704, _tmp$705, _tmp$706, _tmp$707, _tmp$708, _tmp$709, _tmp$710, _tmp$711, _tmp$712, _tmp$713, _tmp$714, _tmp$715, _tmp$716, _tmp$717, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2142, _tmp$718, _tmp$719, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$43, 0, _bind_len$43)), "Skjold", "https://en.wikipedia.org/wiki/Skjold-class_corvette", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$721 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$722 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$42 = 266;
const _tmp$723 = _p$42 > 32767 ? 32767 : _p$42;
const _tmp$724 = Math.fround(179);
const _tmp$725 = Math.fround(30.94);
const _tmp$726 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(11);
const _tmp$727 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$728 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$729 = Math.fround(90.82715);
const _tmp$730 = Math.fround(1);
const _tmp$731 = Math.fround(5.966667);
const _tmp$732 = Math.fround(0);
const _tmp$733 = Math.fround(1);
const _tmp$734 = Math.fround(0);
const _tmp$735 = Math.fround(0);
let _bind_buf$44 = [];
let _bind_len$44 = 0;
const _tmp$736 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$44, 0, _bind_len$44));
let _bind_buf$45 = [];
let _bind_len$45 = 0;
const _tmp$737 = new _M0TP35azhzx4mk486common10EntityData(1, 30, 5, false, false, false, _tmp$721, _tmp$722, _tmp$723, _tmp$724, _tmp$725, _tmp$726, _tmp$727, _tmp$728, _tmp$729, _tmp$730, _tmp$731, _tmp$732, _tmp$733, _tmp$734, _tmp$735, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2148, _tmp$736, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$45, 0, _bind_len$45)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2150, 0, 1)), "Oil Tanker", "https://en.wikipedia.org/wiki/Oil_tanker", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$738 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$739 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$43 = 263;
const _tmp$740 = _p$43 > 32767 ? 32767 : _p$43;
const _tmp$741 = Math.fround(88);
const _tmp$742 = Math.fround(17.7031);
const _tmp$743 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(8);
const _tmp$744 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$745 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$746 = Math.fround(44.88151);
const _tmp$747 = Math.fround(1);
const _tmp$748 = Math.fround(2.9333334);
const _tmp$749 = Math.fround(0.18592592);
const _tmp$750 = Math.fround(2.5);
const _tmp$751 = Math.fround(0);
const _tmp$752 = Math.fround(0);
let _bind_buf$46 = [];
let _bind_len$46 = 0;
const _tmp$753 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$46, 0, _bind_len$46));
let _bind_buf$47 = [];
let _bind_len$47 = 0;
const _tmp$754 = new _M0TP35azhzx4mk486common10EntityData(1, 11, 6, false, false, false, _tmp$738, _tmp$739, _tmp$740, _tmp$741, _tmp$742, _tmp$743, _tmp$744, _tmp$745, _tmp$746, _tmp$747, _tmp$748, _tmp$749, _tmp$750, _tmp$751, _tmp$752, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2154, _tmp$753, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$47, 0, _bind_len$47)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2157, 0, 2)), "Terry Fox", "https://en.wikipedia.org/wiki/CCGS_Terry_Fox", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$755 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$756 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$44 = 740;
const _tmp$757 = _p$44 > 32767 ? 32767 : _p$44;
const _tmp$758 = Math.fround(60.4);
const _tmp$759 = Math.fround(14);
const _tmp$760 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(2);
const _tmp$761 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$762 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$763 = Math.fround(31.000647);
const _tmp$764 = Math.fround(15.483546);
const _tmp$765 = Math.fround(2.0133336);
const _tmp$766 = Math.fround(0.14503704);
const _tmp$767 = Math.fround(1);
const _tmp$768 = Math.fround(0);
const _tmp$769 = Math.fround(0.75);
const _bind$63 = [new _M0TP35azhzx4mk486common8Armament(115, undefined, false, true, false, Math.fround(0.25), Math.fround(0.25), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2162), new _M0TP35azhzx4mk486common8Armament(115, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.25), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2163), new _M0TP35azhzx4mk486common8Armament(115, undefined, false, true, false, Math.fround(0.25), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2164), new _M0TP35azhzx4mk486common8Armament(115, undefined, false, true, false, Math.fround(0.25), Math.fround(0.25), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2165), new _M0TP35azhzx4mk486common8Armament(115, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.25), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2166), new _M0TP35azhzx4mk486common8Armament(115, undefined, false, true, false, Math.fround(0.25), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2167), new _M0TP35azhzx4mk486common8Armament(106, undefined, false, false, false, Math.fround(-12.1665), Math.fround(-0.55), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(106, undefined, false, false, false, Math.fround(-12.1665), Math.fround(-0.55), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(106, undefined, false, false, false, Math.fround(-10.9934), Math.fround(-0.55), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(106, undefined, false, false, false, Math.fround(-10.9934), Math.fround(-0.55), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(106, undefined, false, false, false, Math.fround(-3.34456), Math.fround(0.55), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(106, undefined, false, false, false, Math.fround(-3.34456), Math.fround(0.55), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(106, undefined, false, false, false, Math.fround(-2.14797), Math.fround(0.55), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(106, undefined, false, false, false, Math.fround(-2.14797), Math.fround(0.55), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(107, undefined, false, false, false, Math.fround(-6.34973), Math.fround(-0.55), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(107, undefined, false, false, false, Math.fround(-6.34973), Math.fround(-0.55), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(107, undefined, false, false, false, Math.fround(-7.94323), Math.fround(0.55), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(107, undefined, false, false, false, Math.fround(-7.94323), Math.fround(0.55), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(94, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2168), new _M0TP35azhzx4mk486common8Armament(129, undefined, false, false, false, Math.fround(-9.06748), Math.fround(0.55), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(129, undefined, false, false, false, Math.fround(-9.06748), Math.fround(0.55), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(129, undefined, false, false, false, Math.fround(-9.5074), Math.fround(0.55), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(129, undefined, false, false, false, Math.fround(-9.5074), Math.fround(0.55), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(129, undefined, false, false, false, Math.fround(-4.81814), Math.fround(-0.55), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(129, undefined, false, false, false, Math.fround(-4.81814), Math.fround(-0.55), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(129, undefined, false, false, false, Math.fround(-5.27436), Math.fround(-0.55), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(129, undefined, false, false, false, Math.fround(-5.27436), Math.fround(-0.55), -16383, undefined)];
const _tmp$770 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$63, 0, 27));
const _bind$64 = [new _M0TP35azhzx4mk486common6Turret(undefined, Math.fround(-15.7351), Math.fround(5.56064), 0, 14745, 0, 0, 21844, 32767), new _M0TP35azhzx4mk486common6Turret(undefined, Math.fround(-15.7351), Math.fround(-5.56064), 0, 14745, 0, 0, 32767, 21844), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2169, Math.fround(15.1198), Math.fround(0), 0, 19660, 0, 0, 10012, 10012)];
const _tmp$771 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$64, 0, 3));
let _bind_buf$48 = [];
let _bind_len$48 = 0;
const _tmp$772 = new _M0TP35azhzx4mk486common10EntityData(1, 2, 8, false, false, false, _tmp$755, _tmp$756, _tmp$757, _tmp$758, _tmp$759, _tmp$760, _tmp$761, _tmp$762, _tmp$763, _tmp$764, _tmp$765, _tmp$766, _tmp$767, _tmp$768, _tmp$769, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2161, _tmp$770, _tmp$771, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$48, 0, _bind_len$48)), "Tuo Chiang", "https://en.wikipedia.org/wiki/Tuo_Chiang-class_corvette", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$773 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$774 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$45 = 530;
const _tmp$775 = _p$45 > 32767 ? 32767 : _p$45;
const _tmp$776 = Math.fround(180.3);
const _tmp$777 = Math.fround(20.77676);
const _tmp$778 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(6);
const _tmp$779 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$780 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$781 = Math.fround(90.746574);
const _tmp$782 = Math.fround(1);
const _tmp$783 = Math.fround(6.01);
const _tmp$784 = Math.fround(0.32266667);
const _tmp$785 = Math.fround(1);
const _tmp$786 = Math.fround(0.2);
const _tmp$787 = Math.fround(0);
const _bind$65 = [new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2174), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(3), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2175), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(-3), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2176), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2177), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(3), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2178), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(-3), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2179), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2180), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(3), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2181), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(-3), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2182), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2183), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(3), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2184), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(-3), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2185), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2186), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(0.52), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2187), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.52), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2188), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2189), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(0.52), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2190), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.52), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2191), new _M0TP35azhzx4mk486common8Armament(4, undefined, false, true, false, Math.fround(4.82098), Math.fround(0), 0, undefined)];
const _tmp$788 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$65, 0, 19));
const _bind$66 = [new _M0TP35azhzx4mk486common6Turret(undefined, Math.fround(-20.2181), Math.fround(8.41364), 0, 14745, 0, 0, 0, 32767), new _M0TP35azhzx4mk486common6Turret(undefined, Math.fround(-20.2181), Math.fround(-8.41364), 0, 14745, 0, 0, 32767, 0), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2192, Math.fround(59.4418), Math.fround(0), 0, 14745, 0, 0, 3640, 3640), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2193, Math.fround(48.659), Math.fround(0), 0, 14745, 0, 0, 5461, 5461), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2194, Math.fround(-47.9432), Math.fround(0), 32767, 14745, 0, 0, 5461, 5461), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2195, Math.fround(-59.1084), Math.fround(0), 32767, 14745, 0, 0, 3640, 3640)];
const _tmp$789 = new _M0TP35azhzx4mk486common10EntityData(1, 3, 6, false, false, false, _tmp$773, _tmp$774, _tmp$775, _tmp$776, _tmp$777, _tmp$778, _tmp$779, _tmp$780, _tmp$781, _tmp$782, _tmp$783, _tmp$784, _tmp$785, _tmp$786, _tmp$787, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2173, _tmp$788, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$66, 0, 6)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2198, 0, 2)), "Town", "https://en.wikipedia.org/wiki/Town-class_cruiser_(1936)", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$790 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$791 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$46 = 493;
const _tmp$792 = _p$46 > 32767 ? 32767 : _p$46;
const _tmp$793 = Math.fround(180);
const _tmp$794 = Math.fround(20);
const _tmp$795 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(9);
const _tmp$796 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(36);
const _tmp$797 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$798 = Math.fround(90.55385);
const _tmp$799 = Math.fround(5.300713);
const _tmp$800 = Math.fround(6.0000005);
const _tmp$801 = Math.fround(0.32222223);
const _tmp$802 = Math.fround(1);
const _tmp$803 = Math.fround(0);
const _tmp$804 = Math.fround(0.75);
const _bind$67 = [new _M0TP35azhzx4mk486common8Armament(95, undefined, false, false, false, Math.fround(-39.8359), Math.fround(8), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(95, undefined, false, false, false, Math.fround(-39.8359), Math.fround(-8), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(95, undefined, false, false, false, Math.fround(-40.4359), Math.fround(8), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(95, undefined, false, false, false, Math.fround(-40.4359), Math.fround(-8), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(95, undefined, false, false, false, Math.fround(-41.0359), Math.fround(8), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(95, undefined, false, false, false, Math.fround(-41.0359), Math.fround(-8), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(136, undefined, false, false, true, Math.fround(41.4), Math.fround(2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(136, undefined, false, false, true, Math.fround(41.4), Math.fround(-2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(136, undefined, false, false, true, Math.fround(41.4), Math.fround(2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(136, undefined, false, false, true, Math.fround(41.4), Math.fround(-2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(136, undefined, false, false, true, Math.fround(41.4), Math.fround(2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(136, undefined, false, false, true, Math.fround(41.4), Math.fround(-2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(136, undefined, false, false, true, Math.fround(41.4), Math.fround(2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(136, undefined, false, false, true, Math.fround(41.4), Math.fround(-2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(88, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2203), new _M0TP35azhzx4mk486common8Armament(105, undefined, false, false, true, Math.fround(46.5), Math.fround(2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(105, undefined, false, false, true, Math.fround(46.5), Math.fround(-2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(105, undefined, false, false, true, Math.fround(-33.8354), Math.fround(2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(105, undefined, false, false, true, Math.fround(-33.8354), Math.fround(-2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(105, undefined, false, false, true, Math.fround(-33.8354), Math.fround(2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(105, undefined, false, false, true, Math.fround(-33.8354), Math.fround(-2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(2, undefined, false, true, false, Math.fround(-79.8795), Math.fround(0), 0, undefined)];
const _tmp$805 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$67, 0, 22));
const _bind$68 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2204, Math.fround(58.9931), Math.fround(0), 0, 19660, 0, 0, 2730, 2730)];
const _tmp$806 = new _M0TP35azhzx4mk486common10EntityData(1, 6, 7, false, false, false, _tmp$790, _tmp$791, _tmp$792, _tmp$793, _tmp$794, _tmp$795, _tmp$796, _tmp$797, _tmp$798, _tmp$799, _tmp$800, _tmp$801, _tmp$802, _tmp$803, _tmp$804, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2202, _tmp$805, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$68, 0, 1)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2209, 0, 4)), "Type 055", "https://en.wikipedia.org/wiki/Type_055_destroyer", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$807 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$808 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$47 = 328;
const _tmp$809 = _p$47 > 32767 ? 32767 : _p$47;
const _tmp$810 = Math.fround(56);
const _tmp$811 = Math.fround(7.2734);
const _tmp$812 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(6);
const _tmp$813 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(7);
const _tmp$814 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(250);
const _tmp$815 = Math.fround(28.235184);
const _tmp$816 = Math.fround(17.000065);
const _tmp$817 = Math.fround(1.8666668);
const _tmp$818 = Math.fround(0);
const _tmp$819 = Math.fround(1);
const _tmp$820 = Math.fround(0);
const _tmp$821 = Math.fround(0.75);
const _bind$69 = [new _M0TP35azhzx4mk486common8Armament(101, undefined, false, false, false, Math.fround(24.25), Math.fround(-0.35), 0, undefined), new _M0TP35azhzx4mk486common8Armament(101, undefined, false, false, false, Math.fround(24.25), Math.fround(-0.35), 0, undefined), new _M0TP35azhzx4mk486common8Armament(101, undefined, false, false, false, Math.fround(24.15), Math.fround(0.65), 0, undefined), new _M0TP35azhzx4mk486common8Armament(101, undefined, false, false, false, Math.fround(24.15), Math.fround(0.65), 0, undefined), new _M0TP35azhzx4mk486common8Armament(101, undefined, false, false, false, Math.fround(23.6), Math.fround(1.65), 0, undefined), new _M0TP35azhzx4mk486common8Armament(101, undefined, false, false, false, Math.fround(23.6), Math.fround(1.65), 0, undefined), new _M0TP35azhzx4mk486common8Armament(108, undefined, true, false, true, Math.fround(27), Math.fround(-0.367675), 0, undefined), new _M0TP35azhzx4mk486common8Armament(108, undefined, true, false, true, Math.fround(27), Math.fround(-0.367675), 0, undefined), new _M0TP35azhzx4mk486common8Armament(108, undefined, true, false, true, Math.fround(27), Math.fround(-0.367675), 0, undefined), new _M0TP35azhzx4mk486common8Armament(108, undefined, true, false, true, Math.fround(27), Math.fround(-0.367675), 0, undefined), new _M0TP35azhzx4mk486common8Armament(128, undefined, true, false, false, Math.fround(17.4621), Math.fround(2.7), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(128, undefined, true, false, false, Math.fround(17.4621), Math.fround(-2.7), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(128, undefined, true, false, false, Math.fround(-7.68335), Math.fround(2.7), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(128, undefined, true, false, false, Math.fround(-7.68335), Math.fround(-2.7), -16383, undefined)];
const _tmp$822 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$69, 0, 14));
let _bind_buf$49 = [];
let _bind_len$49 = 0;
const _tmp$823 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$49, 0, _bind_len$49));
let _bind_buf$50 = [];
let _bind_len$50 = 0;
const _tmp$824 = new _M0TP35azhzx4mk486common10EntityData(1, 29, 7, false, false, false, _tmp$807, _tmp$808, _tmp$809, _tmp$810, _tmp$811, _tmp$812, _tmp$813, _tmp$814, _tmp$815, _tmp$816, _tmp$817, _tmp$818, _tmp$819, _tmp$820, _tmp$821, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2213, _tmp$822, _tmp$823, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$50, 0, _bind_len$50)), "Type 212A", "https://en.wikipedia.org/wiki/Type_212A_submarine", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$825 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$826 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$48 = 289;
const _tmp$827 = _p$48 > 32767 ? 32767 : _p$48;
const _tmp$828 = Math.fround(67.1);
const _tmp$829 = Math.fround(6.2);
const _tmp$830 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(4);
const _tmp$831 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$832 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(180);
const _tmp$833 = Math.fround(33.692913);
const _tmp$834 = Math.fround(1);
const _tmp$835 = Math.fround(2.2366667);
const _tmp$836 = Math.fround(0);
const _tmp$837 = Math.fround(1);
const _tmp$838 = Math.fround(0);
const _tmp$839 = Math.fround(0);
const _bind$70 = [new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(26), Math.fround(0.333), 364, undefined), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(26), Math.fround(-0.333), -364, undefined), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(25), Math.fround(0.666), 364, undefined), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(25), Math.fround(-0.666), -364, undefined), new _M0TP35azhzx4mk486common8Armament(113, undefined, false, false, false, Math.fround(-30), Math.fround(0), 32767, undefined), new _M0TP35azhzx4mk486common8Armament(93, undefined, true, false, false, Math.fround(0.5), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2218)];
const _tmp$840 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$70, 0, 6));
const _bind$71 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2219, Math.fround(-4.35), Math.fround(0), 32767, 14745, 0, 0, 3640, 3640)];
const _tmp$841 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$71, 0, 1));
let _bind_buf$51 = [];
let _bind_len$51 = 0;
const _tmp$842 = new _M0TP35azhzx4mk486common10EntityData(1, 29, 2, false, false, false, _tmp$825, _tmp$826, _tmp$827, _tmp$828, _tmp$829, _tmp$830, _tmp$831, _tmp$832, _tmp$833, _tmp$834, _tmp$835, _tmp$836, _tmp$837, _tmp$838, _tmp$839, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2217, _tmp$840, _tmp$841, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$51, 0, _bind_len$51)), "Type VII C", "https://en.wikipedia.org/wiki/Type_VII_submarine", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$843 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$844 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$49 = 576;
const _tmp$845 = _p$49 > 32767 ? 32767 : _p$49;
const _tmp$846 = Math.fround(72.7);
const _tmp$847 = Math.fround(10.4);
const _tmp$848 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(2);
const _tmp$849 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(17);
const _tmp$850 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$851 = Math.fround(36.720055);
const _tmp$852 = Math.fround(13.071876);
const _tmp$853 = Math.fround(2.4233334);
const _tmp$854 = Math.fround(0.16325925);
const _tmp$855 = Math.fround(1);
const _tmp$856 = Math.fround(0);
const _tmp$857 = Math.fround(0.75);
const _bind$72 = [new _M0TP35azhzx4mk486common8Armament(131, undefined, false, true, false, Math.fround(0.25), Math.fround(0.15), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2224), new _M0TP35azhzx4mk486common8Armament(131, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.15), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2225), new _M0TP35azhzx4mk486common8Armament(131, undefined, false, true, false, Math.fround(0.25), Math.fround(0.15), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2226), new _M0TP35azhzx4mk486common8Armament(131, undefined, false, true, false, Math.fround(0.25), Math.fround(-0.15), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2227), new _M0TP35azhzx4mk486common8Armament(123, undefined, false, true, false, Math.fround(-2.25), Math.fround(3.5), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(123, undefined, false, true, false, Math.fround(-2.25), Math.fround(-3.5), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(123, undefined, false, true, false, Math.fround(-3), Math.fround(3.5), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(123, undefined, false, true, false, Math.fround(-3), Math.fround(-3.5), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(123, undefined, false, true, false, Math.fround(-2.25), Math.fround(3.5), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(123, undefined, false, true, false, Math.fround(-2.25), Math.fround(-3.5), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(123, undefined, false, true, false, Math.fround(-3), Math.fround(3.5), 16383, undefined), new _M0TP35azhzx4mk486common8Armament(123, undefined, false, true, false, Math.fround(-3), Math.fround(-3.5), -16383, undefined), new _M0TP35azhzx4mk486common8Armament(93, undefined, true, false, false, Math.fround(2), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2228), new _M0TP35azhzx4mk486common8Armament(5, undefined, false, true, false, Math.fround(-23), Math.fround(0), 0, undefined)];
const _tmp$858 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$72, 0, 14));
const _bind$73 = [new _M0TP35azhzx4mk486common6Turret(undefined, Math.fround(-22), Math.fround(4.5), 0, 14745, 0, 0, 0, 32767), new _M0TP35azhzx4mk486common6Turret(undefined, Math.fround(-22), Math.fround(-4.5), 0, 14745, 0, 0, 32767, 0), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2229, Math.fround(20), Math.fround(0), 0, 19660, 0, 0, 5461, 5461)];
const _tmp$859 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$73, 0, 3));
let _bind_buf$52 = [];
let _bind_len$52 = 0;
const _tmp$860 = new _M0TP35azhzx4mk486common10EntityData(1, 2, 5, false, false, false, _tmp$843, _tmp$844, _tmp$845, _tmp$846, _tmp$847, _tmp$848, _tmp$849, _tmp$850, _tmp$851, _tmp$852, _tmp$853, _tmp$854, _tmp$855, _tmp$856, _tmp$857, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2223, _tmp$858, _tmp$859, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$52, 0, _bind_len$52)), "Visby", "https://en.wikipedia.org/wiki/Visby-class_corvette", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$861 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$862 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$50 = 444;
const _tmp$863 = _p$50 > 32767 ? 32767 : _p$50;
const _tmp$864 = Math.fround(263);
const _tmp$865 = Math.fround(40.0664);
const _tmp$866 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(11);
const _tmp$867 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(43);
const _tmp$868 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$869 = Math.fround(133.01721);
const _tmp$870 = Math.fround(1);
const _tmp$871 = Math.fround(8.766667);
const _tmp$872 = Math.fround(0.44518518);
const _tmp$873 = Math.fround(1);
const _tmp$874 = Math.fround(0.2);
const _tmp$875 = Math.fround(0);
const _bind$74 = [new _M0TP35azhzx4mk486common8Armament(92, undefined, true, false, false, Math.fround(5.7), Math.fround(3.1), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2234), new _M0TP35azhzx4mk486common8Armament(92, undefined, true, false, false, Math.fround(5.7), Math.fround(-3.1), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2235), new _M0TP35azhzx4mk486common8Armament(92, undefined, true, false, false, Math.fround(5.7), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2236), new _M0TP35azhzx4mk486common8Armament(92, undefined, true, false, false, Math.fround(5.7), Math.fround(3.1), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2237), new _M0TP35azhzx4mk486common8Armament(92, undefined, true, false, false, Math.fround(5.7), Math.fround(-3.1), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2238), new _M0TP35azhzx4mk486common8Armament(92, undefined, true, false, false, Math.fround(5.7), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2239), new _M0TP35azhzx4mk486common8Armament(92, undefined, true, false, false, Math.fround(5.7), Math.fround(3.1), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2240), new _M0TP35azhzx4mk486common8Armament(92, undefined, true, false, false, Math.fround(5.7), Math.fround(-3.1), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2241), new _M0TP35azhzx4mk486common8Armament(92, undefined, true, false, false, Math.fround(5.7), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2242), new _M0TP35azhzx4mk486common8Armament(1, undefined, false, true, false, Math.fround(-115.239), Math.fround(9.9026), 31674, undefined), new _M0TP35azhzx4mk486common8Armament(1, undefined, false, true, false, Math.fround(-115.239), Math.fround(-9.9026), -31674, undefined), new _M0TP35azhzx4mk486common8Armament(1, undefined, false, true, false, Math.fround(-100.891), Math.fround(11.1675), -31530, undefined), new _M0TP35azhzx4mk486common8Armament(1, undefined, false, true, false, Math.fround(-100.891), Math.fround(-11.1675), 31530, undefined)];
const _tmp$876 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$74, 0, 13));
const _bind$75 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2243, Math.fround(51.655), Math.fround(0), 0, 9830, 0, 0, 5461, 5461), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2244, Math.fround(29.2646), Math.fround(0), 0, 9830, 0, 0, 7281, 7281), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2245, Math.fround(-64.996), Math.fround(0), 32767, 9830, 0, 0, 7281, 7281)];
const _tmp$877 = new _M0TP35azhzx4mk486common10EntityData(1, 0, 9, false, false, false, _tmp$861, _tmp$862, _tmp$863, _tmp$864, _tmp$865, _tmp$866, _tmp$867, _tmp$868, _tmp$869, _tmp$870, _tmp$871, _tmp$872, _tmp$873, _tmp$874, _tmp$875, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2233, _tmp$876, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$75, 0, 3)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2247, 0, 1)), "Yamato", "https://en.wikipedia.org/wiki/Japanese_battleship_Yamato", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$878 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$879 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$51 = 576;
const _tmp$880 = _p$51 > 32767 ? 32767 : _p$51;
const _tmp$881 = Math.fround(130);
const _tmp$882 = Math.fround(19.804688);
const _tmp$883 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(10);
const _tmp$884 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$885 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(450);
const _tmp$886 = Math.fround(65.749954);
const _tmp$887 = Math.fround(1);
const _tmp$888 = Math.fround(4.3333335);
const _tmp$889 = Math.fround(0);
const _tmp$890 = Math.fround(1);
const _tmp$891 = Math.fround(0);
const _tmp$892 = Math.fround(0);
const _bind$76 = [new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(41), Math.fround(5.75), 364, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(41), Math.fround(-5.75), -364, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(41), Math.fround(5.75), 364, undefined), new _M0TP35azhzx4mk486common8Armament(127, undefined, false, false, false, Math.fround(41), Math.fround(-5.75), -364, undefined), new _M0TP35azhzx4mk486common8Armament(98, undefined, false, false, true, Math.fround(-4.5), Math.fround(2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(98, undefined, false, false, true, Math.fround(-4.5), Math.fround(-2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(98, undefined, false, false, true, Math.fround(-7), Math.fround(2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(98, undefined, false, false, true, Math.fround(-7), Math.fround(-2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(125, undefined, false, false, false, Math.fround(41), Math.fround(5.75), 364, undefined), new _M0TP35azhzx4mk486common8Armament(125, undefined, false, false, false, Math.fround(41), Math.fround(-5.75), -364, undefined), new _M0TP35azhzx4mk486common8Armament(125, undefined, false, false, false, Math.fround(41), Math.fround(5.75), 364, undefined), new _M0TP35azhzx4mk486common8Armament(125, undefined, false, false, false, Math.fround(41), Math.fround(-5.75), -364, undefined), new _M0TP35azhzx4mk486common8Armament(109, undefined, false, false, true, Math.fround(29.19), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(109, undefined, false, false, true, Math.fround(29.19), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(57, undefined, false, false, false, Math.fround(43), Math.fround(3), 0, undefined), new _M0TP35azhzx4mk486common8Armament(57, undefined, false, false, false, Math.fround(43), Math.fround(-3), 0, undefined), new _M0TP35azhzx4mk486common8Armament(57, undefined, false, false, false, Math.fround(-16.5), Math.fround(1.5), -32767, undefined), new _M0TP35azhzx4mk486common8Armament(57, undefined, false, false, false, Math.fround(-16.5), Math.fround(-1.5), 32767, undefined)];
const _tmp$893 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$76, 0, 18));
let _bind_buf$53 = [];
let _bind_len$53 = 0;
const _tmp$894 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$53, 0, _bind_len$53));
let _bind_buf$54 = [];
let _bind_len$54 = 0;
const _tmp$895 = new _M0TP35azhzx4mk486common10EntityData(1, 29, 8, false, false, false, _tmp$878, _tmp$879, _tmp$880, _tmp$881, _tmp$882, _tmp$883, _tmp$884, _tmp$885, _tmp$886, _tmp$887, _tmp$888, _tmp$889, _tmp$890, _tmp$891, _tmp$892, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2251, _tmp$893, _tmp$894, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$54, 0, _bind_len$54)), "Yasen", "https://en.wikipedia.org/wiki/Yasen-class_submarine", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$896 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$897 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$52 = 905;
const _tmp$898 = _p$52 > 32767 ? 32767 : _p$52;
const _tmp$899 = Math.fround(57);
const _tmp$900 = Math.fround(21.152344);
const _tmp$901 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(1);
const _tmp$902 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$903 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$904 = Math.fround(30.399101);
const _tmp$905 = Math.fround(1);
const _tmp$906 = Math.fround(1.9000001);
const _tmp$907 = Math.fround(0.14);
const _tmp$908 = Math.fround(1);
const _tmp$909 = Math.fround(0);
const _tmp$910 = Math.fround(0);
const _bind$77 = [new _M0TP35azhzx4mk486common8Armament(120, undefined, true, false, false, Math.fround(0), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2256), new _M0TP35azhzx4mk486common8Armament(120, undefined, true, false, false, Math.fround(0), Math.fround(0.3), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2257), new _M0TP35azhzx4mk486common8Armament(120, undefined, true, false, false, Math.fround(0), Math.fround(-0.3), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2258), new _M0TP35azhzx4mk486common8Armament(120, undefined, true, false, false, Math.fround(0), Math.fround(0.6), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2259), new _M0TP35azhzx4mk486common8Armament(120, undefined, true, false, false, Math.fround(0), Math.fround(-0.6), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2260), new _M0TP35azhzx4mk486common8Armament(120, undefined, true, false, false, Math.fround(0), Math.fround(0.9), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2261), new _M0TP35azhzx4mk486common8Armament(120, undefined, true, false, false, Math.fround(0), Math.fround(-0.9), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2262), new _M0TP35azhzx4mk486common8Armament(120, undefined, true, false, false, Math.fround(0), Math.fround(1.2), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2263), new _M0TP35azhzx4mk486common8Armament(120, undefined, true, false, false, Math.fround(0), Math.fround(-1.2), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2264), new _M0TP35azhzx4mk486common8Armament(89, undefined, false, true, false, Math.fround(0.5), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2265), new _M0TP35azhzx4mk486common8Armament(89, undefined, false, true, false, Math.fround(0.5), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2266)];
const _tmp$911 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$77, 0, 11));
const _bind$78 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2267, Math.fround(15.2), Math.fround(0), 0, 19660, 0, 0, 0, 0), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2268, Math.fround(10), Math.fround(6.25), 0, 19660, 0, 0, 0, 0), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2269, Math.fround(10), Math.fround(-6.25), 0, 19660, 0, 0, 0, 0)];
const _tmp$912 = new _M0TP35azhzx4mk486common10EntityData(1, 10, 2, false, false, false, _tmp$896, _tmp$897, _tmp$898, _tmp$899, _tmp$900, _tmp$901, _tmp$902, _tmp$903, _tmp$904, _tmp$905, _tmp$906, _tmp$907, _tmp$908, _tmp$909, _tmp$910, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2255, _tmp$911, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$78, 0, 3)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2273, 0, 3)), "Zubr", "https://en.wikipedia.org/wiki/Zubr-class_LCAC", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$913 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$914 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$53 = 493;
const _tmp$915 = _p$53 > 32767 ? 32767 : _p$53;
const _tmp$916 = Math.fround(190);
const _tmp$917 = Math.fround(24.6);
const _tmp$918 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(13);
const _tmp$919 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(28);
const _tmp$920 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$921 = Math.fround(95.79295);
const _tmp$922 = Math.fround(5.010807);
const _tmp$923 = Math.fround(6.3333335);
const _tmp$924 = Math.fround(0.33703703);
const _tmp$925 = Math.fround(1.5);
const _tmp$926 = Math.fround(0);
const _tmp$927 = Math.fround(0.75);
const _bind$79 = [new _M0TP35azhzx4mk486common8Armament(130, undefined, false, false, true, Math.fround(16), Math.fround(9), 0, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, false, false, true, Math.fround(16), Math.fround(-9), 0, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, false, false, true, Math.fround(16), Math.fround(9), 0, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, false, false, true, Math.fround(16), Math.fround(-9), 0, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, false, false, true, Math.fround(-51.5), Math.fround(9), 0, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, false, false, true, Math.fround(-51.5), Math.fround(-9), 0, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, false, false, true, Math.fround(-51.5), Math.fround(9), 0, undefined), new _M0TP35azhzx4mk486common8Armament(130, undefined, false, false, true, Math.fround(-51.5), Math.fround(-9), 0, undefined), new _M0TP35azhzx4mk486common8Armament(96, undefined, false, false, true, Math.fround(39.5), Math.fround(5.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(96, undefined, false, false, true, Math.fround(39.5), Math.fround(-5.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(96, undefined, false, false, true, Math.fround(39.5), Math.fround(5.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(96, undefined, false, false, true, Math.fround(39.5), Math.fround(-5.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(111, undefined, false, false, false, Math.fround(0), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2278), new _M0TP35azhzx4mk486common8Armament(111, undefined, false, false, false, Math.fround(0), Math.fround(0), 0, _M0FP35azhzx4mk486common19entity__data__tableN6constrS2279), new _M0TP35azhzx4mk486common8Armament(102, undefined, false, false, true, Math.fround(35), Math.fround(6), 0, undefined), new _M0TP35azhzx4mk486common8Armament(102, undefined, false, false, true, Math.fround(35), Math.fround(-6), 0, undefined), new _M0TP35azhzx4mk486common8Armament(102, undefined, false, false, true, Math.fround(35), Math.fround(6), 0, undefined), new _M0TP35azhzx4mk486common8Armament(102, undefined, false, false, true, Math.fround(35), Math.fround(-6), 0, undefined), new _M0TP35azhzx4mk486common8Armament(102, undefined, false, false, true, Math.fround(-56), Math.fround(9), 0, undefined), new _M0TP35azhzx4mk486common8Armament(102, undefined, false, false, true, Math.fround(-56), Math.fround(-9), 0, undefined), new _M0TP35azhzx4mk486common8Armament(102, undefined, false, false, true, Math.fround(-56), Math.fround(9), 0, undefined), new _M0TP35azhzx4mk486common8Armament(102, undefined, false, false, true, Math.fround(-56), Math.fround(-9), 0, undefined), new _M0TP35azhzx4mk486common8Armament(5, undefined, false, true, false, Math.fround(-65), Math.fround(0), 0, undefined)];
const _tmp$928 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$79, 0, 23));
const _bind$80 = [new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2280, Math.fround(49.5963), Math.fround(0), 0, 14745, 0, 0, 3640, 3640), new _M0TP35azhzx4mk486common6Turret(_M0FP35azhzx4mk486common19entity__data__tableN6constrS2281, Math.fround(25.2885), Math.fround(0), 0, 14745, 0, 0, 5461, 5461)];
const _tmp$929 = new _M0TP35azhzx4mk486common10EntityData(1, 6, 8, false, false, false, _tmp$913, _tmp$914, _tmp$915, _tmp$916, _tmp$917, _tmp$918, _tmp$919, _tmp$920, _tmp$921, _tmp$922, _tmp$923, _tmp$924, _tmp$925, _tmp$926, _tmp$927, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2277, _tmp$928, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind$80, 0, 2)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2284, 0, 2)), "Zumwalt", "https://en.wikipedia.org/wiki/Zumwalt-class_destroyer", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$930 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(60000);
const _tmp$931 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$54 = 640;
const _tmp$932 = _p$54 > 32767 ? 32767 : _p$54;
const _tmp$933 = Math.fround(2.72);
const _tmp$934 = Math.fround(1.785);
const _tmp$935 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$936 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$937 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$938 = Math.fround(1.626701);
const _tmp$939 = Math.fround(18.442232);
const _tmp$940 = Math.fround(0);
const _tmp$941 = Math.fround(0);
const _tmp$942 = Math.fround(0);
const _tmp$943 = Math.fround(0);
const _tmp$944 = Math.fround(0);
let _bind_buf$55 = [];
let _bind_len$55 = 0;
const _tmp$945 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$55, 0, _bind_len$55));
let _bind_buf$56 = [];
let _bind_len$56 = 0;
const _tmp$946 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$56, 0, _bind_len$56));
let _bind_buf$57 = [];
let _bind_len$57 = 0;
const _tmp$947 = new _M0TP35azhzx4mk486common10EntityData(2, 25, 1, false, false, false, _tmp$930, _tmp$931, _tmp$932, _tmp$933, _tmp$934, _tmp$935, _tmp$936, _tmp$937, _tmp$938, _tmp$939, _tmp$940, _tmp$941, _tmp$942, _tmp$943, _tmp$944, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2288, _tmp$945, _tmp$946, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$57, 0, _bind_len$57)), "Barrel", "", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$948 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(120000);
const _tmp$949 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$55 = 480;
const _tmp$950 = _p$55 > 32767 ? 32767 : _p$55;
const _tmp$951 = Math.fround(3);
const _tmp$952 = Math.fround(3);
const _tmp$953 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$954 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$955 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$956 = Math.fround(2.1213202);
const _tmp$957 = Math.fround(14.142135);
const _tmp$958 = Math.fround(0);
const _tmp$959 = Math.fround(0);
const _tmp$960 = Math.fround(0);
const _tmp$961 = Math.fround(0);
const _tmp$962 = Math.fround(0);
let _bind_buf$58 = [];
let _bind_len$58 = 0;
const _tmp$963 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$58, 0, _bind_len$58));
let _bind_buf$59 = [];
let _bind_len$59 = 0;
const _tmp$964 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$59, 0, _bind_len$59));
let _bind_buf$60 = [];
let _bind_len$60 = 0;
const _tmp$965 = new _M0TP35azhzx4mk486common10EntityData(2, 25, 5, false, false, false, _tmp$948, _tmp$949, _tmp$950, _tmp$951, _tmp$952, _tmp$953, _tmp$954, _tmp$955, _tmp$956, _tmp$957, _tmp$958, _tmp$959, _tmp$960, _tmp$961, _tmp$962, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2292, _tmp$963, _tmp$964, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$60, 0, _bind_len$60)), "Coin", "", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$966 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(60000);
const _tmp$967 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(2000);
const _p$56 = 640;
const _tmp$968 = _p$56 > 32767 ? 32767 : _p$56;
const _tmp$969 = Math.fround(2);
const _tmp$970 = Math.fround(2);
const _tmp$971 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$972 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$973 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$974 = Math.fround(1.4142135);
const _tmp$975 = Math.fround(21.213203);
const _tmp$976 = Math.fround(0);
const _tmp$977 = Math.fround(0);
const _tmp$978 = Math.fround(0);
const _tmp$979 = Math.fround(0);
const _tmp$980 = Math.fround(0);
let _bind_buf$61 = [];
let _bind_len$61 = 0;
const _tmp$981 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$61, 0, _bind_len$61));
let _bind_buf$62 = [];
let _bind_len$62 = 0;
const _tmp$982 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$62, 0, _bind_len$62));
let _bind_buf$63 = [];
let _bind_len$63 = 0;
const _tmp$983 = new _M0TP35azhzx4mk486common10EntityData(2, 25, 1, false, false, false, _tmp$966, _tmp$967, _tmp$968, _tmp$969, _tmp$970, _tmp$971, _tmp$972, _tmp$973, _tmp$974, _tmp$975, _tmp$976, _tmp$977, _tmp$978, _tmp$979, _tmp$980, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2296, _tmp$981, _tmp$982, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$63, 0, _bind_len$63)), "Crate", "", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$984 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(80000);
const _tmp$985 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(1000);
const _p$57 = 480;
const _tmp$986 = _p$57 > 32767 ? 32767 : _p$57;
const _tmp$987 = Math.fround(3);
const _tmp$988 = Math.fround(3);
const _tmp$989 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$990 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$991 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$992 = Math.fround(2.1213202);
const _tmp$993 = Math.fround(14.142135);
const _tmp$994 = Math.fround(0);
const _tmp$995 = Math.fround(0);
const _tmp$996 = Math.fround(0);
const _tmp$997 = Math.fround(0);
const _tmp$998 = Math.fround(0);
let _bind_buf$64 = [];
let _bind_len$64 = 0;
const _tmp$999 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$64, 0, _bind_len$64));
let _bind_buf$65 = [];
let _bind_len$65 = 0;
const _tmp$1000 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$65, 0, _bind_len$65));
let _bind_buf$66 = [];
let _bind_len$66 = 0;
const _tmp$1001 = new _M0TP35azhzx4mk486common10EntityData(2, 25, 2, false, false, false, _tmp$984, _tmp$985, _tmp$986, _tmp$987, _tmp$988, _tmp$989, _tmp$990, _tmp$991, _tmp$992, _tmp$993, _tmp$994, _tmp$995, _tmp$996, _tmp$997, _tmp$998, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2300, _tmp$999, _tmp$1000, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$66, 0, _bind_len$66)), "Scrap", "", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1002 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(15000);
const _tmp$1003 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(20000);
const _p$58 = 384;
const _tmp$1004 = _p$58 > 32767 ? 32767 : _p$58;
const _tmp$1005 = Math.fround(1.5);
const _tmp$1006 = Math.fround(0.28125);
const _tmp$1007 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1008 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1009 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1010 = Math.fround(0.7630697);
const _tmp$1011 = Math.fround(39.314884);
const _tmp$1012 = Math.fround(0);
const _tmp$1013 = Math.fround(0);
const _tmp$1014 = Math.fround(0);
const _tmp$1015 = Math.fround(0);
const _tmp$1016 = Math.fround(0);
let _bind_buf$67 = [];
let _bind_len$67 = 0;
const _tmp$1017 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$67, 0, _bind_len$67));
let _bind_buf$68 = [];
let _bind_len$68 = 0;
const _tmp$1018 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$68, 0, _bind_len$68));
let _bind_buf$69 = [];
let _bind_len$69 = 0;
const _tmp$1019 = new _M0TP35azhzx4mk486common10EntityData(3, 27, 4, false, false, false, _tmp$1002, _tmp$1003, _tmp$1004, _tmp$1005, _tmp$1006, _tmp$1007, _tmp$1008, _tmp$1009, _tmp$1010, _tmp$1011, _tmp$1012, _tmp$1013, _tmp$1014, _tmp$1015, _tmp$1016, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2304, _tmp$1017, _tmp$1018, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$69, 0, _bind_len$69)), "Brosok", "http://cmano-db.com/weapon/2176/", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1020 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(15000);
const _tmp$1021 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(20000);
const _p$59 = 320;
const _tmp$1022 = _p$59 > 32767 ? 32767 : _p$59;
const _tmp$1023 = Math.fround(2.075);
const _tmp$1024 = Math.fround(0.29);
const _tmp$1025 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1026 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1027 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1028 = Math.fround(1.0475835);
const _tmp$1029 = Math.fround(28.637333);
const _tmp$1030 = Math.fround(0);
const _tmp$1031 = Math.fround(0);
const _tmp$1032 = Math.fround(0);
const _tmp$1033 = Math.fround(0);
const _tmp$1034 = Math.fround(0);
let _bind_buf$70 = [];
let _bind_len$70 = 0;
const _tmp$1035 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$70, 0, _bind_len$70));
let _bind_buf$71 = [];
let _bind_len$71 = 0;
const _tmp$1036 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$71, 0, _bind_len$71));
let _bind_buf$72 = [];
let _bind_len$72 = 0;
const _tmp$1037 = new _M0TP35azhzx4mk486common10EntityData(3, 27, 2, false, false, false, _tmp$1020, _tmp$1021, _tmp$1022, _tmp$1023, _tmp$1024, _tmp$1025, _tmp$1026, _tmp$1027, _tmp$1028, _tmp$1029, _tmp$1030, _tmp$1031, _tmp$1032, _tmp$1033, _tmp$1034, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2308, _tmp$1035, _tmp$1036, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$72, 0, _bind_len$72)), "MOSS", "https://en.wikipedia.org/wiki/Mobile_submarine_simulator", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1038 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1039 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$60 = 0;
const _tmp$1040 = _p$60 > 32767 ? 32767 : _p$60;
const _tmp$1041 = Math.fround(8);
const _tmp$1042 = Math.fround(8);
const _tmp$1043 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1044 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1045 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1046 = Math.fround(5.656854);
const _tmp$1047 = Math.fround(5.303301);
const _tmp$1048 = Math.fround(0);
const _tmp$1049 = Math.fround(0);
const _tmp$1050 = Math.fround(0);
const _tmp$1051 = Math.fround(0);
const _tmp$1052 = Math.fround(0);
let _bind_buf$73 = [];
let _bind_len$73 = 0;
const _tmp$1053 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$73, 0, _bind_len$73));
let _bind_buf$74 = [];
let _bind_len$74 = 0;
const _tmp$1054 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$74, 0, _bind_len$74));
let _bind_buf$75 = [];
let _bind_len$75 = 0;
const _tmp$1055 = new _M0TP35azhzx4mk486common10EntityData(4, 32, 0, false, false, false, _tmp$1038, _tmp$1039, _tmp$1040, _tmp$1041, _tmp$1042, _tmp$1043, _tmp$1044, _tmp$1045, _tmp$1046, _tmp$1047, _tmp$1048, _tmp$1049, _tmp$1050, _tmp$1051, _tmp$1052, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2312, _tmp$1053, _tmp$1054, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$75, 0, _bind_len$75)), "Acacia", "", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1056 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(300000);
const _tmp$1057 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$61 = 0;
const _tmp$1058 = _p$61 > 32767 ? 32767 : _p$61;
const _tmp$1059 = Math.fround(90);
const _tmp$1060 = Math.fround(90);
const _tmp$1061 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1062 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1063 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1064 = Math.fround(63.63961);
const _tmp$1065 = Math.fround(1);
const _tmp$1066 = Math.fround(0);
const _tmp$1067 = Math.fround(0);
const _tmp$1068 = Math.fround(0);
const _tmp$1069 = Math.fround(0);
const _tmp$1070 = Math.fround(0);
let _bind_buf$76 = [];
let _bind_len$76 = 0;
const _tmp$1071 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$76, 0, _bind_len$76));
let _bind_buf$77 = [];
let _bind_len$77 = 0;
const _tmp$1072 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$77, 0, _bind_len$77));
let _bind_buf$78 = [];
let _bind_len$78 = 0;
const _tmp$1073 = new _M0TP35azhzx4mk486common10EntityData(4, 28, 0, false, false, false, _tmp$1056, _tmp$1057, _tmp$1058, _tmp$1059, _tmp$1060, _tmp$1061, _tmp$1062, _tmp$1063, _tmp$1064, _tmp$1065, _tmp$1066, _tmp$1067, _tmp$1068, _tmp$1069, _tmp$1070, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2316, _tmp$1071, _tmp$1072, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$78, 0, _bind_len$78)), "HQ", "", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1074 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(300000);
const _tmp$1075 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$62 = 0;
const _tmp$1076 = _p$62 > 32767 ? 32767 : _p$62;
const _tmp$1077 = Math.fround(90);
const _tmp$1078 = Math.fround(90);
const _tmp$1079 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1080 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1081 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1082 = Math.fround(63.63961);
const _tmp$1083 = Math.fround(1);
const _tmp$1084 = Math.fround(0);
const _tmp$1085 = Math.fround(0);
const _tmp$1086 = Math.fround(0);
const _tmp$1087 = Math.fround(0);
const _tmp$1088 = Math.fround(0);
let _bind_buf$79 = [];
let _bind_len$79 = 0;
const _tmp$1089 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$79, 0, _bind_len$79));
let _bind_buf$80 = [];
let _bind_len$80 = 0;
const _tmp$1090 = new _M0TP35azhzx4mk486common10EntityData(4, 28, 0, false, false, false, _tmp$1074, _tmp$1075, _tmp$1076, _tmp$1077, _tmp$1078, _tmp$1079, _tmp$1080, _tmp$1081, _tmp$1082, _tmp$1083, _tmp$1084, _tmp$1085, _tmp$1086, _tmp$1087, _tmp$1088, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2320, _tmp$1089, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$80, 0, _bind_len$80)), _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_M0FP35azhzx4mk486common19entity__data__tableN7_2abindS2323, 0, 2)), "Oil Platform", "", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1091 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1092 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$63 = 0;
const _tmp$1093 = _p$63 > 32767 ? 32767 : _p$63;
const _tmp$1094 = Math.fround(6.7);
const _tmp$1095 = Math.fround(4.1875);
const _tmp$1096 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1097 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1098 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1099 = Math.fround(3.9504795);
const _tmp$1100 = Math.fround(7.594014);
const _tmp$1101 = Math.fround(0);
const _tmp$1102 = Math.fround(0);
const _tmp$1103 = Math.fround(0);
const _tmp$1104 = Math.fround(0);
const _tmp$1105 = Math.fround(0);
const _bind$81 = [new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, undefined)];
const _tmp$1106 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$81, 0, 1));
let _bind_buf$81 = [];
let _bind_len$81 = 0;
const _tmp$1107 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$81, 0, _bind_len$81));
let _bind_buf$82 = [];
let _bind_len$82 = 0;
const _tmp$1108 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1091, _tmp$1092, _tmp$1093, _tmp$1094, _tmp$1095, _tmp$1096, _tmp$1097, _tmp$1098, _tmp$1099, _tmp$1100, _tmp$1101, _tmp$1102, _tmp$1103, _tmp$1104, _tmp$1105, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2327, _tmp$1106, _tmp$1107, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$82, 0, _bind_len$82)), "100mm Gun", "", Math.fround(0), Math.fround(1.034), Math.fround(0));
const _tmp$1109 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1110 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$64 = 0;
const _tmp$1111 = _p$64 > 32767 ? 32767 : _p$64;
const _tmp$1112 = Math.fround(2.975);
const _tmp$1113 = Math.fround(1.72);
const _tmp$1114 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1115 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1116 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1117 = Math.fround(1.718213);
const _tmp$1118 = Math.fround(17.460001);
const _tmp$1119 = Math.fround(0);
const _tmp$1120 = Math.fround(0);
const _tmp$1121 = Math.fround(0);
const _tmp$1122 = Math.fround(0);
const _tmp$1123 = Math.fround(0);
const _bind$82 = [new _M0TP35azhzx4mk486common8Armament(89, undefined, false, true, false, Math.fround(0.5), Math.fround(0), 0, undefined)];
const _tmp$1124 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$82, 0, 1));
let _bind_buf$83 = [];
let _bind_len$83 = 0;
const _tmp$1125 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$83, 0, _bind_len$83));
let _bind_buf$84 = [];
let _bind_len$84 = 0;
const _tmp$1126 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1109, _tmp$1110, _tmp$1111, _tmp$1112, _tmp$1113, _tmp$1114, _tmp$1115, _tmp$1116, _tmp$1117, _tmp$1118, _tmp$1119, _tmp$1120, _tmp$1121, _tmp$1122, _tmp$1123, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2331, _tmp$1124, _tmp$1125, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$84, 0, _bind_len$84)), "2M-3M", "http://www.navweaps.com/Weapons/WNRussian_25mm-79_2m-3.php", Math.fround(0), Math.fround(0.5), Math.fround(0));
const _tmp$1127 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1128 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$65 = 0;
const _tmp$1129 = _p$65 > 32767 ? 32767 : _p$65;
const _tmp$1130 = Math.fround(25.6);
const _tmp$1131 = Math.fround(11.1);
const _tmp$1132 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1133 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1134 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1135 = Math.fround(13.951434);
const _tmp$1136 = Math.fround(2.1503165);
const _tmp$1137 = Math.fround(0);
const _tmp$1138 = Math.fround(0);
const _tmp$1139 = Math.fround(0);
const _tmp$1140 = Math.fround(0);
const _tmp$1141 = Math.fround(0);
const _bind$83 = [new _M0TP35azhzx4mk486common8Armament(91, undefined, true, false, false, Math.fround(12), Math.fround(4.5), 0, undefined), new _M0TP35azhzx4mk486common8Armament(91, undefined, true, false, false, Math.fround(12), Math.fround(-4.5), 0, undefined)];
const _tmp$1142 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$83, 0, 2));
let _bind_buf$85 = [];
let _bind_len$85 = 0;
const _tmp$1143 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$85, 0, _bind_len$85));
let _bind_buf$86 = [];
let _bind_len$86 = 0;
const _tmp$1144 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1127, _tmp$1128, _tmp$1129, _tmp$1130, _tmp$1131, _tmp$1132, _tmp$1133, _tmp$1134, _tmp$1135, _tmp$1136, _tmp$1137, _tmp$1138, _tmp$1139, _tmp$1140, _tmp$1141, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2335, _tmp$1142, _tmp$1143, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$86, 0, _bind_len$86)), "38 cm SK C/34", "https://en.wikipedia.org/wiki/16-inch/50-caliber_Mark_7_gun", Math.fround(0), Math.fround(5), Math.fround(0));
const _tmp$1145 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1146 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$66 = 0;
const _tmp$1147 = _p$66 > 32767 ? 32767 : _p$66;
const _tmp$1148 = Math.fround(30.35);
const _tmp$1149 = Math.fround(16.4791);
const _tmp$1150 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1151 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1152 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1153 = Math.fround(17.267624);
const _tmp$1154 = Math.fround(1.7373552);
const _tmp$1155 = Math.fround(0);
const _tmp$1156 = Math.fround(0);
const _tmp$1157 = Math.fround(0);
const _tmp$1158 = Math.fround(0);
const _tmp$1159 = Math.fround(0);
const _bind$84 = [new _M0TP35azhzx4mk486common8Armament(92, undefined, true, false, false, Math.fround(5.7), Math.fround(3.1), 0, undefined), new _M0TP35azhzx4mk486common8Armament(92, undefined, true, false, false, Math.fround(5.7), Math.fround(-3.1), 0, undefined), new _M0TP35azhzx4mk486common8Armament(92, undefined, true, false, false, Math.fround(5.7), Math.fround(0), 0, undefined)];
const _tmp$1160 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$84, 0, 3));
let _bind_buf$87 = [];
let _bind_len$87 = 0;
const _tmp$1161 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$87, 0, _bind_len$87));
let _bind_buf$88 = [];
let _bind_len$88 = 0;
const _tmp$1162 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1145, _tmp$1146, _tmp$1147, _tmp$1148, _tmp$1149, _tmp$1150, _tmp$1151, _tmp$1152, _tmp$1153, _tmp$1154, _tmp$1155, _tmp$1156, _tmp$1157, _tmp$1158, _tmp$1159, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2339, _tmp$1160, _tmp$1161, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$88, 0, _bind_len$88)), "45 cm/45 Type 94", "https://en.wikipedia.org/wiki/46_cm/45_Type_94_naval_gun", Math.fround(0), Math.fround(4.25), Math.fround(0));
const _tmp$1163 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1164 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$67 = 0;
const _tmp$1165 = _p$67 > 32767 ? 32767 : _p$67;
const _tmp$1166 = Math.fround(2.675);
const _tmp$1167 = Math.fround(1.588);
const _tmp$1168 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1169 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1170 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1171 = Math.fround(1.5554235);
const _tmp$1172 = Math.fround(19.28735);
const _tmp$1173 = Math.fround(0);
const _tmp$1174 = Math.fround(0);
const _tmp$1175 = Math.fround(0);
const _tmp$1176 = Math.fround(0);
const _tmp$1177 = Math.fround(0);
const _bind$85 = [new _M0TP35azhzx4mk486common8Armament(93, undefined, true, false, false, Math.fround(0.5), Math.fround(0), 0, undefined)];
const _tmp$1178 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$85, 0, 1));
let _bind_buf$89 = [];
let _bind_len$89 = 0;
const _tmp$1179 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$89, 0, _bind_len$89));
let _bind_buf$90 = [];
let _bind_len$90 = 0;
const _tmp$1180 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1163, _tmp$1164, _tmp$1165, _tmp$1166, _tmp$1167, _tmp$1168, _tmp$1169, _tmp$1170, _tmp$1171, _tmp$1172, _tmp$1173, _tmp$1174, _tmp$1175, _tmp$1176, _tmp$1177, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2343, _tmp$1178, _tmp$1179, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$90, 0, _bind_len$90)), "6-Pounder", "https://en.wikipedia.org/wiki/Ordnance_QF_6-pounder", Math.fround(0), Math.fround(0.5), Math.fround(0.25));
const _tmp$1181 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1182 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$68 = 0;
const _tmp$1183 = _p$68 > 32767 ? 32767 : _p$68;
const _tmp$1184 = Math.fround(3.41);
const _tmp$1185 = Math.fround(1.812);
const _tmp$1186 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1187 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1188 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1189 = Math.fround(1.9307669);
const _tmp$1190 = Math.fround(15.537866);
const _tmp$1191 = Math.fround(0);
const _tmp$1192 = Math.fround(0);
const _tmp$1193 = Math.fround(0);
const _tmp$1194 = Math.fround(0);
const _tmp$1195 = Math.fround(0);
const _bind$86 = [new _M0TP35azhzx4mk486common8Armament(93, undefined, true, false, false, Math.fround(0.5), Math.fround(0), 0, undefined)];
const _tmp$1196 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$86, 0, 1));
let _bind_buf$91 = [];
let _bind_len$91 = 0;
const _tmp$1197 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$91, 0, _bind_len$91));
let _bind_buf$92 = [];
let _bind_len$92 = 0;
const _tmp$1198 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1181, _tmp$1182, _tmp$1183, _tmp$1184, _tmp$1185, _tmp$1186, _tmp$1187, _tmp$1188, _tmp$1189, _tmp$1190, _tmp$1191, _tmp$1192, _tmp$1193, _tmp$1194, _tmp$1195, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2347, _tmp$1196, _tmp$1197, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$92, 0, _bind_len$92)), "8.8 cm SK C/35", "https://en.wikipedia.org/wiki/8.8_cm_SK_C/35_naval_gun", Math.fround(0), Math.fround(0.4), Math.fround(-0.1));
const _tmp$1199 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1200 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$69 = 0;
const _tmp$1201 = _p$69 > 32767 ? 32767 : _p$69;
const _tmp$1202 = Math.fround(9.45);
const _tmp$1203 = Math.fround(3.691);
const _tmp$1204 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1205 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1206 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1207 = Math.fround(5.0726223);
const _tmp$1208 = Math.fround(5.9141);
const _tmp$1209 = Math.fround(0);
const _tmp$1210 = Math.fround(0);
const _tmp$1211 = Math.fround(0);
const _tmp$1212 = Math.fround(0);
const _tmp$1213 = Math.fround(0);
const _bind$87 = [new _M0TP35azhzx4mk486common8Armament(88, undefined, false, false, false, Math.fround(0), Math.fround(0), 0, undefined)];
const _tmp$1214 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$87, 0, 1));
let _bind_buf$93 = [];
let _bind_len$93 = 0;
const _tmp$1215 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$93, 0, _bind_len$93));
let _bind_buf$94 = [];
let _bind_len$94 = 0;
const _tmp$1216 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1199, _tmp$1200, _tmp$1201, _tmp$1202, _tmp$1203, _tmp$1204, _tmp$1205, _tmp$1206, _tmp$1207, _tmp$1208, _tmp$1209, _tmp$1210, _tmp$1211, _tmp$1212, _tmp$1213, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2351, _tmp$1214, _tmp$1215, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$94, 0, _bind_len$94)), "AK-130", "https://en.wikipedia.org/wiki/AK-100_(naval_gun)", Math.fround(0), Math.fround(2.17111), Math.fround(0));
const _tmp$1217 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1218 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$70 = 0;
const _tmp$1219 = _p$70 > 32767 ? 32767 : _p$70;
const _tmp$1220 = Math.fround(8.45);
const _tmp$1221 = Math.fround(3.235);
const _tmp$1222 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1223 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1224 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1225 = Math.fround(4.5240393);
const _tmp$1226 = Math.fround(6.631242);
const _tmp$1227 = Math.fround(0);
const _tmp$1228 = Math.fround(0);
const _tmp$1229 = Math.fround(0);
const _tmp$1230 = Math.fround(0);
const _tmp$1231 = Math.fround(0);
const _bind$88 = [new _M0TP35azhzx4mk486common8Armament(88, undefined, false, false, false, Math.fround(0), Math.fround(0), 0, undefined)];
const _tmp$1232 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$88, 0, 1));
let _bind_buf$95 = [];
let _bind_len$95 = 0;
const _tmp$1233 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$95, 0, _bind_len$95));
let _bind_buf$96 = [];
let _bind_len$96 = 0;
const _tmp$1234 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1217, _tmp$1218, _tmp$1219, _tmp$1220, _tmp$1221, _tmp$1222, _tmp$1223, _tmp$1224, _tmp$1225, _tmp$1226, _tmp$1227, _tmp$1228, _tmp$1229, _tmp$1230, _tmp$1231, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2355, _tmp$1232, _tmp$1233, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$96, 0, _bind_len$96)), "AK-130", "https://en.wikipedia.org/wiki/AK-130", Math.fround(0), Math.fround(1), Math.fround(0));
const _tmp$1235 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1236 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$71 = 0;
const _tmp$1237 = _p$71 > 32767 ? 32767 : _p$71;
const _tmp$1238 = Math.fround(6.65);
const _tmp$1239 = Math.fround(3.481);
const _tmp$1240 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1241 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1242 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1243 = Math.fround(3.752994);
const _tmp$1244 = Math.fround(7.9936175);
const _tmp$1245 = Math.fround(0);
const _tmp$1246 = Math.fround(0);
const _tmp$1247 = Math.fround(0);
const _tmp$1248 = Math.fround(0);
const _tmp$1249 = Math.fround(0);
const _bind$89 = [new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0.3149), 0, undefined), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(-0.3149), 0, undefined)];
const _tmp$1250 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$89, 0, 2));
let _bind_buf$97 = [];
let _bind_len$97 = 0;
const _tmp$1251 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$97, 0, _bind_len$97));
let _bind_buf$98 = [];
let _bind_len$98 = 0;
const _tmp$1252 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1235, _tmp$1236, _tmp$1237, _tmp$1238, _tmp$1239, _tmp$1240, _tmp$1241, _tmp$1242, _tmp$1243, _tmp$1244, _tmp$1245, _tmp$1246, _tmp$1247, _tmp$1248, _tmp$1249, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2359, _tmp$1250, _tmp$1251, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$98, 0, _bind_len$98)), "50-calibre Ansaldo", "https://en.wikipedia.org/wiki/List_of_120_mm_Italian_naval_guns", Math.fround(0), Math.fround(1.5985), Math.fround(0));
const _tmp$1253 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1254 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$72 = 0;
const _tmp$1255 = _p$72 > 32767 ? 32767 : _p$72;
const _tmp$1256 = Math.fround(11.9);
const _tmp$1257 = Math.fround(5.671);
const _tmp$1258 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1259 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1260 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1261 = Math.fround(6.591097);
const _tmp$1262 = Math.fround(4.5515943);
const _tmp$1263 = Math.fround(0);
const _tmp$1264 = Math.fround(0);
const _tmp$1265 = Math.fround(0);
const _tmp$1266 = Math.fround(0);
const _tmp$1267 = Math.fround(0);
const _bind$90 = [new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(-2), 0, undefined)];
const _tmp$1268 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$90, 0, 2));
let _bind_buf$99 = [];
let _bind_len$99 = 0;
const _tmp$1269 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$99, 0, _bind_len$99));
let _bind_buf$100 = [];
let _bind_len$100 = 0;
const _tmp$1270 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1253, _tmp$1254, _tmp$1255, _tmp$1256, _tmp$1257, _tmp$1258, _tmp$1259, _tmp$1260, _tmp$1261, _tmp$1262, _tmp$1263, _tmp$1264, _tmp$1265, _tmp$1266, _tmp$1267, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2363, _tmp$1268, _tmp$1269, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$100, 0, _bind_len$100)), "BL 6-inch Mk XXIII", "https://en.wikipedia.org/wiki/BL_6-inch_Mk_XXIII_naval_gun", Math.fround(0), Math.fround(2), Math.fround(0));
const _tmp$1271 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1272 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$73 = 0;
const _tmp$1273 = _p$73 > 32767 ? 32767 : _p$73;
const _tmp$1274 = Math.fround(12.3);
const _tmp$1275 = Math.fround(7.207);
const _tmp$1276 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1277 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1278 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1279 = Math.fround(7.127953);
const _tmp$1280 = Math.fround(4.2087817);
const _tmp$1281 = Math.fround(0);
const _tmp$1282 = Math.fround(0);
const _tmp$1283 = Math.fround(0);
const _tmp$1284 = Math.fround(0);
const _tmp$1285 = Math.fround(0);
const _bind$91 = [new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(3), 0, undefined), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, true, false, Math.fround(1), Math.fround(-3), 0, undefined)];
const _tmp$1286 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$91, 0, 3));
let _bind_buf$101 = [];
let _bind_len$101 = 0;
const _tmp$1287 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$101, 0, _bind_len$101));
let _bind_buf$102 = [];
let _bind_len$102 = 0;
const _tmp$1288 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1271, _tmp$1272, _tmp$1273, _tmp$1274, _tmp$1275, _tmp$1276, _tmp$1277, _tmp$1278, _tmp$1279, _tmp$1280, _tmp$1281, _tmp$1282, _tmp$1283, _tmp$1284, _tmp$1285, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2367, _tmp$1286, _tmp$1287, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$102, 0, _bind_len$102)), "BL 6-inch Mk XXIII", "https://en.wikipedia.org/wiki/BL_6-inch_Mk_XXIII_naval_gun", Math.fround(0), Math.fround(2), Math.fround(0));
const _tmp$1289 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1290 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$74 = 0;
const _tmp$1291 = _p$74 > 32767 ? 32767 : _p$74;
const _tmp$1292 = Math.fround(6.925);
const _tmp$1293 = Math.fround(4.2199);
const _tmp$1294 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1295 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1296 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1297 = Math.fround(4.054725);
const _tmp$1298 = Math.fround(7.398775);
const _tmp$1299 = Math.fround(0);
const _tmp$1300 = Math.fround(0);
const _tmp$1301 = Math.fround(0);
const _tmp$1302 = Math.fround(0);
const _tmp$1303 = Math.fround(0);
const _bind$92 = [new _M0TP35azhzx4mk486common8Armament(93, undefined, true, false, false, Math.fround(2), Math.fround(0), 0, undefined)];
const _tmp$1304 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$92, 0, 1));
let _bind_buf$103 = [];
let _bind_len$103 = 0;
const _tmp$1305 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$103, 0, _bind_len$103));
let _bind_buf$104 = [];
let _bind_len$104 = 0;
const _tmp$1306 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1289, _tmp$1290, _tmp$1291, _tmp$1292, _tmp$1293, _tmp$1294, _tmp$1295, _tmp$1296, _tmp$1297, _tmp$1298, _tmp$1299, _tmp$1300, _tmp$1301, _tmp$1302, _tmp$1303, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2371, _tmp$1304, _tmp$1305, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$104, 0, _bind_len$104)), "Bofors 57mm MK3", "https://en.wikipedia.org/wiki/Bofors_57_mm_L/70_naval_artillery_gun", Math.fround(0), Math.fround(1), Math.fround(0));
const _tmp$1307 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1308 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$75 = 0;
const _tmp$1309 = _p$75 > 32767 ? 32767 : _p$75;
const _tmp$1310 = Math.fround(3.575);
const _tmp$1311 = Math.fround(2.374);
const _tmp$1312 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1313 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1314 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1315 = Math.fround(2.1457226);
const _tmp$1316 = Math.fround(13.981303);
const _tmp$1317 = Math.fround(0);
const _tmp$1318 = Math.fround(0);
const _tmp$1319 = Math.fround(0);
const _tmp$1320 = Math.fround(0);
const _tmp$1321 = Math.fround(0);
const _bind$93 = [new _M0TP35azhzx4mk486common8Armament(134, undefined, false, false, false, Math.fround(0), Math.fround(0.947), 0, undefined), new _M0TP35azhzx4mk486common8Armament(134, undefined, false, false, false, Math.fround(0), Math.fround(-0.947), 0, undefined)];
const _tmp$1322 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$93, 0, 2));
let _bind_buf$105 = [];
let _bind_len$105 = 0;
const _tmp$1323 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$105, 0, _bind_len$105));
let _bind_buf$106 = [];
let _bind_len$106 = 0;
const _tmp$1324 = new _M0TP35azhzx4mk486common10EntityData(5, 16, 0, false, false, false, _tmp$1307, _tmp$1308, _tmp$1309, _tmp$1310, _tmp$1311, _tmp$1312, _tmp$1313, _tmp$1314, _tmp$1315, _tmp$1316, _tmp$1317, _tmp$1318, _tmp$1319, _tmp$1320, _tmp$1321, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2375, _tmp$1322, _tmp$1323, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$106, 0, _bind_len$106)), "Crotale", "https://en.wikipedia.org/wiki/Crotale_(missile)", Math.fround(0), Math.fround(0.08), Math.fround(0));
const _tmp$1325 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1326 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$76 = 0;
const _tmp$1327 = _p$76 > 32767 ? 32767 : _p$76;
const _tmp$1328 = Math.fround(12.2);
const _tmp$1329 = Math.fround(3.621875);
const _tmp$1330 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1331 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1332 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1333 = Math.fround(6.3631353);
const _tmp$1334 = Math.fround(4.7146564);
const _tmp$1335 = Math.fround(0);
const _tmp$1336 = Math.fround(0);
const _tmp$1337 = Math.fround(0);
const _tmp$1338 = Math.fround(0);
const _tmp$1339 = Math.fround(0);
const _bind$94 = [new _M0TP35azhzx4mk486common8Armament(88, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, undefined)];
const _tmp$1340 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$94, 0, 1));
let _bind_buf$107 = [];
let _bind_len$107 = 0;
const _tmp$1341 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$107, 0, _bind_len$107));
let _bind_buf$108 = [];
let _bind_len$108 = 0;
const _tmp$1342 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1325, _tmp$1326, _tmp$1327, _tmp$1328, _tmp$1329, _tmp$1330, _tmp$1331, _tmp$1332, _tmp$1333, _tmp$1334, _tmp$1335, _tmp$1336, _tmp$1337, _tmp$1338, _tmp$1339, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2379, _tmp$1340, _tmp$1341, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$108, 0, _bind_len$108)), "H/PJ-38", "https://en.wikipedia.org/wiki/H/PJ-38_130mm_naval_gun", Math.fround(0), Math.fround(3), Math.fround(0));
const _tmp$1343 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1344 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$77 = 0;
const _tmp$1345 = _p$77 > 32767 ? 32767 : _p$77;
const _tmp$1346 = Math.fround(7.34);
const _tmp$1347 = Math.fround(3.06);
const _tmp$1348 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1349 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1350 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1351 = Math.fround(3.976154);
const _tmp$1352 = Math.fround(7.5449786);
const _tmp$1353 = Math.fround(0);
const _tmp$1354 = Math.fround(0);
const _tmp$1355 = Math.fround(0);
const _tmp$1356 = Math.fround(0);
const _tmp$1357 = Math.fround(0);
const _bind$95 = [new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, undefined)];
const _tmp$1358 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$95, 0, 1));
let _bind_buf$109 = [];
let _bind_len$109 = 0;
const _tmp$1359 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$109, 0, _bind_len$109));
let _bind_buf$110 = [];
let _bind_len$110 = 0;
const _tmp$1360 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1343, _tmp$1344, _tmp$1345, _tmp$1346, _tmp$1347, _tmp$1348, _tmp$1349, _tmp$1350, _tmp$1351, _tmp$1352, _tmp$1353, _tmp$1354, _tmp$1355, _tmp$1356, _tmp$1357, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2383, _tmp$1358, _tmp$1359, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$110, 0, _bind_len$110)), "Mark 12", "https://en.wikipedia.org/wiki/5-inch/38-caliber_gun", Math.fround(0), Math.fround(1), Math.fround(0));
const _tmp$1361 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1362 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$78 = 0;
const _tmp$1363 = _p$78 > 32767 ? 32767 : _p$78;
const _tmp$1364 = Math.fround(7.6);
const _tmp$1365 = Math.fround(4.39375);
const _tmp$1366 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1367 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1368 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1369 = Math.fround(4.3893347);
const _tmp$1370 = Math.fround(6.8347483);
const _tmp$1371 = Math.fround(0);
const _tmp$1372 = Math.fround(0);
const _tmp$1373 = Math.fround(0);
const _tmp$1374 = Math.fround(0);
const _tmp$1375 = Math.fround(0);
const _bind$96 = [new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(0.727), 0, undefined), new _M0TP35azhzx4mk486common8Armament(87, undefined, false, false, false, Math.fround(2), Math.fround(-0.727), 0, undefined)];
const _tmp$1376 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$96, 0, 2));
let _bind_buf$111 = [];
let _bind_len$111 = 0;
const _tmp$1377 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$111, 0, _bind_len$111));
let _bind_buf$112 = [];
let _bind_len$112 = 0;
const _tmp$1378 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1361, _tmp$1362, _tmp$1363, _tmp$1364, _tmp$1365, _tmp$1366, _tmp$1367, _tmp$1368, _tmp$1369, _tmp$1370, _tmp$1371, _tmp$1372, _tmp$1373, _tmp$1374, _tmp$1375, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2387, _tmp$1376, _tmp$1377, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$112, 0, _bind_len$112)), "Mark 12", "https://en.wikipedia.org/wiki/5-inch/38-caliber_gun", Math.fround(0), Math.fround(1), Math.fround(0));
const _tmp$1379 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1380 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$79 = 0;
const _tmp$1381 = _p$79 > 32767 ? 32767 : _p$79;
const _tmp$1382 = Math.fround(3.02);
const _tmp$1383 = Math.fround(2.00547);
const _tmp$1384 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1385 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1386 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1387 = Math.fround(1.8126161);
const _tmp$1388 = Math.fround(16.550663);
const _tmp$1389 = Math.fround(0);
const _tmp$1390 = Math.fround(0);
const _tmp$1391 = Math.fround(0);
const _tmp$1392 = Math.fround(0);
const _tmp$1393 = Math.fround(0);
const _bind$97 = [new _M0TP35azhzx4mk486common8Armament(124, undefined, true, false, false, Math.fround(0), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(124, undefined, true, false, false, Math.fround(0), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(124, undefined, true, false, false, Math.fround(0), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(124, undefined, true, false, false, Math.fround(0), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(124, undefined, true, false, false, Math.fround(0), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(124, undefined, true, false, false, Math.fround(0), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(124, undefined, true, false, false, Math.fround(0), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(124, undefined, true, false, false, Math.fround(0), Math.fround(0), 0, undefined)];
const _tmp$1394 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$97, 0, 8));
let _bind_buf$113 = [];
let _bind_len$113 = 0;
const _tmp$1395 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$113, 0, _bind_len$113));
let _bind_buf$114 = [];
let _bind_len$114 = 0;
const _tmp$1396 = new _M0TP35azhzx4mk486common10EntityData(5, 24, 0, false, false, false, _tmp$1379, _tmp$1380, _tmp$1381, _tmp$1382, _tmp$1383, _tmp$1384, _tmp$1385, _tmp$1386, _tmp$1387, _tmp$1388, _tmp$1389, _tmp$1390, _tmp$1391, _tmp$1392, _tmp$1393, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2391, _tmp$1394, _tmp$1395, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$114, 0, _bind_len$114)), "Mark 49", "https://en.wikipedia.org/wiki/RIM-116_Rolling_Airframe_Missile", Math.fround(0), Math.fround(0.15), Math.fround(0));
const _tmp$1397 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1398 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$80 = 0;
const _tmp$1399 = _p$80 > 32767 ? 32767 : _p$80;
const _tmp$1400 = Math.fround(11.45);
const _tmp$1401 = Math.fround(6.35);
const _tmp$1402 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1403 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1404 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1405 = Math.fround(6.5464683);
const _tmp$1406 = Math.fround(4.5826235);
const _tmp$1407 = Math.fround(0);
const _tmp$1408 = Math.fround(0);
const _tmp$1409 = Math.fround(0);
const _tmp$1410 = Math.fround(0);
const _tmp$1411 = Math.fround(0);
const _bind$98 = [new _M0TP35azhzx4mk486common8Armament(111, undefined, false, false, false, Math.fround(0), Math.fround(0), 0, undefined)];
const _tmp$1412 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$98, 0, 1));
let _bind_buf$115 = [];
let _bind_len$115 = 0;
const _tmp$1413 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$115, 0, _bind_len$115));
let _bind_buf$116 = [];
let _bind_len$116 = 0;
const _tmp$1414 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1397, _tmp$1398, _tmp$1399, _tmp$1400, _tmp$1401, _tmp$1402, _tmp$1403, _tmp$1404, _tmp$1405, _tmp$1406, _tmp$1407, _tmp$1408, _tmp$1409, _tmp$1410, _tmp$1411, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2395, _tmp$1412, _tmp$1413, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$116, 0, _bind_len$116)), "Mark 51", "https://en.wikipedia.org/wiki/Advanced_Gun_System", Math.fround(0), Math.fround(2.0724), Math.fround(0));
const _tmp$1415 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1416 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$81 = 0;
const _tmp$1417 = _p$81 > 32767 ? 32767 : _p$81;
const _tmp$1418 = Math.fround(30.05);
const _tmp$1419 = Math.fround(15.26);
const _tmp$1420 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1421 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1422 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1423 = Math.fround(16.851336);
const _tmp$1424 = Math.fround(1.7802743);
const _tmp$1425 = Math.fround(0);
const _tmp$1426 = Math.fround(0);
const _tmp$1427 = Math.fround(0);
const _tmp$1428 = Math.fround(0);
const _tmp$1429 = Math.fround(0);
const _bind$99 = [new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(3.16), 0, undefined), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(-3.16), 0, undefined), new _M0TP35azhzx4mk486common8Armament(116, undefined, true, false, false, Math.fround(12), Math.fround(0), 0, undefined)];
const _tmp$1430 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$99, 0, 3));
let _bind_buf$117 = [];
let _bind_len$117 = 0;
const _tmp$1431 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$117, 0, _bind_len$117));
let _bind_buf$118 = [];
let _bind_len$118 = 0;
const _tmp$1432 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1415, _tmp$1416, _tmp$1417, _tmp$1418, _tmp$1419, _tmp$1420, _tmp$1421, _tmp$1422, _tmp$1423, _tmp$1424, _tmp$1425, _tmp$1426, _tmp$1427, _tmp$1428, _tmp$1429, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2399, _tmp$1430, _tmp$1431, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$118, 0, _bind_len$118)), "Mark 7", "https://en.wikipedia.org/wiki/16-inch/50-caliber_Mark_7_gun", Math.fround(0), Math.fround(6.5), Math.fround(0));
const _tmp$1433 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1434 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$82 = 0;
const _tmp$1435 = _p$82 > 32767 ? 32767 : _p$82;
const _tmp$1436 = Math.fround(18.15);
const _tmp$1437 = Math.fround(8.1533);
const _tmp$1438 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1439 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1440 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1441 = Math.fround(9.948603);
const _tmp$1442 = Math.fround(3.0154989);
const _tmp$1443 = Math.fround(0);
const _tmp$1444 = Math.fround(0);
const _tmp$1445 = Math.fround(0);
const _tmp$1446 = Math.fround(0);
const _tmp$1447 = Math.fround(0);
const _bind$100 = [new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(1.19819), 0, undefined), new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(-1.19819), 0, undefined)];
const _tmp$1448 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$100, 0, 2));
let _bind_buf$119 = [];
let _bind_len$119 = 0;
const _tmp$1449 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$119, 0, _bind_len$119));
let _bind_buf$120 = [];
let _bind_len$120 = 0;
const _tmp$1450 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1433, _tmp$1434, _tmp$1435, _tmp$1436, _tmp$1437, _tmp$1438, _tmp$1439, _tmp$1440, _tmp$1441, _tmp$1442, _tmp$1443, _tmp$1444, _tmp$1445, _tmp$1446, _tmp$1447, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2403, _tmp$1448, _tmp$1449, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$120, 0, _bind_len$120)), "Mark BVIII", "", Math.fround(0), Math.fround(4.0505), Math.fround(0));
const _tmp$1451 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1452 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$83 = 0;
const _tmp$1453 = _p$83 > 32767 ? 32767 : _p$83;
const _tmp$1454 = Math.fround(2.6);
const _tmp$1455 = Math.fround(2.6);
const _tmp$1456 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1457 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1458 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1459 = Math.fround(1.8384775);
const _tmp$1460 = Math.fround(16.31785);
const _tmp$1461 = Math.fround(0);
const _tmp$1462 = Math.fround(0);
const _tmp$1463 = Math.fround(0);
const _tmp$1464 = Math.fround(0);
const _tmp$1465 = Math.fround(0);
const _bind$101 = [new _M0TP35azhzx4mk486common8Armament(120, undefined, true, false, false, Math.fround(0), Math.fround(0), 0, undefined), new _M0TP35azhzx4mk486common8Armament(120, undefined, true, false, false, Math.fround(0), Math.fround(0.3), 0, undefined), new _M0TP35azhzx4mk486common8Armament(120, undefined, true, false, false, Math.fround(0), Math.fround(-0.3), 0, undefined), new _M0TP35azhzx4mk486common8Armament(120, undefined, true, false, false, Math.fround(0), Math.fround(0.6), 0, undefined), new _M0TP35azhzx4mk486common8Armament(120, undefined, true, false, false, Math.fround(0), Math.fround(-0.6), 0, undefined), new _M0TP35azhzx4mk486common8Armament(120, undefined, true, false, false, Math.fround(0), Math.fround(0.9), 0, undefined), new _M0TP35azhzx4mk486common8Armament(120, undefined, true, false, false, Math.fround(0), Math.fround(-0.9), 0, undefined), new _M0TP35azhzx4mk486common8Armament(120, undefined, true, false, false, Math.fround(0), Math.fround(1.2), 0, undefined), new _M0TP35azhzx4mk486common8Armament(120, undefined, true, false, false, Math.fround(0), Math.fround(-1.2), 0, undefined)];
const _tmp$1466 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$101, 0, 9));
let _bind_buf$121 = [];
let _bind_len$121 = 0;
const _tmp$1467 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$121, 0, _bind_len$121));
let _bind_buf$122 = [];
let _bind_len$122 = 0;
const _tmp$1468 = new _M0TP35azhzx4mk486common10EntityData(5, 22, 0, false, false, false, _tmp$1451, _tmp$1452, _tmp$1453, _tmp$1454, _tmp$1455, _tmp$1456, _tmp$1457, _tmp$1458, _tmp$1459, _tmp$1460, _tmp$1461, _tmp$1462, _tmp$1463, _tmp$1464, _tmp$1465, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2407, _tmp$1466, _tmp$1467, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$122, 0, _bind_len$122)), "Ogon", "http://roe.ru/eng/catalog/naval-systems/shipborne-weapons/ogon/", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1469 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1470 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$84 = 0;
const _tmp$1471 = _p$84 > 32767 ? 32767 : _p$84;
const _tmp$1472 = Math.fround(7.3);
const _tmp$1473 = Math.fround(3.0796876);
const _tmp$1474 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1475 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1476 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1477 = Math.fround(3.9615173);
const _tmp$1478 = Math.fround(7.5728555);
const _tmp$1479 = Math.fround(0);
const _tmp$1480 = Math.fround(0);
const _tmp$1481 = Math.fround(0);
const _tmp$1482 = Math.fround(0);
const _tmp$1483 = Math.fround(0);
const _bind$102 = [new _M0TP35azhzx4mk486common8Armament(94, undefined, false, false, false, Math.fround(2), Math.fround(0), 0, undefined)];
const _tmp$1484 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$102, 0, 1));
let _bind_buf$123 = [];
let _bind_len$123 = 0;
const _tmp$1485 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$123, 0, _bind_len$123));
let _bind_buf$124 = [];
let _bind_len$124 = 0;
const _tmp$1486 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1469, _tmp$1470, _tmp$1471, _tmp$1472, _tmp$1473, _tmp$1474, _tmp$1475, _tmp$1476, _tmp$1477, _tmp$1478, _tmp$1479, _tmp$1480, _tmp$1481, _tmp$1482, _tmp$1483, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2411, _tmp$1484, _tmp$1485, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$124, 0, _bind_len$124)), "OTO Melara 76 mm", "https://en.wikipedia.org/wiki/OTO_Melara_76_mm", Math.fround(0), Math.fround(1), Math.fround(0));
const _tmp$1487 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1488 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$85 = 0;
const _tmp$1489 = _p$85 > 32767 ? 32767 : _p$85;
const _tmp$1490 = Math.fround(1.874);
const _tmp$1491 = Math.fround(2.05);
const _tmp$1492 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1493 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1494 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1495 = Math.fround(1.3887383);
const _tmp$1496 = Math.fround(21.602343);
const _tmp$1497 = Math.fround(0);
const _tmp$1498 = Math.fround(0);
const _tmp$1499 = Math.fround(0);
const _tmp$1500 = Math.fround(0);
const _tmp$1501 = Math.fround(0);
const _bind$103 = [new _M0TP35azhzx4mk486common8Armament(109, undefined, false, false, false, Math.fround(0), Math.fround(0.75), 0, undefined), new _M0TP35azhzx4mk486common8Armament(109, undefined, false, false, false, Math.fround(0), Math.fround(-0.75), 0, undefined)];
const _tmp$1502 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$103, 0, 2));
let _bind_buf$125 = [];
let _bind_len$125 = 0;
const _tmp$1503 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$125, 0, _bind_len$125));
let _bind_buf$126 = [];
let _bind_len$126 = 0;
const _tmp$1504 = new _M0TP35azhzx4mk486common10EntityData(5, 16, 0, false, false, false, _tmp$1487, _tmp$1488, _tmp$1489, _tmp$1490, _tmp$1491, _tmp$1492, _tmp$1493, _tmp$1494, _tmp$1495, _tmp$1496, _tmp$1497, _tmp$1498, _tmp$1499, _tmp$1500, _tmp$1501, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2415, _tmp$1502, _tmp$1503, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$126, 0, _bind_len$126)), "Komar", "https://en.wikipedia.org/wiki/9K38_Igla#Variants", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1505 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1506 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$86 = 0;
const _tmp$1507 = _p$86 > 32767 ? 32767 : _p$86;
const _tmp$1508 = Math.fround(5.8);
const _tmp$1509 = Math.fround(3.1265626);
const _tmp$1510 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1511 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1512 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1513 = Math.fround(3.294518);
const _tmp$1514 = Math.fround(9.106035);
const _tmp$1515 = Math.fround(0);
const _tmp$1516 = Math.fround(0);
const _tmp$1517 = Math.fround(0);
const _tmp$1518 = Math.fround(0);
const _tmp$1519 = Math.fround(0);
const _bind$104 = [new _M0TP35azhzx4mk486common8Armament(133, undefined, false, true, false, Math.fround(0.14), Math.fround(1.30837), 0, undefined), new _M0TP35azhzx4mk486common8Armament(133, undefined, false, true, false, Math.fround(0.14), Math.fround(-1.30837), 0, undefined)];
const _tmp$1520 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$104, 0, 2));
let _bind_buf$127 = [];
let _bind_len$127 = 0;
const _tmp$1521 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$127, 0, _bind_len$127));
let _bind_buf$128 = [];
let _bind_len$128 = 0;
const _tmp$1522 = new _M0TP35azhzx4mk486common10EntityData(5, 24, 0, false, false, false, _tmp$1505, _tmp$1506, _tmp$1507, _tmp$1508, _tmp$1509, _tmp$1510, _tmp$1511, _tmp$1512, _tmp$1513, _tmp$1514, _tmp$1515, _tmp$1516, _tmp$1517, _tmp$1518, _tmp$1519, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2419, _tmp$1520, _tmp$1521, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$128, 0, _bind_len$128)), "Shtorm", "https://en.wikipedia.org/wiki/M-11_Shtorm", Math.fround(0), Math.fround(0.448823), Math.fround(0));
const _tmp$1523 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1524 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _p$87 = 0;
const _tmp$1525 = _p$87 > 32767 ? 32767 : _p$87;
const _tmp$1526 = Math.fround(16.65);
const _tmp$1527 = Math.fround(8.4551);
const _tmp$1528 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1529 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1530 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1531 = Math.fround(9.3369055);
const _tmp$1532 = Math.fround(3.2130556);
const _tmp$1533 = Math.fround(0);
const _tmp$1534 = Math.fround(0);
const _tmp$1535 = Math.fround(0);
const _tmp$1536 = Math.fround(0);
const _tmp$1537 = Math.fround(0);
const _bind$105 = [new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(0.727), 0, undefined), new _M0TP35azhzx4mk486common8Armament(90, undefined, false, false, false, Math.fround(3), Math.fround(-0.727), 0, undefined)];
const _tmp$1538 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$105, 0, 2));
let _bind_buf$129 = [];
let _bind_len$129 = 0;
const _tmp$1539 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$129, 0, _bind_len$129));
let _bind_buf$130 = [];
let _bind_len$130 = 0;
const _tmp$1540 = new _M0TP35azhzx4mk486common10EntityData(5, 12, 0, false, false, false, _tmp$1523, _tmp$1524, _tmp$1525, _tmp$1526, _tmp$1527, _tmp$1528, _tmp$1529, _tmp$1530, _tmp$1531, _tmp$1532, _tmp$1533, _tmp$1534, _tmp$1535, _tmp$1536, _tmp$1537, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2423, _tmp$1538, _tmp$1539, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$130, 0, _bind_len$130)), "Vickers MkH 12. in", "", Math.fround(0), Math.fround(2.3553), Math.fround(0));
const _tmp$1541 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(691);
const _tmp$1542 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(9720);
const _p$88 = 18960;
const _tmp$1543 = _p$88 > 32767 ? 32767 : _p$88;
const _tmp$1544 = Math.fround(0.68);
const _tmp$1545 = Math.fround(0.127);
const _tmp$1546 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1547 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1548 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1549 = Math.fround(0.34587896);
const _tmp$1550 = Math.fround(86.73554);
const _tmp$1551 = Math.fround(0.43686587);
const _tmp$1552 = Math.fround(0);
const _tmp$1553 = Math.fround(0);
const _tmp$1554 = Math.fround(0);
const _tmp$1555 = Math.fround(0);
let _bind_buf$131 = [];
let _bind_len$131 = 0;
const _tmp$1556 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$131, 0, _bind_len$131));
let _bind_buf$132 = [];
let _bind_len$132 = 0;
const _tmp$1557 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$132, 0, _bind_len$132));
let _bind_buf$133 = [];
let _bind_len$133 = 0;
const _tmp$1558 = new _M0TP35azhzx4mk486common10EntityData(6, 26, 0, false, false, false, _tmp$1541, _tmp$1542, _tmp$1543, _tmp$1544, _tmp$1545, _tmp$1546, _tmp$1547, _tmp$1548, _tmp$1549, _tmp$1550, _tmp$1551, _tmp$1552, _tmp$1553, _tmp$1554, _tmp$1555, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2427, _tmp$1556, _tmp$1557, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$133, 0, _bind_len$133)), "127 x 680 mmR", "", Math.fround(0), Math.fround(1), Math.fround(0));
const _tmp$1559 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(664);
const _tmp$1560 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(9880);
const _p$89 = 20400;
const _tmp$1561 = _p$89 > 32767 ? 32767 : _p$89;
const _tmp$1562 = Math.fround(0.72);
const _tmp$1563 = Math.fround(0.13);
const _tmp$1564 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1565 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1566 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1567 = Math.fround(0.365821);
const _tmp$1568 = Math.fround(82.00732);
const _tmp$1569 = Math.fround(0.44569358);
const _tmp$1570 = Math.fround(0);
const _tmp$1571 = Math.fround(0);
const _tmp$1572 = Math.fround(0);
const _tmp$1573 = Math.fround(0);
let _bind_buf$134 = [];
let _bind_len$134 = 0;
const _tmp$1574 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$134, 0, _bind_len$134));
let _bind_buf$135 = [];
let _bind_len$135 = 0;
const _tmp$1575 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$135, 0, _bind_len$135));
let _bind_buf$136 = [];
let _bind_len$136 = 0;
const _tmp$1576 = new _M0TP35azhzx4mk486common10EntityData(6, 26, 0, false, false, false, _tmp$1559, _tmp$1560, _tmp$1561, _tmp$1562, _tmp$1563, _tmp$1564, _tmp$1565, _tmp$1566, _tmp$1567, _tmp$1568, _tmp$1569, _tmp$1570, _tmp$1571, _tmp$1572, _tmp$1573, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2431, _tmp$1574, _tmp$1575, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$136, 0, _bind_len$136)), "130 x 720 mmR", "", Math.fround(0), Math.fround(1), Math.fround(0));
const _tmp$1577 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(370);
const _tmp$1578 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(8000);
const _p$90 = 21600;
const _tmp$1579 = _p$90 > 32767 ? 32767 : _p$90;
const _tmp$1580 = Math.fround(0.1295);
const _tmp$1581 = Math.fround(0.0254);
const _tmp$1582 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1583 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1584 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1585 = Math.fround(0.065983735);
const _tmp$1586 = Math.fround(454.65747);
const _tmp$1587 = Math.fround(0.24449188);
const _tmp$1588 = Math.fround(0);
const _tmp$1589 = Math.fround(0);
const _tmp$1590 = Math.fround(0);
const _tmp$1591 = Math.fround(0);
let _bind_buf$137 = [];
let _bind_len$137 = 0;
const _tmp$1592 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$137, 0, _bind_len$137));
let _bind_buf$138 = [];
let _bind_len$138 = 0;
const _tmp$1593 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$138, 0, _bind_len$138));
let _bind_buf$139 = [];
let _bind_len$139 = 0;
const _tmp$1594 = new _M0TP35azhzx4mk486common10EntityData(6, 26, 0, false, false, false, _tmp$1577, _tmp$1578, _tmp$1579, _tmp$1580, _tmp$1581, _tmp$1582, _tmp$1583, _tmp$1584, _tmp$1585, _tmp$1586, _tmp$1587, _tmp$1588, _tmp$1589, _tmp$1590, _tmp$1591, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2435, _tmp$1592, _tmp$1593, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$139, 0, _bind_len$139)), "25 x 129 mmR", "", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1595 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(948);
const _tmp$1596 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(12600);
const _p$91 = 21936;
const _tmp$1597 = _p$91 > 32767 ? 32767 : _p$91;
const _tmp$1598 = Math.fround(1.4);
const _tmp$1599 = Math.fround(0.3);
const _tmp$1600 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1601 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1602 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1603 = Math.fround(0.71589106);
const _tmp$1604 = Math.fround(41.905815);
const _tmp$1605 = Math.fround(0.56249);
const _tmp$1606 = Math.fround(0);
const _tmp$1607 = Math.fround(0);
const _tmp$1608 = Math.fround(0);
const _tmp$1609 = Math.fround(0);
let _bind_buf$140 = [];
let _bind_len$140 = 0;
const _tmp$1610 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$140, 0, _bind_len$140));
let _bind_buf$141 = [];
let _bind_len$141 = 0;
const _tmp$1611 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$141, 0, _bind_len$141));
let _bind_buf$142 = [];
let _bind_len$142 = 0;
const _tmp$1612 = new _M0TP35azhzx4mk486common10EntityData(6, 26, 0, false, false, false, _tmp$1595, _tmp$1596, _tmp$1597, _tmp$1598, _tmp$1599, _tmp$1600, _tmp$1601, _tmp$1602, _tmp$1603, _tmp$1604, _tmp$1605, _tmp$1606, _tmp$1607, _tmp$1608, _tmp$1609, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2439, _tmp$1610, _tmp$1611, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$142, 0, _bind_len$142)), "300 x 1400 mmR", "", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1613 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(1219);
const _tmp$1614 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(13800);
const _p$92 = 19680;
const _tmp$1615 = _p$92 > 32767 ? 32767 : _p$92;
const _tmp$1616 = Math.fround(1.7);
const _tmp$1617 = Math.fround(0.38);
const _tmp$1618 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1619 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1620 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1621 = Math.fround(0.87097645);
const _tmp$1622 = Math.fround(34.4441);
const _tmp$1623 = Math.fround(0.6878201);
const _tmp$1624 = Math.fround(0);
const _tmp$1625 = Math.fround(0);
const _tmp$1626 = Math.fround(0);
const _tmp$1627 = Math.fround(0);
let _bind_buf$143 = [];
let _bind_len$143 = 0;
const _tmp$1628 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$143, 0, _bind_len$143));
let _bind_buf$144 = [];
let _bind_len$144 = 0;
const _tmp$1629 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$144, 0, _bind_len$144));
let _bind_buf$145 = [];
let _bind_len$145 = 0;
const _tmp$1630 = new _M0TP35azhzx4mk486common10EntityData(6, 26, 0, false, false, false, _tmp$1613, _tmp$1614, _tmp$1615, _tmp$1616, _tmp$1617, _tmp$1618, _tmp$1619, _tmp$1620, _tmp$1621, _tmp$1622, _tmp$1623, _tmp$1624, _tmp$1625, _tmp$1626, _tmp$1627, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2443, _tmp$1628, _tmp$1629, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$145, 0, _bind_len$145)), "380 x 1700 mmR", "", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1631 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(1441);
const _tmp$1632 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(14920);
const _p$93 = 18720;
const _tmp$1633 = _p$93 > 32767 ? 32767 : _p$93;
const _tmp$1634 = Math.fround(1.98);
const _tmp$1635 = Math.fround(0.458);
const _tmp$1636 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1637 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1638 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1639 = Math.fround(1.0161402);
const _tmp$1640 = Math.fround(29.523483);
const _tmp$1641 = Math.fround(1.0867349);
const _tmp$1642 = Math.fround(0);
const _tmp$1643 = Math.fround(0);
const _tmp$1644 = Math.fround(0);
const _tmp$1645 = Math.fround(0);
let _bind_buf$146 = [];
let _bind_len$146 = 0;
const _tmp$1646 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$146, 0, _bind_len$146));
let _bind_buf$147 = [];
let _bind_len$147 = 0;
const _tmp$1647 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$147, 0, _bind_len$147));
let _bind_buf$148 = [];
let _bind_len$148 = 0;
const _tmp$1648 = new _M0TP35azhzx4mk486common10EntityData(6, 26, 0, false, false, false, _tmp$1631, _tmp$1632, _tmp$1633, _tmp$1634, _tmp$1635, _tmp$1636, _tmp$1637, _tmp$1638, _tmp$1639, _tmp$1640, _tmp$1641, _tmp$1642, _tmp$1643, _tmp$1644, _tmp$1645, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2447, _tmp$1646, _tmp$1647, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$148, 0, _bind_len$148)), "458 x 1980 mmR", "", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1649 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(516);
const _tmp$1650 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(8764);
const _p$94 = 20472;
const _tmp$1651 = _p$94 > 32767 ? 32767 : _p$94;
const _tmp$1652 = Math.fround(0.441);
const _tmp$1653 = Math.fround(0.057);
const _tmp$1654 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1655 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1656 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1657 = Math.fround(0.22233422);
const _tmp$1658 = Math.fround(134.93199);
const _tmp$1659 = Math.fround(0.37542528);
const _tmp$1660 = Math.fround(0);
const _tmp$1661 = Math.fround(0);
const _tmp$1662 = Math.fround(0);
const _tmp$1663 = Math.fround(0);
let _bind_buf$149 = [];
let _bind_len$149 = 0;
const _tmp$1664 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$149, 0, _bind_len$149));
let _bind_buf$150 = [];
let _bind_len$150 = 0;
const _tmp$1665 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$150, 0, _bind_len$150));
let _bind_buf$151 = [];
let _bind_len$151 = 0;
const _tmp$1666 = new _M0TP35azhzx4mk486common10EntityData(6, 26, 0, false, false, false, _tmp$1649, _tmp$1650, _tmp$1651, _tmp$1652, _tmp$1653, _tmp$1654, _tmp$1655, _tmp$1656, _tmp$1657, _tmp$1658, _tmp$1659, _tmp$1660, _tmp$1661, _tmp$1662, _tmp$1663, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2451, _tmp$1664, _tmp$1665, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$151, 0, _bind_len$151)), "57 x 441 mmR", "", Math.fround(0), Math.fround(0.5), Math.fround(0));
const _tmp$1667 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(576);
const _tmp$1668 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(9544);
const _p$95 = 21960;
const _tmp$1669 = _p$95 > 32767 ? 32767 : _p$95;
const _tmp$1670 = Math.fround(0.636);
const _tmp$1671 = Math.fround(0.076);
const _tmp$1672 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1673 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1674 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1675 = Math.fround(0.32026237);
const _tmp$1676 = Math.fround(93.673195);
const _tmp$1677 = Math.fround(0.42675635);
const _tmp$1678 = Math.fround(0);
const _tmp$1679 = Math.fround(0);
const _tmp$1680 = Math.fround(0);
const _tmp$1681 = Math.fround(0);
let _bind_buf$152 = [];
let _bind_len$152 = 0;
const _tmp$1682 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$152, 0, _bind_len$152));
let _bind_buf$153 = [];
let _bind_len$153 = 0;
const _tmp$1683 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$153, 0, _bind_len$153));
let _bind_buf$154 = [];
let _bind_len$154 = 0;
const _tmp$1684 = new _M0TP35azhzx4mk486common10EntityData(6, 26, 0, false, false, false, _tmp$1667, _tmp$1668, _tmp$1669, _tmp$1670, _tmp$1671, _tmp$1672, _tmp$1673, _tmp$1674, _tmp$1675, _tmp$1676, _tmp$1677, _tmp$1678, _tmp$1679, _tmp$1680, _tmp$1681, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2455, _tmp$1682, _tmp$1683, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$154, 0, _bind_len$154)), "76 x 636 mmR", "", Math.fround(0), Math.fround(1), Math.fround(0));
const _tmp$1685 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(65217);
const _tmp$1686 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(12000);
const _p$96 = 736;
const _tmp$1687 = _p$96 > 32767 ? 32767 : _p$96;
const _tmp$1688 = Math.fround(3.275);
const _tmp$1689 = Math.fround(0.4605);
const _tmp$1690 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1691 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1692 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1693 = Math.fround(1.6536087);
const _tmp$1694 = Math.fround(18.14214);
const _tmp$1695 = Math.fround(0.6194578);
const _tmp$1696 = Math.fround(0);
const _tmp$1697 = Math.fround(0);
const _tmp$1698 = Math.fround(0);
const _tmp$1699 = Math.fround(0);
let _bind_buf$155 = [];
let _bind_len$155 = 0;
const _tmp$1700 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$155, 0, _bind_len$155));
let _bind_buf$156 = [];
let _bind_len$156 = 0;
const _tmp$1701 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$156, 0, _bind_len$156));
let _bind_buf$157 = [];
let _bind_len$157 = 0;
const _tmp$1702 = new _M0TP35azhzx4mk486common10EntityData(6, 31, 4, false, false, false, _tmp$1685, _tmp$1686, _tmp$1687, _tmp$1688, _tmp$1689, _tmp$1690, _tmp$1691, _tmp$1692, _tmp$1693, _tmp$1694, _tmp$1695, _tmp$1696, _tmp$1697, _tmp$1698, _tmp$1699, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2459, _tmp$1700, _tmp$1701, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$157, 0, _bind_len$157)), "82R", "", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1703 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(5211);
const _tmp$1704 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(20000);
const _p$97 = 6400;
const _tmp$1705 = _p$97 > 32767 ? 32767 : _p$97;
const _tmp$1706 = Math.fround(4.5);
const _tmp$1707 = Math.fround(0.80859);
const _tmp$1708 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1709 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1710 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1711 = Math.fround(2.2860346);
const _tmp$1712 = Math.fround(13.12316);
const _tmp$1713 = Math.fround(0);
const _tmp$1714 = Math.fround(0);
const _tmp$1715 = Math.fround(0);
const _tmp$1716 = Math.fround(0);
const _tmp$1717 = Math.fround(0);
const _bind$106 = [new _M0TP35azhzx4mk486common8Armament(115, undefined, false, false, false, Math.fround(0), Math.fround(0), 0, undefined)];
const _tmp$1718 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$106, 0, 1));
let _bind_buf$158 = [];
let _bind_len$158 = 0;
const _tmp$1719 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$158, 0, _bind_len$158));
let _bind_buf$159 = [];
let _bind_len$159 = 0;
const _tmp$1720 = new _M0TP35azhzx4mk486common10EntityData(6, 23, 5, false, false, false, _tmp$1703, _tmp$1704, _tmp$1705, _tmp$1706, _tmp$1707, _tmp$1708, _tmp$1709, _tmp$1710, _tmp$1711, _tmp$1712, _tmp$1713, _tmp$1714, _tmp$1715, _tmp$1716, _tmp$1717, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2463, _tmp$1718, _tmp$1719, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$159, 0, _bind_len$159)), "ASROC", "https://en.wikipedia.org/wiki/RUR-5_ASROC", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1721 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(4290);
const _tmp$1722 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(16000);
const _p$98 = 21203;
const _tmp$1723 = _p$98 > 32767 ? 32767 : _p$98;
const _tmp$1724 = Math.fround(4.5);
const _tmp$1725 = Math.fround(0.703);
const _tmp$1726 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1727 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1728 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1729 = Math.fround(2.2772906);
const _tmp$1730 = Math.fround(13.173549);
const _tmp$1731 = Math.fround(0);
const _tmp$1732 = Math.fround(0);
const _tmp$1733 = Math.fround(0);
const _tmp$1734 = Math.fround(0);
const _tmp$1735 = Math.fround(0);
let _bind_buf$160 = [];
let _bind_len$160 = 0;
const _tmp$1736 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$160, 0, _bind_len$160));
let _bind_buf$161 = [];
let _bind_len$161 = 0;
const _tmp$1737 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$161, 0, _bind_len$161));
let _bind_buf$162 = [];
let _bind_len$162 = 0;
const _tmp$1738 = new _M0TP35azhzx4mk486common10EntityData(6, 24, 4, false, false, false, _tmp$1721, _tmp$1722, _tmp$1723, _tmp$1724, _tmp$1725, _tmp$1726, _tmp$1727, _tmp$1728, _tmp$1729, _tmp$1730, _tmp$1731, _tmp$1732, _tmp$1733, _tmp$1734, _tmp$1735, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2467, _tmp$1736, _tmp$1737, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$162, 0, _bind_len$162)), "Barak 8", "https://en.wikipedia.org/wiki/Barak_8", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1739 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(5073);
const _tmp$1740 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(12000);
const _p$99 = 31804;
const _tmp$1741 = _p$99 > 32767 ? 32767 : _p$99;
const _tmp$1742 = Math.fround(8.4);
const _tmp$1743 = Math.fround(0.9515625);
const _tmp$1744 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1745 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1746 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1747 = Math.fround(4.2268624);
const _tmp$1748 = Math.fround(7.0974627);
const _tmp$1749 = Math.fround(0.84284765);
const _tmp$1750 = Math.fround(0);
const _tmp$1751 = Math.fround(0);
const _tmp$1752 = Math.fround(0);
const _tmp$1753 = Math.fround(0);
let _bind_buf$163 = [];
let _bind_len$163 = 0;
const _tmp$1754 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$163, 0, _bind_len$163));
let _bind_buf$164 = [];
let _bind_len$164 = 0;
const _tmp$1755 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$164, 0, _bind_len$164));
let _bind_buf$165 = [];
let _bind_len$165 = 0;
const _tmp$1756 = new _M0TP35azhzx4mk486common10EntityData(6, 16, 5, false, false, false, _tmp$1739, _tmp$1740, _tmp$1741, _tmp$1742, _tmp$1743, _tmp$1744, _tmp$1745, _tmp$1746, _tmp$1747, _tmp$1748, _tmp$1749, _tmp$1750, _tmp$1751, _tmp$1752, _tmp$1753, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2471, _tmp$1754, _tmp$1755, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$165, 0, _bind_len$165)), "BrahMos", "https://en.wikipedia.org/wiki/BrahMos", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1757 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(759);
const _tmp$1758 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(8000);
const _p$100 = 10533;
const _tmp$1759 = _p$100 > 32767 ? 32767 : _p$100;
const _tmp$1760 = Math.fround(0.091);
const _tmp$1761 = Math.fround(0.091);
const _tmp$1762 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1763 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1764 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1765 = Math.fround(0.064346716);
const _tmp$1766 = Math.fround(466.22424);
const _tmp$1767 = Math.fround(0.2160899);
const _tmp$1768 = Math.fround(0);
const _tmp$1769 = Math.fround(0);
const _tmp$1770 = Math.fround(0);
const _tmp$1771 = Math.fround(0);
let _bind_buf$166 = [];
let _bind_len$166 = 0;
const _tmp$1772 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$166, 0, _bind_len$166));
let _bind_buf$167 = [];
let _bind_len$167 = 0;
const _tmp$1773 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$167, 0, _bind_len$167));
let _bind_buf$168 = [];
let _bind_len$168 = 0;
const _tmp$1774 = new _M0TP35azhzx4mk486common10EntityData(6, 26, 0, false, false, false, _tmp$1757, _tmp$1758, _tmp$1759, _tmp$1760, _tmp$1761, _tmp$1762, _tmp$1763, _tmp$1764, _tmp$1765, _tmp$1766, _tmp$1767, _tmp$1768, _tmp$1769, _tmp$1770, _tmp$1771, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2475, _tmp$1772, _tmp$1773, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$168, 0, _bind_len$168)), "Cannon Ball", "", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1775 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(0);
const _tmp$1776 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(1000);
const _p$101 = 0;
const _tmp$1777 = _p$101 > 32767 ? 32767 : _p$101;
const _tmp$1778 = Math.fround(21.9);
const _tmp$1779 = Math.fround(5.1328);
const _tmp$1780 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1781 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1782 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1783 = Math.fround(11.246729);
const _tmp$1784 = Math.fround(2.667442);
const _tmp$1785 = Math.fround(0);
const _tmp$1786 = Math.fround(0);
const _tmp$1787 = Math.fround(0);
const _tmp$1788 = Math.fround(0);
const _tmp$1789 = Math.fround(0);
let _bind_buf$169 = [];
let _bind_len$169 = 0;
const _tmp$1790 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$169, 0, _bind_len$169));
let _bind_buf$170 = [];
let _bind_len$170 = 0;
const _tmp$1791 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$170, 0, _bind_len$170));
let _bind_buf$171 = [];
let _bind_len$171 = 0;
const _tmp$1792 = new _M0TP35azhzx4mk486common10EntityData(6, 4, 0, false, false, false, _tmp$1775, _tmp$1776, _tmp$1777, _tmp$1778, _tmp$1779, _tmp$1780, _tmp$1781, _tmp$1782, _tmp$1783, _tmp$1784, _tmp$1785, _tmp$1786, _tmp$1787, _tmp$1788, _tmp$1789, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2479, _tmp$1790, _tmp$1791, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$171, 0, _bind_len$171)), "Depositor", "", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1793 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(58315);
const _tmp$1794 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(12000);
const _p$102 = 823;
const _tmp$1795 = _p$102 > 32767 ? 32767 : _p$102;
const _tmp$1796 = Math.fround(6.6);
const _tmp$1797 = Math.fround(0.533);
const _tmp$1798 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1799 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1800 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1801 = Math.fround(3.3107433);
const _tmp$1802 = Math.fround(9.061409);
const _tmp$1803 = Math.fround(1.2646039);
const _tmp$1804 = Math.fround(0);
const _tmp$1805 = Math.fround(0);
const _tmp$1806 = Math.fround(0);
const _tmp$1807 = Math.fround(0);
let _bind_buf$172 = [];
let _bind_len$172 = 0;
const _tmp$1808 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$172, 0, _bind_len$172));
let _bind_buf$173 = [];
let _bind_len$173 = 0;
const _tmp$1809 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$173, 0, _bind_len$173));
let _bind_buf$174 = [];
let _bind_len$174 = 0;
const _tmp$1810 = new _M0TP35azhzx4mk486common10EntityData(6, 31, 4, false, false, false, _tmp$1793, _tmp$1794, _tmp$1795, _tmp$1796, _tmp$1797, _tmp$1798, _tmp$1799, _tmp$1800, _tmp$1801, _tmp$1802, _tmp$1803, _tmp$1804, _tmp$1805, _tmp$1806, _tmp$1807, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2483, _tmp$1808, _tmp$1809, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$174, 0, _bind_len$174)), "DM2A4", "https://en.wikipedia.org/wiki/DM2A4", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1811 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(4109);
const _tmp$1812 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(16000);
const _p$103 = 32000;
const _tmp$1813 = _p$103 > 32767 ? 32767 : _p$103;
const _tmp$1814 = Math.fround(3.66);
const _tmp$1815 = Math.fround(0.4575);
const _tmp$1816 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1817 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1818 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1819 = Math.fround(1.8442415);
const _tmp$1820 = Math.fround(16.26685);
const _tmp$1821 = Math.fround(0);
const _tmp$1822 = Math.fround(0);
const _tmp$1823 = Math.fround(0);
const _tmp$1824 = Math.fround(0);
const _tmp$1825 = Math.fround(0);
let _bind_buf$175 = [];
let _bind_len$175 = 0;
const _tmp$1826 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$175, 0, _bind_len$175));
let _bind_buf$176 = [];
let _bind_len$176 = 0;
const _tmp$1827 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$176, 0, _bind_len$176));
let _bind_buf$177 = [];
let _bind_len$177 = 0;
const _tmp$1828 = new _M0TP35azhzx4mk486common10EntityData(6, 24, 4, false, false, false, _tmp$1811, _tmp$1812, _tmp$1813, _tmp$1814, _tmp$1815, _tmp$1816, _tmp$1817, _tmp$1818, _tmp$1819, _tmp$1820, _tmp$1821, _tmp$1822, _tmp$1823, _tmp$1824, _tmp$1825, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2487, _tmp$1826, _tmp$1827, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$177, 0, _bind_len$177)), "ESSM", "https://en.wikipedia.org/wiki/RIM-162_ESSM", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1829 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(4751);
const _tmp$1830 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(12000);
const _p$104 = 10208;
const _tmp$1831 = _p$104 > 32767 ? 32767 : _p$104;
const _tmp$1832 = Math.fround(6);
const _tmp$1833 = Math.fround(0.9375);
const _tmp$1834 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1835 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1836 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1837 = Math.fround(3.0364003);
const _tmp$1838 = Math.fround(9.880119);
const _tmp$1839 = Math.fround(0.66597736);
const _tmp$1840 = Math.fround(0);
const _tmp$1841 = Math.fround(0);
const _tmp$1842 = Math.fround(0);
const _tmp$1843 = Math.fround(0);
let _bind_buf$178 = [];
let _bind_len$178 = 0;
const _tmp$1844 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$178, 0, _bind_len$178));
let _bind_buf$179 = [];
let _bind_len$179 = 0;
const _tmp$1845 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$179, 0, _bind_len$179));
let _bind_buf$180 = [];
let _bind_len$180 = 0;
const _tmp$1846 = new _M0TP35azhzx4mk486common10EntityData(6, 16, 5, false, false, false, _tmp$1829, _tmp$1830, _tmp$1831, _tmp$1832, _tmp$1833, _tmp$1834, _tmp$1835, _tmp$1836, _tmp$1837, _tmp$1838, _tmp$1839, _tmp$1840, _tmp$1841, _tmp$1842, _tmp$1843, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2491, _tmp$1844, _tmp$1845, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$180, 0, _bind_len$180)), "Exocet", "https://en.wikipedia.org/wiki/Exocet", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1847 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(4556);
const _tmp$1848 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(8480);
const _p$105 = 7680;
const _tmp$1849 = _p$105 > 32767 ? 32767 : _p$105;
const _tmp$1850 = Math.fround(3.8);
const _tmp$1851 = Math.fround(0.59375);
const _tmp$1852 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1853 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1854 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1855 = Math.fround(1.9230535);
const _tmp$1856 = Math.fround(15.600189);
const _tmp$1857 = Math.fround(0.48372898);
const _tmp$1858 = Math.fround(0);
const _tmp$1859 = Math.fround(0);
const _tmp$1860 = Math.fround(0);
const _tmp$1861 = Math.fround(0);
let _bind_buf$181 = [];
let _bind_len$181 = 0;
const _tmp$1862 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$181, 0, _bind_len$181));
let _bind_buf$182 = [];
let _bind_len$182 = 0;
const _tmp$1863 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$182, 0, _bind_len$182));
let _bind_buf$183 = [];
let _bind_len$183 = 0;
const _tmp$1864 = new _M0TP35azhzx4mk486common10EntityData(6, 16, 4, false, false, false, _tmp$1847, _tmp$1848, _tmp$1849, _tmp$1850, _tmp$1851, _tmp$1852, _tmp$1853, _tmp$1854, _tmp$1855, _tmp$1856, _tmp$1857, _tmp$1858, _tmp$1859, _tmp$1860, _tmp$1861, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2495, _tmp$1862, _tmp$1863, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$183, 0, _bind_len$183)), "Harpoon", "https://en.wikipedia.org/wiki/Harpoon_(missile)", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1865 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(4755);
const _tmp$1866 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(16000);
const _p$106 = 30400;
const _tmp$1867 = _p$106 > 32767 ? 32767 : _p$106;
const _tmp$1868 = Math.fround(6.8);
const _tmp$1869 = Math.fround(0.9562);
const _tmp$1870 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1871 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1872 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1873 = Math.fround(3.4334502);
const _tmp$1874 = Math.fround(8.737566);
const _tmp$1875 = Math.fround(0);
const _tmp$1876 = Math.fround(0);
const _tmp$1877 = Math.fround(0);
const _tmp$1878 = Math.fround(0);
const _tmp$1879 = Math.fround(0);
let _bind_buf$184 = [];
let _bind_len$184 = 0;
const _tmp$1880 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$184, 0, _bind_len$184));
let _bind_buf$185 = [];
let _bind_len$185 = 0;
const _tmp$1881 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$185, 0, _bind_len$185));
let _bind_buf$186 = [];
let _bind_len$186 = 0;
const _tmp$1882 = new _M0TP35azhzx4mk486common10EntityData(6, 24, 4, false, false, false, _tmp$1865, _tmp$1866, _tmp$1867, _tmp$1868, _tmp$1869, _tmp$1870, _tmp$1871, _tmp$1872, _tmp$1873, _tmp$1874, _tmp$1875, _tmp$1876, _tmp$1877, _tmp$1878, _tmp$1879, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2499, _tmp$1880, _tmp$1881, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$186, 0, _bind_len$186)), "HQ-9", "https://en.wikipedia.org/wiki/HQ-9", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1883 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(4543);
const _tmp$1884 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(10080);
const _p$107 = 9253;
const _tmp$1885 = _p$107 > 32767 ? 32767 : _p$107;
const _tmp$1886 = Math.fround(4.8);
const _tmp$1887 = Math.fround(1.0125);
const _tmp$1888 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1889 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1890 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1891 = Math.fround(2.4528124);
const _tmp$1892 = Math.fround(12.230857);
const _tmp$1893 = Math.fround(0.5696688);
const _tmp$1894 = Math.fround(0);
const _tmp$1895 = Math.fround(0);
const _tmp$1896 = Math.fround(0);
const _tmp$1897 = Math.fround(0);
let _bind_buf$187 = [];
let _bind_len$187 = 0;
const _tmp$1898 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$187, 0, _bind_len$187));
let _bind_buf$188 = [];
let _bind_len$188 = 0;
const _tmp$1899 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$188, 0, _bind_len$188));
let _bind_buf$189 = [];
let _bind_len$189 = 0;
const _tmp$1900 = new _M0TP35azhzx4mk486common10EntityData(6, 16, 4, false, false, false, _tmp$1883, _tmp$1884, _tmp$1885, _tmp$1886, _tmp$1887, _tmp$1888, _tmp$1889, _tmp$1890, _tmp$1891, _tmp$1892, _tmp$1893, _tmp$1894, _tmp$1895, _tmp$1896, _tmp$1897, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2503, _tmp$1898, _tmp$1899, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$189, 0, _bind_len$189)), "Hsiung Feng II", "https://en.wikipedia.org/wiki/Hsiung_Feng_II", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1901 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(4670);
const _tmp$1902 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(12000);
const _p$108 = 32000;
const _tmp$1903 = _p$108 > 32767 ? 32767 : _p$108;
const _tmp$1904 = Math.fround(6.1);
const _tmp$1905 = Math.fround(1.0007813);
const _tmp$1906 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1907 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1908 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1909 = Math.fround(3.090775);
const _tmp$1910 = Math.fround(9.706303);
const _tmp$1911 = Math.fround(0.6737278);
const _tmp$1912 = Math.fround(0);
const _tmp$1913 = Math.fround(0);
const _tmp$1914 = Math.fround(0);
const _tmp$1915 = Math.fround(0);
let _bind_buf$190 = [];
let _bind_len$190 = 0;
const _tmp$1916 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$190, 0, _bind_len$190));
let _bind_buf$191 = [];
let _bind_len$191 = 0;
const _tmp$1917 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$191, 0, _bind_len$191));
let _bind_buf$192 = [];
let _bind_len$192 = 0;
const _tmp$1918 = new _M0TP35azhzx4mk486common10EntityData(6, 16, 4, false, false, false, _tmp$1901, _tmp$1902, _tmp$1903, _tmp$1904, _tmp$1905, _tmp$1906, _tmp$1907, _tmp$1908, _tmp$1909, _tmp$1910, _tmp$1911, _tmp$1912, _tmp$1913, _tmp$1914, _tmp$1915, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2507, _tmp$1916, _tmp$1917, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$192, 0, _bind_len$192)), "Hsiung Feng III", "https://en.wikipedia.org/wiki/Hsiung_Feng_III", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1919 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(4205);
const _tmp$1920 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(16000);
const _p$109 = 7680;
const _tmp$1921 = _p$109 > 32767 ? 32767 : _p$109;
const _tmp$1922 = Math.fround(2.8);
const _tmp$1923 = Math.fround(0.18);
const _tmp$1924 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1925 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1926 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1927 = Math.fround(1.4028898);
const _tmp$1928 = Math.fround(21.384428);
const _tmp$1929 = Math.fround(0);
const _tmp$1930 = Math.fround(0);
const _tmp$1931 = Math.fround(0);
const _tmp$1932 = Math.fround(0);
const _tmp$1933 = Math.fround(0);
let _bind_buf$193 = [];
let _bind_len$193 = 0;
const _tmp$1934 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$193, 0, _bind_len$193));
let _bind_buf$194 = [];
let _bind_len$194 = 0;
const _tmp$1935 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$194, 0, _bind_len$194));
let _bind_buf$195 = [];
let _bind_len$195 = 0;
const _tmp$1936 = new _M0TP35azhzx4mk486common10EntityData(6, 24, 4, false, true, false, _tmp$1919, _tmp$1920, _tmp$1921, _tmp$1922, _tmp$1923, _tmp$1924, _tmp$1925, _tmp$1926, _tmp$1927, _tmp$1928, _tmp$1929, _tmp$1930, _tmp$1931, _tmp$1932, _tmp$1933, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2511, _tmp$1934, _tmp$1935, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$195, 0, _bind_len$195)), "IDAS", "https://en.wikipedia.org/wiki/IDAS_(missile)", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1937 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(3583);
const _tmp$1938 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(16000);
const _p$110 = 18240;
const _tmp$1939 = _p$110 > 32767 ? 32767 : _p$110;
const _tmp$1940 = Math.fround(1.574);
const _tmp$1941 = Math.fround(0.1599);
const _tmp$1942 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1943 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1944 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1945 = Math.fround(0.7910506);
const _tmp$1946 = Math.fround(37.924248);
const _tmp$1947 = Math.fround(0);
const _tmp$1948 = Math.fround(0);
const _tmp$1949 = Math.fround(0);
const _tmp$1950 = Math.fround(0);
const _tmp$1951 = Math.fround(0);
let _bind_buf$196 = [];
let _bind_len$196 = 0;
const _tmp$1952 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$196, 0, _bind_len$196));
let _bind_buf$197 = [];
let _bind_len$197 = 0;
const _tmp$1953 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$197, 0, _bind_len$197));
let _bind_buf$198 = [];
let _bind_len$198 = 0;
const _tmp$1954 = new _M0TP35azhzx4mk486common10EntityData(6, 24, 4, false, false, false, _tmp$1937, _tmp$1938, _tmp$1939, _tmp$1940, _tmp$1941, _tmp$1942, _tmp$1943, _tmp$1944, _tmp$1945, _tmp$1946, _tmp$1947, _tmp$1948, _tmp$1949, _tmp$1950, _tmp$1951, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2515, _tmp$1952, _tmp$1953, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$198, 0, _bind_len$198)), "Igla", "https://en.wikipedia.org/wiki/9K38_Igla", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1955 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(5665);
const _tmp$1956 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(12000);
const _p$111 = 8481;
const _tmp$1957 = _p$111 > 32767 ? 32767 : _p$111;
const _tmp$1958 = Math.fround(8.1);
const _tmp$1959 = Math.fround(4.11328);
const _tmp$1960 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1961 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1962 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1963 = Math.fround(4.542276);
const _tmp$1964 = Math.fround(6.604618);
const _tmp$1965 = Math.fround(0.82166183);
const _tmp$1966 = Math.fround(0);
const _tmp$1967 = Math.fround(0);
const _tmp$1968 = Math.fround(0);
const _tmp$1969 = Math.fround(0);
let _bind_buf$199 = [];
let _bind_len$199 = 0;
const _tmp$1970 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$199, 0, _bind_len$199));
let _bind_buf$200 = [];
let _bind_len$200 = 0;
const _tmp$1971 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$200, 0, _bind_len$200));
let _bind_buf$201 = [];
let _bind_len$201 = 0;
const _tmp$1972 = new _M0TP35azhzx4mk486common10EntityData(6, 16, 4, false, false, false, _tmp$1955, _tmp$1956, _tmp$1957, _tmp$1958, _tmp$1959, _tmp$1960, _tmp$1961, _tmp$1962, _tmp$1963, _tmp$1964, _tmp$1965, _tmp$1966, _tmp$1967, _tmp$1968, _tmp$1969, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2519, _tmp$1970, _tmp$1971, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$201, 0, _bind_len$201)), "Kalibr", "https://en.wikipedia.org/wiki/3M-54_Kalibr", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1973 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(1373);
const _tmp$1974 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(6000);
const _p$112 = 19800;
const _tmp$1975 = _p$112 > 32767 ? 32767 : _p$112;
const _tmp$1976 = Math.fround(2.3);
const _tmp$1977 = Math.fround(0.2875);
const _tmp$1978 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1979 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1980 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1981 = Math.fround(1.1589496);
const _tmp$1982 = Math.fround(25.885508);
const _tmp$1983 = Math.fround(0.669229);
const _tmp$1984 = Math.fround(0);
const _tmp$1985 = Math.fround(0);
const _tmp$1986 = Math.fround(0);
const _tmp$1987 = Math.fround(0);
let _bind_buf$202 = [];
let _bind_len$202 = 0;
const _tmp$1988 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$202, 0, _bind_len$202));
let _bind_buf$203 = [];
let _bind_len$203 = 0;
const _tmp$1989 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$203, 0, _bind_len$203));
let _bind_buf$204 = [];
let _bind_len$204 = 0;
const _tmp$1990 = new _M0TP35azhzx4mk486common10EntityData(6, 26, 0, false, false, false, _tmp$1973, _tmp$1974, _tmp$1975, _tmp$1976, _tmp$1977, _tmp$1978, _tmp$1979, _tmp$1980, _tmp$1981, _tmp$1982, _tmp$1983, _tmp$1984, _tmp$1985, _tmp$1986, _tmp$1987, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2523, _tmp$1988, _tmp$1989, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$204, 0, _bind_len$204)), "LRLAP", "", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$1991 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(3864);
const _tmp$1992 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(16000);
const _p$113 = 32000;
const _tmp$1993 = _p$113 > 32767 ? 32767 : _p$113;
const _tmp$1994 = Math.fround(2.72);
const _tmp$1995 = Math.fround(0.5);
const _tmp$1996 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1997 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1998 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$1999 = Math.fround(1.3827871);
const _tmp$2000 = Math.fround(21.695312);
const _tmp$2001 = Math.fround(0);
const _tmp$2002 = Math.fround(0);
const _tmp$2003 = Math.fround(0);
const _tmp$2004 = Math.fround(0);
const _tmp$2005 = Math.fround(0);
let _bind_buf$205 = [];
let _bind_len$205 = 0;
const _tmp$2006 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$205, 0, _bind_len$205));
let _bind_buf$206 = [];
let _bind_len$206 = 0;
const _tmp$2007 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$206, 0, _bind_len$206));
let _bind_buf$207 = [];
let _bind_len$207 = 0;
const _tmp$2008 = new _M0TP35azhzx4mk486common10EntityData(6, 24, 5, false, false, false, _tmp$1991, _tmp$1992, _tmp$1993, _tmp$1994, _tmp$1995, _tmp$1996, _tmp$1997, _tmp$1998, _tmp$1999, _tmp$2000, _tmp$2001, _tmp$2002, _tmp$2003, _tmp$2004, _tmp$2005, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2527, _tmp$2006, _tmp$2007, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$207, 0, _bind_len$207)), "Magic", "https://en.wikipedia.org/wiki/R.550_Magic", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2009 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(100543);
const _tmp$2010 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(8000);
const _p$114 = 477;
const _tmp$2011 = _p$114 > 32767 ? 32767 : _p$114;
const _tmp$2012 = Math.fround(6.2);
const _tmp$2013 = Math.fround(0.533);
const _tmp$2014 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2015 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2016 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2017 = Math.fround(3.111434);
const _tmp$2018 = Math.fround(9.641856);
const _tmp$2019 = Math.fround(0.9683625);
const _tmp$2020 = Math.fround(0);
const _tmp$2021 = Math.fround(0);
const _tmp$2022 = Math.fround(0);
const _tmp$2023 = Math.fround(0);
let _bind_buf$208 = [];
let _bind_len$208 = 0;
const _tmp$2024 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$208, 0, _bind_len$208));
let _bind_buf$209 = [];
let _bind_len$209 = 0;
const _tmp$2025 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$209, 0, _bind_len$209));
let _bind_buf$210 = [];
let _bind_len$210 = 0;
const _tmp$2026 = new _M0TP35azhzx4mk486common10EntityData(6, 31, 1, false, false, false, _tmp$2009, _tmp$2010, _tmp$2011, _tmp$2012, _tmp$2013, _tmp$2014, _tmp$2015, _tmp$2016, _tmp$2017, _tmp$2018, _tmp$2019, _tmp$2020, _tmp$2021, _tmp$2022, _tmp$2023, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2531, _tmp$2024, _tmp$2025, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$210, 0, _bind_len$210)), "Mark 18", "https://en.wikipedia.org/wiki/Mark_18_torpedo", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2027 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(53014);
const _tmp$2028 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(12000);
const _p$115 = 905;
const _tmp$2029 = _p$115 > 32767 ? 32767 : _p$115;
const _tmp$2030 = Math.fround(5.8);
const _tmp$2031 = Math.fround(0.533);
const _tmp$2032 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2033 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2034 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2035 = Math.fround(2.9122195);
const _tmp$2036 = Math.fround(10.301421);
const _tmp$2037 = Math.fround(1.2291787);
const _tmp$2038 = Math.fround(0);
const _tmp$2039 = Math.fround(0);
const _tmp$2040 = Math.fround(0);
const _tmp$2041 = Math.fround(0);
let _bind_buf$211 = [];
let _bind_len$211 = 0;
const _tmp$2042 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$211, 0, _bind_len$211));
let _bind_buf$212 = [];
let _bind_len$212 = 0;
const _tmp$2043 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$212, 0, _bind_len$212));
let _bind_buf$213 = [];
let _bind_len$213 = 0;
const _tmp$2044 = new _M0TP35azhzx4mk486common10EntityData(6, 31, 4, false, false, false, _tmp$2027, _tmp$2028, _tmp$2029, _tmp$2030, _tmp$2031, _tmp$2032, _tmp$2033, _tmp$2034, _tmp$2035, _tmp$2036, _tmp$2037, _tmp$2038, _tmp$2039, _tmp$2040, _tmp$2041, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2535, _tmp$2042, _tmp$2043, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$213, 0, _bind_len$213)), "Mark 48", "https://en.wikipedia.org/wiki/Mark_48_torpedo", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2045 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(66267);
const _tmp$2046 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(12000);
const _p$116 = 724;
const _tmp$2047 = _p$116 > 32767 ? 32767 : _p$116;
const _tmp$2048 = Math.fround(2.72);
const _tmp$2049 = Math.fround(0.324);
const _tmp$2050 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2051 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2052 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2053 = Math.fround(1.3696146);
const _tmp$2054 = Math.fround(21.90397);
const _tmp$2055 = Math.fround(0.54395384);
const _tmp$2056 = Math.fround(0);
const _tmp$2057 = Math.fround(0);
const _tmp$2058 = Math.fround(0);
const _tmp$2059 = Math.fround(0);
let _bind_buf$214 = [];
let _bind_len$214 = 0;
const _tmp$2060 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$214, 0, _bind_len$214));
let _bind_buf$215 = [];
let _bind_len$215 = 0;
const _tmp$2061 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$215, 0, _bind_len$215));
let _bind_buf$216 = [];
let _bind_len$216 = 0;
const _tmp$2062 = new _M0TP35azhzx4mk486common10EntityData(6, 31, 4, false, false, false, _tmp$2045, _tmp$2046, _tmp$2047, _tmp$2048, _tmp$2049, _tmp$2050, _tmp$2051, _tmp$2052, _tmp$2053, _tmp$2054, _tmp$2055, _tmp$2056, _tmp$2057, _tmp$2058, _tmp$2059, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2539, _tmp$2060, _tmp$2061, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$216, 0, _bind_len$216)), "Mark 54", "https://en.wikipedia.org/wiki/Mark_54_Lightweight_Torpedo", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2063 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(1272);
const _tmp$2064 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(13504);
const _p$117 = 18240;
const _tmp$2065 = _p$117 > 32767 ? 32767 : _p$117;
const _tmp$2066 = Math.fround(1.626);
const _tmp$2067 = Math.fround(0.406);
const _tmp$2068 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2069 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2070 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2071 = Math.fround(0.8379606);
const _tmp$2072 = Math.fround(35.801205);
const _tmp$2073 = Math.fround(0.601852);
const _tmp$2074 = Math.fround(0);
const _tmp$2075 = Math.fround(0);
const _tmp$2076 = Math.fround(0);
const _tmp$2077 = Math.fround(0);
let _bind_buf$217 = [];
let _bind_len$217 = 0;
const _tmp$2078 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$217, 0, _bind_len$217));
let _bind_buf$218 = [];
let _bind_len$218 = 0;
const _tmp$2079 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$218, 0, _bind_len$218));
let _bind_buf$219 = [];
let _bind_len$219 = 0;
const _tmp$2080 = new _M0TP35azhzx4mk486common10EntityData(6, 26, 0, false, false, false, _tmp$2063, _tmp$2064, _tmp$2065, _tmp$2066, _tmp$2067, _tmp$2068, _tmp$2069, _tmp$2070, _tmp$2071, _tmp$2072, _tmp$2073, _tmp$2074, _tmp$2075, _tmp$2076, _tmp$2077, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2543, _tmp$2078, _tmp$2079, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$219, 0, _bind_len$219)), "Mark 8", "http://www.navweaps.com/Weapons/WNUS_16-45_mk5.php", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2081 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(5000);
const _tmp$2082 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(16000);
const _p$118 = 0;
const _tmp$2083 = _p$118 > 32767 ? 32767 : _p$118;
const _tmp$2084 = Math.fround(0.448056);
const _tmp$2085 = Math.fround(0.701675);
const _tmp$2086 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2087 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2088 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2089 = Math.fround(0.41626373);
const _tmp$2090 = Math.fround(72.069695);
const _tmp$2091 = Math.fround(0.7);
const _tmp$2092 = Math.fround(0);
const _tmp$2093 = Math.fround(0);
const _tmp$2094 = Math.fround(0);
const _tmp$2095 = Math.fround(0);
let _bind_buf$220 = [];
let _bind_len$220 = 0;
const _tmp$2096 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$220, 0, _bind_len$220));
let _bind_buf$221 = [];
let _bind_len$221 = 0;
const _tmp$2097 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$221, 0, _bind_len$221));
let _bind_buf$222 = [];
let _bind_len$222 = 0;
const _tmp$2098 = new _M0TP35azhzx4mk486common10EntityData(6, 5, 1, false, false, false, _tmp$2081, _tmp$2082, _tmp$2083, _tmp$2084, _tmp$2085, _tmp$2086, _tmp$2087, _tmp$2088, _tmp$2089, _tmp$2090, _tmp$2091, _tmp$2092, _tmp$2093, _tmp$2094, _tmp$2095, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2547, _tmp$2096, _tmp$2097, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$222, 0, _bind_len$222)), "Mark 9", "https://maritime.org/doc/depthcharge9/index.htm", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2099 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(3633);
const _tmp$2100 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(16000);
const _p$119 = 29760;
const _tmp$2101 = _p$119 > 32767 ? 32767 : _p$119;
const _tmp$2102 = Math.fround(1.86);
const _tmp$2103 = Math.fround(0.1816);
const _tmp$2104 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2105 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2106 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2107 = Math.fround(0.9344221);
const _tmp$2108 = Math.fround(32.105404);
const _tmp$2109 = Math.fround(0);
const _tmp$2110 = Math.fround(0);
const _tmp$2111 = Math.fround(0);
const _tmp$2112 = Math.fround(0);
const _tmp$2113 = Math.fround(0);
let _bind_buf$223 = [];
let _bind_len$223 = 0;
const _tmp$2114 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$223, 0, _bind_len$223));
let _bind_buf$224 = [];
let _bind_len$224 = 0;
const _tmp$2115 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$224, 0, _bind_len$224));
let _bind_buf$225 = [];
let _bind_len$225 = 0;
const _tmp$2116 = new _M0TP35azhzx4mk486common10EntityData(6, 24, 6, false, false, false, _tmp$2099, _tmp$2100, _tmp$2101, _tmp$2102, _tmp$2103, _tmp$2104, _tmp$2105, _tmp$2106, _tmp$2107, _tmp$2108, _tmp$2109, _tmp$2110, _tmp$2111, _tmp$2112, _tmp$2113, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2551, _tmp$2114, _tmp$2115, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$225, 0, _bind_len$225)), "Mistral", "https://en.wikipedia.org/wiki/Mistral_(missile)", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2117 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(4284);
const _tmp$2118 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(6000);
const _p$120 = 9600;
const _tmp$2119 = _p$120 > 32767 ? 32767 : _p$120;
const _tmp$2120 = Math.fround(3.95);
const _tmp$2121 = Math.fround(1.049);
const _tmp$2122 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2123 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2124 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2125 = Math.fround(2.0434592);
const _tmp$2126 = Math.fround(14.680987);
const _tmp$2127 = Math.fround(0.49701738);
const _tmp$2128 = Math.fround(0);
const _tmp$2129 = Math.fround(0);
const _tmp$2130 = Math.fround(0);
const _tmp$2131 = Math.fround(0);
let _bind_buf$226 = [];
let _bind_len$226 = 0;
const _tmp$2132 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$226, 0, _bind_len$226));
let _bind_buf$227 = [];
let _bind_len$227 = 0;
const _tmp$2133 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$227, 0, _bind_len$227));
let _bind_buf$228 = [];
let _bind_len$228 = 0;
const _tmp$2134 = new _M0TP35azhzx4mk486common10EntityData(6, 16, 5, false, false, false, _tmp$2117, _tmp$2118, _tmp$2119, _tmp$2120, _tmp$2121, _tmp$2122, _tmp$2123, _tmp$2124, _tmp$2125, _tmp$2126, _tmp$2127, _tmp$2128, _tmp$2129, _tmp$2130, _tmp$2131, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2555, _tmp$2132, _tmp$2133, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$228, 0, _bind_len$228)), "Naval Strike Missile", "https://en.wikipedia.org/wiki/Naval_Strike_Missile", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2135 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(3899);
const _tmp$2136 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(2500);
const _p$121 = 6400;
const _tmp$2137 = _p$121 > 32767 ? 32767 : _p$121;
const _tmp$2138 = Math.fround(1.125);
const _tmp$2139 = Math.fround(0.29883);
const _tmp$2140 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2141 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2142 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2143 = Math.fround(0.5820061);
const _tmp$2144 = Math.fround(51.545853);
const _tmp$2145 = Math.fround(0.20632905);
const _tmp$2146 = Math.fround(0);
const _tmp$2147 = Math.fround(0);
const _tmp$2148 = Math.fround(0);
const _tmp$2149 = Math.fround(0);
let _bind_buf$229 = [];
let _bind_len$229 = 0;
const _tmp$2150 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$229, 0, _bind_len$229));
let _bind_buf$230 = [];
let _bind_len$230 = 0;
const _tmp$2151 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$230, 0, _bind_len$230));
let _bind_buf$231 = [];
let _bind_len$231 = 0;
const _tmp$2152 = new _M0TP35azhzx4mk486common10EntityData(6, 22, 2, false, false, false, _tmp$2135, _tmp$2136, _tmp$2137, _tmp$2138, _tmp$2139, _tmp$2140, _tmp$2141, _tmp$2142, _tmp$2143, _tmp$2144, _tmp$2145, _tmp$2146, _tmp$2147, _tmp$2148, _tmp$2149, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2559, _tmp$2150, _tmp$2151, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$231, 0, _bind_len$231)), "OF-45", "http://roe.ru/eng/catalog/naval-systems/shipborne-weapons/ogon/", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2153 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(4697);
const _tmp$2154 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(11680);
const _p$122 = 10427;
const _tmp$2155 = _p$122 > 32767 ? 32767 : _p$122;
const _tmp$2156 = Math.fround(5.8);
const _tmp$2157 = Math.fround(2.084375);
const _tmp$2158 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2159 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2160 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2161 = Math.fround(3.0815833);
const _tmp$2162 = Math.fround(9.735254);
const _tmp$2163 = Math.fround(0.65035903);
const _tmp$2164 = Math.fround(0);
const _tmp$2165 = Math.fround(0);
const _tmp$2166 = Math.fround(0);
const _tmp$2167 = Math.fround(0);
let _bind_buf$232 = [];
let _bind_len$232 = 0;
const _tmp$2168 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$232, 0, _bind_len$232));
let _bind_buf$233 = [];
let _bind_len$233 = 0;
const _tmp$2169 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$233, 0, _bind_len$233));
let _bind_buf$234 = [];
let _bind_len$234 = 0;
const _tmp$2170 = new _M0TP35azhzx4mk486common10EntityData(6, 16, 3, false, false, false, _tmp$2153, _tmp$2154, _tmp$2155, _tmp$2156, _tmp$2157, _tmp$2158, _tmp$2159, _tmp$2160, _tmp$2161, _tmp$2162, _tmp$2163, _tmp$2164, _tmp$2165, _tmp$2166, _tmp$2167, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2563, _tmp$2168, _tmp$2169, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$234, 0, _bind_len$234)), "P-15 Termit", "https://en.wikipedia.org/wiki/P-15_Termit", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2171 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(5357);
const _tmp$2172 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(12000);
const _p$123 = 16962;
const _tmp$2173 = _p$123 > 32767 ? 32767 : _p$123;
const _tmp$2174 = Math.fround(10);
const _tmp$2175 = Math.fround(2.96875);
const _tmp$2176 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2177 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2178 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2179 = Math.fround(5.215685);
const _tmp$2180 = Math.fround(5.751881);
const _tmp$2181 = Math.fround(0.9522557);
const _tmp$2182 = Math.fround(0);
const _tmp$2183 = Math.fround(0);
const _tmp$2184 = Math.fround(0);
const _tmp$2185 = Math.fround(0);
let _bind_buf$235 = [];
let _bind_len$235 = 0;
const _tmp$2186 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$235, 0, _bind_len$235));
let _bind_buf$236 = [];
let _bind_len$236 = 0;
const _tmp$2187 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$236, 0, _bind_len$236));
let _bind_buf$237 = [];
let _bind_len$237 = 0;
const _tmp$2188 = new _M0TP35azhzx4mk486common10EntityData(6, 16, 4, false, false, false, _tmp$2171, _tmp$2172, _tmp$2173, _tmp$2174, _tmp$2175, _tmp$2176, _tmp$2177, _tmp$2178, _tmp$2179, _tmp$2180, _tmp$2181, _tmp$2182, _tmp$2183, _tmp$2184, _tmp$2185, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2567, _tmp$2186, _tmp$2187, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$237, 0, _bind_len$237)), "P-700 Granit", "https://en.wikipedia.org/wiki/P-700_Granit", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2189 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(4391);
const _tmp$2190 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(9328);
const _p$124 = 9600;
const _tmp$2191 = _p$124 > 32767 ? 32767 : _p$124;
const _tmp$2192 = Math.fround(4.33);
const _tmp$2193 = Math.fround(1.2516);
const _tmp$2194 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2195 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2196 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2197 = Math.fround(2.2536306);
const _tmp$2198 = Math.fround(13.311852);
const _tmp$2199 = Math.fround(0.53002346);
const _tmp$2200 = Math.fround(0);
const _tmp$2201 = Math.fround(0);
const _tmp$2202 = Math.fround(0);
const _tmp$2203 = Math.fround(0);
let _bind_buf$238 = [];
let _bind_len$238 = 0;
const _tmp$2204 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$238, 0, _bind_len$238));
let _bind_buf$239 = [];
let _bind_len$239 = 0;
const _tmp$2205 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$239, 0, _bind_len$239));
let _bind_buf$240 = [];
let _bind_len$240 = 0;
const _tmp$2206 = new _M0TP35azhzx4mk486common10EntityData(6, 16, 3, false, false, false, _tmp$2189, _tmp$2190, _tmp$2191, _tmp$2192, _tmp$2193, _tmp$2194, _tmp$2195, _tmp$2196, _tmp$2197, _tmp$2198, _tmp$2199, _tmp$2200, _tmp$2201, _tmp$2202, _tmp$2203, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2571, _tmp$2204, _tmp$2205, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$240, 0, _bind_len$240)), "RBS-15", "https://en.wikipedia.org/wiki/RBS-15", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2207 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(3897);
const _tmp$2208 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(16000);
const _p$125 = 21760;
const _tmp$2209 = _p$125 > 32767 ? 32767 : _p$125;
const _tmp$2210 = Math.fround(2.79);
const _tmp$2211 = Math.fround(0.3052);
const _tmp$2212 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2213 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2214 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2215 = Math.fround(1.4033216);
const _tmp$2216 = Math.fround(21.37785);
const _tmp$2217 = Math.fround(0);
const _tmp$2218 = Math.fround(0);
const _tmp$2219 = Math.fround(0);
const _tmp$2220 = Math.fround(0);
const _tmp$2221 = Math.fround(0);
let _bind_buf$241 = [];
let _bind_len$241 = 0;
const _tmp$2222 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$241, 0, _bind_len$241));
let _bind_buf$242 = [];
let _bind_len$242 = 0;
const _tmp$2223 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$242, 0, _bind_len$242));
let _bind_buf$243 = [];
let _bind_len$243 = 0;
const _tmp$2224 = new _M0TP35azhzx4mk486common10EntityData(6, 24, 4, false, false, false, _tmp$2207, _tmp$2208, _tmp$2209, _tmp$2210, _tmp$2211, _tmp$2212, _tmp$2213, _tmp$2214, _tmp$2215, _tmp$2216, _tmp$2217, _tmp$2218, _tmp$2219, _tmp$2220, _tmp$2221, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2575, _tmp$2222, _tmp$2223, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$243, 0, _bind_len$243)), "Rolling Airframe Missile", "https://en.wikipedia.org/wiki/RIM-116_Rolling_Airframe_Missile", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2225 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(5991);
const _tmp$2226 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(20000);
const _p$126 = 6400;
const _tmp$2227 = _p$126 > 32767 ? 32767 : _p$126;
const _tmp$2228 = Math.fround(6.5);
const _tmp$2229 = Math.fround(0.533);
const _tmp$2230 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2231 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2232 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2233 = Math.fround(3.2609081);
const _tmp$2234 = Math.fround(9.19989);
const _tmp$2235 = Math.fround(0);
const _tmp$2236 = Math.fround(0);
const _tmp$2237 = Math.fround(0);
const _tmp$2238 = Math.fround(0);
const _tmp$2239 = Math.fround(0);
const _bind$107 = [new _M0TP35azhzx4mk486common8Armament(95, undefined, false, false, false, Math.fround(0), Math.fround(0), 0, undefined)];
const _tmp$2240 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind$107, 0, 1));
let _bind_buf$244 = [];
let _bind_len$244 = 0;
const _tmp$2241 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$244, 0, _bind_len$244));
let _bind_buf$245 = [];
let _bind_len$245 = 0;
const _tmp$2242 = new _M0TP35azhzx4mk486common10EntityData(6, 23, 6, false, false, false, _tmp$2225, _tmp$2226, _tmp$2227, _tmp$2228, _tmp$2229, _tmp$2230, _tmp$2231, _tmp$2232, _tmp$2233, _tmp$2234, _tmp$2235, _tmp$2236, _tmp$2237, _tmp$2238, _tmp$2239, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2579, _tmp$2240, _tmp$2241, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$245, 0, _bind_len$245)), "Vodopad", "https://en.wikipedia.org/wiki/RPK-6_Vodopad/RPK-7_Veter", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2243 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(4773);
const _tmp$2244 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(16000);
const _p$127 = 30400;
const _tmp$2245 = _p$127 > 32767 ? 32767 : _p$127;
const _tmp$2246 = Math.fround(6.6);
const _tmp$2247 = Math.fround(1.03125);
const _tmp$2248 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2249 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2250 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2251 = Math.fround(3.3400402);
const _tmp$2252 = Math.fround(8.981927);
const _tmp$2253 = Math.fround(0);
const _tmp$2254 = Math.fround(0);
const _tmp$2255 = Math.fround(0);
const _tmp$2256 = Math.fround(0);
const _tmp$2257 = Math.fround(0);
let _bind_buf$246 = [];
let _bind_len$246 = 0;
const _tmp$2258 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$246, 0, _bind_len$246));
let _bind_buf$247 = [];
let _bind_len$247 = 0;
const _tmp$2259 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$247, 0, _bind_len$247));
let _bind_buf$248 = [];
let _bind_len$248 = 0;
const _tmp$2260 = new _M0TP35azhzx4mk486common10EntityData(6, 24, 5, false, false, false, _tmp$2243, _tmp$2244, _tmp$2245, _tmp$2246, _tmp$2247, _tmp$2248, _tmp$2249, _tmp$2250, _tmp$2251, _tmp$2252, _tmp$2253, _tmp$2254, _tmp$2255, _tmp$2256, _tmp$2257, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2583, _tmp$2258, _tmp$2259, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$248, 0, _bind_len$248)), "S-300", "https://en.wikipedia.org/wiki/S-300_missile_system", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2261 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(72894);
const _tmp$2262 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(12000);
const _p$128 = 658;
const _tmp$2263 = _p$128 > 32767 ? 32767 : _p$128;
const _tmp$2264 = Math.fround(7.9);
const _tmp$2265 = Math.fround(0.533);
const _tmp$2266 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2267 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2268 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2269 = Math.fround(3.9589798);
const _tmp$2270 = Math.fround(7.5777097);
const _tmp$2271 = Math.fround(1.147368);
const _tmp$2272 = Math.fround(0);
const _tmp$2273 = Math.fround(0);
const _tmp$2274 = Math.fround(0);
const _tmp$2275 = Math.fround(0);
let _bind_buf$249 = [];
let _bind_len$249 = 0;
const _tmp$2276 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$249, 0, _bind_len$249));
let _bind_buf$250 = [];
let _bind_len$250 = 0;
const _tmp$2277 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$250, 0, _bind_len$250));
let _bind_buf$251 = [];
let _bind_len$251 = 0;
const _tmp$2278 = new _M0TP35azhzx4mk486common10EntityData(6, 31, 3, false, false, false, _tmp$2261, _tmp$2262, _tmp$2263, _tmp$2264, _tmp$2265, _tmp$2266, _tmp$2267, _tmp$2268, _tmp$2269, _tmp$2270, _tmp$2271, _tmp$2272, _tmp$2273, _tmp$2274, _tmp$2275, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2587, _tmp$2276, _tmp$2277, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$251, 0, _bind_len$251)), "Set 65", "https://commons.wikimedia.org/wiki/File:SET-65.svg", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2279 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(15000);
const _tmp$2280 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(20000);
const _p$129 = 320;
const _tmp$2281 = _p$129 > 32767 ? 32767 : _p$129;
const _tmp$2282 = Math.fround(1.25);
const _tmp$2283 = Math.fround(0.125);
const _tmp$2284 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2285 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2286 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2287 = Math.fround(0.6281172);
const _tmp$2288 = Math.fround(47.761784);
const _tmp$2289 = Math.fround(0);
const _tmp$2290 = Math.fround(0);
const _tmp$2291 = Math.fround(0);
const _tmp$2292 = Math.fround(0);
const _tmp$2293 = Math.fround(0);
let _bind_buf$252 = [];
let _bind_len$252 = 0;
const _tmp$2294 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$252, 0, _bind_len$252));
let _bind_buf$253 = [];
let _bind_len$253 = 0;
const _tmp$2295 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$253, 0, _bind_len$253));
let _bind_buf$254 = [];
let _bind_len$254 = 0;
const _tmp$2296 = new _M0TP35azhzx4mk486common10EntityData(3, 27, 4, false, false, false, _tmp$2279, _tmp$2280, _tmp$2281, _tmp$2282, _tmp$2283, _tmp$2284, _tmp$2285, _tmp$2286, _tmp$2287, _tmp$2288, _tmp$2289, _tmp$2290, _tmp$2291, _tmp$2292, _tmp$2293, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2591, _tmp$2294, _tmp$2295, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$254, 0, _bind_len$254)), "TAU 2000", "https://cmano-db.com/weapon/2451/", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2297 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(4125);
const _tmp$2298 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(16000);
const _p$130 = 32000;
const _tmp$2299 = _p$130 > 32767 ? 32767 : _p$130;
const _tmp$2300 = Math.fround(3.694);
const _tmp$2301 = Math.fround(0.606);
const _tmp$2302 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2303 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2304 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2305 = Math.fround(1.8716885);
const _tmp$2306 = Math.fround(16.028307);
const _tmp$2307 = Math.fround(0);
const _tmp$2308 = Math.fround(0);
const _tmp$2309 = Math.fround(0);
const _tmp$2310 = Math.fround(0);
const _tmp$2311 = Math.fround(0);
let _bind_buf$255 = [];
let _bind_len$255 = 0;
const _tmp$2312 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$255, 0, _bind_len$255));
let _bind_buf$256 = [];
let _bind_len$256 = 0;
const _tmp$2313 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$256, 0, _bind_len$256));
let _bind_buf$257 = [];
let _bind_len$257 = 0;
const _tmp$2314 = new _M0TP35azhzx4mk486common10EntityData(6, 24, 4, false, false, false, _tmp$2297, _tmp$2298, _tmp$2299, _tmp$2300, _tmp$2301, _tmp$2302, _tmp$2303, _tmp$2304, _tmp$2305, _tmp$2306, _tmp$2307, _tmp$2308, _tmp$2309, _tmp$2310, _tmp$2311, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2595, _tmp$2312, _tmp$2313, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$257, 0, _bind_len$257)), "TC-2N", "https://en.wikipedia.org/wiki/Sky_Sword_II", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2315 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(5096);
const _tmp$2316 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(11296);
const _p$131 = 7867;
const _tmp$2317 = _p$131 > 32767 ? 32767 : _p$131;
const _tmp$2318 = Math.fround(5.56);
const _tmp$2319 = Math.fround(2.60625);
const _tmp$2320 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2321 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2322 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2323 = Math.fround(3.0702662);
const _tmp$2324 = Math.fround(9.771139);
const _tmp$2325 = Math.fround(0.63140196);
const _tmp$2326 = Math.fround(0);
const _tmp$2327 = Math.fround(0);
const _tmp$2328 = Math.fround(0);
const _tmp$2329 = Math.fround(0);
let _bind_buf$258 = [];
let _bind_len$258 = 0;
const _tmp$2330 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$258, 0, _bind_len$258));
let _bind_buf$259 = [];
let _bind_len$259 = 0;
const _tmp$2331 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$259, 0, _bind_len$259));
let _bind_buf$260 = [];
let _bind_len$260 = 0;
const _tmp$2332 = new _M0TP35azhzx4mk486common10EntityData(6, 16, 5, false, false, false, _tmp$2315, _tmp$2316, _tmp$2317, _tmp$2318, _tmp$2319, _tmp$2320, _tmp$2321, _tmp$2322, _tmp$2323, _tmp$2324, _tmp$2325, _tmp$2326, _tmp$2327, _tmp$2328, _tmp$2329, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2599, _tmp$2330, _tmp$2331, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$260, 0, _bind_len$260)), "Tomahawk", "https://en.wikipedia.org/wiki/Tomahawk_(missile)", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2333 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(72894);
const _tmp$2334 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(12000);
const _p$132 = 658;
const _tmp$2335 = _p$132 > 32767 ? 32767 : _p$132;
const _tmp$2336 = Math.fround(2.85);
const _tmp$2337 = Math.fround(0.4);
const _tmp$2338 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2339 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2340 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2341 = Math.fround(1.4389666);
const _tmp$2342 = Math.fround(20.848293);
const _tmp$2343 = Math.fround(0.5620244);
const _tmp$2344 = Math.fround(0);
const _tmp$2345 = Math.fround(0);
const _tmp$2346 = Math.fround(0);
const _tmp$2347 = Math.fround(0);
let _bind_buf$261 = [];
let _bind_len$261 = 0;
const _tmp$2348 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$261, 0, _bind_len$261));
let _bind_buf$262 = [];
let _bind_len$262 = 0;
const _tmp$2349 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$262, 0, _bind_len$262));
let _bind_buf$263 = [];
let _bind_len$263 = 0;
const _tmp$2350 = new _M0TP35azhzx4mk486common10EntityData(6, 31, 4, false, false, false, _tmp$2333, _tmp$2334, _tmp$2335, _tmp$2336, _tmp$2337, _tmp$2338, _tmp$2339, _tmp$2340, _tmp$2341, _tmp$2342, _tmp$2343, _tmp$2344, _tmp$2345, _tmp$2346, _tmp$2347, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2603, _tmp$2348, _tmp$2349, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$263, 0, _bind_len$263)), "Torped 45", "https://en.wikipedia.org/wiki/Torped_45", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2351 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(64655);
const _tmp$2352 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(8000);
const _p$133 = 742;
const _tmp$2353 = _p$133 > 32767 ? 32767 : _p$133;
const _tmp$2354 = Math.fround(7.2);
const _tmp$2355 = Math.fround(0.533);
const _tmp$2356 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2357 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2358 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2359 = Math.fround(3.6098506);
const _tmp$2360 = Math.fround(8.310593);
const _tmp$2361 = Math.fround(1.075218);
const _tmp$2362 = Math.fround(0);
const _tmp$2363 = Math.fround(0);
const _tmp$2364 = Math.fround(0);
const _tmp$2365 = Math.fround(0);
let _bind_buf$264 = [];
let _bind_len$264 = 0;
const _tmp$2366 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$264, 0, _bind_len$264));
let _bind_buf$265 = [];
let _bind_len$265 = 0;
const _tmp$2367 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$265, 0, _bind_len$265));
let _bind_buf$266 = [];
let _bind_len$266 = 0;
const _tmp$2368 = new _M0TP35azhzx4mk486common10EntityData(6, 31, 1, false, false, false, _tmp$2351, _tmp$2352, _tmp$2353, _tmp$2354, _tmp$2355, _tmp$2356, _tmp$2357, _tmp$2358, _tmp$2359, _tmp$2360, _tmp$2361, _tmp$2362, _tmp$2363, _tmp$2364, _tmp$2365, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2607, _tmp$2366, _tmp$2367, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$266, 0, _bind_len$266)), "Type 53", "https://en.wikipedia.org/wiki/Type_53_torpedo", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2369 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(4690);
const _tmp$2370 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(16000);
const _p$134 = 19200;
const _tmp$2371 = _p$134 > 32767 ? 32767 : _p$134;
const _tmp$2372 = Math.fround(6.15);
const _tmp$2373 = Math.fround(1.3453125);
const _tmp$2374 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2375 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2376 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2377 = Math.fround(3.1477122);
const _tmp$2378 = Math.fround(9.530731);
const _tmp$2379 = Math.fround(0);
const _tmp$2380 = Math.fround(0);
const _tmp$2381 = Math.fround(0);
const _tmp$2382 = Math.fround(0);
const _tmp$2383 = Math.fround(0);
let _bind_buf$267 = [];
let _bind_len$267 = 0;
const _tmp$2384 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$267, 0, _bind_len$267));
let _bind_buf$268 = [];
let _bind_len$268 = 0;
const _tmp$2385 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$268, 0, _bind_len$268));
let _bind_buf$269 = [];
let _bind_len$269 = 0;
const _tmp$2386 = new _M0TP35azhzx4mk486common10EntityData(6, 24, 4, false, false, false, _tmp$2369, _tmp$2370, _tmp$2371, _tmp$2372, _tmp$2373, _tmp$2374, _tmp$2375, _tmp$2376, _tmp$2377, _tmp$2378, _tmp$2379, _tmp$2380, _tmp$2381, _tmp$2382, _tmp$2383, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2611, _tmp$2384, _tmp$2385, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$269, 0, _bind_len$269)), "Shtorm", "https://en.wikipedia.org/wiki/M-11_Shtorm", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2387 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(3781);
const _tmp$2388 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(16000);
const _p$135 = 32000;
const _tmp$2389 = _p$135 > 32767 ? 32767 : _p$135;
const _tmp$2390 = Math.fround(2.35);
const _tmp$2391 = Math.fround(0.34);
const _tmp$2392 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2393 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2394 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2395 = Math.fround(1.1872342);
const _tmp$2396 = Math.fround(25.268814);
const _tmp$2397 = Math.fround(0);
const _tmp$2398 = Math.fround(0);
const _tmp$2399 = Math.fround(0);
const _tmp$2400 = Math.fround(0);
const _tmp$2401 = Math.fround(0);
let _bind_buf$270 = [];
let _bind_len$270 = 0;
const _tmp$2402 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$270, 0, _bind_len$270));
let _bind_buf$271 = [];
let _bind_len$271 = 0;
const _tmp$2403 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$271, 0, _bind_len$271));
let _bind_buf$272 = [];
let _bind_len$272 = 0;
const _tmp$2404 = new _M0TP35azhzx4mk486common10EntityData(6, 24, 5, false, false, false, _tmp$2387, _tmp$2388, _tmp$2389, _tmp$2390, _tmp$2391, _tmp$2392, _tmp$2393, _tmp$2394, _tmp$2395, _tmp$2396, _tmp$2397, _tmp$2398, _tmp$2399, _tmp$2400, _tmp$2401, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2615, _tmp$2402, _tmp$2403, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$272, 0, _bind_len$272)), "Crotale VT-1", "https://en.wikipedia.org/wiki/Crotale_(missile)", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2405 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(900000);
const _tmp$2406 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(30000);
const _p$136 = 0;
const _tmp$2407 = _p$136 > 32767 ? 32767 : _p$136;
const _tmp$2408 = Math.fround(1.0725);
const _tmp$2409 = Math.fround(1.32);
const _tmp$2410 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2411 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2412 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2413 = Math.fround(0.85039055);
const _tmp$2414 = Math.fround(35.277905);
const _tmp$2415 = Math.fround(1.5);
const _tmp$2416 = Math.fround(0);
const _tmp$2417 = Math.fround(0);
const _tmp$2418 = Math.fround(0);
const _tmp$2419 = Math.fround(0);
let _bind_buf$273 = [];
let _bind_len$273 = 0;
const _tmp$2420 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$273, 0, _bind_len$273));
let _bind_buf$274 = [];
let _bind_len$274 = 0;
const _tmp$2421 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$274, 0, _bind_len$274));
let _bind_buf$275 = [];
let _bind_len$275 = 0;
const _tmp$2422 = new _M0TP35azhzx4mk486common10EntityData(6, 14, 3, false, false, false, _tmp$2405, _tmp$2406, _tmp$2407, _tmp$2408, _tmp$2409, _tmp$2410, _tmp$2411, _tmp$2412, _tmp$2413, _tmp$2414, _tmp$2415, _tmp$2416, _tmp$2417, _tmp$2418, _tmp$2419, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2619, _tmp$2420, _tmp$2421, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$275, 0, _bind_len$275)), "wz. 08/39", "https://pl.wikipedia.org/wiki/Plik:Mina_morska_typu_M_1908-39.jpg", Math.fround(0), Math.fround(0), Math.fround(0));
const _tmp$2423 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(5665);
const _tmp$2424 = _M0MP35azhzx4mk486common5Ticks19from__whole__millis(12000);
const _p$137 = 8481;
const _tmp$2425 = _p$137 > 32767 ? 32767 : _p$137;
const _tmp$2426 = Math.fround(8.1);
const _tmp$2427 = Math.fround(4.11328);
const _tmp$2428 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2429 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2430 = _M0MP35azhzx4mk486common8Altitude19from__whole__meters(0);
const _tmp$2431 = Math.fround(4.542276);
const _tmp$2432 = Math.fround(6.604618);
const _tmp$2433 = Math.fround(0.82166183);
const _tmp$2434 = Math.fround(0);
const _tmp$2435 = Math.fround(0);
const _tmp$2436 = Math.fround(0);
const _tmp$2437 = Math.fround(0);
let _bind_buf$276 = [];
let _bind_len$276 = 0;
const _tmp$2438 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common8ArmamentE(_bind_buf$276, 0, _bind_len$276));
let _bind_buf$277 = [];
let _bind_len$277 = 0;
const _tmp$2439 = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common6TurretE(_bind_buf$277, 0, _bind_len$277));
let _bind_buf$278 = [];
let _bind_len$278 = 0;
var _M0FP35azhzx4mk486common19entity__data__table = [_tmp$18, _tmp$36, _tmp$54, _tmp$72, _tmp$90, _tmp$108, _tmp$126, _tmp$144, _tmp$162, _tmp$179, _tmp$196, _tmp$214, _tmp$231, _tmp$248, _tmp$265, _tmp$282, _tmp$299, _tmp$316, _tmp$333, _tmp$350, _tmp$367, _tmp$385, _tmp$403, _tmp$421, _tmp$438, _tmp$455, _tmp$472, _tmp$490, _tmp$507, _tmp$525, _tmp$542, _tmp$559, _tmp$576, _tmp$594, _tmp$612, _tmp$630, _tmp$648, _tmp$666, _tmp$684, _tmp$702, _tmp$720, _tmp$737, _tmp$754, _tmp$772, _tmp$789, _tmp$806, _tmp$824, _tmp$842, _tmp$860, _tmp$877, _tmp$895, _tmp$912, _tmp$929, _tmp$947, _tmp$965, _tmp$983, _tmp$1001, _tmp$1019, _tmp$1037, _tmp$1055, _tmp$1073, _tmp$1090, _tmp$1108, _tmp$1126, _tmp$1144, _tmp$1162, _tmp$1180, _tmp$1198, _tmp$1216, _tmp$1234, _tmp$1252, _tmp$1270, _tmp$1288, _tmp$1306, _tmp$1324, _tmp$1342, _tmp$1360, _tmp$1378, _tmp$1396, _tmp$1414, _tmp$1432, _tmp$1450, _tmp$1468, _tmp$1486, _tmp$1504, _tmp$1522, _tmp$1540, _tmp$1558, _tmp$1576, _tmp$1594, _tmp$1612, _tmp$1630, _tmp$1648, _tmp$1666, _tmp$1684, _tmp$1702, _tmp$1720, _tmp$1738, _tmp$1756, _tmp$1774, _tmp$1792, _tmp$1810, _tmp$1828, _tmp$1846, _tmp$1864, _tmp$1882, _tmp$1900, _tmp$1918, _tmp$1936, _tmp$1954, _tmp$1972, _tmp$1990, _tmp$2008, _tmp$2026, _tmp$2044, _tmp$2062, _tmp$2080, _tmp$2098, _tmp$2116, _tmp$2134, _tmp$2152, _tmp$2170, _tmp$2188, _tmp$2206, _tmp$2224, _tmp$2242, _tmp$2260, _tmp$2278, _tmp$2296, _tmp$2314, _tmp$2332, _tmp$2350, _tmp$2368, _tmp$2386, _tmp$2404, _tmp$2422, new _M0TP35azhzx4mk486common10EntityData(6, 16, 5, false, false, false, _tmp$2423, _tmp$2424, _tmp$2425, _tmp$2426, _tmp$2427, _tmp$2428, _tmp$2429, _tmp$2430, _tmp$2431, _tmp$2432, _tmp$2433, _tmp$2434, _tmp$2435, _tmp$2436, _tmp$2437, _M0FP35azhzx4mk486common19entity__data__tableN6recordS2623, _tmp$2438, _tmp$2439, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGRP35azhzx4mk486common7ExhaustE(_bind_buf$278, 0, _bind_len$278)), "YJ-18", "https://en.wikipedia.org/wiki/YJ-18", Math.fround(0), Math.fround(0), Math.fround(0))];
var _M0FP35azhzx4mk486common9fast__cosN8half__piS3452 = Math.fround(1.5707964);
var _M0FP35azhzx4mk486common9fast__cosN24half__pi__minus__two__piS3453 = Math.fround(-4.712389);
var _M0FP35azhzx4mk486common13altitude__lutN7_2abindS1725 = [-128, -115, -100, -50, -20, -5, -2, -1, 0, 1, 2, 5, 20, 50, 100, 115, 127];
var _M0FP35azhzx4mk486common13altitude__lut = _M0MPC15array10FixedArray11from__arrayGiE(new _M0TPB9ArrayViewGiE(_M0FP35azhzx4mk486common13altitude__lutN7_2abindS1725, 0, 17));
var _M0FP35azhzx4mk483sim18soft__area__borderN5tupleS4037 = { _0: Math.fround(1250), _1: false };
var _M0FP35azhzx4mk483sim18soft__area__borderN5tupleS4038 = { _0: Math.fround(1250), _1: true };
var _M0MP35azhzx4mk483sim6Entity3newN7_2abindS4290 = new _M0TP35azhzx4mk483sim8EntityId(2147483647);
var _M0MP35azhzx4mk483sim5World14spawn__staticsN6constrS4320 = 55;
var _M0MP35azhzx4mk483sim5World14spawn__staticsN6constrS4321 = 60;
var _M0MP35azhzx4mk483sim5World14spawn__staticsN6constrS4322 = 61;
var _M0MP35azhzx4mk483sim5World23spawn__here__or__nearbyN5tupleS4261 = { _0: 128, _1: Math.fround(4) };
var _M0MP35azhzx4mk483sim5World23spawn__here__or__nearbyN5tupleS4262 = { _0: 1024, _1: Math.fround(6) };
var _M0MP35azhzx4mk483sim5World23spawn__here__or__nearbyN5tupleS4263 = { _0: 8, _1: Math.fround(4) };
var _M0FP35azhzx4mk483sim22maybe__damage__terrainN11min__amountS4658 = Math.fround(0.7);
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP35azhzx4mk483sim20strict__area__borderN5tupleS5007 = { _0: Math.fround(1250), _1: true };
var _M0FP35azhzx4mk483sim20strict__area__borderN6constrS5008 = _M0FP35azhzx4mk483sim20strict__area__borderN5tupleS5007;
var _M0FP35azhzx4mk483sim20strict__area__borderN5tupleS5009 = { _0: Math.fround(1250), _1: false };
var _M0FP35azhzx4mk483sim20strict__area__borderN6constrS5010 = _M0FP35azhzx4mk483sim20strict__area__borderN5tupleS5009;
var _M0FPC14math4powfN2bpS3920 = [Math.fround(1), Math.fround(1.5)];
var _M0FPC14math4powfN5dp__hS3921 = [Math.fround(0), Math.fround(0.58496094)];
var _M0FPC14math4powfN5dp__lS3922 = [Math.fround(0), Math.fround(1.5632208e-06)];
var _M0FPC14math4powfN4hugeS3923 = Math.fround(1e+30);
var _M0FPC14math4powfN4tinyS3924 = Math.fround(1e-30);
var _M0FPC14math4powfN2cpS3925 = Math.fround(0.9617967);
var _M0FPC14math4powfN5cp__hS3926 = Math.fround(0.96191406);
var _M0FPC14math4powfN5cp__lS3927 = Math.fround(-0.000117368574);
var _M0FPC14math4powfN3lg2S3928 = Math.fround(0.6931472);
var _M0FPC14math4powfN6lg2__hS3929 = Math.fround(0.69314575);
var _M0FPC14math4powfN6lg2__lS3930 = Math.fround(1.4286065e-06);
var _M0FPC14math4powfN3ovtS3931 = Math.fround(4.2995666e-08);
var _M0FPC14math4powfN5ivln2S3932 = Math.fround(1.442695);
var _M0FPC14math4powfN8ivln2__hS3933 = Math.fround(1.442688);
var _M0FPC14math4powfN8ivln2__lS3934 = Math.fround(7.0526075e-06);
var _M0FPC14math4powfN2l1S3935 = Math.fround(0.6);
var _M0FPC14math4powfN2l2S3936 = Math.fround(0.42857143);
var _M0FPC14math4powfN2l3S3937 = Math.fround(0.33333334);
var _M0FPC14math4powfN2l4S3938 = Math.fround(0.27272812);
var _M0FPC14math4powfN2l5S3939 = Math.fround(0.23066075);
var _M0FPC14math4powfN2l6S3940 = Math.fround(0.20697501);
var _M0FPC14math4powfN2p1S3941 = Math.fround(0.16666667);
var _M0FPC14math4powfN2p2S3942 = Math.fround(-0.0027777778);
var _M0FPC14math4powfN2p3S3943 = Math.fround(6.613756e-05);
var _M0FPC14math4powfN2p4S3944 = Math.fround(-1.6533902e-06);
var _M0FPC14math4powfN2p5S3945 = Math.fround(4.138137e-08);
var _M0FPC14math4powfN5two24S3946 = Math.fround(16777216);
var _M0MP35azhzx4mk483sim5World7physicsN14barrel__radiusS5057 = Math.fround(120);
var _M0IPC15float5FloatPB4Show10to__stringN6constrS1697 = 1;
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3980 = { _0: 0, _1: 0, _2: 0, _3: 0 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3981 = { _0: 1, _1: 1, _2: -0.577350269189626, _3: -0.577350269189626 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3982 = { _0: -1, _1: 0, _2: 0.788675134594813, _3: -0.211324865405187 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3983 = { _0: 0, _1: -1, _2: -0.211324865405187, _3: 0.788675134594813 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3984 = { _0: 0, _1: 0, _2: 0, _3: 0 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3985 = { _0: 1, _1: 1, _2: -0.577350269189626, _3: -0.577350269189626 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3986 = { _0: 0, _1: 1, _2: 0.211324865405187, _3: -0.788675134594813 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3987 = { _0: 1, _1: 0, _2: -0.788675134594813, _3: 0.211324865405187 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3988 = { _0: 0, _1: 0, _2: 0, _3: 0 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3989 = { _0: 1, _1: 1, _2: -0.577350269189626, _3: -0.577350269189626 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3990 = { _0: 1, _1: 0, _2: -0.788675134594813, _3: 0.211324865405187 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3991 = { _0: 0, _1: -1, _2: -0.211324865405187, _3: 0.788675134594813 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3992 = { _0: 0, _1: 0, _2: 0, _3: 0 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3993 = { _0: 1, _1: 1, _2: -0.577350269189626, _3: -0.577350269189626 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3994 = { _0: 2, _1: 1, _2: -1.36602540378443904, _3: -0.366025403784439041 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3995 = { _0: 1, _1: 0, _2: -0.788675134594813, _3: 0.211324865405187 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3996 = { _0: 0, _1: 0, _2: 0, _3: 0 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3997 = { _0: 1, _1: 1, _2: -0.577350269189626, _3: -0.577350269189626 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3998 = { _0: -1, _1: 0, _2: 0.788675134594813, _3: -0.211324865405187 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3999 = { _0: 0, _1: 1, _2: 0.211324865405187, _3: -0.788675134594813 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4000 = { _0: 0, _1: 0, _2: 0, _3: 0 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4001 = { _0: 1, _1: 1, _2: -0.577350269189626, _3: -0.577350269189626 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4002 = { _0: 0, _1: 1, _2: 0.211324865405187, _3: -0.788675134594813 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4003 = { _0: 1, _1: 2, _2: -0.366025403784439041, _3: -1.36602540378443904 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4004 = { _0: 0, _1: 0, _2: 0, _3: 0 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4005 = { _0: 1, _1: 1, _2: -0.577350269189626, _3: -0.577350269189626 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4006 = { _0: 1, _1: 0, _2: -0.788675134594813, _3: 0.211324865405187 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4007 = { _0: 0, _1: 1, _2: 0.211324865405187, _3: -0.788675134594813 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4008 = { _0: 0, _1: 0, _2: 0, _3: 0 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4009 = { _0: 1, _1: 1, _2: -0.577350269189626, _3: -0.577350269189626 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4010 = { _0: 2, _1: 1, _2: -1.36602540378443904, _3: -0.366025403784439041 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4011 = { _0: 1, _1: 2, _2: -0.366025403784439041, _3: -1.36602540378443904 };
var _M0FP35azhzx4mk483sim19lattice__lookup__2dN7_2abindS4012 = [_M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3980, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3981, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3982, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3983, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3984, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3985, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3986, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3987, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3988, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3989, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3990, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3991, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3992, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3993, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3994, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3995, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3996, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3997, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3998, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS3999, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4000, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4001, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4002, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4003, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4004, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4005, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4006, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4007, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4008, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4009, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4010, _M0FP35azhzx4mk483sim19lattice__lookup__2dN5tupleS4011];
var _M0FP35azhzx4mk483sim19lattice__lookup__2d = _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(new _M0TPB9ArrayViewGUiiddEE(_M0FP35azhzx4mk483sim19lattice__lookup__2dN7_2abindS4012, 0, 32));
var _M0FP35azhzx4mk483sim23permutation__table__newN7_2abindS5467 = [195911405, 195911405, 195911405, 195911405];
var _M0FP35azhzx4mk483sim14super__simplex = _M0MP35azhzx4mk483sim12SuperSimplex3new();
var _M0FP35azhzx4mk483sim16clamp__to__rangeN6constrS5206 = new _M0DTP35azhzx4mk483sim11RangeResult3Err("outside maximum range");
var _M0MP35azhzx4mk483sim5World11apply__fireN6constrS5217 = "quit";
var _M0MP35azhzx4mk483sim5World11apply__fireN6constrS5218 = "cannot fire right after upgrading";
var _M0MP35azhzx4mk483sim5World11apply__fireN6constrS5219 = "armament index out of bounds";
var _M0MP35azhzx4mk483sim5World11apply__fireN6constrS5220 = "armament not yet reloaded";
var _M0MP35azhzx4mk483sim5World11apply__fireN6constrS5221 = "cannot fire while surfacing as a boat";
var _M0MP35azhzx4mk483sim5World11apply__fireN6constrS5222 = "invalid turret azimuth";
var _M0MP35azhzx4mk483sim5World11apply__fireN6constrS5223 = "cannot deposit without aim target";
var _M0MP35azhzx4mk483sim5World11apply__fireN6constrS5224 = "failed to fire from current location";
var _M0MP35azhzx4mk483sim5World11apply__fireN6constrS5225 = "cannot fire while not alive";
var _M0MP35azhzx4mk483sim5World11apply__fireN16depositor__rangeS5226 = Math.fround(60);
var _M0MP35azhzx4mk483sim5World10apply__payN6constrS5274 = "quit";
var _M0MP35azhzx4mk483sim5World10apply__payN6constrS5275 = "cannot pay while not alive and aiming";
var _M0MP35azhzx4mk483sim5World10apply__payN6constrS5276 = "insufficient funds";
var _M0MP35azhzx4mk483sim5World14apply__controlN6constrS5296 = "quit";
var _M0MP35azhzx4mk483sim5World14apply__controlN6constrS5297 = "float not finite";
var _M0MP35azhzx4mk483sim5World14apply__controlN6constrS5298 = "cannot control while not alive";
var _M0MP35azhzx4mk483sim5World14apply__upgradeN6constrS5376 = "quit";
var _M0MP35azhzx4mk483sim5World14apply__upgradeN6constrS5377 = "cannot upgrade to provided entity type";
var _M0MP35azhzx4mk483sim5World14apply__upgradeN6constrS5378 = "cannot upgrade outside the correct area";
var _M0MP35azhzx4mk483sim5World14apply__upgradeN6constrS5379 = "cannot upgrade while not alive";
var _M0MPC16string6String4trimN6recordS1015 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FP35azhzx4mk483sim15sanitize__aliasN6constrS5325 = 40;
var _M0MP35azhzx4mk483sim5World12apply__spawnN6constrS5329 = "cannot spawn while already alive or quitting";
var _M0MP35azhzx4mk483sim5World12apply__spawnN6constrS5330 = "cannot spawn as given entity type";
var _M0MP35azhzx4mk483sim5World12apply__spawnN6constrS5331 = "unable to spawn this type of boat";
var _M0MP35azhzx4mk483sim5World12apply__spawnN6constrS5332 = "failed to find enough space to spawn";
var _M0MP35azhzx4mk483sim5World14apply__commandN6constrS5389 = "player not found";
var _M0FP35azhzx4mk483web5startN6constrS5782 = "Player";
var _M0FP35azhzx4mk483web5startN10spawn__cmdS5783 = new _M0TP35azhzx4mk483sim12SpawnCommand(_M0FP35azhzx4mk483web5startN6constrS5782, 21);
var _M0FP35azhzx4mk483web5startN6constrS5784 = new _M0DTP35azhzx4mk483sim7Command8CmdSpawn(_M0FP35azhzx4mk483web5startN10spawn__cmdS5783);
function _M0FPB13consume4__acc(acc, input) {
  const _p$138 = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p$138 << 17 | (_p$138 >>> 15 | 0), 668265263) | 0;
}
function _M0MPB6Hasher8consume4(self, input) {
  self.acc = _M0FPB13consume4__acc(self.acc, input);
}
function _M0MPB6Hasher13combine__uint(self, value) {
  self.acc = (self.acc >>> 0) + (4 >>> 0) | 0;
  _M0MPB6Hasher8consume4(self, value);
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim6EntityEEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp$2440 = 0;
    while (true) {
      const i = _tmp$2440;
      if (i < len) {
        const _tmp$2441 = dst_offset + i | 0;
        const _tmp$2442 = src_offset + i | 0;
        if (_tmp$2441 >>> 0 < dst.length) {
          dst[_tmp$2441] = _tmp$2442 >>> 0 < src.length ? src[_tmp$2442] : $oob();
        } else {
          $oob();
        }
        _tmp$2440 = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp$2440 = len - 1 | 0;
    let _tmp$2441 = len > 0;
    while (true) {
      const i = _tmp$2440;
      const _more = _tmp$2441;
      if (_more) {
        const _tmp$2442 = dst_offset + i | 0;
        const _tmp$2443 = src_offset + i | 0;
        if (_tmp$2442 >>> 0 < dst.length) {
          dst[_tmp$2442] = _tmp$2443 >>> 0 < src.length ? src[_tmp$2443] : $oob();
        } else {
          $oob();
        }
        _tmp$2440 = i - 1 | 0;
        _tmp$2441 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp$2440 = 0;
    while (true) {
      const i = _tmp$2440;
      if (i < len) {
        const _tmp$2441 = dst_offset + i | 0;
        const _tmp$2442 = src_offset + i | 0;
        if (_tmp$2441 >>> 0 < dst.length) {
          dst[_tmp$2441] = _tmp$2442 >>> 0 < src.length ? src[_tmp$2442] : $oob();
        } else {
          $oob();
        }
        _tmp$2440 = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp$2440 = len - 1 | 0;
    let _tmp$2441 = len > 0;
    while (true) {
      const i = _tmp$2440;
      const _more = _tmp$2441;
      if (_more) {
        const _tmp$2442 = dst_offset + i | 0;
        const _tmp$2443 = src_offset + i | 0;
        if (_tmp$2442 >>> 0 < dst.length) {
          dst[_tmp$2442] = _tmp$2443 >>> 0 < src.length ? src[_tmp$2443] : $oob();
        } else {
          $oob();
        }
        _tmp$2440 = i - 1 | 0;
        _tmp$2441 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP35azhzx4mk486common10EntityTypeEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp$2440 = 0;
    while (true) {
      const i = _tmp$2440;
      if (i < len) {
        const _tmp$2441 = dst_offset + i | 0;
        const _tmp$2442 = src_offset + i | 0;
        if (_tmp$2441 >>> 0 < dst.length) {
          dst[_tmp$2441] = _tmp$2442 >>> 0 < src.length ? src[_tmp$2442] : $oob();
        } else {
          $oob();
        }
        _tmp$2440 = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp$2440 = len - 1 | 0;
    let _tmp$2441 = len > 0;
    while (true) {
      const i = _tmp$2440;
      const _more = _tmp$2441;
      if (_more) {
        const _tmp$2442 = dst_offset + i | 0;
        const _tmp$2443 = src_offset + i | 0;
        if (_tmp$2442 >>> 0 < dst.length) {
          dst[_tmp$2442] = _tmp$2443 >>> 0 < src.length ? src[_tmp$2443] : $oob();
        } else {
          $oob();
        }
        _tmp$2440 = i - 1 | 0;
        _tmp$2441 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP35azhzx4mk486common5AngleEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp$2440 = 0;
    while (true) {
      const i = _tmp$2440;
      if (i < len) {
        const _tmp$2441 = dst_offset + i | 0;
        const _tmp$2442 = src_offset + i | 0;
        if (_tmp$2441 >>> 0 < dst.length) {
          dst[_tmp$2441] = _tmp$2442 >>> 0 < src.length ? src[_tmp$2442] : $oob();
        } else {
          $oob();
        }
        _tmp$2440 = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp$2440 = len - 1 | 0;
    let _tmp$2441 = len > 0;
    while (true) {
      const i = _tmp$2440;
      const _more = _tmp$2441;
      if (_more) {
        const _tmp$2442 = dst_offset + i | 0;
        const _tmp$2443 = src_offset + i | 0;
        if (_tmp$2442 >>> 0 < dst.length) {
          dst[_tmp$2442] = _tmp$2443 >>> 0 < src.length ? src[_tmp$2443] : $oob();
        } else {
          $oob();
        }
        _tmp$2440 = i - 1 | 0;
        _tmp$2441 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGyEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp$2440 = 0;
    while (true) {
      const i = _tmp$2440;
      if (i < len) {
        const _tmp$2441 = dst_offset + i | 0;
        const _tmp$2442 = src_offset + i | 0;
        if (_tmp$2441 >>> 0 < dst.length) {
          dst[_tmp$2441] = _tmp$2442 >>> 0 < src.length ? src[_tmp$2442] : $oob();
        } else {
          $oob();
        }
        _tmp$2440 = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp$2440 = len - 1 | 0;
    let _tmp$2441 = len > 0;
    while (true) {
      const i = _tmp$2440;
      const _more = _tmp$2441;
      if (_more) {
        const _tmp$2442 = dst_offset + i | 0;
        const _tmp$2443 = src_offset + i | 0;
        if (_tmp$2442 >>> 0 < dst.length) {
          dst[_tmp$2442] = _tmp$2443 >>> 0 < src.length ? src[_tmp$2443] : $oob();
        } else {
          $oob();
        }
        _tmp$2440 = i - 1 | 0;
        _tmp$2441 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP35azhzx4mk486common5TicksEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp$2440 = 0;
    while (true) {
      const i = _tmp$2440;
      if (i < len) {
        const _tmp$2441 = dst_offset + i | 0;
        const _tmp$2442 = src_offset + i | 0;
        if (_tmp$2441 >>> 0 < dst.length) {
          dst[_tmp$2441] = _tmp$2442 >>> 0 < src.length ? src[_tmp$2442] : $oob();
        } else {
          $oob();
        }
        _tmp$2440 = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp$2440 = len - 1 | 0;
    let _tmp$2441 = len > 0;
    while (true) {
      const i = _tmp$2440;
      const _more = _tmp$2441;
      if (_more) {
        const _tmp$2442 = dst_offset + i | 0;
        const _tmp$2443 = src_offset + i | 0;
        if (_tmp$2442 >>> 0 < dst.length) {
          dst[_tmp$2442] = _tmp$2443 >>> 0 < src.length ? src[_tmp$2443] : $oob();
        } else {
          $oob();
        }
        _tmp$2440 = i - 1 | 0;
        _tmp$2441 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGyEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGRP35azhzx4mk486common5TicksE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP35azhzx4mk486common5TicksEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGRP35azhzx4mk483sim6EntityE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim6EntityEEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGRP35azhzx4mk486common10EntityTypeE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP35azhzx4mk486common10EntityTypeEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGRP35azhzx4mk486common5AngleE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP35azhzx4mk486common5AngleEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Uint8Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP35azhzx4mk486common5TicksE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP35azhzx4mk486common5TicksE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP35azhzx4mk483sim6EntityE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP35azhzx4mk483sim6EntityE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP35azhzx4mk486common10EntityTypeE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP35azhzx4mk486common10EntityTypeE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP35azhzx4mk486common5AngleE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP35azhzx4mk486common5AngleE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(self, obj) {
  const _p$138 = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
  _p$138.method_table.method_2(_p$138.self, obj);
}
function _M0MPB13StringBuilder13write__objectGcE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGcE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGyE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp$2440;
  if (allocate_len >= 0) {
    let _tmp$2441;
    if (len >= 0) {
      let _tmp$2442;
      const _p$138 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$138 - len | 0)) {
        _tmp$2442 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$2442 = false;
      }
      _tmp$2441 = _tmp$2442;
    } else {
      _tmp$2441 = false;
    }
    _tmp$2440 = _tmp$2441;
  } else {
    _tmp$2440 = false;
  }
  if (_tmp$2440) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$138 = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p$138}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$139 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$139}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$140 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$140}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$141 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$141}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$142 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$142}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP35azhzx4mk486common5TicksE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp$2440;
  if (allocate_len >= 0) {
    let _tmp$2441;
    if (len >= 0) {
      let _tmp$2442;
      const _p$138 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$138 - len | 0)) {
        _tmp$2442 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$2442 = false;
      }
      _tmp$2441 = _tmp$2442;
    } else {
      _tmp$2441 = false;
    }
    _tmp$2440 = _tmp$2441;
  } else {
    _tmp$2440 = false;
  }
  if (_tmp$2440) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP35azhzx4mk486common5TicksE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$138 = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p$138}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$139 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$139}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$140 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$140}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$141 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$141}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$142 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$142}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP35azhzx4mk483sim6EntityE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp$2440;
  if (allocate_len >= 0) {
    let _tmp$2441;
    if (len >= 0) {
      let _tmp$2442;
      const _p$138 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$138 - len | 0)) {
        _tmp$2442 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$2442 = false;
      }
      _tmp$2441 = _tmp$2442;
    } else {
      _tmp$2441 = false;
    }
    _tmp$2440 = _tmp$2441;
  } else {
    _tmp$2440 = false;
  }
  if (_tmp$2440) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP35azhzx4mk483sim6EntityE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$138 = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p$138}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$139 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$139}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$140 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$140}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$141 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$141}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$142 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$142}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp$2440;
  if (allocate_len >= 0) {
    let _tmp$2441;
    if (len >= 0) {
      let _tmp$2442;
      const _p$138 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$138 - len | 0)) {
        _tmp$2442 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$2442 = false;
      }
      _tmp$2441 = _tmp$2442;
    } else {
      _tmp$2441 = false;
    }
    _tmp$2440 = _tmp$2441;
  } else {
    _tmp$2440 = false;
  }
  if (_tmp$2440) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$138 = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p$138}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$139 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$139}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$140 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$140}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$141 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$141}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$142 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$142}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP35azhzx4mk486common10EntityTypeE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp$2440;
  if (allocate_len >= 0) {
    let _tmp$2441;
    if (len >= 0) {
      let _tmp$2442;
      const _p$138 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$138 - len | 0)) {
        _tmp$2442 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$2442 = false;
      }
      _tmp$2441 = _tmp$2442;
    } else {
      _tmp$2441 = false;
    }
    _tmp$2440 = _tmp$2441;
  } else {
    _tmp$2440 = false;
  }
  if (_tmp$2440) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP35azhzx4mk486common10EntityTypeE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$138 = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p$138}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$139 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$139}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$140 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$140}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$141 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$141}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$142 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$142}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP35azhzx4mk486common5AngleE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp$2440;
  if (allocate_len >= 0) {
    let _tmp$2441;
    if (len >= 0) {
      let _tmp$2442;
      const _p$138 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$138 - len | 0)) {
        _tmp$2442 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$2442 = false;
      }
      _tmp$2441 = _tmp$2442;
    } else {
      _tmp$2441 = false;
    }
    _tmp$2440 = _tmp$2441;
  } else {
    _tmp$2440 = false;
  }
  if (_tmp$2440) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP35azhzx4mk486common5AngleE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$138 = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p$138}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$139 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$139}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$140 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$140}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$141 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$141}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$142 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$142}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPB6Hasher12combine__int(self, value) {
  _M0MPB6Hasher13combine__uint(self, value);
}
function _M0MPB6Hasher7combineGRP35azhzx4mk483sim8PlayerIdE(self, value) {
  _M0IP35azhzx4mk483sim8PlayerIdPB4Hash13hash__combine(value, self);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk486common5TicksE(x, y) {
  return !(x === y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk483sim8SectorIdE(x, y) {
  return !(x.x === y.x && x.y === y.y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk486common4Vec2E(x, y) {
  return !(x.x === y.x && x.y === y.y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk486common10EntityTypeE(x, y) {
  return !_M0IP35azhzx4mk486common10EntityTypePB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk483sim5FlagsE(x, y) {
  return !(x.left_game === y.left_game && x.left_populated_team === y.left_populated_team && x.upgraded === y.upgraded);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk486common5AngleE(x, y) {
  return !(x === y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk486common13RelativeCoordE(x, y) {
  return !(x.x === y.x && x.y === y.y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk486common10EntityKindE(x, y) {
  return !_M0IP35azhzx4mk486common10EntityKindPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB7Compare2ltGRP35azhzx4mk486common5TicksE(x, y) {
  return $compare_int(x, y) < 0;
}
function _M0IP016_24default__implPB7Compare2ltGRP35azhzx4mk486common8AltitudeE(x, y) {
  return $compare_int(x, y) < 0;
}
function _M0IP016_24default__implPB7Compare2ltGRP35azhzx4mk486common5AngleE(x, y) {
  return $compare_int(x, y) < 0;
}
function _M0IP016_24default__implPB7Compare2ltGRP35azhzx4mk486common13RelativeCoordE(x, y) {
  return _M0IP35azhzx4mk486common13RelativeCoordPB7Compare7compare(x, y) < 0;
}
function _M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common5TicksE(x, y) {
  return $compare_int(x, y) > 0;
}
function _M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common8AltitudeE(x, y) {
  return $compare_int(x, y) > 0;
}
function _M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common5AngleE(x, y) {
  return $compare_int(x, y) > 0;
}
function _M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common13RelativeCoordE(x, y) {
  return _M0IP35azhzx4mk486common13RelativeCoordPB7Compare7compare(x, y) > 0;
}
function _M0IP016_24default__implPB7Compare2leGRP35azhzx4mk486common8AltitudeE(x, y) {
  return $compare_int(x, y) <= 0;
}
function _M0IP016_24default__implPB7Compare2leGRP35azhzx4mk486common5AngleE(x, y) {
  return $compare_int(x, y) <= 0;
}
function _M0IP016_24default__implPB7Compare2geGRP35azhzx4mk486common8AltitudeE(x, y) {
  return $compare_int(x, y) >= 0;
}
function _M0IP016_24default__implPB7Compare2geGRP35azhzx4mk486common13RelativeCoordE(x, y) {
  return _M0IP35azhzx4mk486common13RelativeCoordPB7Compare7compare(x, y) >= 0;
}
function _M0MPB6Hasher14Hasher_2einner(seed) {
  return new _M0TPB6Hasher((seed >>> 0) + (374761393 >>> 0) | 0);
}
function _M0MPB6Hasher6Hasher(seed$46$opt) {
  let seed;
  if (seed$46$opt === undefined) {
    seed = _M0FPB4seed;
  } else {
    const _Some = seed$46$opt;
    seed = _Some;
  }
  return _M0MPB6Hasher14Hasher_2einner(seed);
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0MPB6Hasher8finalize(self) {
  return _M0FPB13finalize__acc(self.acc);
}
function _M0IP016_24default__implPB4Hash4hashGRP35azhzx4mk483sim8PlayerIdE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGRP35azhzx4mk483sim8PlayerIdE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp$2440;
      const _p$138 = self.charCodeAt(start);
      if (_p$138 >= 56320 && _p$138 <= 57343) {
        const _p$139 = self.charCodeAt(start - 1 | 0);
        _tmp$2440 = _p$139 >= 55296 && _p$139 <= 56319;
      } else {
        _tmp$2440 = false;
      }
      if (_tmp$2440) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp$2440;
        const _p$138 = self.charCodeAt(_e);
        if (_p$138 >= 56320 && _p$138 <= 57343) {
          const _p$139 = self.charCodeAt(_e - 1 | 0);
          _tmp$2440 = _p$139 >= 55296 && _p$139 <= 56319;
        } else {
          _tmp$2440 = false;
        }
        if (_tmp$2440) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGcE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC14char4CharPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0MPB4Iter4nextGRP35azhzx4mk483sim8SectorIdE(self) {
  const _func = self.f;
  const result = _func();
  const _bind$108 = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS553GRP35azhzx4mk483sim8SectorIdE;
  } else {
    if (_bind$108 === undefined) {
    } else {
      const _Some = _bind$108;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS552GRP35azhzx4mk483sim8SectorIdE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC14uint4UInt18to__string_2einner(self, radix) {
  return _M0FPB20uint__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGRP35azhzx4mk483sim8SectorIdE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS564GRP35azhzx4mk483sim8SectorIdE;
  }
  return new _M0TPB4IterGRP35azhzx4mk483sim8SectorIdE(f, size_hint$2);
}
function _M0MPC15array10FixedArray5makeiGRP35azhzx4mk483sim6SectorE(length, value) {
  if (length <= 0) {
    return [];
  } else {
    const array = $make_array_len_and_init(length, value(0));
    let _tmp$2440 = 1;
    while (true) {
      const i = _tmp$2440;
      if (i < length) {
        if (i >>> 0 < array.length) {
          array[i] = value(i);
        } else {
          $oob();
        }
        _tmp$2440 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return array;
  }
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp$2440 = end_offset;
  let _tmp$2441 = 0;
  while (true) {
    const utf16_offset = _tmp$2440;
    const char_count = _tmp$2441;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp$2440 = utf16_offset - 2 | 0;
        _tmp$2441 = char_count + 1 | 0;
        continue;
      } else {
        _tmp$2440 = utf16_offset - 1 | 0;
        _tmp$2441 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp$2440 = start_offset;
    let _tmp$2441 = 0;
    while (true) {
      const utf16_offset = _tmp$2440;
      const char_count = _tmp$2441;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp$2440 = utf16_offset + 2 | 0;
          _tmp$2441 = char_count + 1 | 0;
          continue;
        } else {
          _tmp$2440 = utf16_offset + 1 | 0;
          _tmp$2441 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0MPC16string6String8find__by(self, pred) {
  const _p$138 = new _M0TPC16string10StringView(self, 0, self.length);
  const _p$139 = _p$138.str;
  const _p$140 = _p$138.start;
  const _p$141 = _p$138.end;
  let _tmp$2440 = _p$140;
  let _tmp$2441 = 0;
  while (true) {
    const _p$142 = _tmp$2440;
    const _p$143 = _tmp$2441;
    if (_p$142 < _p$141) {
      let _p$144;
      let _p$145;
      _L: {
        const _p$146 = _p$139.charCodeAt(_p$142);
        if (_p$146 >= 55296 && _p$146 <= 56319 && (_p$142 + 1 | 0) < _p$141) {
          const _p$147 = _p$139.charCodeAt(_p$142 + 1 | 0);
          if (_p$147 >= 56320 && _p$147 <= 57343) {
            const _tmp$2442 = _p$142 + 2 | 0;
            const _p$148 = (((Math.imul(_p$146 - 55296 | 0, 1024) | 0) + _p$147 | 0) - 56320 | 0) + 65536 | 0;
            _p$144 = _tmp$2442;
            _p$145 = _p$148;
            break _L;
          } else {
            const _tmp$2442 = _p$142 + 1 | 0;
            const _p$148 = _p$146;
            _p$144 = _tmp$2442;
            _p$145 = _p$148;
            break _L;
          }
        } else {
          const _tmp$2442 = _p$142 + 1 | 0;
          const _p$147 = _p$146;
          _p$144 = _tmp$2442;
          _p$145 = _p$147;
          break _L;
        }
      }
      if (pred(_p$145)) {
        return _p$143;
      }
      _tmp$2440 = _p$144;
      const _p$146 = _p$145;
      _tmp$2441 = _p$143 + (_p$146 <= 65535 ? 1 : 2) | 0;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0MPC15array5Array13Array_2einnerGRP35azhzx4mk483sim8SectorIdE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGRP35azhzx4mk483sim8SectorIdE([], 0) : new _M0TPB5ArrayGRP35azhzx4mk483sim8SectorIdE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp$2440 = start;
  while (true) {
    const space = _tmp$2440;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp$2440 = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGyE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGRP35azhzx4mk486common5TicksE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGRP35azhzx4mk483sim6EntityE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGRP35azhzx4mk486common10EntityTypeE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGRP35azhzx4mk486common5AngleE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGyE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = new Uint8Array([]);
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGyE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGRP35azhzx4mk486common5TicksE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP35azhzx4mk486common5TicksE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGRP35azhzx4mk483sim6EntityE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP35azhzx4mk483sim6EntityE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGRP35azhzx4mk486common10EntityTypeE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP35azhzx4mk486common10EntityTypeE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGRP35azhzx4mk486common5AngleE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP35azhzx4mk486common5AngleE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGyE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGyE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGyE(self, new_cap);
}
function _M0MPC15array5Array7reallocGRP35azhzx4mk486common5TicksE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP35azhzx4mk486common5TicksE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP35azhzx4mk486common5TicksE(self, new_cap);
}
function _M0MPC15array5Array7reallocGRP35azhzx4mk483sim6EntityE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP35azhzx4mk483sim6EntityE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP35azhzx4mk483sim6EntityE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array7reallocGRP35azhzx4mk486common10EntityTypeE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP35azhzx4mk486common10EntityTypeE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP35azhzx4mk486common10EntityTypeE(self, new_cap);
}
function _M0MPC15array5Array7reallocGRP35azhzx4mk486common5AngleE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP35azhzx4mk486common5AngleE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP35azhzx4mk486common5AngleE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP35azhzx4mk483sim6EntityE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGyE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGyE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGRP35azhzx4mk486common5TicksE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP35azhzx4mk486common5TicksE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGRP35azhzx4mk486common10EntityTypeE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP35azhzx4mk486common10EntityTypeE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGRP35azhzx4mk486common5AngleE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP35azhzx4mk486common5AngleE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp$2440 = start;
  while (true) {
    const i = _tmp$2440;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp$2440 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind$108 = chars.str;
  const _bind$109 = chars.start;
  const _bind$110 = chars.end;
  let _tmp$2440 = _bind$109;
  while (true) {
    const _string_index = _tmp$2440;
    if (_string_index < _bind$110) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$111 = _bind$108.charCodeAt(_string_index);
        if (_bind$111 >= 55296 && _bind$111 <= 56319 && (_string_index + 1 | 0) < _bind$110) {
          const _bind$112 = _bind$108.charCodeAt(_string_index + 1 | 0);
          if (_bind$112 >= 56320 && _bind$112 <= 57343) {
            const _tmp$2441 = _string_index + 2 | 0;
            const _p$138 = (((Math.imul(_bind$111 - 55296 | 0, 1024) | 0) + _bind$112 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2441;
            _decoded_char = _p$138;
            break _L;
          } else {
            const _tmp$2441 = _string_index + 1 | 0;
            const _p$138 = _bind$111;
            _decoded_next_string_index = _tmp$2441;
            _decoded_char = _p$138;
            break _L;
          }
        } else {
          const _tmp$2441 = _string_index + 1 | 0;
          const _p$138 = _bind$111;
          _decoded_next_string_index = _tmp$2441;
          _decoded_char = _p$138;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$111 = code >>> 5 | 0;
        switch (_bind$111) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp$2440 = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind$108 = code >>> 5 | 0;
    switch (_bind$108) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp$2440 = start;
  while (true) {
    const pos = _tmp$2440;
    let _tmp$2441;
    if (pos < end) {
      const _p$138 = str.charCodeAt(pos);
      _tmp$2441 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p$138);
    } else {
      _tmp$2441 = false;
    }
    if (_tmp$2441) {
      _tmp$2440 = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp$2440 = end;
  while (true) {
    const pos = _tmp$2440;
    let _tmp$2441;
    if (pos > start) {
      const _p$138 = str.charCodeAt(pos - 1 | 0);
      _tmp$2441 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p$138);
    } else {
      _tmp$2441 = false;
    }
    if (_tmp$2441) {
      _tmp$2440 = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp$2440 = 0;
            while (true) {
              const i = _tmp$2440;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp$2440 = i + 2 | 0;
                  continue;
                }
                _tmp$2440 = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp$2440 = self;
  while (true) {
    const x = _tmp$2440;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2441 = x.str;
      const _bind$108 = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$2442;
      if (_bind$108 === undefined) {
        _tmp$2442 = x.end;
      } else {
        const _Some = _bind$108;
        _tmp$2442 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2441, _tmp$2442, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp$2440 = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp$2440 = self;
  while (true) {
    const x = _tmp$2440;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp$2440 = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind$108 = _M0FPB23build__ascii__char__set(chars);
  if (_bind$108 === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind$108;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string6String4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string6String4trimN6recordS1015;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string6String12trim_2einner(self, chars);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPB4Iter9to__arrayGRP35azhzx4mk483sim8SectorIdE(self) {
  const _bind$108 = self.size_hint;
  let result;
  if (_bind$108 === undefined) {
    result = new _M0TPB5ArrayGRP35azhzx4mk483sim8SectorIdE([], 0);
  } else {
    const _Some = _bind$108;
    const _n = _Some;
    result = _M0MPC15array5Array13Array_2einnerGRP35azhzx4mk483sim8SectorIdE(_n);
  }
  while (true) {
    const _bind$109 = _M0MPB4Iter4nextGRP35azhzx4mk483sim8SectorIdE(self);
    if (_bind$109 === undefined) {
      break;
    } else {
      const _Some = _bind$109;
      const _x = _Some;
      _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(result, _x);
      continue;
    }
  }
  return result;
}
function _M0MPC14char4Char20is__ascii__uppercase(self) {
  return self >= 65 && self <= 90;
}
function _M0MPC16string6String9to__lower(self) {
  const _bind$108 = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__uppercase(c));
  if (_bind$108 === undefined) {
    return self;
  } else {
    const _Some = _bind$108;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.length);
    const head = new _M0TPC16string10StringView(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, _idx);
    const _bind_end = self.length;
    let _tmp$2440 = _idx;
    while (true) {
      const _string_index = _tmp$2440;
      if (_string_index < _bind_end) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$109 = self.charCodeAt(_string_index);
          if (_bind$109 >= 55296 && _bind$109 <= 56319 && (_string_index + 1 | 0) < _bind_end) {
            const _bind$110 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$110 >= 56320 && _bind$110 <= 57343) {
              const _tmp$2441 = _string_index + 2 | 0;
              const _p$138 = (((Math.imul(_bind$109 - 55296 | 0, 1024) | 0) + _bind$110 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2441;
              _decoded_char = _p$138;
              break _L;
            } else {
              const _tmp$2441 = _string_index + 1 | 0;
              const _p$138 = _bind$109;
              _decoded_next_string_index = _tmp$2441;
              _decoded_char = _p$138;
              break _L;
            }
          } else {
            const _tmp$2441 = _string_index + 1 | 0;
            const _p$138 = _bind$109;
            _decoded_next_string_index = _tmp$2441;
            _decoded_char = _p$138;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp$2440 = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array9ArrayView4iterGRP35azhzx4mk483sim8SectorIdE(self) {
  const i = new _M0TPB8MutLocalGiE(0);
  const len = self.end - self.start | 0;
  return _M0MPB4Iter4IterGRP35azhzx4mk483sim8SectorIdE(() => {
    if (i.val < len) {
      const elem = self.buf[self.start + i.val | 0];
      i.val = i.val + 1 | 0;
      return elem;
    } else {
      return undefined;
    }
  }, len);
}
function _M0MPC15array5Array4iterGRP35azhzx4mk483sim8SectorIdE(self) {
  return _M0MPC15array9ArrayView4iterGRP35azhzx4mk483sim8SectorIdE(new _M0TPB9ArrayViewGRP35azhzx4mk483sim8SectorIdE(self.buf, 0, self.len));
}
function _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common7ExhaustE(array) {
  const _p$138 = array.end - array.start | 0;
  if (_p$138 <= 0) {
    return [];
  } else {
    const _p$139 = $make_array_len_and_init(_p$138, array.buf[array.start + 0 | 0]);
    let _tmp$2440 = 1;
    while (true) {
      const _p$140 = _tmp$2440;
      if (_p$140 < _p$138) {
        if (_p$140 >>> 0 < _p$139.length) {
          _p$139[_p$140] = array.buf[array.start + _p$140 | 0];
        } else {
          $oob();
        }
        _tmp$2440 = _p$140 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$139;
  }
}
function _M0MPC15array10FixedArray11from__arrayGjE(array) {
  const _p$138 = array.end - array.start | 0;
  if (_p$138 <= 0) {
    return [];
  } else {
    const _p$139 = $make_array_len_and_init(_p$138, array.buf[array.start + 0 | 0]);
    let _tmp$2440 = 1;
    while (true) {
      const _p$140 = _tmp$2440;
      if (_p$140 < _p$138) {
        if (_p$140 >>> 0 < _p$139.length) {
          _p$139[_p$140] = array.buf[array.start + _p$140 | 0];
        } else {
          $oob();
        }
        _tmp$2440 = _p$140 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$139;
  }
}
function _M0MPC15array10FixedArray11from__arrayGiE(array) {
  const _p$138 = array.end - array.start | 0;
  if (_p$138 <= 0) {
    return [];
  } else {
    const _p$139 = $make_array_len_and_init(_p$138, array.buf[array.start + 0 | 0]);
    let _tmp$2440 = 1;
    while (true) {
      const _p$140 = _tmp$2440;
      if (_p$140 < _p$138) {
        if (_p$140 >>> 0 < _p$139.length) {
          _p$139[_p$140] = array.buf[array.start + _p$140 | 0];
        } else {
          $oob();
        }
        _tmp$2440 = _p$140 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$139;
  }
}
function _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common5AngleE(array) {
  const _p$138 = array.end - array.start | 0;
  if (_p$138 <= 0) {
    return [];
  } else {
    const _p$139 = $make_array_len_and_init(_p$138, array.buf[array.start + 0 | 0]);
    let _tmp$2440 = 1;
    while (true) {
      const _p$140 = _tmp$2440;
      if (_p$140 < _p$138) {
        if (_p$140 >>> 0 < _p$139.length) {
          _p$139[_p$140] = array.buf[array.start + _p$140 | 0];
        } else {
          $oob();
        }
        _tmp$2440 = _p$140 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$139;
  }
}
function _M0IPC16option6OptionPB2Eq5equalGiE(self, other) {
  if (self === undefined) {
    return other === undefined;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === undefined) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _x === _y;
    }
  }
}
function _M0MPC16option6Option10to__stringGsE(self) {
  if (self === undefined) {
    return "None";
  } else {
    const _Some = self;
    const _x = _Some;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$138 = "Some(";
    _string_builder.val = `${_string_builder.val}${_p$138}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _x);
    const _p$139 = ")";
    _string_builder.val = `${_string_builder.val}${_p$139}`;
    return _string_builder.val;
  }
}
function _M0MPC16option6Option10unwrap__orGiE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGRP35azhzx4mk483sim8PlayerIdiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind$108 = capacity$2 - 1 | 0;
  const _bind$109 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$110 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$111 = undefined;
  return new _M0TPB3MapGRP35azhzx4mk483sim8PlayerIdiE(_bind$110, 0, capacity$2, _bind$108, _bind$109, _bind$111, -1);
}
function _M0FPB8new__mapGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind$108 = capacity$2 - 1 | 0;
  const _bind$109 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$110 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$111 = undefined;
  return new _M0TPB3MapGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(_bind$110, 0, capacity$2, _bind$108, _bind$109, _bind$111, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGRP35azhzx4mk483sim8PlayerIdiE(self, idx, entry) {
  const _bind$108 = self.tail;
  if (_bind$108 === -1) {
    self.head = entry;
  } else {
    const _tmp$2440 = self.entries;
    const _p$138 = _bind$108 >>> 0 < _tmp$2440.length ? _tmp$2440[_bind$108] : $oob();
    let _tmp$2441;
    if (_p$138 === undefined) {
      _tmp$2441 = $panic();
    } else {
      const _p$139 = _p$138;
      _tmp$2441 = _p$139;
    }
    _tmp$2441.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self, idx, entry) {
  const _bind$108 = self.tail;
  if (_bind$108 === -1) {
    self.head = entry;
  } else {
    const _tmp$2440 = self.entries;
    const _p$138 = _bind$108 >>> 0 < _tmp$2440.length ? _tmp$2440[_bind$108] : $oob();
    let _tmp$2441;
    if (_p$138 === undefined) {
      _tmp$2441 = $panic();
    } else {
      const _p$139 = _p$138;
      _tmp$2441 = _p$139;
    }
    _tmp$2441.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGRP35azhzx4mk483sim8PlayerIdiE(self, entry, new_idx) {
  const _bind$108 = entry.next;
  if (_bind$108 === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind$108;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self, entry, new_idx) {
  const _bind$108 = entry.next;
  if (_bind$108 === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind$108;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGRP35azhzx4mk483sim8PlayerIdiE(self, idx, entry) {
  let _tmp$2440 = entry.psl + 1 | 0;
  let _tmp$2441 = idx + 1 & self.capacity_mask;
  let _tmp$2442 = entry;
  while (true) {
    const psl = _tmp$2440;
    const idx$2 = _tmp$2441;
    const entry$2 = _tmp$2442;
    const _bind$108 = self.entries[idx$2];
    if (_bind$108 === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGRP35azhzx4mk483sim8PlayerIdiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind$108;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGRP35azhzx4mk483sim8PlayerIdiE(self, entry$2, idx$2);
        _tmp$2440 = _curr_entry.psl + 1 | 0;
        _tmp$2441 = idx$2 + 1 & self.capacity_mask;
        _tmp$2442 = _curr_entry;
        continue;
      } else {
        _tmp$2440 = psl + 1 | 0;
        _tmp$2441 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self, idx, entry) {
  let _tmp$2440 = entry.psl + 1 | 0;
  let _tmp$2441 = idx + 1 & self.capacity_mask;
  let _tmp$2442 = entry;
  while (true) {
    const psl = _tmp$2440;
    const idx$2 = _tmp$2441;
    const entry$2 = _tmp$2442;
    const _bind$108 = self.entries[idx$2];
    if (_bind$108 === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind$108;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self, entry$2, idx$2);
        _tmp$2440 = _curr_entry.psl + 1 | 0;
        _tmp$2441 = idx$2 + 1 & self.capacity_mask;
        _tmp$2442 = _curr_entry;
        continue;
      } else {
        _tmp$2440 = psl + 1 | 0;
        _tmp$2441 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGRP35azhzx4mk483sim8PlayerIdiE(self, outer) {
  const hash = outer.hash;
  let _tmp$2440 = 0;
  let _tmp$2441 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$2440;
    const idx = _tmp$2441;
    const _bind$108 = self.entries[idx];
    if (_bind$108 === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGRP35azhzx4mk483sim8PlayerIdiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind$108;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGRP35azhzx4mk483sim8PlayerIdiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGRP35azhzx4mk483sim8PlayerIdiE(self, idx, outer);
        return undefined;
      } else {
        _tmp$2440 = psl + 1 | 0;
        _tmp$2441 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self, outer) {
  const hash = outer.hash;
  let _tmp$2440 = 0;
  let _tmp$2441 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$2440;
    const idx = _tmp$2441;
    const _bind$108 = self.entries[idx];
    if (_bind$108 === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind$108;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self, idx, outer);
        return undefined;
      } else {
        _tmp$2440 = psl + 1 | 0;
        _tmp$2441 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGRP35azhzx4mk483sim8PlayerIdiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp$2440 = old_head;
  while (true) {
    const x = _tmp$2440;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGRP35azhzx4mk483sim8PlayerIdiE(self, _e);
      _tmp$2440 = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp$2440 = old_head;
  while (true) {
    const x = _tmp$2440;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self, _e);
      _tmp$2440 = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGRP35azhzx4mk483sim8PlayerIdiE(self, key, value, hash) {
  let _tmp$2440 = 0;
  let _tmp$2441 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$2440;
    const idx = _tmp$2441;
    const _bind$108 = self.entries[idx];
    if (_bind$108 === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGRP35azhzx4mk483sim8PlayerIdiE(self);
        _tmp$2440 = 0;
        _tmp$2441 = hash & self.capacity_mask;
        continue;
      }
      const _bind$109 = self.tail;
      const _bind$110 = undefined;
      const entry = new _M0TPB5EntryGRP35azhzx4mk483sim8PlayerIdiE(_bind$109, _bind$110, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGRP35azhzx4mk483sim8PlayerIdiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind$108;
      const _curr_entry = _Some;
      let _tmp$2442;
      if (_curr_entry.hash === hash) {
        const _p$138 = _curr_entry.key;
        _tmp$2442 = _p$138.id === key.id;
      } else {
        _tmp$2442 = false;
      }
      if (_tmp$2442) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGRP35azhzx4mk483sim8PlayerIdiE(self);
          _tmp$2440 = 0;
          _tmp$2441 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGRP35azhzx4mk483sim8PlayerIdiE(self, idx, _curr_entry);
        const _bind$109 = self.tail;
        const _bind$110 = undefined;
        const entry = new _M0TPB5EntryGRP35azhzx4mk483sim8PlayerIdiE(_bind$109, _bind$110, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGRP35azhzx4mk483sim8PlayerIdiE(self, idx, entry);
        return undefined;
      }
      _tmp$2440 = psl + 1 | 0;
      _tmp$2441 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self, key, value, hash) {
  let _tmp$2440 = 0;
  let _tmp$2441 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$2440;
    const idx = _tmp$2441;
    const _bind$108 = self.entries[idx];
    if (_bind$108 === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self);
        _tmp$2440 = 0;
        _tmp$2441 = hash & self.capacity_mask;
        continue;
      }
      const _bind$109 = self.tail;
      const _bind$110 = undefined;
      const entry = new _M0TPB5EntryGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(_bind$109, _bind$110, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind$108;
      const _curr_entry = _Some;
      let _tmp$2442;
      if (_curr_entry.hash === hash) {
        const _p$138 = _curr_entry.key;
        _tmp$2442 = _p$138.id === key.id;
      } else {
        _tmp$2442 = false;
      }
      if (_tmp$2442) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self);
          _tmp$2440 = 0;
          _tmp$2441 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self, idx, _curr_entry);
        const _bind$109 = self.tail;
        const _bind$110 = undefined;
        const entry = new _M0TPB5EntryGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(_bind$109, _bind$110, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self, idx, entry);
        return undefined;
      }
      _tmp$2440 = psl + 1 | 0;
      _tmp$2441 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGRP35azhzx4mk483sim8PlayerIdiE(self, key, value) {
  _M0MPB3Map15set__with__hashGRP35azhzx4mk483sim8PlayerIdiE(self, key, value, _M0IP016_24default__implPB4Hash4hashGRP35azhzx4mk483sim8PlayerIdE(key));
}
function _M0MPB3Map3setGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self, key, value) {
  _M0MPB3Map15set__with__hashGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self, key, value, _M0IP016_24default__implPB4Hash4hashGRP35azhzx4mk483sim8PlayerIdE(key));
}
function _M0MPB3Map3MapGRP35azhzx4mk483sim8PlayerIdiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGRP35azhzx4mk483sim8PlayerIdiE(capacity$2);
  const _bind$108 = arr.end - arr.start | 0;
  let _tmp$2440 = 0;
  while (true) {
    const _ = _tmp$2440;
    if (_ < _bind$108) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGRP35azhzx4mk483sim8PlayerIdiE(m, e._0, e._1);
      _tmp$2440 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(capacity$2);
  const _bind$108 = arr.end - arr.start | 0;
  let _tmp$2440 = 0;
  while (true) {
    const _ = _tmp$2440;
    if (_ < _bind$108) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(m, e._0, e._1);
      _tmp$2440 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGRP35azhzx4mk483sim8PlayerIdiE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGRP35azhzx4mk483sim8PlayerIdE(key);
  let _tmp$2440 = 0;
  let _tmp$2441 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp$2440;
    const idx = _tmp$2441;
    const _bind$108 = self.entries[idx];
    if (_bind$108 === undefined) {
      return undefined;
    } else {
      const _Some = _bind$108;
      const _entry = _Some;
      let _tmp$2442;
      if (_entry.hash === hash) {
        const _p$138 = _entry.key;
        _tmp$2442 = _p$138.id === key.id;
      } else {
        _tmp$2442 = false;
      }
      if (_tmp$2442) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp$2440 = i + 1 | 0;
      _tmp$2441 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGRP35azhzx4mk483sim8PlayerIdE(key);
  let _tmp$2440 = 0;
  let _tmp$2441 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp$2440;
    const idx = _tmp$2441;
    const _bind$108 = self.entries[idx];
    if (_bind$108 === undefined) {
      return undefined;
    } else {
      const _Some = _bind$108;
      const _entry = _Some;
      let _tmp$2442;
      if (_entry.hash === hash) {
        const _p$138 = _entry.key;
        _tmp$2442 = _p$138.id === key.id;
      } else {
        _tmp$2442 = false;
      }
      if (_tmp$2442) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp$2440 = i + 1 | 0;
      _tmp$2441 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB4Iter6filterGRP35azhzx4mk483sim8SectorIdE(self, f) {
  return _M0MPB4Iter4IterGRP35azhzx4mk483sim8SectorIdE(() => {
    while (true) {
      const _bind$108 = _M0MPB4Iter4nextGRP35azhzx4mk483sim8SectorIdE(self);
      if (_bind$108 === undefined) {
        return undefined;
      } else {
        const _Some = _bind$108;
        const _x = _Some;
        if (f(_x)) {
          return _x;
        }
        continue;
      }
    }
  }, undefined);
}
function _M0MPC13int3Int5clamp(self, min, max) {
  return min <= max ? (self < min ? min : self > max ? max : self) : $panic();
}
function _M0IPC13int3IntPB4Hash13hash__combine(self, hasher) {
  _M0MPB6Hasher12combine__int(hasher, self);
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0MPC16double6Double5floor(_tmp$2440) {
  return Math.floor(_tmp$2440);
}
function _M0MPC16double6Double3min(self, other) {
  return self !== self ? other : other !== other ? self : self < other ? self : other;
}
function _M0MPC16double6Double3max(self, other) {
  return self !== self ? other : other !== other ? self : self > other ? self : other;
}
function _M0MPC16double6Double5clamp(self, min, max) {
  return min <= max ? (self < min ? min : self > max ? max : self) : $panic();
}
function _M0FPB7printlnGsE(input) {
  console.log(input);
}
function _M0MPC15array12MutArrayView4swapGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, start, end) {
  const _bind$108 = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind$108)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView14rev__in__placeGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp$2440 = 0;
  while (true) {
    const i = _tmp$2440;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp$2440 = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__get__limit(len) {
  let _tmp$2440 = len;
  let _tmp$2441 = 0;
  while (true) {
    const len$2 = _tmp$2440;
    const limit = _tmp$2441;
    if (len$2 > 0) {
      _tmp$2440 = len$2 / 2 | 0;
      _tmp$2441 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB19fixed__bubble__sortGRP35azhzx4mk486common13RelativeCoordE(arr) {
  const _bind$108 = arr.end - arr.start | 0;
  let _tmp$2440 = 1;
  while (true) {
    const i = _tmp$2440;
    if (i < _bind$108) {
      let _tmp$2441 = i;
      while (true) {
        const j = _tmp$2441;
        if (j > 0 && _M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common13RelativeCoordE(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0])) {
          _M0MPC15array12MutArrayView4swapGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, j, j - 1 | 0);
          _tmp$2441 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2440 = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__choose__pivotN7sort__2S1349GRP35azhzx4mk486common13RelativeCoordE(_env, a, b) {
  const arr = _env._1;
  const swaps = _env._0;
  if (_M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common13RelativeCoordE(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0])) {
    _M0MPC15array12MutArrayView4swapGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB20fixed__choose__pivotN7sort__3S1350GRP35azhzx4mk486common13RelativeCoordE(_env, a, b, c) {
  _M0FPB20fixed__choose__pivotN7sort__2S1349GRP35azhzx4mk486common13RelativeCoordE(_env, a, b);
  _M0FPB20fixed__choose__pivotN7sort__2S1349GRP35azhzx4mk486common13RelativeCoordE(_env, b, c);
  _M0FPB20fixed__choose__pivotN7sort__2S1349GRP35azhzx4mk486common13RelativeCoordE(_env, a, b);
}
function _M0FPB20fixed__choose__pivotGRP35azhzx4mk486common13RelativeCoordE(arr) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    const _env = { _0: swaps, _1: arr };
    if (len > 50) {
      _M0FPB20fixed__choose__pivotN7sort__3S1350GRP35azhzx4mk486common13RelativeCoordE(_env, a - 1 | 0, a, a + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S1350GRP35azhzx4mk486common13RelativeCoordE(_env, b - 1 | 0, b, b + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S1350GRP35azhzx4mk486common13RelativeCoordE(_env, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB20fixed__choose__pivotN7sort__3S1350GRP35azhzx4mk486common13RelativeCoordE(_env, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB17fixed__sift__downGRP35azhzx4mk486common13RelativeCoordE(arr, index) {
  const len = arr.end - arr.start | 0;
  let _tmp$2440 = index;
  let _tmp$2441 = (Math.imul(index, 2) | 0) + 1 | 0;
  while (true) {
    const index$2 = _tmp$2440;
    const child = _tmp$2441;
    if (child < len) {
      const child$2 = (child + 1 | 0) < len && _M0IP016_24default__implPB7Compare2ltGRP35azhzx4mk486common13RelativeCoordE(arr.buf[arr.start + child | 0], arr.buf[arr.start + (child + 1 | 0) | 0]) ? child + 1 | 0 : child;
      if (_M0IP016_24default__implPB7Compare2geGRP35azhzx4mk486common13RelativeCoordE(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child$2 | 0])) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, index$2, child$2);
      _tmp$2440 = child$2;
      _tmp$2441 = (Math.imul(child$2, 2) | 0) + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__heap__sortGRP35azhzx4mk486common13RelativeCoordE(arr) {
  const len = arr.end - arr.start | 0;
  const _bind$108 = len / 2 | 0;
  let _tmp$2440 = _bind$108 - 1 | 0;
  let _tmp$2441 = _bind$108 > 0;
  while (true) {
    const i = _tmp$2440;
    const _more = _tmp$2441;
    if (_more) {
      _M0FPB17fixed__sift__downGRP35azhzx4mk486common13RelativeCoordE(arr, i);
      _tmp$2440 = i - 1 | 0;
      _tmp$2441 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2442 = len - 1 | 0;
  let _tmp$2443 = len > 1;
  while (true) {
    const i = _tmp$2442;
    const _more = _tmp$2443;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, 0, i);
      _M0FPB17fixed__sift__downGRP35azhzx4mk486common13RelativeCoordE(_M0MPC15array12MutArrayView5sliceGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, 0, i), 0);
      _tmp$2442 = i - 1 | 0;
      _tmp$2443 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB16fixed__partitionGRP35azhzx4mk486common13RelativeCoordE(arr, pivot_index) {
  _M0MPC15array12MutArrayView4swapGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind$108 = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp$2440 = 0;
  let _tmp$2441 = 0;
  let _tmp$2442 = true;
  while (true) {
    const j = _tmp$2440;
    const i = _tmp$2441;
    const partitioned = _tmp$2442;
    if (j < _bind$108) {
      if (_M0IP016_24default__implPB7Compare2ltGRP35azhzx4mk486common13RelativeCoordE(arr.buf[arr.start + j | 0], pivot)) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, i, j);
          _tmp$2440 = j + 1 | 0;
          _tmp$2441 = i + 1 | 0;
          _tmp$2442 = false;
          continue;
        } else {
          _tmp$2440 = j + 1 | 0;
          _tmp$2441 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp$2440 = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB24fixed__try__bubble__sortGRP35azhzx4mk486common13RelativeCoordE(arr) {
  const _bind$108 = arr.end - arr.start | 0;
  let _tmp$2440 = 1;
  let _tmp$2441 = 0;
  while (true) {
    const i = _tmp$2440;
    const tries = _tmp$2441;
    if (i < _bind$108) {
      let sorted;
      let _tmp$2442 = i;
      let _tmp$2443 = true;
      while (true) {
        const j = _tmp$2442;
        const sorted$2 = _tmp$2443;
        if (j > 0 && _M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common13RelativeCoordE(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0])) {
          _M0MPC15array12MutArrayView4swapGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, j, j - 1 | 0);
          _tmp$2442 = j - 1 | 0;
          _tmp$2443 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp$2440 = i + 1 | 0;
        _tmp$2441 = tries$2;
        continue;
      } else {
        _tmp$2440 = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB18fixed__quick__sortGRP35azhzx4mk486common13RelativeCoordE(arr, pred, limit) {
  let _tmp$2440 = limit;
  let _tmp$2441 = arr;
  let _tmp$2442 = pred;
  let _tmp$2443 = true;
  let _tmp$2444 = true;
  while (true) {
    const limit$2 = _tmp$2440;
    const arr$2 = _tmp$2441;
    const pred$2 = _tmp$2442;
    const was_partitioned = _tmp$2443;
    const balanced = _tmp$2444;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB19fixed__bubble__sortGRP35azhzx4mk486common13RelativeCoordE(arr$2);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB17fixed__heap__sortGRP35azhzx4mk486common13RelativeCoordE(arr$2);
      return undefined;
    }
    const _bind$108 = _M0FPB20fixed__choose__pivotGRP35azhzx4mk486common13RelativeCoordE(arr$2);
    const _pivot_index = _bind$108._0;
    const _likely_sorted = _bind$108._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB24fixed__try__bubble__sortGRP35azhzx4mk486common13RelativeCoordE(arr$2)) {
        return undefined;
      }
    }
    const _bind$109 = _M0FPB16fixed__partitionGRP35azhzx4mk486common13RelativeCoordE(arr$2, _pivot_index);
    const _pivot = _bind$109._0;
    const _partitioned = _bind$109._1;
    const _p$138 = len - _pivot | 0;
    const balanced$2 = (_pivot > _p$138 ? _p$138 : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p$139 = _Some;
      const _p$140 = arr$2.buf[arr$2.start + _pivot | 0];
      if (_p$139.x === _p$140.x && _p$139.y === _p$140.y) {
        let i;
        let _tmp$2445 = _pivot;
        while (true) {
          const i$2 = _tmp$2445;
          let _tmp$2446;
          if (i$2 < len) {
            const _p$141 = arr$2.buf[arr$2.start + i$2 | 0];
            _tmp$2446 = _p$139.x === _p$141.x && _p$139.y === _p$141.y;
          } else {
            _tmp$2446 = false;
          }
          if (_tmp$2446) {
            _tmp$2445 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp$2440 = limit$3;
        _tmp$2441 = _M0MPC15array12MutArrayView5sliceGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr$2, i, len);
        _tmp$2443 = _partitioned;
        _tmp$2444 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB18fixed__quick__sortGRP35azhzx4mk486common13RelativeCoordE(left, pred$2, limit$3);
      _tmp$2440 = limit$3;
      _tmp$2441 = right;
      _tmp$2442 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$2443 = _partitioned;
      _tmp$2444 = balanced$2;
      continue;
    } else {
      _M0FPB18fixed__quick__sortGRP35azhzx4mk486common13RelativeCoordE(right, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp$2440 = limit$3;
      _tmp$2441 = left;
      _tmp$2443 = _partitioned;
      _tmp$2444 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView4sortGRP35azhzx4mk486common13RelativeCoordE(self) {
  _M0FPB18fixed__quick__sortGRP35azhzx4mk486common13RelativeCoordE(self, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0FPB23fixed__bubble__sort__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, cmp) {
  const _bind$108 = arr.end - arr.start | 0;
  let _tmp$2440 = 1;
  while (true) {
    const i = _tmp$2440;
    if (i < _bind$108) {
      let _tmp$2441 = i;
      while (true) {
        const j = _tmp$2441;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, j, j - 1 | 0);
          _tmp$2441 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2440 = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__2S1441GURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(_env, a, b) {
  const swaps = _env._2;
  const cmp = _env._1;
  const arr = _env._0;
  if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
    _M0MPC15array12MutArrayView4swapGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__3S1442GURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(_env, a, b, c) {
  _M0FPB24fixed__choose__pivot__byN7sort__2S1441GURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(_env, a, b);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1441GURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(_env, b, c);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1441GURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(_env, a, b);
}
function _M0FPB24fixed__choose__pivot__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    const _env = { _0: arr, _1: cmp, _2: swaps };
    if (len > 50) {
      _M0FPB24fixed__choose__pivot__byN7sort__3S1442GURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(_env, a - 1 | 0, a, a + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1442GURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(_env, b - 1 | 0, b, b + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1442GURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(_env, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB24fixed__choose__pivot__byN7sort__3S1442GURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(_env, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB21fixed__sift__down__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, index, cmp) {
  const len = arr.end - arr.start | 0;
  let _tmp$2440 = index;
  let _tmp$2441 = (Math.imul(index, 2) | 0) + 1 | 0;
  while (true) {
    const index$2 = _tmp$2440;
    const child = _tmp$2441;
    if (child < len) {
      const child$2 = (child + 1 | 0) < len && cmp(arr.buf[arr.start + child | 0], arr.buf[arr.start + (child + 1 | 0) | 0]) < 0 ? child + 1 | 0 : child;
      if (cmp(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child$2 | 0]) >= 0) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, index$2, child$2);
      _tmp$2440 = child$2;
      _tmp$2441 = (Math.imul(child$2, 2) | 0) + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__heap__sort__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const _bind$108 = len / 2 | 0;
  let _tmp$2440 = _bind$108 - 1 | 0;
  let _tmp$2441 = _bind$108 > 0;
  while (true) {
    const i = _tmp$2440;
    const _more = _tmp$2441;
    if (_more) {
      _M0FPB21fixed__sift__down__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, i, cmp);
      _tmp$2440 = i - 1 | 0;
      _tmp$2441 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2442 = len - 1 | 0;
  let _tmp$2443 = len > 1;
  while (true) {
    const i = _tmp$2442;
    const _more = _tmp$2443;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, 0, i);
      _M0FPB21fixed__sift__down__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(_M0MPC15array12MutArrayView5sliceGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, 0, i), 0, cmp);
      _tmp$2442 = i - 1 | 0;
      _tmp$2443 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__partition__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, cmp, pivot_index) {
  _M0MPC15array12MutArrayView4swapGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind$108 = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp$2440 = 0;
  let _tmp$2441 = 0;
  let _tmp$2442 = true;
  while (true) {
    const j = _tmp$2440;
    const i = _tmp$2441;
    const partitioned = _tmp$2442;
    if (j < _bind$108) {
      if (cmp(arr.buf[arr.start + j | 0], pivot) < 0) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, i, j);
          _tmp$2440 = j + 1 | 0;
          _tmp$2441 = i + 1 | 0;
          _tmp$2442 = false;
          continue;
        } else {
          _tmp$2440 = j + 1 | 0;
          _tmp$2441 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp$2440 = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB28fixed__try__bubble__sort__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, cmp) {
  const _bind$108 = arr.end - arr.start | 0;
  let _tmp$2440 = 1;
  let _tmp$2441 = 0;
  while (true) {
    const i = _tmp$2440;
    const tries = _tmp$2441;
    if (i < _bind$108) {
      let sorted;
      let _tmp$2442 = i;
      let _tmp$2443 = true;
      while (true) {
        const j = _tmp$2442;
        const sorted$2 = _tmp$2443;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, j, j - 1 | 0);
          _tmp$2442 = j - 1 | 0;
          _tmp$2443 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp$2440 = i + 1 | 0;
        _tmp$2441 = tries$2;
        continue;
      } else {
        _tmp$2440 = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB22fixed__quick__sort__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr, cmp, pred, limit) {
  let _tmp$2440 = limit;
  let _tmp$2441 = arr;
  let _tmp$2442 = pred;
  let _tmp$2443 = true;
  let _tmp$2444 = true;
  while (true) {
    const limit$2 = _tmp$2440;
    const arr$2 = _tmp$2441;
    const pred$2 = _tmp$2442;
    const was_partitioned = _tmp$2443;
    const balanced = _tmp$2444;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB23fixed__bubble__sort__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr$2, cmp);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB21fixed__heap__sort__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr$2, cmp);
      return undefined;
    }
    const _bind$108 = _M0FPB24fixed__choose__pivot__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr$2, cmp);
    const _pivot_index = _bind$108._0;
    const _likely_sorted = _bind$108._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB28fixed__try__bubble__sort__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr$2, cmp)) {
        return undefined;
      }
    }
    const _bind$109 = _M0FPB20fixed__partition__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr$2, cmp, _pivot_index);
    const _pivot = _bind$109._0;
    const _partitioned = _bind$109._1;
    const _p$138 = len - _pivot | 0;
    const balanced$2 = (_pivot > _p$138 ? _p$138 : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p$139 = _Some;
      if (cmp(_p$139, arr$2.buf[arr$2.start + _pivot | 0]) === 0) {
        let i;
        let _tmp$2445 = _pivot;
        while (true) {
          const i$2 = _tmp$2445;
          if (i$2 < len && cmp(_p$139, arr$2.buf[arr$2.start + i$2 | 0]) === 0) {
            _tmp$2445 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp$2440 = limit$3;
        _tmp$2441 = _M0MPC15array12MutArrayView5sliceGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr$2, i, len);
        _tmp$2443 = _partitioned;
        _tmp$2444 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB22fixed__quick__sort__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(left, cmp, pred$2, limit$3);
      _tmp$2440 = limit$3;
      _tmp$2441 = right;
      _tmp$2442 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$2443 = _partitioned;
      _tmp$2444 = balanced$2;
      continue;
    } else {
      _M0FPB22fixed__quick__sort__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(right, cmp, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp$2440 = limit$3;
      _tmp$2441 = left;
      _tmp$2443 = _partitioned;
      _tmp$2444 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView8sort__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(self, cmp) {
  _M0FPB22fixed__quick__sort__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(self, cmp, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array4sortGRP35azhzx4mk486common13RelativeCoordE(self) {
  const _bind$108 = self.len;
  _M0MPC15array12MutArrayView4sortGRP35azhzx4mk486common13RelativeCoordE(new _M0TPB12MutArrayViewGRP35azhzx4mk486common13RelativeCoordE(self.buf, 0, _bind$108));
}
function _M0MPC15array5Array8sort__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(self, cmp) {
  const _bind$108 = self.len;
  _M0MPC15array12MutArrayView8sort__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(new _M0TPB12MutArrayViewGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(self.buf, 0, _bind$108), cmp);
}
function _M0MPC15array5Array6appendGRP35azhzx4mk483sim6EntityE(self, other) {
  const src = other.buf;
  const src_offset = other.start;
  const append_len = other.end - other.start | 0;
  const old_len = self.len;
  const new_len = old_len + append_len | 0;
  if (new_len >= old_len) {
    if (new_len > self.buf.length) {
      _M0MPC15array5Array7reallocGRP35azhzx4mk483sim6EntityE(self, new_len);
    }
    self.len = new_len;
    _M0MPB18UninitializedArray12unsafe__blitGRP35azhzx4mk483sim6EntityE(self.buf, old_len, src, src_offset, append_len);
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MPC15array5Array3popGRP35azhzx4mk483sim6EntityE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MPC15array5Array3popGiE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MPC15array5Array5clearGRP35azhzx4mk483sim8EntityIdE(self) {
  if (0 <= self.len) {
    self.len = 0;
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MPC15float5Float7to__int(self) {
  return self !== self ? 0 : self >= Math.fround(2147483600) ? 2147483647 : self <= Math.fround(-2147483600) ? -2147483648 : self | 0;
}
function _M0FPC15float35f2s__multiple__of__power__of__5__32(value, p) {
  let value$2 = value;
  let count = 0;
  while (true) {
    if (((value$2 >>> 0) % (5 >>> 0) | 0) === 0) {
      value$2 = (value$2 >>> 0) / (5 >>> 0) | 0;
      count = count + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return count >= p;
}
function _M0FPC15float19f2s__mul__shift__32(m, factor, shift) {
  const factor_lo = BigInt.asUintN(64, factor & 4294967295n);
  const factor_hi = BigInt.asUintN(64, BigInt.asUintN(64, factor) >> BigInt(32 & 63));
  const m$2 = BigInt.asUintN(64, BigInt(m >>> 0));
  const bits0 = BigInt.asUintN(64, m$2 * factor_lo);
  const bits1 = BigInt.asUintN(64, m$2 * factor_hi);
  const sum = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, bits0) >> BigInt(32 & 63)) + bits1);
  return Number(BigInt.asUintN(32, BigInt.asUintN(64, BigInt.asUintN(64, sum) >> BigInt(shift - 32 & 63)))) | 0;
}
function _M0FPC15float30f2s__mul__pow5__inv__div__pow2(m, q, j) {
  return _M0FPC15float19f2s__mul__shift__32(m, BigInt.asUintN(64, (q >>> 0 < _M0FPC15float25f2s__pow5__inv__split__hi.length ? _M0FPC15float25f2s__pow5__inv__split__hi[q] : $oob()) + 1n), j);
}
function _M0FPC15float25f2s__mul__pow5__div__pow2(m, i, j) {
  return _M0FPC15float19f2s__mul__shift__32(m, i >>> 0 < _M0FPC15float20f2s__pow5__split__hi.length ? _M0FPC15float20f2s__pow5__split__hi[i] : $oob(), j);
}
function _M0FPC15float3f2d(ieee_mantissa, ieee_exponent) {
  const e2 = ieee_exponent === 0 ? -151 : ((ieee_exponent - 127 | 0) - 23 | 0) - 2 | 0;
  const m2 = ieee_exponent === 0 ? ieee_mantissa : 8388608 | ieee_mantissa;
  const even = (m2 & 1) === 0;
  const mv = Math.imul(4, m2) | 0;
  const mp = ((Math.imul(4, m2) | 0) >>> 0) + (2 >>> 0) | 0;
  const mm_shift = ieee_mantissa !== 0 || ieee_exponent >>> 0 <= 1 >>> 0 ? 1 : 0;
  const mm = ((((Math.imul(4, m2) | 0) >>> 0) - (1 >>> 0) | 0) >>> 0) - (mm_shift >>> 0) | 0;
  let vr = 0;
  let vp = 0;
  let vm = 0;
  let e10 = 0;
  let vm_is_trailing_zeros = false;
  let vr_is_trailing_zeros = false;
  let last_removed_digit = 0;
  if (e2 >= 0) {
    const q = Math.imul(e2, 78913) >> 18;
    e10 = q;
    const k = (61 + ((Math.imul(q, 1217359) >> 19) + 1 | 0) | 0) - 1 | 0;
    const i = ((-e2 | 0) + q | 0) + k | 0;
    vr = _M0FPC15float30f2s__mul__pow5__inv__div__pow2(mv, q, i);
    vp = _M0FPC15float30f2s__mul__pow5__inv__div__pow2(mp, q, i);
    vm = _M0FPC15float30f2s__mul__pow5__inv__div__pow2(mm, q, i);
    if (q !== 0 && ((((vp >>> 0) - (1 >>> 0) | 0) >>> 0) / (10 >>> 0) | 0) >>> 0 <= ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
      const _p$138 = q - 1 | 0;
      const l = (61 + ((Math.imul(_p$138, 1217359) >> 19) + 1 | 0) | 0) - 1 | 0;
      last_removed_digit = (_M0FPC15float30f2s__mul__pow5__inv__div__pow2(mv, q - 1 | 0, (((-e2 | 0) + q | 0) - 1 | 0) + l | 0) >>> 0) % (10 >>> 0) | 0;
    }
    if (q <= 9) {
      if (((mv >>> 0) % (5 >>> 0) | 0) === 0) {
        vr_is_trailing_zeros = _M0FPC15float35f2s__multiple__of__power__of__5__32(mv, q);
      } else {
        if (even) {
          vm_is_trailing_zeros = _M0FPC15float35f2s__multiple__of__power__of__5__32(mm, q);
        } else {
          if (_M0FPC15float35f2s__multiple__of__power__of__5__32(mp, q)) {
            vp = (vp >>> 0) - (1 >>> 0) | 0;
          }
        }
      }
    }
  } else {
    const _p$138 = -e2 | 0;
    const q = Math.imul(_p$138, 732923) >> 20;
    e10 = q + e2 | 0;
    const i = (-e2 | 0) - q | 0;
    const k = ((Math.imul(i, 1217359) >> 19) + 1 | 0) - 61 | 0;
    let j = q - k | 0;
    vr = _M0FPC15float25f2s__mul__pow5__div__pow2(mv, i, j);
    vp = _M0FPC15float25f2s__mul__pow5__div__pow2(mp, i, j);
    vm = _M0FPC15float25f2s__mul__pow5__div__pow2(mm, i, j);
    if (q !== 0 && ((((vp >>> 0) - (1 >>> 0) | 0) >>> 0) / (10 >>> 0) | 0) >>> 0 <= ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
      const _tmp$2440 = q - 1 | 0;
      const _p$139 = i + 1 | 0;
      j = _tmp$2440 - (((Math.imul(_p$139, 1217359) >> 19) + 1 | 0) - 61 | 0) | 0;
      last_removed_digit = (_M0FPC15float25f2s__mul__pow5__div__pow2(mv, i + 1 | 0, j) >>> 0) % (10 >>> 0) | 0;
    }
    if (q <= 1) {
      vr_is_trailing_zeros = true;
      if (even) {
        vm_is_trailing_zeros = mm_shift === 1;
      } else {
        vp = (vp >>> 0) - (1 >>> 0) | 0;
      }
    } else {
      if (q < 31) {
        const _p$139 = q - 1 | 0;
        vr_is_trailing_zeros = (mv & ((1 << _p$139 >>> 0) - (1 >>> 0) | 0)) === 0;
      }
    }
  }
  let removed = 0;
  let output;
  if (vm_is_trailing_zeros || vr_is_trailing_zeros) {
    while (true) {
      if (((vp >>> 0) / (10 >>> 0) | 0) >>> 0 > ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
        vm_is_trailing_zeros = vm_is_trailing_zeros && ((vm >>> 0) - ((Math.imul((vm >>> 0) / (10 >>> 0) | 0, 10) | 0) >>> 0) | 0) === 0;
        vr_is_trailing_zeros = vr_is_trailing_zeros && last_removed_digit === 0;
        last_removed_digit = (vr >>> 0) % (10 >>> 0) | 0;
        vr = (vr >>> 0) / (10 >>> 0) | 0;
        vp = (vp >>> 0) / (10 >>> 0) | 0;
        vm = (vm >>> 0) / (10 >>> 0) | 0;
        removed = removed + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (vm_is_trailing_zeros) {
      while (true) {
        if (((vm >>> 0) % (10 >>> 0) | 0) === 0) {
          vr_is_trailing_zeros = vr_is_trailing_zeros && last_removed_digit === 0;
          last_removed_digit = (vr >>> 0) % (10 >>> 0) | 0;
          vr = (vr >>> 0) / (10 >>> 0) | 0;
          vm = (vm >>> 0) / (10 >>> 0) | 0;
          removed = removed + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    if (vr_is_trailing_zeros && (last_removed_digit === 5 && ((vr >>> 0) % (2 >>> 0) | 0) === 0)) {
      last_removed_digit = 4;
    }
    output = vr === vm && (!even || !vm_is_trailing_zeros) || last_removed_digit >>> 0 >= 5 >>> 0 ? (vr >>> 0) + (1 >>> 0) | 0 : vr;
  } else {
    while (true) {
      if (((vp >>> 0) / (10 >>> 0) | 0) >>> 0 > ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
        last_removed_digit = (vr >>> 0) % (10 >>> 0) | 0;
        vr = (vr >>> 0) / (10 >>> 0) | 0;
        vp = (vp >>> 0) / (10 >>> 0) | 0;
        vm = (vm >>> 0) / (10 >>> 0) | 0;
        removed = removed + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    output = vr === vm || last_removed_digit >>> 0 >= 5 >>> 0 ? (vr >>> 0) + (1 >>> 0) | 0 : vr;
  }
  return new _M0TPC15float17FloatingDecimal32(output, e10 + removed | 0);
}
function _M0MPC15float5Float4ceil(_tmp$2440) {
  return Math.ceil(_tmp$2440);
}
function _M0MPC15float5Float5floor(_tmp$2440) {
  return Math.floor(_tmp$2440);
}
function _M0IPC15float5FloatPB4Show10to__string(self) {
  const bits = $i32_reinterpret_f32(self);
  const ieee_mantissa = bits & 8388607;
  const ieee_exponent = bits >>> 23 & 255;
  if (ieee_exponent === 255 || ieee_exponent === 0 && ieee_mantissa === 0) {
    return String(self);
  }
  const decimal = _M0FPC15float3f2d(ieee_mantissa, ieee_exponent);
  let mantissa = decimal.mantissa;
  let exponent = decimal.exponent;
  while (true) {
    if (((mantissa >>> 0) % (10 >>> 0) | 0) === 0) {
      mantissa = (mantissa >>> 0) / (10 >>> 0) | 0;
      exponent = exponent + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const digits = _M0MPC14uint4UInt18to__string_2einner(mantissa, 10);
  const length = digits.length;
  const exp = (exponent + length | 0) - 1 | 0;
  const builder = _M0MPB13StringBuilder21StringBuilder_2einner(16);
  if ((bits >>> 31 | 0) !== 0) {
    _M0IPB13StringBuilderPB6Logger11write__char(builder, 45);
  }
  if (!(exp >= -6 && exp < 21)) {
    _M0IPB13StringBuilderPB6Logger11write__view(builder, _M0MPC16string6String21clamped__view_2einner(digits, 0, _M0IPC15float5FloatPB4Show10to__stringN6constrS1697));
    if (length > 1) {
      const _p$138 = ".";
      builder.val = `${builder.val}${_p$138}`;
      _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(builder, _M0MPC16string6String21clamped__view_2einner(digits, 1, undefined));
    }
    const _p$138 = "e";
    builder.val = `${builder.val}${_p$138}`;
    _M0MPB13StringBuilder13write__objectGcE(builder, exp < 0 ? 45 : 43);
    _M0MPB13StringBuilder13write__objectGiE(builder, exp < 0 ? -exp | 0 : exp);
  } else {
    if (exp < 0) {
      const _p$138 = "0.";
      builder.val = `${builder.val}${_p$138}`;
      const _bind$108 = (-exp | 0) - 1 | 0;
      let _tmp$2440 = 0;
      while (true) {
        const _ = _tmp$2440;
        if (_ < _bind$108) {
          _M0IPB13StringBuilderPB6Logger11write__char(builder, 48);
          _tmp$2440 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      builder.val = `${builder.val}${digits}`;
    } else {
      if ((exp + 1 | 0) >= length) {
        builder.val = `${builder.val}${digits}`;
        const _bind$108 = (exp + 1 | 0) - length | 0;
        let _tmp$2440 = 0;
        while (true) {
          const _ = _tmp$2440;
          if (_ < _bind$108) {
            _M0IPB13StringBuilderPB6Logger11write__char(builder, 48);
            _tmp$2440 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(builder, _M0MPC16string6String21clamped__view_2einner(digits, 0, exp + 1 | 0));
        const _p$138 = ".";
        builder.val = `${builder.val}${_p$138}`;
        _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(builder, _M0MPC16string6String21clamped__view_2einner(digits, exp + 1 | 0, undefined));
      }
    }
  }
  return builder.val;
}
function _M0MPC15float5Float3min(self, other) {
  return self !== self ? other : other !== other ? self : self < other ? self : other;
}
function _M0MPC15float5Float3max(self, other) {
  return self !== self ? other : other !== other ? self : self > other ? self : other;
}
function _M0MPC15float5Float5clamp(self, min, max) {
  return min <= max ? (self < min ? min : self > max ? max : self) : $panic();
}
function _M0IP35azhzx4mk486common13EntitySubKindPB2Eq5equal(_x_956, _x_957) {
  switch (_x_956) {
    case 0: {
      if (_x_957 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_957 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_957 === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      if (_x_957 === 3) {
        return true;
      } else {
        return false;
      }
    }
    case 4: {
      if (_x_957 === 4) {
        return true;
      } else {
        return false;
      }
    }
    case 5: {
      if (_x_957 === 5) {
        return true;
      } else {
        return false;
      }
    }
    case 6: {
      if (_x_957 === 6) {
        return true;
      } else {
        return false;
      }
    }
    case 7: {
      if (_x_957 === 7) {
        return true;
      } else {
        return false;
      }
    }
    case 8: {
      if (_x_957 === 8) {
        return true;
      } else {
        return false;
      }
    }
    case 9: {
      if (_x_957 === 9) {
        return true;
      } else {
        return false;
      }
    }
    case 10: {
      if (_x_957 === 10) {
        return true;
      } else {
        return false;
      }
    }
    case 11: {
      if (_x_957 === 11) {
        return true;
      } else {
        return false;
      }
    }
    case 12: {
      if (_x_957 === 12) {
        return true;
      } else {
        return false;
      }
    }
    case 13: {
      if (_x_957 === 13) {
        return true;
      } else {
        return false;
      }
    }
    case 14: {
      if (_x_957 === 14) {
        return true;
      } else {
        return false;
      }
    }
    case 15: {
      if (_x_957 === 15) {
        return true;
      } else {
        return false;
      }
    }
    case 16: {
      if (_x_957 === 16) {
        return true;
      } else {
        return false;
      }
    }
    case 17: {
      if (_x_957 === 17) {
        return true;
      } else {
        return false;
      }
    }
    case 18: {
      if (_x_957 === 18) {
        return true;
      } else {
        return false;
      }
    }
    case 19: {
      if (_x_957 === 19) {
        return true;
      } else {
        return false;
      }
    }
    case 20: {
      if (_x_957 === 20) {
        return true;
      } else {
        return false;
      }
    }
    case 21: {
      if (_x_957 === 21) {
        return true;
      } else {
        return false;
      }
    }
    case 22: {
      if (_x_957 === 22) {
        return true;
      } else {
        return false;
      }
    }
    case 23: {
      if (_x_957 === 23) {
        return true;
      } else {
        return false;
      }
    }
    case 24: {
      if (_x_957 === 24) {
        return true;
      } else {
        return false;
      }
    }
    case 25: {
      if (_x_957 === 25) {
        return true;
      } else {
        return false;
      }
    }
    case 26: {
      if (_x_957 === 26) {
        return true;
      } else {
        return false;
      }
    }
    case 27: {
      if (_x_957 === 27) {
        return true;
      } else {
        return false;
      }
    }
    case 28: {
      if (_x_957 === 28) {
        return true;
      } else {
        return false;
      }
    }
    case 29: {
      if (_x_957 === 29) {
        return true;
      } else {
        return false;
      }
    }
    case 30: {
      if (_x_957 === 30) {
        return true;
      } else {
        return false;
      }
    }
    case 31: {
      if (_x_957 === 31) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_957 === 32) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0IP35azhzx4mk486common10EntityTypePB2Eq5equal(_x_904, _x_905) {
  switch (_x_904) {
    case 0: {
      if (_x_905 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_905 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_905 === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      if (_x_905 === 3) {
        return true;
      } else {
        return false;
      }
    }
    case 4: {
      if (_x_905 === 4) {
        return true;
      } else {
        return false;
      }
    }
    case 5: {
      if (_x_905 === 5) {
        return true;
      } else {
        return false;
      }
    }
    case 6: {
      if (_x_905 === 6) {
        return true;
      } else {
        return false;
      }
    }
    case 7: {
      if (_x_905 === 7) {
        return true;
      } else {
        return false;
      }
    }
    case 8: {
      if (_x_905 === 8) {
        return true;
      } else {
        return false;
      }
    }
    case 9: {
      if (_x_905 === 9) {
        return true;
      } else {
        return false;
      }
    }
    case 10: {
      if (_x_905 === 10) {
        return true;
      } else {
        return false;
      }
    }
    case 11: {
      if (_x_905 === 11) {
        return true;
      } else {
        return false;
      }
    }
    case 12: {
      if (_x_905 === 12) {
        return true;
      } else {
        return false;
      }
    }
    case 13: {
      if (_x_905 === 13) {
        return true;
      } else {
        return false;
      }
    }
    case 14: {
      if (_x_905 === 14) {
        return true;
      } else {
        return false;
      }
    }
    case 15: {
      if (_x_905 === 15) {
        return true;
      } else {
        return false;
      }
    }
    case 16: {
      if (_x_905 === 16) {
        return true;
      } else {
        return false;
      }
    }
    case 17: {
      if (_x_905 === 17) {
        return true;
      } else {
        return false;
      }
    }
    case 18: {
      if (_x_905 === 18) {
        return true;
      } else {
        return false;
      }
    }
    case 19: {
      if (_x_905 === 19) {
        return true;
      } else {
        return false;
      }
    }
    case 20: {
      if (_x_905 === 20) {
        return true;
      } else {
        return false;
      }
    }
    case 21: {
      if (_x_905 === 21) {
        return true;
      } else {
        return false;
      }
    }
    case 22: {
      if (_x_905 === 22) {
        return true;
      } else {
        return false;
      }
    }
    case 23: {
      if (_x_905 === 23) {
        return true;
      } else {
        return false;
      }
    }
    case 24: {
      if (_x_905 === 24) {
        return true;
      } else {
        return false;
      }
    }
    case 25: {
      if (_x_905 === 25) {
        return true;
      } else {
        return false;
      }
    }
    case 26: {
      if (_x_905 === 26) {
        return true;
      } else {
        return false;
      }
    }
    case 27: {
      if (_x_905 === 27) {
        return true;
      } else {
        return false;
      }
    }
    case 28: {
      if (_x_905 === 28) {
        return true;
      } else {
        return false;
      }
    }
    case 29: {
      if (_x_905 === 29) {
        return true;
      } else {
        return false;
      }
    }
    case 30: {
      if (_x_905 === 30) {
        return true;
      } else {
        return false;
      }
    }
    case 31: {
      if (_x_905 === 31) {
        return true;
      } else {
        return false;
      }
    }
    case 32: {
      if (_x_905 === 32) {
        return true;
      } else {
        return false;
      }
    }
    case 33: {
      if (_x_905 === 33) {
        return true;
      } else {
        return false;
      }
    }
    case 34: {
      if (_x_905 === 34) {
        return true;
      } else {
        return false;
      }
    }
    case 35: {
      if (_x_905 === 35) {
        return true;
      } else {
        return false;
      }
    }
    case 36: {
      if (_x_905 === 36) {
        return true;
      } else {
        return false;
      }
    }
    case 37: {
      if (_x_905 === 37) {
        return true;
      } else {
        return false;
      }
    }
    case 38: {
      if (_x_905 === 38) {
        return true;
      } else {
        return false;
      }
    }
    case 39: {
      if (_x_905 === 39) {
        return true;
      } else {
        return false;
      }
    }
    case 40: {
      if (_x_905 === 40) {
        return true;
      } else {
        return false;
      }
    }
    case 41: {
      if (_x_905 === 41) {
        return true;
      } else {
        return false;
      }
    }
    case 42: {
      if (_x_905 === 42) {
        return true;
      } else {
        return false;
      }
    }
    case 43: {
      if (_x_905 === 43) {
        return true;
      } else {
        return false;
      }
    }
    case 44: {
      if (_x_905 === 44) {
        return true;
      } else {
        return false;
      }
    }
    case 45: {
      if (_x_905 === 45) {
        return true;
      } else {
        return false;
      }
    }
    case 46: {
      if (_x_905 === 46) {
        return true;
      } else {
        return false;
      }
    }
    case 47: {
      if (_x_905 === 47) {
        return true;
      } else {
        return false;
      }
    }
    case 48: {
      if (_x_905 === 48) {
        return true;
      } else {
        return false;
      }
    }
    case 49: {
      if (_x_905 === 49) {
        return true;
      } else {
        return false;
      }
    }
    case 50: {
      if (_x_905 === 50) {
        return true;
      } else {
        return false;
      }
    }
    case 51: {
      if (_x_905 === 51) {
        return true;
      } else {
        return false;
      }
    }
    case 52: {
      if (_x_905 === 52) {
        return true;
      } else {
        return false;
      }
    }
    case 53: {
      if (_x_905 === 53) {
        return true;
      } else {
        return false;
      }
    }
    case 54: {
      if (_x_905 === 54) {
        return true;
      } else {
        return false;
      }
    }
    case 55: {
      if (_x_905 === 55) {
        return true;
      } else {
        return false;
      }
    }
    case 56: {
      if (_x_905 === 56) {
        return true;
      } else {
        return false;
      }
    }
    case 57: {
      if (_x_905 === 57) {
        return true;
      } else {
        return false;
      }
    }
    case 58: {
      if (_x_905 === 58) {
        return true;
      } else {
        return false;
      }
    }
    case 59: {
      if (_x_905 === 59) {
        return true;
      } else {
        return false;
      }
    }
    case 60: {
      if (_x_905 === 60) {
        return true;
      } else {
        return false;
      }
    }
    case 61: {
      if (_x_905 === 61) {
        return true;
      } else {
        return false;
      }
    }
    case 62: {
      if (_x_905 === 62) {
        return true;
      } else {
        return false;
      }
    }
    case 63: {
      if (_x_905 === 63) {
        return true;
      } else {
        return false;
      }
    }
    case 64: {
      if (_x_905 === 64) {
        return true;
      } else {
        return false;
      }
    }
    case 65: {
      if (_x_905 === 65) {
        return true;
      } else {
        return false;
      }
    }
    case 66: {
      if (_x_905 === 66) {
        return true;
      } else {
        return false;
      }
    }
    case 67: {
      if (_x_905 === 67) {
        return true;
      } else {
        return false;
      }
    }
    case 68: {
      if (_x_905 === 68) {
        return true;
      } else {
        return false;
      }
    }
    case 69: {
      if (_x_905 === 69) {
        return true;
      } else {
        return false;
      }
    }
    case 70: {
      if (_x_905 === 70) {
        return true;
      } else {
        return false;
      }
    }
    case 71: {
      if (_x_905 === 71) {
        return true;
      } else {
        return false;
      }
    }
    case 72: {
      if (_x_905 === 72) {
        return true;
      } else {
        return false;
      }
    }
    case 73: {
      if (_x_905 === 73) {
        return true;
      } else {
        return false;
      }
    }
    case 74: {
      if (_x_905 === 74) {
        return true;
      } else {
        return false;
      }
    }
    case 75: {
      if (_x_905 === 75) {
        return true;
      } else {
        return false;
      }
    }
    case 76: {
      if (_x_905 === 76) {
        return true;
      } else {
        return false;
      }
    }
    case 77: {
      if (_x_905 === 77) {
        return true;
      } else {
        return false;
      }
    }
    case 78: {
      if (_x_905 === 78) {
        return true;
      } else {
        return false;
      }
    }
    case 79: {
      if (_x_905 === 79) {
        return true;
      } else {
        return false;
      }
    }
    case 80: {
      if (_x_905 === 80) {
        return true;
      } else {
        return false;
      }
    }
    case 81: {
      if (_x_905 === 81) {
        return true;
      } else {
        return false;
      }
    }
    case 82: {
      if (_x_905 === 82) {
        return true;
      } else {
        return false;
      }
    }
    case 83: {
      if (_x_905 === 83) {
        return true;
      } else {
        return false;
      }
    }
    case 84: {
      if (_x_905 === 84) {
        return true;
      } else {
        return false;
      }
    }
    case 85: {
      if (_x_905 === 85) {
        return true;
      } else {
        return false;
      }
    }
    case 86: {
      if (_x_905 === 86) {
        return true;
      } else {
        return false;
      }
    }
    case 87: {
      if (_x_905 === 87) {
        return true;
      } else {
        return false;
      }
    }
    case 88: {
      if (_x_905 === 88) {
        return true;
      } else {
        return false;
      }
    }
    case 89: {
      if (_x_905 === 89) {
        return true;
      } else {
        return false;
      }
    }
    case 90: {
      if (_x_905 === 90) {
        return true;
      } else {
        return false;
      }
    }
    case 91: {
      if (_x_905 === 91) {
        return true;
      } else {
        return false;
      }
    }
    case 92: {
      if (_x_905 === 92) {
        return true;
      } else {
        return false;
      }
    }
    case 93: {
      if (_x_905 === 93) {
        return true;
      } else {
        return false;
      }
    }
    case 94: {
      if (_x_905 === 94) {
        return true;
      } else {
        return false;
      }
    }
    case 95: {
      if (_x_905 === 95) {
        return true;
      } else {
        return false;
      }
    }
    case 96: {
      if (_x_905 === 96) {
        return true;
      } else {
        return false;
      }
    }
    case 97: {
      if (_x_905 === 97) {
        return true;
      } else {
        return false;
      }
    }
    case 98: {
      if (_x_905 === 98) {
        return true;
      } else {
        return false;
      }
    }
    case 99: {
      if (_x_905 === 99) {
        return true;
      } else {
        return false;
      }
    }
    case 100: {
      if (_x_905 === 100) {
        return true;
      } else {
        return false;
      }
    }
    case 101: {
      if (_x_905 === 101) {
        return true;
      } else {
        return false;
      }
    }
    case 102: {
      if (_x_905 === 102) {
        return true;
      } else {
        return false;
      }
    }
    case 103: {
      if (_x_905 === 103) {
        return true;
      } else {
        return false;
      }
    }
    case 104: {
      if (_x_905 === 104) {
        return true;
      } else {
        return false;
      }
    }
    case 105: {
      if (_x_905 === 105) {
        return true;
      } else {
        return false;
      }
    }
    case 106: {
      if (_x_905 === 106) {
        return true;
      } else {
        return false;
      }
    }
    case 107: {
      if (_x_905 === 107) {
        return true;
      } else {
        return false;
      }
    }
    case 108: {
      if (_x_905 === 108) {
        return true;
      } else {
        return false;
      }
    }
    case 109: {
      if (_x_905 === 109) {
        return true;
      } else {
        return false;
      }
    }
    case 110: {
      if (_x_905 === 110) {
        return true;
      } else {
        return false;
      }
    }
    case 111: {
      if (_x_905 === 111) {
        return true;
      } else {
        return false;
      }
    }
    case 112: {
      if (_x_905 === 112) {
        return true;
      } else {
        return false;
      }
    }
    case 113: {
      if (_x_905 === 113) {
        return true;
      } else {
        return false;
      }
    }
    case 114: {
      if (_x_905 === 114) {
        return true;
      } else {
        return false;
      }
    }
    case 115: {
      if (_x_905 === 115) {
        return true;
      } else {
        return false;
      }
    }
    case 116: {
      if (_x_905 === 116) {
        return true;
      } else {
        return false;
      }
    }
    case 117: {
      if (_x_905 === 117) {
        return true;
      } else {
        return false;
      }
    }
    case 118: {
      if (_x_905 === 118) {
        return true;
      } else {
        return false;
      }
    }
    case 119: {
      if (_x_905 === 119) {
        return true;
      } else {
        return false;
      }
    }
    case 120: {
      if (_x_905 === 120) {
        return true;
      } else {
        return false;
      }
    }
    case 121: {
      if (_x_905 === 121) {
        return true;
      } else {
        return false;
      }
    }
    case 122: {
      if (_x_905 === 122) {
        return true;
      } else {
        return false;
      }
    }
    case 123: {
      if (_x_905 === 123) {
        return true;
      } else {
        return false;
      }
    }
    case 124: {
      if (_x_905 === 124) {
        return true;
      } else {
        return false;
      }
    }
    case 125: {
      if (_x_905 === 125) {
        return true;
      } else {
        return false;
      }
    }
    case 126: {
      if (_x_905 === 126) {
        return true;
      } else {
        return false;
      }
    }
    case 127: {
      if (_x_905 === 127) {
        return true;
      } else {
        return false;
      }
    }
    case 128: {
      if (_x_905 === 128) {
        return true;
      } else {
        return false;
      }
    }
    case 129: {
      if (_x_905 === 129) {
        return true;
      } else {
        return false;
      }
    }
    case 130: {
      if (_x_905 === 130) {
        return true;
      } else {
        return false;
      }
    }
    case 131: {
      if (_x_905 === 131) {
        return true;
      } else {
        return false;
      }
    }
    case 132: {
      if (_x_905 === 132) {
        return true;
      } else {
        return false;
      }
    }
    case 133: {
      if (_x_905 === 133) {
        return true;
      } else {
        return false;
      }
    }
    case 134: {
      if (_x_905 === 134) {
        return true;
      } else {
        return false;
      }
    }
    case 135: {
      if (_x_905 === 135) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_905 === 136) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0IP35azhzx4mk486common10EntityKindPB2Eq5equal(_x_854, _x_855) {
  switch (_x_854) {
    case 0: {
      if (_x_855 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_855 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_855 === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      if (_x_855 === 3) {
        return true;
      } else {
        return false;
      }
    }
    case 4: {
      if (_x_855 === 4) {
        return true;
      } else {
        return false;
      }
    }
    case 5: {
      if (_x_855 === 5) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_855 === 6) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0IP35azhzx4mk486common13RelativeCoordPB7Compare7compare(_x_750, _x_751) {
  const _bind$108 = $compare_int(_x_750.x, _x_751.x);
  if (_bind$108 === 0) {
    return $compare_int(_x_750.y, _x_751.y);
  } else {
    return _bind$108;
  }
}
function _M0FP35azhzx4mk486common8i16__sat(v) {
  return _M0MPC13int3Int5clamp(v, -32768, 32767);
}
function _M0IP35azhzx4mk486common8VelocityPB3Add3add(self, other) {
  return _M0FP35azhzx4mk486common8i16__sat(self + other | 0);
}
function _M0IP35azhzx4mk486common8VelocityPB3Neg3neg(self) {
  return _M0FP35azhzx4mk486common8i16__sat(-self | 0);
}
function _M0FP35azhzx4mk486common19float__to__i32__sat(x) {
  return x !== x ? 0 : x >= Math.fround(2147483600) ? 2147483647 : x < Math.fround(-2147483600) ? -2147483648 : _M0MPC15float5Float7to__int(x);
}
function _M0FP35azhzx4mk486common19float__to__i16__sat(x) {
  return _M0FP35azhzx4mk486common8i16__sat(_M0FP35azhzx4mk486common19float__to__i32__sat(x));
}
function _M0MP35azhzx4mk486common8Velocity10mul__float(self, value) {
  return _M0FP35azhzx4mk486common19float__to__i16__sat(Math.fround(Math.fround(self) * value));
}
function _M0MP35azhzx4mk486common8Velocity9from__mps(mps) {
  return _M0FP35azhzx4mk486common19float__to__i16__sat(Math.fround(mps * Math.fround(32)));
}
function _M0MP35azhzx4mk486common8Velocity5clamp(self, min, max) {
  return _M0MPC13int3Int5clamp(self, min, max);
}
function _M0MP35azhzx4mk486common8Velocity16clamp__magnitude(self, max) {
  return _M0MP35azhzx4mk486common8Velocity5clamp(self, _M0IP35azhzx4mk486common8VelocityPB3Neg3neg(max), max);
}
function _M0MP35azhzx4mk486common8Velocity3abs(self) {
  return self === -32768 ? -32768 : self < 0 ? -self | 0 : self;
}
function _M0MP35azhzx4mk486common4Vec23new(x, y) {
  return new _M0TP35azhzx4mk486common4Vec2(x, y);
}
function _M0IP35azhzx4mk486common4Vec2PB3Add3add(self, other) {
  return new _M0TP35azhzx4mk486common4Vec2(Math.fround(self.x + other.x), Math.fround(self.y + other.y));
}
function _M0IP35azhzx4mk486common4Vec2PB3Sub3sub(self, other) {
  return new _M0TP35azhzx4mk486common4Vec2(Math.fround(self.x - other.x), Math.fround(self.y - other.y));
}
function _M0MP35azhzx4mk486common4Vec210mul__float(self, scalar) {
  return new _M0TP35azhzx4mk486common4Vec2(Math.fround(self.x * scalar), Math.fround(self.y * scalar));
}
function _M0MP35azhzx4mk486common4Vec23max(self, other) {
  return new _M0TP35azhzx4mk486common4Vec2(_M0MPC15float5Float3max(self.x, other.x), _M0MPC15float5Float3max(self.y, other.y));
}
function _M0MP35azhzx4mk486common4Vec217distance__squared(self, other) {
  const _p$138 = _M0IP35azhzx4mk486common4Vec2PB3Sub3sub(self, other);
  return Math.fround(Math.fround(_p$138.x * _p$138.x) + Math.fround(_p$138.y * _p$138.y));
}
function _M0MP35azhzx4mk486common4Vec219normalize__or__zero(self) {
  const len = Math.fround(Math.sqrt(Math.fround(Math.fround(self.x * self.x) + Math.fround(self.y * self.y))));
  if (len > Math.fround(0)) {
    const len_rcp = Math.fround(Math.fround(1) / len);
    return new _M0TP35azhzx4mk486common4Vec2(Math.fround(self.x * len_rcp), Math.fround(self.y * len_rcp));
  } else {
    return _M0MP35azhzx4mk486common4Vec24zeroN6recordS3332;
  }
}
function _M0MP35azhzx4mk486common4Vec213project__onto(self, rhs) {
  const dot = Math.fround(Math.fround(self.x * rhs.x) + Math.fround(self.y * rhs.y));
  const other_len_sq_rcp = Math.fround(Math.fround(1) / Math.fround(Math.fround(rhs.x * rhs.x) + Math.fround(rhs.y * rhs.y)));
  return new _M0TP35azhzx4mk486common4Vec2(Math.fround(Math.fround(rhs.x * dot) * other_len_sq_rcp), Math.fround(Math.fround(rhs.y * dot) * other_len_sq_rcp));
}
function _M0MP35azhzx4mk486common4Vec218clamp__length__max(self, max) {
  const len = Math.fround(Math.sqrt(Math.fround(Math.fround(self.x * self.x) + Math.fround(self.y * self.y))));
  return len > max ? _M0MP35azhzx4mk486common4Vec210mul__float(self, Math.fround(max / len)) : self;
}
function _M0MP35azhzx4mk486common4Vec24perp(self) {
  return new _M0TP35azhzx4mk486common4Vec2(-self.y, self.x);
}
function _M0MP35azhzx4mk486common4Vec23abs(self) {
  return new _M0TP35azhzx4mk486common4Vec2(Math.fround(Math.abs(self.x)), Math.fround(Math.abs(self.y)));
}
function _M0FP35azhzx4mk486common20deterministic__atan2(y, x) {
  if (x !== x || y !== y) {
    return Math.fround(Math.fround(0) / Math.fround(0));
  }
  const ax = Math.fround(Math.abs(x));
  const ay = Math.fround(Math.abs(y));
  const a = Math.fround(_M0MPC15float5Float3min(ax, ay) / _M0MPC15float5Float3max(ax, ay));
  const s = Math.fround(a * a);
  let r = Math.fround(Math.fround(Math.fround(Math.fround(Math.fround(Math.fround(Math.fround(Math.fround(-0.046496473) * s) + Math.fround(0.15931422)) * s) - Math.fround(0.32762277)) * s) * a) + a);
  if (ay > ax) {
    r = Math.fround(Math.fround(1.5707964) - r);
  }
  if (x < Math.fround(0)) {
    r = Math.fround(Math.fround(3.1415927) - r);
  }
  if (y < Math.fround(0)) {
    r = -r;
  }
  const _p$138 = r;
  if (_p$138 >= _M0FPC15float10min__value && _p$138 <= _M0FPC15float10max__value) {
    return r;
  } else {
    return Math.fround(0);
  }
}
function _M0MP35azhzx4mk486common5Angle13from__radians(radians) {
  const _p$138 = _M0FP35azhzx4mk486common19float__to__i32__sat(Math.fround(radians * Math.fround(Math.fround(32767) / Math.fround(3.1415927))));
  return (_p$138 + 32768 & 65535) - 32768 | 0;
}
function _M0MP35azhzx4mk486common5Angle11from__atan2(y, x) {
  return _M0MP35azhzx4mk486common5Angle13from__radians(_M0FP35azhzx4mk486common20deterministic__atan2(y, x));
}
function _M0FP35azhzx4mk486common16level__to__score(level) {
  const _tmp$2440 = Math.imul(level, level) | 0;
  const _p$138 = level - 3 | 0;
  return Math.imul((_tmp$2440 + (1 << (_p$138 > 0 ? _p$138 : 0)) | 0) - 2 | 0, 10) | 0;
}
function _M0FP35azhzx4mk486common16score__to__level(score) {
  let _tmp$2440 = 2;
  let _tmp$2441 = true;
  while (true) {
    const level = _tmp$2440;
    const _more = _tmp$2441;
    if (_more) {
      if (score < _M0FP35azhzx4mk486common16level__to__score(level)) {
        return level - 1 | 0;
      }
      _tmp$2440 = level + 1 | 0;
      _tmp$2441 = level < 10;
      continue;
    } else {
      break;
    }
  }
  return 10;
}
function _M0FP35azhzx4mk486common17map__ranges__fast(number, old_start, old_end, new_start, new_end, clamp_low, clamp_high) {
  const old_range = Math.fround(old_end - old_start);
  const new_range = Math.fround(new_end - new_start);
  const mul = Math.fround(new_range / old_range);
  const add = Math.fround(Math.fround(-old_start * mul) + new_start);
  let result = Math.fround(Math.fround(number * mul) + add);
  if (clamp_low) {
    result = _M0MPC15float5Float3max(result, new_start);
  }
  if (clamp_high) {
    result = _M0MPC15float5Float3min(result, new_end);
  }
  return result;
}
function _M0FP35azhzx4mk486common11map__ranges(number, old_start, old_end, new_start, new_end, clamp_to_range) {
  let old_start$2;
  let old_end$2;
  let new_start$2;
  let new_end$2;
  _L: {
    if (clamp_to_range && new_end < new_start) {
      old_start$2 = old_end;
      old_end$2 = old_start;
      new_start$2 = new_end;
      new_end$2 = new_start;
      break _L;
    } else {
      old_start$2 = old_start;
      old_end$2 = old_end;
      new_start$2 = new_start;
      new_end$2 = new_end;
      break _L;
    }
  }
  return _M0FP35azhzx4mk486common17map__ranges__fast(number, old_start$2, old_end$2, new_start$2, new_end$2, clamp_to_range, clamp_to_range);
}
function _M0FP35azhzx4mk486common11kill__score(score, killer_score) {
  const raw = 10 + (score / 4 | 0) | 0;
  const _p$138 = _M0FP35azhzx4mk486common16level__to__score(10);
  const killer_score$2 = killer_score < _p$138 ? killer_score : _p$138;
  return (killer_score$2 / 16 | 0) >= score ? 0 : (killer_score$2 / 8 | 0) >= score ? raw / 4 | 0 : (killer_score$2 / 4 | 0) >= score ? raw / 2 | 0 : (killer_score$2 / 2 | 0) >= score ? (Math.imul(raw, 2) | 0) / 3 | 0 : raw;
}
function _M0FP35azhzx4mk486common14respawn__score(score, killer_score, loot_value, rank) {
  let kill;
  if (killer_score === undefined) {
    kill = score / 10 | 0;
  } else {
    const _Some = killer_score;
    const _k = _Some;
    kill = _M0FP35azhzx4mk486common11kill__score(score, _k);
  }
  let ranked;
  if (rank === undefined) {
    ranked = false;
  } else {
    const _Some = rank;
    const _r = _Some;
    ranked = _r >= 6;
  }
  const penalty = ranked ? (Math.imul(kill, 13) | 0) / 10 | 0 : (Math.imul(kill, 15) | 0) / 10 | 0;
  const _p$138 = score - penalty | 0;
  const _p$139 = (_p$138 > 0 ? _p$138 : 0) - loot_value | 0;
  const _p$140 = _p$139 > 0 ? _p$139 : 0;
  const _p$141 = _M0FP35azhzx4mk486common16level__to__score(8);
  return _p$140 < _p$141 ? _p$140 : _p$141;
}
function _M0FP35azhzx4mk486common10ram__score(score, killer_score) {
  return _M0FP35azhzx4mk486common11kill__score(score, killer_score) / 2 | 0;
}
function _M0FP35azhzx4mk486common21natural__death__coins(score) {
  const _p$138 = (score / 4 | 0) / 10 | 0;
  return _p$138 < 200 ? _p$138 : 200;
}
function _M0MP35azhzx4mk486common9Transform3new() {
  return new _M0TP35azhzx4mk486common9Transform(_M0MP35azhzx4mk486common4Vec24zeroN6recordS3332, 0, 0);
}
function _M0MP35azhzx4mk486common5Angle3abs(self) {
  return self === -32768 ? 32767 : self < 0 ? -self | 0 : self;
}
function _M0MP35azhzx4mk486common5Angle16clamp__magnitude(self, max) {
  return max >= 0 ? _M0MPC13int3Int5clamp(self, -max | 0, max) : self;
}
function _M0MP35azhzx4mk486common5Angle13from__degrees(degrees) {
  return _M0MP35azhzx4mk486common5Angle13from__radians(Math.fround(degrees * Math.fround(Math.fround(3.1415927) / Math.fround(180))));
}
function _M0MP35azhzx4mk486common9Transform15apply__guidance(self, data, guidance, max_speed_in, delta_seconds) {
  const _p$138 = data.speed;
  let max_speed = _M0MPC15float5Float3min(max_speed_in, Math.fround(Math.fround(_p$138) * Math.fround(0.03125)));
  let _tmp$2440;
  if (_M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk486common10EntityKindE(data.kind, 2)) {
    const _bind$108 = data.sub_kind;
    let _tmp$2441;
    switch (_bind$108) {
      case 26: {
        _tmp$2441 = true;
        break;
      }
      case 22: {
        _tmp$2441 = true;
        break;
      }
      case 14: {
        _tmp$2441 = true;
        break;
      }
      case 5: {
        _tmp$2441 = true;
        break;
      }
      default: {
        _tmp$2441 = false;
      }
    }
    _tmp$2440 = !_tmp$2441;
  } else {
    _tmp$2440 = false;
  }
  if (_tmp$2440) {
    const delta_angle = _M0IP35azhzx4mk486common5AnglePB3Sub3sub(guidance.direction_target, self.direction);
    const _bind$108 = data.kind;
    let turn_rate;
    if (_bind$108 === 1) {
      turn_rate = Math.fround(Math.fround(0.125) + Math.fround(Math.fround(20) / data.length));
    } else {
      const _bind$109 = data.kind;
      if (_bind$109 === 0) {
        const _tmp$2441 = Math.fround(2);
        const _tmp$2442 = Math.fround(1);
        const _p$139 = _M0MP35azhzx4mk486common8Velocity3abs(self.velocity);
        const _tmp$2443 = Math.fround(Math.fround(_p$139) * Math.fround(0.03125));
        const _tmp$2444 = Math.fround(1);
        const _p$140 = data.speed;
        turn_rate = Math.fround(_tmp$2441 * _M0MPC15float5Float3max(Math.fround(_tmp$2442 - Math.fround(_tmp$2443 / Math.fround(_tmp$2444 + Math.fround(Math.fround(_p$140) * Math.fround(0.03125))))), Math.fround(0.5)));
      } else {
        const _tmp$2441 = Math.fround(1);
        const _p$139 = _M0MP35azhzx4mk486common8Velocity3abs(self.velocity);
        const _tmp$2442 = Math.fround(Math.fround(_p$139) * Math.fround(0.03125));
        const _tmp$2443 = Math.fround(1);
        const _p$140 = data.speed;
        turn_rate = _M0MPC15float5Float3max(Math.fround(_tmp$2441 - Math.fround(_tmp$2442 / Math.fround(_tmp$2443 + Math.fround(Math.fround(_p$140) * Math.fround(0.03125))))), Math.fround(0.3));
      }
    }
    const turn_max = _M0MP35azhzx4mk486common5Angle13from__radians(_M0MPC15float5Float5clamp(Math.fround(delta_seconds * turn_rate), Math.fround(0), Math.fround(3.1415927)));
    self.direction = _M0IP35azhzx4mk486common5AnglePB3Add3add(self.direction, _M0MP35azhzx4mk486common5Angle16clamp__magnitude(delta_angle, turn_max));
    const _bind$109 = data.sub_kind;
    if (_bind$109 === 31) {
      if (_M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common5AngleE(_M0MP35azhzx4mk486common5Angle3abs(delta_angle), _M0MP35azhzx4mk486common5Angle13from__degrees(Math.fround(80)))) {
        max_speed = Math.fround(max_speed * Math.fround(Math.fround(1) / Math.fround(3)));
      }
    }
  }
  const _p$139 = guidance.velocity_target;
  const target_velocity = _M0MPC15float5Float5clamp(Math.fround(Math.fround(_p$139) * Math.fround(0.03125)), Math.fround(max_speed * Math.fround(-0.33333334)), max_speed);
  const _p$140 = self.velocity;
  const delta_velocity = Math.fround(target_velocity - Math.fround(Math.fround(_p$140) * Math.fround(0.03125)));
  const max_accel = Math.fround(Math.fround(Math.fround(Math.fround(1) / Math.fround(3)) * delta_seconds) * _M0MPC15float5Float5clamp(max_speed, Math.fround(15), Math.fround(500)));
  const _bind$108 = data.sub_kind;
  let min_delta;
  if (_bind$108 === 9) {
    min_delta = Math.fround(Math.fround(-5) * max_accel);
  } else {
    min_delta = -max_accel;
  }
  const _p$141 = self.velocity;
  self.velocity = _M0MP35azhzx4mk486common8Velocity9from__mps(Math.fround(Math.fround(Math.fround(_p$141) * Math.fround(0.03125)) + _M0MPC15float5Float5clamp(delta_velocity, min_delta, max_accel)));
}
function _M0FP35azhzx4mk486common9fast__sin(x) {
  const v = $i32_reinterpret_f32(x);
  const sign = v & -2147483648;
  const abs_bits = v & 2147483647;
  const p = $i32_reinterpret_f32(Math.fround(0.20363937)) | sign;
  const r = $i32_reinterpret_f32(Math.fround(0.015124941)) | sign;
  const s = $i32_reinterpret_f32(Math.fround(-0.00322259)) ^ sign;
  const qpprox = Math.fround(Math.fround(_M0FP35azhzx4mk486common9fast__sinN14four__over__piS3440 * x) - Math.fround(Math.fround(_M0FP35azhzx4mk486common9fast__sinN18four__over__pi__sqS3441 * x) * $f32_reinterpret_i32(abs_bits)));
  const qpproxsq = Math.fround(qpprox * qpprox);
  return Math.fround(Math.fround(_M0FP35azhzx4mk486common9fast__sinN1qS3442 * qpprox) + Math.fround(qpproxsq * Math.fround($f32_reinterpret_i32(p) + Math.fround(qpproxsq * Math.fround($f32_reinterpret_i32(r) + Math.fround(qpproxsq * $f32_reinterpret_i32(s)))))));
}
function _M0FP35azhzx4mk486common9fast__cos(x) {
  const offset = x > _M0FP35azhzx4mk486common9fast__cosN8half__piS3452 ? _M0FP35azhzx4mk486common9fast__cosN24half__pi__minus__two__piS3453 : _M0FP35azhzx4mk486common9fast__cosN8half__piS3452;
  return _M0FP35azhzx4mk486common9fast__sin(Math.fround(x + offset));
}
function _M0MP35azhzx4mk486common5Angle7to__vec(self) {
  const radians = Math.fround(Math.fround(self) * Math.fround(Math.fround(3.1415927) / Math.fround(32767)));
  return _M0MP35azhzx4mk486common4Vec23new(_M0FP35azhzx4mk486common9fast__cos(radians), _M0FP35azhzx4mk486common9fast__sin(radians));
}
function _M0MP35azhzx4mk486common9Transform14do__kinematics(self, delta_seconds) {
  const _tmp$2440 = self.position;
  const _tmp$2441 = _M0MP35azhzx4mk486common5Angle7to__vec(self.direction);
  const _p$138 = self.velocity;
  self.position = _M0IP35azhzx4mk486common4Vec2PB3Add3add(_tmp$2440, _M0MP35azhzx4mk486common4Vec210mul__float(_M0MP35azhzx4mk486common4Vec210mul__float(_tmp$2441, Math.fround(Math.fround(_p$138) * Math.fround(0.03125))), delta_seconds));
}
function _M0MP35azhzx4mk486common9Transform28closest__point__on__keel__to(self, keel_length, position) {
  const pos_diff = _M0IP35azhzx4mk486common4Vec2PB3Sub3sub(position, self.position);
  return Math.fround(Math.fround(pos_diff.x * pos_diff.x) + Math.fround(pos_diff.y * pos_diff.y)) < Math.fround(1) ? self.position : _M0IP35azhzx4mk486common4Vec2PB3Add3add(self.position, _M0MP35azhzx4mk486common4Vec218clamp__length__max(_M0MP35azhzx4mk486common4Vec213project__onto(pos_diff, _M0MP35azhzx4mk486common5Angle7to__vec(self.direction)), Math.fround(keel_length * Math.fround(0.5))));
}
function _M0IP35azhzx4mk486common9TransformPB3Add3add(self, rhs) {
  const normal = _M0MP35azhzx4mk486common5Angle7to__vec(self.direction);
  const position = _M0MP35azhzx4mk486common4Vec23new(Math.fround(Math.fround(self.position.x + Math.fround(rhs.position.x * normal.x)) - Math.fround(rhs.position.y * normal.y)), Math.fround(Math.fround(self.position.y + Math.fround(rhs.position.x * normal.y)) + Math.fround(rhs.position.y * normal.x)));
  const direction = _M0IP35azhzx4mk486common5AnglePB3Add3add(self.direction, rhs.direction);
  const new_normal = _M0MP35azhzx4mk486common5Angle7to__vec(direction);
  const velocity = _M0IP35azhzx4mk486common8VelocityPB3Add3add(_M0MP35azhzx4mk486common8Velocity10mul__float(self.velocity, Math.fround(Math.fround(normal.x * new_normal.x) + Math.fround(normal.y * new_normal.y))), rhs.velocity);
  return new _M0TP35azhzx4mk486common9Transform(position, direction, velocity);
}
function _M0IP35azhzx4mk486common5TicksPB3Sub3sub(self, other) {
  const _p$138 = self - other | 0;
  return _p$138 & 65535;
}
function _M0FP35azhzx4mk486common8u16__sat(v) {
  return _M0MPC13int3Int5clamp(v, 0, 65535);
}
function _M0FP35azhzx4mk486common19float__to__u16__sat(x) {
  return _M0FP35azhzx4mk486common8u16__sat(_M0FP35azhzx4mk486common19float__to__i32__sat(x));
}
function _M0MP35azhzx4mk486common5Ticks10mul__float(self, value) {
  return _M0FP35azhzx4mk486common19float__to__u16__sat(Math.fround(Math.fround(self) * value));
}
function _M0MP35azhzx4mk486common5Ticks10from__secs(secs) {
  return _M0FP35azhzx4mk486common19float__to__u16__sat(Math.fround(secs * Math.fround(10)));
}
function _M0MP35azhzx4mk486common5Ticks19from__whole__millis(millis) {
  return _M0FP35azhzx4mk486common8u16__sat((Math.imul(millis, 10) | 0) / 1000 | 0);
}
function _M0MP35azhzx4mk486common5Ticks10from__repr(ticks) {
  return _M0FP35azhzx4mk486common8u16__sat(ticks);
}
function _M0MP35azhzx4mk486common5Ticks15saturating__add(self, rhs) {
  return _M0FP35azhzx4mk486common8u16__sat(self + rhs | 0);
}
function _M0MP35azhzx4mk486common5Ticks15saturating__sub(self, rhs) {
  return _M0FP35azhzx4mk486common8u16__sat(self - rhs | 0);
}
function _M0FP35azhzx4mk486common12from__damage(damage) {
  return _M0MP35azhzx4mk486common5Ticks10from__secs(Math.fround(damage * Math.fround(Math.fround(600) * Math.fround(0.1))));
}
function _M0MP35azhzx4mk486common5Ticks3min(self, other) {
  return self < other ? self : other;
}
function _M0MP35azhzx4mk486common3Mod21to__coord__and__value(self) {
  const x = self.data >> 10 & 63;
  const y = self.data >> 4 & 63;
  const amount = (self.data & 15) << 4;
  return { _0: new _M0TP35azhzx4mk486common13RelativeCoord(x, y), _1: amount };
}
function _M0MP35azhzx4mk486common3Mod3new(coord, value) {
  const x = coord.x & 63;
  const y = coord.y & 63;
  const real_value = value >> 4 & 15;
  const m = new _M0TP35azhzx4mk486common3Mod(x << 10 | y << 4 | real_value);
  _M0MP35azhzx4mk486common3Mod21to__coord__and__value(m);
  return m;
}
function _M0MP35azhzx4mk486common3Mod9to__bytes(self) {
  return { _0: self.data & 255, _1: self.data >> 8 & 255 };
}
function _M0MP35azhzx4mk486common8ChunkSet3new() {
  return new _M0TP35azhzx4mk486common8ChunkSet($make_array_len_and_init(4, 0n));
}
function _M0MP35azhzx4mk486common8ChunkSet10add__index(self, index) {
  const idx = index / 64 | 0;
  const bit = index % 64 | 0;
  const _tmp$2440 = self.data;
  const _tmp$2441 = self.data;
  if (idx >>> 0 < _tmp$2440.length) {
    _tmp$2440[idx] = BigInt.asUintN(64, (idx >>> 0 < _tmp$2441.length ? _tmp$2441[idx] : $oob()) | BigInt.asUintN(64, 1n << BigInt(bit & 63)));
  } else {
    $oob();
  }
}
function _M0MP35azhzx4mk486common8ChunkSet3add(self, chunk_id) {
  _M0MP35azhzx4mk486common8ChunkSet10add__index(self, chunk_id.x + (Math.imul(chunk_id.y, 16) | 0) | 0);
}
function _M0FP35azhzx4mk486common7i8__sat(v) {
  return _M0MPC13int3Int5clamp(v, -128, 127);
}
function _M0FP35azhzx4mk486common16lookup__altitude(data) {
  const data$2 = _M0MPC13int3Int5clamp(data + 6 | 0, 0, 255);
  const _tmp$2440 = data$2 >> 4;
  const low = _tmp$2440 >>> 0 < _M0FP35azhzx4mk486common13altitude__lut.length ? _M0FP35azhzx4mk486common13altitude__lut[_tmp$2440] : $oob();
  const _tmp$2441 = (data$2 >> 4) + 1 | 0;
  const high = _tmp$2441 >>> 0 < _M0FP35azhzx4mk486common13altitude__lut.length ? _M0FP35azhzx4mk486common13altitude__lut[_tmp$2441] : $oob();
  const frac = data$2 & 15;
  return _M0FP35azhzx4mk486common7i8__sat(low + ((Math.imul(high - low | 0, frac) | 0) / 16 | 0) | 0);
}
function _M0FP35azhzx4mk486common18float__to__u8__sat(x) {
  return _M0MPC13int3Int5clamp(_M0FP35azhzx4mk486common19float__to__u16__sat(x), 0, 255);
}
function _M0FP35azhzx4mk486common21lookup__altitude__f32(data) {
  const data$2 = Math.fround(data + Math.fround(0.5));
  const v = _M0FP35azhzx4mk486common18float__to__u8__sat(data$2) >> 4 & 255;
  const low = Math.fround(v >>> 0 < _M0FP35azhzx4mk486common13altitude__lut.length ? _M0FP35azhzx4mk486common13altitude__lut[v] : $oob());
  const _tmp$2440 = v + 1 | 0;
  const high = Math.fround(_tmp$2440 >>> 0 < _M0FP35azhzx4mk486common13altitude__lut.length ? _M0FP35azhzx4mk486common13altitude__lut[_tmp$2440] : $oob());
  const frac = Math.fround(Math.fround(data$2 - Math.fround(v << 4)) * Math.fround(Math.fround(1) / Math.fround(16)));
  return _M0FP35azhzx4mk486common7i8__sat(_M0MPC15float5Float7to__int(_M0MPC15float5Float5floor(Math.fround(Math.fround(frac * high) + Math.fround(Math.fround(-frac * low) + low)))));
}
function _M0FP35azhzx4mk486common25reverse__lookup__altitude(altitude) {
  let lo = 0;
  let hi = _M0FP35azhzx4mk486common13altitude__lut.length;
  while (true) {
    if (lo < hi) {
      const mid = (lo + hi | 0) / 2 | 0;
      if ((mid >>> 0 < _M0FP35azhzx4mk486common13altitude__lut.length ? _M0FP35azhzx4mk486common13altitude__lut[mid] : $oob()) < altitude) {
        lo = mid + 1 | 0;
      } else {
        hi = mid;
      }
    } else {
      break;
    }
    continue;
  }
  let idx;
  let _tmp$2440;
  if (lo < _M0FP35azhzx4mk486common13altitude__lut.length) {
    const _tmp$2441 = lo;
    _tmp$2440 = (_tmp$2441 >>> 0 < _M0FP35azhzx4mk486common13altitude__lut.length ? _M0FP35azhzx4mk486common13altitude__lut[_tmp$2441] : $oob()) === altitude;
  } else {
    _tmp$2440 = false;
  }
  if (_tmp$2440) {
    idx = lo;
  } else {
    const _p$138 = lo - 1 | 0;
    idx = _p$138 > 0 ? _p$138 : 0;
  }
  return Math.imul(idx, 16) | 0;
}
function _M0MP35azhzx4mk486common5Coord22from__scaled__position(v) {
  const v$2 = _M0IP35azhzx4mk486common4Vec2PB3Add3add(v, _M0MP35azhzx4mk486common4Vec23new(Math.fround(512), Math.fround(512)));
  const x = _M0FP35azhzx4mk486common19float__to__i32__sat(v$2.x);
  const y = _M0FP35azhzx4mk486common19float__to__i32__sat(v$2.y);
  return x >= 1024 || (y >= 1024 || (x < 0 || y < 0)) ? undefined : new _M0TP35azhzx4mk486common5Coord(x, y);
}
function _M0MP35azhzx4mk486common5Coord26saturating__from__position(pos_in) {
  let pos = _M0MP35azhzx4mk486common4Vec210mul__float(pos_in, Math.fround(Math.fround(1) / Math.fround(25)));
  pos = _M0IP35azhzx4mk486common4Vec2PB3Add3add(pos, _M0MP35azhzx4mk486common4Vec23new(Math.fround(512), Math.fround(512)));
  const x = _M0MPC13int3Int5clamp(_M0FP35azhzx4mk486common19float__to__i32__sat(pos.x), 0, 1023);
  const y = _M0MPC13int3Int5clamp(_M0FP35azhzx4mk486common19float__to__i32__sat(pos.y), 0, 1023);
  return new _M0TP35azhzx4mk486common5Coord(x, y);
}
function _M0MP35azhzx4mk486common5Coord6offset(self, dx, dy) {
  const x = self.x + dx | 0;
  const y = self.y + dy | 0;
  return x >= 1024 || y >= 1024 ? undefined : new _M0TP35azhzx4mk486common5Coord(x, y);
}
function _M0MP35azhzx4mk486common7ChunkId9as__coord(self) {
  return new _M0TP35azhzx4mk486common5Coord(Math.imul(self.x, 64) | 0, Math.imul(self.y, 64) | 0);
}
function _M0MP35azhzx4mk486common7ChunkId11from__coord(coord) {
  return new _M0TP35azhzx4mk486common7ChunkId(coord.x / 64 | 0, coord.y / 64 | 0);
}
function _M0MP35azhzx4mk486common15TerrainMutation6simple(position, amount) {
  return new _M0TP35azhzx4mk486common15TerrainMutation(position, amount, -128, 127, -128, 127);
}
function _M0MP35azhzx4mk486common15TerrainMutation11conditional(position, amount, condition_start, condition_end) {
  return new _M0TP35azhzx4mk486common15TerrainMutation(position, amount, condition_start, condition_end, -128, 127);
}
function _M0MP35azhzx4mk486common7Terrain15with__generator(generator) {
  const _p$138 = $make_array_len_and_init(16, $make_array_len_and_init(16, undefined));
  let _tmp$2440 = 1;
  while (true) {
    const _p$139 = _tmp$2440;
    if (_p$139 < 16) {
      if (_p$139 >>> 0 < _p$138.length) {
        _p$138[_p$139] = $make_array_len_and_init(16, undefined);
      } else {
        $oob();
      }
      _tmp$2440 = _p$139 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const grid = _p$138;
  return new _M0TP35azhzx4mk486common7Terrain(grid, _M0MP35azhzx4mk486common8ChunkSet3new(), generator, 0, -1640531527);
}
function _M0MP35azhzx4mk486common7Terrain3new() {
  return _M0MP35azhzx4mk486common7Terrain15with__generator((_discard_, _discard_$2) => 0);
}
function _M0MP35azhzx4mk486common7Terrain12next__random(self) {
  const x = self.rng_state;
  const x$2 = x ^ x << 13;
  const x$3 = x$2 ^ (x$2 >>> 17 | 0);
  const x$4 = x$3 ^ x$3 << 5;
  self.rng_state = x$4;
  return x$4;
}
function _M0MP35azhzx4mk486common7Terrain12regen__delay(self) {
  const r = Math.fround(Math.fround(_M0MP35azhzx4mk486common7Terrain12next__random(self) & 2147483647) / Math.fround(2147483600));
  const delay_secs = Math.fround(Math.fround(Math.fround(1200) * Math.fround(20)) * Math.fround(Math.fround(0.75) + Math.fround(r * Math.fround(0.5))));
  return _M0MPC15float5Float7to__int(Math.fround(delay_secs * Math.fround(10)));
}
function _M0MP35azhzx4mk486common5Chunk3set(self, coord, value) {
  const x = coord.x;
  const sx = (x / 2 | 0) % 32 | 0;
  const y = coord.y % 64 | 0;
  const shift = Math.imul(x & 1, 4) | 0;
  const _tmp$2440 = self.data;
  const _tmp$2441 = y >>> 0 < _tmp$2440.length ? _tmp$2440[y] : $oob();
  const old = sx >>> 0 < _tmp$2441.length ? _tmp$2441[sx] : $oob();
  const new$$ = old & 15 << shift | (value & 240) >> shift;
  const _tmp$2442 = self.data;
  const _tmp$2443 = y >>> 0 < _tmp$2442.length ? _tmp$2442[y] : $oob();
  if (sx >>> 0 < _tmp$2443.length) {
    _tmp$2443[sx] = new$$ & 255;
  } else {
    $oob();
  }
}
function _M0MP35azhzx4mk486common5Chunk4zero() {
  const _p$138 = $make_array_len_and_init(64, $makebytes(32, 0));
  let _tmp$2440 = 1;
  while (true) {
    const _p$139 = _tmp$2440;
    if (_p$139 < 64) {
      if (_p$139 >>> 0 < _p$138.length) {
        _p$138[_p$139] = $makebytes(32, 0);
      } else {
        $oob();
      }
      _tmp$2440 = _p$139 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP35azhzx4mk486common5Chunk(_p$138, undefined, _M0DTP35azhzx4mk486common11ChunkUpdate4None__);
}
function _M0MP35azhzx4mk486common5Chunk3new(chunk_id, generator) {
  const chunk = _M0MP35azhzx4mk486common5Chunk4zero();
  const coord = _M0MP35azhzx4mk486common7ChunkId9as__coord(chunk_id);
  const x_offset = coord.x;
  const y_offset = coord.y;
  let _tmp$2440 = 0;
  while (true) {
    const y = _tmp$2440;
    if (y < 64) {
      let _tmp$2441 = 0;
      while (true) {
        const x = _tmp$2441;
        if (x < 64) {
          _M0MP35azhzx4mk486common5Chunk3set(chunk, new _M0TP35azhzx4mk486common5Coord(x, y), generator(x + x_offset | 0, y + y_offset | 0));
          _tmp$2441 = x + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2440 = y + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return chunk;
}
function _M0MP35azhzx4mk486common7Terrain10mut__chunk(self, chunk_id) {
  const _tmp$2440 = self.chunks;
  const _tmp$2441 = chunk_id.y;
  const _tmp$2442 = _tmp$2441 >>> 0 < _tmp$2440.length ? _tmp$2440[_tmp$2441] : $oob();
  const _tmp$2443 = chunk_id.x;
  const slot = _tmp$2443 >>> 0 < _tmp$2442.length ? _tmp$2442[_tmp$2443] : $oob();
  if (slot === undefined) {
    const chunk = _M0MP35azhzx4mk486common5Chunk3new(chunk_id, self.generator);
    const _tmp$2444 = self.chunks;
    const _tmp$2445 = chunk_id.y;
    const _tmp$2446 = _tmp$2445 >>> 0 < _tmp$2444.length ? _tmp$2444[_tmp$2445] : $oob();
    const _tmp$2447 = chunk_id.x;
    if (_tmp$2447 >>> 0 < _tmp$2446.length) {
      _tmp$2446[_tmp$2447] = chunk;
    } else {
      $oob();
    }
    return chunk;
  } else {
    const _Some = slot;
    return _Some;
  }
}
function _M0MP35azhzx4mk486common7Terrain10get__chunk(self, chunk_id) {
  return _M0MP35azhzx4mk486common7Terrain10mut__chunk(self, chunk_id);
}
function _M0MP35azhzx4mk486common5Chunk2at(self, coord) {
  const x = coord.x;
  const sx = (x / 2 | 0) % 32 | 0;
  const y = coord.y % 64 | 0;
  const _tmp$2440 = self.data;
  const _tmp$2441 = y >>> 0 < _tmp$2440.length ? _tmp$2440[y] : $oob();
  return (sx >>> 0 < _tmp$2441.length ? _tmp$2441[sx] : $oob()) << (Math.imul(x & 1, 4) | 0) & 240;
}
function _M0MP35azhzx4mk486common7Terrain2at(self, coord) {
  return _M0MP35azhzx4mk486common5Chunk2at(_M0MP35azhzx4mk486common7Terrain10get__chunk(self, _M0MP35azhzx4mk486common7ChunkId11from__coord(coord)), coord);
}
function _M0MP35azhzx4mk486common13RelativeCoord11from__coord(coord) {
  return new _M0TP35azhzx4mk486common13RelativeCoord(coord.x % 64 | 0, coord.y % 64 | 0);
}
function _M0MP35azhzx4mk486common5Chunk12set__capture(self, coord, value) {
  _M0MP35azhzx4mk486common5Chunk3set(self, coord, value);
  const _bind$108 = self.update;
  switch (_bind$108.$tag) {
    case 0: {
      self.update = new _M0DTP35azhzx4mk486common11ChunkUpdate6Coords(new _M0TPB5ArrayGRP35azhzx4mk486common13RelativeCoordE([_M0MP35azhzx4mk486common13RelativeCoord11from__coord(coord)], 1));
      return;
    }
    case 1: {
      const _Coords = _bind$108;
      const _coords = _Coords._0;
      _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(_coords, _M0MP35azhzx4mk486common13RelativeCoord11from__coord(coord));
      return;
    }
    case 2: {
      $panic("mods should have been cleared");
      return;
    }
    default: {
      return;
    }
  }
}
function _M0MP35azhzx4mk486common7Terrain3set(self, coord, value) {
  const chunk_id = _M0MP35azhzx4mk486common7ChunkId11from__coord(coord);
  const chunk = _M0MP35azhzx4mk486common7Terrain10mut__chunk(self, chunk_id);
  if ((_M0MP35azhzx4mk486common5Chunk2at(chunk, coord) & 240) !== (value & 240)) {
    _M0MP35azhzx4mk486common5Chunk12set__capture(chunk, coord, value);
    const _p$138 = self.now_tick + _M0MP35azhzx4mk486common7Terrain12regen__delay(self) | 0;
    const _p$139 = chunk.next_regen;
    if (_p$139 === undefined) {
      chunk.next_regen = _p$138;
    }
    _M0MP35azhzx4mk486common8ChunkSet3add(self.updated, chunk_id);
    return true;
  } else {
    return false;
  }
}
function _M0FP35azhzx4mk486common14terrain__cubic(v) {
  const n0 = Math.fround(Math.fround(1) - v);
  const n1 = Math.fround(Math.fround(2) - v);
  const n2 = Math.fround(Math.fround(3) - v);
  const s0 = Math.fround(Math.fround(n0 * n0) * n0);
  const s1 = Math.fround(Math.fround(n1 * n1) * n1);
  const s2 = Math.fround(Math.fround(n2 * n2) * n2);
  const y = Math.fround(s1 - Math.fround(Math.fround(4) * s0));
  const z = Math.fround(Math.fround(s2 - Math.fround(Math.fround(4) * s1)) + Math.fround(Math.fround(6) * s0));
  const w = Math.fround(Math.fround(Math.fround(Math.fround(6) - s0) - y) - z);
  return { _0: s0, _1: y, _2: z, _3: w };
}
function _M0MP35azhzx4mk486common7Terrain8bilinear(self, uv_in) {
  const uv = _M0IP35azhzx4mk486common4Vec2PB3Sub3sub(uv_in, _M0MP35azhzx4mk486common4Vec23new(Math.fround(0.5), Math.fround(0.5)));
  const floor = _M0MP35azhzx4mk486common4Vec23new(_M0MPC15float5Float5floor(uv.x), _M0MPC15float5Float5floor(uv.y));
  const _bind$108 = _M0MP35azhzx4mk486common5Coord22from__scaled__position(floor);
  if (_bind$108 === undefined) {
    return _M0DTPC16option6OptionGfE4None__;
  } else {
    const _Some = _bind$108;
    const _f = _Some;
    const _bind$109 = _M0MP35azhzx4mk486common5Coord6offset(_f, 1, 1);
    if (_bind$109 === undefined) {
      return _M0DTPC16option6OptionGfE4None__;
    } else {
      const _Some$2 = _bind$109;
      const _c = _Some$2;
      const chunk_id = _M0MP35azhzx4mk486common7ChunkId11from__coord(_f);
      let c00;
      let c10;
      let c01;
      let c11;
      _L: {
        const _p$138 = _M0MP35azhzx4mk486common7ChunkId11from__coord(_c);
        if (chunk_id.x === _p$138.x && chunk_id.y === _p$138.y) {
          const chunk = _M0MP35azhzx4mk486common7Terrain10get__chunk(self, chunk_id);
          c00 = _M0MP35azhzx4mk486common5Chunk2at(chunk, _f);
          c10 = _M0MP35azhzx4mk486common5Chunk2at(chunk, new _M0TP35azhzx4mk486common5Coord(_c.x, _f.y));
          c01 = _M0MP35azhzx4mk486common5Chunk2at(chunk, new _M0TP35azhzx4mk486common5Coord(_f.x, _c.y));
          c11 = _M0MP35azhzx4mk486common5Chunk2at(chunk, _c);
          break _L;
        } else {
          c00 = _M0MP35azhzx4mk486common7Terrain2at(self, _f);
          c10 = _M0MP35azhzx4mk486common7Terrain2at(self, new _M0TP35azhzx4mk486common5Coord(_c.x, _f.y));
          c01 = _M0MP35azhzx4mk486common7Terrain2at(self, new _M0TP35azhzx4mk486common5Coord(_f.x, _c.y));
          c11 = _M0MP35azhzx4mk486common7Terrain2at(self, _c);
          break _L;
        }
      }
      const fract = _M0IP35azhzx4mk486common4Vec2PB3Sub3sub(uv, floor);
      const _p$138 = Math.fround(c00);
      const _p$139 = Math.fround(c10);
      const _p$140 = fract.x;
      const _p$141 = Math.fround(Math.fround(_p$140 * _p$139) + Math.fround(Math.fround(-_p$140 * _p$138) + _p$138));
      const _p$142 = Math.fround(c01);
      const _p$143 = Math.fround(c11);
      const _p$144 = fract.x;
      const _p$145 = Math.fround(Math.fround(_p$144 * _p$143) + Math.fround(Math.fround(-_p$144 * _p$142) + _p$142));
      const _p$146 = fract.y;
      return new _M0DTPC16option6OptionGfE4Some(Math.fround(Math.fround(_p$146 * _p$145) + Math.fround(Math.fround(-_p$146 * _p$141) + _p$141)));
    }
  }
}
function _M0MP35azhzx4mk486common7Terrain6sample(self, pos) {
  const uv = _M0MP35azhzx4mk486common4Vec210mul__float(pos, Math.fround(Math.fround(1) / Math.fround(25)));
  const floor = _M0MP35azhzx4mk486common4Vec23new(_M0MPC15float5Float5floor(uv.x), _M0MPC15float5Float5floor(uv.y));
  const fract = _M0IP35azhzx4mk486common4Vec2PB3Sub3sub(uv, floor);
  const x_cubic = _M0FP35azhzx4mk486common14terrain__cubic(fract.x);
  const y_cubic = _M0FP35azhzx4mk486common14terrain__cubic(fract.y);
  const s0 = Math.fround(x_cubic._0 + x_cubic._1);
  const s1 = Math.fround(x_cubic._2 + x_cubic._3);
  const s2 = Math.fround(y_cubic._0 + y_cubic._1);
  const s3 = Math.fround(y_cubic._2 + y_cubic._3);
  const c0 = Math.fround(floor.x + Math.fround(-0.5));
  const c1 = Math.fround(floor.x + Math.fround(1.5));
  const c2 = Math.fround(floor.y + Math.fround(-0.5));
  const c3 = Math.fround(floor.y + Math.fround(1.5));
  const o0 = Math.fround(c0 + Math.fround(x_cubic._1 / s0));
  const o1 = Math.fround(c1 + Math.fround(x_cubic._3 / s1));
  const o2 = Math.fround(c2 + Math.fround(y_cubic._1 / s2));
  const o3 = Math.fround(c3 + Math.fround(y_cubic._3 / s3));
  const _bind$108 = _M0MP35azhzx4mk486common7Terrain8bilinear(self, _M0MP35azhzx4mk486common4Vec23new(o0, o2));
  if (_bind$108.$tag === 1) {
    const _Some = _bind$108;
    const _sample0 = _Some._0;
    const _bind$109 = _M0MP35azhzx4mk486common7Terrain8bilinear(self, _M0MP35azhzx4mk486common4Vec23new(o1, o2));
    if (_bind$109.$tag === 1) {
      const _Some$2 = _bind$109;
      const _sample1 = _Some$2._0;
      const _bind$110 = _M0MP35azhzx4mk486common7Terrain8bilinear(self, _M0MP35azhzx4mk486common4Vec23new(o0, o3));
      if (_bind$110.$tag === 1) {
        const _Some$3 = _bind$110;
        const _sample2 = _Some$3._0;
        const _bind$111 = _M0MP35azhzx4mk486common7Terrain8bilinear(self, _M0MP35azhzx4mk486common4Vec23new(o1, o3));
        if (_bind$111.$tag === 1) {
          const _Some$4 = _bind$111;
          const _sample3 = _Some$4._0;
          const sx = Math.fround(s0 / Math.fround(s0 + s1));
          const sy = Math.fround(s2 / Math.fround(s2 + s3));
          const _p$138 = Math.fround(Math.fround(sx * _sample2) + Math.fround(Math.fround(-sx * _sample3) + _sample3));
          const _p$139 = Math.fround(Math.fround(sx * _sample0) + Math.fround(Math.fround(-sx * _sample1) + _sample1));
          const v = Math.fround(Math.fround(sy * _p$139) + Math.fround(Math.fround(-sy * _p$138) + _p$138));
          return _M0FP35azhzx4mk486common21lookup__altitude__f32(v);
        } else {
          return undefined;
        }
      } else {
        return undefined;
      }
    } else {
      return undefined;
    }
  } else {
    return undefined;
  }
}
function _M0MP35azhzx4mk486common7Terrain14collides__with(self, dim_transform_in, threshold, delta_seconds) {
  const normal = _M0MP35azhzx4mk486common5Angle7to__vec(dim_transform_in.transform.direction);
  const tangent = _M0MP35azhzx4mk486common4Vec23new(-normal.y, normal.x);
  const _p$138 = dim_transform_in.transform.velocity;
  const sweep = Math.fround(delta_seconds * Math.fround(Math.fround(_p$138) * Math.fround(0.03125)));
  dim_transform_in.dimensions = _M0IP35azhzx4mk486common4Vec2PB3Add3add(dim_transform_in.dimensions, _M0MP35azhzx4mk486common4Vec23new(sweep, Math.fround(0)));
  dim_transform_in.transform.position = _M0IP35azhzx4mk486common4Vec2PB3Add3add(dim_transform_in.transform.position, _M0MP35azhzx4mk486common4Vec210mul__float(normal, Math.fround(sweep * Math.fround(0.5))));
  if (dim_transform_in.dimensions.x <= Math.fround(Math.fround(25) * Math.fround(0.2)) && dim_transform_in.dimensions.y <= Math.fround(Math.fround(25) * Math.fround(0.2))) {
    const _bind$108 = _M0MP35azhzx4mk486common7Terrain6sample(self, dim_transform_in.transform.position);
    if (_bind$108 === undefined) {
    } else {
      const _Some = _bind$108;
      const _alt = _Some;
      if (_M0IP016_24default__implPB7Compare2geGRP35azhzx4mk486common8AltitudeE(_alt, threshold)) {
        const _bind$109 = dim_transform_in.transform.position;
        const _bind$110 = dim_transform_in.transform.position;
        return new _M0TP35azhzx4mk486common16TerrainCollision(_alt, _bind$109, _bind$110);
      }
      return undefined;
    }
    return undefined;
  }
  dim_transform_in.dimensions = _M0MP35azhzx4mk486common4Vec210mul__float(dim_transform_in.dimensions, Math.fround(0.9));
  const dx = _M0MPC15float5Float3min(Math.fround(Math.fround(Math.fround(25) * Math.fround(2)) / Math.fround(3)), Math.fround(dim_transform_in.dimensions.x * Math.fround(0.499)));
  const dy = _M0MPC15float5Float3min(Math.fround(Math.fround(Math.fround(25) * Math.fround(2)) / Math.fround(3)), Math.fround(dim_transform_in.dimensions.y * Math.fround(0.499)));
  const half_length = _M0MPC15float5Float7to__int(Math.fround(dim_transform_in.dimensions.x / dx)) / 2 | 0;
  const half_width = _M0MPC15float5Float7to__int(Math.fround(dim_transform_in.dimensions.y / dy)) / 2 | 0;
  let max_altitude = -128;
  let highest_position = _M0MP35azhzx4mk486common4Vec24zeroN6recordS3332;
  let average_position = _M0MP35azhzx4mk486common4Vec24zeroN6recordS3332;
  let counter = 0;
  let _tmp$2440 = -half_length | 0;
  while (true) {
    const l = _tmp$2440;
    if (l <= half_length) {
      let _tmp$2441 = -half_width | 0;
      while (true) {
        const w = _tmp$2441;
        if (w <= half_width) {
          const lf = Math.fround(Math.fround(l) * dx);
          const wf = Math.fround(Math.fround(w) * dy);
          const pos = _M0IP35azhzx4mk486common4Vec2PB3Add3add(_M0IP35azhzx4mk486common4Vec2PB3Add3add(dim_transform_in.transform.position, _M0MP35azhzx4mk486common4Vec210mul__float(normal, lf)), _M0MP35azhzx4mk486common4Vec210mul__float(tangent, wf));
          const _bind$108 = _M0MP35azhzx4mk486common7Terrain6sample(self, pos);
          if (_bind$108 === undefined) {
          } else {
            const _Some = _bind$108;
            const _alt = _Some;
            if (_M0IP016_24default__implPB7Compare2geGRP35azhzx4mk486common8AltitudeE(_alt, threshold)) {
              average_position = _M0IP35azhzx4mk486common4Vec2PB3Add3add(average_position, pos);
              counter = counter + 1 | 0;
              if (_M0IP016_24default__implPB7Compare2geGRP35azhzx4mk486common8AltitudeE(_alt, max_altitude)) {
                max_altitude = _alt;
                highest_position = pos;
              }
            }
          }
          _tmp$2441 = w + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2440 = l + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (_M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common8AltitudeE(max_altitude, -128)) {
    average_position = _M0MP35azhzx4mk486common4Vec210mul__float(average_position, Math.fround(Math.fround(1) / Math.fround(counter)));
    return new _M0TP35azhzx4mk486common16TerrainCollision(max_altitude, average_position, highest_position);
  } else {
    return undefined;
  }
}
function _M0MP35azhzx4mk486common7Terrain16land__in__square(self, center, side_length) {
  const lower_left = _M0MP35azhzx4mk486common5Coord26saturating__from__position(_M0IP35azhzx4mk486common4Vec2PB3Sub3sub(center, _M0MP35azhzx4mk486common4Vec23new(Math.fround(side_length * Math.fround(0.5)), Math.fround(side_length * Math.fround(0.5)))));
  const upper_right = _M0MP35azhzx4mk486common5Coord26saturating__from__position(_M0IP35azhzx4mk486common4Vec2PB3Add3add(center, _M0MP35azhzx4mk486common4Vec23new(Math.fround(side_length * Math.fround(0.5)), Math.fround(side_length * Math.fround(0.5)))));
  let _tmp$2440 = lower_left.x;
  while (true) {
    const x = _tmp$2440;
    if (x < upper_right.x) {
      let _tmp$2441 = lower_left.y;
      while (true) {
        const y = _tmp$2441;
        if (y < upper_right.y) {
          if ((_M0MP35azhzx4mk486common7Terrain2at(self, new _M0TP35azhzx4mk486common5Coord(x, y)) + 6 | 0) > 127) {
            return true;
          }
          _tmp$2441 = y + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2440 = x + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP35azhzx4mk486common18float__to__i8__sat(x) {
  return _M0FP35azhzx4mk486common7i8__sat(_M0FP35azhzx4mk486common19float__to__i32__sat(x));
}
function _M0MP35azhzx4mk486common8Altitude5clamp(self, min, max) {
  return _M0MPC13int3Int5clamp(self, min, max);
}
function _M0MP35azhzx4mk486common7Terrain13mutate__pixel(self, x, y, factor, mutation) {
  const coord = new _M0TP35azhzx4mk486common5Coord(x, y);
  const old = _M0MPC13int3Int5clamp(_M0MP35azhzx4mk486common7Terrain2at(self, coord) + 3 | 0, 0, 255);
  const old_altitude = _M0FP35azhzx4mk486common16lookup__altitude(old);
  if (_M0IP016_24default__implPB7Compare2geGRP35azhzx4mk486common8AltitudeE(old_altitude, mutation.condition_start) && _M0IP016_24default__implPB7Compare2leGRP35azhzx4mk486common8AltitudeE(old_altitude, mutation.condition_end)) {
    const to_add = _M0FP35azhzx4mk486common18float__to__i8__sat(Math.fround(mutation.amount * factor));
    const new$$ = _M0FP35azhzx4mk486common16lookup__altitude(_M0FP35azhzx4mk486common7i8__sat(old + to_add | 0));
    const clamped = _M0MP35azhzx4mk486common8Altitude5clamp(new$$, mutation.clamp_start, mutation.clamp_end);
    return _M0MP35azhzx4mk486common7Terrain3set(self, coord, _M0FP35azhzx4mk486common25reverse__lookup__altitude(clamped));
  } else {
    return false;
  }
}
function _M0MP35azhzx4mk486common7Terrain6modify(self, mutation_in) {
  const pos = _M0MP35azhzx4mk486common4Vec210mul__float(mutation_in.position, Math.fround(Math.fround(1) / Math.fround(25)));
  const c_pos = _M0MP35azhzx4mk486common4Vec23new(_M0MPC15float5Float4ceil(pos.x), _M0MPC15float5Float4ceil(pos.y));
  const _bind$108 = _M0MP35azhzx4mk486common5Coord22from__scaled__position(c_pos);
  if (_bind$108 === undefined) {
    return -1;
  } else {
    const _Some = _bind$108;
    const _c = _Some;
    const cx = _c.x;
    const cy = _c.y;
    const f_pos = _M0MP35azhzx4mk486common4Vec23new(_M0MPC15float5Float5floor(pos.x), _M0MPC15float5Float5floor(pos.y));
    const _bind$109 = _M0MP35azhzx4mk486common5Coord22from__scaled__position(f_pos);
    if (_bind$109 === undefined) {
      return -1;
    } else {
      const _Some$2 = _bind$109;
      const _f = _Some$2;
      const fx = _f.x;
      const fy = _f.y;
      const fract = _M0IP35azhzx4mk486common4Vec2PB3Sub3sub(pos, f_pos);
      const mutation = new _M0TP35azhzx4mk486common15TerrainMutation(mutation_in.position, Math.fround(mutation_in.amount * Math.fround(0.5)), mutation_in.condition_start, mutation_in.condition_end, mutation_in.clamp_start, mutation_in.clamp_end);
      let modified = false;
      modified = _M0MP35azhzx4mk486common7Terrain13mutate__pixel(self, fx, fy, Math.fround(Math.fround(Math.fround(2) - fract.x) - fract.y), mutation) || modified;
      modified = _M0MP35azhzx4mk486common7Terrain13mutate__pixel(self, cx, fy, Math.fround(Math.fround(Math.fround(1) + fract.x) - fract.y), mutation) || modified;
      modified = _M0MP35azhzx4mk486common7Terrain13mutate__pixel(self, fx, cy, Math.fround(Math.fround(Math.fround(1) - fract.x) + fract.y), mutation) || modified;
      modified = _M0MP35azhzx4mk486common7Terrain13mutate__pixel(self, cx, cy, Math.fround(fract.x + fract.y), mutation) || modified;
      return modified;
    }
  }
}
function _M0FP35azhzx4mk486common23dedup__relative__coords(coords) {
  let write = 0;
  const _bind$108 = coords.len;
  let _tmp$2440 = 0;
  while (true) {
    const i = _tmp$2440;
    if (i < _bind$108) {
      let _tmp$2441;
      if (i === 0) {
        _tmp$2441 = true;
      } else {
        const _bind$109 = i - 1 | 0;
        if (_bind$109 < 0 || _bind$109 >= coords.len) {
          $panic();
        }
        const _tmp$2442 = coords.buf[_bind$109];
        if (i < 0 || i >= coords.len) {
          $panic();
        }
        _tmp$2441 = _M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk486common13RelativeCoordE(_tmp$2442, coords.buf[i]);
      }
      if (_tmp$2441) {
        const _bind$109 = write;
        if (i < 0 || i >= coords.len) {
          $panic();
        }
        const _bind$110 = coords.buf[i];
        if (_bind$109 < 0 || _bind$109 >= coords.len) {
          $panic();
        }
        coords.buf[_bind$109] = _bind$110;
        write = write + 1 | 0;
      }
      _tmp$2440 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (coords.len > write) {
      _M0MPC15array5Array3popGRP35azhzx4mk483sim6EntityE(coords);
      continue;
    } else {
      return;
    }
  }
}
function _M0MP35azhzx4mk486common13RelativeCoord21into__absolute__coord(self) {
  return new _M0TP35azhzx4mk486common5Coord(self.x, self.y);
}
function _M0MP35azhzx4mk486common5Chunk15calculate__mods(self) {
  const _bind$108 = self.update;
  switch (_bind$108.$tag) {
    case 0: {
      return;
    }
    case 3: {
      return;
    }
    case 1: {
      const _Coords = _bind$108;
      const _coords = _Coords._0;
      _M0MPC15array5Array4sortGRP35azhzx4mk486common13RelativeCoordE(_coords);
      _M0FP35azhzx4mk486common23dedup__relative__coords(_coords);
      if ((Math.imul(_coords.len, 2) | 0) < 1600) {
        const bytes = new _M0TPB5ArrayGyE(new Uint8Array([]), 0);
        const _bind$109 = _coords.len;
        const _bind$110 = _coords.buf;
        let _tmp$2440 = 0;
        while (true) {
          const _ = _tmp$2440;
          if (_ < _bind$109) {
            const coord = _bind$110[_];
            const m = _M0MP35azhzx4mk486common3Mod3new(coord, _M0MP35azhzx4mk486common5Chunk2at(self, _M0MP35azhzx4mk486common13RelativeCoord21into__absolute__coord(coord)));
            const _bind$111 = _M0MP35azhzx4mk486common3Mod9to__bytes(m);
            const _b0 = _bind$111._0;
            const _b1 = _bind$111._1;
            _M0MPC15array5Array4pushGyE(bytes, _b0);
            _M0MPC15array5Array4pushGyE(bytes, _b1);
            _tmp$2440 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        self.update = new _M0DTP35azhzx4mk486common11ChunkUpdate4Mods(bytes);
        return;
      } else {
        self.update = _M0DTP35azhzx4mk486common11ChunkUpdate8Complete__;
        return;
      }
    }
    default: {
      $panic("mods should have been cleared");
      return;
    }
  }
}
function _M0MP35azhzx4mk486common7Terrain11pre__update(self) {
  let _tmp$2440 = 0;
  while (true) {
    const y = _tmp$2440;
    if (y < 16) {
      let _tmp$2441 = 0;
      while (true) {
        const x = _tmp$2441;
        if (x < 16) {
          const _tmp$2442 = self.chunks;
          const _tmp$2443 = y >>> 0 < _tmp$2442.length ? _tmp$2442[y] : $oob();
          const _bind$108 = x >>> 0 < _tmp$2443.length ? _tmp$2443[x] : $oob();
          if (_bind$108 === undefined) {
          } else {
            const _Some = _bind$108;
            const _chunk = _Some;
            _M0MP35azhzx4mk486common5Chunk15calculate__mods(_chunk);
          }
          _tmp$2441 = x + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2440 = y + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP35azhzx4mk486common5Chunk10regenerate(self, chunk_id, generator) {
  const coord = _M0MP35azhzx4mk486common7ChunkId9as__coord(chunk_id);
  const x_offset = coord.x;
  const y_offset = coord.y;
  let incomplete = false;
  let _tmp$2440 = 0;
  while (true) {
    const y = _tmp$2440;
    if (y < 64) {
      let _tmp$2441 = 0;
      while (true) {
        const x = _tmp$2441;
        if (x < 64) {
          _L: {
            const coord$2 = new _M0TP35azhzx4mk486common5Coord(x, y);
            const height = _M0MP35azhzx4mk486common5Chunk2at(self, coord$2);
            const original_height = generator(x + x_offset | 0, y + y_offset | 0) & 240;
            let new_height;
            if (original_height < height) {
              new_height = height - 16 | 0;
            } else {
              if (original_height > height) {
                new_height = height + 16 | 0;
              } else {
                break _L;
              }
            }
            _M0MP35azhzx4mk486common5Chunk3set(self, coord$2, new_height);
            if (new_height !== original_height) {
              incomplete = true;
            }
            break _L;
          }
          _tmp$2441 = x + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2440 = y + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.next_regen = undefined;
  return incomplete;
}
function _M0MP35azhzx4mk486common7Terrain12post__update(self, now_tick) {
  self.updated = _M0MP35azhzx4mk486common8ChunkSet3new();
  let _tmp$2440 = 0;
  while (true) {
    const cy = _tmp$2440;
    if (cy < 16) {
      let _tmp$2441 = 0;
      while (true) {
        const cx = _tmp$2441;
        if (cx < 16) {
          const _tmp$2442 = self.chunks;
          const _tmp$2443 = cy >>> 0 < _tmp$2442.length ? _tmp$2442[cy] : $oob();
          const _bind$108 = cx >>> 0 < _tmp$2443.length ? _tmp$2443[cx] : $oob();
          if (_bind$108 === undefined) {
          } else {
            const _Some = _bind$108;
            const _chunk = _Some;
            _chunk.update = _M0DTP35azhzx4mk486common11ChunkUpdate4None__;
            const _bind$109 = _chunk.next_regen;
            if (_bind$109 === undefined) {
            } else {
              const _Some$2 = _bind$109;
              const _next_regen = _Some$2;
              if (now_tick >= _next_regen) {
                const chunk_id = new _M0TP35azhzx4mk486common7ChunkId(cx, cy);
                const incomplete = _M0MP35azhzx4mk486common5Chunk10regenerate(_chunk, chunk_id, self.generator);
                _chunk.update = _M0DTP35azhzx4mk486common11ChunkUpdate8Complete__;
                _M0MP35azhzx4mk486common8ChunkSet3add(self.updated, chunk_id);
                if (incomplete) {
                  const _p$138 = now_tick + _M0MP35azhzx4mk486common7Terrain12regen__delay(self) | 0;
                  const _p$139 = _chunk.next_regen;
                  if (_p$139 === undefined) {
                    _chunk.next_regen = _p$138;
                  }
                }
              }
            }
          }
          _tmp$2441 = cx + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2440 = cy + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP35azhzx4mk486common8Guidance3new() {
  return new _M0TP35azhzx4mk486common8Guidance(0, 0);
}
function _M0MP35azhzx4mk486common8Guidance8Guidance(direction_target, velocity_target) {
  return new _M0TP35azhzx4mk486common8Guidance(direction_target, velocity_target);
}
function _M0MP35azhzx4mk486common10EntityType9to__index(self) {
  switch (self) {
    case 0: {
      return 0;
    }
    case 1: {
      return 1;
    }
    case 2: {
      return 2;
    }
    case 3: {
      return 3;
    }
    case 4: {
      return 4;
    }
    case 5: {
      return 5;
    }
    case 6: {
      return 6;
    }
    case 7: {
      return 7;
    }
    case 8: {
      return 8;
    }
    case 9: {
      return 9;
    }
    case 10: {
      return 10;
    }
    case 11: {
      return 11;
    }
    case 12: {
      return 12;
    }
    case 13: {
      return 13;
    }
    case 14: {
      return 14;
    }
    case 15: {
      return 15;
    }
    case 16: {
      return 16;
    }
    case 17: {
      return 17;
    }
    case 18: {
      return 18;
    }
    case 19: {
      return 19;
    }
    case 20: {
      return 20;
    }
    case 21: {
      return 21;
    }
    case 22: {
      return 22;
    }
    case 23: {
      return 23;
    }
    case 24: {
      return 24;
    }
    case 25: {
      return 25;
    }
    case 26: {
      return 26;
    }
    case 27: {
      return 27;
    }
    case 28: {
      return 28;
    }
    case 29: {
      return 29;
    }
    case 30: {
      return 30;
    }
    case 31: {
      return 31;
    }
    case 32: {
      return 32;
    }
    case 33: {
      return 33;
    }
    case 34: {
      return 34;
    }
    case 35: {
      return 35;
    }
    case 36: {
      return 36;
    }
    case 37: {
      return 37;
    }
    case 38: {
      return 38;
    }
    case 39: {
      return 39;
    }
    case 40: {
      return 40;
    }
    case 41: {
      return 41;
    }
    case 42: {
      return 42;
    }
    case 43: {
      return 43;
    }
    case 44: {
      return 44;
    }
    case 45: {
      return 45;
    }
    case 46: {
      return 46;
    }
    case 47: {
      return 47;
    }
    case 48: {
      return 48;
    }
    case 49: {
      return 49;
    }
    case 50: {
      return 50;
    }
    case 51: {
      return 51;
    }
    case 52: {
      return 52;
    }
    case 53: {
      return 53;
    }
    case 54: {
      return 54;
    }
    case 55: {
      return 55;
    }
    case 56: {
      return 56;
    }
    case 57: {
      return 57;
    }
    case 58: {
      return 58;
    }
    case 59: {
      return 59;
    }
    case 60: {
      return 60;
    }
    case 61: {
      return 61;
    }
    case 62: {
      return 62;
    }
    case 63: {
      return 63;
    }
    case 64: {
      return 64;
    }
    case 65: {
      return 65;
    }
    case 66: {
      return 66;
    }
    case 67: {
      return 67;
    }
    case 68: {
      return 68;
    }
    case 69: {
      return 69;
    }
    case 70: {
      return 70;
    }
    case 71: {
      return 71;
    }
    case 72: {
      return 72;
    }
    case 73: {
      return 73;
    }
    case 74: {
      return 74;
    }
    case 75: {
      return 75;
    }
    case 76: {
      return 76;
    }
    case 77: {
      return 77;
    }
    case 78: {
      return 78;
    }
    case 79: {
      return 79;
    }
    case 80: {
      return 80;
    }
    case 81: {
      return 81;
    }
    case 82: {
      return 82;
    }
    case 83: {
      return 83;
    }
    case 84: {
      return 84;
    }
    case 85: {
      return 85;
    }
    case 86: {
      return 86;
    }
    case 87: {
      return 87;
    }
    case 88: {
      return 88;
    }
    case 89: {
      return 89;
    }
    case 90: {
      return 90;
    }
    case 91: {
      return 91;
    }
    case 92: {
      return 92;
    }
    case 93: {
      return 93;
    }
    case 94: {
      return 94;
    }
    case 95: {
      return 95;
    }
    case 96: {
      return 96;
    }
    case 97: {
      return 97;
    }
    case 98: {
      return 98;
    }
    case 99: {
      return 99;
    }
    case 100: {
      return 100;
    }
    case 101: {
      return 101;
    }
    case 102: {
      return 102;
    }
    case 103: {
      return 103;
    }
    case 104: {
      return 104;
    }
    case 105: {
      return 105;
    }
    case 106: {
      return 106;
    }
    case 107: {
      return 107;
    }
    case 108: {
      return 108;
    }
    case 109: {
      return 109;
    }
    case 110: {
      return 110;
    }
    case 111: {
      return 111;
    }
    case 112: {
      return 112;
    }
    case 113: {
      return 113;
    }
    case 114: {
      return 114;
    }
    case 115: {
      return 115;
    }
    case 116: {
      return 116;
    }
    case 117: {
      return 117;
    }
    case 118: {
      return 118;
    }
    case 119: {
      return 119;
    }
    case 120: {
      return 120;
    }
    case 121: {
      return 121;
    }
    case 122: {
      return 122;
    }
    case 123: {
      return 123;
    }
    case 124: {
      return 124;
    }
    case 125: {
      return 125;
    }
    case 126: {
      return 126;
    }
    case 127: {
      return 127;
    }
    case 128: {
      return 128;
    }
    case 129: {
      return 129;
    }
    case 130: {
      return 130;
    }
    case 131: {
      return 131;
    }
    case 132: {
      return 132;
    }
    case 133: {
      return 133;
    }
    case 134: {
      return 134;
    }
    case 135: {
      return 135;
    }
    default: {
      return 136;
    }
  }
}
function _M0MP35azhzx4mk486common10EntityType12sprite__name(self) {
  switch (self) {
    case 0: {
      return "avenger";
    }
    case 1: {
      return "e4_n";
    }
    case 2: {
      return "harbin";
    }
    case 3: {
      return "ka25";
    }
    case 4: {
      return "kingfisher";
    }
    case 5: {
      return "seahawk";
    }
    case 6: {
      return "super_etendard";
    }
    case 7: {
      return "super_frelon";
    }
    case 8: {
      return "akula";
    }
    case 9: {
      return "arleigh_burke";
    }
    case 10: {
      return "bismarck";
    }
    case 11: {
      return "buyan";
    }
    case 12: {
      return "clemenceau";
    }
    case 13: {
      return "dreadnought";
    }
    case 14: {
      return "dredger";
    }
    case 15: {
      return "espana";
    }
    case 16: {
      return "essex";
    }
    case 17: {
      return "fairmile_d";
    }
    case 18: {
      return "fletcher";
    }
    case 19: {
      return "freccia";
    }
    case 20: {
      return "freedom";
    }
    case 21: {
      return "g5";
    }
    case 22: {
      return "golf";
    }
    case 23: {
      return "indiaman";
    }
    case 24: {
      return "iowa";
    }
    case 25: {
      return "kirov";
    }
    case 26: {
      return "kolkata";
    }
    case 27: {
      return "komar";
    }
    case 28: {
      return "leander";
    }
    case 29: {
      return "lublin";
    }
    case 30: {
      return "momi";
    }
    case 31: {
      return "montana";
    }
    case 32: {
      return "moskva";
    }
    case 33: {
      return "oberon";
    }
    case 34: {
      return "ohio";
    }
    case 35: {
      return "olympias";
    }
    case 36: {
      return "osa";
    }
    case 37: {
      return "pt34";
    }
    case 38: {
      return "seawolf";
    }
    case 39: {
      return "skipjack";
    }
    case 40: {
      return "skjold";
    }
    case 41: {
      return "tanker";
    }
    case 42: {
      return "terry_fox";
    }
    case 43: {
      return "tuo_chiang";
    }
    case 44: {
      return "town";
    }
    case 45: {
      return "type055";
    }
    case 46: {
      return "type212_a";
    }
    case 47: {
      return "type_viic";
    }
    case 48: {
      return "visby";
    }
    case 49: {
      return "yamato";
    }
    case 50: {
      return "yasen";
    }
    case 51: {
      return "zubr";
    }
    case 52: {
      return "zumwalt";
    }
    case 53: {
      return "barrel";
    }
    case 54: {
      return "coin";
    }
    case 55: {
      return "crate";
    }
    case 56: {
      return "scrap";
    }
    case 57: {
      return "brosok";
    }
    case 58: {
      return "mk70";
    }
    case 59: {
      return "acacia";
    }
    case 60: {
      return "hq";
    }
    case 61: {
      return "oil_platform";
    }
    case 62: {
      return "100_mm";
    }
    case 63: {
      return "2_m3_m";
    }
    case 64: {
      return "38_cm_skc34";
    }
    case 65: {
      return "45_type94";
    }
    case 66: {
      return "6_pounder";
    }
    case 67: {
      return "88_cm_skc35";
    }
    case 68: {
      return "a190";
    }
    case 69: {
      return "ak130";
    }
    case 70: {
      return "ansaldo";
    }
    case 71: {
      return "bl6_mk_xxiii";
    }
    case 72: {
      return "bl6_mk_xxiii_x3";
    }
    case 73: {
      return "bofors57_mm_mk3";
    }
    case 74: {
      return "crotale";
    }
    case 75: {
      return "hpj38";
    }
    case 76: {
      return "mark12";
    }
    case 77: {
      return "mark12_x2";
    }
    case 78: {
      return "mark49";
    }
    case 79: {
      return "mark51";
    }
    case 80: {
      return "mark7";
    }
    case 81: {
      return "mark_b_viii";
    }
    case 82: {
      return "ogon";
    }
    case 83: {
      return "oto_melara76_mm";
    }
    case 84: {
      return "ratep_komar";
    }
    case 85: {
      return "shtorm";
    }
    case 86: {
      return "vickers_mk_h12_in";
    }
    case 87: {
      return "127_x680_mm_r";
    }
    case 88: {
      return "130_x720_mm_r";
    }
    case 89: {
      return "25_x129_mm_r";
    }
    case 90: {
      return "300_x1400_mm_r";
    }
    case 91: {
      return "380_x1700_mm_r";
    }
    case 92: {
      return "458_x1980_mm_r";
    }
    case 93: {
      return "57_x441_mm_r";
    }
    case 94: {
      return "76_x636_mm_r";
    }
    case 95: {
      return "82_r";
    }
    case 96: {
      return "asroc";
    }
    case 97: {
      return "barak8";
    }
    case 98: {
      return "brah_mos";
    }
    case 99: {
      return "cannon_ball";
    }
    case 100: {
      return "depositor";
    }
    case 101: {
      return "dm2_a4";
    }
    case 102: {
      return "essm";
    }
    case 103: {
      return "exocet";
    }
    case 104: {
      return "harpoon";
    }
    case 105: {
      return "hq9";
    }
    case 106: {
      return "hsiung_feng_i_i";
    }
    case 107: {
      return "hsiung_feng_i_i_i";
    }
    case 108: {
      return "idas";
    }
    case 109: {
      return "igla";
    }
    case 110: {
      return "kalibr";
    }
    case 111: {
      return "lrlap";
    }
    case 112: {
      return "magic";
    }
    case 113: {
      return "mark18";
    }
    case 114: {
      return "mark48";
    }
    case 115: {
      return "mark54";
    }
    case 116: {
      return "mark8";
    }
    case 117: {
      return "mark9";
    }
    case 118: {
      return "mistral";
    }
    case 119: {
      return "nsm";
    }
    case 120: {
      return "of45";
    }
    case 121: {
      return "p15";
    }
    case 122: {
      return "p700";
    }
    case 123: {
      return "rbs15";
    }
    case 124: {
      return "rim116";
    }
    case 125: {
      return "rpk6";
    }
    case 126: {
      return "s300";
    }
    case 127: {
      return "set65";
    }
    case 128: {
      return "tau2000";
    }
    case 129: {
      return "t_c2_n";
    }
    case 130: {
      return "tomahawk";
    }
    case 131: {
      return "torped45";
    }
    case 132: {
      return "type53";
    }
    case 133: {
      return "v611";
    }
    case 134: {
      return "vt1";
    }
    case 135: {
      return "wz0839";
    }
    default: {
      return "yj18";
    }
  }
}
function _M0MP35azhzx4mk486common8Altitude19from__whole__meters(meters) {
  return _M0FP35azhzx4mk486common7i8__sat(meters / 2 | 0);
}
function _M0MP35azhzx4mk486common10EntityType4data(self) {
  const _tmp$2440 = _M0MP35azhzx4mk486common10EntityType9to__index(self);
  return _tmp$2440 >>> 0 < _M0FP35azhzx4mk486common19entity__data__table.length ? _M0FP35azhzx4mk486common19entity__data__table[_tmp$2440] : $oob();
}
function _M0MP35azhzx4mk486common10EntityType17reduced__lifespan(self, desired_lifespan) {
  return _M0MP35azhzx4mk486common5Ticks15saturating__sub(_M0MP35azhzx4mk486common10EntityType4data(self).lifespan, desired_lifespan);
}
function _M0MP35azhzx4mk486common10EntityType14can__spawn__as(self, score, allow_npc) {
  const data = _M0MP35azhzx4mk486common10EntityType4data(self);
  const _bind$108 = data.kind;
  if (_bind$108 === 1) {
    return _M0FP35azhzx4mk486common16level__to__score(data.level) <= score && (allow_npc || !data.npc);
  } else {
    return false;
  }
}
function _M0MP35azhzx4mk486common10EntityType16can__upgrade__to(self, upgrade, score, allow_npc) {
  const data = _M0MP35azhzx4mk486common10EntityType4data(self);
  const upgrade_data = _M0MP35azhzx4mk486common10EntityType4data(upgrade);
  return upgrade_data.level > data.level && (_M0IP35azhzx4mk486common10EntityKindPB2Eq5equal(upgrade_data.kind, data.kind) && (score >= _M0FP35azhzx4mk486common16level__to__score(upgrade_data.level) && (allow_npc || !upgrade_data.npc)));
}
function _M0MP35azhzx4mk486common6Turret8position(self) {
  return _M0MP35azhzx4mk486common4Vec23new(self.position_forward, self.position_side);
}
function _M0MP35azhzx4mk486common6Turret15within__azimuth(self, curr) {
  const azimuth_f = _M0IP35azhzx4mk486common5AnglePB3Sub3sub(curr, self.angle);
  if (_M0IP016_24default__implPB7Compare2ltGRP35azhzx4mk486common5AngleE(_M0IP35azhzx4mk486common5AnglePB3Neg3neg(self.azimuth_fr), azimuth_f) && _M0IP016_24default__implPB7Compare2ltGRP35azhzx4mk486common5AngleE(azimuth_f, self.azimuth_fl)) {
    return false;
  } else {
    const azimuth_b = _M0IP35azhzx4mk486common5AnglePB3Sub3sub(_M0IP35azhzx4mk486common5AnglePB3Add3add(32767, curr), self.angle);
    return !(_M0IP016_24default__implPB7Compare2ltGRP35azhzx4mk486common5AngleE(_M0IP35azhzx4mk486common5AnglePB3Neg3neg(self.azimuth_bl), azimuth_b) && _M0IP016_24default__implPB7Compare2ltGRP35azhzx4mk486common5AngleE(azimuth_b, self.azimuth_br));
  }
}
function _M0MP35azhzx4mk486common7Sensors10max__range(self) {
  return _M0MPC15float5Float3max(self.visual.range, _M0MPC15float5Float3max(self.radar.range, self.sonar.range));
}
function _M0MP35azhzx4mk486common10EntityData5radii(self) {
  return new _M0TP35azhzx4mk486common6FRange(Math.fround(self.length * Math.fround(0.55)), self.length);
}
function _M0MP35azhzx4mk486common10EntityData10dimensions(self) {
  return _M0MP35azhzx4mk486common4Vec23new(self.length, self.width);
}
function _M0MP35azhzx4mk486common10EntityData11max__health(self) {
  const _bind$108 = self.kind;
  if (_bind$108 === 1) {
    return _M0FP35azhzx4mk486common12from__damage(self.damage);
  }
  return $panic("only boats have health");
}
function _M0MP35azhzx4mk486common10EntityData23resistance__to__subkind(self, sub_kind) {
  let resistance;
  if (sub_kind === 31) {
    resistance = self.torpedo_resistance;
  } else {
    resistance = Math.fround(0);
  }
  return Math.fround(Math.fround(1) - resistance);
}
function _M0MP35azhzx4mk486common8Altitude8to__norm(self) {
  return _M0FP35azhzx4mk486common11map__ranges(Math.fround(self), Math.fround(-128), Math.fround(127), Math.fround(-1), Math.fround(1), false);
}
function _M0MP35azhzx4mk486common8Armament8position(self) {
  return _M0MP35azhzx4mk486common4Vec23new(self.position_forward, self.position_side);
}
function _M0MP35azhzx4mk486common10EntityData19armament__transform(self, turret_angles, index) {
  const _tmp$2440 = self.armaments;
  const armament = index >>> 0 < _tmp$2440.length ? _tmp$2440[index] : $oob();
  const transform = new _M0TP35azhzx4mk486common9Transform(_M0MP35azhzx4mk486common8Armament8position(armament), armament.angle, 0);
  const weapon_data = _M0MP35azhzx4mk486common10EntityType4data(armament.entity_type);
  const _bind$108 = weapon_data.sub_kind;
  if (_bind$108 === 26) {
    transform.velocity = weapon_data.speed;
  } else {
    const _bind$109 = weapon_data.sub_kind;
    if (_bind$109 === 20) {
      transform.velocity = _M0MP35azhzx4mk486common8Velocity10mul__float(weapon_data.speed, Math.fround(0.5));
    } else {
      _L: {
        _L$2: {
          const _bind$110 = armament.turret;
          if (_bind$110 === undefined) {
            break _L$2;
          } else {
            const _bind$111 = weapon_data.sub_kind;
            if (_bind$111 === 31) {
              transform.velocity = _M0MP35azhzx4mk486common8Velocity9from__mps(Math.fround(10));
            } else {
              break _L$2;
            }
          }
          break _L;
        }
        if (!armament.vertical) {
          transform.velocity = _M0MP35azhzx4mk486common8Velocity9from__mps(Math.fround(1));
        }
      }
    }
  }
  const _bind$109 = armament.turret;
  if (_bind$109 === undefined) {
    return transform;
  } else {
    const _Some = _bind$109;
    const _turret_index = _Some;
    const _tmp$2441 = self.turrets;
    const turret = _turret_index >>> 0 < _tmp$2441.length ? _tmp$2441[_turret_index] : $oob();
    const turret_transform = new _M0TP35azhzx4mk486common9Transform(_M0MP35azhzx4mk486common6Turret8position(turret), _turret_index >>> 0 < turret_angles.length ? turret_angles[_turret_index] : $oob(), 0);
    return _M0IP35azhzx4mk486common9TransformPB3Add3add(turret_transform, transform);
  }
}
function _M0MP35azhzx4mk486common5Angle9from__vec(vec) {
  return _M0MP35azhzx4mk486common5Angle11from__atan2(vec.y, vec.x);
}
function _M0MP35azhzx4mk486common10EntityData19update__turret__aim(self, boat_transform, turret_angles, position_target, delta_seconds) {
  let _tmp$2440 = 0;
  while (true) {
    const i = _tmp$2440;
    if (i < turret_angles.length) {
      const _tmp$2441 = self.turrets;
      const turret = i >>> 0 < _tmp$2441.length ? _tmp$2441[i] : $oob();
      const _p$138 = turret.speed;
      const amount = _M0MP35azhzx4mk486common5Angle13from__radians(_M0MPC15float5Float5clamp(Math.fround(delta_seconds * Math.fround(Math.fround(_p$138) * Math.fround(Math.fround(3.1415927) / Math.fround(32767)))), Math.fround(0), Math.fround(3.1415927)));
      let direction_target = turret.angle;
      if (position_target === undefined) {
      } else {
        const _Some = position_target;
        const _target = _Some;
        const turret_transform = new _M0TP35azhzx4mk486common9Transform(_M0MP35azhzx4mk486common6Turret8position(turret), i >>> 0 < turret_angles.length ? turret_angles[i] : $oob(), 0);
        const turret_global_transform = _M0IP35azhzx4mk486common9TransformPB3Add3add(boat_transform, turret_transform);
        const global_direction = _M0MP35azhzx4mk486common5Angle9from__vec(_M0IP35azhzx4mk486common4Vec2PB3Sub3sub(_target, turret_global_transform.position));
        direction_target = _M0IP35azhzx4mk486common5AnglePB3Sub3sub(global_direction, boat_transform.direction);
      }
      const delta_angle = _M0MP35azhzx4mk486common5Angle16clamp__magnitude(_M0IP35azhzx4mk486common5AnglePB3Sub3sub(direction_target, i >>> 0 < turret_angles.length ? turret_angles[i] : $oob()), amount);
      if (_M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk486common5AngleE(delta_angle, 0) && (_M0MP35azhzx4mk486common6Turret15within__azimuth(turret, _M0IP35azhzx4mk486common5AnglePB3Add3add(i >>> 0 < turret_angles.length ? turret_angles[i] : $oob(), delta_angle)) || _M0MP35azhzx4mk486common6Turret15within__azimuth(turret, direction_target))) {
        if (i >>> 0 < turret_angles.length) {
          turret_angles[i] = _M0IP35azhzx4mk486common5AnglePB3Add3add(i >>> 0 < turret_angles.length ? turret_angles[i] : $oob(), delta_angle);
        } else {
          $oob();
        }
      }
      _tmp$2440 = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP35azhzx4mk486common8Armament15is__similar__to(self, other) {
  return _M0IP35azhzx4mk486common10EntityTypePB2Eq5equal(self.entity_type, other.entity_type) && _M0IPC16option6OptionPB2Eq5equalGiE(self.turret, other.turret);
}
function _M0IP35azhzx4mk486common5AnglePB3Add3add(self, other) {
  const _p$138 = self + other | 0;
  return (_p$138 + 32768 & 65535) - 32768 | 0;
}
function _M0IP35azhzx4mk486common5AnglePB3Sub3sub(self, other) {
  const _p$138 = self - other | 0;
  return (_p$138 + 32768 & 65535) - 32768 | 0;
}
function _M0IP35azhzx4mk486common5AnglePB3Neg3neg(self) {
  const _p$138 = -self | 0;
  return (_p$138 + 32768 & 65535) - 32768 | 0;
}
function _M0MP35azhzx4mk486common5Angle10mul__float(self, value) {
  const _p$138 = _M0FP35azhzx4mk486common19float__to__i32__sat(Math.fround(Math.fround(self) * value));
  return (_p$138 + 32768 & 65535) - 32768 | 0;
}
function _M0MP35azhzx4mk486common5Angle11to__degrees(self) {
  const _p$138 = Math.fround(Math.fround(self) * Math.fround(Math.fround(3.1415927) / Math.fround(32767)));
  return Math.fround(_p$138 * Math.fround(Math.fround(180) / Math.fround(3.1415927)));
}
function _M0MP35azhzx4mk486common5Angle10from__repr(repr) {
  return (repr + 32768 & 65535) - 32768 | 0;
}
function _M0IP35azhzx4mk486common8AltitudePB3Add3add(self, other) {
  return _M0FP35azhzx4mk486common7i8__sat(self + other | 0);
}
function _M0IP35azhzx4mk486common8AltitudePB3Sub3sub(self, other) {
  return _M0FP35azhzx4mk486common7i8__sat(self - other | 0);
}
function _M0IP35azhzx4mk486common8AltitudePB3Neg3neg(self) {
  return _M0FP35azhzx4mk486common7i8__sat(-self | 0);
}
function _M0MP35azhzx4mk486common8Altitude10mul__float(self, value) {
  return _M0FP35azhzx4mk486common18float__to__i8__sat(Math.fround(Math.fround(self) * value));
}
function _M0MP35azhzx4mk486common8Altitude3min(self, other) {
  return self < other ? self : other;
}
function _M0MP35azhzx4mk486common8Altitude3max(self, other) {
  return self > other ? self : other;
}
function _M0MP35azhzx4mk486common8Altitude16clamp__magnitude(self, max) {
  return _M0MP35azhzx4mk486common8Altitude5clamp(self, _M0IP35azhzx4mk486common8AltitudePB3Neg3neg(max), max);
}
function _M0MP35azhzx4mk486common8Altitude13is__submerged(self) {
  return _M0IP016_24default__implPB7Compare2ltGRP35azhzx4mk486common8AltitudeE(self, 0);
}
function _M0MP35azhzx4mk486common8Altitude12is__airborne(self) {
  return _M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common8AltitudeE(self, 0);
}
function _M0MP35azhzx4mk486common8Altitude10difference(self, other) {
  return _M0IP016_24default__implPB7Compare2ltGRP35azhzx4mk486common8AltitudeE(self, other) ? _M0IP35azhzx4mk486common8AltitudePB3Sub3sub(other, self) : _M0IP35azhzx4mk486common8AltitudePB3Sub3sub(self, other);
}
function _M0MP35azhzx4mk486common8Altitude10from__repr(repr) {
  return _M0FP35azhzx4mk486common7i8__sat(repr);
}
function _M0FPC14math3sin(_tmp$2440) {
  return Math.sin(_tmp$2440);
}
function _M0FPC14math3cos(_tmp$2440) {
  return Math.cos(_tmp$2440);
}
function _M0FPC14math7scalbnf(y, exp) {
  let y$2 = y;
  let n = exp;
  if (n > 127) {
    y$2 = Math.fround(y$2 * Math.fround(1.7014118e+38));
    n = n - 127 | 0;
    if (n > 127) {
      y$2 = Math.fround(y$2 * Math.fround(1.7014118e+38));
      n = n - 127 | 0;
      if (n > 127) {
        n = 127;
      }
    }
  } else {
    if (n < -126) {
      y$2 = Math.fround(y$2 * Math.fround(Math.fround(1.1754944e-38) * Math.fround(16777216)));
      n = n + 102 | 0;
      if (n < -126) {
        y$2 = Math.fround(y$2 * Math.fround(Math.fround(1.1754944e-38) * Math.fround(16777216)));
        n = n + 102 | 0;
        if (n < -126) {
          n = -126;
        }
      }
    }
  }
  const u = 127 + n << 23;
  return Math.fround(y$2 * $f32_reinterpret_i32(u));
}
function _M0FPC14math4powf(base, exponent) {
  let z = Math.fround(0);
  let ax = Math.fround(0);
  let z_h = Math.fround(0);
  let z_l = Math.fround(0);
  let p_h = Math.fround(0);
  let p_l = Math.fround(0);
  let y1 = Math.fround(0);
  let t1 = Math.fround(0);
  let t2 = Math.fround(0);
  let r = Math.fround(0);
  let s = Math.fround(0);
  let sn = Math.fround(0);
  let t = Math.fround(0);
  let u = Math.fround(0);
  let v = Math.fround(0);
  let w = Math.fround(0);
  let i = 0;
  let j = 0;
  let k = 0;
  let yisint = 0;
  let n = 0;
  let hx = 0;
  let hy = 0;
  let ix = 0;
  let iy = 0;
  let i_s = 0;
  hx = $i32_reinterpret_f32(base);
  hy = $i32_reinterpret_f32(exponent);
  ix = hx & 2147483647;
  iy = hy & 2147483647;
  if (iy === 0) {
    return Math.fround(1);
  }
  if (hx === 1065353216) {
    return Math.fround(1);
  }
  if (ix > 2139095040 || iy > 2139095040) {
    return Math.fround(base + exponent);
  }
  yisint = 0;
  if (hx < 0) {
    if (iy >= 1266679808) {
      yisint = 2;
    } else {
      if (iy >= 1065353216) {
        k = (iy >> 23) - 127 | 0;
        j = iy >> (23 - k | 0);
        if (j << (23 - k | 0) === iy) {
          yisint = 2 - (j & 1) | 0;
        }
      }
    }
  }
  if (iy === 2139095040) {
    if (ix === 1065353216) {
      return Math.fround(1);
    } else {
      if (ix > 1065353216) {
        return hy >= 0 ? exponent : Math.fround(0);
      } else {
        return hy >= 0 ? Math.fround(0) : -exponent;
      }
    }
  }
  if (iy === 1065353216) {
    return hy >= 0 ? base : Math.fround(Math.fround(1) / base);
  }
  if (hy === 1073741824) {
    return Math.fround(base * base);
  }
  if (hy === 1056964608 && hx >= 0) {
    return Math.fround(Math.sqrt(base));
  }
  ax = Math.fround(Math.abs(base));
  if (ix === 2139095040 || (ix === 0 || ix === 1065353216)) {
    z = ax;
    if (hy < 0) {
      z = Math.fround(Math.fround(1) / z);
    }
    if (hx < 0) {
      if ((ix - 1065353216 | yisint) === 0) {
        z = Math.fround(Math.fround(z - z) / Math.fround(z - z));
      } else {
        if (yisint === 1) {
          z = -z;
        }
      }
    }
    return z;
  }
  sn = Math.fround(1);
  if (hx < 0) {
    if (yisint === 0) {
      return _M0FPC15float14not__a__number;
    }
    if (yisint === 1) {
      sn = Math.fround(-1);
    }
  }
  if (iy > 1291845632) {
    if (ix < 1065353206) {
      return hy < 0 ? Math.fround(Math.fround(sn * _M0FPC14math4powfN4hugeS3923) * _M0FPC14math4powfN4hugeS3923) : Math.fround(Math.fround(sn * _M0FPC14math4powfN4tinyS3924) * _M0FPC14math4powfN4tinyS3924);
    }
    if (ix > 1065353223) {
      return hy > 0 ? Math.fround(Math.fround(sn * _M0FPC14math4powfN4hugeS3923) * _M0FPC14math4powfN4hugeS3923) : Math.fround(Math.fround(sn * _M0FPC14math4powfN4tinyS3924) * _M0FPC14math4powfN4tinyS3924);
    }
    t = Math.fround(ax - Math.fround(1));
    w = Math.fround(Math.fround(t * t) * Math.fround(Math.fround(0.5) - Math.fround(t * Math.fround(Math.fround(0.33333334) - Math.fround(t * Math.fround(0.25))))));
    u = Math.fround(_M0FPC14math4powfN8ivln2__hS3933 * t);
    v = Math.fround(Math.fround(t * _M0FPC14math4powfN8ivln2__lS3934) - Math.fround(w * _M0FPC14math4powfN5ivln2S3932));
    t1 = Math.fround(u + v);
    i_s = $i32_reinterpret_f32(t1);
    t1 = $f32_reinterpret_i32(i_s & -4096);
    t2 = Math.fround(v - Math.fround(t1 - u));
  } else {
    let s2 = Math.fround(0);
    let s_h = Math.fround(0);
    let s_l = Math.fround(0);
    let t_h = Math.fround(0);
    let t_l = Math.fround(0);
    n = 0;
    if (ix < 8388608) {
      ax = Math.fround(ax * _M0FPC14math4powfN5two24S3946);
      n = n - 24 | 0;
      ix = $i32_reinterpret_f32(ax);
    }
    n = n + ((ix >> 23) - 127 | 0) | 0;
    j = ix & 8388607;
    ix = j | 1065353216;
    if (j <= 1885297) {
      k = 0;
    } else {
      if (j < 6140887) {
        k = 1;
      } else {
        k = 0;
        n = n + 1 | 0;
        ix = ix - 8388608 | 0;
      }
    }
    ax = $f32_reinterpret_i32(ix);
    const _tmp$2440 = ax;
    const _p$138 = k;
    u = Math.fround(_tmp$2440 - (_p$138 >>> 0 < _M0FPC14math4powfN2bpS3920.length ? _M0FPC14math4powfN2bpS3920[_p$138] : $oob()));
    const _tmp$2441 = Math.fround(1);
    const _tmp$2442 = ax;
    const _p$139 = k;
    v = Math.fround(_tmp$2441 / Math.fround(_tmp$2442 + (_p$139 >>> 0 < _M0FPC14math4powfN2bpS3920.length ? _M0FPC14math4powfN2bpS3920[_p$139] : $oob())));
    s = Math.fround(u * v);
    s_h = s;
    i_s = $i32_reinterpret_f32(s_h);
    s_h = $f32_reinterpret_i32(i_s & -4096);
    i_s = ix >>> 1 & -4096 | 536870912;
    t_h = $f32_reinterpret_i32((((i_s >>> 0) + (4194304 >>> 0) | 0) >>> 0) + (k << 21 >>> 0) | 0);
    const _tmp$2443 = ax;
    const _tmp$2444 = t_h;
    const _p$140 = k;
    t_l = Math.fround(_tmp$2443 - Math.fround(_tmp$2444 - (_p$140 >>> 0 < _M0FPC14math4powfN2bpS3920.length ? _M0FPC14math4powfN2bpS3920[_p$140] : $oob())));
    s_l = Math.fround(v * Math.fround(Math.fround(u - Math.fround(s_h * t_h)) - Math.fround(s_h * t_l)));
    s2 = Math.fround(s * s);
    r = Math.fround(Math.fround(s2 * s2) * Math.fround(_M0FPC14math4powfN2l1S3935 + Math.fround(s2 * Math.fround(_M0FPC14math4powfN2l2S3936 + Math.fround(s2 * Math.fround(_M0FPC14math4powfN2l3S3937 + Math.fround(s2 * Math.fround(_M0FPC14math4powfN2l4S3938 + Math.fround(s2 * Math.fround(_M0FPC14math4powfN2l5S3939 + Math.fround(s2 * _M0FPC14math4powfN2l6S3940)))))))))));
    r = Math.fround(r + Math.fround(s_l * Math.fround(s_h + s)));
    s2 = Math.fround(s_h * s_h);
    t_h = Math.fround(Math.fround(Math.fround(3) + s2) + r);
    i_s = $i32_reinterpret_f32(t_h);
    t_h = $f32_reinterpret_i32(i_s & -4096);
    t_l = Math.fround(r - Math.fround(Math.fround(t_h - Math.fround(3)) - s2));
    u = Math.fround(s_h * t_h);
    v = Math.fround(Math.fround(s_l * t_h) + Math.fround(t_l * s));
    p_h = Math.fround(u + v);
    i_s = $i32_reinterpret_f32(p_h);
    p_h = $f32_reinterpret_i32(i_s & -4096);
    p_l = Math.fround(v - Math.fround(p_h - u));
    z_h = Math.fround(_M0FPC14math4powfN5cp__hS3926 * p_h);
    const _tmp$2445 = Math.fround(Math.fround(_M0FPC14math4powfN5cp__lS3927 * p_h) + Math.fround(p_l * _M0FPC14math4powfN2cpS3925));
    const _p$141 = k;
    z_l = Math.fround(_tmp$2445 + (_p$141 >>> 0 < _M0FPC14math4powfN5dp__lS3922.length ? _M0FPC14math4powfN5dp__lS3922[_p$141] : $oob()));
    t = Math.fround(n);
    const _tmp$2446 = Math.fround(z_h + z_l);
    const _p$142 = k;
    t1 = Math.fround(Math.fround(_tmp$2446 + (_p$142 >>> 0 < _M0FPC14math4powfN5dp__hS3921.length ? _M0FPC14math4powfN5dp__hS3921[_p$142] : $oob())) + t);
    i_s = $i32_reinterpret_f32(t1);
    t1 = $f32_reinterpret_i32(i_s & -4096);
    const _tmp$2447 = z_l;
    const _tmp$2448 = Math.fround(t1 - t);
    const _p$143 = k;
    t2 = Math.fround(_tmp$2447 - Math.fround(Math.fround(_tmp$2448 - (_p$143 >>> 0 < _M0FPC14math4powfN5dp__hS3921.length ? _M0FPC14math4powfN5dp__hS3921[_p$143] : $oob())) - z_h));
  }
  i_s = $i32_reinterpret_f32(exponent);
  y1 = $f32_reinterpret_i32(i_s & -4096);
  p_l = Math.fround(Math.fround(Math.fround(exponent - y1) * t1) + Math.fround(exponent * t2));
  p_h = Math.fround(y1 * t1);
  z = Math.fround(p_l + p_h);
  j = $i32_reinterpret_f32(z);
  if (j > 1124073472) {
    return Math.fround(Math.fround(sn * _M0FPC14math4powfN4hugeS3923) * _M0FPC14math4powfN4hugeS3923);
  } else {
    if (j === 1124073472) {
      if (Math.fround(p_l + _M0FPC14math4powfN3ovtS3931) > Math.fround(z - p_h)) {
        return Math.fround(Math.fround(sn * _M0FPC14math4powfN4hugeS3923) * _M0FPC14math4powfN4hugeS3923);
      }
    } else {
      if ((j & 2147483647) > 1125515264) {
        return Math.fround(Math.fround(sn * _M0FPC14math4powfN4tinyS3924) * _M0FPC14math4powfN4tinyS3924);
      } else {
        if (j === -1021968384 && p_l <= Math.fround(z - p_h)) {
          return Math.fround(Math.fround(sn * _M0FPC14math4powfN4tinyS3924) * _M0FPC14math4powfN4tinyS3924);
        }
      }
    }
  }
  i = j & 2147483647;
  k = (i >> 23) - 127 | 0;
  n = 0;
  if (i > 1056964608) {
    n = j + (8388608 >> (k + 1 | 0)) | 0;
    k = ((n & 2147483647) >> 23) - 127 | 0;
    t = $f32_reinterpret_i32(n & ~(8388607 >> k));
    n = (n & 8388607 | 8388608) >> (23 - k | 0);
    if (j < 0) {
      n = -n | 0;
    }
    p_h = Math.fround(p_h - t);
  }
  t = Math.fround(p_l + p_h);
  i_s = $i32_reinterpret_f32(t);
  t = $f32_reinterpret_i32(i_s & -32768);
  u = Math.fround(t * _M0FPC14math4powfN6lg2__hS3929);
  v = Math.fround(Math.fround(Math.fround(p_l - Math.fround(t - p_h)) * _M0FPC14math4powfN3lg2S3928) + Math.fround(t * _M0FPC14math4powfN6lg2__lS3930));
  z = Math.fround(u + v);
  w = Math.fround(v - Math.fround(z - u));
  t = Math.fround(z * z);
  t1 = Math.fround(z - Math.fround(t * Math.fround(_M0FPC14math4powfN2p1S3941 + Math.fround(t * Math.fround(_M0FPC14math4powfN2p2S3942 + Math.fround(t * Math.fround(_M0FPC14math4powfN2p3S3943 + Math.fround(t * Math.fround(_M0FPC14math4powfN2p4S3944 + Math.fround(t * _M0FPC14math4powfN2p5S3945))))))))));
  r = Math.fround(Math.fround(Math.fround(z * t1) / Math.fround(t1 - Math.fround(2))) - Math.fround(w + Math.fround(z * w)));
  z = Math.fround(Math.fround(1) - Math.fround(r - z));
  j = $i32_reinterpret_f32(z);
  j = j + (n << 23) | 0;
  if (j >> 23 <= 0) {
    z = _M0FPC14math7scalbnf(z, n);
  } else {
    z = $f32_reinterpret_i32(j);
  }
  return Math.fround(sn * z);
}
function _M0IP35azhzx4mk483sim8PlayerIdPB4Hash13hash__combine(_x_1277, _x_1278) {
  _M0IPC13int3IntPB4Hash13hash__combine(_x_1277.id, _x_1278);
}
function _M0IP35azhzx4mk483sim11EntityIndexPB2Eq5equal(_x_1217, _x_1218) {
  const _p$138 = _x_1217.sector;
  const _p$139 = _x_1218.sector;
  if (_p$138.x === _p$139.x && _p$138.y === _p$139.y) {
    return _x_1217.index === _x_1218.index;
  } else {
    return false;
  }
}
function _M0MP35azhzx4mk483sim6Entity4data(self) {
  return _M0MP35azhzx4mk486common10EntityType4data(self.entity_type);
}
function _M0MP35azhzx4mk483sim6Entity8is__boat(self) {
  const _bind$108 = _M0MP35azhzx4mk486common10EntityType4data(self.entity_type).kind;
  if (_bind$108 === 1) {
    return true;
  } else {
    return false;
  }
}
function _M0MP35azhzx4mk483sim3Rng9next__u64(self) {
  const _p$138 = BigInt.asUintN(64, self.s1 * 5n);
  const result = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, _p$138 << BigInt(7 & 63)) | BigInt.asUintN(64, BigInt.asUintN(64, _p$138) >> BigInt(57 & 63))) * 9n);
  const t = BigInt.asUintN(64, self.s1 << BigInt(17 & 63));
  self.s2 = BigInt.asUintN(64, self.s2 ^ self.s0);
  self.s0 = BigInt.asUintN(64, self.s0 ^ self.s1);
  self.s1 = BigInt.asUintN(64, self.s1 ^ self.s2);
  self.s2 = BigInt.asUintN(64, self.s2 ^ self.s3);
  self.s3 = BigInt.asUintN(64, self.s3 ^ t);
  const _p$139 = self.s3;
  self.s3 = BigInt.asUintN(64, BigInt.asUintN(64, _p$139 << BigInt(45 & 63)) | BigInt.asUintN(64, BigInt.asUintN(64, _p$139) >> BigInt(19 & 63)));
  return result;
}
function _M0MP35azhzx4mk483sim3Rng11next__angle(self) {
  return _M0MP35azhzx4mk486common5Angle10from__repr(Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, _M0MP35azhzx4mk483sim3Rng9next__u64(self)) >> BigInt(48 & 63)))) | 0);
}
function _M0MP35azhzx4mk483sim3Rng9next__f32(self) {
  return Math.fround($f64_convert_i64_u(BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, _M0MP35azhzx4mk483sim3Rng9next__u64(self)) >> BigInt(40 & 63)))) / 16777216);
}
function _M0MP35azhzx4mk483sim3Rng11gen__radius(self, radius) {
  return _M0MP35azhzx4mk486common4Vec210mul__float(_M0MP35azhzx4mk486common5Angle7to__vec(_M0MP35azhzx4mk483sim3Rng11next__angle(self)), Math.fround(Math.fround(Math.sqrt(_M0MP35azhzx4mk483sim3Rng9next__f32(self))) * radius));
}
function _M0MP35azhzx4mk483sim10TempPlayer7is__bot(self) {
  const _p$138 = self.player_id;
  return (_p$138.id & 1073741824) !== 0;
}
function _M0FP35azhzx4mk483sim18soft__area__border(entity_type) {
  const _bind$108 = _M0MP35azhzx4mk486common10EntityType4data(entity_type).sub_kind;
  if (_bind$108 === 11) {
    return _M0FP35azhzx4mk483sim18soft__area__borderN5tupleS4037;
  } else {
    return _M0FP35azhzx4mk483sim18soft__area__borderN5tupleS4038;
  }
}
function _M0FP35azhzx4mk483sim32distance__to__soft__area__border(entity_type, position) {
  const _bind$108 = _M0FP35azhzx4mk483sim18soft__area__border(entity_type);
  const _height = _bind$108._0;
  const _above = _bind$108._1;
  return _above ? Math.fround(_height - position.y) : Math.fround(position.y - _height);
}
function _M0FP35azhzx4mk483sim21sector__ids__in__rect(start, end) {
  const out = new _M0TPB5ArrayGRP35azhzx4mk483sim8SectorIdE([], 0);
  let _tmp$2440 = start.x;
  while (true) {
    const x = _tmp$2440;
    if (x <= end.x) {
      let _tmp$2441 = start.y;
      while (true) {
        const y = _tmp$2441;
        if (y <= end.y) {
          _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(out, new _M0TP35azhzx4mk483sim8SectorId(x, y));
          _tmp$2441 = y + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2440 = x + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0MP35azhzx4mk483sim8SectorId6center(self) {
  const half = Math.fround(Math.fround(Math.fround(Math.fround(32) * Math.fround(800)) / Math.fround(2)) - Math.fround(Math.fround(800) / Math.fround(2)));
  return _M0MP35azhzx4mk486common4Vec23new(Math.fround(Math.fround(Math.fround(self.x) * Math.fround(800)) - half), Math.fround(Math.fround(Math.fround(self.y) * Math.fround(800)) - half));
}
function _M0MP35azhzx4mk483sim8SectorId10in__radius(self, position, radius) {
  const half = Math.fround(Math.fround(800) / Math.fround(2));
  const abs_diff = _M0MP35azhzx4mk486common4Vec23abs(_M0IP35azhzx4mk486common4Vec2PB3Sub3sub(_M0MP35azhzx4mk483sim8SectorId6center(self), position));
  if (abs_diff.x > Math.fround(half + radius) || abs_diff.y > Math.fround(half + radius)) {
    return false;
  } else {
    if (abs_diff.x <= half || abs_diff.y <= half) {
      return true;
    } else {
      const clamped = _M0MP35azhzx4mk486common4Vec23max(_M0IP35azhzx4mk486common4Vec2PB3Sub3sub(abs_diff, _M0MP35azhzx4mk486common4Vec23new(half, half)), _M0MP35azhzx4mk486common4Vec24zeroN6recordS3332);
      return Math.fround(Math.fround(clamped.x * clamped.x) + Math.fround(clamped.y * clamped.y)) < Math.fround(radius * radius);
    }
  }
}
function _M0MP35azhzx4mk483sim8SectorId16saturating__from(pos_in) {
  let pos = _M0MP35azhzx4mk486common4Vec210mul__float(pos_in, Math.fround(Math.fround(1) / Math.fround(800)));
  pos = _M0IP35azhzx4mk486common4Vec2PB3Add3add(pos, _M0MP35azhzx4mk486common4Vec23new(Math.fround(Math.fround(32) / Math.fround(2)), Math.fround(Math.fround(32) / Math.fround(2))));
  const x = _M0MPC13int3Int5clamp(_M0FP35azhzx4mk486common19float__to__i32__sat(pos.x), 0, 31);
  const y = _M0MPC13int3Int5clamp(_M0FP35azhzx4mk486common19float__to__i32__sat(pos.y), 0, 31);
  return new _M0TP35azhzx4mk483sim8SectorId(x, y);
}
function _M0FP35azhzx4mk483sim23sector__ids__in__radius(center, radius) {
  const start = _M0MP35azhzx4mk483sim8SectorId16saturating__from(_M0IP35azhzx4mk486common4Vec2PB3Sub3sub(center, _M0MP35azhzx4mk486common4Vec23new(radius, radius)));
  const end = _M0MP35azhzx4mk483sim8SectorId16saturating__from(_M0IP35azhzx4mk486common4Vec2PB3Add3add(center, _M0MP35azhzx4mk486common4Vec23new(radius, radius)));
  return _M0MPB4Iter9to__arrayGRP35azhzx4mk483sim8SectorIdE(_M0MPB4Iter6filterGRP35azhzx4mk483sim8SectorIdE(_M0MPC15array5Array4iterGRP35azhzx4mk483sim8SectorIdE(_M0FP35azhzx4mk483sim21sector__ids__in__rect(start, end)), (id) => _M0MP35azhzx4mk483sim8SectorId10in__radius(id, center, radius)));
}
function _M0MP35azhzx4mk483sim8Entities11get__sector(self, sector_id) {
  const _tmp$2440 = self.sectors;
  const _tmp$2441 = (Math.imul(sector_id.x, 32) | 0) + sector_id.y | 0;
  return _tmp$2441 >>> 0 < _tmp$2440.length ? _tmp$2440[_tmp$2441] : $oob();
}
function _M0MP35azhzx4mk483sim8Entities12iter__radius(self, center, radius) {
  const r2 = Math.fround(radius * radius);
  const out = new _M0TPB5ArrayGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim6EntityEE([], 0);
  const _bind$108 = _M0FP35azhzx4mk483sim23sector__ids__in__radius(center, radius);
  const _bind$109 = _bind$108.len;
  const _bind$110 = _bind$108.buf;
  let _tmp$2440 = 0;
  while (true) {
    const _ = _tmp$2440;
    if (_ < _bind$109) {
      const sector_id = _bind$110[_];
      const sector = _M0MP35azhzx4mk483sim8Entities11get__sector(self, sector_id);
      let _tmp$2441 = 0;
      while (true) {
        const i = _tmp$2441;
        if (i < sector.entities.len) {
          const _bind$111 = sector.entities;
          if (i < 0 || i >= _bind$111.len) {
            $panic();
          }
          const entity = _bind$111.buf[i];
          if (_M0MP35azhzx4mk486common4Vec217distance__squared(entity.transform.position, center) <= r2) {
            _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(out, { _0: new _M0TP35azhzx4mk483sim11EntityIndex(sector_id, i), _1: entity });
          }
          _tmp$2441 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2440 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP35azhzx4mk483sim17radius__collision(transform, radius, other_transform, other_radius, delta_seconds) {
  const _p$138 = transform.velocity;
  const sweep = Math.fround(Math.fround(Math.fround(_p$138) * Math.fround(0.03125)) * delta_seconds);
  const _p$139 = other_transform.velocity;
  const other_sweep = Math.fround(Math.fround(Math.fround(_p$139) * Math.fround(0.03125)) * delta_seconds);
  const d2 = _M0MP35azhzx4mk486common4Vec217distance__squared(transform.position, other_transform.position);
  const r2 = Math.fround(Math.fround(Math.fround(Math.fround(radius + other_radius) + sweep) + other_sweep) * Math.fround(Math.fround(Math.fround(radius + other_radius) + sweep) + other_sweep));
  return d2 <= r2;
}
function _M0FP35azhzx4mk483sim20sat__collision__half(position, other_position, axis_normal_in, other_axis_normal, dimensions, other_dimensions) {
  const other_axis_tangent = _M0MP35azhzx4mk486common4Vec24perp(other_axis_normal);
  let other_ps_buf = [_M0IP35azhzx4mk486common4Vec2PB3Add3add(_M0IP35azhzx4mk486common4Vec2PB3Add3add(other_position, _M0MP35azhzx4mk486common4Vec210mul__float(other_axis_normal, other_dimensions.x)), _M0MP35azhzx4mk486common4Vec210mul__float(other_axis_tangent, other_dimensions.y)), _M0IP35azhzx4mk486common4Vec2PB3Sub3sub(_M0IP35azhzx4mk486common4Vec2PB3Add3add(other_position, _M0MP35azhzx4mk486common4Vec210mul__float(other_axis_normal, other_dimensions.x)), _M0MP35azhzx4mk486common4Vec210mul__float(other_axis_tangent, other_dimensions.y)), _M0IP35azhzx4mk486common4Vec2PB3Sub3sub(_M0IP35azhzx4mk486common4Vec2PB3Sub3sub(other_position, _M0MP35azhzx4mk486common4Vec210mul__float(other_axis_normal, other_dimensions.x)), _M0MP35azhzx4mk486common4Vec210mul__float(other_axis_tangent, other_dimensions.y)), _M0IP35azhzx4mk486common4Vec2PB3Add3add(_M0IP35azhzx4mk486common4Vec2PB3Sub3sub(other_position, _M0MP35azhzx4mk486common4Vec210mul__float(other_axis_normal, other_dimensions.x)), _M0MP35azhzx4mk486common4Vec210mul__float(other_axis_tangent, other_dimensions.y))];
  let other_ps_len = 4;
  let axis_normal = axis_normal_in;
  let _tmp$2440 = 0;
  while (true) {
    const f = _tmp$2440;
    if (f < 4) {
      const dimension = (f % 2 | 0) === 0 ? dimensions.x : dimensions.y;
      const _p$138 = axis_normal;
      const dot = Math.fround(Math.fround(position.x * _p$138.x) + Math.fround(position.y * _p$138.y));
      const min = Math.fround(dot - dimension);
      const max = Math.fround(dot + dimension);
      let less = true;
      let greater = true;
      const _bind$108 = other_ps_len;
      const _bind$109 = other_ps_buf;
      let _tmp$2441 = 0;
      while (true) {
        const _ = _tmp$2441;
        if (_ < _bind$108) {
          const other_p = _bind$109[_];
          const _p$139 = axis_normal;
          const d = Math.fround(Math.fround(other_p.x * _p$139.x) + Math.fround(other_p.y * _p$139.y));
          less = less && d < min;
          greater = greater && d > max;
          _tmp$2441 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (less || greater) {
        return false;
      }
      axis_normal = _M0MP35azhzx4mk486common4Vec24perp(axis_normal);
      _tmp$2440 = f + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP35azhzx4mk483sim14sat__collision(transform_in, dimensions_in, radius, other_transform_in, other_dimensions_in, other_radius, delta_seconds) {
  let dimensions = dimensions_in;
  let other_dimensions = other_dimensions_in;
  const _p$138 = transform_in.velocity;
  const sweep = Math.fround(Math.fround(Math.fround(_p$138) * Math.fround(0.03125)) * delta_seconds);
  const _p$139 = other_transform_in.velocity;
  const other_sweep = Math.fround(Math.fround(Math.fround(_p$139) * Math.fround(0.03125)) * delta_seconds);
  const d2 = _M0MP35azhzx4mk486common4Vec217distance__squared(transform_in.position, other_transform_in.position);
  const r2 = Math.fround(Math.fround(Math.fround(Math.fround(radius + other_radius) + sweep) + other_sweep) * Math.fround(Math.fround(Math.fround(radius + other_radius) + sweep) + other_sweep));
  if (d2 > r2) {
    return false;
  }
  const axis_normal = _M0MP35azhzx4mk486common5Angle7to__vec(transform_in.direction);
  const other_axis_normal = _M0MP35azhzx4mk486common5Angle7to__vec(other_transform_in.direction);
  const transform_position = _M0IP35azhzx4mk486common4Vec2PB3Add3add(transform_in.position, _M0MP35azhzx4mk486common4Vec210mul__float(axis_normal, Math.fround(sweep * Math.fround(0.5))));
  const other_transform_position = _M0IP35azhzx4mk486common4Vec2PB3Add3add(other_transform_in.position, _M0MP35azhzx4mk486common4Vec210mul__float(other_axis_normal, Math.fround(other_sweep * Math.fround(0.5))));
  dimensions = _M0IP35azhzx4mk486common4Vec2PB3Add3add(dimensions, _M0MP35azhzx4mk486common4Vec23new(sweep, Math.fround(0)));
  other_dimensions = _M0IP35azhzx4mk486common4Vec2PB3Add3add(other_dimensions, _M0MP35azhzx4mk486common4Vec23new(other_sweep, Math.fround(0)));
  const other_dimensions$2 = _M0MP35azhzx4mk486common4Vec210mul__float(other_dimensions, Math.fround(0.5));
  const dimensions$2 = _M0MP35azhzx4mk486common4Vec210mul__float(dimensions, Math.fround(0.5));
  return _M0FP35azhzx4mk483sim20sat__collision__half(transform_position, other_transform_position, axis_normal, other_axis_normal, dimensions$2, other_dimensions$2) && _M0FP35azhzx4mk483sim20sat__collision__half(other_transform_position, transform_position, other_axis_normal, axis_normal, other_dimensions$2, dimensions$2);
}
function _M0MP35azhzx4mk483sim6Entity13proximity__to(self, boat) {
  const boat_data = _M0MP35azhzx4mk483sim6Entity4data(boat);
  const normal = _M0MP35azhzx4mk486common5Angle7to__vec(boat.transform.direction);
  const tangent = _M0MP35azhzx4mk486common4Vec23new(-normal.y, normal.x);
  const _p$138 = boat.transform.position;
  const _tmp$2440 = Math.fround(Math.fround(normal.x * _p$138.x) + Math.fround(normal.y * _p$138.y));
  const _p$139 = self.transform.position;
  const normal_distance = Math.fround(Math.abs(Math.fround(_tmp$2440 - Math.fround(Math.fround(normal.x * _p$139.x) + Math.fround(normal.y * _p$139.y)))));
  const _p$140 = boat.transform.position;
  const _tmp$2441 = Math.fround(Math.fround(tangent.x * _p$140.x) + Math.fround(tangent.y * _p$140.y));
  const _p$141 = self.transform.position;
  const tangent_distance = Math.fround(Math.abs(Math.fround(_tmp$2441 - Math.fround(Math.fround(tangent.x * _p$141.x) + Math.fround(tangent.y * _p$141.y)))));
  return _M0MPC15float5Float3max(_M0MPC15float5Float3max(Math.fround(normal_distance - Math.fround(boat_data.length * Math.fround(0.5))), Math.fround(tangent_distance - Math.fround(boat_data.width * Math.fround(0.5)))), Math.fround(0));
}
function _M0MP35azhzx4mk483sim6Entity21is__in__proximity__to(self, boat, distance) {
  return _M0MP35azhzx4mk483sim6Entity13proximity__to(self, boat) <= distance;
}
function _M0MP35azhzx4mk483sim6Entity14collides__with(self, other, delta_seconds) {
  const data = _M0MP35azhzx4mk483sim6Entity4data(self);
  const other_data = _M0MP35azhzx4mk483sim6Entity4data(other);
  _L: {
    const _bind$108 = data.sub_kind;
    if (_bind$108 === 24) {
      break _L;
    } else {
      const _bind$109 = other_data.sub_kind;
      if (_bind$109 === 24) {
        break _L;
      } else {
        _L$2: {
          const _bind$110 = data.kind;
          if (_bind$110 === 1) {
            const _bind$111 = other_data.sub_kind;
            if (_bind$111 === 5) {
              if (_M0MP35azhzx4mk486common8Altitude13is__submerged(self.altitude)) {
                return _M0MP35azhzx4mk483sim6Entity21is__in__proximity__to(self, other, Math.fround(30));
              } else {
                break _L$2;
              }
            } else {
              break _L$2;
            }
          } else {
            break _L$2;
          }
        }
        _L$3: {
          const _bind$110 = data.sub_kind;
          if (_bind$110 === 5) {
            const _bind$111 = other_data.kind;
            if (_bind$111 === 1) {
              if (_M0MP35azhzx4mk486common8Altitude13is__submerged(other.altitude)) {
                return _M0MP35azhzx4mk483sim6Entity21is__in__proximity__to(self, other, Math.fround(30));
              } else {
                break _L$3;
              }
            } else {
              break _L$3;
            }
          } else {
            break _L$3;
          }
        }
        return _M0FP35azhzx4mk483sim14sat__collision(self.transform, _M0MP35azhzx4mk486common10EntityData10dimensions(data), data.radius, other.transform, _M0MP35azhzx4mk486common10EntityData10dimensions(other_data), other_data.radius, delta_seconds);
      }
    }
  }
  return _M0FP35azhzx4mk483sim17radius__collision(self.transform, data.radius, other.transform, other_data.radius, delta_seconds);
}
function _M0MP35azhzx4mk483sim6Entity20dimension__transform(self) {
  return new _M0TP35azhzx4mk486common18DimensionTransform(self.transform, _M0MP35azhzx4mk486common10EntityData10dimensions(_M0MP35azhzx4mk483sim6Entity4data(self)));
}
function _M0MP35azhzx4mk483sim6Entity23collides__with__terrain(self, t, delta_seconds) {
  const arctic = self.transform.position.y >= Math.fround(1250);
  const threshold_base = arctic && _M0MP35azhzx4mk486common8Altitude13is__submerged(self.altitude) ? _M0MP35azhzx4mk486common8Altitude10from__repr(2) : _M0FP35azhzx4mk486common14altitude__zero;
  const threshold = _M0MP35azhzx4mk486common8Altitude3max(threshold_base, self.altitude);
  return _M0MP35azhzx4mk486common7Terrain14collides__with(t, _M0MP35azhzx4mk483sim6Entity20dimension__transform(self), threshold, delta_seconds);
}
function _M0MP35azhzx4mk483sim6Entity24is__friendly__to__player(self, other_player) {
  _L: {
    const _bind$108 = self.player;
    if (_bind$108 === undefined) {
      break _L;
    } else {
      const _Some = _bind$108;
      const _a = _Some;
      if (other_player === undefined) {
        break _L;
      } else {
        const _Some$2 = other_player;
        const _b = _Some$2;
        const _p$138 = _a.player.player_id;
        const _p$139 = _b.player.player_id;
        if (_p$138.id === _p$139.id) {
          return true;
        }
        const team_a = _a.player.team_id;
        if (team_a === undefined) {
          return false;
        }
        return _M0IPC16option6OptionPB2Eq5equalGiE(team_a, _b.player.team_id);
      }
    }
  }
  return false;
}
function _M0MP35azhzx4mk483sim6Entity12is__friendly(self, other) {
  return _M0MP35azhzx4mk483sim6Entity24is__friendly__to__player(self, other.player);
}
function _M0MP35azhzx4mk483sim5World10can__spawn(self, entity, threshold, max_distance_from_center) {
  const _p$138 = entity.transform.position;
  if (Math.fround(Math.fround(_p$138.x * _p$138.x) + Math.fround(_p$138.y * _p$138.y)) > Math.fround(max_distance_from_center * max_distance_from_center)) {
    return false;
  }
  const data = _M0MP35azhzx4mk483sim6Entity4data(entity);
  const max_collision_radius = Math.fround(data.radius + Math.fround(141.60902));
  _L: {
    _L$2: {
      const _bind$108 = data.kind;
      switch (_bind$108) {
        case 3: {
          break _L$2;
        }
        case 6: {
          break _L$2;
        }
      }
      break _L;
    }
    const _bind$108 = _M0MP35azhzx4mk483sim8Entities12iter__radius(self.entities, entity.transform.position, max_collision_radius);
    const _bind$109 = _bind$108.len;
    const _bind$110 = _bind$108.buf;
    let _tmp$2440 = 0;
    while (true) {
      const _ = _tmp$2440;
      if (_ < _bind$109) {
        const entry = _bind$110[_];
        const _other_entity = entry._1;
        const _bind$111 = _M0MP35azhzx4mk483sim6Entity4data(_other_entity).kind;
        if (_bind$111 === 4) {
          if (_M0MP35azhzx4mk483sim6Entity14collides__with(entity, _other_entity, Math.fround(0))) {
            return false;
          }
        }
        _tmp$2440 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$111 = _M0MP35azhzx4mk483sim6Entity23collides__with__terrain(entity, self.terrain, Math.fround(0.1));
    return _bind$111 === undefined;
  }
  _L$2: {
    _L$3: {
      const _bind$108 = data.kind;
      switch (_bind$108) {
        case 2: {
          break _L$3;
        }
        case 0: {
          break _L$3;
        }
      }
      break _L$2;
    }
    const _bind$108 = _M0MP35azhzx4mk483sim6Entity23collides__with__terrain(entity, self.terrain, Math.fround(0));
    return _bind$108 === undefined;
  }
  const _bind$108 = data.kind;
  if (_bind$108 === 1) {
    if (_M0FP35azhzx4mk483sim32distance__to__soft__area__border(entity.entity_type, entity.transform.position) < Math.fround(data.radius + Math.fround(Math.fround(50) * threshold))) {
      return false;
    }
  }
  if (_M0MP35azhzx4mk486common7Terrain16land__in__square(self.terrain, entity.transform.position, Math.fround(Math.fround(Math.fround(data.radius * _M0MPC15float5Float3min(threshold, Math.fround(2))) + Math.fround(25)) * Math.fround(2)))) {
    return false;
  }
  const _bind$109 = _M0MP35azhzx4mk483sim8Entities12iter__radius(self.entities, entity.transform.position, Math.fround(max_collision_radius * threshold));
  const _bind$110 = _bind$109.len;
  const _bind$111 = _bind$109.buf;
  let _tmp$2440 = 0;
  while (true) {
    const _ = _tmp$2440;
    if (_ < _bind$110) {
      const entry = _bind$111[_];
      _L$3: {
        const _other_entity = entry._1;
        const other_data = _M0MP35azhzx4mk483sim6Entity4data(_other_entity);
        const _bind$112 = other_data.kind;
        if (_bind$112 === 2) {
          break _L$3;
        }
        const distance_squared = _M0MP35azhzx4mk486common4Vec217distance__squared(entity.transform.position, _other_entity.transform.position);
        const collision_distance = Math.fround(data.radius + other_data.radius);
        let factor;
        if (_M0MP35azhzx4mk483sim6Entity12is__friendly(entity, _other_entity)) {
          factor = Math.fround(1);
        } else {
          let _tmp$2441;
          if (_M0MP35azhzx4mk483sim6Entity8is__boat(entity)) {
            let _tmp$2442;
            if (_M0MP35azhzx4mk483sim6Entity8is__boat(_other_entity)) {
              const _p$139 = data.level - other_data.level | 0;
              _tmp$2442 = (_p$139 < 0 ? -_p$139 | 0 : _p$139) > 1;
            } else {
              _tmp$2442 = false;
            }
            _tmp$2441 = _tmp$2442;
          } else {
            _tmp$2441 = false;
          }
          if (_tmp$2441) {
            factor = Math.fround(threshold * Math.fround(1.5));
          } else {
            const _bind$113 = other_data.kind;
            if (_bind$113 === 4) {
              factor = _M0MPC15float5Float3min(threshold, Math.fround(1.5));
            } else {
              factor = threshold;
            }
          }
        }
        const safe_distance = Math.fround(collision_distance * factor);
        if (distance_squared <= Math.fround(safe_distance * safe_distance)) {
          return false;
        }
        break _L$3;
      }
      _tmp$2440 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MP35azhzx4mk483sim5Arena16increment__count(self, entity_type) {
  const _array_1 = self.counts;
  const _index_2 = _M0MP35azhzx4mk486common10EntityType9to__index(entity_type);
  if (_index_2 >>> 0 < _array_1.length) {
    _array_1[_index_2] = (_index_2 >>> 0 < _array_1.length ? _array_1[_index_2] : $oob()) + 1 | 0;
  } else {
    $oob();
  }
}
function _M0MP35azhzx4mk483sim5Arena7new__id(self, entity_type) {
  _M0MP35azhzx4mk483sim5Arena16increment__count(self, entity_type);
  const _bind$108 = _M0MPC15array5Array3popGiE(self.free_ids);
  let id;
  if (_bind$108 === undefined) {
    self.next_id = self.next_id + 1 | 0;
    id = self.next_id;
  } else {
    const _Some = _bind$108;
    id = _Some;
  }
  return new _M0TP35azhzx4mk483sim8EntityId(id);
}
function _M0FP35azhzx4mk483sim26sector__id__from__position(position) {
  return _M0MP35azhzx4mk483sim8SectorId16saturating__from(position);
}
function _M0MP35azhzx4mk483sim6Entity9extension(self) {
  const _bind$108 = self.player;
  if (_bind$108 === undefined) {
    return $panic();
  } else {
    const _Some = _bind$108;
    const _tuple = _Some;
    return _tuple.extension;
  }
}
function _M0MP35azhzx4mk483sim15EntityExtension20change__entity__type(self, entity_type) {
  const data = _M0MP35azhzx4mk486common10EntityType4data(entity_type);
  self.spawn_protection_remaining = data.level === 1 ? _M0MP35azhzx4mk486common5Ticks10from__repr(200) : _M0FP35azhzx4mk486common11ticks__zero;
  self.reloads = new _M0TPB5ArrayGRP35azhzx4mk486common5TicksE([], 0);
  const _bind$108 = data.armaments.length;
  let _tmp$2440 = 0;
  while (true) {
    const _ = _tmp$2440;
    if (_ < _bind$108) {
      _M0MPC15array5Array4pushGRP35azhzx4mk486common5TicksE(self.reloads, _M0FP35azhzx4mk486common11ticks__zero);
      _tmp$2440 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.turrets = new _M0TPB5ArrayGRP35azhzx4mk486common5AngleE([], 0);
  const _bind$109 = data.turrets;
  const _bind$110 = _bind$109.length;
  let _tmp$2441 = 0;
  while (true) {
    const _ = _tmp$2441;
    if (_ < _bind$110) {
      const t = _bind$109[_];
      _M0MPC15array5Array4pushGRP35azhzx4mk486common5AngleE(self.turrets, t.angle);
      _tmp$2441 = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP35azhzx4mk483sim5Flags7default() {
  return new _M0TP35azhzx4mk483sim5Flags(false, false, false);
}
function _M0MP35azhzx4mk483sim6Status9is__alive(self) {
  if (self.$tag === 0) {
    return true;
  } else {
    return false;
  }
}
function _M0MP35azhzx4mk483sim6Entity13create__index(self, i) {
  const _bind$108 = self.player;
  if (_bind$108 === undefined) {
    $panic();
    return;
  } else {
    const _Some = _bind$108;
    const _tuple = _Some;
    const player = _tuple.player;
    if (!_M0MP35azhzx4mk483sim6Status9is__alive(player.status)) {
      player.status = new _M0DTP35azhzx4mk483sim6Status5Alive(i, undefined);
      player.flags = _M0MP35azhzx4mk483sim5Flags7default();
      const entity_type = self.entity_type;
      _M0MP35azhzx4mk483sim15EntityExtension20change__entity__type(_M0MP35azhzx4mk483sim6Entity9extension(self), entity_type);
      return;
    } else {
      $panic();
      return;
    }
  }
}
function _M0MP35azhzx4mk483sim8Entities13add__internal(self, entity) {
  if (entity.id.id !== 2147483647) {
    const sector_id = _M0FP35azhzx4mk483sim26sector__id__from__position(entity.transform.position);
    const sector = _M0MP35azhzx4mk483sim8Entities11get__sector(self, sector_id);
    if (_M0MP35azhzx4mk483sim6Entity8is__boat(entity)) {
      _M0MP35azhzx4mk483sim6Entity13create__index(entity, new _M0TP35azhzx4mk483sim11EntityIndex(sector_id, sector.entities.len));
    }
    _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(sector.entities, entity);
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MP35azhzx4mk483sim5World3add(self, entity) {
  entity.id = _M0MP35azhzx4mk483sim5Arena7new__id(self.arena, entity.entity_type);
  _M0MP35azhzx4mk483sim8Entities13add__internal(self.entities, entity);
}
function _M0MP35azhzx4mk483sim5World10try__spawn(self, entity) {
  if (_M0MP35azhzx4mk483sim5World10can__spawn(self, entity, Math.fround(1), self.radius)) {
    _M0MP35azhzx4mk483sim5World3add(self, entity);
    return true;
  } else {
    return false;
  }
}
function _M0MP35azhzx4mk483sim5World23spawn__here__or__nearby(self, entity, initial_radius, exclusion_zone) {
  const retry = initial_radius > Math.fround(0);
  let is_bot;
  if (_M0MP35azhzx4mk483sim6Entity8is__boat(entity)) {
    const _bind$108 = entity.player;
    if (_bind$108 === undefined) {
      is_bot = false;
    } else {
      const _Some = _bind$108;
      const _tuple = _Some;
      is_bot = _M0MP35azhzx4mk483sim10TempPlayer7is__bot(_tuple.player);
    }
  } else {
    is_bot = false;
  }
  if (retry) {
    let radius = _M0MPC15float5Float3max(initial_radius, Math.fround(1));
    const center = entity.transform.position;
    const max_attempts_and_threshold = _M0MP35azhzx4mk483sim6Entity8is__boat(entity) ? (is_bot ? _M0MP35azhzx4mk483sim5World23spawn__here__or__nearbyN5tupleS4261 : _M0MP35azhzx4mk483sim5World23spawn__here__or__nearbyN5tupleS4262) : _M0MP35azhzx4mk483sim5World23spawn__here__or__nearbyN5tupleS4263;
    const max_attempts = max_attempts_and_threshold._0;
    let threshold = max_attempts_and_threshold._1;
    let governor = max_attempts;
    const max_distance_from_center = _M0MPC15float5Float3max(Math.fround(Math.fround(self.radius * Math.fround(0.9)) - Math.fround(_M0MP35azhzx4mk483sim6Entity4data(entity).radius * Math.fround(1.5))), Math.fround(self.radius * Math.fround(0.5)));
    while (true) {
      let excluded;
      if (exclusion_zone === undefined) {
        excluded = false;
      } else {
        const _Some = exclusion_zone;
        const _ez = _Some;
        const limit = Math.fround(Math.fround(_M0MPC15float5Float3min(threshold, Math.fround(3)) * Math.fround(500)) * Math.fround(_M0MPC15float5Float3min(threshold, Math.fround(3)) * Math.fround(500)));
        excluded = _M0MP35azhzx4mk486common4Vec217distance__squared(entity.transform.position, _ez) < limit;
      }
      if (_M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk486common4Vec2E(entity.transform.position, center) && (!excluded && _M0MP35azhzx4mk483sim5World10can__spawn(self, entity, threshold, max_distance_from_center))) {
        break;
      }
      const position = _M0MP35azhzx4mk483sim3Rng11gen__radius(self.rng, radius);
      entity.transform.position = _M0IP35azhzx4mk486common4Vec2PB3Add3add(center, position);
      entity.transform.direction = _M0MP35azhzx4mk483sim3Rng11next__angle(self.rng);
      radius = _M0MPC15float5Float3min(Math.fround(radius * Math.fround(1.05)), max_distance_from_center);
      threshold = Math.fround(Math.fround(0.005) + Math.fround(threshold * Math.fround(0.995)));
      governor = governor - 1 | 0;
      if (governor === 0) {
        break;
      }
      continue;
    }
    entity.guidance.direction_target = entity.transform.direction;
  }
  return _M0MP35azhzx4mk483sim5World10try__spawn(self, entity);
}
function _M0MP35azhzx4mk483sim5Arena5count(self, entity_type) {
  const _tmp$2440 = self.counts;
  const _tmp$2441 = _M0MP35azhzx4mk486common10EntityType9to__index(entity_type);
  return _tmp$2441 >>> 0 < _tmp$2440.length ? _tmp$2440[_tmp$2441] : $oob();
}
function _M0MP35azhzx4mk483sim3Rng9gen__bool(self, p) {
  return _M0MP35azhzx4mk483sim3Rng9next__f32(self) < p;
}
function _M0MP35azhzx4mk483sim6Entity3new(entity_type, player) {
  const _bind$108 = _M0MP35azhzx4mk486common9Transform3new();
  const _bind$109 = _M0MP35azhzx4mk486common8Guidance3new();
  return new _M0TP35azhzx4mk483sim6Entity(_bind$108, _bind$109, entity_type, _M0FP35azhzx4mk486common14altitude__zero, _M0MP35azhzx4mk483sim6Entity3newN7_2abindS4290, player, _M0FP35azhzx4mk486common11ticks__zero);
}
function _M0MP35azhzx4mk483sim5World13spawn__static(self, entity_type, position, direction, velocity, ticks) {
  const entity = _M0MP35azhzx4mk483sim6Entity3new(entity_type, undefined);
  entity.transform.position = position;
  entity.transform.direction = direction;
  entity.transform.velocity = velocity;
  entity.guidance = _M0MP35azhzx4mk486common8Guidance8Guidance(direction, _M0FP35azhzx4mk486common14velocity__zero);
  entity.ticks = ticks;
  _M0MP35azhzx4mk483sim5World10try__spawn(self, entity);
}
function _M0MP35azhzx4mk483sim5World21spawn__static__amount(self, get_entity_type, current, target, rate) {
  const _p$138 = target - current | 0;
  const _p$139 = _p$138 > 0 ? _p$138 : 0;
  const count = _p$139 < rate ? _p$139 : rate;
  let _tmp$2440 = 0;
  while (true) {
    const _ = _tmp$2440;
    if (_ < count) {
      const position = _M0MP35azhzx4mk483sim3Rng11gen__radius(self.rng, self.radius);
      const direction = _M0MP35azhzx4mk483sim3Rng11next__angle(self.rng);
      const _bind$108 = get_entity_type(position);
      if (_bind$108 === undefined) {
      } else {
        const _Some = _bind$108;
        const _entity_type = _Some;
        const lifespan = _M0MP35azhzx4mk486common10EntityType4data(_entity_type).lifespan;
        const ticks = _M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk486common5TicksE(lifespan, _M0FP35azhzx4mk486common11ticks__zero) ? _M0MP35azhzx4mk486common5Ticks10mul__float(lifespan, Math.fround(_M0MP35azhzx4mk483sim3Rng9next__f32(self.rng) * Math.fround(0.25))) : _M0FP35azhzx4mk486common11ticks__zero;
        _M0MP35azhzx4mk483sim5World13spawn__static(self, _entity_type, position, direction, _M0FP35azhzx4mk486common14velocity__zero, ticks);
      }
      _tmp$2440 = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP35azhzx4mk483sim5World13target__count(self, density) {
  return _M0MPC15float5Float7to__int(Math.fround(Math.fround(Math.fround(self.radius * self.radius) * Math.fround(3.1415927)) * density));
}
function _M0MP35azhzx4mk483sim5World14spawn__statics(self, ticks) {
  const crate_count = _M0MP35azhzx4mk483sim5Arena5count(self.arena, 55);
  const platform_count = _M0MP35azhzx4mk483sim5Arena5count(self.arena, 61) + _M0MP35azhzx4mk483sim5Arena5count(self.arena, 60) | 0;
  _M0MP35azhzx4mk483sim5World21spawn__static__amount(self, (_position) => _M0MP35azhzx4mk483sim5World14spawn__staticsN6constrS4320, crate_count, _M0MP35azhzx4mk483sim5World13target__count(self, _M0FP35azhzx4mk483sim23crate__density__per__m2), Math.imul(ticks, 150) | 0);
  _M0MP35azhzx4mk483sim5World21spawn__static__amount(self, (position) => position.y >= Math.fround(Math.fround(1250) + Math.fround(300)) ? _M0MP35azhzx4mk483sim5World14spawn__staticsN6constrS4321 : position.y < Math.fround(1250) && _M0MP35azhzx4mk483sim3Rng9gen__bool(self.rng, Math.fround(0.2)) ? _M0MP35azhzx4mk483sim5World14spawn__staticsN6constrS4322 : undefined, platform_count, _M0MP35azhzx4mk483sim5World13target__count(self, _M0FP35azhzx4mk483sim26obstacle__density__per__m2), Math.imul(ticks, 2) | 0);
}
function _M0FP35azhzx4mk483sim21collision__multiplier(d2, r2, is_sub) {
  const min = is_sub ? Math.fround(0.8) : Math.fround(0.6);
  return _M0MPC15float5Float5clamp(Math.fround(Math.fround(Math.fround(Math.fround(r2 - d2) / r2) * Math.fround(Math.fround(1) - min)) + min), min, Math.fround(1));
}
function _M0FP35azhzx4mk483sim21minimum__scan__radius(entity, delta_seconds) {
  const data = _M0MP35azhzx4mk483sim6Entity4data(entity);
  const _tmp$2440 = Math.fround(data.radius * Math.fround(2));
  const _p$138 = _M0MP35azhzx4mk486common8Velocity3abs(entity.transform.velocity);
  let radius = Math.fround(_tmp$2440 + Math.fround(Math.fround(Math.fround(_p$138) * Math.fround(0.03125)) * delta_seconds));
  _L: {
    _L$2: {
      const _bind$108 = data.kind;
      switch (_bind$108) {
        case 0: {
          break _L$2;
        }
        case 6: {
          break _L$2;
        }
      }
      break _L;
    }
    radius = _M0MPC15float5Float3max(radius, _M0MP35azhzx4mk486common7Sensors10max__range(data.sensors));
  }
  return radius;
}
function _M0FP35azhzx4mk483sim20damage__contribution(boat) {
  const damage = boat.ticks;
  const max_health = _M0MP35azhzx4mk486common10EntityData11max__health(_M0MP35azhzx4mk483sim6Entity4data(boat));
  return _M0IP35azhzx4mk486common5TicksPB3Sub3sub(max_health, _M0MP35azhzx4mk486common5Ticks10mul__float(damage, Math.fround(0.5)));
}
function _M0FP35azhzx4mk483sim9index__lt(a, b) {
  return (((Math.imul(Math.imul(a.sector.x, 32) | 0, 65536) | 0) + (Math.imul(a.sector.y, 65536) | 0) | 0) + a.index | 0) < (((Math.imul(Math.imul(b.sector.x, 32) | 0, 65536) | 0) + (Math.imul(b.sector.y, 65536) | 0) | 0) + b.index | 0);
}
function _M0FP35azhzx4mk483sim16parcel__entities(entity, other_entity, kind) {
  const ret = new _M0TPB5ArrayGRP35azhzx4mk483sim6EntityE([], 0);
  if (_M0IP35azhzx4mk486common10EntityKindPB2Eq5equal(_M0MP35azhzx4mk483sim6Entity4data(entity).kind, kind)) {
    _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(ret, entity);
  }
  if (_M0IP35azhzx4mk486common10EntityKindPB2Eq5equal(_M0MP35azhzx4mk483sim6Entity4data(other_entity).kind, kind)) {
    _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(ret, other_entity);
  }
  return ret;
}
function _M0MP35azhzx4mk483sim8Mutation18absolute__priority(self) {
  switch (self.$tag) {
    case 12: {
      return 127;
    }
    case 5: {
      return 126;
    }
    case 9: {
      return 125;
    }
    case 0: {
      return 124;
    }
    case 8: {
      return 123;
    }
    case 10: {
      return 101;
    }
    case 11: {
      return 100;
    }
    default: {
      return 0;
    }
  }
}
function _M0FP35azhzx4mk483sim20same__mutation__type(a, b) {
  return _M0MP35azhzx4mk483sim8Mutation18absolute__priority(a) === _M0MP35azhzx4mk483sim8Mutation18absolute__priority(b);
}
function _M0MP35azhzx4mk483sim11DeathReason19is__due__to__player(self) {
  switch (self.$tag) {
    case 3: {
      return false;
    }
    case 1: {
      return false;
    }
    case 0: {
      return false;
    }
    case 2: {
      return false;
    }
    case 4: {
      return true;
    }
    case 5: {
      const _Obstacle = self;
      const _entity_type = _Obstacle._0;
      const _bind$108 = _M0MP35azhzx4mk486common10EntityType4data(_entity_type).kind;
      let _tmp$2440;
      if (_bind$108 === 1) {
        _tmp$2440 = true;
      } else {
        _tmp$2440 = false;
      }
      return !_tmp$2440;
    }
    case 6: {
      return true;
    }
    default: {
      return true;
    }
  }
}
function _M0MP35azhzx4mk483sim8Mutation18relative__priority(self) {
  switch (self.$tag) {
    case 5: {
      const _Remove = self;
      const _death_reason = _Remove._0;
      return _M0MP35azhzx4mk483sim11DeathReason19is__due__to__player(_death_reason) ? Math.fround(1) : Math.fround(0);
    }
    case 11: {
      const _Guidance = self;
      const _strength = _Guidance._2;
      return -_strength;
    }
    case 9: {
      const _HitBy = self;
      const _damage = _HitBy._2;
      return Math.fround(Math.fround(_damage) * Math.fround(0.1));
    }
    case 0: {
      const _CollidedWithBoat = self;
      const _damage$2 = _CollidedWithBoat._1;
      return Math.fround(Math.fround(_damage$2) * Math.fround(0.1));
    }
    case 10: {
      const _Attraction = self;
      const _delta = _Attraction._0;
      const _altitude = _Attraction._2;
      const alt_term = Math.fround(Math.fround(Math.fround(_altitude) * Math.fround(2)) * Math.fround(Math.fround(8) / Math.fround(50)));
      return Math.fround(Math.fround(Math.fround(_delta.x * _delta.x) + Math.fround(_delta.y * _delta.y)) + Math.fround(alt_term * alt_term));
    }
    default: {
      return Math.fround(0);
    }
  }
}
function _M0FP35azhzx4mk483sim15sort__mutations(a, b) {
  const _p$138 = b.index;
  const _tmp$2440 = ((Math.imul(Math.imul(_p$138.sector.x, 32) | 0, 65536) | 0) + (Math.imul(_p$138.sector.y, 65536) | 0) | 0) + _p$138.index | 0;
  const _p$139 = a.index;
  const c = _tmp$2440 - (((Math.imul(Math.imul(_p$139.sector.x, 32) | 0, 65536) | 0) + (Math.imul(_p$139.sector.y, 65536) | 0) | 0) + _p$139.index | 0) | 0;
  if (c !== 0) {
    return c;
  } else {
    const ap = _M0MP35azhzx4mk483sim8Mutation18absolute__priority(b.mutation) - _M0MP35azhzx4mk483sim8Mutation18absolute__priority(a.mutation) | 0;
    if (ap !== 0) {
      return ap;
    } else {
      const fa = _M0MP35azhzx4mk483sim8Mutation18relative__priority(a.mutation);
      const fb = _M0MP35azhzx4mk483sim8Mutation18relative__priority(b.mutation);
      return fb < fa ? -1 : fb > fa ? 1 : 0;
    }
  }
}
function _M0MP35azhzx4mk483sim8SectorId19from__sector__index(index) {
  return new _M0TP35azhzx4mk483sim8SectorId(index / 32 | 0, index % 32 | 0);
}
function _M0MP35azhzx4mk483sim8Entities9iter__all(self) {
  const out = new _M0TPB5ArrayGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim6EntityEE([], 0);
  let _tmp$2440 = 0;
  while (true) {
    const sector_index = _tmp$2440;
    if (sector_index < 1024) {
      const sector_id = _M0MP35azhzx4mk483sim8SectorId19from__sector__index(sector_index);
      const _tmp$2441 = self.sectors;
      const sector = sector_index >>> 0 < _tmp$2441.length ? _tmp$2441[sector_index] : $oob();
      let _tmp$2442 = 0;
      while (true) {
        const i = _tmp$2442;
        if (i < sector.entities.len) {
          const _tmp$2443 = new _M0TP35azhzx4mk483sim11EntityIndex(sector_id, i);
          const _bind$108 = sector.entities;
          if (i < 0 || i >= _bind$108.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(out, { _0: _tmp$2443, _1: _bind$108.buf[i] });
          _tmp$2442 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2440 = sector_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0MP35azhzx4mk483sim6Entity26special__altitude__overlap(self) {
  const data = _M0MP35azhzx4mk483sim6Entity4data(self);
  const _bind$108 = data.sub_kind;
  if (_bind$108 === 31) {
    const _p$138 = data.sensors;
    return !(_p$138.visual.range !== Math.fround(0) || (_p$138.radar.range !== Math.fround(0) || _p$138.sonar.range !== Math.fround(0)));
  } else {
    return false;
  }
}
function _M0MP35azhzx4mk483sim6Entity21altitude__overlapping(self, other) {
  if (_M0MP35azhzx4mk486common8Altitude12is__airborne(self.altitude) && _M0MP35azhzx4mk486common8Altitude13is__submerged(other.altitude) || _M0MP35azhzx4mk486common8Altitude13is__submerged(self.altitude) && _M0MP35azhzx4mk486common8Altitude12is__airborne(other.altitude)) {
    return false;
  }
  const margin = _M0MP35azhzx4mk483sim6Entity26special__altitude__overlap(self) || _M0MP35azhzx4mk483sim6Entity26special__altitude__overlap(other) ? _M0FP35azhzx4mk486common34altitude__special__overlap__margin : _M0FP35azhzx4mk486common25altitude__overlap__margin;
  return _M0IP016_24default__implPB7Compare2leGRP35azhzx4mk486common8AltitudeE(_M0MP35azhzx4mk486common8Altitude10difference(self.altitude, other.altitude), margin);
}
function _M0MP35azhzx4mk483sim6Entity28closest__point__on__keel__to(self, position, tolerance) {
  return _M0MP35azhzx4mk486common9Transform28closest__point__on__keel__to(self.transform, Math.fround(_M0MP35azhzx4mk483sim6Entity4data(self).length * tolerance), position);
}
function _M0MP35azhzx4mk483sim6Entity17has__same__player(self, other) {
  const _bind$108 = self.player;
  const _bind$109 = other.player;
  if (_bind$108 === undefined) {
    return false;
  } else {
    const _Some = _bind$108;
    const _a = _Some;
    if (_bind$109 === undefined) {
      return false;
    } else {
      const _Some$2 = _bind$109;
      const _b = _Some$2;
      const _p$138 = _a.player.player_id;
      const _p$139 = _b.player.player_id;
      return _p$138.id === _p$139.id;
    }
  }
}
function _M0MP35azhzx4mk483sim6Entity4hash(self) {
  const _p$138 = self.id.id;
  return Math.fround(Math.fround(_p$138 & 63) * Math.fround(Math.fround(1) / Math.fround(64)));
}
function _M0FP35azhzx4mk483sim12clone__arrayGRP35azhzx4mk486common5AngleE(arr) {
  const out = new _M0TPB5ArrayGRP35azhzx4mk486common5AngleE([], 0);
  const _bind$108 = arr.len;
  const _bind$109 = arr.buf;
  let _tmp$2440 = 0;
  while (true) {
    const _ = _tmp$2440;
    if (_ < _bind$108) {
      const v = _bind$109[_];
      _M0MPC15array5Array4pushGRP35azhzx4mk486common5AngleE(out, v);
      _tmp$2440 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0MP35azhzx4mk483sim6Entity12landing__pad(self, boat) {
  const data = _M0MP35azhzx4mk483sim6Entity4data(self);
  const boat_data = _M0MP35azhzx4mk483sim6Entity4data(boat);
  const boat_extension = _M0MP35azhzx4mk483sim6Entity9extension(boat);
  const _bind$108 = boat_data.armaments.length;
  let _tmp$2440 = 0;
  while (true) {
    const i = _tmp$2440;
    if (i < _bind$108) {
      _L: {
        const _tmp$2441 = boat_data.armaments;
        const armament = i >>> 0 < _tmp$2441.length ? _tmp$2441[i] : $oob();
        if (_M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk486common10EntityTypeE(armament.entity_type, self.entity_type) || !data.limited) {
          break _L;
        }
        const _bind$109 = boat_extension.reloads;
        if (i < 0 || i >= _bind$109.len) {
          $panic();
        }
        if (_M0IP016_24default__implPB7Compare2ltGRP35azhzx4mk486common5TicksE(_bind$109.buf[i], _M0FP35azhzx4mk486common10ticks__max)) {
          break _L;
        }
        const _tmp$2442 = boat.transform;
        const _tmp$2443 = _M0MP35azhzx4mk483sim6Entity4data(boat);
        const _bind$110 = _M0FP35azhzx4mk483sim12clone__arrayGRP35azhzx4mk486common5AngleE(boat_extension.turrets);
        const transform = _M0IP35azhzx4mk486common9TransformPB3Add3add(_tmp$2442, _M0MP35azhzx4mk486common10EntityData19armament__transform(_tmp$2443, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common5AngleE(new _M0TPB9ArrayViewGRP35azhzx4mk486common5AngleE(_bind$110.buf, 0, _bind$110.len)), i));
        if (_M0MP35azhzx4mk486common4Vec217distance__squared(self.transform.position, transform.position) < Math.fround(data.radius * data.radius)) {
          _L$2: {
            _L$3: {
              const _bind$111 = data.sub_kind;
              if (_bind$111 === 9) {
                break _L$3;
              } else {
                if (_M0IP016_24default__implPB7Compare2ltGRP35azhzx4mk486common5AngleE(_M0MP35azhzx4mk486common5Angle3abs(_M0IP35azhzx4mk486common5AnglePB3Sub3sub(self.transform.direction, transform.direction)), _M0FP35azhzx4mk486common12angle__pi__2)) {
                  break _L$3;
                }
              }
              break _L$2;
            }
            return i;
          }
        }
        break _L;
      }
      _tmp$2440 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0MP35azhzx4mk483sim15EntityExtension10is__active(self) {
  return self.active || _M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common5TicksE(self.deactivate_delay, _M0FP35azhzx4mk486common11ticks__zero);
}
function _M0MP35azhzx4mk483sim8Entities5index(self, i) {
  const _bind$108 = _M0MP35azhzx4mk483sim8Entities11get__sector(self, i.sector).entities;
  const _bind$109 = i.index;
  if (_bind$109 < 0 || _bind$109 >= _bind$108.len) {
    $panic();
  }
  return _bind$108.buf[_bind$109];
}
function _M0MP35azhzx4mk483sim6Entity16altitude__bounds(self, terrain) {
  const data = _M0MP35azhzx4mk483sim6Entity4data(self);
  const _bind$108 = data.kind;
  let max_altitude;
  if (_bind$108 === 1) {
    max_altitude = _M0FP35azhzx4mk486common14altitude__zero;
  } else {
    const _bind$109 = data.kind;
    if (_bind$109 === 0) {
      max_altitude = _M0FP35azhzx4mk486common13altitude__max;
    } else {
      const _bind$110 = data.kind;
      if (_bind$110 === 6) {
        _L: {
          _L$2: {
            const _bind$111 = data.sub_kind;
            switch (_bind$111) {
              case 16: {
                break _L$2;
              }
              case 24: {
                break _L$2;
              }
              case 22: {
                break _L$2;
              }
              case 23: {
                break _L$2;
              }
              case 26: {
                break _L$2;
              }
              default: {
                max_altitude = _M0FP35azhzx4mk486common14altitude__zero;
              }
            }
            break _L;
          }
          max_altitude = _M0FP35azhzx4mk486common13altitude__max;
        }
      } else {
        const _bind$111 = data.kind;
        if (_bind$111 === 3) {
          const _bind$112 = data.sub_kind;
          if (_bind$112 === 27) {
            max_altitude = _M0FP35azhzx4mk486common13altitude__min;
          } else {
            max_altitude = _M0FP35azhzx4mk486common14altitude__zero;
          }
        } else {
          max_altitude = _M0FP35azhzx4mk486common14altitude__zero;
        }
      }
    }
  }
  const _bind$109 = _M0MP35azhzx4mk486common7Terrain6sample(terrain, self.transform.position);
  let terrain_sample;
  if (_bind$109 === undefined) {
    terrain_sample = _M0FP35azhzx4mk486common13altitude__min;
  } else {
    const _Some = _bind$109;
    const _alt = _Some;
    terrain_sample = _M0IP016_24default__implPB7Compare2ltGRP35azhzx4mk486common8AltitudeE(_alt, _M0MP35azhzx4mk486common8Altitude10from__repr(2)) && self.transform.position.y > Math.fround(1250) ? _M0FP35azhzx4mk486common13altitude__min : _alt;
  }
  const _bind$110 = data.sub_kind;
  let _tmp$2440;
  if (_bind$110 === 29) {
    _tmp$2440 = _M0MP35azhzx4mk486common8Altitude10mul__float(data.depth, Math.fround(-1));
  } else {
    _tmp$2440 = _M0FP35azhzx4mk486common13altitude__min;
  }
  const base_altitude = _M0MP35azhzx4mk486common8Altitude3max(terrain_sample, _tmp$2440);
  const min_altitude = _M0MP35azhzx4mk486common8Altitude3min(_M0IP35azhzx4mk486common8AltitudePB3Add3add(base_altitude, _M0MP35azhzx4mk486common8Altitude3max(data.draft, _M0FP35azhzx4mk486common14altitude__unit)), max_altitude);
  return { _0: min_altitude, _1: max_altitude };
}
function _M0MP35azhzx4mk483sim6Entity23apply__altitude__target(self, terrain, target, speed, delta) {
  const data = _M0MP35azhzx4mk483sim6Entity4data(self);
  const unguided_weapon_altitude = _M0MP35azhzx4mk483sim6Entity26special__altitude__overlap(self) ? _M0FP35azhzx4mk486common34altitude__special__overlap__margin : _M0FP35azhzx4mk486common25altitude__overlap__margin;
  const _bind$108 = _M0MP35azhzx4mk483sim6Entity16altitude__bounds(self, terrain);
  const _min_altitude = _bind$108._0;
  const _max_altitude = _bind$108._1;
  const _bind$109 = data.kind;
  let _tmp$2440;
  if (_bind$109 === 1) {
    const _bind$110 = data.sub_kind;
    if (_bind$110 === 29) {
      if (target === undefined) {
        _tmp$2440 = _M0FP35azhzx4mk486common14altitude__zero;
      } else {
        const _Some = target;
        _tmp$2440 = _Some;
      }
    } else {
      _tmp$2440 = _M0FP35azhzx4mk486common14altitude__zero;
    }
  } else {
    const _bind$110 = data.kind;
    if (_bind$110 === 6) {
      const _bind$111 = data.sub_kind;
      if (_bind$111 === 31) {
        if (target === undefined) {
          _tmp$2440 = _M0MP35azhzx4mk486common8Altitude10mul__float(unguided_weapon_altitude, Math.fround(-1));
        } else {
          const _Some = target;
          _tmp$2440 = _Some;
        }
      } else {
        const _bind$112 = data.sub_kind;
        if (_bind$112 === 5) {
          _tmp$2440 = _M0FP35azhzx4mk486common13altitude__min;
        } else {
          const _bind$113 = data.sub_kind;
          if (_bind$113 === 14) {
            _tmp$2440 = _M0MP35azhzx4mk486common8Altitude10mul__float(unguided_weapon_altitude, Math.fround(-1));
          } else {
            _L: {
              _L$2: {
                const _bind$114 = data.sub_kind;
                switch (_bind$114) {
                  case 26: {
                    break _L$2;
                  }
                  case 22: {
                    break _L$2;
                  }
                  case 23: {
                    break _L$2;
                  }
                  case 16: {
                    break _L$2;
                  }
                  default: {
                    const _bind$115 = data.sub_kind;
                    if (_bind$115 === 24) {
                      if (target === undefined) {
                        _tmp$2440 = unguided_weapon_altitude;
                      } else {
                        const _Some = target;
                        _tmp$2440 = _Some;
                      }
                    } else {
                      _tmp$2440 = _M0FP35azhzx4mk486common14altitude__zero;
                    }
                  }
                }
                break _L;
              }
              _tmp$2440 = unguided_weapon_altitude;
            }
          }
        }
      }
    } else {
      const _bind$111 = data.kind;
      if (_bind$111 === 3) {
        const _bind$112 = data.sub_kind;
        if (_bind$112 === 27) {
          _tmp$2440 = _M0MP35azhzx4mk486common8Altitude10mul__float(unguided_weapon_altitude, Math.fround(-1));
        } else {
          _tmp$2440 = _M0FP35azhzx4mk486common14altitude__zero;
        }
      } else {
        const _bind$112 = data.kind;
        if (_bind$112 === 0) {
          _tmp$2440 = _M0MP35azhzx4mk486common8Altitude10mul__float(unguided_weapon_altitude, Math.fround(1.5));
        } else {
          const _bind$113 = data.kind;
          if (_bind$113 === 2) {
            _tmp$2440 = _M0FP35azhzx4mk486common14altitude__zero;
          } else {
            _tmp$2440 = _M0FP35azhzx4mk486common14altitude__zero;
          }
        }
      }
    }
  }
  const target_altitude = _M0MP35azhzx4mk486common8Altitude5clamp(_tmp$2440, _min_altitude, _max_altitude);
  const altitude_change = _M0MP35azhzx4mk486common8Altitude16clamp__magnitude(_M0IP35azhzx4mk486common8AltitudePB3Sub3sub(target_altitude, self.altitude), _M0MP35azhzx4mk486common8Altitude10mul__float(_M0FP35azhzx4mk486common14altitude__unit, Math.fround(speed * Math.fround(delta))));
  self.altitude = _M0IP35azhzx4mk486common8AltitudePB3Add3add(self.altitude, altitude_change);
  return altitude_change;
}
function _M0MP35azhzx4mk483sim5Arena16decrement__count(self, entity_type) {
  const _array_3 = self.counts;
  const _index_4 = _M0MP35azhzx4mk486common10EntityType9to__index(entity_type);
  if (_index_4 >>> 0 < _array_3.length) {
    _array_3[_index_4] = (_index_4 >>> 0 < _array_3.length ? _array_3[_index_4] : $oob()) - 1 | 0;
  } else {
    $oob();
  }
}
function _M0MP35azhzx4mk483sim5Arena12change__type(self, from, to) {
  _M0MP35azhzx4mk483sim5Arena16decrement__count(self, from);
  _M0MP35azhzx4mk483sim5Arena16increment__count(self, to);
}
function _M0MP35azhzx4mk483sim6Entity19update__turret__aim(self, delta_seconds) {
  const _bind$108 = self.player;
  let aim_target;
  if (_bind$108 === undefined) {
    aim_target = $panic("boat's player was not alive in update_turret_aim()");
  } else {
    const _Some = _bind$108;
    const _tuple = _Some;
    const _bind$109 = _tuple.player.status;
    if (_bind$109.$tag === 0) {
      const _Alive = _bind$109;
      const _x = _Alive._1;
      if (_x === undefined) {
        aim_target = undefined;
      } else {
        const _Some$2 = _x;
        const _aim = _Some$2;
        aim_target = _aim;
      }
    } else {
      aim_target = $panic("boat's player was not alive in update_turret_aim()");
    }
  }
  const turrets = _M0MP35azhzx4mk483sim6Entity9extension(self).turrets;
  const angles = $make_array_len_and_init(turrets.len, _M0FP35azhzx4mk486common11angle__zero);
  let _tmp$2440 = 0;
  while (true) {
    const i = _tmp$2440;
    if (i < turrets.len) {
      if (i < 0 || i >= turrets.len) {
        $panic();
      }
      if (i >>> 0 < angles.length) {
        angles[i] = turrets.buf[i];
      } else {
        $oob();
      }
      _tmp$2440 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MP35azhzx4mk486common10EntityData19update__turret__aim(_M0MP35azhzx4mk483sim6Entity4data(self), self.transform, angles, aim_target, delta_seconds);
  let _tmp$2441 = 0;
  while (true) {
    const i = _tmp$2441;
    if (i < turrets.len) {
      const _bind$109 = i >>> 0 < angles.length ? angles[i] : $oob();
      if (i < 0 || i >= turrets.len) {
        $panic();
      }
      turrets.buf[i] = _bind$109;
      _tmp$2441 = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP35azhzx4mk483sim6Entity20change__entity__type(self, entity_type, arena, boat_below_full_potential) {
  const old_data = _M0MP35azhzx4mk483sim6Entity4data(self);
  _M0MP35azhzx4mk483sim5Arena12change__type(arena, self.entity_type, entity_type);
  self.entity_type = entity_type;
  const _bind$108 = _M0MP35azhzx4mk486common10EntityType4data(entity_type).kind;
  let _tmp$2440;
  if (_bind$108 === 1) {
    _tmp$2440 = true;
  } else {
    _tmp$2440 = false;
  }
  if (!_tmp$2440) {
    return undefined;
  }
  const new_data = _M0MP35azhzx4mk483sim6Entity4data(self);
  const _p$138 = self.ticks;
  const _tmp$2441 = Math.fround(Math.fround(_p$138) * Math.fround(0.1));
  const _p$139 = _M0MP35azhzx4mk486common10EntityData11max__health(old_data);
  const damage_fraction = Math.fround(_tmp$2441 / Math.fround(Math.fround(_p$139) * Math.fround(0.1)));
  const new_damage_fraction = boat_below_full_potential ? damage_fraction : Math.fround(damage_fraction * Math.fround(0.75));
  const max_health = _M0MP35azhzx4mk486common10EntityData11max__health(new_data);
  self.ticks = _M0MP35azhzx4mk486common5Ticks3min(_M0MP35azhzx4mk486common5Ticks10mul__float(max_health, new_damage_fraction), _M0IP35azhzx4mk486common5TicksPB3Sub3sub(max_health, _M0FP35azhzx4mk486common10ticks__one));
  const extension = _M0MP35azhzx4mk483sim6Entity9extension(self);
  let total_reload = 0;
  const _bind$109 = extension.reloads.len;
  let _tmp$2442 = 0;
  while (true) {
    const i = _tmp$2442;
    if (i < _bind$109) {
      const _tmp$2443 = old_data.armaments;
      if (!_M0MP35azhzx4mk486common10EntityType4data((i >>> 0 < _tmp$2443.length ? _tmp$2443[i] : $oob()).entity_type).limited) {
        const _tmp$2444 = total_reload;
        const _bind$110 = extension.reloads;
        if (i < 0 || i >= _bind$110.len) {
          $panic();
        }
        total_reload = _tmp$2444 + _bind$110.buf[i] | 0;
      }
      _tmp$2442 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  total_reload = Math.imul(total_reload, 2) | 0;
  _M0MP35azhzx4mk483sim15EntityExtension20change__entity__type(extension, entity_type);
  let _bind_buf$279 = [0, 1];
  let _bind_len$279 = 2;
  const _bind$110 = _bind_len$279;
  const _bind$111 = _bind_buf$279;
  let _tmp$2443 = 0;
  while (true) {
    const _ = _tmp$2443;
    if (_ < _bind$110) {
      const parity = _bind$111[_];
      let _tmp$2444 = 0;
      while (true) {
        const i = _tmp$2444;
        if (i < extension.reloads.len) {
          _L: {
            if ((i % 2 | 0) !== parity) {
              break _L;
            }
            const _tmp$2445 = new_data.armaments;
            const armament = i >>> 0 < _tmp$2445.length ? _tmp$2445[i] : $oob();
            if (!_M0MP35azhzx4mk486common10EntityType4data(armament.entity_type).limited) {
              const _p$140 = armament.reload_override;
              let _p$141;
              if (_p$140 === undefined) {
                _p$141 = _M0MP35azhzx4mk486common10EntityType4data(armament.entity_type).reload;
              } else {
                const _p$142 = _p$140;
                _p$141 = _p$142;
              }
              const _p$142 = total_reload;
              const to_consume = _p$141 < _p$142 ? _p$141 : _p$142;
              const _bind$112 = extension.reloads;
              const _bind$113 = _M0MP35azhzx4mk486common5Ticks10from__repr(to_consume);
              if (i < 0 || i >= _bind$112.len) {
                $panic();
              }
              _bind$112.buf[i] = _bind$113;
              total_reload = total_reload - to_consume | 0;
              if (total_reload === 0) {
                return undefined;
              }
            }
            break _L;
          }
          _tmp$2444 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2443 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MP35azhzx4mk483sim6Entity19update__turret__aim(self, Math.fround(10));
}
function _M0MP35azhzx4mk483sim6Entity6damage(self, amount) {
  const data = _M0MP35azhzx4mk483sim6Entity4data(self);
  const _bind$108 = data.kind;
  let _tmp$2440;
  if (_bind$108 === 1) {
    _tmp$2440 = true;
  } else {
    _tmp$2440 = false;
  }
  if (!_tmp$2440) {
    $panic("damage only applies to boats");
  }
  self.ticks = _M0MP35azhzx4mk486common5Ticks3min(_M0MP35azhzx4mk486common5Ticks15saturating__add(self.ticks, amount), _M0MP35azhzx4mk486common10EntityData11max__health(data));
  const _p$138 = self.ticks;
  const _p$139 = _M0MP35azhzx4mk486common10EntityData11max__health(data);
  return _p$138 === _p$139;
}
function _M0MP35azhzx4mk483sim6Entity8kill__in(self, delta, kill_time) {
  return _M0MP35azhzx4mk483sim6Entity6damage(self, _M0MP35azhzx4mk486common5Ticks10mul__float(delta, _M0MPC15float5Float3max(Math.fround(Math.fround(_M0MP35azhzx4mk486common10EntityData11max__health(_M0MP35azhzx4mk483sim6Entity4data(self))) / Math.fround(kill_time)), Math.fround(1))));
}
function _M0FP35azhzx4mk483sim13reload__range(reloads, start, end, amount_in) {
  let amount = amount_in;
  while (true) {
    if (_M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common5TicksE(amount, _M0FP35azhzx4mk486common11ticks__zero)) {
      let best = -1;
      let best_value = _M0FP35azhzx4mk486common10ticks__max;
      let _tmp$2440 = start;
      while (true) {
        const i = _tmp$2440;
        if (i < end) {
          if (i < 0 || i >= reloads.len) {
            $panic();
          }
          const r = reloads.buf[i];
          if (_M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk486common5TicksE(r, _M0FP35azhzx4mk486common11ticks__zero) && (_M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk486common5TicksE(r, _M0FP35azhzx4mk486common10ticks__max) && _M0IP016_24default__implPB7Compare2ltGRP35azhzx4mk486common5TicksE(r, best_value))) {
            best_value = r;
            best = i;
          }
          _tmp$2440 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (best >= 0) {
        const consumed = _M0MP35azhzx4mk486common5Ticks3min(best_value, amount);
        const _bind$108 = best;
        const _bind$109 = _M0IP35azhzx4mk486common5TicksPB3Sub3sub(best_value, consumed);
        if (_bind$108 < 0 || _bind$108 >= reloads.len) {
          $panic();
        }
        reloads.buf[_bind$108] = _bind$109;
        amount = _M0IP35azhzx4mk486common5TicksPB3Sub3sub(amount, consumed);
      } else {
        return;
      }
      continue;
    } else {
      return;
    }
  }
}
function _M0MP35azhzx4mk483sim6Entity6reload(self, amount) {
  const armaments = _M0MP35azhzx4mk483sim6Entity4data(self).armaments;
  const reloads = _M0MP35azhzx4mk483sim6Entity9extension(self).reloads;
  if (reloads.len === 0) {
    return undefined;
  }
  let current = 0 >>> 0 < armaments.length ? armaments[0] : $oob();
  let start = 0;
  const _bind$108 = armaments.length;
  let _tmp$2440 = 0;
  while (true) {
    const end = _tmp$2440;
    if (end < _bind$108) {
      _L: {
        const next = end >>> 0 < armaments.length ? armaments[end] : $oob();
        if (_M0MP35azhzx4mk486common8Armament15is__similar__to(next, current)) {
          break _L;
        }
        _M0FP35azhzx4mk483sim13reload__range(reloads, start, end, amount);
        current = next;
        start = end;
        break _L;
      }
      _tmp$2440 = end + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0FP35azhzx4mk483sim13reload__range(reloads, start, reloads.len, amount);
}
function _M0MP35azhzx4mk483sim6Entity6repair(self, amount) {
  self.ticks = _M0MP35azhzx4mk486common5Ticks15saturating__sub(self.ticks, amount);
}
function _M0MP35azhzx4mk483sim8Mutation11tally__kill(self, world, killer_id) {
  _M0MPB3Map3setGRP35azhzx4mk483sim8PlayerIdiE(world.kills, killer_id, _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGRP35azhzx4mk483sim8PlayerIdiE(world.kills, killer_id), 0) + 1 | 0);
}
function _M0MP35azhzx4mk483sim5Arena12drop__entity(self, entity_type, id) {
  _M0MP35azhzx4mk483sim5Arena16decrement__count(self, entity_type);
  const _tmp$2440 = self.delay_recycle;
  const _tmp$2441 = self.delay_index;
  const front = _tmp$2441 >>> 0 < _tmp$2440.length ? _tmp$2440[_tmp$2441] : $oob();
  _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(front, id);
}
function _M0FP35azhzx4mk483sim19array__swap__removeGRP35azhzx4mk483sim6EntityE(arr, i) {
  const last = arr.len - 1 | 0;
  if (i < 0 || i >= arr.len) {
    $panic();
  }
  const tmp = arr.buf[i];
  if (last < 0 || last >= arr.len) {
    $panic();
  }
  const _bind$108 = arr.buf[last];
  if (i < 0 || i >= arr.len) {
    $panic();
  }
  arr.buf[i] = _bind$108;
  _M0MPC15array5Array3popGRP35azhzx4mk483sim6EntityE(arr);
  return tmp;
}
function _M0MP35azhzx4mk483sim6Entity13delete__index(self, reason, now_tick) {
  const position = self.transform.position;
  const visual_range = _M0MP35azhzx4mk483sim6Entity4data(self).sensors.visual.range;
  const _bind$108 = self.player;
  if (_bind$108 === undefined) {
    $panic();
    return;
  } else {
    const _Some = _bind$108;
    const _tuple = _Some;
    const player = _tuple.player;
    player.status = player.flags.left_game ? _M0DTP35azhzx4mk483sim6Status8Spawning__ : new _M0DTP35azhzx4mk483sim6Status4Dead(reason, position, now_tick, visual_range);
    return;
  }
}
function _M0MP35azhzx4mk483sim6Entity10set__index(self, i) {
  const _bind$108 = self.player;
  if (_bind$108 === undefined) {
    $panic();
    return;
  } else {
    const _Some = _bind$108;
    const _tuple = _Some;
    const _bind$109 = _tuple.player.status;
    if (_bind$109.$tag === 0) {
      const _Alive = _bind$109;
      const _aim = _Alive._1;
      _tuple.player.status = new _M0DTP35azhzx4mk483sim6Status5Alive(i, _aim);
      return;
    } else {
      $panic();
      return;
    }
  }
}
function _M0MP35azhzx4mk483sim8Entities16remove__internal(self, index, death_reason, entity_now_tick) {
  const sector_id = index.sector;
  const i = index.index;
  const sector = _M0MP35azhzx4mk483sim8Entities11get__sector(self, sector_id);
  const last = sector.entities.len - 1 | 0;
  let _tmp$2440;
  if (i !== last) {
    const _bind$108 = sector.entities;
    if (last < 0 || last >= _bind$108.len) {
      $panic();
    }
    _tmp$2440 = _M0MP35azhzx4mk483sim6Entity8is__boat(_bind$108.buf[last]);
  } else {
    _tmp$2440 = false;
  }
  if (_tmp$2440) {
    const _bind$108 = sector.entities;
    if (last < 0 || last >= _bind$108.len) {
      $panic();
    }
    _M0MP35azhzx4mk483sim6Entity10set__index(_bind$108.buf[last], index);
  }
  const entity = _M0FP35azhzx4mk483sim19array__swap__removeGRP35azhzx4mk483sim6EntityE(sector.entities, i);
  if (_M0MP35azhzx4mk483sim6Entity8is__boat(entity)) {
    _M0MP35azhzx4mk483sim6Entity13delete__index(entity, death_reason, entity_now_tick);
  }
  return entity;
}
function _M0MP35azhzx4mk483sim3Rng15gen__range__i32(self, low, high) {
  return low + _M0MPC13int3Int5clamp(_M0MPC15float5Float7to__int(Math.fround(_M0MP35azhzx4mk483sim3Rng9next__f32(self) * Math.fround((high - low | 0) + 1 | 0))), 0, high - low | 0) | 0;
}
function _M0FP35azhzx4mk483sim12entity__loot(entity_type, score, killer_score, rng) {
  const data = _M0MP35azhzx4mk486common10EntityType4data(entity_type);
  const _bind$108 = data.kind;
  let _tmp$2440;
  if (_bind$108 === 1) {
    _tmp$2440 = true;
  } else {
    _tmp$2440 = false;
  }
  if (!_tmp$2440) {
    $panic("loot only applies to boats");
  }
  const coin_amount = killer_score === undefined ? _M0FP35azhzx4mk486common21natural__death__coins(score) : 0;
  let loot_amount = _M0MPC15float5Float7to__int(Math.fround(Math.fround(data.length * Math.fround(0.25)) * Math.fround(Math.fround(_M0MP35azhzx4mk483sim3Rng9next__f32(rng) * Math.fround(0.1)) + Math.fround(0.9))));
  if (killer_score === undefined) {
  } else {
    const _Some = killer_score;
    const _ks = _Some;
    const _p$138 = _M0FP35azhzx4mk486common16level__to__score(10);
    if (((_ks < _p$138 ? _ks : _p$138) / 8 | 0) > score) {
      loot_amount = loot_amount / 2 | 0;
    }
  }
  const loot_table = new _M0TPB5ArrayGRP35azhzx4mk486common10EntityTypeE([], 0);
  const _bind$109 = data.sub_kind;
  if (_bind$109 === 19) {
    _M0MPC15array5Array4pushGRP35azhzx4mk486common10EntityTypeE(loot_table, 55);
    _M0MPC15array5Array4pushGRP35azhzx4mk486common10EntityTypeE(loot_table, 54);
  } else {
    const _bind$110 = data.sub_kind;
    if (_bind$110 === 30) {
      _M0MPC15array5Array4pushGRP35azhzx4mk486common10EntityTypeE(loot_table, 56);
      _M0MPC15array5Array4pushGRP35azhzx4mk486common10EntityTypeE(loot_table, 53);
    } else {
      if (entity_type === 35) {
        _M0MPC15array5Array4pushGRP35azhzx4mk486common10EntityTypeE(loot_table, 55);
      } else {
        _M0MPC15array5Array4pushGRP35azhzx4mk486common10EntityTypeE(loot_table, 56);
      }
    }
  }
  const out = new _M0TPB5ArrayGRP35azhzx4mk486common10EntityTypeE([], 0);
  let _tmp$2441 = 0;
  while (true) {
    const __i = _tmp$2441;
    if (__i < loot_amount) {
      const idx = _M0MP35azhzx4mk483sim3Rng15gen__range__i32(rng, 0, loot_table.len - 1 | 0);
      if (idx < 0 || idx >= loot_table.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGRP35azhzx4mk486common10EntityTypeE(out, loot_table.buf[idx]);
      _tmp$2441 = __i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2442 = 0;
  while (true) {
    const __i = _tmp$2442;
    if (__i < coin_amount) {
      _M0MPC15array5Array4pushGRP35azhzx4mk486common10EntityTypeE(out, 54);
      _tmp$2442 = __i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0MP35azhzx4mk483sim10RankNumber3get(self) {
  switch (self) {
    case 0: {
      return 1;
    }
    case 1: {
      return 2;
    }
    case 2: {
      return 3;
    }
    case 3: {
      return 4;
    }
    case 4: {
      return 5;
    }
    default: {
      return 6;
    }
  }
}
function _M0FP35azhzx4mk483sim13rank__to__int(rank) {
  if (rank === undefined) {
    return undefined;
  } else {
    const _Some = rank;
    const _r = _Some;
    return _M0MP35azhzx4mk483sim10RankNumber3get(_r);
  }
}
function _M0FP35azhzx4mk483sim10boat__died(world, index, killer_score, _reason) {
  const rng = world.rng;
  const entity = _M0MP35azhzx4mk483sim8Entities5index(world.entities, index);
  const _p$138 = entity.player;
  let _tmp$2440;
  if (_p$138 === undefined) {
    _tmp$2440 = $panic();
  } else {
    const _p$139 = _p$138;
    _tmp$2440 = _p$139;
  }
  const player = _tmp$2440.player;
  const score = player.score;
  const data = _M0MP35azhzx4mk483sim6Entity4data(entity);
  const center = entity.transform.position;
  const normal = _M0MP35azhzx4mk486common5Angle7to__vec(entity.transform.direction);
  const tangent = _M0MP35azhzx4mk486common4Vec23new(-normal.y, normal.x);
  const altitude = entity.altitude;
  let loot_value = 0;
  const _bind$108 = _M0FP35azhzx4mk483sim12entity__loot(entity.entity_type, score, killer_score, rng);
  const _bind$109 = _bind$108.len;
  const _bind$110 = _bind$108.buf;
  let _tmp$2441 = 0;
  while (true) {
    const _ = _tmp$2441;
    if (_ < _bind$109) {
      const loot_type = _bind$110[_];
      const loot_entity = _M0MP35azhzx4mk483sim6Entity3new(loot_type, undefined);
      loot_entity.transform.position = _M0IP35azhzx4mk486common4Vec2PB3Add3add(_M0IP35azhzx4mk486common4Vec2PB3Add3add(center, _M0MP35azhzx4mk486common4Vec210mul__float(normal, Math.fround(Math.fround(_M0MP35azhzx4mk483sim3Rng9next__f32(rng) - Math.fround(0.5)) * data.length))), _M0MP35azhzx4mk486common4Vec210mul__float(tangent, Math.fround(Math.fround(_M0MP35azhzx4mk483sim3Rng9next__f32(rng) - Math.fround(0.5)) * data.width)));
      loot_entity.altitude = altitude;
      const lifespan = _M0MP35azhzx4mk486common10EntityType4data(loot_type).lifespan;
      if (_M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk486common5TicksE(lifespan, _M0FP35azhzx4mk486common11ticks__zero)) {
        loot_entity.ticks = _M0MP35azhzx4mk486common5Ticks15saturating__add(loot_entity.ticks, _M0MP35azhzx4mk486common5Ticks10mul__float(lifespan, Math.fround(_M0MP35azhzx4mk483sim3Rng9next__f32(rng) * Math.fround(0.25))));
      }
      if (_M0MP35azhzx4mk483sim5World23spawn__here__or__nearby(world, loot_entity, Math.fround(data.radius * Math.fround(0.15)), undefined)) {
        const _tmp$2442 = loot_value;
        let _tmp$2443;
        if (loot_type === 54) {
          _tmp$2443 = 10;
        } else {
          _tmp$2443 = 2;
        }
        loot_value = _tmp$2442 + _tmp$2443 | 0;
      }
      _tmp$2441 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$139 = _M0MP35azhzx4mk483sim8Entities5index(world.entities, index).player;
  let _tmp$2442;
  if (_p$139 === undefined) {
    _tmp$2442 = $panic();
  } else {
    const _p$140 = _p$139;
    _tmp$2442 = _p$140;
  }
  const player$2 = _tmp$2442.player;
  const respawn = _M0FP35azhzx4mk486common14respawn__score(player$2.score, killer_score, loot_value, _M0FP35azhzx4mk483sim13rank__to__int(player$2.rank));
  let _tmp$2443;
  if (_M0MP35azhzx4mk483sim10TempPlayer7is__bot(player$2)) {
    const _p$140 = _M0FP35azhzx4mk486common16level__to__score(_M0MP35azhzx4mk483sim3Rng15gen__range__i32(rng, 1, 2));
    _tmp$2443 = respawn < _p$140 ? respawn : _p$140;
  } else {
    _tmp$2443 = respawn;
  }
  player$2.score = _tmp$2443;
}
function _M0FP35azhzx4mk483sim22maybe__damage__terrain(world, entity_index) {
  const entity = _M0MP35azhzx4mk483sim8Entities5index(world.entities, entity_index);
  const data = _M0MP35azhzx4mk483sim6Entity4data(entity);
  const _bind$108 = data.kind;
  if (_bind$108 === 6) {
    _L: {
      const _bind$109 = data.sub_kind;
      switch (_bind$109) {
        case 5: {
          break _L;
        }
        case 16: {
          break _L;
        }
        case 22: {
          break _L;
        }
        case 26: {
          break _L;
        }
        case 31: {
          break _L;
        }
        default: {
          return;
        }
      }
    }
    const damage = data.damage;
    const probability = _M0MPC15float5Float5clamp(Math.fround(damage * Math.fround(Math.fround(1) / _M0FP35azhzx4mk483sim22maybe__damage__terrainN11min__amountS4658)), Math.fround(0), Math.fround(1));
    const amount = _M0MPC15float5Float3max(data.damage, _M0FP35azhzx4mk483sim22maybe__damage__terrainN11min__amountS4658);
    if (_M0MP35azhzx4mk483sim3Rng9gen__bool(world.rng, probability)) {
      const _tmp$2440 = entity.transform.position;
      const _tmp$2441 = _M0MP35azhzx4mk486common5Angle7to__vec(entity.transform.direction);
      const _p$138 = entity.transform.velocity;
      const pos = _M0IP35azhzx4mk486common4Vec2PB3Add3add(_tmp$2440, _M0MP35azhzx4mk486common4Vec210mul__float(_tmp$2441, Math.fround(Math.fround(Math.fround(_p$138) * Math.fround(0.03125)) * Math.fround(Math.fround(0.1) * Math.fround(0.5)))));
      _M0MP35azhzx4mk486common7Terrain6modify(world.terrain, _M0MP35azhzx4mk486common15TerrainMutation11conditional(pos, Math.fround(Math.fround(-20) * amount), _M0MP35azhzx4mk486common8Altitude10from__repr(-10), _M0FP35azhzx4mk486common13altitude__max));
      return;
    } else {
      return;
    }
  } else {
    return;
  }
}
function _M0FP35azhzx4mk483sim25reload__limited__armamentN11try__reloadS4670(_env, i) {
  const landing_pad = _env._2;
  const consumption = _env._1;
  const armaments = _env._0;
  const a = i >>> 0 < armaments.length ? armaments[i] : $oob();
  if (i < 0 || i >= consumption.len) {
    $panic();
  }
  const c = consumption.buf[i];
  if (c === _M0FP35azhzx4mk486common10ticks__max) {
    let _bind$108;
    if (landing_pad === undefined) {
      const _p$138 = a.reload_override;
      if (_p$138 === undefined) {
        _bind$108 = _M0MP35azhzx4mk486common10EntityType4data(a.entity_type).reload;
      } else {
        const _p$139 = _p$138;
        _bind$108 = _p$139;
      }
    } else {
      _bind$108 = _M0FP35azhzx4mk486common11ticks__zero;
    }
    if (i < 0 || i >= consumption.len) {
      $panic();
    }
    consumption.buf[i] = _bind$108;
    return true;
  } else {
    return false;
  }
}
function _M0FP35azhzx4mk483sim25reload__limited__armament(world, boat_index, entity_type, landing_pad) {
  _M0MP35azhzx4mk486common10EntityType4data(entity_type);
  const boat = _M0MP35azhzx4mk483sim8Entities5index(world.entities, boat_index);
  const armaments = _M0MP35azhzx4mk483sim6Entity4data(boat).armaments;
  const consumption = _M0MP35azhzx4mk483sim6Entity9extension(boat).reloads;
  const _env = { _0: armaments, _1: consumption, _2: landing_pad };
  if (landing_pad === undefined) {
  } else {
    const _Some = landing_pad;
    const _i = _Some;
    if (_i < armaments.length && _M0FP35azhzx4mk483sim25reload__limited__armamentN11try__reloadS4670(_env, _i)) {
      return undefined;
    }
  }
  const _bind$108 = armaments.length;
  let _tmp$2440 = 0;
  while (true) {
    const i = _tmp$2440;
    if (i < _bind$108) {
      if (_M0IP35azhzx4mk486common10EntityTypePB2Eq5equal((i >>> 0 < armaments.length ? armaments[i] : $oob()).entity_type, entity_type)) {
        if (_M0FP35azhzx4mk483sim25reload__limited__armamentN11try__reloadS4670(_env, i)) {
          return undefined;
        }
      }
      _tmp$2440 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
}
function _M0MP35azhzx4mk483sim8Mutation17on__world__remove(world, index, reason) {
  const entity_type = _M0MP35azhzx4mk483sim8Entities5index(world.entities, index).entity_type;
  const data = _M0MP35azhzx4mk486common10EntityType4data(entity_type);
  const _bind$108 = data.kind;
  if (_bind$108 === 1) {
    let killer_score;
    _L: {
      _L$2: {
        let ks;
        _L$3: {
          _L$4: {
            switch (reason.$tag) {
              case 4: {
                const _Boat = reason;
                const _ks = _Boat._1;
                ks = _ks;
                break _L$4;
              }
              case 6: {
                const _Ram = reason;
                const _ks$2 = _Ram._1;
                ks = _ks$2;
                break _L$4;
              }
              case 7: {
                const _Weapon = reason;
                const _ks$3 = _Weapon._1;
                ks = _ks$3;
                break _L$4;
              }
              case 1: {
                break _L$2;
              }
              case 2: {
                break _L$2;
              }
              case 3: {
                break _L$2;
              }
              case 5: {
                break _L$2;
              }
              default: {
                killer_score = undefined;
              }
            }
            break _L$3;
          }
          killer_score = ks;
        }
        break _L;
      }
      killer_score = undefined;
    }
    _M0FP35azhzx4mk483sim10boat__died(world, index, killer_score, reason);
    return;
  } else {
    _L: {
      _L$2: {
        if (reason.$tag === 2) {
          break _L$2;
        } else {
          const _bind$109 = data.sub_kind;
          if (_bind$109 === 5) {
            break _L$2;
          }
        }
        break _L;
      }
      _M0FP35azhzx4mk483sim22maybe__damage__terrain(world, index);
    }
    if (data.limited) {
      const _bind$109 = _M0MP35azhzx4mk483sim8Entities5index(world.entities, index).player;
      let boat_index;
      if (_bind$109 === undefined) {
        boat_index = undefined;
      } else {
        const _Some = _bind$109;
        const _tuple = _Some;
        const _bind$110 = _tuple.player.status;
        if (_bind$110.$tag === 0) {
          const _Alive = _bind$110;
          const _idx = _Alive._0;
          boat_index = _idx;
        } else {
          boat_index = undefined;
        }
      }
      if (boat_index === undefined) {
        return;
      } else {
        const _Some = boat_index;
        const _boat_index = _Some;
        let landing_pad;
        if (reason.$tag === 0) {
          const _Landing = reason;
          const _pad = _Landing._0;
          landing_pad = _pad;
        } else {
          landing_pad = undefined;
        }
        _M0FP35azhzx4mk483sim25reload__limited__armament(world, _boat_index, entity_type, landing_pad);
        return;
      }
    } else {
      return;
    }
  }
}
function _M0MP35azhzx4mk483sim5World6remove(self, index, reason) {
  _M0MP35azhzx4mk483sim8Mutation17on__world__remove(self, index, reason);
  const entity = _M0MP35azhzx4mk483sim8Entities16remove__internal(self.entities, index, reason, self.tick);
  _M0MP35azhzx4mk483sim5Arena12drop__entity(self.arena, entity.entity_type, entity.id);
}
function _M0MP35azhzx4mk483sim8Mutation5apply(self, world, index, delta, is_last_of_type) {
  switch (self.$tag) {
    case 5: {
      const _Remove = self;
      const _reason = _Remove._0;
      _M0MP35azhzx4mk483sim5World6remove(world, index, _reason);
      return true;
    }
    case 9: {
      const _HitBy = self;
      const _other_player = _HitBy._0;
      const _weapon_type = _HitBy._1;
      const _damage = _HitBy._2;
      const entity = _M0MP35azhzx4mk483sim8Entities5index(world.entities, index);
      if (_M0MP35azhzx4mk483sim6Entity6damage(entity, _damage)) {
        const _p$138 = entity.player;
        let _tmp$2440;
        if (_p$138 === undefined) {
          _tmp$2440 = $panic();
        } else {
          const _p$139 = _p$138;
          _tmp$2440 = _p$139;
        }
        const e_score = _tmp$2440.player.score;
        const other = _other_player.player;
        const killer_score = other.score;
        const _p$139 = entity.player;
        let _tmp$2441;
        if (_p$139 === undefined) {
          _tmp$2441 = $panic();
        } else {
          const _p$140 = _p$139;
          _tmp$2441 = _p$140;
        }
        _tmp$2441.player.player_id;
        _M0MP35azhzx4mk483sim8Mutation11tally__kill(self, world, other.player_id);
        other.score = other.score + _M0FP35azhzx4mk486common11kill__score(e_score, other.score) | 0;
        const alias = other.alias;
        _M0MP35azhzx4mk483sim5World6remove(world, index, new _M0DTP35azhzx4mk483sim11DeathReason6Weapon(alias, killer_score, _weapon_type));
        return true;
      }
      break;
    }
    case 0: {
      const _CollidedWithBoat = self;
      const _damage$2 = _CollidedWithBoat._1;
      const _impulse = _CollidedWithBoat._2;
      const _other_player$2 = _CollidedWithBoat._0;
      const _ram = _CollidedWithBoat._3;
      const entity$2 = _M0MP35azhzx4mk483sim8Entities5index(world.entities, index);
      if (_M0MP35azhzx4mk483sim6Entity6damage(entity$2, _damage$2)) {
        const _p$138 = entity$2.player;
        let _tmp$2440;
        if (_p$138 === undefined) {
          _tmp$2440 = $panic();
        } else {
          const _p$139 = _p$138;
          _tmp$2440 = _p$139;
        }
        const e_score = _tmp$2440.player.score;
        const other = _other_player$2.player;
        const killer_score = other.score;
        _M0MP35azhzx4mk483sim8Mutation11tally__kill(self, world, other.player_id);
        const _tmp$2441 = other.score;
        const _p$139 = entity$2.player;
        let _tmp$2442;
        if (_p$139 === undefined) {
          _tmp$2442 = $panic();
        } else {
          const _p$140 = _p$139;
          _tmp$2442 = _p$140;
        }
        other.score = _tmp$2441 + _M0FP35azhzx4mk486common10ram__score(_tmp$2442.player.score, e_score) | 0;
        const alias = other.alias;
        _M0MP35azhzx4mk483sim5World6remove(world, index, _ram ? new _M0DTP35azhzx4mk483sim11DeathReason3Ram(alias, killer_score) : new _M0DTP35azhzx4mk483sim11DeathReason4Boat(alias, killer_score));
        return true;
      }
      entity$2.transform.velocity = _M0MP35azhzx4mk486common8Velocity16clamp__magnitude(_M0IP35azhzx4mk486common8VelocityPB3Add3add(entity$2.transform.velocity, _impulse), _M0MP35azhzx4mk486common8Velocity9from__mps(Math.fround(15)));
      break;
    }
    case 1: {
      const _CollidedWithObstacle = self;
      const _impulse$2 = _CollidedWithObstacle._0;
      const _entity_type = _CollidedWithObstacle._1;
      const entity$3 = _M0MP35azhzx4mk483sim8Entities5index(world.entities, index);
      if (_M0MP35azhzx4mk483sim6Entity8kill__in(entity$3, delta, _M0MP35azhzx4mk486common5Ticks10from__secs(Math.fround(6)))) {
        _M0MP35azhzx4mk483sim5World6remove(world, index, new _M0DTP35azhzx4mk483sim11DeathReason8Obstacle(_entity_type));
        return true;
      }
      entity$3.transform.velocity = _M0MP35azhzx4mk486common8Velocity16clamp__magnitude(_M0IP35azhzx4mk486common8VelocityPB3Add3add(entity$3.transform.velocity, _impulse$2), _M0MP35azhzx4mk486common8Velocity9from__mps(Math.fround(20)));
      break;
    }
    case 2: {
      const _p$138 = _M0MP35azhzx4mk483sim6Entity9extension(_M0MP35azhzx4mk483sim8Entities5index(world.entities, index));
      _p$138.spawn_protection_remaining = _M0FP35azhzx4mk486common11ticks__zero;
      break;
    }
    case 3: {
      const entity$4 = _M0MP35azhzx4mk483sim8Entities5index(world.entities, index);
      _M0MP35azhzx4mk483sim6Entity20change__entity__type(entity$4, 60, world.arena, false);
      entity$4.ticks = _M0FP35azhzx4mk486common11ticks__zero;
      break;
    }
    case 6: {
      const _Repair = self;
      const _amount = _Repair._0;
      _M0MP35azhzx4mk483sim6Entity6repair(_M0MP35azhzx4mk483sim8Entities5index(world.entities, index), _amount);
      break;
    }
    case 7: {
      const _Reload = self;
      const _amount$2 = _Reload._0;
      _M0MP35azhzx4mk483sim6Entity6reload(_M0MP35azhzx4mk483sim8Entities5index(world.entities, index), _amount$2);
      break;
    }
    case 4: {
      const _Score = self;
      const _score = _Score._0;
      const entity$5 = _M0MP35azhzx4mk483sim8Entities5index(world.entities, index);
      const _bind$108 = entity$5.player;
      if (_bind$108 === undefined) {
      } else {
        const _Some = _bind$108;
        const _tuple = _Some;
        const _bind$109 = _tuple.player;
        _bind$109.score = _bind$109.score + _score | 0;
      }
      break;
    }
    case 8: {
      const _CollectedBy = self;
      const _player = _CollectedBy._0;
      const _score$2 = _CollectedBy._1;
      const _bind$109 = _player.player;
      _bind$109.score = _bind$109.score + _score$2 | 0;
      _M0MP35azhzx4mk483sim5World6remove(world, index, _M0DTP35azhzx4mk483sim11DeathReason7Unknown__);
      return true;
    }
    case 11: {
      const _Guidance = self;
      const _direction_target = _Guidance._0;
      const _altitude_target = _Guidance._1;
      if (is_last_of_type) {
        const entity$6 = _M0MP35azhzx4mk483sim8Entities5index(world.entities, index);
        entity$6.guidance.direction_target = _direction_target;
        _M0MP35azhzx4mk483sim6Entity23apply__altitude__target(entity$6, world.terrain, _altitude_target, Math.fround(5), delta);
      }
      break;
    }
    case 10: {
      const _Attraction = self;
      const _delta_pos = _Attraction._0;
      const _velocity = _Attraction._1;
      const _delta_altitude = _Attraction._2;
      const entity$6 = _M0MP35azhzx4mk483sim8Entities5index(world.entities, index);
      entity$6.transform.direction = _M0MP35azhzx4mk486common5Angle9from__vec(_delta_pos);
      entity$6.transform.velocity = _velocity;
      if (is_last_of_type) {
        entity$6.altitude = _M0IP35azhzx4mk486common8AltitudePB3Add3add(entity$6.altitude, _M0MP35azhzx4mk486common8Altitude16clamp__magnitude(_delta_altitude, _M0MP35azhzx4mk486common8Altitude10mul__float(_M0FP35azhzx4mk486common14altitude__unit, Math.fround(Math.fround(5) * Math.fround(delta)))));
      }
      break;
    }
    default: {
      const _FireAll = self;
      const _sub_kind = _FireAll._0;
      const entity$7 = _M0MP35azhzx4mk483sim8Entities5index(world.entities, index);
      entity$7.ticks = _M0FP35azhzx4mk486common11ticks__zero;
      const data = _M0MP35azhzx4mk483sim6Entity4data(entity$7);
      const armament_entities = new _M0TPB5ArrayGRP35azhzx4mk483sim6EntityE([], 0);
      const _bind$110 = data.armaments.length;
      let _tmp$2440 = 0;
      while (true) {
        const i = _tmp$2440;
        if (i < _bind$110) {
          const _tmp$2441 = data.armaments;
          const armament = i >>> 0 < _tmp$2441.length ? _tmp$2441[i] : $oob();
          const armament_data = _M0MP35azhzx4mk486common10EntityType4data(armament.entity_type);
          if (_M0IP35azhzx4mk486common13EntitySubKindPB2Eq5equal(armament_data.sub_kind, _sub_kind)) {
            const armament_entity = _M0MP35azhzx4mk483sim6Entity3new(armament.entity_type, entity$7.player);
            const _tmp$2442 = armament.entity_type;
            const _tmp$2443 = Math.fround(150);
            const _p$139 = armament_data.speed;
            armament_entity.ticks = _M0MP35azhzx4mk486common10EntityType17reduced__lifespan(_tmp$2442, _M0MP35azhzx4mk486common5Ticks10from__secs(Math.fround(_tmp$2443 / _M0MPC15float5Float5clamp(Math.fround(Math.fround(_p$139) * Math.fround(0.03125)), Math.fround(15), Math.fround(50)))));
            armament_entity.transform = _M0IP35azhzx4mk486common9TransformPB3Add3add(entity$7.transform, _M0MP35azhzx4mk486common10EntityData19armament__transform(data, $make_array_len_and_init(0, _M0FP35azhzx4mk486common11angle__zero), i));
            armament_entity.altitude = entity$7.altitude;
            armament_entity.guidance = _M0MP35azhzx4mk486common8Guidance8Guidance(entity$7.transform.direction, _M0MP35azhzx4mk486common10EntityType4data(armament.entity_type).speed);
            armament_entity.transform.velocity = _M0MP35azhzx4mk486common8Velocity16clamp__magnitude(armament_entity.transform.velocity, _M0MP35azhzx4mk486common8Velocity9from__mps(Math.fround(50)));
            _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(armament_entities, armament_entity);
          }
          _tmp$2440 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$111 = armament_entities.len;
      const _bind$112 = armament_entities.buf;
      let _tmp$2441 = 0;
      while (true) {
        const _ = _tmp$2441;
        if (_ < _bind$111) {
          const armament_entity = _bind$112[_];
          _M0MP35azhzx4mk483sim5World23spawn__here__or__nearby(world, armament_entity, Math.fround(0), undefined);
          _tmp$2441 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
  }
  return false;
}
function _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, e, m) {
  const _entity = _env._3;
  const _index = _env._2;
  const _other_index = _env._1;
  const mutations = _env._0;
  _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(mutations, new _M0TP35azhzx4mk483sim15PendingMutation(e.id.id === _entity.id.id ? _index : _other_index, m));
}
function _M0MP35azhzx4mk483sim5World15physics__radius(self, delta) {
  const delta_seconds = Math.fround(Math.fround(delta) * Math.fround(0.1));
  const mutations = new _M0TPB5ArrayGRP35azhzx4mk483sim15PendingMutationE([], 0);
  const _bind$108 = _M0MP35azhzx4mk483sim8Entities9iter__all(self.entities);
  const _bind$109 = _bind$108.len;
  const _bind$110 = _bind$108.buf;
  let _tmp$2440 = 0;
  while (true) {
    const _ = _tmp$2440;
    if (_ < _bind$109) {
      const entry = _bind$110[_];
      _L: {
        const _index = entry._0;
        const _entity = entry._1;
        const data = _M0MP35azhzx4mk483sim6Entity4data(_entity);
        const _bind$111 = data.kind;
        if (_bind$111 === 2) {
          break _L;
        }
        const radius = _M0FP35azhzx4mk483sim21minimum__scan__radius(_entity, delta_seconds);
        const _bind$112 = _M0MP35azhzx4mk483sim8Entities12iter__radius(self.entities, _entity.transform.position, radius);
        const _bind$113 = _bind$112.len;
        const _bind$114 = _bind$112.buf;
        let _tmp$2441 = 0;
        while (true) {
          const _$2 = _tmp$2441;
          if (_$2 < _bind$113) {
            const other_entry = _bind$114[_$2];
            _L$2: {
              const _other_index = other_entry._0;
              const _other_entity = other_entry._1;
              if (_M0IP35azhzx4mk483sim11EntityIndexPB2Eq5equal(_index, _other_index)) {
                break _L$2;
              }
              const other_radius = _M0FP35azhzx4mk483sim21minimum__scan__radius(_other_entity, delta_seconds);
              if (other_radius > radius || other_radius === radius && _M0FP35azhzx4mk483sim9index__lt(_other_index, _index) === false) {
                break _L$2;
              }
              const friendly = _M0MP35azhzx4mk483sim6Entity12is__friendly(_entity, _other_entity);
              const altitude_overlap = _M0MP35azhzx4mk483sim6Entity21altitude__overlapping(_entity, _other_entity);
              const boats = _M0FP35azhzx4mk483sim16parcel__entities(_entity, _other_entity, 1);
              const weapons = _M0FP35azhzx4mk483sim16parcel__entities(_entity, _other_entity, 6);
              const _bind$115 = _M0FP35azhzx4mk483sim16parcel__entities(_entity, _other_entity, 0);
              _M0MPC15array5Array6appendGRP35azhzx4mk483sim6EntityE(weapons, new _M0TPB9ArrayViewGRP35azhzx4mk483sim6EntityE(_bind$115.buf, 0, _bind$115.len));
              const decoys = _M0FP35azhzx4mk483sim16parcel__entities(_entity, _other_entity, 3);
              const collectibles = _M0FP35azhzx4mk483sim16parcel__entities(_entity, _other_entity, 2);
              const obstacles = _M0FP35azhzx4mk483sim16parcel__entities(_entity, _other_entity, 4);
              const _env = { _0: mutations, _1: _other_index, _2: _index, _3: _entity };
              const collides = _M0MP35azhzx4mk483sim6Entity14collides__with(_entity, _other_entity, delta_seconds);
              if (!collides || !altitude_overlap) {
                if (collectibles.len === 1 && altitude_overlap) {
                  let _tmp$2442;
                  if (boats.len === 1) {
                    let _tmp$2443;
                    if (!_M0MP35azhzx4mk483sim6Entity17has__same__player(_entity, _other_entity)) {
                      _tmp$2443 = true;
                    } else {
                      if (0 >= collectibles.len) {
                        $panic();
                      }
                      _tmp$2443 = _M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common5TicksE(collectibles.buf[0].ticks, _M0MP35azhzx4mk486common5Ticks10from__secs(Math.fround(5)));
                    }
                    _tmp$2442 = _tmp$2443;
                  } else {
                    _tmp$2442 = false;
                  }
                  if (_tmp$2442) {
                    if (0 >= collectibles.len) {
                      $panic();
                    }
                    const _tmp$2443 = collectibles.buf[0];
                    if (0 >= boats.len) {
                      $panic();
                    }
                    const _tmp$2444 = boats.buf[0].transform.position;
                    if (0 >= collectibles.len) {
                      $panic();
                    }
                    if (0 >= boats.len) {
                      $panic();
                    }
                    const _tmp$2445 = boats.buf[0].altitude;
                    if (0 >= collectibles.len) {
                      $panic();
                    }
                    _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, _tmp$2443, new _M0DTP35azhzx4mk483sim8Mutation10Attraction(_M0IP35azhzx4mk486common4Vec2PB3Sub3sub(_tmp$2444, collectibles.buf[0].transform.position), _M0MP35azhzx4mk486common8Velocity9from__mps(Math.fround(20)), _M0IP35azhzx4mk486common8AltitudePB3Sub3sub(_tmp$2445, collectibles.buf[0].altitude)));
                  }
                  if (obstacles.len === 1) {
                    if (0 >= obstacles.len) {
                      $panic();
                    }
                    const _bind$116 = obstacles.buf[0].entity_type;
                    if (_bind$116 === 61) {
                      if (0 >= collectibles.len) {
                        $panic();
                      }
                      const _bind$117 = collectibles.buf[0].player;
                      if (_bind$117 === undefined) {
                      } else {
                        if (0 >= collectibles.len) {
                          $panic();
                        }
                        const _tmp$2443 = collectibles.buf[0];
                        if (0 >= obstacles.len) {
                          $panic();
                        }
                        const _tmp$2444 = obstacles.buf[0].transform.position;
                        if (0 >= collectibles.len) {
                          $panic();
                        }
                        _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, _tmp$2443, new _M0DTP35azhzx4mk483sim8Mutation10Attraction(_M0IP35azhzx4mk486common4Vec2PB3Sub3sub(_tmp$2444, collectibles.buf[0].transform.position), _M0MP35azhzx4mk486common8Velocity9from__mps(Math.fround(10)), _M0FP35azhzx4mk486common14altitude__zero));
                      }
                    }
                  }
                }
                let _tmp$2442;
                if (boats.len === 1) {
                  let _tmp$2443;
                  if (obstacles.len === 1) {
                    let _tmp$2444;
                    if (0 >= boats.len) {
                      $panic();
                    }
                    const _p$138 = boats.buf[0].player;
                    let _tmp$2445;
                    if (_p$138 === undefined) {
                      _tmp$2445 = $panic();
                    } else {
                      const _p$139 = _p$138;
                      _tmp$2445 = _p$139;
                    }
                    if (!_M0MP35azhzx4mk483sim10TempPlayer7is__bot(_tmp$2445.player)) {
                      if (0 >= obstacles.len) {
                        $panic();
                      }
                      _tmp$2444 = _M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk486common5TicksE(_M0MP35azhzx4mk483sim6Entity4data(obstacles.buf[0]).lifespan, _M0FP35azhzx4mk486common11ticks__zero);
                    } else {
                      _tmp$2444 = false;
                    }
                    _tmp$2443 = _tmp$2444;
                  } else {
                    _tmp$2443 = false;
                  }
                  _tmp$2442 = _tmp$2443;
                } else {
                  _tmp$2442 = false;
                }
                if (_tmp$2442) {
                  if (0 >= obstacles.len) {
                    $panic();
                  }
                  _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, obstacles.buf[0], new _M0DTP35azhzx4mk483sim8Mutation6Repair(_M0MP35azhzx4mk486common5Ticks10mul__float(delta, Math.fround(10))));
                }
                if (!friendly) {
                  if (boats.len === 1) {
                    if (weapons.len === 1) {
                      if (0 >= weapons.len) {
                        $panic();
                      }
                      const _bind$116 = _M0MP35azhzx4mk483sim6Entity4data(weapons.buf[0]).sub_kind;
                      if (_bind$116 === 14) {
                        if (0 >= weapons.len) {
                          $panic();
                        }
                        const _tmp$2443 = weapons.buf[0];
                        if (0 >= boats.len) {
                          $panic();
                        }
                        if (_M0MP35azhzx4mk483sim6Entity21is__in__proximity__to(_tmp$2443, boats.buf[0], Math.fround(60))) {
                          if (0 >= weapons.len) {
                            $panic();
                          }
                          const weapon_position = weapons.buf[0].transform.position;
                          if (0 >= boats.len) {
                            $panic();
                          }
                          const closest_point = _M0MP35azhzx4mk483sim6Entity28closest__point__on__keel__to(boats.buf[0], weapon_position, Math.fround(1));
                          if (0 >= weapons.len) {
                            $panic();
                          }
                          const _tmp$2444 = weapons.buf[0];
                          if (0 >= boats.len) {
                            $panic();
                          }
                          const _tmp$2445 = boats.buf[0].altitude;
                          if (0 >= weapons.len) {
                            $panic();
                          }
                          _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, _tmp$2444, new _M0DTP35azhzx4mk483sim8Mutation10Attraction(_M0IP35azhzx4mk486common4Vec2PB3Sub3sub(closest_point, weapon_position), _M0MP35azhzx4mk486common8Velocity9from__mps(Math.fround(8)), _M0IP35azhzx4mk486common8AltitudePB3Sub3sub(_tmp$2445, weapons.buf[0].altitude)));
                        }
                      }
                    }
                  }
                  const _bind$116 = weapons.len;
                  const _bind$117 = weapons.buf;
                  let _tmp$2443 = 0;
                  while (true) {
                    const _$3 = _tmp$2443;
                    if (_$3 < _bind$116) {
                      const weapon = _bind$117[_$3];
                      const weapon_data = _M0MP35azhzx4mk483sim6Entity4data(weapon);
                      const target = weapon.id.id === _entity.id.id ? _other_entity : _entity;
                      const target_data = _M0MP35azhzx4mk483sim6Entity4data(target);
                      const sub_kind = weapon_data.sub_kind;
                      const _bind$118 = data.sub_kind;
                      let is_rocket_torpedo;
                      if (_bind$118 === 23) {
                        is_rocket_torpedo = true;
                      } else {
                        is_rocket_torpedo = false;
                      }
                      let rocket_torpedo_sensed = false;
                      let _tmp$2444;
                      const _p$138 = weapon_data.sensors;
                      if (_p$138.visual.range !== Math.fround(0) || (_p$138.radar.range !== Math.fround(0) || _p$138.sonar.range !== Math.fround(0))) {
                        let _tmp$2445;
                        if (sub_kind === 22) {
                          _tmp$2445 = true;
                        } else {
                          _tmp$2445 = false;
                        }
                        _tmp$2444 = !_tmp$2445;
                      } else {
                        _tmp$2444 = false;
                      }
                      if (_tmp$2444) {
                        if (0 >= weapons.len) {
                          $panic();
                        }
                        if (_M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common5TicksE(weapons.buf[0].ticks, _M0MP35azhzx4mk486common5Ticks10from__secs(Math.fround(1)))) {
                          let relevant;
                          if (sub_kind === 24) {
                            const _bind$119 = target_data.kind;
                            if (_bind$119 === 0) {
                              relevant = true;
                            } else {
                              const _bind$120 = target_data.sub_kind;
                              switch (_bind$120) {
                                case 16: {
                                  relevant = true;
                                  break;
                                }
                                case 22: {
                                  relevant = true;
                                  break;
                                }
                                case 23: {
                                  relevant = true;
                                  break;
                                }
                                default: {
                                  relevant = false;
                                }
                              }
                            }
                          } else {
                            if (sub_kind === 31) {
                              const _bind$119 = target_data.kind;
                              switch (_bind$119) {
                                case 1: {
                                  relevant = true;
                                  break;
                                }
                                case 3: {
                                  relevant = true;
                                  break;
                                }
                                default: {
                                  relevant = false;
                                }
                              }
                            } else {
                              if (sub_kind === 16) {
                                const _bind$119 = target_data.kind;
                                if (_bind$119 === 1) {
                                  relevant = _M0MP35azhzx4mk483sim6Entity21altitude__overlapping(weapon, target);
                                } else {
                                  relevant = false;
                                }
                              } else {
                                const _bind$119 = target_data.kind;
                                if (_bind$119 === 1) {
                                  relevant = true;
                                } else {
                                  relevant = false;
                                }
                              }
                            }
                          }
                          if (relevant) {
                            const _tmp$2445 = weapon.transform.position;
                            const _tmp$2446 = _M0MP35azhzx4mk486common5Angle7to__vec(weapon.transform.direction);
                            const _p$139 = weapon.transform.velocity;
                            const seeker_position = _M0IP35azhzx4mk486common4Vec2PB3Add3add(_tmp$2445, _M0MP35azhzx4mk486common4Vec210mul__float(_tmp$2446, _M0MPC15float5Float3max(Math.fround(Math.fround(_p$139) * Math.fround(0.03125)), Math.fround(2))));
                            const target_position = _M0MP35azhzx4mk483sim6Entity28closest__point__on__keel__to(target, seeker_position, Math.fround(0.5));
                            const diff = _M0IP35azhzx4mk486common4Vec2PB3Sub3sub(target_position, weapon.transform.position);
                            const distance_squared = Math.fround(Math.fround(diff.x * diff.x) + Math.fround(diff.y * diff.y));
                            let angle = _M0MP35azhzx4mk486common5Angle9from__vec(diff);
                            const _p$140 = weapon.transform.velocity;
                            const _tmp$2447 = Math.fround(Math.fround(_p$140) * Math.fround(0.03125));
                            const _p$141 = _M0MP35azhzx4mk486common5Ticks15saturating__sub(_M0MP35azhzx4mk483sim6Entity4data(weapon).lifespan, weapon.ticks);
                            const remaining_range = Math.fround(Math.fround(_tmp$2447 * Math.fround(Math.fround(_p$141) * Math.fround(0.1))) + Math.fround(30));
                            const angle_target_diff = _M0MP35azhzx4mk486common5Angle3abs(_M0IP35azhzx4mk486common5AnglePB3Sub3sub(angle, weapon.guidance.direction_target));
                            const angle_diff = _M0MP35azhzx4mk486common5Angle3abs(_M0IP35azhzx4mk486common5AnglePB3Sub3sub(angle, weapon.transform.direction));
                            let max_angle_target_diff;
                            let max_angle_diff;
                            _L$3: {
                              const _bind$119 = _M0MP35azhzx4mk483sim6Entity4data(weapon).sub_kind;
                              if (_bind$119 === 16) {
                                max_angle_target_diff = _M0MP35azhzx4mk486common5Angle13from__degrees(Math.fround(30));
                                max_angle_diff = _M0MP35azhzx4mk486common5Angle13from__degrees(Math.fround(40));
                                break _L$3;
                              } else {
                                max_angle_target_diff = _M0MP35azhzx4mk486common5Angle13from__degrees(Math.fround(60));
                                max_angle_diff = _M0MP35azhzx4mk486common5Angle13from__degrees(Math.fround(80));
                                break _L$3;
                              }
                            }
                            if ((is_rocket_torpedo || distance_squared <= Math.fround(remaining_range * remaining_range)) && (_M0IP016_24default__implPB7Compare2leGRP35azhzx4mk486common5AngleE(angle_target_diff, max_angle_target_diff) && _M0IP016_24default__implPB7Compare2leGRP35azhzx4mk486common5AngleE(angle_diff, max_angle_diff))) {
                              if (is_rocket_torpedo) {
                                rocket_torpedo_sensed = true;
                              } else {
                                let size = target_data.radius;
                                const _bind$119 = target_data.kind;
                                if (_bind$119 === 3) {
                                  size = Math.fround(size + Math.fround(200));
                                } else {
                                  const _bind$120 = target_data.kind;
                                  if (_bind$120 === 1) {
                                    const _p$142 = target_data.sensors;
                                    if (_p$142.visual.range !== Math.fround(0) || (_p$142.radar.range !== Math.fround(0) || _p$142.sonar.range !== Math.fround(0))) {
                                      if (_M0MP35azhzx4mk483sim15EntityExtension10is__active(_M0MP35azhzx4mk483sim6Entity9extension(target))) {
                                        size = Math.fround(size + Math.fround(75));
                                      }
                                    }
                                  }
                                }
                                const center_diff = _M0IP35azhzx4mk486common4Vec2PB3Sub3sub(weapon.transform.position, target.transform.position);
                                const _p$142 = _M0MP35azhzx4mk486common5Angle7to__vec(target.transform.direction);
                                const dot = Math.fround(Math.fround(center_diff.x * _p$142.x) + Math.fround(center_diff.y * _p$142.y));
                                const dir = dot >= Math.fround(0) ? Math.fround(1) : Math.fround(-1);
                                const target_delta_angle = _M0IP35azhzx4mk486common5AnglePB3Sub3sub(target.guidance.direction_target, target.transform.direction);
                                if (Math.fround(dir * _M0MP35azhzx4mk486common5Angle11to__degrees(target_delta_angle)) > Math.fround(5)) {
                                  const diff2 = _M0IP35azhzx4mk486common4Vec2PB3Sub3sub(target.transform.position, weapon.transform.position);
                                  const a = _M0MP35azhzx4mk486common5Angle9from__vec(diff2);
                                  if (_M0IP016_24default__implPB7Compare2ltGRP35azhzx4mk486common5AngleE(_M0MP35azhzx4mk486common5Angle3abs(_M0IP35azhzx4mk486common5AnglePB3Sub3sub(a, weapon.transform.direction)), _M0MP35azhzx4mk486common5Angle13from__degrees(Math.fround(90)))) {
                                    angle = a;
                                  }
                                }
                                const altitude_diff = _M0MP35azhzx4mk486common8Altitude8to__norm(_M0MP35azhzx4mk486common8Altitude10difference(weapon.altitude, target.altitude));
                                const _p$143 = target.id.id ^ weapon.id.id;
                                const randomness = Math.fround(Math.fround(_p$143 & 63) * Math.fround(Math.fround(1) / Math.fround(64)));
                                const strength = Math.fround(Math.fround(Math.fround(Math.fround(Math.fround(size / Math.fround(141.60902)) - Math.fround(distance_squared / Math.fround(radius * radius))) - Math.fround(Math.fround(Math.fround(angle_diff) * Math.fround(Math.fround(3.1415927) / Math.fround(32767))) / Math.fround(Math.fround(_M0FP35azhzx4mk486common10angle__max) * Math.fround(Math.fround(3.1415927) / Math.fround(32767))))) - altitude_diff) + Math.fround(Math.fround(Math.fround(1) / Math.fround(3)) * randomness));
                                _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, weapon, new _M0DTP35azhzx4mk483sim8Mutation8Guidance(angle, target.altitude, strength));
                              }
                            }
                          }
                        }
                      }
                      let fire_all_sub_kind;
                      _L$3: {
                        _L$4: {
                          const _bind$119 = weapon_data.sub_kind;
                          if (_bind$119 === 23) {
                            if (weapon_data.armaments.length > 0) {
                              const _bind$120 = target_data.kind;
                              if (_bind$120 === 1) {
                                const _tmp$2445 = weapon_data.armaments;
                                fire_all_sub_kind = _M0MP35azhzx4mk486common10EntityType4data((0 >>> 0 < _tmp$2445.length ? _tmp$2445[0] : $oob()).entity_type).sub_kind;
                              } else {
                                break _L$4;
                              }
                            } else {
                              break _L$4;
                            }
                          } else {
                            break _L$4;
                          }
                          break _L$3;
                        }
                        const _bind$119 = weapon_data.kind;
                        if (_bind$119 === 0) {
                          const _bind$120 = target_data.kind;
                          if (_bind$120 === 1) {
                            let found = undefined;
                            const _bind$121 = weapon_data.armaments;
                            const _bind$122 = _bind$121.length;
                            let _tmp$2445 = 0;
                            while (true) {
                              const _$4 = _tmp$2445;
                              if (_$4 < _bind$122) {
                                const a = _bind$121[_$4];
                                _L$5: {
                                  const s = _M0MP35azhzx4mk486common10EntityType4data(a.entity_type).sub_kind;
                                  if (s === 24) {
                                    break _L$5;
                                  }
                                  if (s === 16) {
                                    if (_M0MP35azhzx4mk486common8Altitude13is__submerged(target.altitude)) {
                                      break _L$5;
                                    }
                                  }
                                  found = s;
                                  break;
                                }
                                _tmp$2445 = _$4 + 1 | 0;
                                continue;
                              } else {
                                break;
                              }
                            }
                            fire_all_sub_kind = found;
                          } else {
                            const _bind$121 = target_data.kind;
                            if (_bind$121 === 0) {
                              let found = undefined;
                              const _bind$122 = weapon_data.armaments;
                              const _bind$123 = _bind$122.length;
                              let _tmp$2445 = 0;
                              while (true) {
                                const _$4 = _tmp$2445;
                                if (_$4 < _bind$123) {
                                  const a = _bind$122[_$4];
                                  const s = _M0MP35azhzx4mk486common10EntityType4data(a.entity_type).sub_kind;
                                  if (s === 24) {
                                    found = s;
                                    break;
                                  }
                                  _tmp$2445 = _$4 + 1 | 0;
                                  continue;
                                } else {
                                  break;
                                }
                              }
                              fire_all_sub_kind = found;
                            } else {
                              fire_all_sub_kind = undefined;
                            }
                          }
                        } else {
                          fire_all_sub_kind = undefined;
                        }
                      }
                      if (fire_all_sub_kind === undefined) {
                      } else {
                        const _Some = fire_all_sub_kind;
                        const _fire_sub_kind = _Some;
                        let amount = 0;
                        const _bind$119 = weapon_data.armaments;
                        const _bind$120 = _bind$119.length;
                        let _tmp$2445 = 0;
                        while (true) {
                          const _$4 = _tmp$2445;
                          if (_$4 < _bind$120) {
                            const a = _bind$119[_$4];
                            if (_M0IP35azhzx4mk486common13EntitySubKindPB2Eq5equal(_M0MP35azhzx4mk486common10EntityType4data(a.entity_type).sub_kind, _fire_sub_kind)) {
                              amount = amount + 1 | 0;
                            }
                            _tmp$2445 = _$4 + 1 | 0;
                            continue;
                          } else {
                            break;
                          }
                        }
                        const _bind$121 = _M0MP35azhzx4mk483sim6Entity4data(weapon).sub_kind;
                        let drop_time;
                        if (_bind$121 === 9) {
                          drop_time = Math.fround(2.5);
                        } else {
                          const _bind$122 = _M0MP35azhzx4mk483sim6Entity4data(weapon).sub_kind;
                          if (_bind$122 === 23) {
                            drop_time = Math.fround(1.1);
                          } else {
                            drop_time = Math.fround(1.75);
                          }
                        }
                        if (rocket_torpedo_sensed || !is_rocket_torpedo && (_M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common5TicksE(weapon.ticks, _M0MP35azhzx4mk486common5Ticks10from__secs(Math.fround(Math.fround(3) * Math.fround(amount)))) && _M0MP35azhzx4mk483sim6Entity14collides__with(weapon, target, Math.fround(drop_time + Math.fround(_M0MP35azhzx4mk483sim6Entity4hash(weapon) * Math.fround(0.25)))))) {
                          _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, weapon, new _M0DTP35azhzx4mk483sim8Mutation7FireAll(_fire_sub_kind));
                          const _bind$122 = weapon_data.sub_kind;
                          if (_bind$122 === 23) {
                            _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, weapon, new _M0DTP35azhzx4mk483sim8Mutation6Remove(_M0DTP35azhzx4mk483sim11DeathReason7Unknown__));
                          }
                        }
                      }
                      if (target_data.anti_aircraft > Math.fround(0)) {
                        const _bind$119 = weapon_data.kind;
                        if (_bind$119 === 0) {
                          const _bind$120 = target_data.kind;
                          if (_bind$120 === 1) {
                            const d2 = _M0MP35azhzx4mk486common4Vec217distance__squared(weapon.transform.position, target.transform.position);
                            const r2 = Math.fround(_M0MP35azhzx4mk486common10EntityData5radii(target_data).end * _M0MP35azhzx4mk486common10EntityData5radii(target_data).end);
                            if (d2 <= r2) {
                              const chance = Math.fround(Math.fround(Math.fround(Math.fround(1) - Math.fround(d2 / r2)) * target_data.anti_aircraft) * Math.fround(Math.fround(delta) * Math.fround(0.1)));
                              if (_M0MP35azhzx4mk483sim3Rng9gen__bool(self.rng, _M0MPC15float5Float5clamp(chance, Math.fround(0), Math.fround(1)))) {
                                _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, weapon, new _M0DTP35azhzx4mk483sim8Mutation6Remove(_M0DTP35azhzx4mk483sim11DeathReason7Unknown__));
                              }
                            }
                          }
                        }
                      }
                      _tmp$2443 = _$3 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                } else {
                  if (boats.len === 1) {
                    if (weapons.len === 1) {
                      if (0 >= boats.len) {
                        $panic();
                      }
                      const _tmp$2443 = boats.buf[0];
                      if (0 >= weapons.len) {
                        $panic();
                      }
                      if (_M0MP35azhzx4mk483sim6Entity17has__same__player(_tmp$2443, weapons.buf[0])) {
                        if (0 >= weapons.len) {
                          $panic();
                        }
                        const _bind$116 = _M0MP35azhzx4mk483sim6Entity4data(weapons.buf[0]).kind;
                        if (_bind$116 === 0) {
                          if (0 >= weapons.len) {
                            $panic();
                          }
                          if (_M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common5TicksE(weapons.buf[0].ticks, _M0MP35azhzx4mk486common5Ticks10from__secs(Math.fround(5)))) {
                            if (0 >= weapons.len) {
                              $panic();
                            }
                            const _tmp$2444 = weapons.buf[0];
                            if (0 >= boats.len) {
                              $panic();
                            }
                            const _bind$117 = _M0MP35azhzx4mk483sim6Entity12landing__pad(_tmp$2444, boats.buf[0]);
                            if (_bind$117 === undefined) {
                            } else {
                              const _Some = _bind$117;
                              const _pad = _Some;
                              if (0 >= weapons.len) {
                                $panic();
                              }
                              _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, weapons.buf[0], new _M0DTP35azhzx4mk483sim8Mutation6Remove(new _M0DTP35azhzx4mk483sim11DeathReason7Landing(_pad)));
                            }
                          }
                        }
                      }
                    }
                  }
                }
                break _L$2;
              }
              if (boats.len === 1 && collectibles.len === 1) {
                if (0 >= boats.len) {
                  $panic();
                }
                const _bind$116 = _M0MP35azhzx4mk483sim6Entity4data(boats.buf[0]).sub_kind;
                let is_tanker;
                if (_bind$116 === 30) {
                  is_tanker = true;
                } else {
                  is_tanker = false;
                }
                if (0 >= collectibles.len) {
                  $panic();
                }
                const _bind$117 = collectibles.buf[0].entity_type;
                let score;
                if (_bind$117 === 53) {
                  score = is_tanker ? 2 : 1;
                } else {
                  if (0 >= collectibles.len) {
                    $panic();
                  }
                  const _bind$118 = collectibles.buf[0].entity_type;
                  if (_bind$118 === 54) {
                    score = 10;
                  } else {
                    if (0 >= collectibles.len) {
                      $panic();
                    }
                    const _bind$119 = collectibles.buf[0].entity_type;
                    if (_bind$119 === 55) {
                      score = 2;
                    } else {
                      if (0 >= collectibles.len) {
                        $panic();
                      }
                      const _bind$120 = collectibles.buf[0].entity_type;
                      if (_bind$120 === 56) {
                        score = 2;
                      } else {
                        score = 0;
                      }
                    }
                  }
                }
                if (0 >= boats.len) {
                  $panic();
                }
                const _bind$118 = boats.buf[0].player;
                if (_bind$118 === undefined) {
                } else {
                  const _Some = _bind$118;
                  const _collector = _Some;
                  if (0 >= collectibles.len) {
                    $panic();
                  }
                  _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, collectibles.buf[0], new _M0DTP35azhzx4mk483sim8Mutation11CollectedBy(_collector, score));
                }
                if (!friendly) {
                  if (0 >= collectibles.len) {
                    $panic();
                  }
                  const _bind$119 = collectibles.buf[0].entity_type;
                  let _tmp$2442;
                  switch (_bind$119) {
                    case 53: {
                      _tmp$2442 = true;
                      break;
                    }
                    case 54: {
                      _tmp$2442 = true;
                      break;
                    }
                    default: {
                      _tmp$2442 = false;
                    }
                  }
                  if (!_tmp$2442) {
                    if (0 >= boats.len) {
                      $panic();
                    }
                    _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, boats.buf[0], new _M0DTP35azhzx4mk483sim8Mutation6Repair(_M0MP35azhzx4mk486common5Ticks10from__secs(Math.fround(1.5))));
                  }
                  if (0 >= boats.len) {
                    $panic();
                  }
                  const _tmp$2443 = boats.buf[0];
                  if (0 >= collectibles.len) {
                    $panic();
                  }
                  _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, _tmp$2443, new _M0DTP35azhzx4mk483sim8Mutation6Reload(_M0MP35azhzx4mk483sim6Entity4data(collectibles.buf[0]).reload));
                }
              } else {
                if (boats.len === 2) {
                  let base_damage;
                  if (friendly) {
                    base_damage = _M0FP35azhzx4mk486common11ticks__zero;
                  } else {
                    const contribution_a = _M0FP35azhzx4mk483sim20damage__contribution(_entity);
                    const contribution_b = _M0FP35azhzx4mk483sim20damage__contribution(_other_entity);
                    base_damage = _M0MP35azhzx4mk486common5Ticks10mul__float(_M0MP35azhzx4mk486common5Ticks3min(contribution_a, contribution_b), Math.fround(Math.fround(delta) / Math.fround(10)));
                  }
                  let pairs_buf = [{ _0: _entity, _1: _other_entity }, { _0: _other_entity, _1: _entity }];
                  let pairs_len = 2;
                  const _bind$116 = pairs_len;
                  const _bind$117 = pairs_buf;
                  let _tmp$2442 = 0;
                  while (true) {
                    const _$3 = _tmp$2442;
                    if (_$3 < _bind$116) {
                      const pair = _bind$117[_$3];
                      const _boat = pair._0;
                      const _other_boat = pair._1;
                      const boat_data = _M0MP35azhzx4mk483sim6Entity4data(_boat);
                      const other_data = _M0MP35azhzx4mk483sim6Entity4data(_other_boat);
                      const mass = Math.fround(boat_data.width * boat_data.length);
                      const other_mass = Math.fround(other_data.width * other_data.length);
                      let relative_mass = Math.fround(other_mass / mass);
                      let damage = base_damage;
                      if (_M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common5TicksE(base_damage, _M0FP35azhzx4mk486common11ticks__zero)) {
                        const front_pos = _M0IP35azhzx4mk486common4Vec2PB3Add3add(_other_boat.transform.position, _M0MP35azhzx4mk486common4Vec210mul__float(_M0MP35azhzx4mk486common5Angle7to__vec(_other_boat.transform.direction), Math.fround(other_data.length * Math.fround(0.5))));
                        const front_d2 = _M0MP35azhzx4mk486common4Vec217distance__squared(front_pos, _boat.transform.position);
                        const _tmp$2443 = damage;
                        const _tmp$2444 = Math.fround(boat_data.radius * boat_data.radius);
                        const _bind$118 = boat_data.sub_kind;
                        let _tmp$2445;
                        if (_bind$118 === 29) {
                          _tmp$2445 = true;
                        } else {
                          _tmp$2445 = false;
                        }
                        damage = _M0MP35azhzx4mk486common5Ticks10mul__float(_tmp$2443, _M0FP35azhzx4mk483sim21collision__multiplier(front_d2, _tmp$2444, _tmp$2445));
                        const _tmp$2446 = damage;
                        const _p$138 = _M0MP35azhzx4mk483sim6Entity9extension(_boat);
                        damage = _M0MP35azhzx4mk486common5Ticks10mul__float(_tmp$2446, Math.fround(Math.fround(200 - _p$138.spawn_protection_remaining | 0) / Math.fround(200)));
                        if (boat_data.ram_damage !== Math.fround(1)) {
                          relative_mass = Math.fround(relative_mass / boat_data.ram_damage);
                        }
                        const _bind$119 = boat_data.sub_kind;
                        if (_bind$119 === 21) {
                          _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, _boat, _M0DTP35azhzx4mk483sim8Mutation20ClearSpawnProtection__);
                          relative_mass = Math.fround(relative_mass * Math.fround(0.1));
                          damage = _M0MP35azhzx4mk486common5Ticks10mul__float(damage, Math.fround(Math.fround(1) / boat_data.ram_damage));
                        } else {
                          const _bind$120 = boat_data.sub_kind;
                          if (_bind$120 === 29) {
                            damage = _M0MP35azhzx4mk486common5Ticks10mul__float(damage, Math.fround(1.5));
                          } else {
                            if (_M0MP35azhzx4mk486common8Altitude13is__submerged(_boat.altitude)) {
                              damage = _M0MP35azhzx4mk486common5Ticks10mul__float(damage, Math.fround(10));
                            }
                          }
                        }
                        damage = _M0MP35azhzx4mk486common5Ticks10mul__float(damage, other_data.ram_damage);
                      } else {
                        relative_mass = Math.fround(relative_mass * Math.fround(3));
                      }
                      const closest_point_on_other_keel = _M0MP35azhzx4mk483sim6Entity28closest__point__on__keel__to(_other_boat, _boat.transform.position, Math.fround(1));
                      const pos_diff = _M0MP35azhzx4mk486common4Vec219normalize__or__zero(_M0IP35azhzx4mk486common4Vec2PB3Sub3sub(_boat.transform.position, closest_point_on_other_keel));
                      const _tmp$2443 = Math.fround(2);
                      const _p$138 = _M0MP35azhzx4mk486common5Angle7to__vec(_boat.transform.direction);
                      const impulse = _M0MP35azhzx4mk486common8Velocity9from__mps(Math.fround(Math.fround(_tmp$2443 * Math.fround(Math.fround(pos_diff.x * _p$138.x) + Math.fround(pos_diff.y * _p$138.y))) * relative_mass));
                      const _p$139 = _other_boat.player;
                      let _tmp$2444;
                      if (_p$139 === undefined) {
                        _tmp$2444 = $panic();
                      } else {
                        const _p$140 = _p$139;
                        _tmp$2444 = _p$140;
                      }
                      _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, _boat, new _M0DTP35azhzx4mk483sim8Mutation16CollidedWithBoat(_tmp$2444, damage, impulse, other_data.ram_damage > Math.fround(1)));
                      _tmp$2442 = _$3 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                } else {
                  if (boats.len === 1 && (weapons.len === 1 && !friendly)) {
                    if (0 >= boats.len) {
                      $panic();
                    }
                    const boat_data = _M0MP35azhzx4mk483sim6Entity4data(boats.buf[0]);
                    if (0 >= weapons.len) {
                      $panic();
                    }
                    const weapon_data = _M0MP35azhzx4mk483sim6Entity4data(weapons.buf[0]);
                    if (0 >= boats.len) {
                      $panic();
                    }
                    const _tmp$2442 = boats.buf[0].transform.position;
                    if (0 >= weapons.len) {
                      $panic();
                    }
                    const d2 = _M0MP35azhzx4mk486common4Vec217distance__squared(_tmp$2442, weapons.buf[0].transform.position);
                    const r2 = Math.fround(boat_data.radius * boat_data.radius);
                    const _tmp$2443 = _M0MP35azhzx4mk486common10EntityData23resistance__to__subkind(boat_data, weapon_data.sub_kind);
                    if (0 >= boats.len) {
                      $panic();
                    }
                    const _p$138 = _M0MP35azhzx4mk483sim6Entity9extension(boats.buf[0]);
                    const damage_resistance = Math.fround(_tmp$2443 * Math.fround(Math.fround(200 - _p$138.spawn_protection_remaining | 0) / Math.fround(200)));
                    const _tmp$2444 = weapon_data.damage;
                    const _bind$116 = boat_data.sub_kind;
                    let _tmp$2445;
                    if (_bind$116 === 29) {
                      _tmp$2445 = true;
                    } else {
                      _tmp$2445 = false;
                    }
                    const damage = _M0FP35azhzx4mk486common12from__damage(Math.fround(Math.fround(_tmp$2444 * _M0FP35azhzx4mk483sim21collision__multiplier(d2, r2, _tmp$2445)) * damage_resistance));
                    if (0 >= weapons.len) {
                      $panic();
                    }
                    const _bind$117 = weapons.buf[0].player;
                    if (_bind$117 === undefined) {
                    } else {
                      const _Some = _bind$117;
                      const _weapon_player = _Some;
                      if (0 >= boats.len) {
                        $panic();
                      }
                      const _tmp$2446 = boats.buf[0];
                      if (0 >= weapons.len) {
                        $panic();
                      }
                      _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, _tmp$2446, new _M0DTP35azhzx4mk483sim8Mutation5HitBy(_weapon_player, weapons.buf[0].entity_type, damage));
                    }
                    if (0 >= weapons.len) {
                      $panic();
                    }
                    const _bind$118 = weapons.buf[0].player;
                    if (_bind$118 === undefined) {
                    } else {
                      if (0 >= weapons.len) {
                        $panic();
                      }
                      _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, weapons.buf[0], new _M0DTP35azhzx4mk483sim8Mutation6Remove(_M0DTP35azhzx4mk483sim11DeathReason7Unknown__));
                    }
                  } else {
                    if (boats.len === 1 && obstacles.len === 1) {
                      if (0 >= boats.len) {
                        $panic();
                      }
                      const _tmp$2442 = boats.buf[0].transform.position;
                      if (0 >= obstacles.len) {
                        $panic();
                      }
                      const pos_diff = _M0MP35azhzx4mk486common4Vec219normalize__or__zero(_M0IP35azhzx4mk486common4Vec2PB3Sub3sub(_tmp$2442, obstacles.buf[0].transform.position));
                      const _tmp$2443 = Math.fround(6);
                      if (0 >= boats.len) {
                        $panic();
                      }
                      const _p$138 = _M0MP35azhzx4mk486common5Angle7to__vec(boats.buf[0].transform.direction);
                      const impulse = _M0MP35azhzx4mk486common8Velocity16clamp__magnitude(_M0MP35azhzx4mk486common8Velocity9from__mps(Math.fround(_tmp$2443 * Math.fround(Math.fround(pos_diff.x * _p$138.x) + Math.fround(pos_diff.y * _p$138.y)))), _M0MP35azhzx4mk486common8Velocity9from__mps(Math.fround(30)));
                      if (0 >= boats.len) {
                        $panic();
                      }
                      const _tmp$2444 = boats.buf[0];
                      if (0 >= obstacles.len) {
                        $panic();
                      }
                      _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, _tmp$2444, new _M0DTP35azhzx4mk483sim8Mutation20CollidedWithObstacle(impulse, obstacles.buf[0].entity_type));
                    } else {
                      if (collectibles.len === 1 && obstacles.len === 1) {
                        if (0 >= obstacles.len) {
                          $panic();
                        }
                        const _bind$116 = obstacles.buf[0].entity_type;
                        if (_bind$116 === 61) {
                          if (0 >= collectibles.len) {
                            $panic();
                          }
                          const _bind$117 = collectibles.buf[0].player;
                          if (_bind$117 === undefined) {
                          } else {
                            if (_M0MP35azhzx4mk483sim3Rng9gen__bool(self.rng, Math.fround(0.1))) {
                              if (0 >= obstacles.len) {
                                $panic();
                              }
                              _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, obstacles.buf[0], _M0DTP35azhzx4mk483sim8Mutation9UpgradeHq__);
                            }
                            if (0 >= collectibles.len) {
                              $panic();
                            }
                            _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, collectibles.buf[0], new _M0DTP35azhzx4mk483sim8Mutation6Remove(_M0DTP35azhzx4mk483sim11DeathReason7Unknown__));
                          }
                        }
                      } else {
                        if (boats.len === 1 && decoys.len === 1) {
                        } else {
                          _L$3: {
                            _L$4: {
                              if (weapons.len === 1) {
                                if (collectibles.len === 1) {
                                  if (0 >= collectibles.len) {
                                    $panic();
                                  }
                                  const _bind$116 = collectibles.buf[0].entity_type;
                                  if (_bind$116 === 54) {
                                  } else {
                                    if (0 >= weapons.len) {
                                      $panic();
                                    }
                                    const _bind$117 = _M0MP35azhzx4mk483sim6Entity4data(weapons.buf[0]).sub_kind;
                                    let _tmp$2442;
                                    if (_bind$117 === 31) {
                                      _tmp$2442 = true;
                                    } else {
                                      _tmp$2442 = false;
                                    }
                                    if (!_tmp$2442) {
                                    } else {
                                      break _L$4;
                                    }
                                  }
                                } else {
                                  break _L$4;
                                }
                              } else {
                                break _L$4;
                              }
                              break _L$3;
                            }
                            if (!friendly) {
                              let _bind_buf$279 = [_entity, _other_entity];
                              let _bind_len$279 = 2;
                              const _bind$116 = _bind_len$279;
                              const _bind$117 = _bind_buf$279;
                              let _tmp$2442 = 0;
                              while (true) {
                                const _$3 = _tmp$2442;
                                if (_$3 < _bind$116) {
                                  const e = _bind$117[_$3];
                                  const _bind$118 = _M0MP35azhzx4mk483sim6Entity4data(e).kind;
                                  if (_bind$118 === 4) {
                                  } else {
                                    const _bind$119 = _M0MP35azhzx4mk483sim6Entity4data(e).kind;
                                    if (_bind$119 === 1) {
                                      $panic("boat should be removed very intentionally");
                                    } else {
                                      _M0MP35azhzx4mk483sim5World15physics__radiusN6mutateS4798(_env, e, new _M0DTP35azhzx4mk483sim8Mutation6Remove(_M0DTP35azhzx4mk483sim11DeathReason7Unknown__));
                                    }
                                  }
                                  _tmp$2442 = _$3 + 1 | 0;
                                  continue;
                                } else {
                                  break;
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
              break _L$2;
            }
            _tmp$2441 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break _L;
      }
      _tmp$2440 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array8sort__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(mutations, _M0FP35azhzx4mk483sim15sort__mutations);
  let skip = undefined;
  let i = 0;
  while (true) {
    if (i < mutations.len) {
      const _bind$111 = i;
      if (_bind$111 < 0 || _bind$111 >= mutations.len) {
        $panic();
      }
      const entry = mutations.buf[_bind$111];
      let next_is_same_type;
      if ((i + 1 | 0) < mutations.len) {
        let _tmp$2441;
        const _bind$112 = i + 1 | 0;
        if (_bind$112 < 0 || _bind$112 >= mutations.len) {
          $panic();
        }
        if (_M0IP35azhzx4mk483sim11EntityIndexPB2Eq5equal(mutations.buf[_bind$112].index, entry.index)) {
          const _bind$113 = i + 1 | 0;
          if (_bind$113 < 0 || _bind$113 >= mutations.len) {
            $panic();
          }
          _tmp$2441 = _M0FP35azhzx4mk483sim20same__mutation__type(mutations.buf[_bind$113].mutation, entry.mutation);
        } else {
          _tmp$2441 = false;
        }
        next_is_same_type = _tmp$2441;
      } else {
        next_is_same_type = false;
      }
      const _bind$112 = skip;
      let _tmp$2441;
      if (_bind$112 === undefined) {
        _tmp$2441 = false;
      } else {
        const _Some = _bind$112;
        const _idx = _Some;
        _tmp$2441 = _M0IP35azhzx4mk483sim11EntityIndexPB2Eq5equal(_idx, entry.index);
      }
      if (!_tmp$2441) {
        if (_M0MP35azhzx4mk483sim8Mutation5apply(entry.mutation, self, entry.index, delta, !next_is_same_type)) {
          skip = entry.index;
        }
      }
      i = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP35azhzx4mk483sim20strict__area__border(entity_type) {
  const _bind$108 = _M0MP35azhzx4mk486common10EntityType4data(entity_type).sub_kind;
  if (_bind$108 === 8) {
    return _M0FP35azhzx4mk483sim20strict__area__borderN6constrS5008;
  } else {
    const _bind$109 = _M0MP35azhzx4mk486common10EntityType4data(entity_type).sub_kind;
    if (_bind$109 === 11) {
      return _M0FP35azhzx4mk483sim20strict__area__borderN6constrS5010;
    } else {
      return undefined;
    }
  }
}
function _M0FP35azhzx4mk483sim34clamp__y__to__strict__area__border(entity_type, y) {
  const _bind$108 = _M0FP35azhzx4mk483sim20strict__area__border(entity_type);
  if (_bind$108 === undefined) {
    return y;
  } else {
    const _Some = _bind$108;
    const _x = _Some;
    const _height = _x._0;
    const _above = _x._1;
    return _above ? _M0MPC15float5Float3min(y, _height) : _M0MPC15float5Float3max(y, _height);
  }
}
function _M0FP35azhzx4mk483sim34distance__to__strict__area__border(entity_type, position) {
  const _bind$108 = _M0FP35azhzx4mk483sim20strict__area__border(entity_type);
  if (_bind$108 === undefined) {
    return _M0DTPC16option6OptionGfE4None__;
  } else {
    const _Some = _bind$108;
    const _x = _Some;
    const _height = _x._0;
    const _above = _x._1;
    return _above ? new _M0DTPC16option6OptionGfE4Some(Math.fround(_height - position.y)) : new _M0DTPC16option6OptionGfE4Some(Math.fround(position.y - _height));
  }
}
function _M0FP35azhzx4mk483sim21outside__strict__area(entity_type, position) {
  const _bind$108 = _M0FP35azhzx4mk483sim34distance__to__strict__area__border(entity_type, position);
  if (_bind$108.$tag === 1) {
    const _Some = _bind$108;
    const _d = _Some._0;
    return _d < Math.fround(0);
  } else {
    return false;
  }
}
function _M0FP35azhzx4mk483sim28strict__area__border__normal(entity_type) {
  const _bind$108 = _M0FP35azhzx4mk483sim20strict__area__border(entity_type);
  if (_bind$108 === undefined) {
    return undefined;
  } else {
    const _Some = _bind$108;
    const _x = _Some;
    const _above = _x._1;
    return _above ? _M0MP35azhzx4mk486common4Vec23new(Math.fround(0), Math.fround(-1)) : _M0MP35azhzx4mk486common4Vec23new(Math.fround(0), Math.fround(1));
  }
}
function _M0MP35azhzx4mk483sim8Entities12move__sector(self, index) {
  const sector_id = index.sector;
  const i = index.index;
  const sector = _M0MP35azhzx4mk483sim8Entities11get__sector(self, sector_id);
  const last = sector.entities.len - 1 | 0;
  let _tmp$2440;
  if (i !== last) {
    const _bind$108 = sector.entities;
    if (last < 0 || last >= _bind$108.len) {
      $panic();
    }
    _tmp$2440 = _M0MP35azhzx4mk483sim6Entity8is__boat(_bind$108.buf[last]);
  } else {
    _tmp$2440 = false;
  }
  if (_tmp$2440) {
    const _bind$108 = sector.entities;
    if (last < 0 || last >= _bind$108.len) {
      $panic();
    }
    _M0MP35azhzx4mk483sim6Entity10set__index(_bind$108.buf[last], index);
  }
  const entity = _M0FP35azhzx4mk483sim19array__swap__removeGRP35azhzx4mk483sim6EntityE(sector.entities, i);
  const new_sector_id = _M0FP35azhzx4mk483sim26sector__id__from__position(entity.transform.position);
  const new_sector = _M0MP35azhzx4mk483sim8Entities11get__sector(self, new_sector_id);
  if (_M0MP35azhzx4mk483sim6Entity8is__boat(entity)) {
    _M0MP35azhzx4mk483sim6Entity10set__index(entity, new _M0TP35azhzx4mk483sim11EntityIndex(new_sector_id, new_sector.entities.len));
  }
  _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(new_sector.entities, entity);
}
function _M0MP35azhzx4mk483sim15EntityExtension16altitude__target(self) {
  let _tmp$2440;
  if (self.submerge) {
    const _p$138 = self.submerge_delay;
    _tmp$2440 = _p$138 === _M0FP35azhzx4mk486common11ticks__zero;
  } else {
    _tmp$2440 = false;
  }
  if (_tmp$2440) {
    return _M0FP35azhzx4mk486common13altitude__min;
  } else {
    return _M0FP35azhzx4mk486common14altitude__zero;
  }
}
function _M0MP35azhzx4mk483sim15EntityExtension15update__tickers(self, delta) {
  self.submerge_delay = _M0MP35azhzx4mk486common5Ticks15saturating__sub(self.submerge_delay, delta);
  self.deactivate_delay = _M0MP35azhzx4mk486common5Ticks15saturating__sub(self.deactivate_delay, delta);
  self.spawn_protection_remaining = _M0MP35azhzx4mk486common5Ticks15saturating__sub(self.spawn_protection_remaining, delta);
}
function _M0MP35azhzx4mk483sim11EntityIndex7changed(self, entity) {
  return _M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk483sim8SectorIdE(self.sector, _M0FP35azhzx4mk483sim26sector__id__from__position(entity.transform.position));
}
function _M0MP35azhzx4mk483sim3Rng15gen__range__f32(self, low, high) {
  return Math.fround(low + Math.fround(_M0MP35azhzx4mk483sim3Rng9next__f32(self) * Math.fround(high - low)));
}
function _M0MP35azhzx4mk483sim5World7physics(self, delta) {
  const delta_seconds = Math.fround(Math.fround(delta) * Math.fround(0.1));
  const border_radius = self.radius;
  const border_radius_squared = Math.fround(self.radius * self.radius);
  const terrain = self.terrain;
  const terrain_mutations = new _M0TPB5ArrayGURP35azhzx4mk486common15TerrainMutationORP35azhzx4mk483sim11EntityIndexEE([], 0);
  const barrel_spawns = new _M0TPB5ArrayGRP35azhzx4mk486common4Vec2E([], 0);
  const reset_flags = new _M0TPB5ArrayGRP35azhzx4mk483sim11PlayerTupleE([], 0);
  const fates = new _M0TPB5ArrayGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE([], 0);
  const _bind$108 = _M0MP35azhzx4mk483sim8Entities9iter__all(self.entities);
  const _bind$109 = _bind$108.len;
  const _bind$110 = _bind$108.buf;
  let _tmp$2440 = 0;
  while (true) {
    const _ = _tmp$2440;
    if (_ < _bind$109) {
      const entry = _bind$110[_];
      _L: {
        const _index = entry._0;
        const _entity = entry._1;
        const data = _M0MP35azhzx4mk483sim6Entity4data(_entity);
        if (_M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk486common5TicksE(data.lifespan, _M0FP35azhzx4mk486common11ticks__zero)) {
          _entity.ticks = _M0MP35azhzx4mk486common5Ticks15saturating__add(_entity.ticks, delta);
          if (_M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common5TicksE(_entity.ticks, data.lifespan)) {
            const _bind$111 = _entity.entity_type;
            if (_bind$111 === 60) {
              if (_entity.transform.position.y > Math.fround(1250) || _M0MP35azhzx4mk483sim3Rng9gen__bool(self.rng, Math.fround(0.25))) {
                _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(fates, { _0: _index, _1: new _M0DTP35azhzx4mk483sim4Fate6Remove(_M0DTP35azhzx4mk483sim11DeathReason7Unknown__) });
              } else {
                _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(fates, { _0: _index, _1: _M0DTP35azhzx4mk483sim4Fate11DowngradeHq__ });
              }
            } else {
              _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(fates, { _0: _index, _1: new _M0DTP35azhzx4mk483sim4Fate6Remove(_M0DTP35azhzx4mk483sim11DeathReason7Unknown__) });
            }
            break _L;
          }
        }
        const _bind$111 = _entity.player;
        if (_bind$111 === undefined) {
        } else {
          const _Some = _bind$111;
          const _tuple = _Some;
          const player = _tuple.player;
          if (data.limited && (player.flags.upgraded || !_M0MP35azhzx4mk483sim6Status9is__alive(player.status)) || player.flags.left_game) {
            _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(fates, { _0: _index, _1: new _M0DTP35azhzx4mk483sim4Fate6Remove(_M0DTP35azhzx4mk483sim11DeathReason7Unknown__) });
            break _L;
          }
        }
        const _p$138 = data.speed;
        let max_speed = Math.fround(Math.fround(_p$138) * Math.fround(0.03125));
        let repair_eligible = true;
        const _bind$112 = data.kind;
        if (_bind$112 === 0) {
          const _bind$113 = _entity.player;
          let position_diff;
          if (_bind$113 === undefined) {
            position_diff = _M0MP35azhzx4mk486common4Vec24zeroN6recordS3332;
          } else {
            const _Some = _bind$113;
            const _tuple = _Some;
            _L$2: {
              _L$3: {
                const _bind$114 = _tuple.player.status;
                if (_bind$114.$tag === 0) {
                  const _Alive = _bind$114;
                  const _x = _Alive._1;
                  if (_x === undefined) {
                    break _L$3;
                  } else {
                    const _Some$2 = _x;
                    const _aim = _Some$2;
                    position_diff = _M0IP35azhzx4mk486common4Vec2PB3Sub3sub(_aim, _entity.transform.position);
                  }
                } else {
                  break _L$3;
                }
                break _L$2;
              }
              position_diff = _M0MP35azhzx4mk486common4Vec24zeroN6recordS3332;
            }
          }
          _entity.guidance.direction_target = _M0IP35azhzx4mk486common5AnglePB3Add3add(_M0MP35azhzx4mk486common5Angle9from__vec(position_diff), _M0MP35azhzx4mk486common5Angle13from__radians(Math.fround(Math.fround(Math.fround(_M0MP35azhzx4mk483sim6Entity4hash(_entity) - Math.fround(0.5)) * Math.fround(3.1415927)) * Math.fround(0.25))));
          const distance_squared = Math.fround(Math.fround(position_diff.x * position_diff.x) + Math.fround(position_diff.y * position_diff.y));
          const angle_deviation = _M0MP35azhzx4mk486common5Angle3abs(_M0IP35azhzx4mk486common5AnglePB3Sub3sub(_entity.transform.direction, _entity.guidance.direction_target));
          const _bind$114 = data.sub_kind;
          if (_bind$114 === 9) {
            if (_M0IP016_24default__implPB7Compare2ltGRP35azhzx4mk486common5AngleE(angle_deviation, _M0MP35azhzx4mk486common5Angle13from__degrees(Math.fround(80)))) {
              max_speed = Math.fround(max_speed * _M0FP35azhzx4mk486common11map__ranges(distance_squared, Math.fround(5), Math.fround(6400), Math.fround(0), Math.fround(1), true));
            } else {
              max_speed = Math.fround(0);
            }
          } else {
            const _bind$115 = data.sub_kind;
            if (_bind$115 === 20) {
              if (distance_squared < Math.fround(2500) && _M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common5AngleE(angle_deviation, _M0MP35azhzx4mk486common5Angle13from__degrees(Math.fround(30)))) {
                max_speed = _M0MPC15float5Float3min(max_speed, Math.fround(30));
              }
            }
          }
          _M0MP35azhzx4mk483sim6Entity23apply__altitude__target(_entity, terrain, undefined, Math.fround(4), delta);
        } else {
          _L$2: {
            _L$3: {
              const _bind$113 = data.kind;
              switch (_bind$113) {
                case 2: {
                  break _L$3;
                }
                case 6: {
                  break _L$3;
                }
                case 3: {
                  break _L$3;
                }
                default: {
                  const _bind$114 = data.kind;
                  if (_bind$114 === 1) {
                    const _bind$115 = _entity.player;
                    let altitude_target;
                    if (_bind$115 === undefined) {
                      altitude_target = undefined;
                    } else {
                      const _Some = _bind$115;
                      const _tuple = _Some;
                      altitude_target = _M0MP35azhzx4mk483sim15EntityExtension16altitude__target(_tuple.extension);
                    }
                    _M0MP35azhzx4mk483sim6Entity23apply__altitude__target(_entity, terrain, altitude_target, Math.fround(2), delta);
                    const _bind$116 = _entity.player;
                    if (_bind$116 === undefined) {
                    } else {
                      const _Some = _bind$116;
                      const _tuple3 = _Some;
                      if (_M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk483sim5FlagsE(_tuple3.player.flags, _M0MP35azhzx4mk483sim5Flags7default())) {
                        _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(reset_flags, _tuple3);
                      }
                    }
                  } else {
                    const _bind$115 = data.kind;
                    if (_bind$115 === 4) {
                      const _bind$116 = _entity.entity_type;
                      let rate;
                      if (_bind$116 === 61) {
                        rate = Math.fround(Math.fround(1) / Math.fround(4));
                      } else {
                        const _bind$117 = _entity.entity_type;
                        if (_bind$117 === 60) {
                          rate = Math.fround(Math.fround(2) / Math.fround(4));
                        } else {
                          rate = Math.fround(0);
                        }
                      }
                      if (_M0MP35azhzx4mk483sim3Rng9gen__bool(self.rng, Math.fround(Math.fround(1) - _M0FPC14math4powf(Math.fround(Math.fround(1) - rate), delta_seconds)))) {
                        _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(barrel_spawns, _entity.transform.position);
                      }
                    }
                  }
                }
              }
              break _L$2;
            }
            const altitude_change = _M0MP35azhzx4mk483sim6Entity23apply__altitude__target(_entity, terrain, undefined, Math.fround(3), delta);
            if (_M0MP35azhzx4mk486common8Altitude13is__submerged(_entity.altitude)) {
              _L$4: {
                _L$5: {
                  const _bind$113 = data.sub_kind;
                  switch (_bind$113) {
                    case 16: {
                      break _L$5;
                    }
                    case 22: {
                      break _L$5;
                    }
                    case 23: {
                      break _L$5;
                    }
                    case 24: {
                      break _L$5;
                    }
                    default: {
                      const _bind$114 = data.sub_kind;
                      if (_bind$114 === 14) {
                        const _bind$115 = _entity.player;
                        if (_bind$115 === undefined) {
                        } else {
                          const _Some = _bind$115;
                          const _tuple2 = _Some;
                          if (_tuple2.player.flags.left_populated_team) {
                            _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(fates, { _0: _index, _1: new _M0DTP35azhzx4mk483sim4Fate6Remove(_M0DTP35azhzx4mk483sim11DeathReason7Unknown__) });
                            break _L;
                          }
                        }
                      }
                    }
                  }
                  break _L$4;
                }
                max_speed = Math.fround(0.5);
                if (_M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk486common5TicksE(data.lifespan, _M0FP35azhzx4mk486common11ticks__zero) && _M0IP016_24default__implPB7Compare2gtGRP35azhzx4mk486common8AltitudeE(altitude_change, _M0FP35azhzx4mk486common14altitude__zero)) {
                  _entity.ticks = _M0MP35azhzx4mk486common5Ticks15saturating__sub(_entity.ticks, delta);
                }
              }
            }
          }
        }
        _M0MP35azhzx4mk486common9Transform15apply__guidance(_entity.transform, data, _entity.guidance, max_speed, delta_seconds);
        _M0MP35azhzx4mk486common9Transform14do__kinematics(_entity.transform, delta_seconds);
        const arctic = _entity.transform.position.y >= Math.fround(1250);
        const collision = _M0MP35azhzx4mk483sim6Entity23collides__with__terrain(_entity, terrain, delta_seconds);
        if (collision === undefined) {
          const _bind$113 = data.kind;
          if (_bind$113 === 1) {
            if (!arctic) {
              const _bind$114 = _M0MP35azhzx4mk486common7Terrain6sample(terrain, _entity.transform.position);
              let terrain_sample;
              if (_bind$114 === undefined) {
                terrain_sample = _M0FP35azhzx4mk486common13altitude__min;
              } else {
                const _Some = _bind$114;
                terrain_sample = _Some;
              }
              const below_keel = _M0IP35azhzx4mk486common8AltitudePB3Sub3sub(_M0IP35azhzx4mk486common8AltitudePB3Sub3sub(_entity.altitude, terrain_sample), data.draft);
              if (_M0IP016_24default__implPB7Compare2ltGRP35azhzx4mk486common8AltitudeE(below_keel, _M0FP35azhzx4mk486common14altitude__zero)) {
                repair_eligible = false;
                const speed_factor = _M0FP35azhzx4mk486common11map__ranges(Math.fround(Math.fround(below_keel) * Math.fround(2)), Math.fround(-5), Math.fround(0), Math.fround(0.6), Math.fround(1), true);
                _entity.transform.velocity = _M0MP35azhzx4mk486common8Velocity16clamp__magnitude(_entity.transform.velocity, _M0MP35azhzx4mk486common8Velocity9from__mps(Math.fround(max_speed * speed_factor)));
              }
            }
          }
        } else {
          const _Some = collision;
          const _c = _Some;
          const _bind$113 = data.kind;
          let _tmp$2441;
          if (_bind$113 === 1) {
            _tmp$2441 = true;
          } else {
            _tmp$2441 = false;
          }
          if (!_tmp$2441) {
            _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(fates, { _0: _index, _1: new _M0DTP35azhzx4mk483sim4Fate6Remove(_M0DTP35azhzx4mk483sim11DeathReason7Terrain__) });
            break _L;
          }
          const _bind$114 = data.sub_kind;
          let immune;
          if (_bind$114 === 10) {
            immune = true;
          } else {
            _L$2: {
              _L$3: {
                if (arctic) {
                  const _bind$115 = data.sub_kind;
                  if (_bind$115 === 11) {
                    immune = true;
                  } else {
                    break _L$3;
                  }
                } else {
                  break _L$3;
                }
                break _L$2;
              }
              if (!arctic) {
                const _bind$115 = data.sub_kind;
                let _tmp$2442;
                if (_bind$115 === 8) {
                  _tmp$2442 = true;
                } else {
                  _tmp$2442 = false;
                }
                immune = _tmp$2442;
              } else {
                immune = false;
              }
            }
          }
          if (!immune) {
            const delta_pos = _M0MP35azhzx4mk486common4Vec210mul__float(_M0IP35azhzx4mk486common4Vec2PB3Sub3sub(_c.average_position, _entity.transform.position), Math.fround(Math.fround(1) / data.length));
            const _p$139 = _M0MP35azhzx4mk486common5Angle7to__vec(_entity.transform.direction);
            const dot = Math.fround(Math.fround(_p$139.x * delta_pos.x) + Math.fround(_p$139.y * delta_pos.y));
            const push = _M0MP35azhzx4mk486common8Velocity9from__mps(Math.fround(dot * Math.fround(-150)));
            _entity.transform.velocity = _M0MP35azhzx4mk486common8Velocity16clamp__magnitude(_M0IP35azhzx4mk486common8VelocityPB3Add3add(_entity.transform.velocity, push), _M0MP35azhzx4mk486common8Velocity9from__mps(Math.fround(5)));
          } else {
            _entity.transform.velocity = _M0MP35azhzx4mk486common8Velocity16clamp__magnitude(_entity.transform.velocity, _M0MP35azhzx4mk486common8Velocity9from__mps(Math.fround(5)));
          }
          const _bind$115 = data.sub_kind;
          let _tmp$2442;
          switch (_bind$115) {
            case 10: {
              _tmp$2442 = true;
              break;
            }
            case 8: {
              _tmp$2442 = true;
              break;
            }
            default: {
              _tmp$2442 = false;
            }
          }
          if (!_tmp$2442) {
            let is_icebreaker;
            if (arctic) {
              const _bind$116 = data.sub_kind;
              let _tmp$2443;
              if (_bind$116 === 11) {
                _tmp$2443 = true;
              } else {
                _tmp$2443 = false;
              }
              is_icebreaker = _tmp$2443;
            } else {
              is_icebreaker = false;
            }
            const max_breakable = is_icebreaker ? _M0FP35azhzx4mk486common13altitude__max : _M0MP35azhzx4mk486common8Altitude10from__repr(0);
            if (_M0IP016_24default__implPB7Compare2geGRP35azhzx4mk486common8AltitudeE(_c.max_altitude, _M0MP35azhzx4mk486common8Altitude10from__repr(0)) && _M0IP016_24default__implPB7Compare2leGRP35azhzx4mk486common8AltitudeE(_c.max_altitude, max_breakable)) {
              const amount = is_icebreaker ? Math.fround(-60) : Math.fround(-20);
              _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(terrain_mutations, { _0: _M0MP35azhzx4mk486common15TerrainMutation11conditional(_c.highest_position, amount, _M0MP35azhzx4mk486common8Altitude10from__repr(0), max_breakable), _1: is_icebreaker ? _index : undefined });
            }
          }
          if (!immune) {
            repair_eligible = false;
            if (_M0MP35azhzx4mk483sim6Entity8kill__in(_entity, delta, _M0MP35azhzx4mk486common5Ticks10from__secs(Math.fround(4)))) {
              _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(fates, { _0: _index, _1: new _M0DTP35azhzx4mk483sim4Fate6Remove(_M0DTP35azhzx4mk483sim11DeathReason7Terrain__) });
              break _L;
            }
          }
        }
        const _p$139 = _entity.transform.position;
        const outside_border = Math.fround(Math.fround(_p$139.x * _p$139.x) + Math.fround(_p$139.y * _p$139.y)) > border_radius_squared;
        const outside_area = _M0FP35azhzx4mk483sim21outside__strict__area(_entity.entity_type, _entity.transform.position);
        if (outside_border || outside_area) {
          repair_eligible = false;
          let dead;
          const _bind$113 = data.kind;
          let _tmp$2441;
          if (_bind$113 === 1) {
            _tmp$2441 = true;
          } else {
            _tmp$2441 = false;
          }
          if (!_tmp$2441) {
            dead = true;
          } else {
            dead = _M0MP35azhzx4mk483sim6Entity8kill__in(_entity, delta, _M0MP35azhzx4mk486common5Ticks10from__secs(Math.fround(1)));
          }
          let normal = _M0MP35azhzx4mk486common4Vec24zeroN6recordS3332;
          if (outside_border) {
            const n = _M0MP35azhzx4mk486common4Vec219normalize__or__zero(_entity.transform.position);
            _entity.transform.position = _M0MP35azhzx4mk486common4Vec210mul__float(n, border_radius);
            normal = _M0IP35azhzx4mk486common4Vec2PB3Sub3sub(_M0MP35azhzx4mk486common4Vec24zeroN6recordS3332, n);
          }
          if (outside_area) {
            _entity.transform.position = _M0MP35azhzx4mk486common4Vec23new(_entity.transform.position.x, _M0FP35azhzx4mk483sim34clamp__y__to__strict__area__border(_entity.entity_type, _entity.transform.position.y));
            const _p$140 = _M0FP35azhzx4mk483sim28strict__area__border__normal(_entity.entity_type);
            let _tmp$2442;
            if (_p$140 === undefined) {
              _tmp$2442 = $panic();
            } else {
              const _p$141 = _p$140;
              _tmp$2442 = _p$141;
            }
            normal = _tmp$2442;
          }
          const _tmp$2442 = _entity.transform;
          const _tmp$2443 = Math.fround(10);
          const _p$140 = normal;
          const _p$141 = _M0MP35azhzx4mk486common5Angle7to__vec(_entity.transform.direction);
          _tmp$2442.velocity = _M0MP35azhzx4mk486common8Velocity9from__mps(Math.fround(_tmp$2443 * Math.fround(Math.fround(_p$140.x * _p$141.x) + Math.fround(_p$140.y * _p$141.y))));
          if (dead) {
            _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(fates, { _0: _index, _1: new _M0DTP35azhzx4mk483sim4Fate6Remove(_M0DTP35azhzx4mk483sim11DeathReason6Border__) });
            break _L;
          }
        }
        const _bind$113 = data.kind;
        if (_bind$113 === 1) {
          _M0MP35azhzx4mk483sim6Entity19update__turret__aim(_entity, delta_seconds);
          _M0MP35azhzx4mk483sim6Entity6reload(_entity, delta);
          _M0MP35azhzx4mk483sim15EntityExtension15update__tickers(_M0MP35azhzx4mk483sim6Entity9extension(_entity), delta);
          if (repair_eligible) {
            const repair_amount = data.length > Math.fround(200) ? Math.fround(3) : data.length > Math.fround(100) ? Math.fround(2) : Math.fround(1);
            _M0MP35azhzx4mk483sim6Entity6repair(_entity, _M0MP35azhzx4mk486common5Ticks10mul__float(delta, repair_amount));
          }
          const _bind$114 = data.sub_kind;
          if (_bind$114 === 8) {
            _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(terrain_mutations, { _0: _M0MP35azhzx4mk486common15TerrainMutation6simple(_entity.transform.position, Math.fround(-17.5)), _1: undefined });
          }
        }
        if (_M0MP35azhzx4mk483sim11EntityIndex7changed(_index, _entity)) {
          _M0MPC15array5Array4pushGRP35azhzx4mk483sim6EntityE(fates, { _0: _index, _1: _M0DTP35azhzx4mk483sim4Fate10MoveSector__ });
        }
        break _L;
      }
      _tmp$2440 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$111 = terrain_mutations.len;
  const _bind$112 = terrain_mutations.buf;
  let _tmp$2441 = 0;
  while (true) {
    const _ = _tmp$2441;
    if (_ < _bind$111) {
      const entry = _bind$112[_];
      const _mutation = entry._0;
      const _award_entity_index = entry._1;
      const _bind$113 = _M0MP35azhzx4mk486common7Terrain6modify(self.terrain, _mutation);
      if (_bind$113 === -1) {
      } else {
        const _Some = _bind$113;
        const _x = _Some;
        if (_x === true) {
          if (_award_entity_index === undefined) {
          } else {
            const _Some$2 = _award_entity_index;
            const _index = _Some$2;
            const entity = _M0MP35azhzx4mk483sim8Entities5index(self.entities, _index);
            const _bind$114 = entity.player;
            if (_bind$114 === undefined) {
            } else {
              const _Some$3 = _bind$114;
              const _tuple = _Some$3;
              const _bind$115 = _tuple.player;
              _bind$115.score = _bind$115.score + 1 | 0;
            }
          }
        }
      }
      _tmp$2441 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$113 = barrel_spawns.len;
  const _bind$114 = barrel_spawns.buf;
  let _tmp$2442 = 0;
  while (true) {
    const _ = _tmp$2442;
    if (_ < _bind$113) {
      const position_in = _bind$114[_];
      const position = _M0IP35azhzx4mk486common4Vec2PB3Add3add(position_in, _M0MP35azhzx4mk486common4Vec210mul__float(_M0MP35azhzx4mk486common5Angle7to__vec(_M0MP35azhzx4mk483sim3Rng11next__angle(self.rng)), _M0MP35azhzx4mk483sim3Rng15gen__range__f32(self.rng, Math.fround(_M0MP35azhzx4mk483sim5World7physicsN14barrel__radiusS5057 / Math.fround(2)), _M0MP35azhzx4mk483sim5World7physicsN14barrel__radiusS5057)));
      const direction = _M0MP35azhzx4mk483sim3Rng11next__angle(self.rng);
      const velocity = _M0MP35azhzx4mk486common8Velocity9from__mps(_M0MP35azhzx4mk483sim3Rng15gen__range__f32(self.rng, Math.fround(10), Math.fround(20)));
      _M0MP35azhzx4mk483sim5World13spawn__static(self, 53, position, direction, velocity, _M0FP35azhzx4mk486common11ticks__zero);
      _tmp$2442 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array8sort__byGURP35azhzx4mk483sim11EntityIndexRP35azhzx4mk483sim4FateEE(fates, (a, b) => {
    const _p$138 = b._0;
    const _tmp$2443 = ((Math.imul(Math.imul(_p$138.sector.x, 32) | 0, 65536) | 0) + (Math.imul(_p$138.sector.y, 65536) | 0) | 0) + _p$138.index | 0;
    const _p$139 = a._0;
    return _tmp$2443 - (((Math.imul(Math.imul(_p$139.sector.x, 32) | 0, 65536) | 0) + (Math.imul(_p$139.sector.y, 65536) | 0) | 0) + _p$139.index | 0) | 0;
  });
  const _bind$115 = fates.len;
  const _bind$116 = fates.buf;
  let _tmp$2443 = 0;
  while (true) {
    const _ = _tmp$2443;
    if (_ < _bind$115) {
      const entry = _bind$116[_];
      const _index = entry._0;
      const _fate = entry._1;
      switch (_fate.$tag) {
        case 0: {
          const _Remove = _fate;
          const _reason = _Remove._0;
          _M0MP35azhzx4mk483sim5World6remove(self, _index, _reason);
          break;
        }
        case 1: {
          _M0MP35azhzx4mk483sim8Entities12move__sector(self.entities, _index);
          break;
        }
        default: {
          const entity = _M0MP35azhzx4mk483sim8Entities5index(self.entities, _index);
          entity.ticks = _M0FP35azhzx4mk486common11ticks__zero;
          _M0MP35azhzx4mk483sim6Entity20change__entity__type(entity, 61, self.arena, false);
        }
      }
      _tmp$2443 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$117 = reset_flags.len;
  const _bind$118 = reset_flags.buf;
  let _tmp$2444 = 0;
  while (true) {
    const _ = _tmp$2444;
    if (_ < _bind$117) {
      const tuple = _bind$118[_];
      tuple.player.flags = _M0MP35azhzx4mk483sim5Flags7default();
      _tmp$2444 = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP35azhzx4mk483sim15PlayerTupleRepo3get(self, player_id) {
  return _M0MPB3Map3getGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self.players, player_id);
}
function _M0FP35azhzx4mk483sim15is__finite__vec(v) {
  const _p$138 = v.x;
  if (_p$138 >= _M0FPC15float10min__value && _p$138 <= _M0FPC15float10max__value) {
    const _p$139 = v.y;
    return _p$139 >= _M0FPC15float10min__value && _p$139 <= _M0FPC15float10max__value;
  } else {
    return false;
  }
}
function _M0MP35azhzx4mk483sim15EntityExtension11set__active(self, active) {
  if (!active && self.active) {
    self.deactivate_delay = _M0MP35azhzx4mk486common5Ticks10from__repr(5);
  }
  self.active = active;
}
function _M0MP35azhzx4mk483sim15EntityExtension13set__submerge(self, submerge) {
  if (submerge && !self.submerge) {
    self.submerge_delay = _M0MP35azhzx4mk486common5Ticks10from__repr(8);
  }
  self.submerge = submerge;
}
function _M0FP35azhzx4mk483sim15aim__target__of(tuple) {
  const _bind$108 = tuple.player.status;
  if (_bind$108.$tag === 0) {
    const _Alive = _bind$108;
    return _Alive._1;
  } else {
    return undefined;
  }
}
function _M0FP35azhzx4mk483sim16clamp__to__range(center, target, range, cutoff_range) {
  const delta = _M0IP35azhzx4mk486common4Vec2PB3Sub3sub(target, center);
  return Math.fround(Math.fround(delta.x * delta.x) + Math.fround(delta.y * delta.y)) > Math.fround(cutoff_range * cutoff_range) ? _M0FP35azhzx4mk483sim16clamp__to__rangeN6constrS5206 : new _M0DTP35azhzx4mk483sim11RangeResult2Ok(_M0IP35azhzx4mk486common4Vec2PB3Add3add(center, _M0MP35azhzx4mk486common4Vec218clamp__length__max(delta, range)));
}
function _M0MP35azhzx4mk483sim6Entity17consume__armament(self, index) {
  const _tmp$2440 = _M0MP35azhzx4mk483sim6Entity4data(self).armaments;
  const a = index >>> 0 < _tmp$2440.length ? _tmp$2440[index] : $oob();
  let reload;
  if (_M0MP35azhzx4mk486common10EntityType4data(a.entity_type).limited) {
    reload = _M0FP35azhzx4mk486common10ticks__max;
  } else {
    const _p$138 = a.reload_override;
    if (_p$138 === undefined) {
      reload = _M0MP35azhzx4mk486common10EntityType4data(a.entity_type).reload;
    } else {
      const _p$139 = _p$138;
      reload = _p$139;
    }
  }
  const _bind$108 = _M0MP35azhzx4mk483sim6Entity9extension(self).reloads;
  if (index < 0 || index >= _bind$108.len) {
    $panic();
  }
  _bind$108.buf[index] = reload;
}
function _M0MP35azhzx4mk483sim5World11apply__fire(self, tuple, armament_index_in) {
  const player = tuple.player;
  if (player.flags.left_game) {
    return _M0MP35azhzx4mk483sim5World11apply__fireN6constrS5217;
  }
  const _bind$108 = player.status;
  if (_bind$108.$tag === 0) {
    const _Alive = _bind$108;
    const _entity_index = _Alive._0;
    if (player.flags.upgraded) {
      return _M0MP35azhzx4mk483sim5World11apply__fireN6constrS5218;
    }
    const entity = _M0MP35azhzx4mk483sim8Entities5index(self.entities, _entity_index);
    const data = _M0MP35azhzx4mk483sim6Entity4data(entity);
    if (armament_index_in < 0 || armament_index_in >= data.armaments.length) {
      return _M0MP35azhzx4mk483sim5World11apply__fireN6constrS5219;
    }
    const _bind$109 = _M0MP35azhzx4mk483sim6Entity9extension(entity).reloads;
    if (armament_index_in < 0 || armament_index_in >= _bind$109.len) {
      $panic();
    }
    if (_M0IP016_24default__implPB2Eq10not__equalGRP35azhzx4mk486common5TicksE(_bind$109.buf[armament_index_in], _M0FP35azhzx4mk486common11ticks__zero)) {
      return _M0MP35azhzx4mk483sim5World11apply__fireN6constrS5220;
    }
    const _tmp$2440 = data.armaments;
    const armament = armament_index_in >>> 0 < _tmp$2440.length ? _tmp$2440[armament_index_in] : $oob();
    const armament_entity_data = _M0MP35azhzx4mk486common10EntityType4data(armament.entity_type);
    if (_M0MP35azhzx4mk486common8Altitude13is__submerged(entity.altitude)) {
      if (!armament_entity_data.override_can_fire_underwater) {
        _L: {
          _L$2: {
            const _bind$110 = data.sub_kind;
            let _tmp$2441;
            if (_bind$110 === 29) {
              _tmp$2441 = true;
            } else {
              _tmp$2441 = false;
            }
            if (!_tmp$2441) {
              break _L$2;
            } else {
              const _bind$111 = armament_entity_data.kind;
              if (_bind$111 === 0) {
                break _L$2;
              } else {
                _L$3: {
                  _L$4: {
                    const _bind$112 = armament_entity_data.sub_kind;
                    switch (_bind$112) {
                      case 26: {
                        break _L$4;
                      }
                      case 24: {
                        break _L$4;
                      }
                    }
                    break _L$3;
                  }
                  break _L$2;
                }
              }
            }
            break _L;
          }
          return _M0MP35azhzx4mk483sim5World11apply__fireN6constrS5221;
        }
      }
    }
    const _bind$110 = armament.turret;
    if (_bind$110 === undefined) {
    } else {
      const _Some = _bind$110;
      const _turret_index = _Some;
      const _bind$111 = _M0MP35azhzx4mk483sim6Entity9extension(entity).turrets;
      if (_turret_index < 0 || _turret_index >= _bind$111.len) {
        $panic();
      }
      const turret_angle = _bind$111.buf[_turret_index];
      const _tmp$2441 = data.turrets;
      const turret = _turret_index >>> 0 < _tmp$2441.length ? _tmp$2441[_turret_index] : $oob();
      if (!_M0MP35azhzx4mk486common6Turret15within__azimuth(turret, turret_angle)) {
        return _M0MP35azhzx4mk483sim5World11apply__fireN6constrS5222;
      }
    }
    const _tmp$2441 = entity.transform;
    const _bind$111 = _M0FP35azhzx4mk483sim12clone__arrayGRP35azhzx4mk486common5AngleE(_M0MP35azhzx4mk483sim6Entity9extension(entity).turrets);
    const armament_transform = _M0IP35azhzx4mk486common9TransformPB3Add3add(_tmp$2441, _M0MP35azhzx4mk486common10EntityData19armament__transform(data, _M0MPC15array10FixedArray11from__arrayGRP35azhzx4mk486common5AngleE(new _M0TPB9ArrayViewGRP35azhzx4mk486common5AngleE(_bind$111.buf, 0, _bind$111.len)), armament_index_in));
    const _bind$112 = armament_entity_data.sub_kind;
    if (_bind$112 === 4) {
      _L: {
        _L$2: {
          const _bind$113 = player.status;
          if (_bind$113.$tag === 0) {
            const _Alive$2 = _bind$113;
            const _x = _Alive$2._1;
            if (_x === undefined) {
              break _L$2;
            } else {
              const _Some = _x;
              const _target = _Some;
              const clamped_target = _M0MP35azhzx4mk486common4Vec23new(_target.x, _M0MPC15float5Float3min(_target.y, Math.fround(Math.fround(1250) - Math.fround(Math.fround(2) * Math.fround(25)))));
              const depositor = armament_transform.position;
              const _bind$114 = _M0FP35azhzx4mk483sim16clamp__to__range(depositor, clamped_target, _M0MP35azhzx4mk483sim5World11apply__fireN16depositor__rangeS5226, Math.fround(_M0MP35azhzx4mk483sim5World11apply__fireN16depositor__rangeS5226 * Math.fround(2)));
              if (_bind$114.$tag === 0) {
                const _Ok = _bind$114;
                const _pos = _Ok._0;
                _M0MP35azhzx4mk486common7Terrain6modify(self.terrain, _M0MP35azhzx4mk486common15TerrainMutation6simple(_pos, Math.fround(60)));
              } else {
                const _Err = _bind$114;
                const _err = _Err._0;
                return _err;
              }
            }
          } else {
            break _L$2;
          }
          break _L;
        }
        return _M0MP35azhzx4mk483sim5World11apply__fireN6constrS5223;
      }
    } else {
      const armament_entity = _M0MP35azhzx4mk483sim6Entity3new(armament.entity_type, tuple);
      armament_entity.transform = armament_transform;
      armament_entity.altitude = entity.altitude;
      const _bind$113 = _M0FP35azhzx4mk483sim15aim__target__of(tuple);
      let aim_angle;
      if (_bind$113 === undefined) {
        aim_angle = entity.transform.direction;
      } else {
        const _Some = _bind$113;
        const _aim = _Some;
        aim_angle = _M0MP35azhzx4mk486common5Angle9from__vec(_M0IP35azhzx4mk486common4Vec2PB3Sub3sub(_aim, armament_entity.transform.position));
      }
      armament_entity.guidance.velocity_target = armament_entity_data.speed;
      armament_entity.guidance.direction_target = aim_angle;
      if (armament.vertical) {
        armament_entity.transform.direction = armament_entity.guidance.direction_target;
      }
      const _bind$114 = armament_entity_data.sub_kind;
      let deviation;
      switch (_bind$114) {
        case 22: {
          deviation = Math.fround(0.05);
          break;
        }
        case 23: {
          deviation = Math.fround(0.05);
          break;
        }
        default: {
          const _bind$115 = armament_entity_data.sub_kind;
          if (_bind$115 === 26) {
            deviation = Math.fround(0.01);
          } else {
            deviation = Math.fround(0.03);
          }
        }
      }
      armament_entity.transform.direction = _M0IP35azhzx4mk486common5AnglePB3Add3add(armament_entity.transform.direction, _M0MP35azhzx4mk486common5Angle10mul__float(_M0MP35azhzx4mk483sim3Rng11next__angle(self.rng), deviation));
      if (!_M0MP35azhzx4mk483sim5World23spawn__here__or__nearby(self, armament_entity, Math.fround(0), undefined)) {
        return _M0MP35azhzx4mk483sim5World11apply__fireN6constrS5224;
      }
    }
    _M0MP35azhzx4mk483sim6Entity17consume__armament(entity, armament_index_in);
    const _p$138 = _M0MP35azhzx4mk483sim6Entity9extension(entity);
    _p$138.spawn_protection_remaining = _M0FP35azhzx4mk486common11ticks__zero;
    return undefined;
  } else {
    return _M0MP35azhzx4mk483sim5World11apply__fireN6constrS5225;
  }
}
function _M0MP35azhzx4mk483sim5World10apply__pay(self, tuple) {
  const player = tuple.player;
  if (player.flags.left_game) {
    return _M0MP35azhzx4mk483sim5World10apply__payN6constrS5274;
  }
  _L: {
    const _bind$108 = player.status;
    if (_bind$108.$tag === 0) {
      const _Alive = _bind$108;
      const _entity_index = _Alive._0;
      const _x = _Alive._1;
      if (_x === undefined) {
        break _L;
      } else {
        const _Some = _x;
        const _target = _Some;
        const entity = _M0MP35azhzx4mk483sim8Entities5index(self.entities, _entity_index);
        const max_range = _M0MP35azhzx4mk486common10EntityData5radii(_M0MP35azhzx4mk483sim6Entity4data(entity)).end;
        const cutoff_range = _M0MPC15float5Float3min(Math.fround(max_range * Math.fround(2)), Math.fround(max_range + Math.fround(60)));
        const _bind$109 = _M0FP35azhzx4mk483sim16clamp__to__range(entity.transform.position, _target, max_range, cutoff_range);
        let clamped_target;
        if (_bind$109.$tag === 0) {
          const _Ok = _bind$109;
          clamped_target = _Ok._0;
        } else {
          const _Err = _bind$109;
          const _err = _Err._0;
          return _err;
        }
        if (player.score < (_M0FP35azhzx4mk486common16level__to__score(_M0MP35azhzx4mk483sim6Entity4data(entity).level) + 20 | 0)) {
          return _M0MP35azhzx4mk483sim5World10apply__payN6constrS5276;
        }
        const payment = _M0MP35azhzx4mk483sim6Entity3new(54, entity.player);
        payment.transform.position = clamped_target;
        payment.altitude = entity.altitude;
        if (_M0MP35azhzx4mk483sim5World23spawn__here__or__nearby(self, payment, Math.fround(1), undefined)) {
          player.score = player.score - 20 | 0;
        }
        return undefined;
      }
    } else {
      break _L;
    }
  }
  return _M0MP35azhzx4mk483sim5World10apply__payN6constrS5275;
}
function _M0MP35azhzx4mk483sim5World14apply__control(self, tuple, control) {
  const player = tuple.player;
  if (player.flags.left_game) {
    return _M0MP35azhzx4mk483sim5World14apply__controlN6constrS5296;
  }
  const _bind$108 = player.status;
  if (_bind$108.$tag === 0) {
    const _Alive = _bind$108;
    const _entity_index = _Alive._0;
    const entity = _M0MP35azhzx4mk483sim8Entities5index(self.entities, _entity_index);
    const _bind$109 = control.guidance;
    if (_bind$109 === undefined) {
    } else {
      const _Some = _bind$109;
      const _guidance = _Some;
      entity.guidance = _guidance;
    }
    const _bind$110 = control.aim_target;
    let aim_target;
    if (_bind$110 === undefined) {
      aim_target = undefined;
    } else {
      const _Some = _bind$110;
      const _aim = _Some;
      const ok = _M0FP35azhzx4mk483sim15is__finite__vec(_aim);
      if (!ok) {
        return _M0MP35azhzx4mk483sim5World14apply__controlN6constrS5297;
      }
      aim_target = _M0IP35azhzx4mk486common4Vec2PB3Add3add(_M0MP35azhzx4mk486common4Vec218clamp__length__max(_M0IP35azhzx4mk486common4Vec2PB3Sub3sub(_aim, entity.transform.position), _M0MP35azhzx4mk486common7Sensors10max__range(_M0MP35azhzx4mk483sim6Entity4data(entity).sensors)), entity.transform.position);
    }
    player.status = new _M0DTP35azhzx4mk483sim6Status5Alive(_entity_index, aim_target);
    const extension = _M0MP35azhzx4mk483sim6Entity9extension(entity);
    _M0MP35azhzx4mk483sim15EntityExtension13set__submerge(extension, control.submerge);
    _M0MP35azhzx4mk483sim15EntityExtension11set__active(extension, control.active);
    const _bind$111 = control.fire;
    if (_bind$111 === undefined) {
    } else {
      const _Some = _bind$111;
      const _armament_index = _Some;
      const _bind$112 = _M0MP35azhzx4mk483sim5World11apply__fire(self, tuple, _armament_index);
      if (_bind$112 === undefined) {
      } else {
        const _Some$2 = _bind$112;
        const _err = _Some$2;
        return _err;
      }
    }
    if (control.pay) {
      const _bind$112 = _M0MP35azhzx4mk483sim5World10apply__pay(self, tuple);
      if (_bind$112 === undefined) {
      } else {
        const _Some = _bind$112;
        const _err = _Some;
        return _err;
      }
    }
    return undefined;
  } else {
    return _M0MP35azhzx4mk483sim5World14apply__controlN6constrS5298;
  }
}
function _M0FP35azhzx4mk483sim15sanitize__alias(alias) {
  const trimmed = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(alias, undefined));
  return trimmed.length > 40 ? _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(trimmed, 0, _M0FP35azhzx4mk483sim15sanitize__aliasN6constrS5325)) : trimmed;
}
function _M0MP35azhzx4mk483sim6Status8is__dead(self) {
  if (self.$tag === 1) {
    return true;
  } else {
    return false;
  }
}
function _M0MP35azhzx4mk483sim5World12apply__spawn(self, tuple, spawn) {
  const player = tuple.player;
  if (_M0MP35azhzx4mk483sim6Status9is__alive(player.status) || _M0MP35azhzx4mk483sim6Status8is__dead(player.status) && player.flags.left_game) {
    return _M0MP35azhzx4mk483sim5World12apply__spawnN6constrS5329;
  }
  player.flags.left_game = false;
  const _bind$108 = spawn.player_alias;
  if (_bind$108 === undefined) {
  } else {
    const _Some = _bind$108;
    const _alias = _Some;
    player.alias = _M0FP35azhzx4mk483sim15sanitize__alias(_alias);
  }
  if (!_M0MP35azhzx4mk486common10EntityType14can__spawn__as(spawn.entity_type, player.score, true)) {
    return _M0MP35azhzx4mk483sim5World12apply__spawnN6constrS5330;
  }
  let spawn_position = _M0MP35azhzx4mk486common4Vec24zeroN6recordS3332;
  let spawn_radius = Math.fround(Math.fround(0.8) * self.radius);
  if (!(_M0MP35azhzx4mk483sim10TempPlayer7is__bot(player) && _M0MP35azhzx4mk483sim3Rng9gen__bool(self.rng, Math.fround(0.5)))) {
    const raw_spawn_y = _M0FP35azhzx4mk486common11map__ranges(Math.fround(_M0FP35azhzx4mk486common16score__to__level(player.score)), Math.fround(1.5), Math.fround(9), Math.fround(Math.fround(-0.75) * self.radius), _M0MPC15float5Float3min(Math.fround(1250), Math.fround(Math.fround(0.75) * self.radius)), true);
    const spawn_y = _M0FP35azhzx4mk483sim34clamp__y__to__strict__area__border(spawn.entity_type, raw_spawn_y);
    if (Math.fround(Math.abs(spawn_y)) > self.radius) {
      return _M0MP35azhzx4mk483sim5World12apply__spawnN6constrS5331;
    }
    const world_half_width_at_spawn_y = Math.fround(Math.sqrt(Math.fround(Math.fround(self.radius * self.radius) - Math.fround(spawn_y * spawn_y))));
    const spawn_x = Math.fround(Math.fround(_M0MP35azhzx4mk483sim3Rng9next__f32(self.rng) - Math.fround(0.5)) * world_half_width_at_spawn_y);
    spawn_position = _M0MP35azhzx4mk486common4Vec23new(spawn_x, spawn_y);
    spawn_radius = Math.fround(self.radius * Math.fround(Math.fround(1) / Math.fround(3)));
  }
  const _bind$109 = player.status;
  let exclusion_zone;
  if (_bind$109.$tag === 1) {
    const _Dead = _bind$109;
    const _die_reason = _Dead._0;
    const _die_pos = _Dead._1;
    const _die_tick = _Dead._2;
    spawn_position = _die_pos;
    spawn_radius = _M0MPC15float5Float3min(_M0MPC15float5Float5clamp(Math.fround(Math.fround(0.4) * self.radius), Math.fround(1200), Math.fround(3000)), self.radius);
    const elapsed_ticks = self.tick - _die_tick | 0;
    const exclusion_ticks = player.score > _M0FP35azhzx4mk486common16level__to__score(5) ? 200 : 100;
    exclusion_zone = _M0MP35azhzx4mk483sim11DeathReason19is__due__to__player(_die_reason) && elapsed_ticks < exclusion_ticks ? _die_pos : undefined;
  } else {
    exclusion_zone = undefined;
  }
  const _bind$110 = player.team_id;
  if (_bind$110 === undefined) {
  } else {
    const _bind$111 = _M0MP35azhzx4mk483sim8Entities9iter__all(self.entities);
    const _bind$112 = _bind$111.len;
    const _bind$113 = _bind$111.buf;
    let _tmp$2440 = 0;
    while (true) {
      const _ = _tmp$2440;
      if (_ < _bind$112) {
        const entry = _bind$113[_];
        _L: {
          const _team_boat = entry._1;
          const data = _M0MP35azhzx4mk483sim6Entity4data(_team_boat);
          const _bind$114 = data.kind;
          let _tmp$2441;
          if (_bind$114 === 1) {
            _tmp$2441 = true;
          } else {
            _tmp$2441 = false;
          }
          if (!_tmp$2441) {
            break _L;
          }
          if (exclusion_zone === undefined) {
          } else {
            const _Some = exclusion_zone;
            const _ez = _Some;
            if (_M0MP35azhzx4mk486common4Vec217distance__squared(_team_boat.transform.position, _ez) < Math.fround(Math.fround(1100) * Math.fround(1100))) {
              break _L;
            }
          }
          const _bind$115 = player.team_id;
          const _bind$116 = _team_boat.player;
          let same_team;
          if (_bind$115 === undefined) {
            same_team = false;
          } else {
            const _Some = _bind$115;
            const _tid = _Some;
            if (_bind$116 === undefined) {
              same_team = false;
            } else {
              const _Some$2 = _bind$116;
              const _t = _Some$2;
              same_team = _M0IPC16option6OptionPB2Eq5equalGiE(_t.player.team_id, _tid);
            }
          }
          if (same_team) {
            spawn_position = _team_boat.transform.position;
            spawn_radius = Math.fround(_M0MP35azhzx4mk483sim6Entity4data(_team_boat).radius + Math.fround(25));
            break;
          }
          break _L;
        }
        _tmp$2440 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const boat = _M0MP35azhzx4mk483sim6Entity3new(spawn.entity_type, tuple);
  boat.transform.position = spawn_position;
  const spawned = _M0MP35azhzx4mk483sim5World23spawn__here__or__nearby(self, boat, spawn_radius, exclusion_zone);
  return spawned ? undefined : _M0MP35azhzx4mk483sim5World12apply__spawnN6constrS5332;
}
function _M0MP35azhzx4mk483sim5World14apply__upgrade(self, tuple, upgrade) {
  const player = tuple.player;
  if (player.flags.left_game) {
    return _M0MP35azhzx4mk483sim5World14apply__upgradeN6constrS5376;
  }
  const _bind$108 = player.status;
  if (_bind$108.$tag === 0) {
    const _Alive = _bind$108;
    const _entity_index = _Alive._0;
    const entity = _M0MP35azhzx4mk483sim8Entities5index(self.entities, _entity_index);
    if (!_M0MP35azhzx4mk486common10EntityType16can__upgrade__to(entity.entity_type, upgrade.entity_type, player.score, true)) {
      return _M0MP35azhzx4mk483sim5World14apply__upgradeN6constrS5377;
    }
    if (_M0FP35azhzx4mk483sim21outside__strict__area(upgrade.entity_type, entity.transform.position)) {
      return _M0MP35azhzx4mk483sim5World14apply__upgradeN6constrS5378;
    }
    player.flags.upgraded = true;
    const below_full_potential = _M0MP35azhzx4mk486common10EntityType4data(upgrade.entity_type).level < _M0FP35azhzx4mk486common16score__to__level(player.score);
    _M0MP35azhzx4mk483sim6Entity20change__entity__type(entity, upgrade.entity_type, self.arena, below_full_potential);
    return undefined;
  } else {
    return _M0MP35azhzx4mk483sim5World14apply__upgradeN6constrS5379;
  }
}
function _M0MP35azhzx4mk483sim5World14apply__command(self, player_id, command) {
  const _bind$108 = _M0MP35azhzx4mk483sim15PlayerTupleRepo3get(self.players, player_id);
  let tuple;
  if (_bind$108 === undefined) {
    return _M0MP35azhzx4mk483sim5World14apply__commandN6constrS5389;
  } else {
    const _Some = _bind$108;
    tuple = _Some;
  }
  switch (command.$tag) {
    case 1: {
      const _CmdSpawn = command;
      const _spawn = _CmdSpawn._0;
      return _M0MP35azhzx4mk483sim5World12apply__spawn(self, tuple, _spawn);
    }
    case 0: {
      const _CmdControl = command;
      const _control = _CmdControl._0;
      return _M0MP35azhzx4mk483sim5World14apply__control(self, tuple, _control);
    }
    case 2: {
      const _CmdUpgrade = command;
      const _upgrade = _CmdUpgrade._0;
      return _M0MP35azhzx4mk483sim5World14apply__upgrade(self, tuple, _upgrade);
    }
    default: {
      tuple.player.flags.left_game = true;
      return undefined;
    }
  }
}
function _M0FP35azhzx4mk483sim14gradient__get2(index) {
  const _bind$108 = index % 8 | 0;
  switch (_bind$108) {
    case 0: {
      return _M0FP35azhzx4mk483sim14gradient__get2N5tupleS5402;
    }
    case 1: {
      return _M0FP35azhzx4mk483sim14gradient__get2N5tupleS5403;
    }
    case 2: {
      return _M0FP35azhzx4mk483sim14gradient__get2N5tupleS5404;
    }
    case 3: {
      return _M0FP35azhzx4mk483sim14gradient__get2N5tupleS5405;
    }
    case 4: {
      return _M0FP35azhzx4mk483sim14gradient__get2N5tupleS5406;
    }
    case 5: {
      return _M0FP35azhzx4mk483sim14gradient__get2N5tupleS5407;
    }
    case 6: {
      return _M0FP35azhzx4mk483sim14gradient__get2N5tupleS5408;
    }
    default: {
      return _M0FP35azhzx4mk483sim14gradient__get2N5tupleS5409;
    }
  }
}
function _M0FP35azhzx4mk483sim10perm__get2(values, x, y) {
  const y$2 = y & 255;
  const _tmp$2440 = x & 255;
  const i = (_tmp$2440 >>> 0 < values.length ? values[_tmp$2440] : $oob()) ^ y$2;
  return i >>> 0 < values.length ? values[i] : $oob();
}
function _M0MP35azhzx4mk483sim12SuperSimplex4get2(self, x_in, y_in) {
  let value = 0;
  const to_simplex_offset = (x_in + y_in) * 0.366025403784439;
  const simplex_x = x_in + to_simplex_offset;
  const simplex_y = y_in + to_simplex_offset;
  const base_x = _M0MPC16double6Double5floor(simplex_x);
  const base_y = _M0MPC16double6Double5floor(simplex_y);
  const base_i_x = _M0MPC16double6Double7to__int(base_x);
  const base_i_y = _M0MPC16double6Double7to__int(base_y);
  const rel_x = simplex_x - base_x;
  const rel_y = simplex_y - base_y;
  const region_sum = _M0MPC16double6Double5floor(rel_x + rel_y);
  const index = (region_sum >= 1 ? 1 : 0) << 2 | (rel_x - rel_y * 0.5 + 1 - region_sum * 0.5 >= 1 ? 1 : 0) << 3 | (rel_y - rel_x * 0.5 + 1 - region_sum * 0.5 >= 1 ? 1 : 0) << 4;
  const to_real_offset = (rel_x + rel_y) * -0.211324865405187;
  const real_rel_x = rel_x + to_real_offset;
  const real_rel_y = rel_y + to_real_offset;
  let _tmp$2440 = 0;
  while (true) {
    const k = _tmp$2440;
    if (k < 4) {
      const _tmp$2441 = index + k | 0;
      const entry = _tmp$2441 >>> 0 < _M0FP35azhzx4mk483sim19lattice__lookup__2d.length ? _M0FP35azhzx4mk483sim19lattice__lookup__2d[_tmp$2441] : $oob();
      const dpos_x = real_rel_x + entry._2;
      const dpos_y = real_rel_y + entry._3;
      const attn = 0.66666666666666663 - (dpos_x * dpos_x + dpos_y * dpos_y);
      if (attn > 0) {
        const lattice_x = base_i_x + entry._0 | 0;
        const lattice_y = base_i_y + entry._1 | 0;
        const grad = _M0FP35azhzx4mk483sim14gradient__get2(_M0FP35azhzx4mk483sim10perm__get2(self.perm_values, lattice_x, lattice_y));
        const attn4 = attn * attn * attn * attn;
        value = value + attn4 * (grad._0 * dpos_x + grad._1 * dpos_y);
      }
      _tmp$2440 = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return value * 18.4219897191067474;
}
function _M0FP35azhzx4mk483sim14fractal__noise(noise, x, y, octaves) {
  let sum = 0;
  let _tmp$2440 = 0;
  while (true) {
    const i = _tmp$2440;
    if (i < octaves) {
      const freq = (1 << i) + 0;
      sum = sum + _M0MP35azhzx4mk483sim12SuperSimplex4get2(noise, x * freq, y * freq) * (1 / freq);
      _tmp$2440 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return sum;
}
function _M0FP35azhzx4mk483sim19xorshift__next__u32(state) {
  const x = 0 >>> 0 < state.length ? state[0] : $oob();
  const t = x ^ x << 11;
  if (0 >>> 0 < state.length) {
    state[0] = 1 >>> 0 < state.length ? state[1] : $oob();
  } else {
    $oob();
  }
  if (1 >>> 0 < state.length) {
    state[1] = 2 >>> 0 < state.length ? state[2] : $oob();
  } else {
    $oob();
  }
  if (2 >>> 0 < state.length) {
    state[2] = 3 >>> 0 < state.length ? state[3] : $oob();
  } else {
    $oob();
  }
  const w = 3 >>> 0 < state.length ? state[3] : $oob();
  if (3 >>> 0 < state.length) {
    state[3] = w ^ (w >>> 19 | 0) ^ (t ^ (t >>> 8 | 0));
  } else {
    $oob();
  }
  return 3 >>> 0 < state.length ? state[3] : $oob();
}
function _M0FP35azhzx4mk483sim15gen__range__u32(state, ubound) {
  const range = ubound;
  const lz = Math.clz32(range);
  const zone = (range << lz >>> 0) - (1 >>> 0) | 0;
  while (true) {
    const v = _M0FP35azhzx4mk483sim19xorshift__next__u32(state);
    const product = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(v >>> 0)) * BigInt.asUintN(64, BigInt(range >>> 0)));
    const hi = Number(BigInt.asUintN(32, BigInt.asUintN(64, BigInt.asUintN(64, product) >> BigInt(32 & 63)))) | 0;
    const lo = Number(BigInt.asUintN(32, BigInt.asUintN(64, product & 4294967295n))) | 0;
    if (lo >>> 0 <= zone >>> 0) {
      return hi;
    }
    continue;
  }
}
function _M0FP35azhzx4mk483sim23permutation__table__new(seed) {
  const real = $make_array_len_and_init(16, 0);
  if (0 >>> 0 < real.length) {
    real[0] = 1;
  } else {
    $oob();
  }
  let _tmp$2440 = 1;
  while (true) {
    const i = _tmp$2440;
    if (i < 4) {
      const _tmp$2441 = Math.imul(i, 4) | 0;
      if (_tmp$2441 >>> 0 < real.length) {
        real[_tmp$2441] = seed & 255;
      } else {
        $oob();
      }
      const _tmp$2442 = (Math.imul(i, 4) | 0) + 1 | 0;
      if (_tmp$2442 >>> 0 < real.length) {
        real[_tmp$2442] = seed >>> 8 & 255;
      } else {
        $oob();
      }
      const _tmp$2443 = (Math.imul(i, 4) | 0) + 2 | 0;
      if (_tmp$2443 >>> 0 < real.length) {
        real[_tmp$2443] = seed >>> 16 & 255;
      } else {
        $oob();
      }
      const _tmp$2444 = (Math.imul(i, 4) | 0) + 3 | 0;
      if (_tmp$2444 >>> 0 < real.length) {
        real[_tmp$2444] = seed >>> 24 & 255;
      } else {
        $oob();
      }
      _tmp$2440 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const s0 = (0 >>> 0 < real.length ? real[0] : $oob()) | (1 >>> 0 < real.length ? real[1] : $oob()) << 8 | (2 >>> 0 < real.length ? real[2] : $oob()) << 16 | (3 >>> 0 < real.length ? real[3] : $oob()) << 24;
  const s1 = (4 >>> 0 < real.length ? real[4] : $oob()) | (5 >>> 0 < real.length ? real[5] : $oob()) << 8 | (6 >>> 0 < real.length ? real[6] : $oob()) << 16 | (7 >>> 0 < real.length ? real[7] : $oob()) << 24;
  const s2 = (8 >>> 0 < real.length ? real[8] : $oob()) | (9 >>> 0 < real.length ? real[9] : $oob()) << 8 | (10 >>> 0 < real.length ? real[10] : $oob()) << 16 | (11 >>> 0 < real.length ? real[11] : $oob()) << 24;
  const s3 = (12 >>> 0 < real.length ? real[12] : $oob()) | (13 >>> 0 < real.length ? real[13] : $oob()) << 8 | (14 >>> 0 < real.length ? real[14] : $oob()) << 16 | (15 >>> 0 < real.length ? real[15] : $oob()) << 24;
  let state;
  if (s0 === 0 && (s1 === 0 && (s2 === 0 && s3 === 0))) {
    state = _M0MPC15array10FixedArray11from__arrayGjE(new _M0TPB9ArrayViewGjE(_M0FP35azhzx4mk483sim23permutation__table__newN7_2abindS5467, 0, 4));
  } else {
    const _bind$108 = [s0, s1, s2, s3];
    state = _M0MPC15array10FixedArray11from__arrayGjE(new _M0TPB9ArrayViewGjE(_bind$108, 0, 4));
  }
  const _p$138 = $make_array_len_and_init(256, 0);
  let _tmp$2441 = 1;
  while (true) {
    const _p$139 = _tmp$2441;
    if (_p$139 < 256) {
      if (_p$139 >>> 0 < _p$138.length) {
        _p$138[_p$139] = _p$139;
      } else {
        $oob();
      }
      _tmp$2441 = _p$139 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const seq = _p$138;
  let _tmp$2442 = 255;
  while (true) {
    const i = _tmp$2442;
    if (i >= 1) {
      const j = _M0FP35azhzx4mk483sim15gen__range__u32(state, i + 1 | 0);
      const tmp = i >>> 0 < seq.length ? seq[i] : $oob();
      if (i >>> 0 < seq.length) {
        seq[i] = j >>> 0 < seq.length ? seq[j] : $oob();
      } else {
        $oob();
      }
      if (j >>> 0 < seq.length) {
        seq[j] = tmp;
      } else {
        $oob();
      }
      _tmp$2442 = i - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return seq;
}
function _M0MP35azhzx4mk483sim12SuperSimplex3new() {
  return new _M0TP35azhzx4mk483sim12SuperSimplex(0, _M0FP35azhzx4mk483sim23permutation__table__new(0));
}
function _M0FP35azhzx4mk483sim16noise__generator(x, y) {
  const arctic_distance = y - _M0FP35azhzx4mk486common15terrain__arctic | 0;
  const tropics_distance = _M0FP35azhzx4mk486common16terrain__tropics - y | 0;
  let scale = _M0MPC16double6Double3min(Math.abs(arctic_distance + 0) * 0.05, 1);
  scale = _M0MPC16double6Double3min(scale, _M0MPC16double6Double5clamp(-(tropics_distance + 0) * 0.1, 0, 1));
  const noise_x = (x + 0) * 0.03 + 42700;
  const noise_y = (y + 0) * 0.03;
  let height = 0;
  if (scale > 0.0001) {
    height = _M0FP35azhzx4mk483sim14fractal__noise(_M0FP35azhzx4mk483sim14super__simplex, noise_x, noise_y, 4) * scale;
  }
  if (arctic_distance > 0) {
    const ice_sheet = _M0MPC16double6Double3min((arctic_distance + 0) * 0.025, 1);
    const v = _M0FP35azhzx4mk483sim14fractal__noise(_M0FP35azhzx4mk483sim14super__simplex, noise_x * 0.35 + 1000, noise_y * 0.35, 4) * scale;
    const m = _M0MPC16double6Double3max(v + 0.04, height + 0.25) - (1 - ice_sheet);
    if (m > 0.5) {
      height = _M0MPC16double6Double3max(height, 0.625);
    } else {
      if (m > 0.3) {
        height = _M0MPC16double6Double3max(height, 0.5625);
      }
    }
  }
  if (tropics_distance > 0) {
    height = 0.09;
    const n = _M0FP35azhzx4mk483sim14fractal__noise(_M0FP35azhzx4mk483sim14super__simplex, noise_x * 2.3 - 1000, noise_y * 2.3, 4);
    height = height + (n * n + 0.1) * 0.4;
    const m = _M0FP35azhzx4mk483sim14fractal__noise(_M0FP35azhzx4mk483sim14super__simplex, noise_x * 0.47 - 2000, noise_y * 0.47, 3);
    const m2 = _M0FP35azhzx4mk486common11map__ranges(Math.fround(m), Math.fround(-1), Math.fround(1), Math.fround(0.35), Math.fround(0.47), false);
    height = height + m2 * 0.5;
    height = _M0MPC16double6Double3max(height, m2);
    const o = _M0FP35azhzx4mk483sim14fractal__noise(_M0FP35azhzx4mk483sim14super__simplex, noise_x * 1.42 - 3000, noise_y * 1.42, 3);
    const o_capped = _M0MPC16double6Double3max(o, 0);
    height = height + _M0FP35azhzx4mk486common11map__ranges(Math.fround(o_capped * o_capped), Math.fround(0.5), Math.fround(0.8), Math.fround(0), Math.fround(-0.3), true);
    const scale2 = _M0MPC16double6Double3min(Math.abs(tropics_distance + 0) * 0.1, 1);
    height = height * scale2;
  }
  return _M0MPC16double6Double7to__int(height * 255) & 255;
}
function _M0MP35azhzx4mk483sim5Arena3new() {
  return new _M0TP35azhzx4mk483sim5Arena(new _M0TPB5ArrayGiE([], 0), 0, $make_array_len_and_init(11, new _M0TPB5ArrayGRP35azhzx4mk483sim8EntityIdE([], 0)), 0, $make_array_len_and_init(137, 0));
}
function _M0MP35azhzx4mk483sim6Sector3new() {
  return new _M0TP35azhzx4mk483sim6Sector(new _M0TPB5ArrayGRP35azhzx4mk483sim6EntityE([], 0));
}
function _M0MP35azhzx4mk483sim8Entities3new() {
  return new _M0TP35azhzx4mk483sim8Entities(_M0MPC15array10FixedArray5makeiGRP35azhzx4mk483sim6SectorE(1024, (_discard_) => _M0MP35azhzx4mk483sim6Sector3new()));
}
function _M0MP35azhzx4mk483sim15PlayerTupleRepo3new() {
  const _bind$108 = [];
  return new _M0TP35azhzx4mk483sim15PlayerTupleRepo(_M0MPB3Map3MapGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(new _M0TPB9ArrayViewGURP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleEE(_bind$108, 0, 0), undefined), 0);
}
function _M0FP35azhzx4mk483sim16splitmix64__next(seed) {
  const z = BigInt.asUintN(64, seed + 11400714819323198485n);
  const x = BigInt.asUintN(64, BigInt.asUintN(64, z ^ BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(30 & 63))) * 13787848793156543929n);
  const x$2 = BigInt.asUintN(64, BigInt.asUintN(64, x ^ BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(27 & 63))) * 10723151780598845931n);
  return BigInt.asUintN(64, x$2 ^ BigInt.asUintN(64, BigInt.asUintN(64, x$2) >> BigInt(31 & 63)));
}
function _M0MP35azhzx4mk483sim3Rng3new(seed) {
  const z = BigInt.asUintN(64, seed + 11400714819323198485n);
  const s0 = _M0FP35azhzx4mk483sim16splitmix64__next(z);
  const s1 = _M0FP35azhzx4mk483sim16splitmix64__next(z);
  const s2 = _M0FP35azhzx4mk483sim16splitmix64__next(z);
  const s3 = _M0FP35azhzx4mk483sim16splitmix64__next(z);
  return new _M0TP35azhzx4mk483sim3Rng(s0, s1, s2, s3);
}
function _M0MP35azhzx4mk483sim5World3new(initial_radius, seed) {
  const _tmp$2440 = _M0MP35azhzx4mk483sim5Arena3new();
  const _tmp$2441 = _M0MP35azhzx4mk483sim8Entities3new();
  const _tmp$2442 = _M0MP35azhzx4mk486common7Terrain15with__generator(_M0FP35azhzx4mk483sim16noise__generator);
  const _tmp$2443 = _M0MP35azhzx4mk483sim15PlayerTupleRepo3new();
  const _tmp$2444 = _M0MP35azhzx4mk483sim3Rng3new(seed);
  const _bind$108 = [];
  return new _M0TP35azhzx4mk483sim5World(_tmp$2440, _tmp$2441, _tmp$2442, initial_radius, _tmp$2443, 0, _tmp$2444, _M0MPB3Map3MapGRP35azhzx4mk483sim8PlayerIdiE(new _M0TPB9ArrayViewGURP35azhzx4mk483sim8PlayerIdiEE(_bind$108, 0, 0), undefined));
}
function _M0MP35azhzx4mk483sim5World13with__terrain(initial_radius, seed, terrain) {
  const world = _M0MP35azhzx4mk483sim5World3new(initial_radius, seed);
  world.terrain = terrain;
  return world;
}
function _M0MP35azhzx4mk483sim5Arena7recycle(self) {
  const _tmp$2440 = self.delay_recycle;
  const _tmp$2441 = self.delay_index;
  const front = _tmp$2441 >>> 0 < _tmp$2440.length ? _tmp$2440[_tmp$2441] : $oob();
  const _bind$108 = front.len;
  const _bind$109 = front.buf;
  let _tmp$2442 = 0;
  while (true) {
    const _ = _tmp$2442;
    if (_ < _bind$108) {
      const recycled = _bind$109[_];
      _M0MPC15array5Array4pushGiE(self.free_ids, recycled.id);
      _tmp$2442 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array5clearGRP35azhzx4mk483sim8EntityIdE(front);
  self.delay_index = (self.delay_index + 1 | 0) % self.delay_recycle.length | 0;
}
function _M0MP35azhzx4mk483sim5World11max__radius() {
  return _M0MPC15float5Float3min(Math.fround(Math.fround(15) * Math.fround(800)), Math.fround(Math.fround(512) * Math.fround(25)));
}
function _M0MP35azhzx4mk483sim5World14target__radius(total_visual_area) {
  return _M0MPC15float5Float5clamp(Math.fround(Math.sqrt(Math.fround(Math.fround(total_visual_area * Math.fround(0.32)) / Math.fround(3.1415927)))), Math.fround(1000), _M0MP35azhzx4mk483sim5World11max__radius());
}
function _M0MP35azhzx4mk483sim5World6update(self, delta) {
  self.tick = self.tick + delta | 0;
  const _p$138 = self.terrain;
  const _p$139 = self.tick;
  _p$138.now_tick = _p$139;
  _M0MP35azhzx4mk486common7Terrain11pre__update(self.terrain);
  _M0MP35azhzx4mk483sim5World14spawn__statics(self, delta);
  _M0MP35azhzx4mk483sim5World7physics(self, delta);
  _M0MP35azhzx4mk483sim5World15physics__radius(self, delta);
  _M0MP35azhzx4mk486common7Terrain12post__update(self.terrain, self.tick);
  _M0MP35azhzx4mk483sim5Arena7recycle(self.arena);
  let total_visual_area = Math.fround(0);
  const _bind$108 = _M0FP35azhzx4mk486common13entity__types;
  const _bind$109 = _bind$108.length;
  let _tmp$2440 = 0;
  while (true) {
    const _ = _tmp$2440;
    if (_ < _bind$109) {
      const t = _bind$108[_];
      const data = _M0MP35azhzx4mk486common10EntityType4data(t);
      const _bind$110 = data.kind;
      if (_bind$110 === 1) {
        total_visual_area = Math.fround(total_visual_area + Math.fround(Math.fround(_M0MP35azhzx4mk483sim5Arena5count(self.arena, t)) * Math.fround(Math.fround(data.sensors.visual.range * data.sensors.visual.range) * Math.fround(3.1415927))));
      }
      _tmp$2440 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const target_radius = _M0MP35azhzx4mk483sim5World14target__radius(total_visual_area);
  const s = Math.fround(Math.fround(delta) * Math.fround(0.1));
  if (Math.fround(target_radius * target_radius) > Math.fround(Math.fround(self.radius * self.radius) + Math.fround(Math.fround(1000) * Math.fround(1000)))) {
    self.radius = target_radius;
    return;
  } else {
    self.radius = Math.fround(self.radius + _M0MPC15float5Float5clamp(Math.fround(target_radius - self.radius), -s, Math.fround(Math.fround(2) * s)));
    return;
  }
}
function _M0MP35azhzx4mk483sim8PlayerId5human(id) {
  return new _M0TP35azhzx4mk483sim8PlayerId(_M0MPC13int3Int5clamp(id, 1, 1073741823));
}
function _M0MP35azhzx4mk483sim4Hint7default() {
  return new _M0TP35azhzx4mk483sim4Hint(Math.fround(1));
}
function _M0MP35azhzx4mk483sim10TempPlayer3new(player_id, rank) {
  return new _M0TP35azhzx4mk483sim10TempPlayer(player_id, "", rank, 0, undefined, _M0MP35azhzx4mk483sim5Flags7default(), _M0MP35azhzx4mk483sim4Hint7default(), _M0DTP35azhzx4mk483sim6Status8Spawning__);
}
function _M0MP35azhzx4mk483sim15EntityExtension7default() {
  return new _M0TP35azhzx4mk483sim15EntityExtension(false, _M0FP35azhzx4mk486common11ticks__zero, true, _M0FP35azhzx4mk486common11ticks__zero, _M0MP35azhzx4mk486common5Ticks10from__repr(200), new _M0TPB5ArrayGRP35azhzx4mk486common5TicksE([], 0), new _M0TPB5ArrayGRP35azhzx4mk486common5AngleE([], 0));
}
function _M0MP35azhzx4mk483sim11PlayerTuple3new(player) {
  return new _M0TP35azhzx4mk483sim11PlayerTuple(player, _M0MP35azhzx4mk483sim15EntityExtension7default());
}
function _M0MP35azhzx4mk483sim15PlayerTupleRepo6insert(self, player_id, tuple) {
  _M0MPB3Map3setGRP35azhzx4mk483sim8PlayerIdRP35azhzx4mk483sim11PlayerTupleE(self.players, player_id, tuple);
}
function _M0FP35azhzx4mk486client12find__sprite(name) {
  const lower = _M0MPC16string6String9to__lower(name);
  const _bind$108 = _M0FP35azhzx4mk486client7sprites.len;
  const _bind$109 = _M0FP35azhzx4mk486client7sprites.buf;
  let _tmp$2440 = 0;
  while (true) {
    const _ = _tmp$2440;
    if (_ < _bind$108) {
      const s = _bind$109[_];
      if (_M0MPC16string6String9to__lower(s.name) === lower) {
        return s;
      }
      _tmp$2440 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP35azhzx4mk486client10cos__float(x) {
  return Math.fround(_M0FPC14math3cos(x));
}
function _M0FP35azhzx4mk486client10sin__float(x) {
  return Math.fround(_M0FPC14math3sin(x));
}
function _M0FP35azhzx4mk486client7compile(gl, kind, source) {
  const sh = _M0FP35azhzx4mk486client18gl__create__shader(gl, kind);
  _M0FP35azhzx4mk486client18gl__shader__source(gl, sh, source);
  _M0FP35azhzx4mk486client19gl__compile__shader(gl, sh);
  if (!_M0FP35azhzx4mk486client14gl__shader__ok(gl, sh)) {
    _M0FPB7printlnGsE(`shader error: ${_M0FP35azhzx4mk486client15gl__shader__log(gl, sh)}`);
  }
  return sh;
}
function _M0MP35azhzx4mk486client8Renderer3new(canvas) {
  const gl = _M0FP35azhzx4mk486client15canvas__context(canvas);
  const vs = _M0FP35azhzx4mk486client7compile(gl, 35633, _M0FP35azhzx4mk486client12sprite__vert);
  const fs_ = _M0FP35azhzx4mk486client7compile(gl, 35632, _M0FP35azhzx4mk486client12sprite__frag);
  const program = _M0FP35azhzx4mk486client19gl__create__program(gl);
  _M0FP35azhzx4mk486client10gl__attach(gl, program, vs);
  _M0FP35azhzx4mk486client10gl__attach(gl, program, fs_);
  _M0FP35azhzx4mk486client8gl__link(gl, program);
  if (!_M0FP35azhzx4mk486client15gl__program__ok(gl, program)) {
    _M0FPB7printlnGsE(`program error: ${_M0FP35azhzx4mk486client16gl__program__log(gl, program)}`);
  }
  _M0FP35azhzx4mk486client7gl__use(gl, program);
  const buffer = _M0FP35azhzx4mk486client10gl__buffer(gl);
  return new _M0TP35azhzx4mk486client8Renderer(canvas, gl, program, _M0FP35azhzx4mk486client10gl__attrib(gl, program, "a_pos"), _M0FP35azhzx4mk486client10gl__attrib(gl, program, "a_uv"), _M0FP35azhzx4mk486client11gl__uniform(gl, program, "u_view"), _M0FP35azhzx4mk486client11gl__uniform(gl, program, "u_camera"), _M0FP35azhzx4mk486client11gl__uniform(gl, program, "u_tex"), _M0FP35azhzx4mk486client11gl__uniform(gl, program, "u_tint"), buffer);
}
function _M0MP35azhzx4mk486client8Renderer13upload__atlas(self, image) {
  const tex = _M0FP35azhzx4mk486client11gl__texture(self.gl);
  _M0FP35azhzx4mk486client17gl__bind__texture(self.gl, tex);
  _M0FP35azhzx4mk486client24gl__texture__from__image(self.gl, image);
  _M0FP35azhzx4mk486client7gl__use(self.gl, self.program);
  _M0FP35azhzx4mk486client13gl__uniform1i(self.gl, self.uni_tex, 0);
}
function _M0FP35azhzx4mk486client10push__quad(out, cx, cy, half_l, half_w, angle, u0, v0, u1, v1) {
  const c = _M0FP35azhzx4mk486client10cos__float(angle);
  const s = _M0FP35azhzx4mk486client10sin__float(angle);
  let first = true;
  let corners_buf = [{ _0: -half_l, _1: -half_w }, { _0: half_l, _1: -half_w }, { _0: half_l, _1: half_w }, { _0: -half_l, _1: -half_w }, { _0: half_l, _1: half_w }, { _0: -half_l, _1: half_w }];
  let corners_len = 6;
  let uvs_buf = [{ _0: u0, _1: v0 }, { _0: u1, _1: v0 }, { _0: u1, _1: v1 }, { _0: u0, _1: v0 }, { _0: u1, _1: v1 }, { _0: u0, _1: v1 }];
  let uvs_len = 6;
  let _tmp$2440 = 0;
  while (true) {
    const i = _tmp$2440;
    if (i < 6) {
      if (i < 0 || i >= corners_len) {
        $panic();
      }
      const _bind$108 = corners_buf[i];
      const _lx = _bind$108._0;
      const _ly = _bind$108._1;
      if (i < 0 || i >= uvs_len) {
        $panic();
      }
      const _bind$109 = uvs_buf[i];
      const _u = _bind$109._0;
      const _v = _bind$109._1;
      if (!first) {
        const _p$138 = ",";
        out.val = `${out.val}${_p$138}`;
      }
      first = false;
      const _p$138 = _M0IPC15float5FloatPB4Show10to__string(Math.fround(Math.fround(cx + Math.fround(_lx * c)) - Math.fround(_ly * s)));
      out.val = `${out.val}${_p$138}`;
      const _p$139 = ",";
      out.val = `${out.val}${_p$139}`;
      const _p$140 = _M0IPC15float5FloatPB4Show10to__string(Math.fround(Math.fround(cy + Math.fround(_lx * s)) + Math.fround(_ly * c)));
      out.val = `${out.val}${_p$140}`;
      const _p$141 = ",";
      out.val = `${out.val}${_p$141}`;
      const _p$142 = _M0IPC15float5FloatPB4Show10to__string(_u);
      out.val = `${out.val}${_p$142}`;
      const _p$143 = ",";
      out.val = `${out.val}${_p$143}`;
      const _p$144 = _M0IPC15float5FloatPB4Show10to__string(_v);
      out.val = `${out.val}${_p$144}`;
      _tmp$2440 = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP35azhzx4mk486client8Renderer12begin__frame(self, w, h) {
  _M0FP35azhzx4mk486client12gl__viewport(self.gl, w, h);
  _M0FP35azhzx4mk486client9gl__clear(self.gl, 0.055, 0.176, 0.278);
  _M0FP35azhzx4mk486client9gl__blend(self.gl);
  _M0FP35azhzx4mk486client7gl__use(self.gl, self.program);
}
function _M0MP35azhzx4mk486client8Renderer4draw(self, w, h, cam_x, cam_y, zoom, verts, count) {
  _M0FP35azhzx4mk486client7gl__use(self.gl, self.program);
  const half_w = Math.fround(Math.fround(Math.fround(w) / Math.fround(2)) / zoom);
  const half_h = Math.fround(Math.fround(Math.fround(h) / Math.fround(2)) / zoom);
  _M0FP35azhzx4mk486client13gl__uniform2f(self.gl, self.uni_view, half_w, half_h);
  _M0FP35azhzx4mk486client13gl__uniform2f(self.gl, self.uni_camera, cam_x, cam_y);
  _M0FP35azhzx4mk486client13gl__uniform4f(self.gl, self.uni_tint, 1, 1, 1, 1);
  _M0FP35azhzx4mk486client16gl__bind__buffer(self.gl, self.buffer);
  _M0FP35azhzx4mk486client21gl__buffer__data__csv(self.gl, verts);
  _M0FP35azhzx4mk486client19gl__attrib__pointer(self.gl, self.attr_pos, 2, 4, 0);
  _M0FP35azhzx4mk486client19gl__attrib__pointer(self.gl, self.attr_uv, 2, 4, 2);
  _M0FP35azhzx4mk486client16gl__draw__arrays(self.gl, 0, count);
}
function _M0FP35azhzx4mk483web13player__index(app) {
  const _p$138 = app.tuple;
  const _bind$108 = _p$138.player.status;
  if (_bind$108.$tag === 0) {
    const _Alive = _bind$108;
    const _entity_index = _Alive._0;
    return _entity_index;
  } else {
    return undefined;
  }
}
function _M0FP35azhzx4mk483web15build__vertices(app) {
  const verts = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let quads = 0;
  const _bind$108 = _M0MP35azhzx4mk483sim8Entities9iter__all(app.world.entities);
  const _bind$109 = _bind$108.len;
  const _bind$110 = _bind$108.buf;
  let _tmp$2440 = 0;
  while (true) {
    const _ = _tmp$2440;
    if (_ < _bind$109) {
      const entry = _bind$110[_];
      const _e = entry._1;
      const data = _M0MP35azhzx4mk483sim6Entity4data(_e);
      const _bind$111 = data.kind;
      if (_bind$111 === 1) {
        quads = quads + 1 | 0;
        const _bind$112 = _M0FP35azhzx4mk486client12find__sprite(_M0MP35azhzx4mk486common10EntityType12sprite__name(_e.entity_type));
        if (_bind$112 === undefined) {
        } else {
          const _Some = _bind$112;
          const _s = _Some;
          const _tmp$2441 = _e.transform.position.x;
          const _tmp$2442 = _e.transform.position.y;
          const _tmp$2443 = Math.fround(data.length / Math.fround(2));
          const _tmp$2444 = Math.fround(Math.fround(data.length / Math.fround(2)) / _s.aspect);
          const _p$138 = _e.transform.direction;
          _M0FP35azhzx4mk486client10push__quad(verts, _tmp$2441, _tmp$2442, _tmp$2443, _tmp$2444, Math.fround(Math.fround(_p$138) * Math.fround(Math.fround(3.1415927) / Math.fround(32767))), _s.u0, _s.v0, _s.u1, _s.v1);
        }
      }
      _tmp$2440 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: verts.val, _1: Math.imul(quads, 6) | 0 };
}
function _M0FP35azhzx4mk483web5frame(app, t_ms) {
  const dt = (t_ms - app.last_ms) / 1000;
  app.last_ms = t_ms;
  app.acc = app.acc + dt;
  while (true) {
    if (app.acc >= 0.1) {
      _M0MP35azhzx4mk483sim5World6update(app.world, _M0MP35azhzx4mk486common5Ticks10from__repr(1));
      app.acc = app.acc - 0.1;
      continue;
    } else {
      break;
    }
  }
  if (!app.atlas_uploaded) {
    const img = _M0FP35azhzx4mk486client13image__by__id("atlas");
    if (_M0FP35azhzx4mk486client12image__ready(img)) {
      _M0MP35azhzx4mk486client8Renderer13upload__atlas(app.renderer, img);
      app.atlas_uploaded = true;
    }
  }
  const _bind$108 = _M0FP35azhzx4mk483web13player__index(app);
  if (_bind$108 === undefined) {
  } else {
    const _Some = _bind$108;
    const _idx = _Some;
    const boat = _M0MP35azhzx4mk483sim8Entities5index(app.world.entities, _idx);
    app.cam_x = boat.transform.position.x;
    app.cam_y = boat.transform.position.y;
  }
  const css_w = _M0FP35azhzx4mk486client13window__width();
  const css_h = _M0FP35azhzx4mk486client14window__height();
  if (_M0FP35azhzx4mk486client13canvas__width(app.canvas) !== css_w || _M0FP35azhzx4mk486client14canvas__height(app.canvas) !== css_h) {
    _M0FP35azhzx4mk486client14canvas__resize(app.canvas, css_w, css_h);
  }
  const w = _M0FP35azhzx4mk486client13canvas__width(app.canvas);
  const h = _M0FP35azhzx4mk486client14canvas__height(app.canvas);
  _M0MP35azhzx4mk486client8Renderer12begin__frame(app.renderer, w, h);
  const _bind$109 = _M0FP35azhzx4mk483web15build__vertices(app);
  const _verts = _bind$109._0;
  const _count = _bind$109._1;
  _M0MP35azhzx4mk486client8Renderer4draw(app.renderer, w, h, app.cam_x, app.cam_y, app.zoom, _verts, _count);
  _M0FP35azhzx4mk486client3raf((t) => {
    _M0FP35azhzx4mk483web5frame(app, t);
  });
}
function _M0FP35azhzx4mk483web5start() {
  const canvas = _M0FP35azhzx4mk486client14canvas__by__id("game");
  const renderer = _M0MP35azhzx4mk486client8Renderer3new(canvas);
  const world = _M0MP35azhzx4mk483sim5World13with__terrain(Math.fround(5000), 42n, _M0MP35azhzx4mk486common7Terrain3new());
  const pid = _M0MP35azhzx4mk483sim8PlayerId5human(1);
  const tuple = _M0MP35azhzx4mk483sim11PlayerTuple3new(_M0MP35azhzx4mk483sim10TempPlayer3new(pid, undefined));
  _M0MP35azhzx4mk483sim15PlayerTupleRepo6insert(world.players, pid, tuple);
  const spawn_err = _M0MP35azhzx4mk483sim5World14apply__command(world, pid, _M0FP35azhzx4mk483web5startN6constrS5784);
  const _bind$108 = tuple.player.status;
  let alive;
  if (_bind$108.$tag === 0) {
    alive = "alive";
  } else {
    alive = "dead";
  }
  _M0FPB7printlnGsE(`spawn err=${_M0MPC16option6Option10to__stringGsE(spawn_err)} ${alive}`);
  const app = new _M0TP35azhzx4mk483web3App(canvas, renderer, world, tuple, false, _M0FP35azhzx4mk486client7now__ms(), 0, Math.fround(0), Math.fround(0), Math.fround(6));
  _M0FP35azhzx4mk486client3raf((t) => {
    _M0FP35azhzx4mk483web5frame(app, t);
  });
}
(() => {
  _M0FP35azhzx4mk483web5start();
})();
export { _M0FP35azhzx4mk483web5start as start }
