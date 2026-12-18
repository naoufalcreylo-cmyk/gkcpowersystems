// Image figée au milieu de la découpe : animations ralenties ×10 via CDP.
import { chromium } from "playwright";
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://127.0.0.1:4380/", { waitUntil: "networkidle" });
await p.locator(".works").scrollIntoViewIfNeeded();
await p.evaluate(async () => { for (const i of document.images) i.loading = "eager"; await Promise.all([...document.images].map((i) => i.decode().catch(() => 0))); });
const cdp = await p.context().newCDPSession(p); await cdp.send("Animation.enable"); await cdp.send("Animation.setPlaybackRate", { playbackRate: 0.1 });
await p.locator(".wk__l li:nth-child(2) a").hover(); await p.waitForTimeout(2300);
await p.locator(".wk").screenshot({ path: "../private/screens/v5-bolt.jpg", type: "jpeg", quality: 80 });
await b.close();
