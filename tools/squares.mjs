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
// Images nettes de remplacement (pages Expertises, accueil) : domaine public (src/assets/extra) et illustrations sous licence (crédits en page Contact).
const extra = [...fs.readdirSync("../src/assets/extra").map((f) => ["../src/assets/extra/" + f, f]), ...["armoire-cablage", "station-pompage", "tuyauteries", "brassage", "collecteur"].map((k) => [`../src/assets/illus/${k}-d.jpg`, `i-${k}.jpg`])];
for (const [file, name] of extra) {
  const k = name.replace(".jpg", ""), m = await sharp(file).metadata(), side = Math.min(m.width, m.height);
  const [px, py] = (focal[k] ?? "50% 50%").split(" ").map((v) => parseFloat(v) / 100);
  await sharp(file).extract({ left: Math.round((m.width - side) * px), top: Math.round((m.height - side) * py), width: side, height: side }).resize({ width: Math.min(side, 960) }).jpeg({ quality: 88, mozjpeg: true }).toFile(out + name);
}
console.log(fs.readdirSync(out).length, "carrés");
