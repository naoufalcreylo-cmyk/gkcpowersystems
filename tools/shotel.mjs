// Capture d'un élément : node shotel.mjs <path> <w>x<h> <selector> <name> [hover-selector]
import { chromium } from "playwright";
const [path, size, sel, name, hover] = process.argv.slice(2); const [w, h] = size.split("x").map(Number);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
await p.goto((process.env.BASE || "http://127.0.0.1:4380") + path, { waitUntil: "networkidle" });
const el = p.locator(sel).first(); await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(400);
await p.evaluate(async () => { for (const i of document.images) i.loading = "eager"; await Promise.all([...document.images].map((i) => i.decode().catch(() => 0))); });
if (hover) { await p.locator(hover).first().hover(); await p.waitForTimeout(+(process.env.WAIT || 700)); }
await el.screenshot({ path: `../private/screens/${name}.jpg`, type: "jpeg", quality: 80 }); console.log(name);
await b.close();
