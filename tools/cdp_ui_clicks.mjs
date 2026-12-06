// Reproducible UI-click regression test using trusted CDP mouse input.
// Guards against the "button looks clickable but a real mouse click is lost"
// class of bugs (e.g. per-frame innerHTML replacement between mousedown/up).
// Usage:
//   1) start Edge headless: --remote-debugging-port=9300 ... anything on :8080
//   2) node tools/cdp_ui_clicks.mjs [port]
import fs from "node:fs";

const port = process.argv[2] || "9300";
const base = "http://127.0.0.1:" + port;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const list = await (await fetch(base + "/json/list")).json();
const page = list.find((t) => t.type === "page" && t.url.includes("8080"));
if (!page) throw new Error("game page not found");

const ws = new WebSocket(page.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
const send = (method, params = {}) =>
  new Promise((res) => {
    const i = ++id;
    pending.set(i, res);
    ws.send(JSON.stringify({ id: i, method, params }));
  });
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m.result);
    pending.delete(m.id);
  }
};
await new Promise((r) => (ws.onopen = r));
await send("Runtime.enable");
await send("Page.enable");
await send("Page.bringToFront");
try { await send("Emulation.setFocusEmulationEnabled", { enabled: true }); } catch {}

const ev = async (expr) => {
  const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true });
  return r && r.result ? r.result.value : undefined;
};
const rect = (sel) =>
  ev("(function(){var e=document.querySelector(" + JSON.stringify(sel) + ");if(!e)return null;var r=e.getBoundingClientRect();if(r.width<=0||r.height<=0)return null;return {x:Math.round(r.left+r.width/2),y:Math.round(r.top+r.height/2)};})()");
const click = async (p) => {
  if (!p) throw new Error("click target missing");
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: p.x, y: p.y });
  await sleep(80);
  await send("Input.dispatchMouseEvent", { type: "mousePressed", x: p.x, y: p.y, button: "left", clickCount: 1 });
  await sleep(80);
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: p.x, y: p.y, button: "left", clickCount: 1 });
};
const results = [];
const check = (name, ok, detail) => {
  results.push({ name, ok, detail });
  console.log((ok ? "PASS " : "FAIL ") + name + (detail ? "  " + detail : ""));
};

await send("Page.navigate", { url: "http://127.0.0.1:8080/?nobots=1&points=1&subdebug=1&hpall=1&pdebug=1" });
for (let i = 0; i < 60; i++) {
  if ((await ev("document.getElementById('start') ? true : false")) === true) break;
  await sleep(250);
}
await sleep(2500);

// 1) footer Settings opens, X closes
await click(await rect('#splash-footer [data-act="dialog:settings"]'));
await sleep(500);
check("settings dialog opens by real click", (await ev("getComputedStyle(document.getElementById('dialog')).display")) === "block");
// settings toggle by real click (fps row twice)
{
  const fpsRow = await rect('[data-act="setting:fps"]');
  const v0 = await ev("localStorage.getItem('fps')");
  await click(fpsRow);
  await sleep(400);
  const v1 = await ev("localStorage.getItem('fps')");
  await click(await rect('[data-act="setting:fps"]'));
  await sleep(400);
  const v2 = await ev("localStorage.getItem('fps')");
  check("settings toggle by real click", v1 !== v0 && v2 !== v1, v0 + " -> " + v1 + " -> " + v2);
}
await click(await rect(".dialog-close"));
await sleep(400);
check("X closes the dialog by real click", (await ev("getComputedStyle(document.getElementById('dialog')).display")) === "none");

// 1b) pressing a button and dragging off must not activate it
{
  const sb = await rect("#start");
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: sb.x, y: sb.y });
  await send("Input.dispatchMouseEvent", { type: "mousePressed", x: sb.x, y: sb.y, button: "left", clickCount: 1 });
  await sleep(120);
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: sb.x + 200, y: sb.y - 120 });
  await sleep(120);
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: sb.x + 200, y: sb.y - 120, button: "left", clickCount: 1 });
  await sleep(1200);
  const stDrag = await ev('document.getElementById("status").innerText');
  check("drag off Start does not start", stDrag === "", JSON.stringify(stDrag));
}

// 2) Start via real click
await click(await rect("#start"));
await sleep(2500);
const st0 = await ev('document.getElementById("status").innerText');
check("Start button works by real click", typeof st0 === "string" && st0.includes("FairmileD"), JSON.stringify(st0));

// leaderboard highlights the player's own row
let meRows = 0;
for (let i = 0; i < 10 && meRows < 1; i++) {
  await sleep(200);
  meRows = await ev("document.querySelectorAll('#board .lb-row.me').length");
}
check("leaderboard highlights the player's row", Number(meRows) >= 1, "me=" + meRows);

// hint overlay becomes visible after spawning
let hintOp = 0;
let hintText = "";
for (let i = 0; i < 12 && hintOp < 0.2; i++) {
  await sleep(200);
  hintOp = parseFloat(await ev("getComputedStyle(document.getElementById('hint')).opacity")) || 0;
  hintText = await ev("document.getElementById('hint').innerText");
}
check("hint overlay is visible after spawn", hintOp >= 0.2 && String(hintText).length > 0, "op=" + hintOp + " text=" + JSON.stringify(String(hintText).slice(0, 24)));

// 3) canvas hold steers the boat (pointer handlers must not eat the canvas)
const mesh = { x: 820, y: 360 };
await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: mesh.x, y: mesh.y });
await send("Input.dispatchMouseEvent", { type: "mousePressed", x: mesh.x, y: mesh.y, button: "left", clickCount: 1 });
await sleep(1800);
const st1 = await ev('document.getElementById("status").innerText');
await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: mesh.x, y: mesh.y, button: "left", clickCount: 1 });
const kn = parseFloat(String(st1).match(/([-0-9.]+)kn/)?.[1] || "0");
check("holding the mouse drives the boat", kn > 5, "speed=" + kn);

// health bar overlay for the player boat (hpall forces bars on full health)
await sleep(300);
const hpCount = await ev("document.querySelectorAll('#labels .hp').length");
check("health bar rendered for the boat", Number(hpCount) >= 1, "hp=" + hpCount);

// weapon triangle overlay: fire and look for a friendly (green) marker
await send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: " ", code: "Space", windowsVirtualKeyCode: 32, nativeVirtualKeyCode: 32 });
await sleep(120);
await send("Input.dispatchKeyEvent", { type: "keyUp", key: " ", code: "Space", windowsVirtualKeyCode: 32, nativeVirtualKeyCode: 32 });
let wpnCount = 0;
for (let i = 0; i < 10 && wpnCount < 1; i++) {
  await sleep(200);
  wpnCount = await ev("document.querySelectorAll('#labels .wpn').length");
}
const wpnColor = await ev("(function(){var w=document.querySelector('#labels .wpn');return w?getComputedStyle(w).borderTopColor:null;})()");
check("friendly weapon triangle rendered", Number(wpnCount) >= 1 && String(wpnColor).includes("58, 255, 140"), "wpn=" + wpnCount + " color=" + wpnColor);

// 4) weapon card selection by real click
const wcards = await ev("[...document.querySelectorAll('.weapon-card')].map(function(b){var r=b.getBoundingClientRect();return {act:b.getAttribute('data-act'),x:Math.round(r.left+r.width/2),y:Math.round(r.top+r.height/2)};})");
if (wcards.length > 1) {
  const second = wcards[1];
  let sel = [];
  for (let i = 0; i < 3 && !sel.includes(second.act); i++) {
    await click({ x: second.x, y: second.y });
    await sleep(700);
    sel = await ev("[...document.querySelectorAll('.weapon-card.selected')].map(function(b){return b.getAttribute('data-act');})");
  }
  check("weapon card selection by real click", sel.includes(second.act), JSON.stringify(sel));

// muzzle flash particles when an armament fires
const pcTotal = async () => {
  const v = await ev("document.body.dataset.pc || '0/0'");
  const parts = String(v).split("/");
  return parts.length > 1 ? parseInt(parts[1] || "0") : 0;
};
const beforeMuzzle = await pcTotal();
await send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: " ", code: "Space", windowsVirtualKeyCode: 32, nativeVirtualKeyCode: 32 });
await sleep(120);
await send("Input.dispatchKeyEvent", { type: "keyUp", key: " ", code: "Space", windowsVirtualKeyCode: 32, nativeVirtualKeyCode: 32 });
let afterMuzzle = beforeMuzzle;
for (let i = 0; i < 10 && afterMuzzle <= beforeMuzzle; i++) {
  await sleep(120);
  afterMuzzle = await pcTotal();
}
check("muzzle flash particles on firing", afterMuzzle > beforeMuzzle, beforeMuzzle + " -> " + afterMuzzle);
} else {
  check("weapon card selection by real click", false, "fewer than 2 cards");
}

// 5) upgrade card by real click (needs ?points=1); prefer a submarine
const prefer = await ev("(function(){var b=document.querySelector('#upgrade button[data-act=\"upgrade:type_viic\"]')||document.querySelector('#upgrade button[data-act^=\"upgrade:\"]');return b?b.getAttribute('data-act'):null;})()");
const card = prefer ? await rect('#upgrade button[data-act="' + prefer + '"]') : null;
if (!card) {
  check("upgrade card present", false, "no card (score not granted?)");
} else {
  await click(card);
  await sleep(2200);
  const st2 = await ev('document.getElementById("status").innerText');
  check("upgrade card works by real click", typeof st2 === "string" && !st2.startsWith("FairmileD"), prefer + " -> " + JSON.stringify(st2));
  const activeBtn = await rect('[data-act="control:active"]');
  if (activeBtn) {
    const before = await ev("document.querySelector('[data-act=\"control:active\"]').innerText");
    await click(activeBtn);
    let after = before;
    for (let i = 0; i < 8 && after === before; i++) {
      await sleep(300);
      after = await ev("document.querySelector('[data-act=\"control:active\"]').innerText");
    }
    check("submarine sensor button works", before !== after, before + " -> " + after);
  } else {
    check("submarine sensor button works", false, "control not found after upgrade");
  }
  const surf = await rect('[data-act="control:surface"]');
  if (surf) {
    const beforeSub = await ev("document.body.dataset.sub || ''");
    await click(surf);
    let afterSub = beforeSub;
    for (let i = 0; i < 10 && afterSub === beforeSub; i++) {
      await sleep(300);
      afterSub = await ev("document.body.dataset.sub || ''");
    }
    check(
      "submarine surface button works (sim state)",
      afterSub !== beforeSub && String(afterSub).startsWith("1"),
      beforeSub + " -> " + afterSub,
    );
  }
}

// 5) keyboard activation: Enter on the focused Start button (native sequence)
await send("Page.navigate", { url: "http://127.0.0.1:8080/?nobots=1" });
for (let i = 0; i < 60; i++) {
  if ((await ev("document.getElementById('start') ? true : false")) === true) break;
  await sleep(250);
}
await sleep(2000);
await ev("document.getElementById('start').focus()");
await send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13 });
await sleep(60);
await send("Input.dispatchKeyEvent", { type: "char", key: "Enter", code: "Enter", text: "\r", unmodifiedText: "\r", windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13 });
await sleep(60);
await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13 });
await sleep(2500);
const stk = await ev('document.getElementById("status").innerText');
check("Enter on focused Start starts the game", typeof stk === "string" && stk.includes("FairmileD"), JSON.stringify(stk));

// 6) touch activation: tap Start
await send("Page.navigate", { url: "http://127.0.0.1:8080/?nobots=1" });
for (let i = 0; i < 60; i++) {
  if ((await ev("document.getElementById('start') ? true : false")) === true) break;
  await sleep(250);
}
await sleep(2000);
const stBtn = await rect("#start");
await send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: stBtn.x, y: stBtn.y, id: 1 }] });
await sleep(90);
await send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
await sleep(2500);
const stt = await ev('document.getElementById("status").innerText');
check("tapping Start starts the game", typeof stt === "string" && stt.includes("FairmileD"), JSON.stringify(stt));

// 7) respawn menu: stored score, level arrows, respawn card
await send("Page.navigate", { url: "http://127.0.0.1:8080/?killme=1&deadpoints=1&nobots=1&subdebug=1" });
for (let i = 0; i < 60; i++) {
  if ((await ev("document.getElementById('start') ? true : false")) === true) break;
  await sleep(250);
}
await sleep(2000);
await click(await rect("#start"));
for (let i = 0; i < 60; i++) {
  if ((await ev("getComputedStyle(document.getElementById('menu')).display")) === "flex") break;
  await sleep(250);
}
let spawnScore = "";
for (let i = 0; i < 40; i++) {
  spawnScore = await ev("document.body.dataset.spawnscore || ''");
  if (String(spawnScore).startsWith("120")) break;
  await sleep(250);
}
check("respawn menu reads the stored score", String(spawnScore).startsWith("120/3"), spawnScore);
const head0 = await ev("document.querySelector('.ship-head') ? document.querySelector('.ship-head').innerText : ''");
check("respawn level arrow appears", String(head0).includes("▶"), JSON.stringify(head0));
const grid0 = await ev("document.querySelector('.ship-grid') ? document.querySelector('.ship-grid').innerText : ''");
let head1 = "";
let grid1 = grid0;
for (let i = 0; i < 3; i++) {
  const next = await rect('[data-act="spawnlevel:next"]');
  if (next) await click(next);
  await sleep(600);
  head1 = await ev("document.querySelector('.ship-head').innerText");
  grid1 = await ev("document.querySelector('.ship-grid').innerText");
  if (String(head1).includes("Level 2")) break;
}
check("respawn next arrow changes level", String(head1).includes("Level 2") && grid1 !== grid0, JSON.stringify(head1));
let headPrev = "";
for (let i = 0; i < 3; i++) {
  const prev = await rect('[data-act="spawnlevel:prev"]');
  if (prev) await click(prev);
  await sleep(600);
  headPrev = await ev("document.querySelector('.ship-head').innerText");
  if (String(headPrev).includes("Level 1")) break;
}
check("respawn prev arrow returns to level 1", String(headPrev).includes("Level 1"), JSON.stringify(headPrev));
await click(await rect('.ship-card'));
await sleep(2200);
const menuAfter = await ev("getComputedStyle(document.getElementById('menu')).display");
const stAfter = await ev('document.getElementById("status").innerText');
check("respawn card works by real click", menuAfter === "none" && String(stAfter).includes("FairmileD"), menuAfter + " " + JSON.stringify(stAfter));

const failed = results.filter((r) => !r.ok);
console.log(failed.length ? "FAILED " + failed.length + "/" + results.length : "ALL PASS " + results.length);
process.exit(failed.length ? 1 : 0);
