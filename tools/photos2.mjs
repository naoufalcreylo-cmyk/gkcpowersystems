// Nouvelles photos client (4 PDF de déc. 2026) + correction de tous les bords. Aucune mise à l'échelle vers le haut.
import sharp from "sharp"; import fs from "fs";
const X = "../private/extracted2/", P = "../src/assets/photos/";
const pick = { "bc-hall": "BC_p03_3_911x704", "bc-echelle": "BC_p04_5_529x693", "bc-armoires": "BC_p05_2_526x711", "bc-chocolat": "BC_p06_2_940x710", "bc-detecteur": "BC_p14_2_981x737", "bc-declencheur": "BC_p19_4_984x734", "bc-bouton": "BC_p20_5_557x739", "bc-pose": "BC_p18_3_552x734", "bc-cuves": "BC_p17_2_533x713", "bc-chemin": "BC_p11_2_521x708",
  "fr-baie": "FR_p05_2_551x738", "fr-baie-ecran": "FR_p04_5_412x734", "fr-mosaique": "FR_p19_3_926x664", "fr-nuit": "FR_p20_5_1107x643", "fr-camera-palmier": "FR_p16_3_411x659", "fr-ecran": "FR_p12_3_412x729",
  "ag-sirene": "AG_p03_4_357x500", "ag-detecteur": "AG_p04_4_343x489", "hf-avant": "HF_p02_2_747x420", "hf-apres": "HF_p15_4_738x417", "hf-joint": "HF_p17_2_743x420", "hf-bride": "HF_p23_2_474x850", "hf-coude": "HF_p18_2_474x850" };
const enhance = (img) => img.modulate({ saturation: 1.04 }).linear(1.04, -4).sharpen({ sigma: 0.7, m1: 0.6, m2: 2 }).jpeg({ quality: 94, mozjpeg: true });
const inset = async (buf, pct) => { const m = await sharp(buf).metadata(); const dx = Math.round(m.width * pct), dy = Math.round(m.height * pct); return sharp(buf).extract({ left: dx, top: dy, width: m.width - 2 * dx, height: m.height - 2 * dy }); };
for (const [k, f] of Object.entries(pick)) { const b = fs.readFileSync(X + f + ".png"); await enhance(await inset(b, 0.012)).toFile(P + k + ".jpg"); }
// Photos existantes issues de la présentation Fluide : rognage supplémentaire du liseré clair resté sur les bords.
for (const f of fs.readdirSync(P).filter((x) => /^(clim|pompage)-/.test(x))) { const b = fs.readFileSync(P + f); const out = await (await inset(b, 0.012)).jpeg({ quality: 94 }).toBuffer(); fs.writeFileSync(P + f, out); }
console.log("ok", Object.keys(pick).length);
