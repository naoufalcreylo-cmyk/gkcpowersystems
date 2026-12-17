import fs from "fs"; import sharp from "sharp"; const UA = { "User-Agent": "Mozilla/5.0 image-search-script" }; const zz = s => new Promise(r => setTimeout(r, s * 1000));
const J = t => JSON.parse(fs.readFileSync(`cm/${t}.json`));
const list = []; for (const n of [3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,21,43,45,67]) list.push(["ov_water", n]); for (const n of [1,20,21,39,66,67,68,70,76]) list.push(["ov_elec", n]);
const cols = 6, tw = 320, th = 240, comps = []; let k = 0;
for (const [t, n] of list) { const a = J(t)[n]; const name = decodeURIComponent(a.url.split("/").pop()); await zz(1.5);
  const r = await fetch("https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(name) + "?width=500", { headers: UA }); if (!r.ok) { console.log(t, n, r.status); k++; continue; }
  const b = await sharp(Buffer.from(await r.arrayBuffer())).resize(tw, th, { fit: "contain", background: "#222" }).toBuffer(); const left = (k % cols) * (tw + 4), top = Math.floor(k / cols) * (th + 22); k++;
  comps.push({ input: b, left, top }, { input: Buffer.from(`<svg width="${tw}" height="18"><rect width="100%" height="100%"/><text x="3" y="14" font-size="13" fill="#fff" font-family="Arial">${t} ${n} ${a.w}x${a.h}</text></svg>`), left, top: top + th }); }
await sharp({ create: { width: cols * (tw + 4), height: Math.ceil(k / cols) * (th + 22), channels: 3, background: "#fff" } }).composite(comps).jpeg({ quality: 80 }).toFile("../private/contact-sheets/pick1.jpg");
