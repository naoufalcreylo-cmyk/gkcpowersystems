import sharp from "sharp"; const [w, out, ...l] = process.argv.slice(2); const d = "../private/apres/", W = +w === 390 ? 300 : 620; const c = []; let x = 0, H = 0;
for (const n of l) { const b = await sharp(d + n + "_" + w + ".jpg").resize(W).toBuffer(); const m = await sharp(b).metadata(); c.push({ input: b, left: x, top: 0 }); x += W + 10; H = Math.max(H, m.height); }
await sharp({ create: { width: x, height: H, channels: 3, background: "#888" } }).composite(c).jpeg({ quality: 84 }).toFile("../private/contact-sheets/" + out + ".jpg");
