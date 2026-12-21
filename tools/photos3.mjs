// Photos des retours client du 21 déc. 2026 (rapports coffrets et isolement HTA, climatisation gainable).
import sharp from "sharp"; import fs from "fs";
const X = "../private/extracted3/", S = "../sources/v7/", out = "../src/assets/photos/";
const find = (p) => X + fs.readdirSync(X).find((f) => f.startsWith(p + "_"));
const map = {
  "tg-avant-1": find("PX_p05_1"), "tg-avant-2": find("PX_p05_2"), "tg-avant-3": find("PX_p05_3"), "tg-avant-4": find("PX_p08_1"),
  "tg-apres-1": find("PX_p11_2"), "tg-apres-2": find("PX_p12_1"), "tg-apres-3": find("PX_p13_4"), "tg-apres-4": find("PX_p14_1"), "tg-apres-5": find("PX_p15_1"),
  "tg-defaut-1": find("PX_p20_2"), "tg-defaut-2": find("PX_p20_1"), "tg-defaut-3": find("PX_p23_2"), "tg-defaut-4": find("PX_p24_2"),
  "hta-extremite": find("IS_p08_1"), "hta-cellule": find("IS_p08_4"), "hta-l1": find("IS_p04_3"), "hta-l2": find("IS_p04_4"), "hta-transfo-primaire": find("IS_p06_1"), "hta-transfo-secondaire": find("IS_p07_1"),
  "clim-g-unite": S + "clim-15.png", "clim-g-faux-plafond": S + "clim-17.png", "clim-g-levage": S + "clim-18.png", "clim-g-fixation": S + "clim-19.png", "clim-g-raccordement": S + "clim-20.png",
};
for (const [k, f] of Object.entries(map)) {
  const m = await sharp(f).metadata(), ix = Math.round(m.width * 0.01), iy = Math.round(m.height * 0.01);
  await sharp(f).extract({ left: ix, top: iy, width: m.width - 2 * ix, height: m.height - 2 * iy }).resize({ width: 1280, withoutEnlargement: true }).sharpen({ sigma: 0.5 }).jpeg({ quality: 86, mozjpeg: true }).toFile(out + k + ".jpg");
  const o = await sharp(out + k + ".jpg").metadata(); console.log(k, o.width + "x" + o.height);
}
