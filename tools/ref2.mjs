import { chromium } from "playwright"; import fs from "fs"; const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("https://gkcbymem.com/", { waitUntil: "networkidle" });
const links = await p.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => [a.textContent.trim(), a.href]).filter((x) => x[0]));
console.log(JSON.stringify(links));
const u = links.find((l) => /f.rences/i.test(l[0]))?.[1];
if (u) { await p.goto(u, { waitUntil: "networkidle" }); for (let y = 0; y < 8000; y += 700) { await p.mouse.wheel(0, 700); await p.waitForTimeout(500); }
  await p.screenshot({ path: "../private/ref/refs_full.jpg", fullPage: true, type: "jpeg", quality: 70 });
  const imgs = await p.evaluate(() => [...document.images].map((i) => [i.currentSrc || i.src, i.naturalWidth, i.naturalHeight, i.alt]));
  fs.writeFileSync("../private/ref/refs_imgs.json", JSON.stringify(imgs, null, 1)); console.log(imgs.length, JSON.stringify(imgs).slice(0, 4000)); }
await b.close();
