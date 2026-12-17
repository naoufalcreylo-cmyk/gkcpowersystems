// Captures en mouvement : défilement réel, captures à intervalles. node motionshot.mjs <path> <W>x<H> <n>
import { chromium } from "playwright"; const [path, size, n = "10"] = process.argv.slice(2); const [w, h] = size.split("x").map(Number);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: w < 500 ? 2 : 1 });
const errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
await p.goto((process.env.BASE || "http://127.0.0.1:4380") + path, { waitUntil: "networkidle" }); await p.waitForTimeout(1800);
const H = await p.evaluate(() => document.documentElement.scrollHeight); const name = path.replace(/\W+/g, "_") || "home";
for (let i = 0; i < +n; i++) { const y = Math.round((H - h) * i / (+n - 1)); await p.evaluate((y) => window.lenis ? window.lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y), y); await p.mouse.wheel(0, 1); await p.waitForTimeout(1300); await p.screenshot({ path: `../private/screens/m_${name}_${w}_${i}.jpg`, type: "jpeg", quality: 70 }); }
console.log("erreurs:", errs); await b.close();
