// Versions blanches détourées des logos : alpha = écart de chaque pixel à la couleur de fond détectée sur les bords.
import sharp from "sharp"; import fs from "fs";
const S = "../src/assets/logos/", O = "../src/assets/logos-w/"; fs.mkdirSync(O, { recursive: true });
for (const f of fs.readdirSync(S)) {
  const { data, info } = await sharp(S + f, { density: 400 }).resize({ height: 240, withoutEnlargement: false }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, px = (x, y) => { const i = (y * W + x) * 4; return [data[i], data[i + 1], data[i + 2], data[i + 3]]; };
  const edge = []; for (let x = 0; x < W; x += 2) edge.push(px(x, 0), px(x, H - 1)); for (let y = 0; y < H; y += 2) edge.push(px(0, y), px(W - 1, y));
  const op = edge.filter((p) => p[3] > 200); const transparentBg = op.length < edge.length * 0.5;
  const bg = transparentBg ? null : op.reduce((a, p) => [a[0] + p[0] / op.length, a[1] + p[1] / op.length, a[2] + p[2] / op.length], [0, 0, 0]);
  const o = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 4) { const a = data[i + 3] / 255; let v;
    if (transparentBg) v = a; else { const d = Math.hypot(data[i] - bg[0], data[i + 1] - bg[1], data[i + 2] - bg[2]); v = Math.min(1, Math.max(0, (d - 30) / 90)) * a; }
    o[i] = o[i + 1] = o[i + 2] = 255; o[i + 3] = Math.round(v * 255); }
  await sharp(o, { raw: info }).trim({ threshold: 1 }).png().toFile(O + f.replace(/\.\w+$/, ".png")); console.log(f, transparentBg ? "fond transparent" : "fond " + bg.map(Math.round));
}
