// Photos supplémentaires (retours client du 22 déc. 2026) : coffrets de Tanger et analyse des huiles des transformateurs.
import sharp from "sharp"; import fs from "fs";
const out = "../src/assets/photos/";
const find = (p) => { const d = p.startsWith("HU") ? "../private/extracted4/" : "../private/extracted3/"; return d + fs.readdirSync(d).find((f) => f.startsWith(p + "_")); };
const map = {
  "tg-avant-5": "PX_p05_4", "tg-avant-6": "PX_p06_2", "tg-avant-7": "PX_p07_1", "tg-avant-8": "PX_p07_3", "tg-avant-9": "PX_p08_2", "tg-avant-10": "PX_p09_1", "tg-avant-11": "PX_p09_4", "tg-avant-12": "PX_p10_3",
  "tg-apres-6": "PX_p11_1", "tg-apres-7": "PX_p11_3", "tg-apres-8": "PX_p12_3", "tg-apres-9": "PX_p13_1", "tg-apres-10": "PX_p13_2", "tg-apres-11": "PX_p14_2", "tg-apres-12": "PX_p14_4", "tg-apres-13": "PX_p16_3",
  "tg-defaut-5": "PX_p19_2", "tg-defaut-6": "PX_p20_3", "tg-defaut-7": "PX_p20_4", "tg-defaut-8": "PX_p21_3", "tg-defaut-9": "PX_p22_2", "tg-defaut-10": "PX_p22_3", "tg-defaut-11": "PX_p23_1", "tg-defaut-12": "PX_p24_3",
  "huile-transfo-1": "HU_p02_1", "huile-transfo-2": "HU_p02_2", "huile-plaque-1": "HU_p03_1", "huile-plaque-2": "HU_p03_2", "huile-prelevement": "HU_p03_3", "huile-ris": "HU_p04_1",
  "hta-l2-10kv": "IS_p04_1", "hta-l3": "IS_p04_2", "hta-l1l2": "IS_p05_1", "hta-l1l3": "IS_p05_2", "hta-l2l3": "IS_p05_3", "hta-primaire-l2": "IS_p06_2", "hta-secondaire-l3": "IS_p07_3",
};
for (const [k, id] of Object.entries(map)) {
  const f = find(id), m = await sharp(f).metadata(), ix = Math.round(m.width * 0.01), iy = Math.round(m.height * 0.01);
  await sharp(f).extract({ left: ix, top: iy, width: m.width - 2 * ix, height: m.height - 2 * iy }).resize({ width: 1280, withoutEnlargement: true }).sharpen({ sigma: 0.5 }).jpeg({ quality: 86, mozjpeg: true }).toFile(out + k + ".jpg");
  const o = await sharp(out + k + ".jpg").metadata(); console.log(k, o.width + "x" + o.height);
}
