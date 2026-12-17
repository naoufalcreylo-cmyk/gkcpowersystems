import sharp from "sharp"; const [W, out, ...l] = process.argv.slice(2); const c = []; let x = 0, H = 0;
for (const f of l) { const b = await sharp("../private/screens/" + f).resize(+W).toBuffer(); const m = await sharp(b).metadata(); const h = Math.min(m.height, 3600); c.push({ input: await sharp(b).extract({ left: 0, top: 0, width: +W, height: h }).toBuffer(), left: x, top: 0 }); x += +W + 10; H = Math.max(H, h); }
await sharp({ create: { width: x, height: H, channels: 3, background: "#888" } }).composite(c).jpeg({ quality: 80 }).toFile("../private/contact-sheets/" + out + ".jpg");
