// Lighthouse mobile, 3 essais par page, médiane : node lh.mjs <tag> [port]
import { execFileSync } from "child_process"; import fs from "fs"; import { chromium } from "playwright";
const tag = process.argv[2] || "run", port = process.argv[3] || 4381, chrome = chromium.executablePath();
const routes = ["/", "/realisations/", "/realisations/barry-callebaut/", "/contact/"];
const med = a => a.slice().sort((x, y) => x - y)[1]; const out = {};
fs.mkdirSync("../private/lh-" + tag, { recursive: true });
for (const r of routes) {
  const runs = [];
  for (let i = 0; i < 3; i++) {
    const f = `../private/lh-${tag}/${(r.replace(/\//g, "_") || "_")}${i}.json`;
    try { execFileSync(process.platform === "win32" ? "npx.cmd" : "npx", ["--yes", "lighthouse@12", `http://127.0.0.1:${port}${r}`, "--quiet", "--output=json", `--output-path=${f}`, "--only-categories=performance,accessibility,best-practices,seo", `--chrome-path=${chrome}`, "--chrome-flags=--headless=new"], { stdio: "ignore", shell: true }); } catch {}
    const j = JSON.parse(fs.readFileSync(f)), a = j.audits;
    const bytes = t => (a["resource-summary"].details.items.find(x => x.resourceType === t) || {}).transferSize || 0;
    runs.push({ perf: j.categories.performance.score * 100, a11y: j.categories.accessibility.score * 100, bp: j.categories["best-practices"].score * 100, lcp: a["largest-contentful-paint"].numericValue, cls: a["cumulative-layout-shift"].numericValue, tbt: a["total-blocking-time"].numericValue, img: bytes("image"), js: bytes("script"), font: bytes("font") });
  }
  out[r] = Object.fromEntries(Object.keys(runs[0]).map(k => [k, med(runs.map(x => x[k]))]));
  const m = out[r]; console.log(r.padEnd(32), `perf ${m.perf} a11y ${m.a11y} bp ${m.bp} LCP ${(m.lcp / 1000).toFixed(2)}s CLS ${m.cls.toFixed(3)} TBT ${Math.round(m.tbt)}ms img ${Math.round(m.img / 1024)}K js ${Math.round(m.js / 1024)}K font ${Math.round(m.font / 1024)}K`);
}
fs.writeFileSync(`../private/lh-${tag}/summary.json`, JSON.stringify(out, null, 1));
