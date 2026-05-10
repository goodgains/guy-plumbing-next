import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";

const edgePath = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const baseUrl = process.argv[2];

if (!baseUrl) {
  console.error("Usage: node scripts/mobile-audit.mjs <preview-url>");
  process.exit(1);
}

const port = 9344;
const browser = spawn(edgePath, [
  "--headless=new",
  "--disable-gpu",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${join(tmpdir(), `edge-cdp-audit-${Date.now()}`)}`,
]);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function sendFactory(ws) {
  let id = 0;
  const pending = new Map();

  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      pending.get(message.id)(message);
      pending.delete(message.id);
    }
  };

  return (method, params = {}) =>
    new Promise((resolve) => {
      const requestId = ++id;
      pending.set(requestId, resolve);
      ws.send(JSON.stringify({ id: requestId, method, params }));
    });
}

const auditExpression = String.raw`
(() => {
  const innerWidth = window.innerWidth;
  const root = document.documentElement;
  const offenders = Array.from(document.querySelectorAll("body *"))
    .map((element) => {
      const rect = element.getBoundingClientRect();
      return {
        tag: element.tagName,
        className: String(element.className || "").slice(0, 120),
        left: Math.round(rect.left),
        right: Math.round(rect.right),
        width: Math.round(rect.width),
        text: String(element.textContent || "").trim().slice(0, 60),
      };
    })
    .filter((item) => item.left < -2 || item.right > innerWidth + 2 || item.width > innerWidth + 2)
    .slice(0, 12);

  return {
    innerWidth,
    clientWidth: root.clientWidth,
    scrollWidth: root.scrollWidth,
    bodyScrollWidth: document.body.scrollWidth,
    overflow: Math.max(root.scrollWidth, document.body.scrollWidth) - innerWidth,
    offenders,
  };
})()
`;

const cases = [
  ["home-375", 375, 667, "/"],
  ["home-390", 390, 844, "/"],
  ["sewer-city-412", 412, 915, "/ביובית-בתל-אביב"],
  ["blog-430", 430, 932, "/blog/סודה-קאוסטית-מידע-והוראות-שימוש"],
];

try {
  await sleep(1500);
  const page = await fetch(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(baseUrl)}`, {
    method: "PUT",
  }).then((response) => response.json());
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve) => {
    ws.onopen = resolve;
  });
  const send = await sendFactory(ws);
  await send("Page.enable");

  const results = [];
  for (const [name, width, height, path] of cases) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: true,
    });
    await send("Page.navigate", { url: new URL(path, baseUrl).toString() });
    await sleep(3000);
    const response = await send("Runtime.evaluate", {
      expression: auditExpression,
      returnByValue: true,
    });

    results.push({
      name,
      width,
      height,
      ...response.result.result.value,
    });
  }

  console.log(JSON.stringify(results, null, 2));
  ws.close();
} finally {
  browser.kill();
}
