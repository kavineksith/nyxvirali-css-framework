import { chromium } from "playwright";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const page = "http://127.0.0.1:8931/tests/fixtures/visual.html";
const outDir = path.join(root, "tests/fixtures/shots");
const browser = await chromium.launch();

async function shoot(name, { viewport = { width: 1440, height: 1000 }, theme, dir, actions } = {}) {
  const context = await browser.newContext({ viewport });
  const pg = await context.newPage();
  const errors = [];
  pg.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  pg.on("console", (m) => { if (m.type() === "error") errors.push(`console: ${m.text()}`); });
  await pg.goto(page);
  if (theme) await pg.evaluate((t) => document.documentElement.setAttribute("data-theme", t), theme);
  if (dir) await pg.evaluate((d) => document.documentElement.setAttribute("dir", d), dir);
  if (actions) await actions(pg);
  await pg.waitForTimeout(250);
  await pg.screenshot({ path: path.join(outDir, `${name}.png`), fullPage: true });
  if (errors.length) console.log(`[${name}] JS errors:`, errors.join(" | "));
  else console.log(`[${name}] no JS errors`);
  await context.close();
}

import { mkdir } from "node:fs/promises";
await mkdir(outDir, { recursive: true });

await shoot("light-desktop");
await shoot("dark-desktop", { theme: "dark" });
await shoot("rtl-desktop", { dir: "rtl", actions: async (pg) => {
  // open the offcanvas in RTL to verify the critical fix
  await pg.click("[data-nyxvirali-offcanvas-open]");
  await pg.waitForTimeout(350);
} });
await shoot("mobile", { viewport: { width: 390, height: 900 } });
await shoot("interactions", { actions: async (pg) => {
  await pg.click("[data-nyxvirali-dropdown-trigger]");
  await pg.waitForTimeout(200);
  await pg.screenshot({ path: path.join(outDir, "dropdown-open.png") });
  await pg.keyboard.press("Escape");
  await pg.click("#toast-btn");
  await pg.waitForTimeout(300);
} });

await browser.close();
console.log("done");
