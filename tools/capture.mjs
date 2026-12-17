// Captures pleine page : node capture.mjs <dossier> <base> route1 route2 …
import { chromium } from "playwright"; import fs from "fs";
const [dir, base, ...routes] = process.argv.slice(2);
fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch();
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const c = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" }); const p = await c.newPage();
  for (const r of routes) {
    const res = await p.goto(base + r, { waitUntil: "networkidle" });
    await p.evaluate(async () => { for (const i of document.images) i.loading = "eager"; await Promise.all([...document.images].filter(i => i.offsetParent).map(i => i.decode().catch(() => 0))); });
    const n = (r.replace(/^\/|\/$/g, "").replace(/\//g, "_") || "accueil") + "_" + w + ".jpg";
    await p.screenshot({ path: dir + "/" + n, fullPage: true, type: "jpeg", quality: 72 }); console.log(res.status(), n);
  }
  await c.close();
}
await b.close();
