// Logos clients en couleur, fond blanc rendu transparent, rognés : src/assets/logos-c/<clé>.png
import sharp from "sharp"; import fs from "fs";
const src = "../private/old-logos/", out = "../src/assets/logos-c/"; fs.mkdirSync(out, { recursive: true });
const map = { "afriquia-gaz": "adfriquia-gaz-591x380-mk39n808z9H11gnP.jpg", shell: "shell-logo-1971-1995-YKbrw1o9glCQEBrL.png", somas: "somas-logo-Yleyk22M23F5rg7m.jpeg", "deco-center": "deco-center-YrDNo1XjeqCE5reo.png", "western-union": "western-union-new-20232644.logowik.com-mP4QvPQKEEFDND88.webp", mundiapolis: "mundiapolis-alpha-m5Kbxlw6g8fr4r7x.png", ingelec: "ingelec-mxB71jMDleT65D9D.png", cochepa: "cochepa-mnl9ynWDpKCxWB1n.png", "cash-plus": "cashplus-logo-09d6e69fd9-seeklogo.com-AQEpv492ZGU5j55W.png", colorado: "colorado-AoPGy6yb8Dhk3PMd.png" };
for (const [k, f] of Object.entries(map)) {
  const { data, info } = await sharp(src + f).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  // Blanc et quasi-blanc → transparent, avec un fondu sur les bords anticrénelés.
  for (let i = 0; i < data.length; i += 4) { const m = Math.min(data[i], data[i + 1], data[i + 2]); if (m > 232) { const a = Math.max(0, Math.round((255 - m) / 23 * 255)); data[i + 3] = Math.min(data[i + 3], a); } }
  const buf = await sharp(data, { raw: info }).png().toBuffer();
  const t = await sharp(buf).trim({ threshold: 1 }).png().toBuffer(); const m = await sharp(t).metadata();
  await sharp(t).toFile(out + k + ".png"); console.log(k, info.width + "x" + info.height, "→", m.width + "x" + m.height);
}
