// Recadrages carrés 1:1 générés depuis src/assets/photos, point focal = « pos » de photos.ts
// (même sens que object-position) ou surcharge ci-dessous. Côté = plus petite dimension : aucun agrandissement.
import sharp from "sharp"; import fs from "fs";
const src = "../src/assets/photos/", out = "../src/assets/sq/";
fs.mkdirSync(out, { recursive: true });
const ts = fs.readFileSync("../src/data/photos.ts", "utf8");
const pos = Object.fromEntries([...ts.matchAll(/^\s{2}"([a-z0-9-]+)": \{[\s\S]*?(?:pos: "([\d.]+% [\d.]+%)"[\s\S]*?)?\n\s{2}\},/gm)].map((m) => [m[1], m[2]]));
const focal = JSON.parse(fs.readFileSync("squares.json", "utf8"));
for (const f of fs.readdirSync(src)) {
  const k = f.replace(".jpg", ""), m = await sharp(src + f).metadata(), side = Math.min(m.width, m.height);
  const [px, py] = (focal[k] ?? pos[k] ?? "50% 50%").split(" ").map((v) => parseFloat(v) / 100);
  const left = Math.round((m.width - side) * px), top = Math.round((m.height - side) * py);
  await sharp(src + f).extract({ left, top, width: side, height: side }).jpeg({ quality: 92, mozjpeg: true }).toFile(out + f);
}
console.log(fs.readdirSync(out).length, "carrés");
