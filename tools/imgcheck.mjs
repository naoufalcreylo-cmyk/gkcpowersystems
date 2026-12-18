import { chromium } from "playwright";
const [path, w = 1440] = process.argv.slice(2);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w, height: 900 } });
await p.goto("http://127.0.0.1:4380" + path, { waitUntil: "networkidle" });
for (let y = 0; y < 12000; y += 600) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(120); }
await p.waitForTimeout(1500);
const r = await p.evaluate(() => [...document.querySelectorAll(".sq img, .fig img")].map((i) => ({ src: (i.currentSrc || i.src).split("/").pop().slice(0, 60), nw: i.naturalWidth, w: Math.round(i.getBoundingClientRect().width), cls: getComputedStyle(i.closest(".sq,.fig")).opacity })).filter((x) => !x.nw || x.nw < x.w));
console.log(JSON.stringify(r, null, 0)); await b.close();
