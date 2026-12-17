// Version négative du logo pour fond sombre : fond blanc → transparent, bleu marine → blanc cassé, or conservé.
import sharp from "sharp";
for (const [src, out] of [["../src/assets/brand/gkc-logo-header.png", "../src/assets/brand/gkc-logo-neg.png"], ["../src/assets/brand/gkc-logo-complet.png", "../src/assets/brand/gkc-logo-complet-neg.png"]]) {
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const o = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), sat = mx ? (mx - mn) / mx : 0, lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const gold = r > b + 30 && r > 110 && sat > 0.25;               // or / jaune
    const green = g > r + 25 && g > b + 10 && sat > 0.25;           // filets verts du logo complet
    let a = Math.round(Math.min(1, Math.max(0, (250 - lum) / 70)) * 255); // blanc → transparent, anticrénelage conservé
    if (gold || green) { o[i] = r; o[i + 1] = g; o[i + 2] = b; a = Math.max(a, Math.round(Math.min(1, (255 - mn) / 90) * 255)); }
    else { const t = Math.min(1, Math.max(0, lum / 200)); const v = Math.round(238 - t * 70); o[i] = v; o[i + 1] = v + 3; o[i + 2] = v + 5; } // marine/gris → blanc cassé
    o[i + 3] = a;
  }
  await sharp(o, { raw: info }).png().toFile(out);
}
const bg = { r: 11, g: 21, b: 32, alpha: 1 };
await sharp({ create: { width: 1300, height: 1100, channels: 4, background: bg } }).composite([{ input: await sharp("../src/assets/brand/gkc-logo-neg.png").resize(1213).toBuffer(), left: 40, top: 30 }, { input: await sharp("../src/assets/brand/gkc-logo-complet-neg.png").resize(1200).toBuffer(), left: 40, top: 420 }, { input: await sharp("../src/assets/brand/gkc-logo-neg.png").resize(220).toBuffer(), left: 40, top: 1000 }]).jpeg({ quality: 92 }).toFile("../private/contact-sheets/logo-neg.jpg");
