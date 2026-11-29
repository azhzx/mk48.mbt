# mk48.mbt：完全对齐上游 Rust 实现（MoonBit → JS）实施计划

> **执行方式**：阶段化推进，每阶段结束必须过验收门（命令 + 输出留存）。任务用 - [ ] 勾选。

**目标**：把 `/Users/Admin/Desktop/mk48.mbt` 重做成**唯一实现 = MoonBit**、`moon build --target js` 产出浏览器可运行的 ES 模块，行为与 `/Users/Admin/Desktop/mk48/mk48`（commit `277fa87`）逐模块对齐；仓库内**不再有任何手写 JS 游戏逻辑**，也不再有虚假声明。

**架构**：`common`（定点数/实体数据/地形/协议）→ `sim`（世界模拟，客户端与服务端共用）→ `server`（tick、contacts 出站、命令校验、队伍/排行榜）与 `client`（WebGL2 渲染、DOM HUD、输入、音频）→ `web`（入口）。全部 MoonBit，经 JS 后端打包为单个 ESM；`index.html` 只是外壳。

**技术栈**：MoonBit 0.1.20261126、`--target js`、WebGL2、DOM/WebAudio/WebSocket 通过 `extern "js"` 绑定、`moonbitlang/async`。

**依据**：2026-11-29 审计报告 + 上游源码实测规模（common 5,258 行 / server 7,115 行 / client 6,267 行，共 18,640 行 Rust）。

---

## 0. 硬性约束（不可协商）

1. **目标平台只有 JS**：`moon.mod` 设 `preferred_target = "js"`；构建脚本只跑 `--target js`。
2. **不允许手写 JS 承载游戏逻辑**：最终 `web/static/js/` 清空；`game.js` 迁移完成后删除。
3. **不允许虚假内容**：README/PORT_STATUS/docs/注释里不能由命令复现的陈述一律删除或改写。
4. **对齐以上游为准**：任何差异必须有上游源码依据，不允许“我觉得更好”。
5. **行为改动先写测试**（优先黑盒），测试必须能在 CI 复现。
6. **金标准来自上游二进制**：用 cargo 构建上游导出 fixtures（地形、轨迹、碰撞、协议字节、contacts），MoonBit 测试逐值比对。

---

## 1. 目标形态

### 1.1 目录

~~~
common/          定点数、Angle/Ticks/Altitude/Velocity、Transform、Guidance、
                 EntityData(+gen)、Terrain、noise、protocol、complete、contact、death_reason
sim/             World、Entities、Entity、Extension、physics、collision、
                 inbound（命令）、outbound（contacts）、mutation、spawn、arena、bot、team
server/          新增：tick 循环、玩家会话、命令校验、contacts 广播、排行榜、聊天、队伍
client/          重写：camera、interpolated、sprite、background、particle、trail、
                 tessellation、animation、weather、ui/*、input、audio、settings、ffi/*
web/             入口：boot(canvas)、生命周期；start() 导出给 index.html
bridge/          迁移期调试导出（P9 后删除）
tools/fixtures/  Rust 侧 fixture 生成器 + MoonBit 侧比对器
~~~

### 1.2 构建与产物

~~~bash
moon build --target js --release
# → _build/js/release/build/web/web.js   (ESM)
# → 复制为 web/static/pkg/mk48.js
~~~

~~~html
<!-- web/static/index.html 最终形态 -->
<canvas id="game"></canvas>
<script type="module" src="pkg/mk48.js"></script>
~~~

### 1.3 传输（静态部署与真多人共用同一份协议）

| 宿主 | 用途 | 说明 |
|---|---|---|
| Web Worker | 默认（GitHub Pages 静态） | 客户端与 worker 之间走**真实协议字节**，不调用内部函数 |
| Node + WebSocket | 真多人 | `node server.js --port 8080`，客户端 `?server=ws://…` |

---

## 2. 上游 → MoonBit 文件映射

| 上游 | 本项目 | 状态 |
|---|---|---|
| `common/src/{angle,ticks,altitude,velocity,guidance,transform,util,terrain}.rs` | `common/*.mbt` | 已有，需逐值复核 |
| `common/src/entity.rs` + `entity/*` + `entities.json` | `common/entity_data.mbt` + `entity_data_gen.mbt` | 已有（137 类型），需对拍 |
| `common/src/{protocol,complete,contact,death_reason}.rs` | `common/{protocol,complete,contact,death_reason}.mbt` | **缺，P3** |
| `server/src/{world,entities,entity,entity_extension,collision,world_*}.rs` | `sim/*.mbt` | 骨架已有，P1 修 P0，P4 补齐 |
| `server/src/{arena,player,team,bot,protocol,server,terrain_pool,contact_ref,complete_ref}.rs` | `sim/` + `server/` | 部分缺，P4 |
| `client/src/{camera,sprite,background,particle,trail,tessellation,animation,weather,sortable_sprite}.rs` | `client/*.mbt` | **stub，P6** |
| `client/src/{game,state,interpolated,interpolated_contact,armament,audio,settings}.rs` | `client/*.mbt` | **stub，P7/P8** |
| `client/src/ui/*.rs`（17 个组件） | `client/ui/*.mbt` | **缺，P7** |
| `client/src/ui/translations/*` | `client/ui/translations.mbt` | **缺，P10** |
| `client/src/shaders/*` | `web/static/shaders/*` | 已字节一致，保留 |

---

## 3. 阶段与任务

### P0 冻结与清理（1–2 天）

- [ ] `moon.mod`：`preferred_target = "js"`。
- [ ] 删除 `client/` 现有 12 个 stub 文件（14 编译错误、0 可用实现）。
- [ ] 删除 `web/main.mbt` stub 与 `@client` 引用。
- [ ] 重写 `build.sh`：`moon check` → `moon test` → `moon build --target js` → 复制产物，任一步失败即退出。
- [ ] `.github/workflows/ci.yml`：上述三步 + 失败即红。
- [ ] 删除 `README_PORT.md`。
- [ ] 重写 `README.md` / `README.mbt.md` / `PORT_STATUS.md`：只保留可复现陈述。
- [ ] 删除 `PORT_STATUS.md` 自相矛盾段落。
- [ ] 删除 `docs/web-client.md` 中 “mirrors the MoonBit packages one-to-one”。
- [ ] 生产页面调试入口（`?score/?kill/?damage/?spawn/?autofire/?nobots`、`window.game`）移入 dev 构建。
- [ ] 删除 `web/data/` 重复资源。

**验收**：`moon check` 0 error；`moon test` exit 0；`./build.sh` exit 0；README 中每个数字可由 CI 复现。

### P1 修 sim 的 6 个 P0（2 天）

- [ ] **视距**：`sim/world_outbound.mbt` 的 `reciprocal` 改 `1/(r*r)`；测试 G5 300 m 可见 / 400 m 不可见。
- [ ] **拾取**：`CollectedBy` 传 `boats[0].player`；测试船压过 scrap → 分数 +2、实体移除。
- [ ] **炮塔**：`Entity::update_turret_aim` 直接改 `extension_mut().turrets`；测试瞄准 1 s 角度变化且受 `within_azimuth` 约束。
- [ ] **吃水**：`min_altitude` 加 `data.draft.max(altitude_unit)`；测试浅水高度 = 地形 + draft。
- [ ] **负索引**：`world_inbound` 拒绝 `< 0`；测试 `fire: Some(-1)` 返回错误而非崩溃。
- [ ] **地形生命周期**：`World::update` 前后调用 `terrain.pre_update()/post_update()`；测试编辑地形后 `updated` 收敛为 RLE。

**验收**：新增 ≥6 用例先红后绿；`moon test` 全绿。

### P2 数据表 137 类型对齐（1–2 天）

- [ ] `tools/entity_dump`：从 `common/entity_data_gen.mbt` 导出全部 137 类型字段。
- [ ] Rust fixture 导出权威值，逐字段比对。
- [ ] 修正 gen 表中全部不一致（等级 1–10、AA、damage、speed、draft、depth、armament 布局）。

**验收**：137/137，逐字段 diff = 0，`entity_parity_test` 固化。

### P3 协议层移植（4–6 天）

- [ ] `common/protocol.mbt`：`Command`/`ClientRequest`/`ServerMessage` 字节编解码，与上游字节兼容。
- [ ] `common/complete.mbt`、`common/contact.mbt`：`Update`/`Complete`/`TerrainUpdate`、`ContactRef{visible,known,uncertainty}`。
- [ ] `common/death_reason.mbt` 归位（当前在 sim）。
- [ ] 编解码测试：Rust fixture 字节流往返比对。

**验收**：100+ fixture 字节一致（含定点化）。

### P4 服务端移植（8–12 天）

- [ ] `sim/world_outbound.mbt` 完整重写：visual/radar/sonar × 被动/主动 × 噪声 × 不确定度。
- [ ] `server/server.mbt`：tick 循环、玩家会话、命令校验、超时踢出。
- [ ] `server/team.mbt`、`server/protocol.mbt`（WebSocket 帧）、排行榜、聊天。
- [ ] `sim/bot.mbt` 按 `bot.rs` 完整移植（团队、躲雷、飞机回收、升级）。
- [ ] `sim/arena.mbt` 回收环改 16 槽。
- [ ] Worker 宿主 `server/worker.mbt`（同一代码，`postMessage` 传输）。

**验收**：Node 起服 + 两个 headless 客户端联机：出生/开火/击沉/升级/聊天/重连 全过；contacts 与 fixture 一致。

### P5 客户端基础设施：JS 绑定（5–7 天）

- [ ] `client/ffi/gl.mbt`：WebGL2 绑定（context/shader/buffer/texture/uniform/draw/framebuffer），约 60 个 `extern "js"`。
- [ ] `client/ffi/dom.mbt`：元素创建/文本/class/style/事件/measure。
- [ ] `client/ffi/audio.mbt`：AudioContext、buffer source、gain、pan。
- [ ] `client/ffi/input.mbt`：pointer/keyboard/touch/wheel、requestAnimationFrame。
- [ ] `client/ffi/storage.mbt`：settings 持久化。
- [ ] 冒烟页：MoonBit 画三角形 + DOM 按钮 + 音频。

**验收**：浏览器无 console error；冒烟页截图。

### P6 渲染移植（8–12 天）

- [ ] `client/background.mbt`：terrain 贴图、8 个 shader、shadow pass。
- [ ] `client/sprite.mbt` + `sortable_sprite.mbt`：atlas、normal map、sort key。
- [ ] `client/particle.mbt`、`trail.mbt`、`tessellation.mbt`、`animation.mbt`、`weather.mbt`。
- [ ] `client/camera.mbt`：与 `camera.rs` 同参数。
- [ ] `client/interpolated.mbt`、`interpolated_contact.mbt`：插值窗口与预测。

**验收**：固定 seed/相机的截图与旧 JS 渲染逐像素对比通过。

### P7 UI 移植（8–12 天）

- [ ] `client/ui/dom.mbt`：极简组件树 + patch（对应 Yew）。
- [ ] 17 个组件：status/upgrade/ship_menu/leaderboard/chat/team/hint/respawn/spawn/logo/四个对话框/sprite/phrases。
- [ ] `sprites_css.json` 与 CSS 原样搬运。
- [ ] 删除自造 minimap 与“玩家驾驶舰载机”。

**验收**：DOM 结构与上游逐项对照；交互 E2E 通过。

### P8 联调：contacts 驱动（5–8 天）

- [ ] 客户端只渲染 contacts，禁止遍历世界（含 labels、music、minimap、bot 目标）。
- [ ] 输入 → 命令 → 服务端 → 快照 端到端时序。
- [ ] 主动传感器真实生效（扫描/暴露/冷却）。

**验收**：视野外不可见；下潜潜艇仅声呐可见；雷达延迟可见。

### P9 切换管线，删除 JS（2–3 天）

- [ ] `index.html` 只加载 `pkg/mk48.js`。
- [ ] 删除 `web/static/js/{game,gl,audio,noise}.js`。
- [ ] 删除 `web/static/data/entities.json`（运行时不再需要）。
- [ ] 删除 `bridge/`。
- [ ] 门禁脚本：`web/static/js` 非空则 CI 失败。

**验收**：`grep -rn "game.js" web/static` 无结果；线上可玩；`web/static/js` 已删。

### P10 UX 补齐（6–10 天）

- [ ] 设置（AA/动画/圆形 HUD/波浪/阴影/FPS/队伍面板）+ 持久化。
- [ ] i18n：上游 translations 全部迁移。
- [ ] 音频距离衰减 + 声像；未使用音效接上。
- [ ] 触屏 pinch zoom、移动端安全区。
- [ ] 软阴影、antialias 可配。
- [ ] manifest/favicon/OG meta。

### P11 验收（4–6 天）

- [ ] `tools/fixtures`：Rust 导出（地形/轨迹/碰撞/协议/contacts/spawn/bot 决策）+ MoonBit 比对器。
- [ ] 截图基线：桌面 1440×900、移动 390×844，逐像素 diff < 0.5%。
- [ ] E2E 12 场景：出生/移动/开火/命中/击沉/升级/复活/聊天/队伍/断线/重连/退出。
- [ ] 性能：60 fps @ 100 bots。

### P12 文档重写（1 天）

- [ ] `README.md`：定位 + 构建 + 测试 + 证据，数字自动生成。
- [ ] `docs/parity.md`：上游文件 ↔ MoonBit 文件 ↔ 测试 ↔ 证据命令。
- [ ] `PORT_STATUS.md`：只列未实现项，空表示完全对齐。

---

## 4. 删除清单（删除所有虚假内容）

| 路径 | 处理 |
|---|---|
| `web/static/js/game.js`、`gl.js`、`audio.js`、`noise.js` | P9 删除（迁移期放 `web/legacy/`，不加载） |
| `client/*.mbt`（12 个 stub） | P0 删除，P5–P7 重写 |
| `web/main.mbt` | P0 删除，P9 由 `web/boot.mbt` 取代 |
| `README_PORT.md` | 删除 |
| “343 tests all passing” | 改为 CI 输出 |
| `PORT_STATUS.md` 矛盾段落、`docs/web-client.md` one-to-one | 改写 |
| `web/data/`（约 10 MB 重复资源） | 删除 |
| 生产调试参数与 `window.game` | 移入 dev 构建 |
| `build.sh` 旧路径 `target/wasm/...` | 重写 |
| `cmd/demo.mbt` 死代码 | 删除或接入测试 |

---

## 5. 验证体系

| 层 | 手段 | 通过标准 |
|---|---|---|
| 单元 | `moon test` | 全绿 |
| 对拍 | Rust fixture ↔ MoonBit | 0 diff（容差 ≤1 LSB） |
| 协议 | 字节往返 + 跨实现互解 | 100+ fixture 一致 |
| 联机 | 双客户端 E2E | 12 场景全过 |
| 视觉 | 截图 diff | < 0.5% 像素 |
| 构建 | `moon check` / `build.sh` / CI | 0 error |

---

## 6. 排期（单人）

| 阶段 | 人日 |
|---|---|
| P0 | 1–2 |
| P1 | 2 |
| P2 | 1–2 |
| P3 | 4–6 |
| P4 | 8–12 |
| P5 | 5–7 |
| P6 | 8–12 |
| P7 | 8–12 |
| P8 | 5–8 |
| P9 | 2–3 |
| P10 | 6–10 |
| P11 | 4–6 |
| P12 | 1 |
| **合计** | **55–83 人日** |

里程碑：M1 第1周 P0–P2；M2 第3周 P3–P4；M3 第6周 P5–P7；M4 第8周 P8–P9；M5 第10周 P10–P12。

---

## 7. 风险

| 风险 | 缓解 |
|---|---|
| WebGL/DOM 绑定量大 | P5 冒烟页先行，只绑用到的 API |
| 像素级对齐困难 | 固定相机/seed 基线，逐 pass 对比 |
| 协议字节兼容 | 先 fixture 对拍再写逻辑 |
| 周期长 | 每阶段独立验收，中途交付但不得声称“完全一致” |
| 上游更新 | 固定 `277fa87`，升级单列阶段 |

---

## 8. 默认决策（不另行确认，按此执行）

1. **单机部署**：Web Worker 承载 `server`，走真实协议；Node WebSocket 为可选真多人。
2. **删除 minimap 与“驾驶舰载机”**：上游没有。
3. **i18n**：只迁移上游已有语言。
4. **不留 JS 兜底**：P9 之后回归只修 MoonBit。
