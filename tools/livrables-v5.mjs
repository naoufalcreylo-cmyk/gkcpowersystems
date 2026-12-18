// Captures avant (V4 en ligne) / après (build local) par section : node livrables-v5.mjs
import { chromium } from "playwright"; import fs from "fs";
const out = "../private/v5-captures"; fs.mkdirSync(out, { recursive: true });
const sets = { avant: ["https://gkcpowersystems.vercel.app", { hero: [".hero", "/"], metiers: [".trades", "/"], realisations: [".real", "/"], marques: [".brands", "/"], devis: [".co__r", "/contact/"] }],
  apres: ["http://127.0.0.1:4381", { hero: [".hero", "/"], metiers: [".trades", "/"], realisations: [".works", "/"], marques: [".brands", "/"], devis: ["#devis", "/contact/"] }] };
const b = await chromium.launch();
for (const [k, [base, secs]] of Object.entries(sets)) for (const [w, h] of [[1440, 900], [390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: "reduce", deviceScaleFactor: 1 });
  for (const [name, [sel, path]] of Object.entries(secs)) {
    await p.goto(base + path, { waitUntil: "networkidle" });
    await p.evaluate(async () => { for (const i of document.images) i.loading = "eager"; await Promise.all([...document.images].map((i) => i.decode().catch(() => 0))); });
    const el = p.locator(sel).first(); if (!(await el.count())) { console.log("absent", k, name); continue; }
    if (name === "hero") await p.screenshot({ path: `${out}/${name}_${w}_${k}.jpg`, type: "jpeg", quality: 78 });
    else { await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(300); await el.screenshot({ path: `${out}/${name}_${w}_${k}.jpg`, type: "jpeg", quality: 78 }); }
    console.log(k, w, name);
  }
  await p.close();
}
await b.close();
