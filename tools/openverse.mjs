// Candidats Openverse (CC0, domaine public, CC BY, CC BY-SA ; usage commercial + modification)
import fs from "fs"; import sharp from "sharp";
const [tag, ...qs] = process.argv.slice(2); const UA = { "User-Agent": "Mozilla/5.0 image-search-script" };
const all = [];
for (const q of qs) {
  const u = new URL("https://api.openverse.org/v1/images/");
  Object.entries({ q, license: "cc0,pdm,by,by-sa", size: "large", extension: "jpg", page_size: "20", mature: "false" }).forEach(([k, v]) => u.searchParams.set(k, v));
  await new Promise(r => setTimeout(r, 1500));
  const res = await fetch(u, { headers: UA }); if (!res.ok) { console.log(q, res.status, (await res.text()).slice(0, 150)); continue; }
  for (const i of (await res.json()).results) { if ((i.width || 0) < 2000 || all.find(a => a.url === i.url)) continue;
    all.push({ title: i.title, w: i.width, h: i.height, lic: i.license + " " + i.license_version, artist: i.creator, url: i.url, thumb: i.thumbnail, page: i.foreign_landing_url, src: i.source, q }); }
}
fs.writeFileSync(`cm/ov_${tag}.json`, JSON.stringify(all, null, 1));
const cols = 6, tw = 300, th = 200, comps = [];
for (let n = 0; n < all.length; n++) { const a = all[n]; try { const b = Buffer.from(await (await fetch(a.thumb, { headers: UA })).arrayBuffer()); const t = await sharp(b).resize(tw, th, { fit: "cover" }).toBuffer();
  const left = (n % cols) * (tw + 4), top = Math.floor(n / cols) * (th + 24);
  comps.push({ input: t, left, top }, { input: Buffer.from(`<svg width="${tw}" height="20"><rect width="100%" height="100%"/><text x="4" y="15" font-size="13" fill="#fff" font-family="Arial">${n} ${a.w}x${a.h} ${a.lic} ${a.src}</text></svg>`), left, top: top + th }); } catch { } }
await sharp({ create: { width: cols * (tw + 4), height: Math.ceil(all.length / cols) * (th + 24) || 10, channels: 3, background: "#fff" } }).composite(comps).jpeg({ quality: 76 }).toFile(`../private/contact-sheets/ov_${tag}.jpg`);
console.log(tag, all.length);
