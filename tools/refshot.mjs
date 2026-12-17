import { chromium } from "playwright"; const b = await chromium.launch();
for (const [u, n] of [["https://gaa-expo.com/exhibitors/", "gaa"], ["https://gkcbymem.com/", "gkcbymem"]]) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  try { await p.goto(u, { waitUntil: "networkidle", timeout: 60000 }); } catch (e) { console.log(n, e.message.slice(0, 80)); }
  await p.waitForTimeout(2500); await p.screenshot({ path: `../private/ref/${n}_1.jpg`, type: "jpeg", quality: 70 });
  for (let i = 2; i <= 6; i++) { await p.mouse.wheel(0, 900); await p.waitForTimeout(1500); await p.screenshot({ path: `../private/ref/${n}_${i}.jpg`, type: "jpeg", quality: 70 }); }
  const imgs = await p.evaluate(() => [...document.images].map((i) => [i.currentSrc || i.src, i.naturalWidth, i.alt]).filter((x) => x[0]));
  console.log(n, JSON.stringify(imgs).slice(0, 3000));
}
await b.close();
