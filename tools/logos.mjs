import { chromium } from "playwright"; import fs from "fs"; const D = "../private/logos/";
const UA = { "User-Agent": "Mozilla/5.0 image-search-script" };
for (const [n, u] of [["nexans", "https://upload.wikimedia.org/wikipedia/commons/7/75/Logo_Nexans.svg"], ["somfy", "https://upload.wikimedia.org/wikipedia/commons/7/78/Somfy_logo.svg"], ["hikvision", "https://upload.wikimedia.org/wikipedia/commons/a/ad/Hikvision_logo.svg"], ["barry-callebaut", "https://upload.wikimedia.org/wikipedia/commons/5/55/Barry_Callebaut_logo.svg"]]) { const r = await fetch(u, { headers: UA }); fs.writeFileSync(D + n + ".svg", Buffer.from(await r.arrayBuffer())); console.log(n, r.status); await new Promise((s) => setTimeout(s, 1500)); }
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
for (const [n, u] of [["zkteco", "https://www.zkteco.com/"], ["imou", "https://www.imoulife.com/"], ["elkron", "https://www.elkron.com/"], ["finsecur", "https://www.finsecur.com/"], ["agma", "https://www.agma.ma/"]]) {
  try { await p.goto(u, { waitUntil: "domcontentloaded", timeout: 40000 }); await p.waitForTimeout(3000);
    const c = await p.evaluate(() => { const out = []; document.querySelectorAll("header img, img[class*=logo i], img[alt*=logo i], img[src*=logo i], a[class*=logo i] img, [class*=logo i] svg, header svg").forEach((e) => { if (e.tagName === "IMG") out.push(["img", e.currentSrc || e.src, e.naturalWidth, e.naturalHeight]); else out.push(["svg", e.outerHTML.length > 300 ? e.outerHTML : "", e.getBoundingClientRect().width, e.getBoundingClientRect().height]); }); return out.slice(0, 6); });
    console.log(n, JSON.stringify(c.map((x) => [x[0], String(x[1]).slice(0, 160), x[2], x[3]])));
    const best = c.find((x) => x[1] && x[2] > 40); if (best) { if (best[0] === "img") { const r = await fetch(best[1], { headers: UA }); const ext = (best[1].match(/\.(svg|png|webp|jpe?g)/i) || [, "png"])[1]; fs.writeFileSync(D + n + "." + ext, Buffer.from(await r.arrayBuffer())); } else fs.writeFileSync(D + n + ".svg", best[1]); }
  } catch (e) { console.log(n, "ERR", e.message.slice(0, 80)); } }
await b.close(); console.log(fs.readdirSync(D));
