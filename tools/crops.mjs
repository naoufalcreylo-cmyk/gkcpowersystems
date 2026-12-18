// Recadrages art-dirigés. [ratio ordinateur, focal x, focal y, focal mobile x, focal mobile y, options]
import sharp from "sharp"; import fs from "fs";
const W = 16 / 9, B = 21 / 9, Q = 4 / 3, T = 6 / 7;
// Recadrage mobile particulier : portrait pour la bannière d'accueil (texte posé sur l'image).
const MR = { "salle-tgbt": [3 / 4, 960] };
export const C = {
  "salle-tgbt": [W, .5, .5, .42, .5], "armoires-orange": [W, .5, .5, .6, .5], "armoire-cablage": [Q, .5, .5, .5, .5, [.27, .125, .5, .5]], "chemin-cables-2": [T, .66, .5, .6, .4], "chemins-cables": [W, .5, .4, .5, .4],
  "brassage": [Q, .5, .5, .5, .5], "camera-mur": [W, .5, .5, .42, .5], "camera-jaune": [T, .38, .4, .4, .4], "manometres-2": [T, .72, .5, .5, .5], "collecteur": [W, .5, .5, .5, .5], "local-ventilation": [B, .5, .42, .4, .5],
  "station-pompage": [B, .6, .55, .6, .55], "tuyauteries": [Q, .5, .5, .5, .5], "conduits-pose": [W, .55, .35, .5, .4], "chantier-grues": [W, .5, .45, .5, .5], "nuit-1": [Q, .5, .5, .5, .5], "nuit-2": [W, .5, .5, .5, .5], "nuit-4": [W, .5, .5, .5, .5],
  "skyline": [W, .5, .5, .5, .5], "cfc": [W, .5, .45, .5, .5], "lobby": [Q, .5, .5, .5, .5], "atrium": [Q, .5, .5, .5, .5], "grue-ville": [W, .5, .5, .5, .5],
};
const man = JSON.parse(fs.readFileSync("../private/illus-src/_manifest.json")); const out = "../src/assets/illus/"; const cred = []; const only = process.argv.slice(2);
for (const [k, [r, fx, fy, mx, my, box]] of Object.entries(C)) {
  const src = `../private/illus-src/${k}.jpg`; if (!fs.existsSync(src)) { console.log("manque", k); continue; }
  const m = man[k]; cred.push({ key: k, title: m.title.replace(/^File:/, "").replace(/\.jpe?g$/i, ""), artist: m.artist || "Auteur non précisé", lic: m.lic.replace(/^by-sa/, "CC BY-SA").replace(/^by /, "CC BY ").replace(/^cc0/, "CC0"), page: m.page });
  if (only.length && !only.includes(k)) continue;
  let base = await sharp(src).rotate().toBuffer(); let { width: w, height: h } = await sharp(base).metadata(); if (box) { base = await sharp(base).extract({ left: Math.round(box[0] * w), top: Math.round(box[1] * h), width: Math.round(box[2] * w), height: Math.round(box[3] * h) }).toBuffer(); ({ width: w, height: h } = await sharp(base).metadata()); }
  if (k === "camera-jaune") { for (const b of [{ left: 1700, top: 585, width: 220, height: 120 }, { left: 2130, top: 960, width: 250, height: 190 }]) base = await sharp(base).composite([{ input: await sharp(base).extract(b).blur(16).toBuffer(), left: b.left, top: b.top }]).toBuffer(); }
  const cut = async (ratio, x, y, max, f) => { let cw = w, ch = Math.round(w / ratio); if (ch > h) { ch = h; cw = Math.round(h * ratio); } const left = Math.round(Math.min(Math.max(x * w - cw / 2, 0), w - cw)), top = Math.round(Math.min(Math.max(y * h - ch / 2, 0), h - ch)); await sharp(base).extract({ left, top, width: cw, height: ch }).resize({ width: max, withoutEnlargement: true }).jpeg({ quality: 84, mozjpeg: true }).toFile(f); return cw; };
  const a = await cut(r, fx, fy, r < 1 ? 1600 : 2880, `${out}${k}-d.jpg`); await cut(MR[k]?.[0] ?? Q, mx, my, MR[k]?.[1] ?? 1440, `${out}${k}-m.jpg`); console.log(k, w + "x" + h, "utile", a);
}
fs.writeFileSync("../src/data/illus-credits.json", JSON.stringify(cred, null, 1));
