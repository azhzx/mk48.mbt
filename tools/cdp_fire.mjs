// Reproducible click-to-fire / Space-fire verification using trusted CDP input.
// Usage:
//   1) start Edge:  --headless=new --remote-debugging-port=9225 ... http://127.0.0.1:8080/?nobots=1
//   2) node tools/cdp_fire.mjs [output.png]
import fs from "node:fs";

const base = "http://127.0.0.1:9225";
const outPath = process.argv[2] || "";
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

const evalv = async (expr) => {
  const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true });
  return r?.result?.value;
};

for (let i = 0; i < 40; i++) {
  if ((await evalv("document.readyState")) === "complete") break;
  await sleep(500);
}
await sleep(2000);
await evalv("document.getElementById('start')?.click()");
await sleep(4000);

const read = () =>
  evalv("document.getElementById('weapons').innerText.replace(/\\n/g,'|')");

const before = await read();
await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 800, y: 300 });
await sleep(300);
await send("Input.dispatchMouseEvent", { type: "mousePressed", x: 800, y: 300, button: "left", clickCount: 1 });
await sleep(90);
await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: 800, y: 300, button: "left", clickCount: 1 });
await sleep(1000);
const afterClick = await read();
await send("Input.dispatchKeyEvent", { type: "keyDown", key: " ", code: "Space", windowsVirtualKeyCode: 32, nativeVirtualKeyCode: 32 });
await sleep(900);
await send("Input.dispatchKeyEvent", { type: "keyUp", key: " ", code: "Space", windowsVirtualKeyCode: 32, nativeVirtualKeyCode: 32 });
await sleep(600);
const afterSpace = await read();

if (outPath) {
  const shot = await send("Page.captureScreenshot", { format: "png" });
  if (shot?.data) fs.writeFileSync(outPath, Buffer.from(shot.data, "base64"));
}
console.log(JSON.stringify({ before, afterClick, afterSpace }, null, 2));
const firedClick = before !== afterClick;
const firedSpace = afterClick !== afterSpace;
process.exit(firedClick && firedSpace ? 0 : 1);
